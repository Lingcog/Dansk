import{g as Je,T as ft,U as ht,W as yt,X as t,Y as jt,h as xt,Z as f}from"./translations-bundle-YTSO-kTR.js";import{s as $t}from"./shuffle-X2-kEKJo.js";import{a as we,s as m}from"./samtaleIcons-CYp9sdGj.js";import{p as bt}from"./index-CcpUiu8l.js";const u={taler:{id:"taler",label:"Taler",short:"TALER",subtitle:"Når du har eller tager taleturen",color:"#f59e0b",border:"rgba(245, 158, 11, 0.78)",bg:"rgba(245, 158, 11, 0.16)",chipBg:"linear-gradient(135deg, rgba(180, 83, 9, 0.95), rgba(120, 53, 15, 0.96))"},lytter:{id:"lytter",label:"Lytter",short:"LYTTER",subtitle:"Når du viser opbakning eller reagerer",color:"#06b6d4",border:"rgba(6, 182, 212, 0.82)",bg:"rgba(6, 182, 212, 0.16)",chipBg:"linear-gradient(135deg, rgba(14, 116, 144, 0.95), rgba(22, 78, 99, 0.96))"},begge:{id:"begge",label:"Begge (Taler & lytter)",short:"BEGGE",subtitle:"Bruges både af taleren og lytteren",color:"#c084fc",border:"rgba(192, 132, 252, 0.82)",bg:"rgba(168, 85, 247, 0.16)",chipBg:"linear-gradient(135deg, rgba(180, 83, 9, 0.92), rgba(14, 116, 144, 0.92))"}},me=[{num:1,id:"s1_oehm",sound:"Øh / Øhm",shortLabel:"Øh / Øhm",role:"taler",turnAction:"Tænkepause, tøven og et signal om, at man beholder ordet",intonation:"Flad, udtrukket vokallyd → (ofte efterfulgt af lukket m-lyd)",x:9,y:34,pointerDir:"down",bodyCue:"Kigger tænksomt op til siden med en finger ved hagen.",definition:'"Øh..." og "Øhm..." er talerens vigtigste lyd til at holde taleturen åben, mens hjernen leder efter næste ord eller formulering.',talerUsage:'Som TALER: "Jeg skal til møde klokken... øhm... halv tre." (Signalerer: Afbryd mig ikke, jeg er stadig i gang!)',lytterUsage:'Bruges sjældent som ren lytter-lyd – hvis lytteren siger "Øhm...", betyder det normalt, at lytteren nu vil tage ordet.',trapTip:'Hvis du er helt tavs i 3 sekunder i stedet for at sige "øhm...", tror danskeren, at du er færdig med at tale!',ttsText:"Jeg kommer klokken, øhm, kvart over fire.",ttsRate:.88,ttsPitch:.98},{num:2,id:"s2_mhm",sound:"Mm / Mhm",shortLabel:"Mm / Mhm",role:"lytter",turnAction:'Aktiv lytning og opbakning ("jeg følger med, fortsæt bare")',intonation:"Blød, to-tonet næselyd med lukket mund og let stigende slutning ↗",x:18,y:44,pointerDir:"down",bodyCue:"Nikker roligt med lukkede læber og varm øjenkontakt.",definition:'"Mm" og "Mhm" med lukket mund er danskernes hyppigste lyttesignal. Det viser taleren, at du er 100 % med, uden at du afbryder.',talerUsage:'Som TALER bruges "Mmm!" kun ved smag ("Mmm, god kaffe!") – i selve samtalen er "Mhm" en ren lytter-lyd.',lytterUsage:'Som LYTTER: Taleren fortæller en længere historie, og du nikker for hver 2.-3. sætning: "Mm... mhm..."',trapTip:'Uden små "mm / mhm"-lyde undervejs føler en dansk taler hurtigt, at du ikke hører efter.',ttsText:"Mm-hm, det giver rigtig god mening.",ttsRate:.9,ttsPitch:1.05},{num:3,id:"s3_hmm",sound:"Hm / Hmm",shortLabel:"Hm / Hmm",role:"begge",turnAction:"Eftertænksomhed, overvejelse eller mild skepsis",intonation:"Lang, dyb eller let svævende h-næselyd ~",x:25,y:31,pointerDir:"down",bodyCue:"Stryger sig tænksomt over hagen/skægget med let rynkede bryn.",definition:'"Hm / Hmm" viser, at hjernen vejer noget for og imod – eller at der er noget, der undrer én.',talerUsage:'Som TALER (overvejelse før svar): "Hmm... lad mig lige tjekke kalenderen først."',lytterUsage:'Som LYTTER (eftertanke eller mild skepsis): "Hmm... tror du virkelig, det holder i længden?"',trapTip:'Pas på: Et meget kort, skarpt stigende "Hm?" betyder derimod "Hvad sagde du?".',ttsText:"Hmm, det må jeg lige tænke lidt over.",ttsRate:.86,ttsPitch:.94},{num:4,id:"s4_naa",sound:"Nå / Nåh",shortLabel:"Nå / Nåh",role:"begge",turnAction:"Overraskelse, ny forståelse eller markering af emneskift",intonation:'Kort stigende "Nå!" (overraskelse ↗), langt "Nååh..." (forståelse ↘) eller "Nå, men..." (skift →)',x:14,y:66,pointerDir:"up",bodyCue:"Hævede øjenbryn i overraskelse eller varmt anerkendende nik.",definition:'"Nå" er dansk talesprogs schweizerkniv! Med tonefald og længde kan det udtrykke mindst 10 forskellige nuancer.',talerUsage:'Som TALER (igangsætter / emneskift / erindring): "Nå, hvad så?" / "Nå, skal vi gå?" / "Nåå ja, det havde jeg glemt!"',lytterUsage:'Som LYTTER (overraskelse / aha / empati / lytning): "Nå! Virkelig?" / "Nåååh, okay, nu forstår jeg!" / "Nåårh, hvor er den sød!"',trapTip:'Se hele YouTube-analysen af de 10 danske "Nå"-betydninger i Fane 4 (Tonefalds-laboratoriet)!',ttsText:"Nå! Det vidste jeg slet ikke! Nåååh, okay, nu forstår jeg!",ttsRate:.9,ttsPitch:1.06},{num:5,id:"s5_jajaja",sound:"Ja / Jaja",shortLabel:"Ja / Jaja",role:"lytter",turnAction:"Bekræftelse og enighed (jaja kan også signalere utålmodighed eller overbærenhed)",intonation:'Roligt "Ja..." (opbakning →) vs. hurtigt "Jaja!" (utålmodigt/affejende)',x:31,y:48,pointerDir:"down",bodyCue:'Nikker bekræftende – eller vifter let med hånden ved hurtigt "jaja".',definition:'Som lytter bruger man rolige "Ja..." til at bakke taleren op. Men siger man "Jaja" hurtigt, skifter betydningen til overbærenhed eller utålmodighed!',talerUsage:'Som TALER kan "Jaja, men..." bruges til hurtigt at affeje en indvending og komme videre.',lytterUsage:'Som LYTTER: Ét roligt "Ja..." = "Jeg er enig, fortsæt!". Hurtigt "Jaja..." = "Ja, det ved jeg godt, kom nu videre" eller "Det skal nok gå alt sammen".',trapTip:'Sig aldrig "Ja-ja-ja!" tre gange hurtigt i træk, når en dansker forklarer dig noget – det opfattes som "Stop nu, jeg gider ikke høre mere!".',ttsText:"Ja, det har du helt ret i. Jaja, det skal nok gå.",ttsRate:.92,ttsPitch:1.02},{num:6,id:"s6_indaanding_ja",sound:'Indåndings-"ja"',shortLabel:'Indåndings-"ja"',role:"lytter",turnAction:"Et hurtigt ja udtalt på indånding; udtrykker stille enighed, genkendelse eller eftertanke",intonation:'Hviskende, luftigt ".hja" trukket IND på indåndingen (indånding ←)',x:37,y:35,pointerDir:"down",bodyCue:"Trækker vejret blødt ind gennem let åbne læber med et stille, indforstået nik.",definition:'En ægte dansk (og nordisk) specialitet! I stedet for at sige "ja" på udåndingen trækker lytteren luften IND, mens læberne former "ja" (eller "jo").',talerUsage:'Bruges nogle gange af taleren helt til sidst i egen sætning (".hja...") som et stille punktum.',lytterUsage:'Som LYTTER: Når man deler en stille erkendelse eller genkender en følelse ("Det bliver tidligt mørkt nu..." - ".hja..."). Det viser dyb enighed uden at forstyrre stilheden.',trapTip:'Udlændinge tror ofte, at danskeren gisper eller har ondt i halsen – men det er bare det varmeste, mest lavmælte danske "ja"!',ttsText:"Ja... præcis, sådan er det jo.",ttsRate:.8,ttsPitch:.88},{num:7,id:"s7_aha",sound:"Aha",shortLabel:"Aha!",role:"lytter",turnAction:"Pludselig forståelse eller erkendelse af en ny sammenhæng",intonation:"Tydeligt to-stavelses løft på anden stavelse (a-HA! ↗↘)",x:43,y:56,pointerDir:"up",bodyCue:"Løfter pegefingeren eller knipser let, idet brikkerne falder på plads.",definition:'"Aha!" markerer det øjeblik, hvor lytteren gennemskuer sammenhængen eller forstår en teknisk/praktisk forklaring.',talerUsage:'Sjældent som taler (kun hvis man selv opdager noget på en skærm: "Aha, der var fejlen!").',lytterUsage:'Som LYTTER: "Du skal trykke på den blå knap først." - "Aha! Så forstår jeg bedre, hvorfor den ikke startede!"',trapTip:'"Aha" er mere fokuseret på logik og fakta ("nu ser jeg systemet"), mens "Nåååh" også rummer følelse og empati.',ttsText:"Aha! Så er det derfor, det fungerer sådan!",ttsRate:.92,ttsPitch:1.08},{num:8,id:"s8_nej_naeh",sound:"Nej / Næh",shortLabel:"Nej! / Næh!",role:"lytter",turnAction:'Overraskelse, vantro eller medfølelse (f.eks. "nej, hvor ærgerligt")',intonation:'Udbrud med eftertryk og faldende-stigende følelse ("Neeej!" / "Næh dog!")',x:35,y:72,pointerDir:"up",bodyCue:"Hænderne op til kinderne i medfølende eller glædelig forbløffelse.",definition:'På dansk bruges "Nej!" og "Næh!" som lytter-udbrud SLET IKKE til at sige imod – men derimod til at vise stærk medfølelse, begejstring eller overraskelse!',talerUsage:'Som taler er et almindeligt "nej" blot benægtelse – men som dialoglyd er det lytterens følelses-spejl.',lytterUsage:'Som LYTTER (ved både gode og dårlige nyheder!): "Jeg har vundet 5.000 kr.!" - "Neeej, hvor fantastisk!" / "Min cykel er blevet stjålet." - "Nej, hvor ærgerligt!" / "Næh, sikke en flot jakke!"',trapTip:'Bliv ikke forvirret, hvis en dansker svarer "Neeej!" med et stort smil, når du fortæller en god nyhed – det betyder "Hvor er det vildt og dejligt!".',ttsText:"Neeej, hvor er det bare ærgerligt! Næh, hvor flot!",ttsRate:.9,ttsPitch:1.1},{num:9,id:"s9_ej",sound:"Ej",shortLabel:"Ej!",role:"begge",turnAction:'Protest, forundring eller forstærkelse af en reaktion ("ej, det mener du ikke")',intonation:"Kort eller trukket ud diftong [ɑj] med kraftigt følelsestryk",x:49,y:38,pointerDir:"down",bodyCue:"Læner sig tilbage med åbne hænder i legende protest eller begejstring.",definition:'"Ej!" er danskernes foretrukne følelses-forstærker. Det kan udtrykke alt fra legende protest ("Ej, stop nu!") til varm begejstring ("Ej, hvor hyggeligt!").',talerUsage:'Som TALER: "Ej, nu glemte jeg altså min pung igen!" (selvironisk ærgrelse) eller "Ej, hvor er det lækkert at se jer!"',lytterUsage:'Som LYTTER: "Ej, det mener du ikke?!" (forundring) eller "Ej, hvor er det synd for ham!" (medfølelse).',trapTip:'"Ej" står næsten altid sammen med et følelsesord: "Ej hvor godt", "Ej hvor sjovt", "Ej hvor irriterende".',ttsText:"Ej, det mener du ikke! Ej, hvor er det bare hyggeligt!",ttsRate:.94,ttsPitch:1.12},{num:10,id:"s10_aarh",sound:"Åh / Årh",shortLabel:"Åh / Årh",role:"begge",turnAction:"Medfølelse, lettelse, frustration eller begejstring",intonation:'Lang, dyb og blødt udåndet vokallyd (med tydelig r-farvning i "Årh") ↘',x:53,y:67,pointerDir:"up",bodyCue:"Knæler varmt ned ved hundehvalpen eller lægger hånden blødt på brystet.",definition:'"Åh" og især det meget danske "Årh" åbner for de store følelser i samtalen – fra smeltende omsorg og lettelse til dybt suk.',talerUsage:'Som TALER: "Årh, det var dejligt endelig at få fri!" (lettelse/nydelse) eller "Åh nej, bussen kører nu!" (frustration).',lytterUsage:'Som LYTTER: "Årh, kom her og få et kram!" (varm medfølelse) eller "Årh, hvor er du sød at sige det!" (taknemmelighed).',trapTip:'Når en dansker siger "Årh, det skal du ikke tænke på!", er det et varmt, beroligende signal.',ttsText:"Årh, hvor er du sød! Åh, sikke en lettelse!",ttsRate:.88,ttsPitch:.98},{num:11,id:"s11_tja_tjo",sound:"Tja / Tjo",shortLabel:"Tja / Tjo",role:"taler",turnAction:"Tvivl, forbehold eller halvhjertet enighed",intonation:"Blødt t-foranslag efterfulgt af svævende, tøvende vokal ~",x:58,y:44,pointerDir:"down",bodyCue:"Hovedet på skrå og skuldrene løftet i et blødt, tøvende skuldertræk.",definition:'Når en dansker ikke vil svare et hårdt "ja" eller "nej", bruger taleren "Tja..." eller "Tjo..." til at vise forbehold: "Både og / måske / med visse forbehold".',talerUsage:'Som TALER (når man får et spørgsmål): "Gik mødet godt?" - "Tja... vi blev da enige om noget af det." / "Er det ikke en god idé?" - "Tjo, måske..."',lytterUsage:"Bruges, når lytteren overtager taleturen for at give et modereret, diplomatisk svar.",trapTip:'Læg mærke til parallellen til Ja/Jo: "Tja" bruges oftest ved neutrale spørgsmål, mens "Tjo" ofte bruges ved spørgsmål med "ikke" eller når man hælder lidt mod ja.',ttsText:"Tja, det ved jeg nu ikke helt. Tjo, det kunne vi måske godt.",ttsRate:.86,ttsPitch:.96},{num:12,id:"s12_hov",sound:"Hov",shortLabel:"Hov!",role:"begge",turnAction:"Pludselig opmærksomhed, opdagelse af en fejl eller et uventet indskud",intonation:"Kort, vågent udbrud med diftong [hɒw] ↗",x:62,y:62,pointerDir:"up",bodyCue:"Griber hurtigt ud efter en kop, der er ved at vælte på bordet.",definition:'"Hov!" (og "Hovsa!") er danskernes bløde alarmklokke, når noget pludselig sker, når man opdager en lille fejl, eller når man kommer i tanke om et indskud.',talerUsage:'Som TALER: "Hov, jeg sagde tirsdag – jeg mente selvfølgelig onsdag!" (retter egen fejl) eller "Hov, jeg var lige ved at spilde!"',lytterUsage:'Som LYTTER: "Hov, du tabte vist din handske der!" (venlig opmærksomhed uden at skræmme).',trapTip:'På dansk siger man ofte "Hov, undskyld!" i stedet for bare "Undskyld", når man kommer til at støde let ind i nogen.',ttsText:"Hov! Jeg mente selvfølgelig på onsdag. Hov, du tabte din handske!",ttsRate:.95,ttsPitch:1.08},{num:13,id:"s13_hva_hae",sound:"Hva' / Hæ?",shortLabel:"Hva' / Hæ?",role:"lytter",turnAction:"Manglende forståelse og opfordring til gentagelse",intonation:"Kort, skarpt stigende spørgetone ↗",x:68,y:34,pointerDir:"down",bodyCue:"Læner sig frem med hånden bag øret og spørgende øjenbryn.",definition:`"Hva'?" (og det meget uformelle "Hæ?") er lytterens hurtige nødbremse, når man enten ikke hørte, hvad der blev sagt, eller slet ikke forstod det.`,talerUsage:`Kun som hurtig hale i uformelt sprog ("Det var sjovt, hva'?"), men som selvstændig lyd er det lytterens opklarings-signal.`,lytterUsage:`Som LYTTER: "Vi mødes ved indgang C." - "Hva'? Hvilken indgang sagde du?"`,trapTip:`Høfligheds-tip: "Hæ?" er meget uformelt (bruges mest mellem gode venner). Til fremmede eller på arbejde er "Hva'behar?" eller "Undskyld, hvad sagde du?" meget pænere!`,ttsText:"Hva? Hvad sagde du lige der?",ttsRate:.94,ttsPitch:1.12},{num:14,id:"s14_jamen",sound:"Jamen",shortLabel:"Jamen...",role:"taler",turnAction:"Blød indvending, tilføjelse eller igangsættelse af et svar",intonation:`Hurtigt sammensmeltet opstarts-lyd ("Jæm'n...") i starten af taleturen →`,x:73,y:52,pointerDir:"up",bodyCue:"Rækker en åben hånd frem for blødt at tage ordet eller svare.",definition:'"Jamen" (ja + men smeltet sammen til én lyd) gør både enighed og uenighed blødere i starten af en taletur.',talerUsage:'Som TALER (blød indvending): "Jamen, vi aftalte jo klokken to?" - eller (varm tilslutning): "Jamen, det lyder da som en super idé!"',lytterUsage:"Signalerer det præcise sekund, hvor lytteren skifter rolle og bliver TALER.",trapTip:'Uden "Jamen..." i starten kan en indvending eller et svar på dansk let komme til at lyde lidt brat.',ttsText:"Jamen det gør vi da bare! Jamen havde vi ikke aftalt i morgen?",ttsRate:.92,ttsPitch:1.02},{num:15,id:"s15_altsaa",sound:"Altså",shortLabel:"Altså...",role:"taler",turnAction:"Præcisering, uddybning eller markering af en vigtig pointe",intonation:'Blødt tryk på første stavelse ("AL-så...") efterfulgt af kort mikro-pause →',x:78,y:36,pointerDir:"down",bodyCue:"Gestikulerer forklarende med begge hænder for at samle sin pointe.",definition:'"Altså..." i starten af taleturen samler opmærksomheden og signalerer: "Nu skal jeg forklare dig, hvordan det i virkeligheden hænger sammen".',talerUsage:'Som TALER: "Altså, det er ikke fordi jeg ikke vil med – jeg har bare lovet at passe min niece."',lytterUsage:'Kan også bruges som mildt opgivende/kærligt udbrud: "Ej, altså!" eller "Dig, altså!".',trapTip:'Når "Altså" står allerførst, skifter det IKKE ordstillingen (ligesom "men" og "for"): "Altså, jeg kommer først kl. 16."',ttsText:"Altså, hvis du spørger mig, så er det en rigtig god plan.",ttsRate:.9,ttsPitch:1},{num:16,id:"s16_puha",sound:"Puha / Puh",shortLabel:"Puha! / Puh!",role:"begge",turnAction:"Lettelse, udmattelse eller overvældelse",intonation:'Kraftigt udåndet p-pust efterfulgt af faldende "-ha" ↘',x:83,y:64,pointerDir:"up",bodyCue:"Tørrer sveden af panden med håndryggen efter at have båret en tung kasse.",definition:'"Puha!" (og "Pyha!") lukker trykket ud af ballonen, når noget er fysisk hårdt, meget varmt, overvældende – eller når man ånder lettet op.',talerUsage:'Som TALER: "Puha, jeg nåede lige toget i sidste sekund!" eller "Puha, hvor er der varmt herinde!"',lytterUsage:'Som LYTTER (empatisk spejling): Kollegaen siger: "Jeg har haft 8 møder i træk i dag." - Du svarer: "Puha! Så trænger du da vist til en kop kaffe!"',trapTip:'"Puha" kan også bruges om dårlig lugt ("Puha, her lugter af røg!").',ttsText:"Puha, det var en lang trappe! Puha, det lyder godt nok hårdt!",ttsRate:.9,ttsPitch:.96},{num:17,id:"s17_uha",sound:"Uha / Uh",shortLabel:"Uha! / Uh!",role:"begge",turnAction:"Bekymring, spænding eller ubehag ved noget, der bliver sagt",intonation:'Spændt, rundet u-lyd med lille løft eller gys ("U-ha!" ↗↘)',x:86,y:34,pointerDir:"down",bodyCue:"Trækker skuldrene lidt op og folder hænderne i spændt bekymring.",definition:'"Uha!" (og "Uh!") bruges, når noget lyder farligt, glat, dyrt, spændende eller lidt ubehageligt.',talerUsage:'Som TALER: "Uha, det er glat på cykelstien i morges – pas på derude!"',lytterUsage:'Som LYTTER: "Jeg skal til tandlægen og rodbehandles kl. 14." - "Uha! Det misunder jeg dig ikke!"',trapTip:'Læg mærke til forskellen: "Puha" = udmattelse/varme/lettelse (puster ud). "Uha" = bekymring/spænding/ubehag (trækker sig let sammen).',ttsText:"Uha, det lyder farligt i det glatte føre!",ttsRate:.9,ttsPitch:1.06},{num:18,id:"s18_oev",sound:"Øv",shortLabel:"Øv!",role:"begge",turnAction:"Skuffelse eller medfølelse over et dårligt udfald",intonation:"Kort eller trukket ud faldende [øw]-lyd ↘",x:89,y:73,pointerDir:"up",bodyCue:"Kigger slukøret ned på kagen, der lige er faldet på gulvet.",definition:'"Øv!" er et unikt og ekstremt almindeligt dansk lydord for skuffelse, ærgrelse og uheld – både på egne og andres vegne.',talerUsage:'Som TALER: "Øv, nu begynder det at regne, lige når vi skal grille!"',lytterUsage:'Som LYTTER (hurtig medfølelse): "Koncerten blev desværre aflyst." - "Ej, øv! Hvor ærgerligt for jer!"',trapTip:'Man kan også sige "Sikke en øv-dag" eller "Øv bøv" (lidt barnligt/humoristisk) på dansk.',ttsText:"Øv! Hvor er det altså ærgerligt!",ttsRate:.9,ttsPitch:.94},{num:19,id:"s19_ih",sound:"Ih",shortLabel:"Ih!",role:"lytter",turnAction:"Begejstring, overvældelse eller mild irritation",intonation:'Lys, høj og lang [iː]-lyd ("Ih, hvor flot!" ↗↘)',x:92,y:45,pointerDir:"down",bodyCue:"Klapper begejstret hænderne sammen over en gave eller overraskelse.",definition:'"Ih!" er en lys, energisk reaktionslyd, der oftest udtrykker varm taknemmelighed og begejstring (eller sammen med "altså": mild irritation).',talerUsage:'Som taler mest i faste udbrud som "Ih altså, nu driller computeren igen!"',lytterUsage:'Som LYTTER / MODTAGER: "Vi har købt blomster med til dig." - "Ih, tusind tak! Hvor er I søde!" / "Ih, hvor glæder jeg mig!"',trapTip:'"Ih, tak skal du have!" får en tak til at lyde ekstra hjertelig og levende på dansk.',ttsText:"Ih, tusind tak skal du have! Hvor er det flot!",ttsRate:.94,ttsPitch:1.15},{num:20,id:"s20_tsk",sound:"Tsk",shortLabel:"Tsk!",role:"begge",turnAction:"Smaskelyd med tungen; udtrykker irritation, misbilligelse eller ærgrelse",intonation:'Kort klik-/smaskelyd med tungespidsen mod fortænderne (ofte 1 eller 2 gange: "tsk-tsk")',x:94,y:62,pointerDir:"up",bodyCue:"Kigger på uret og ryster let på hovedet med sammenpressede læber.",definition:'"Tsk" (tungeklik på indånding) er en ikke-vokal lyd, der udtrykker hovedrystende misbilligelse, irritation eller "det var dog utroligt".',talerUsage:'Som TALER: Kigger på sin telefon eller et forsinket tog: "Tsk... nu er linje B forsinket igen!"',lytterUsage:'Som LYTTER (solidarisk forargelse med taleren): "Han kørte bare videre uden at holde tilbage." - "Tsk! Det er simpelthen for dårligt!"',trapTip:'Brug kun "Tsk" når du er forarget PÅ VEGNE AF samtalepartneren (eller over et fælles problem) – hvis du siger "Tsk" AD din samtalepartner, virker det meget nedladende!',ttsText:"Tsk, tsk, det er simpelthen for dårligt!",ttsRate:.88,ttsPitch:.95}],ue=[{num:1,role:"taler",context:"Du er ved at give dit telefonnummer i telefonen, men skal lige tænke et sekund midt i tallene uden at miste taleturen.",speakerA:'Receptionist: "Hvad er de sidste fire cifre i dit nummer?"',speakerB:'Dig (Taler): "Det er 42... ___... 89."',options:["s1_oehm","s2_mhm","s7_aha","s18_oev"],answerId:"s1_oehm",explanation:'"Øh / Øhm" er talerens tænkepause-lyd, som viser, at du stadig er i gang med at svare.'},{num:2,role:"lytter",context:"Din kollega fortæller engageret om sin weekend. Du vil vise med lukket mund, at du følger interesseret med, uden at afbryde.",speakerA:'Kollega: "...og så sejlede vi ellers ud fra havnen klokken otte om morgenen..."',speakerB:'Dig (Lytter, nikker roligt): "___"',options:["s2_mhm","s1_oehm","s12_hov","s13_hva_hae"],answerId:"s2_mhm",explanation:'"Mm / Mhm" er det klassiske danske lyttesignal ("jeg følger med, fortsæt bare").'},{num:3,role:"begge",context:'En sælger påstår, at en brugt cykel uden bremser er "helt som ny". Du stryger dig over hagen og udtrykker eftertænksom skepsis.',speakerA:'Sælger: "Den fejler absolut ingenting!"',speakerB:'Dig (Eftertænksom / skeptisk): "___... forhjulet ser nu ret skævt ud."',options:["s3_hmm","s19_ih","s7_aha","s2_mhm"],answerId:"s3_hmm",explanation:'"Hm / Hmm" viser overvejelse, eftertænksomhed eller mild skepsis.'},{num:4,role:"begge",context:"En medkursist fortæller dig en helt uventet nyhed om, at skolen flytter i nye lokaler i næste måned.",speakerA:'Medkursist: "Har du hørt, at vi får helt nye klasselokaler fra den 1.?"',speakerB:'Dig (Overrasket): "___! Det anede jeg slet ikke!"',options:["s4_naa","s1_oehm","s11_tja_tjo","s20_tsk"],answerId:"s4_naa",explanation:'Et kort, stigende "Nå!" er danskernes hurtigste reaktion på ny og overraskende information.'},{num:5,role:"lytter",context:"Din ven er lidt bekymret for, om maden til festen rækker. Du vil berolige ham lidt overbærende og bekræftende.",speakerA:'Ven: "Tror du nu også, der er kartofler nok til alle?"',speakerB:'Dig (Lytter): "___, der er masser af mad – tag det helt roligt!"',options:["s5_jajaja","s13_hva_hae","s17_uha","s18_oev"],answerId:"s5_jajaja",explanation:'"Ja / Jaja" bruges både til almindelig enighed og til varm, lidt overbærende beroligelse ("jaja, det skal nok gå").'},{num:6,role:"lytter",context:'I sidder stille over en kop kaffe og kigger ud på efterårsregnen. Din ven siger stille: "Tiden går godt nok hurtigt i år." Du svarer med en stille nordisk lyd på indåndingen.',speakerA:'Ven: "Tiden går godt nok hurtigt i år..."',speakerB:'Dig (Lytter, på indånding): "___... det må man sige."',options:["s6_indaanding_ja","s12_hov","s13_hva_hae","s19_ih"],answerId:"s6_indaanding_ja",explanation:'Indåndings-"ja" (.hja) udtrykker stille, dyb enighed, genkendelse og eftertanke i rolige samtaler.'},{num:7,role:"lytter",context:"IT-supporteren viser dig, at skærmen kun var sort, fordi stikket under bordet sad løst. Pludselig ser du sammenhængen!",speakerA:'IT-supporter: "Se her – strømstikket under hæve-sænkebordet var gledet ud."',speakerB:'Dig (Lytter): "___! Så er det jo klart, at skærmen ikke tændte!"',options:["s7_aha","s11_tja_tjo","s18_oev","s13_hva_hae"],answerId:"s7_aha",explanation:'"Aha!" markerer pludselig logisk forståelse eller erkendelse af en ny sammenhæng.'},{num:8,role:"lytter",context:"Din kollega fortæller trist, at hendes nye elcykel blev stjålet foran supermarkedet i går. Du vil udtrykke stærk medfølelse og vantro!",speakerA:'Kollega: "Min helt nye elcykel blev stjålet i går aftes."',speakerB:'Dig (Lytter): "___, hvor ærgerligt! Var den låst?"',options:["s8_nej_naeh","s2_mhm","s7_aha","s11_tja_tjo"],answerId:"s8_nej_naeh",explanation:'På dansk bruges "Nej! / Næh!" som følelsesladet lytter-udbrud for vantro, overraskelse og medfølelse ("Nej, hvor ærgerligt!").'},{num:9,role:"begge",context:"Din ven fortæller en helt vild historie om, at han mødte sin gamle folkeskolelærer midt i en landsby i Vietnam!",speakerA:'Ven: "...og så stod min gamle matematiklærer simpelthen i køen foran mig i Hanoi!"',speakerB:'Dig (Forundret forstærkning): "___, det mener du ikke?! Hvor er det vildt!"',options:["s9_ej","s1_oehm","s11_tja_tjo","s20_tsk"],answerId:"s9_ej",explanation:'"Ej!" bruges til forundring, legende protest eller til at forstærke en følelsesreaktion ("Ej, det mener du ikke!").'},{num:10,role:"begge",context:"En kollega har taget sin 8 uger gamle hundehvalp med forbi gårdhaven, og den lægger hovedet på dine sko.",speakerA:'Kollega: "Må jeg præsentere vores nye lille hvalp, Balder?"',speakerB:'Dig (Smelter af begejstring/omsorg): "___, hvor er den bare nuttet!"',options:["s10_aarh","s13_hva_hae","s17_uha","s20_tsk"],answerId:"s10_aarh",explanation:'"Åh / Årh" udtrykker varm medfølelse, omsorg, lettelse eller begejstring.'},{num:11,role:"taler",context:"Din nabo spørger, om du tror, det bliver tørvejr hele weekenden. Du tvivler og vil kun svare halvhjertet/forbeholdent.",speakerA:'Nabo: "Tror du, vi slipper helt for regn på lørdag?"',speakerB:'Dig (Taler): "___... de lovede vist enkelte byger sidst på eftermiddagen."',options:["s11_tja_tjo","s7_aha","s12_hov","s19_ih"],answerId:"s11_tja_tjo",explanation:'"Tja / Tjo" er talerens klassiske lyd til tvivl, forbehold eller halvhjertet enighed.'},{num:12,role:"begge",context:"En person foran dig i bussen rejser sig, og du ser, at hans nøglebundt glider ud af lommen og falder ned på sædet.",speakerA:"(Nøglebundtet lander på bussædet)",speakerB:'Dig (Pludselig opmærksomhed): "___! Du tabte vist dine nøgler der!"',options:["s12_hov","s6_indaanding_ja","s11_tja_tjo","s16_puha"],answerId:"s12_hov",explanation:'"Hov!" skaber hurtig, venlig opmærksomhed, når man opdager en fejl eller et uheld.'},{num:13,role:"lytter",context:"I står på en larmende togstation, og din ven siger noget lavt, som drukner i højttalerstøjen.",speakerA:'Ven: "(Mumler lavt i støjen) ...vi tager spor 7..."',speakerB:'Dig (Lytter, hånden bag øret): "___? Hvilket spor sagde du?"',options:["s13_hva_hae","s2_mhm","s6_indaanding_ja","s16_puha"],answerId:"s13_hva_hae",explanation:`"Hva'? / Hæ?" markerer manglende hørelse/forståelse og beder taleren om at gentage.`},{num:14,role:"taler",context:"Din kollega siger, at I ikke har mere printerpapir, men du vil blødt indvende, at du lige har stillet to nye kasser ind i skabet.",speakerA:'Kollega: "Vi er desværre løbet helt tør for printerpapir."',speakerB:'Dig (Taler): "___ jeg stillede da to nye kasser ind i skabet i morges?"',options:["s14_jamen","s2_mhm","s18_oev","s20_tsk"],answerId:"s14_jamen",explanation:'"Jamen..." indleder en blød indvending, en tilføjelse eller et venligt svar uden at virke hård.'},{num:15,role:"taler",context:"Du vil uddybe og præcisere over for dit team, hvad der er den allervigtigste pointe i dagens plan.",speakerA:'Kollega: "Hvad skal vi fokusere mest på først?"',speakerB:'Dig (Taler): "___, det vigtigste i dag er, at vi får sendt invitationerne ud inden kl. 12."',options:["s15_altsaa","s7_aha","s13_hva_hae","s18_oev"],answerId:"s15_altsaa",explanation:'"Altså..." samler opmærksomheden, når taleren vil præcisere, uddybe eller fremhæve en pointe.'},{num:16,role:"begge",context:"Du har lige båret tre tunge flyttekasser op på 4. sal i sommervarmen og sætter dem endelig ned på gulvet.",speakerA:"(Sætter den sidste tunge kasse ned på 4. sal)",speakerB:'Dig (Udmattet & lettet): "___! Det var godt nok en varm omgang!"',options:["s16_puha","s7_aha","s11_tja_tjo","s13_hva_hae"],answerId:"s16_puha",explanation:'"Puha / Puh" udtrykker fysisk udmattelse, varme, overvældelse eller lettelse.'},{num:17,role:"begge",context:"Din nabo fortæller, at der er meldt isslag og spejlglatte veje i morgen tidlig, hvor du skal køre på arbejde kl. 6.",speakerA:'Nabo: "Vejrudsigten melder om isslag og spejlglatte veje i morgen tidlig."',speakerB:'Dig (Bekymret): "___! Så må jeg hellere køre hjemmefra i rigtig god tid."',options:["s17_uha","s2_mhm","s5_jajaja","s19_ih"],answerId:"s17_uha",explanation:'"Uha / Uh" udtrykker bekymring, spænding eller ubehag ved noget, der bliver sagt.'},{num:18,role:"begge",context:"I kommer ned til bageren søndag morgen, men ser et skilt på døren om, at alle kanelsnegle lige er blevet udsolgt.",speakerA:'Bagerjomfru: "Vi har desværre lige solgt den allersidste kanelsnegl."',speakerB:'Dig (Skuffet): "___! Det var ellers lige dem, vi var kommet efter."',options:["s18_oev","s7_aha","s16_puha","s19_ih"],answerId:"s18_oev",explanation:'"Øv!" er det klassiske danske lydord for skuffelse eller medfølelse over et ærgerligt udfald.'},{num:19,role:"lytter",context:"Dine kolleger overrasker dig med morgenbrød og flag på dit skrivebord på din fødselsdag.",speakerA:'Kolleger: "Tillykke med fødselsdagen! Vi har dækket op til dig herhenne!"',speakerB:'Dig (Modtager, begejstret): "___, hvor er I bare søde! Tusind tak!"',options:["s19_ih","s3_hmm","s11_tja_tjo","s20_tsk"],answerId:"s19_ih",explanation:'"Ih!" udtrykker lys, spontan begejstring og overvældet taknemmelighed ("Ih, tusind tak!").'},{num:20,role:"begge",context:"Din ven fortæller, at en bilist parkerede lige foran deres indkørsel og nægtede at flytte bilen. Du klikker misbilligende med tungen i solidaritet.",speakerA:'Ven: "...og så nægtede han simpelthen at flytte bilen fra vores indkørsel!"',speakerB:'Dig (Misbilligende tungeklik): "___! Nogle mennesker tænker altså kun på sig selv."',options:["s20_tsk","s2_mhm","s7_aha","s19_ih"],answerId:"s20_tsk",explanation:'"Tsk" (smaskelyd med tungen) udtrykker irritation, misbilligelse eller hovedrystende ærgrelse.'}],Tt=[{id:"taler_hold_take",icon:"",label:"TALER: Tager ordet, holder tænkepause eller indleder svar",role:"taler"},{id:"taler_own_emotion",icon:"",label:"TALER: Udtrykker egen følelse, tvivl eller opdagelse i egen tale",role:"taler"},{id:"lytter_backchannel",icon:"",label:'LYTTER: Stille opbakning, forståelse eller opklaring ("fortsæt")',role:"lytter"},{id:"lytter_empathy",icon:"",label:"LYTTER: Spejler talerens historie med medfølelse, overraskelse eller begejstring",role:"lytter"}],pe=[{quote:'A: "Jeg har slæbt mursten i haven hele weekenden." - B: "Puha! Så må du da være helt øm i ryggen i dag!"',signal:"Puha! (brugt af B)",correctAction:"lytter_empathy",explanation:'"Puha" er en "Begge"-lyd! Her bruger B den som LYTTER til empatisk at spejle, hvor hårdt A har arbejdet.'},{quote:'A (tørrer panden efter cykelturen): "Puha, der var strid modvind hele vejen langs søerne i morges!"',signal:"Puha! (brugt af A)",correctAction:"taler_own_emotion",explanation:'Her bruger A samme lyd ("Puha!") som TALER til at beskrive sin egen fysiske udmattelse og lettelse.'},{quote:'A: "Vi skal mødes med kunden klokken... øhm... halv elleve inde i byen."',signal:"Øhm...",correctAction:"taler_hold_take",explanation:'Taleren bruger "Øhm..." til at HOLDE taleturen åben under en tænkepause.'},{quote:'A: "Det har godt nok været et langt år..." - B (på stille indånding): ".hja... det må man sige."',signal:'Indåndings-"ja"',correctAction:"lytter_backchannel",explanation:'Indåndings-"ja" er et rendyrket, lavmælt LYTTER-signal for stille enighed og eftertanke.'},{quote:'A: "Vores fly til Málaga blev aflyst, da vi stod i lufthavnen." - B: "Ej, øv! Hvor er det synd for jer!"',signal:"Ej, øv! (brugt af B)",correctAction:"lytter_empathy",explanation:`B bruger "Begge"-lydene "Ej!" og "Øv!" som LYTTER til at vise varm medfølelse med A's uheld.`},{quote:'A (kigger ud ad vinduet): "Øv, nu begynder det at styrtregne, lige før jeg skal cykle hjem!"',signal:"Øv! (brugt af A)",correctAction:"taler_own_emotion",explanation:'Her bruger A "Øv!" som TALER til at udtrykke sin egen skuffelse over regnvejret.'},{quote:'A: "Synes du, vi skal vælge den dyre model?" - B: "Tja... den billige kan jo egentlig det samme."',signal:"Tja...",correctAction:"taler_own_emotion",explanation:'B tager taleturen med "Tja..." for at udtrykke tvivl, forbehold og en forsigtig vurdering.'},{quote:'A: "Når du drejer nøglen til venstre, deaktiverer du alarmen." - B: "Aha! Nu giver det hele mening!"',signal:"Aha!",correctAction:"lytter_backchannel",explanation:'Lytteren kvitterer med "Aha!", da den logiske sammenhæng pludselig falder på plads.'},{quote:'A: "Jeg sagde vist, at mødet var i lokale 4 – hov, det er selvfølgelig i lokale 7!"',signal:"Hov! (brugt af A)",correctAction:"taler_own_emotion",explanation:'Taleren bruger "Hov!" midt i sin egen sætning, da han pludselig opdager sin egen fejl.'},{quote:'A: "Vi har købt din yndlingskage med til kaffen!" - B: "Ih, hvor er I bare betænksomme!"',signal:"Ih!",correctAction:"lytter_empathy",explanation:'B reagerer som modtager/lytter med et lyst "Ih!" for at vise spontan begejstring og taknemmelighed.'},{quote:'A: "Vi når det aldrig inden deadline." - B: "Jamen vi har da hele torsdagen til at gøre det færdigt?"',signal:"Jamen...",correctAction:"taler_hold_take",explanation:'B tager taleturen med "Jamen..." for at komme med en blød, beroligende indvending.'},{quote:'A: "Jeg skal holde oplæg for 200 mennesker i morgen." - B: "Uha! Er du spændt?"',signal:"Uha! (brugt af B)",correctAction:"lytter_empathy",explanation:`B bruger "Uha!" som lytter til at leve sig ind i spændingen og nerverne omkring A's store oplæg.`}],Ce="GIUuCmSt5uI",Fe=[{num:1,id:"naa_1_aha",label:"1. Nåååh! (okay)",badgeText:"Nåååh! (okay) = når man pludselig forstår noget",role:"lytter",startSec:20,endSec:41,timeLabel:"0:20",curve:"M10,10 Q42,8 90,30",color:"#06b6d4",quoteFromVideo:'"Nåååh, okay! Nu forstår jeg! Ah, nu giver det mening!"',bodyLanguage:"Øjnene lyser op, hovedet vipper bagover i et stort anerkendende nik.",meaning:"Lytteren får en pludselig aha-oplevelse (fx læreren der pludselig forstår, hvad du mente på dansk).",ttsSample:"Nåååh, okay! Nu forstår jeg dig!"},{num:2,id:"naa_2_soed",label:"2. Nåårh! (hvor er den sød)",badgeText:"Nåårh! (hvor er den sød)",role:"lytter",startSec:41,endSec:55,timeLabel:"0:41",curve:"M10,14 Q45,28 90,33",color:"#f472b6",quoteFromVideo:'"Nåårh, hvor er den sød! Nåårh..."',bodyLanguage:"Hovedet lægges blødt på skrå med et varmt, smeltende ansigtsudtryk.",meaning:"Varm følelses- og lytterreaktion når man ser en baby, en lille hundehvalp eller noget rørende.",ttsSample:"Nåårh, hvor er den sød!"},{num:3,id:"naa_3_skeptisk",label:"3. Nårrh... (skeptisk / uenig)",badgeText:"Nårrh = hvis man er meget uenig med en person / hvis han siger noget mærkeligt",role:"lytter",startSec:56,endSec:71,timeLabel:"0:56",curve:"M10,22 Q35,14 60,26 T90,22",color:"#f87171",quoteFromVideo:'"Nårrh... nåh... Ej, det lyder mærkeligt. Nåh, ej, det kan ikke passe!"',bodyLanguage:"Rynkede øjenbryn, sammenknebent blik og skeptisk hovedrysten.",meaning:"Lytteren tvivler stærkt eller er uenig i det, den anden lige har påstået.",ttsSample:"Nårrh, ej, det lyder mærkeligt, det kan ikke passe."},{num:4,id:"naa_4_husker",label:"4. Nåå ja! (kommer i tanke om noget)",badgeText:"Nå (ja) = kommer i tanke om noget vigtigt",role:"taler",startSec:71,endSec:81,timeLabel:"1:11",curve:"M10,30 L35,8 L90,26",color:"#f59e0b",quoteFromVideo:'"(Gisp!) Nååå ja! Ej! Nååå ja, øj!"',bodyLanguage:"Begge hænder ryger op til hovedet/tindingerne med store øjne.",meaning:"Taleren kommer pludselig i tanke om noget vigtigt, man havde glemt.",ttsSample:"Nååå ja! Ej, det havde jeg helt glemt!"},{num:5,id:"naa_5_overrasket",label:"5. Nå! (da) (overrasket & interesseret)",badgeText:"Nå! (da) = overrasket over noget",role:"lytter",startSec:82,endSec:97,timeLabel:"1:22",curve:"M10,32 Q48,28 88,7",color:"#38bdf8",quoteFromVideo:'"Nå! Ej! Nå! (når de er overraskede eller interesserede)"',bodyLanguage:"Højt løftede øjenbryn, åben mund og vågent, nysgerrigt blik.",meaning:"Lytteren reagerer spontant på en spændende eller helt ny oplysning.",ttsSample:"Nå! Ej, hvor spændende!"},{num:6,id:"naa_6_kom_nu",label:"6. Nå! (kom nu / utålmodig)",badgeText:"Nå (kom nu) = når man vil gå / er utålmodig",role:"taler",startSec:98,endSec:107,timeLabel:"1:38",curve:"M10,14 L65,32",color:"#fb923c",quoteFromVideo:'"Nå... øh, kom nu! Nå, skal vi gå? Nå!"',bodyLanguage:"Kigger utålmodigt til siden, vinker med hånden og sætter hænderne i siden.",meaning:"Taleren vil videre, gider ikke vente længere og sætter handling i gang.",ttsSample:"Nå, kom nu! Skal vi gå?"},{num:7,id:"naa_7_hvassaa",label:"7. Nå, hvad så? (hvasså)",badgeText:"Nå (hvasså)? = er der sket noget nyt / hvordan går det?",role:"taler",startSec:108,endSec:121,timeLabel:"1:48",curve:"M10,24 L45,22 L88,10",color:"#facc15",quoteFromVideo:'"Nå, hvad så? (= Hvordan går det? Er der sket noget nyt?)"',bodyLanguage:"Sætter sig frisk ved frokostbordet med et stort, åbent smil.",meaning:"Talerens klassiske danske samtale-åbner ved frokostbordet eller når man mødes.",ttsSample:"Nå, hvad så? Hvordan går det?"},{num:8,id:"naa_8_lytter",label:"8. Nåå... (aktiv lytter-snak)",badgeText:"Nåå... = når en dansker lytter til din snak",role:"lytter",startSec:121,endSec:140,timeLabel:"2:01",curve:"M10,22 Q35,17 60,22 T90,19",color:"#22d3ee",quoteFromVideo:'"Nå... mm, nå... nå, ja (= Ja, jeg lytter! Jeg er interesseret i, hvad du siger)"',bodyLanguage:"Rolig øjenkontakt og bløde, rytmiske nik uden at afbryde.",meaning:"Ren aktiv lytning (backchanneling), der holder taleren trygt i gang.",ttsSample:"Nå... mm, nå... ja, jeg lytter."},{num:9,id:"naa_9_rolig_nu",label:"9. Nå nå (rolig nu / stop diskussion)",badgeText:"Nå nå (rolig nu)... : uenig eller hvis du synes, den anden skal stoppe diskussionen",role:"lytter",startSec:141,endSec:153,timeLabel:"2:21",curve:"M10,16 L40,28 M52,16 L85,28",color:"#a78bfa",quoteFromVideo:'"Nå, nå-nå... nå-nå, mm, okay... nå-nå."',bodyLanguage:"Kigger lidt væk, puster roligt ud og dæmper gemytterne.",meaning:'Dobbelt "Nå nå" bruges til at nedtrappe en uenighed eller lukke en skør påstand ned.',ttsSample:"Nå nå, rolig nu, okay, nå nå."},{num:10,id:"naa_10_taget_fejl",label:"10. Nå (nej)... (vi har taget fejl!)",badgeText:"Nå (nej)... = når vi godt kan se, at vi har taget fejl",role:"taler",startSec:154,endSec:168,timeLabel:"2:34",curve:"M10,12 Q45,24 90,32",color:"#4ade80",quoteFromVideo:'"Nåå nej, nej, det er jo rigtigt, undskyld! Du har ret – nå nej."',bodyLanguage:"Hånden på brystet og panden med et varmt, undskyldende smil.",meaning:"Taleren indrømmer sin fejl i en diskussion og giver samtalepartneren ret.",ttsSample:"Nåå nej, det er jo rigtigt, undskyld! Du har ret."}],Ke=[{isNaaVideo:!0,videoStart:20,videoEnd:41,videoTimeLabel:"0:20–0:41",role:"lytter",title:"1. Video-case (0:20): Når læreren pludselig forstår dig",situation:'Du prøver at forklare din dansklærer noget på dansk. Lige pludselig falder tiøren for læreren, og det hele giver mening! Hvilket "Nå" bruger hun i videoen?',ttsSample:"Nåååh, okay! Nu forstår jeg dig!",correctIdx:0,variants:[{label:"Nåååh! (okay) - langt & åbent ⌒↘",curve:"M10,10 Q42,8 90,30",color:"#4ade80",meaning:'Pludselig aha-forståelse: "Ah, nu giver det mening!"'},{label:"Nårrh... - lavt & skeptisk ~",curve:"M10,22 Q35,14 60,26 T90,22",color:"#f87171",meaning:'Uenig / tvivlende: "Det kan ikke passe"'},{label:"Nå! (kom nu) - kort & bestemt ↓",curve:"M10,14 L65,32",color:"#f59e0b",meaning:'Utålmodig: "Vi skal gå nu"'},{label:"Nå nå... - dobbelt & dæmpende ↘↘",curve:"M10,16 L40,28 M52,16 L85,28",color:"#a78bfa",meaning:'"Rolig nu, stop diskussionen"'}],explanation:'I videoen (0:20) trækker hun vokalen langt ud med åben mund: "Nåååh, okay! Nu forstår jeg!" – det klassiske danske lytter-signal for pludselig forståelse.'},{isNaaVideo:!0,videoStart:41,videoEnd:55,videoTimeLabel:"0:41–0:55",role:"lytter",title:"2. Video-case (0:41): Når danskere ser en lille hund eller en baby",situation:'En kollega viser et billede af sin nyfødte baby eller en lille hundehvalp. Hvordan lyder danskerens "Nå" her ifølge videoen?',ttsSample:"Nåårh, hvor er den sød!",correctIdx:1,variants:[{label:"Nå! (da) - kort & brat stigende ↗",curve:"M10,32 Q48,28 88,7",color:"#38bdf8",meaning:"Fakta-overraskelse over noget nyt"},{label:"Nåårh! - blødt, langt & r-farvet faldende ↘",curve:"M10,14 Q45,28 90,33",color:"#4ade80",meaning:'Varme & nuttethed: "Hvor er den sød!"'},{label:"Nå, hvad så? - frisk & åbent →↗",curve:"M10,24 L45,22 L88,10",color:"#f59e0b",meaning:"Samtale-åbner ved frokostbordet"},{label:"Nårrh... - rynkede bryn ~",curve:"M10,22 Q35,14 60,26 T90,22",color:"#f87171",meaning:"Skepsis og uenighed"}],explanation:'I videoen (0:41) lægger hun hovedet på skrå og siger med blød, dybt faldende stemme: "Nåårh, hvor er den sød!"'},{isNaaVideo:!0,videoStart:56,videoEnd:71,videoTimeLabel:"0:56–1:11",role:"lytter",title:"3. Video-case (0:56): Når nogen siger noget mærkeligt eller usandt",situation:'En bekendt påstår noget helt usandsynligt, og du er slet ikke sikker på, at det kan passe. Hvilket "Nå" viser denne skepsis i videoen?',ttsSample:"Nårrh, ej, det lyder mærkeligt. Det kan ikke passe.",correctIdx:2,variants:[{label:"Nåå... (mm, nå) - bløde lytter-nik →",curve:"M10,22 Q35,17 60,22 T90,19",color:"#38bdf8",meaning:"Stille aktiv lytning"},{label:"Nåå ja! - højt gisp ↗↘",curve:"M10,30 L35,8 L90,26",color:"#f59e0b",meaning:"Kommer pludselig i tanke om noget glemt"},{label:"Nårrh... / Nåh? - sammenknebent & tvivlende ~",curve:"M10,22 Q35,14 60,26 T90,22",color:"#4ade80",meaning:'Uenig / skeptisk: "Ej, det lyder mærkeligt!"'},{label:"Nåå nej... - hånden på brystet ↘",curve:"M10,12 Q45,24 90,32",color:"#a78bfa",meaning:"Indrømmer at man selv tog fejl"}],explanation:'I videoen (0:56) rynker hun brynene og siger et tvivlende "Nårrh... nåh... ej, det lyder mærkeligt, det kan ikke passe!"'},{isNaaVideo:!0,videoStart:71,videoEnd:81,videoTimeLabel:"1:11–1:21",role:"taler",title:"4. Video-case (1:11): Når du pludselig kommer i tanke om noget vigtigt!",situation:"Midt i samtalen slår det dig pludselig, at du har glemt en vigtig aftale! Hvad udbryder du med hænderne op til hovedet?",ttsSample:"Nååå ja! Ej, nåå ja!",correctIdx:0,variants:[{label:"Nåå ja! - pludseligt gisp + højt udbrud ↗↘",curve:"M10,30 L35,8 L90,26",color:"#4ade80",meaning:'Pludselig erindring: "Det havde jeg glemt!"'},{label:"Nå nå... - roligt dæmpende ↘↘",curve:"M10,16 L40,28 M52,16 L85,28",color:"#a78bfa",meaning:"Dæmper en diskussion"},{label:"Nåårh! - blødt smeltende ↘",curve:"M10,14 Q45,28 90,33",color:"#f472b6",meaning:'"Hvor er den sød"'},{label:"Nå! (kom nu) - kort & utålmodigt ↓",curve:"M10,14 L65,32",color:"#f87171",meaning:"Vil have de andre med ud ad døren"}],explanation:'I videoen (1:11) gisper hun og tager hænderne op til hovedet: "Nååå ja! Ej! Nåå ja!" – signalet når man pludselig husker noget vigtigt.'},{isNaaVideo:!0,videoStart:82,videoEnd:97,videoTimeLabel:"1:22–1:37",role:"lytter",title:"5. Video-case (1:22): Når du fortæller noget spændende eller helt nyt",situation:"Du fortæller en dansk kollega en helt ny og spændende nyhed. Hvordan reagerer danskeren for at vise overraskelse og interesse?",ttsSample:"Nå! Ej! Nå!",correctIdx:1,variants:[{label:"Nå (kom nu) - kort & faldende med suk ↓",curve:"M10,14 L65,32",color:"#f87171",meaning:"Utålmodighed"},{label:"Nå! (da) - kort, brat stigende & store øjne ↗",curve:"M10,32 Q48,28 88,7",color:"#4ade80",meaning:"Spontan overraskelse & vågen interesse"},{label:"Nåå nej... - undskyldende faldende ↘",curve:"M10,12 Q45,24 90,32",color:"#f59e0b",meaning:"Erkender egen fejl"},{label:"Nå nå... - dobbelt afvæbnende ↘↘",curve:"M10,16 L40,28 M52,16 L85,28",color:"#a78bfa",meaning:"Stop diskussionen"}],explanation:'I videoen (1:22) spærrer hun øjnene op med et kort, stigende "Nå! Ej! Nå!" – det viser taleren, at nyheden er spændende.'},{isNaaVideo:!0,videoStart:98,videoEnd:107,videoTimeLabel:"1:38–1:47",role:"taler",title:"6. Video-case (1:38): Når man ikke vil vente mere og vil afsted",situation:'Familien står i entréen, bussen kører lige om lidt, og de andre nøler stadig. Hvilket "Nå" bruger taleren i videoen?',ttsSample:"Nå, kom nu! Nå, skal vi gå?",correctIdx:3,variants:[{label:"Nåååh! (okay) - lang aha-lyd ⌒↘",curve:"M10,10 Q42,8 90,30",color:"#38bdf8",meaning:"Pludselig forståelse"},{label:"Nåårh! - varmt & blødt ↘",curve:"M10,14 Q45,28 90,33",color:"#f472b6",meaning:"Når man ser en hundehvalp"},{label:"Nåå... (mm, nå) - stille lytter-nik →",curve:"M10,22 Q35,17 60,22 T90,19",color:"#22d3ee",meaning:"Aktiv lytning"},{label:"Nå! (kom nu / skal vi gå?) - kort & bestemt ↓",curve:"M10,14 L65,32",color:"#4ade80",meaning:'Utålmodig igangsætter: "Vi skal afsted nu!"'}],explanation:'I videoen (1:38) sætter hun hænderne i siden og vinker: "Nå... kom nu! Nå, skal vi gå?" – et kort, handlekraftigt taler-signal.'},{isNaaVideo:!0,videoStart:108,videoEnd:121,videoTimeLabel:"1:48–2:01",role:"taler",title:"7. Video-case (1:48): Når en dansker sætter sig ved frokostbordet",situation:'Din kollega sætter sig ned ved frokostbordet med sin madpakke og vil starte en hyggelig snak ("Hvordan går det? Er der sket noget nyt?"). Hvad siger hun?',ttsSample:"Nå, hvad så? Hvordan går det?",correctIdx:0,variants:[{label:"Nå, hvad så? (hvasså) - frisk & åbent →↗",curve:"M10,24 L45,22 L88,10",color:"#4ade80",meaning:'Samtale-åbner: "Er der sket noget nyt / hvordan går det?"'},{label:"Nårrh... - skeptisk & lavt ~",curve:"M10,22 Q35,14 60,26 T90,22",color:"#f87171",meaning:"Tvivl og uenighed"},{label:"Nåå nej... - undskyldende ↘",curve:"M10,12 Q45,24 90,32",color:"#f59e0b",meaning:"Indrømmer fejl"},{label:"Nå nå... - dæmpende ↘↘",curve:"M10,16 L40,28 M52,16 L85,28",color:"#a78bfa",meaning:"Stopper en diskussion"}],explanation:'I videoen (1:48) smiler hun stort ved frokostbordet: "Nå, hvad så?" (udtalt "Nå, hvasså?") – danskernes foretrukne uformelle samtale-starter.'},{isNaaVideo:!0,videoStart:121,videoEnd:140,videoTimeLabel:"2:01–2:20",role:"lytter",title:"8. Video-case (2:01): Når en dansker bare lytter interesseret til din snak",situation:"Du er i gang med at fortælle en længere historie, og danskeren over for dig nikker roligt og siger små, bløde lyde undervejs uden at afbryde dig.",ttsSample:"Nå... mm, nå... nå, ja.",correctIdx:2,variants:[{label:"Nå! (kom nu) - kort & utålmodigt ↓",curve:"M10,14 L65,32",color:"#f87171",meaning:"Vil afbryde og gå"},{label:"Nåå ja! - højt gisp ↗↘",curve:"M10,30 L35,8 L90,26",color:"#f59e0b",meaning:"Kommer i tanke om noget glemt"},{label:"Nåå... (mm, nå... ja) - stille, rytmisk & blødt →",curve:"M10,22 Q35,17 60,22 T90,19",color:"#4ade80",meaning:'Aktiv lytning: "Jeg lytter og er interesseret i, hvad du siger"'},{label:"Nårrh... - rynkede bryn ~",curve:"M10,22 Q35,14 60,26 T90,22",color:"#a78bfa",meaning:"Tror ikke på dig"}],explanation:'I videoen (2:01) viser hun, hvordan "Nå... mm, nå... ja" med rolige nik betyder: "Jeg lytter! Fortsæt bare din historie."'},{isNaaVideo:!0,videoStart:141,videoEnd:153,videoTimeLabel:"2:21–2:33",role:"lytter",title:'9. Video-case (2:21): Når en diskussion skal dæmpes ("rolig nu")',situation:"To personer er uenige, eller nogen siger noget ret vildt, og du vil gerne dæmpe temperaturen og lukke diskussionen ned.",ttsSample:"Nå, nå-nå... okay, nå-nå.",correctIdx:1,variants:[{label:"Nå! (da) - brat stigende ↗",curve:"M10,32 Q48,28 88,7",color:"#38bdf8",meaning:"Opmuntrer til at fortælle mere"},{label:"Nå nå (rolig nu)... - dobbelt & dæmpende ↘↘",curve:"M10,16 L40,28 M52,16 L85,28",color:"#4ade80",meaning:'Afvæbnende: "Tag det roligt / lad os stoppe diskussionen her"'},{label:"Nåårh! - smeltende ↘",curve:"M10,14 Q45,28 90,33",color:"#f472b6",meaning:'"Hvor er den sød"'},{label:"Nå, hvad så? - frisk åbner →↗",curve:"M10,24 L45,22 L88,10",color:"#f59e0b",meaning:"Starter ny frokostsnak"}],explanation:'I videoen (2:21) siger hun dobbelt "Nå, nå-nå... okay, nå-nå" for at signalere "rolig nu – lad os stoppe diskussionen".'},{isNaaVideo:!0,videoStart:154,videoEnd:168,videoTimeLabel:"2:34–2:48",role:"taler",title:"10. Video-case (2:34): Når du opdager, at du selv har taget fejl!",situation:"I diskuterer noget, og pludselig går det op for dig, at det var DIG, der huskede forkert, og at den anden har helt ret!",ttsSample:"Nåå nej, det er jo rigtigt, undskyld! Du har ret.",correctIdx:3,variants:[{label:"Nårrh... - skeptisk & afvisende ~",curve:"M10,22 Q35,14 60,26 T90,22",color:"#f87171",meaning:"Fastholder at den anden tager fejl"},{label:"Nå! (kom nu) - utålmodigt ↓",curve:"M10,14 L65,32",color:"#f59e0b",meaning:"Vil gå med det samme"},{label:"Nå, hvad så? - frisk →↗",curve:"M10,24 L45,22 L88,10",color:"#38bdf8",meaning:"Samtale-åbner"},{label:"Nå (nej)... - blødt, selverkendende & faldende ↘",curve:"M10,12 Q45,24 90,32",color:"#4ade80",meaning:'Indrømmer fejl: "Nåå nej, det er jo rigtigt, undskyld!"'}],explanation:'I videoen (2:34) tager hun hånden til brystet og panden og smiler undskyldende: "Nåå nej, nej, det er jo rigtigt, undskyld! Nå nej."'},{isNaaVideo:!1,role:"lytter",title:'11. Tre slags "JA": Indåndings-"ja" vs. Roligt "Ja" vs. "Ja-ja-ja!"',situation:'En god ven sidder i skumringen og siger stille: "Det har været en lang uge, men nu er det endelig fredag." Hvilken lyd giver den mest indforståede, rolige nordiske enighed?',ttsSample:"Ja... det har det virkelig.",correctIdx:0,variants:[{label:'Indåndings-"ja" (.hja på indånding (indånding ←))',curve:"M85,22 Q50,16 15,24",color:"#4ade80",meaning:"Stille, dyb genkendelse og eftertænksom enighed"},{label:"Ja-ja-ja! (hurtigt 3 gange i træk)",curve:"M10,28 L25,10 L40,28 L55,10 L70,28",color:"#f87171",meaning:'Utålmodigt: "Stop nu, jeg har hørt det!"'},{label:"Tja... (tøvende & svævende ~)",curve:"M10,20 Q35,8 60,28 T90,18",color:"#f59e0b",meaning:"Tvivl eller forbehold"}],explanation:'Indåndings-"ja" (.hja) er perfekt i rolige, fortrolige øjeblikke, hvor man viser stille enighed uden at bryde stemningen.'},{isNaaVideo:!1,role:"lytter",title:'12. Lukket mund i samtalen: "Mhm" vs. "Hmm" vs. "Øhm"',situation:"Din makker forklarer en plan. Hvilken næselyd viser, at hun trygt skal fortælle videre (uden at du lyder skeptisk eller vil overtage ordet)?",ttsSample:"Mm-hm! Fortsæt bare.",correctIdx:0,variants:[{label:"Mm / Mhm (to toner, let stigende ↗)",curve:"M10,26 L42,26 L55,26 L88,12",color:"#4ade80",meaning:'Aktiv lytning: "Jeg følger med, fortsæt bare"'},{label:"Hm / Hmm (dyb & svævende ~)",curve:"M10,22 Q35,14 60,26 T90,22",color:"#f59e0b",meaning:"Eftertænksomhed eller mild skepsis"},{label:"Øh / Øhm (lang flad tænkelyd →)",curve:"M10,22 L90,22",color:"#38bdf8",meaning:'Taler-lyd: "Jeg holder selv ordet og tænker"'}],explanation:'"Mhm" med lille løft til sidst er ren opbakning, mens "Hmm..." lyder skeptisk/overvejende, og "Øhm..." er en taler-lyd.'},{isNaaVideo:!1,role:"begge",title:'13. Følelses-trioen: "Puha!" vs. "Uha!" vs. "Øv!"',situation:"Du hører i radioen, at der er stormflod og væltede træer på de små landeveje, hvor din ven skal køre i aften. Hvilken lyd viser bekymring og spænding?",ttsSample:"Uha! Så må du køre rigtig forsigtigt!",correctIdx:1,variants:[{label:"Puha! (puster ud ↘)",curve:"M10,12 Q45,22 90,32",color:"#f59e0b",meaning:"Fysisk udmattelse, varme eller lettelse bagefter"},{label:"Uha! (spændt u-lyd ↗↘)",curve:"M10,26 Q45,8 90,26",color:"#4ade80",meaning:"Bekymring, spænding eller ubehag over noget risikabelt"},{label:"Øv! (fladt faldende ↘)",curve:"M10,18 L85,32",color:"#38bdf8",meaning:"Skuffelse over noget ærgerligt, der allerede er sket"}],explanation:'"Uha!" bruges ved bekymring og fare ("Uha, pas på!"), mens "Puha!" er lettelse/udmattelse, og "Øv!" er skuffelse.'},{isNaaVideo:!1,role:"lytter",title:'14. Når "Nej!" betyder det modsatte af nej!',situation:"Din veninde viser dig stolt, at hun har bestået sin køreprøve i første forsøg! Hvad udbryder du som begejstret lytter?",ttsSample:"Neeej, hvor er det bare flot! Stort tillykke!",correctIdx:0,variants:[{label:"Neeej! / Næh! (langt, varmt & begejstret ⌒↘)",curve:"M10,10 Q45,6 90,28",color:"#4ade80",meaning:"Positiv forbløffelse og glæde på den andens vegne"},{label:"Tsk! (smaskelyd med tungen)",curve:"M20,24 L35,12 L50,24",color:"#f87171",meaning:"Irritation og misbilligelse!"},{label:"Hæ? (kort, skarpt stigende ↗)",curve:"M20,32 L80,6",color:"#f59e0b",meaning:"Manglende forståelse"}],explanation:'Et langt, varmt "Neeej, hvor flot!" eller "Næh, tillykke!" er et af danskernes varmeste begejstrings-udbrud som lytter.'},{isNaaVideo:!1,role:"begge",title:'15. Blød opstart med "Jamen..." vs. "Altså..."',situation:"En kollega spørger, om du kan hjælpe med et regneark lige nu. Du vil rigtig gerne hjælpe! Hvilken start-lyd gør dit ja ekstra varmt og imødekommende?",ttsSample:"Jamen det kan du tro! Kom, lad os kigge på det.",correctIdx:0,variants:[{label:"Jamen det kan du tro! (sammensmeltet & varm →)",curve:"M10,20 Q50,16 90,18",color:"#4ade80",meaning:"Imødekommende igangsættelse af et positivt svar"},{label:"Tja... måske (svævende ~)",curve:"M10,22 Q40,10 70,28",color:"#f59e0b",meaning:"Tøvende og halvhjertet"},{label:"Tsk! (tungeklik)",curve:"M20,24 L35,12 L50,24",color:"#f87171",meaning:"Irriteret afvisning"}],explanation:'"Jamen..." foran et positivt svar ("Jamen selvfølgelig!", "Jamen gerne!") gør tonen varm og hjælpsom.'}],Oe="Bzj63o4jeSI",Qe=[{num:1,id:"uenig_1_ikke_helt",label:"1. Det er jeg ikke helt enig i",badgeText:"1) Det er jeg ikke helt enig i (Høflig & saglig uenighed)",register:"hoeflig",registerLabel:"Høflig / pæn",matchTag:"Småord: ikke helt (blødgører)",role:"taler",startSec:25,endSec:46,timeLabel:"0:25",curve:"M10,20 Q50,22 90,26",color:"#4ade80",quoteFromVideo:'"Det er jeg ikke helt enig i."',bodyLanguage:"Roligt ansigtsudtryk, lille venlig hovedrysten og saglig øjenkontakt.",meaning:'Den mest neutrale og høflige måde at sige imod på i møder, på arbejde eller til folk, man ikke kender tæt. "Ikke helt" gør uenigheden blød.',ttsSample:"Det er jeg ikke helt enig i."},{num:2,id:"uenig_2_vist_ikke",label:"2. Det kan vi vist ikke blive enige om",badgeText:'2) Det kan vi vist ikke blive enige om (Diplomatisk med "vist")',register:"hoeflig",registerLabel:"Høflig / diplomatisk",matchTag:"Småord: vist (diplomatisk dæmper)",role:"begge",startSec:47,endSec:69,timeLabel:"0:47",curve:"M10,18 Q48,22 90,28",color:"#22d3ee",quoteFromVideo:'"Det kan vi vist ikke blive enige om."',bodyLanguage:'Lille afvæbnende smil og skuldertræk ("agree to disagree").',meaning:'Småordet "vist" blødgør konklusionen og lukker venligt en diskussion ned, når I har forskellige meninger.',ttsSample:"Det kan vi vist ikke blive enige om."},{num:3,id:"uenig_3_vist_misforstaaet",label:"3. Det har du vist misforstået",badgeText:'3) Det har du vist misforstået (Blød korrektion med "vist")',register:"hoeflig",registerLabel:"Høflig korrektion",matchTag:"Småord: vist (blødgør rettelse)",role:"lytter",startSec:70,endSec:88,timeLabel:"1:10",curve:"M10,16 Q50,22 90,28",color:"#38bdf8",quoteFromVideo:'"Det har du vist misforstået."',bodyLanguage:'Venligt men bestemt blik; langt blødere end at sige "Du tager fejl!".',meaning:'Når den anden har fået fat i noget forkert fakta. Småordet "vist" redder den andens ansigt i samtalen.',ttsSample:"Det har du vist misforstået."},{num:4,id:"uenig_4_ej_passer_jo_ikke",label:"4. Ej, det passer jo ikke!",badgeText:"4) Ej, det passer jo ikke! (Lyd #9 Ej + Ord #6 jo)",register:"uformel",registerLabel:"Uformelt udbrud",matchTag:"Match: Lyd #9 (Ej) + Ord #6 (jo)",role:"lytter",startSec:104,endSec:114,timeLabel:"1:44",curve:"M10,8 Q38,24 90,30",color:"#f59e0b",quoteFromVideo:'"Ej, det passer jo ikke!"',bodyLanguage:"Rynkede bryn, hovedet rystes med et spontant, levende udbrud.",meaning:'Kombinerer direkte vores dialoglyd #9 "Ej!" (spontan protest/forundring) med småordet #6 "jo" ("det ved vi jo begge godt ikke passer!").',ttsSample:"Ej, det passer jo ikke!"},{num:5,id:"uenig_5_hold_nu_op",label:"5. Hold nu op!",badgeText:'5) Hold nu op! (Uformel protest med småordet "nu")',register:"uformel",registerLabel:"Uformelt udbrud",matchTag:"Småord: nu (forstærker udbrud)",role:"lytter",startSec:115,endSec:121,timeLabel:"1:55",curve:"M10,10 L55,28 L90,18",color:"#fb923c",quoteFromVideo:'"Hold nu op!"',bodyLanguage:"Hovedet vipper bagover med himlende eller smilende vantro.",meaning:'Bruges mellem venner og familie, når den anden overdriver eller siger noget skørt ("Stop med at sige det!").',ttsSample:"Hold nu op!"},{num:6,id:"uenig_6_ej_stop_dig_selv",label:"6. Ej, stop dig selv!",badgeText:"6) Ej, stop dig selv! (Lyd #9 Ej i venlig/frisk afvisning)",register:"uformel",registerLabel:"Uformelt udbrud",matchTag:"Match: Lyd #9 (Ej!)",role:"lytter",startSec:122,endSec:132,timeLabel:"2:02",curve:"M10,8 L40,26 L90,22",color:"#f472b6",quoteFromVideo:'"Ej, stop dig selv!"',bodyLanguage:"Løftede bryn og et halvt grinende, halvt forarget udtryk.",meaning:'Dialoglyden "Ej!" åbner et uformelt, ungdommeligt udbrud til venner, når nogen kommer med en vild påstand.',ttsSample:"Ej, stop dig selv!"},{num:7,id:"uenig_7_nej_nej_nej",label:"7. Nej nej nej, det kan du ikke mene",badgeText:"7) Nej nej nej, det kan du ikke mene (Lyd #8 Nej × 3)",register:"uformel",registerLabel:"Uformel vantro",matchTag:"Match: Lyd #8 (Nej / Næh) + Tabel-eksempel #9",role:"lytter",startSec:133,endSec:146,timeLabel:"2:13",curve:"M10,14 L28,28 M36,14 L54,28 M62,14 L90,32",color:"#e879f9",quoteFromVideo:'"Nej nej nej, det kan du ikke mene!"',bodyLanguage:"Hånden ryger op til panden (hånd til panden) med hovedrysten.",meaning:'Tredobbelt "Nej nej nej!" + "...det kan du ikke mene!" (tæt beslægtet med vores tabel-eksempel under #9: "Ej, det mener du ikke"). Udtrykker stærk, levende vantro.',ttsSample:"Nej nej nej, det kan du ikke mene!"},{num:8,id:"uenig_8_slang_advarsel",label:"8. Er du helt væk? / Luk røven (Slang)",badgeText:"8) Er du helt væk? / Luk røven (Grov slang – pas på!)",register:"slang",registerLabel:"Grov slang (Advarsel)",matchTag:"Kun meget tætte venner / ellers uhøfligt",role:"lytter",startSec:147,endSec:175,timeLabel:"2:27",curve:"M10,10 L90,34",color:"#f87171",quoteFromVideo:'"Er du helt væk?" / "Luk røven!" (Advarsel: Kun til rigtig gode venner!)',bodyLanguage:"Tydelig advarsels-finger i videoen: Brug aldrig dette til chefen, kolleger eller fremmede!",meaning:"Vigtigt at kunne GENKENDE i film og blandt unge/tætte venner, men uhøfligt i almindelige samtaler.",ttsSample:"Er du helt væk?"}],Ye=[{register:"uformel",videoStart:104,videoEnd:114,videoTimeLabel:"1:44–1:54",role:"lytter",title:'1. Video-case (1:44): Lyd #9 "Ej!" + Småord #6 "jo" i spontan protest',situation:'Din gode ven påstår i frokostpausen, at det aldrig regner i Danmark om efteråret. Hvilket uformelt udbrud fra videoen kombinerer dialoglyden "Ej!" med fælles-viden småordet "jo"?',ttsSample:"Ej, det passer jo ikke!",correctIdx:0,variants:[{label:'"Ej, det passer jo ikke!" (Lyd #9 Ej + Ord #6 jo ↘)',curve:"M10,8 Q38,24 90,30",color:"#4ade80",meaning:'Spontant uformelt udbrud: "Det ved vi jo begge godt er forkert!"'},{label:'"Mm / Mhm..." (stille lukket mund ↗)',curve:"M10,26 L42,26 L55,26 L88,12",color:"#38bdf8",meaning:"Aktiv lytning uden modsigelse"},{label:'"Ih, tusind tak!" (lys begejstring ↗)',curve:"M10,28 Q45,6 90,14",color:"#f472b6",meaning:"Taknemmelighed over en gave"},{label:'"Luk røven!" (grov slang ↓)',curve:"M10,10 L90,34",color:"#f87171",meaning:"Alt for groft til en almindelig frokostsnak!"}],explanation:'I videoen (1:44) siger hun "Ej, det passer jo ikke!" – her starter dialoglyden "Ej!" protesten, mens småordet "jo" henviser til det, begge parter godt ved.'},{register:"uformel",videoStart:133,videoEnd:146,videoTimeLabel:"2:13–2:26",role:"lytter",title:'2. Video-case (2:13): Lyd #8 "Nej nej nej!" med hånden til panden',situation:"En ven fortæller dig, at han vil sælge sin cykel og gå 15 kilometer på arbejde i snevejr hver dag. Hvad udbryder hun i videoen med hånden op til panden ()?",ttsSample:"Nej nej nej, det kan du ikke mene!",correctIdx:1,variants:[{label:'"Det er jeg helt enig i." (roligt →)',curve:"M10,22 L90,22",color:"#38bdf8",meaning:"100 % enighed"},{label:'"Nej nej nej, det kan du ikke mene!" (3 × Nej + vantro ↘↘↘)',curve:"M10,14 L28,28 M36,14 L54,28 M62,14 L90,32",color:"#4ade80",meaning:"Stærk, levende vantro når nogen siger noget helt skørt"},{label:'"Øhm... hvad hedder det..." (flad tænkelyd →)',curve:"M10,22 L90,22",color:"#f59e0b",meaning:"Taler-lyd under ordsøgning"},{label:'"Aha, okay." (neutral kvittering ↘)',curve:"M10,18 L90,26",color:"#a78bfa",meaning:"Rolig modtagelse af info"}],explanation:'I videoen (2:13) tager hun hånden til panden () og siger tre hurtige "Nej nej nej, det kan du ikke mene!" – præcis som vores dialoglyd #8 (Nej) og #9 ("Ej, det mener du ikke").'},{register:"hoeflig",videoStart:25,videoEnd:46,videoTimeLabel:"0:25–0:46",role:"taler",title:"3. Video-case (0:25): Når du er uenig med en kollega eller chef til et møde",situation:"Du sidder til et afdelingsmøde, og en kollega foreslår at flytte kundeservice til om natten. Du vil gerne sige pænt og professionelt imod. Hvad er nummer 1 i videoen?",ttsSample:"Det er jeg ikke helt enig i.",correctIdx:2,variants:[{label:'"Er du helt væk?!" (slang ↓)',curve:"M10,10 L90,34",color:"#f87171",meaning:"Uhøfligt og aggressivt på en arbejdsplads!"},{label:'"Ej, stop dig selv!" (venne-udbrud ↘)',curve:"M10,8 L40,26 L90,22",color:"#f59e0b",meaning:"Alt for uformelt til et formelt møde"},{label:'"Det er jeg ikke helt enig i." (blødgjort med "ikke helt" →↘)',curve:"M10,20 Q50,22 90,26",color:"#4ade80",meaning:"Høflig, respektfuld og professionel dansk uenighed"},{label:'"Hold nu op!" (udbrud ↘↗)',curve:"M10,10 L55,28 L90,18",color:"#a78bfa",meaning:"Uformelt udbrud til familie/venner"}],explanation:'I videoen (0:25) fremhæver hun "Det er jeg ikke helt enig i" som det vigtigste høflige udtryk på dansk. Ordet "helt" gør, at uenigheden ikke lyder hård.'},{register:"hoeflig",videoStart:47,videoEnd:69,videoTimeLabel:"0:47–1:09",role:"begge",title:'4. Video-case (0:47): Småordet "vist" når I må blive enige om at være uenige',situation:"Du og en kollega har diskuteret en sag i fem minutter, men I ser stadig forskelligt på det. Hvordan runder hun diskussionen pænt af i videoens eksempel 2?",ttsSample:"Det kan vi vist ikke blive enige om.",correctIdx:0,variants:[{label:'"Det kan vi vist ikke blive enige om." (med småordet "vist" ↘)',curve:"M10,18 Q48,22 90,28",color:"#4ade80",meaning:`Diplomatisk afslutning ("let's agree to disagree")`},{label:'"Luk røven!" (grov slang ↓)',curve:"M10,10 L90,34",color:"#f87171",meaning:"Meget uhøfligt!"},{label:`"Hva' / Hæ?" (skarpt stigende ↗)`,curve:"M20,32 L80,6",color:"#f59e0b",meaning:"Betyder at du ikke hørte, hvad der blev sagt"},{label:'"Ih, hvor dejligt!" (begejstret ↗)',curve:"M10,28 Q45,6 90,14",color:"#f472b6",meaning:"Begejstring"}],explanation:'I videoen (0:47) viser hun sætningen "Det kan vi vist ikke blive enige om" – småordet "vist" fungerer som en blød støddæmper, så ingen taber ansigt.'},{register:"hoeflig",videoStart:70,videoEnd:88,videoTimeLabel:"1:10–1:28",role:"lytter",title:'5. Video-case (1:10): Når den anden har fået fat i noget forkert ("vist")',situation:"En ny kollega tror, at I skal møde kl. 7 om søndagen, men kontoret har slet ikke åbent om søndagen. Hvordan retter man pænt misforståelsen ifølge videoens eksempel 3?",ttsSample:"Det har du vist misforstået.",correctIdx:3,variants:[{label:'"Du lyver!" (hård anklage ↓)',curve:"M10,10 L90,34",color:"#f87171",meaning:"Konfronterende og uhøfligt"},{label:'"Puha!" (udånding ↘)',curve:"M10,12 Q45,22 90,32",color:"#f59e0b",meaning:"Fysisk udmattelse eller lettelse"},{label:'"Indåndings-ja" (.hja (indånding ←))',curve:"M85,22 Q50,16 15,24",color:"#38bdf8",meaning:"Stille enighed"},{label:'"Det har du vist misforstået." (blødgjort med "vist" →↘)',curve:"M10,16 Q50,22 90,28",color:"#4ade80",meaning:"Venlig påpegning af en fejl uden at virke bedrevidende"}],explanation:'I videoen (1:10) bruger hun "Det har du vist misforstået". Uden småordet "vist" ville sætningen lyde meget hårdere!'},{register:"uformel",videoStart:115,videoEnd:132,videoTimeLabel:"1:55–2:12",role:"lytter",title:'6. Video-case (1:55 & 2:02): Venne-udbruddene "Hold nu op!" og "Ej, stop dig selv!"',situation:"Din veninde driller dig til en hyggelig middag og siger, at hun kan løbe et maraton på en time. Hvilke to uformelle udbrud viser hun i videoen til den slags venne-drilleri?",ttsSample:"Hold nu op! Ej, stop dig selv!",correctIdx:1,variants:[{label:'"Øv, uha!" (skuffelse & bekymring ↘)',curve:"M10,18 L85,32",color:"#f87171",meaning:"Bruges ved uheld og fare"},{label:'"Hold nu op!" / "Ej, stop dig selv!" (energisk & smilende ↘↗)',curve:"M10,10 L55,28 L90,18",color:"#4ade80",meaning:"Uformel, levende afvisning af en overdrivelse mellem venner"},{label:'"Øh / Øhm..." (tænkepause →)',curve:"M10,22 L90,22",color:"#38bdf8",meaning:"Holder taleturen"},{label:'"Nåååh, okay!" (aha-oplevelse ⌒↘)',curve:"M10,10 Q42,8 90,30",color:"#a78bfa",meaning:"Når man pludselig forstår noget"}],explanation:'I videoen (1:55–2:12) viser hun "Hold nu op!" og "Ej, stop dig selv!" – begge bruger småordet "nu" eller dialoglyden "Ej!" til at skabe liv i uformelle samtaler.'},{register:"slang",videoStart:147,videoEnd:175,videoTimeLabel:"2:27–2:55",role:"lytter",title:'7. Video-case (2:27): Advarsel om grov slang ("Er du helt væk?" / "Luk røven")',situation:'I slutningen af videoen gennemgår hun udtrykkene "Er du helt væk?" og "Luk røven!". Hvad er hendes vigtige advarsel om disse to udtryk?',ttsSample:"Pas på! Brug kun dette til rigtig gode venner.",correctIdx:2,variants:[{label:"At man gerne må bruge dem til sin chef og på Borgerservice",curve:"M10,22 L90,22",color:"#f87171",meaning:"Forkert – det ville være meget uhøfligt!"},{label:'At de betyder "Mange tak for hjælpen"',curve:"M10,28 L90,10",color:"#f59e0b",meaning:"Forkert!"},{label:"Kun til meget tætte venner i sjov – ellers er det groft og uhøfligt!",curve:"M10,10 L90,34",color:"#4ade80",meaning:"Vigtig kulturel grænse i dansk samtale"}],explanation:'I videoen (2:27–2:55) understreger hun tydeligt, at "Er du helt væk?" og især "Luk røven!" er hård slang, som man aldrig må bruge i almindelige eller høflige samtaler.'},{register:"uformel",videoStart:89,videoEnd:146,videoTimeLabel:"1:29–2:26",role:"lytter",title:"8. Sammenligning: Hvilke to dialoglyde fra vores tabel bærer de uformelle uenigheds-udbrud?",situation:'Når danskere skifter fra formel uenighed ("Det er jeg ikke helt enig i") til spontan hverdagssamtale, hvilke to dialoglyde fra vores 20-lyds-tabel sætter de så helt forrest i sætningen?',ttsSample:"Ej, det passer jo ikke! Nej nej nej, det kan du ikke mene!",correctIdx:0,variants:[{label:'Lyd #9 "Ej!" ("Ej, det passer jo ikke!") og Lyd #8 "Nej!" ("Nej nej nej, det kan du ikke mene!")',curve:"M10,8 Q38,24 90,30",color:"#4ade80",meaning:"De to vigtigste danske udbruds-lyde ved protest og vantro"},{label:'Lyd #1 "Øhm" og Lyd #2 "Mhm"',curve:"M10,22 L90,22",color:"#38bdf8",meaning:"Tænkelyd og passivt lyttesignal"},{label:'Lyd #6 Indåndings-"ja" og Lyd #19 "Ih!"',curve:"M10,26 Q45,10 90,18",color:"#f472b6",meaning:"Samtykke og begejstring"}],explanation:'Præcis! Lyd #9 ("Ej!") og Lyd #8 ("Nej / Næh!") – ofte efterfulgt af småordet "jo" – er danskernes foretrukne startlyde, når man spontant siger imod i hverdagen.'}],Ge=[{id:"frokost_lyde",title:"1. Ved frokostbordet: Vintervejr, glatte veje og varm kaffe",partner:"Kasper (kollega)",scene:"Kasper kommer ind i frokoststuen med kolde fingre efter en cykeltur i frostvejr. Brug de rigtige danske dialoglyde som lytter og taler!",turns:[{partnerLine:'Kasper (puster ud og gnider hænderne): "Puha! Det var godt nok en kold cykeltur langs havnen i morges..."',targetRole:"lytter",instruction:"Trin 1 (Lytter): Giv Kasper stille, indforstået opbakning og vis, at du lytter!",options:[{text:'Mhm... (med et stille indåndings-"ja"): .hja, vinden er virkelig bidende i dag!',ok:!0,feedback:'Stærkt! Kombinationen af "Mhm" og et stille indåndings-"ja" skaber straks varm, nordisk genkendelse.'},{text:"Hæ?",ok:!1,feedback:'"Hæ?" betyder, at du slet ikke hørte eller forstod ham.'},{text:"Tsk! Stop nu.",ok:!1,feedback:'"Tsk" ad Kasper virker afvisende og irriteret!'}]},{partnerLine:'Kasper: "Ja, og nede ved broen var der spejlglat sort is – cyklen foran mig skred simpelthen midt i svinget!"',targetRole:"lytter",instruction:"Trin 2 (Lytter): Reagér på det farlige øjeblik med den rigtige bekymrings-/spændingslyd!",options:[{text:"Uha! Ej, slog cyklisten sig?!",ok:!0,feedback:'Perfekt! "Uha!" viser spændt bekymring ved noget farligt, og "Ej!" forstærker dit engagement.'},{text:"Tja, tjo.",ok:!1,feedback:'"Tja / Tjo" virker helt ligeglad, når nogen fortæller om et cykelstyrt!'},{text:"Jaja.",ok:!1,feedback:'Hurtigt "Jaja" lyder affejende og uinteresseret.'}]},{partnerLine:'Kasper: "Nej heldigvis ikke, han landede blødt i snebunken! Men min cykelkæde hoppede af, så jeg måtte trække cyklen de sidste to kilometer."',targetRole:"lytter",instruction:"Trin 3 (Lytter): Vis først lettelse over at ingen kom til skade, og derefter medfølelse med kæden!",options:[{text:"Åh, pyha/puha, godt han ikke kom til skade! Men øv med din cykelkæde!",ok:!0,feedback:'Lige i skabet! "Åh / Puha" viser lettelse, og "Øv!" viser medfølelse med hans uheld.'},{text:"Aha! Fedt nok.",ok:!1,feedback:"Det er ikke fedt at skulle trække cyklen 2 km i frostvejr!"},{text:"Øhm...",ok:!1,feedback:'"Øhm..." er en tænkelyd for taleren, ikke medfølelse fra lytteren.'}]},{partnerLine:'Kasper: "Tak! Har du egentlig en kaffekop ekstra derhenne?"',targetRole:"taler",instruction:"Trin 4 (Taler): Svar varmt og opdag pludselig, at du er ved at tage en snavset kop!",options:[{text:"Jamen selvfølgelig! Værsgo... hov, den kop var vist ikke vasket op – her er en ren!",ok:!0,feedback:'Mestersvar! "Jamen" åbner svaret varmt, og "Hov!" markerer straks, at du opdager den lille fejl.'},{text:"Mhm.",ok:!1,feedback:'På et direkte spørgsmål skal du svare som taler, ikke bare sige "Mhm".'},{text:"Øv.",ok:!1,feedback:"Du har jo en ren kop lige ved siden af!"}]}]},{id:"it_lyde",title:"2. På kontoret: Når teknikken driller og brikkerne falder på plads",partner:"Nadia (IT-kollega)",scene:"Du har bedt Nadia om hjælp til et nyt system. Øv dig i tænkelyde, aha-lyde og taknemmelighed!",turns:[{partnerLine:'Nadia: "Hvilken fejlmeddelelse stod der på skærmen, da programmet lukkede ned?"',targetRole:"taler",instruction:"Trin 1 (Taler): Du skal lige tænke dig om for at huske fejlkoden og beholde taleturen!",options:[{text:"Øhm... der stod vist nok noget med... hm... fejlkode 403!",ok:!0,feedback:'Super! "Øhm..." og "hm..." holder taleturen åben, mens du graver fejlkoden frem fra hukommelsen.'},{text:"Aha!",ok:!1,feedback:'"Aha!" er en lytter-reaktion på en forklaring – her er det dig, der skal svare.'},{text:"Ih!",ok:!1,feedback:'"Ih!" er begejstring over en gave/overraskelse, ikke en fejlkode.'}]},{partnerLine:'Nadia: "Nåååh, okay! Fejl 403 kommer kun, hvis din VPN-forbindelse er slået fra oppe i hjørnet."',targetRole:"lytter",instruction:"Trin 2 (Lytter): Pludselig forstår du hele sammenhængen!",options:[{text:"Aha! Nåååh, det er selvfølgelig derfor! Den fik jeg slået fra i morges!",ok:!0,feedback:'Plet! "Aha!" + "Nåååh" viser øjeblikkelig logisk forståelse.'},{text:"Tja... tjo.",ok:!1,feedback:'"Tja / Tjo" lyder som om du tvivler på Nadias rigtige løsning.'},{text:"Uha.",ok:!1,feedback:"Nu er problemet jo løst, så der er ingen fare på færde."}]},{partnerLine:'Nadia: "Se, nu har jeg også lige sat en genvej ind på dit skrivebord, så du kun behøver ét klik fremover."',targetRole:"lytter",instruction:"Trin 3 (Lytter / Modtager): Vis begejstret og varm taknemmelighed for hendes ekstra hjælp!",options:[{text:"Ih, tusind tak skal du have, Nadia! Ej, hvor er det bare en stor hjælp!",ok:!0,feedback:'Fantastisk! "Ih, tusind tak!" og "Ej, hvor er det en stor hjælp!" gør din tak levende og hjertelig.'},{text:"Hm...",ok:!1,feedback:'"Hm..." lyder skeptisk og utaknemmeligt, når nogen lige har hjulpet dig!'},{text:"Hva'?",ok:!1,feedback:"Du hørte jo godt, hvad hun sagde!"}]}]},{id:"nabo_lyde",title:"3. I gårdhaven: Nabosnak om håndværkere og hundehvalpe",partner:"Søren (nabo)",scene:"Du møder din nabo Søren i gårdhaven. Han har både en frustrerende historie om en håndværker og en sød nyhed!",turns:[{partnerLine:'Søren: "Håndværkeren lovede at komme kl. 8 i morges, og så ringede han først kl. 15 og sagde, at han havde glemt aftalen!"',targetRole:"lytter",instruction:"Trin 1 (Lytter): Vis solidarisk forargelse og medfølelse med Søren!",options:[{text:"Neeej, det mener du ikke?! Tsk... hvor er det altså dårlig stil!",ok:!0,feedback:'Helt rigtigt! "Neeej!" viser medfølende vantro, og "Tsk..." viser solidarisk forargelse på Sørens vegne.'},{text:"Mhm.",ok:!1,feedback:'Bare et stille "Mhm" er lidt for passivt til sådan en frustrerende historie!'},{text:"Ih, hvor dejligt!",ok:!1,feedback:"Det er bestemt ikke dejligt at vente forgæves i 7 timer!"}]},{partnerLine:'Søren: "Ja, jeg spildte en hel fridag! Tror du egentlig, man kan kræve afslag i prisen for det?"',targetRole:"taler",instruction:"Trin 2 (Taler): Du er lidt i tvivl, men vil gerne give et forsigtigt, overvejende svar.",options:[{text:"Tja... altså, hvis du har aftalen på skrift, kan du måske godt prøve at spørge mesteren.",ok:!0,feedback:'Flot! "Tja..." viser ærlig tvivl/forbehold, og "altså..." indleder dit konstruktive råd.'},{text:"Hov!",ok:!1,feedback:'"Hov!" passer til en pludselig hændelse, ikke et juridisk spørgsmål.'},{text:"Puha!",ok:!1,feedback:"Svarer ikke på hans spørgsmål."}]},{partnerLine:'Søren: "God pointe! Nå, men se lige hvem der titter frem her fra kurven – vi har hentet vores nye lille gravhundehvalp i dag!"',targetRole:"lytter",instruction:'Trin 3 (Lytter): Giv den helt rigtige danske "nuttetheds-lyd"!',options:[{text:"Årh / Nåårh, hvor er den bare sød! Se lige de små ører!",ok:!0,feedback:'Lige i hjertet! "Årh!" og "Nåårh!" med blødt faldende tonefald er danskernes faste lyd til hvalpe og babyer.'},{text:"Uha!",ok:!1,feedback:'"Uha!" lyder som om du er bange for den lille hvalp!'},{text:"Tsk.",ok:!1,feedback:'"Tsk" ville fornærme både Søren og hvalpen!'}]}]}],xe=[{title:"1. Når man skal tænke og præcisere et tidspunkt",robotText:'Uden dialoglyde: "Jeg er færdig klokken ... 15.30. Det passer bedst der."',slotsText:'Med danske dialoglyde: "Jeg er færdig klokken... [1]... 15.30. [2], det passer faktisk bedst der."',slot1Options:["øhm","ih","tsk"],slot1Answer:"øhm",slot2Options:["Altså","Hov","Øv"],slot2Answer:"Altså",explanation:'"Øhm" holder taleturen under tænkepausen, og "Altså" indleder din præcisering naturligt.'},{title:"2. Når en ven fortæller om en aflyst ferie",robotText:'Uden dialoglyde: A: "Vores fly blev aflyst." - B: "Det er dårligt. Jeg føler med dig."',slotsText:'Med danske dialoglyde: A: "Vores fly blev aflyst." - B: "[1], hvor ærgerligt! Ej, [2] for jer!"',slot1Options:["Neeej","Aha","Tja"],slot1Answer:"Neeej",slot2Options:["øv","ih","mhm"],slot2Answer:"øv",explanation:'"Neeej, hvor ærgerligt!" og "Ej, øv!" viser øjeblikkelig, varm dansk medfølelse.'},{title:"3. Når brikkerne pludselig falder på plads",robotText:'Uden dialoglyde: A: "Knappen sidder på bagsiden." - B: "Nu forstår jeg det. Jeg så forkert."',slotsText:'Med danske dialoglyde: A: "Knappen sidder på bagsiden." - B: "[1]! Nu forstår jeg! [2], jeg kiggede kun på forsiden!"',slot1Options:["Aha","Øv","Uha"],slot1Answer:"Aha",slot2Options:["Hov","Tsk","Mhm"],slot2Answer:"Hov",explanation:'"Aha!" markerer pludselig forståelse, og "Hov!" markerer, at du opdager din egen lille fejl.'},{title:"4. Efter en hård og farlig cykeltur i stormvejr",robotText:'Uden dialoglyde: A: "Tagstenene fløj ned i stormen, men nu er jeg hjemme." - B: "Det var farligt."',slotsText:'Med danske dialoglyde: A: "[1], så er jeg endelig inde i varmen efter den storm!" - B: "[2], det lød også farligt med de tagsten!"',slot1Options:["Puha","Hæ","Aha"],slot1Answer:"Puha",slot2Options:["Uha","Ih","Tjo"],slot2Answer:"Uha",explanation:'A bruger "Puha!" om sin lettelse/udmattelse, og B svarer med "Uha!" om det farlige og bekymrende.'},{title:"5. Når man får en uventet gave af kollegerne",robotText:'Uden dialoglyde: A: "Her er en gave til dig." - B: "Tak. Jeg bliver glad."',slotsText:'Med danske dialoglyde: A: "Her er en gave til dig." - B: "[1], tusind tak! [2], hvor er I bare søde!"',slot1Options:["Ih","Hmm","Tsk"],slot1Answer:"Ih",slot2Options:["Årh","Øhm","Hæ"],slot2Answer:"Årh",explanation:'"Ih, tusind tak!" og "Årh, hvor er I søde!" udstråler ægte dansk begejstring og varme.'},{title:"6. Når man tvivler lidt, men kommer med et blødt modforslag",robotText:'Uden dialoglyde: A: "Skal vi spise ude på terrassen i dag?" - B: "Det blæser meget. Vi kan sidde i udestuen."',slotsText:'Med danske dialoglyde: A: "Skal vi spise ude på terrassen?" - B: "[1]... det blæser ret meget. [2] kan vi ikke sidde i udestuen?"',slot1Options:["Tja","Aha","Ih"],slot1Answer:"Tja",slot2Options:["Jamen","Øv","Tsk"],slot2Answer:"Jamen",explanation:'"Tja..." viser venligt forbehold, og "Jamen..." åbner et blødt, konstruktivt modforslag.'},{title:"7. Aktiv lytning til en spændende historie",robotText:'Uden dialoglyde: A: "Jeg mødte borgmesteren i elevatoren..." - B: "Jeg lytter. Det er overraskende."',slotsText:'Med danske dialoglyde: A: "Jeg mødte borgmesteren i elevatoren..." - B: "[1]? [2]! Hvad sagde han så?!"',slot1Options:["Mhm","Øv","Puha"],slot1Answer:"Mhm",slot2Options:["Nå","Tja","Øhm"],slot2Answer:"Nå",explanation:'"Mhm?" og et kort, stigende "Nå!" viser aktiv lytning og frisk overraskelse.'},{title:"8. Solidarisk forargelse over dårlig opførsel",robotText:'Uden dialoglyde: A: "Han sprang bare over i køen foran den ældre dame." - B: "Det mener du ikke. Det er dårlig opførsel."',slotsText:'Med danske dialoglyde: A: "Han sprang bare over i køen foran den ældre dame." - B: "[1], det mener du ikke?! [2], hvor er det frækt!"',slot1Options:["Ej","Mhm","Tjo"],slot1Answer:"Ej",slot2Options:["Tsk","Aha","Ih"],slot2Answer:"Tsk",explanation:'"Ej, det mener du ikke?!" forstærker forundringen, og "Tsk!" viser solidarisk misbilligelse.'}],$e=[{prompt:"1. Find TALEREN længst til venstre, der kigger tænksomt op med en finger ved hagen for at holde taleturen i en tænkepause.",answerId:"s1_oehm",hint:"Kig ved kaffebaren helt til venstre (pegefelt #1: Øh / Øhm)."},{prompt:"2. Find LYTTEREN, der trækker vejret blødt ind gennem læberne i et stille, nordisk samtykke.",answerId:"s6_indaanding_ja",hint:'Kig i venstre-midterste gruppe (pegefelt #6: Indåndings-"ja").'},{prompt:"3. Find LYTTEREN, der lige har fået en logisk aha-oplevelse, så en ny sammenhæng er gået op for ham.",answerId:"s7_aha",hint:"Kig nær midten til venstre (pegefelt #7: Aha!)."},{prompt:'4. Find LYTTEREN med hænderne ved kinderne, der siger et følelsesladet "Nej! / Næh!" i medfølelse eller overraskelse.',answerId:"s8_nej_naeh",hint:"Kig nederst til venstre for midten (pegefelt #8: Nej / Næh)."},{prompt:"5. Find personen ved hundehvalpen på gulvet, der smelter med et langt, varmt og blødt udbrud.",answerId:"s10_aarh",hint:"Kig nederst i midten (pegefelt #10: Åh / Årh)."},{prompt:"6. Find TALEREN, der trækker tøvende på skuldrene for at udtrykke tvivl eller halvhjertet enighed.",answerId:"s11_tja_tjo",hint:"Kig midt i billedet (pegefelt #11: Tja / Tjo)."},{prompt:"7. Find personen ved bordet, der griber ud efter en kop, som pludselig er ved at vælte!",answerId:"s12_hov",hint:"Kig lige til højre for midten (pegefelt #12: Hov!)."},{prompt:"8. Find LYTTEREN, der holder hånden bag øret, fordi han ikke hørte, hvad der blev sagt.",answerId:"s13_hva_hae",hint:"Kig øverst til højre for midten (pegefelt #13: Hva' / Hæ?)."},{prompt:"9. Find personen med den tunge kasse, der tørrer sveden af panden i lettelse og udmattelse.",answerId:"s16_puha",hint:"Kig til højre i billedet (pegefelt #16: Puha / Puh)."},{prompt:"10. Find personen, der ser bekymret og spændt ud ved noget ubehageligt eller risikabelt, der bliver fortalt.",answerId:"s17_uha",hint:"Kig øverst til højre (pegefelt #17: Uha / Uh)."},{prompt:"11. Find personen nederst til højre, der kigger skuffet ned på et uheldigt udfald (tabt kage).",answerId:"s18_oev",hint:"Kig nederst til højre (pegefelt #18: Øv!)."},{prompt:"12. Find personen længst til højre, der laver en misbilligende smaskelyd med tungen over noget irriterende.",answerId:"s20_tsk",hint:"Kig helt til højre (pegefelt #20: Tsk)."}];function G(C,W=.9,x=1){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(C);e.lang="da-DK",e.rate=W,e.pitch=x,window.speechSynthesis.speak(e)}function Lt(C,W,x={}){const e=Je()||"da",s=ft(e);if(e!=="da"&&!ht(e)){C.innerHTML='<div class="view-container sl-page" style="padding:2.5rem 1rem; text-align:center; color:#cbd5e1; font-weight:700;">...</div>',yt(e).then(()=>{(Je()||"da")===e&&C.isConnected&&Lt(C,W,x)});return}C.innerHTML="";const Ee=[{id:"tab_vrimmel",label:t("1. Vrimlebillede (20)",e)},{id:"tab_vaelg",label:t("2. Vælg lyd (20)",e)},{id:"tab_duel",label:t("3. Taler eller lytter?",e)},{id:"tab_tonefald",label:t('4. Video: "Nå"',e)},{id:"tab_uenig_video",label:t("5. Video: Uenig",e)},{id:"tab_live",label:t("6. Hold samtalen i live",e)},{id:"tab_robot",label:t("7. Robot → Levende",e)},{id:"tab_detektiv",label:t("8. Detektiv",e)}];let be="tab_vrimmel";if(x&&x.subPath&&Ee.some(r=>r.id===x.subPath)?be=x.subPath:x&&x.tab&&Ee.some(r=>r.id===x.tab)&&(be=x.tab),!document.getElementById("samtale-smaalyde-styles")){const r=document.createElement("style");r.id="samtale-smaalyde-styles",r.textContent=`
            ${jt}
            .sl-page {
                width: 100%;
                max-width: 1260px;
                margin: 0 auto;
                padding: 1rem 1rem 4rem;
                color: #f8fafc;
                box-sizing: border-box;
            }
            .sl-hero {
                background: linear-gradient(135deg, rgba(15, 23, 42, 0.96), rgba(30, 41, 59, 0.94));
                border: 1.5px solid rgba(56, 189, 248, 0.35);
                border-radius: 22px;
                padding: 1.35rem 1.5rem;
                margin-bottom: 1.15rem;
                box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
            }
            .sl-role-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
                gap: 0.85rem;
                margin-top: 1rem;
            }
            .sl-role-box {
                border-radius: 16px;
                padding: 0.85rem 1rem;
                display: flex;
                flex-direction: column;
                gap: 0.25rem;
            }
            .sl-role-box.taler {
                background: linear-gradient(135deg, rgba(245, 158, 11, 0.18), rgba(180, 83, 9, 0.1));
                border: 1.5px solid rgba(245, 158, 11, 0.65);
            }
            .sl-role-box.lytter {
                background: linear-gradient(135deg, rgba(6, 182, 212, 0.18), rgba(14, 116, 144, 0.1));
                border: 1.5px solid rgba(6, 182, 212, 0.65);
            }
            .sl-role-box.begge {
                background: linear-gradient(135deg, rgba(245, 158, 11, 0.14), rgba(168, 85, 247, 0.18), rgba(6, 182, 212, 0.14));
                border: 1.5px solid rgba(192, 132, 252, 0.72);
            }
            .sl-tabs {
                display: flex;
                flex-wrap: wrap;
                gap: 0.45rem;
                margin-bottom: 1.15rem;
            }
            .sl-tab-btn {
                padding: 0.62rem 1rem;
                border-radius: 999px;
                border: 1px solid rgba(148, 163, 184, 0.35);
                background: rgba(15, 23, 42, 0.85);
                color: #cbd5e1;
                font-size: 0.86rem;
                font-weight: 800;
                cursor: pointer;
                transition: all 0.18s ease;
            }
            .sl-tab-btn:hover {
                border-color: rgba(56, 189, 248, 0.7);
                color: #ffffff;
                transform: translateY(-1px);
            }
            .sl-tab-btn.active {
                background: linear-gradient(135deg, #06b6d4, #a855f7, #f59e0b);
                color: #ffffff;
                border-color: #fef08a;
                box-shadow: 0 6px 18px rgba(168, 85, 247, 0.35);
            }
            .sl-panel { display: none; }
            .sl-panel.active { display: block; }
            .sl-card {
                background: rgba(15, 23, 42, 0.9);
                border: 1px solid rgba(148, 163, 184, 0.25);
                border-radius: 20px;
                padding: 1.25rem;
                margin-bottom: 1.15rem;
                box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
            }
            .sl-toolbar {
                display: flex;
                flex-wrap: wrap;
                justify-content: space-between;
                align-items: center;
                gap: 0.65rem;
                margin-bottom: 0.85rem;
            }
            .sl-filters {
                display: flex;
                flex-wrap: wrap;
                gap: 0.45rem;
            }
            .sl-filter-btn {
                padding: 0.45rem 0.9rem;
                border-radius: 999px;
                border: 1.5px solid rgba(148, 163, 184, 0.35);
                background: rgba(30, 41, 59, 0.85);
                color: #e2e8f0;
                font-size: 0.82rem;
                font-weight: 800;
                cursor: pointer;
            }
            .sl-filter-btn.active {
                background: #f8fafc;
                color: #0f172a;
                border-color: #ffffff;
            }
            .sl-stage-wrap {
                position: relative;
                width: 100%;
                border-radius: 18px;
                overflow: hidden;
                border: 2px solid rgba(148, 163, 184, 0.35);
                background: #090d16;
                box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
            }
            .sl-stage-inner {
                position: relative;
                width: 100%;
                aspect-ratio: 16 / 9;
                transform-origin: center center;
                transition: transform 0.25s ease;
            }
            .sl-stage-img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
                user-select: none;
            }
            .sl-pegefelt {
                position: absolute;
                transform: translate(-50%, -100%);
                display: inline-flex;
                align-items: center;
                gap: 0.3rem;
                padding: 0.26rem 0.58rem;
                border-radius: 999px;
                font-size: 0.75rem;
                font-weight: 900;
                color: #ffffff;
                cursor: pointer;
                z-index: 6;
                white-space: nowrap;
                box-shadow: 0 6px 16px rgba(0, 0, 0, 0.65);
                transition: transform 0.16s ease, box-shadow 0.16s ease, opacity 0.16s ease;
            }
            .sl-pegefelt::after {
                content:'';
                position: absolute;
                left: 50%;
                bottom: -7px;
                transform: translateX(-50%);
                border-width: 7px 6px 0 6px;
                border-style: solid;
            }
            .sl-pegefelt.dir-up {
                transform: translate(-50%, 0%);
            }
            .sl-pegefelt.dir-up::after {
                bottom: auto;
                top: -7px;
                border-width: 0 6px 7px 6px;
            }
            .sl-pegefelt.role-taler {
                background: linear-gradient(135deg, rgba(180, 83, 9, 0.96), rgba(120, 53, 15, 0.97));
                border: 2px solid #fbbf24;
            }
            .sl-pegefelt.role-taler::after {
                border-color: #fbbf24 transparent transparent transparent;
            }
            .sl-pegefelt.role-taler.dir-up::after {
                border-color: transparent transparent #fbbf24 transparent;
            }
            .sl-pegefelt.role-lytter {
                background: linear-gradient(135deg, rgba(14, 116, 144, 0.96), rgba(22, 78, 99, 0.97));
                border: 2px solid #22d3ee;
            }
            .sl-pegefelt.role-lytter::after {
                border-color: #22d3ee transparent transparent transparent;
            }
            .sl-pegefelt.role-lytter.dir-up::after {
                border-color: transparent transparent #22d3ee transparent;
            }
            .sl-pegefelt.role-begge {
                background: linear-gradient(135deg, rgba(180, 83, 9, 0.95), rgba(126, 34, 206, 0.95), rgba(14, 116, 144, 0.95));
                border: 2px solid #e879f9;
            }
            .sl-pegefelt.role-begge::after {
                border-color: #e879f9 transparent transparent transparent;
            }
            .sl-pegefelt.role-begge.dir-up::after {
                border-color: transparent transparent #e879f9 transparent;
            }
            .sl-pegefelt:hover,
            .sl-pegefelt.active {
                z-index: 20;
                transform: translate(-50%, -106%) scale(1.08);
                box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.32), 0 10px 24px rgba(0, 0, 0, 0.8);
            }
            .sl-pegefelt.dir-up:hover,
            .sl-pegefelt.dir-up.active {
                transform: translate(-50%, 6%) scale(1.08);
            }
            .sl-pegefelt.hidden-pin {
                opacity: 0.14;
                pointer-events: none;
            }
            .sl-pegefelt-num {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 19px;
                height: 19px;
                border-radius: 50%;
                background: rgba(15, 23, 42, 0.92);
                font-size: 0.7rem;
                font-weight: 900;
            }
            .sl-pegefelt.compact-mode .sl-pegefelt-label {
                display: none;
            }
            @media (max-width: 720px) {
                .sl-pegefelt .sl-pegefelt-label {
                    display: none;
                }
                .sl-pegefelt.show-mobile-label .sl-pegefelt-label {
                    display: inline;
                }
            }
            .sl-detail-box {
                margin-top: 1rem;
                border-radius: 18px;
                padding: 1.15rem 1.25rem;
                background: rgba(9, 14, 26, 0.92);
                border: 1.5px solid rgba(148, 163, 184, 0.35);
            }
            .sl-pill-tag {
                display: inline-flex;
                align-items: center;
                gap: 0.3rem;
                padding: 0.25rem 0.7rem;
                border-radius: 999px;
                font-size: 0.76rem;
                font-weight: 900;
                text-transform: uppercase;
            }
            .sl-btn-primary {
                padding: 0.55rem 1rem;
                border-radius: 12px;
                border: 1.5px solid rgba(250, 204, 21, 0.75);
                background: linear-gradient(135deg, #f59e0b, #d97706);
                color: #0f172a;
                font-weight: 900;
                font-size: 0.86rem;
                cursor: pointer;
            }
            .sl-btn-secondary {
                padding: 0.52rem 0.95rem;
                border-radius: 12px;
                border: 1px solid rgba(148, 163, 184, 0.4);
                background: rgba(30, 41, 59, 0.9);
                color: #f8fafc;
                font-weight: 800;
                font-size: 0.84rem;
                cursor: pointer;
            }
            .sl-option-btn {
                width: 100%;
                text-align: left;
                padding: 0.85rem 1rem;
                border-radius: 14px;
                border: 1.5px solid rgba(148, 163, 184, 0.3);
                background: rgba(30, 41, 59, 0.78);
                color: #f8fafc;
                font-size: 0.93rem;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.16s ease;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 0.6rem;
            }
            .sl-option-btn:hover {
                border-color: rgba(56, 189, 248, 0.75);
                background: rgba(30, 41, 59, 0.98);
            }
            .sl-option-btn.correct {
                border-color: #4ade80;
                background: rgba(22, 163, 74, 0.25);
                color: #bbf7d0;
            }
            .sl-option-btn.wrong {
                border-color: #f87171;
                background: rgba(220, 38, 38, 0.24);
                color: #fecaca;
            }
            .sl-feedback {
                margin-top: 0.85rem;
                padding: 0.9rem 1.05rem;
                border-radius: 14px;
                font-size: 0.92rem;
                line-height: 1.5;
                font-weight: 700;
            }
            .sl-feedback.ok {
                background: rgba(22, 163, 74, 0.2);
                border: 1.5px solid rgba(74, 222, 128, 0.55);
                color: #dcfce7;
            }
            .sl-feedback.err {
                background: rgba(220, 38, 38, 0.18);
                border: 1.5px solid rgba(248, 113, 113, 0.55);
                color: #fee2e2;
            }
            .sl-two-cols {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(265px, 1fr));
                gap: 0.85rem;
            }
            .sl-three-cols {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
                gap: 0.75rem;
            }
        `,document.head.appendChild(r)}const X=document.createElement("div");X.className="view-container sl-page";const A=document.createElement("div");A.className="top-bar",A.style.display="flex",A.style.justifyContent="space-between",A.style.alignItems="center",A.style.flexWrap="wrap",A.style.gap="0.5rem";const Te=document.createElement("button");Te.className="back-btn",Te.textContent="←"+xt("back"),Te.onclick=()=>W("samtale_traening"),A.appendChild(Te);const Z=document.createElement("div");Z.style.display="flex",Z.style.flexWrap="wrap",Z.style.gap="0.45rem";const ce=document.createElement("button");ce.type="button",ce.className="sl-btn-secondary",ce.innerHTML=t("Små ord →",e),ce.onclick=()=>W("samtale_smaaord"),Z.appendChild(ce);const ve=document.createElement("button");ve.type="button",ve.className="sl-btn-secondary",ve.innerHTML=t("Høflighed →",e),ve.onclick=()=>W("samtale_hoeflighed"),Z.appendChild(ve),A.appendChild(Z),X.appendChild(A);const Le=document.createElement("div");Le.className="sl-hero",Le.style.padding="1rem 1.35rem",Le.innerHTML=`
        <h1${s} style="margin:0 0 0.25rem; font-size:clamp(1.35rem, 2.4vw, 1.85rem); font-weight:900; color:#ffffff; text-align:start;">
            ${t("Små lyde i dansk samtale",e)}
        </h1>
        <p${s} style="margin:0; color:#cbd5e1; font-size:0.92rem; line-height:1.45;">
            ${t("20 danske dialoglyde, der styrer turtagning, aktiv lytning og følelser.",e)}
        </p>
    `,X.appendChild(Le);const _e=document.createElement("div");_e.className="sl-tabs",Ee.forEach(r=>{const n=document.createElement("button");n.type="button",n.className=`sl-tab-btn ${be===r.id?"active":""}`,n.dataset.tab=r.id,n.textContent=r.label,n.onclick=()=>ct(r.id),_e.appendChild(n)}),X.appendChild(_e);const $=document.createElement("div");X.appendChild($);function ct(r){be=r;const n=Je()||"da";history.pushState(null,"",`#/${n}/samtale_smaalyde/${r}`),_e.querySelectorAll(".sl-tab-btn").forEach(l=>{l.classList.toggle("active",l.dataset.tab===r)}),$.querySelectorAll(".sl-panel").forEach(l=>{l.classList.toggle("active",l.dataset.panel===r)})}function D(r){const n=document.createElement("div");return n.className=`sl-panel ${be===r?"active":""}`,n.dataset.panel=r,n}const Ae=D("tab_vrimmel");let Me="alle",Ie=me[0],He=!1;const U=document.createElement("div");U.className="sl-card",U.innerHTML=`
        <div class="sl-toolbar">
            <div class="sl-filters">
                <button type="button" class="sl-filter-btn active" data-rfilter="alle">${t("Alle (20)",e)}</button>
                <button type="button" class="sl-filter-btn" data-rfilter="taler" style="border-color:rgba(245,158,11,0.65); color:#fde68a;">${we("taler",14)} ${t("Taler (4)",e)}</button>
                <button type="button" class="sl-filter-btn" data-rfilter="lytter" style="border-color:rgba(6,182,212,0.65); color:#67e8f9;">${we("lytter",14)} ${t("Lytter (7)",e)}</button>
                <button type="button" class="sl-filter-btn" data-rfilter="begge" style="border-color:rgba(192,132,252,0.75); color:#e9d5ff;">${we("begge",14)} ${t("Begge (9)",e)}</button>
            </div>
        </div>

        <div class="sl-stage-wrap">
            <div class="sl-stage-inner" id="sl-stage-inner">
                <img src="assets/samtale_smaalyde_vrimmel.jpg" onerror="this.src= 'assets/samtale_smaaord_vrimmel.jpg'" alt="Vrimlebillede med 20 danske dialoglyde" class="sl-stage-img" />
                <div id="sl-pegefelter-layer"></div>
            </div>
        </div>

        <div class="sl-detail-box" id="sl-detail-box"></div>
    `;const De=U.querySelector("#sl-pegefelter-layer"),Ue=U.querySelector("#sl-detail-box");bt(U.querySelector(".sl-stage-wrap"),De,{lang:e});function p(r,n=13){return we(r,n)}function We(r){const n=u[r.role];Ue.style.borderColor=n.border;const l=r.role==="taler"||r.role==="begge",i=r.role==="lytter"||r.role==="begge",a=r.talerUsage.replace(/^Som TALER[^:]*:\s*/i,""),o=r.lytterUsage.replace(/^Som LYTTER[^:]*:\s*/i,"");Ue.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem; margin-bottom:0.55rem;">
                <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
                    <span style="font-size:1.3rem; font-weight:900; color:#ffffff;">#${r.num}. ${r.sound}</span>
                    <span class="sl-pill-tag" style="background:${n.bg}; color:${n.color}; border:1.5px solid ${n.border};">
                        ${p(r.role,13)} ${t(n.short,e)}
                    </span>
                </div>
                <button type="button" class="sl-btn-primary" id="sl-play-detail-audio" style="display:inline-flex; align-items:center; gap:0.4rem;">
                    ${m.audio(15)} ${t("Lyt",e)}
                </button>
            </div>

            <div${s} style="font-size:0.95rem; color:#f1f5f9; font-weight:700; margin-bottom:0.35rem;">
                ${t(r.turnAction,e)}
            </div>
            <div${s} style="font-size:0.83rem; color:#94a3b8; margin-bottom:0.7rem;">
                <strong>${t("Tonefald:",e)}</strong> ${t(r.intonation,e)}
            </div>

            <div class="${l&&i?"sl-two-cols":""}" style="margin-bottom:0.65rem;">
                ${l?`
                    <div style="background:rgba(245,158,11,0.1); border-left:4px solid #f59e0b; border-radius:12px; padding:0.7rem 0.9rem;">
                        <div style="font-size:0.74rem; font-weight:900; color:#fbbf24; text-transform:uppercase; margin-bottom:0.2rem; display:flex; align-items:center; gap:0.35rem;">
                            ${m.taler(13)} ${t("Som taler",e)}
                        </div>
                        <div style="font-size:0.9rem; color:#f8fafc; line-height:1.45;">${a}</div>
                        ${f(a,"st-tr-sent",e)}
                    </div>
                `:""}
                ${i?`
                    <div style="background:rgba(6,182,212,0.1); border-left:4px solid #06b6d4; border-radius:12px; padding:0.7rem 0.9rem;">
                        <div style="font-size:0.74rem; font-weight:900; color:#22d3ee; text-transform:uppercase; margin-bottom:0.2rem; display:flex; align-items:center; gap:0.35rem;">
                            ${m.lytter(13)} ${t("Som lytter",e)}
                        </div>
                        <div style="font-size:0.9rem; color:#f8fafc; line-height:1.45;">${o}</div>
                        ${f(o,"st-tr-sent",e)}
                    </div>
                `:""}
            </div>

            <div${s} style="font-size:0.83rem; color:#fde68a; background:rgba(245,158,11,0.09); border:1px solid rgba(245,158,11,0.28); border-radius:10px; padding:0.5rem 0.8rem;">
                <strong>${t("Pas på:",e)}</strong> ${t(r.trapTip,e)}
            </div>
        `;const d=Ue.querySelector("#sl-play-detail-audio");d&&(d.onclick=()=>G(r.ttsText,r.ttsRate,r.ttsPitch))}function Be(){De.innerHTML="",me.forEach(r=>{const n=Me!=="alle"&&r.role!==Me,l=r.id===Ie.id,i=document.createElement("button");i.type="button",i.className=`sl-pegefelt role-${r.role} ${r.pointerDir==="up"?"dir-up":""} ${l?"active show-mobile-label":""} compact-mode ${n?"hidden-pin":""}`,i.style.left=`${r.x}%`,i.style.top=`${r.y}%`,i.dataset.sigId=r.id,i.title=`#${r.num} ${r.sound} (${u[r.role].short})`;const a=p(r.role,12);i.innerHTML=`${a}<span>${r.num}</span>`,i.onclick=()=>{Ie=r,We(r),Be()},De.appendChild(i)})}U.querySelectorAll(".sl-filter-btn").forEach(r=>{r.onclick=()=>{Me=r.dataset.rfilter,U.querySelectorAll(".sl-filter-btn").forEach(n=>n.classList.remove("active")),r.classList.add("active"),Be()}}),We(Ie),Be(),Ae.appendChild(U);const M=document.createElement("div");M.className="sl-card";const F=$t([...me]),B={taler:[],lytter:[],begge:[]};let T=0,K="";function ee(){const r=new Set([...B.taler,...B.lytter,...B.begge]);r.has(T)&&(T=F.findIndex((l,i)=>!r.has(i)));const n=T>=0?F[T]:null;if(!He){M.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem;">
                    <div${s} style="font-size:0.96rem; font-weight:800; color:#e2e8f0;">
                        ${t("Sorteringsøvelse: Placér de 20 lyde i Taler, Lytter eller Begge",e)} (${r.size}/${F.length})
                    </div>
                    <button type="button" class="sl-btn-secondary" id="sl-sort-toggle">${t("Åbn øvelse",e)}</button>
                </div>
            `,M.querySelector("#sl-sort-toggle").onclick=()=>{He=!0,ee()};return}M.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <h3${s} style="margin:0; font-size:1.05rem; font-weight:900;">${t("Sortér efter rolle",e)} (${r.size}/${F.length})</h3>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="sl-btn-secondary" id="sl-sort-reset">${t("Nulstil",e)}</button>
                    <button type="button" class="sl-btn-secondary" id="sl-sort-toggle">${t("Skjul",e)}</button>
                </div>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; padding:0.75rem; border-radius:14px; background:rgba(9,14,26,0.85); border:1px solid rgba(148,163,184,0.22); margin-bottom:0.75rem;">
                ${F.map((l,i)=>{const a=r.has(i);return`
                        <button type="button" class="sl-btn-secondary" data-sort-item="${i}" ${a?"disabled":""} style="${a?"opacity:0.32; text-decoration:line-through;":""}${i===T?"background:#f59e0b; color:#0f172a; border-color:#fef08a; font-weight:900;":""}">
                            ${l.sound}
                        </button>
                    `}).join("")}
            </div>

            ${n?`
                <div${s} style="margin-bottom:0.75rem; padding:0.6rem 0.9rem; border-radius:12px; background:rgba(56,189,248,0.12); border:1px solid #38bdf8; font-size:0.9rem;">
                    <strong style="color:#ffffff;">${n.sound}</strong>
                    <span style="color:#cbd5e1;"> - ${t(n.turnAction,e)}</span>
                </div>
            `:`
                <div class="sl-feedback ok"${s} style="margin-bottom:0.75rem;">
                    ${t("Flot! Alle 20 dialoglyde er sorteret.",e)}
                </div>
            `}

            <div class="sl-three-cols">
                ${[{key:"taler",total:4},{key:"lytter",total:7},{key:"begge",total:9}].map(({key:l,total:i})=>{const a=u[l],o=B[l].map(d=>F[d]);return`
                        <button type="button" data-sort-bucket="${l}" style="text-align:left; padding:0.85rem; border-radius:14px; background:${a.bg}; border:2px dashed ${a.border}; color:#ffffff; cursor:pointer;">
                            <div style="font-size:0.94rem; font-weight:900; color:${a.color}; margin-bottom:0.45rem; display:flex; align-items:center; gap:0.35rem;">
                                ${p(l,14)} ${t(a.short,e)} (${o.length}/${i})
                            </div>
                            <div style="display:flex; flex-wrap:wrap; gap:0.3rem;">
                                ${o.length?o.map(d=>`<span style="padding:0.18rem 0.48rem; border-radius:999px; background:rgba(15,23,42,0.88); border:1px solid ${a.border}; font-size:0.76rem; font-weight:800;">${d.shortLabel}</span>`).join(""):`<span style="font-size:0.8rem; color:#94a3b8;">${t("Klik for at placere",e)}</span>`}
                            </div>
                        </button>
                    `}).join("")}
            </div>
            ${K?`<div class="sl-feedback ${K.startsWith("✓")?"ok":"err"}"${s}>${K}</div>`:""}
        `,M.querySelector("#sl-sort-toggle").onclick=()=>{He=!1,ee()},M.querySelector("#sl-sort-reset").onclick=()=>{B.taler=[],B.lytter=[],B.begge=[],T=0,K="",ee()},M.querySelectorAll("[data-sort-item]").forEach(l=>{l.onclick=()=>{T=Number(l.dataset.sortItem),K="",ee()}}),M.querySelectorAll("[data-sort-bucket]").forEach(l=>{l.onclick=()=>{if(T<0)return;const i=l.dataset.sortBucket,a=F[T];a.role===i?(B[i].push(T),K=`✓ ${t("Rigtigt!",e)} "${a.sound}" ${t("er",e)} ${t(u[i].label,e)}.`):K=`✗ ${t("Ikke helt –",e)} "${a.sound}" ${t("hører under",e)} ${t(u[a.role].label,e)}.`,ee()}})}ee(),Ae.appendChild(M),$.appendChild(Ae);const Xe=D("tab_vaelg");let h=0,Ze=0,I=null;const et=new Set,R=document.createElement("div");R.className="sl-card";function ke(){const r=ue[h],n=u[r.role],l=Object.fromEntries(me.map(o=>[o.id,o]));R.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                    <span class="sl-pill-tag" style="background:${n.bg}; color:${n.color}; border:1.5px solid ${n.border};">
                        ${p(r.role,13)} ${t(n.short,e)}
                    </span>
                    <span style="font-size:0.85rem; color:#94a3b8; font-weight:800;">
                        ${t("Opgave",e)} ${h+1}/${ue.length} • ${t("Score:",e)} ${Ze}/${ue.length}
                    </span>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="sl-btn-secondary" id="sl-choose-prev" ${h===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="sl-btn-secondary" id="sl-choose-next" ${h===ue.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div${s} style="font-size:0.9rem; color:#fde68a; background:rgba(245,158,11,0.09); border:1px solid rgba(245,158,11,0.28); border-radius:12px; padding:0.7rem 0.95rem; margin-bottom:0.85rem;">
                <strong>${t("Situation:",e)}</strong> ${t(r.context,e)}
            </div>

            <div style="background:rgba(9,14,26,0.92); border-left:4px solid ${n.color}; border-radius:14px; padding:0.95rem 1.1rem; margin-bottom:0.95rem;">
                <div style="margin-bottom:0.5rem;">
                    <div style="font-size:0.96rem; color:#cbd5e1;">${r.speakerA}</div>
                    ${f(r.speakerA,"st-tr",e)}
                </div>
                <div>
                    <div style="font-size:1.08rem; font-weight:900; color:#ffffff;">${r.speakerB}</div>
                    ${f(r.speakerB,"st-tr-sent",e)}
                </div>
            </div>

            <div class="sl-two-cols">
                ${r.options.map(o=>{const d=l[o];let k="";return I&&(o===r.answerId?k="correct":o===I&&(k="wrong")),`
                        <button type="button" class="sl-option-btn ${k}" data-choose-opt="${o}">
                            <strong>${d.sound}</strong>
                        </button>
                    `}).join("")}
            </div>

            ${I?`
                <div class="sl-feedback ${I===r.answerId?"ok":"err"}"${s}>
                    <div>${I===r.answerId?`✓ ${t("Rigtigt!",e)}`:`✗ ${t("Bedste valg:",e)} "${l[r.answerId].sound}".`} ${t(r.explanation,e)}</div>
                    <div style="margin-top:0.55rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
                        <button type="button" class="sl-btn-primary" id="sl-choose-audio" style="display:inline-flex; align-items:center; gap:0.35rem;">${m.audio(14)} ${t("Lyt",e)}</button>
                        ${h<ue.length-1?`<button type="button" class="sl-btn-secondary" id="sl-choose-advance">${t("Næste →",e)}</button>`:""}
                    </div>
                </div>
            `:""}
        `,R.querySelector("#sl-choose-prev").onclick=()=>{h>0&&(h--,I=null,ke())},R.querySelector("#sl-choose-next").onclick=()=>{h<ue.length-1&&(h++,I=null,ke())},R.querySelectorAll("[data-choose-opt]").forEach(o=>{o.onclick=()=>{const d=o.dataset.chooseOpt;I=d,d===r.answerId&&!et.has(h)&&(et.add(h),Ze++),ke()}});const i=R.querySelector("#sl-choose-audio");if(i){const o=l[r.answerId];i.onclick=()=>G(o.ttsText,o.ttsRate,o.ttsPitch)}const a=R.querySelector("#sl-choose-advance");a&&(a.onclick=()=>{h++,I=null,ke()})}ke(),Xe.appendChild(R),$.appendChild(Xe);const tt=D("tab_duel");let y=0,rt=0,L=null;const nt=new Set,O=document.createElement("div");O.className="sl-card";function fe(){const r=pe[y];O.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                <div>
                    <h3${s} style="margin:0; font-size:1.1rem; font-weight:900;">${t("Taler eller lytter?",e)}</h3>
                    <div style="font-size:0.84rem; color:#94a3b8;">${t("Duel",e)} ${y+1}/${pe.length} • ${t("Rigtige:",e)} ${rt}/${pe.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="sl-btn-secondary" id="sl-duel-prev" ${y===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="sl-btn-secondary" id="sl-duel-next" ${y===pe.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div style="background:rgba(9,14,26,0.92); border:1.5px solid rgba(192,132,252,0.45); border-radius:16px; padding:1rem 1.15rem; margin-bottom:0.95rem;">
                <div${s} style="font-size:0.78rem; font-weight:900; color:#fde68a; text-transform:uppercase; margin-bottom:0.25rem;">
                    ${t("Fokus:",e)} ${t(r.signal,e)}
                </div>
                <div style="font-size:1.08rem; font-weight:900; color:#ffffff; line-height:1.45;">
                    ${r.quote}
                </div>
                ${f(r.quote,"st-tr-sent",e)}
            </div>

            <div class="sl-two-cols">
                ${Tt.map(l=>{const i=u[l.role];let a="";return L&&(l.id===r.correctAction?a="correct":l.id===L&&(a="wrong")),`
                        <button type="button" class="sl-option-btn ${a}" data-duel-opt="${l.id}">
                            <span style="display:inline-flex; align-items:center; gap:0.5rem;">
                                <span style="color:${i.color};">${p(l.role,16)}</span>
                                <span${s}>${t(l.label,e)}</span>
                            </span>
                        </button>
                    `}).join("")}
            </div>

            ${L?`
                <div class="sl-feedback ${L===r.correctAction?"ok":"err"}"${s}>
                    <div>${L===r.correctAction?`✓ ${t("Præcis!",e)}`:`✗ ${t("Se på rollen i dialogen:",e)}`} ${t(r.explanation,e)}</div>
                    ${y<pe.length-1?`<button type="button" class="sl-btn-secondary" id="sl-duel-adv" style="margin-top:0.55rem;">${t("Næste →",e)}</button>`:""}
                </div>
            `:""}
        `,O.querySelector("#sl-duel-prev").onclick=()=>{y>0&&(y--,L=null,fe())},O.querySelector("#sl-duel-next").onclick=()=>{y<pe.length-1&&(y++,L=null,fe())},O.querySelectorAll("[data-duel-opt]").forEach(l=>{l.onclick=()=>{L=l.dataset.duelOpt,L===r.correctAction&&!nt.has(y)&&(nt.add(y),rt++),fe()}});const n=O.querySelector("#sl-duel-adv");n&&(n.onclick=()=>{y++,L=null,fe()})}fe(),tt.appendChild(O),$.appendChild(tt);const Re=D("tab_tonefald");let b=Fe[0],te="naa_video",c=0,_=null;const Q=document.createElement("div");Q.className="sl-card",Q.innerHTML=`
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem; margin-bottom:0.85rem;">
            <h3${s} style="margin:0; font-size:1.18rem; font-weight:900; color:#ffffff;">
                ${t('"Nå… på dansk" - 10 betydninger',e)}
            </h3>
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                <button type="button" class="sl-btn-secondary" id="sl-naa-play-start" style="display:inline-flex; align-items:center; gap:0.35rem;">
                    ${m.play(12)} ${t("Fra start",e)}
                </button>
                <a href="https://youtu.be/${Ce}" target="_blank" rel="noopener noreferrer" class="sl-btn-secondary" style="text-decoration:none;">
                    YouTube ↗
                </a>
            </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:1rem; align-items:start;">
            <div style="background:rgba(9,14,26,0.94); border:1.5px solid rgba(56,189,248,0.35); border-radius:16px; overflow:hidden;">
                <div style="position:relative; width:100%; aspect-ratio:16/9; background:#020617;">
                    <iframe
                        id="sl-naa-yt-iframe"
                        src="https://www.youtube.com/embed/${Ce}?rel=0"
                        title="Nå… på dansk (YouTube)"
                        style="position:absolute; inset:0; width:100%; height:100%; border:0;"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowfullscreen
                    ></iframe>
                </div>
                <div id="sl-naa-active-detail" style="padding:0.85rem 1rem;"></div>
            </div>

            <div style="background:rgba(9,14,26,0.9); border:1px solid rgba(148,163,184,0.22); border-radius:16px; padding:0.8rem;">
                <div id="sl-naa-variants-list" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:0.45rem;"></div>
            </div>
        </div>
    `;const lt=Q.querySelector("#sl-naa-yt-iframe"),Ve=Q.querySelector("#sl-naa-active-detail"),at=Q.querySelector("#sl-naa-variants-list");function Se(r,n){const l=n?`&end=${n}`:"";lt.src=`https://www.youtube.com/embed/${Ce}?start=${r}${l}&autoplay=1&rel=0`}function it(){const r=u[b.role];Ve.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.45rem;">
                <span class="sl-pill-tag" style="background:${r.bg}; color:${r.color}; border:1px solid ${r.border};">
                    ${p(b.role,12)} ${t(r.short,e)}
                </span>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="sl-btn-primary" id="sl-naa-jump-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                        ${m.play(12)} ${t("Klip",e)} (${b.timeLabel})
                    </button>
                    <button type="button" class="sl-btn-secondary" id="sl-naa-tts-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                        ${m.audio(13)} ${t("Lyt",e)}
                    </button>
                </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.65rem; margin-bottom:0.35rem;">
                <div>
                    <div style="font-size:0.98rem; font-weight:900; color:#fde68a;">${b.quoteFromVideo}</div>
                    ${f(b.quoteFromVideo,"st-tr-sent",e)}
                </div>
                <svg width="88" height="34" viewBox="0 0 100 38" style="background:rgba(15,23,42,0.9); border-radius:8px; border:1px solid rgba(148,163,184,0.28); flex-shrink:0;">
                    <path d="${b.curve}" fill="none" stroke="${b.color}" stroke-width="3.2" stroke-linecap="round"/>
                </svg>
            </div>
            <div${s} style="font-size:0.84rem; color:#cbd5e1; line-height:1.45;">
                ${t(b.meaning,e)}
            </div>
        `,Ve.querySelector("#sl-naa-jump-clip").onclick=()=>{Se(b.startSec,b.endSec)},Ve.querySelector("#sl-naa-tts-clip").onclick=()=>{G(b.ttsSample,.88,1.04)},at.innerHTML=Fe.map(n=>{const l=u[n.role],i=n.id===b.id,a=n.badgeText.split("= ")[1]?n.badgeText.split("= ")[1].trim():n.meaning;return`
                <button type="button" data-naa-vid="${n.id}" style="text-align:left; padding:0.5rem 0.68rem; border-radius:11px; background:${i?"rgba(56,189,248,0.18)":"rgba(15,23,42,0.85)"}; border:1.5px solid ${i?"#38bdf8":l.border}; color:#ffffff; cursor:pointer; display:flex; flex-direction:column; gap:0.2rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:0.35rem;">
                        <span style="font-size:0.83rem; font-weight:900; color:#ffffff;">${t(n.label,e)}</span>
                        <span style="font-size:0.69rem; font-weight:900; padding:0.1rem 0.4rem; border-radius:999px; background:${l.bg}; color:${l.color}; display:inline-flex; align-items:center; gap:0.22rem;">${p(n.role,11)} ${n.timeLabel}</span>
                    </div>
                    <div${s} style="font-size:0.74rem; color:#94a3b8; line-height:1.3;">${t(a,e)}</div>
                </button>
            `}).join(""),at.querySelectorAll("[data-naa-vid]").forEach(n=>{n.onclick=()=>{const l=Fe.find(i=>i.id===n.dataset.naaVid);l&&(b=l,it(),Se(l.startSec,l.endSec))}})}Q.querySelector("#sl-naa-play-start").onclick=()=>{Se(0,null)},it(),Re.appendChild(Q);const S=document.createElement("div");S.className="sl-card";function vt(){return te==="naa_video"?Ke.filter(r=>r.isNaaVideo):te==="other"?Ke.filter(r=>!r.isNaaVideo):Ke}function re(){const r=vt();c>=r.length&&(c=0);const n=r[c],l=u[n.role||"lytter"];S.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.7rem;">
                <div>
                    <h3${s} style="margin:0; font-size:1.08rem; font-weight:900;">${t("Tonefalds-øvelser",e)}</h3>
                    <div style="font-size:0.83rem; color:#94a3b8;">${t("Opgave",e)} ${c+1}/${r.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="sl-btn-secondary" id="sl-lab-prev" ${c===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="sl-btn-secondary" id="sl-lab-next" ${c===r.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div class="sl-filters" style="margin-bottom:0.85rem;">
                <button type="button" class="sl-filter-btn ${te==="naa_video"?"active":""}" data-lfilter="naa_video">${t('"Nå" fra video (10)',e)}</button>
                <button type="button" class="sl-filter-btn ${te==="other"?"active":""}" data-lfilter="other">${t("Andre lyde (5)",e)}</button>
                <button type="button" class="sl-filter-btn ${te==="all"?"active":""}" data-lfilter="all">${t("Alle (15)",e)}</button>
            </div>

            <div style="background:rgba(9,14,26,0.92); border:1.5px solid ${l.border}; border-radius:15px; padding:0.95rem 1.1rem; margin-bottom:0.9rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.45rem;">
                    <span class="sl-pill-tag" style="background:${l.bg}; color:${l.color}; border:1px solid ${l.border};">
                        ${p(n.role||"lytter",12)} ${t(l.short,e)}
                    </span>
                    <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                        <button type="button" class="sl-btn-primary" id="sl-lab-listen" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">${m.audio(13)} ${t("Lyt",e)}</button>
                        ${n.isNaaVideo?`
                            <button type="button" class="sl-btn-secondary" id="sl-lab-watch-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                                ${m.play(12)} ${t("Se klip",e)} (${n.videoTimeLabel})
                            </button>
                        `:""}
                    </div>
                </div>
                <div${s} style="font-size:1rem; font-weight:900; color:#fde68a; margin-bottom:0.25rem;">${t(n.title,e)}</div>
                <div${s} style="font-size:0.93rem; color:#e2e8f0; line-height:1.45;">${t(n.situation,e)}</div>
            </div>

            <div class="sl-two-cols">
                ${n.variants.map((o,d)=>{let k="";return _!==null&&(d===n.correctIdx?k="correct":d===_&&(k="wrong")),`
                        <button type="button" class="sl-option-btn ${k}" data-lab-opt="${d}" style="flex-direction:column; align-items:flex-start;">
                            <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:0.5rem;">
                                <span${s} style="font-size:0.94rem; font-weight:900; color:#ffffff;">${t(o.label,e)}</span>
                                <svg width="88" height="34" viewBox="0 0 100 38" style="background:rgba(15,23,42,0.85); border-radius:8px; border:1px solid rgba(148,163,184,0.25); flex-shrink:0;">
                                    <path d="${o.curve}" fill="none" stroke="${o.color}" stroke-width="3.2" stroke-linecap="round"/>
                                </svg>
                            </div>
                            <div${s} style="font-size:0.81rem; color:#cbd5e1; font-weight:600;">${t(o.meaning,e)}</div>
                        </button>
                    `}).join("")}
            </div>

            ${_!==null?`
                <div class="sl-feedback ${_===n.correctIdx?"ok":"err"}"${s}>
                    <div>${_===n.correctIdx?`✓ ${t("Rigtigt!",e)}`:`✗ ${t("Bemærk tonefaldet:",e)}`} ${t(n.explanation,e)}</div>
                    ${c<r.length-1?`<button type="button" class="sl-btn-secondary" id="sl-lab-adv" style="margin-top:0.55rem;">${t("Næste →",e)}</button>`:""}
                </div>
            `:""}
        `,S.querySelectorAll("[data-lfilter]").forEach(o=>{o.onclick=()=>{te=o.dataset.lfilter,c=0,_=null,re()}}),S.querySelector("#sl-lab-prev").onclick=()=>{c>0&&(c--,_=null,re())},S.querySelector("#sl-lab-next").onclick=()=>{c<r.length-1&&(c++,_=null,re())},S.querySelector("#sl-lab-listen").onclick=()=>{G(n.ttsSample,.88,1.04)};const i=S.querySelector("#sl-lab-watch-clip");i&&(i.onclick=()=>{Se(n.videoStart,n.videoEnd),lt.scrollIntoView({behavior:"smooth",block:"center"})}),S.querySelectorAll("[data-lab-opt]").forEach(o=>{o.onclick=()=>{_=Number(o.dataset.labOpt),re()}});const a=S.querySelector("#sl-lab-adv");a&&(a.onclick=()=>{c++,_=null,re()})}re(),Re.appendChild(S),$.appendChild(Re);const Pe=D("tab_uenig_video");let g=Qe[0],ne="all",v=0,N=null;const Y=document.createElement("div");Y.className="sl-card",Y.innerHTML=`
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem; margin-bottom:0.85rem;">
            <h3${s} style="margin:0; font-size:1.18rem; font-weight:900; color:#ffffff;">
                ${t('"At være uenig i noget" - 8 udtryk',e)}
            </h3>
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                <button type="button" class="sl-btn-secondary" id="sl-uenig-play-start" style="display:inline-flex; align-items:center; gap:0.35rem;">
                    ${m.play(12)} ${t("Fra start",e)}
                </button>
                <a href="https://www.youtube.com/watch?v=${Oe}" target="_blank" rel="noopener noreferrer" class="sl-btn-secondary" style="text-decoration:none;">
                    YouTube ↗
                </a>
            </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:1rem; align-items:start;">
            <div style="background:rgba(9,14,26,0.94); border:1.5px solid rgba(192,132,252,0.42); border-radius:16px; overflow:hidden;">
                <div style="position:relative; width:100%; aspect-ratio:16/9; background:#020617;">
                    <iframe
                        id="sl-uenig-yt-iframe"
                        src="https://www.youtube.com/embed/${Oe}?rel=0"
                        title="At være uenig i noget (YouTube)"
                        style="position:absolute; inset:0; width:100%; height:100%; border:0;"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowfullscreen
                    ></iframe>
                </div>
                <div id="sl-uenig-active-detail" style="padding:0.85rem 1rem;"></div>
            </div>

            <div style="background:rgba(9,14,26,0.9); border:1px solid rgba(148,163,184,0.22); border-radius:16px; padding:0.8rem;">
                <div id="sl-uenig-variants-list" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(225px, 1fr)); gap:0.45rem;"></div>
            </div>
        </div>
    `;const ot=Y.querySelector("#sl-uenig-yt-iframe"),qe=Y.querySelector("#sl-uenig-active-detail"),st=Y.querySelector("#sl-uenig-variants-list");function Ne(r,n){const l=n?`&end=${n}`:"";ot.src=`https://www.youtube.com/embed/${Oe}?start=${r}${l}&autoplay=1&rel=0`}function dt(){const r=u[g.role],n=g.register==="hoeflig"?"#4ade80":g.register==="uformel"?"#fbbf24":"#f87171";qe.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.45rem;">
                <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
                    <span class="sl-pill-tag" style="background:rgba(15,23,42,0.9); color:${n}; border:1px solid ${n};">
                        ${t(g.registerLabel,e)}
                    </span>
                    <span class="sl-pill-tag" style="background:${r.bg}; color:${r.color}; border:1px solid ${r.border};">
                        ${p(g.role,12)} ${t(r.short,e)}
                    </span>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="sl-btn-primary" id="sl-uenig-jump-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                        ${m.play(12)} ${t("Klip",e)} (${g.timeLabel})
                    </button>
                    <button type="button" class="sl-btn-secondary" id="sl-uenig-tts-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                        ${m.audio(13)} ${t("Lyt",e)}
                    </button>
                </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.65rem; margin-bottom:0.35rem;">
                <div>
                    <div style="font-size:0.98rem; font-weight:900; color:#fde68a;">${g.quoteFromVideo}</div>
                    ${f(g.quoteFromVideo,"st-tr-sent",e)}
                </div>
                <svg width="88" height="34" viewBox="0 0 100 38" style="background:rgba(15,23,42,0.9); border-radius:8px; border:1px solid rgba(148,163,184,0.28); flex-shrink:0;">
                    <path d="${g.curve}" fill="none" stroke="${g.color}" stroke-width="3.2" stroke-linecap="round"/>
                </svg>
            </div>
            <div${s} style="font-size:0.84rem; color:#cbd5e1; line-height:1.45;">
                ${t(g.meaning,e)}
            </div>
        `,qe.querySelector("#sl-uenig-jump-clip").onclick=()=>{Ne(g.startSec,g.endSec)},qe.querySelector("#sl-uenig-tts-clip").onclick=()=>{G(g.ttsSample,.9,1.02)},st.innerHTML=Qe.map(l=>{const i=l.id===g.id,a=l.register==="hoeflig"?"#4ade80":l.register==="uformel"?"#f59e0b":"#f87171";return`
                <button type="button" data-uenig-vid="${l.id}" style="text-align:left; padding:0.5rem 0.68rem; border-radius:11px; background:${i?"rgba(192,132,252,0.2)":"rgba(15,23,42,0.85)"}; border:1.5px solid ${i?"#e879f9":a}; color:#ffffff; cursor:pointer; display:flex; flex-direction:column; gap:0.2rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:0.35rem;">
                        <span style="font-size:0.82rem; font-weight:900; color:#ffffff;">${l.label}</span>
                        <span style="font-size:0.69rem; font-weight:900; padding:0.1rem 0.4rem; border-radius:999px; background:rgba(15,23,42,0.9); color:${a}; border:1px solid ${a};">${l.timeLabel}</span>
                    </div>
                    <div${s} style="font-size:0.73rem; color:#94a3b8; font-weight:700;">${t(l.registerLabel,e)}</div>
                </button>
            `}).join(""),st.querySelectorAll("[data-uenig-vid]").forEach(l=>{l.onclick=()=>{const i=Qe.find(a=>a.id===l.dataset.uenigVid);i&&(g=i,dt(),Ne(i.startSec,i.endSec))}})}Y.querySelector("#sl-uenig-play-start").onclick=()=>{Ne(0,null)},dt(),Pe.appendChild(Y);const w=document.createElement("div");w.className="sl-card";function kt(){return ne==="hoeflig"?Ye.filter(r=>r.register==="hoeflig"):ne==="uformel"?Ye.filter(r=>r.register==="uformel"||r.register==="slang"):Ye}function le(){const r=kt();v>=r.length&&(v=0);const n=r[v],l=u[n.role||"lytter"];w.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.7rem;">
                <div>
                    <h3${s} style="margin:0; font-size:1.08rem; font-weight:900;">${t("Øvelser til videoen",e)}</h3>
                    <div style="font-size:0.83rem; color:#94a3b8;">${t("Opgave",e)} ${v+1}/${r.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="sl-btn-secondary" id="sl-uenig-prev" ${v===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="sl-btn-secondary" id="sl-uenig-next" ${v===r.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div class="sl-filters" style="margin-bottom:0.85rem;">
                <button type="button" class="sl-filter-btn ${ne==="all"?"active":""}" data-ufilter="all">${t("Alle (8)",e)}</button>
                <button type="button" class="sl-filter-btn ${ne==="uformel"?"active":""}" data-ufilter="uformel">${t("Uformel (5)",e)}</button>
                <button type="button" class="sl-filter-btn ${ne==="hoeflig"?"active":""}" data-ufilter="hoeflig">${t("Høflig (3)",e)}</button>
            </div>

            <div style="background:rgba(9,14,26,0.92); border:1.5px solid ${l.border}; border-radius:15px; padding:0.95rem 1.1rem; margin-bottom:0.9rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.45rem;">
                    <span class="sl-pill-tag" style="background:${l.bg}; color:${l.color}; border:1px solid ${l.border};">
                        ${p(n.role||"lytter",12)} ${t(l.short,e)}
                    </span>
                    <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                        <button type="button" class="sl-btn-primary" id="sl-uenig-listen" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">${m.audio(13)} ${t("Lyt",e)}</button>
                        <button type="button" class="sl-btn-secondary" id="sl-uenig-watch-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                            ${m.play(12)} ${t("Se klip",e)} (${n.videoTimeLabel})
                        </button>
                    </div>
                </div>
                <div${s} style="font-size:1rem; font-weight:900; color:#fde68a; margin-bottom:0.25rem;">${t(n.title,e)}</div>
                <div${s} style="font-size:0.93rem; color:#e2e8f0; line-height:1.45;">${t(n.situation,e)}</div>
            </div>

            <div class="sl-two-cols">
                ${n.variants.map((a,o)=>{let d="";return N!==null&&(o===n.correctIdx?d="correct":o===N&&(d="wrong")),`
                        <button type="button" class="sl-option-btn ${d}" data-uenig-opt="${o}" style="flex-direction:column; align-items:flex-start;">
                            <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:0.5rem;">
                                <span${s} style="font-size:0.94rem; font-weight:900; color:#ffffff;">${t(a.label,e)}</span>
                                <svg width="88" height="34" viewBox="0 0 100 38" style="background:rgba(15,23,42,0.85); border-radius:8px; border:1px solid rgba(148,163,184,0.25); flex-shrink:0;">
                                    <path d="${a.curve}" fill="none" stroke="${a.color}" stroke-width="3.2" stroke-linecap="round"/>
                                </svg>
                            </div>
                            <div${s} style="font-size:0.81rem; color:#cbd5e1; font-weight:600;">${t(a.meaning,e)}</div>
                        </button>
                    `}).join("")}
            </div>

            ${N!==null?`
                <div class="sl-feedback ${N===n.correctIdx?"ok":"err"}"${s}>
                    <div>${N===n.correctIdx?`✓ ${t("Rigtigt!",e)}`:`✗ ${t("Se videoens eksempel:",e)}`} ${t(n.explanation,e)}</div>
                    ${v<r.length-1?`<button type="button" class="sl-btn-secondary" id="sl-uenig-adv" style="margin-top:0.55rem;">${t("Næste →",e)}</button>`:""}
                </div>
            `:""}
        `,w.querySelectorAll("[data-ufilter]").forEach(a=>{a.onclick=()=>{ne=a.dataset.ufilter,v=0,N=null,le()}}),w.querySelector("#sl-uenig-prev").onclick=()=>{v>0&&(v--,N=null,le())},w.querySelector("#sl-uenig-next").onclick=()=>{v<r.length-1&&(v++,N=null,le())},w.querySelector("#sl-uenig-listen").onclick=()=>{G(n.ttsSample,.9,1.02)},w.querySelector("#sl-uenig-watch-clip").onclick=()=>{Ne(n.videoStart,n.videoEnd),ot.scrollIntoView({behavior:"smooth",block:"center"})},w.querySelectorAll("[data-uenig-opt]").forEach(a=>{a.onclick=()=>{N=Number(a.dataset.uenigOpt),le()}});const i=w.querySelector("#sl-uenig-adv");i&&(i.onclick=()=>{v++,N=null,le()})}le(),Pe.appendChild(w),$.appendChild(Pe);const gt=D("tab_live");let he=0,ae=0,j=null;const ye=[],V=document.createElement("div");V.className="sl-card";function ie(){const r=Ge[he],n=r.turns[ae],l=n?u[n.targetRole]:null;V.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                <h3${s} style="margin:0; font-size:1.1rem; font-weight:900;">${t("Hold samtalen i live",e)}</h3>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                    ${Ge.map((d,k)=>`
                        <button type="button" class="sl-filter-btn ${k===he?"active":""}" data-sim-pick="${k}">
                            ${t(d.title,e)}
                        </button>
                    `).join("")}
                </div>
            </div>

            <div${s} style="font-size:0.88rem; color:#cbd5e1; background:rgba(15,23,42,0.85); border:1px solid rgba(148,163,184,0.22); border-radius:12px; padding:0.65rem 0.95rem; margin-bottom:0.9rem;">
                ${t(r.scene,e)}
            </div>

            <div style="display:flex; flex-direction:column; gap:0.55rem; margin-bottom:0.95rem;">
                ${ye.map(d=>`
                    <div style="background:rgba(30,41,59,0.75); border-radius:12px; padding:0.6rem 0.9rem; font-size:0.88rem; color:#cbd5e1;">
                        <div>${d.partnerLine}</div>
                        ${f(d.partnerLine,"st-tr",e)}
                    </div>
                    <div style="align-self:flex-end; background:rgba(34,197,94,0.18); border:1px solid rgba(74,222,128,0.45); border-radius:12px; padding:0.55rem 0.9rem; font-size:0.88rem; color:#bbf7d0; font-weight:800;">
                        <div>${t("Dig:",e)} "${d.userReply}" ✓</div>
                        ${f(d.userReply,"st-tr",e)}
                    </div>
                `).join("")}
            </div>

            ${n?`
                <div style="background:rgba(9,14,26,0.94); border-left:4px solid ${l.color}; border-radius:14px; padding:0.95rem 1.1rem; margin-bottom:0.9rem;">
                    <div style="margin-bottom:0.5rem;">
                        <div style="font-size:1rem; color:#ffffff; font-weight:800;">${n.partnerLine}</div>
                        ${f(n.partnerLine,"st-tr-sent",e)}
                    </div>
                    <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                        <span class="sl-pill-tag" style="background:${l.bg}; color:${l.color}; border:1px solid ${l.border};">
                            ${p(n.targetRole,12)} ${t(l.short,e)}
                        </span>
                        <span${s} style="font-size:0.86rem; color:#fde68a; font-weight:700;">${t(n.instruction,e)}</span>
                    </div>
                </div>

                <div style="display:flex; flex-direction:column; gap:0.5rem;">
                    ${n.options.map((d,k)=>{let ze="";return j!==null&&(d.ok?ze="correct":k===j&&(ze="wrong")),`
                            <button type="button" class="sl-option-btn ${ze}" data-sim-opt="${k}" style="flex-direction:column; align-items:flex-start; gap:0.12rem;">
                                <span>"${d.text}"</span>
                                ${f(d.text,"st-tr-opt",e)}
                            </button>
                        `}).join("")}
                </div>

                ${j!==null?`
                    <div class="sl-feedback ${n.options[j].ok?"ok":"err"}"${s}>
                        <div>${t(n.options[j].feedback,e)}</div>
                        ${n.options[j].ok?`
                            <button type="button" class="sl-btn-primary" id="sl-sim-continue" style="margin-top:0.55rem;">
                                ${ae<r.turns.length-1?t("Fortsæt →",e):t("Afslut",e)}
                            </button>
                        `:""}
                    </div>
                `:""}
            `:`
                <div class="sl-feedback ok"${s}>
                    <div style="font-size:1rem; margin-bottom:0.45rem;">✓ ${t("Flot! Du gennemførte samtalen med",e)} ${t(r.partner,e)}.</div>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                        <button type="button" class="sl-btn-secondary" id="sl-sim-restart">${t("Prøv igen",e)}</button>
                        ${he<Ge.length-1?`<button type="button" class="sl-btn-primary" id="sl-sim-next-scene">${t("Næste samtale →",e)}</button>`:""}
                    </div>
                </div>
            `}
        `,V.querySelectorAll("[data-sim-pick]").forEach(d=>{d.onclick=()=>{he=Number(d.dataset.simPick),ae=0,j=null,ye.length=0,ie()}}),V.querySelectorAll("[data-sim-opt]").forEach(d=>{d.onclick=()=>{j=Number(d.dataset.simOpt),ie()}});const i=V.querySelector("#sl-sim-continue");i&&(i.onclick=()=>{const d=n.options[j];ye.push({partnerLine:n.partnerLine,userReply:d.text}),ae++,j=null,ie()});const a=V.querySelector("#sl-sim-restart");a&&(a.onclick=()=>{ae=0,j=null,ye.length=0,ie()});const o=V.querySelector("#sl-sim-next-scene");o&&(o.onclick=()=>{he++,ae=0,j=null,ye.length=0,ie()})}ie(),gt.appendChild(V),$.appendChild(gt);const mt=D("tab_robot");let E=0,P=null,q=null;const z=document.createElement("div");z.className="sl-card";function oe(){const r=xe[E],n=P===r.slot1Answer&&q===r.slot2Answer,l=r.slotsText.replace("[1]",`<strong style="padding:0.15rem 0.5rem; border-radius:6px; background:${P===r.slot1Answer?"rgba(34,197,94,0.28)":"rgba(245,158,11,0.25)"}; color:#fde68a;">${P||"[ 1 ]"}</strong>`).replace("[2]",`<strong style="padding:0.15rem 0.5rem; border-radius:6px; background:${q===r.slot2Answer?"rgba(34,197,94,0.28)":"rgba(6,182,212,0.25)"}; color:#67e8f9;">${q||"[ 2 ]"}</strong>`);z.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                <div>
                    <h3${s} style="margin:0; font-size:1.1rem; font-weight:900;">${t("Fra robot-dansk til levende dialoglyde",e)}</h3>
                    <div${s} style="font-size:0.84rem; color:#94a3b8;">${t("Dialog",e)} ${E+1}/${xe.length}: ${t(r.title,e)}</div>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="sl-btn-secondary" id="sl-rob-prev" ${E===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="sl-btn-secondary" id="sl-rob-next" ${E===xe.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div style="background:rgba(239,68,68,0.12); border:1px solid rgba(248,113,113,0.35); border-radius:12px; padding:0.7rem 0.95rem; margin-bottom:0.7rem; color:#fecaca; font-size:0.93rem;">
                <div>${r.robotText}</div>
                ${f(r.robotText,"st-tr",e)}
            </div>

            <div style="background:rgba(34,197,94,0.12); border:1.5px solid rgba(74,222,128,0.45); border-radius:14px; padding:0.9rem 1.05rem; margin-bottom:0.95rem; color:#ffffff; font-size:1.03rem; line-height:1.55;">
                <div>${l}</div>
                ${f(r.slotsText,"st-tr-sent",e)}
            </div>

            <div class="sl-two-cols">
                <div style="background:rgba(9,14,26,0.85); border:1px solid rgba(148,163,184,0.25); border-radius:14px; padding:0.85rem;">
                    <div style="font-size:0.8rem; font-weight:900; color:#fde68a; text-transform:uppercase; margin-bottom:0.45rem;">${t("Plads [ 1 ]",e)}</div>
                    <div style="display:flex; flex-direction:column; gap:0.4rem;">
                        ${r.slot1Options.map(a=>`
                            <button type="button" class="sl-option-btn ${P===a?a===r.slot1Answer?"correct":"wrong":""}" data-rob-s1="${a}">
                                <span>${a}</span>
                            </button>
                        `).join("")}
                    </div>
                </div>
                <div style="background:rgba(9,14,26,0.85); border:1px solid rgba(148,163,184,0.25); border-radius:14px; padding:0.85rem;">
                    <div style="font-size:0.8rem; font-weight:900; color:#67e8f9; text-transform:uppercase; margin-bottom:0.45rem;">${t("Plads [ 2 ]",e)}</div>
                    <div style="display:flex; flex-direction:column; gap:0.4rem;">
                        ${r.slot2Options.map(a=>`
                            <button type="button" class="sl-option-btn ${q===a?a===r.slot2Answer?"correct":"wrong":""}" data-rob-s2="${a}">
                                <span>${a}</span>
                            </button>
                        `).join("")}
                    </div>
                </div>
            </div>

            ${n?`
                <div class="sl-feedback ok"${s}>
                    <div>✓ ${t(r.explanation,e)}</div>
                    ${E<xe.length-1?`<button type="button" class="sl-btn-secondary" id="sl-rob-adv" style="margin-top:0.55rem;">${t("Næste →",e)}</button>`:""}
                </div>
            `:""}
        `,z.querySelector("#sl-rob-prev").onclick=()=>{E>0&&(E--,P=null,q=null,oe())},z.querySelector("#sl-rob-next").onclick=()=>{E<xe.length-1&&(E++,P=null,q=null,oe())},z.querySelectorAll("[data-rob-s1]").forEach(a=>{a.onclick=()=>{P=a.dataset.robS1,oe()}}),z.querySelectorAll("[data-rob-s2]").forEach(a=>{a.onclick=()=>{q=a.dataset.robS2,oe()}});const i=z.querySelector("#sl-rob-adv");i&&(i.onclick=()=>{E++,P=null,q=null,oe()})}oe(),mt.appendChild(z),$.appendChild(mt);const ut=D("tab_detektiv");let H=0,se="",de=!1,ge=!1;const pt=new Set,J=document.createElement("div");J.className="sl-card";function je(){const r=$e[H],l=Object.fromEntries(me.map(a=>[a.id,a]))[r.answerId];J.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <div>
                    <h3${s} style="margin:0; font-size:1.1rem; font-weight:900;">${t("Lyd-detektiven",e)}</h3>
                    <div style="font-size:0.83rem; color:#94a3b8;">${t("Mission",e)} ${H+1}/${$e.length} • ${t("Løst:",e)} ${pt.size}/${$e.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                    <button type="button" class="sl-btn-secondary" id="sl-det-hint">${ge?t("Skjul spor",e):t("Vis spor",e)}</button>
                    <button type="button" class="sl-btn-secondary" id="sl-det-prev" ${H===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="sl-btn-secondary" id="sl-det-next" ${H===$e.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div${s} style="background:rgba(56,189,248,0.12); border:1.5px solid #38bdf8; border-radius:14px; padding:0.85rem 1.05rem; margin-bottom:0.8rem;">
                <div style="font-size:0.98rem; font-weight:900; color:#ffffff;">${t(r.prompt,e)}</div>
                ${ge?`<div style="font-size:0.83rem; color:#bae6fd; margin-top:0.35rem;">${t("Spor:",e)} ${t(r.hint,e)}</div>`:""}
            </div>

            ${se?`<div class="sl-feedback ${de?"ok":"err"}"${s} style="margin-top:0; margin-bottom:0.8rem;">${se}</div>`:""}

            <div class="sl-stage-wrap">
                <div class="sl-stage-inner">
                    <img src="assets/samtale_smaalyde_vrimmel.jpg" onerror="this.src= 'assets/samtale_smaaord_vrimmel.jpg'" alt="Lyd-detektiv vrimlebillede" class="sl-stage-img" />
                    <div id="sl-det-pins"></div>
                </div>
            </div>
        `;const i=J.querySelector("#sl-det-pins");bt(J.querySelector(".sl-stage-wrap"),i,{lang:e}),me.forEach(a=>{const o=document.createElement("button");o.type="button";const d=de&&a.id===r.answerId;o.className=`sl-pegefelt role-${a.role} ${a.pointerDir==="up"?"dir-up":""} ${d?"active show-mobile-label":"compact-mode"}`,o.style.left=`${a.x}%`,o.style.top=`${a.y}%`,o.innerHTML=d?`<span class="sl-pegefelt-num">${a.num}</span>${p(a.role,12)}<span class="sl-pegefelt-label">${a.shortLabel}</span>`:`${p(a.role,12)}<span>${a.num}</span>`,o.onclick=()=>{a.id===r.answerId?(de=!0,pt.add(H),se=`✓ ${t("Fundet!",e)} #${l.num} "${l.sound}" (${t(u[l.role].label,e)}): ${t(l.turnAction,e)}`,G(l.ttsText,l.ttsRate,l.ttsPitch)):(de=!1,se=`✗ ${t("Det var",e)} #${a.num} "${a.sound}". ${t("Prøv igen.",e)}`),je()},i.appendChild(o)}),J.querySelector("#sl-det-hint").onclick=()=>{ge=!ge,je()},J.querySelector("#sl-det-prev").onclick=()=>{H>0&&(H--,se="",de=!1,ge=!1,je())},J.querySelector("#sl-det-next").onclick=()=>{H<$e.length-1&&(H++,se="",de=!1,ge=!1,je())}}je(),ut.appendChild(J),$.appendChild(ut),C.appendChild(X)}export{me as DIALOG_SOUNDS,Lt as renderSamtaleSmaalydeView};
