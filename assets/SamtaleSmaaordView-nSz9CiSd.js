import{g as Ye,T as Et,U as At,W as Dt,h as Jt,X as t,Y as It,Z as p}from"./translations-bundle-YTSO-kTR.js";import{s as Vt}from"./shuffle-X2-kEKJo.js";import{a as g,s as m}from"./samtaleIcons-CYp9sdGj.js";import{p as Lt}from"./index-CcpUiu8l.js";const k={taler:{id:"taler",label:"Taler",short:"TALER",subtitle:"Når du tager, holder eller afleverer ordet",color:"#f59e0b",border:"rgba(245, 158, 11, 0.75)",bg:"rgba(245, 158, 11, 0.16)",chipBg:"linear-gradient(135deg, rgba(180, 83, 9, 0.94), rgba(120, 53, 15, 0.96))",glow:"rgba(245, 158, 11, 0.4)"},lytter:{id:"lytter",label:"Lytter",short:"LYTTER",subtitle:"Når du støtter og reagerer uden at afbryde",color:"#06b6d4",border:"rgba(6, 182, 212, 0.8)",bg:"rgba(6, 182, 212, 0.16)",chipBg:"linear-gradient(135deg, rgba(14, 116, 144, 0.94), rgba(15, 23, 42, 0.96))",glow:"rgba(6, 182, 212, 0.42)"}},be=[{id:"oehm",num:1,word:"Øh... / Øhm...",shortLabel:"Øhm...",role:"taler",turnAction:"Holde ordet (tænkepause)",intonation:"→ Jævn, svævende tone (munden lukkes på -m)",ttsText:"Øhm, jeg tror vi mødes klokken ti.",ttsRate:.85,ttsPitch:.98,x:9,y:27,pointerDir:"down",bodyCue:"Kigger skråt op med en finger ved hagen, mens hun tænker.",definition:'Danskernes vigtigste "ventelyd" som taler. Når du siger "øh" eller "øhm", viser du lytteren: "Jeg er ikke færdig med at tale – jeg leder bare lige efter den næste tanke!"',whenToUse:"Brug det midt i din taletur i stedet for helt tavshed, så den anden ikke tror, at du er færdig.",dialogueA:"Hvornår går toget egentlig?",dialogueB:"<strong>Øhm...</strong> jeg tror først det går kvart over fire.",trapTip:"Helt tavshed midt i en sætning får danskere til at tro, at du har givet ordet videre!"},{id:"altsaa",num:2,word:"Altså...",shortLabel:"Altså...",role:"taler",turnAction:"Tage ordet & forklare/præcisere",intonation:"↘ Let vægt på første stavelse (AL-så)",ttsText:"Altså, det handler mest om, at vi får en god start.",ttsRate:.9,ttsPitch:1.02,x:19.5,y:21,pointerDir:"down",bodyCue:"Læner sig frem ved kaffebaren med åben håndflade for at uddybe sin pointe.",definition:"Et klassisk start- og forklaringsord for taleren. Bruges når du tager ordet for at opsummere, præcisere hvad du mener, eller rette en lille misforståelse på en blød måde.",whenToUse:'Start din sætning med "Altså...", når du vil forklare sammenhængen eller sige din ærlige mening.',dialogueA:"Synes du ikke, opgaven er lidt svær?",dialogueB:"<strong>Altså...</strong> den tager lidt tid, men vi kan sagtens løse den sammen.",trapTip:'Bemærk udtalen: "t" er stumt på dansk, så det udtales [alså].'},{id:"naa_men",num:3,word:"Nå, men...",shortLabel:"Nå, men...",role:"taler",turnAction:"Skifte emne eller runde af",intonation:'↘ Kort "nå" efterfulgt af hurtigt "men..."',ttsText:"Nå, men jeg må også hellere komme videre!",ttsRate:.92,ttsPitch:1.05,x:85,y:52,pointerDir:"down",bodyCue:"Kigger venligt på sit armbåndsur ved døren med skuldertasken klar.",definition:'Det danske "gear-skifte" i en samtale! Når en lille pause opstår, bruger taleren "Nå, men..." til enten at skifte til et nyt emne eller runde samtalen hyggeligt af.',whenToUse:'Sig "Nå, men..." når I er færdige med ét emne, eller når du høfligt skal videre på arbejde eller hjem.',dialogueA:"Ja, det var virkelig en hyggelig weekend.",dialogueB:"<strong>Nå, men...</strong> vi må hellere komme i gang med dagens møde!",trapTip:'Uden "Nå, men..." kan et pludseligt farvel eller emneskift føles brat på dansk.'},{id:"hvad_hedder_det",num:4,word:"Hvad hedder det...",shortLabel:"Hvad hedder det...",role:"taler",turnAction:"Holde ordet (ordsøger)",intonation:"→ Hurtigt og lavt, mens man leder efter ordet",ttsText:"Jeg skal lige hente en, hvad hedder det, en hæftemaskine.",ttsRate:.92,ttsPitch:.98,x:31,y:49,pointerDir:"down",bodyCue:"Knipser let med fingrene i sofaen, mens han leder efter det helt rigtige danske ord.",definition:'En uundværlig redningskrans når du taler dansk! Selv indfødte danskere siger "hvad hedder det..." mange gange om dagen, når et bestemt ord lige ligger på tungen.',whenToUse:"Skyd det ind midt i sætningen, når du mangler en glose – så beholder du taleturen og inviterer evt. lytteren til at hjælpe med ordet.",dialogueA:"Hvad skulle du købe i byggemarkedet?",dialogueB:"Jeg manglede sådan en... <strong>hvad hedder det...</strong> en svensknøgle!",trapTip:"Udtales i hurtigt talesprog næsten som ét blødt ord: [va-heð-ɔ-de]."},{id:"ikke_vel",num:5,word:"...ikke? / ...vel?",shortLabel:"...ikke? / vel?",role:"taler",turnAction:"Aflevere taleturen & søge enighed",intonation:"↗ Stigende spørgetone allerbagerst i sætningen",ttsText:"Vi ses i morgen klokken ni, ikke?",ttsRate:.9,ttsPitch:1.08,x:57.5,y:48,pointerDir:"down",bodyCue:"Rækker begge åbne håndflader frem mod kollegaen ved rundbordet for at give ordet videre.",definition:'Talerens venlige stafet-aflevering i slutningen af en sætning. "...ikke?" bruges efter en positiv sætning, og "...vel?" bruges efter en negativ sætning (med "ikke").',whenToUse:'Sæt det i slutningen af din sætning for at sige: "Er du enig med mig? Nu er det din tur til at svare!"',dialogueA:"Det er et rigtig godt tilbud, <strong>ikke?</strong> (Positiv sætning → ikke?)",dialogueB:"Du har ikke glemt nøglerne, <strong>vel?</strong> (Negativ sætning → vel?)",trapTip:'I daglig tale udtales "...ikke?" ofte kort som [ik’]. Husk: positiv + ikke?, negativ + vel?'},{id:"jo_taler",num:6,word:"jo",shortLabel:"jo (fælles viden)",role:"taler",turnAction:"Skabe fælles bånd med lytteren",intonation:'→ Tryksvagt inde i sætningen (eller trykstærkt "Jo!" som svar)',ttsText:"Det regner jo altid lidt i november, men vi hygger os.",ttsRate:.9,ttsPitch:1,x:65.5,y:29,pointerDir:"down",bodyCue:"Smiler indforstået ved vinduet og peger ud mod vejret, som begge kender til.",definition:'På dansk har "jo" to nøglefunktioner for taleren: 1) Inde i sætningen betyder det "som vi begge to godt ved" (socialt lim). 2) Forrest som svar ("Jo!") modbeviser det et spørgsmål med "ikke".',whenToUse:'Brug tryksvagt "jo" efter verbet for at inddrage lytteren ("Du ved jo godt..."), og brug "Jo!" når du svarer ja til et negativt spørgsmål.',dialogueA:"Kommer du ikke med til kaffe?",dialogueB:"<strong>Jo</strong>, selvfølgelig! Vi plejer <strong>jo</strong> altid at drikke fredagskaffe sammen.",trapTip:'Svar aldrig "Ja" på et spørgsmål med "ikke" ("Er du ikke klar?") – sig altid "Jo!".'},{id:"lige",num:7,word:"lige",shortLabel:"lige",role:"taler",turnAction:"Blødgøre ønske eller hurtigt indskud",intonation:"→ Blødt og hurtigt [liː] eller [li]",ttsText:"Må jeg lige spørge dig om noget?",ttsRate:.92,ttsPitch:1.03,x:51,y:30,pointerDir:"down",bodyCue:"Løfter hånden høfligt ved bordet for at stille et lille, hurtigt spørgsmål.",definition:'Danskernes foretrukne høfligheds-smøremiddel. Når du som taler tager ordet eller beder om noget, får "lige" det til at lyde ubesværet, venligt og slet ikke krævende.',whenToUse:'Sæt "lige" ind når du tager en kort taletur ("Jeg siger lige noget", "Må jeg lige spørge...") eller blødgør en opfordring ("Prøv lige at høre!").',dialogueA:"Undskyld jeg afbryder – må jeg <strong>lige</strong> låne sukkeret?",dialogueB:"Ja da, jeg rækker dig den <strong>lige</strong> her!",trapTip:'På dansk bruger man næsten aldrig et direkte "please" – man bruger "lige" (ofte sammen med "Vil du...?").'},{id:"faktisk",num:8,word:"Faktisk / Egentlig",shortLabel:"Faktisk...",role:"taler",turnAction:"Tilføje overraskende nuance eller blød uenighed",intonation:"↘ Tydeligt tryk på FAK-tisk / E-gentlig",ttsText:"Faktisk tror jeg, at bussen kører fra den anden side.",ttsRate:.9,ttsPitch:1,x:94,y:48,pointerDir:"down",bodyCue:"Står ved bogreolen og løfter pegefingeren venligt med en ny oplysning.",definition:"Talerens værktøj til at bringe en ny vinkel, en lille overraskelse eller en høflig korrektion ind i samtalen uden at virke bedrevidende.",whenToUse:'Brug "Faktisk..." eller "Egentlig..." når du tager ordet og vil sige noget, der nuancerer det, den anden lige har sagt.',dialogueA:"Det er vist helt umuligt at få billetter i dag.",dialogueB:"<strong>Faktisk</strong> så jeg lige, at der stadig er fem ledige pladser!",trapTip:'"Egentlig" udtales med stumt g og t i midten: ca. [ɑjnli].'},{id:"mmm",num:9,word:"Mmm / Mm-hm",shortLabel:"Mmm / Mm-hm",role:"lytter",turnAction:'Aktivt lyttesignal ("fortsæt bare!")',intonation:"↗ Let stigende på anden stavelse (mm-HM) med lukket mund",ttsText:"Mm-hm, jeg hører hvad du siger.",ttsRate:.88,ttsPitch:1.05,x:30,y:25,pointerDir:"down",bodyCue:"Nikker roligt med lukket mund og kaffekop i hånden, mens hun lytter opmærksomt.",definition:'Det mest brugte danske lyttesignal ("backchanneling"). Fordi munden er lukket, signalerer du tydeligt til taleren: "Jeg lytter 100 % til dig, og jeg har IKKE tænkt mig at afbryde dig!"',whenToUse:'Giv et blødt "Mmm" eller "Mm-hm" sammen med et nik for hver 1–2 sætninger, mens den anden fortæller.',dialogueA:"Og så måtte jeg cykle hele vejen hjem i modvind...",dialogueB:"<strong>Mm-hm...</strong> (nikker medfølende, så taleren trygt fortsætter)",trapTip:"Hvis en lytter er helt tavs og ubevægelig på dansk, bliver taleren usikker og stopper op!"},{id:"ja_lytter",num:10,word:"Ja / Ja-ja",shortLabel:"Ja / Ja-ja",role:"lytter",turnAction:"Løbende bekræftelse undervejs",intonation:'→ Kort og let ("ja") – eller hurtigt dobbelt ("ja-ja" = jeg har forstået)',ttsText:"Ja, præcis, ja.",ttsRate:.95,ttsPitch:1.05,x:74.5,y:32,pointerDir:"down",bodyCue:"Sidder på vinduesbænken og nikker bekræftende med et lille smil.",definition:'Små hurtige "ja"-dryp, som lytteren lægger ind i talerens små pauser for at vise, at man følger tråden. På dansk trækker man endda nogle gange et kort "ja" ind på en indånding!',whenToUse:'Brug et enkelt blødt "Ja" for at støtte taleren. Pas lidt på med for hurtigt "Ja-ja!", som kan betyde "Jeg HAR forstået det, kom videre".',dialogueA:"Så drejer du bare til venstre nede ved bageren...",dialogueB:"<strong>Ja...</strong> (viser at vejvisningen er forstået indtil nu)",trapTip:'Et roligt "Ja" = jeg følger med. Et utålmodigt "Ja-ja-ja" = stop med at gentage det!'},{id:"naa_kort",num:11,word:"Nå! (kort)",shortLabel:"Nå! (kort)",role:"lytter",turnAction:"Reaktion på ny eller overraskende info",intonation:"↗ Kort, vågent og stigende [nʌ!]",ttsText:"Nå! Det vidste jeg slet ikke!",ttsRate:.92,ttsPitch:1.18,x:42,y:47,pointerDir:"down",bodyCue:"Løfter øjenbrynene overrasket i lænestolen over en uventet nyhed.",definition:'Lytterens lynhurtige kvittering når taleren fortæller noget NYT eller uventet! Et kort, friskt "Nå!" betyder: "Hov, det var ny viden for mig – hvor interessant!"',whenToUse:'Sig et kort "Nå!" (ofte efterfulgt af "Okay!" eller "Virkelig?"), når taleren giver dig en ny oplysning.',dialogueA:"Vidste du, at vores nye kollega har boet fem år i Spanien?",dialogueB:"<strong>Nå!</strong> Det anede jeg ikke – hvor spændende!",trapTip:'Pas på tonefaldet: Et livligt, stigende "Nå!" er interesseret. Et helt fladt, kort "Nå." kan lyde koldt eller ligeglad!'},{id:"naaaa_langt",num:12,word:"Nååå... (langt)",shortLabel:"Nååå... (langt)",role:"lytter",turnAction:"Aha-forståelse eller varm medfølelse",intonation:"↘ Langtrukkent, blødt og faldende [nʌːː]",ttsText:"Nååå, nu forstår jeg hvad du mener!",ttsRate:.82,ttsPitch:.92,x:20.5,y:51,pointerDir:"down",bodyCue:"Lægger hånden varmt på brystet i sofaen, da brikkerne pludselig falder på plads.",definition:'Når du trækker "Nå" langt ud til "Nååå...", skifter ordet totalt betydning! Som lytter betyder det enten: 1) "Aha, NU faldt tiøren, nu forstår jeg sammenhængen!" eller 2) "Årh, hvor er det synd / sødt!"',whenToUse:'Brug langt "Nååå...", når en forklaring pludselig giver mening for dig, eller når du viser medfølelse med taleren.',dialogueA:"Jeg kom for sent, fordi min cykel punkterede midt på broen.",dialogueB:"<strong>Nååå...</strong> det var derfor! Årh, hvor uheldigt!",trapTip:'Sammenlign: Kort "Nå!" = Ny fakta. Langt "Nååå..." = Nu forstår jeg hvorfor / jeg føler med dig.'},{id:"aha_okay",num:13,word:"Aha / Okay",shortLabel:"Aha / Okay",role:"lytter",turnAction:'Tydelig kvittering ("modtaget!")',intonation:"↘ Roligt og bekræftende (O-kay / a-HA)",ttsText:"Aha, okay, så gør vi det på den måde.",ttsRate:.9,ttsPitch:1,x:64,y:74,pointerDir:"up",bodyCue:"Nikker tydeligt ved vinduesbordet for at kvittere for en praktisk besked.",definition:"Lytterens klare kvitteringsstempel. Viser taleren, at en instruktion, en aftale eller et svar er modtaget og forstået, så samtalen trygt kan gå videre.",whenToUse:'Brug "Okay" eller "Aha", når taleren har svaret på dit spørgsmål eller givet dig en praktisk forklaring.',dialogueA:"Mødet er flyttet til lokale 3 på anden sal.",dialogueB:"<strong>Aha, okay!</strong> Tak fordi du sagde det.",trapTip:'"Okay" bruges på dansk i alle aldersgrupper som det mest naturlige kvitteringsord i hverdagen.'},{id:"virkelig",num:14,word:"Virkelig? / Seriøst?",shortLabel:"Virkelig?!",role:"lytter",turnAction:"Engageret medspil der giver taleren energi",intonation:"↗ Tydeligt stigende spørgetone med stor interesse",ttsText:"Virkelig? Fortæl lige noget mere om det!",ttsRate:.92,ttsPitch:1.15,x:81.5,y:43,pointerDir:"up",bodyCue:"Læner sig nysgerrigt frem med store øjne for at høre resten af historien.",definition:'Aktivt medspil fra lytteren! Når du siger "Virkelig?", "Seriøst?" eller "Ej, hvor vildt!", stjæler du IKKE ordet – tværtimod giver du taleren brændstof til at fortælle videre med endnu mere entusiasme.',whenToUse:"Skyd det ind, når taleren fortæller noget dramatisk, sjovt eller imponerende.",dialogueA:"Jeg vandt to fribilletter til koncerten i går!",dialogueB:"<strong>Virkelig?!</strong> Ej, hvor er det fedt – hvem tager du med?",trapTip:'"Virkelig?" passer til både formelle og uformelle samtaler; "Seriøst?" er lidt mere uformelt.'},{id:"praecis",num:15,word:"Præcis! / Nemlig!",shortLabel:"Præcis! / Nemlig!",role:"lytter",turnAction:"Stærk opbakning & 100 % enighed",intonation:"↘ Energisk tryk på præ-CIS / NEM-lig!",ttsText:"Præcis! Det er nemlig helt rigtigt!",ttsRate:.94,ttsPitch:1.08,x:70.5,y:51,pointerDir:"down",bodyCue:"Peger begejstret over bordet og nikker som tegn på fuld enighed.",definition:'Lytterens stærkeste opbakningssignal. Hvor "Mmm" og "Ja" blot betyder "jeg hører dig", betyder "Præcis!" og "Nemlig!": "Du ramte hovedet på sømmet – jeg er 100 % enig med dig!"',whenToUse:"Brug det som lytter, når taleren sætter ord på noget, du selv mener eller har oplevet.",dialogueA:"Man lærer altså bedst et sprog ved at turde bruge det i hverdagen.",dialogueB:"<strong>Præcis!</strong> Det er <strong>nemlig</strong> det vigtigste!",trapTip:"Giver en fantastisk varme i samtalen, fordi taleren mærker fuld opbakning."}],ve=[{num:1,role:"taler",context:"Du bliver spurgt om et telefonnummer, og du skal bruge 2 sekunder på at huske de sidste cifre uden at miste taleturen.",speakerA:'Kollega: "Hvad er lokalnummeret til IT-supporten?"',speakerB:'Dig (Taler): "Det er 45, ___ ... 82!"',answerId:"oehm",options:["oehm","naa_kort","praecis","ikke_vel"],explanation:'Som taler bruger du "Øhm..." til at fylde tænkepausen ud, så kollegaen ved, at resten af nummeret er på vej.'},{num:2,role:"lytter",context:"Din nabo fortæller en længere historie om sin hund. Du vil vise, at du lytter opmærksomt uden at afbryde.",speakerA:'Nabo: "...og så løb hunden hele vejen ned i baghaven med min hjemmesko i munden..."',speakerB:'Dig (Lytter): "___" (nikker med lukket mund, så naboen fortsætter)',answerId:"mmm",options:["mmm","naa_men","altsaa","hvad_hedder_det"],explanation:'"Mmm / Mm-hm" med lukket mund er det reneste lyttesignal på dansk: det viser opmærksomhed uden at tage ordet.'},{num:3,role:"taler",context:"Du vil tage ordet og forklare, hvad du egentlig mener om en plan, så det ikke bliver misforstået.",speakerA:'Ven: "Så du har slet ikke lyst til at tage med i biografen?"',speakerB:'Dig (Taler): "___ jeg vil rigtig gerne med, jeg er bare først fri klokken 19."',answerId:"altsaa",options:["altsaa","naa_kort","virkelig","mmm"],explanation:'"Altså..." i starten af en taletur er perfekt til at præcisere og rydde en misforståelse af vejen.'},{num:4,role:"lytter",context:"Du har undret dig over, hvorfor bussen ikke kom, og en anden passager forklarer nu årsagen. Pludselig giver det hele mening!",speakerA:'Passager: "Alle busser kører ad Nørregade i dag på grund af vejarbejde."',speakerB:'Dig (Lytter): "___! Det er derfor, vi har ventet forgæves!"',answerId:"naaaa_langt",options:["naaaa_langt","naa_men","ikke_vel","hvad_hedder_det"],explanation:'Et langt, blødt "Nååå..." viser lytterens aha-oplevelse: "Nu forstår jeg sammenhængen!"'},{num:5,role:"taler",context:"I har talt om vejret i fem minutter ved kaffemaskinen, og nu vil du venligt skifte emne eller vende tilbage til arbejdet.",speakerA:'Kollega: "Ja, man må håbe solen kommer frem i weekenden."',speakerB:'Dig (Taler): "___ jeg må også hellere komme tilbage til skrivebordet!"',answerId:"naa_men",options:["naa_men","virkelig","mmm","naaaa_langt"],explanation:'"Nå, men..." er danskernes faste signal som taler, når man runder et emne af eller skal videre.'},{num:6,role:"lytter",context:"En klassekammerat fortæller en helt ny og lidt overraskende fakta, som du slet ikke kendte til.",speakerA:'Klassekammerat: "Biblioteket har faktisk åbent helt til klokken 22 om torsdagen."',speakerB:'Dig (Lytter): "___ Det vidste jeg slet ikke!"',answerId:"naa_kort",options:["naa_kort","hvad_hedder_det","lige","ikke_vel"],explanation:'Et kort, stigende "Nå!" er lytterens hurtige reaktion på ny, uventet information.'},{num:7,role:"taler",context:'Midt i din sætning glemmer du det danske ord for "piskeris", men du vil gerne beholde taleturen, mens du kommer i tanke om det.',speakerA:'Dig (Taler): "Kan du række mig det der... ___ ... et piskeris!"',speakerB:'Ven: "Værsgo, det ligger lige her i skuffen."',answerId:"hvad_hedder_det",options:["hvad_hedder_det","praecis","aha_okay","naa_kort"],explanation:'"Hvad hedder det..." holder din taletur åben, mens hjernen leder efter det rigtige ord.'},{num:8,role:"taler",context:"Du har sagt en positiv sætning og vil nu aflevere taleturen til din samtalepartner for at høre, om vedkommende er enig.",speakerA:'Dig (Taler): "Det gik da rigtig godt til præsentationen i dag, ___"',speakerB:'Kollega: "Jo, helt vildt godt!"',answerId:"ikke_vel",options:["ikke_vel","oehm","naaaa_langt","mmm"],explanation:'"...ikke?" (eller "...vel?" efter negativ sætning) inviterer lytteren til at tage ordet og bekræfte.'},{num:9,role:"lytter",context:"Din kollega siger en pointe, som du er 100 % enig i, og du vil give stærk, entusiastisk opbakning som lytter.",speakerA:'Kollega: "Det vigtigste i en samtale er, at man tør prøve sig frem uden at være bange for fejl."',speakerB:'Dig (Lytter): "___ Det har du helt ret i!"',answerId:"praecis",options:["praecis","hvad_hedder_det","oehm","naa_men"],explanation:'"Præcis!" og "Nemlig!" viser som lytter, at du er 100 % enig i talerens pointe.'},{num:10,role:"taler",context:"Du vil stille et hurtigt spørgsmål til en travl medarbejder og blødgøre henvendelsen, så den lyder ekstra høflig.",speakerA:'Dig (Taler): "Undskyld, må jeg ___ spørge dig om vej til mødelokale B?"',speakerB:'Medarbejder: "Selvfølgelig, det er lige ned ad gangen!"',answerId:"lige",options:["lige","naa_kort","aha_okay","virkelig"],explanation:'Ordet "lige" gør et spørgsmål eller en anmodning blød, uformel og høflig på dansk.'},{num:11,role:"lytter",context:"Din ven fortæller noget helt utroligt fra sin rejse, og du vil give engageret medspil, så vennen fortæller mere.",speakerA:'Ven: "Da vi sad på færgen, svømmede der pludselig tre delfiner lige ved siden af os!"',speakerB:'Dig (Lytter): "___ Ej, hvor fantastisk – fik du taget et billede?"',answerId:"virkelig",options:["virkelig","naa_men","lige","hvad_hedder_det"],explanation:'"Virkelig?!" / "Seriøst?!" giver taleren positiv energi og viser, at du er oprigtigt optaget af historien.'},{num:12,role:"taler",context:'Du refererer til noget, som både du og lytteren allerede godt ved i forvejen ("fælles viden").',speakerA:'Dig (Taler): "Vi skal huske paraplyen – det regner ___ næsten hele eftermiddagen i dag."',speakerB:'Ven: "Ja, jeg så godt vejrudsigten i morges!"',answerId:"jo_taler",options:["jo_taler","naa_kort","virkelig","aha_okay"],explanation:'Tryksvagt "jo" midt i sætningen bygger bro til lytteren ved at markere: "som vi begge to godt ved".'},{num:13,role:"lytter",context:"En receptionist har lige forklaret dig, hvilken sal lægen bor på. Du vil kvittere tydeligt for, at beskeden er modtaget.",speakerA:'Receptionist: "Du tager bare elevatoren op på 3. sal og drejer til højre."',speakerB:'Dig (Lytter): "___ Mange tak for hjælpen!"',answerId:"aha_okay",options:["aha_okay","oehm","ikke_vel","hvad_hedder_det"],explanation:'"Aha, okay!" kvitterer klart og tydeligt for, at den praktiske information er forstået.'},{num:14,role:"taler",context:"En kollega tror, at bageren har lukket om mandagen, men du har lige set, at de har åbent, og vil sige det på en pæn måde.",speakerA:'Kollega: "Øv, bageren på hjørnet har vist lukket om mandagen."',speakerB:'Dig (Taler): "___ har de lige ændret åbningstider, så de har åbent nu!"',answerId:"faktisk",options:["faktisk","mmm","naaaa_langt","ikke_vel"],explanation:'"Faktisk..." (eller "Egentlig...") bruges af taleren til at tilføje en ny nuance eller venlig korrektion.'},{num:15,role:"lytter",context:"Din kollega forklarer trin for trin, hvordan kaffemaskinen virker. Efter første trin giver du et kort bekræftende ord.",speakerA:'Kollega: "Først fylder du vand i beholderen her på siden..."',speakerB:'Dig (Lytter): "___" (kort nik, så kollegaen går videre til trin 2)',answerId:"ja_lytter",options:["ja_lytter","naa_men","hvad_hedder_det","faktisk"],explanation:'Et kort, roligt "Ja" undervejs viser taleren, at du er med på trin 1 og klar til trin 2.'}],fe=[{quote:'"Øhm... lad mig lige tjekke kalenderen et øjeblik."',signal:"Øhm... + lige",correctAction:"hold",role:"taler",explanation:'Taleren bruger "Øhm..." og "lige" til at HOLDE taleturen, mens kalenderen tjekkes, så samtalen ikke går i stå.'},{quote:'"Mm-hm... (nikker roligt, mens øjnene følger fortælleren)"',signal:"Mm-hm",correctAction:"backchannel",role:"lytter",explanation:'Lytteren støtter aktivt med lukket mund ("backchanneling") uden at tage ordet fra taleren.'},{quote:'"Det var en rigtig god idé at flytte mødet, ikke?"',signal:"...ikke?",correctAction:"give",role:"taler",explanation:'Med "...ikke?" til sidst AFLEVERER taleren stafetten til lytteren og inviterer til svar.'},{quote:'"Altså, hvis du spørger mig, bør vi starte med kapitel 2."',signal:"Altså...",correctAction:"take",role:"taler",explanation:'Med "Altså..." TAGER taleren ordet og markerer, at der nu kommer en forklaring eller vurdering.'},{quote:'"Nååå... det var derfor, toget holdt stille på broen!"',signal:"Nååå... (langt)",correctAction:"backchannel",role:"lytter",explanation:'Lytteren kvitterer med et langt "Nååå...", der viser, at forklaringen nu giver fuld mening.'},{quote:'"Vi har brug for en... hvad hedder det... en forlængerledning!"',signal:"hvad hedder det...",correctAction:"hold",role:"taler",explanation:'Taleren HOLDER sin taletur åben midt i sætningen, mens hjernen finder ordet "forlængerledning".'},{quote:'"Præcis! Det er nemlig lige sådan, det hænger sammen."',signal:"Præcis! / Nemlig!",correctAction:"backchannel",role:"lytter",explanation:"Lytteren giver stærk opbakning og viser 100 % enighed med talerens pointe."},{quote:'"Nå, men... skulle vi se at bestille noget mad?"',signal:"Nå, men...",correctAction:"take",role:"taler",explanation:'Taleren TAGER initiativet med "Nå, men..." for at skifte emne og bringe samtalen videre.'},{quote:'"Du arbejder ikke på fredag, vel?"',signal:"...vel?",correctAction:"give",role:"taler",explanation:'Efter en negativ sætning ("ikke") bruger taleren "...vel?" til at AFLEVERE ordet og bede om bekræftelse.'},{quote:'"Virkelig?! Fortæl lige, hvad der skete bagefter!"',signal:"Virkelig?!",correctAction:"backchannel",role:"lytter",explanation:"Lytteren viser begejstret overraskelse og opmuntrer taleren til at beholde ordet og fortælle mere."},{quote:'"Faktisk kan man godt betale med MobilePay i boden derovre."',signal:"Faktisk...",correctAction:"take",role:"taler",explanation:'Taleren TAGER ordet med "Faktisk..." for at bidrage med en ny, nyttig oplysning.'},{quote:'"Nå! Det anede jeg slet ikke – tak for tippet."',signal:"Nå! (kort)",correctAction:"backchannel",role:"lytter",explanation:'Lytteren reagerer med et kort, stigende "Nå!" som kvittering for en helt ny oplysning.'}],Ht=[{id:"take",icon:"",label:"Taler TAGER ordet / skifter retning",role:"taler"},{id:"hold",icon:"",label:"Taler HOLDER ordet (tænkepause / ordsøgning)",role:"taler"},{id:"give",icon:"",label:"Taler AFLEVERER ordet til den anden",role:"taler"},{id:"backchannel",icon:"",label:"Lytter STØTTER & REAGERER (uden at stjæle turen)",role:"lytter"}],We="GIUuCmSt5uI",Xe=[{num:1,id:"naa_1_aha",label:"1. Nåååh! (okay)",badgeText:"Nåååh! (okay) = når man pludselig forstår noget",role:"lytter",startSec:20,endSec:41,timeLabel:"0:20",curve:"M10,10 Q42,8 90,30",color:"#06b6d4",quoteFromVideo:'"Nåååh, okay! Nu forstår jeg! Ah, nu giver det mening!"',bodyLanguage:"Øjnene lyser op, hovedet vipper bagover i et stort anerkendende nik.",meaning:"Lytteren får en pludselig aha-oplevelse (fx læreren der pludselig forstår, hvad du mente på dansk).",ttsSample:"Nåååh, okay! Nu forstår jeg dig!"},{num:2,id:"naa_2_soed",label:"2. Nåårh! (hvor er den sød)",badgeText:"Nåårh! (hvor er den sød)",role:"lytter",startSec:41,endSec:55,timeLabel:"0:41",curve:"M10,14 Q45,28 90,33",color:"#f472b6",quoteFromVideo:'"Nåårh, hvor er den sød! Nåårh..."',bodyLanguage:"Hovedet lægges blødt på skrå med et varmt, smeltende ansigtsudtryk.",meaning:"Varm følelses- og lytterreaktion når man ser en baby, en lille hundehvalp eller noget rørende.",ttsSample:"Nåårh, hvor er den sød!"},{num:3,id:"naa_3_skeptisk",label:"3. Nårrh... (skeptisk / uenig)",badgeText:"Nårrh = hvis man er meget uenig med en person / hvis han siger noget mærkeligt",role:"lytter",startSec:56,endSec:71,timeLabel:"0:56",curve:"M10,22 Q35,14 60,26 T90,22",color:"#f87171",quoteFromVideo:'"Nårrh... nåh... Ej, det lyder mærkeligt. Nåh, ej, det kan ikke passe!"',bodyLanguage:"Rynkede øjenbryn, sammenknebent blik og skeptisk hovedrysten.",meaning:"Lytteren tvivler stærkt eller er uenig i det, den anden lige har påstået.",ttsSample:"Nårrh, ej, det lyder mærkeligt, det kan ikke passe."},{num:4,id:"naa_4_husker",label:"4. Nåå ja! (kommer i tanke om noget)",badgeText:"Nå (ja) = kommer i tanke om noget vigtigt",role:"taler",startSec:71,endSec:81,timeLabel:"1:11",curve:"M10,30 L35,8 L90,26",color:"#f59e0b",quoteFromVideo:'"(Gisp!) Nååå ja! Ej! Nååå ja, øj!"',bodyLanguage:"Begge hænder ryger op til hovedet/tindingerne med store øjne.",meaning:"Taleren kommer pludselig i tanke om noget vigtigt, man havde glemt.",ttsSample:"Nååå ja! Ej, det havde jeg helt glemt!"},{num:5,id:"naa_5_overrasket",label:"5. Nå! (da) (overrasket & interesseret)",badgeText:"Nå! (da) = overrasket over noget",role:"lytter",startSec:82,endSec:97,timeLabel:"1:22",curve:"M10,32 Q48,28 88,7",color:"#38bdf8",quoteFromVideo:'"Nå! Ej! Nå! (når de er overraskede eller interesserede)"',bodyLanguage:"Højt løftede øjenbryn, åben mund og vågent, nysgerrigt blik.",meaning:"Lytteren reagerer spontant på en spændende eller helt ny oplysning.",ttsSample:"Nå! Ej, hvor spændende!"},{num:6,id:"naa_6_kom_nu",label:"6. Nå! (kom nu / utålmodig)",badgeText:"Nå (kom nu) = når man vil gå / er utålmodig",role:"taler",startSec:98,endSec:107,timeLabel:"1:38",curve:"M10,14 L65,32",color:"#fb923c",quoteFromVideo:'"Nå... øh, kom nu! Nå, skal vi gå? Nå!"',bodyLanguage:"Kigger utålmodigt til siden, vinker med hånden og sætter hænderne i siden.",meaning:"Taleren vil videre, gider ikke vente længere og sætter handling i gang.",ttsSample:"Nå, kom nu! Skal vi gå?"},{num:7,id:"naa_7_hvassaa",label:"7. Nå, hvad så? (hvasså)",badgeText:"Nå (hvasså)? = er der sket noget nyt / hvordan går det?",role:"taler",startSec:108,endSec:121,timeLabel:"1:48",curve:"M10,24 L45,22 L88,10",color:"#facc15",quoteFromVideo:'"Nå, hvad så? (= Hvordan går det? Er der sket noget nyt?)"',bodyLanguage:"Sætter sig frisk ved frokostbordet med et stort, åbent smil.",meaning:"Talerens klassiske danske samtale-åbner ved frokostbordet eller når man mødes.",ttsSample:"Nå, hvad så? Hvordan går det?"},{num:8,id:"naa_8_lytter",label:"8. Nåå... (aktiv lytter-snak)",badgeText:"Nåå... = når en dansker lytter til din snak",role:"lytter",startSec:121,endSec:140,timeLabel:"2:01",curve:"M10,22 Q35,17 60,22 T90,19",color:"#22d3ee",quoteFromVideo:'"Nå... mm, nå... nå, ja (= Ja, jeg lytter! Jeg er interesseret i, hvad du siger)"',bodyLanguage:"Rolig øjenkontakt og bløde, rytmiske nik uden at afbryde.",meaning:"Ren aktiv lytning (backchanneling), der holder taleren trygt i gang.",ttsSample:"Nå... mm, nå... ja, jeg lytter."},{num:9,id:"naa_9_rolig_nu",label:"9. Nå nå (rolig nu / stop diskussion)",badgeText:"Nå nå (rolig nu)... : uenig eller hvis du synes, den anden skal stoppe diskussionen",role:"lytter",startSec:141,endSec:153,timeLabel:"2:21",curve:"M10,16 L40,28 M52,16 L85,28",color:"#a78bfa",quoteFromVideo:'"Nå, nå-nå... nå-nå, mm, okay... nå-nå."',bodyLanguage:"Kigger lidt væk, puster roligt ud og dæmper gemytterne.",meaning:'Dobbelt "Nå nå" bruges til at nedtrappe en uenighed eller lukke en skør påstand ned.',ttsSample:"Nå nå, rolig nu, okay, nå nå."},{num:10,id:"naa_10_taget_fejl",label:"10. Nå (nej)... (vi har taget fejl!)",badgeText:"Nå (nej)... = når vi godt kan se, at vi har taget fejl",role:"taler",startSec:154,endSec:168,timeLabel:"2:34",curve:"M10,12 Q45,24 90,32",color:"#4ade80",quoteFromVideo:'"Nåå nej, nej, det er jo rigtigt, undskyld! Du har ret – nå nej."',bodyLanguage:"Hånden på brystet og panden med et varmt, undskyldende smil.",meaning:"Taleren indrømmer sin fejl i en diskussion og giver samtalepartneren ret.",ttsSample:"Nåå nej, det er jo rigtigt, undskyld! Du har ret."}],Ze=[{isNaaVideo:!0,videoStart:20,videoEnd:41,videoTimeLabel:"0:20–0:41",role:"lytter",title:"1. Video-case (0:20): Når læreren pludselig forstår dig",situation:'Du prøver at forklare din dansklærer noget på dansk. Lige pludselig falder tiøren for læreren, og det hele giver mening! Hvilket "Nå" bruger hun i videoen?',ttsSample:"Nåååh, okay! Nu forstår jeg dig!",correctIdx:0,variants:[{label:"Nåååh! (okay) - langt & åbent ⌒↘",curve:"M10,10 Q42,8 90,30",color:"#4ade80",meaning:'Pludselig aha-forståelse: "Ah, nu giver det mening!"'},{label:"Nårrh... - lavt & skeptisk ~",curve:"M10,22 Q35,14 60,26 T90,22",color:"#f87171",meaning:'Uenig / tvivlende: "Det kan ikke passe"'},{label:"Nå! (kom nu) - kort & bestemt ↓",curve:"M10,14 L65,32",color:"#f59e0b",meaning:'Utålmodig: "Vi skal gå nu"'},{label:"Nå nå... - dobbelt & dæmpende ↘↘",curve:"M10,16 L40,28 M52,16 L85,28",color:"#a78bfa",meaning:'"Rolig nu, stop diskussionen"'}],explanation:'I videoen (0:20) trækker hun vokalen langt ud med åben mund: "Nåååh, okay! Nu forstår jeg!" – det klassiske danske lytter-signal for pludselig forståelse.'},{isNaaVideo:!0,videoStart:41,videoEnd:55,videoTimeLabel:"0:41–0:55",role:"lytter",title:"2. Video-case (0:41): Når danskere ser en lille hund eller en baby",situation:'En kollega viser et billede af sin nyfødte baby eller en lille hundehvalp. Hvordan lyder danskerens "Nå" her ifølge videoen?',ttsSample:"Nåårh, hvor er den sød!",correctIdx:1,variants:[{label:"Nå! (da) - kort & brat stigende ↗",curve:"M10,32 Q48,28 88,7",color:"#38bdf8",meaning:"Fakta-overraskelse over noget nyt"},{label:"Nåårh! - blødt, langt & r-farvet faldende ↘",curve:"M10,14 Q45,28 90,33",color:"#4ade80",meaning:'Varme & nuttethed: "Hvor er den sød!"'},{label:"Nå, hvad så? - frisk & åbent →↗",curve:"M10,24 L45,22 L88,10",color:"#f59e0b",meaning:"Samtale-åbner ved frokostbordet"},{label:"Nårrh... - rynkede bryn ~",curve:"M10,22 Q35,14 60,26 T90,22",color:"#f87171",meaning:"Skepsis og uenighed"}],explanation:'I videoen (0:41) lægger hun hovedet på skrå og siger med blød, dybt faldende stemme: "Nåårh, hvor er den sød!"'},{isNaaVideo:!0,videoStart:56,videoEnd:71,videoTimeLabel:"0:56–1:11",role:"lytter",title:"3. Video-case (0:56): Når nogen siger noget mærkeligt eller usandt",situation:'En bekendt påstår noget helt usandsynligt, og du er slet ikke sikker på, at det kan passe. Hvilket "Nå" viser denne skepsis i videoen?',ttsSample:"Nårrh, ej, det lyder mærkeligt. Det kan ikke passe.",correctIdx:2,variants:[{label:"Nåå... (mm, nå) - bløde lytter-nik →",curve:"M10,22 Q35,17 60,22 T90,19",color:"#38bdf8",meaning:"Stille aktiv lytning"},{label:"Nåå ja! - højt gisp ↗↘",curve:"M10,30 L35,8 L90,26",color:"#f59e0b",meaning:"Kommer pludselig i tanke om noget glemt"},{label:"Nårrh... / Nåh? - sammenknebent & tvivlende ~",curve:"M10,22 Q35,14 60,26 T90,22",color:"#4ade80",meaning:'Uenig / skeptisk: "Ej, det lyder mærkeligt!"'},{label:"Nåå nej... - hånden på brystet ↘",curve:"M10,12 Q45,24 90,32",color:"#a78bfa",meaning:"Indrømmer at man selv tog fejl"}],explanation:'I videoen (0:56) rynker hun brynene og siger et tvivlende "Nårrh... nåh... ej, det lyder mærkeligt, det kan ikke passe!"'},{isNaaVideo:!0,videoStart:71,videoEnd:81,videoTimeLabel:"1:11–1:21",role:"taler",title:"4. Video-case (1:11): Når du pludselig kommer i tanke om noget vigtigt!",situation:"Midt i samtalen slår det dig pludselig, at du har glemt en vigtig aftale! Hvad udbryder du med hænderne op til hovedet?",ttsSample:"Nååå ja! Ej, nåå ja!",correctIdx:0,variants:[{label:"Nåå ja! - pludseligt gisp + højt udbrud ↗↘",curve:"M10,30 L35,8 L90,26",color:"#4ade80",meaning:'Pludselig erindring: "Det havde jeg glemt!"'},{label:"Nå nå... - roligt dæmpende ↘↘",curve:"M10,16 L40,28 M52,16 L85,28",color:"#a78bfa",meaning:"Dæmper en diskussion"},{label:"Nåårh! - blødt smeltende ↘",curve:"M10,14 Q45,28 90,33",color:"#f472b6",meaning:'"Hvor er den sød"'},{label:"Nå! (kom nu) - kort & utålmodigt ↓",curve:"M10,14 L65,32",color:"#f87171",meaning:"Vil have de andre med ud ad døren"}],explanation:'I videoen (1:11) gisper hun og tager hænderne op til hovedet: "Nååå ja! Ej! Nåå ja!" – signalet når man pludselig husker noget vigtigt.'},{isNaaVideo:!0,videoStart:82,videoEnd:97,videoTimeLabel:"1:22–1:37",role:"lytter",title:"5. Video-case (1:22): Når du fortæller noget spændende eller helt nyt",situation:"Du fortæller en dansk kollega en helt ny og spændende nyhed. Hvordan reagerer danskeren for at vise overraskelse og interesse?",ttsSample:"Nå! Ej! Nå!",correctIdx:1,variants:[{label:"Nå (kom nu) - kort & faldende med suk ↓",curve:"M10,14 L65,32",color:"#f87171",meaning:"Utålmodighed"},{label:"Nå! (da) - kort, brat stigende & store øjne ↗",curve:"M10,32 Q48,28 88,7",color:"#4ade80",meaning:"Spontan overraskelse & vågen interesse"},{label:"Nåå nej... - undskyldende faldende ↘",curve:"M10,12 Q45,24 90,32",color:"#f59e0b",meaning:"Erkender egen fejl"},{label:"Nå nå... - dobbelt afvæbnende ↘↘",curve:"M10,16 L40,28 M52,16 L85,28",color:"#a78bfa",meaning:"Stop diskussionen"}],explanation:'I videoen (1:22) spærrer hun øjnene op med et kort, stigende "Nå! Ej! Nå!" – det viser taleren, at nyheden er spændende.'},{isNaaVideo:!0,videoStart:98,videoEnd:107,videoTimeLabel:"1:38–1:47",role:"taler",title:"6. Video-case (1:38): Når man ikke vil vente mere og vil afsted",situation:'Familien står i entréen, bussen kører lige om lidt, og de andre nøler stadig. Hvilket "Nå" bruger taleren i videoen?',ttsSample:"Nå, kom nu! Nå, skal vi gå?",correctIdx:3,variants:[{label:"Nåååh! (okay) - lang aha-lyd ⌒↘",curve:"M10,10 Q42,8 90,30",color:"#38bdf8",meaning:"Pludselig forståelse"},{label:"Nåårh! - varmt & blødt ↘",curve:"M10,14 Q45,28 90,33",color:"#f472b6",meaning:"Når man ser en hundehvalp"},{label:"Nåå... (mm, nå) - stille lytter-nik →",curve:"M10,22 Q35,17 60,22 T90,19",color:"#22d3ee",meaning:"Aktiv lytning"},{label:"Nå! (kom nu / skal vi gå?) - kort & bestemt ↓",curve:"M10,14 L65,32",color:"#4ade80",meaning:'Utålmodig igangsætter: "Vi skal afsted nu!"'}],explanation:'I videoen (1:38) sætter hun hænderne i siden og vinker: "Nå... kom nu! Nå, skal vi gå?" – et kort, handlekraftigt taler-signal.'},{isNaaVideo:!0,videoStart:108,videoEnd:121,videoTimeLabel:"1:48–2:01",role:"taler",title:"7. Video-case (1:48): Når en dansker sætter sig ved frokostbordet",situation:'Din kollega sætter sig ned ved frokostbordet med sin madpakke og vil starte en hyggelig snak ("Hvordan går det? Er der sket noget nyt?"). Hvad siger hun?',ttsSample:"Nå, hvad så? Hvordan går det?",correctIdx:0,variants:[{label:"Nå, hvad så? (hvasså) - frisk & åbent →↗",curve:"M10,24 L45,22 L88,10",color:"#4ade80",meaning:'Samtale-åbner: "Er der sket noget nyt / hvordan går det?"'},{label:"Nårrh... - skeptisk & lavt ~",curve:"M10,22 Q35,14 60,26 T90,22",color:"#f87171",meaning:"Tvivl og uenighed"},{label:"Nåå nej... - undskyldende ↘",curve:"M10,12 Q45,24 90,32",color:"#f59e0b",meaning:"Indrømmer fejl"},{label:"Nå nå... - dæmpende ↘↘",curve:"M10,16 L40,28 M52,16 L85,28",color:"#a78bfa",meaning:"Stopper en diskussion"}],explanation:'I videoen (1:48) smiler hun stort ved frokostbordet: "Nå, hvad så?" (udtalt "Nå, hvasså?") – danskernes foretrukne uformelle samtale-starter.'},{isNaaVideo:!0,videoStart:121,videoEnd:140,videoTimeLabel:"2:01–2:20",role:"lytter",title:"8. Video-case (2:01): Når en dansker bare lytter interesseret til din snak",situation:"Du er i gang med at fortælle en længere historie, og danskeren over for dig nikker roligt og siger små, bløde lyde undervejs uden at afbryde dig.",ttsSample:"Nå... mm, nå... nå, ja.",correctIdx:2,variants:[{label:"Nå! (kom nu) - kort & utålmodigt ↓",curve:"M10,14 L65,32",color:"#f87171",meaning:"Vil afbryde og gå"},{label:"Nåå ja! - højt gisp ↗↘",curve:"M10,30 L35,8 L90,26",color:"#f59e0b",meaning:"Kommer i tanke om noget glemt"},{label:"Nåå... (mm, nå... ja) - stille, rytmisk & blødt →",curve:"M10,22 Q35,17 60,22 T90,19",color:"#4ade80",meaning:'Aktiv lytning: "Jeg lytter og er interesseret i, hvad du siger"'},{label:"Nårrh... - rynkede bryn ~",curve:"M10,22 Q35,14 60,26 T90,22",color:"#a78bfa",meaning:"Tro ikke på dig"}],explanation:'I videoen (2:01) viser hun, hvordan "Nå... mm, nå... ja" med rolige nik betyder: "Jeg lytter! Fortsæt bare din historie."'},{isNaaVideo:!0,videoStart:141,videoEnd:153,videoTimeLabel:"2:21–2:33",role:"lytter",title:'9. Video-case (2:21): Når en diskussion skal dæmpes ("rolig nu")',situation:"To personer er uenige, eller nogen siger noget ret vildt, og du vil gerne dæmpe temperaturen og lukke diskussionen ned.",ttsSample:"Nå, nå-nå... okay, nå-nå.",correctIdx:1,variants:[{label:"Nå! (da) - brat stigende ↗",curve:"M10,32 Q48,28 88,7",color:"#38bdf8",meaning:"Opmuntrer til at fortælle mere"},{label:"Nå nå (rolig nu)... - dobbelt & dæmpende ↘↘",curve:"M10,16 L40,28 M52,16 L85,28",color:"#4ade80",meaning:'Afvæbnende: "Tag det roligt / lad os stoppe diskussionen her"'},{label:"Nåårh! - smeltende ↘",curve:"M10,14 Q45,28 90,33",color:"#f472b6",meaning:'"Hvor er den sød"'},{label:"Nå, hvad så? - frisk åbner →↗",curve:"M10,24 L45,22 L88,10",color:"#f59e0b",meaning:"Starter ny frokostsnak"}],explanation:'I videoen (2:21) siger hun dobbelt "Nå, nå-nå... okay, nå-nå" for at signalere "rolig nu – lad os stoppe diskussionen".'},{isNaaVideo:!0,videoStart:154,videoEnd:168,videoTimeLabel:"2:34–2:48",role:"taler",title:"10. Video-case (2:34): Når du opdager, at du selv har taget fejl!",situation:"I diskuterer noget, og pludselig går det op for dig, at det var DIG, der huskede forkert, og at den anden har helt ret!",ttsSample:"Nåå nej, det er jo rigtigt, undskyld! Du har ret.",correctIdx:3,variants:[{label:"Nårrh... - skeptisk & afvisende ~",curve:"M10,22 Q35,14 60,26 T90,22",color:"#f87171",meaning:"Fastholder at den anden tager fejl"},{label:"Nå! (kom nu) - utålmodigt ↓",curve:"M10,14 L65,32",color:"#f59e0b",meaning:"Vil gå med det samme"},{label:"Nå, hvad så? - frisk →↗",curve:"M10,24 L45,22 L88,10",color:"#38bdf8",meaning:"Samtale-åbner"},{label:"Nå (nej)... - blødt, selverkendende & faldende ↘",curve:"M10,12 Q45,24 90,32",color:"#4ade80",meaning:'Indrømmer fejl: "Nåå nej, det er jo rigtigt, undskyld!"'}],explanation:'I videoen (2:34) tager hun hånden til brystet og panden og smiler undskyldende: "Nåå nej, nej, det er jo rigtigt, undskyld! Nå nej."'},{isNaaVideo:!1,role:"lytter",title:'11. Familie "JA" - Rolig lytter vs. utålmodig lytter',situation:"En kollega forklarer dig venligt en arbejdsopgave. Hvordan viser du som lytter, at du følger roligt med (uden at virke irriteret)?",ttsSample:"Ja... mm-hm... det giver god mening.",correctIdx:0,variants:[{label:"Ja... (ét roligt nik ad gangen →)",curve:"M10,22 Q50,20 90,22",color:"#4ade80",meaning:'Roligt lyttesignal: "Jeg følger med, fortsæt"'},{label:"Ja-ja-ja! (hurtigt 3 gange i træk)",curve:"M10,28 L25,10 L40,28 L55,10 L70,28",color:"#f87171",meaning:'Utålmodigt: "Jeg HAR forstået det, stop nu!"'},{label:"Jaaa... (tvivlende & svævende ~)",curve:"M10,20 Q35,8 60,28 T90,18",color:"#f59e0b",meaning:'Tøvende: "Tja, jeg er nu ikke helt sikker..."'}],explanation:'Pas på med at sige "Ja-ja-ja!" hurtigt i træk på dansk – det lyder som om du er utålmodig! Ét roligt "Ja..." eller "Mm-hm" ad gangen er meget bedre.'},{isNaaVideo:!1,role:"taler",title:'12. Familie "JA / JO" - Spørgsmål med "ikke"',situation:'Din ven spørger: "Kommer du ikke med til fodbold i aften?" Du VIL gerne med! Hvad svarer du?',ttsSample:"Jo, selvfølgelig kommer jeg med!",correctIdx:1,variants:[{label:"Ja! (almindeligt ja)",curve:"M10,24 L85,18",color:"#f87171",meaning:'Forvirrende efter "ikke" på dansk!'},{label:"Jo! (tydeligt & varmt ↘)",curve:"M10,10 Q50,18 90,28",color:"#4ade80",meaning:'Tvunget positivt svar når spørgsmålet har "ikke"'},{label:"Tja... (svævende →)",curve:"M10,22 Q50,28 90,20",color:"#f59e0b",meaning:"Måske / jeg ved det ikke rigtigt"}],explanation:'Når spørgsmålet indeholder "ikke" ("Kommer du ikke...?"), SKAL man bruge "Jo!" for at svare bekræftende på dansk.'},{isNaaVideo:!1,role:"lytter",title:'13. Familie "MMM" - Lukket mund i samtalen',situation:'Du sidder til kaffe hos en ven, der fortæller om sin ferie. Hvilken "mm"-lyd viser, at hun trygt skal fortælle videre?',ttsSample:"Mm-hm! Hvor lyder det dejligt.",correctIdx:0,variants:[{label:"Mm-hm (to toner, let stigende ↗)",curve:"M10,26 L42,26 L55,26 L88,12",color:"#4ade80",meaning:'Aktiv lytning: "Jeg hører dig, fortsæt bare"'},{label:"Øhm... (lang flad tænkelyd →)",curve:"M10,22 L90,22",color:"#f59e0b",meaning:'Taler-lyd: "Jeg vil selv sige noget og tænker lige"'},{label:"Hm? (kort, skarpt stigende ↗)",curve:"M20,32 L80,6",color:"#38bdf8",meaning:'"Hvad sagde du? Jeg hørte det ikke"'}],explanation:'"Mm-hm" med let stigende slut-tone viser aktiv lytning, mens "Øhm..." viser at du selv er ved at tage eller holde taleturen.'},{isNaaVideo:!1,role:"taler",title:'14. "...ikke?" vs. "...vel?" i slutningen af sætningen',situation:'Du siger til din makker: "Det er ___ ikke for sent at tilmelde sig kurset, ___?" Hvilket hale-ord afleverer taleturen rigtigt her?',ttsSample:"Det er ikke for sent at tilmelde sig kurset, vel?",correctIdx:1,variants:[{label:"...ikke? (efter positiv sætning ↗)",curve:"M10,28 Q55,22 90,10",color:"#38bdf8",meaning:'Bruges når sætningen IKKE indeholder "ikke/aldrig"'},{label:"...vel? (efter negativ sætning ↗)",curve:"M10,28 Q55,22 90,10",color:"#4ade80",meaning:'Bruges når sætningen indeholder "ikke" eller "aldrig"'}],explanation:'Fordi sætningen indeholder "ikke" ("Det er ikke for sent..."), skal halen være "...vel?". Positiv sætning → "...ikke?", negativ sætning → "...vel?".'},{isNaaVideo:!1,role:"taler",title:"15. Når du leder efter et ord midt i sætningen",situation:'Du er midt i en forklaring hos lægen og kan ikke lige huske ordet "henvisning". Hvad siger du for ikke at miste taleturen?',ttsSample:"Jeg skulle bede om en, hvad hedder det, en henvisning.",correctIdx:0,variants:[{label:'"...hvad hedder det..." (hurtigt indskud →)',curve:"M10,22 L90,22",color:"#4ade80",meaning:"Holder din taletur åben, mens du finder ordet"},{label:'"Nå, men..." (emneskift →)',curve:"M10,22 L50,22 L90,14",color:"#f59e0b",meaning:"Skifter helt emne"},{label:"3 sekunders helt tavshed (-)",curve:"M10,30 L90,30",color:"#f87171",meaning:"Lytteren tror du er færdig og tager ordet!"}],explanation:'"Hvad hedder det..." (eller "øhm...") viser tydeligt lægen, at du stadig er midt i din sætning.'},{isNaaVideo:!1,role:"taler",title:"16. Blød opstart vs. hård korrektion",situation:"Din kollega foreslår at holde mødet onsdag, men du ved, at halvdelen af teamet er på kursus onsdag. Hvordan starter du blødest din taletur?",ttsSample:"Altså, faktisk er halvdelen af teamet på kursus på onsdag.",correctIdx:0,variants:[{label:'"Altså, faktisk er halvdelen på kursus..."',curve:"M10,18 Q50,22 90,20",color:"#4ade80",meaning:"Blød, samarbejdende dansk nuancering"},{label:'"Nej! Det er forkert, de er på kursus."',curve:"M10,10 L85,32",color:"#f87171",meaning:"Meget hårdt og konfronterende på dansk"}],explanation:'Kombinationen af "Altså..." og "faktisk..." gør en rettelse venlig og konstruktiv på en dansk arbejdsplads.'},{isNaaVideo:!1,role:"lytter",title:'17. Lytterens opbakning: "Nå." vs. "Præcis!"',situation:'En medkursist siger: "Jeg synes dansk udtale bliver meget lettere, når man kender de små samtalelyde!" Du er 100 % enig. Hvad giver mest varme?',ttsSample:"Præcis! Det gør nemlig en kæmpe forskel!",correctIdx:1,variants:[{label:'"Nå." (kort og fladt)',curve:"M10,20 L60,30",color:"#f87171",meaning:"Virker uinteresseret"},{label:'"Præcis! / Nemlig!" (varmt og energisk ↘)',curve:"M10,10 Q45,16 90,28",color:"#4ade80",meaning:"100 % opbakning og fælles begejstring"},{label:'"Øhm..." (tænkelyd)',curve:"M10,22 L90,22",color:"#f59e0b",meaning:"Signalerer tvivl eller tøven"}],explanation:'"Præcis!" og "Nemlig!" viser stærk enighed og giver taleren følelsen af, at I er helt på bølgelængde.'}],et="8eQWa52te8I",tt=[{num:1,id:"jajo_1_intro",label:'1. Hovedreglen: Uden vs. med "ikke"',badgeText:'Hovedreglen: Spørgsmål UDEN "ikke" → Ja/Nej • MED "ikke" → Jo/Nej',part:"uden_ikke",partLabel:'Del 1: Uden "ikke"',matchTag:"Match: Ord #10 (Ja), Ord #6 (jo) & Ord #5 (ikke)",role:"taler",startSec:0,endSec:25,timeLabel:"0:00",curve:"M10,22 L45,12 L90,26",color:"#38bdf8",quoteFromVideo:'"Hvornår svarer vi JA, og hvornår svarer vi JO på dansk?"',bodyLanguage:'Peger tydeligt på forskellen mellem et neutralt spørgsmål og et spørgsmål med "ikke".',meaning:'Det er ordet "ikke" i spørgsmålet, der afgør, om et positivt svar hedder JA (uden "ikke") eller JO (med "ikke"). Et negativt svar hedder altid NEJ.',ttsSample:"Spørgsmål uden ikke får svaret ja eller nej. Spørgsmål med ikke får svaret jo eller nej."},{num:2,id:"jajo_2_kommer_du",label:'2. "Kommer du i aften?" → Ja / Nej',badgeText:'Del 1 (Uden ikke): "Kommer du i aften?" → Ja / Nej',part:"uden_ikke",partLabel:'Del 1: Uden "ikke"',matchTag:"Match: Ord #10 (Ja) & Lyd #8 (Nej)",role:"taler",startSec:25,endSec:44,timeLabel:"0:25",curve:"M10,28 Q50,20 90,10",color:"#4ade80",quoteFromVideo:'"Kommer du i aften?" → "Ja (jeg kommer)" eller "Nej (jeg kommer ikke)".',bodyLanguage:'Åbent spørgende ansigt med stigende slut-intonation, efterfulgt af nik ("Ja") eller hovedrysten ("Nej").',meaning:'Spørgsmålet har IKKE ordet "ikke". Derfor svarer du "Ja" (positivt) eller "Nej" (negativt).',ttsSample:"Kommer du i aften? Ja, jeg kommer. Nej, jeg kommer ikke."},{num:3,id:"jajo_3_har_du_koebt_ind",label:'3. "Har du købt ind?" → Ja / Nej',badgeText:'Del 1 (Uden ikke): "Har du købt ind?" → Ja / Nej',part:"uden_ikke",partLabel:'Del 1: Uden "ikke"',matchTag:"Match: Ord #10 (Ja) & Lyd #8 (Nej)",role:"taler",startSec:45,endSec:57,timeLabel:"0:45",curve:"M10,26 Q50,20 90,12",color:"#22d3ee",quoteFromVideo:'"Har du købt ind?" → "Ja, jeg har købt ind" / "Nej, jeg har ikke købt ind".',bodyLanguage:'Tydeligt nik ved "Ja" og hovedrysten ved "Nej".',meaning:'Neutralt spørgsmål uden "ikke" → Positivt svar = Ja, negativt svar = Nej.',ttsSample:"Har du købt ind? Ja, jeg har købt ind."},{num:4,id:"jajo_4_skal_du_arbejde",label:'4. "Skal du arbejde i weekenden?" → Ja / Nej',badgeText:'Del 1 (Uden ikke): "Skal du arbejde i weekenden?" → Ja / Nej',part:"uden_ikke",partLabel:'Del 1: Uden "ikke"',matchTag:"Match: Ord #10 (Ja) & Lyd #8 (Nej)",role:"taler",startSec:58,endSec:72,timeLabel:"0:58",curve:"M10,26 Q50,20 90,12",color:"#a78bfa",quoteFromVideo:'"Skal du arbejde i weekenden?" → "Ja (jeg skal arbejde)" / "Nej (jeg skal ikke arbejde)".',bodyLanguage:"Rolig, neutral spørgemelodi uden negation.",meaning:'Tredje eksempel i Del 1 uden "ikke": Her bruges aldrig "Jo".',ttsSample:"Skal du arbejde i weekenden? Ja, jeg skal arbejde."},{num:5,id:"jajo_5_overgang_ikke",label:'5. Del 2 (1:13): Nu kommer "IKKE" ind i spørgsmålet!',badgeText:'Del 2 (Med ikke): Når spørgsmålet har "ikke", SKAL positivt svar være JO!',part:"med_ikke",partLabel:'Del 2: Med "ikke"',matchTag:"Match: Ord #6 (jo) & Ord #5 (ikke)",role:"taler",startSec:73,endSec:98,timeLabel:"1:13",curve:"M10,10 Q45,18 90,30",color:"#f59e0b",quoteFromVideo:'"Når der er IKKE i spørgsmålet, kan vi IKKE svare ja – så svarer vi JO eller NEJ!"',bodyLanguage:"Løfter pegefingeren ved 1:13 for at markere skiftet fra Ja til Jo.",meaning:'På dansk bryder "Jo!" negationen "ikke" i spørgsmålet og gør det 100 % klart, at svaret er positivt.',ttsSample:" når der er ikke i spørgsmålet, svarer vi jo eller nej."},{num:6,id:"jajo_6_kommer_du_ikke",label:'6. "Kommer du ikke i aften?" → Jo / Nej',badgeText:'Del 2 (Med ikke): "Kommer du ikke i aften?" → Jo, jeg kommer / Nej, jeg kommer ikke',part:"med_ikke",partLabel:'Del 2: Med "ikke"',matchTag:"Match: Ord #6 (jo) + Lyd #8 (Nej)",role:"taler",startSec:99,endSec:121,timeLabel:"1:39",curve:"M10,10 Q48,18 90,28",color:"#fb923c",quoteFromVideo:'"Kommer du ikke i aften?" → "Jo, jeg kommer!" eller "Nej, jeg kommer ikke."',bodyLanguage:'Tydeligt, varmt eftertryk på "JO, jeg kommer!" så misforståelsen fjernes.',meaning:'Hvis du gerne VIL komme, men spørgsmålet har "ikke", SKAL du svare "Jo, jeg kommer!". Hvis du ikke kommer, svarer du "Nej, jeg kommer ikke".',ttsSample:"Kommer du ikke i aften? Jo, jeg kommer!"},{num:7,id:"jajo_7_har_du_ikke_koebt",label:'7. "Har du ikke købt ind?" → Jo / Nej',badgeText:'Del 2 (Med ikke): "Har du ikke købt ind?" → Jo / Nej',part:"med_ikke",partLabel:'Del 2: Med "ikke"',matchTag:"Match: Ord #6 (jo) + Lyd #8 (Nej)",role:"taler",startSec:122,endSec:138,timeLabel:"2:02",curve:"M10,10 Q48,18 90,28",color:"#f472b6",quoteFromVideo:'"Har du ikke købt ind?" → "Jo, jeg har købt ind!" / "Nej, jeg har ikke købt ind."',bodyLanguage:'Bekræftende nik på "Jo!" vs. benægtende hovedrysten på "Nej".',meaning:'Har du købt varerne? Så sig "Jo!". Har du glemt at købe ind? Så sig "Nej!".',ttsSample:"Har du ikke købt ind? Jo, jeg har købt ind!"},{num:8,id:"jajo_8_skal_du_ikke_arbejde",label:'8. "Skal du ikke arbejde i weekenden?" → Jo / Nej',badgeText:'Del 2 (Med ikke): "Skal du ikke arbejde i weekenden?" → Jo / Nej',part:"med_ikke",partLabel:'Del 2: Med "ikke"',matchTag:"Match: Ord #6 (jo) + Lyd #8 (Nej)",role:"taler",startSec:139,endSec:158,timeLabel:"2:19",curve:"M10,10 Q48,18 90,28",color:"#e879f9",quoteFromVideo:'"Skal du ikke arbejde i weekenden?" → "Jo, jeg skal arbejde" / "Nej, jeg skal ikke arbejde".',bodyLanguage:"Opsummerer hele kontrasten mellem Ja/Nej og Jo/Nej.",meaning:'Hvis du faktisk SKAL på arbejde i weekenden, svarer du "Jo, jeg skal arbejde". Hvis du har fri, svarer du "Nej, jeg skal ikke arbejde".',ttsSample:"Skal du ikke arbejde i weekenden? Jo, jeg skal arbejde."}],rt=[{part:"uden_ikke",videoStart:25,videoEnd:44,videoTimeLabel:"0:25–0:44",role:"taler",title:'1. Video-case (0:25): "Kommer du i aften?" (Spørgsmål UDEN "ikke")',situation:'Din ven spørger neutralt: "Kommer du i aften?" Du vil rigtig gerne komme! Hvad skal du svare ifølge Del 1 i videoen?',ttsSample:"Kommer du i aften? Ja, jeg kommer!",correctIdx:0,variants:[{label:'"Ja, jeg kommer!" (neutralt spørgsmål uden "ikke" → Ja ↘)',curve:"M10,16 Q50,22 90,28",color:"#4ade80",meaning:'Korrekt positivt svar på spørgsmål UDEN "ikke"'},{label:'"Jo, jeg kommer!" (bruges kun efter "ikke" ↘)',curve:"M10,10 Q48,18 90,28",color:"#f87171",meaning:'Forkert her, fordi spørgsmålet ikke indeholder "ikke"'},{label:'"Nej, jeg kommer!" (selvmodsigende)',curve:"M10,28 L50,10 L90,28",color:"#f59e0b",meaning:"Forvirrende kombination"}],explanation:'I videoen (0:25) viser hun, at når spørgsmålet IKKE indeholder ordet "ikke" ("Kommer du i aften?"), hedder det positive svar altid "Ja!".'},{part:"med_ikke",videoStart:99,videoEnd:121,videoTimeLabel:"1:39–2:01",role:"taler",title:'2. Video-case (1:39): "Kommer du IKKE i aften?" (Du VIL gerne komme!)',situation:'Nu spørger din ven med ordet "ikke": "Kommer du ikke i aften?" Du ER på vej og kommer til festen! Hvad SKAL du svare ifølge Del 2 i videoen?',ttsSample:"Kommer du ikke i aften? Jo, jeg kommer!",correctIdx:1,variants:[{label:'"Ja, jeg kommer!" (forvirrende efter "ikke")',curve:"M10,22 L90,22",color:"#f87171",meaning:'Efter "ikke" må vi ikke bruge "Ja" på dansk!'},{label:'"Jo, jeg kommer!" (Ord #6 Jo bryder "ikke" ↘)',curve:"M10,10 Q48,18 90,28",color:"#4ade80",meaning:'Tvunget positivt svar når spørgsmålet indeholder "ikke"'},{label:'"Nej, jeg kommer ikke." (negativt svar ↘)',curve:"M10,18 L90,30",color:"#38bdf8",meaning:"Betyder at du IKKE kommer i aften"}],explanation:'I videoen (1:39) understreger hun: Fordi spørgsmålet har "ikke" ("Kommer du ikke i aften?"), SKAL du svare "Jo, jeg kommer!", når svaret er positivt.'},{part:"med_ikke",videoStart:99,videoEnd:121,videoTimeLabel:"1:39–2:01",role:"taler",title:'3. Video-case (1:39): "Kommer du IKKE i aften?" (Du bliver hjemme)',situation:'Din ven spørger: "Kommer du ikke i aften?" Desværre er du blevet forkølet og kommer IKKE. Hvad svarer du ifølge videoen?',ttsSample:"Nej, jeg kommer ikke.",correctIdx:2,variants:[{label:'"Ja, jeg kommer ikke." (forkert på dansk)',curve:"M10,26 L50,12 L90,26",color:"#f87171",meaning:'På dansk siger man aldrig "Ja" for at bekræfte en negation!'},{label:'"Jo, jeg kommer ikke." (selvmodsigende)',curve:"M10,12 L50,28 L90,12",color:"#f59e0b",meaning:'"Jo" betyder altid at du GØR det'},{label:'"Nej, jeg kommer ikke." (Lyd #8 Nej bruges altid ved negativt svar ↘)',curve:"M10,16 Q50,24 90,30",color:"#4ade80",meaning:'Uanset om spørgsmålet har "ikke" eller ej, hedder et negativt svar altid "Nej!"'}],explanation:'Vigtig pointe fra videoen (1:39): Når du IKKE kommer, hedder svaret "Nej, jeg kommer ikke" – både i Del 1 og Del 2!'},{part:"uden_ikke",videoStart:45,videoEnd:57,videoTimeLabel:"0:45–0:57",role:"taler",title:'4. Video-case (0:45): "Har du købt ind?" vs. (2:02) "Har du IKKE købt ind?"',situation:'Du står i køkkenet med to fyldte indkøbsposer. Din kæreste kigger ind og spørger: "Har du ikke købt ind?" Hvad svarer du?',ttsSample:"Jo, jeg har købt ind!",correctIdx:0,variants:[{label:'"Jo, jeg har købt ind!" (fordi der er "ikke" i spørgsmålet ↘)',curve:"M10,10 Q48,18 90,28",color:"#4ade80",meaning:'Korrekt svar på "Har du ikke købt ind?" når poserne er fyldte!'},{label:'"Ja, jeg har købt ind!" (kun hvis der spørges UDEN "ikke")',curve:"M10,18 L90,24",color:"#f87171",meaning:'Ville kun passe til "Har du købt ind?" uden "ikke"'},{label:'"Nej, jeg har ikke købt ind."',curve:"M10,20 L90,30",color:"#38bdf8",meaning:"Passer kun hvis du IKKE har købt ind"}],explanation:'I videoen sammenligner hun direkte "Har du købt ind? → Ja" (0:45) med "Har du ikke købt ind? → Jo!" (2:02).'},{part:"uden_ikke",videoStart:58,videoEnd:72,videoTimeLabel:"0:58–1:12",role:"taler",title:'5. Video-case (0:58): "Skal du arbejde i weekenden?" (Uden "ikke")',situation:'En kollega spørger fredag eftermiddag: "Skal du arbejde i weekenden?" Du har en vagt lørdag formiddag. Hvad svarer du?',ttsSample:"Ja, jeg skal arbejde i weekenden.",correctIdx:1,variants:[{label:'"Jo, jeg skal arbejde."',curve:"M10,10 Q48,18 90,28",color:"#f87171",meaning:'Spørgsmålet har ikke ordet "ikke", så brug "Ja" i stedet for "Jo"'},{label:'"Ja, jeg skal arbejde." (spørgsmål uden "ikke" → Ja ↘)',curve:"M10,16 Q50,22 90,28",color:"#4ade80",meaning:"Korrekt positivt svar i Del 1"},{label:'"Nej, jeg har fri."',curve:"M10,20 L90,30",color:"#38bdf8",meaning:"Passer kun hvis du ikke skal arbejde"}],explanation:'I videoen (0:58) er spørgsmålet "Skal du arbejde i weekenden?" helt uden negation – derfor svarer du "Ja" (eller "Nej").'},{part:"med_ikke",videoStart:139,videoEnd:158,videoTimeLabel:"2:19–2:38",role:"taler",title:'6. Video-case (2:19): "Skal du IKKE arbejde i weekenden?" (Med "ikke")',situation:'Din nabo tror, du har fri, og spørger: "Skal du ikke arbejde i weekenden?" Men du SKAL faktisk på arbejde lørdag! Hvad svarer du ifølge videoens sidste eksempel?',ttsSample:"Jo, jeg skal arbejde i weekenden.",correctIdx:2,variants:[{label:'"Ja, jeg skal arbejde."',curve:"M10,18 L90,24",color:"#f87171",meaning:'Forvirrende efter "Skal du ikke...?"'},{label:'"Nej, jeg skal arbejde."',curve:"M10,22 L90,30",color:"#f59e0b",meaning:"Selvmodsigende på dansk"},{label:'"Jo, jeg skal arbejde!" (Ord #6 Jo ↘)',curve:"M10,10 Q48,18 90,28",color:"#4ade80",meaning:'Bryder naboens antagelse ("ikke") og bekræfter, at du skal arbejde'}],explanation:'I videoen (2:19) viser hun netop: "Skal du ikke arbejde i weekenden?" → "Jo, jeg skal arbejde!" (hvis du skal) eller "Nej, jeg skal ikke arbejde" (hvis du har fri).'},{part:"med_ikke",videoStart:73,videoEnd:121,videoTimeLabel:"1:13–2:01",role:"taler",title:'7. Kobling til småord #5 ("...ikke?" vs. "...vel?"): Spørgsmål med "...vel?"',situation:'En kollega spørger dig ved frokostbordet: "Du spiser ikke svinekød, vel?" – men du spiser faktisk gerne svinekød! Hvilket svarord fra videoen SKAL du bruge her?',ttsSample:"Jo, det gør jeg faktisk gerne!",correctIdx:0,variants:[{label:'"Jo, det gør jeg faktisk!" (fordi sætningen har "ikke... vel?" ↘)',curve:"M10,10 Q48,18 90,28",color:"#4ade80",meaning:'Negativ sætning ("ikke... vel?") kræver "Jo!" ved positivt svar'},{label:'"Ja!"',curve:"M10,20 L90,22",color:"#f87171",meaning:'Et "Ja" efter "ikke... vel?" skaber tvivl om, hvad du mener'},{label:'"Mm-hm."',curve:"M10,26 L90,14",color:"#38bdf8",meaning:"Alt for uklart efter en negation"}],explanation:'Når en sætning indeholder "ikke" (og evt. slutter på "...vel?"), fungerer præcis samme regel som i videoens Del 2: Vil du sige, at du GØR det, skal du bruge "Jo!".'},{part:"uden_ikke",videoStart:0,videoEnd:98,videoTimeLabel:"0:00–1:38",role:"taler",title:'8. Hurtigt overblik: De to betydninger af småordet "jo" (#6 i vores tabel)',situation:'I vores tabel over de 15 småord har #6 "jo" to funktioner i dansk samtale. Hvilken funktion træner denne YouTube-video, og hvad er den anden?',ttsSample:"Kommer du ikke? Jo, det ved du jo godt!",correctIdx:1,variants:[{label:'At "jo" betyder "nej tak" og "farvel"',curve:"M10,22 L90,22",color:"#f87171",meaning:"Forkert"},{label:'1) Svarordet "Jo!" på spørgsmål med "ikke" (i videoen) • 2) Indskudsordet "jo" for fælles viden ("Det er jo koldt i dag")',curve:"M10,10 Q48,18 90,28",color:"#4ade80",meaning:'Begge funktioner af småord #6 "jo" i dansk samtale!'},{label:'At "jo" kun bruges, når man leder efter et ord midt i en sætning',curve:"M10,22 L90,22",color:"#38bdf8",meaning:'Det er "øhm" og "hvad hedder det"'}],explanation:'Helt rigtigt! "Jo" står først i sætningen som positivt svar efter "ikke" ("Kommer du ikke? → Jo!"), og midt i sætningen som hyggeligt fælles-viden ord ("Det ved du jo godt!").'}],nt="HMX7B2X2dIA",at=[{num:1,id:"enig_1_helt_enig",label:"1. Det er jeg helt enig i",badgeText:"1) Det er jeg helt enig i (0:23)",matchTag:"Lytter-opbakning (formel & uformel)",role:"lytter",startSec:23,endSec:33,timeLabel:"0:23",curve:"M10,14 Q50,20 90,26",color:"#4ade80",quoteFromVideo:'"Det er jeg helt enig i."',bodyLanguage:"Anerkendende nik og varm, åben øjenkontakt.",meaning:"Den klassiske, trygge måde at give taleren 100 % opbakning i både møder, undervisning og hverdagssamtaler.",ttsSample:"Det er jeg helt enig i."},{num:2,id:"enig_2_helt_ret",label:"2. Du har helt ret",badgeText:"2) Du har helt ret (0:34)",matchTag:"Lytter-opbakning (bekræfter taleren)",role:"lytter",startSec:34,endSec:43,timeLabel:"0:34",curve:"M10,12 Q48,20 90,28",color:"#22d3ee",quoteFromVideo:'"Du har helt ret."',bodyLanguage:'Tydeligt bekræftende nik med tryk på "helt ret".',meaning:"Viser samtalepartneren, at deres observation eller vurdering rammer plet.",ttsSample:"Du har helt ret."},{num:3,id:"enig_3_lige_mine_ord",label:"3. Lige mine ord",badgeText:"3) Lige mine ord (0:44) - Match: Ord #7 (lige)",matchTag:"Match: Ord #7 (lige) som præciserende opbakning",role:"lytter",startSec:44,endSec:53,timeLabel:"0:44",curve:"M10,10 Q45,18 90,28",color:"#f59e0b",quoteFromVideo:'"Lige mine ord!"',bodyLanguage:"Smilende og begejstret – som om den anden sagde præcis det, man selv sad og tænkte.",meaning:'Her bruges vores udvalgte småord #7 "lige" i betydningen "nøjagtig / præcis": "Det var lige nøjagtig de ord, jeg selv ville have sagt!".',ttsSample:"Lige mine ord!"},{num:4,id:"enig_4_praecis_det_samme",label:"4. Jeg tænker præcis det samme",badgeText:"4) Jeg tænker præcis det samme (0:54) - Match: Ord #15 (Præcis!)",matchTag:"Match: Ord #15 (Præcis! / Nemlig!)",role:"lytter",startSec:54,endSec:64,timeLabel:"0:54",curve:"M10,10 Q45,16 90,28",color:"#38bdf8",quoteFromVideo:'"Jeg tænker præcis det samme."',bodyLanguage:'Varmt, indforstået nik med tydeligt tryk på vores nøgleord "præcis".',meaning:'Direkte match med vores lytter-signal #15 ("Præcis!"): Skaber øjeblikkelig bølgelængde mellem taler og lytter.',ttsSample:"Jeg tænker præcis det samme."},{num:5,id:"enig_5_ikke_sige_det_bedre",label:"5. Jeg kunne ikke sige det bedre selv",badgeText:"5) Jeg kunne ikke sige det bedre selv (1:05)",matchTag:"Stærk anerkendelse af talerens formulering",role:"lytter",startSec:65,endSec:76,timeLabel:"1:05",curve:"M10,14 Q50,20 90,28",color:"#a78bfa",quoteFromVideo:'"Jeg kunne ikke sige det bedre selv."',bodyLanguage:"Imponeret, anerkendende smil og nik.",meaning:"Rosende lytter-reaktion, når samtalepartneren har formuleret en pointe helt skarpt.",ttsSample:"Jeg kunne ikke sige det bedre selv."},{num:6,id:"enig_6_taget_ud_af_min_mund",label:"6. Det er som taget ud af min mund",badgeText:"6) Det er som taget ud af min mund (1:17)",matchTag:"Dansk samtale-idiom for 100 % enighed",role:"lytter",startSec:77,endSec:91,timeLabel:"1:17",curve:"M10,12 Q48,20 90,28",color:"#f472b6",quoteFromVideo:'"Det er som taget ud af min mund."',bodyLanguage:"Hånden bevæger sig let fra munden ud mod samtalepartneren med et stort smil.",meaning:'Billedligt dansk udtryk der betyder: "Du sagde præcis den sætning, der lå klar inde i min mund!"',ttsSample:"Det er som taget ud af min mund."}],qt=[{videoStart:44,videoEnd:53,videoTimeLabel:"0:44–0:53",role:"lytter",title:'1. Video-case (0:44): Småord #7 "Lige" som hurtig, varm opbakning',situation:'Din kollega siger i frokostpausen: "Vi trænger altså til noget mere solskin snart!" Det var nøjagtig de ord, du selv sad og tænkte på. Hvilket kort 3-ords udtryk med "lige" bruger hun ved 0:44?',ttsSample:"Lige mine ord!",correctIdx:0,variants:[{label:'"Lige mine ord!" (Ord #7 Lige = nøjagtig de ord, jeg selv ville sige ↘)',curve:"M10,10 Q45,18 90,28",color:"#4ade80",meaning:"Kort, energisk dansk lytter-reaktion for 100 % enighed"},{label:'"Hvad hedder det..." (ordsøgnings-signal →)',curve:"M10,22 L90,22",color:"#f59e0b",meaning:"Bruges når taleren leder efter et ord"},{label:'"Nå, men..." (emneskift →↗)',curve:"M10,22 L50,22 L90,14",color:"#f87171",meaning:"Skifter emne eller runder samtalen af"}],explanation:'I videoen (0:44) siger hun "Lige mine ord!" – et super naturligt dansk udtryk, hvor småordet "lige" betyder "nøjagtig / præcis".'},{videoStart:54,videoEnd:64,videoTimeLabel:"0:54–1:04",role:"lytter",title:'2. Video-case (0:54): Småord #15 "Præcis" når I tænker 100 % ens',situation:'En medkursist foreslår, at I deler opgaven op i to mindre dele, og du sad lige og tænkte nøjagtig den samme tanke! Hvilken sætning med nøgleordet "præcis" viser hun ved 0:54?',ttsSample:"Jeg tænker præcis det samme.",correctIdx:1,variants:[{label:'"Øhm... det ved jeg ikke rigtigt." (tvivl →)',curve:"M10,22 L90,22",color:"#f87171",meaning:"Usikkerhed"},{label:'"Jeg tænker præcis det samme!" (Ord #15 Præcis ↘)',curve:"M10,10 Q45,16 90,28",color:"#4ade80",meaning:"Stærk lytter-opbakning der viser, at I er helt på bølgelængde"},{label:'"Du tænker ikke det samme, vel?" (spørgende hale ↗)',curve:"M10,28 Q55,22 90,10",color:"#38bdf8",meaning:'Spørgsmål med "...vel?"'}],explanation:'I videoen (0:54) gennemgår hun "Jeg tænker præcis det samme" – eller bare et kort "Præcis!" (#15 i vores vrimlebillede).'},{videoStart:23,videoEnd:43,videoTimeLabel:"0:23–0:43",role:"lytter",title:'3. Video-case (0:23 & 0:34): De to klassiske enigheds-svar med "helt"',situation:'Til et møde på arbejdet kommer din kollega med et rigtig godt forslag. Hvilke to klassiske sætninger (nr. 1 og nr. 2 i videoen) bruger småordet "helt" til at bakke kollegaen op?',ttsSample:"Det er jeg helt enig i. Du har helt ret.",correctIdx:2,variants:[{label:'"Nå." / "Okay." (helt fladt og kort ↓)',curve:"M10,20 L60,30",color:"#f87171",meaning:"Lyder uengageret på et møde"},{label:'"Virkelig? Seriøst?" (overraskelse ↗)',curve:"M10,30 Q50,18 90,8",color:"#f59e0b",meaning:"Udtrykker forbløffelse over en nyhed, ikke enighed"},{label:'"Det er jeg helt enig i" & "Du har helt ret" (varmt og klart ↘)',curve:"M10,14 Q50,20 90,26",color:"#4ade80",meaning:"De to mest brugte danske opbaknings-sætninger i både formel og uformel tale"}],explanation:'I videoen (0:23–0:43) starter hun med de to vigtigste grundsætninger: "Det er jeg helt enig i" og "Du har helt ret".'},{videoStart:65,videoEnd:76,videoTimeLabel:"1:05–1:16",role:"lytter",title:"4. Video-case (1:05): Når den anden har formuleret pointen perfekt",situation:"Din makker har lige opsummeret hele gruppens idé på en super skarp og klar måde. Hvordan roser og støtter du formuleringen ifølge eksempel 5 i videoen?",ttsSample:"Jeg kunne ikke sige det bedre selv.",correctIdx:0,variants:[{label:'"Jeg kunne ikke sige det bedre selv!" (1:05 ↘)',curve:"M10,14 Q50,20 90,28",color:"#4ade80",meaning:"Anerkender både indholdet og den gode måde, det blev sagt på"},{label:'"Altså, faktisk..." (indleder korrektion →)',curve:"M10,18 Q50,22 90,20",color:"#f59e0b",meaning:"Signalerer at du vil rette eller tilføje en nuance"},{label:'"Nååå..." (langsomt forståelses-signal ⌒↘)',curve:"M10,10 Q42,8 90,30",color:"#38bdf8",meaning:"Bruges når noget nyt pludselig går op for dig"}],explanation:'I videoen (1:05) viser hun "Jeg kunne ikke sige det bedre selv" – en varm og anerkendende lytter-reaktion.'},{videoStart:77,videoEnd:91,videoTimeLabel:"1:17–1:31",role:"lytter",title:'5. Video-case (1:17): Dansk idiom for 100 % enighed ("...ud af min mund")',situation:"Du sidder lige og åbner munden for at sige en pointe, og i samme sekund siger din ven nøjagtig den samme sætning! Hvilket billedligt dansk udtryk afslutter hun videoen med ved 1:17?",ttsSample:"Det er som taget ud af min mund!",correctIdx:1,variants:[{label:'"Hvad hedder det..." (ordsøgning →)',curve:"M10,22 L90,22",color:"#38bdf8",meaning:"Holder taleturen åben"},{label:'"Det er som taget ud af min mund!" (1:17 ↘)',curve:"M10,12 Q48,20 90,28",color:"#4ade80",meaning:'Idiom: "Du sagde præcis de ord, jeg selv var lige ved at sige!"'},{label:'"Nå, men jeg må også videre." (opbrud →)',curve:"M10,22 L50,22 L90,14",color:"#f87171",meaning:"Afslutter samtalen"}],explanation:'I videoen (1:17) slutter hun af med talemåden "Det er som taget ud af min mund" – et levende udtryk for total enighed.'},{videoStart:23,videoEnd:91,videoTimeLabel:"0:23–1:31",role:"lytter",title:'6. Overblik: De to betydninger af småord #7 "lige" i dansk samtale',situation:'I vores vrimlebillede er #7 "lige" et af danskernes mest brugte småord. Hvordan bruges "lige" i videoen ("Lige mine ord!") sammenlignet med "Kan du lige hjælpe mig?"',ttsSample:"Lige mine ord! Kan du lige hjælpe mig?",correctIdx:0,variants:[{label:'1) Som høflig blødgører ("Kan du lige hjælpe?") • 2) Som "nøjagtig/præcis" i lytter-opbakning ("Lige mine ord!" / "Lige præcis!")',curve:"M10,10 Q45,18 90,28",color:"#4ade80",meaning:'Småordet "lige" mestrer både høflig blødgøring og 100 % enighed!'},{label:'At "lige" kun bruges til at afbryde folk uhøfligt',curve:"M10,10 L90,34",color:"#f87171",meaning:"Forkert!"},{label:'At "lige" betyder "nej"',curve:"M10,22 L90,22",color:"#f59e0b",meaning:"Forkert!"}],explanation:'Nemlig! Småordet "lige" gør både anmodninger bløde ("Jeg henter lige kaffe") og forstærker 100 % enighed som lytter ("Lige mine ord!" / "Lige præcis!").'}],it=[{id:"kaffemaskinen",title:"1. Ved kaffemaskinen mandag morgen",partner:"Mette (kollega)",scene:"Mette står ved kaffemaskinen og begynder at fortælle om sin weekend. Hold samtalen varm som lytter – og tag ordet til sidst!",turns:[{partnerLine:'Mette: "Puha, vi havde den vildeste søndag hjemme hos os i går..."',targetRole:"lytter",instruction:"Trin 1 (Lytter): Vis Mette at du lytter interesseret, så hun fortæller videre!",options:[{text:"Mm-hm? Hvad skete der?",ok:!0,feedback:'Perfekt lytter-signal! Dit "Mm-hm?" åbner døren for hendes historie.'},{text:"Nå, men jeg skal også til møde nu.",ok:!1,feedback:'Hov! "Nå, men..." lukker samtalen ned, lige før hun overhovedet er gået i gang.'},{text:"(Sig ingenting og kig ned i gulvet)",ok:!1,feedback:"Hvis du er helt tavs, går Mette i stå og tror, du ikke har tid."}]},{partnerLine:'Mette: "Jo, vi skulle holde fødselsdag i haven for 15 gæster, og ti minutter før de kom, begyndte det at styrtregne!"',targetRole:"lytter",instruction:"Trin 2 (Lytter): Reagér med empati og overraskelse uden at stjæle historien!",options:[{text:"Nååå nej dog! Virkelig?!",ok:!0,feedback:'Stærkt! Langt "Nååå" viser medfølelse, og "Virkelig?!" giver hende energi til at fortælle slutningen.'},{text:"Hvad hedder det... regnjakke.",ok:!1,feedback:'"Hvad hedder det..." er en taler-lyd til ordsøgning – her er du lytter.'},{text:"Ja-ja-ja.",ok:!1,feedback:'Et hurtigt "Ja-ja-ja" lyder utålmodigt, som om du er ligeglad med hendes fødselsdag!'}]},{partnerLine:'Mette: "Heldigvis hjalp alle naboerne med at rykke bordene ind i garagen, så det endte faktisk med at blive den hyggeligste fest!"',targetRole:"lytter",instruction:"Trin 3 (Lytter): Bak op om hendes pointe med varme!",options:[{text:"Aha, nå! Ej hvor godt – nogle gange bliver de uplanlagte fester jo de bedste!",ok:!0,feedback:'Flot! Du kvitterer med "Aha, nå!" og bruger fælles-viden "jo".'},{text:"Øhm... hvad klok er det?",ok:!1,feedback:"Det ignorerer helt hendes pointe."},{text:"Vel?",ok:!1,feedback:'"...vel?" kan ikke stå alene som svar på en positiv historie.'}]},{partnerLine:'Mette: "Ja, præcis! Nå, men nu er kaffen vist klar. Hvordan var din weekend egentlig?"',targetRole:"taler",instruction:"Trin 4 (Taler): Nu gav Mette taleturen til dig! Tag ordet naturligt og aflevér det venligt tilbage til sidst.",options:[{text:"Altså, min weekend var faktisk dejlig stille og rolig. Vi ses til mødet kl. 10, ikke?",ok:!0,feedback:'Topklasse! Du tog ordet med "Altså... faktisk" og afleverede turen med "...ikke?".'},{text:"Mm-hm.",ok:!1,feedback:'Hun stillede dig et åbent spørgsmål – så nu skal du skifte fra lytter ("Mm-hm") til taler!'},{text:"Nå!",ok:!1,feedback:'Et kort "Nå!" svarer ikke på, hvordan din weekend var.'}]}]},{id:"toget",title:"2. På perronen når toget er forsinket",partner:"Anders (pendler)",scene:"Du står på stationen. Anders ved siden af dig kigger op på skærmen og starter en lille snak.",turns:[{partnerLine:'Anders: "Toget mod København er da ikke aflyst, vel?"',targetRole:"taler",instruction:'Trin 1 (Taler): Anders spurgte med "ikke... vel?". Du ved, at toget KØRER (det er bare 5 minutter forsinket). Hvordan svarer du?',options:[{text:"Jo, det kører skam! Det er faktisk bare fem minutter forsinket.",ok:!0,feedback:'Helt rigtigt! Efter et negativt spørgsmål bruger du "Jo" + "faktisk" til at berolige ham.'},{text:"Ja.",ok:!1,feedback:'Et tørt "Ja" efter "Er det ikke aflyst?" gør danskere i tvivl om, hvorvidt det ER aflyst eller ej!'},{text:"Nååå...",ok:!1,feedback:"Her spørger han dig om hjælp, så du skal tage taleturen."}]},{partnerLine:'Anders: "Årh, pyha! Jeg skal nemlig nå en vigtig jobsamtale inde ved Nørreport."',targetRole:"lytter",instruction:"Trin 2 (Lytter): Kvittér for den nye oplysning og vis opbakning!",options:[{text:"Nå! Virkelig? Ej, hvor spændende – held og lykke med den!",ok:!0,feedback:'Super! Kort "Nå!" + "Virkelig?" viser straks ægte interesse for hans nye oplysning.'},{text:"Hvad hedder det...",ok:!1,feedback:"Du leder ikke efter et ord her – du reagerer som lytter."},{text:"Nå, men farvel.",ok:!1,feedback:"I venter stadig på samme tog på perronen!"}]},{partnerLine:'Anders: "Tusind tak! Man bliver jo altid lidt nervøs lige inden sådan en samtale, ikke?"',targetRole:"lytter",instruction:'Trin 3 (Lytter): Han sluttede med "...ikke?" og søger opbakning. Giv ham 100 % enighed!',options:[{text:"Præcis! Det gør man nemlig altid.",ok:!0,feedback:'Rammer plet! "Præcis!" og "nemlig" giver ham præcis den opbakning, han bad om med "...ikke?".'},{text:"Øhm... måske.",ok:!1,feedback:"Det giver ingen opbakning til en nervøs medpassager."},{text:"Aha.",ok:!1,feedback:'Kun "Aha" er lidt for tørt, når han appellerer med "jo... ikke?".'}]},{partnerLine:'Anders: "Se, nu kommer toget vist kørende derhenne!"',targetRole:"taler",instruction:"Trin 4 (Taler): Brug et høfligt småord, mens I går hen til døren.",options:[{text:"Ja! Lad os lige gå hen til midtervognen, der er ofte bedst plads.",ok:!0,feedback:'Flot! "Lige" gør dit forslag uformelt og venligt.'},{text:"Nååå...",ok:!1,feedback:'Langt "Nååå..." passer til en forklaring, ikke til at stige på toget.'},{text:"Vel?",ok:!1,feedback:"Passer ikke her."}]}]},{id:"sprogcafe",title:"3. I sprogcaféen: Find det rigtige ord i samtalen",partner:"Sofie (frivillig i sprogcaféen)",scene:"Du sidder i sprogcaféen med Sofie. Øv dig i både at holde din taletur, når et ord driller, og give gode lyttesignaler!",turns:[{partnerLine:'Sofie: "Hvad har du lavet i dag inden sprogcaféen?"',targetRole:"taler",instruction:'Trin 1 (Taler): Du vil fortælle, at du var på borgerservice for at forny dit pas, men du skal lige tænke og finde ordet "borgerservice"!',options:[{text:"Øhm... jeg var nede på, hvad hedder det... Borgerservice for at forny mit pas!",ok:!0,feedback:'Fremragende! Med "Øhm..." og "hvad hedder det..." beholder du taleturen helt naturligt, til ordet kommer.'},{text:"Mm-hm!",ok:!1,feedback:'"Mm-hm" er et lyttesignal – nu er det DIG, der har taleturen!'},{text:"Nå! Borgerservice.",ok:!1,feedback:'Kort "Nå!" er en lytter-reaktion på ny info.'}]},{partnerLine:'Sofie: "Ej hvor godt du fik det ordnet! Da jeg skulle forny mit pas sidste år, havde jeg glemt mit gamle pas derhjemme..."',targetRole:"lytter",instruction:"Trin 2 (Lytter): Vis at du følger med og forstår hendes uheld!",options:[{text:"Nååå, hvor ærgerligt! Måtte du så hele vejen hjem igen?",ok:!0,feedback:'Lige i øjet! Det lange "Nååå" viser medfølelse med hendes uheld.'},{text:"Altså, faktisk...",ok:!1,feedback:"Lad hende fortælle sin lille historie færdig først."},{text:"Nå, men vi ses!",ok:!1,feedback:"Afbryder samtalen midt i det hele."}]},{partnerLine:'Sofie: "Ja, jeg måtte cykle 6 kilometer hjem og tilbage igen! Men man glemmer det i hvert fald aldrig bagefter."',targetRole:"lytter",instruction:"Trin 3 (Lytter): Bekræft hendes pointe med et varmt lyttersignal!",options:[{text:"Ja, præcis! Så husker man det nemlig næste gang.",ok:!0,feedback:'Perfekt! "Ja, præcis!" + "nemlig" skaber varm kontakt.'},{text:"Øhm...",ok:!1,feedback:"Virker tøvende i stedet for opbakkende."},{text:"Ikke?",ok:!1,feedback:'"Ikke?" er en spørgende hale for taleren.'}]},{partnerLine:'Sofie: "Vi har ti minutter tilbage i caféen i dag – skal vi tage en kop te mere?"',targetRole:"taler",instruction:"Trin 4 (Taler): Tag imod tilbuddet og brug et blødgørende småord!",options:[{text:"Ja tak! Jeg henter lige to kopper til os ved disken.",ok:!0,feedback:'Flot afsluttet! "Lige" får dit tilbud om at hente te til at lyde let og venligt.'},{text:"Nå.",ok:!1,feedback:'Et fladt "Nå." virker afvisende på et venligt tilbud.'},{text:"Mm-hm.",ok:!1,feedback:'På et direkte tilbud skal man svare rigtigt, ikke bare brumme "Mm-hm".'}]}]}],Le=[{title:"1. Spørge om hjælp på kontoret",robotText:'Robot-dansk: "Hjælp mig med printeren. Den virker ikke."',slotsText:'Levende dansk: "Undskyld, kan du [1] hjælpe mig med printeren? Den virker [2] ikke i dag."',slot1Options:["lige","nå","mm-hm"],slot1Answer:"lige",slot2Options:["jo","vel","hvad hedder det"],slot2Answer:"jo",explanation:'"Lige" blødgør bønnen, og "jo" (eller "vist") gør konstateringen blødere og mere samarbejdende.'},{title:"2. Når man ikke kan huske et ord i butikken",robotText:'Robot-dansk: "Jeg vil købe en... [stille i 4 sekunder] ... stegepande."',slotsText:'Levende dansk: "[1], jeg leder efter sådan en... [2]... en stegepande!"',slot1Options:["Øhm","Nå!","Præcis"],slot1Answer:"Øhm",slot2Options:["hvad hedder det","ikke?","mm-hm"],slot2Answer:"hvad hedder det",explanation:'Med "Øhm..." og "hvad hedder det..." ved ekspedienten hele tiden, at du er i gang med at finde ordet.'},{title:"3. Svare ja til et negativt spørgsmål",robotText:'Robot-dansk: A: "Er du ikke sulten?" - B: "Ja."',slotsText:'Levende dansk: A: "Er du ikke sulten?" - B: "[1], jeg er [2] ret sulten!"',slot1Options:["Jo","Ja","Nå"],slot1Answer:"Jo",slot2Options:["faktisk","vel","mm-hm"],slot2Answer:"faktisk",explanation:'Efter "ikke" SKAL man svare "Jo!", og "faktisk" gør svaret levende og naturligt.'},{title:"4. Være en god lytter når nogen forklarer en årsag",robotText:'Robot-dansk: A: "Jeg kom for sent, fordi bussen punkterede." - B: "Okay."',slotsText:'Levende dansk: A: "Jeg kom for sent, fordi bussen punkterede." - B: "[1], det var derfor! [2], hvor uheldigt!"',slot1Options:["Nååå...","Nå, men...","Øhm..."],slot1Answer:"Nååå...",slot2Options:["Virkelig","Ej","Vel"],slot2Answer:"Ej",explanation:'Det lange "Nååå..." viser straks, at du forstår sammenhængen og føler med taleren.'},{title:"5. Invitere den anden ind i samtalen",robotText:'Robot-dansk: "Vejret er dejligt i dag. Er du enig?"',slotsText:'Levende dansk: "[1], vejret er da helt fantastisk i dag, [2]"',slot1Options:["Altså","Mm-hm","Nå!"],slot1Answer:"Altså",slot2Options:["ikke?","vel?","hvad hedder det"],slot2Answer:"ikke?",explanation:'"Altså" åbner taleturen varmt, og "...ikke?" afleverer ordet direkte til lytteren.'},{title:"6. Reagere på en overraskende nyhed",robotText:'Robot-dansk: A: "Jeg har fået nyt job i Aarhus!" - B: "Det er ny information. Tillykke."',slotsText:'Levende dansk: A: "Jeg har fået nyt job i Aarhus!" - B: "[1] [2]?! Kæmpe tillykke!"',slot1Options:["Nå!","Nå, men...","Øhm..."],slot1Answer:"Nå!",slot2Options:["Virkelig","Vel","Lige"],slot2Answer:"Virkelig",explanation:'Kort "Nå!" + "Virkelig?!" viser ægte, spontan glæde og overraskelse som lytter.'},{title:"7. Runde en hyggelig snak af",robotText:'Robot-dansk: "Samtalen slutter nu. Jeg går."',slotsText:'Levende dansk: "[1] det var hyggeligt at snakke – jeg må [2] løbe videre til bussen!"',slot1Options:["Nå, men...","Nååå...","Mm-hm"],slot1Answer:"Nå, men...",slot2Options:["lige","vel","præcis"],slot2Answer:"lige",explanation:'"Nå, men..." signalerer venligt opbrud, og "lige" blødgør det, at du skal videre.'},{title:"8. Vise 100 % enighed i en diskussion",robotText:'Robot-dansk: A: "Det er vigtigt at lytte i en samtale." - B: "Jeg har samme mening."',slotsText:'Levende dansk: A: "Det er vigtigt at lytte i en samtale." - B: "[1]! Det er [2] lige så vigtigt som at tale!"',slot1Options:["Præcis","Øhm","Nå"],slot1Answer:"Præcis",slot2Options:["nemlig","vel","hvad hedder det"],slot2Answer:"nemlig",explanation:'"Præcis!" og "nemlig" er danskernes varmeste makkerpar til at vise fuld enighed.'}],Te=[{prompt:"1. Find TALEREN længst til venstre, der kigger tænksomt op med en finger ved hagen for at HOLDE ordet i en tænkepause.",answerId:"oehm",hint:"Kig ved kaffebaren helt til venstre (pegefelt #1)."},{prompt:'2. Find LYTTEREN ved kaffebaren, der nikker roligt med lukket mund og kaffekop i hånden ("fortsæt bare!").',answerId:"mmm",hint:"Kig på kvinden til højre for manden ved kaffebaren (pegefelt #9)."},{prompt:"3. Find TALEREN i sofaen, der knipser med fingrene i luften, fordi et bestemt dansk ord lige ligger på tungen.",answerId:"hvad_hedder_det",hint:"Kig i sofa-området til venstre for midten (pegefelt #4)."},{prompt:"4. Find LYTTEREN i lænestolen, der løfter øjenbrynene i frisk overraskelse over en ny oplysning (kort, stigende lyd).",answerId:"naa_kort",hint:"Kig på kvinden i lænestolen midt-venstre (pegefelt #11)."},{prompt:"5. Find LYTTEREN i sofaen med hånden på hjertet, der lige har forstået sammenhængen eller viser varm medfølelse (lang, blød lyd).",answerId:"naaaa_langt",hint:"Kig til venstre i sofaen (pegefelt #12)."},{prompt:'6. Find TALEREN ved rundbordet, der løfter hånden høfligt for at skyde et hurtigt, blødt spørgsmål ind ("Må jeg ... spørge?").',answerId:"lige",hint:"Kig på den stående person ved det runde bord i midten (pegefelt #7)."},{prompt:"7. Find TALEREN ved rundbordet, der rækker begge åbne hænder frem for at AFLEVERE taleturen og søge enighed.",answerId:"ikke_vel",hint:"Kig på den siddende mand ved rundbordet i midten (pegefelt #5)."},{prompt:"8. Find LYTTEREN ved rundbordet, der peger begejstret og viser 100 % enighed med taleren.",answerId:"praecis",hint:"Kig på kvinden til højre ved det runde bord (pegefelt #15)."},{prompt:"9. Find TALEREN ved vinduet, der smiler indforstået og henviser til noget, som begge parter allerede godt ved.",answerId:"jo_taler",hint:"Kig ved vinduesområdet til højre for midten (pegefelt #6)."},{prompt:"10. Find LYTTEREN ved vinduet, der læner sig nysgerrigt frem med store øjne for at opmuntre taleren til at fortælle mere.",answerId:"virkelig",hint:"Kig til højre i vinduesgruppen (pegefelt #14)."},{prompt:"11. Find TALEREN med skuldertasken ved døren, der kigger på sit ur og venligt runder samtalen af eller skifter emne.",answerId:"naa_men",hint:"Kig til højre nær døren (pegefelt #3)."},{prompt:"12. Find TALEREN helt til højre ved bogreolen, der løfter en finger for at tilføje en interessant nuance eller blød korrektion.",answerId:"faktisk",hint:"Kig helt til højre ved reolen (pegefelt #8)."}];function B(w,ee=.9,te=1){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(w);e.lang="da-DK",e.rate=ee,e.pitch=te,window.speechSynthesis.speak(e)}function Rt(){if(document.getElementById("samtale-smaaord-styles"))return;const w=document.createElement("style");w.id="samtale-smaaord-styles",w.textContent=`
        #app:has(.samtale-smaaord-view) {
            max-width: 1200px;
        }
        .samtale-smaaord-view {
            max-width: 1160px;
            margin: 0 auto;
            padding: 1rem 1rem 3.5rem;
            color: #f8fafc;
            box-sizing: border-box;
            width: 100%;
        }
        ${It}
        .ss-hero {
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.97) 0%, rgba(30, 41, 59, 0.96) 50%, rgba(14, 116, 144, 0.35) 100%);
            border: 1.5px solid rgba(56, 189, 248, 0.4);
            border-radius: 22px;
            padding: 1.35rem 1.5rem;
            margin-bottom: 1.15rem;
            box-shadow: 0 16px 38px rgba(0, 0, 0, 0.42);
        }
        .ss-hero-kicker {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.28rem 0.85rem;
            border-radius: 999px;
            background: rgba(245, 158, 11, 0.16);
            border: 1px solid rgba(245, 158, 11, 0.5);
            color: #fde68a;
            font-size: 0.76rem;
            font-weight: 900;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            margin-bottom: 0.55rem;
        }
        .ss-hero h1 {
            margin: 0 0 0.4rem;
            font-size: clamp(1.4rem, 2.5vw, 2.05rem);
            font-weight: 900;
            color: #ffffff;
        }
        .ss-hero p {
            margin: 0 0 0.9rem;
            color: #cbd5e1;
            font-size: 0.96rem;
            line-height: 1.55;
            max-width: 920px;
        }
        .ss-dual-line-banner {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 0.85rem;
        }
        .ss-role-pillar {
            border-radius: 16px;
            padding: 0.85rem 1.05rem;
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
        }
        .ss-role-pillar.taler {
            background: linear-gradient(135deg, rgba(245, 158, 11, 0.18), rgba(15, 23, 42, 0.9));
            border: 1.5px solid rgba(245, 158, 11, 0.65);
        }
        .ss-role-pillar.lytter {
            background: linear-gradient(135deg, rgba(6, 182, 212, 0.18), rgba(15, 23, 42, 0.9));
            border: 1.5px solid rgba(6, 182, 212, 0.65);
        }
        .ss-role-pillar-icon {
            font-size: 1.7rem;
            line-height: 1;
            flex-shrink: 0;
        }
        .ss-role-pillar-title {
            font-weight: 900;
            font-size: 0.95rem;
            margin-bottom: 0.18rem;
        }
        .ss-role-pillar-desc {
            font-size: 0.83rem;
            color: #cbd5e1;
            line-height: 1.42;
        }

        /* Tabs */
        .ss-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 1.15rem;
        }
        .ss-tab-btn {
            background: rgba(15, 23, 42, 0.88);
            border: 1.5px solid rgba(148, 163, 184, 0.28);
            color: #cbd5e1;
            padding: 0.58rem 0.95rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.84rem;
            cursor: pointer;
            transition: all 0.18s ease;
        }
        .ss-tab-btn:hover {
            border-color: #38bdf8;
            color: #ffffff;
            transform: translateY(-1px);
        }
        .ss-tab-btn.active {
            background: linear-gradient(135deg, #0284c7, #0369a1);
            border-color: #7dd3fc;
            color: #ffffff;
            box-shadow: 0 6px 18px rgba(2, 132, 199, 0.35);
        }
        .ss-panel {
            display: none;
        }
        .ss-panel.active {
            display: block;
        }

        .ss-card {
            background: rgba(15, 23, 42, 0.92);
            border: 1.5px solid rgba(148, 163, 184, 0.24);
            border-radius: 20px;
            padding: 1.25rem;
            margin-bottom: 1.15rem;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
        }
        .ss-toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.65rem;
            margin-bottom: 0.9rem;
        }
        .ss-filters {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
        }
        .ss-filter-btn {
            background: rgba(30, 41, 59, 0.85);
            border: 1.5px solid rgba(148, 163, 184, 0.32);
            color: #e2e8f0;
            padding: 0.45rem 0.85rem;
            border-radius: 999px;
            font-weight: 800;
            font-size: 0.82rem;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .ss-filter-btn.active {
            background: rgba(56, 189, 248, 0.24);
            border-color: #38bdf8;
            color: #ffffff;
            box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.22);
        }

        /* Vrimlebillede Stage & Graphic Pointer Fields (Pegefelter) */
        .ss-stage-wrap {
            position: relative;
            width: 100%;
            border-radius: 16px;
            overflow: hidden;
            border: 2px solid rgba(148, 163, 184, 0.32);
            background: #090d16;
            margin-bottom: 1rem;
        }
        .ss-stage-inner {
            position: relative;
            width: 100%;
            transform-origin: center center;
            transition: transform 0.25s ease;
        }
        .ss-stage-img {
            width: 100%;
            height: auto;
            display: block;
            user-select: none;
        }
        .ss-pegefelt {
            position: absolute;
            transform: translate(-50%, -100%);
            padding: 0.26rem 0.56rem;
            border-radius: 10px;
            color: #ffffff;
            font-weight: 900;
            font-size: 0.75rem;
            line-height: 1.15;
            white-space: nowrap;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.28rem;
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.55);
            transition: transform 0.16s ease, box-shadow 0.16s ease, opacity 0.16s ease;
            z-index: 3;
        }
        .ss-pegefelt::after {
            content: '';
            position: absolute;
            left: 50%;
            bottom: -7px;
            transform: translateX(-50%);
            border-width: 7px 6px 0 6px;
            border-style: solid;
        }
        .ss-pegefelt.dir-up {
            transform: translate(-50%, 0%);
        }
        .ss-pegefelt.dir-up::after {
            bottom: auto;
            top: -7px;
            border-width: 0 6px 7px 6px;
        }
        .ss-pegefelt.role-taler {
            background: linear-gradient(135deg, #d97706, #b45309);
            border: 1.5px solid #fde68a;
        }
        .ss-pegefelt.role-taler::after {
            border-color: #b45309 transparent transparent transparent;
        }
        .ss-pegefelt.role-taler.dir-up::after {
            border-color: transparent transparent #d97706 transparent;
        }
        .ss-pegefelt.role-lytter {
            background: linear-gradient(135deg, #0891b2, #0e7490);
            border: 1.5px solid #a5f3fc;
        }
        .ss-pegefelt.role-lytter::after {
            border-color: #0e7490 transparent transparent transparent;
        }
        .ss-pegefelt.role-lytter.dir-up::after {
            border-color: transparent transparent #0891b2 transparent;
        }
        .ss-pegefelt:hover {
            transform: translate(-50%, -106%) scale(1.07);
            z-index: 10;
        }
        .ss-pegefelt.dir-up:hover {
            transform: translate(-50%, 4%) scale(1.07);
        }
        .ss-pegefelt.active {
            box-shadow: 0 0 0 3px #ffffff, 0 8px 22px rgba(0, 0, 0, 0.75);
            transform: translate(-50%, -106%) scale(1.1);
            z-index: 12;
        }
        .ss-pegefelt.dir-up.active {
            transform: translate(-50%, 4%) scale(1.1);
        }
        .ss-pegefelt.compact-mode {
            padding: 0.24rem 0.45rem;
            border-radius: 999px;
            font-size: 0.74rem;
        }
        .ss-pegefelt.hidden-pin {
            opacity: 0.14;
            pointer-events: none;
        }
        .ss-pegefelt-num {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 18px;
            height: 18px;
            padding: 0 4px;
            border-radius: 999px;
            background: rgba(0, 0, 0, 0.35);
            font-size: 0.68rem;
            font-weight: 900;
        }

        /* Detail inspector under vrimlebillede */
        .ss-detail-box {
            border-radius: 16px;
            padding: 1.1rem 1.25rem;
            background: rgba(9, 14, 26, 0.92);
            border: 1.5px solid rgba(148, 163, 184, 0.3);
        }
        .ss-pill-tag {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            padding: 0.25rem 0.7rem;
            border-radius: 999px;
            font-size: 0.76rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.04em;
        }
        .ss-btn-primary {
            background: linear-gradient(135deg, #0284c7, #0369a1);
            border: 1px solid #7dd3fc;
            color: #ffffff;
            padding: 0.55rem 1.05rem;
            border-radius: 11px;
            font-weight: 800;
            font-size: 0.86rem;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .ss-btn-primary:hover {
            filter: brightness(1.1);
        }
        .ss-btn-secondary {
            background: rgba(30, 41, 59, 0.9);
            border: 1.5px solid rgba(148, 163, 184, 0.35);
            color: #e2e8f0;
            padding: 0.5rem 0.95rem;
            border-radius: 10px;
            font-weight: 800;
            font-size: 0.83rem;
            cursor: pointer;
        }
        .ss-btn-secondary:hover {
            border-color: #fde68a;
            color: #ffffff;
        }

        /* Grid & Options */
        .ss-two-cols {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
            gap: 0.95rem;
        }
        .ss-option-btn {
            width: 100%;
            text-align: left;
            background: rgba(30, 41, 59, 0.82);
            border: 1.5px solid rgba(148, 163, 184, 0.3);
            color: #f8fafc;
            padding: 0.75rem 1rem;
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
        .ss-option-btn:hover:not(:disabled) {
            border-color: #38bdf8;
            background: rgba(56, 189, 248, 0.14);
        }
        .ss-option-btn.correct {
            background: rgba(34, 197, 94, 0.22);
            border-color: #4ade80;
            color: #bbf7d0;
        }
        .ss-option-btn.wrong {
            background: rgba(239, 68, 68, 0.2);
            border-color: #f87171;
            color: #fecaca;
        }
        .ss-feedback {
            margin-top: 0.8rem;
            padding: 0.8rem 1rem;
            border-radius: 12px;
            font-size: 0.9rem;
            font-weight: 700;
            line-height: 1.5;
        }
        .ss-feedback.ok {
            background: rgba(34, 197, 94, 0.16);
            border: 1.5px solid rgba(74, 222, 128, 0.55);
            color: #bbf7d0;
        }
        .ss-feedback.err {
            background: rgba(239, 68, 68, 0.16);
            border: 1.5px solid rgba(248, 113, 113, 0.55);
            color: #fecaca;
        }

        @media (max-width: 720px) {
            .ss-pegefelt {
                padding: 0.18rem 0.38rem;
                font-size: 0.64rem;
            }
            .ss-pegefelt-label {
                display: none;
            }
            .ss-pegefelt.show-mobile-label .ss-pegefelt-label {
                display: inline;
            }
            .ss-card {
                padding: 0.95rem;
            }
        }
    `,document.head.appendChild(w)}function Bt(w,ee,te={}){const e=Ye()||"da",o=Et(e);if(e!=="da"&&!At(e)){w.innerHTML='<div class="view-container samtale-smaaord-view" style="padding:2.5rem 1rem; text-align:center; color:#cbd5e1; font-weight:700;">...</div>',Dt(e).then(()=>{(Ye()||"da")===e&&w.isConnected&&Bt(w,ee,te)});return}w.innerHTML="",Rt();const re=document.createElement("div");re.className="view-container samtale-smaaord-view";const D=document.createElement("div");D.className="top-bar",D.style.display="flex",D.style.justifyContent="space-between",D.style.alignItems="center",D.style.flexWrap="wrap",D.style.gap="0.5rem";const _e=document.createElement("button");_e.className="back-btn",_e.textContent="← "+(Jt("back")||t("Tilbage til Samtaletræning",e)),_e.onclick=()=>ee("samtale_traening"),D.appendChild(_e);const ne=document.createElement("div");ne.style.display="flex",ne.style.flexWrap="wrap",ne.style.gap="0.45rem";const he=document.createElement("button");he.type="button",he.className="ss-btn-secondary",he.innerHTML=t("Små lyde →",e),he.onclick=()=>ee("samtale_smaalyde"),ne.appendChild(he);const ye=document.createElement("button");ye.type="button",ye.className="ss-btn-secondary",ye.innerHTML=t("Høflighed →",e),ye.onclick=()=>ee("samtale_hoeflighed"),ne.appendChild(ye),D.appendChild(ne),re.appendChild(D);const Me=document.createElement("div");Me.className="ss-hero",Me.style.padding="1rem 1.35rem",Me.innerHTML=`
        <h1${o} style="margin:0 0 0.25rem; font-size:clamp(1.35rem, 2.4vw, 1.85rem); font-weight:900; text-align:start;">${t("Små ord i dansk samtale",e)}</h1>
        <p${o} style="margin:0; font-size:0.92rem; line-height:1.45;">
            ${t("15 samtalemarkører til at styre taleturen og vise aktiv lytning.",e)}
        </p>
    `,re.appendChild(Me);const lt=[{id:"tab_vrimmel",label:t("1. Vrimlebillede (15)",e)},{id:"tab_vaelg",label:t("2. Vælg småord (15)",e)},{id:"tab_duel",label:t("3. Taler eller lytter?",e)},{id:"tab_tonefald",label:t('4. Video: "Nå"',e)},{id:"tab_jajo_video",label:t("5. Video: Ja / Jo / Nej",e)},{id:"tab_enig_video",label:t("6. Video: Enighed",e)},{id:"tab_live",label:t("7. Hold samtalen i live",e)},{id:"tab_robot",label:t("8. Robot → Levende",e)},{id:"tab_detektiv",label:t("9. Detektiv",e)}];let Ie=te?.subPath&&lt.some(r=>r.id===te.subPath)?te.subPath:"tab_vrimmel";const Ee=document.createElement("div");Ee.className="ss-tabs",lt.forEach(r=>{const n=document.createElement("button");n.type="button",n.className=`ss-tab-btn ${r.id===Ie?"active":""}`,n.dataset.tab=r.id,n.textContent=r.label,n.onclick=()=>Tt(r.id),Ee.appendChild(n)}),re.appendChild(Ee);const S=document.createElement("div");re.appendChild(S);function Tt(r){Ie=r;const n=Ye()||"da";history.pushState(null,"",`#/${n}/samtale_smaaord/${r}`),Ee.querySelectorAll(".ss-tab-btn").forEach(a=>{a.classList.toggle("active",a.dataset.tab===r)}),S.querySelectorAll(".ss-panel").forEach(a=>{a.classList.toggle("active",a.dataset.panel===r)})}function J(r){const n=document.createElement("div");return n.className=`ss-panel ${Ie===r?"active":""}`,n.dataset.panel=r,n}const Ve=J("tab_vrimmel");let He="alle",qe=be[0],Re=!1;const z=document.createElement("div");z.className="ss-card",z.innerHTML=`
        <div class="ss-toolbar">
            <div class="ss-filters">
                <button type="button" class="ss-filter-btn active" data-rfilter="alle">${t("Alle (15)",e)}</button>
                <button type="button" class="ss-filter-btn" data-rfilter="taler" style="border-color:rgba(245,158,11,0.65); color:#fde68a;">${g("taler",14)} ${t("Taler (8)",e)}</button>
                <button type="button" class="ss-filter-btn" data-rfilter="lytter" style="border-color:rgba(6,182,212,0.65); color:#67e8f9;">${g("lytter",14)} ${t("Lytter (7)",e)}</button>
            </div>
        </div>

        <div class="ss-stage-wrap">
            <div class="ss-stage-inner" id="ss-stage-inner">
                <img src="assets/samtale_smaaord_vrimmel.jpg" alt="Samtaletræning vrimlebillede med 15 pegefelter" class="ss-stage-img" />
                <div id="ss-pegefelter-layer"></div>
            </div>
        </div>

        <div class="ss-detail-box" id="ss-detail-box"></div>
    `;const Be=z.querySelector("#ss-pegefelter-layer"),ze=z.querySelector("#ss-detail-box");Lt(z.querySelector(".ss-stage-wrap"),Be,{lang:e});function ot(r){const n=k[r.role];ze.style.borderColor=n.border,ze.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem; margin-bottom:0.55rem;">
                <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
                    <span style="font-size:1.3rem; font-weight:900; color:#ffffff;">#${r.num}. ${r.word}</span>
                    <span class="ss-pill-tag" style="background:${n.bg}; color:${n.color}; border:1.5px solid ${n.border};">
                        ${g(r.role,13)} ${t(n.short,e)}
                    </span>
                </div>
                <button type="button" class="ss-btn-primary" id="ss-play-detail-audio" style="display:inline-flex; align-items:center; gap:0.4rem;">
                    ${m.audio(15)} ${t("Lyt",e)}
                </button>
            </div>

            <div${o} style="font-size:0.95rem; color:#f1f5f9; font-weight:700; margin-bottom:0.3rem;">
                ${t(r.turnAction,e)}
            </div>
            <div${o} style="font-size:0.83rem; color:#94a3b8; margin-bottom:0.65rem;">
                <strong>${t("Tonefald:",e)}</strong> ${t(r.intonation,e)}
            </div>

            <p${o} style="margin:0 0 0.7rem; color:#e2e8f0; font-size:0.92rem; line-height:1.5;">
                ${t(r.definition,e)}
            </p>

            <div style="background:rgba(15,23,42,0.95); border-left:4px solid ${n.color}; border-radius:12px; padding:0.7rem 0.95rem; margin-bottom:0.6rem;">
                <div style="margin-bottom:0.35rem;">
                    <div style="font-size:0.9rem; color:#cbd5e1;">A: "${r.dialogueA}"</div>
                    ${p(r.dialogueA,"st-tr",e)}
                </div>
                <div>
                    <div style="font-size:0.93rem; color:#ffffff; font-weight:700;">B (${t(n.label,e)}): "${r.dialogueB}"</div>
                    ${p(r.dialogueB,"st-tr-sent",e)}
                </div>
            </div>

            <div${o} style="font-size:0.83rem; color:#fca5a5; background:rgba(239,68,68,0.09); border:1px solid rgba(239,68,68,0.28); border-radius:10px; padding:0.48rem 0.8rem;">
                <strong>${t("Pas på:",e)}</strong> ${t(r.trapTip,e)}
            </div>
        `;const a=ze.querySelector("#ss-play-detail-audio");a&&(a.onclick=()=>B(r.ttsText,r.ttsRate,r.ttsPitch))}function Ke(){Be.innerHTML="",be.forEach(r=>{const n=He!=="alle"&&r.role!==He,a=r.id===qe.id,l=document.createElement("button");l.type="button",l.className=`ss-pegefelt role-${r.role} ${r.pointerDir==="up"?"dir-up":""} ${a?"active show-mobile-label":""} compact-mode ${n?"hidden-pin":""}`,l.style.left=`${r.x}%`,l.style.top=`${r.y}%`,l.dataset.sigId=r.id,l.title=`#${r.num} ${r.word} (${k[r.role].short})`;const i=g(r.role,12);l.innerHTML=`${i}<span>${r.num}</span>`,l.onclick=()=>{qe=r,ot(r),Ke()},Be.appendChild(l)})}z.querySelectorAll(".ss-filter-btn").forEach(r=>{r.onclick=()=>{He=r.dataset.rfilter,z.querySelectorAll(".ss-filter-btn").forEach(n=>n.classList.remove("active")),r.classList.add("active"),Ke()}}),ot(qe),Ke(),Ve.appendChild(z);const I=document.createElement("div");I.className="ss-card";const U=Vt([...be]),ae={taler:[],lytter:[]};let N=0,G="";function ie(){const r=new Set([...ae.taler,...ae.lytter]);r.has(N)&&(N=U.findIndex((a,l)=>!r.has(l)));const n=N>=0?U[N]:null;if(!Re){I.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem;">
                    <div${o} style="font-size:0.96rem; font-weight:800; color:#e2e8f0;">
                        ${t("Sorteringsøvelse: Placér de 15 småord i Taler eller Lytter",e)} (${r.size}/${U.length})
                    </div>
                    <button type="button" class="ss-btn-secondary" id="ss-sort-toggle">${t("Åbn øvelse",e)}</button>
                </div>
            `,I.querySelector("#ss-sort-toggle").onclick=()=>{Re=!0,ie()};return}I.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <h3${o} style="margin:0; font-size:1.05rem; font-weight:900;">${t("Sortér efter rolle",e)} (${r.size}/${U.length})</h3>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="ss-btn-secondary" id="ss-sort-reset">${t("Nulstil",e)}</button>
                    <button type="button" class="ss-btn-secondary" id="ss-sort-toggle">${t("Skjul",e)}</button>
                </div>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; padding:0.75rem; border-radius:14px; background:rgba(9,14,26,0.85); border:1px solid rgba(148,163,184,0.22); margin-bottom:0.75rem;">
                ${U.map((a,l)=>{const i=r.has(l);return`
                        <button type="button" class="ss-btn-secondary" data-sort-item="${l}" ${i?"disabled":""} style="${i?"opacity:0.32; text-decoration:line-through;":""}${l===N?"background:#f59e0b; color:#0f172a; border-color:#fef08a; font-weight:900;":""}">
                            ${a.word}
                        </button>
                    `}).join("")}
            </div>

            ${n?`
                <div${o} style="margin-bottom:0.75rem; padding:0.6rem 0.9rem; border-radius:12px; background:rgba(56,189,248,0.12); border:1px solid #38bdf8; font-size:0.9rem;">
                    <strong style="color:#ffffff;">${n.word}</strong>
                    <span style="color:#cbd5e1;"> - ${t(n.turnAction,e)}</span>
                </div>
            `:`
                <div class="ss-feedback ok"${o} style="margin-bottom:0.75rem;">
                    ${t("Flot! Alle 15 småord er sorteret.",e)}
                </div>
            `}

            <div class="ss-two-cols">
                ${["taler","lytter"].map(a=>{const l=k[a],i=ae[a].map(s=>U[s]);return`
                        <button type="button" data-sort-bucket="${a}" style="text-align:left; padding:0.85rem; border-radius:14px; background:${l.bg}; border:2px dashed ${l.border}; color:#ffffff; cursor:pointer;">
                            <div style="font-size:0.94rem; font-weight:900; color:${l.color}; margin-bottom:0.45rem; display:flex; align-items:center; gap:0.35rem;">
                                ${g(a,14)} ${t(l.short,e)} (${i.length}/${a==="taler"?8:7})
                            </div>
                            <div style="display:flex; flex-wrap:wrap; gap:0.3rem;">
                                ${i.length?i.map(s=>`<span style="padding:0.18rem 0.48rem; border-radius:999px; background:rgba(15,23,42,0.85); border:1px solid ${l.border}; font-size:0.76rem; font-weight:800;">${s.shortLabel}</span>`).join(""):`<span style="font-size:0.8rem; color:#94a3b8;">${t("Klik for at placere",e)}</span>`}
                            </div>
                        </button>
                    `}).join("")}
            </div>
            ${G?`<div class="ss-feedback ${G.startsWith("✓")?"ok":"err"}"${o}>${G}</div>`:""}
        `,I.querySelector("#ss-sort-toggle").onclick=()=>{Re=!1,ie()},I.querySelector("#ss-sort-reset").onclick=()=>{ae.taler=[],ae.lytter=[],N=0,G="",ie()},I.querySelectorAll("[data-sort-item]").forEach(a=>{a.onclick=()=>{N=Number(a.dataset.sortItem),G="",ie()}}),I.querySelectorAll("[data-sort-bucket]").forEach(a=>{a.onclick=()=>{if(N<0)return;const l=a.dataset.sortBucket,i=U[N];i.role===l?(ae[l].push(N),G=`✓ ${t("Rigtigt!",e)} "${i.word}" ${t("er",e)} ${t(k[l].label,e)}.`):G=`✗ ${t("Ikke helt –",e)} "${i.word}" ${t("bruges primært som",e)} ${t(k[i.role].label,e)}.`,ie()}})}ie(),Ve.appendChild(I),S.appendChild(Ve);const st=J("tab_vaelg");let y=0,dt=0,V=null;const gt=new Set,K=document.createElement("div");K.className="ss-card";function xe(){const r=ve[y],n=k[r.role],a=Object.fromEntries(be.map(s=>[s.id,s]));K.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                    <span class="ss-pill-tag" style="background:${n.bg}; color:${n.color}; border:1.5px solid ${n.border};">
                        ${g(r.role,13)} ${t(n.short,e)}
                    </span>
                    <span style="font-size:0.85rem; color:#94a3b8; font-weight:800;">
                        ${t("Opgave",e)} ${y+1}/${ve.length} • ${t("Score:",e)} ${dt}/${ve.length}
                    </span>
                </div>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                    <button type="button" class="ss-btn-secondary" id="ss-choose-prev" ${y===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="ss-btn-secondary" id="ss-choose-next" ${y===ve.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div${o} style="font-size:0.9rem; color:#fde68a; background:rgba(245,158,11,0.09); border:1px solid rgba(245,158,11,0.28); border-radius:12px; padding:0.7rem 0.95rem; margin-bottom:0.85rem;">
                <strong>${t("Situation:",e)}</strong> ${t(r.context,e)}
            </div>

            <div style="background:rgba(9,14,26,0.92); border-left:4px solid ${n.color}; border-radius:14px; padding:0.95rem 1.1rem; margin-bottom:0.95rem;">
                <div style="margin-bottom:0.5rem;">
                    <div style="font-size:0.96rem; color:#cbd5e1;">${r.speakerA}</div>
                    ${p(r.speakerA,"st-tr",e)}
                </div>
                <div>
                    <div style="font-size:1.08rem; font-weight:900; color:#ffffff;">${r.speakerB}</div>
                    ${p(r.speakerB,"st-tr-sent",e)}
                </div>
            </div>

            <div class="ss-two-cols">
                ${r.options.map(s=>{const d=a[s];let h="";return V&&(s===r.answerId?h="correct":s===V&&(h="wrong")),`
                        <button type="button" class="ss-option-btn ${h}" data-choose-opt="${s}">
                            <strong>${d.word}</strong>
                        </button>
                    `}).join("")}
            </div>

            ${V?`
                <div class="ss-feedback ${V===r.answerId?"ok":"err"}"${o}>
                    <div>${V===r.answerId?`✓ ${t("Rigtigt!",e)}`:`✗ ${t("Bedste valg:",e)} "${a[r.answerId].word}".`} ${t(r.explanation,e)}</div>
                    <div style="margin-top:0.55rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
                        <button type="button" class="ss-btn-primary" id="ss-choose-audio" style="display:inline-flex; align-items:center; gap:0.35rem;">${m.audio(14)} ${t("Lyt",e)}</button>
                        ${y<ve.length-1?`<button type="button" class="ss-btn-secondary" id="ss-choose-advance">${t("Næste →",e)}</button>`:""}
                    </div>
                </div>
            `:""}
        `,K.querySelector("#ss-choose-prev").onclick=()=>{y>0&&(y--,V=null,xe())},K.querySelector("#ss-choose-next").onclick=()=>{y<ve.length-1&&(y++,V=null,xe())},K.querySelectorAll("[data-choose-opt]").forEach(s=>{s.onclick=()=>{const d=s.dataset.chooseOpt;V=d,d===r.answerId&&!gt.has(y)&&(gt.add(y),dt++),xe()}});const l=K.querySelector("#ss-choose-audio");if(l){const s=a[r.answerId];l.onclick=()=>B(s.ttsText,s.ttsRate,s.ttsPitch)}const i=K.querySelector("#ss-choose-advance");i&&(i.onclick=()=>{y++,V=null,xe()})}xe(),st.appendChild(K),S.appendChild(st);const mt=J("tab_duel");let x=0,kt=0,L=null;const ct=new Set,Y=document.createElement("div");Y.className="ss-card";function je(){const r=fe[x];Y.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                <div>
                    <h3${o} style="margin:0; font-size:1.1rem; font-weight:900;">${t("Taler eller lytter?",e)}</h3>
                    <div style="font-size:0.84rem; color:#94a3b8;">${t("Duel",e)} ${x+1}/${fe.length} • ${t("Rigtige:",e)} ${kt}/${fe.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="ss-btn-secondary" id="ss-duel-prev" ${x===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="ss-btn-secondary" id="ss-duel-next" ${x===fe.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div style="background:rgba(9,14,26,0.92); border:1.5px solid rgba(56,189,248,0.35); border-radius:16px; padding:1rem 1.15rem; margin-bottom:0.95rem;">
                <div${o} style="font-size:0.78rem; font-weight:900; color:#fde68a; text-transform:uppercase; margin-bottom:0.25rem;">
                    ${t("Fokus:",e)} ${t(r.signal,e)}
                </div>
                <div style="font-size:1.12rem; font-weight:900; color:#ffffff; line-height:1.45;">
                    ${r.quote}
                </div>
                ${p(r.quote,"st-tr-sent",e)}
            </div>

            <div class="ss-two-cols">
                ${Ht.map(a=>{const l=k[a.role];let i="";return L&&(a.id===r.correctAction?i="correct":a.id===L&&(i="wrong")),`
                        <button type="button" class="ss-option-btn ${i}" data-duel-opt="${a.id}">
                            <span style="display:inline-flex; align-items:center; gap:0.5rem;">
                                <span style="color:${l.color};">${g(a.role,16)}</span>
                                <span${o}>${t(a.label,e)}</span>
                            </span>
                        </button>
                    `}).join("")}
            </div>

            ${L?`
                <div class="ss-feedback ${L===r.correctAction?"ok":"err"}"${o}>
                    <div>${L===r.correctAction?`✓ ${t("Præcis!",e)}`:`✗ ${t("Se på funktionen i samtalen:",e)}`} ${t(r.explanation,e)}</div>
                    ${x<fe.length-1?`<button type="button" class="ss-btn-secondary" id="ss-duel-adv" style="margin-top:0.55rem;">${t("Næste →",e)}</button>`:""}
                </div>
            `:""}
        `,Y.querySelector("#ss-duel-prev").onclick=()=>{x>0&&(x--,L=null,je())},Y.querySelector("#ss-duel-next").onclick=()=>{x<fe.length-1&&(x++,L=null,je())},Y.querySelectorAll("[data-duel-opt]").forEach(a=>{a.onclick=()=>{L=a.dataset.duelOpt,L===r.correctAction&&!ct.has(x)&&(ct.add(x),kt++),je()}});const n=Y.querySelector("#ss-duel-adv");n&&(n.onclick=()=>{x++,L=null,je()})}je(),mt.appendChild(Y),S.appendChild(mt);const Fe=J("tab_tonefald");let u=Xe[0],le="naa_video",b=0,T=null;const W=document.createElement("div");W.className="ss-card",W.innerHTML=`
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem; margin-bottom:0.85rem;">
            <h3${o} style="margin:0; font-size:1.18rem; font-weight:900; color:#ffffff;">
                ${t('"Nå… på dansk" - 10 betydninger',e)}
            </h3>
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                <button type="button" class="ss-btn-secondary" id="ss-naa-play-start" style="display:inline-flex; align-items:center; gap:0.35rem;">
                    ${m.play(12)} ${t("Fra start",e)}
                </button>
                <a href="https://youtu.be/${We}" target="_blank" rel="noopener noreferrer" class="ss-btn-secondary" style="text-decoration:none;">
                    YouTube ↗
                </a>
            </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:1rem; align-items:start;">
            <div style="background:rgba(9,14,26,0.94); border:1.5px solid rgba(56,189,248,0.35); border-radius:16px; overflow:hidden;">
                <div style="position:relative; width:100%; aspect-ratio:16/9; background:#020617;">
                    <iframe
                        id="ss-naa-yt-iframe"
                        src="https://www.youtube.com/embed/${We}?rel=0"
                        title="Nå… på dansk (YouTube)"
                        style="position:absolute; inset:0; width:100%; height:100%; border:0;"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowfullscreen
                    ></iframe>
                </div>
                <div id="ss-naa-active-detail" style="padding:0.85rem 1rem;"></div>
            </div>

            <div style="background:rgba(9,14,26,0.9); border:1px solid rgba(148,163,184,0.22); border-radius:16px; padding:0.8rem;">
                <div id="ss-naa-variants-list" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:0.45rem;"></div>
            </div>
        </div>
    `;const pt=W.querySelector("#ss-naa-yt-iframe"),Pe=W.querySelector("#ss-naa-active-detail"),ut=W.querySelector("#ss-naa-variants-list");function Ae(r,n){const a=n?`&end=${n}`:"";pt.src=`https://www.youtube.com/embed/${We}?start=${r}${a}&autoplay=1&rel=0`}function bt(){const r=k[u.role];Pe.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.45rem;">
                <span class="ss-pill-tag" style="background:${r.bg}; color:${r.color}; border:1px solid ${r.border};">
                    ${g(u.role,12)} ${t(r.short,e)}
                </span>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="ss-btn-primary" id="ss-naa-jump-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                        ${m.play(12)} ${t("Klip",e)} (${u.timeLabel})
                    </button>
                    <button type="button" class="ss-btn-secondary" id="ss-naa-tts-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                        ${m.audio(13)} ${t("Lyt",e)}
                    </button>
                </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.65rem; margin-bottom:0.35rem;">
                <div>
                    <div style="font-size:0.98rem; font-weight:900; color:#fde68a;">${u.quoteFromVideo}</div>
                    ${p(u.quoteFromVideo,"st-tr-sent",e)}
                </div>
                <svg width="88" height="34" viewBox="0 0 100 38" style="background:rgba(15,23,42,0.9); border-radius:8px; border:1px solid rgba(148,163,184,0.28); flex-shrink:0;">
                    <path d="${u.curve}" fill="none" stroke="${u.color}" stroke-width="3.2" stroke-linecap="round"/>
                </svg>
            </div>
            <div${o} style="font-size:0.84rem; color:#cbd5e1; line-height:1.45;">
                ${t(u.meaning,e)}
            </div>
        `,Pe.querySelector("#ss-naa-jump-clip").onclick=()=>{Ae(u.startSec,u.endSec)},Pe.querySelector("#ss-naa-tts-clip").onclick=()=>{B(u.ttsSample,.88,1.04)},ut.innerHTML=Xe.map(n=>{const a=k[n.role],l=n.id===u.id,i=n.badgeText.split("= ")[1]?n.badgeText.split("= ")[1].trim():n.meaning;return`
                <button type="button" data-naa-vid="${n.id}" style="text-align:left; padding:0.5rem 0.68rem; border-radius:11px; background:${l?"rgba(56,189,248,0.18)":"rgba(15,23,42,0.85)"}; border:1.5px solid ${l?"#38bdf8":a.border}; color:#ffffff; cursor:pointer; display:flex; flex-direction:column; gap:0.2rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:0.35rem;">
                        <span style="font-size:0.83rem; font-weight:900; color:#ffffff;">${t(n.label,e)}</span>
                        <span style="font-size:0.69rem; font-weight:900; padding:0.1rem 0.4rem; border-radius:999px; background:${a.bg}; color:${a.color}; display:inline-flex; align-items:center; gap:0.22rem;">${g(n.role,11)} ${n.timeLabel}</span>
                    </div>
                    <div${o} style="font-size:0.74rem; color:#94a3b8; line-height:1.3;">${t(i,e)}</div>
                </button>
            `}).join(""),ut.querySelectorAll("[data-naa-vid]").forEach(n=>{n.onclick=()=>{const a=Xe.find(l=>l.id===n.dataset.naaVid);a&&(u=a,bt(),Ae(a.startSec,a.endSec))}})}W.querySelector("#ss-naa-play-start").onclick=()=>{Ae(0,null)},bt(),Fe.appendChild(W);const _=document.createElement("div");_.className="ss-card";function _t(){return le==="naa_video"?Ze.filter(r=>r.isNaaVideo):le==="other"?Ze.filter(r=>!r.isNaaVideo):Ze}function oe(){const r=_t();b>=r.length&&(b=0);const n=r[b],a=k[n.role||"lytter"];_.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.7rem;">
                <div>
                    <h3${o} style="margin:0; font-size:1.08rem; font-weight:900;">${t("Tonefalds-øvelser",e)}</h3>
                    <div style="font-size:0.83rem; color:#94a3b8;">${t("Opgave",e)} ${b+1}/${r.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="ss-btn-secondary" id="ss-lab-prev" ${b===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="ss-btn-secondary" id="ss-lab-next" ${b===r.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div class="ss-filters" style="margin-bottom:0.85rem;">
                <button type="button" class="ss-filter-btn ${le==="naa_video"?"active":""}" data-lfilter="naa_video">${t('"Nå" fra video (10)',e)}</button>
                <button type="button" class="ss-filter-btn ${le==="other"?"active":""}" data-lfilter="other">${t("Andre småord (7)",e)}</button>
                <button type="button" class="ss-filter-btn ${le==="all"?"active":""}" data-lfilter="all">${t("Alle (17)",e)}</button>
            </div>

            <div style="background:rgba(9,14,26,0.92); border:1.5px solid ${a.border}; border-radius:15px; padding:0.95rem 1.1rem; margin-bottom:0.9rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.45rem;">
                    <span class="ss-pill-tag" style="background:${a.bg}; color:${a.color}; border:1px solid ${a.border};">
                        ${g(n.role||"lytter",12)} ${t(a.short,e)}
                    </span>
                    <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                        <button type="button" class="ss-btn-primary" id="ss-lab-listen" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">${m.audio(13)} ${t("Lyt",e)}</button>
                        ${n.isNaaVideo?`
                            <button type="button" class="ss-btn-secondary" id="ss-lab-watch-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                                ${m.play(12)} ${t("Se klip",e)} (${n.videoTimeLabel})
                            </button>
                        `:""}
                    </div>
                </div>
                <div${o} style="font-size:1rem; font-weight:900; color:#fde68a; margin-bottom:0.25rem;">${t(n.title,e)}</div>
                <div${o} style="font-size:0.93rem; color:#e2e8f0; line-height:1.45;">${t(n.situation,e)}</div>
            </div>

            <div class="ss-two-cols">
                ${n.variants.map((s,d)=>{let h="";return T!==null&&(d===n.correctIdx?h="correct":d===T&&(h="wrong")),`
                        <button type="button" class="ss-option-btn ${h}" data-lab-opt="${d}" style="flex-direction:column; align-items:flex-start;">
                            <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:0.5rem;">
                                <span${o} style="font-size:0.94rem; font-weight:900; color:#ffffff;">${t(s.label,e)}</span>
                                <svg width="88" height="34" viewBox="0 0 100 38" style="background:rgba(15,23,42,0.85); border-radius:8px; border:1px solid rgba(148,163,184,0.25); flex-shrink:0;">
                                    <path d="${s.curve}" fill="none" stroke="${s.color}" stroke-width="3.2" stroke-linecap="round"/>
                                </svg>
                            </div>
                            <div${o} style="font-size:0.81rem; color:#cbd5e1; font-weight:600;">${t(s.meaning,e)}</div>
                        </button>
                    `}).join("")}
            </div>

            ${T!==null?`
                <div class="ss-feedback ${T===n.correctIdx?"ok":"err"}"${o}>
                    <div>${T===n.correctIdx?`✓ ${t("Rigtigt!",e)}`:`✗ ${t("Bemærk tonefaldet:",e)}`} ${t(n.explanation,e)}</div>
                    ${b<r.length-1?`<button type="button" class="ss-btn-secondary" id="ss-lab-adv" style="margin-top:0.55rem;">${t("Næste →",e)}</button>`:""}
                </div>
            `:""}
        `,_.querySelectorAll("[data-lfilter]").forEach(s=>{s.onclick=()=>{le=s.dataset.lfilter,b=0,T=null,oe()}}),_.querySelector("#ss-lab-prev").onclick=()=>{b>0&&(b--,T=null,oe())},_.querySelector("#ss-lab-next").onclick=()=>{b<r.length-1&&(b++,T=null,oe())},_.querySelector("#ss-lab-listen").onclick=()=>{B(n.ttsSample,.88,1.04)};const l=_.querySelector("#ss-lab-watch-clip");l&&(l.onclick=()=>{Ae(n.videoStart,n.videoEnd),pt.scrollIntoView({behavior:"smooth",block:"center"})}),_.querySelectorAll("[data-lab-opt]").forEach(s=>{s.onclick=()=>{T=Number(s.dataset.labOpt),oe()}});const i=_.querySelector("#ss-lab-adv");i&&(i.onclick=()=>{b++,T=null,oe()})}oe(),Fe.appendChild(_),S.appendChild(Fe);const Oe=J("tab_jajo_video");let c=tt[0],se="all",v=0,M=null;const X=document.createElement("div");X.className="ss-card",X.innerHTML=`
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem; margin-bottom:0.85rem;">
            <h3${o} style="margin:0; font-size:1.18rem; font-weight:900; color:#ffffff;">
                ${t('"Svar med ja eller jo på dansk" - 8 klip',e)}
            </h3>
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                <button type="button" class="ss-btn-secondary" id="ss-jajo-play-start" style="display:inline-flex; align-items:center; gap:0.35rem;">
                    ${m.play(12)} ${t("Fra start",e)}
                </button>
                <a href="https://www.youtube.com/watch?v=${et}" target="_blank" rel="noopener noreferrer" class="ss-btn-secondary" style="text-decoration:none;">
                    YouTube ↗
                </a>
            </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:1rem; align-items:start;">
            <div style="background:rgba(9,14,26,0.94); border:1.5px solid rgba(245,158,11,0.42); border-radius:16px; overflow:hidden;">
                <div style="position:relative; width:100%; aspect-ratio:16/9; background:#020617;">
                    <iframe
                        id="ss-jajo-yt-iframe"
                        src="https://www.youtube.com/embed/${et}?rel=0"
                        title="Svar med ja eller jo på dansk (YouTube)"
                        style="position:absolute; inset:0; width:100%; height:100%; border:0;"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowfullscreen
                    ></iframe>
                </div>
                <div id="ss-jajo-active-detail" style="padding:0.85rem 1rem;"></div>
            </div>

            <div style="background:rgba(9,14,26,0.9); border:1px solid rgba(148,163,184,0.22); border-radius:16px; padding:0.8rem;">
                <div id="ss-jajo-variants-list" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(225px, 1fr)); gap:0.45rem;"></div>
            </div>
        </div>
    `;const vt=X.querySelector("#ss-jajo-yt-iframe"),Ce=X.querySelector("#ss-jajo-active-detail"),ft=X.querySelector("#ss-jajo-variants-list");function De(r,n){const a=n?`&end=${n}`:"";vt.src=`https://www.youtube.com/embed/${et}?start=${r}${a}&autoplay=1&rel=0`}function ht(){const r=k[c.role],n=c.part==="uden_ikke"?"#4ade80":"#f59e0b";Ce.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.45rem;">
                <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
                    <span class="ss-pill-tag" style="background:rgba(15,23,42,0.9); color:${n}; border:1px solid ${n};">
                        ${t(c.partLabel,e)}
                    </span>
                    <span class="ss-pill-tag" style="background:${r.bg}; color:${r.color}; border:1px solid ${r.border};">
                        ${g(c.role,12)} ${t(r.short,e)}
                    </span>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="ss-btn-primary" id="ss-jajo-jump-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                        ${m.play(12)} ${t("Klip",e)} (${c.timeLabel})
                    </button>
                    <button type="button" class="ss-btn-secondary" id="ss-jajo-tts-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                        ${m.audio(13)} ${t("Lyt",e)}
                    </button>
                </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.65rem; margin-bottom:0.35rem;">
                <div>
                    <div style="font-size:0.98rem; font-weight:900; color:#fde68a;">${c.quoteFromVideo}</div>
                    ${p(c.quoteFromVideo,"st-tr-sent",e)}
                </div>
                <svg width="88" height="34" viewBox="0 0 100 38" style="background:rgba(15,23,42,0.9); border-radius:8px; border:1px solid rgba(148,163,184,0.28); flex-shrink:0;">
                    <path d="${c.curve}" fill="none" stroke="${c.color}" stroke-width="3.2" stroke-linecap="round"/>
                </svg>
            </div>
            <div${o} style="font-size:0.84rem; color:#cbd5e1; line-height:1.45;">
                ${t(c.meaning,e)}
            </div>
        `,Ce.querySelector("#ss-jajo-jump-clip").onclick=()=>{De(c.startSec,c.endSec)},Ce.querySelector("#ss-jajo-tts-clip").onclick=()=>{B(c.ttsSample,.9,1.02)},ft.innerHTML=tt.map(a=>{const l=a.id===c.id,i=a.part==="uden_ikke"?"#4ade80":"#f59e0b";return`
                <button type="button" data-jajo-vid="${a.id}" style="text-align:left; padding:0.5rem 0.68rem; border-radius:11px; background:${l?"rgba(245,158,11,0.2)":"rgba(15,23,42,0.85)"}; border:1.5px solid ${l?"#fbbf24":i}; color:#ffffff; cursor:pointer; display:flex; flex-direction:column; gap:0.2rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:0.35rem;">
                        <span${o} style="font-size:0.82rem; font-weight:900; color:#ffffff;">${t(a.label,e)}</span>
                        <span style="font-size:0.69rem; font-weight:900; padding:0.1rem 0.4rem; border-radius:999px; background:rgba(15,23,42,0.9); color:${i}; border:1px solid ${i};">${a.timeLabel}</span>
                    </div>
                    <div${o} style="font-size:0.73rem; color:#94a3b8; font-weight:700;">${t(a.partLabel,e)}</div>
                </button>
            `}).join(""),ft.querySelectorAll("[data-jajo-vid]").forEach(a=>{a.onclick=()=>{const l=tt.find(i=>i.id===a.dataset.jajoVid);l&&(c=l,ht(),De(l.startSec,l.endSec))}})}X.querySelector("#ss-jajo-play-start").onclick=()=>{De(0,null)},ht(),Oe.appendChild(X);const E=document.createElement("div");E.className="ss-card";function Mt(){return se==="uden_ikke"?rt.filter(r=>r.part==="uden_ikke"):se==="med_ikke"?rt.filter(r=>r.part==="med_ikke"):rt}function de(){const r=Mt();v>=r.length&&(v=0);const n=r[v],a=k[n.role||"taler"];E.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.7rem;">
                <div>
                    <h3${o} style="margin:0; font-size:1.08rem; font-weight:900;">${t("Øvelser: Ja, Jo eller Nej?",e)}</h3>
                    <div style="font-size:0.83rem; color:#94a3b8;">${t("Opgave",e)} ${v+1}/${r.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="ss-btn-secondary" id="ss-jajo-prev" ${v===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="ss-btn-secondary" id="ss-jajo-next" ${v===r.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div class="ss-filters" style="margin-bottom:0.85rem;">
                <button type="button" class="ss-filter-btn ${se==="all"?"active":""}" data-jjfilter="all">${t("Alle (8)",e)}</button>
                <button type="button" class="ss-filter-btn ${se==="uden_ikke"?"active":""}" data-jjfilter="uden_ikke">${t('Uden "ikke" (4)',e)}</button>
                <button type="button" class="ss-filter-btn ${se==="med_ikke"?"active":""}" data-jjfilter="med_ikke">${t('Med "ikke" (4)',e)}</button>
            </div>

            <div style="background:rgba(9,14,26,0.92); border:1.5px solid ${a.border}; border-radius:15px; padding:0.95rem 1.1rem; margin-bottom:0.9rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.45rem;">
                    <span class="ss-pill-tag" style="background:${a.bg}; color:${a.color}; border:1px solid ${a.border};">
                        ${g(n.role||"taler",12)} ${t(a.short,e)}
                    </span>
                    <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                        <button type="button" class="ss-btn-primary" id="ss-jajo-listen" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">${m.audio(13)} ${t("Lyt",e)}</button>
                        <button type="button" class="ss-btn-secondary" id="ss-jajo-watch-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                            ${m.play(12)} ${t("Se klip",e)} (${n.videoTimeLabel})
                        </button>
                    </div>
                </div>
                <div${o} style="font-size:1rem; font-weight:900; color:#fde68a; margin-bottom:0.25rem;">${t(n.title,e)}</div>
                <div${o} style="font-size:0.93rem; color:#e2e8f0; line-height:1.45;">${t(n.situation,e)}</div>
            </div>

            <div class="ss-two-cols">
                ${n.variants.map((i,s)=>{let d="";return M!==null&&(s===n.correctIdx?d="correct":s===M&&(d="wrong")),`
                        <button type="button" class="ss-option-btn ${d}" data-jajo-opt="${s}" style="flex-direction:column; align-items:flex-start;">
                            <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:0.5rem;">
                                <span${o} style="font-size:0.94rem; font-weight:900; color:#ffffff;">${t(i.label,e)}</span>
                                <svg width="88" height="34" viewBox="0 0 100 38" style="background:rgba(15,23,42,0.85); border-radius:8px; border:1px solid rgba(148,163,184,0.25); flex-shrink:0;">
                                    <path d="${i.curve}" fill="none" stroke="${i.color}" stroke-width="3.2" stroke-linecap="round"/>
                                </svg>
                            </div>
                            <div${o} style="font-size:0.81rem; color:#cbd5e1; font-weight:600;">${t(i.meaning,e)}</div>
                        </button>
                    `}).join("")}
            </div>

            ${M!==null?`
                <div class="ss-feedback ${M===n.correctIdx?"ok":"err"}"${o}>
                    <div>${M===n.correctIdx?`✓ ${t("Rigtigt!",e)}`:`✗ ${t('Tjek om spørgsmålet indeholder "ikke":',e)}`} ${t(n.explanation,e)}</div>
                    ${v<r.length-1?`<button type="button" class="ss-btn-secondary" id="ss-jajo-adv" style="margin-top:0.55rem;">${t("Næste →",e)}</button>`:""}
                </div>
            `:""}
        `,E.querySelectorAll("[data-jjfilter]").forEach(i=>{i.onclick=()=>{se=i.dataset.jjfilter,v=0,M=null,de()}}),E.querySelector("#ss-jajo-prev").onclick=()=>{v>0&&(v--,M=null,de())},E.querySelector("#ss-jajo-next").onclick=()=>{v<r.length-1&&(v++,M=null,de())},E.querySelector("#ss-jajo-listen").onclick=()=>{B(n.ttsSample,.9,1.02)},E.querySelector("#ss-jajo-watch-clip").onclick=()=>{De(n.videoStart,n.videoEnd),vt.scrollIntoView({behavior:"smooth",block:"center"})},E.querySelectorAll("[data-jajo-opt]").forEach(i=>{i.onclick=()=>{M=Number(i.dataset.jajoOpt),de()}});const l=E.querySelector("#ss-jajo-adv");l&&(l.onclick=()=>{v++,M=null,de()})}de(),Oe.appendChild(E),S.appendChild(Oe);const Qe=J("tab_enig_video");let f=at[0],j=0,H=null;const Z=document.createElement("div");Z.className="ss-card",Z.innerHTML=`
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem; margin-bottom:0.85rem;">
            <h3${o} style="margin:0; font-size:1.18rem; font-weight:900; color:#ffffff;">
                ${t('"At være enig i noget" - 6 lytter-reaktioner',e)}
            </h3>
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                <button type="button" class="ss-btn-secondary" id="ss-enig-play-start" style="display:inline-flex; align-items:center; gap:0.35rem;">
                    ${m.play(12)} ${t("Fra start",e)}
                </button>
                <a href="https://www.youtube.com/watch?v=${nt}" target="_blank" rel="noopener noreferrer" class="ss-btn-secondary" style="text-decoration:none;">
                    YouTube ↗
                </a>
            </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:1rem; align-items:start;">
            <div style="background:rgba(9,14,26,0.94); border:1.5px solid rgba(6,182,212,0.42); border-radius:16px; overflow:hidden;">
                <div style="position:relative; width:100%; aspect-ratio:16/9; background:#020617;">
                    <iframe
                        id="ss-enig-yt-iframe"
                        src="https://www.youtube.com/embed/${nt}?rel=0"
                        title="At være enig i noget (YouTube)"
                        style="position:absolute; inset:0; width:100%; height:100%; border:0;"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowfullscreen
                    ></iframe>
                </div>
                <div id="ss-enig-active-detail" style="padding:0.85rem 1rem;"></div>
            </div>

            <div style="background:rgba(9,14,26,0.9); border:1px solid rgba(148,163,184,0.22); border-radius:16px; padding:0.8rem;">
                <div id="ss-enig-variants-list" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(225px, 1fr)); gap:0.45rem;"></div>
            </div>
        </div>
    `;const yt=Z.querySelector("#ss-enig-yt-iframe"),Ue=Z.querySelector("#ss-enig-active-detail"),xt=Z.querySelector("#ss-enig-variants-list");function Je(r,n){const a=n?`&end=${n}`:"";yt.src=`https://www.youtube.com/embed/${nt}?start=${r}${a}&autoplay=1&rel=0`}function jt(){const r=k[f.role];Ue.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.45rem;">
                <span class="ss-pill-tag" style="background:${r.bg}; color:${r.color}; border:1px solid ${r.border};">
                    ${g(f.role,12)} ${t(r.short,e)}
                </span>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="ss-btn-primary" id="ss-enig-jump-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                        ${m.play(12)} ${t("Klip",e)} (${f.timeLabel})
                    </button>
                    <button type="button" class="ss-btn-secondary" id="ss-enig-tts-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                        ${m.audio(13)} ${t("Lyt",e)}
                    </button>
                </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.65rem; margin-bottom:0.35rem;">
                <div>
                    <div style="font-size:0.98rem; font-weight:900; color:#fde68a;">${f.quoteFromVideo}</div>
                    ${p(f.quoteFromVideo,"st-tr-sent",e)}
                </div>
                <svg width="88" height="34" viewBox="0 0 100 38" style="background:rgba(15,23,42,0.9); border-radius:8px; border:1px solid rgba(148,163,184,0.28); flex-shrink:0;">
                    <path d="${f.curve}" fill="none" stroke="${f.color}" stroke-width="3.2" stroke-linecap="round"/>
                </svg>
            </div>
            <div${o} style="font-size:0.84rem; color:#cbd5e1; line-height:1.45;">
                ${t(f.meaning,e)}
            </div>
        `,Ue.querySelector("#ss-enig-jump-clip").onclick=()=>{Je(f.startSec,f.endSec)},Ue.querySelector("#ss-enig-tts-clip").onclick=()=>{B(f.ttsSample,.9,1.02)},xt.innerHTML=at.map(n=>{const a=n.id===f.id;return`
                <button type="button" data-enig-vid="${n.id}" style="text-align:left; padding:0.5rem 0.68rem; border-radius:11px; background:${a?"rgba(6,182,212,0.2)":"rgba(15,23,42,0.85)"}; border:1.5px solid ${a?"#22d3ee":n.color}; color:#ffffff; cursor:pointer; display:flex; flex-direction:column; gap:0.2rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:0.35rem;">
                        <span style="font-size:0.83rem; font-weight:900; color:#ffffff;">${n.label}</span>
                        <span style="font-size:0.69rem; font-weight:900; padding:0.1rem 0.4rem; border-radius:999px; background:rgba(6,182,212,0.18); color:#67e8f9; display:inline-flex; align-items:center; gap:0.22rem;">${g("lytter",11)} ${n.timeLabel}</span>
                    </div>
                    <div${o} style="font-size:0.73rem; color:#94a3b8; font-weight:700;">${t(n.matchTag,e)}</div>
                </button>
            `}).join(""),xt.querySelectorAll("[data-enig-vid]").forEach(n=>{n.onclick=()=>{const a=at.find(l=>l.id===n.dataset.enigVid);a&&(f=a,jt(),Je(a.startSec,a.endSec))}})}Z.querySelector("#ss-enig-play-start").onclick=()=>{Je(0,null)},jt(),Qe.appendChild(Z);const q=document.createElement("div");q.className="ss-card";function $e(){const r=qt;j>=r.length&&(j=0);const n=r[j],a=k[n.role||"lytter"];q.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.7rem;">
                <div>
                    <h3${o} style="margin:0; font-size:1.08rem; font-weight:900;">${t("Øvelser: Giv opbakning",e)}</h3>
                    <div style="font-size:0.83rem; color:#94a3b8;">${t("Opgave",e)} ${j+1}/${r.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="ss-btn-secondary" id="ss-enig-prev" ${j===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="ss-btn-secondary" id="ss-enig-next" ${j===r.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div style="background:rgba(9,14,26,0.92); border:1.5px solid ${a.border}; border-radius:15px; padding:0.95rem 1.1rem; margin-bottom:0.9rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.45rem;">
                    <span class="ss-pill-tag" style="background:${a.bg}; color:${a.color}; border:1px solid ${a.border};">
                        ${g(n.role||"lytter",12)} ${t(a.short,e)}
                    </span>
                    <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                        <button type="button" class="ss-btn-primary" id="ss-enig-listen" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">${m.audio(13)} ${t("Lyt",e)}</button>
                        <button type="button" class="ss-btn-secondary" id="ss-enig-watch-clip" style="padding:0.36rem 0.72rem; font-size:0.8rem; display:inline-flex; align-items:center; gap:0.35rem;">
                            ${m.play(12)} ${t("Se klip",e)} (${n.videoTimeLabel})
                        </button>
                    </div>
                </div>
                <div${o} style="font-size:1rem; font-weight:900; color:#fde68a; margin-bottom:0.25rem;">${t(n.title,e)}</div>
                <div${o} style="font-size:0.93rem; color:#e2e8f0; line-height:1.45;">${t(n.situation,e)}</div>
            </div>

            <div class="ss-two-cols">
                ${n.variants.map((i,s)=>{let d="";return H!==null&&(s===n.correctIdx?d="correct":s===H&&(d="wrong")),`
                        <button type="button" class="ss-option-btn ${d}" data-enig-opt="${s}" style="flex-direction:column; align-items:flex-start;">
                            <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:0.5rem;">
                                <span${o} style="font-size:0.94rem; font-weight:900; color:#ffffff;">${t(i.label,e)}</span>
                                <svg width="88" height="34" viewBox="0 0 100 38" style="background:rgba(15,23,42,0.85); border-radius:8px; border:1px solid rgba(148,163,184,0.25); flex-shrink:0;">
                                    <path d="${i.curve}" fill="none" stroke="${i.color}" stroke-width="3.2" stroke-linecap="round"/>
                                </svg>
                            </div>
                            <div${o} style="font-size:0.81rem; color:#cbd5e1; font-weight:600;">${t(i.meaning,e)}</div>
                        </button>
                    `}).join("")}
            </div>

            ${H!==null?`
                <div class="ss-feedback ${H===n.correctIdx?"ok":"err"}"${o}>
                    <div>${H===n.correctIdx?`✓ ${t("Rigtigt!",e)}`:`✗ ${t("Se videoens eksempel:",e)}`} ${t(n.explanation,e)}</div>
                    ${j<r.length-1?`<button type="button" class="ss-btn-secondary" id="ss-enig-adv" style="margin-top:0.55rem;">${t("Næste →",e)}</button>`:""}
                </div>
            `:""}
        `,q.querySelector("#ss-enig-prev").onclick=()=>{j>0&&(j--,H=null,$e())},q.querySelector("#ss-enig-next").onclick=()=>{j<r.length-1&&(j++,H=null,$e())},q.querySelector("#ss-enig-listen").onclick=()=>{B(n.ttsSample,.9,1.02)},q.querySelector("#ss-enig-watch-clip").onclick=()=>{Je(n.videoStart,n.videoEnd),yt.scrollIntoView({behavior:"smooth",block:"center"})},q.querySelectorAll("[data-enig-opt]").forEach(i=>{i.onclick=()=>{H=Number(i.dataset.enigOpt),$e()}});const l=q.querySelector("#ss-enig-adv");l&&(l.onclick=()=>{j++,H=null,$e()})}$e(),Qe.appendChild(q),S.appendChild(Qe);const $t=J("tab_live");let we=0,ge=0,$=null;const Se=[],F=document.createElement("div");F.className="ss-card";function me(){const r=it[we],n=r.turns[ge],a=n?k[n.targetRole]:null;F.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                <h3${o} style="margin:0; font-size:1.1rem; font-weight:900;">${t("Hold samtalen i live",e)}</h3>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                    ${it.map((d,h)=>`
                        <button type="button" class="ss-filter-btn ${h===we?"active":""}" data-sim-pick="${h}">
                            ${t(d.title,e)}
                        </button>
                    `).join("")}
                </div>
            </div>

            <div${o} style="font-size:0.88rem; color:#cbd5e1; background:rgba(15,23,42,0.85); border:1px solid rgba(148,163,184,0.22); border-radius:12px; padding:0.65rem 0.95rem; margin-bottom:0.9rem;">
                ${t(r.scene,e)}
            </div>

            <div style="display:flex; flex-direction:column; gap:0.55rem; margin-bottom:0.95rem;">
                ${Se.map(d=>`
                    <div style="background:rgba(30,41,59,0.75); border-radius:12px; padding:0.6rem 0.9rem; font-size:0.88rem; color:#cbd5e1;">
                        <div>${d.partnerLine}</div>
                        ${p(d.partnerLine,"st-tr",e)}
                    </div>
                    <div style="align-self:flex-end; background:rgba(34,197,94,0.18); border:1px solid rgba(74,222,128,0.45); border-radius:12px; padding:0.55rem 0.9rem; font-size:0.88rem; color:#bbf7d0; font-weight:800;">
                        <div>${t("Dig:",e)} "${d.userReply}" ✓</div>
                        ${p(d.userReply,"st-tr",e)}
                    </div>
                `).join("")}
            </div>

            ${n?`
                <div style="background:rgba(9,14,26,0.94); border-left:4px solid ${a.color}; border-radius:14px; padding:0.95rem 1.1rem; margin-bottom:0.9rem;">
                    <div style="margin-bottom:0.5rem;">
                        <div style="font-size:1rem; color:#ffffff; font-weight:800;">${n.partnerLine}</div>
                        ${p(n.partnerLine,"st-tr-sent",e)}
                    </div>
                    <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                        <span class="ss-pill-tag" style="background:${a.bg}; color:${a.color}; border:1px solid ${a.border};">
                            ${g(n.targetRole,12)} ${t(a.short,e)}
                        </span>
                        <span${o} style="font-size:0.86rem; color:#fde68a; font-weight:700;">${t(n.instruction,e)}</span>
                    </div>
                </div>

                <div style="display:flex; flex-direction:column; gap:0.5rem;">
                    ${n.options.map((d,h)=>{let Ge="";return $!==null&&(d.ok?Ge="correct":h===$&&(Ge="wrong")),`
                            <button type="button" class="ss-option-btn ${Ge}" data-sim-opt="${h}" style="flex-direction:column; align-items:flex-start; gap:0.12rem;">
                                <span>"${d.text}"</span>
                                ${p(d.text,"st-tr-opt",e)}
                            </button>
                        `}).join("")}
                </div>

                ${$!==null?`
                    <div class="ss-feedback ${n.options[$].ok?"ok":"err"}"${o}>
                        <div>${t(n.options[$].feedback,e)}</div>
                        ${n.options[$].ok?`
                            <button type="button" class="ss-btn-primary" id="ss-sim-continue" style="margin-top:0.55rem;">
                                ${ge<r.turns.length-1?t("Fortsæt →",e):t("Afslut",e)}
                            </button>
                        `:""}
                    </div>
                `:""}
            `:`
                <div class="ss-feedback ok"${o}>
                    <div style="font-size:1rem; margin-bottom:0.45rem;">✓ ${t("Flot! Du gennemførte samtalen med",e)} ${t(r.partner,e)}.</div>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                        <button type="button" class="ss-btn-secondary" id="ss-sim-restart">${t("Prøv igen",e)}</button>
                        ${we<it.length-1?`<button type="button" class="ss-btn-primary" id="ss-sim-next-scene">${t("Næste samtale →",e)}</button>`:""}
                    </div>
                </div>
            `}
        `,F.querySelectorAll("[data-sim-pick]").forEach(d=>{d.onclick=()=>{we=Number(d.dataset.simPick),ge=0,$=null,Se.length=0,me()}}),F.querySelectorAll("[data-sim-opt]").forEach(d=>{d.onclick=()=>{$=Number(d.dataset.simOpt),me()}});const l=F.querySelector("#ss-sim-continue");l&&(l.onclick=()=>{const d=n.options[$];Se.push({partnerLine:n.partnerLine,userReply:d.text}),ge++,$=null,me()});const i=F.querySelector("#ss-sim-restart");i&&(i.onclick=()=>{ge=0,$=null,Se.length=0,me()});const s=F.querySelector("#ss-sim-next-scene");s&&(s.onclick=()=>{we++,ge=0,$=null,Se.length=0,me()})}me(),$t.appendChild(F),S.appendChild($t);const wt=J("tab_robot");let A=0,P=null,O=null;const C=document.createElement("div");C.className="ss-card";function ke(){const r=Le[A],n=P===r.slot1Answer&&O===r.slot2Answer,a=r.slotsText.replace("[1]",`<strong style="padding:0.15rem 0.5rem; border-radius:6px; background:${P===r.slot1Answer?"rgba(34,197,94,0.28)":"rgba(245,158,11,0.25)"}; color:#fde68a;">${P||"[ 1 ]"}</strong>`).replace("[2]",`<strong style="padding:0.15rem 0.5rem; border-radius:6px; background:${O===r.slot2Answer?"rgba(34,197,94,0.28)":"rgba(6,182,212,0.25)"}; color:#67e8f9;">${O||"[ 2 ]"}</strong>`);C.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                <div>
                    <h3${o} style="margin:0; font-size:1.1rem; font-weight:900;">${t("Fra robot-dansk til levende dansk",e)}</h3>
                    <div${o} style="font-size:0.84rem; color:#94a3b8;">${t("Dialog",e)} ${A+1}/${Le.length}: ${t(r.title,e)}</div>
                </div>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="ss-btn-secondary" id="ss-rob-prev" ${A===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="ss-btn-secondary" id="ss-rob-next" ${A===Le.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div style="background:rgba(239,68,68,0.12); border:1px solid rgba(248,113,113,0.35); border-radius:12px; padding:0.7rem 0.95rem; margin-bottom:0.7rem; color:#fecaca; font-size:0.93rem;">
                <div>${r.robotText}</div>
                ${p(r.robotText,"st-tr",e)}
            </div>

            <div style="background:rgba(34,197,94,0.12); border:1.5px solid rgba(74,222,128,0.45); border-radius:14px; padding:0.9rem 1.05rem; margin-bottom:0.95rem; color:#ffffff; font-size:1.03rem; line-height:1.55;">
                <div>${a}</div>
                ${p(r.slotsText,"st-tr-sent",e)}
            </div>

            <div class="ss-two-cols">
                <div style="background:rgba(9,14,26,0.85); border:1px solid rgba(148,163,184,0.25); border-radius:14px; padding:0.85rem;">
                    <div style="font-size:0.8rem; font-weight:900; color:#fde68a; text-transform:uppercase; margin-bottom:0.45rem;">${t("Plads [ 1 ]",e)}</div>
                    <div style="display:flex; flex-direction:column; gap:0.4rem;">
                        ${r.slot1Options.map(i=>`
                            <button type="button" class="ss-option-btn ${P===i?i===r.slot1Answer?"correct":"wrong":""}" data-rob-s1="${i}">
                                <span>${i}</span>
                            </button>
                        `).join("")}
                    </div>
                </div>
                <div style="background:rgba(9,14,26,0.85); border:1px solid rgba(148,163,184,0.25); border-radius:14px; padding:0.85rem;">
                    <div style="font-size:0.8rem; font-weight:900; color:#67e8f9; text-transform:uppercase; margin-bottom:0.45rem;">${t("Plads [ 2 ]",e)}</div>
                    <div style="display:flex; flex-direction:column; gap:0.4rem;">
                        ${r.slot2Options.map(i=>`
                            <button type="button" class="ss-option-btn ${O===i?i===r.slot2Answer?"correct":"wrong":""}" data-rob-s2="${i}">
                                <span>${i}</span>
                            </button>
                        `).join("")}
                    </div>
                </div>
            </div>

            ${n?`
                <div class="ss-feedback ok"${o}>
                    <div>✓ ${t(r.explanation,e)}</div>
                    ${A<Le.length-1?`<button type="button" class="ss-btn-secondary" id="ss-rob-adv" style="margin-top:0.55rem;">${t("Næste →",e)}</button>`:""}
                </div>
            `:""}
        `,C.querySelector("#ss-rob-prev").onclick=()=>{A>0&&(A--,P=null,O=null,ke())},C.querySelector("#ss-rob-next").onclick=()=>{A<Le.length-1&&(A++,P=null,O=null,ke())},C.querySelectorAll("[data-rob-s1]").forEach(i=>{i.onclick=()=>{P=i.dataset.robS1,ke()}}),C.querySelectorAll("[data-rob-s2]").forEach(i=>{i.onclick=()=>{O=i.dataset.robS2,ke()}});const l=C.querySelector("#ss-rob-adv");l&&(l.onclick=()=>{A++,P=null,O=null,ke()})}ke(),wt.appendChild(C),S.appendChild(wt);const St=J("tab_detektiv");let R=0,ce="",pe=!1,ue=!1;const Nt=new Set,Q=document.createElement("div");Q.className="ss-card";function Ne(){const r=Te[R],a=Object.fromEntries(be.map(i=>[i.id,i]))[r.answerId];Q.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <div>
                    <h3${o} style="margin:0; font-size:1.1rem; font-weight:900;">${t("Samtale-detektiven",e)}</h3>
                    <div style="font-size:0.83rem; color:#94a3b8;">${t("Mission",e)} ${R+1}/${Te.length} • ${t("Løst:",e)} ${Nt.size}/${Te.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                    <button type="button" class="ss-btn-secondary" id="ss-det-hint">${ue?t("Skjul spor",e):t("Vis spor",e)}</button>
                    <button type="button" class="ss-btn-secondary" id="ss-det-prev" ${R===0?"disabled":""}>${t("← Forrige",e)}</button>
                    <button type="button" class="ss-btn-secondary" id="ss-det-next" ${R===Te.length-1?"disabled":""}>${t("Næste →",e)}</button>
                </div>
            </div>

            <div${o} style="background:rgba(56,189,248,0.12); border:1.5px solid #38bdf8; border-radius:14px; padding:0.85rem 1.05rem; margin-bottom:0.8rem;">
                <div style="font-size:0.98rem; font-weight:900; color:#ffffff;">${t(r.prompt,e)}</div>
                ${ue?`<div style="font-size:0.83rem; color:#bae6fd; margin-top:0.35rem;">${t("Spor:",e)} ${t(r.hint,e)}</div>`:""}
            </div>

            ${ce?`<div class="ss-feedback ${pe?"ok":"err"}"${o} style="margin-top:0; margin-bottom:0.8rem;">${ce}</div>`:""}

            <div class="ss-stage-wrap">
                <div class="ss-stage-inner">
                    <img src="assets/samtale_smaaord_vrimmel.jpg" alt="Samtale-detektiv vrimlebillede" class="ss-stage-img" />
                    <div id="ss-det-pins"></div>
                </div>
            </div>
        `;const l=Q.querySelector("#ss-det-pins");Lt(Q.querySelector(".ss-stage-wrap"),l,{lang:e}),be.forEach(i=>{const s=document.createElement("button");s.type="button";const d=pe&&i.id===r.answerId;s.className=`ss-pegefelt role-${i.role} ${i.pointerDir==="up"?"dir-up":""} ${d?"active show-mobile-label":"compact-mode"}`,s.style.left=`${i.x}%`,s.style.top=`${i.y}%`,s.innerHTML=d?`<span class="ss-pegefelt-num">${i.num}</span>${g(i.role,12)}<span class="ss-pegefelt-label">${i.shortLabel}</span>`:`${g(i.role,12)}<span>${i.num}</span>`,s.onclick=()=>{i.id===r.answerId?(pe=!0,Nt.add(R),ce=`✓ ${t("Fundet!",e)} #${a.num} "${a.word}" (${t(k[a.role].label,e)}): ${t(a.turnAction,e)}`,B(a.ttsText,a.ttsRate,a.ttsPitch)):(pe=!1,ce=`✗ ${t("Det var",e)} #${i.num} "${i.word}". ${t("Prøv igen.",e)}`),Ne()},l.appendChild(s)}),Q.querySelector("#ss-det-hint").onclick=()=>{ue=!ue,Ne()},Q.querySelector("#ss-det-prev").onclick=()=>{R>0&&(R--,ce="",pe=!1,ue=!1,Ne())},Q.querySelector("#ss-det-next").onclick=()=>{R<Te.length-1&&(R++,ce="",pe=!1,ue=!1,Ne())}}Ne(),St.appendChild(Q),S.appendChild(St),w.appendChild(re)}export{Bt as renderSamtaleSmaaordView};
