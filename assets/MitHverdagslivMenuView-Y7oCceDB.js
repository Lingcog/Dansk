import{h as N,g as Yt,G as Tn,H as X,I as Zr,V as Tr,J as En,K as u,L as k,M as vn,N as qt,O as Mn,P as q,Q as Xr}from"./translations-bundle-YTSO-kTR.js";import{s as Dt}from"./shuffle-X2-kEKJo.js";import{A as jt,s as it,a as hn}from"./arbejdeMonoIcons-BauLUdqE.js";import{c as yn}from"./aiPromptHelper-D7heduBX.js";import{p as xr,b as en}from"./index-Dxd-nDON.js";import{s as ir}from"./samtaleIcons-CYp9sdGj.js";import{SKRIVEHJAELP_SYSTEM_PROMPT as tn}from"./SkrivehjaelpView-nG_U3UQX.js";import{e as xn,g as wn,b as Dr,O as Rt,r as $n,c as Xt,a as _n,s as jn,d as Ur}from"./ordstillingColorCodes-CcMFyIZi.js";function qn(C,H,D={}){C.innerHTML="";const e=document.createElement("div");e.className="view-container bilvaerksted-view";const m=document.createElement("div");m.className="top-bar",m.style.cssText="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem;";const w=document.createElement("button");w.className="back-btn",w.innerHTML=N("arbejde_back_to_hub","← Tilbage til Arbejde"),w.onclick=()=>H("mit_hverdagsliv_arbejde"),m.appendChild(w);const ue=document.createElement("div");ue.style.cssText="display: flex; gap: 0.5rem; align-items: center;",ue.innerHTML=`
        <span style="background: rgba(56, 189, 248, 0.2); border: 1px solid #38bdf8; color: #38bdf8; padding: 0.45rem 0.9rem; border-radius: 10px; font-weight: 800; font-size: 0.85rem;">🔧 ${N("arbejde_bilvaerksted_title","På bilværkstedet")} ${N("arbejde_active_label","(Aktiv)")}</span>
        <button id="switch-to-koekken-btn" style="background: rgba(249, 115, 22, 0.15); border: 1px solid rgba(249, 115, 22, 0.45); color: #fb923c; padding: 0.45rem 0.9rem; border-radius: 10px; font-weight: 800; font-size: 0.85rem; cursor: pointer;">${N("arbejde_switch_to_koekken","👩‍🍳 Skift til Køkkenassistent ➔")}</button>
    `,ue.querySelector("#switch-to-koekken-btn").onclick=()=>H("mit_hverdagsliv_arbejde_koekken"),m.appendChild(ue),e.appendChild(m);function j(r){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const i=new SpeechSynthesisUtterance(r);i.lang="da-DK",i.rate=.9,window.speechSynthesis.speak(i)}const P=[{id:"mekaniker",num:1,word:"en mekaniker",clean:"mekaniker",wordClass:"substantiv",gender:"en",forms:"Bestemt: mekanikeren | Flertal: mekanikere",x:40,y:48,icon:"👨‍🔧",isCore:!1,definition:"En fagperson på et bilværksted, som undersøger, servicerer og reparerer biler.",fixedTerms:"at køre bilen til mekanikeren • en udlært automekaniker • en dygtig mekaniker",sentence:"Mekanikeren står under bilen og tjekker undervognen med sin lampe."},{id:"autovaerksted",num:2,word:"et autoværksted",clean:"autoværksted",wordClass:"substantiv",gender:"et",forms:"Bestemt: autoværkstedet | Flertal: autoværksteder",x:48,y:7,icon:"🏢",isCore:!1,definition:"Et værksted med lift og specialværktøj, hvor biler bliver repareret og serviceret.",fixedTerms:"bilen er på værksted • at bestille tid på et autoværksted",sentence:"Der er travlt på det lokale autoværksted i dag."},{id:"bil",num:3,word:"en bil",clean:"bil",wordClass:"substantiv",gender:"en",forms:"Bestemt: bilen | Flertal: biler",x:35,y:20,icon:"🚗",isCore:!0,definition:"Køretøj med motor og fire hjul (kerneord fra Lær nye ord).",fixedTerms:"at indlevere bilen • en lånebil • bilen skal til serviceeftersyn",sentence:"Den blå bil hænger højt oppe på liften."},{id:"autolift",num:4,word:"en autolift",clean:"autolift",wordClass:"substantiv",gender:"en",forms:"Bestemt: autoliften | Flertal: autolifte",x:23.5,y:42,icon:"🏗️",isCore:!1,definition:"Hydraulisk løfteapparat på værkstedet, der løfter hele bilen op i luften.",fixedTerms:"at køre bilen på liften • at hæve og sænke autoliften",sentence:"Autoliften løfter bilen, så mekanikeren kan se ind under bunden."},{id:"motor",num:5,word:"en motor",clean:"motor",wordClass:"substantiv",gender:"en",forms:"Bestemt: motoren | Flertal: motorer",x:63,y:72,icon:"⚙️",isCore:!0,definition:"Maskinen under motorhjelmen, der får bilen til at køre.",fixedTerms:"at åbne motorhjelmen • motoren hakker • motorlampen lyser",sentence:"Mekanikeren kigger ned i bilens åbne motor."},{id:"daek",num:6,word:"et dæk",clean:"dæk",wordClass:"substantiv",gender:"et",forms:"Bestemt: dækket | Flertal: dæk",x:10,y:23,icon:"🛞",isCore:!1,definition:"Den sorte gummiring omkring bilens hjul, der rører ved vejen.",fixedTerms:"sommerdæk og vinterdæk • dæktryk • lovpligtigt dækmønster",sentence:"På reolen til venstre står der både sommerdæk og vinterdæk."},{id:"bremse",num:7,word:"en bremse",clean:"bremse",wordClass:"substantiv",gender:"en",forms:"Bestemt: bremsen | Flertal: bremser",x:55,y:21,icon:"🛑",isCore:!1,definition:"Den vigtige sikkerhedsdel ved hjulene, der får bilen til at sætte farten ned og standse.",fixedTerms:"bremseklodser og bremseskiver • bremserne hyler • håndbremse",sentence:"Hvis bremserne piber, når du træder på pedalen, bør bremseklodserne skiftes."},{id:"batteri",num:8,word:"et batteri",clean:"batteri",wordClass:"substantiv",gender:"et",forms:"Bestemt: batteriet | Flertal: batterier",x:68,y:74,icon:"🔋",isCore:!1,definition:"Strømkilde under motorhjelmen, der giver strøm til at starte bilen og tænde lyset.",fixedTerms:"at oplade batteriet • startkabler • et fladt bilbatteri",sentence:"I hård frost kan et gammelt batteri miste strømmen."},{id:"motorolie",num:9,word:"en motorolie",clean:"motorolie",wordClass:"substantiv",gender:"en",forms:"Bestemt: motorolien | Flertal: motorolier",x:59,y:63,icon:"🛢️",isCore:!1,definition:"Smørevæske i dunken, der beskytter motorens bevægelige dele mod varme og slitage.",fixedTerms:"at måle oliestanden med oliepinden • olieskift og nyt oliefilter",sentence:"Mekanikeren hælder frisk motorolie fra den gule dunk ned i motoren."},{id:"udstoedning",num:10,word:"en udstødning",clean:"udstødning",wordClass:"substantiv",gender:"en",forms:"Bestemt: udstødningen | Flertal: udstødninger",x:35,y:33,icon:"💨",isCore:!1,definition:"Rørsystemet under bilens bund, som leder røggasser væk og dæmper motorlarmen.",fixedTerms:"et hul i udstødningen • en rusten lydpotte • udstødningsrør",sentence:"Under den blå bil kan man tydeligt se udstødningen og lydpotten."},{id:"forrude",num:11,word:"en forrude",clean:"forrude",wordClass:"substantiv",gender:"en",forms:"Bestemt: forruden | Flertal: forruder",x:75,y:56,icon:"🪟",isCore:!1,definition:"Det store glasvindue forrest på bilen, som føreren kigger ud igennem.",fixedTerms:"et stenslag i forruden • en revnet forrude • vinduesviskere og sprinklervæske",sentence:"En lille sten på motorvejen har lavet et stenslag i forruden."},{id:"vaerktoej",num:12,word:"et værktøj",clean:"værktøj",wordClass:"substantiv",gender:"et",forms:"Bestemt: værktøjet | Flertal: værktøjer",x:32,y:84,icon:"🧰",isCore:!0,definition:"Redskaber i den røde værktøjsvogn, som bruges til reparationer.",fixedTerms:"en rullende værktøjsvogn • håndværktøj og trykluftværktøj",sentence:"Alt værktøjet ligger klar i den røde værktøjsvogn på hjul."},{id:"skruenoegle",num:13,word:"en skruenøgle",clean:"skruenøgle",wordClass:"substantiv",gender:"en",forms:"Bestemt: skruenøglen | Flertal: skruenøgler",x:40.5,y:56.5,icon:"🔧",isCore:!1,definition:"Stålredskab til at løsne eller spænde møtrikker og bolte på bilen.",fixedTerms:"en fastnøgle • en momentnøgle • at løsne en rusten møtrik",sentence:"Mekanikeren holder en skruenøgle i hånden under liften."},{id:"donkraft",num:14,word:"en donkraft",clean:"donkraft",wordClass:"substantiv",gender:"en",forms:"Bestemt: donkraften | Flertal: donkrafte",x:24,y:93,icon:"⚙️",isCore:!1,definition:"Lavt løfteredskab på hjul, man skubber ind under bilen for at løfte ét hjul ad gangen.",fixedTerms:"at pumpe donkraften op • løftepunkt under bilens panel",sentence:"Den blå donkraft står på gulvet lige ved siden af lærlingen."},{id:"reservedel",num:15,word:"en reservedel",clean:"reservedel",wordClass:"substantiv",gender:"en",forms:"Bestemt: reservedelen | Flertal: reservedele",x:69,y:21,icon:"📦",isCore:!1,definition:"En ny bil-del fra lagerreolen, som sættes ind i stedet for en slidt eller defekt del.",fixedTerms:"originale reservedele • at bestille en reservedel hjem",sentence:"På reolen bagved står der nye reservedele som oliefiltre, slanger og remme."},{id:"regning",num:16,word:"en regning",clean:"regning",wordClass:"substantiv",gender:"en",forms:"Bestemt: regningen | Flertal: regninger",x:88,y:83,icon:"🧾",isCore:!0,definition:"Dokument på disken, der viser prisen for arbejdstimer, reservedele og moms.",fixedTerms:"et uforpligtende pristilbud • arbejdsløn inkl. moms • at betale regningen",sentence:"Ved skranken gennemgår medarbejderen regningen med kunden."},{id:"reparere",num:17,word:"at reparere",clean:"reparerer",wordClass:"verbum",forms:"Nutid: reparerer | Datid: reparerede | Førnutid: har repareret",x:33,y:41,icon:"🛠️",isCore:!1,definition:"At sætte noget i stand, som er gået i stykker, så det fungerer igen.",fixedTerms:"at reparere en skade • at reparere et stenslag • kan det betale sig at reparere?",sentence:"Mekanikeren reparerer den utætte udstødning under bilen."},{id:"skifte",num:18,word:"at skifte",clean:"skifter",wordClass:"verbum",forms:"Nutid: skifter | Datid: skiftede | Førnutid: har skiftet",x:4,y:84,icon:"🔄",isCore:!0,definition:"At fjerne en gammel eller slidt del og sætte en ny del på plads.",fixedTerms:"at skifte fra sommerdæk til vinterdæk • at skifte olie • at skifte en pære",sentence:"Lærlingen skifter dækkene på den røde bil."},{id:"tjekke",num:19,word:"at tjekke",clean:"tjekker",wordClass:"verbum",forms:"Nutid: tjekker | Datid: tjekkede | Førnutid: har tjekket",x:36.5,y:39,icon:"🔎",isCore:!0,definition:"At kontrollere og efterse grundigt, om alt på bilen er sikkert og i orden.",fixedTerms:"at tjekke dæktryk • at tjekke oliestanden • et 30-punkts sikkerhedstjek",sentence:"Mekanikeren lyser med lampen for at tjekke bremser og rør under bilen."},{id:"loefte",num:20,word:"at løfte",clean:"løfter",wordClass:"verbum",forms:"Nutid: løfter | Datid: løftede | Førnutid: har løftet",x:48,y:35,icon:"⬆️",isCore:!0,definition:"At hæve noget tungt op fra gulvet ved hjælp af en autolift eller donkraft.",fixedTerms:"at løfte bilen på liften • pas på ryggen, når du løfter tunge dæk",sentence:"De gule bærearme på autoliften løfter bilen sikkert op."},{id:"spaende",num:21,word:"at spænde",clean:"spænder",wordClass:"verbum",forms:"Nutid: spænder | Datid: spændte | Førnutid: har spændt",x:15,y:77,icon:"🔩",isCore:!1,definition:"At stramme hjulbolte og møtrikker godt fast med det rigtige tryk.",fixedTerms:"at efterspænde hjulboltene efter 100 km • at spænde med hjulnøgle",sentence:"Lærlingen spænder hjulboltene fast på den røde bils baghjul."},{id:"paafylde",num:22,word:"at påfylde",clean:"påfylder",wordClass:"verbum",forms:"Nutid: påfylder | Datid: påfyldte | Førnutid: har påfyldt",x:62.5,y:66,icon:"🫗",isCore:!1,definition:"At hælde ny væske (olie, kølervæske eller sprinklervæske) på bilens beholdere.",fixedTerms:"at påfylde frisk motorolie • at efterfylde blå sprinklervæske",sentence:"Mekanikeren i blåt arbejdstøj påfylder ny olie direkte i motoren."},{id:"fejlsoege",num:23,word:"at fejlsøge",clean:"fejlsøger",wordClass:"verbum",forms:"Nutid: fejlsøger | Datid: fejlsøgte | Førnutid: har fejlsøgt",x:45.5,y:74,icon:"💻",isCore:!1,definition:"At tilslutte en diagnosetester for at finde ud af, hvorfor en advarselslampe lyser.",fixedTerms:"elektronisk fejlsøgning • at udlæse fejlkoder på bilens computer",sentence:"På rullebordet ligger diagnosetesteren klar til at fejlsøge bilen."},{id:"syne",num:24,word:"at syne",clean:"syner",wordClass:"verbum",forms:"Nutid: syner | Datid: synede | Førnutid: har synet",x:84,y:66,icon:"📋",isCore:!1,definition:"At foretage den lovpligtige kontrol af, om bilen er sikker at køre i.",fixedTerms:"periodisk bilsyn • bilen gik glat gennem syn • klargøring til syn",sentence:"Værkstedet klargør og tjekker hele bilen, før den skal synes."},{id:"slidt",num:25,word:"slidt",clean:"slidt",wordClass:"adjektiv",forms:"En-ord: slidt | Et-ord: slidt | Bestemt/Flertal: slidte",x:43,y:34,icon:"⚠️",isCore:!1,definition:"Brugt så længe, at materialet er blevet tyndt og trænger til udskiftning.",fixedTerms:"slidte bremseklodser • et slidt dækmønster • sliddele på bilen",sentence:"Bremseskiverne og dækkene kontrolleres for, om de er slidte."},{id:"flad",num:26,word:"flad",clean:"flad",wordClass:"adjektiv",forms:"En-ord: flad | Et-ord: fladt | Bestemt/Flertal: flade",x:12,y:83,icon:"🛞",isCore:!0,definition:"Et dæk der har tabt luften (punkteret), eller et batteri der er løbet tør for strøm.",fixedTerms:"et fladt dæk • et fladt batteri • dækket er helt fladt",sentence:"Kunden kom ind med et fladt dæk, som lærlingen nu har skiftet."},{id:"defekt",num:27,word:"defekt",clean:"defekt",wordClass:"adjektiv",forms:"En-ord: defekt | Et-ord: defekt | Bestemt/Flertal: defekte",x:59,y:74,icon:"🚨",isCore:!1,definition:"I stykker; en teknisk del på bilen som ikke længere virker.",fixedTerms:"en defekt pære • en defekt føler i motoren • udskiftning af defekte dele",sentence:"En defekt del i motoren eller en revnet forrude skal udbedres på værkstedet."},{id:"koereklar",num:28,word:"køreklar",clean:"køreklar",wordClass:"adjektiv",forms:"En-ord: køreklar | Et-ord: køreklart | Bestemt/Flertal: køreklare",x:89,y:35,icon:"✅",isCore:!1,definition:"Færdigrepareret, sikker og helt klar til at køre ud på vejen igen.",fixedTerms:"bilen er synet og køreklar • vi ringer, når bilen er køreklar",sentence:"Ude foran porten holder den grønne bil helt køreklar efter eftersynet."},{id:"grundigt",num:29,word:"grundigt",clean:"grundigt",wordClass:"adverbium",forms:'Mådesadverbium (-t form af adjektivet "grundig")',x:40,y:66,icon:"🔍",isCore:!1,definition:"På en meget omhyggelig og nøjagtig måde, hvor alle detaljer bliver tjekket.",fixedTerms:"at undersøge bilen grundigt • at rense bremserne grundigt",sentence:"Mekanikeren gennemgår undervognen grundigt med sin arbejdslampe."},{id:"forsigtigt",num:30,word:"forsigtigt",clean:"forsigtigt",wordClass:"adverbium",forms:'Mådesadverbium (-t form af adjektivet "forsigtig")',x:53,y:58,icon:"🧤",isCore:!0,definition:"Roligt og med stor omtanke, så man ikke spilder olie eller laver skader.",fixedTerms:"at sænke liften forsigtigt • at hælde olie på forsigtigt",sentence:"Han hælder olien forsigtigt ned i motoren uden at spilde."},{id:"hurtigt",num:31,word:"hurtigt",clean:"hurtigt",wordClass:"adverbium",forms:'Mådesadverbium (-t form af adjektivet "hurtig" – kerneord)',x:18,y:63,icon:"⚡",isCore:!0,definition:"På kort tid og med høj arbejdshastighed.",fixedTerms:"at klare et hjulskift hurtigt • vi finder fejlen hurtigt",sentence:"Den unge lærling arbejder hurtigt og effektivt med hjulskiftet."},{id:"heldigvis",num:32,word:"heldigvis",clean:"heldigvis",wordClass:"adverbium",forms:"Holdningsadverbium (udtrykker lettelse – kerneord)",x:92,y:73,icon:"🍀",isCore:!0,definition:"Viser talerens lettelse over, at problemet ikke var så slemt eller dyrt som frygtet.",fixedTerms:"det er heldigvis kun en sikring • garantien dækker heldigvis",sentence:"Kunden smiler ved skranken, for regningen blev heldigvis ikke dyr!"}],re={substantiv:{label:"🟢 Substantiv",short:"Substantiv",color:"#22c55e",bg:"rgba(34, 197, 94, 0.18)"},verbum:{label:"🔴 Verbum",short:"Verbum",color:"#ef4444",bg:"rgba(239, 68, 68, 0.18)"},adjektiv:{label:"🟠 Adjektiv",short:"Adjektiv",color:"#f97316",bg:"rgba(249, 115, 22, 0.18)"},adverbium:{label:"🔵 Adverbium",short:"Adverbium",color:"#38bdf8",bg:"rgba(56, 189, 248, 0.18)"}},ne=[{code:"en",label:"🇬🇧 English (Engelsk)"},{code:"de",label:"🇩🇪 Deutsch (Tysk)"},{code:"es",label:"🇪🇸 Español (Spansk)"},{code:"pt",label:"🇵🇹 Português (Portugisisk)"},{code:"tr",label:"🇹🇷 Türkçe (Tyrkisk)"},{code:"ar",label:"🇸🇦 العربية (Arabisk)"},{code:"fa",label:"🇮🇷 فارسی (Farsi)"},{code:"ku",label:"☀️ Kurdî (Kurdisk)"},{code:"ur",label:"🇵🇰 اردو (Urdu)"},{code:"ru",label:"🇷🇺 Русский (Russisk)"},{code:"uk",label:"🇺🇦 Українська (Ukrainsk)"},{code:"zh",label:"🇨🇳 中文 (Kinesisk)"},{code:"vi",label:"🇻🇳 Tiếng Việt (Vietnamesisk)"},{code:"th",label:"🇹🇭 ไทย (Thai)"},{code:"ne",label:"🇳🇵 नेपाली (Nepalesisk)"},{code:"ps",label:"🇦🇫 پښتو (Pashto)"},{code:"sq",label:"🇦🇱 Shqip (Albansk)"}];function Te(){const r=Yt?Yt():"da";return r&&r!=="da"?r:localStorage.getItem("bv_preferred_trans_lang")||"en"}function qe(r){localStorage.setItem("bv_preferred_trans_lang",r)}const He={mekaniker:{en:"a car mechanic",de:"ein Automechaniker / Kfz-Mechatroniker",es:"un mecánico",pt:"um mecânico",tr:"bir oto tamircisi / makinist",ar:"ميكانيكي سيارات",fa:"مکانیک خودرو",ku:"mekanîkê erebeyan",ur:"گاڑیوں کا مکینک",ru:"автомеханик",uk:"автомеханік",zh:"汽车技工 / 机械师",vi:"thợ sửa xe / thợ máy",th:"ช่างซ่อมรถยนต์",ne:"गाडीको मिस्त्री (मेकानिक)",ps:"د موټرو مستري"},laerling:{en:"an apprentice / trainee mechanic",de:"ein Lehrling / Auszubildender",es:"un aprendiz",pt:"um aprendiz",tr:"bir çırak",ar:"متدرب مهني",fa:"کارآموز / شاگرد مکانیک",ku:"şagirt / fêrxwaz",ur:"شاگرد / زیرِ تربیت مکینک",ru:"ученик мастера / стажёр",uk:"учень майстра / стажер",zh:"学徒",vi:"thợ học việc",th:"ช่างฝึกหัด",ne:"प्रशिक्षार्थी (सिकारु)",ps:"شاګرد / زده کوونکی"},autolift:{en:"a car lift / vehicle hoist",de:"eine Hebebühne",es:"un elevador de coches",pt:"um elevador automotivo",tr:"bir araç kaldırma lifti",ar:"رافعة سيارات هيدروليكية",fa:"جک بالابر خودرو",ku:"lîfta erebeyan",ur:"گاڑی اٹھانے والی لفٹ",ru:"автомобильный подъёмник",uk:"автомобільний підйомник",zh:"汽车举升机",vi:"cầu nâng ô tô",th:"ลิฟต์ยกรถ",ne:"गाडी उठाउने लिफ्ट",ps:"د موټر پورته کولو لفټ"},motor:{en:"an engine / motor",de:"ein Motor",es:"un motor",pt:"um motor",tr:"bir motor",ar:"محرك السيارة",fa:"موتور خودرو",ku:"motor",ur:"انجن / موٹر",ru:"двигатель / мотор",uk:"двигун / мотор",zh:"发动机 / 引擎",vi:"động cơ",th:"เครื่องยนต์",ne:"इन्जिन / मोटर",ps:"انجن / موټر"},daek:{en:"a tire / tyre",de:"ein Reifen",es:"un neumático",pt:"um pneu",tr:"bir lastik",ar:"إطار سيارة (كفر)",fa:"لاستیک / تایر",ku:"teker / lastîk",ur:"ٹائر",ru:"шина / покрышка",uk:"шина / покришка",zh:"轮胎",vi:"lốp xe",th:"ยางรถยนต์",ne:"टायर",ps:"ټایر"},bremse:{en:"a brake (brake disc & brake pads)",de:"eine Bremse (Bremsscheibe & Bremsbeläge)",es:"un freno",pt:"um freio / travão",tr:"bir fren (fren balatası)",ar:"فرامل / مكابح",fa:"ترمز (لنت و دیسک ترمز)",ku:"fren",ur:"بریک",ru:"тормоз (тормозные колодки)",uk:"гальмо (гальмівні колодки)",zh:"刹车 / 制动器",vi:"phanh xe / thắng xe",th:"เบรก",ne:"ब्रेक",ps:"بریک"},motorolie:{en:"engine oil / motor oil",de:"Motoröl",es:"aceite de motor",pt:"óleo do motor",tr:"motor yağı",ar:"زيت المحرك",fa:"روغن موتور",ku:"rûnê motorê",ur:"انجن آئل (موٹر آئل)",ru:"моторное масло",uk:"моторне мастило (олива)",zh:"机油 / 发动机油",vi:"dầu nhớt động cơ",th:"น้ำมันเครื่อง",ne:"इन्जिन तेल (मोबिल)",ps:"د انجن تېل (مبلایل)"},vaerktoejskasse:{en:"a toolbox / tool trolley",de:"ein Werkzeugkasten / Werkzeugwagen",es:"una caja de herramientas",pt:"uma caixa de ferramentas",tr:"bir takım çantası",ar:"صندوق أدوات (عدة)",fa:"جعبه ابزار",ku:"qutiya amûran",ur:"اوزاروں کا ڈبہ (ٹول باکس)",ru:"ящик для инструментов",uk:"ящик для інструментів",zh:"工具箱",vi:"hộp đựng dụng cụ",th:"กล่องเครื่องมือ",ne:"औजार बाकस (टुलबक्स)",ps:"د سامانونو بکس"},skruenoegle:{en:"a wrench / spanner",de:"ein Schraubenschlüssel",es:"una llave inglesa",pt:"uma chave inglesa / de boca",tr:"bir ingiliz anahtarı / somun anahtarı",ar:"مفتاح ربط (صواميل)",fa:"آچار",ku:" mifteya بورiyan / açar",ur:"رینچ / پانہ",ru:"гаечный ключ",uk:"гайковий ключ",zh:"扳手",vi:"cờ lê",th:"ประแจ",ne:"रेन्च / पाना",ps:"رنچ / پانه"},donkraft:{en:"a car jack",de:"ein Wagenheber",es:"un gato hidráulico",pt:"um macaco hidráulico",tr:"bir kriko",ar:"رافعة يدوية (عفريتة السيارة)",fa:"جک دستی خودرو",ku:"krîko / ceka erebeyê",ur:"گاڑی اٹھانے والا جیک",ru:"домкрат",uk:"домкрат",zh:"千斤顶",vi:"con đội / kích nâng xe",th:"แม่แรงยกรถ",ne:"ज्याक (गाडी उठाउने औजार)",ps:"جک (د موټر پورته کولو وسیله)"},batteri:{en:"a car battery",de:"eine Autobatterie",es:"una batería de coche",pt:"uma bateria",tr:"bir akü",ar:"بطارية السيارة",fa:"باتری خودرو",ku:"bateriya erebeyê (akû)",ur:"گاڑی کی بیٹری",ru:"аккумулятор",uk:"акумулятор",zh:"汽车电瓶 / 蓄电池",vi:"ắc quy ô tô",th:"แบตเตอรี่รถยนต์",ne:"ब्याट्री",ps:"بطرۍ"},udstoedning:{en:"an exhaust pipe / exhaust system",de:"ein Auspuff",es:"un tubo de escape",pt:"um escapamento / tubo de escape",tr:"bir egzoz",ar:"عادم السيارة (شكمان)",fa:"اگزوز خودرو",ku:"egzoz",ur:"سائلنسر / ایگزاسٹ پائپ",ru:"выхлопная труба / глушитель",uk:"вихлопна труба / глушник",zh:"排气管",vi:"ống xả",th:"ท่อไอเสีย",ne:"साइलेन्सर / धुवाँ निस्कने पाइप",ps:"سلنسر / د لوګي نل"},forrude:{en:"a windshield / windscreen",de:"eine Windschutzscheibe / Frontscheibe",es:"un parabrisas",pt:"um para-brisa",tr:"bir ön cam",ar:"الزجاج الأمامي للسيارة",fa:"شیشه جلو خودرو",ku:"cama pêşiyê",ur:"گاڑی کا اگلا شیشہ (ونڈ سکرین)",ru:"лобовое стекло",uk:"лобове скло",zh:"挡风玻璃",vi:"kính chắn gió trước",th:"กระจกหน้ารถ",ne:"अगाडिको सिसा (विन्डस्क्रिन)",ps:"د موټر مخکینۍ ښیښه"},reservedel:{en:"a spare part / replacement part",de:"ein Ersatzteil",es:"un repuesto / pieza de recambio",pt:"uma peça sobressalente",tr:"bir yedek parça",ar:"قطعة غيار",fa:"قطعه یدکی",ku:"parçeyê yedek",ur:"اضافی پرزہ (اسپیئر پارٹ)",ru:"запчасть (запасная часть)",uk:"запчастина",zh:"备件 / 零配件",vi:"phụ tùng thay thế",th:"อะไหล่รถยนต์",ne:"जगेडा पार्टपुर्जा (स्पेयर पार्ट)",ps:"پرزه (اضافي پرزه)"},pristilbud:{en:"a price quote / cost estimate",de:"ein Preisangebot / Kostenvoranschlag",es:"un presupuesto",pt:"um orçamento",tr:"bir fiyat teklifi",ar:"عرض سعر / تقدير التكلفة",fa:"پیشنهاد قیمت / برآورد هزینه",ku:"pêşniyara bihayê",ur:"قیمت کا تخمینہ (پرائس کوٹیشن)",ru:"ценовое предложение / смета",uk:"цінова пропозиція / кошторис",zh:"报价单 / 估价",vi:"báo giá",th:"ใบเสนอราคา / ประเมินราคา",ne:"मूल्य प्रस्ताव (अनुमानित खर्च)",ps:"د بیې وړاندیز (اټکل)"},regning:{en:"a bill / invoice",de:"eine Rechnung",es:"una factura / cuenta",pt:"uma fatura / conta",tr:"bir fatura / hesap",ar:"فاتورة",fa:"صورت‌حساب / فاکتور",ku:"fatûre / hesab",ur:"بل / رسید",ru:"счёт (фактура)",uk:"рахунок (фактура)",zh:"账单 / 发票",vi:"hóa đơn",th:"ใบเสร็จ / บิลค่าซ่อม",ne:"बिल",ps:"بل / رسید"},reparere:{en:"to repair / to fix",de:"reparieren",es:"reparar / arreglar",pt:"reparar / consertar",tr:"tamir etmek / onarmak",ar:"يُصلح",fa:"تعمیر کردن",ku:"tamîr kirin / çêkirin",ur:"مرمت کرنا",ru:"ремонтировать / чинить",uk:"ремонтувати / лагодити",zh:"修理 / 维修",vi:"sửa chữa",th:"ซ่อมแซม",ne:"मर्मत गर्नु / बनाउनु",ps:"جوړول / ترمیمول"},skifte:{en:"to change / to replace",de:"wechseln / austauschen",es:"cambiar / reemplazar",pt:"trocar / substituir",tr:"değiştirmek",ar:"يُبدّل / يُغيّر",fa:"تعویض کردن",ku:"guherandin",ur:"تبدیل کرنا / بدلنا",ru:"менять / заменять",uk:"міняти / замінювати",zh:"更换",vi:"thay thế",th:"เปลี่ยน (เช่น เปลี่ยนยาง)",ne:"फेर्नु / बदल्नु",ps:"بدلول"},tjekke:{en:"to check / to inspect",de:"prüfen / kontrollieren",es:"revisar / comprobar",pt:"verificar / checar",tr:"kontrol etmek",ar:"يفحص / يتحقق من",fa:"بررسی کردن / چک کردن",ku:"kontrol kirin",ur:"چیک کرنا / معائنہ کرنا",ru:"проверять",uk:"перевіряти",zh:"检查",vi:"kiểm tra",th:"ตรวจสอบ / เช็ก",ne:"जाँच गर्नु (चेक गर्नु)",ps:"چک کول / کتل"},loefte:{en:"to lift / to raise",de:"heben / anheben",es:"levantar / elevar",pt:"levantar / erguer",tr:"kaldırmak",ar:"يرفع",fa:"بلند کردن / بالا بردن",ku:"bilind kirin / rakirin",ur:"اٹھانا / اوپر کرنا",ru:"поднимать",uk:"піднімати",zh:"举起 / 抬起",vi:"nâng lên",th:"ยกขึ้น",ne:"उठाउनु / उचाल्नु",ps:"پورته کول"},spaende:{en:"to tighten / to fasten (bolts)",de:"festziehen / anziehen",es:"apretar (tornillos/tuercas)",pt:"apertar",tr:"sıkmak (somunları)",ar:"يَشدّ / يربط بإحكام",fa:"سفت کردن (پیچ‌ها)",ku:"şidandin",ur:"کسنا (قابلے مضبوط کرنا)",ru:"затягивать (болты)",uk:"затягувати (болти)",zh:"拧紧",vi:"siết chặt (ốc vít)",th:"ขันให้แน่น",ne:"कस्नु (नट-बोल्ट कस्नु)",ps:"ټینګول (پیچونه)"},paafylde:{en:"to fill up / to top up (oil, fluid)",de:"nachfüllen / auffüllen",es:"rellenar / añadir líquido",pt:"reabastecer / completar o nível",tr:"doldurmak / eklemek (yağ, su)",ar:"يملأ / يضيف (زيت أو سائل)",fa:"ریختن / پر کردن (روغن یا مایع)",ku:"dagirtin / تێkirin",ur:"بھرنا / ڈالنا (تیل یا پانی)",ru:"доливать / заливать",uk:"доливати / заливати",zh:"加注 / 添满",vi:"châm thêm / đổ đầy",th:"เติม (น้ำมันเครื่อง / น้ำยา)",ne:"थप्नु / भर्नु (तेल वा पानी)",ps:"اچول / ډکول (تېل یا اوبه)"},fejlsoege:{en:"to troubleshoot / run diagnostics",de:"Fehlersuche durchführen / diagnostizieren",es:"diagnosticar fallos",pt:"fazer diagnóstico de falhas",tr:"arıza tespiti yapmak",ar:"يشخّص الأعطال بالكمبيوتر",fa:"عیب‌یابی کردن (با دستگاه دیاگ)",ku:"lêgerîna çewtiyan / arîzeyê dîtin",ur:"خرابی تلاش کرنا (کمپیوٹر چیکنگ)",ru:"проводить диагностику неисправностей",uk:"проводити діагностику несправностей",zh:"故障排查 / 电脑诊断",vi:"chẩn đoán lỗi",th:"ตรวจหาจุดเสีย / วิเคราะห์ปัญหา",ne:"खराबी पत्ता लगाउनु",ps:"عوارض لټول (د کمپیوټر په وسیله)"},syne:{en:"to pass mandatory vehicle inspection (MOT)",de:"zum TÜV / zur Hauptuntersuchung bringen",es:"pasar la inspección técnica (ITV)",pt:"fazer a inspeção periódica",tr:"araç muayenesinden geçirmek (TÜV)",ar:"يجري الفحص الفني الدوري للسيارة",fa:"معاینه فنی کردن خودرو",ku:"muayeneya fermî ya erebeyê kirin",ur:"گاڑی کا سرکاری معائنہ (پاسنگ) کروانا",ru:"проходить техосмотр",uk:"проходити техогляд",zh:"车辆年检",vi:"đăng kiểm xe",th:"ตรวจสภาพรถยนต์ตามกำหนด",ne:"सवारी जाँचपास (प्रदूषण/प्राविधिक जाँच) गर्नु",ps:"د موټر تخنیکي معاینه کول"},defekt:{en:"defective / broken / out of order",de:"defekt / kaputt",es:"defectuoso / averiado",pt:"defeituoso / avariado",tr:"arızalı / bozuk",ar:"معطّل / تالف",fa:"خراب / معیوب",ku:"xerabe / şikestî",ur:"خراب / ناکارہ",ru:"неисправный / сломанный",uk:"несправний / зламаний",zh:"损坏的 / 有故障的",vi:"bị hỏng / bị lỗi",th:"ชำรุด / เสีย",ne:"बिग्रिएको / काम नगर्ने",ps:"خراب / زیانمن شوی"},slidt:{en:"worn out / worn down",de:"abgenutzt / verschlissen",es:"desgastado",pt:"gasto / desgastado",tr:"aşınmış / yıpranmış",ar:"مستهلك / متآكل",fa:"فرسوده / ساییده‌شده",ku:"kevn / mehîyayî",ur:"گھسا ہوا / پرانا",ru:"изношенный / стёртый",uk:"зношений / стертий",zh:"磨损的",vi:"bị mòn",th:"สึกหรอ / เสื่อมสภาพ",ne:"खिएर पुरानो भएको",ps:"سولېدلی / زوړ شوی"},flad:{en:"flat (a flat tire / a dead battery)",de:"platt (Reifen) / leer (Batterie)",es:"pinchado / desinflado / descargado",pt:"furado / vazio / descarregado",tr:"patlak / inik (lastik) / bitmiş (akü)",ar:"مفرغ من الهواء (إطار) / فارغ الشحن (بطارية)",fa:"پنچر / خوابیده (باتری خالی)",ku:"teqiyayî / vala",ur:"پنچر (ٹائر) / ختم (بیٹری)",ru:"спущенный (о колесе) / разряженный",uk:"спущений (про колесо) / розряджений",zh:"瘪了的（轮胎）/ 没电的（电瓶）",vi:"bị xẹp (lốp) / hết điện (ắc quy)",th:"แบน (ยางแบน) / ไฟหมด (แบตหมด)",ne:"हावा खुस्किएको (पन्चर) / चार्ज सकिएको",ps:"پنچر شوی (ټایر) / خالي شوی (بطرۍ)"},koereklar:{en:"roadworthy / ready to drive",de:"fahrbereit",es:"listo para circular / conducir",pt:"pronto para rodar / dirigir",tr:"sürüşe hazır / trafiğe çıkmaya hazır",ar:"جاهز للقيادة والسير",fa:"آماده حرکت و رانندگی",ku:"amade ji bo ajotinê",ur:"چلنے کے لیے بالکل تیار",ru:"готовый к поездке (на ходу)",uk:"готовий до поїздки (на ходу)",zh:"修好可随时上路的",vi:"sẵn sàng lăn bánh",th:"พร้อมใช้งาน / พร้อมขับขี่",ne:"चलाउन तयार (गुड्न तयार)",ps:"د چلولو لپاره چمتو"},grundigt:{en:"thoroughly / carefully in detail",de:"gründlich / sorgfältig",es:"a fondo / minuciosamente",pt:"minuciosamente / a fundo",tr:"titizlikle / detaylıca",ar:"بدقة وعناية شاملة",fa:"به‌طور کامل و دقیق",ku:"bi hûrgilî / bi باشî",ur:"مکمل تفصیل اور احتیاط سے",ru:"тщательно / основательно",uk:"ретельно / ґрунтовно",zh:"彻底地 / 仔细地",vi:"một cách kỹ lưỡng",th:"อย่างละเอียดถี่ถ้วน",ne:"राम्रोसँग / विस्तृत रूपमा",ps:"په بشپړ غور او دقت سره"},forsigtigt:{en:"carefully / cautiously",de:"vorsichtig / behutsam",es:"con cuidado / cuidadosamente",pt:"com cuidado / cuidadosamente",tr:"dikkatlice",ar:"بحذر وعناية",fa:"با احتیاط",ku:"bi baldarî",ur:"احتیاط سے",ru:"осторожно / аккуратно",uk:"обережно / акуратно",zh:"小心地 / 谨慎地",vi:"một cách cẩn thận",th:"อย่างระมัดระวัง",ne:"सावधानीपूर्वक / होसियारीसाथ",ps:"په احتیاط سره"},hurtigt:{en:"quickly / fast",de:"schnell / zügig",es:"rápidamente / rápido",pt:"rapidamente / rápido",tr:"hızlıca / çabuk",ar:"بسرعة",fa:"به‌سرعت / سریع",ku:"bi lez / zû",ur:"تیزی سے / جلدی سے",ru:"быстро",uk:"швидко",zh:"快速地",vi:"một cách nhanh chóng",th:"อย่างรวดเร็ว",ne:"छिटो / चाँडो",ps:"په چټکۍ سره / ژر"},heldigvis:{en:"fortunately / luckily",de:"glücklicherweise / zum Glück",es:"afortunadamente / por suerte",pt:"felizmente / por sorte",tr:"neyse ki / şans eseri",ar:"لحسن الحظ",fa:"خوشبختانه",ku:"bi xêrê / baş e ku",ur:"خوش قسمتی سے",ru:"к счастью",uk:"на щастя",zh:"幸运的是 / 幸好",vi:"may mắn thay",th:"โชคดีที่...",ne:"भाग्यवश / धन्न",ps:"له نېکه مرغه"}};P.forEach(r=>{r.translations=He[r.id]||{}});const oe={bil:{id:"bil",word:"en bil",wordClass:"substantiv",surface:"De 100 substantiver – Byrummet & gaden",targetView:"byrummet_vrimmel",icon:"🚗",forms:"en bil • bilen • biler • bilerne",definition:"Et motorkøretøj med fire hjul, som bruges til transport på vejene.",sentence:"Jonas kører sin bil hen til det lokale autoværksted.",translations:{en:"a car",de:"ein Auto / Wagen",es:"un coche / carro",pt:"um carro",tr:"bir araba",ar:"سيارة",fa:"خودرو / ماشین",ku:"erebe / ترومبêl",ur:"گاڑی / کار",ru:"автомобиль / машина",uk:"автомобіль / машина",zh:"汽车",vi:"xe ô tô",th:"รถยนต์",ne:"गाडी / कार",ps:"موټر"}},morgen:{id:"morgen",word:"en morgen",wordClass:"substantiv",surface:"De 100 substantiver – Hjemmet & hverdagen",targetView:"hjemmet_vrimmel",icon:"🌅",forms:"en morgen • morgenen • morgener • morgenerne",definition:"Den første del af dagen, når man står op og skal på arbejde.",sentence:"Mandag morgen opdager Jonas, at dækket er fladt.",translations:{en:"a morning",de:"ein Morgen",es:"una mañana",pt:"uma manhã",tr:"bir sabah",ar:"صباح",fa:"صبح",ku:"sibeh",ur:"صبح",ru:"утро",uk:"ранок",zh:"早晨 / 早上",vi:"buổi sáng",th:"ตอนเช้า",ne:"बिहान",ps:"سهار"}},uge:{id:"uge",word:"en uge",wordClass:"substantiv",surface:"De 100 substantiver – Klasse & kontor",targetView:"klasse_kontor_vrimmel",icon:"📅",forms:"en uge • ugen • uger • ugerne",definition:"En tidsperiode på syv dage fra mandag til søndag.",sentence:"Marias bil skal synes i næste uge.",translations:{en:"a week",de:"eine Woche",es:"una semana",pt:"uma semana",tr:"bir hafta",ar:"أسبوع",fa:"هفته",ku:"hefte",ur:"ہفتہ (سات دن)",ru:"неделя",uk:"тиждень",zh:"星期 / 周",vi:"tuần lễ",th:"สัปดาห์",ne:"हप्ता",ps:"اونۍ"}},computer:{id:"computer",word:"en computer",wordClass:"substantiv",surface:"De 100 substantiver – Klasse & kontor",targetView:"klasse_kontor_vrimmel",icon:"💻",forms:"en computer • computeren • computere • computerne",definition:"Elektronisk maskine til at behandle data – bruges også til fejlsøgning på moderne biler.",sentence:"Mekanikeren fejlsøger på bilens computer.",translations:{en:"a computer",de:"ein Computer / Rechner",es:"un ordenador / computadora",pt:"um computador",tr:"bir bilgisayar",ar:"حاسوب / كمبيوتر",fa:"رایانه / کامپیوتر",ku:"kompîtur",ur:"کمپیوٹر",ru:"компьютер",uk:"комп’ютер",zh:"电脑 / 计算机",vi:"máy tính",th:"คอมพิวเตอร์",ne:"कम्प्युटर",ps:"کمپیوټر"}},hylde:{id:"hylde",word:"en hylde",wordClass:"substantiv",surface:"De 100 substantiver – Hjemmet & kontoret",targetView:"hjemmet_vrimmel",icon:"🗄️",forms:"en hylde • hylden • hylder • hylderne",definition:"Vandret plade i et skab eller på en væg, hvor man opbevarer ting eller reservedele.",sentence:"Værkstedet har den rigtige reservedel på hylden.",translations:{en:"a shelf",de:"ein Regal / Regalbrett",es:"un estante / repisa",pt:"uma prateleira",tr:"bir raf",ar:"رفّ",fa:"قفسه / طاقچه",ku:"ref",ur:"شیلف / طاق",ru:"полка",uk:"полиця",zh:"架子 / 搁板",vi:"cái kệ / giá đỡ",th:"ชั้นวางของ",ne:"दराजको तख्ता / र्याक",ps:"المارۍ / تاخچه"}},motorvej:{id:"motorvej",word:"en motorvej",wordClass:"substantiv",surface:"De 100 substantiver – Byrummet & gaden",targetView:"byrummet_vrimmel",icon:"🛣️",forms:"en motorvej • motorvejen • motorveje • motorvejene",definition:"Bred vej med flere spor til hurtig biltrafik mellem byer.",sentence:"Midt på motorvejen begynder en gul advarselslampe at lyse.",translations:{en:"a highway / motorway",de:"eine Autobahn",es:"una autopista",pt:"uma autoestrada / rodovia",tr:"bir otoyol / otoban",ar:"طريق سريع (أوتوستراد)",fa:"بزرگراه / اتوبان",ku:"otoban / rêya mezin",ur:"موٹروے / شاہراہ",ru:"автомагистраль / шоссе",uk:"автомагістраль / шосе",zh:"高速公路",vi:"đường cao tốc",th:"ทางด่วน / มอเตอร์เวย์",ne:"राजमार्ग / द्रुतमार्ग",ps:"لویه لاره (موټروې)"}},koere:{id:"koere",word:"at køre",wordClass:"verbum",surface:"De 100 verber – Byen og gaden",targetView:"verber_byrum",icon:"🚙",forms:"at køre • kører • kørte • har kørt",definition:"At bevæge sig fremad i et køretøj eller styre en bil.",sentence:"Han kører forsigtigt hen til det lokale autoværksted.",translations:{en:"to drive",de:"fahren",es:"conducir / manejar",pt:"dirigir / conduzir",tr:"sürmek (araba)",ar:"يقود (السيارة)",fa:"رانندگی کردن",ku:"ajotin",ur:"گاڑی چلانا",ru:"ехать / водить машину",uk:"їхати / водити авто",zh:"开车 / 驾驶",vi:"lái xe",th:"ขับรถ",ne:"गाडी चलाउनु",ps:"موټر چلول"}},aabne:{id:"aabne",word:"at åbne",wordClass:"verbum",surface:"De 100 verber – Hjemmet & hverdagen",targetView:"word_learning",icon:"🔓",forms:"at åbne • åbner • åbnede • har åbnet",definition:"At lukke noget op (f.eks. en dør, et vindue eller en motorhjelm).",sentence:"På autoværkstedet åbner mekanikeren motorhjelmen.",translations:{en:"to open",de:"öffnen / aufmachen",es:"abrir",pt:"abrir",tr:"açmak",ar:"يفتح",fa:"باز کردن",ku:"vekirin",ur:"کھولنا",ru:"открывать",uk:"відчиняти / відкривати",zh:"打开",vi:"mở ra",th:"เปิด",ne:"खोल्नु",ps:"خلاصول"}},tage:{id:"tage",word:"at tage (af)",wordClass:"verbum",surface:"De 100 verber – Hverdagens handlinger",targetView:"word_learning",icon:"✋",forms:"at tage • tager • tog • har taget",definition:"At gribe fat i noget eller fjerne noget (f.eks. tage et punkteret dæk af).",sentence:"Lærlingen tager det punkterede dæk af.",translations:{en:"to take (off / remove)",de:"nehmen / abnehmen",es:"tomar / quitar",pt:"pegar / tirar",tr:"almak / çıkarmak",ar:"يأخذ / ينزع",fa:"گرفتن / برداشتن",ku:"girtin / derxistin",ur:"لینا / اتارنا",ru:"брать / снимать",uk:"брати / знімати",zh:"拿 / 拆下",vi:"lấy / tháo ra",th:"หยิบ / ถอดออก",ne:"लिनु / निकाल्नु",ps:"اخیستل / لرې کول"}},hente:{id:"hente",word:"at hente",wordClass:"verbum",surface:"De 100 verber – Byrummet & hverdagen",targetView:"verber_byrum",icon:"🚶‍♂️",forms:"at hente • henter • hentede • har hentet",definition:"At gå eller køre hen til et sted for at tage noget eller nogen med tilbage.",sentence:"Peter henter sin køreklare bil på værkstedet.",translations:{en:"to pick up / to fetch",de:"abholen / holen",es:"recoger / buscar",pt:"buscar / pegar",tr:"gidip almak / teslim almak",ar:"يستلم / يحضر",fa:"تحویل گرفتن / آوردن",ku:"anîn / wergirtin",ur:"لینے جانا / وصول کرنا",ru:"забирать",uk:"забирати",zh:"取回 / 接",vi:"đón / lấy về",th:"ไปรับ (รถ/ของ)",ne:"लिन जानु",ps:"راوړل / ترلاسه کول"}},starte:{id:"starte",word:"at starte",wordClass:"verbum",surface:"De 100 verber – Hverdagens handlinger",targetView:"word_learning",icon:"🔑",forms:"at starte • starter • startede • har startet",definition:"At gå i gang eller få en motor til at køre.",sentence:"En kold vintermorgen vil Peters bil ikke starte.",translations:{en:"to start",de:"starten / anspringen",es:"arrancar / empezar",pt:"dar partida / começar",tr:"çalıştırmak / başlamak",ar:"يبدأ / يشتغل (المحرك)",fa:"روشن شدن / شروع کردن",ku:"dest pê kirin / xebitîn",ur:"اسٹارٹ ہونا / شروع کرنا",ru:"заводиться / начинать",uk:"заводитися / починати",zh:"启动 / 开始",vi:"khởi động / bắt đầu",th:"สตาร์ท (รถ) / เริ่มต้น",ne:"स्टार्ट हुनु / सुरु गर्नु",ps:"چالانېدل / پیل کول"}},gul:{id:"gul",word:"gul",wordClass:"adjektiv",surface:"De 100 adjektiver – Farver & udseende",targetView:"adjektiver_intro",icon:"🟡",forms:"gul (en) • gult (et) • gule (flertal/bestemt)",definition:"Farve som solen eller en advarselslampe i bilens instrumentbræt.",sentence:"En gul advarselslampe begynder at lyse.",translations:{en:"yellow",de:"gelb",es:"amarillo",pt:"amarelo",tr:"sarı",ar:"أصفر",fa:"زرد",ku:"zer",ur:"پیلا / زرد",ru:"жёлтый",uk:"жовтий",zh:"黄色的",vi:"màu vàng",th:"สีเหลือง",ne:"पहेंलो",ps:"ژېړ"}},lille:{id:"lille",word:"lille",wordClass:"adjektiv",surface:"De 100 adjektiver – Størrelse & form",targetView:"adjektiver_intro",icon:"🤏",forms:"lille (en/et) • små (flertal)",definition:"Ikke stor; af begrænset størrelse eller omfang.",sentence:"Der er et lille hul i udstødningen.",translations:{en:"small / little",de:"klein",es:"pequeño",pt:"pequeno",tr:"küçük",ar:"صغير",fa:"کوچک",ku:"biçûk",ur:"چھوٹا",ru:"маленький / небольшой",uk:"маленький / невеликий",zh:"小的",vi:"nhỏ / bé",th:"เล็ก",ne:"सानो",ps:"کوچنی / وړوکی"}},kold:{id:"kold",word:"kold",wordClass:"adjektiv",surface:"De 100 adjektiver – Vejr & temperatur",targetView:"adjektiver_intro",icon:"🥶",forms:"kold (en) • koldt (et) • kolde (flertal/bestemt)",definition:"Med lav temperatur; det modsatte af varm.",sentence:"En kold vintermorgen vil Peters bil ikke starte.",translations:{en:"cold",de:"kalt",es:"frío",pt:"frio",tr:"soğuk",ar:"بارد",fa:"سرد",ku:"sar",ur:"ٹھنڈا / سرد",ru:"холодный",uk:"холодний",zh:"寒冷的",vi:"lạnh",th:"หนาว / เย็น",ne:"चिसो",ps:"سوړ / یخ"}},ny:{id:"ny",word:"ny / frisk",wordClass:"adjektiv",surface:"De 100 adjektiver – Tilstand & kvalitet",targetView:"adjektiver_intro",icon:"✨",forms:"ny (en) • nyt (et) • nye (flertal/bestemt)",definition:"Ikke brugt før; lige taget i brug eller helt frisk.",sentence:"Mekanikeren sætter et nyt batteri i og påfylder frisk motorolie.",translations:{en:"new / fresh",de:"neu / frisch",es:"nuevo / fresco",pt:"novo / fresco",tr:"yeni / taze",ar:"جديد / طازج (نقي)",fa:"نو / تازه",ku:"nû / taze",ur:"نیا / تازہ",ru:"новый / свежий",uk:"новий / свіжий",zh:"新的 / 新鲜的",vi:"mới",th:"ใหม่",ne:"नयाँ / ताजा",ps:"نوی / تازه"}}};function S(r,i=!1){const M=document.querySelector(".bv-word-modal-overlay");M&&M.remove();const J=re[r.wordClass]||re.substantiv;let L=Te();const le=r.translations||{},E=document.createElement("div");E.className="bv-word-modal-overlay",E.style.cssText="position:fixed; inset:0; background:rgba(2,6,23,0.82); backdrop-filter:blur(6px); z-index:9999; display:flex; align-items:center; justify-content:center; padding:1rem; animation:bvFadeIn 0.2s ease;";const t=document.createElement("div");t.style.cssText="background:#0f172a; border:1.5px solid rgba(56,189,248,0.4); border-radius:22px; max-width:540px; width:100%; overflow:hidden; box-shadow:0 24px 50px rgba(0,0,0,0.65); color:#f8fafc;";const o=i?`📚 Målord fra "${r.surface}"`:`🔧 Målord #${r.num} fra Bilværkstedet • ${J.label}`,l=!i&&r.x!==void 0?`<div style="height:155px; width:100%; background-image:url('assets/bilvaerksted_vrimmel.jpg'); background-size:280%; background-position:${r.x}% ${r.y}%; position:relative; border-bottom:1px solid rgba(255,255,255,0.1);">
                <div style="position:absolute; inset:0; background:linear-gradient(to top, rgba(15,23,42,0.92), transparent 65%);"></div>
                <span style="position:absolute; bottom:10px; left:14px; background:${J.bg}; color:${J.color}; border:1px solid ${J.color}; padding:0.25rem 0.7rem; border-radius:16px; font-weight:800; font-size:0.78rem;">${J.label}</span>
               </div>`:`<div style="padding:0.9rem 1.3rem 0; display:flex; gap:0.5rem; flex-wrap:wrap;">
                <span style="background:${J.bg}; color:${J.color}; border:1px solid ${J.color}; padding:0.25rem 0.7rem; border-radius:16px; font-weight:800; font-size:0.78rem;">${J.label}</span>
               </div>`,h=ne.map(U=>`<option value="${U.code}" ${U.code===L?"selected":""}>${U.label}</option>`).join("");t.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; padding:0.85rem 1.2rem; background:#1e293b; border-bottom:1px solid rgba(255,255,255,0.08);">
                <span style="font-size:0.8rem; font-weight:800; color:#38bdf8;">${o}</span>
                <button id="bv-modal-close" style="background:rgba(255,255,255,0.1); color:white; border:none; width:30px; height:30px; border-radius:50%; font-weight:800; cursor:pointer;">✕</button>
            </div>
            ${l}
            <div style="padding:1.25rem 1.35rem 1.4rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; flex-wrap:wrap; margin-bottom:0.3rem;">
                    <div style="font-size:1.55rem; font-weight:800; color:white;">${r.icon||"🔹"} ${r.word}</div>
                    <button id="bv-modal-speak" style="background:#2563eb; color:white; border:none; padding:0.45rem 0.95rem; border-radius:20px; font-weight:700; font-size:0.85rem; cursor:pointer;">🔊 Lyt til udtale</button>
                </div>
                <div style="font-size:0.85rem; color:#94a3b8; margin-bottom:0.85rem;">${r.forms||""}</div>

                <!-- Oversættelses-boks med sprogvælger -->
                <div style="background:rgba(56,189,248,0.12); border:1.5px solid #0284c7; border-radius:14px; padding:0.9rem 1rem; margin-bottom:0.9rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.45rem;">
                        <span style="font-size:0.78rem; font-weight:800; color:#38bdf8; text-transform:uppercase;">🌍 Oversættelse (Hjælp til betydning):</span>
                        <select id="bv-modal-lang-select" style="background:#0f172a; color:#f8fafc; border:1px solid #38bdf8; border-radius:8px; padding:0.25rem 0.55rem; font-size:0.8rem; font-weight:700; cursor:pointer;">
                            ${h}
                        </select>
                    </div>
                    <div id="bv-modal-trans-text" style="font-size:1.25rem; font-weight:800; color:#f8fafc;">
                        ${le[L]||le.en||r.word}
                    </div>
                </div>

                <div style="background:rgba(15,23,42,0.85); border-left:4px solid #38bdf8; padding:0.75rem 0.95rem; border-radius:8px; margin-bottom:0.65rem; font-size:0.94rem; color:#e2e8f0; line-height:1.45;">
                    <strong>📖 Dansk forklaring:</strong> ${r.definition}
                </div>

                ${r.fixedTerms?`
                <div style="background:rgba(245,158,11,0.1); border:1px solid rgba(245,158,11,0.3); padding:0.6rem 0.9rem; border-radius:8px; margin-bottom:0.65rem; font-size:0.85rem; color:#fde68a;">
                    <strong>🔩 Faste udtryk:</strong> ${r.fixedTerms}
                </div>`:""}

                <div style="font-style:italic; color:#cbd5e1; font-size:0.92rem; margin-bottom:1.1rem;">
                    "💬 ${r.sentence}"
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; flex-wrap:wrap;">
                    ${i?`
                        <button id="bv-modal-goto-lno" style="background:#1e293b; color:#c084fc; border:1px solid #a855f7; padding:0.6rem 1rem; border-radius:10px; font-weight:700; font-size:0.85rem; cursor:pointer;">
                            ↗️ Åbn "${r.surface}"
                        </button>
                    `:`
                        <button id="bv-modal-goto-vrimmel" style="background:#1e293b; color:#38bdf8; border:1px solid #38bdf8; padding:0.6rem 1rem; border-radius:10px; font-weight:700; font-size:0.85rem; cursor:pointer;">
                            🔍 Se på vrimlebilledet (Forsiden)
                        </button>
                    `}
                    <button id="bv-modal-continue" style="background:#22c55e; color:#0f172a; border:none; padding:0.65rem 1.25rem; border-radius:10px; font-weight:800; font-size:0.9rem; cursor:pointer;">
                        Fortsæt læsningen ➔
                    </button>
                </div>
            </div>
        `,E.appendChild(t),document.body.appendChild(E);const d=()=>E.remove();t.querySelector("#bv-modal-close").onclick=d,t.querySelector("#bv-modal-continue").onclick=d,E.onclick=U=>{U.target===E&&d()},t.querySelector("#bv-modal-speak").onclick=()=>j(r.word);const W=t.querySelector("#bv-modal-lang-select"),v=t.querySelector("#bv-modal-trans-text");W.onchange=()=>{L=W.value,qe(L),v.textContent=le[L]||le.en||r.word};const me=t.querySelector("#bv-modal-goto-vrimmel");me&&(me.onclick=()=>{d(),Ke("tab_vrimmel"),pt(r)});const Z=t.querySelector("#bv-modal-goto-lno");Z&&r.targetView&&(Z.onclick=()=>{d(),H(r.targetView)}),j(r.word)}const et=document.createElement("style");et.textContent=`
        .bilvaerksted-view {
            max-width: 1220px;
            margin: 0 auto;
            padding: 1rem 1.2rem 4rem;
            color: #f8fafc;
        }
        .bv-hero-header {
            text-align: center;
            margin-bottom: 1.6rem;
        }
        .bv-hero-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(56, 189, 248, 0.15);
            border: 1px solid #38bdf8;
            color: #38bdf8;
            padding: 0.35rem 1rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 800;
            margin-bottom: 0.6rem;
        }
        .bv-hero-header h1 {
            font-size: 2.2rem;
            font-weight: 800;
            margin-bottom: 0.5rem;
            background: linear-gradient(135deg, #38bdf8, #22c55e, #f59e0b);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .bv-hero-header p {
            color: #94a3b8;
            font-size: 1.05rem;
            max-width: 820px;
            margin: 0 auto 1rem;
            line-height: 1.5;
        }
        .bv-ratio-strip {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-bottom: 1.5rem;
        }
        .bv-ratio-pill {
            font-size: 0.82rem;
            font-weight: 700;
            padding: 0.3rem 0.8rem;
            border-radius: 999px;
            border: 1px solid rgba(255,255,255,0.15);
            background: rgba(15, 23, 42, 0.75);
        }

        /* Tabs Navigation */
        .bv-tabs {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 1.8rem;
            background: rgba(30, 41, 59, 0.75);
            padding: 0.5rem;
            border-radius: 16px;
            border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .bv-tab-btn {
            background: transparent;
            color: #94a3b8;
            border: none;
            padding: 0.65rem 1.05rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.22s ease;
            display: flex;
            align-items: center;
            gap: 0.45rem;
        }
        .bv-tab-btn:hover {
            color: white;
            background: rgba(255, 255, 255, 0.06);
        }
        .bv-tab-btn.active {
            background: linear-gradient(135deg, #0284c7, #2563eb);
            color: white;
            box-shadow: 0 4px 14px rgba(37, 99, 235, 0.4);
        }

        .bv-panel {
            display: none;
            animation: bvFadeIn 0.28s ease;
        }
        .bv-panel.active {
            display: block;
        }
        @keyframes bvFadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Vrimlebillede Card */
        .bv-vrimmel-card {
            background: rgba(30, 41, 59, 0.65);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 1.25rem;
            margin-bottom: 2rem;
        }
        .bv-toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-bottom: 1rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .bv-filter-group {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .bv-filter-btn {
            background: #1e293b;
            color: #cbd5e1;
            border: 1.5px solid #475569;
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s;
        }
        .bv-filter-btn:hover {
            border-color: #94a3b8;
            color: white;
        }
        .bv-filter-btn.active {
            background: #0f172a;
            color: white;
            border-color: #38bdf8;
            box-shadow: 0 0 10px rgba(56, 189, 248, 0.35);
        }
        .bv-tools-right {
            display: flex;
            align-items: center;
            gap: 0.45rem;
            flex-wrap: wrap;
        }
        .bv-zoom-btn, .bv-pure-btn {
            background: #1e293b;
            color: #f1f5f9;
            border: 1.5px solid #64748b;
            padding: 0.42rem 0.85rem;
            border-radius: 20px;
            font-weight: 700;
            font-size: 0.82rem;
            cursor: pointer;
            transition: all 0.2s;
        }
        .bv-zoom-btn.active, .bv-pure-btn.active {
            background: #0284c7;
            border-color: #38bdf8;
            color: white;
        }

        /* Scroll/Zoom Viewport & Stage */
        .bv-stage-viewport {
            width: 100%;
            overflow: auto;
            border-radius: 16px;
            border: 1.5px solid rgba(255, 255, 255, 0.15);
            background: #0f172a;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            -webkit-overflow-scrolling: touch;
        }
        .bv-stage {
            position: relative;
            width: 100%;
            line-height: 0;
            transform-origin: top left;
            transition: width 0.25s ease;
        }
        .bv-stage.zoom-15 {
            width: 150%;
        }
        .bv-stage.zoom-20 {
            width: 200%;
        }
        .bv-stage.pure-mode .bv-hotspot {
            display: none !important;
        }
        .bv-img {
            width: 100%;
            height: auto;
            display: block;
            user-select: none;
        }

        /* Compact Hotspots (optimized for both desktop & mobile phones) */
        .bv-hotspot {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 22px;
            height: 22px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            font-size: 0.65rem;
            border: 1.8px solid #ffffff;
            color: #ffffff;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.75);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
            z-index: 10;
            padding: 0;
            line-height: 1;
        }
        .bv-hotspot.hs-substantiv { background: rgba(22, 163, 74, 0.92); }
        .bv-hotspot.hs-verbum { background: rgba(220, 38, 38, 0.92); }
        .bv-hotspot.hs-adjektiv { background: rgba(234, 88, 12, 0.92); }
        .bv-hotspot.hs-adverbium { background: rgba(2, 132, 199, 0.92); }

        .bv-hotspot:hover, .bv-hotspot.active {
            transform: translate(-50%, -50%) scale(1.38);
            z-index: 25;
            box-shadow: 0 0 12px #ffffff, 0 0 8px currentColor;
        }
        .bv-hotspot.filtered-out {
            opacity: 0.15;
            pointer-events: none;
        }

        @media (max-width: 640px) {
            .bv-hotspot {
                width: 15px;
                height: 15px;
                font-size: 0.5rem;
                border-width: 1.2px;
            }
            .bv-vrimmel-card {
                padding: 0.85rem;
            }
        }

        /* Detail Card */
        .bv-detail-card {
            background: #1e293b;
            border: 1.5px solid #475569;
            border-radius: 16px;
            padding: 1.35rem;
            margin-top: 1.2rem;
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 1.2rem;
            flex-wrap: wrap;
            box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }
        .bv-badge-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 0.5rem;
        }
        .bv-class-badge {
            padding: 0.28rem 0.7rem;
            border-radius: 8px;
            font-size: 0.78rem;
            font-weight: 800;
            text-transform: uppercase;
        }
        .bv-def-box {
            background: rgba(15, 23, 42, 0.65);
            border-left: 3px solid #38bdf8;
            padding: 0.6rem 0.9rem;
            border-radius: 8px;
            margin: 0.55rem 0;
            font-size: 0.95rem;
            color: #e2e8f0;
            line-height: 1.45;
        }
        .bv-terms-box {
            background: rgba(245, 158, 11, 0.1);
            border: 1px solid rgba(245, 158, 11, 0.3);
            padding: 0.5rem 0.85rem;
            border-radius: 8px;
            margin-bottom: 0.55rem;
            font-size: 0.88rem;
            color: #fde68a;
        }

        /* Quick Word Chip Bar below Detail Card */
        .bv-quick-words-bar {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-top: 1rem;
            padding-top: 0.9rem;
            border-top: 1px solid rgba(255,255,255,0.08);
        }
        .bv-word-pill {
            background: #0f172a;
            border: 1px solid rgba(255,255,255,0.15);
            color: #e2e8f0;
            padding: 0.3rem 0.65rem;
            border-radius: 8px;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.18s;
        }
        .bv-word-pill:hover, .bv-word-pill.active {
            transform: translateY(-1px);
            border-color: white;
            background: #334155;
        }

        /* 4-Category Sorting Box */
        .bv-sorting-box {
            background: rgba(15, 23, 42, 0.82);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 18px;
            padding: 1.4rem;
            margin-top: 1.5rem;
        }
        .bv-bins-4 {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 1rem;
            margin-bottom: 1.2rem;
        }
        .bv-sort-bin {
            border-radius: 14px;
            padding: 1rem;
            min-height: 145px;
            cursor: pointer;
            transition: all 0.2s;
            border: 2px dashed rgba(255,255,255,0.25);
        }
        .bv-sort-bin:hover {
            filter: brightness(1.15);
        }

        /* Dialogue Ordering Exercise (Tab 6) */
        .bv-dialog-card {
            max-width: 900px;
            margin: 0 auto;
            background: rgba(30, 41, 59, 0.72);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 20px;
            padding: 1.8rem;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
        }
        .bv-dialog-slot {
            background: #0f172a;
            border: 2px dashed #475569;
            border-radius: 12px;
            padding: 0.85rem 1.1rem;
            min-height: 60px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.8rem;
            margin-bottom: 0.65rem;
            cursor: pointer;
            transition: all 0.2s;
        }
        .bv-dialog-slot.filled {
            border-style: solid;
            border-color: #38bdf8;
            background: #1e293b;
        }
        .bv-dialog-slot.correct-slot {
            border-color: #22c55e !important;
            background: rgba(34, 197, 94, 0.14) !important;
        }
        .bv-dialog-slot.wrong-slot {
            border-color: #ef4444 !important;
            background: rgba(239, 68, 68, 0.14) !important;
        }
        .bv-dialog-line-btn {
            width: 100%;
            text-align: left;
            background: #1e293b;
            border: 1.5px solid #475569;
            color: #f8fafc;
            padding: 0.85rem 1.1rem;
            border-radius: 12px;
            margin-bottom: 0.6rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.8rem;
            transition: all 0.2s;
            font-size: 0.98rem;
            line-height: 1.45;
        }
        .bv-dialog-line-btn:hover {
            border-color: #38bdf8;
            background: #334155;
            transform: translateY(-1px);
        }
        .bv-dialog-line-btn.placed {
            opacity: 0.3;
            pointer-events: none;
        }
        .bv-speaker-tag {
            display: inline-block;
            font-size: 0.75rem;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.2rem 0.55rem;
            border-radius: 6px;
            margin-right: 0.5rem;
            white-space: nowrap;
        }
        .speaker-kunde { background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.4); }
        .speaker-mekaniker { background: rgba(34, 197, 94, 0.2); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.4); }
        .speaker-mester { background: rgba(245, 158, 11, 0.2); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.4); }
        .speaker-laerling { background: rgba(168, 85, 247, 0.2); color: #c084fc; border: 1px solid rgba(168, 85, 247, 0.4); }
    `,e.appendChild(et);const Ye=document.createElement("div");Ye.className="bv-hero-header",Ye.innerHTML=`
        <div class="bv-hero-badge">${jt.briefcase} <span>${it(N("arbejde_bilvaerksted_badge","Mit hverdagsliv · Arbejde"))}</span></div>
        <h1 style="background:none; -webkit-text-fill-color:#f8fafc; color:#f8fafc;">${jt.wrench} <span>${it(N("arbejde_bilvaerksted_title","På bilværkstedet"))}</span></h1>
        <p>${it(N("arbejde_bilvaerksted_desc","Udforsk hverdagen på et dansk autoværksted med 32 målord og faste fagtermer fordelt på alle fire ordklasser."))}</p>
    `,e.appendChild(Ye);const De=document.createElement("div");De.className="bv-tabs";const _e=[{id:"tab_vrimmel",label:it(N("arbejde_tab_vrimmel","1. Vrimlebillede")),icon:jt.image},{id:"tab_detektiv",label:it(N("arbejde_tab_detektiv","2. Ord-detektiv")),icon:jt.search},{id:"tab_syn_ant",label:it(N("arbejde_tab_synonymer","3. Synonymer & antonymer")),icon:jt.shuffle},{id:"tab_historie",label:it(N("arbejde_tab_historier","4. Historier")),icon:jt.book},{id:"tab_saetning",label:it(N("arbejde_tab_saetninger","5. Sætningsbygning")),icon:jt.pen},{id:"tab_dialog",label:it(N("arbejde_tab_dialoger","6. Mundtlige dialoger")),icon:jt.message},{id:"tab_udtale",label:it(N("arbejde_tab_betoning","7. Sig det højt (Betoning)")),icon:jt.mic}];hn(e);const ae=String(D?.subPath||"").split("/").filter(Boolean).map(r=>{try{return decodeURIComponent(r)}catch{return r}}),mt=r=>{if(!r)return null;const i=String(r).trim().toLowerCase();return P.find(M=>String(M.id||"").toLowerCase()===i||String(M.clean||"").toLowerCase()===i||String(M.word||"").toLowerCase()===i||String(M.num)===i)||null},at=ae[0]||"",g=ae[1]||"",ie=_e.some(r=>r.id===at),G=mt(ie?g||D?.focusWord:at||D?.focusWord);let se=ie?at:"tab_vrimmel",pe=G||P[0];_e.forEach(r=>{const i=document.createElement("button");i.className=`bv-tab-btn ${r.id===se?"active":""}`,i.dataset.tab=r.id,i.innerHTML=`<span>${r.icon}</span> <span>${r.label}</span>`,i.onclick=()=>Ke(r.id),De.appendChild(i)}),e.appendChild(De);const Ae=document.createElement("div");e.appendChild(Ae);function Je(r,i=!1){const M=Yt()||"da",J=r?`/${encodeURIComponent(r.id)}`:"",L=`#/${M}/mit_hverdagsliv_arbejde_bilvaerksted/${se}${se==="tab_vrimmel"?J:""}`;window.location.hash!==L&&(i?history.pushState(null,"",L):history.replaceState(null,"",L))}function Ke(r){se=r,Je(r==="tab_vrimmel"?pe:null,!0),De.querySelectorAll(".bv-tab-btn").forEach(i=>{i.classList.toggle("active",i.dataset.tab===r)}),Ae.querySelectorAll(".bv-panel").forEach(i=>{i.classList.toggle("active",i.dataset.panel===r)})}const Re=document.createElement("div");Re.className=`bv-panel ${se==="tab_vrimmel"?"active":""}`,Re.dataset.panel="tab_vrimmel";const he=document.createElement("div");he.className="bv-vrimmel-card";const Le=document.createElement("div");Le.className="bv-toolbar";const tt=document.createElement("div");tt.className="bv-filter-group";const B=[{id:"all",label:N("arbejde_filter_all","Alle (32)")},{id:"substantiv",label:`${N("arbejde_filter_sub","🟢 Substantiver")} (16)`},{id:"verbum",label:`${N("arbejde_filter_vrb","🔴 Verber")} (8)`},{id:"adjektiv",label:`${N("arbejde_filter_adj","🟠 Adjektiver")} (4)`},{id:"adverbium",label:`${N("arbejde_filter_adv","🔵 Adverbier")} (4)`}];let ct="all";B.forEach(r=>{const i=document.createElement("button");i.className=`bv-filter-btn ${r.id===ct?"active":""}`,i.textContent=r.label,i.onclick=()=>{ct=r.id,tt.querySelectorAll(".bv-filter-btn").forEach(M=>M.classList.remove("active")),i.classList.add("active"),Ge.querySelectorAll(".bv-hotspot").forEach(M=>{const J=M.dataset.wordclass;M.classList.toggle("filtered-out",ct!=="all"&&J!==ct)})},tt.appendChild(i)}),Le.appendChild(tt),he.appendChild(Le);const ft=document.createElement("div");ft.className="bv-stage-viewport";const Ge=document.createElement("div");Ge.className="bv-stage";const Ie=document.createElement("img");Ie.src="assets/bilvaerksted_vrimmel.jpg",Ie.onerror=()=>{Ie.src="assets/klasse_kontor_vrimmel.jpg"},Ie.alt="På bilværkstedet vrimlebillede",Ie.className="bv-img",Ge.appendChild(Ie);const Ue=document.createElement("div");Ue.className="bv-detail-card";const Ce=document.createElement("div");Ce.className="bv-quick-words-bar";function pt(r){Ge.querySelectorAll(".bv-hotspot").forEach(L=>{L.classList.toggle("active",L.dataset.id===r.id)}),Ce.querySelectorAll(".bv-word-pill").forEach(L=>{L.classList.toggle("active",L.dataset.id===r.id)});const i=re[r.wordClass],M=r.gender?`<span class="bv-class-badge" style="background:${r.gender==="en"?"rgba(56,189,248,0.2)":"rgba(249,115,22,0.2)"}; color:${r.gender==="en"?"#38bdf8":"#fb923c"}; border:1px solid ${r.gender==="en"?"#0284c7":"#ea580c"};">${r.gender==="en"?N("arbejde_gender_en","EN-ORD"):N("arbejde_gender_et","ET-ORD")}</span>`:"",J=r.isCore?`<span class="bv-class-badge" style="background:rgba(168,85,247,0.2); color:#d8b4fe; border:1px solid #a855f7;">${N("arbejde_core_badge","⭐ Kerneord")}</span>`:`<span class="bv-class-badge" style="background:rgba(20,184,166,0.2); color:#5eead4; border:1px solid #14b8a6;">${N("arbejde_pro_badge","🔧 Fagterm / Nyt ord")}</span>`;Ue.innerHTML=`
            <div style="flex: 1; min-width: 260px;">
                <div class="bv-badge-row">
                    <span class="bv-class-badge" style="background:${i.bg}; color:${i.color}; border:1px solid ${i.color};">#${r.num} • ${i.label}</span>
                    ${M}
                    ${J}
                </div>
                <div style="font-size: 1.65rem; font-weight: 800; color: white; margin-bottom: 0.25rem;">
                    ${r.icon} ${r.word}
                </div>
                <div style="font-size: 0.9rem; color: #94a3b8; margin-bottom: 0.4rem;">
                    ${r.forms}
                </div>
                <div class="bv-def-box">
                    <strong>${N("arbejde_meaning_label","📖 Betydning:")}</strong> ${r.definition}
                </div>
                <div class="bv-terms-box">
                    <strong>${N("arbejde_fixed_terms_label","🔩 Faste termer & vendinger:")}</strong> ${r.fixedTerms}
                </div>
                <div style="font-size: 1.05rem; color: #f8fafc; font-style: italic; margin-top: 0.4rem;">
                    "💬 ${r.sentence}"
                </div>
            </div>
            <div style="display: flex; flex-direction: column; gap: 0.6rem; align-items: flex-start;">
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    <button class="listen-word-btn" id="bv-listen-word" style="background:#2563eb; color:white; border:none; padding:0.7rem 1.2rem; border-radius:12px; font-weight:700; cursor:pointer;">
                        ${N("arbejde_listen_word","🔊 Lyt til ordet")}
                    </button>
                    <button class="listen-word-btn" id="bv-listen-sentence" style="background:#0f172a; color:#38bdf8; border:1.5px solid #0284c7; padding:0.7rem 1.2rem; border-radius:12px; font-weight:700; cursor:pointer;">
                        ${N("arbejde_listen_sentence","🔊 Lyt til sætning")}
                    </button>
                    <button class="listen-word-btn" id="bv-show-trans" style="background:rgba(56,189,248,0.16); color:#7dd3fc; border:1.5px solid #38bdf8; padding:0.7rem 1.1rem; border-radius:12px; font-weight:700; cursor:pointer;">
                        ${N("arbejde_show_translation","🌍 Vis oversættelse")}
                    </button>
                </div>
            </div>
        `,Ue.querySelector("#bv-listen-word").onclick=()=>j(r.word),Ue.querySelector("#bv-listen-sentence").onclick=()=>j(r.sentence),Ue.querySelector("#bv-show-trans").onclick=()=>S(r,!1)}P.forEach(r=>{const i=document.createElement("button");i.type="button",i.className=`bv-hotspot hs-${r.wordClass}`,i.style.left=`${r.x}%`,i.style.top=`${r.y}%`,i.dataset.id=r.id,i.dataset.wordclass=r.wordClass,i.textContent=r.num,i.title=`${r.num}. ${r.word} (${re[r.wordClass].short})`,i.onclick=()=>{pe=r,pt(r),Je(r,!1),j(r.word)},Ge.appendChild(i);const M=document.createElement("button");M.type="button",M.className="bv-word-pill",M.dataset.id=r.id,M.style.borderLeft=`3px solid ${re[r.wordClass].color}`,M.textContent=`${r.num}. ${r.word}`,M.onclick=()=>{pe=r,pt(r),Je(r,!1),j(r.word)},Ce.appendChild(M)}),pt(pe),se==="tab_vrimmel"&&(Je(pe,!1),G&&requestAnimationFrame(()=>Ue.scrollIntoView({behavior:"smooth",block:"nearest"}))),ft.appendChild(Ge),he.appendChild(ft),he.appendChild(Ue),he.appendChild(Ce),Re.appendChild(he);const Fe=document.createElement("div");Fe.className="bv-sorting-box";let We=0,be=null;const Qe=document.createElement("div");Qe.style.cssText="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1rem;",Qe.innerHTML=`
        <div>
            <h3 style="margin:0; font-size:1.25rem;">📦 Sorter værkstedets 32 målord i de 4 ordklasser</h3>
            <p style="margin:0.25rem 0 0; color:#94a3b8; font-size:0.92rem;">Klik på et ord i banken og læg det i den rigtige ordklasse-kasse.</p>
        </div>
        <div style="display:flex; gap:0.6rem; align-items:center;">
            <span id="bv-sort-progress" style="background:rgba(56,189,248,0.2); color:#38bdf8; border:1px solid #0284c7; padding:0.4rem 0.9rem; border-radius:20px; font-weight:800; font-size:0.88rem;">0 / ${P.length} placeret</span>
            <button id="bv-sort-reset" style="background:#334155; color:white; border:none; padding:0.45rem 0.9rem; border-radius:10px; font-weight:700; cursor:pointer;">🔄 Nulstil</button>
        </div>
    `,Fe.appendChild(Qe);const bt=document.createElement("div");bt.className="bv-bins-4";const At=[{key:"substantiv",title:"🟢 Substantiver (16)",sub:"Ting, personer & steder (en/et)",color:"#22c55e",bg:"rgba(34, 197, 94, 0.1)"},{key:"verbum",title:"🔴 Verber (8)",sub:"Handlinger på værkstedet (at...)",color:"#ef4444",bg:"rgba(239, 68, 68, 0.1)"},{key:"adjektiv",title:"🟠 Adjektiver (4)",sub:"Hvordan er tingen/bilen?",color:"#f97316",bg:"rgba(249, 115, 22, 0.1)"},{key:"adverbium",title:"🔵 Adverbier (4)",sub:"Hvordan foregår handlingen? / Holdning",color:"#38bdf8",bg:"rgba(56, 189, 248, 0.1)"}],st={};At.forEach(r=>{const i=document.createElement("div");i.className="bv-sort-bin",i.style.background=r.bg,i.style.borderColor=r.color,i.innerHTML=`
            <div style="font-weight:800; font-size:1.05rem; color:${r.color}; margin-bottom:0.2rem;">${r.title}</div>
            <div style="font-size:0.78rem; color:#94a3b8; margin-bottom:0.7rem;">${r.sub}</div>
            <div class="bv-bin-items" style="display:flex; flex-wrap:wrap; gap:0.4rem;"></div>
        `,st[r.key]=i.querySelector(".bv-bin-items"),i.onclick=()=>{if(be)if(be.wordClass===r.key){const M=document.createElement("span");M.style.cssText=`background:#0f172a; color:white; border:1px solid ${r.color}; padding:0.25rem 0.6rem; border-radius:8px; font-size:0.82rem; font-weight:700;`,M.textContent=be.word,st[r.key].appendChild(M),We++;const J=Qe.querySelector("#bv-sort-progress");J.textContent=We===P.length?"🏆 Alle 32 ord sorteret korrekt!":`${We} / ${P.length} placeret`,xt.querySelectorAll(".bv-sort-chip").forEach(L=>{L.dataset.id===be.id&&(L.style.opacity="0.28",L.style.pointerEvents="none",L.style.textDecoration="line-through",L.style.borderColor="transparent")}),j(be.word),be=null}else i.style.transform="translateX(-6px)",setTimeout(()=>{i.style.transform="translateX(6px)"},80),setTimeout(()=>{i.style.transform=""},160)},bt.appendChild(i)}),Fe.appendChild(bt);const xt=document.createElement("div");xt.style.cssText="display:flex; flex-wrap:wrap; gap:0.45rem; justify-content:center; background:rgba(30,41,59,0.55); padding:1rem; border-radius:14px;";function Nt(){xt.innerHTML="",Dt([...P]).forEach(r=>{const i=document.createElement("button");i.type="button",i.className="bv-sort-chip",i.dataset.id=r.id,i.style.cssText="background:#334155; color:white; border:2px solid transparent; padding:0.45rem 0.85rem; border-radius:10px; font-weight:700; font-size:0.88rem; cursor:pointer; transition:all 0.18s;",i.textContent=r.word,i.onclick=()=>{be=r,xt.querySelectorAll(".bv-sort-chip").forEach(M=>{M.style.borderColor="transparent",M.style.background="#334155"}),i.style.borderColor="#38bdf8",i.style.background="#1e293b"},xt.appendChild(i)})}Nt(),Qe.querySelector("#bv-sort-reset").onclick=()=>{We=0,be=null,Object.values(st).forEach(r=>{r.innerHTML=""}),Qe.querySelector("#bv-sort-progress").textContent=`0 / ${P.length} placeret`,Nt()},Fe.appendChild(xt),Re.appendChild(Fe),Ae.appendChild(Re);const vt=document.createElement("div");vt.className=`bv-panel ${se==="tab_detektiv"?"active":""}`,vt.dataset.panel="tab_detektiv";const ke=document.createElement("div");ke.style.cssText="display:flex; justify-content:center; gap:0.6rem; flex-wrap:wrap; margin-bottom:1.4rem;",ke.innerHTML=`
        <button id="bv-det-mode-visual-btn" style="background:linear-gradient(135deg, #0284c7, #2563eb); color:white; border:none; padding:0.65rem 1.25rem; border-radius:14px; font-weight:800; font-size:0.92rem; cursor:pointer; box-shadow:0 4px 14px rgba(37,99,235,0.35); transition:all 0.2s;">
            🎯 1. Billedjagt på vrimlebilledet (10 missioner)
        </button>
        <button id="bv-det-mode-quiz-btn" style="background:#1e293b; color:#94a3b8; border:1.5px solid #475569; padding:0.65rem 1.25rem; border-radius:14px; font-weight:700; font-size:0.92rem; cursor:pointer; transition:all 0.2s;">
            📝 2. Kategori- & Begrebsquiz (8 opgaver)
        </button>
    `,vt.appendChild(ke);const Ve=document.createElement("div");Ve.id="bv-detektiv-visual-wrap";const Be=document.createElement("div");Be.id="bv-detektiv-quiz-wrap",Be.style.display="none",ke.querySelector("#bv-det-mode-visual-btn").onclick=()=>{Ve.style.display="block",Be.style.display="none",ke.querySelector("#bv-det-mode-visual-btn").style.background="linear-gradient(135deg, #0284c7, #2563eb)",ke.querySelector("#bv-det-mode-visual-btn").style.color="white",ke.querySelector("#bv-det-mode-visual-btn").style.border="none",ke.querySelector("#bv-det-mode-visual-btn").style.boxShadow="0 4px 14px rgba(37,99,235,0.35)",ke.querySelector("#bv-det-mode-quiz-btn").style.background="#1e293b",ke.querySelector("#bv-det-mode-quiz-btn").style.color="#94a3b8",ke.querySelector("#bv-det-mode-quiz-btn").style.border="1.5px solid #475569",ke.querySelector("#bv-det-mode-quiz-btn").style.boxShadow="none"},ke.querySelector("#bv-det-mode-quiz-btn").onclick=()=>{Ve.style.display="none",Be.style.display="block",ke.querySelector("#bv-det-mode-quiz-btn").style.background="linear-gradient(135deg, #0284c7, #2563eb)",ke.querySelector("#bv-det-mode-quiz-btn").style.color="white",ke.querySelector("#bv-det-mode-quiz-btn").style.border="none",ke.querySelector("#bv-det-mode-quiz-btn").style.boxShadow="0 4px 14px rgba(37,99,235,0.35)",ke.querySelector("#bv-det-mode-visual-btn").style.background="#1e293b",ke.querySelector("#bv-det-mode-visual-btn").style.color="#94a3b8",ke.querySelector("#bv-det-mode-visual-btn").style.border="1.5px solid #475569",ke.querySelector("#bv-det-mode-visual-btn").style.boxShadow="none"};const Se=[{targetId:"autolift",clue:"🕵️ Mission 1 (🟢 Substantiv): Find den store hydrauliske autolift, som løfter den blå bil højt op i luften!"},{targetId:"skruenoegle",clue:"🕵️ Mission 2 (🟢 Substantiv): Find skruenøglen, som mekanikeren holder i hånden under bilen for at spænde bolte!"},{targetId:"daek",clue:"🕵️ Mission 3 (🟢 Substantiv): Find dækreolen til venstre, hvor der står både sommerdæk og vinterdæk!"},{targetId:"paafylde",clue:"🕵️ Mission 4 (🔴 Verbum): Hvor hælder mekanikeren frisk motorolie direkte ned i motoren?"},{targetId:"fejlsoege",clue:"🕵️ Mission 5 (🔴 Verbum): Hvor tilslutter mekanikeren diagnosetesteren for at fejlsøge bilens computer?"},{targetId:"spaende",clue:"🕵️ Mission 6 (🔴 Verbum): Hvor sidder lærlingen og spænder hjulboltene fast på det røde baghjul?"},{targetId:"flad",clue:"🕵️ Mission 7 (🟠 Adjektiv): Find det punkterede, flade dæk, som er taget af den røde bil på gulvet!"},{targetId:"slidt",clue:"🕵️ Mission 8 (🟠 Adjektiv): Hvor tjekker mekanikeren de slidte bremseklodser og slidte dele under bilen?"},{targetId:"grundigt",clue:"🕵️ Mission 9 (🔵 Adverbium): Hvor undersøger mekanikeren undervognen grundigt med sin arbejdslampe?"},{targetId:"forsigtigt",clue:"🕵️ Mission 10 (🔵 Adverbium): Hvor hælder mekanikeren olien roligt og forsigtigt, så han ikke spilder på motoren?"}];let O=0,zt=0;const Oe=document.createElement("div");Oe.className="bv-vrimmel-card";const ut=document.createElement("div");ut.style.cssText="background:#1e293b; border:1.5px solid #22c55e; border-radius:16px; padding:1.1rem 1.3rem; margin-bottom:1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;";const Tt=document.createElement("div");Tt.style.cssText="font-size:1.12rem; font-weight:700; color:white; flex:1; min-width:240px;";const a=document.createElement("div");a.style.cssText="background:rgba(34,197,94,0.18); color:#4ade80; border:1px solid #22c55e; padding:0.4rem 0.95rem; border-radius:20px; font-weight:800; white-space:nowrap;",ut.appendChild(Tt),ut.appendChild(a),Oe.appendChild(ut);const Pe=document.createElement("div");Pe.style.cssText="min-height:36px; margin-bottom:0.8rem; font-weight:800; text-align:center; font-size:1.05rem;",Oe.appendChild(Pe);const yt=document.createElement("div");yt.className="bv-stage-viewport";const nt=document.createElement("div");nt.className="bv-stage";const Lt=document.createElement("img");Lt.src="assets/bilvaerksted_vrimmel.jpg",Lt.onerror=()=>{Lt.src="assets/klasse_kontor_vrimmel.jpg"},Lt.alt="Ord-detektiv på bilværkstedet",Lt.className="bv-img",nt.appendChild(Lt);function s(){const r=Se[O];Tt.textContent=r.clue,a.textContent=`Mission ${O+1} / ${Se.length} • Point: ${zt}`,Pe.innerHTML=""}P.forEach(r=>{const i=document.createElement("button");i.type="button",i.className=`bv-hotspot hs-${r.wordClass}`,i.style.left=`${r.x}%`,i.style.top=`${r.y}%`,i.textContent="?",i.title="Hvad er dette? Klik for at svare!",i.onclick=()=>{const M=Se[O];r.id===M.targetId?(zt++,j(r.word),Pe.innerHTML=`<span style="color:#4ade80;">✓ Flot fundet! Det var #${r.num} "${r.word}" (${re[r.wordClass].short}).</span>`,setTimeout(()=>{O=(O+1)%Se.length,s()},1500)):Pe.innerHTML=`<span style="color:#f87171;">✗ Det var "${r.word}" – prøv et andet pegefelt på værkstedet!</span>`},nt.appendChild(i)}),s(),yt.appendChild(nt),Oe.appendChild(yt),Ve.appendChild(Oe),vt.appendChild(Ve);const K=[{badge:"🟢 Substantiver • Værktøj & maskiner",title:"Find 3 redskaber eller maskiner, som mekanikeren bruger til at løfte og skrue med 🔧🏗️",targetCount:3,options:[{text:"en autolift",correct:!0},{text:"en donkraft",correct:!0},{text:"en skruenøgle",correct:!0},{text:"en forrude",correct:!1},{text:"en regning",correct:!1},{text:"heldigvis",correct:!1}]},{badge:"🔴 Verber • Handlinger på liften",title:"Find 3 verber (handlinger), som mekanikeren udfører på selve bilen 🛠️🔎",targetCount:3,options:[{text:"at reparere",correct:!0},{text:"at fejlsøge",correct:!0},{text:"at spænde",correct:!0},{text:"et batteri",correct:!1},{text:"slidt",correct:!1},{text:"en reservedel",correct:!1}]},{badge:"🟠 Adjektiver • Bilens tilstand",title:"Find de 3 adjektiver, der beskriver at noget på bilen er i stykker, tyndt eller uden luft ⚠️🚨",targetCount:3,options:[{text:"slidt",correct:!0},{text:"flad",correct:!0},{text:"defekt",correct:!0},{text:"køreklar",correct:!1},{text:"hurtigt",correct:!1},{text:"en bremse",correct:!1}]},{badge:"🔵 Adverbier • Måde & holdning",title:"Find 3 adverbier, der beskriver HVORDAN mekanikeren arbejder (måde) eller vores holdning 🧤⚡",targetCount:3,options:[{text:"grundigt",correct:!0},{text:"forsigtigt",correct:!0},{text:"heldigvis",correct:!0},{text:"en motor",correct:!1},{text:"at syne",correct:!1},{text:"defekt",correct:!1}]},{badge:"🟢 Substantiver • Bilens vigtige dele",title:"Find 3 dele, der sidder på eller under selve bilen 🚗⚙️",targetCount:3,options:[{text:"en udstødning",correct:!0},{text:"en bremse",correct:!0},{text:"en forrude",correct:!0},{text:"en regning",correct:!1},{text:"at påfylde",correct:!1},{text:"hurtigt",correct:!1}]},{badge:"📖 Målordsdefinition • Forstå ud fra sammenhængen",title:"Find de 3 ord der passer til: 1) Væske der smører motoren, 2) Ny del fra lageret, 3) At hælde væske på 🛢️📦",targetCount:3,options:[{text:"en motorolie",correct:!0},{text:"en reservedel",correct:!0},{text:"at påfylde",correct:!0},{text:"en donkraft",correct:!1},{text:"flad",correct:!1},{text:"en forrude",correct:!1}]},{badge:"📋 Bilsyn & afhentning • Tværs over ordklasser",title:"Find 3 ord der hører til, når bilen er færdig, godkendt og skal betales ved skranken ✅🧾",targetCount:3,options:[{text:"at syne",correct:!0},{text:"køreklar",correct:!0},{text:"en regning",correct:!0},{text:"et fladt dæk",correct:!1},{text:"en donkraft",correct:!1},{text:"defekt",correct:!1}]},{badge:"🛞 Hjulskift • Faste termer i praksis",title:"Find de 3 ord fra forskellige ordklasser, man bruger ved et hjulskift: tingen, handlingen og måden 🛞🔩",targetCount:3,options:[{text:"et dæk (substantiv)",correct:!0},{text:"at skifte (verbum)",correct:!0},{text:"hurtigt (adverbium)",correct:!0},{text:"en forrude (substantiv)",correct:!1},{text:"at påfylde (verbum)",correct:!1},{text:"en udstødning (substantiv)",correct:!1}]}];let x=0;const _=document.createElement("div");_.style.cssText="background:rgba(30,41,59,0.65); border:1px solid rgba(255,255,255,0.1); border-radius:20px; padding:2rem; max-width:840px; margin:0 auto;";function $(){_.innerHTML="";const r=K[x];let i=0;const M=document.createElement("div");M.innerHTML=`
            <div style="display:inline-block; background:#f59e0b; color:#0f172a; font-weight:800; font-size:0.82rem; padding:0.3rem 0.85rem; border-radius:20px; margin-bottom:0.6rem;">
                🕵️ Mission ${x+1} / ${K.length} • ${r.badge}
            </div>
            <h2 style="font-size:1.45rem; color:white; margin:0 0 0.5rem;">${r.title}</h2>
            <p style="color:#94a3b8; margin:0 0 1.5rem;">Vælg alle ${r.targetCount} rigtige svar.</p>
        `,_.appendChild(M);const J=document.createElement("div");J.style.cssText="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:0.9rem; margin-bottom:1.5rem;";const L=document.createElement("div");L.style.cssText="text-align:center; min-height:48px;",Dt([...r.options]).forEach(le=>{const E=document.createElement("button");E.type="button",E.style.cssText="background:#1e293b; border:2px solid #334155; color:white; padding:1.1rem; border-radius:14px; font-size:1.05rem; font-weight:700; cursor:pointer; transition:all 0.2s;",E.textContent=le.text,E.onclick=()=>{E.dataset.done||(le.correct?(E.dataset.done="1",E.style.background="rgba(34, 197, 94, 0.25)",E.style.borderColor="#22c55e",E.style.color="#4ade80",i++,j(le.text.replace(/\s*\(.*?\)/,"")),i===r.targetCount?(L.innerHTML=`
                            <div style="color:#4ade80; font-size:1.2rem; font-weight:800; margin-bottom:0.8rem;">✓ Flot klaret! Du fandt alle ${r.targetCount} målord!</div>
                            <button id="bv-next-mission" style="background:#22c55e; color:#0f172a; border:none; padding:0.75rem 1.5rem; border-radius:12px; font-weight:800; font-size:1rem; cursor:pointer;">
                                ${x<K.length-1?"Næste mission ➔":"Start forfra 🔄"}
                            </button>
                        `,L.querySelector("#bv-next-mission").onclick=()=>{x=(x+1)%K.length,$()}):L.innerHTML=`<div style="color:#4ade80; font-weight:700;">✓ Rigtigt! (${i} af ${r.targetCount} fundet)</div>`):(E.style.background="rgba(239, 68, 68, 0.25)",E.style.borderColor="#ef4444",E.style.color="#f87171",L.innerHTML='<div style="color:#f87171; font-weight:700;">✗ Ikke helt – prøv et andet ord fra værkstedet!</div>',setTimeout(()=>{E.style.background="#1e293b",E.style.borderColor="#334155",E.style.color="white"},700)))},J.appendChild(E)}),_.appendChild(J),_.appendChild(L)}$(),Be.appendChild(_),vt.appendChild(Be),Ae.appendChild(vt);const ce=document.createElement("div");ce.className=`bv-panel ${se==="tab_syn_ant"?"active":""}`,ce.dataset.panel="tab_syn_ant";const y=[{type:"Antonym (Det modsatte)",wordClass:"🟠 Adjektiv",prompt:"Bremseklodserne på bilen er helt <strong>slidte</strong>. Hvad er det modsatte af <em>slidte</em>?",correct:"nye og friske",options:["nye og friske","flade og tomme","defekte og rustne","dyre at syne"],explanation:'"Slidt" betyder brugt ned gennem lang tid – det modsatte er "ny".'},{type:"Antonym (Det modsatte)",wordClass:"🟠 Adjektiv",prompt:"Motoren har en <strong>defekt</strong> del og kan ikke starte. Hvad er bilen, når fejlen er repareret?",correct:"køreklar",options:["køreklar","flad","slidt","punkteret"],explanation:'Når en "defekt" bil er blevet repareret på værkstedet, er den "køreklar" igen.'},{type:"Antonym (Det modsatte)",wordClass:"🔴 Verbum",prompt:"Autoliften <strong>løfter</strong> bilen højt op i luften. Hvad er det modsatte af <em>at løfte</em>?",correct:"at sænke (ned)",options:["at sænke (ned)","at påfylde","at fejlsøge","at syne"],explanation:'Man "løfter" bilen op på liften og "sænker" den forsigtigt ned igen.'},{type:"Antonym (Det modsatte)",wordClass:"🔴 Verbum",prompt:"Mekanikeren <strong>spænder</strong> hjulboltene fast med skruenøglen. Hvad gør han, når hjulet skal af?",correct:"løsner dem",options:["løsner dem","påfylder dem","syner dem","polerer dem"],explanation:'"At spænde" (stramme) og "at løsne" er faste modsætninger, når man arbejder med værktøj.'},{type:"Antonym (Det modsatte)",wordClass:"🔵 Adverbium",prompt:"Lærlingen skifter de fire vinterdæk <strong>hurtigt</strong>. Hvad er det modsatte af <em>hurtigt</em>?",correct:"langsomt",options:["langsomt","grundigt","heldigvis","forsigtigt"],explanation:'"Hurtigt" og "langsomt" er de klassiske mådesadverbier for tempo.'},{type:"Antonym (Det modsatte)",wordClass:"🔵 Holdningsadverbium",prompt:"Skaden på udstødningen er <strong>heldigvis</strong> billig at reparere. Hvad siger man, hvis den er meget dyr?",correct:"desværre",options:["desværre","forsigtigt","hurtigt","grundigt"],explanation:'"Heldigvis" (positiv lettelse) har modpolen "desværre" (beklagelse).'},{type:"Synonym (Samme betydning)",wordClass:"🔴 Verbum",prompt:"Mekanikeren <strong>tjekker</strong> bremser, lygter og dæktryk. Hvilket ord betyder det samme som <em>at tjekke</em>?",correct:"at kontrollere / efterse",options:["at kontrollere / efterse","at punktere","at afbestille","at ødelægge"],explanation:'På et værksted bruges "at tjekke", "at kontrollere" og "at efterse" som synonymer.'},{type:"Synonym (Samme betydning)",wordClass:"🟢 Substantiv",prompt:"Kunden beder om et <strong>pristilbud</strong>, før mekanikeren går i gang. Hvad kalder man også et pristilbud?",correct:"et prisoverslag på reparationen",options:["et prisoverslag på reparationen","en donkraft på hjul","en defekt forrude","en slidt bremseklods"],explanation:'Et "pristilbud" eller "prisoverslag" fortæller kunden, hvad regningen cirka vil lyde på.'},{type:"Synonym (Samme betydning)",wordClass:"🔵 Adverbium",prompt:"Mekanikeren undersøger motoren <strong>grundigt</strong>. Hvilket ord betyder det samme som <em>grundigt</em>?",correct:"nøje / omhyggeligt",options:["nøje / omhyggeligt","tilfældigt","sjusket","fladt"],explanation:'"Grundigt", "nøje" og "omhyggeligt" betyder, at man tjekker alle detaljer.'},{type:"Synonym / Fast fagterm",wordClass:"🟠 Adjektiv + 🟢 Substantiv",prompt:"Hvad betyder den faste vending, at en bil har fået <strong>et fladt dæk</strong>?",correct:"Dækket er punkteret og har tabt luften",options:["Dækket er punkteret og har tabt luften","Dækket er helt nyt og klar til vinter","Bilen har fået ny motorolie på","Forruden har fået et lille stenslag"],explanation:'Et "fladt dæk" betyder, at dækket er punkteret og mangler luft.'}];let xe=0;const de=document.createElement("div");de.style.cssText="background:rgba(30,41,59,0.65); border:1px solid rgba(255,255,255,0.1); border-radius:20px; padding:2rem; max-width:840px; margin:0 auto;";function ee(){de.innerHTML="";const r=y[xe];de.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
                <span style="background:rgba(168,85,247,0.2); color:#d8b4fe; border:1px solid #a855f7; padding:0.3rem 0.85rem; border-radius:20px; font-weight:800; font-size:0.82rem;">
                    🔄 Opgave ${xe+1} / ${y.length} • ${r.type}
                </span>
                <span style="background:rgba(15,23,42,0.8); color:#cbd5e1; padding:0.3rem 0.8rem; border-radius:20px; font-size:0.82rem; font-weight:700;">
                    Ordklasse: ${r.wordClass}
                </span>
            </div>
            <div style="font-size:1.35rem; color:white; line-height:1.5; margin-bottom:1.5rem;">
                ${r.prompt}
            </div>
            <div id="bv-syn-opts" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:0.9rem; margin-bottom:1.2rem;"></div>
            <div id="bv-syn-feedback" style="min-height:56px; text-align:center;"></div>
        `;const i=de.querySelector("#bv-syn-opts"),M=de.querySelector("#bv-syn-feedback");Dt([...r.options]).forEach(J=>{const L=document.createElement("button");L.type="button",L.style.cssText="background:#1e293b; border:2px solid #475569; color:white; padding:1rem 1.2rem; border-radius:14px; font-size:1.05rem; font-weight:700; cursor:pointer; transition:all 0.2s; text-align:center;",L.textContent=J,L.onclick=()=>{J===r.correct?(L.style.background="rgba(34, 197, 94, 0.25)",L.style.borderColor="#22c55e",L.style.color="#4ade80",j(J),M.innerHTML=`
                        <div style="background:rgba(34,197,94,0.15); border:1px solid #22c55e; color:#4ade80; padding:0.9rem; border-radius:12px; margin-bottom:0.8rem; font-weight:600;">
                            ✓ Rigtigt! ${r.explanation}
                        </div>
                        <button id="bv-syn-next" style="background:#22c55e; color:#0f172a; border:none; padding:0.75rem 1.5rem; border-radius:12px; font-weight:800; cursor:pointer;">
                            ${xe<y.length-1?"Næste opgave ➔":"Prøv igen fra start 🔄"}
                        </button>
                    `,M.querySelector("#bv-syn-next").onclick=()=>{xe=(xe+1)%y.length,ee()}):(L.style.background="rgba(239, 68, 68, 0.25)",L.style.borderColor="#ef4444",L.style.color="#f87171",M.innerHTML='<div style="color:#f87171; font-weight:700;">✗ Prøv igen – tænk på betydningen i værkstedet!</div>')},i.appendChild(L)})}ee(),ce.appendChild(de),Ae.appendChild(ce);const f=document.createElement("div");f.className=`bv-panel ${se==="tab_historie"?"active":""}`,f.dataset.panel="tab_historie";const Ee=[{title:"1. Et fladt dæk på vej til arbejde",storyText:"Mandag morgen opdager Jonas, at bilens ene bagdæk er helt fladt. Han kører forsigtigt hen til det lokale autoværksted. Lærlingen løfter bilen med en donkraft, tager det punkterede dæk af og skifter hurtigt til fire vinterdæk. Til sidst spænder han hjulboltene grundigt med en skruenøgle, så bilen igen er køreklar.",questions:[{q:"1. Hvad var problemet med Jonas’ bil mandag morgen?",options:[{text:"Det ene dæk var fladt (punkteret) 🛞",correct:!0},{text:"Forruden var taget ud 🪟",correct:!1},{text:"Regningen var blevet væk 🧾",correct:!1}]},{q:"2. Hvordan kørte Jonas hen til autoværkstedet?",options:[{text:"Forsigtigt (mådesadverbium) 🧤",correct:!0},{text:"Defekt (adjektiv) 🚨",correct:!1},{text:"Med en autolift 🏗️",correct:!1}]},{q:"3. Hvad gør lærlingen til sidst med skruenøglen?",options:[{text:"Han spænder hjulboltene grundigt 🔩",correct:!0},{text:"Han påfylder sprinklervæske på dækket 🫗",correct:!1},{text:"Han skifter forruden 🪟",correct:!1}]}]},{title:"2. Den gule motorlampe lyser",storyText:"Midt på motorvejen begynder en gul advarselslampe at lyse, og motoren hakker. På autoværkstedet åbner mekanikeren motorhjelmen og fejlsøger på bilens computer. Testeren viser, at en lille elektrisk føler er defekt. Heldigvis har værkstedet den rigtige reservedel på hylden, og mekanikeren påfylder også frisk motorolie.",questions:[{q:"1. Hvad gør mekanikeren for at finde årsagen til, at motorlampen lyser?",options:[{text:"Han fejlsøger med en computer/tester 💻",correct:!0},{text:"Han pumper dækkene op 🛞",correct:!1},{text:"Han vasker forruden 🪟",correct:!1}]},{q:"2. Hvorfor er kunden heldig (heldigvis)?",options:[{text:"Fordi værkstedet har den nødvendige reservedel på lager 📦",correct:!0},{text:"Fordi hele motoren skal smides ud ⚙️",correct:!1},{text:"Fordi batteriet er helt fladt 🔋",correct:!1}]},{q:"3. Hvad påfylder mekanikeren til sidst?",options:[{text:"Frisk motorolie 🛢️",correct:!0},{text:"En ny udstødning 💨",correct:!1},{text:"En donkraft ⚙️",correct:!1}]}]},{title:"3. Klargøring til bilsyn",storyText:"Marias bil skal synes i næste uge. Mekanikeren løfter bilen op på autoliften og gennemgår undervognen grundigt. Han ser, at de forreste bremser er meget slidte, og at der er et lille hul i udstødningen. Han reparerer udstødningen og skifter bremseklodserne, så bilen kan gå glat gennem syn.",questions:[{q:"1. Hvorfor løfter mekanikeren bilen op på autoliften?",options:[{text:"For at tjekke undervognen grundigt før bilsyn 🔍",correct:!0},{text:"For at skrive en regning under bilen 🧾",correct:!1},{text:"For at lade batteriet op i loftet 🔋",correct:!1}]},{q:"2. Hvilke to ting under bilen trænger til at blive lavet?",options:[{text:"De slidte bremser og den utætte udstødning 🛑💨",correct:!0},{text:"Forruden og rattet 🪟",correct:!1},{text:"Værktøjskassen og donkraften 🧰",correct:!1}]}]},{title:"4. Stenslag i forruden og et pristilbud",storyText:"En kold vintermorgen vil Peters bil ikke starte, fordi batteriet er fladt, og der er også kommet et stenslag i forruden. Værkstedet giver først Peter et pristilbud. Mekanikeren reparerer stenslaget i forruden og sætter et nyt batteri i. Da Peter henter sin køreklare bil, stemmer regningen præcis med tilbuddet.",questions:[{q:"1. Hvorfor ville Peters bil ikke starte om morgenen?",options:[{text:"Fordi batteriet var fladt (uden strøm) 🔋",correct:!0},{text:"Fordi skruenøglen var slidt 🔧",correct:!1},{text:"Fordi dækkene var nye 🛞",correct:!1}]},{q:"2. Hvad fik Peter, inden mekanikeren gik i gang med arbejdet?",options:[{text:"Et pristilbud (prisoverslag) på arbejdet 🧾",correct:!0},{text:"En ny autolift med hjem 🏗️",correct:!1},{text:"En defekt udstødning 💨",correct:!1}]}]}],Me={mekaniker:"bv:mekaniker",mekanikeren:"bv:mekaniker",lærling:"bv:laerling",lærlingen:"bv:laerling",autolift:"bv:autolift",autoliften:"bv:autolift",motor:"bv:motor",motoren:"bv:motor",motorhjelmen:"bv:motor",dæk:"bv:daek",dækket:"bv:daek",bagdæk:"bv:daek",vinterdæk:"bv:daek",punkterede:"bv:daek",bremser:"bv:bremse",bremseklodserne:"bv:bremse",motorolie:"bv:motorolie",værktøjskassen:"bv:vaerktoejskasse",skruenøgle:"bv:skruenoegle",skruenøglen:"bv:skruenoegle",donkraft:"bv:donkraft",donkraften:"bv:donkraft",batteri:"bv:batteri",batteriet:"bv:batteri",udstødningen:"bv:udstoedning",forruden:"bv:forrude",stenslag:"bv:forrude",stenslaget:"bv:forrude",reservedel:"bv:reservedel",pristilbud:"bv:pristilbud",tilbuddet:"bv:pristilbud",regningen:"bv:regning",autoværksted:"bv:mekaniker",autoværkstedet:"bv:mekaniker",værkstedet:"bv:mekaniker",reparerer:"bv:reparere",skifter:"bv:skifte",tjekker:"bv:tjekke",gennemgår:"bv:tjekke",løfter:"bv:loefte",spænder:"bv:spaende",hjulboltene:"bv:spaende",påfylder:"bv:paafylde",fejlsøger:"bv:fejlsoege",testeren:"bv:fejlsoege",synes:"bv:syne",bilsyn:"bv:syne",syn:"bv:syne",defekt:"bv:defekt",slidte:"bv:slidt",fladt:"bv:flad",køreklar:"bv:koereklar",køreklare:"bv:koereklar",grundigt:"bv:grundigt",forsigtigt:"bv:forsigtigt",hurtigt:"bv:hurtigt",heldigvis:"bv:heldigvis",morgen:"lno:morgen",vintermorgen:"lno:morgen",bil:"lno:bil",bilen:"lno:bil",bilens:"lno:bil",motorvejen:"lno:motorvej",computer:"lno:computer",hylden:"lno:hylde",uge:"lno:uge",kører:"lno:koere",tager:"lno:tage",åbner:"lno:aabne",starte:"lno:starte",henter:"lno:hente",gul:"lno:gul",lille:"lno:lille",kold:"lno:kold",nyt:"lno:ny",frisk:"lno:ny"},Ze=Object.keys(Me).sort((r,i)=>i.length-r.length),Kt=new RegExp(`(?<![\\wæøåÆØÅ])(${Ze.join("|")})(?![\\wæøåÆØÅ])`,"gi");function p(r){return r.replace(Kt,i=>{const M=Me[i.toLowerCase()];if(!M)return i;const[J,L]=M.split(":");if(J==="bv"){const le=P.find(t=>t.id===L),E=le?`Klik for forklaring & oversættelse af '${le.word}' (Målord på Bilværkstedet)`:"Klik for oversættelse";return`<span class="bv-story-word-link bv-link-workshop" data-link-type="bv" data-word-id="${L}" title="${E}" style="background:rgba(56,189,248,0.16); color:#7dd3fc; border-bottom:2px dashed #38bdf8; padding:0.05rem 0.35rem; border-radius:6px; font-weight:700; cursor:pointer; transition:all 0.15s; white-space:nowrap;">${i} <small style="font-size:0.72em;">🔧</small></span>`}else{const le=oe[L],E=le?`Klik for forklaring & oversættelse af '${le.word}' (${le.surface})`:"Klik for oversættelse";return`<span class="bv-story-word-link bv-link-lno" data-link-type="lno" data-word-id="${L}" title="${E}" style="background:rgba(168,85,247,0.16); color:#d8b4fe; border-bottom:2px dashed #a855f7; padding:0.05rem 0.35rem; border-radius:6px; font-weight:700; cursor:pointer; transition:all 0.15s; white-space:nowrap;">${i} <small style="font-size:0.72em;">📚</small></span>`}})}let V=0;const te=document.createElement("div");te.style.cssText="max-width:860px; margin:0 auto; background:rgba(30,41,59,0.65); border:1px solid rgba(255,255,255,0.1); border-radius:20px; padding:1.8rem;";function fe(){te.innerHTML="";const r=Ee[V],i=document.createElement("div");i.style.cssText="display:flex; gap:0.5rem; flex-wrap:wrap; justify-content:center; margin-bottom:1.2rem;",Ee.forEach((le,E)=>{const t=document.createElement("button");t.type="button",t.style.cssText=`padding:0.55rem 1rem; border-radius:12px; font-weight:700; font-size:0.9rem; cursor:pointer; border:2px solid ${E===V?"#38bdf8":"#334155"}; background:${E===V?"#0284c7":"#1e293b"}; color:white;`,t.textContent=le.title,t.onclick=()=>{V=E,fe()},i.appendChild(t)}),te.appendChild(i);const M=document.createElement("div");M.style.cssText="background:rgba(15,23,42,0.85); border:1px solid rgba(56,189,248,0.3); border-radius:12px; padding:0.75rem 1rem; margin-bottom:1.1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; font-size:0.86rem;";const J=Te();M.innerHTML=`
            <div style="display:flex; flex-wrap:wrap; gap:0.8rem; align-items:center; color:#cbd5e1;">
                <span>💡 <strong>Klik på de markerede ord i historien for oversættelse & forklaring:</strong></span>
                <span style="background:rgba(56,189,248,0.16); color:#7dd3fc; border-bottom:2px dashed #38bdf8; padding:0.1rem 0.45rem; border-radius:6px; font-weight:700;">Målord fra Bilværksted 🔧</span>
                <span style="background:rgba(168,85,247,0.16); color:#d8b4fe; border-bottom:2px dashed #a855f7; padding:0.1rem 0.45rem; border-radius:6px; font-weight:700;">Øvrige ord fra "Lær nye ord" 📚</span>
            </div>
            <div style="display:flex; align-items:center; gap:0.4rem;">
                <span style="color:#94a3b8; font-weight:700;">🌍 Sprog:</span>
                <select id="bv-story-trans-lang" style="background:#1e293b; color:white; border:1px solid #38bdf8; border-radius:8px; padding:0.25rem 0.5rem; font-size:0.8rem; font-weight:700; cursor:pointer;">
                    ${ne.map(le=>`<option value="${le.code}" ${le.code===J?"selected":""}>${le.label}</option>`).join("")}
                </select>
            </div>
        `,M.querySelector("#bv-story-trans-lang").onchange=le=>{qe(le.target.value)},te.appendChild(M);const L=document.createElement("div");L.style.cssText="background:#0f172a; border-left:4px solid #38bdf8; padding:1.3rem; border-radius:14px; margin-bottom:1.5rem;",L.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.8rem;">
                <h3 style="margin:0; color:#38bdf8; font-size:1.25rem;">📖 ${r.title}</h3>
                <button id="bv-listen-story" style="background:#2563eb; color:white; border:none; padding:0.45rem 1rem; border-radius:20px; font-weight:700; cursor:pointer;">🔊 Lyt til historien</button>
            </div>
            <p id="bv-story-paragraph" style="margin:0; font-size:1.12rem; line-height:1.95; color:#f1f5f9;">${p(r.storyText)}</p>
        `,L.querySelector("#bv-listen-story").onclick=()=>j(r.storyText),L.querySelectorAll(".bv-story-word-link").forEach(le=>{le.onclick=E=>{E.stopPropagation();const t=le.dataset.linkType,o=le.dataset.wordId;if(t==="bv"){const l=P.find(h=>h.id===o);l&&S(l,!1)}else if(t==="lno"){const l=oe[o];l&&S(l,!0)}}}),te.appendChild(L),r.questions.forEach(le=>{const E=document.createElement("div");E.style.cssText="background:#1e293b; border-radius:14px; padding:1.2rem; margin-bottom:1rem; border:1px solid rgba(255,255,255,0.08);",E.innerHTML=`<div style="font-weight:800; font-size:1.05rem; margin-bottom:0.8rem; color:white;">${le.q}</div>`;const t=document.createElement("div");t.style.cssText="display:flex; flex-wrap:wrap; gap:0.6rem;",le.options.forEach(o=>{const l=document.createElement("button");l.type="button",l.style.cssText="background:#334155; color:white; border:none; padding:0.6rem 1.1rem; border-radius:10px; font-weight:700; cursor:pointer; transition:all 0.2s;",l.textContent=o.text,l.onclick=()=>{o.correct?(l.style.background="#22c55e",l.style.color="#0f172a",j(o.text.replace(/[^\w\sæøåÆØÅ()-]/g,""))):l.style.background="#ef4444"},t.appendChild(l)}),E.appendChild(t),te.appendChild(E)})}fe(),f.appendChild(te),Ae.appendChild(f);const Q=document.createElement("div");Q.className=`bv-panel ${se==="tab_saetning"?"active":""}`,Q.dataset.panel="tab_saetning";const R=document.createElement("div");R.style.cssText="max-width:940px; margin:0 auto; background:rgba(30,41,59,0.7); border:1px solid rgba(255,255,255,0.1); border-radius:20px; padding:1.8rem;";const A=document.createElement("div");A.style.cssText="display:flex; justify-content:center; gap:0.8rem; margin-bottom:1.5rem; flex-wrap:wrap;";const F=document.createElement("button");F.style.cssText="background:#0284c7; color:white; border:none; padding:0.7rem 1.3rem; border-radius:12px; font-weight:800; cursor:pointer;",F.textContent="🛠️ Byg sætninger med alle 4 ordklasser";const c=document.createElement("button");c.style.cssText="background:#1e293b; color:#cbd5e1; border:1px solid #475569; padding:0.7rem 1.3rem; border-radius:12px; font-weight:800; cursor:pointer;",c.textContent="🧩 Sætnings-puslespil (8 opgaver)",A.appendChild(F),A.appendChild(c),R.appendChild(A);const Xe=document.createElement("div"),lt=document.createElement("div");lt.style.display="none",F.onclick=()=>{Xe.style.display="block",lt.style.display="none",F.style.background="#0284c7",F.style.color="white",c.style.background="#1e293b",c.style.color="#cbd5e1"},c.onclick=()=>{Xe.style.display="none",lt.style.display="block",c.style.background="#0284c7",c.style.color="white",F.style.background="#1e293b",F.style.color="#cbd5e1"};const or=[{label:"1. Hvem? (🟢 Person på værkstedet)",color:"#22c55e",options:["Jeg","Mekanikeren","Lærlingen","Vi"]},{label:"2. Handling (🔴 Verbum)",color:"#ef4444",options:["tjekker","skifter","reparerer","spænder","løfter"]},{label:"3. Hvordan / Holdning? (🔵 Adverbium)",color:"#38bdf8",options:["hurtigt","grundigt","forsigtigt","heldigvis"]},{label:"4. Hvad? (🟠 Adjektiv + 🟢 Substantiv)",color:"#f97316",options:["det flade dæk","de slidte bremser","de fire hjul","det nye batteri","den defekte udstødning"]},{label:"5. Hvor / Med hvad? (🟢 Værkstedsudtryk)",color:"#a855f7",options:["på liften","med en skruenøgle","i hal to","før bilsyn"]}],Ne=or.map(r=>r.options[0]),wt=document.createElement("div");wt.style.cssText="background:#0f172a; border:2px solid #334155; border-radius:16px; padding:1.3rem; text-align:center; margin-bottom:1.4rem;";function Vt(){const r=`${Ne[0]} ${Ne[1]} ${Ne[2]} ${Ne[3]} ${Ne[4]}.`;wt.innerHTML=`
            <div style="font-size:0.8rem; color:#94a3b8; text-transform:uppercase; font-weight:800; margin-bottom:0.4rem;">DIN HVERDAGSSÆTNING PÅ VÆRKSTEDET (ALLE 4 ORDKLASSER):</div>
            <div style="font-size:1.35rem; font-weight:800; margin-bottom:0.9rem; line-height:1.45;">
                <span style="color:#4ade80;">${Ne[0]}</span>
                <span style="color:#f87171;">${Ne[1]}</span>
                <span style="color:#38bdf8;">${Ne[2]}</span>
                <span style="color:#fb923c;">${Ne[3]}</span>
                <span style="color:#c084fc;">${Ne[4]}</span>.
            </div>
            <button id="bv-free-listen" style="background:#2563eb; color:white; border:none; padding:0.6rem 1.3rem; border-radius:20px; font-weight:700; cursor:pointer;">🔊 Lyt til sætningen</button>
        `,wt.querySelector("#bv-free-listen").onclick=()=>j(r)}Xe.appendChild(wt),or.forEach((r,i)=>{const M=document.createElement("div");M.style.cssText=`background:rgba(15,23,42,0.55); border-left:4px solid ${r.color}; border-radius:12px; padding:0.9rem 1.1rem; margin-bottom:0.85rem;`,M.innerHTML=`<div style="font-weight:800; font-size:0.92rem; color:${r.color}; margin-bottom:0.55rem;">${r.label}</div>`;const J=document.createElement("div");J.style.cssText="display:flex; flex-wrap:wrap; gap:0.45rem;",r.options.forEach(L=>{const le=document.createElement("button");le.type="button",le.style.cssText=`background:${Ne[i]===L?r.color:"#1e293b"}; color:${Ne[i]===L?"#0f172a":"#e2e8f0"}; border:1px solid ${r.color}; padding:0.45rem 0.9rem; border-radius:10px; font-weight:700; font-size:0.9rem; cursor:pointer;`,le.textContent=L,le.onclick=()=>{Ne[i]=L,Array.from(J.children).forEach(E=>{E.style.background="#1e293b",E.style.color="#e2e8f0"}),le.style.background=r.color,le.style.color="#0f172a",Vt()},J.appendChild(le)}),M.appendChild(J),Xe.appendChild(M)}),Vt();const Et=[{hint:"1. Saml sætningen om at tjekke de slidte bremser:",parts:["Først","tjekker","jeg","de slidte bremser","på liften"]},{hint:"2. Saml sætningen om at skifte det flade dæk hurtigt:",parts:["Jeg","skifter","hurtigt","det flade dæk","med en donkraft"]},{hint:"3. Saml sætningen om at fylde motorolie på:",parts:["Jeg","påfylder","forsigtigt","fire liter motorolie","på motoren"]},{hint:"4. Saml sætningen om at spænde hjulboltene til sidst:",parts:["Til sidst","spænder","jeg","hjulboltene","grundigt"]},{hint:"5. Saml sætningen om et fladt batteri:",parts:["Batteriet","er","helt fladt","så jeg skifter","det nu"]},{hint:"6. Saml sætningen om reservedelen på hylden:",parts:["Vi","har","heldigvis","den rigtige reservedel","på hylden"]},{hint:"7. Saml sætningen om en køreklar bil:",parts:["Nu","er","bilen","helt køreklar","til bilsyn"]},{hint:"8. Saml sætningen om at hente mester til kunden:",parts:["Lige","to minutter","jeg","henter","mester nu"]}];let Ot=0,Ct=[];function Wt(){lt.innerHTML="";const r=Et[Ot];Ct=new Array(r.parts.length).fill(null);const i=document.createElement("div");i.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.8rem;">
                <span style="color:#38bdf8; font-weight:800;">🧩 Puslespil ${Ot+1} / ${Et.length}</span>
                <button id="bv-pz-reset" style="background:#334155; color:white; border:none; padding:0.4rem 0.85rem; border-radius:8px; font-weight:700; cursor:pointer;">🔄 Nulstil</button>
            </div>
            <div style="font-size:1.15rem; font-weight:700; color:white; margin-bottom:1rem;">${r.hint}</div>
        `,lt.appendChild(i);const M=document.createElement("div");M.style.cssText="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:0.65rem; margin-bottom:1.2rem;";const J=document.createElement("div");J.style.cssText="display:flex; flex-wrap:wrap; gap:0.55rem; justify-content:center; background:#0f172a; padding:1rem; border-radius:12px; margin-bottom:1rem;";const L=document.createElement("div");L.style.cssText="text-align:center; min-height:48px;";const le=Dt([...r.parts]);function E(){M.innerHTML="",Ct.forEach((t,o)=>{const l=document.createElement("div");l.style.cssText=`background:${t?"#1e293b":"#0f172a"}; border:2px ${t?"solid #38bdf8":"dashed #475569"}; border-radius:12px; padding:0.8rem; min-height:60px; display:flex; align-items:center; justify-content:center; font-weight:800; color:white; cursor:pointer; text-align:center;`,l.innerHTML=t?`${t} <span style="margin-left:0.4rem; color:#94a3b8; font-size:0.75rem;">✕</span>`:`<span style="color:#64748b; font-size:0.82rem;">Led ${o+1}</span>`,l.onclick=()=>{Ct[o]&&(Ct[o]=null,L.innerHTML="",E())},M.appendChild(l)}),J.innerHTML="",le.forEach(t=>{const o=Ct.includes(t),l=document.createElement("button");l.type="button",l.style.cssText=`background:#334155; color:white; border:1.5px solid #64748b; padding:0.6rem 1rem; border-radius:10px; font-weight:700; cursor:pointer; opacity:${o?"0.25":"1"}; pointer-events:${o?"none":"auto"};`,l.textContent=t,l.onclick=()=>{const h=Ct.indexOf(null);if(h!==-1&&(Ct[h]=t,E(),!Ct.includes(null))){const d=Ct.every((v,me)=>v===r.parts[me]),W=r.parts.join(" ")+".";d?(j(W),L.innerHTML=`
                                    <div style="color:#4ade80; font-weight:800; font-size:1.1rem; margin-bottom:0.6rem;">✓ Helt rigtigt! "${W}"</div>
                                    <button id="bv-pz-next" style="background:#22c55e; color:#0f172a; border:none; padding:0.65rem 1.3rem; border-radius:10px; font-weight:800; cursor:pointer;">Næste puslespil ➔</button>
                                `,L.querySelector("#bv-pz-next").onclick=()=>{Ot=(Ot+1)%Et.length,Wt()}):L.innerHTML='<div style="color:#f87171; font-weight:700;">✗ Ordstillingen passer ikke helt endnu – klik på et led for at flytte det!</div>'}},J.appendChild(l)})}i.querySelector("#bv-pz-reset").onclick=()=>{Ct=new Array(r.parts.length).fill(null),L.innerHTML="",E()},E(),lt.appendChild(M),lt.appendChild(J),lt.appendChild(L)}Wt(),R.appendChild(Xe),R.appendChild(lt),Q.appendChild(R),Ae.appendChild(Q);const mr=document.createElement("div");mr.className=`bv-panel ${se==="tab_dialog"?"active":""}`,mr.dataset.panel="tab_dialog";const kt=[{title:"Dialog 1: Indlevering af bil med slidte bremser",context:"En kunde kommer ind på autoværkstedet om morgenen, fordi bremserne siger en mærkelig lyd.",lines:[{speaker:"Kunde",roleClass:"speaker-kunde",text:"Godmorgen! Min bil siger en høj, skrabende lyd, hver gang jeg træder på bremsen."},{speaker:"Mekaniker",roleClass:"speaker-mekaniker",text:"Godmorgen! Det lyder som om, at dine bremseklodser er slidte. Lad os løfte bilen op på autoliften og tjekke det."},{speaker:"Kunde",roleClass:"speaker-kunde",text:"Tak! Kan I også tjekke motorolien og dæktrykket, nu hvor bilen alligevel er på værksted?"},{speaker:"Mekaniker",roleClass:"speaker-mekaniker",text:"Selvfølgelig, vi gennemgår hele bilen grundigt og ringer til dig med et pristilbud, før vi skifter nogen reservedele."},{speaker:"Kunde",roleClass:"speaker-kunde",text:"Super, her er bilnøglen og mit telefonnummer. Hvornår tror du, at bilen er køreklar?"},{speaker:"Mekaniker",roleClass:"speaker-mekaniker",text:"Hvis vi har bremseklodserne på lager, er den heldigvis køreklar allerede inden klokken 15 i eftermiddag."}],difficultWords:[{id:"d1_skrabende",word:"en skrabende lyd",da:"En ru, skurrende lyd, når metal gnider mod metal.",trans:{en:"a scraping / grinding sound",de:"ein kratzendes / schleifendes Geräusch",es:"un ruido chirriante / de roce",pt:"um barulho de raspagem",tr:"sürtünme / kazıma sesi",ar:"صوت احتكاك / كشط معدني",fa:"صدای سایش / خراشیدگی",ku:"dengê xirxirê / lêketinê",ur:"رگڑنے کی آواز",ru:"скрежещущий звук",uk:"скреготливий звук",zh:"刺耳的摩擦声 / 刮擦声",vi:"tiếng cọ xát / tiếng ken két",th:"เสียงเสียดสี / เสียงครูด",ne:"घोटिएको / करकर आवाज",ps:"د سولېدو / خرخر غږ"}},{id:"d1_traeder",word:"træder på bremsen",da:"Trykker foden ned på bremsepedalen for at bremse bilen.",trans:{en:"steps on the brake pedal",de:"auf die Bremse tritt",es:"pisa el freno",pt:"pisa no freio",tr:"frene basıyor",ar:"يضغط على دواسة الفرامل",fa:"پدال ترمز را فشار می‌دهد",ku:"pê li frenê dike",ur:"بریک پر پاؤں رکھتا ہے",ru:"нажимает на тормоз",uk:"натискає на гальма",zh:"踩刹车",vi:"đạp phanh",th:"เหยียบเบรก",ne:"ब्रेक थिच्छ (पाउले)",ps:"بریک وهي (پښه پرې ږدي)"}},{id:"d1_bremseklodser",word:"slidte bremseklodser",da:"Bremsebelægninger, der er blevet tynde efter lang tids brug og skal skiftes.",trans:{en:"worn-out brake pads",de:"abgenutzte Bremsbeläge",es:"pastillas de freno desgastadas",pt:"pastilhas de freio gastas",tr:"aşınmış fren balataları",ar:"تيل / فحمات فرامل متآكلة",fa:"لنت‌های ترمز فرسوده",ku:"balatayên frenê yên mehîyayî",ur:"گھسے ہوئے بریک پیڈز",ru:"изношенные тормозные колодки",uk:"зношені гальмівні колодки",zh:"磨损的刹车片",vi:"má phanh bị mòn",th:"ผ้าเบรกที่สึกหรอ",ne:"खिएको ब्रेक प्याड",ps:"سولېدلي بریک پیډونه"}},{id:"d1_autolift",word:"en autolift",da:"Hydraulisk lift, der løfter bilen op, så mekanikeren kan arbejde under den.",trans:{en:"a car lift / vehicle hoist",de:"eine Hebebühne",es:"un elevador de coches",pt:"um elevador automotivo",tr:"araç kaldırma lifti",ar:"رافعة سيارات هيدروليكية",fa:"جک بالابر خودرو",ku:"lîfta erebeyan",ur:"گاڑی اٹھانے والی لفٹ",ru:"автомобильный подъёмник",uk:"автомобільний підйомник",zh:"汽车举升机",vi:"cầu nâng ô tô",th:"ลิฟต์ยกรถ",ne:"गाडी उठाउने लिफ्ट",ps:"د موټر پورته کولو لفټ"}},{id:"d1_daektryk",word:"dæktrykket",da:"Mængden af lufttryk inde i bilens dæk.",trans:{en:"the tire pressure",de:"der Reifendruck",es:"la presión de los neumáticos",pt:"a pressão dos pneus",tr:"lastik basıncı",ar:"ضغط الهواء في الإطارات",fa:"فشار باد لاستیک‌ها",ku:"pestana hewayê ya tekeran",ur:"ٹائروں میں ہوا کا دباؤ",ru:"давление в шинах",uk:"тиск у шинах",zh:"胎压（轮胎气压）",vi:"áp suất lốp xe",th:"ลมยาง / ความดันลมยาง",ne:"टायरको हावाको चाप",ps:"د ټایرونو د هوا فشار"}},{id:"d1_pristilbud",word:"et pristilbud",da:"Et overslag over, hvad reparationen vil koste, før arbejdet starter.",trans:{en:"a price quote / cost estimate",de:"ein Preisangebot / Kostenvoranschlag",es:"un presupuesto",pt:"um orçamento",tr:"fiyat teklifi",ar:"عرض سعر / تقدير التكلفة",fa:"پیشنهاد قیمت / برآورد هزینه",ku:"pêşniyara bihayê",ur:"قیمت کا تخمینہ",ru:"ценовое предложение / смета",uk:"цінова пропозиція / кошторис",zh:"报价 / 维修估价",vi:"báo giá sửa chữa",th:"ใบเสนอราคา / ประเมินราคา",ne:"मूल्य प्रस्ताव (अनुमानित खर्च)",ps:"د بیې وړاندیز (اټکل)"}},{id:"d1_reservedele",word:"reservedele",da:"Nye bildele, som sættes i bilen i stedet for de ødelagte dele.",trans:{en:"spare parts / replacement parts",de:"Ersatzteile",es:"repuestos / piezas de recambio",pt:"peças de reposição",tr:"yedek parçalar",ar:"قطع غيار",fa:"قطعات یدکی",ku:"parçeyên yedek",ur:"اضافی پرزے (اسپیئر پارٹس)",ru:"запчасти",uk:"запчастини",zh:"备用零件 / 配件",vi:"phụ tùng thay thế",th:"อะไหล่รถยนต์",ne:"स्पेयर पार्ट्स (पार्टपुर्जा)",ps:"پرزې (اضافي پرزې)"}},{id:"d1_paa_lager",word:"på lager / køreklar",da:"Hjemme på værkstedets hylde / klar og sikker til at køre på vejen igen.",trans:{en:"in stock / ready to drive",de:"auf Lager / fahrbereit",es:"en stock / listo para conducir",pt:"em estoque / pronto para rodar",tr:"stokta (depoda) / sürüşe hazır",ar:"متوفر في المخزن / جاهز للقيادة",fa:"موجود در انبار / آماده حرکت",ku:"li embarê هەیە / amade ji bo ajotinê",ur:"اسٹاک میں موجود / چلنے کے لیے تیار",ru:"в наличии на складе / готовый к поездке",uk:"в наявності на складі / готовий до поїздки",zh:"有现货 / 修好可上路",vi:"có sẵn trong kho / sẵn sàng lăn bánh",th:"มีของในสต็อก / พร้อมใช้งาน",ne:"स्टकमा छ / चलाउन तयार",ps:"په ګودام کې شته / د چلولو لپاره چمتو"}}]},{title:"Dialog 2: Telefonopkald om pristilbud og defekt udstødning",context:"Mekanikeren ringer til kunden efter at have fejlsøgt bilen på autoliften.",lines:[{speaker:"Mekaniker",roleClass:"speaker-mekaniker",text:"Hej Sofie, det er Anders fra autoværkstedet. Vi har nu haft din bil oppe på liften og fejlsøgt den."},{speaker:"Kunde",roleClass:"speaker-kunde",text:"Hej Anders! Hvad fandt I ud af? Er det noget alvorligt med motoren?"},{speaker:"Mekaniker",roleClass:"speaker-mekaniker",text:"Motoren fejler heldigvis ingenting, men der er gået hul på den bagerste del af udstødningen, og batteriet er næsten fladt."},{speaker:"Kunde",roleClass:"speaker-kunde",text:"Nå for søren, det forklarer jo, hvorfor bilen larmede! Hvad vil det koste at reparere?"},{speaker:"Mekaniker",roleClass:"speaker-mekaniker",text:"En ny udstødning og et nyt batteri inklusive arbejdsløn og moms bliver 3.400 kroner i alt."},{speaker:"Kunde",roleClass:"speaker-kunde",text:"Det lyder rimeligt. I må meget gerne skifte begge dele, så bilen bliver klar til bilsyn."}],difficultWords:[{id:"d2_fejlsoegt",word:"har fejlsøgt den",da:"Har undersøgt bilen systematisk for at finde ud af, hvad der er galt.",trans:{en:"have diagnosed / troubleshot it",de:"haben die Fehlersuche durchgeführt",es:"lo hemos diagnosticado",pt:"fizemos o diagnóstico de falhas",tr:"arıza tespitini yaptık",ar:"قمنا بفحص وتشخيص الأعطال",fa:"آن را عیب‌یابی کرده‌ایم",ku:"me lêgerîna arîzeyê kir",ur:"اس کی خرابی تلاش کر لی ہے",ru:"провели диагностику неисправностей",uk:"провели діагностику несправностей",zh:"已经进行了故障排查",vi:"đã chẩn đoán lỗi",th:"ได้ตรวจหาจุดเสียแล้ว",ne:"खराबी पत्ता लगायौं",ps:"موږ یې عوارض ولټول"}},{id:"d2_alvorligt",word:"noget alvorligt",da:"Et stort, farligt eller dyrt problem.",trans:{en:"something serious",de:"etwas Ernstes",es:"algo grave / serio",pt:"algo grave / sério",tr:"ciddi bir şey",ar:"شيء خطير / جدي",fa:"مشکل جدی",ku:"tiştekî cidî / گران",ur:"کوئی سنگین (بڑا) مسئلہ",ru:"что-то серьёзное",uk:"щось серйозне",zh:"严重的问题",vi:"điều gì đó nghiêm trọng",th:"เรื่องร้ายแรง / ปัญหาใหญ่",ne:"केही गम्भीर समस्या",ps:"کومه جدي ستونزه"}},{id:"d2_fejler_ingenting",word:"fejler ingenting",da:"Virker helt som den skal; har ingen fejl.",trans:{en:"has nothing wrong with it",de:"hat keinerlei Fehler / ist völlig in Ordnung",es:"no tiene ningún fallo",pt:"não tem nada de errado",tr:"hiçbir sorunu yok",ar:"لا يعاني من أي عطل (سليم تماماً)",fa:"هیچ ایرادی ندارد",ku:"ti kêmasî تێda tune",ur:"بالکل ٹھیک ہے (کوئی خرابی نہیں)",ru:"полностью исправен",uk:"повністю справний",zh:"没有任何毛病",vi:"không bị sao cả (hoàn toàn tốt)",th:"ไม่ได้เสียเลย / ปกติดีทุกอย่าง",ne:"केही पनि बिग्रिएको छैन",ps:"هیڅ عوارض نه لري"}},{id:"d2_udstoedning",word:"hul på udstødningen",da:"Utæthed i røret under bilen, så bilen larmer meget, når man kører.",trans:{en:"a hole in the exhaust pipe",de:"ein Loch im Auspuff",es:"un agujero en el tubo de escape",pt:"um furo no escapamento",tr:"egzozda delik",ar:"ثقب في عادم السيارة (الشكمان)",fa:"سوراخ در اگزوز",ku:"qul di egzozê de",ur:"سائلنسر (ایگزاسٹ) میں سوراخ",ru:"дыра в глушителе (выхлопной трубе)",uk:"дірка у вихлопній трубі (глушнику)",zh:"排气管破了个洞",vi:"thủng ống xả",th:"ท่อไอเสียรั่ว / เป็นรู",ne:"साइलेन्सरमा प्वाल परेको",ps:"په سلنسر کې سوری شوی"}},{id:"d2_fladt_batteri",word:"batteriet er næsten fladt",da:"Bilens batteri har næsten ikke mere strøm tilbage.",trans:{en:"the battery is almost dead / flat",de:"die Batterie ist fast leer",es:"la batería está casi descargada",pt:"a bateria está quase arriada / sem carga",tr:"akü neredeyse bitmiş",ar:"البطارية شبه فارغة من الشحن",fa:"باتری تقریباً خوابیده (خالی) است",ku:"baterî hema hema vala bûye",ur:"بیٹری تقریباً ختم (ڈاؤن) ہے",ru:"аккумулятор почти разряжен",uk:"акумулятор майже розряджений",zh:"电瓶快没电了",vi:"ắc quy gần hết điện",th:"แบตเตอรี่เกือบหมดไฟ",ne:"ब्याट्रीको चार्ज झन्डै सकिएको छ",ps:"بطرۍ نږدې خالي شوې ده"}},{id:"d2_larmede",word:"bilen larmede",da:"Bilen lavede en meget høj støj.",trans:{en:"the car made a loud noise",de:"das Auto hat Lärm gemacht",es:"el coche hacía mucho ruido",pt:"o carro estava fazendo barulho",tr:"araba gürültü yapıyordu",ar:"كانت السيارة تصدر ضجيجاً عالياً",fa:"ماشین صدای بلندی می‌داد",ku:"erebeyê dengê bilind derdixist",ur:"گاڑی بہت شور کر رہی تھی",ru:"машина сильно шумела",uk:"машина сильно шуміла",zh:"车子发出很大的噪音",vi:"xe phát ra tiếng ồn lớn",th:"รถส่งเสียงดังมาก",ne:"गाडीले ठूलो आवाज निकाल्यो",ps:"موټر ډېر شور کاوه"}},{id:"d2_arbejdsloen_moms",word:"inklusive arbejdsløn og moms",da:"Prisen er med både mekanikerens arbejdstimer og 25% skat (moms) indregnet.",trans:{en:"including labor cost and VAT (tax)",de:"inklusive Arbeitslohn und Mehrwertsteuer",es:"incluyendo mano de obra e IVA",pt:"incluindo mão de obra e impostos (IVA)",tr:"işçilik ücreti ve KDV dahil",ar:"شاملاً أجور العمل وضريبة القيمة المضافة",fa:"به همراه اجرت کار و مالیات بر ارزش افزوده",ku:"bi heqdestê kar û باجê (KDV) ve",ur:"مزدوری اور ٹیکس (مومس) سمیت",ru:"включая стоимость работы и НДС",uk:"включаючи вартість роботи та ПДВ",zh:"包含人工费和增值税",vi:"bao gồm tiền công thợ và thuế VAT",th:"รวมค่าแรงช่างและภาษีมูลค่าเพิ่มแล้ว",ne:"ज्याला र भ्याट (कर) सहित",ps:"د مزدورۍ او مالیې په ګډون"}},{id:"d2_bilsyn",word:"klar til bilsyn",da:"Klar til den lovpligtige sikkerhedskontrol i synshallen.",trans:{en:"ready for mandatory vehicle inspection (MOT)",de:"bereit für den TÜV / die Hauptuntersuchung",es:"listo para la inspección técnica (ITV)",pt:"pronto para a inspeção veicular",tr:"araç muayenesine (TÜV) hazır",ar:"جاهز للفحص الفني الدوري",fa:"آماده برای معاینه فنی خودرو",ku:"amade ji bo muayeneya erebeyê",ur:"گاڑی کے سرکاری معائنے (پاسنگ) کے لیے تیار",ru:"готов к техосмотру",uk:"готовий до техогляду",zh:"准备好通过车辆年检",vi:"sẵn sàng cho kỳ đăng kiểm xe",th:"พร้อมสำหรับการตรวจสภาพรถ",ne:"सवारी जाँचपासका लागि तयार",ps:"د موټر تخنیکي معاینې ته چمتو"}}]},{title:"Dialog 3: Hurtigt hjulskift ved punktering",context:"En bilist kommer ind med et fladt dæk, og mester og lærling hjælper med det samme.",lines:[{speaker:"Kunde",roleClass:"speaker-kunde",text:"Undskyld, har I tid til at hjælpe mig? Mit højre forhjul er næsten helt fladt!"},{speaker:"Mester",roleClass:"speaker-mester",text:"Ja, kør bare bilen forsigtigt ind i hal 2, så kigger vores lærling på dækket med det samme."},{speaker:"Lærling",roleClass:"speaker-laerling",text:"Jeg har løftet bilen med donkraften. Der sidder desværre en stor skrue midt i dækket."},{speaker:"Kunde",roleClass:"speaker-kunde",text:"Kan dækket lappes, eller er jeg nødt til at få skiftet til mine vinterdæk nu?"},{speaker:"Mester",roleClass:"speaker-mester",text:"Dækmønstret på dine sommerdæk er alligevel ret slidt, så det bedste er at skifte til vinterdæk nu."},{speaker:"Lærling",roleClass:"speaker-laerling",text:"Jeg skifter alle fire hjul hurtigt og spænder boltene efter med skruenøglen, så er du videre om 20 minutter!"}],difficultWords:[{id:"d3_forhjul",word:"højre forhjul er fladt",da:"Hjulet foran i højre side har tabt luften (er punkteret).",trans:{en:"the front right tire is flat",de:"das rechte Vorderrad ist platt",es:"la rueda delantera derecha está pinchada",pt:"o pneu dianteiro direito está furado",tr:"sağ ön tekerlek patlak (inik)",ar:"الإطار الأمامي الأيمن مفرغ من الهواء",fa:"چرخ جلوی سمت راست پنچر است",ku:"tekerê pêşiyê yê rastê teqiyaye",ur:"دائیں طرف کا اگلا ٹائر پنچر ہے",ru:"правое переднее колесо спущено",uk:"праве переднє колесо спущене",zh:"右前轮瘪了（漏气了）",vi:"bánh trước bên phải bị xẹp",th:"ล้อหน้าขวาแบน",ne:"दायाँतिरको अगाडिको पाङ्ग्रा पन्चर छ",ps:"ښی مخکینی ټایر پنچر شوی دی"}},{id:"d3_donkraft",word:"løftet bilen med donkraften",da:"Hævet bilen fra gulvet med en lille mekanisk/hydraulisk løfter.",trans:{en:"lifted the car with the jack",de:"das Auto mit dem Wagenheber angehoben",es:"levantado el coche con el gato",pt:"levantado o carro com o macaco",tr:"arabayı krikoyla kaldırdım",ar:"رفعت السيارة بالرافعة اليدوية (العفريتة)",fa:"ماشین را با جک دستی بلند کردم",ku:"min erebe bi krîkoyê bilind kir",ur:"گاڑی کو جیک سے اٹھایا ہے",ru:"поднял машину домкратом",uk:"підняв машину домкратом",zh:"用千斤顶把车升起来了",vi:"đã nâng xe lên bằng con đội (kích)",th:"ยกรถขึ้นด้วยแม่แรงแล้ว",ne:"ज्याकले गाडी उठाएको छु",ps:"موټر مې په جک پورته کړی دی"}},{id:"d3_lappes",word:"kan dækket lappes?",da:"Kan hullet i det punkterede dæk tætnes/repareres, så dækket kan bruges igen?",trans:{en:"can the tire be patched / repaired?",de:"kann der Reifen geflickt werden?",es:"¿se puede reparar el pinchazo del neumático?",pt:"o pneu pode ser remendado?",tr:"lastik yamanabilir mi?",ar:"هل يمكن ترقيع (إصلاح) الإطار؟",fa:"آیا لاستیک پنچرگیری (وصله) می‌شود؟",ku:"ma teker dikare bê پîne kirin?",ur:"کیا ٹائر کو پنکچر لگایا جا سکتا ہے؟",ru:"можно ли заклеить (залатать) шину?",uk:"чи можна залатати (заклеїти) шину?",zh:"轮胎可以补吗？",vi:"lốp xe có vá được không?",th:"ปะยางได้ไหม?",ne:"के टायरमा टालो हाल्न (पन्चर टाल्न) मिल्छ?",ps:"آیا ټایر پینه کېدای شي؟"}},{id:"d3_daekmoenster",word:"dækmønstret er slidt",da:"Rillerne i dækkets gummi er blevet for lave til at stå godt fast på vejen.",trans:{en:"the tire tread is worn down",de:"das Reifenprofil ist abgefahren",es:"el dibujo del neumático está desgastado",pt:"os sulcos do pneu estão gastos",tr:"lastik diş derinliği (deseni) aşınmış",ar:"نقشة الإطار متآكلة (ممسوحة)",fa:"عاج لاستیک ساییده شده است",ku:"nexşê (xêzên) tekerê mehîyaye",ur:"ٹائر کی گُڈی (نمونہ) گھس چکی ہے",ru:"протектор шины изношен",uk:"протектор шини зношений",zh:"轮胎花纹已经磨平了",vi:"gai lốp (vân lốp) đã bị mòn",th:"ดอกยางสึกหรอมากแล้ว",ne:"टायरको गोटी (बुट्यान) खिइसकेको छ",ps:"د ټایر نقشه (ګل) سولېدلی دی"}},{id:"d3_vinterdaek",word:"skifte til vinterdæk",da:"Sætte dæk på, som er lavet til sne, frost og glatte vinterveje.",trans:{en:"change to winter tires",de:"auf Winterreifen wechseln",es:"cambiar a neumáticos de invierno",pt:"trocar para pneus de inverno",tr:"kış lastiklerine geçmek",ar:"التبديل إلى الإطارات الشتوية",fa:"تعویض به لاستیک‌های زمستانی",ku:"guherandina ser tekerên zivistanê",ur:"سردیوں کے ٹائر لگوانا",ru:"поменять на зимнюю резину",uk:"перейти на зимову гуму (шини)",zh:"换上冬季轮胎",vi:"thay sang lốp mùa đông",th:"เปลี่ยนเป็นยางสำหรับฤดูหนาว",ne:"जाडोयामको टायर फेर्नु",ps:"د ژمي ټایرونه تړل"}},{id:"d3_spaender_boltene",word:"spænder boltene efter med skruenøglen",da:"Strammer hjulboltene grundigt med en nøgle, så hjulene sidder helt fast.",trans:{en:"tightens the wheel bolts with the wrench",de:"zieht die Radbolzen mit dem Schraubenschlüssel nach",es:"aprieta los tornillos con la llave inglesa",pt:"aperta os parafusos com a chave de roda",tr:"bijonları (somunları) anahtarla sıkıyor",ar:"يشد صواميل العجلات بمفتاح الربط",fa:"پیچ‌های چرخ را با آچار سفت می‌کند",ku:"bûlên tekerê bi açarê dişidîne",ur:"رینچ (پانے) سے پہیے کے قابلے کستا ہے",ru:"затягивает колёсные болты гаечным ключом",uk:"затягує колісні болти гайковим ключем",zh:"用扳手拧紧车轮螺栓",vi:"siết chặt các ốc bánh xe bằng cờ lê",th:"ขันน็อตล้อให้แน่นด้วยประแจ",ne:"पानाले पाङ्ग्राको नट-बोल्ट कस्छ",ps:"په رنچ سره د ټایر پیچونه کلکوي"}}]},{title:"Dialog 4: Mester og lærling samarbejder på værkstedet",context:"På værkstedsgulvet taler mester og lærling om dagens opgaver.",lines:[{speaker:"Mester",roleClass:"speaker-mester",text:"Mikkel, er du færdig med at skifte motorolie og oliefilter på den sorte stationcar?"},{speaker:"Lærling",roleClass:"speaker-laerling",text:"Ja, jeg har lige påfyldt fire liter ny motorolie og tjekket oliestanden med oliepinden."},{speaker:"Mester",roleClass:"speaker-mester",text:"Godt arbejde! Husk også at tjekke forruden og påfylde blå sprinklervæske, før du sænker autoliften."},{speaker:"Lærling",roleClass:"speaker-laerling",text:"Det gør jeg. Jeg så faktisk et lille stenslag nederst i forruden – skal jeg reparere det?"},{speaker:"Mester",roleClass:"speaker-mester",text:"Ja, gør det grundigt med det samme, så forruden ikke revner, når bilen skal synes i morgen."},{speaker:"Lærling",roleClass:"speaker-laerling",text:"Modtaget! Bagefter kører jeg bilen ud på parkeringspladsen og lægger nøglen ind ved kassen."}],difficultWords:[{id:"d4_oliefilter",word:"skifte motorolie og oliefilter",da:"Tappe den gamle olie af motoren, sætte et nyt filter i og hælde ny olie på.",trans:{en:"change engine oil and oil filter",de:"Motoröl und Ölfilter wechseln",es:"cambiar el aceite de motor y el filtro de aceite",pt:"trocar o óleo do motor e o filtro de óleo",tr:"motor yağını ve yağ filtresini değiştirmek",ar:"تغيير زيت المحرك وفلتر الزيت",fa:"تعویض روغن موتور و فیلتر روغن",ku:"guherandina rûnê motorê û fîltreya rûn",ur:"انجن آئل اور آئل فلٹر تبدیل کرنا",ru:"поменять моторное масло и масляный фильтр",uk:"замінити моторну оливу та масляний фільтр",zh:"更换机油和机油滤清器",vi:"thay dầu động cơ và lọc dầu",th:"เปลี่ยนน้ำมันเครื่องและไส้กรองน้ำมันเครื่อง",ne:"इन्जिन तेल र आयल फिल्टर फेर्नु",ps:"د انجن تېل او د تېلو فلټر بدلول"}},{id:"d4_oliestand",word:"tjekket oliestanden med oliepinden",da:"Målt med metalpinden i motoren, at der er præcis nok olie på.",trans:{en:"checked the oil level with the dipstick",de:"den Ölstand mit dem Ölmessstab geprüft",es:"comprobado el nivel de aceite con la varilla",pt:"verificado o nível do óleo com a vareta",tr:"yağ çubuğuyla yağ seviyesini kontrol ettim",ar:"فحصت مستوى الزيت بواسطة سيخ القياس",fa:"سطح روغن را با گیج روغن چک کردم",ku:"min asta rûn bi شîşa pîvanê kontrol kir",ur:"آئل گيج (سلاخ) سے تیل کی سطح چیک کی",ru:"проверил уровень масла масляным щупом",uk:"перевірив рівень оливи масляним щупом",zh:"用机油尺检查了油位",vi:"đã kiểm tra mức dầu bằng que thăm dầu",th:"เช็กระดับน้ำมันเครื่องด้วยก้านวัดน้ำมันแล้ว",ne:"गेज डन्डीले तेलको मात्रा जाँच गरें",ps:"د تېلو د ګیج په وسیله مې د تېلو کچه وکتله"}},{id:"d4_sprinklervaeske",word:"påfylde sprinklervæske",da:"Hælde rensevæske på beholderen, så føreren kan vaske forruden under kørsel.",trans:{en:"fill up windshield washer fluid",de:"Scheibenwischwasser nachfüllen",es:"rellenar el líquido limpiaparabrisas",pt:"completar o fluido do limpador de para-brisa",tr:"cam suyu doldurmak",ar:"تعبئة سائل غسيل الزجاج الأمامي",fa:"ریختن مایع شیشه‌شوی",ku:"dagirtina ava şûştina camê",ur:"شیشہ صاف کرنے والا پانی بھرنا",ru:"долить жидкость стеклоомывателя",uk:"долити рідину омивача скла",zh:"加注玻璃水（雨刮水）",vi:"châm thêm nước rửa kính",th:"เติมน้ำยาฉีดกระจก",ne:"सिसा सफा गर्ने पानी भर्नु",ps:"د ښیښې مینځلو اوبه اچول"}},{id:"d4_saenker_autoliften",word:"sænker autoliften",da:"Kører liften ned igen, så bilen står nede på gulvet.",trans:{en:"lowers the car lift",de:"die Hebebühne absenkt",es:"baja el elevador",pt:"abaixa o elevador",tr:"lifti indiriyor",ar:"يُنزِل رافعة السيارة",fa:"جک بالابر را پایین می‌آورد",ku:"lîftê dadixe خوارê",ur:"لفٹ کو نیچے کرتا ہے",ru:"опускает подъёмник",uk:"опускає підйомник",zh:"降下举升机",vi:"hạ cầu nâng xuống",th:"ลดลิฟต์ยกรถลง",ne:"लिफ्ट तल झार्छ",ps:"لفټ ښکته کوي"}},{id:"d4_stenslag",word:"et stenslag i forruden",da:"Et lille mærke eller stjerne i bilens forrude fra en lille sten på vejen.",trans:{en:"a stone chip in the windshield",de:"ein Steinschlag in der Windschutzscheibe",es:"un impacto de piedra en el parabrisas",pt:"uma lasca de pedra no para-brisa",tr:"ön camda taş izi (çatlağı)",ar:"نقرة حصى في الزجاج الأمامي",fa:"سنگ‌خوردگی روی شیشه جلو",ku:"şopa kevir li cama pêşiyê",ur:"اگلے شیشے پر پتھر لگنے کا نشان",ru:"скол от камня на лобовом стекле",uk:"скол від каменя на лобовому склі",zh:"挡风玻璃上的石击小裂痕",vi:"vết đá văng trên kính chắn gió",th:"รอยหินดีดใส่กระจกหน้ารถ",ne:"अगाडिको सिसामा ढुङ्गाले लागेको दाग",ps:"په مخکینۍ ښیښه کې د ډبرې لګېدو نښه"}},{id:"d4_revner",word:"så forruden ikke revner",da:"Så glasset ikke flækker i en lang revne på tværs af ruden.",trans:{en:"so the windshield does not crack",de:"damit die Frontscheibe nicht reißt",es:"para que el parabrisas no se agriete",pt:"para que o para-brisa não rache",tr:"ön cam çatlamasın diye",ar:"حتى لا يتشقق الزجاج الأمامي",fa:"تا شیشه جلو ترک نخورد",ku:"da ku cama pêşiyê نەqelişe",ur:"تاکہ اگلے شیشے میں دراڑ نہ پڑے",ru:"чтобы лобовое стекло не треснуло",uk:"щоб лобове скло не тріснуло",zh:"以免挡风玻璃裂开",vi:"để kính chắn gió không bị nứt lan ra",th:"เพื่อไม่ให้กระจกหน้ารถร้าว",ne:"अगाडिको सिसा नचर्कियोस् भनेर",ps:"ترڅو مخکینۍ ښیښه درز ونه کړي"}}]},{title:"Dialog 5: Afhentning af køreklar bil og gennemgang af regningen",context:"Kunden kommer tilbage sidst på eftermiddagen for at hente sin bil og betale regningen.",lines:[{speaker:"Kunde",roleClass:"speaker-kunde",text:"Hej igen! Jeg fik en sms om, at min bil er færdig og køreklar."},{speaker:"Mekaniker",roleClass:"speaker-mekaniker",text:"Ja, velkommen tilbage! Alt gik efter planen, og bilen er nu helt klar til bilsyn."},{speaker:"Kunde",roleClass:"speaker-kunde",text:"Hvor er det dejligt! Vil du gennemgå regningen med mig, så jeg kan se, hvad I har lavet?"},{speaker:"Mekaniker",roleClass:"speaker-mekaniker",text:"Selvfølgelig. Her står reservedelene øverst: nye bremseklodser, en ny pære og to liter motorolie."},{speaker:"Kunde",roleClass:"speaker-kunde",text:"Og prisen passer heldigvis præcis med det pristilbud, vi aftalte i morges. Jeg betaler med kort."},{speaker:"Mekaniker",roleClass:"speaker-mekaniker",text:"Tusind tak! Husk at få efterspændt hjulboltene om 100 kilometer – god køretur!"}],difficultWords:[{id:"d5_efter_planen",word:"alt gik efter planen",da:"Alt lykkedes som aftalt uden uventede problemer.",trans:{en:"everything went according to plan",de:"alles lief nach Plan",es:"todo salió según lo planeado",pt:"tudo correu conforme o planejado",tr:"her şey plana uygun gitti",ar:"سار كل شيء حسب الخطة",fa:"همه‌چیز طبق برنامه پیش رفت",ku:"her tişt li gorî planê çû",ur:"سب کچھ منصوبے کے مطابق ہوا",ru:"всё прошло по плану",uk:"все пройшло за планом",zh:"一切都按计划顺利进行",vi:"mọi thứ đều diễn ra đúng kế hoạch",th:"ทุกอย่างเป็นไปตามแผนที่วางไว้",ne:"सबै कुरा योजना अनुसार नै भयो",ps:"هر څه د پلان له مخې ترسره شول"}},{id:"d5_gennemgaa_regningen",word:"gennemgå regningen",da:"Kigge punkterne på fakturaen igennem sammen og forklare, hvad man betaler for.",trans:{en:"go through / review the bill",de:"die Rechnung durchgehen",es:"revisar la factura",pt:"revisar a fatura / conta",tr:"faturayı birlikte gözden geçirmek",ar:"مراجعة تفاصيل الفاتورة معاً",fa:"بررسی کردن فاکتور با هم",ku:"fatûreyê bi hev re derbas kirin",ur:"بل کی تفصیلات ایک ساتھ دیکھنا",ru:"просмотреть (разобрать) счёт",uk:"переглянути (розібрати) рахунок",zh:"核对并讲解账单明细",vi:"xem qua chi tiết hóa đơn",th:"ตรวจสอบรายละเอียดในใบเสร็จร่วมกัน",ne:"बिलको विवरण सँगै हेर्नु",ps:"د بل جزئیات په ګډه کتل"}},{id:"d5_ny_paere",word:"en ny pære (forlygtepære)",da:"En ny lyspære til bilens lygte, så lyset på bilen virker.",trans:{en:"a new light bulb (headlight bulb)",de:"eine neue Glühbirne (Scheinwerferlampe)",es:"una bombilla nueva (de faro)",pt:"uma lâmpada nova (do farol)",tr:"yeni bir ampul (far ampulü)",ar:"لمبة (مصباح) جديدة لسيارة",fa:"یک لامپ جدید (لامپ چراغ خودرو)",ku:"ampûleke nû ya çiraya erebeyê",ur:"گاڑی کی لائٹ کا نیا بلب",ru:"новая лампочка (для фары)",uk:"нова лампочка (для фари)",zh:"一个新灯泡（车灯灯泡）",vi:"một bóng đèn xe mới",th:"หลอดไฟหน้ารถดวงใหม่",ne:"नयाँ चिम (गाडीको बत्तीको बल्ब)",ps:"نوی ګروپ (د موټر د څراغ ګروپ)"}},{id:"d5_passer_praecis",word:"passer præcis med pristilbuddet",da:"Beløbet på regningen er nøjagtig det samme som den pris, værkstedet lovede.",trans:{en:"matches the price quote exactly",de:"stimmt genau mit dem Preisangebot überein",es:"coincide exactamente con el presupuesto",pt:"corresponde exatamente ao orçamento",tr:"fiyat teklifiyle birebir uyuşuyor",ar:"يطابق عرض السعر المتفق عليه تماماً",fa:"دقیقاً با پیشنهاد قیمت مطابقت دارد",ku:"bi تەمamî li پêşniyara bihayê tê",ur:"بالکل قیمت کے تخمینے کے مطابق ہے",ru:"точно совпадает со сметой",uk:"точно збігається з ціновою пропозицією",zh:"与之前的报价完全一致",vi:"khớp chính xác với báo giá",th:"ตรงกับใบเสนอราคาที่ตกลงกันไว้เป๊ะ",ne:"मूल्य प्रस्तावसँग ठ्याक्कै मिल्छ",ps:"د بیې له وړاندیز سره کټ مټ سمون خوري"}},{id:"d5_efterspaendt",word:"få efterspændt hjulboltene",da:"Kontrollere og stramme boltene på hjulene igen efter 100 km kørsel for sikkerhedens skyld.",trans:{en:"have the wheel bolts retightened",de:"die Radbolzen nachziehen lassen",es:"volver a apretar los tornillos de las ruedas",pt:"reapertar os parafusos das rodas",tr:"tekerlek bijonlarını tekrar sıktırmak",ar:"إعادة شد صواميل العجلات للتأكيد",fa:"دوباره سفت کردن پیچ‌های چرخ (آچارکشی)",ku:"ji nû ve şidandina bûlên tekeran",ur:"پہیے کے قابلے دوبارہ کسوانا",ru:"повторно подтянуть колёсные болты",uk:"повторно підтягнути колісні болти",zh:"再次复紧车轮螺栓",vi:"siết lại ốc bánh xe lần nữa",th:"ขันน็อตล้อซ้ำอีกครั้งเพื่อความปลอดภัย",ne:"पाङ्ग्राको नट-बोल्ट फेरि कसाउनु",ps:"د ټایر پیچونه بیا ځلي کلکول"}}]}],$t="bilvaerksted_dialog_scores_v1";let St={};try{St=JSON.parse(localStorage.getItem($t)||"{}")||{}}catch{St={}}const It={};function Zt(r){return It[r]||(It[r]=new Set),It[r]}function Jt(r){const i=Zt(r).size;return Math.max(20,100-i*10)}function Bt(){let r=0;for(let i=0;i<kt.length;i++)r+=St[i]!==void 0?St[i]:100;return r}let dt=0;const gt=document.createElement("div");gt.className="bv-dialog-card";function Ft(){gt.innerHTML="";const r=kt[dt],i=r.lines.length;let M=new Array(i).fill(null);const J=Dt(r.lines.map((U,z)=>({...U,origIdx:z})));if(J.every((U,z)=>U.origIdx===z)&&J.length>1){const U=J[0];J[0]=J[1],J[1]=U}const L=document.createElement("div");L.style.cssText="display:flex; gap:0.5rem; flex-wrap:wrap; justify-content:center; margin-bottom:1.2rem;",kt.forEach((U,z)=>{const ze=document.createElement("button");ze.type="button";const we=St[z],$e=we!==void 0?` • 🏆 ${we}p`:"";ze.style.cssText=`padding:0.45rem 0.95rem; border-radius:20px; font-weight:800; font-size:0.85rem; cursor:pointer; border:1.5px solid ${z===dt?"#38bdf8":"#475569"}; background:${z===dt?"#0284c7":"#1e293b"}; color:white;`,ze.textContent=`💬 Dialog ${z+1}${$e}`,ze.onclick=()=>{dt=z,Ft()},L.appendChild(ze)}),gt.appendChild(L);const le=document.createElement("div");le.style.cssText="background:linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.95)); border:1.5px solid rgba(245,158,11,0.45); border-radius:16px; padding:0.9rem 1.2rem; margin-bottom:1.3rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.8rem;";function E(){const U=Jt(dt),z=Zt(dt).size,ze=U>=90?"🥇 Guld-kurs":U>=70?"🥈 Sølv-kurs":"🥉 Bronze-kurs";le.innerHTML=`
                <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;">
                    <span style="background:rgba(245,158,11,0.2); color:#fbbf24; border:1px solid #f59e0b; padding:0.35rem 0.85rem; border-radius:20px; font-weight:800; font-size:0.9rem;">
                        🏆 Selvstændigheds-point i denne dialog: <strong style="font-size:1.05rem; color:white;">${U} / 100</strong> (${ze})
                    </span>
                    <span style="color:#94a3b8; font-size:0.84rem;">
                        💡 Åbnede hjælpeord i ordlisten nedenunder: <strong>${z}</strong> (-${z*10} p)
                    </span>
                </div>
                <div style="background:rgba(56,189,248,0.15); color:#38bdf8; border:1px solid rgba(56,189,248,0.35); padding:0.3rem 0.8rem; border-radius:12px; font-weight:800; font-size:0.82rem;">
                    ⭐ Samlet score (5 dialoger): ${Bt()} / 500 p
                </div>
            `}E(),gt.appendChild(le);const t=document.createElement("div");t.style.cssText="margin-bottom:1.4rem;",t.innerHTML=`
            <div style="display:inline-block; background:rgba(56,189,248,0.18); color:#38bdf8; border:1px solid #0284c7; padding:0.3rem 0.85rem; border-radius:20px; font-size:0.82rem; font-weight:800; margin-bottom:0.5rem;">
                💬 Mundtlig dialog i rigtig rækkefølge (${dt+1} / ${kt.length})
            </div>
            <h2 style="margin:0 0 0.4rem; font-size:1.5rem; color:white;">${r.title}</h2>
            <p style="margin:0; color:#94a3b8; font-size:0.98rem;">
                <strong>Situation:</strong> ${r.context}<br>
                <em>Replikkerne herunder er kommet i tilfældig rækkefølge. Klik på replikkerne i den rigtige rækkefølge (1 til ${i}), så samtalen giver mening! Har du brug for hjælp til svære ord, kan du åbne dem i den valgfrie ordliste nederst.</em>
            </p>
        `,gt.appendChild(t);const o=document.createElement("div");o.style.marginBottom="1.5rem";const l=document.createElement("div");l.style.cssText="font-weight:800; font-size:0.95rem; color:#cbd5e1; margin-bottom:0.6rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;",l.innerHTML=`
            <span>🔀 Replikker i tilfældig rækkefølge (klik for at placere i næste ledige felt):</span>
            <button id="bv-dlg-reset" style="background:#334155; color:white; border:none; padding:0.4rem 0.9rem; border-radius:8px; font-weight:700; cursor:pointer;">🔄 Nulstil dialog</button>
        `;const h=document.createElement("div"),d=document.createElement("div");d.style.cssText="margin-top:1.2rem; text-align:center; min-height:56px;";function W(U=!1){o.innerHTML="",M.forEach((z,ze)=>{const we=document.createElement("div");let $e="";U&&z&&($e=z.origIdx===ze?"correct-slot":"wrong-slot"),we.className=`bv-dialog-slot ${z?"filled":""} ${$e}`,z?(we.innerHTML=`
                        <div style="display:flex; align-items:center; gap:0.6rem; flex:1;">
                            <span style="background:#0f172a; color:#38bdf8; font-weight:800; width:28px; height:28px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${ze+1}</span>
                            <span class="bv-speaker-tag ${z.roleClass}">${z.speaker}</span>
                            <span style="color:#f8fafc; font-weight:600; font-size:0.96rem;">"${z.text}"</span>
                        </div>
                        <div style="display:flex; align-items:center; gap:0.45rem;">
                            <button type="button" class="bv-slot-listen" style="background:#334155; color:white; border:none; padding:0.35rem 0.6rem; border-radius:8px; cursor:pointer;" title="Lyt til replik">🔊</button>
                            <span style="color:#94a3b8; font-size:0.85rem; padding:0 0.3rem;" title="Fjern replik">✕</span>
                        </div>
                    `,we.querySelector(".bv-slot-listen").onclick=rt=>{rt.stopPropagation(),j(z.text)},we.onclick=()=>{M[ze]=null,d.innerHTML="",W(!1)}):we.innerHTML=`
                        <div style="display:flex; align-items:center; gap:0.6rem; color:#64748b; font-weight:700;">
                            <span style="background:#1e293b; color:#64748b; width:28px; height:28px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center;">${ze+1}</span>
                            <span>Klik på replik nr. ${ze+1} herunder...</span>
                        </div>
                    `,o.appendChild(we)}),h.innerHTML="",J.forEach(z=>{const ze=M.some($e=>$e&&$e.origIdx===z.origIdx),we=document.createElement("div");we.className=`bv-dialog-line-btn ${ze?"placed":""}`,we.innerHTML=`
                    <div style="flex:1;">
                        <span class="bv-speaker-tag ${z.roleClass}">${z.speaker}</span>
                        <span>"${z.text}"</span>
                    </div>
                    <button type="button" class="bv-bank-listen" style="background:#0f172a; color:#38bdf8; border:1px solid #0284c7; padding:0.35rem 0.7rem; border-radius:8px; font-weight:700; cursor:pointer; flex-shrink:0;">🔊 Lyt</button>
                `,we.querySelector(".bv-bank-listen").onclick=$e=>{$e.stopPropagation(),j(z.text)},we.onclick=()=>{const $e=M.indexOf(null);if($e!==-1){M[$e]=z;const rt=!M.includes(null);if(W(rt),rt)if(M.every((Qt,ar)=>Qt.origIdx===ar)){const Qt=Jt(dt),ar=Zt(dt).size;St[dt]=Math.max(St[dt]||0,Qt);try{localStorage.setItem($t,JSON.stringify(St))}catch{}E();const kr=Qt>=90?"🥇 GULD-MEDALJE (Klaret næsten helt uden ordhjælp!)":Qt>=70?"🥈 SØLV-MEDALJE (Flot klaret med lidt ordhjælp!)":"🥉 BRONZE-MEDALJE (Godt gennemført!)";d.innerHTML=`
                                    <div style="background:rgba(34,197,94,0.18); border:1.5px solid #22c55e; color:#4ade80; padding:1.15rem; border-radius:16px; font-weight:800; font-size:1.08rem; margin-bottom:0.9rem;">
                                        🎉 Perfekt! Du har sat hele den mundtlige værkstedsdialog i den rigtige rækkefølge!<br>
                                        <span style="display:inline-block; margin-top:0.45rem; background:rgba(15,23,42,0.85); color:#fbbf24; border:1px solid #f59e0b; padding:0.35rem 0.9rem; border-radius:20px; font-size:0.95rem;">
                                            🏆 Din score: ${Qt} / 100 point (${ar} hjælpeord åbnet) • ${kr}
                                        </span>
                                    </div>
                                    <div style="display:flex; justify-content:center; gap:0.8rem; flex-wrap:wrap;">
                                        <button id="bv-play-full-dlg" style="background:#2563eb; color:white; border:none; padding:0.75rem 1.3rem; border-radius:12px; font-weight:800; cursor:pointer;">🔊 Afspil hele dialogen</button>
                                        ${ar>0?'<button id="bv-retry-100" style="background:#f59e0b; color:#0f172a; border:none; padding:0.75rem 1.3rem; border-radius:12px; font-weight:800; cursor:pointer;">🔄 Prøv igen uden ordhjælp (100 p)</button>':""}
                                        <button id="bv-next-dlg" style="background:#22c55e; color:#0f172a; border:none; padding:0.75rem 1.3rem; border-radius:12px; font-weight:800; cursor:pointer;">
                                            ${dt<kt.length-1?"Næste dialog ➔":"Prøv dialog 1 igen 🔄"}
                                        </button>
                                    </div>
                                `,d.querySelector("#bv-play-full-dlg").onclick=()=>{const sr=r.lines.map(dr=>dr.text).join(" ");j(sr)};const er=d.querySelector("#bv-retry-100");er&&(er.onclick=()=>{It[dt]=new Set,Ft()}),d.querySelector("#bv-next-dlg").onclick=()=>{dt=(dt+1)%kt.length,Ft()}}else d.innerHTML=`
                                    <div style="background:rgba(239,68,68,0.18); border:1.5px solid #ef4444; color:#f87171; padding:0.9rem; border-radius:12px; font-weight:700;">
                                        ⚠️ Nogle af replikkerne (markeret med rød kant) står ikke på den rigtige plads i samtalen. Klik på de røde felter for at tage dem ud og bytte rundt!
                                    </div>
                                `}},h.appendChild(we)})}l.querySelector("#bv-dlg-reset").onclick=()=>{M=new Array(i).fill(null),d.innerHTML="",W(!1)};const v=document.createElement("div");v.style.cssText="margin-top:1.8rem; background:rgba(15,23,42,0.85); border:1.5px solid rgba(56,189,248,0.3); border-radius:18px; padding:1.3rem;";let me=Te();function Z(){const U=Zt(dt),z=r.difficultWords||[];v.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.8rem; margin-bottom:1rem; padding-bottom:0.8rem; border-bottom:1px solid rgba(255,255,255,0.08);">
                    <div>
                        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                            <h3 style="margin:0; font-size:1.15rem; color:#38bdf8;">💡 Valgfri ordliste – Hjælp til svære ord i dialogen</h3>
                            <span style="background:rgba(245,158,11,0.18); color:#fbbf24; border:1px solid rgba(245,158,11,0.4); padding:0.2rem 0.65rem; border-radius:12px; font-size:0.78rem; font-weight:800;">
                                Jo færre ord du åbner, jo flere point får du! (-10 point pr. ord)
                            </span>
                        </div>
                        <p style="margin:0.3rem 0 0; color:#94a3b8; font-size:0.88rem;">
                            Prøv først at forstå samtalen ud fra sammenhængen. Hvis et udtryk er svært, kan du klikke på det herunder for at se oversættelse og dansk forklaring.
                        </p>
                    </div>
                    <div style="display:flex; align-items:center; gap:0.45rem;">
                        <span style="font-size:0.82rem; font-weight:700; color:#cbd5e1;">🌍 Oversæt til:</span>
                        <select id="bv-dlg-glossary-lang" style="background:#1e293b; color:white; border:1px solid #38bdf8; border-radius:8px; padding:0.3rem 0.6rem; font-size:0.82rem; font-weight:700; cursor:pointer;">
                            ${ne.map(we=>`<option value="${we.code}" ${we.code===me?"selected":""}>${we.label}</option>`).join("")}
                        </select>
                    </div>
                </div>
                <div id="bv-dlg-glossary-grid" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:0.75rem;"></div>
            `,v.querySelector("#bv-dlg-glossary-lang").onchange=we=>{me=we.target.value,qe(me),Z()};const ze=v.querySelector("#bv-dlg-glossary-grid");z.forEach(we=>{const $e=U.has(we.id),rt=document.createElement("div");if(rt.style.cssText=`background:${$e?"#1e293b":"rgba(30,41,59,0.55)"}; border:1.5px ${$e?"solid #38bdf8":"dashed #475569"}; border-radius:12px; padding:0.85rem 1rem; transition:all 0.2s; display:flex; flex-direction:column; justify-content:space-between; gap:0.5rem;`,!$e)rt.style.cursor="pointer",rt.innerHTML=`
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                            <span style="font-weight:800; color:#f8fafc; font-size:0.98rem;">🔹 "${we.word}"</span>
                            <button type="button" class="bv-gl-listen" style="background:#0f172a; color:#38bdf8; border:1px solid #334155; padding:0.25rem 0.5rem; border-radius:6px; cursor:pointer; font-size:0.8rem;" title="Lyt til udtrykket (gratis)">🔊</button>
                        </div>
                        <div style="background:rgba(245,158,11,0.12); border:1px solid rgba(245,158,11,0.35); color:#fbbf24; border-radius:8px; padding:0.45rem 0.65rem; font-size:0.8rem; font-weight:700; text-align:center;">
                            🔒 Klik for at se oversættelse & forklaring (-10 point)
                        </div>
                    `,rt.querySelector(".bv-gl-listen").onclick=Mt=>{Mt.stopPropagation(),j(we.word)},rt.onclick=()=>{U.add(we.id),j(we.word),E(),Z()};else{const Mt=we.trans&&(we.trans[me]||we.trans.en)||we.word;rt.innerHTML=`
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                            <span style="font-weight:800; color:#38bdf8; font-size:1rem;">🔓 "${we.word}"</span>
                            <button type="button" class="bv-gl-listen" style="background:#2563eb; color:white; border:none; padding:0.25rem 0.6rem; border-radius:6px; cursor:pointer; font-size:0.8rem; font-weight:700;">🔊 Lyt</button>
                        </div>
                        <div style="background:rgba(56,189,248,0.14); border-left:3px solid #38bdf8; padding:0.45rem 0.65rem; border-radius:6px; color:white; font-weight:800; font-size:0.95rem;">
                            🌍 ${Mt}
                        </div>
                        <div style="font-size:0.84rem; color:#cbd5e1; line-height:1.4;">
                            📖 <strong>Dansk:</strong> ${we.da}
                        </div>
                    `,rt.querySelector(".bv-gl-listen").onclick=Qt=>{Qt.stopPropagation(),j(we.word)}}ze.appendChild(rt)})}Z(),W(!1),gt.appendChild(o),gt.appendChild(l),gt.appendChild(h),gt.appendChild(d),gt.appendChild(v)}Ft(),mr.appendChild(gt),Ae.appendChild(mr);const n=document.createElement("div");n.className=`bv-panel ${se==="tab_udtale"?"active":""}`,n.dataset.panel="tab_udtale";const b={ny_info:{label:"🟢 Ny information",short:"Ny info",color:"#4ade80",borderColor:"#22c55e",bg:"rgba(34, 197, 94, 0.16)",desc:"Vigtige navneord og kerneord, som giver ny viden (f.eks. mester, bremserne, olie, nøglen)."},tal:{label:"🔢 Tal",short:"Tal",color:"#fbbf24",borderColor:"#f59e0b",bg:"rgba(245, 158, 11, 0.16)",desc:"Antal, liter, minutter og hal-numre (f.eks. én, to, fire)."},beskrivende:{label:"🟠 Beskrivende ord",short:"Beskrivende ord",color:"#fb923c",borderColor:"#f97316",bg:"rgba(249, 115, 22, 0.16)",desc:"Adjektiver og mådes-/holdningsadverbier, der beskriver tilstand eller måde (f.eks. slidte, fladt, forsigtigt, grundigt, køreklar)."},raekkefoelge:{label:"🔵 Rækkefølgeord",short:"Rækkefølgeord",color:"#38bdf8",borderColor:"#0284c7",bg:"rgba(56, 189, 248, 0.16)",desc:"Ord der styrer rækkefølgen i arbejdet (f.eks. først, bagefter, til sidst)."}},I=[{id:"sp_1",category:"🗣️ Til en kunde på gulvet",situation:"En kunde kommer ind på værkstedet og spørger om pris og tid på en svær reparation.",speakerLabel:"En kunde siger:",speakerQuote:"Undskyld, hvad koster det at få lavet min udstødning, og hvornår er bilen klar?",correctText:"Det kigger vi på – lige to minutter, jeg henter mester.",options:["Det kigger vi på – lige to minutter, jeg henter mester.","Din forrude er desværre revnet og kan ikke lappes.","Jeg arbejder slet ikke med biler på dette værksted."],tokens:[{word:"Det"},{word:"kigger",stress:"ny_info"},{word:"vi"},{word:"på"},{word:"–"},{word:"lige"},{word:"to",stress:"tal",altMatch:["2","to"]},{word:"minutter,",stress:"ny_info"},{word:"jeg"},{word:"henter"},{word:"mester.",stress:"ny_info"}],whyTip:"Som ny medarbejder skal du ikke gætte på priser. Chefen bliver glad, når du tager venligt imod kunden og henter mester.",translations:{en:"We will look at that – just two minutes, I will get the master mechanic.",de:"Das schauen wir uns an – nur zwei Minuten, ich hole den Meister.",es:"Lo miraremos – solo dos minutos, voy a buscar al jefe de taller.",pt:"Vamos dar uma olhada – só dois minutos, vou chamar o mestre.",tr:"Buna bakacağız – sadece iki dakika, ustayı çağırıyorum.",ar:"سنلقي نظرة على ذلك – دقيقتين فقط، سأحضر رئيس الورشة (المعلّم).",fa:"نگاهی به آن می‌اندازیم – فقط دو دقیقه، الان اوستا (رئیس) را صدا می‌زنم.",ku:"Em ê lê binêrin – tenê du deqe, ez ê hosteyî gazî bikim.",ur:"ہم اسے دیکھتے ہیں – بس دو منٹ، میں استاد (ماسٹر) کو بلاتا ہوں۔",ru:"Мы это посмотрим – буквально две минуты, я позову мастера.",uk:"Ми це подивимося – буквально дві хвилини, я покличу майстра.",zh:"我们来看看 - 请等两分钟，我去叫师傅（车间主任）。",vi:"Chúng tôi sẽ xem xét – chỉ hai phút thôi, tôi đi gọi quản đốc.",th:"เดี๋ยวเราดูให้ครับ – รอสองนาทีนะ เดี๋ยวผมไปตามหัวหน้าช่างมาให้",ne:"हामी यो हेर्छौं – खाली दुई मिनेट, म मुख्य मिस्त्रीलाई बोलाउँछु।",ps:"موږ به ورته وګورو – یوازې دوه دقیقې، زه استاد راغواړم."}},{id:"sp_2",category:"🗣️ Til en kunde (fra Historie 1)",situation:"En kunde kommer ind mandag morgen med et punkteret bagdæk.",speakerLabel:"En kunde siger:",speakerQuote:"Mit ene bagdæk er næsten helt fladt! Hvor skal jeg køre bilen hen?",correctText:"Kør bare bilen forsigtigt ind i hal to.",options:["Kør bare bilen forsigtigt ind i hal to.","Du skal selv påfylde fire liter motorolie først.","Batteriet er desværre helt fladt i dag."],tokens:[{word:"Kør"},{word:"bare"},{word:"bilen",stress:"ny_info"},{word:"forsigtigt",stress:"beskrivende"},{word:"ind"},{word:"i"},{word:"hal"},{word:"to.",stress:"tal",altMatch:["2","to"]}],whyTip:"Kort og tydelig vejledning til kunden med betoning på genstanden (bilen), måden (forsigtigt) og tallet (to).",translations:{en:"Just drive the car carefully into hall two.",de:"Fahren Sie das Auto einfach vorsichtig in Halle zwei.",es:"Simplemente conduzca el coche con cuidado hacia la nave dos.",pt:"Basta dirigir o carro com cuidado para o galpão dois.",tr:"Arabayı dikkatlice iki numaralı salona sürün.",ar:"فقط قُد السيارة بحذر إلى الصالة رقم اثنين.",fa:"فقط ماشین را با احتیاط به داخل سالن دو برانید.",ku:"Tenê erebeyê bi baldarî bajo hundirê salona diduyan.",ur:"بس گاڑی کو احتیاط سے ہال نمبر دو میں لے آئیں۔",ru:"Просто осторожно загоняйте машину во второй бокс (зал два).",uk:"Просто обережно заганяйте машину в другий бокс (зал два).",zh:"请小心地把车开进二号车间。",vi:"Cứ lái xe cẩn thận vào xưởng số hai.",th:"ขับรถเข้ามาในโรงซ่อมที่สองอย่างระมัดระวังได้เลยครับ",ne:"गाडीलाई सावधानीपूर्वक हल नम्बर दुईमा लैजानुहोस्।",ps:"یوازې موټر په احتیاط سره دوهم تالار ته ننباسئ."}},{id:"sp_3",category:"🤝 Til mester (fra Historie 1)",situation:"Din mester giver dig dagens første opgave med Jonas’ bil.",speakerLabel:"Din mester siger:",speakerQuote:"Jonas’ bil står klar derovre. Går du i gang med hjulskiftet nu?",correctText:"Modtaget – først skifter jeg de fire vinterdæk.",options:["Modtaget – først skifter jeg de fire vinterdæk.","Nej, regningen stemmer ikke med pristilbuddet.","Forruden har fået et stort stenslag på motorvejen."],tokens:[{word:"Modtaget",stress:"ny_info"},{word:"–"},{word:"først",stress:"raekkefoelge"},{word:"skifter"},{word:"jeg"},{word:"de"},{word:"fire",stress:"tal",altMatch:["4","fire"]},{word:"vinterdæk.",stress:"ny_info"}],whyTip:'"Modtaget" viser straks din chef, at du har forstået opgaven, og "først" + "fire vinterdæk" bekræfter præcis, hvad du gør.',translations:{en:"Copy that / Understood – first I will change the four winter tires.",de:"Verstanden – zuerst wechsle ich die vier Winterreifen.",es:"Recibido – primero cambio los cuatro neumáticos de invierno.",pt:"Entendido – primeiro vou trocar os quatro pneus de inverno.",tr:"Anlaşıldı – önce dört kış lastiğini değiştiriyorum.",ar:"عُلِم – أولاً سأقوم بتبديل الإطارات الشتوية الأربعة.",fa:"دریافت شد (چشم) – اول چهار لاستیک زمستانی را عوض می‌کنم.",ku:"Fêhm kir – pêşî ez her çar tekerên zivistanê diguherînim.",ur:"سمجھ گیا – سب سے پہلے میں چاروں ونٹر ٹائر بدلتا ہوں۔",ru:"Принято – сначала я поменяю четыре зимние шины.",uk:"Прийнято – спочатку я заміню чотири зимові шини.",zh:"收到 - 首先我来更换那四条冬季轮胎。",vi:"Đã rõ – trước tiên tôi sẽ thay bốn lốp mùa đông.",th:"รับทราบครับ – อย่างแรกผมจะเปลี่ยนยางฤดูหนาวทั้งสี่เส้นก่อน",ne:"बुझें – पहिले म चारवटा जाडोयामका टायरहरू फेर्छु।",ps:"پوه شوم – لومړی زه څلور واړه ژمني ټایرونه بدلوم."}},{id:"sp_4",category:"🤝 Til en kollega (Bed om hjælp)",situation:"En tung del driller, og du har brug for en kollegas hjælp et kort øjeblik.",speakerLabel:"Situation på værkstedet:",speakerQuote:"Du står ved autoliften og har brug for en ekstra hånd fra din kollega.",correctText:"Undskyld, kan du lige hjælpe mig i to minutter?",options:["Undskyld, kan du lige hjælpe mig i to minutter?","Bilen er allerede synet og køreklar.","Kunden betaler regningen ved kassen."],tokens:[{word:"Undskyld,"},{word:"kan"},{word:"du"},{word:"lige"},{word:"hjælpe",stress:"ny_info"},{word:"mig"},{word:"i"},{word:"to",stress:"tal",altMatch:["2","to"]},{word:"minutter?",stress:"ny_info"}],whyTip:"En af de vigtigste sætninger de første 3 måneder: sig til i god tid, når du har brug for hjælp!",translations:{en:"Excuse me, can you just help me for two minutes?",de:"Entschuldigung, kannst du mir kurz zwei Minuten helfen?",es:"Disculpa, ¿puedes ayudarme dos minutos?",pt:"Com licença, pode me ajudar por dois minutos?",tr:"Affedersin, bana iki dakika yardım edebilir misin?",ar:"عفواً، هل يمكنك مساعدتي لمدة دقيقتين؟",fa:"ببخشید، می‌توانی دو دقیقه به من کمک کنی؟",ku:"Bibore, tu dikarî du deqeyan alîkariya min bikî?",ur:"معاف کیجیے، کیا آپ دو منٹ کے لیے میری مدد کر سکتے ہیں؟",ru:"Извини, можешь помочь мне буквально на две минуты?",uk:"Вибач, можеш допомогти мені буквально на дві хвилини?",zh:"打扰一下，你能帮我两分钟吗？",vi:"Xin lỗi, bạn có thể giúp tôi hai phút được không?",th:"ขอโทษนะครับ ช่วยผมสักสองนาทีได้ไหมครับ?",ne:"माफ गर्नुहोस्, के तपाईं मलाई दुई मिनेट मद्दत गर्न सक्नुहुन्छ?",ps:"بښنه غواړم، آیا کولی شئ دوه دقیقې زما سره مرسته وکړئ؟"}},{id:"sp_5",category:"🤝 Til mester (fra Historie 3)",situation:"Du har løftet Marias bil op på autoliften for at tjekke den før bilsyn.",speakerLabel:"Din mester spørger:",speakerQuote:"Hvordan ser bremserne ud under Marias bil?",correctText:"De forreste bremser er meget slidte.",options:["De forreste bremser er meget slidte.","Motoren mangler fire nye vinterdæk.","Skruenøglen ligger i værktøjskassen."],tokens:[{word:"De"},{word:"forreste",stress:"beskrivende"},{word:"bremser",stress:"ny_info"},{word:"er"},{word:"meget"},{word:"slidte.",stress:"beskrivende"}],whyTip:"Kort, præcis fejlmelding: du fortæller præcis hvilke dele (forreste bremser) og hvordan deres tilstand er (slidte).",translations:{en:"The front brakes are very worn.",de:"Die vorderen Bremsen sind sehr abgenutzt.",es:"Los frenos delanteros están muy desgastados.",pt:"Os freios dianteiros estão muito gastos.",tr:"Ön frenler çok aşınmış.",ar:"الفرامل الأمامية متآكلة جداً.",fa:"ترمزهای جلو خیلی فرسوده (ساییده) هستند.",ku:"Frenên pêşiyê gelekî mehîyayî ne.",ur:"اگلے بریک بہت زیادہ گھسے ہوئے ہیں۔",ru:"Передние тормоза сильно изношены.",uk:"Передні гальма сильно зношені.",zh:"前刹车片磨损得很厉害。",vi:"Phanh trước đã bị mòn rất nhiều.",th:"เบรกคู่หน้าสึกหรอมากแล้วครับ",ne:"अगाडिका ब्रेकहरू धेरै खिइएका छन्।",ps:"مخکیني بریکونه ډېر سولېدلي دي."}},{id:"sp_6",category:"🤝 Til mester (fra Historie 4)",situation:"En kold morgen vil Peters bil ikke starte ude på pladsen.",speakerLabel:"Din mester spørger:",speakerQuote:"Hvad er der galt med Peters bil, siden den ikke vil starte?",correctText:"Batteriet er helt fladt, så jeg sætter et nyt batteri i.",options:["Batteriet er helt fladt, så jeg sætter et nyt batteri i.","Jeg vasker forruden hurtigt med sprinklervæske.","Donkraften står ovre i hal to."],tokens:[{word:"Batteriet",stress:"ny_info"},{word:"er"},{word:"helt"},{word:"fladt,",stress:"beskrivende"},{word:"så"},{word:"jeg"},{word:"sætter"},{word:"et"},{word:"nyt",stress:"beskrivende"},{word:"batteri",stress:"ny_info"},{word:"i."}],whyTip:'Her bruger du de faste værkstedsudtryk "et fladt batteri" og "sætter et nyt batteri i".',translations:{en:"The battery is completely flat, so I am putting a new battery in.",de:"Die Batterie ist komplett leer, also baue ich eine neue Batterie ein.",es:"La batería está completamente descargada, así que le pongo una batería nueva.",pt:"A bateria está totalmente sem carga, então vou colocar uma bateria nova.",tr:"Akü tamamen bitmiş, bu yüzden yeni bir akü takıyorum.",ar:"البطارية فارغة تماماً، لذا سأركب بطارية جديدة.",fa:"باتری کاملاً خوابیده است، بنابراین یک باتری نو می‌گذارم.",ku:"Baterî bi temamî vala ye, lewma ez bateriyeke nû dixinê.",ur:"بیٹری بالکل ختم ہے، اس لیے میں نئی بیٹری لگا رہا ہوں۔",ru:"Аккумулятор полностью разряжен, поэтому я ставлю новый аккумулятор.",uk:"Акумулятор повністю розряджений, тому я ставлю новий акумулятор.",zh:"电瓶完全没电了，所以我正在换一个新电瓶。",vi:"Ắc quy đã hết sạch điện nên tôi đang lắp một bình ắc quy mới.",th:"แบตเตอรี่ไฟหมดเกลี้ยงเลยครับ ผมเลยกำลังใส่แบตเตอรี่ลูกใหม่เข้าไป",ne:"ब्याट्रीको चार्ज पूरै सकिएको छ, त्यसैले म नयाँ ब्याट्री हाल्दैछु।",ps:"بطرۍ بالکل خالي ده، نو ځکه زه نوې بطرۍ پکې تړم."}},{id:"sp_7",category:"🤝 Til mester (fra Historie 2 & Dialog 4)",situation:"Mester spørger, hvor langt du er nået med servicet på bilen.",speakerLabel:"Din mester spørger:",speakerQuote:"Hvordan går det med olieskiftet og tjekket af den sorte bil?",correctText:"Først fyldte jeg fire liter olie på, og bagefter tjekker jeg forruden.",options:["Først fyldte jeg fire liter olie på, og bagefter tjekker jeg forruden.","Bilen har desværre fået et fladt bagdæk på motorvejen.","Kunden har glemt sin bilnøgle derhjemme."],tokens:[{word:"Først",stress:"raekkefoelge"},{word:"fyldte"},{word:"jeg"},{word:"fire",stress:"tal",altMatch:["4","fire"]},{word:"liter"},{word:"olie",stress:"ny_info"},{word:"på,"},{word:"og"},{word:"bagefter",stress:"raekkefoelge"},{word:"tjekker"},{word:"jeg"},{word:"forruden.",stress:"ny_info"}],whyTip:'Med rækkefølgeordene "Først" og "bagefter" giver du et super klart overblik over dit arbejde.',translations:{en:"First I topped up four liters of oil, and afterwards I will check the windshield.",de:"Zuerst habe ich vier Liter Öl nachgefüllt, und danach prüfe ich die Frontscheibe.",es:"Primero rellené cuatro litros de aceite y después reviso el parabrisas.",pt:"Primeiro coloquei quatro litros de óleo e depois vou verificar o para-brisa.",tr:"Önce dört litre yağ doldurdum, sonra da ön camı kontrol edeceğim.",ar:"أولاً قمت بتعبئة أربعة لترات من الزيت، وبعد ذلك سأفحص الزجاج الأمامي.",fa:"اول چهار لیتر روغن ریختم و بعد شیشه جلو را چک می‌کنم.",ku:"Pêşî min çar lître rûn تێkir, û paşê ez ê cama pêşiyê kontrol bikim.",ur:"پہلے میں نے چار لیٹر تیل ڈالا، اور اس کے بعد میں اگلا شیشہ چیک کروں گا۔",ru:"Сначала я залил четыре литра масла, а затем проверю лобовое стекло.",uk:"Спочатку я залив чотири літри оливи, а потім перевірю лобове скло.",zh:"我先加了四升机油，接下来我检查挡风玻璃。",vi:"Trước tiên tôi đã đổ bốn lít dầu, và sau đó tôi sẽ kiểm tra kính chắn gió.",th:"อย่างแรกผมเติมน้ำมันเครื่องไปสี่ลิตรแล้ว และหลังจากนั้นผมจะตรวจเช็กกระจกหน้ารถครับ",ne:"पहिले मैले चार लिटर तेल भरें, र त्यसपछि म अगाडिको सिसा जाँच गर्छु।",ps:"لومړی مې څلور لیتره تېل واچول، او وروسته به مخکینۍ ښیښه وګورم."}},{id:"sp_8",category:"🤝 Til en kollega (fra Historie 2)",situation:"Du skal bruge værkstedets computer-tester for første gang og vil gerne se, hvordan man gør.",speakerLabel:"Situation på værkstedet:",speakerQuote:"En gul motorlampe lyser, og du er i tvivl om, hvordan testeren sættes til.",correctText:"Vil du lige vise mig testeren én gang?",options:["Vil du lige vise mig testeren én gang?","Udstødningen larmer meget under bilen.","Jeg har allerede skiftet alle fire vinterdæk."],tokens:[{word:"Vil"},{word:"du"},{word:"lige"},{word:"vise",stress:"ny_info"},{word:"mig"},{word:"testeren",stress:"ny_info"},{word:"én",stress:"tal",altMatch:["1","en","én","et"]},{word:"gang?"}],whyTip:"En klog og sikker sætning på en ny arbejdsplads: bed en kollega vise dig maskinen én gang, før du selv prøver.",translations:{en:"Will you just show me the diagnostic tester once?",de:"Würdest du mir das Diagnosegerät einmal kurz zeigen?",es:"¿Me enseñas el comprobador de diagnóstico una vez?",pt:"Você pode me mostrar o aparelho de teste uma vez?",tr:"Bana test cihazını bir kez gösterir misin?",ar:"هل يمكنك أن تريني جهاز الفحص مرة واحدة؟",fa:"می‌شود دستگاه تستر (دیاگ) را یک بار به من نشان بدهی؟",ku:"Tu dikarî cîhaza testerê carekê nîşanî min bidî?",ur:"کیا آپ مجھے ایک بار ٹیسٹر (کمپیوٹر) دکھا دیں گے؟",ru:"Покажешь мне тестер один раз?",uk:"Покажеш мені тестер один раз?",zh:"你能给我演示一下这个检测仪怎么用吗？",vi:"Bạn có thể chỉ cho tôi cách dùng máy chẩn đoán một lần được không?",th:"ช่วยสาธิตวิธีใช้เครื่องตรวจเช็กให้ผมดูสักครั้งได้ไหมครับ?",ne:"के तपाईं मलाई यो टेस्टर एक पटक देखाउन सक्नुहुन्छ?",ps:"آیا کولی شئ ماته یو ځل د معاینې ماشین (ټیسټر) وښایاست؟"}},{id:"sp_9",category:"🤝 Til mester (fra Historie 1)",situation:"Du er færdig med hjulskiftet, og mester tjekker sikkerheden.",speakerLabel:"Din mester spørger:",speakerQuote:"Huskede du at spænde hjulboltene efter med skruenøglen?",correctText:"Ja, til sidst spændte jeg alle fire hjul grundigt.",options:["Ja, til sidst spændte jeg alle fire hjul grundigt.","Nej, batteriet var desværre helt fladt.","Pristilbuddet ligger inde på kontoret."],tokens:[{word:"Ja,"},{word:"til"},{word:"sidst",stress:"raekkefoelge"},{word:"spændte"},{word:"jeg"},{word:"alle"},{word:"fire",stress:"tal",altMatch:["4","fire"]},{word:"hjul",stress:"ny_info"},{word:"grundigt.",stress:"beskrivende"}],whyTip:"Her rammer du alle 4 betoningsregler: rækkefølge (til sidst), tal (fire), ny info (hjul) og beskrivende ord (grundigt)!",translations:{en:"Yes, finally I tightened all four wheels thoroughly.",de:"Ja, zum Schluss habe ich alle vier Räder gründlich festgezogen.",es:"Sí, al final apreté las cuatro ruedas a fondo.",pt:"Sim, por fim apertei muito bem todas as quatro rodas.",tr:"Evet, son olarak dört tekerleğin hepsini iyice sıktım.",ar:"نعم، في النهاية قمت بشد جميع العجلات الأربع بإحكام.",fa:"بله، در آخر هر چهار چرخ را کاملاً محکم بستم.",ku:"Erê, di dawiyê de min her çar teker bi باشî şidandin.",ur:"جی ہاں، آخر میں میں نے چاروں پہیے اچھی طرح کس دیے۔",ru:"Да, в конце я тщательно затянул все четыре колеса.",uk:"Так, насамкінець я ретельно затягнув усі чотири колеса.",zh:"是的，最后我把四个车轮都彻底拧紧了。",vi:"Vâng, cuối cùng tôi đã siết chặt cả bốn bánh xe một cách kỹ lưỡng.",th:"ครับ สุดท้ายผมขันล้อทั้งสี่ล้อให้แน่นอย่างละเอียดเรียบร้อยแล้วครับ",ne:"हजुर, अन्त्यमा मैले चारवटै पाङ्ग्राहरू राम्रोसँग कसें।",ps:"هو، په پای کې مې څلور واړه ټایرونه په بشپړ غور سره کلک کړل."}},{id:"sp_10",category:"🤝 Til mester / kunde (fra Historie 4)",situation:"Peters bil er færdiglavet og klar til at blive hentet.",speakerLabel:"Din mester spørger:",speakerQuote:"Er Peters bil færdig, så han kan få den med hjem nu?",correctText:"Ja, bilen er heldigvis helt køreklar nu – her er nøglen.",options:["Ja, bilen er heldigvis helt køreklar nu – her er nøglen.","Først løfter jeg bilen op på autoliften.","Der sidder en stor skrue midt i dækket."],tokens:[{word:"Ja,"},{word:"bilen",stress:"ny_info"},{word:"er"},{word:"heldigvis",stress:"beskrivende"},{word:"helt"},{word:"køreklar",stress:"beskrivende"},{word:"nu"},{word:"–"},{word:"her"},{word:"er"},{word:"nøglen.",stress:"ny_info"}],whyTip:"En perfekt afslutningsfrase når du afleverer nøglen til mester eller kunden.",translations:{en:"Yes, fortunately the car is completely ready to drive now – here is the key.",de:"Ja, das Auto ist zum Glück jetzt komplett fahrbereit – hier ist der Schlüssel.",es:"Sí, afortunadamente el coche ya está listo para conducir – aquí está la llave.",pt:"Sim, felizmente o carro já está totalmente pronto para rodar – aqui está a chave.",tr:"Evet, neyse ki araba şimdi tamamen sürüşe hazır – işte anahtar.",ar:"نعم، لحسن الحظ السيارة جاهزة تماماً للقيادة الآن – تفضل المفتاح.",fa:"بله، خوشبختانه ماشین الان کاملاً آماده حرکت است – بفرمایید کلید.",ku:"Erê, bi xêrê erebe niha bi temamî amade ye ji bo ajotinê – kerem bike kilît.",ur:"جی ہاں، خوش قسمتی سے گاڑی اب چلنے کے لیے بالکل تیار ہے – یہ رہی چابی۔",ru:"Да, к счастью, машина уже полностью готова к поездке – вот ключ.",uk:"Так, на щастя, машина вже повністю готова до поїздки – ось ключ.",zh:"是的，幸好车子现在完全修好可以上路了 - 这是车钥匙。",vi:"Vâng, may mắn là xe hiện đã hoàn toàn sẵn sàng lăn bánh – chìa khóa đây ạ.",th:"ครับ โชคดีที่ตอนนี้รถพร้อมใช้งานเรียบร้อยแล้ว – นี่กุญแจรถครับ",ne:"हजुर, धन्न गाडी अब चलाउनका लागि पूर्ण रूपमा तयार छ – यी लिनुहोस् साँचो।",ps:"هو، له نېکه مرغه موټر اوس د چلولو لپاره بالکل چمتو دی – دا دی کیلي."}}];function ve(r,i=.9){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const M=new SpeechSynthesisUtterance(r);M.lang="da-DK",M.rate=i,window.speechSynthesis.speak(M)}let Y=0,ye=!1;const je=document.createElement("div");je.style.cssText="max-width:920px; margin:0 auto; background:rgba(30,41,59,0.72); border:1px solid rgba(255,255,255,0.12); border-radius:20px; padding:1.8rem; box-shadow:0 12px 30px rgba(0,0,0,0.35);";function ge(){je.innerHTML="";const r=I[Y];let i=Te();const M=document.createElement("div");M.style.cssText="background:rgba(15,23,42,0.92); border:1.5px solid rgba(56,189,248,0.35); border-radius:16px; padding:1.1rem 1.25rem; margin-bottom:1.4rem;",M.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
                <div style="font-weight:800; font-size:1.05rem; color:#38bdf8;">
                    🎯 Regler for dansk betoning (tryk) – Dine første 3 måneder på værkstedet
                </div>
                <span style="font-size:0.8rem; color:#94a3b8;">Ord med <u style="text-decoration-thickness:2px; text-underline-offset:3px; color:white;">understregning</u> skal siges med ekstra tryk!</span>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(195px, 1fr)); gap:0.65rem;">
                ${Object.values(b).map(Z=>`
                    <div style="background:${Z.bg}; border-left:4px solid ${Z.borderColor}; padding:0.55rem 0.75rem; border-radius:10px;">
                        <div style="font-weight:800; font-size:0.88rem; color:${Z.color}; margin-bottom:0.2rem;">${Z.label}</div>
                        <div style="font-size:0.78rem; color:#cbd5e1; line-height:1.35;">${Z.desc}</div>
                    </div>
                `).join("")}
            </div>
        `,je.appendChild(M);const J=document.createElement("div");J.style.cssText="display:flex; gap:0.4rem; flex-wrap:wrap; justify-content:center; margin-bottom:1.3rem;",I.forEach((Z,U)=>{const z=document.createElement("button");z.type="button",z.style.cssText=`padding:0.4rem 0.8rem; border-radius:16px; font-weight:800; font-size:0.82rem; cursor:pointer; border:1.5px solid ${U===Y?"#38bdf8":"#475569"}; background:${U===Y?"#0284c7":"#1e293b"}; color:white;`,z.textContent=`${U+1}`,z.title=Z.category,z.onclick=()=>{Y=U,ye=!1,ge()},J.appendChild(z)}),je.appendChild(J);const L=document.createElement("div");L.style.cssText="background:#0f172a; border-left:4px solid #f59e0b; border-radius:14px; padding:1.25rem; margin-bottom:1.3rem;",L.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.5rem;">
                <span style="background:rgba(245,158,11,0.18); color:#fbbf24; border:1px solid rgba(245,158,11,0.4); padding:0.25rem 0.75rem; border-radius:20px; font-size:0.8rem; font-weight:800;">
                    Situation ${Y+1} / ${I.length} • ${r.category}
                </span>
                <button type="button" id="bv-sp-listen-prompt" style="background:#1e293b; color:#38bdf8; border:1px solid #0284c7; padding:0.35rem 0.85rem; border-radius:16px; font-weight:700; font-size:0.82rem; cursor:pointer;">
                    🔊 Lyt til replikken
                </button>
            </div>
            <p style="margin:0 0 0.6rem; color:#94a3b8; font-size:0.94rem;"><strong>📍 Situation:</strong> ${r.situation}</p>
            <div style="background:#1e293b; border-radius:12px; padding:0.9rem 1.1rem; border:1px solid rgba(255,255,255,0.08);">
                <div style="font-size:0.8rem; font-weight:800; color:#38bdf8; text-transform:uppercase; margin-bottom:0.25rem;">${r.speakerLabel}</div>
                <div style="font-size:1.2rem; font-weight:700; color:white;">"${r.speakerQuote}"</div>
            </div>
        `,L.querySelector("#bv-sp-listen-prompt").onclick=()=>ve(r.speakerQuote,.92),je.appendChild(L);const le=document.createElement("div");le.style.cssText="margin-bottom:1.4rem;",le.innerHTML='<h3 style="margin:0 0 0.75rem; font-size:1.15rem; color:white;">1️⃣ Hvad siger du? (Vælg den rigtige sætning):</h3>';const E=document.createElement("div");E.style.cssText="display:flex; flex-direction:column; gap:0.65rem;";const t=document.createElement("div");t.style.cssText="margin-top:0.75rem; font-weight:700;";const o=document.createElement("div");o.style.display=ye?"block":"none",Dt([...r.options]).forEach(Z=>{const U=document.createElement("button");U.type="button";const z=Z===r.correctText;U.style.cssText=`text-align:left; background:${ye&&z?"rgba(34,197,94,0.22)":"#1e293b"}; border:2px solid ${ye&&z?"#22c55e":"#475569"}; color:white; padding:0.95rem 1.2rem; border-radius:12px; font-size:1.05rem; font-weight:700; cursor:pointer; transition:all 0.2s;`,U.textContent=`"${Z}"`,U.onclick=()=>{z?(ye=!0,Array.from(E.children).forEach(ze=>{ze.style.opacity="0.55"}),U.style.opacity="1",U.style.background="rgba(34, 197, 94, 0.22)",U.style.borderColor="#22c55e",U.style.color="#4ade80",t.innerHTML=`<span style="color:#4ade80;">✓ Helt rigtigt! 💡 ${r.whyTip}</span>`,o.style.display="block",ve(r.correctText,.9),o.scrollIntoView({behavior:"smooth",block:"nearest"})):(U.style.background="rgba(239, 68, 68, 0.22)",U.style.borderColor="#ef4444",U.style.color="#f87171",t.innerHTML='<span style="color:#f87171;">✗ Den sætning passer ikke til situationen – prøv en anden!</span>')},E.appendChild(U)}),le.appendChild(E),le.appendChild(t),je.appendChild(le);const h=r.tokens.map((Z,U)=>{if(!Z.stress)return`<span class="bv-sp-token" data-tidx="${U}" style="display:inline-flex; flex-direction:column; align-items:center; margin:0 0.22rem; padding:0.2rem 0.15rem; font-size:1.45rem; font-weight:600; color:#cbd5e1;">
                    <span>${Z.word}</span>
                    <span style="font-size:0.68rem; color:transparent; user-select:none; margin-top:0.25rem;">•</span>
                </span>`;const z=b[Z.stress];return`<span class="bv-sp-token bv-sp-stressed" data-tidx="${U}" style="display:inline-flex; flex-direction:column; align-items:center; margin:0 0.28rem; padding:0.2rem 0.3rem; background:${z.bg}; border-radius:10px;">
                <span style="font-size:1.52rem; font-weight:900; color:white; border-bottom:4px solid ${z.borderColor}; padding-bottom:2px;">
                    ${Z.word}
                </span>
                <span style="font-size:0.7rem; font-weight:800; color:${z.color}; margin-top:0.3rem; white-space:nowrap;">
                    ${z.short}
                </span>
            </span>`}).join(" ");o.innerHTML=`
            <div style="background:#0f172a; border:2px solid #38bdf8; border-radius:18px; padding:1.5rem; margin-top:1rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.9rem;">
                    <h3 style="margin:0; font-size:1.18rem; color:#38bdf8;">
                        2️⃣ Sig sætningen højt – læg ekstra tryk på de <u>understregede</u> ord:
                    </h3>
                    <div style="display:flex; align-items:center; gap:0.4rem;">
                        <span style="font-size:0.8rem; color:#94a3b8; font-weight:700;">🌍 Oversættelse:</span>
                        <select id="bv-sp-trans-lang" style="background:#1e293b; color:white; border:1px solid #38bdf8; border-radius:8px; padding:0.25rem 0.55rem; font-size:0.8rem; font-weight:700; cursor:pointer;">
                            ${ne.map(Z=>`<option value="${Z.code}" ${Z.code===i?"selected":""}>${Z.label}</option>`).join("")}
                        </select>
                    </div>
                </div>

                <!-- Sætning med understregede betoningsord -->
                <div id="bv-sp-sentence-display" style="background:#1e293b; border-radius:14px; padding:1.35rem 1rem; text-align:center; line-height:2.1; margin-bottom:0.9rem; border:1px solid rgba(255,255,255,0.08);">
                    ${h}
                </div>

                <!-- Oversættelse på valgt sprog -->
                <div style="background:rgba(56,189,248,0.1); border-left:3px solid #38bdf8; padding:0.6rem 0.95rem; border-radius:8px; margin-bottom:1.2rem; color:#e2e8f0; font-size:0.96rem;">
                    🌍 <strong id="bv-sp-trans-out">${r.translations[i]||r.translations.en}</strong>
                </div>

                <!-- Knapper til lytning og indtaling (Udtalefeedback) -->
                <div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:1.1rem;">
                    <button type="button" id="bv-sp-listen-normal" style="background:#2563eb; color:white; border:none; padding:0.75rem 1.25rem; border-radius:12px; font-weight:800; font-size:0.95rem; cursor:pointer;">
                        🔊 Lyt i naturligt tempo
                    </button>
                    <button type="button" id="bv-sp-listen-slow" style="background:#1e293b; color:#38bdf8; border:1.5px solid #0284c7; padding:0.75rem 1.25rem; border-radius:12px; font-weight:800; font-size:0.95rem; cursor:pointer;">
                        🐢 Lyt langsomt (hør betoningen)
                    </button>
                    <button type="button" id="bv-sp-record-btn" style="background:linear-gradient(135deg, #ef4444, #dc2626); color:white; border:none; padding:0.75rem 1.4rem; border-radius:12px; font-weight:800; font-size:0.98rem; cursor:pointer; box-shadow:0 4px 15px rgba(239,68,68,0.35);">
                        🎙️ Indtal sætningen (Udtalefeedback)
                    </button>
                </div>

                <!-- Udtalefeedback resultat-boks -->
                <div id="bv-sp-speech-feedback" style="min-height:48px; text-align:center;"></div>

                <!-- Navigation til næste opgave -->
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1.2rem; padding-top:1rem; border-top:1px solid rgba(255,255,255,0.08);">
                    <button type="button" id="bv-sp-prev" style="background:#334155; color:white; border:none; padding:0.6rem 1.1rem; border-radius:10px; font-weight:700; cursor:pointer;">
                        ← Forrige
                    </button>
                    <button type="button" id="bv-sp-next" style="background:#22c55e; color:#0f172a; border:none; padding:0.65rem 1.35rem; border-radius:10px; font-weight:800; cursor:pointer;">
                        ${Y<I.length-1?"Næste situation ➔":"Start forfra (Situation 1) 🔄"}
                    </button>
                </div>
            </div>
        `,o.querySelector("#bv-sp-trans-lang").onchange=Z=>{i=Z.target.value,qe(i),o.querySelector("#bv-sp-trans-out").textContent=r.translations[i]||r.translations.en},o.querySelector("#bv-sp-listen-normal").onclick=()=>ve(r.correctText,.92),o.querySelector("#bv-sp-listen-slow").onclick=()=>ve(r.correctText,.68),o.querySelector("#bv-sp-prev").onclick=()=>{Y=(Y-1+I.length)%I.length,ye=!1,ge()},o.querySelector("#bv-sp-next").onclick=()=>{Y=(Y+1)%I.length,ye=!1,ge()};const d=o.querySelector("#bv-sp-record-btn"),W=o.querySelector("#bv-sp-speech-feedback");function v(Z){return(Z||"").toLowerCase().replace(/[.,!?–\-:;"'()]/g,"").trim()}function me(Z){const U=Z.toLowerCase().replace(/[.,!?–\-:;"'()]/g," ").split(/\s+/).filter(Boolean);let z=0,ze=0,we=0,$e=0;const rt=[];r.tokens.forEach(er=>{const sr=v(er.word);if(!sr)return;z++;const dr=[sr,...(er.altMatch||[]).map(gr=>gr.toLowerCase())],Ut=U.some(gr=>dr.includes(gr)||sr.length>=5&&gr.startsWith(sr.slice(0,4)));Ut&&ze++,er.stress&&(we++,Ut&&$e++);const wr=!!er.stress;rt.push(`
                    <span style="display:inline-block; margin:0.2rem; padding:0.25rem 0.6rem; border-radius:8px; font-weight:${wr?"900":"700"}; font-size:0.95rem; background:${Ut?"rgba(34,197,94,0.2)":"rgba(239,68,68,0.2)"}; color:${Ut?"#4ade80":"#f87171"}; border:1.5px solid ${Ut?"#22c55e":"#ef4444"}; ${wr?"text-decoration:underline; text-underline-offset:3px;":""}">
                        ${Ut?"✓":"✗"} ${er.word}
                    </span>
                `)});const Mt=z>0?Math.round(ze/z*100):0,Qt=we>0?Math.round($e/we*100):100,ar=Mt>=75?"#4ade80":Mt>=45?"#fbbf24":"#f87171",kr=Mt>=75?`🎉 Flot udtale! Du ramte ${$e} af ${we} betonede nøgleord tydeligt!`:`👍 Godt forsøg! Du fik ${$e} af ${we} betonede ord med – prøv gerne igen og læg ekstra tryk på de understregede ord.`;W.innerHTML=`
                <div style="background:rgba(15,23,42,0.9); border:1.5px solid ${ar}; border-radius:14px; padding:1rem; margin-top:0.5rem;">
                    <div style="font-weight:800; font-size:1.05rem; color:${ar}; margin-bottom:0.4rem;">
                        ${kr} (Score: ${Mt}% • Betoning: ${Qt}%)
                    </div>
                    <div style="font-size:0.88rem; color:#94a3b8; margin-bottom:0.65rem;">
                        🎤 Vi hørte dig sige: <strong style="color:white;">"${Z}"</strong>
                    </div>
                    <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.25rem;">
                        ${rt.join("")}
                    </div>
                </div>
            `}d.onclick=()=>{const Z=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Z){W.innerHTML=`
                    <div style="background:rgba(245,158,11,0.16); border:1px solid #f59e0b; color:#fde68a; padding:0.95rem; border-radius:12px; font-weight:700;">
                        ℹ️ Din browser understøtter ikke direkte mikrofon-genkendelse. Klik på <strong>🔊 Lyt i naturligt tempo</strong> og sig sætningen højt med tydeligt tryk på de <u>understregede</u> ord!
                        <div style="margin-top:0.6rem;">
                            <button type="button" id="bv-sp-self-ok" style="background:#22c55e; color:#0f172a; border:none; padding:0.5rem 1.1rem; border-radius:8px; font-weight:800; cursor:pointer;">
                                ✓ Jeg har sagt sætningen højt med betoning!
                            </button>
                        </div>
                    </div>
                `;const U=W.querySelector("#bv-sp-self-ok");U&&(U.onclick=()=>me(r.correctText));return}try{const U=new Z;U.lang="da-DK",U.interimResults=!1,U.maxAlternatives=1,d.textContent="🔴 Lytter... Sig sætningen nu!",d.style.background="#f59e0b",d.style.color="#0f172a",W.innerHTML=`<div style="color:#fbbf24; font-weight:700;">🎤 Mikrofonen er åben – sig: <em>"${r.correctText}"</em></div>`,U.onresult=z=>{const ze=z.results[0][0].transcript;me(ze)},U.onerror=()=>{W.innerHTML=`
                        <div style="background:rgba(239,68,68,0.15); border:1px solid #ef4444; color:#f87171; padding:0.85rem; border-radius:12px; font-weight:700;">
                            ⚠️ Kunne ikke fange lyden fra mikrofonen. Tjek at mikrofon er tilladt, eller prøv igen!
                        </div>
                    `},U.onend=()=>{d.textContent="🎙️ Indtal sætningen igen (Udtalefeedback)",d.style.background="linear-gradient(135deg, #ef4444, #dc2626)",d.style.color="white"},U.start()}catch{me(r.correctText)}},je.appendChild(o)}ge(),n.appendChild(je),Ae.appendChild(n),C.appendChild(e)}function Hn(C,H,D={}){C.innerHTML="";const e=document.createElement("div");e.className="view-container koekken-view";const m=document.createElement("div");m.className="top-bar",m.style.cssText="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;";const w=document.createElement("button");w.className="back-btn",w.innerHTML=N("arbejde_back_to_hub","← Tilbage til Arbejde"),w.onclick=()=>H("mit_hverdagsliv_arbejde"),m.appendChild(w);const ue=document.createElement("div");ue.style.cssText="display:flex; gap:0.45rem; flex-wrap:wrap;",ue.innerHTML=`
        <button type="button" id="kk-switch-bil" style="background:#1e293b; color:#cbd5e1; border:1.5px solid #475569; padding:0.45rem 0.95rem; border-radius:20px; font-weight:800; font-size:0.84rem; cursor:pointer;">
            ${N("arbejde_switch_to_bil","🔧 Skift til Bilværksted ➔")}
        </button>
        <button type="button" id="kk-switch-koekken" style="background:#16a34a; color:white; border:1.5px solid #4ade80; padding:0.45rem 0.95rem; border-radius:20px; font-weight:800; font-size:0.84rem; cursor:pointer;">
            👩‍🍳 ${N("arbejde_koekken_title","Som køkkenassistent")} ${N("arbejde_active_label","(Aktiv)")}
        </button>
    `,ue.querySelector("#kk-switch-bil").onclick=()=>H("mit_hverdagsliv_arbejde_bilvaerksted"),m.appendChild(ue),e.appendChild(m);function j(n,b=.9){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const I=new SpeechSynthesisUtterance(n);I.lang="da-DK",I.rate=b,window.speechSynthesis.speak(I)}const P=[{id:"koekkenassistent",num:1,word:"en køkkenassistent",clean:"køkkenassistent",wordClass:"substantiv",gender:"en",forms:"en køkkenassistent • køkkenassistenten • køkkenassistenter • køkkenassistenterne",x:34,y:48,icon:"👩‍🍳",isCore:!1,definition:"Medarbejder i et storkøkken eller en kantine, som forbereder råvarer, snitter salat, bager brød, anretter buffet og holder køkkenet rent.",fixedTerms:"at arbejde som køkkenassistent • at hjælpe i kantinen",sentence:"Køkkenassistenten snitter friske grøntsager på det grønne skærebræt."},{id:"kok",num:2,word:"en kok / køkkenchef",clean:"kok",wordClass:"substantiv",gender:"en",forms:"en kok • kokken • kokke • kokkene",x:54,y:44,icon:"👨‍🍳",isCore:!0,definition:"Faglært person i køkkenet, som planlægger dagens menu, laver varme retter og leder arbejdet i køkkenet.",fixedTerms:"at spørge kokken • køkkenchefens menuplan",sentence:"Kokken står ved komfuret og smager den varme suppe til."},{id:"skaerebraet",num:3,word:"et skærebræt",clean:"skærebræt",wordClass:"substantiv",gender:"et",forms:"et skærebræt • skærebrættet • skærebrætter • skærebrætterne",x:31,y:63,icon:"🟩",isCore:!1,definition:"Plast- eller træplade, man skærer madvarer på. I storkøkkener bruger man bestemte farver (f.eks. grønt til grøntsager og rødt til råt kød).",fixedTerms:"et grønt skærebræt til grønt • at skifte skærebræt mellem råvarer",sentence:"Husk altid at bruge et rent, grønt skærebræt, når du snitter salat."},{id:"kokkekniv",num:4,word:"en kokkekniv",clean:"kokkekniv",wordClass:"substantiv",gender:"en",forms:"en kokkekniv • kokkekniven • kokkeknive • kokkeknivene",x:37,y:64,icon:"🔪",isCore:!0,definition:"Stor, skarp køkkenkniv, som bruges til at hakke og snitte grøntsager, urter og kød.",fixedTerms:"en skarp kokkekniv • læg aldrig en skarp kniv i opvaskevandet",sentence:"Køkkenassistenten holder godt fast om skæftet på den skarpe kokkekniv."},{id:"gryde",num:5,word:"en gryde",clean:"gryde",wordClass:"substantiv",gender:"en",forms:"en gryde • gryden • gryder • gryderne",x:52,y:57,icon:"🍲",isCore:!0,definition:"Stor beholder af rustfrit stål med to håndtag, som bruges til at koge suppe, kartofler eller sovs på komfuret.",fixedTerms:"en stor suppegryde • at sætte gryden i blød",sentence:"Den varme tomatsuppe simrer stille i den store gryde på komfuret."},{id:"industriovn",num:6,word:"en industriovn",clean:"industriovn",wordClass:"substantiv",gender:"en",forms:"en industriovn • industriovnen • industriovne • industriovnene",x:78,y:45,icon:"♨️",isCore:!0,definition:"Stor professionel ovn med damp og varmluft, hvor man kan bage mange bageplader med brød eller stege kød på én gang.",fixedTerms:"at forvarme ovnen til 200 grader • pas på dampen fra industriovnen",sentence:"Industriovnen bipper, når grovbollerne er færdigbagte."},{id:"bageplade",num:7,word:"en bageplade (stikvogn)",clean:"bageplade",wordClass:"substantiv",gender:"en",forms:"en bageplade • bagepladen • bageplader • bagepladerne",x:74,y:58,icon:"🍞",isCore:!1,definition:"Flad metalplade med bagepapir, som sættes ind i ovnen eller på en høj rulle-stikvogn.",fixedTerms:"en rygende varm bageplade • bagepapir på bagepladen",sentence:"Han tager den varme bageplade med friskbagte boller ud med ovnhandsker."},{id:"koelerum",num:8,word:"et kølerum",clean:"kølerum",wordClass:"substantiv",gender:"et",forms:"et kølerum • kølerummet • kølerum • kølerummene",x:14,y:42,icon:"❄️",isCore:!0,definition:"Stort køleskab, man kan gå ind i, hvor mælk, kød, pålæg og grøntsager opbevares koldt (højst 5 grader).",fixedTerms:"at tjekke temperaturen i kølerummet • sæt varerne på køl med det samme",sentence:"Inde i kølerummet står mælk, smør og friske grøntsager på hylderne."},{id:"opvaskemaskine",num:9,word:"en opvaskemaskine (industriopvasker)",clean:"opvaskemaskine",wordClass:"substantiv",gender:"en",forms:"en opvaskemaskine • opvaskemaskinen • opvaskemaskiner • opvaskemaskinerne",x:16,y:68,icon:"🍽️",isCore:!0,definition:"Hurtig professionel hætte-opvaskemaskine, der vasker og desinficerer en hel bakke tallerkener og bestik på 2 minutter.",fixedTerms:"at spule tallerkenerne af • at køre en bakke gennem opvaskemaskinen",sentence:"I opvasken kører opvaskemaskinen på højtryk efter frokostpausen."},{id:"roeremaskine",num:10,word:"en røremaskine",clean:"røremaskine",wordClass:"substantiv",gender:"en",forms:"en røremaskine • røremaskinen • røremaskiner • røremaskinerne",x:64,y:66,icon:"🥣",isCore:!1,definition:"Stor elektrisk køkkenmaskine på gulvet eller bordet, som ælter rugbrødsdej, rører fars eller pisker dressinger.",fixedTerms:"at ælte dej i røremaskinen • sluk røremaskinen før rengøring",sentence:"Den store røremaskine ælter ti kilo dej til dagens friske grovboller."},{id:"forklaede",num:11,word:"et forklæde",clean:"forklæde",wordClass:"substantiv",gender:"et",forms:"et forklæde • forklædet • forklæder • forklæderne",x:34,y:55,icon:"🎽",isCore:!1,definition:"Arbejdsklæde, man binder foran kroppen for at beskytte tøjet og holde god køkkenhygiejne.",fixedTerms:"at tage et rent forklæde på • arbejdstøj og forklæde",sentence:"Hver morgen tager køkkenassistenten et helt rent forklæde på."},{id:"engangshandske",num:12,word:"en engangshandske",clean:"engangshandske",wordClass:"substantiv",gender:"en",forms:"en engangshandske • engangshandsken • engangshandsker • engangshandskerne",x:43,y:58,icon:"🧤",isCore:!1,definition:"Tynde, blå plasthandsker, som bruges til hygiejnisk håndtering af pålæg, salat og spiseklar mad.",fixedTerms:"at skifte engangshandsker ofte • vask hænder før du tager handsker på",sentence:"Hun har blå engangshandsker på, mens hun anretter fadet med laks og salat."},{id:"raavare",num:13,word:"en råvare (grøntsager)",clean:"råvare",wordClass:"substantiv",gender:"en",forms:"en råvare • råvaren • råvarer • råvarerne",x:25,y:74,icon:"🥕",isCore:!0,definition:"Friske ingredienser som grøntsager, frugt, kød, fisk, æg og mel, som bruges til at lave maden fra bunden.",fixedTerms:"friske økologiske råvarer • varemodtagelse af råvarer",sentence:"Om morgenen modtager køkkenet kasser med friske råvarer som gulerødder og porrer."},{id:"datomaerkning",num:14,word:"en datomærkning (label)",clean:"datomærkning",wordClass:"substantiv",gender:"en",forms:"en datomærkning • datomærkningen • datomærkninger • datomærkningerne",x:20,y:30,icon:"🏷️",isCore:!1,definition:"Klistermærke (label) på bøtter i kølerummet med indhold og dato for, hvornår maden er lavet og senest skal bruges.",fixedTerms:"husk datomærkning på alle bøtter • først ind, først ud (FIFO)",sentence:"Fødevarestyrelsen tjekker, at alle bøtter i kølerummet har tydelig datomærkning."},{id:"affaldsspand",num:15,word:"en affaldsspand (madaffald)",clean:"affaldsspand",wordClass:"substantiv",gender:"en",forms:"en affaldsspand • affaldsspanden • affaldsspande • affaldsspandene",x:10,y:82,icon:"🗑️",isCore:!0,definition:"Beholder med låg og fodpedal til sortering af grøntsagsskræller, madaffald og plast i køkkenet.",fixedTerms:"at sortere madaffald • at tømme affaldsspanden og skifte pose",sentence:"Kartoffelskrællerne smides direkte i den grønne affaldsspand til madaffald."},{id:"buffet",num:16,word:"en buffet (kantine)",clean:"buffet",wordClass:"substantiv",gender:"en",forms:"en buffet • buffeten • buffeter • buffeterne",x:88,y:68,icon:"🥗",isCore:!1,definition:"Langt serveringsbord i kantinen, hvor medarbejdere og gæster selv tager salat, brød, pålæg og dagens varme ret.",fixedTerms:"at fylde buffeten op • frokostbuffeten åbner klokken 11.30",sentence:"Klokken 11.30 står hele kantinens buffet klar med salatbar og varm mad."},{id:"skraelle",num:17,word:"at skrælle",clean:"skrælle",wordClass:"verbum",forms:"at skrælle • skræller • skrællede • har skrællet",x:26,y:56,icon:"🥔",isCore:!1,definition:"At fjerne den yderste skræl på f.eks. kartofler, gulerødder, løg eller æbler med en skrællekniv.",fixedTerms:"at skrælle fem kilo kartofler • at skrælle gulerødder ved vasken",sentence:"Om morgenen skræller køkkenassistenten kartofler og gulerødder til dagens suppe."},{id:"snitte",num:18,word:"at snitte / hakke",clean:"snitte",wordClass:"verbum",forms:"at snitte • snitter • snittede • har snittet",x:35,y:60,icon:"🥬",isCore:!0,definition:"At skære grøntsager, kål eller krydderurter i fine strimler eller små tern med en kniv.",fixedTerms:"at snitte spidskål fint • at hakke løg og persille",sentence:"Hun snitter kål og peberfrugt i helt fine strimler til salatbaren."},{id:"roere",num:19,word:"at røre (rundt)",clean:"røre",wordClass:"verbum",forms:"at røre • rører • rørte • har rørt",x:50,y:53,icon:"🥄",isCore:!0,definition:"At bevæge en grydeske eller et piskeris rundt i gryden, så suppen eller sovsen ikke brænder på.",fixedTerms:"at røre rundt i gryden • at røre en dressing sammen",sentence:"Husk at røre jævnligt rundt i gryden, så mælkesovsen ikke brænder på i bunden."},{id:"bage",num:20,word:"at bage / stege",clean:"bage",wordClass:"verbum",forms:"at bage • bager • bagte • har bagt",x:80,y:52,icon:"🥐",isCore:!0,definition:"At tilberede brød, boller, kager eller ovnretter ved høj varme inde i industriovnen.",fixedTerms:"at bage friske grovboller • at stege kylling i ovnen",sentence:"Hver morgen bager vi frisk rugbrød og lune boller i industriovnen."},{id:"vaske_op",num:21,word:"at vaske op",clean:"vaske op",wordClass:"verbum",forms:"at vaske op • vasker op • vaskede op • har vasket op",x:19,y:63,icon:"🫧",isCore:!0,definition:"At skylle snavset service, gryder og fade af og vaske dem rene i industriopvaskeren.",fixedTerms:"at tage opvasken • at vaske gryder og kantiner op",sentence:"Vi hjælper hinanden med at vaske hurtigt op, når frokosten er slut."},{id:"spritte_af",num:22,word:"at spritte af / rengøre",clean:"spritte af",wordClass:"verbum",forms:"at spritte af • spritter af • sprittede af • har sprittet af",x:46,y:76,icon:"🧴",isCore:!1,definition:"At vaske stålborde, håndtag og skærebrætter med sæbe og bagefter desinficere dem med fødevaregodkendt sprit.",fixedTerms:"at spritte stålbordet af • at rengøre alle overflader efter brug",sentence:"Efter snittearbejdet vasker og spritter han hele stålbordet grundigt af."},{id:"anrette",num:23,word:"at anrette",clean:"anrette",wordClass:"verbum",forms:"at anrette • anretter • anrettede • har anrettet",x:85,y:62,icon:"🍱",isCore:!1,definition:"At lægge maden pænt og indbydende op på fade, i skåle eller på tallerkener med friske krydderurter på toppen.",fixedTerms:"at anrette salaten pænt • at anrette på store fade til buffeten",sentence:"Køkkenassistenten anretter salaten i store skåle og pynter med frisk persille."},{id:"smage_til",num:24,word:"at smage til",clean:"smage til",wordClass:"verbum",forms:"at smage til • smager til • smagte til • har smagt til",x:57,y:50,icon:"🧂",isCore:!0,definition:"At smage på maden med en ren ske og tilsætte salt, peber, citron eller krydderier, indtil smagen er helt rigtig.",fixedTerms:"at smage suppen til med salt og peber • brug altid en ren smageske",sentence:"Inden servering smager kokken suppen til med lidt salt og friskkværnet peber."},{id:"frisk",num:25,word:"frisk",clean:"frisk",wordClass:"adjektiv",forms:"frisk (en) • friskt (et) • friske (flertal/bestemt)",x:28,y:70,icon:"🌿",isCore:!0,definition:"Helt nyhøstet, nybagt eller nylavet – med god duft, farve og sprødhed (det modsatte af gammel eller slatten).",fixedTerms:"friske grøntsager • friskbagt brød • friske krydderurter",sentence:"Gæsterne i kantinen elsker sprød salat lavet af helt friske råvarer."},{id:"ren",num:26,word:"ren / hygiejnisk",clean:"ren",wordClass:"adjektiv",forms:"ren (en) • rent (et) • rene (flertal/bestemt)",x:42,y:79,icon:"✨",isCore:!0,definition:"Fri for snavs og bakterier (det modsatte af beskidt/snavset). God køkkenhygiejne kræver rene hænder og rene borde.",fixedTerms:"et rent skærebræt • rene hænder og rent forklæde",sentence:"Stålbordet er helt rent og klar til næste opgave."},{id:"skarp",num:27,word:"skarp",clean:"skarp",wordClass:"adjektiv",forms:"skarp (en) • skarpt (et) • skarpe (flertal/bestemt)",x:40,y:34,icon:"⚡",isCore:!0,definition:"En kniv, der skærer let og præcist gennem grøntsager og kød (det modsatte af en sløv kniv).",fixedTerms:"pas på, kniven er meget skarp! • en skarp kokkekniv",sentence:"En skarp kokkekniv gør snittearbejdet både hurtigere og mere sikkert."},{id:"serveringsklar",num:28,word:"klar / serveringsklar",clean:"serveringsklar",wordClass:"adjektiv",forms:"serveringsklar (en) • serveringsklart (et) • serveringsklare (flertal/bestemt)",x:90,y:60,icon:"✅",isCore:!1,definition:"Helt færdiglavet, smagt til og anrettet, så maden kan sættes direkte ind på buffeten til gæsterne.",fixedTerms:"maden er serveringsklar • buffeten står klar til gæsterne",sentence:"Alle fade med salat og varm mad er nu serveringsklare til klokken 11.30."},{id:"grundigt",num:29,word:"grundigt",clean:"grundigt",wordClass:"adverbium",forms:"Mådesadverbium (beskriver hvordan rengøring og vask udføres)",x:23,y:48,icon:"🧼",isCore:!0,definition:"Nøje og omhyggeligt, så al jord på grøntsagerne og alle bakterier på hænder og borde fjernes.",fixedTerms:"at vaske hænder grundigt • at skylle porrerne grundigt for jord",sentence:"Før du rører ved maden, skal du vaske dine hænder grundigt med vand og sæbe."},{id:"forsigtigt",num:30,word:"forsigtigt",clean:"forsigtigt",wordClass:"adverbium",forms:"Mådesadverbium (beskriver sikkerhed ved varme ovne og skarpe knive)",x:72,y:54,icon:"🧤",isCore:!0,definition:"Stille og opmærksomt, så man ikke brænder sig på varme plader eller skærer sig på kniven.",fixedTerms:"at tage den varme plade forsigtigt ud • at gå forsigtigt med varm suppe",sentence:"Hun løfter forsigtigt den varme bageplade ud af industriovnen med tykke handsker."},{id:"hurtigt",num:31,word:"hurtigt",clean:"hurtigt",wordClass:"adverbium",forms:"Mådesadverbium (beskriver tempo, når der er travlt ved frokosttid)",x:83,y:74,icon:"⚡",isCore:!0,definition:"I et rask tempo uden ventetid – især når køen ved buffeten er lang, eller varer skal på køl.",fixedTerms:"at fylde buffeten hurtigt op • at sætte mælk og fisk hurtigt på køl",sentence:"Når fadet på buffeten er tomt, henter køkkenassistenten hurtigt et nyt fad inde fra køkkenet."},{id:"heldigvis",num:32,word:"heldigvis",clean:"heldigvis",wordClass:"adverbium",forms:"Holdningsadverbium (udtrykker lettelse i en travl køkkenhverdag)",x:92,y:48,icon:"🍀",isCore:!0,definition:"Viser lettelse over, at maden nåede at blive klar til tiden, eller at alle råvarer er på lager.",fixedTerms:"maden blev heldigvis klar til tiden • vi har heldigvis mere brød i ovnen",sentence:"Der kom mange gæster i kantinen i dag, men vi havde heldigvis bagt ekstra boller!"}],re={substantiv:{label:"🟢 Substantiv",short:"Substantiv",color:"#22c55e",bg:"rgba(34, 197, 94, 0.18)"},verbum:{label:"🔴 Verbum",short:"Verbum",color:"#ef4444",bg:"rgba(239, 68, 68, 0.18)"},adjektiv:{label:"🟠 Adjektiv",short:"Adjektiv",color:"#f97316",bg:"rgba(249, 115, 22, 0.18)"},adverbium:{label:"🔵 Adverbium",short:"Adverbium",color:"#38bdf8",bg:"rgba(56, 189, 248, 0.18)"}},ne=[{code:"en",label:"🇬🇧 English (Engelsk)"},{code:"de",label:"🇩🇪 Deutsch (Tysk)"},{code:"es",label:"🇪🇸 Español (Spansk)"},{code:"pt",label:"🇵🇹 Português (Portugisisk)"},{code:"tr",label:"🇹🇷 Türkçe (Tyrkisk)"},{code:"ar",label:"🇸🇦 العربية (Arabisk)"},{code:"fa",label:"🇮🇷 فارسی (Farsi)"},{code:"ku",label:"☀️ Kurdî (Kurdisk)"},{code:"ur",label:"🇵🇰 اردو (Urdu)"},{code:"ru",label:"🇷🇺 Русский (Russisk)"},{code:"uk",label:"🇺🇦 Українська (Ukrainsk)"},{code:"zh",label:"🇨🇳 中文 (Kinesisk)"},{code:"vi",label:"🇻🇳 Tiếng Việt (Vietnamesisk)"},{code:"th",label:"🇹🇭 ไทย (Thai)"},{code:"ne",label:"🇳🇵 नेपाली (Nepalesisk)"},{code:"ps",label:"🇦🇫 پښتو (Pashto)"},{code:"sq",label:"🇦🇱 Shqip (Albansk)"}];function Te(){const n=Yt?Yt():"da";return n&&n!=="da"?n:localStorage.getItem("bv_preferred_trans_lang")||"en"}function qe(n){localStorage.setItem("bv_preferred_trans_lang",n)}const He={koekkenassistent:{en:"a kitchen assistant / catering assistant",de:"ein Küchenhelfer / Küchenassistent",es:"un ayudante de cocina",pt:"um auxiliar de cozinha",tr:"bir mutfak asistanı / aşçı yardımcısı",ar:"مساعد مطبخ",fa:"کمک‌آشپز / دستیار آشپزخانه",ku:"alîkarê metbexê",ur:"کچن اسسٹنٹ (باورچی خانے کا مددگار)",ru:"кухонный работник / помощник повара",uk:"кухонний працівник / помічник кухаря",zh:"厨房助手 / 帮厨",vi:"phụ bếp / nhân viên hỗ trợ bếp",th:"ผู้ช่วยกุ๊ก / พนักงานช่วยงานครัว",ne:"भान्सा सहायक (किचन असिस्टेन्ट)",ps:"د پخلنځي مرستیال",sq:"një ndihmës kuzhine / asistent në mensë"},kok:{en:"a chef / head cook",de:"ein Koch / Küchenchef",es:"un cocinero / chef",pt:"um cozinheiro / chef",tr:"bir aşçı / mutfak şefi",ar:"طاهٍ / رئيس الطهاة (شيف)",fa:"آشپز / سرآشپز",ku:"aşpêj / serokê metbexê",ur:"باورچی / شیف",ru:"повар / шеф-повар",uk:"кухар / шеф-кухар",zh:"厨师 / 主厨",vi:"đầu bếp / bếp trưởng",th:"เชฟ / หัวหน้าพ่อครัว",ne:"भान्से / मुख्य कुक (सेफ)",ps:"اشپز / سر اشپز",sq:"një kuzhinier / kryekuzhinier (shef)"},skaerebraet:{en:"a cutting board / chopping board",de:"ein Schneidebrett",es:"una tabla de cortar",pt:"uma tábua de corte",tr:"bir kesme tahtası",ar:"لوح تقطيع",fa:"تخته گوشت / تخته برش",ku:"texteyê hûrkirinê",ur:"سبزی کاٹنے والا تختہ (چاپنگ بورڈ)",ru:"разделочная доска",uk:"обробна дошка",zh:"砧板 / 切菜板",vi:"thớt切 (thớt nhựa màu theo quy chuẩn)",th:"เขียงหั่นผัก/เนื้อ",ne:"अचानो / काट्ने बोर्ड (चपिङ बोर्ड)",ps:"د ترکاري پرې کولو تخته",sq:"një dërrasë prerëse"},kokkekniv:{en:"a chef’s knife",de:"ein Kochmesser",es:"un cuchillo de cocinero",pt:"uma faca de chef",tr:"bir şef bıçağı",ar:"سكين الطاهي الكبير",fa:"چاقوی سرآشپز",ku:"kêra aşpêj",ur:"باورچی کی بڑی چھری",ru:"поварской нож (шеф-нож)",uk:"кухарський ніж",zh:"厨师刀 / 菜刀",vi:"dao đầu bếp",th:"มีดเชฟ / มีดทำครัว",ne:"भान्साको ठूलो चक्कु",ps:"د اشپزۍ لویه چاړه",sq:"një thikë kuzhine / thikë shefi"},gryde:{en:"a cooking pot / stockpot",de:"ein Kochtopf",es:"una olla / cacerola",pt:"uma panela / caldeirão",tr:"bir tencere",ar:"قدر طبخ كبير (حلة)",fa:"قابلمه / دیگ بزرگ",ku:"beroş / quşxane",ur:"پتیلا / دیگچی",ru:"кастрюля / котёл",uk:"каструля / казан",zh:"汤锅 / 大锅",vi:"nồi nấu lớn",th:"หม้อต้มขนาดใหญ่",ne:"कसौंडी / ठूलो भाँडो",ps:"دیګ / کټوه",sq:"një tenxhere gatimi"},industriovn:{en:"a commercial oven / combi-steamer oven",de:"ein Industrieofen / Kombidämpfer",es:"un horno industrial",pt:"um forno industrial",tr:"bir endüstriyel fırın",ar:"فرن صناعي كبير (فرن بخاري)",fa:"فر صنعتی آشپزخانه",ku:"firina pîşesaziyê ya metbexê",ur:"بڑا کمرشل اوون (بھٹی)",ru:"промышленная печь (пароконвектомат)",uk:"промислова піч (пароконвектомат)",zh:"商用大烤箱 / 蒸烤箱",vi:"lò nướng công nghiệp",th:"เตาอบอุตสาหกรรม",ne:"ठूलो व्यावसायिक ओभन",ps:"لوی صنعتي داش (اوون)",sq:"një furrë industriale / furrë profesionale"},bageplade:{en:"a baking tray / sheet pan",de:"ein Backblech",es:"una bandeja de horno",pt:"uma assadeira / tabuleiro",tr:"bir fırın tepsisi",ar:"صينية خبز للفرن",fa:"سینی فر",ku:"sîniya firinê",ur:"بیکنگ ٹرے (اوون کی ٹرے)",ru:"противень для выпечки",uk:"деко для випікання",zh:"烤盘",vi:"khay nướng bánh",th:"ถาดอบขนมปัง",ne:"बेकिङ ट्रे (ओभनको ट्रे)",ps:"د داش پتنوس (بیکنګ ټرې)",sq:"një tavë pjekjeje / tepsi"},koelerum:{en:"a walk-in cold room / refrigerator room",de:"ein Kühlraum / Kühlhaus",es:"una cámara frigorífica",pt:"uma câmara frigorífica",tr:"bir soğuk hava deposu / soğuk oda",ar:"غرفة تبريد (ثلاجة كبيرة)",fa:"سردخانه آشپزخانه",ku:"odeya sarincê (sarker)",ur:"کولڈ روم (بڑا فریج کمرہ)",ru:"холодильная камера",uk:"холодильна камера",zh:"步入式冷藏室 / 冷库",vi:"phòng lạnh bảo quản thực phẩm",th:"ห้องเย็นเก็บอาหาร",ne:"चिस्यान कोठा (कोल्ड रुम)",ps:"سړه خونه (یخچال خونه)",sq:"një dhomë frigoriferike (frigorifer i madh)"},opvaskemaskine:{en:"a commercial dishwasher",de:"eine Gewerbespülmaschine / Haubenspülmaschine",es:"un lavavajillas industrial",pt:"uma máquina de lavar louça industrial",tr:"bir endüstriyel bulaşık makinesi",ar:"غسالة صحون صناعية",fa:"ماشین ظرف‌شویی صنعتی",ku:"makîneya şûştina firaxan",ur:"برتن دھونے والی بڑی مشین (ڈش واشر)",ru:"промышленная посудомоечная машина",uk:"промислова посудомийна машина",zh:"商用洗碗机",vi:"máy rửa bát công nghiệp",th:"เครื่องล้างจานอุตสาหกรรม",ne:"भाँडा माझ्ने मेसिन (डिसवासर)",ps:"د لوښو مینځلو ماشین",sq:"një lavastovilje industriale"},roeremaskine:{en:"a commercial stand mixer / dough mixer",de:"eine Rührmaschine / Knetmaschine",es:"una batidora amasadora industrial",pt:"uma batedeira / masseira industrial",tr:"bir hamur yoğurma / karıştırma makinesi",ar:"عجّانة / خلاط مطبخ كبير",fa:"همزن صنعتی / خمیرگیر",ku:"makîneya hevîr û têkelkirinê",ur:"آٹا گوندھنے اور مکس کرنے والی مشین",ru:"тестомес / кухонный миксер",uk:"тістоміс / промисловий міксер",zh:"商用搅拌机 / 和面机",vi:"máy trộn bột công nghiệp",th:"เครื่องผสมอาหาร / เครื่องนวดแป้ง",ne:"पीठो मुछ्ने र फिट्ने मेसिन (मिक्सर)",ps:"د اوړو اخښلو او ګډولو ماشین",sq:"një mikser industrial / brumatëse"},forklaede:{en:"an apron",de:"eine Schürze",es:"un delantal",pt:"um avental",tr:"bir mutfak önlüğü",ar:"مئزر مطبخ (مريلة)",fa:"پیش‌بند آشپزی",ku:"pêşmal / berdilk",ur:"ایپرن (پیش بند)",ru:"фартук",uk:"фартух",zh:"围裙",vi:"tạp dề",th:"ผ้ากันเปื้อน",ne:"एप्रोन (अगाडि लगाउने कपडा)",ps:"پیش بند (اپرون)",sq:"një përparëse kuzhine"},engangshandske:{en:"a disposable glove",de:"ein Einweghandschuh",es:"un guante desechable",pt:"uma luva descartável",tr:"bir tek kullanımlık eldiven",ar:"قفاز يُستخدم لمرة واحدة",fa:"دستکش یک‌بارمصرف",ku:"lepikê yekcarî",ur:"ایک بار استعمال ہونے والا دستانہ",ru:"одноразовая перчатка",uk:"одноразова рукавичка",zh:"一次性手套",vi:"găng tay dùng một lần",th:"ถุงมือยางใช้แล้วทิ้ง",ne:"एकपटक प्रयोग गरिने पञ्जा (ग्लोभ्स)",ps:"یو ځل کارېدونکې دستکشې",sq:"një dorezë njëpërdorimëshe"},raavare:{en:"a raw ingredient / fresh produce",de:"eine Rohware / frische Zutat",es:"una materia prima / ingrediente fresco",pt:"uma matéria-prima / ingrediente fresco",tr:"bir hammadde / taze malzeme",ar:"مادة غذائية خام (خضروات طازجة)",fa:"ماده اولیه غذایی (سبزیجات تازه)",ku:"madeya xav a xwarinê",ur:"خام مال / تازہ سبزیاں اور اجزاء",ru:"сырьё / свежие продукты (ингредиенты)",uk:"сировина / свіжі продукти (інгредієнти)",zh:"食材原料（生鲜蔬果）",vi:"nguyên liệu thực phẩm tươi sống",th:"วัตถุดิบสด (ผัก/เนื้อสัตว์)",ne:"कच्चा पदार्थ (ताजा तरकारी र सामग्री)",ps:"خام توکي (تازه ترکاري او مواد)",sq:"lëndë e parë / përbërës i freskët"},datomaerkning:{en:"a date label (shelf-life sticker)",de:"eine Datumsbeschriftung / Haltbarkeitsetikett",es:"una etiqueta de fecha y caducidad",pt:"uma etiqueta de data de validade",tr:"bir tarih etiketi (son kullanma etiketi)",ar:"ملصق تاريخ الإنتاج والصلاحية",fa:"برچسب تاریخ و ماندگاری",ku:"etîketa dîrokê",ur:"تاریخ کا لیبل (میعاد کی پرچی)",ru:"маркировка даты (этикетка срока годности)",uk:"маркування дати (етикетка терміну придатності)",zh:"日期标签（保质期贴纸）",vi:"nhãn ghi ngày tháng (hạn sử dụng)",th:"ป้ายระบุวันที่ผลิตและวันหมดอายุ",ne:"मिति लेखिएको स्टिकर (लेबल)",ps:"د نېټې نښه (لیبل)",sq:"etiketë me datë (data e skadencës)"},affaldsspand:{en:"a waste bin / food waste container",de:"ein Abfalleimer (Biomüll)",es:"un cubo de basura orgánica",pt:"uma lixeira de resíduos orgânicos",tr:"bir çöp kutusu (organik atık kovası)",ar:"سلة مهملات (نفايات الطعام)",fa:"سطل زباله (پسماند غذایی)",ku:"سطla çopê (paşmayiyên xwarinê)",ur:"کچرے کا ڈبہ (کھانے کا فضلہ)",ru:"мусорный бак (для пищевых отходов)",uk:"сміттєвий бак (для харчових відходів)",zh:"垃圾桶（厨余垃圾桶）",vi:"thùng rác (rác thực phẩm)",th:"ถังขยะเศษอาหาร",ne:"फोहोर फाल्ने डस्टबिन",ps:"د کثافاتو سطل (د خوړو پاتې شوني)",sq:"kosh mbeturinash (mbetje ushqimore)"},buffet:{en:"a buffet counter (canteen buffet)",de:"ein Buffet / eine Kantinentheke",es:"un bufé de comedor",pt:"um buffet de refeitório",tr:"bir açık büfe (kantin büfesi)",ar:"بوفيه تقديم الطعام (في الكافتيريا)",fa:"بوفه سلف‌سرویس غذاخوری",ku:"bûfeya xwaringehê",ur:"بوفے کاؤنٹر (کینٹین کی میز)",ru:"шведский стол / линия раздачи в столовой",uk:"шведський стіл / лінія роздачі в їдальні",zh:"自助餐台（食堂餐台）",vi:"quầy buffet (quầy thức ăn căng tin)",th:"เคาน์เตอร์บุฟเฟต์ในโรงอาหาร",ne:"बफे काउन्टर (क्यान्टिनको खाना राख्ने ठाउँ)",ps:"د خوړو مېز (بوفې)",sq:"bufe ushqimi (tavolinë vetëshërbimi)"},skraelle:{en:"to peel (potatoes, carrots)",de:"schälen (Kartoffeln, Karotten)",es:"pelar (patatas, zanahorias)",pt:"descascar (batatas, cenouras)",tr:"soymak (patates, havuç)",ar:"يُقشّر (البطاطس والجزر)",fa:"پوست کندن (سیب‌زمینی، هویج)",ku:"qelandin / qalik jê kirin",ur:"چھیلنا (آلو، گاجر کا چھلکا اتارنا)",ru:"чистить от кожуры (картофель, морковь)",uk:"чистити від шкірки (картоплю, моркву)",zh:"削皮（削土豆、胡萝卜皮）",vi:"gọt vỏ (khoai tây, cà rốt)",th:"ปอกเปลือก (มันฝรั่ง, แครอท)",ne:"ताछ्नु / बोक्रा फाल्नु (आलु, गाजर)",ps:"پوستول (کچالو او ګازرې سپینول)",sq:"të qërosh (patate, karota)"},snitte:{en:"to slice finely / to chop",de:"fein schneiden / schnippeln / hacken",es:"cortar en juliana / picar fino",pt:"fatiar fino / picar",tr:"ince doğramak / kıymak",ar:"يُقطّع إلى شرائح دقيقة / يفرم",fa:"خرد کردن / خلالی بریدن سبزیجات",ku:"hûr kirin (sebzeyan)",ur:"باریک کاٹنا (سلاد اور سبزیاں)",ru:"шинковать / мелко нарезать",uk:"шинкувати / дрібно нарізати",zh:"切丝 / 切碎（切蔬菜）",vi:"thái nhỏ / băm nhỏ",th:"ซอย / หั่นเป็นชิ้นเล็กๆ",ne:"मसिना गरी काट्नु (सलाद/तरकारी)",ps:"میده پرې کول (ترکاري او سلاد)",sq:"të presësh hollë / të grish (perime)"},roere:{en:"to stir (the pot)",de:"umrühren (im Topf)",es:"remover (la olla)",pt:"mexer (a panela)",tr:"karıştırmak (tencereyi)",ar:"يُحرّك / يُقلّب (في القدر)",fa:"هم زدن (در قابلمه)",ku:"têkel kirin / لêxistin",ur:"ہلانا / چمچ چلانا (پتیلے میں)",ru:"помешивать (в кастрюле)",uk:"помішувати (у каструлі)",zh:"搅拌（搅动锅里的汤）",vi:"khuấy đều (trong nồi)",th:"คน (อาหารในหม้อ)",ne:"चलाउनु (डाडुले भाँडोमा चलाउनु)",ps:"لړل (په دیګ کې کاچوغه وهل)",sq:"të trazosh / të përziesh (në tenxhere)"},bage:{en:"to bake / to roast in the oven",de:"backen / im Ofen braten",es:"hornear / cocer al horno",pt:"assar (pão, bolo no forno)",tr:"fırında pişirmek (ekmek, poğaça)",ar:"يَخبز (في الفرن)",fa:"پختن نان در فر",ku:"patin (nan di firinê de)",ur:"بیک کرنا (اوون میں روٹی/ڈبل روٹی پکانا)",ru:"печь / выпекать в духовке",uk:"пекти / випікати в печі",zh:"烘焙 / 烤制（面包）",vi:"nướng bánh (trong lò)",th:"อบ (ขนมปังในเตาอบ)",ne:"पकाउनु / बेक गर्नु (ओभनमा रोटी पकाउनु)",ps:"پخول (په داش کې ډوډۍ پخول)",sq:"të pjekësh (në furrë)"},vaske_op:{en:"to wash the dishes / do the dishwashing",de:"abwaschen / Geschirr spülen",es:"fregar los platos / lavar la vajilla",pt:"lavar a louça",tr:"bulaşık yıkamak",ar:"يغسل الصحون والأواني",fa:"ظرف شستن",ku:"firax şûştin",ur:"برتن دھونا",ru:"мыть посуду",uk:"мити посуд",zh:"洗碗 / 清洗餐具",vi:"rửa bát đĩa",th:"ล้างจานและภาชนะ",ne:"भाँडा माझ्नु",ps:"لوښي مینځل",sq:"të lash enët"},spritte_af:{en:"to sanitize / disinfect and wipe down",de:"desinfizieren / abwischen",es:"desinfectar / limpiar con alcohol",pt:"higienizar / desinfetar com álcool",tr:"dezenfekte etmek / silip temizlemek",ar:"يُعقّم ويمسح الأسطح بالكحول الطبي",fa:"ضدعفونی کردن و تمیز کردن میز کار",ku:"dezenfekte kirin û پaqij kirin",ur:"سینیٹائز کرنا / جراثیم کش اسپرے سے صاف کرنا",ru:"дезинфицировать / протирать антисептиком",uk:"дезінфікувати / протирати антисептиком",zh:"消毒擦拭（工作台面）",vi:"khử trùng / lau sạch bằng cồn sát khuẩn",th:"เช็ดทำความสะอาดและฆ่าเชื้อด้วยแอลกอฮอล์",ne:"सेनिटाइज गर्नु / कीटाणुनाशकले पुछ्नु",ps:"ضدعفوني کول او پاکول",sq:"të dezinfektosh (me alkool/spërkatës)"},anrette:{en:"to plate / to arrange food nicely on platters",de:"anrichten (Speisen auf Platten)",es:"emplatar / presentar la comida",pt:"impiatar / arrumar a comida nas travessas",tr:"tabağa / servis tepsisine özenle dizmek",ar:"يُرتّب ويُقدّم الطعام بشكل جميل",fa:"چیدن و تزئین کردن غذا در دیس",ku:"xwarinê bi xweşikî li ser sîniyê rêz kirin",ur:"کھانے کو خوبصورتی سے ٹرے/پلیٹ میں سجانا",ru:"сервировать / красиво выкладывать блюда",uk:"сервірувати / красиво викладати страви",zh:"摆盘 / 装盘陈列",vi:"bày trí món ăn ra đĩa/khay",th:"จัดจาน / จัดวางอาหารใส่ถาดเสิร์ฟอย่างสวยงาม",ne:"खानालाई आकर्षक ढंगले पस्कनु / सजाउनु",ps:"خواړه په ښکلي ډول په غوري کې برابرول",sq:"të shërbesh / të vendosësh në pjatancë"},smage_til:{en:"to taste and season (with salt & pepper)",de:"abschmecken (mit Salz und Pfeffer)",es:"probar y rectificar de sal y pimienta",pt:"provar e acertar o tempero",tr:"tadına bakıp tuzunu biberini ayarlamak",ar:"يتذوق الطعام ويضبط الملح والتوابل",fa:"چشیدن و اندازه کردن نمک و ادویه غذا",ku:"tam kirin û xwê û biharatê eyar kirin",ur:"چکھ کر نمک مرچ برابر کرنا",ru:"пробовать на вкус и доводить до вкуса специями",uk:"куштувати і доводити до смаку спеціями",zh:"尝味并调味（加盐和胡椒）",vi:"nếm thử và nêm nếm gia vị",th:"ชิมและปรุงรสให้กลมกล่อม",ne:"चाखेर नुन-मसला मिलाउनु",ps:"خوند کتل او مالګه او مصالحه برابرول",sq:"të provosh shijen (të rregullosh me kripë/piper)"},frisk:{en:"fresh (fresh vegetables, freshly baked)",de:"frisch (frisches Gemüse, frisch gebacken)",es:"fresco (verduras frescas)",pt:"fresco (legumes frescos)",tr:"taze (taze sebzeler, taze pişmiş)",ar:"طازج (خضروات طازجة / خبز طازج)",fa:"تازه (سبزیجات تازه / نان تازه)",ku:"taze / nû",ur:"تازہ (تازہ سبزیاں / تازہ پکی ہوئی روٹی)",ru:"свежий (свежие овощи / свежая выпечка)",uk:"свіжий (свіжі овочі / свіжа випічка)",zh:"新鲜的（新鲜蔬菜、刚出炉的）",vi:"tươi mới (rau củ tươi, bánh mới nướng)",th:"สดใหม่ (ผักสด / ขนมปังอบใหม่)",ne:"ताजा (ताजा तरकारी / भर्खरै पाकेको)",ps:"تازه (تازه ترکاري / تازه پخه شوې ډوډۍ)",sq:"i/e freskët"},ren:{en:"clean / hygienic",de:"sauber / hygienisch",es:"limpio / higiénico",pt:"limpo / higiênico",tr:"temiz / hijyenik",ar:"نظيف / صحي ومعقّم",fa:"تمیز / بهداشتی",ku:"paqij / hîjyenîk",ur:"صاف ستھرا / حفظانِ صحت کے مطابق",ru:"чистый / гигиеничный",uk:"чистий / гігієнічний",zh:"干净的 / 卫生的",vi:"sạch sẽ / hợp vệ sinh",th:"สะอาด / ถูกสุขอนามัย",ne:"सफा / स्वच्छ",ps:"پاک / صحي",sq:"i/e pastër"},skarp:{en:"sharp (a sharp knife)",de:"scharf (ein scharfes Messer)",es:"afilado (un cuchillo afilado)",pt:"afiado (uma faca afiada)",tr:"keskin (keskin bir bıçak)",ar:"حادّ (سكين حاد)",fa:"تیز (چاقوی تیز)",ku:"tûj (kêra tûj)",ur:"تیز دھار (تیز چھری)",ru:"острый (острый нож)",uk:"гострий (гострий ніж)",zh:"锋利的（锋利的菜刀）",vi:"sắc bén (con dao sắc)",th:"คม (มีดที่คมมาก)",ne:"धारिलो (तिखो चक्कु)",ps:"تېره (تېره چاړه)",sq:"i/e mprehtë"},serveringsklar:{en:"ready to serve",de:"servierfertig / bereit zum Servieren",es:"listo para servir",pt:"pronto para servir",tr:"servise hazır",ar:"جاهز للتقديم",fa:"آماده سرو و پذیرایی",ku:"amade ji bo servîsê",ur:"پیش کرنے (سرو کرنے) کے لیے تیار",ru:"готовый к подаче на стол",uk:"готовий до подачі на стіл",zh:"准备好可以上菜/供应的",vi:"sẵn sàng để phục vụ",th:"พร้อมเสิร์ฟ",ne:"पस्कनका लागि तयार",ps:"د خوړلو او وړاندې کولو لپاره چمتو",sq:"gati për t'u shërbyer"},grundigt:{en:"thoroughly / carefully in detail",de:"gründlich / sorgfältig",es:"a fondo / minuciosamente",pt:"minuciosamente / bem lavado",tr:"iyice / titizlikle",ar:"بدقة وعناية تامة",fa:"به‌طور کامل و بادقت",ku:"bi باشî û bi hûrgilî",ur:"مکمل طور پر / اچھی طرح سے",ru:"тщательно / основательно",uk:"ретельно / ґрунтовно",zh:"彻底地 / 仔细地",vi:"một cách kỹ lưỡng",th:"อย่างละเอียดสะอาดหมดจด",ne:"राम्रोसँग / मिहिनेतसाथ",ps:"په بشپړ غور او دقت سره",sq:"me themel / me shumë kujdes"},forsigtigt:{en:"carefully / cautiously",de:"vorsichtig",es:"con cuidado",pt:"com cuidado",tr:"dikkatlice",ar:"بحذر وانتباه",fa:"با احتیاط",ku:"bi baldarî",ur:"احتیاط سے",ru:"осторожно / аккуратно",uk:"обережно / акуратно",zh:"小心地 / 谨慎地",vi:"một cách cẩn thận",th:"อย่างระมัดระวัง",ne:"सावधानीपूर्वक / होसियारीसाथ",ps:"په احتیاط سره",sq:"me kujdes / ngadalë"},hurtigt:{en:"quickly / fast",de:"schnell / zügig",es:"rápidamente / rápido",pt:"rapidamente / rápido",tr:"hızlıca / çabuk",ar:"بسرعة",fa:"به‌سرعت / سریع",ku:"bi lez / zû",ur:"تیزی سے / جلدی سے",ru:"быстро",uk:"швидко",zh:"快速地 / 迅速地",vi:"một cách nhanh chóng",th:"อย่างรวดเร็ว",ne:"छिटो / चाँडो",ps:"په چټکۍ سره / ژر",sq:"shpejt / me nxitim"},heldigvis:{en:"fortunately / luckily",de:"glücklicherweise / zum Glück",es:"afortunadamente / por suerte",pt:"felizmente / por sorte",tr:"neyse ki / şans eseri",ar:"لحسن الحظ",fa:"خوشبختانه",ku:"bi xêrê / baş e ku",ur:"خوش قسمتی سے",ru:"к счастью",uk:"на щастя",zh:"幸运的是 / 幸好",vi:"may mắn thay",th:"โชคดีที่...",ne:"भाग्यवश / धन्न",ps:"له نېکه مرغه",sq:"për fat të mirë"}};P.forEach(n=>{n.translations=He[n.id]||{}});const oe={morgen:{id:"morgen",word:"en morgen",wordClass:"substantiv",surface:"De 100 substantiver – Hjemmet & hverdagen",targetView:"hjemmet_vrimmel",icon:"🌅",forms:"en morgen • morgenen • morgener • morgenerne",definition:"Den første del af dagen, når arbejdet i køkkenet begynder.",sentence:"Hver morgen klokken 7 møder Sara ind i storkøkkenet.",translations:{en:"a morning",de:"ein Morgen",es:"una mañana",pt:"uma manhã",tr:"bir sabah",ar:"صباح",fa:"صبح",ku:"sibeh",ur:"صبح",ru:"утро",uk:"ранок",zh:"早晨 / 早上",vi:"buổi sáng",th:"ตอนเช้า",ne:"बिहान",ps:"سهار",sq:"një mëngjes"}},haand:{id:"haand",word:"en hånd (hænder)",wordClass:"substantiv",surface:"De 100 substantiver – Kroppen & hverdagen",targetView:"hjemmet_vrimmel",icon:"👐",forms:"en hånd • hånden • hænder • hænderne",definition:"I et køkken vasker man altid hænder grundigt med vand og sæbe før madlavning.",sentence:"Sara vasker sine hænder grundigt ved håndvasken.",translations:{en:"a hand (hands)",de:"eine Hand (Hände)",es:"una mano (manos)",pt:"uma mão (mãos)",tr:"bir el (eller)",ar:"يد (أيدٍ)",fa:"دست (دست‌ها)",ku:"dest",ur:"ہاتھ",ru:"рука (руки)",uk:"рука (руки)",zh:"手（双手）",vi:"bàn tay (đôi tay)",th:"มือ (ล้างมือ)",ne:"हात (हातहरू)",ps:"لاس (لاسونه)",sq:"një dorë (duart)"}},vand:{id:"vand",word:"et vand (koldt/varmt vand)",wordClass:"substantiv",surface:"De 100 substantiver – Hjemmet & køkkenet",targetView:"hjemmet_vrimmel",icon:"💧",forms:"vand • vandet (utælleligt et-ord)",definition:"Klar væske fra vandhanen, der bruges til madlavning, skylning af grøntsager og rengøring.",sentence:"Hun skyller porrerne i koldt vand i vasken.",translations:{en:"water",de:"Wasser",es:"agua",pt:"água",tr:"su",ar:"ماء",fa:"آب",ku:"av",ur:"پانی",ru:"вода",uk:"вода",zh:"水",vi:"nước",th:"น้ำสะอาด",ne:"पानी",ps:"اوبه",sq:"ujë"}},bord:{id:"bord",word:"et bord (stålbord)",wordClass:"substantiv",surface:"De 100 substantiver – Hjemmet & klasse/Kontor",targetView:"hjemmet_vrimmel",icon:"🪑",forms:"et bord • bordet • borde • bordene",definition:"Møbel med vandret plade. I et storkøkken arbejder man ved rengøringsvenlige stålborde.",sentence:"Køkkenassistenten spritter stålbordet grundigt af.",translations:{en:"a table (stainless worktable)",de:"ein Tisch (Edelstahltisch)",es:"una mesa de trabajo",pt:"uma mesa / bancada",tr:"bir masa (çelik tezgâh)",ar:"طاولة عمل",fa:"میز کار استیل",ku:"mase (maseya pola)",ur:"میز (اسٹیل کی میز)",ru:"стол (рабочий стол)",uk:"стіл (робочий стіл)",zh:"桌子（不锈钢工作台）",vi:"bàn (bàn inox)",th:"โต๊ะเตรียมอาหารสแตนเลส",ne:"टेबल (स्टिलको टेबल)",ps:"مېز (د کار مېز)",sq:"një tavolinë (tavolinë çeliku inoks)"}},hylde:{id:"hylde",word:"en hylde",wordClass:"substantiv",surface:"De 100 substantiver – Hjemmet & kontoret",targetView:"hjemmet_vrimmel",icon:"🗄️",forms:"en hylde • hylden • hylder • hylderne",definition:"Vandret plade i kølerummet eller på lageret, hvor bøtter og råvarer står.",sentence:"De nye varer sættes bagerst på hylden i kølerummet.",translations:{en:"a shelf",de:"ein Regalbrett",es:"un estante",pt:"uma prateleira",tr:"bir raf",ar:"رفّ",fa:"قفسه",ku:"ref",ur:"شیلف / طاق",ru:"полка",uk:"полиця",zh:"架子 / 搁板",vi:"cái kệ",th:"ชั้นวางของ",ne:"दराजको तख्ता / र्याक",ps:"المارۍ / تاخچه",sq:"një raft"}},broed:{id:"broed",word:"et brød",wordClass:"substantiv",surface:"De 100 substantiver – Hjemmet & mad",targetView:"hjemmet_vrimmel",icon:"🍞",forms:"et brød • brødet • brød • brødene",definition:"Bagværk af mel, vand og gær eller surdej – f.eks. rugbrød og grovboller til kantinen.",sentence:"Duften af friskbagt brød breder sig i hele køkkenet.",translations:{en:"bread / a loaf of bread",de:"ein Brot",es:"un pan",pt:"um pão",tr:"ekmek",ar:"خبز",fa:"نان",ku:"nan",ur:"روٹی / ڈبل روٹی",ru:"хлеб",uk:"хліб",zh:"面包",vi:"bánh mì",th:"ขนมปัง",ne:"रोटी / पाउरोटी",ps:"ډوډۍ",sq:"bukë"}},vaske:{id:"vaske",word:"at vaske",wordClass:"verbum",surface:"De 100 verber – Hjemmet & hverdagen",targetView:"word_learning",icon:"🧼",forms:"at vaske • vasker • vaskede • har vasket",definition:"At gøre noget rent med vand og sæbe (f.eks. vaske hænder eller vaske skærebræt).",sentence:"Sara vasker hænder grundigt, før hun tager engangshandsker på.",translations:{en:"to wash",de:"waschen",es:"lavar",pt:"lavar",tr:"yıkamak",ar:"يغسل",fa:"شستن",ku:"şûştin",ur:"دھونا",ru:"мыть",uk:"мити",zh:"洗 / 清洗",vi:"rửa / giặt",th:"ล้างทำความสะอาด",ne:"धुनु",ps:"مینځل",sq:"të lash"}},hente:{id:"hente",word:"at hente",wordClass:"verbum",surface:"De 100 verber – Hverdagens handlinger",targetView:"verber_byrum",icon:"🚶‍♀️",forms:"at hente • henter • hentede • har hentet",definition:"At gå ind i kølerummet eller køkkenet for at tage råvarer eller et nyt fad med tilbage.",sentence:"Hun henter hurtigt et nyt fad med salat til buffeten.",translations:{en:"to fetch / to get",de:"holen",es:"traer / ir a buscar",pt:"buscar / pegar",tr:"gidip getirmek / almak",ar:"يُحضر / يجلب",fa:"آوردن",ku:"anîn",ur:"لے کر آنا",ru:"приносить / забирать",uk:"приносити / забирати",zh:"去取 / 拿来",vi:"đi lấy / mang ra",th:"ไปหยิบมา / ไปเอามา",ne:"लिन जानु / ल्याउनु",ps:"راوړل",sq:"të marrësh / të sjellësh"}},varm:{id:"varm",word:"varm",wordClass:"adjektiv",surface:"De 100 adjektiver – Temperatur & tilstand",targetView:"adjektiver_intro",icon:"🔥",forms:"varm (en) • varmt (et) • varme (flertal/bestemt)",definition:"Med høj temperatur (f.eks. varm suppe eller en varm bageplade fra ovnen).",sentence:"Pas på! Bagepladen fra industriovnen er meget varm.",translations:{en:"hot / warm",de:"heiß / warm",es:"caliente",pt:"quente",tr:"sıcak",ar:"ساخن / دافئ",fa:"داغ / گرم",ku:"germ",ur:"گرم",ru:"горячий / тёплый",uk:"гарячий / теплий",zh:"热的 / 烫的",vi:"nóng / ấm",th:"ร้อน / อุ่น",ne:"तातो",ps:"تود / ګرم",sq:"i/e nxehtë"}},kold:{id:"kold",word:"kold",wordClass:"adjektiv",surface:"De 100 adjektiver – Temperatur & tilstand",targetView:"adjektiver_intro",icon:"🧊",forms:"kold (en) • koldt (et) • kolde (flertal/bestemt)",definition:"Med lav temperatur – mælk, fisk og kød skal altid holdes kolde i kølerummet.",sentence:"I kølerummet er der altid koldt (under 5 grader).",translations:{en:"cold",de:"kalt",es:"frío",pt:"frio",tr:"soğuk",ar:"بارد",fa:"سرد",ku:"sar",ur:"ٹھنڈا",ru:"холодный",uk:"холодний",zh:"冷的 / 冰凉的",vi:"lạnh",th:"เย็น",ne:"चिसो",ps:"سوړ / یخ",sq:"i/e ftohtë"}}},S={koekkenassistent:{x:40,y:36},kok:{x:60,y:26},skaerebraet:{x:38,y:56},kokkekniv:{x:43,y:53},gryde:{x:59,y:50},industriovn:{x:76,y:28},bageplade:{x:82,y:38},koelerum:{x:10,y:28},opvaskemaskine:{x:17,y:67},roeremaskine:{x:70,y:60},forklaede:{x:40,y:44},engangshandske:{x:39,y:49},raavare:{x:29,y:88},datomaerkning:{x:28,y:12},affaldsspand:{x:6,y:84},buffet:{x:89,y:76},skraelle:{x:20,y:46},snitte:{x:45,y:55},roere:{x:56,y:43},bage:{x:82,y:29},vaske_op:{x:15,y:62},spritte_af:{x:46,y:64},anrette:{x:82,y:83},smage_til:{x:62,y:31},frisk:{x:24,y:85},ren:{x:39,y:69},skarp:{x:48,y:29},serveringsklar:{x:93,y:70},grundigt:{x:6,y:58},forsigtigt:{x:84,y:42},hurtigt:{x:96,y:81},heldigvis:{x:96,y:28}};P.forEach(n=>{S[n.id]&&(n.x=S[n.id].x,n.y=S[n.id].y)});function et(n,b=!1){const I=document.querySelector(".kk-word-modal-overlay");I&&I.remove();const ve=re[n.wordClass]||re.substantiv;let Y=Te();const ye=n.translations||{},je=document.createElement("div");je.className="kk-word-modal-overlay",je.style.cssText="position:fixed; inset:0; background:rgba(2,6,23,0.82); backdrop-filter:blur(6px); z-index:9999; display:flex; align-items:center; justify-content:center; padding:1rem;";const ge=document.createElement("div");ge.style.cssText="background:#0f172a; border:1.5px solid rgba(34,197,94,0.45); border-radius:22px; max-width:540px; width:100%; overflow:hidden; box-shadow:0 24px 50px rgba(0,0,0,0.65); color:#f8fafc;";const r=b?`📚 Målord fra "${n.surface}"`:`👩‍🍳 Målord #${n.num} fra Storkøkkenet • ${ve.label}`,i=!b&&n.x!==void 0?`<div style="height:155px; width:100%; background-image:url('assets/koekkenassistent_vrimmel.jpg'); background-size:280%; background-position:${n.x}% ${n.y}%; position:relative; border-bottom:1px solid rgba(255,255,255,0.1);">
                <div style="position:absolute; inset:0; background:linear-gradient(to top, rgba(15,23,42,0.92), transparent 65%);"></div>
                <span style="position:absolute; bottom:10px; left:14px; background:${ve.bg}; color:${ve.color}; border:1px solid ${ve.color}; padding:0.25rem 0.7rem; border-radius:16px; font-weight:800; font-size:0.78rem;">${ve.label}</span>
               </div>`:`<div style="padding:0.9rem 1.3rem 0; display:flex; gap:0.5rem; flex-wrap:wrap;">
                <span style="background:${ve.bg}; color:${ve.color}; border:1px solid ${ve.color}; padding:0.25rem 0.7rem; border-radius:16px; font-weight:800; font-size:0.78rem;">${ve.label}</span>
               </div>`,M=ne.map(o=>`<option value="${o.code}" ${o.code===Y?"selected":""}>${o.label}</option>`).join("");ge.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; padding:0.85rem 1.2rem; background:#1e293b; border-bottom:1px solid rgba(255,255,255,0.08);">
                <span style="font-size:0.8rem; font-weight:800; color:#4ade80;">${r}</span>
                <button id="kk-modal-close" style="background:rgba(255,255,255,0.1); color:white; border:none; width:30px; height:30px; border-radius:50%; font-weight:800; cursor:pointer;">✕</button>
            </div>
            ${i}
            <div style="padding:1.25rem 1.35rem 1.4rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; flex-wrap:wrap; margin-bottom:0.3rem;">
                    <div style="font-size:1.55rem; font-weight:800; color:white;">${n.icon||"🔹"} ${n.word}</div>
                    <button id="kk-modal-speak" style="background:#2563eb; color:white; border:none; padding:0.45rem 0.95rem; border-radius:20px; font-weight:700; font-size:0.85rem; cursor:pointer;">🔊 Lyt til udtale</button>
                </div>
                <div style="font-size:0.85rem; color:#94a3b8; margin-bottom:0.85rem;">${n.forms||""}</div>

                <div style="background:rgba(34,197,94,0.12); border:1.5px solid #16a34a; border-radius:14px; padding:0.9rem 1rem; margin-bottom:0.9rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.45rem;">
                        <span style="font-size:0.78rem; font-weight:800; color:#4ade80; text-transform:uppercase;">🌍 Oversættelse (Hjælp til betydning):</span>
                        <select id="kk-modal-lang-select" style="background:#0f172a; color:#f8fafc; border:1px solid #22c55e; border-radius:8px; padding:0.25rem 0.55rem; font-size:0.8rem; font-weight:700; cursor:pointer;">
                            ${M}
                        </select>
                    </div>
                    <div id="kk-modal-trans-text" style="font-size:1.25rem; font-weight:800; color:#f8fafc;">
                        ${ye[Y]||ye.en||n.word}
                    </div>
                </div>

                <div style="background:rgba(15,23,42,0.85); border-left:4px solid #22c55e; padding:0.75rem 0.95rem; border-radius:8px; margin-bottom:0.65rem; font-size:0.94rem; color:#e2e8f0; line-height:1.45;">
                    <strong>📖 Dansk forklaring:</strong> ${n.definition}
                </div>

                ${n.fixedTerms?`
                <div style="background:rgba(245,158,11,0.1); border:1px solid rgba(245,158,11,0.3); padding:0.6rem 0.9rem; border-radius:8px; margin-bottom:0.65rem; font-size:0.85rem; color:#fde68a;">
                    <strong>👩‍🍳 Faste køkkenudtryk:</strong> ${n.fixedTerms}
                </div>`:""}

                <div style="font-style:italic; color:#cbd5e1; font-size:0.92rem; margin-bottom:1.1rem;">
                    "💬 ${n.sentence}"
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; flex-wrap:wrap;">
                    ${b?`
                        <button id="kk-modal-goto-lno" style="background:#1e293b; color:#c084fc; border:1px solid #a855f7; padding:0.6rem 1rem; border-radius:10px; font-weight:700; font-size:0.85rem; cursor:pointer;">
                            ↗️ Åbn "${n.surface}"
                        </button>
                    `:`
                        <button id="kk-modal-goto-vrimmel" style="background:#1e293b; color:#4ade80; border:1px solid #22c55e; padding:0.6rem 1rem; border-radius:10px; font-weight:700; font-size:0.85rem; cursor:pointer;">
                            🔍 Se på vrimlebilledet (Forsiden)
                        </button>
                    `}
                    <button id="kk-modal-continue" style="background:#22c55e; color:#0f172a; border:none; padding:0.65rem 1.25rem; border-radius:10px; font-weight:800; font-size:0.9rem; cursor:pointer;">
                        Fortsæt læsningen ➔
                    </button>
                </div>
            </div>
        `,je.appendChild(ge),document.body.appendChild(je);const J=()=>je.remove();ge.querySelector("#kk-modal-close").onclick=J,ge.querySelector("#kk-modal-continue").onclick=J,je.onclick=o=>{o.target===je&&J()},ge.querySelector("#kk-modal-speak").onclick=()=>j(n.word);const L=ge.querySelector("#kk-modal-lang-select"),le=ge.querySelector("#kk-modal-trans-text");L.onchange=()=>{Y=L.value,qe(Y),le.textContent=ye[Y]||ye.en||n.word};const E=ge.querySelector("#kk-modal-goto-vrimmel");E&&(E.onclick=()=>{J(),Re("tab_vrimmel"),pt(n)});const t=ge.querySelector("#kk-modal-goto-lno");t&&n.targetView&&(t.onclick=()=>{J(),H(n.targetView)}),j(n.word)}const Ye=document.createElement("style");Ye.textContent=`
        .koekken-view {
            max-width: 1220px;
            margin: 0 auto;
            padding: 1rem 1.2rem 4rem;
            color: #f8fafc;
        }
        .kk-hero-header {
            text-align: center;
            margin-bottom: 1.6rem;
        }
        .kk-hero-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: rgba(34, 197, 94, 0.15);
            border: 1px solid #22c55e;
            color: #4ade80;
            padding: 0.35rem 1rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 800;
            margin-bottom: 0.6rem;
        }
        .kk-hero-header h1 {
            font-size: 2.2rem;
            font-weight: 800;
            margin-bottom: 0.5rem;
            background: linear-gradient(135deg, #4ade80, #38bdf8, #f59e0b);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .kk-hero-header p {
            color: #94a3b8;
            font-size: 1.05rem;
            max-width: 780px;
            margin: 0 auto;
            line-height: 1.5;
        }
        .kk-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
            justify-content: center;
            margin-bottom: 1.8rem;
        }
        .kk-tab-btn {
            background: rgba(30, 41, 59, 0.85);
            border: 1.5px solid rgba(255, 255, 255, 0.14);
            color: #cbd5e1;
            padding: 0.7rem 1.15rem;
            border-radius: 14px;
            font-weight: 800;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            gap: 0.45rem;
        }
        .kk-tab-btn:hover {
            border-color: #22c55e;
            color: white;
            transform: translateY(-2px);
        }
        .kk-tab-btn.active {
            background: linear-gradient(135deg, #16a34a, #15803d);
            border-color: #4ade80;
            color: white;
            box-shadow: 0 8px 20px rgba(22, 163, 74, 0.35);
        }
        .kk-panel {
            display: none;
            animation: kkFadeIn 0.3s ease;
        }
        .kk-panel.active {
            display: block;
        }
        @keyframes kkFadeIn {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .kk-vrimmel-card {
            background: rgba(15, 23, 42, 0.85);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 22px;
            padding: 1.2rem;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
        }
        .kk-toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-bottom: 1rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .kk-filter-group {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .kk-filter-btn {
            background: #1e293b;
            color: #cbd5e1;
            border: 1.5px solid #475569;
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
        }
        .kk-filter-btn.active {
            background: #0f172a;
            color: white;
            border-color: #4ade80;
            box-shadow: 0 0 10px rgba(74, 222, 128, 0.35);
        }
        .kk-tools-right {
            display: flex;
            align-items: center;
            gap: 0.45rem;
            flex-wrap: wrap;
        }
        .kk-zoom-btn, .kk-pure-btn {
            background: #1e293b;
            color: #f1f5f9;
            border: 1.5px solid #64748b;
            padding: 0.42rem 0.85rem;
            border-radius: 20px;
            font-weight: 700;
            font-size: 0.82rem;
            cursor: pointer;
        }
        .kk-zoom-btn.active, .kk-pure-btn.active {
            background: #16a34a;
            border-color: #4ade80;
            color: white;
        }
        .kk-stage-viewport {
            width: 100%;
            overflow: auto;
            border-radius: 16px;
            border: 2px solid rgba(255, 255, 255, 0.14);
            background: #090d16;
            max-height: 72vh;
            position: relative;
        }
        .kk-stage {
            position: relative;
            width: 100%;
            transform-origin: top left;
            transition: width 0.25s ease;
        }
        .kk-stage.zoom-15x { width: 150%; }
        .kk-stage.zoom-2x { width: 200%; }
        .kk-img {
            width: 100%;
            display: block;
            border-radius: 14px;
            user-select: none;
        }
        .kk-hotspot {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 24px;
            height: 24px;
            border-radius: 50%;
            border: 2px solid #ffffff;
            color: #ffffff;
            font-weight: 800;
            font-size: 0.72rem;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 3px 8px rgba(0, 0, 0, 0.65);
            transition: transform 0.18s ease, box-shadow 0.18s ease;
            z-index: 5;
            padding: 0;
        }
        .kk-hotspot.hs-substantiv { background: rgba(22, 163, 74, 0.92); }
        .kk-hotspot.hs-verbum { background: rgba(220, 38, 38, 0.92); }
        .kk-hotspot.hs-adjektiv { background: rgba(234, 88, 12, 0.92); }
        .kk-hotspot.hs-adverbium { background: rgba(2, 132, 199, 0.92); }
        .kk-hotspot:hover, .kk-hotspot.active {
            transform: translate(-50%, -50%) scale(1.38);
            z-index: 20;
            box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.35), 0 6px 14px rgba(0,0,0,0.8);
        }
        .kk-stage.pure-mode .kk-hotspot {
            opacity: 0;
            pointer-events: none;
        }
        @media (max-width: 680px) {
            .kk-hotspot {
                width: 19px;
                height: 19px;
                font-size: 0.6rem;
                border-width: 1.5px;
            }
        }
        .kk-detail-card {
            margin-top: 1.1rem;
            background: linear-gradient(145deg, #1e293b, #0f172a);
            border: 1.5px solid rgba(74, 222, 128, 0.35);
            border-radius: 18px;
            padding: 1.25rem 1.4rem;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
        }
        .kk-badge-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            align-items: center;
            margin-bottom: 0.45rem;
        }
        .kk-class-badge {
            padding: 0.22rem 0.65rem;
            border-radius: 12px;
            font-size: 0.76rem;
            font-weight: 800;
            text-transform: uppercase;
        }
        .kk-def-box {
            background: rgba(15, 23, 42, 0.7);
            border-left: 3px solid #22c55e;
            padding: 0.65rem 0.9rem;
            border-radius: 8px;
            margin: 0.55rem 0;
            color: #e2e8f0;
            font-size: 0.95rem;
            line-height: 1.45;
        }
        .kk-terms-box {
            background: rgba(245, 158, 11, 0.1);
            border: 1px solid rgba(245, 158, 11, 0.3);
            padding: 0.5rem 0.85rem;
            border-radius: 8px;
            font-size: 0.88rem;
            color: #fde68a;
            margin-bottom: 0.5rem;
        }
        .kk-quick-words-bar {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-top: 1rem;
            max-height: 170px;
            overflow-y: auto;
            padding: 0.5rem;
            background: rgba(15, 23, 42, 0.6);
            border-radius: 12px;
        }
        .kk-word-pill {
            background: #1e293b;
            border: 1px solid #334155;
            color: #cbd5e1;
            padding: 0.32rem 0.7rem;
            border-radius: 14px;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
        }
        .kk-word-pill.active {
            background: #16a34a;
            color: white;
            border-color: #4ade80;
        }
        .kk-sorting-box {
            margin-top: 2rem;
            background: rgba(30, 41, 59, 0.6);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 1.5rem;
        }
        .kk-bins-4 {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 1rem;
            margin-bottom: 1.2rem;
        }
        .kk-sort-bin {
            border-radius: 14px;
            padding: 1rem;
            min-height: 145px;
            cursor: pointer;
            transition: all 0.2s;
            border: 2px dashed rgba(255,255,255,0.25);
        }
        .kk-dialog-card {
            max-width: 900px;
            margin: 0 auto;
            background: rgba(30, 41, 59, 0.72);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 20px;
            padding: 1.8rem;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
        }
        .kk-dialog-slot {
            background: #0f172a;
            border: 2px dashed #475569;
            border-radius: 12px;
            padding: 0.85rem 1.1rem;
            min-height: 60px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.8rem;
            margin-bottom: 0.65rem;
            cursor: pointer;
        }
        .kk-dialog-slot.filled {
            border-style: solid;
            border-color: #38bdf8;
            background: #1e293b;
        }
        .kk-dialog-slot.correct-slot {
            border-color: #22c55e !important;
            background: rgba(34, 197, 94, 0.14) !important;
        }
        .kk-dialog-slot.wrong-slot {
            border-color: #ef4444 !important;
            background: rgba(239, 68, 68, 0.14) !important;
        }
        .kk-dialog-line-btn {
            width: 100%;
            text-align: left;
            background: #1e293b;
            border: 1.5px solid #475569;
            color: #f8fafc;
            padding: 0.85rem 1.1rem;
            border-radius: 12px;
            margin-bottom: 0.6rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.8rem;
            font-size: 0.98rem;
            line-height: 1.45;
        }
        .kk-dialog-line-btn.placed {
            opacity: 0.3;
            pointer-events: none;
        }
        .kk-speaker-tag {
            display: inline-block;
            font-size: 0.75rem;
            font-weight: 800;
            text-transform: uppercase;
            padding: 0.2rem 0.55rem;
            border-radius: 6px;
            margin-right: 0.5rem;
            white-space: nowrap;
        }
        .speaker-assistent { background: rgba(34, 197, 94, 0.2); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.4); }
        .speaker-kok { background: rgba(245, 158, 11, 0.2); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.4); }
        .speaker-kollega { background: rgba(168, 85, 247, 0.2); color: #c084fc; border: 1px solid rgba(168, 85, 247, 0.4); }
        .speaker-gaest { background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.4); }
    `,e.appendChild(Ye);const De=document.createElement("div");De.className="kk-hero-header",De.innerHTML=`
        <div class="kk-hero-badge">${jt.briefcase} <span>${it(N("arbejde_koekken_badge","Mit hverdagsliv · Storkøkken & kantine"))}</span></div>
        <h1 style="background:none; -webkit-text-fill-color:#f8fafc; color:#f8fafc;">${jt.utensils} <span>${it(N("arbejde_koekken_title","Som køkkenassistent"))}</span></h1>
        <p>${it(N("arbejde_koekken_desc","Udforsk hverdagen i et dansk storkøkken og kantine med 32 målord, hygiejneudtryk, historier, dialoger og taletræning til dine første 3 måneder."))}</p>
    `,e.appendChild(De);const _e=document.createElement("div");_e.className="kk-tabs";const ae=[{id:"tab_vrimmel",label:it(N("arbejde_tab_vrimmel","1. Vrimlebillede")),icon:jt.image},{id:"tab_detektiv",label:it(N("arbejde_tab_detektiv","2. Ord-detektiv")),icon:jt.search},{id:"tab_syn_ant",label:it(N("arbejde_tab_synonymer","3. Synonymer & antonymer")),icon:jt.shuffle},{id:"tab_historie",label:it(N("arbejde_tab_historier","4. Historier")),icon:jt.book},{id:"tab_saetning",label:it(N("arbejde_tab_saetninger","5. Sætningsbygning")),icon:jt.pen},{id:"tab_dialog",label:it(N("arbejde_tab_dialoger","6. Mundtlige dialoger")),icon:jt.message},{id:"tab_udtale",label:it(N("arbejde_tab_betoning","7. Sig det højt (Betoning)")),icon:jt.mic}];hn(e);const mt=String(D?.subPath||"").split("/").filter(Boolean).map(n=>{try{return decodeURIComponent(n)}catch{return n}}),at=n=>{if(!n)return null;const b=String(n).trim().toLowerCase();return P.find(I=>String(I.id||"").toLowerCase()===b||String(I.clean||"").toLowerCase()===b||String(I.word||"").toLowerCase()===b||String(I.num)===b)||null},g=mt[0]||"",ie=mt[1]||"",G=ae.some(n=>n.id===g),se=at(G?ie||D?.focusWord:g||D?.focusWord);let pe=G?g:"tab_vrimmel",Ae=se||P[0];ae.forEach(n=>{const b=document.createElement("button");b.className=`kk-tab-btn ${n.id===pe?"active":""}`,b.dataset.tab=n.id,b.innerHTML=`<span>${n.icon}</span> <span>${n.label}</span>`,b.onclick=()=>Re(n.id),_e.appendChild(b)}),e.appendChild(_e);const Je=document.createElement("div");e.appendChild(Je);function Ke(n,b=!1){const I=Yt()||"da",ve=n?`/${encodeURIComponent(n.id)}`:"",Y=`#/${I}/mit_hverdagsliv_arbejde_koekken/${pe}${pe==="tab_vrimmel"?ve:""}`;window.location.hash!==Y&&(b?history.pushState(null,"",Y):history.replaceState(null,"",Y))}function Re(n){pe=n,Ke(n==="tab_vrimmel"?Ae:null,!0),_e.querySelectorAll(".kk-tab-btn").forEach(b=>{b.classList.toggle("active",b.dataset.tab===n)}),Je.querySelectorAll(".kk-panel").forEach(b=>{b.classList.toggle("active",b.dataset.panel===n)}),window.scrollTo({top:0,behavior:"smooth"})}const he=document.createElement("div");he.className=`kk-panel ${pe==="tab_vrimmel"?"active":""}`,he.dataset.panel="tab_vrimmel";const Le=document.createElement("div");Le.className="kk-vrimmel-card";const tt=document.createElement("div");tt.className="kk-toolbar";const B=document.createElement("div");B.className="kk-filter-group",[{key:"all",label:N("arbejde_filter_all","Alle 32 målord")},{key:"substantiv",label:`${N("arbejde_filter_sub","🟢 Substantiver")} (16)`},{key:"verbum",label:`${N("arbejde_filter_vrb","🔴 Verber")} (8)`},{key:"adjektiv",label:`${N("arbejde_filter_adj","🟠 Adjektiver")} (4)`},{key:"adverbium",label:`${N("arbejde_filter_adv","🔵 Adverbier")} (4)`}].forEach(n=>{const b=document.createElement("button");b.className=`kk-filter-btn ${n.key==="all"?"active":""}`,b.textContent=n.label,b.onclick=()=>{n.key,B.querySelectorAll(".kk-filter-btn").forEach(I=>I.classList.remove("active")),b.classList.add("active"),Ge.querySelectorAll(".kk-hotspot").forEach(I=>{const ve=n.key==="all"||I.dataset.wordclass===n.key;I.style.display=ve?"flex":"none"})},B.appendChild(b)}),tt.appendChild(B),Le.appendChild(tt);const ft=document.createElement("div");ft.className="kk-stage-viewport";const Ge=document.createElement("div");Ge.className="kk-stage";const Ie=document.createElement("img");Ie.src="assets/koekkenassistent_vrimmel.jpg",Ie.alt="Som køkkenassistent i storkøkkenet vrimlebillede",Ie.className="kk-img",Ge.appendChild(Ie);const Ue=document.createElement("div");Ue.className="kk-detail-card";const Ce=document.createElement("div");Ce.className="kk-quick-words-bar";function pt(n){Ge.querySelectorAll(".kk-hotspot").forEach(Y=>{Y.classList.toggle("active",Y.dataset.id===n.id)}),Ce.querySelectorAll(".kk-word-pill").forEach(Y=>{Y.classList.toggle("active",Y.dataset.id===n.id)});const b=re[n.wordClass],I=n.gender?`<span class="kk-class-badge" style="background:${n.gender==="en"?"rgba(56,189,248,0.2)":"rgba(249,115,22,0.2)"}; color:${n.gender==="en"?"#38bdf8":"#fb923c"}; border:1px solid ${n.gender==="en"?"#0284c7":"#ea580c"};">${n.gender==="en"?N("arbejde_gender_en","EN-ORD"):N("arbejde_gender_et","ET-ORD")}</span>`:"",ve=n.isCore?`<span class="kk-class-badge" style="background:rgba(168,85,247,0.2); color:#d8b4fe; border:1px solid #a855f7;">${N("arbejde_core_badge","⭐ Kerneord")}</span>`:`<span class="kk-class-badge" style="background:rgba(20,184,166,0.2); color:#5eead4; border:1px solid #14b8a6;">${N("arbejde_pro_badge","👩‍🍳 Fagterm i køkkenet")}</span>`;Ue.innerHTML=`
            <div style="flex: 1; min-width: 260px;">
                <div class="kk-badge-row">
                    <span class="kk-class-badge" style="background:${b.bg}; color:${b.color}; border:1px solid ${b.color};">#${n.num} • ${b.label}</span>
                    ${I}
                    ${ve}
                </div>
                <div style="font-size: 1.65rem; font-weight: 800; color: white; margin-bottom: 0.25rem;">
                    ${n.icon} ${n.word}
                </div>
                <div style="font-size: 0.9rem; color: #94a3b8; margin-bottom: 0.4rem;">
                    ${n.forms}
                </div>
                <div class="kk-def-box">
                    <strong>${N("arbejde_meaning_label","📖 Betydning:")}</strong> ${n.definition}
                </div>
                <div class="kk-terms-box">
                    <strong>${N("arbejde_fixed_terms_label","👩‍🍳 Faste køkkenudtryk:")}</strong> ${n.fixedTerms}
                </div>
                <div style="font-size: 1.05rem; color: #f8fafc; font-style: italic; margin-top: 0.4rem;">
                    "💬 ${n.sentence}"
                </div>
            </div>
            <div style="display: flex; flex-direction: column; gap: 0.6rem; align-items: flex-start;">
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    <button class="listen-word-btn" id="kk-listen-word" style="background:#2563eb; color:white; border:none; padding:0.7rem 1.2rem; border-radius:12px; font-weight:700; cursor:pointer;">
                        ${N("arbejde_listen_word","🔊 Lyt til ordet")}
                    </button>
                    <button class="listen-word-btn" id="kk-listen-sentence" style="background:#0f172a; color:#38bdf8; border:1.5px solid #0284c7; padding:0.7rem 1.2rem; border-radius:12px; font-weight:700; cursor:pointer;">
                        ${N("arbejde_listen_sentence","🔊 Lyt til sætning")}
                    </button>
                    <button class="listen-word-btn" id="kk-show-trans" style="background:rgba(34,197,94,0.16); color:#4ade80; border:1.5px solid #22c55e; padding:0.7rem 1.1rem; border-radius:12px; font-weight:700; cursor:pointer;">
                        ${N("arbejde_show_translation","🌍 Vis oversættelse")}
                    </button>
                </div>
            </div>
        `,Ue.querySelector("#kk-listen-word").onclick=()=>j(n.word),Ue.querySelector("#kk-listen-sentence").onclick=()=>j(n.sentence),Ue.querySelector("#kk-show-trans").onclick=()=>et(n,!1)}P.forEach(n=>{const b=document.createElement("button");b.type="button",b.className=`kk-hotspot hs-${n.wordClass}`,b.style.left=`${n.x}%`,b.style.top=`${n.y}%`,b.dataset.id=n.id,b.dataset.wordclass=n.wordClass,b.textContent=n.num,b.title=`${n.num}. ${n.word} (${re[n.wordClass].short})`,b.onclick=()=>{Ae=n,pt(n),Ke(n,!1),j(n.word)},Ge.appendChild(b);const I=document.createElement("button");I.type="button",I.className="kk-word-pill",I.dataset.id=n.id,I.style.borderLeft=`3px solid ${re[n.wordClass].color}`,I.textContent=`${n.num}. ${n.word}`,I.onclick=()=>{Ae=n,pt(n),Ke(n,!1),j(n.word)},Ce.appendChild(I)}),pt(Ae),pe==="tab_vrimmel"&&(Ke(Ae,!1),se&&requestAnimationFrame(()=>Ue.scrollIntoView({behavior:"smooth",block:"nearest"}))),ft.appendChild(Ge),Le.appendChild(ft),Le.appendChild(Ue),Le.appendChild(Ce),he.appendChild(Le);const Fe=document.createElement("div");Fe.className="kk-sorting-box";let We=0,be=null;const Qe=document.createElement("div");Qe.style.cssText="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1rem;",Qe.innerHTML=`
        <div>
            <h3 style="margin:0; font-size:1.25rem;">📦 Sorter køkkenets 32 målord i de 4 ordklasser</h3>
            <p style="margin:0.25rem 0 0; color:#94a3b8; font-size:0.92rem;">Klik på et ord i banken og læg det i den rigtige ordklasse-kasse.</p>
        </div>
        <div style="display:flex; gap:0.6rem; align-items:center;">
            <span id="kk-sort-progress" style="background:rgba(34,197,94,0.2); color:#4ade80; border:1px solid #16a34a; padding:0.4rem 0.9rem; border-radius:20px; font-weight:800; font-size:0.88rem;">0 / ${P.length} placeret</span>
            <button id="kk-sort-reset" style="background:#334155; color:white; border:none; padding:0.45rem 0.9rem; border-radius:10px; font-weight:700; cursor:pointer;">🔄 Nulstil</button>
        </div>
    `,Fe.appendChild(Qe);const bt=document.createElement("div");bt.className="kk-bins-4";const At=[{key:"substantiv",title:"🟢 Substantiver (16)",sub:"Redskaber, personer & steder (en/et)",color:"#22c55e",bg:"rgba(34, 197, 94, 0.1)"},{key:"verbum",title:"🔴 Verber (8)",sub:"Handlinger i køkkenet (at...)",color:"#ef4444",bg:"rgba(239, 68, 68, 0.1)"},{key:"adjektiv",title:"🟠 Adjektiver (4)",sub:"Hvordan er råvaren/udstyret?",color:"#f97316",bg:"rgba(249, 115, 22, 0.1)"},{key:"adverbium",title:"🔵 Adverbier (4)",sub:"Hvordan foregår arbejdet? / Holdning",color:"#38bdf8",bg:"rgba(56, 189, 248, 0.1)"}],st={};At.forEach(n=>{const b=document.createElement("div");b.className="kk-sort-bin",b.style.background=n.bg,b.style.borderColor=n.color,b.innerHTML=`
            <div style="font-weight:800; font-size:1.05rem; color:${n.color}; margin-bottom:0.2rem;">${n.title}</div>
            <div style="font-size:0.78rem; color:#94a3b8; margin-bottom:0.7rem;">${n.sub}</div>
            <div class="kk-bin-items" style="display:flex; flex-wrap:wrap; gap:0.4rem;"></div>
        `,st[n.key]=b.querySelector(".kk-bin-items"),b.onclick=()=>{if(be)if(be.wordClass===n.key){const I=document.createElement("span");I.style.cssText=`background:#0f172a; color:white; border:1px solid ${n.color}; padding:0.25rem 0.6rem; border-radius:8px; font-size:0.82rem; font-weight:700;`,I.textContent=be.word,st[n.key].appendChild(I),We++,Fe.querySelector("#kk-sort-progress").textContent=`${We} / ${P.length} placeret`;const ve=xt.querySelector(`[data-sort-id="${be.id}"]`);ve&&(ve.style.opacity="0.25",ve.style.pointerEvents="none"),j(be.word),be=null}else b.style.transform="scale(0.97)",setTimeout(()=>{b.style.transform=""},200)},bt.appendChild(b)}),Fe.appendChild(bt);const xt=document.createElement("div");xt.style.cssText="display:flex; flex-wrap:wrap; gap:0.5rem; justify-content:center; padding:1rem; background:#0f172a; border-radius:14px;";function Nt(){xt.innerHTML="",We=0,be=null,Object.values(st).forEach(n=>{n.innerHTML=""}),Fe.querySelector("#kk-sort-progress").textContent=`0 / ${P.length} placeret`,Dt([...P]).forEach(n=>{const b=document.createElement("button");b.type="button",b.dataset.sortId=n.id,b.style.cssText="background:#1e293b; color:#f1f5f9; border:1.5px solid #475569; padding:0.45rem 0.85rem; border-radius:10px; font-weight:700; font-size:0.88rem; cursor:pointer;",b.textContent=`${n.icon} ${n.word}`,b.onclick=()=>{be=n,xt.querySelectorAll("button").forEach(I=>{I.style.borderColor="#475569",I.style.background="#1e293b"}),b.style.borderColor="#4ade80",b.style.background="#16a34a"},xt.appendChild(b)})}Nt(),Fe.querySelector("#kk-sort-reset").onclick=Nt,Fe.appendChild(xt),he.appendChild(Fe),Je.appendChild(he);const vt=document.createElement("div");vt.className=`kk-panel ${pe==="tab_detektiv"?"active":""}`,vt.dataset.panel="tab_detektiv";const ke=[{targetId:"skaerebraet",clue:"🕵️ Mission 1 (🟢 Substantiv): Find den grønne plade på stålbordet, som køkkenassistenten snitter friske grøntsager på!"},{targetId:"spritte_af",clue:"🕵️ Mission 2 (🔴 Verbum): Hvor bliver stålbordet i forgrunden vasket og sprittet af med spray og blå klud?"},{targetId:"skarp",clue:"🕵️ Mission 3 (🟠 Adjektiv): Find knivene på magnetlisten på væggen, som altid er meget skarpe!"},{targetId:"forsigtigt",clue:"🕵️ Mission 4 (🔵 Adverbium): Hvor tager en medarbejder den varme bageplade forsigtigt ud af industriovnen med handsker?"},{targetId:"koelerum",clue:"🕵️ Mission 5 (🟢 Substantiv): Find det store kølerum med glasrude til venstre, hvor varerne står koldt!"},{targetId:"smage_til",clue:"🕵️ Mission 6 (🔴 Verbum): Hvor står kokken med kokkehue og smager suppen til med en ren ske?"},{targetId:"datomaerkning",clue:"🕵️ Mission 7 (🟢 Fagterm): Find bøtterne på hylden øverst til venstre, som har hvid datomærkning (label) på!"},{targetId:"vaske_op",clue:"🕵️ Mission 8 (🔴 Verbum): Hvor bliver de hvide tallerkener vasket op i industri-opvaskemaskinen?"},{targetId:"serveringsklar",clue:"🕵️ Mission 9 (🟠 Adjektiv): Find de lune retter i kantinens buffet, som står helt serveringsklare til gæsterne!"},{targetId:"grundigt",clue:"🕵️ Mission 10 (🔵 Adverbium): Find håndvasken med sæbe til venstre, hvor man vasker sine hænder grundigt!"}];let Ve=0,Be=0;const Se=document.createElement("div");Se.className="kk-vrimmel-card";const O=document.createElement("div");O.style.cssText="background:#1e293b; border:1.5px solid #22c55e; border-radius:16px; padding:1.1rem 1.3rem; margin-bottom:1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;";const zt=document.createElement("div");zt.style.cssText="font-size:1.12rem; font-weight:700; color:white; flex:1; min-width:240px;";const Oe=document.createElement("div");Oe.style.cssText="background:rgba(34,197,94,0.18); color:#4ade80; border:1px solid #22c55e; padding:0.4rem 0.95rem; border-radius:20px; font-weight:800;",O.appendChild(zt),O.appendChild(Oe),Se.appendChild(O);const ut=document.createElement("div");ut.style.cssText="min-height:36px; margin-bottom:0.8rem; font-weight:800; text-align:center; font-size:1.05rem;",Se.appendChild(ut);const Tt=document.createElement("div");Tt.className="kk-stage-viewport";const a=document.createElement("div");a.className="kk-stage";const Pe=document.createElement("img");Pe.src="assets/koekkenassistent_vrimmel.jpg",Pe.alt="Ord-detektiv i storkøkkenet",Pe.className="kk-img",a.appendChild(Pe);function yt(){const n=ke[Ve];zt.textContent=n.clue,Oe.textContent=`Mission ${Ve+1} / ${ke.length} • Point: ${Be}`,ut.innerHTML=""}P.forEach(n=>{const b=document.createElement("button");b.type="button",b.className=`kk-hotspot hs-${n.wordClass}`,b.style.left=`${n.x}%`,b.style.top=`${n.y}%`,b.textContent="?",b.onclick=()=>{const I=ke[Ve];n.id===I.targetId?(Be++,j(n.word),ut.innerHTML=`<span style="color:#4ade80;">✓ Flot fundet! Det var #${n.num} "${n.word}" (${re[n.wordClass].short}).</span>`,setTimeout(()=>{Ve=(Ve+1)%ke.length,yt()},1500)):ut.innerHTML=`<span style="color:#f87171;">✗ Det var "${n.word}" – prøv et andet pegefelt i køkkenet!</span>`},a.appendChild(b)}),yt(),Tt.appendChild(a),Se.appendChild(Tt),vt.appendChild(Se),Je.appendChild(vt);const nt=document.createElement("div");nt.className=`kk-panel ${pe==="tab_syn_ant"?"active":""}`,nt.dataset.panel="tab_syn_ant";const Lt=[{type:"Antonym (Det modsatte)",wordClass:"🟠 Adjektiv",prompt:"Køkkenassistenten bruger en meget <strong>skarp</strong> kokkekniv. Hvad er det modsatte af en <em>skarp</em> kniv?",correct:"en sløv kniv",options:["en sløv kniv","en frisk råvare","et rent forklæde","en varm gryde"],explanation:'Det modsatte af "skarp" er "sløv" (en sløv kniv glider let på tomaten).'},{type:"Antonym (Det modsatte)",wordClass:"🟠 Adjektiv",prompt:"Stålbordet og skærebrættet skal være helt <strong>rene</strong>. Hvad er det modsatte af <em>ren</em>?",correct:"beskidt / snavset",options:["beskidt / snavset","friskbagt","serveringsklar","hurtigt"],explanation:'Det modsatte af "ren" (hygiejnisk) er "beskidt" eller "snavset".'},{type:"Antonym (Det modsatte)",wordClass:"🟠 Adjektiv",prompt:"Vi laver salat af helt <strong>friske</strong> grøntsager. Hvad er det modsatte af <em>friske</em> råvarer?",correct:"gamle / slatne eller fordærvede",options:["gamle / slatne eller fordærvede","varme og nybagte","skarpe og rene","hurtige"],explanation:'Det modsatte af "frisk" om madvarer er "gammel", "slatten" eller "fordærvet".'},{type:"Antonym (Det modsatte)",wordClass:"🔵 Adverbium",prompt:"Ved frokosttid fylder hun buffeten <strong>hurtigt</strong> op. Hvad er det modsatte af <em>hurtigt</em>?",correct:"langsomt",options:["langsomt","grundigt","heldigvis","friskt"],explanation:'Mådesadverbiet "hurtigt" har modpolen "langsomt".'},{type:"Antonym (Det modsatte)",wordClass:"🔵 Holdningsadverbium",prompt:"Vi havde <strong>heldigvis</strong> bagt ekstra brød til gæsterne. Hvad siger man, hvis der ikke er mere brød tilbage?",correct:"desværre",options:["desværre","forsigtigt","hurtigt","grundigt"],explanation:'"Heldigvis" (lettelse) har modpolen "desværre" (beklagelse).'},{type:"Synonym (Samme betydning)",wordClass:"🔴 Verbum",prompt:"Køkkenassistenten <strong>snitter</strong> spidskål og peberfrugt til salaten. Hvad betyder <em>at snitte</em>?",correct:"at skære i fine strimler eller små stykker",options:["at skære i fine strimler eller små stykker","at vaske tallerkener i opvaskemaskinen","at tjekke temperaturen i kølerummet","at tømme affaldsspanden"],explanation:'I et køkken betyder "at snitte" (og "at hakke") at skære grøntsager fint med en kniv.'},{type:"Synonym (Samme betydning)",wordClass:"🔴 Verbum",prompt:"Efter arbejdet <strong>spritter</strong> hun stålbordet <strong>af</strong>. Hvilket udtryk betyder det samme?",correct:"at desinficere og tørre bordet rent for bakterier",options:["at desinficere og tørre bordet rent for bakterier","at smage suppen til med salt","at skrælle fem kilo kartofler","at ælte dej i røremaskinen"],explanation:'"At spritte af" betyder at desinficere overfladen med sprit for god køkkenhygiejne.'},{type:"Synonym / Fast fagterm",wordClass:"🟢 Substantiv",prompt:"På alle bøtter i kølerummet sætter vi en <strong>datomærkning</strong>. Hvad fortæller en datomærkning?",correct:"Hvad der er i bøtten, og hvornår maden er lavet / udløber",options:["Hvad der er i bøtten, og hvornår maden er lavet / udløber","Hvor mange tallerkener der er i opvaskemaskinen","Hvor skarp kokkekniven er","Hvad kunden skal betale ved kassen"],explanation:"En datomærkning (label) sikrer fødevaresikkerhed og sporbarhed i kølerummet."}];let s=0;const K=document.createElement("div");K.style.cssText="background:rgba(30,41,59,0.65); border:1px solid rgba(255,255,255,0.1); border-radius:20px; padding:2rem; max-width:840px; margin:0 auto;";function x(){K.innerHTML="";const n=Lt[s];K.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
                <span style="background:rgba(34,197,94,0.2); color:#4ade80; border:1px solid #22c55e; padding:0.3rem 0.85rem; border-radius:20px; font-weight:800; font-size:0.82rem;">
                    🔄 Opgave ${s+1} / ${Lt.length} • ${n.type}
                </span>
                <span style="background:rgba(15,23,42,0.8); color:#cbd5e1; padding:0.3rem 0.8rem; border-radius:20px; font-size:0.82rem; font-weight:700;">
                    Ordklasse: ${n.wordClass}
                </span>
            </div>
            <div style="font-size:1.35rem; color:white; line-height:1.5; margin-bottom:1.5rem;">
                ${n.prompt}
            </div>
            <div id="kk-syn-opts" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:0.9rem; margin-bottom:1.2rem;"></div>
            <div id="kk-syn-feedback" style="min-height:56px; text-align:center;"></div>
        `;const b=K.querySelector("#kk-syn-opts"),I=K.querySelector("#kk-syn-feedback");Dt([...n.options]).forEach(ve=>{const Y=document.createElement("button");Y.type="button",Y.style.cssText="background:#1e293b; border:2px solid #475569; color:white; padding:1rem 1.2rem; border-radius:14px; font-size:1.05rem; font-weight:700; cursor:pointer; text-align:center;",Y.textContent=ve,Y.onclick=()=>{ve===n.correct?(Y.style.background="rgba(34, 197, 94, 0.25)",Y.style.borderColor="#22c55e",Y.style.color="#4ade80",j(ve),I.innerHTML=`
                        <div style="background:rgba(34,197,94,0.15); border:1px solid #22c55e; color:#4ade80; padding:0.9rem; border-radius:12px; margin-bottom:0.8rem; font-weight:600;">
                            ✓ Rigtigt! ${n.explanation}
                        </div>
                        <button id="kk-syn-next" style="background:#22c55e; color:#0f172a; border:none; padding:0.75rem 1.5rem; border-radius:12px; font-weight:800; cursor:pointer;">
                            ${s<Lt.length-1?"Næste opgave ➔":"Prøv igen fra start 🔄"}
                        </button>
                    `,I.querySelector("#kk-syn-next").onclick=()=>{s=(s+1)%Lt.length,x()}):(Y.style.background="rgba(239, 68, 68, 0.25)",Y.style.borderColor="#ef4444",Y.style.color="#f87171",I.innerHTML='<div style="color:#f87171; font-weight:700;">✗ Prøv igen – tænk på betydningen i køkkenet!</div>')},b.appendChild(Y)})}x(),nt.appendChild(K),Je.appendChild(nt);const _=document.createElement("div");_.className=`kk-panel ${pe==="tab_historie"?"active":""}`,_.dataset.panel="tab_historie";const $=[{title:"1. Morgenforberedelse ved snittebordet",storyText:"Mandag morgen møder Sara ind som køkkenassistent. Først vasker hun sine hænder grundigt med vand og sæbe og tager et rent forklæde på. Hun henter en kasse med friske råvarer i kølerummet. Derefter skræller hun kartofler og gulerødder ved vasken og snitter grøntsagerne på det grønne skærebræt med en skarp kokkekniv. Skrællerne smider hun i affaldsspanden til madaffald.",questions:[{q:"1. Hvad gør Sara allerførst, når hun møder ind i køkkenet?",options:[{text:"Hun vasker hænder grundigt og tager et rent forklæde på 🧼🎽",correct:!0},{text:"Hun slukker industriovnen ♨️",correct:!1},{text:"Hun spiser frokost ved buffeten 🥗",correct:!1}]},{q:"2. Hvor henter hun de friske råvarer?",options:[{text:"Inde i kølerummet ❄️🥕",correct:!0},{text:"Inde i opvaskemaskinen 🍽️",correct:!1},{text:"Nede i affaldsspanden 🗑️",correct:!1}]},{q:"3. Hvad bruger hun til at snitte grøntsagerne på?",options:[{text:"Et grønt skærebræt og en skarp kokkekniv 🟩🔪",correct:!0},{text:"En varm bageplade 🍞",correct:!1},{text:"En røremaskine 🥣",correct:!1}]}]},{title:"2. De varme bageplader og dagens suppe",storyText:"I røremaskinen har Sara æltet dej til friske grovboller, som nu bager i den store industriovn. Samtidig står kokken ved komfuret og rører rundt i en stor gryde med varm suppe. Kokken smager suppen til med salt og peber. Da industriovnen bipper, tager Sara handsker på og løfter forsigtigt den varme bageplade ud, så brødet kan køle af.",questions:[{q:"1. Hvilken maskine har æltet dejen til grovbollerne?",options:[{text:"Den store røremaskine 🥣",correct:!0},{text:"Opvaskemaskinen 🍽️",correct:!1},{text:"Kølerummet ❄️",correct:!1}]},{q:"2. Hvad gør kokken ved den store gryde på komfuret?",options:[{text:"Han rører rundt i suppen og smager den til 🥄🧂",correct:!0},{text:"Han skræller kartofler i gryden 🥔",correct:!1},{text:"Han spritter gryden af 🧴",correct:!1}]},{q:"3. Hvordan tager Sara den varme bageplade ud af industriovnen?",options:[{text:"Forsigtigt og med handsker på 🧤🍞",correct:!0},{text:"Med en skarp kokkekniv 🔪",correct:!1},{text:"Med bare hænder uden handsker ✋",correct:!1}]}]},{title:"3. Hygiejne, datomærkning og kølerummet",storyText:"God hygiejne er det vigtigste i et storkøkken. Når Sara er færdig ved stålbordet, vasker hun skærebrættet og spritter bordet grundigt af. De snittede grøntsager lægger hun i rene bøtter med låg. Hun sætter en tydelig datomærkning på hver bøtte og stiller dem ind på hylden i det kolde kølerum.",questions:[{q:"1. Hvad gør Sara ved stålbordet, når hun er færdig med at snitte?",options:[{text:"Hun vasker skærebrættet og spritter bordet grundigt af 🧴✨",correct:!0},{text:"Hun lader kniven og skrællerne ligge til i morgen 🔪",correct:!1},{text:"Hun hælder varm suppe ud på bordet 🍲",correct:!1}]},{q:"2. Hvad sætter hun uden på bøtterne, før de kommer i kølerummet?",options:[{text:"En tydelig datomærkning (label med indhold og dato) 🏷️",correct:!0},{text:"En engangshandske 🧤",correct:!1},{text:"Et forklæde 🎽",correct:!1}]}]},{title:"4. Travlhed ved frokostbuffeten klokken 11.30",storyText:"Før frokost tager Sara blå engangshandsker på og anretter salaten pænt i store skåle. Heldigvis bliver både det friske brød, salaten og den varme suppe serveringsklar præcis til tiden. Når gæsterne spiser ved buffeten, fylder Sara hurtigt nye fade op, og bagefter vasker hun tallerkener og bestik op i opvaskemaskinen.",questions:[{q:"1. Hvad tager Sara på hænderne, når hun anretter den spiseklare salat?",options:[{text:"Blå engangshandsker 🧤🥗",correct:!0},{text:"En bageplade 🍞",correct:!1},{text:"En affaldsspand 🗑️",correct:!1}]},{q:"2. Hvad gør Sara, når fadene på buffeten bliver tomme, og når gæsterne har spist?",options:[{text:"Hun fylder hurtigt buffeten op og vasker op i opvaskemaskinen ⚡🍽️",correct:!0},{text:"Hun slukker lyset og går hjem kl. 11.30 🚪",correct:!1},{text:"Hun gemmer tallerkenerne i røremaskinen 🥣",correct:!1}]}]}],ce={køkkenassistent:"kk:koekkenassistent",køkkenassistenten:"kk:koekkenassistent",kok:"kk:kok",kokken:"kk:kok",skærebræt:"kk:skaerebraet",skærebrættet:"kk:skaerebraet",kokkekniv:"kk:kokkekniv",kniven:"kk:kokkekniv",gryde:"kk:gryde",gryden:"kk:gryde",industriovn:"kk:industriovn",industriovnen:"kk:industriovn",bageplade:"kk:bageplade",bagepladen:"kk:bageplade",kølerum:"kk:koelerum",kølerummet:"kk:koelerum",opvaskemaskine:"kk:opvaskemaskine",opvaskemaskinen:"kk:opvaskemaskine",røremaskine:"kk:roeremaskine",røremaskinen:"kk:roeremaskine",forklæde:"kk:forklaede",engangshandsker:"kk:engangshandske",engangshandske:"kk:engangshandske",råvarer:"kk:raavare",grøntsager:"kk:raavare",grøntsagerne:"kk:raavare",kartofler:"kk:raavare",gulerødder:"kk:raavare",datomærkning:"kk:datomaerkning",affaldsspanden:"kk:affaldsspand",madaffald:"kk:affaldsspand",buffet:"kk:buffet",buffeten:"kk:buffet",skræller:"kk:skraelle",snitter:"kk:snitte",snittede:"kk:snitte",rører:"kk:roere",bager:"kk:bage","vasker op":"kk:vaske_op",spritter:"kk:spritte_af",hygiejne:"kk:ren",anretter:"kk:anrette",smager:"kk:smage_til",friske:"kk:frisk",rent:"kk:ren",rene:"kk:ren",skarp:"kk:skarp",serveringsklar:"kk:serveringsklar",grundigt:"kk:grundigt",forsigtigt:"kk:forsigtigt",hurtigt:"kk:hurtigt",heldigvis:"kk:heldigvis",morgen:"lno:morgen",hænder:"lno:haand",vand:"lno:vand",stålbordet:"lno:bord",bordet:"lno:bord",hylden:"lno:hylde",brød:"lno:broed",brødet:"lno:broed",grovboller:"lno:broed",vasker:"lno:vaske",henter:"lno:hente",varm:"kk:industriovn",varme:"lno:varm",kolde:"lno:kold"},y=Object.keys(ce).sort((n,b)=>b.length-n.length),xe=new RegExp(`(?<![\\wæøåÆØÅ])(${y.join("|")})(?![\\wæøåÆØÅ])`,"gi");function de(n){return n.replace(xe,b=>{const I=ce[b.toLowerCase()];if(!I)return b;const[ve,Y]=I.split(":");if(ve==="kk"){const ye=P.find(ge=>ge.id===Y),je=ye?`Klik for forklaring & oversættelse af '${ye.word}' (Målord i Storkøkkenet)`:"Klik for oversættelse";return`<span class="kk-story-word-link" data-link-type="kk" data-word-id="${Y}" title="${je}" style="background:rgba(34,197,94,0.16); color:#86efac; border-bottom:2px dashed #22c55e; padding:0.05rem 0.35rem; border-radius:6px; font-weight:700; cursor:pointer; white-space:nowrap;">${b} <small style="font-size:0.72em;">👩‍🍳</small></span>`}else{const ye=oe[Y],je=ye?`Klik for forklaring & oversættelse af '${ye.word}' (${ye.surface})`:"Klik for oversættelse";return`<span class="kk-story-word-link" data-link-type="lno" data-word-id="${Y}" title="${je}" style="background:rgba(168,85,247,0.16); color:#d8b4fe; border-bottom:2px dashed #a855f7; padding:0.05rem 0.35rem; border-radius:6px; font-weight:700; cursor:pointer; white-space:nowrap;">${b} <small style="font-size:0.72em;">📚</small></span>`}})}let ee=0;const f=document.createElement("div");f.style.cssText="max-width:860px; margin:0 auto; background:rgba(30,41,59,0.65); border:1px solid rgba(255,255,255,0.1); border-radius:20px; padding:1.8rem;";function Ee(){f.innerHTML="";const n=$[ee],b=document.createElement("div");b.style.cssText="display:flex; gap:0.5rem; flex-wrap:wrap; justify-content:center; margin-bottom:1.2rem;",$.forEach((ye,je)=>{const ge=document.createElement("button");ge.type="button",ge.style.cssText=`padding:0.55rem 1rem; border-radius:12px; font-weight:700; font-size:0.9rem; cursor:pointer; border:2px solid ${je===ee?"#4ade80":"#334155"}; background:${je===ee?"#16a34a":"#1e293b"}; color:white;`,ge.textContent=ye.title,ge.onclick=()=>{ee=je,Ee()},b.appendChild(ge)}),f.appendChild(b);const I=document.createElement("div");I.style.cssText="background:rgba(15,23,42,0.85); border:1px solid rgba(34,197,94,0.35); border-radius:12px; padding:0.75rem 1rem; margin-bottom:1.1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; font-size:0.86rem;";const ve=Te();I.innerHTML=`
            <div style="display:flex; flex-wrap:wrap; gap:0.8rem; align-items:center; color:#cbd5e1;">
                <span>💡 <strong>Klik på de markerede ord i historien for oversættelse & forklaring:</strong></span>
                <span style="background:rgba(34,197,94,0.16); color:#86efac; border-bottom:2px dashed #22c55e; padding:0.1rem 0.45rem; border-radius:6px; font-weight:700;">Målord fra Køkkenet 👩‍🍳</span>
                <span style="background:rgba(168,85,247,0.16); color:#d8b4fe; border-bottom:2px dashed #a855f7; padding:0.1rem 0.45rem; border-radius:6px; font-weight:700;">Øvrige ord fra "Lær nye ord" 📚</span>
            </div>
            <div style="display:flex; align-items:center; gap:0.4rem;">
                <span style="color:#94a3b8; font-weight:700;">🌍 Sprog:</span>
                <select id="kk-story-trans-lang" style="background:#1e293b; color:white; border:1px solid #22c55e; border-radius:8px; padding:0.25rem 0.5rem; font-size:0.8rem; font-weight:700; cursor:pointer;">
                    ${ne.map(ye=>`<option value="${ye.code}" ${ye.code===ve?"selected":""}>${ye.label}</option>`).join("")}
                </select>
            </div>
        `,I.querySelector("#kk-story-trans-lang").onchange=ye=>{qe(ye.target.value)},f.appendChild(I);const Y=document.createElement("div");Y.style.cssText="background:#0f172a; border-left:4px solid #22c55e; padding:1.3rem; border-radius:14px; margin-bottom:1.5rem;",Y.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.8rem;">
                <h3 style="margin:0; color:#4ade80; font-size:1.25rem;">📖 ${n.title}</h3>
                <button id="kk-listen-story" style="background:#2563eb; color:white; border:none; padding:0.45rem 1rem; border-radius:20px; font-weight:700; cursor:pointer;">🔊 Lyt til historien</button>
            </div>
            <p style="margin:0; font-size:1.12rem; line-height:1.95; color:#f1f5f9;">${de(n.storyText)}</p>
        `,Y.querySelector("#kk-listen-story").onclick=()=>j(n.storyText),Y.querySelectorAll(".kk-story-word-link").forEach(ye=>{ye.onclick=je=>{je.stopPropagation();const ge=ye.dataset.linkType,r=ye.dataset.wordId;if(ge==="kk"){const i=P.find(M=>M.id===r);i&&et(i,!1)}else if(ge==="lno"){const i=oe[r];i&&et(i,!0)}}}),f.appendChild(Y),n.questions.forEach(ye=>{const je=document.createElement("div");je.style.cssText="background:#1e293b; border-radius:14px; padding:1.2rem; margin-bottom:1rem; border:1px solid rgba(255,255,255,0.08);",je.innerHTML=`<div style="font-weight:800; font-size:1.05rem; margin-bottom:0.8rem; color:white;">${ye.q}</div>`;const ge=document.createElement("div");ge.style.cssText="display:flex; flex-wrap:wrap; gap:0.6rem;",ye.options.forEach(r=>{const i=document.createElement("button");i.type="button",i.style.cssText="background:#334155; color:white; border:none; padding:0.6rem 1.1rem; border-radius:10px; font-weight:700; cursor:pointer;",i.textContent=r.text,i.onclick=()=>{r.correct?(i.style.background="#22c55e",i.style.color="#0f172a",j(r.text.replace(/[^\w\sæøåÆØÅ()-]/g,""))):i.style.background="#ef4444"},ge.appendChild(i)}),je.appendChild(ge),f.appendChild(je)})}Ee(),_.appendChild(f),Je.appendChild(_);const Me=document.createElement("div");Me.className=`kk-panel ${pe==="tab_saetning"?"active":""}`,Me.dataset.panel="tab_saetning";const Ze=document.createElement("div");Ze.style.cssText="max-width:940px; margin:0 auto; background:rgba(30,41,59,0.7); border:1px solid rgba(255,255,255,0.1); border-radius:20px; padding:1.8rem;";const Kt=document.createElement("div");Kt.style.cssText="display:flex; justify-content:center; gap:0.8rem; margin-bottom:1.5rem; flex-wrap:wrap;";const p=document.createElement("button");p.style.cssText="background:#16a34a; color:white; border:none; padding:0.7rem 1.3rem; border-radius:12px; font-weight:800; cursor:pointer;",p.textContent="🛠️ Byg sætninger med alle 4 ordklasser";const V=document.createElement("button");V.style.cssText="background:#1e293b; color:#cbd5e1; border:1px solid #475569; padding:0.7rem 1.3rem; border-radius:12px; font-weight:800; cursor:pointer;",V.textContent="🧩 Sætnings-puslespil (8 opgaver)",Kt.appendChild(p),Kt.appendChild(V),Ze.appendChild(Kt);const te=document.createElement("div"),fe=document.createElement("div");fe.style.display="none",p.onclick=()=>{te.style.display="block",fe.style.display="none",p.style.background="#16a34a",p.style.color="white",V.style.background="#1e293b",V.style.color="#cbd5e1"},V.onclick=()=>{te.style.display="none",fe.style.display="block",V.style.background="#16a34a",V.style.color="white",p.style.background="#1e293b",p.style.color="#cbd5e1"};const Q=[{label:"1. Hvem? (🟢 Person i køkkenet)",color:"#22c55e",options:["Jeg","Køkkenassistenten","Kokken","Vi"]},{label:"2. Handling (🔴 Verbum)",color:"#ef4444",options:["snitter","skræller","vasker","anretter","bager"]},{label:"3. Hvordan / Holdning? (🔵 Adverbium)",color:"#38bdf8",options:["grundigt","forsigtigt","hurtigt","heldigvis"]},{label:"4. Hvad? (🟠 Adjektiv + 🟢 Substantiv)",color:"#f97316",options:["de friske grøntsager","det rene skærebræt","de varme grovboller","den serveringsklare salat"]},{label:"5. Hvor / Med hvad? (🟢 Køkkenudtryk)",color:"#a855f7",options:["på stålbordet","med en skarp kokkekniv","i industriovnen","til frokostbuffeten"]}],R=Q.map(n=>n.options[0]),A=document.createElement("div");A.style.cssText="background:#0f172a; border:2px solid #334155; border-radius:16px; padding:1.3rem; text-align:center; margin-bottom:1.4rem;";function F(){const n=`${R[0]} ${R[1]} ${R[2]} ${R[3]} ${R[4]}.`;A.innerHTML=`
            <div style="font-size:0.8rem; color:#94a3b8; text-transform:uppercase; font-weight:800; margin-bottom:0.4rem;">DIN HVERDAGSSÆTNING I KØKKENET (ALLE 4 ORDKLASSER):</div>
            <div style="font-size:1.35rem; font-weight:800; margin-bottom:0.9rem; line-height:1.45;">
                <span style="color:#4ade80;">${R[0]}</span>
                <span style="color:#f87171;">${R[1]}</span>
                <span style="color:#38bdf8;">${R[2]}</span>
                <span style="color:#fb923c;">${R[3]}</span>
                <span style="color:#c084fc;">${R[4]}</span>.
            </div>
            <button id="kk-free-listen" style="background:#2563eb; color:white; border:none; padding:0.6rem 1.3rem; border-radius:20px; font-weight:700; cursor:pointer;">🔊 Lyt til sætningen</button>
        `,A.querySelector("#kk-free-listen").onclick=()=>j(n)}te.appendChild(A),Q.forEach((n,b)=>{const I=document.createElement("div");I.style.cssText=`background:rgba(15,23,42,0.55); border-left:4px solid ${n.color}; border-radius:12px; padding:0.9rem 1.1rem; margin-bottom:0.85rem;`,I.innerHTML=`<div style="font-weight:800; font-size:0.92rem; color:${n.color}; margin-bottom:0.55rem;">${n.label}</div>`;const ve=document.createElement("div");ve.style.cssText="display:flex; flex-wrap:wrap; gap:0.45rem;",n.options.forEach(Y=>{const ye=document.createElement("button");ye.type="button",ye.style.cssText=`background:${R[b]===Y?n.color:"#1e293b"}; color:${R[b]===Y?"#0f172a":"#e2e8f0"}; border:1px solid ${n.color}; padding:0.45rem 0.9rem; border-radius:10px; font-weight:700; font-size:0.9rem; cursor:pointer;`,ye.textContent=Y,ye.onclick=()=>{R[b]=Y,Array.from(ve.children).forEach(je=>{je.style.background="#1e293b",je.style.color="#e2e8f0"}),ye.style.background=n.color,ye.style.color="#0f172a",F()},ve.appendChild(ye)}),I.appendChild(ve),te.appendChild(I)}),F();const c=[{hint:"1. Saml sætningen om håndvask og forklæde om morgenen:",parts:["Først","vasker","jeg","hænder","grundigt"]},{hint:"2. Saml sætningen om at snitte grøntsager på skærebrættet:",parts:["Jeg","snitter","de friske grøntsager","på det grønne","skærebræt"]},{hint:"3. Saml sætningen om den varme bageplade fra ovnen:",parts:["Jeg","tager","forsigtigt","den varme bageplade","ud af ovnen"]},{hint:"4. Saml sætningen om rengøring af stålbordet:",parts:["Bagefter","spritter","jeg","stålbordet","grundigt af"]},{hint:"5. Saml sætningen om datomærkning og kølerummet:",parts:["Til sidst","sætter","jeg","datomærkning","på alle bøtter"]},{hint:"6. Saml sætningen om at smage suppen til:",parts:["Kokken","smager","suppen","til med salt","og peber"]},{hint:"7. Saml sætningen om at fylde buffeten op:",parts:["Nu","er","salaten","heldigvis","klar til buffeten"]},{hint:"8. Saml sætningen om at hente kokken til en gæst:",parts:["Lige","to minutter","jeg","spørger","lige kokken"]}];let Xe=0,lt=[];function or(){fe.innerHTML="";const n=c[Xe];lt=new Array(n.parts.length).fill(null);const b=document.createElement("div");b.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.8rem;">
                <span style="color:#4ade80; font-weight:800;">🧩 Puslespil ${Xe+1} / ${c.length}</span>
                <button id="kk-pz-reset" style="background:#334155; color:white; border:none; padding:0.4rem 0.85rem; border-radius:8px; font-weight:700; cursor:pointer;">🔄 Nulstil</button>
            </div>
            <div style="font-size:1.15rem; font-weight:700; color:white; margin-bottom:1rem;">${n.hint}</div>
        `,fe.appendChild(b);const I=document.createElement("div");I.style.cssText="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:0.65rem; margin-bottom:1.2rem;";const ve=document.createElement("div");ve.style.cssText="display:flex; flex-wrap:wrap; gap:0.55rem; justify-content:center; background:#0f172a; padding:1rem; border-radius:12px; margin-bottom:1rem;";const Y=document.createElement("div");Y.style.cssText="text-align:center; min-height:48px;";const ye=Dt([...n.parts]);function je(){I.innerHTML="",lt.forEach((ge,r)=>{const i=document.createElement("div");i.style.cssText=`background:${ge?"#1e293b":"#0f172a"}; border:2px ${ge?"solid #4ade80":"dashed #475569"}; border-radius:12px; padding:0.8rem; min-height:60px; display:flex; align-items:center; justify-content:center; font-weight:800; color:white; cursor:pointer; text-align:center;`,i.innerHTML=ge?`${ge} <span style="margin-left:0.4rem; color:#94a3b8; font-size:0.75rem;">✕</span>`:`<span style="color:#64748b; font-size:0.82rem;">Led ${r+1}</span>`,i.onclick=()=>{lt[r]&&(lt[r]=null,Y.innerHTML="",je())},I.appendChild(i)}),ve.innerHTML="",ye.forEach(ge=>{const r=lt.includes(ge),i=document.createElement("button");i.type="button",i.style.cssText=`background:#334155; color:white; border:1.5px solid #64748b; padding:0.6rem 1rem; border-radius:10px; font-weight:700; cursor:pointer; opacity:${r?"0.25":"1"}; pointer-events:${r?"none":"auto"};`,i.textContent=ge,i.onclick=()=>{const M=lt.indexOf(null);if(M!==-1&&(lt[M]=ge,je(),!lt.includes(null))){const J=lt.every((le,E)=>le===n.parts[E]),L=n.parts.join(" ")+".";J?(j(L),Y.innerHTML=`
                                    <div style="color:#4ade80; font-weight:800; font-size:1.1rem; margin-bottom:0.6rem;">✓ Helt rigtigt! "${L}"</div>
                                    <button id="kk-pz-next" style="background:#22c55e; color:#0f172a; border:none; padding:0.65rem 1.3rem; border-radius:10px; font-weight:800; cursor:pointer;">Næste puslespil ➔</button>
                                `,Y.querySelector("#kk-pz-next").onclick=()=>{Xe=(Xe+1)%c.length,or()}):Y.innerHTML='<div style="color:#f87171; font-weight:700;">✗ Ordstillingen passer ikke helt endnu – klik på et led for at flytte det!</div>'}},ve.appendChild(i)})}b.querySelector("#kk-pz-reset").onclick=()=>{lt=new Array(n.parts.length).fill(null),Y.innerHTML="",je()},je(),fe.appendChild(I),fe.appendChild(ve),fe.appendChild(Y)}or(),Ze.appendChild(te),Ze.appendChild(fe),Me.appendChild(Ze),Je.appendChild(Me);const Ne=document.createElement("div");Ne.className=`kk-panel ${pe==="tab_dialog"?"active":""}`,Ne.dataset.panel="tab_dialog";const wt=[{title:"Dialog 1: Morgenmøde med kokken om dagens opgaver",context:"Klokken er 7.30 om morgenen, og kokken gennemgår dagens opgaver med køkkenassistenten.",lines:[{speaker:"Kok",roleClass:"speaker-kok",text:"Godmorgen Sara! I dag skal vi lave tomatsuppe med friske grovboller og stor salatbar."},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Godmorgen! Skal jeg starte med at skrælle kartofler og gulerødder til suppen?"},{speaker:"Kok",roleClass:"speaker-kok",text:"Ja tak, skræl fem kilo gulerødder og tre kilo kartofler ved vasken først."},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Modtaget! Bagefter snitter jeg spidskål og peberfrugt på det grønne skærebræt."},{speaker:"Kok",roleClass:"speaker-kok",text:"Super. Når du er færdig med salaten, må du også gerne tjekke grovbollerne i industriovnen."},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Det gør jeg – så er både brød og salat klar inden klokken 11.30!"}],difficultWords:[{id:"kd1_grovboller",word:"friske grovboller",da:"Nybagte boller bagt med fuldkornsmel og kerner.",trans:{en:"fresh wholegrain rolls",de:"frische Vollkornbrötchen",es:"panecillos integrales frescos",pt:"pãezinhos integrais frescos",tr:"taze tam tahıllı ekmekler (sandviç ekmeği)",ar:"خبز صامولي طازج بالحبوب الكاملة",fa:"نان‌های سبوس‌دار تازه",ku:"nanikên nû yên bi danên tevahî",ur:"تازہ چکی کے آٹے کے بن (روٹیاں)",ru:"свежие цельнозерновые булочки",uk:"свіжі цільнозернові булочки",zh:"新鲜出炉的全麦小餐包",vi:"bánh mì nguyên cám tươi mới",th:"ขนมปังโฮลเกรนอบใหม่",ne:"ताजा गहुँको आँटाको बन (रोटी)",ps:"تازه وربشو او غنمو ډوډۍ",sq:"panine të freskëta me drithëra integrale"}},{id:"kd1_skraelle",word:"at skrælle kartofler og gulerødder",da:"At fjerne skrællen på kartofler og gulerødder med en skrællekniv.",trans:{en:"to peel potatoes and carrots",de:"Kartoffeln und Karotten schälen",es:"pelar patatas y zanahorias",pt:"descascar batatas e cenouras",tr:"patates ve havuçları soymak",ar:"تقشير البطاطس والجزر",fa:"پوست کندن سیب‌زمینی و هویج",ku:"qelandina kartol û gêzeran",ur:"آلو اور گاجریں چھیلنا",ru:"чистить картофель и морковь",uk:"чистити картоплю та моркву",zh:"削土豆和胡萝卜皮",vi:"gọt vỏ khoai tây và cà rốt",th:"ปอกเปลือกมันฝรั่งและแครอท",ne:"आलु र गाजर ताछ्नु",ps:"کچالو او ګازرې سپینول (پوستول)",sq:"të qërosh patate dhe karota"}},{id:"kd1_spidskaal",word:"snitter spidskål og peberfrugt",da:"Skærer kål og peberfrugt i tynde, fine strimler med en skarp kniv.",trans:{en:"slices pointed cabbage and bell pepper finely",de:"schneidet Spitzkohl und Paprika fein",es:"corta fino el repollo y el pimiento",pt:"fatia finamente o repolho e o pimentão",tr:"sivri lahana ve tatlı biberi incecik doğruyor",ar:"يُقطّع الملفوف والفلفل الحلو إلى شرائح رفيعة",fa:"کلم و فلفل دلمه‌ای را ریز خرد می‌کند",ku:"kelem û îsota şîrîn hûr dike",ur:"بند گوبھی اور شملہ مرچ باریک کاٹتا ہے",ru:"тонко шинкует капусту и сладкий перец",uk:"тонко шинкує капусту та солодкий перець",zh:"把牛心甘蓝和甜椒切成细丝",vi:"thái nhỏ bắp cải và ớt chuông",th:"ซอยกะหล่ำปลีและพริกหวานเป็นเส้นบางๆ",ne:"बन्दागोभी र भेडेखुर्सानी मसिना गरी काट्छ",ps:"کرم او شنه مرچک میده پرې کوي",sq:"pret hollë lakër dhe speca të ëmbël"}},{id:"kd1_skaerebraet",word:"det grønne skærebræt",da:"Skærebræt i grøn plast, som kun bruges til frugt og grøntsager (for god hygiejne).",trans:{en:"the green cutting board (for vegetables)",de:"das grüne Schneidebrett (für Gemüse)",es:"la tabla de cortar verde (para verduras)",pt:"a tábua de corte verde (para legumes)",tr:"yeşil kesme tahtası (sebzeler için)",ar:"لوح التقطيع الأخضر (المخصص للخضروات)",fa:"تخته برش سبز (مخصوص سبزیجات)",ku:"texteyê hûrkirinê yê kesk (ji bo sebzeyan)",ur:"سبز رنگ کا چاپنگ بورڈ (سبزیوں کے لیے)",ru:"зелёная разделочная доска (для овощей)",uk:"зелена обробна дошка (для овочів)",zh:"绿色砧板（蔬菜专用切菜板）",vi:"thớt màu xanh lá (dùng riêng cho rau củ)",th:"เขียงสีเขียว (สำหรับหั่นผัก)",ne:"हरियो चपिङ बोर्ड (तरकारी काट्ने अचानो)",ps:"شنه تخته (د ترکاري پرې کولو لپاره)",sq:"dërrasa e gjelbër e prerjes (për perime)"}},{id:"kd1_industriovnen",word:"industriovnen",da:"Den store professionelle damp- og varmluftsovn i køkkenet.",trans:{en:"the commercial oven",de:"der Industrieofen / Kombidämpfer",es:"el horno industrial",pt:"o forno industrial",tr:"endüstriyel fırın",ar:"الفرن الصناعي الكبير",fa:"فر صنعتی آشپزخانه",ku:"firina pîşesaziyê",ur:"بڑا کمرشل اوون",ru:"промышленная печь (пароконвектомат)",uk:"промислова піч",zh:"商用大烤箱",vi:"lò nướng công nghiệp",th:"เตาอบอุตสาหกรรม",ne:"ठूलो व्यावसायिक ओभन",ps:"لوی صنعتي داش",sq:"furra industriale"}}]},{title:"Dialog 2: Hygiejne, skærebrætter og engangshandsker",context:"To kollegaer taler om god køkkenhygiejne ved stålbordet mellem to opgaver.",lines:[{speaker:"Kollega",roleClass:"speaker-kollega",text:"Er du færdig med at skære rå kylling på det røde skærebræt?"},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Ja, jeg har lige lagt kyllingen på en bageplade og sat den ind i industriovnen."},{speaker:"Kollega",roleClass:"speaker-kollega",text:"Godt! Husk at bære det røde skærebræt og kniven ud i opvasken med det samme."},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Selvfølgelig – og jeg vasker og spritter hele stålbordet grundigt af nu."},{speaker:"Kollega",roleClass:"speaker-kollega",text:"Perfekt. Når du har vasket hænder, kan du tage blå engangshandsker på og anrette salaten."},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Modtaget! Jeg henter et rent, grønt skærebræt til de friske krydderurter."}],difficultWords:[{id:"kd2_raa_kylling",word:"rå kylling på det røde skærebræt",da:"Ukogt/ustegt kyllingekød skæres altid på et rødt bræt for at undgå bakterier (salmonella/campylobacter).",trans:{en:"raw chicken on the red cutting board",de:"rohes Hähnchen auf dem roten Schneidebrett",es:"pollo crudo en la tabla de cortar roja",pt:"frango cru na tábua de corte vermelha",tr:"kırmızı kesme tahtasında çiğ tavuk",ar:"دجاج نيء على لوح التقطيع الأحمر",fa:"مرغ خام روی تخته برش قرمز",ku:"mirîşka xav li ser texteyê sor",ur:"سرخ تختے پر کچا چکن (مرغی کا گوشت)",ru:"сырая курица на красной разделочной доске",uk:"сира курка на червоній обробній дошці",zh:"红色砧板上的生鸡肉",vi:"thịt gà sống trên thớt màu đỏ",th:"เนื้อไก่ดิบบนเขียงสีแดง",ne:"रातो चपिङ बोर्डमा काँचो कुखुराको मासु",ps:"په سره تخته باندې اومه د چرګ غوښه",sq:"pulë e papjekur / mish i gjallë pule"}},{id:"kd2_spritter_af",word:"spritter stålbordet grundigt af",da:"Tørrer bordet over med desinficerende sprit, så alle bakterier dræbes.",trans:{en:"sanitizes the stainless table thoroughly",de:"desinfiziert den Edelstahltisch gründlich",es:"desinfecta a fondo la mesa de acero",pt:"higieniza bem a bancada de inox",tr:"çelik tezgâhı iyice dezenfekte ediyor",ar:"يُعقّم طاولة الفولاذ بدقة وعناية",fa:"میز استیل را کاملاً ضدعفونی می‌کند",ku:"maseya pola bi باشî dezenfekte dike",ur:"اسٹیل کی میز کو اچھی طرح سینیٹائز کرتا ہے",ru:"тщательно дезинфицирует стальной стол",uk:"ретельно дезінфікує сталевий стіл",zh:"彻底消毒擦拭不锈钢工作台",vi:"khử trùng kỹ bàn inox",th:"เช็ดฆ่าเชื้อโต๊ะสแตนเลสอย่างสะอาดหมดจด",ne:"स्टिलको टेबललाई राम्रोसँग सेनिटाइज गर्छ",ps:"د فولادو مېز په بشپړ غور سره ضدعفوني کوي",sq:"dezinfekton tavolinën e çelikut me alkool"}},{id:"kd2_engangshandsker",word:"blå engangshandsker",da:"Hygiejniske plasthandsker, som smides ud efter én opgave.",trans:{en:"blue disposable gloves",de:"blaue Einweghandschuhe",es:"guantes desechables azules",pt:"luvas descartáveis azuis",tr:"mavi tek kullanımlık eldivenler",ar:"قفازات زرقاء تُستخدم لمرة واحدة",fa:"دستکش‌های یک‌بارمصرف آبی",ku:"lepikên şîn ên yekcarî",ur:"نیلے رنگ کے ایک بار استعمال ہونے والے دستانے",ru:"синие одноразовые перчатки",uk:"сині одноразові рукавички",zh:"蓝色一次性手套",vi:"găng tay dùng một lần màu xanh",th:"ถุงมือยางสีฟ้าแบบใช้แล้วทิ้ง",ne:"नीलो एकपटक प्रयोग गरिने पञ्जा",ps:"شنې یو ځل کارېدونکې دستکشې",sq:"doreza njëpërdorimëshe (për higjienë)"}},{id:"kd2_krydderurter",word:"friske krydderurter",da:"Friske grønne urter som persille, dild, purløg eller basilikum.",trans:{en:"fresh herbs (parsley, dill, chives)",de:"frische Kräuter (Petersilie, Dill, Schnittlauch)",es:"hierbas aromáticas frescas",pt:"ervas frescas (salsa, cebolinha)",tr:"taze yeşillikler /香 otlar (maydanoz, dereotu)",ar:"أعشاب عطرية طازجة (بقدونس، شبت)",fa:"سبزیجات معطر تازه (جعفری، شوید)",ku:"giyayên bîhnxweş ên taze (bexdenûs, pîvaza kesk)",ur:"تازہ ہرا دھنیا اور جڑی بوٹیاں",ru:"свежая зелень (петрушка, укроп)",uk:"свіжа зелень (петрушка, кріп)",zh:"新鲜香草（欧芹、莳萝、香葱）",vi:"rau thơm tươi (mùi tây, thì là)",th:"สมุนไพรสด (พาร์สลีย์, ผักชีฝรั่ง)",ne:"ताजा हरियो धनियाँ र जडीबुटी",ps:"تازه شنه بوټي (دڼیا او نور)",sq:"erëza të freskëta (majdanoz, borzilok)"}}]},{title:"Dialog 3: Samarbejde ved industriovnen og opvasken",context:"Der er travlt før frokost: varme plader skal ud af ovnen, og opvaskemaskinen kører.",lines:[{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Pas på bag dig! Jeg kommer med en meget varm bageplade fra industriovnen."},{speaker:"Kollega",roleClass:"speaker-kollega",text:"Tak fordi du siger til! Jeg træder lige til side, så du kan sætte pladen på bordet."},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Tusind tak. Kan du lige hjælpe mig med at løfte den tunge suppegryde bagefter?"},{speaker:"Kollega",roleClass:"speaker-kollega",text:"Ja, selvfølgelig – vi løfter den sammen i begge håndtag, så vi passer på ryggen."},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"God idé. Bagefter tager jeg opvasken og kører bakkerne gennem opvaskemaskinen."},{speaker:"Kollega",roleClass:"speaker-kollega",text:"Perfekt, så anretter jeg imens de lune boller i kurvene til buffeten."}],difficultWords:[{id:"kd3_pas_paa_bag_dig",word:"pas på bag dig!",da:"Vigtigt sikkerhedsudtryk i køkkenet, når man går bag en kollega med noget varmt eller skarpt.",trans:{en:"watch out behind you! / hot behind!",de:"Vorsicht hinter dir!",es:"¡cuidado detrás de ti!",pt:"cuidado atrás de você!",tr:"arkana dikkat et!",ar:"انتبه خلفك! (احذر وراءك)",fa:"مواظب پشت سرت باش!",ku:"hay ji pişt xwe هەbe!",ur:"اپنے پیچھے دھیان رکھیں!",ru:"осторожно сзади!",uk:"обережно позаду!",zh:"小心身后！（注意后面）",vi:"cẩn thận phía sau bạn!",th:"ระวังข้างหลังด้วยครับ!",ne:"तपाईंको पछाडि होसियार हुनुहोस्!",ps:"شاته مو پام کوئ!",sq:"kujdes prapa teje!"}},{id:"kd3_traeder_til_side",word:"træder lige til side",da:"Flytter sig et skridt til siden, så der er fri passage.",trans:{en:"just steps aside",de:"tritt kurz zur Seite",es:"se aparta a un lado",pt:"dá um passo para o lado",tr:"kenara çekiliyor",ar:"يتنحى جانباً لإفساح الطريق",fa:"کنار می‌رود تا راه باز شود",ku:"dide aliyekî",ur:"ایک طرف ہٹ جاتا ہے",ru:"отходит в сторону",uk:"відходить убік",zh:"让到一旁（闪开让路）",vi:"bước sang một bên nhường đường",th:"หลบไปด้านข้างเพื่อเปิดทางให้",ne:"छेउमा सर्छ (बाटो छोड्छ)",ps:"یوې خواته کېږي (لاره ورکوي)",sq:"lëviz mënjanë (liron rrugën)"}},{id:"kd3_passer_paa_ryggen",word:"så vi passer på ryggen",da:"God arbejdsmiljø-skik: man løfter tunge gryder to personer sammen, så man ikke får ondt i ryggen.",trans:{en:"so we protect our backs (safe lifting)",de:"damit wir unseren Rücken schonen",es:"para cuidar la espalda",pt:"para protegermos as costas",tr:"sırtımızı/belimizi korumak için",ar:"لكي نحمي ظهورنا عند الرفع",fa:"تا مراقب کمرمان باشیم",ku:"da ku em pişta xwe biparêzin",ur:"تاکہ ہماری کمر محفوظ رہے",ru:"чтобы поберечь спину",uk:"щоб поберегти спину",zh:"这样能保护我们的腰背",vi:"để bảo vệ lưng khi bê nặng",th:"เพื่อป้องกันไม่ให้ปวดหลังเวลาออกแรงยก",ne:"ताकि हाम्रो ढाड सुरक्षित रहोस्",ps:"ترڅو خپله ملا خوندي وساتو",sq:"që të ruajmë shpinën nga dëmtimi"}},{id:"kd3_bakkerne",word:"kører bakkerne gennem opvaskemaskinen",da:"Skubber opvaskebakkerne med tallerkener ind i industriopvaskeren og lukker hætten ned.",trans:{en:"runs the racks through the commercial dishwasher",de:"schiebt die Spülkörbe durch die Spülmaschine",es:"pasa las bandejas por el lavavajillas",pt:"passa as gavetas pela máquina de lavar louça",tr:"bulaşık sepetlerini makineden geçiriyor",ar:"يُمرّر صواني الصحون عبر غسالة الصحون",fa:"سبدهای ظرف را داخل ماشین ظرف‌شویی می‌گذارد",ku:"sebetên firaxan di makîneyê re derbas dike",ur:"برتنوں والی ٹرے ڈش واشر سے گزارتا ہے",ru:"пропускает кассеты с посудой через посудомоечную машину",uk:"пропускає касети з посудом через посудомийну машину",zh:"把洗碗篮推进商用洗碗机清洗",vi:"đẩy các khay bát đĩa qua máy rửa bát",th:"เลื่อนแร็คจานเข้าเครื่องล้างจานอุตสาหกรรม",ne:"भाँडाको र्याकलाई डिसवासर मेसिनमा हालेर धुन्छ",ps:"د لوښو ټرې د مینځلو په ماشین کې تېروي",sq:"fut tabakatë e enëve në lavastovilje"}}]},{title:"Dialog 4: Datomærkning og oprydning i kølerummet",context:"Efter frokost skal overskydende råvarer og snittet grønt sættes på køl med korrekt dato.",lines:[{speaker:"Kok",roleClass:"speaker-kok",text:"Sara, vil du hjælpe med at sætte de snittede grøntsager og dressingen ind i kølerummet?"},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Ja, jeg hælder dem over i rene plastbøtter med tætsluttende låg nu."},{speaker:"Kok",roleClass:"speaker-kok",text:"Husk at skrive både indhold og dagens dato på en label og sætte den på hver bøtte."},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Det gør jeg! Skal de nye bøtter stå forrest eller bagerst på hylden i kølerummet?"},{speaker:"Kok",roleClass:"speaker-kok",text:"Sæt altid de nyeste bøtter bagerst, så vi bruger de ældste varer først."},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Modtaget! Jeg tjekker også lige, at termometeret i kølerummet viser under 5 grader."}],difficultWords:[{id:"kd4_taetsluttende_laag",word:"rene plastbøtter med tætsluttende låg",da:"Bøtter af fødevaregodkendt plast med låg, der lukker helt tæt.",trans:{en:"clean plastic containers with tight-fitting lids",de:"saubere Plastikbehälter mit dicht schließendem Deckel",es:"recipientes limpios con tapa hermética",pt:"potes limpos com tampa hermética",tr:"sıkı kapaklı temiz plastik kaplar",ar:"علب بلاستيكية نظيفة بأغطية محكمة الإغلاق",fa:"ظرف‌های پلاستیکی تمیز با درِ کاملاً کیپ",ku:"qutiyên پlastîk ên پaqij bi qapaxên girtî",ur:"مضبوط ڈھکن والے صاف پلاسٹک کے ڈبے",ru:"чистые пластиковые контейнеры с плотной крышкой",uk:"чисті пластикові контейнери зі щільною кришкою",zh:"带密封盖的干净塑料保鲜盒",vi:"hộp nhựa sạch có nắp đậy kín",th:"กล่องพลาสติกสะอาดที่มีฝาปิดมิดชิด",ne:"कसिएको बिर्को भएको सफा प्लास्टिकको बट्टा",ps:"پاک پلاستیکي لوښي چې کلک سرپوښ لري",sq:"kuti plastike të pastra me kapak të sigurt"}},{id:"kd4_aeldste_foerst",word:"bruger de ældste varer først (FIFO)",da:'Fast køkkenregel ("Først ind, først ud"): varer med kortest holdbarhed sættes forrest, så intet går til spilde.',trans:{en:"use the oldest items first (First In, First Out)",de:"die ältesten Waren zuerst verbrauchen (FIFO)",es:"usar primero los productos más antiguos",pt:"usar os produtos mais antigos primeiro",tr:"en eski ürünleri ilk önce kullanmak (ilk giren ilk çıkar)",ar:"استخدام المواد الأقدم أولاً (ما يدخل أولاً يخرج أولاً)",fa:"استفاده از مواد قدیمی‌تر در اولویت اول",ku:"pêşî bikaranîna tiştên kevintir",ur:"پہلے رکھی ہوئی چیزیں پہلے استعمال کرنا",ru:"использовать более старые продукты первыми",uk:"використовувати старіші продукти першими",zh:"先使用较早存放的食材（先进先出原则）",vi:"dùng nguyên liệu cũ trước (nhập trước, xuất trước)",th:"ของที่เก็บไว้ก่อนให้นำมาใช้ก่อน (FIFO)",ne:"पहिले राखिएको सामान पहिले प्रयोग गर्नु",ps:"پخواني توکي لومړی کارول",sq:"përdorni përbërësit më të vjetër fillimisht (FIFO)"}},{id:"kd4_under_5_grader",word:"viser under 5 grader",da:"Lovkrav i Danmark: et kølerum til fødevarer må højst være 5 °C varmt.",trans:{en:"shows below 5 degrees Celsius",de:"zeigt unter 5 Grad an",es:"marca menos de 5 grados",pt:"marca abaixo de 5 graus",tr:"5 derecenin altını gösteriyor",ar:"يُظهر أقل من 5 درجات مئوية",fa:"کمتر از ۵ درجه سانتی‌گراد را نشان می‌دهد",ku:"di bin 5 pileyî de nîşan dide",ur:"پانچ ڈگری سے کم درجہ حرارت دکھاتا ہے",ru:"показывает ниже 5 градусов",uk:"показує нижче 5 градусів",zh:"显示温度低于5摄氏度",vi:"hiển thị dưới 5 độ C",th:"แสดงอุณหภูมิต่ำกว่า 5 องศาเซลเซียس",ne:"५ डिग्रीभन्दा कम तापक्रम देखाउँछ",ps:"تر ۵ درجو کمه تودوخه ښیي",sq:"tregon temperaturë nën 5 gradë Celsius"}}]},{title:"Dialog 5: Ved frokostbuffeten – En gæst spørger om allergener",context:"Køkkenassistenten fylder buffeten op i kantinen, da en gæst stiller et spørgsmål om suppen.",lines:[{speaker:"Gæst",roleClass:"speaker-gaest",text:"Undskyld, suppen dufter virkelig dejligt! Ved du, om der er mælk eller fløde i den?"},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Mange tak! Jeg er ikke helt sikker – lige to minutter, så spørger jeg kokken."},{speaker:"Kok",roleClass:"speaker-kok",text:"Du gør det helt rigtige ved at spørge! Tomatsuppen er lavet helt uden mælk og gluten."},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Tusind tak! Jeg går straks ud til buffeten og giver gæsten besked."},{speaker:"Gæst",roleClass:"speaker-gaest",text:"Hvor er det bare god service – og kommer der også flere af de friske grovboller?"},{speaker:"Køkkenassistent",roleClass:"speaker-assistent",text:"Ja, vi har heldigvis en ny bageplade klar i ovnen – jeg henter et nyt fad med det samme!"}],difficultWords:[{id:"kd5_maelk_eller_floede",word:"om der er mælk eller fløde i (allergener)",da:"Gæster med mælkeallergi eller laktoseintolerans spørger ofte om mælk, fløde, nødder eller gluten.",trans:{en:"whether there is milk or cream in it (allergens)",de:"ob Milch oder Sahne darin ist (Allergene)",es:"si lleva leche o nata (alérgenos)",pt:"se tem leite ou creme de leite (alergênicos)",tr:"içinde süt veya krema olup olmadığı (alerjenler)",ar:"ما إذا كان يحتوي على حليب أو كريمة (مسببات الحساسية)",fa:"این‌که آیا شیر یا خامه داخل آن هست (حساسیت غذایی)",ku:"ka şîr an qeymax تێda هەیە (alerjen)",ur:"کیا اس میں دودھ یا کریم شامل ہے (الرجی)",ru:"есть ли в нём молоко или сливки (аллергены)",uk:"чи є в ньому молоко або вершки (алергени)",zh:"里面是否含有牛奶或奶油（过敏原询问）",vi:"có sữa hay kem tươi trong đó không (chất gây dị ứng)",th:"มีส่วนผสมของนมหรือครีมไหม (สารก่อภูมิแพ้)",ne:"यसमा दूध वा क्रिम छ कि छैन (एलर्जी सम्बन्धी)",ps:"آیا په دې کې شیدې یا قیماق شته (حساسیت)",sq:"nëse ka qumësht ose pana (pyetje për alergjenë)"}},{id:"kd5_spoerger_kokken",word:"jeg spørger lige kokken",da:"Den vigtigste regel ved allergispørgsmål: gæt aldrig selv – spørg altid kokken først!",trans:{en:"I will just ask the chef",de:"ich frage kurz den Koch",es:"voy a preguntarle al cocinero",pt:"vou perguntar ao chef",tr:"hemen aşçıya (şefe) sorayım",ar:"سأسأل الطاهي (الشيف) فوراً",fa:"الان از سرآشپز می‌پرسم",ku:"ez ê niha ji aşpêj bipirsim",ur:"میں ابھی شیف سے پوچھتا ہوں",ru:"я сейчас спрошу у повара",uk:"я зараз запитаю у кухаря",zh:"我这就去问一下主厨",vi:"tôi sẽ hỏi bếp trưởng ngay",th:"เดี๋ยวผมไปถามเชฟให้สักครู่นะครับ",ne:"म एकैछिनमा मुख्य कुकलाई सोध्छु",ps:"زه به اوس له اشپز څخه وپوښتم",sq:"po shkoj të pyes kryekuzhinierin menjëherë"}},{id:"kd5_uden_gluten",word:"helt uden mælk og gluten",da:"Fri for både mælkeprodukter og hvedemel/gluten.",trans:{en:"completely dairy-free and gluten-free",de:"komplett laktosefrei (ohne Milch) und glutenfrei",es:"totalmente sin leche y sin gluten",pt:"totalmente sem leite e sem glúten",tr:"tamamen sütsüz ve glütensiz",ar:"خالٍ تماماً من الحليب والغلوتين",fa:"کاملاً بدون شیر و بدون گلوتن",ku:"bi temamî bê şîr û bê glûten",ur:"دودھ اور گلوٹین سے بالکل پاک",ru:"полностью без молока и глютена",uk:"повністю без молока та глютену",zh:"完全不含乳制品和麸质（无麸质）",vi:"hoàn toàn không chứa sữa và gluten",th:"ปราศจากนมและกลูเตน 100%",ne:"दूध र ग्लुटेन बिल्कुलै नभएको",ps:"په بشپړ ډول بې له شیدو او ګلوټین څخه",sq:"plotësisht pa qumësht dhe pa gluten"}}]}],Vt="koekken_dialog_scores_v1";let Et={};try{Et=JSON.parse(localStorage.getItem(Vt)||"{}")||{}}catch{Et={}}const Ot={};function Ct(n){return Ot[n]||(Ot[n]=new Set),Ot[n]}function Wt(n){const b=Ct(n).size;return Math.max(20,100-b*10)}function mr(){let n=0;for(let b=0;b<wt.length;b++)n+=Et[b]!==void 0?Et[b]:100;return n}let kt=0;const $t=document.createElement("div");$t.className="kk-dialog-card";function St(){$t.innerHTML="";const n=wt[kt],b=n.lines.length;let I=new Array(b).fill(null);const ve=Dt(n.lines.map((o,l)=>({...o,origIdx:l})));if(ve.every((o,l)=>o.origIdx===l)&&ve.length>1){const o=ve[0];ve[0]=ve[1],ve[1]=o}const Y=document.createElement("div");Y.style.cssText="display:flex; gap:0.5rem; flex-wrap:wrap; justify-content:center; margin-bottom:1.2rem;",wt.forEach((o,l)=>{const h=document.createElement("button");h.type="button";const d=Et[l],W=d!==void 0?` • 🏆 ${d}p`:"";h.style.cssText=`padding:0.45rem 0.95rem; border-radius:20px; font-weight:800; font-size:0.85rem; cursor:pointer; border:1.5px solid ${l===kt?"#4ade80":"#475569"}; background:${l===kt?"#16a34a":"#1e293b"}; color:white;`,h.textContent=`💬 Dialog ${l+1}${W}`,h.onclick=()=>{kt=l,St()},Y.appendChild(h)}),$t.appendChild(Y);const ye=document.createElement("div");ye.style.cssText="background:linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.95)); border:1.5px solid rgba(245,158,11,0.45); border-radius:16px; padding:0.9rem 1.2rem; margin-bottom:1.3rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.8rem;";function je(){const o=Wt(kt),l=Ct(kt).size,h=o>=90?"🥇 Guld-kurs":o>=70?"🥈 Sølv-kurs":"🥉 Bronze-kurs";ye.innerHTML=`
                <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;">
                    <span style="background:rgba(245,158,11,0.2); color:#fbbf24; border:1px solid #f59e0b; padding:0.35rem 0.85rem; border-radius:20px; font-weight:800; font-size:0.9rem;">
                        🏆 Selvstændigheds-point i denne dialog: <strong style="font-size:1.05rem; color:white;">${o} / 100</strong> (${h})
                    </span>
                    <span style="color:#94a3b8; font-size:0.84rem;">
                        💡 Åbnede hjælpeord i ordlisten nedenunder: <strong>${l}</strong> (-${l*10} p)
                    </span>
                </div>
                <div style="background:rgba(34,197,94,0.15); color:#4ade80; border:1px solid rgba(34,197,94,0.35); padding:0.3rem 0.8rem; border-radius:12px; font-weight:800; font-size:0.82rem;">
                    ⭐ Samlet score (5 dialoger): ${mr()} / 500 p
                </div>
            `}je(),$t.appendChild(ye);const ge=document.createElement("div");ge.style.cssText="margin-bottom:1.4rem;",ge.innerHTML=`
            <div style="display:inline-block; background:rgba(34,197,94,0.18); color:#4ade80; border:1px solid #16a34a; padding:0.3rem 0.85rem; border-radius:20px; font-size:0.82rem; font-weight:800; margin-bottom:0.5rem;">
                💬 Mundtlig køkkendialog i rigtig rækkefølge (${kt+1} / ${wt.length})
            </div>
            <h2 style="margin:0 0 0.4rem; font-size:1.5rem; color:white;">${n.title}</h2>
            <p style="margin:0; color:#94a3b8; font-size:0.98rem;">
                <strong>Situation:</strong> ${n.context}<br>
                <em>Replikkerne herunder er kommet i tilfældig rækkefølge. Klik på replikkerne i den rigtige rækkefølge (1 til ${b}), så samtalen giver mening!</em>
            </p>
        `,$t.appendChild(ge);const r=document.createElement("div");r.style.marginBottom="1.5rem";const i=document.createElement("div");i.style.cssText="font-weight:800; font-size:0.95rem; color:#cbd5e1; margin-bottom:0.6rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;",i.innerHTML=`
            <span>🔀 Replikker i tilfældig rækkefølge (klik for at placere i næste ledige felt):</span>
            <button id="kk-dlg-reset" style="background:#334155; color:white; border:none; padding:0.4rem 0.9rem; border-radius:8px; font-weight:700; cursor:pointer;">🔄 Nulstil dialog</button>
        `;const M=document.createElement("div"),J=document.createElement("div");J.style.cssText="margin-top:1.2rem; text-align:center; min-height:56px;";function L(o=!1){r.innerHTML="",I.forEach((l,h)=>{const d=document.createElement("div");let W="";o&&l&&(W=l.origIdx===h?"correct-slot":"wrong-slot"),d.className=`kk-dialog-slot ${l?"filled":""} ${W}`,l?(d.innerHTML=`
                        <div style="display:flex; align-items:center; gap:0.6rem; flex:1;">
                            <span style="background:#0f172a; color:#4ade80; font-weight:800; width:28px; height:28px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${h+1}</span>
                            <span class="kk-speaker-tag ${l.roleClass}">${l.speaker}</span>
                            <span style="color:#f8fafc; font-weight:600; font-size:0.96rem;">"${l.text}"</span>
                        </div>
                        <div style="display:flex; align-items:center; gap:0.45rem;">
                            <button type="button" class="kk-slot-listen" style="background:#334155; color:white; border:none; padding:0.35rem 0.6rem; border-radius:8px; cursor:pointer;" title="Lyt til replik">🔊</button>
                            <span style="color:#94a3b8; font-size:0.85rem; padding:0 0.3rem;" title="Fjern replik">✕</span>
                        </div>
                    `,d.querySelector(".kk-slot-listen").onclick=v=>{v.stopPropagation(),j(l.text)},d.onclick=()=>{I[h]=null,J.innerHTML="",L(!1)}):d.innerHTML=`
                        <div style="display:flex; align-items:center; gap:0.6rem; color:#64748b; font-weight:700;">
                            <span style="background:#1e293b; color:#64748b; width:28px; height:28px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center;">${h+1}</span>
                            <span>Klik på replik nr. ${h+1} herunder...</span>
                        </div>
                    `,r.appendChild(d)}),M.innerHTML="",ve.forEach(l=>{const h=I.some(W=>W&&W.origIdx===l.origIdx),d=document.createElement("div");d.className=`kk-dialog-line-btn ${h?"placed":""}`,d.innerHTML=`
                    <div style="flex:1;">
                        <span class="kk-speaker-tag ${l.roleClass}">${l.speaker}</span>
                        <span>"${l.text}"</span>
                    </div>
                    <button type="button" class="kk-bank-listen" style="background:#0f172a; color:#4ade80; border:1px solid #16a34a; padding:0.35rem 0.7rem; border-radius:8px; font-weight:700; cursor:pointer; flex-shrink:0;">🔊 Lyt</button>
                `,d.querySelector(".kk-bank-listen").onclick=W=>{W.stopPropagation(),j(l.text)},d.onclick=()=>{const W=I.indexOf(null);if(W!==-1){I[W]=l;const v=!I.includes(null);if(L(v),v)if(I.every((Z,U)=>Z.origIdx===U)){const Z=Wt(kt),U=Ct(kt).size;Et[kt]=Math.max(Et[kt]||0,Z);try{localStorage.setItem(Vt,JSON.stringify(Et))}catch{}je();const z=Z>=90?"🥇 GULD-MEDALJE (Klaret næsten helt uden ordhjælp!)":Z>=70?"🥈 SØLV-MEDALJE (Flot klaret med lidt ordhjælp!)":"🥉 BRONZE-MEDALJE (Godt gennemført!)";J.innerHTML=`
                                    <div style="background:rgba(34,197,94,0.18); border:1.5px solid #22c55e; color:#4ade80; padding:1.15rem; border-radius:16px; font-weight:800; font-size:1.08rem; margin-bottom:0.9rem;">
                                        🎉 Perfekt! Du har sat hele den mundtlige køkkendialog i den rigtige rækkefølge!<br>
                                        <span style="display:inline-block; margin-top:0.45rem; background:rgba(15,23,42,0.85); color:#fbbf24; border:1px solid #f59e0b; padding:0.35rem 0.9rem; border-radius:20px; font-size:0.95rem;">
                                            🏆 Din score: ${Z} / 100 point (${U} hjælpeord åbnet) • ${z}
                                        </span>
                                    </div>
                                    <div style="display:flex; justify-content:center; gap:0.8rem; flex-wrap:wrap;">
                                        <button id="kk-play-full-dlg" style="background:#2563eb; color:white; border:none; padding:0.75rem 1.3rem; border-radius:12px; font-weight:800; cursor:pointer;">🔊 Afspil hele dialogen</button>
                                        ${U>0?'<button id="kk-retry-100" style="background:#f59e0b; color:#0f172a; border:none; padding:0.75rem 1.3rem; border-radius:12px; font-weight:800; cursor:pointer;">🔄 Prøv igen uden ordhjælp (100 p)</button>':""}
                                        <button id="kk-next-dlg" style="background:#22c55e; color:#0f172a; border:none; padding:0.75rem 1.3rem; border-radius:12px; font-weight:800; cursor:pointer;">
                                            ${kt<wt.length-1?"Næste dialog ➔":"Prøv dialog 1 igen 🔄"}
                                        </button>
                                    </div>
                                `,J.querySelector("#kk-play-full-dlg").onclick=()=>{const we=n.lines.map($e=>$e.text).join(" ");j(we)};const ze=J.querySelector("#kk-retry-100");ze&&(ze.onclick=()=>{Ot[kt]=new Set,St()}),J.querySelector("#kk-next-dlg").onclick=()=>{kt=(kt+1)%wt.length,St()}}else J.innerHTML=`
                                    <div style="background:rgba(239,68,68,0.18); border:1.5px solid #ef4444; color:#f87171; padding:0.9rem; border-radius:12px; font-weight:700;">
                                        ⚠️ Nogle af replikkerne (markeret med rød kant) står ikke på den rigtige plads i samtalen. Klik på de røde felter for at tage dem ud og bytte rundt!
                                    </div>
                                `}},M.appendChild(d)})}i.querySelector("#kk-dlg-reset").onclick=()=>{I=new Array(b).fill(null),J.innerHTML="",L(!1)};const le=document.createElement("div");le.style.cssText="margin-top:1.8rem; background:rgba(15,23,42,0.85); border:1.5px solid rgba(34,197,94,0.35); border-radius:18px; padding:1.3rem;";let E=Te();function t(){const o=Ct(kt),l=n.difficultWords||[];le.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.8rem; margin-bottom:1rem; padding-bottom:0.8rem; border-bottom:1px solid rgba(255,255,255,0.08);">
                    <div>
                        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                            <h3 style="margin:0; font-size:1.15rem; color:#4ade80;">💡 Valgfri ordliste – Hjælp til svære udtryk i køkkendialogen</h3>
                            <span style="background:rgba(245,158,11,0.18); color:#fbbf24; border:1px solid rgba(245,158,11,0.4); padding:0.2rem 0.65rem; border-radius:12px; font-size:0.78rem; font-weight:800;">
                                Jo færre ord du åbner, jo flere point får du! (-10 point pr. ord)
                            </span>
                        </div>
                        <p style="margin:0.3rem 0 0; color:#94a3b8; font-size:0.88rem;">
                            Prøv først at forstå samtalen ud fra sammenhængen. Klik kun på de ord, du har brug for hjælp til.
                        </p>
                    </div>
                    <div style="display:flex; align-items:center; gap:0.45rem;">
                        <span style="font-size:0.82rem; font-weight:700; color:#cbd5e1;">🌍 Oversæt til:</span>
                        <select id="kk-dlg-glossary-lang" style="background:#1e293b; color:white; border:1px solid #22c55e; border-radius:8px; padding:0.3rem 0.6rem; font-size:0.82rem; font-weight:700; cursor:pointer;">
                            ${ne.map(d=>`<option value="${d.code}" ${d.code===E?"selected":""}>${d.label}</option>`).join("")}
                        </select>
                    </div>
                </div>
                <div id="kk-dlg-glossary-grid" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:0.75rem;"></div>
            `,le.querySelector("#kk-dlg-glossary-lang").onchange=d=>{E=d.target.value,qe(E),t()};const h=le.querySelector("#kk-dlg-glossary-grid");l.forEach(d=>{const W=o.has(d.id),v=document.createElement("div");if(v.style.cssText=`background:${W?"#1e293b":"rgba(30,41,59,0.55)"}; border:1.5px ${W?"solid #22c55e":"dashed #475569"}; border-radius:12px; padding:0.85rem 1rem; display:flex; flex-direction:column; justify-content:space-between; gap:0.5rem;`,!W)v.style.cursor="pointer",v.innerHTML=`
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                            <span style="font-weight:800; color:#f8fafc; font-size:0.98rem;">🔹 "${d.word}"</span>
                            <button type="button" class="kk-gl-listen" style="background:#0f172a; color:#4ade80; border:1px solid #334155; padding:0.25rem 0.5rem; border-radius:6px; cursor:pointer; font-size:0.8rem;" title="Lyt til udtrykket (gratis)">🔊</button>
                        </div>
                        <div style="background:rgba(245,158,11,0.12); border:1px solid rgba(245,158,11,0.35); color:#fbbf24; border-radius:8px; padding:0.45rem 0.65rem; font-size:0.8rem; font-weight:700; text-align:center;">
                            🔒 Klik for at se oversættelse & forklaring (-10 point)
                        </div>
                    `,v.querySelector(".kk-gl-listen").onclick=me=>{me.stopPropagation(),j(d.word)},v.onclick=()=>{o.add(d.id),j(d.word),je(),t()};else{const me=d.trans&&(d.trans[E]||d.trans.en)||d.word;v.innerHTML=`
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                            <span style="font-weight:800; color:#4ade80; font-size:1rem;">🔓 "${d.word}"</span>
                            <button type="button" class="kk-gl-listen" style="background:#2563eb; color:white; border:none; padding:0.25rem 0.6rem; border-radius:6px; cursor:pointer; font-size:0.8rem; font-weight:700;">🔊 Lyt</button>
                        </div>
                        <div style="background:rgba(34,197,94,0.14); border-left:3px solid #22c55e; padding:0.45rem 0.65rem; border-radius:6px; color:white; font-weight:800; font-size:0.95rem;">
                            🌍 ${me}
                        </div>
                        <div style="font-size:0.84rem; color:#cbd5e1; line-height:1.4;">
                            📖 <strong>Dansk:</strong> ${d.da}
                        </div>
                    `,v.querySelector(".kk-gl-listen").onclick=Z=>{Z.stopPropagation(),j(d.word)}}h.appendChild(v)})}t(),L(!1),$t.appendChild(r),$t.appendChild(i),$t.appendChild(M),$t.appendChild(J),$t.appendChild(le)}St(),Ne.appendChild($t),Je.appendChild(Ne);const It=document.createElement("div");It.className=`kk-panel ${pe==="tab_udtale"?"active":""}`,It.dataset.panel="tab_udtale";const Zt={ny_info:{label:"🟢 Ny information",short:"Ny info",color:"#4ade80",borderColor:"#22c55e",bg:"rgba(34, 197, 94, 0.16)",desc:"Vigtige navneord og kerneord, som giver ny viden (f.eks. kokken, gulerødder, bageplade, kølerummet)."},tal:{label:"🔢 Tal",short:"Tal",color:"#fbbf24",borderColor:"#f59e0b",bg:"rgba(245, 158, 11, 0.16)",desc:"Antal, kilo, minutter og grader (f.eks. én, to, fire, fem)."},beskrivende:{label:"🟠 Beskrivende ord",short:"Beskrivende ord",color:"#fb923c",borderColor:"#f97316",bg:"rgba(249, 115, 22, 0.16)",desc:"Adjektiver og mådes-/holdningsadverbier (f.eks. varm, tunge, friske, grundigt, heldigvis)."},raekkefoelge:{label:"🔵 Rækkefølgeord",short:"Rækkefølgeord",color:"#38bdf8",borderColor:"#0284c7",bg:"rgba(56, 189, 248, 0.16)",desc:"Ord der styrer rækkefølgen i arbejdet (f.eks. først, bagefter, til sidst)."}},Jt=[{id:"ksp_1",category:"🗣️ Til en gæst ved buffeten (Allergi)",situation:"En gæst i kantinen spørger dig, om der er mælk eller nødder i dagens suppe.",speakerLabel:"En gæst siger:",speakerQuote:"Undskyld, jeg tåler ikke mælk. Ved du, om der er fløde i tomatsuppen?",correctText:"Lige to minutter – jeg spørger lige kokken.",options:["Lige to minutter – jeg spørger lige kokken.","Opvaskemaskinen er desværre gået i stykker i dag.","Jeg har allerede skrællet fem kilo kartofler."],tokens:[{word:"Lige"},{word:"to",stress:"tal",altMatch:["2","to"]},{word:"minutter",stress:"ny_info"},{word:"–"},{word:"jeg"},{word:"spørger",stress:"ny_info"},{word:"lige"},{word:"kokken.",stress:"ny_info"}],whyTip:"Ved spørgsmål om allergi må man aldrig gætte! Køkkenchefen bliver tryg ved dig, når du altid spørger kokken først.",translations:{en:"Just two minutes – I will just ask the chef.",de:"Nur zwei Minuten – ich frage kurz den Koch.",es:"Solo dos minutos – voy a preguntarle al cocinero.",pt:"Só dois minutos – vou perguntar ao chef.",tr:"Sadece iki dakika – hemen aşçıya soruyorum.",ar:"دقيقتين فقط – سأسأل الطاهي (الشيف) حالاً.",fa:"فقط دو دقیقه – الان از سرآشپز می‌پرسم.",ku:"Tenê du deqe – ez ê niha ji aşpêj bipirsim.",ur:"بس دو منٹ – میں ابھی شیف سے پوچھتا ہوں۔",ru:"Буквально две минуты – я сейчас спрошу у повара.",uk:"Буквально дві хвилини – я зараз запитаю у кухаря.",zh:"请等两分钟 - 我这就去问一下主厨。",vi:"Chỉ hai phút thôi – tôi sẽ hỏi bếp trưởng ngay.",th:"รอสักสองนาทีนะครับ – เดี๋ยวผมไปถามเชฟให้ครับ",ne:"खाली दुई मिनेट – म मुख्य कुकलाई सोध्छु।",ps:"یوازې دوه دقیقې – زه به اوس له اشپز څخه وپوښتم.",sq:"Vetëm dy minuta – po pyes shefin e kuzhinës menjëherë."}},{id:"ksp_2",category:"🗣️ Til en gæst ved buffeten (Opfyldning)",situation:"Fadet med salat på frokostbuffeten er næsten tomt.",speakerLabel:"En gæst siger:",speakerQuote:"Undskyld, kommer der mere af den gode kålsalat på buffeten?",correctText:"Ja, jeg henter hurtigt et nyt fad i køkkenet.",options:["Ja, jeg henter hurtigt et nyt fad i køkkenet.","Nej, skærebrættet ligger ude i opvasken.","Jeg vasker mine hænder med koldt vand."],tokens:[{word:"Ja,"},{word:"jeg"},{word:"henter"},{word:"hurtigt",stress:"beskrivende"},{word:"et"},{word:"nyt",stress:"beskrivende"},{word:"fad",stress:"ny_info"},{word:"i"},{word:"køkkenet.",stress:"ny_info"}],whyTip:"Venligt og effektivt svar til gæsterne i kantinen.",translations:{en:"Yes, I will quickly fetch a new platter from the kitchen.",de:"Ja, ich hole schnell eine neue Platte aus der Küche.",es:"Sí, traigo rápidamente una bandeja nueva de la cocina.",pt:"Sim, vou buscar rapidamente uma travessa nova na cozinha.",tr:"Evet, mutfaktan hızlıca yeni bir servis tabağı getiriyorum.",ar:"نعم، سأحضر بسرعة طبق تقديم جديد من المطبخ.",fa:"بله، سریع یک دیس جدید از آشپزخانه می‌آورم.",ku:"Erê, ez ê bi lez sîniyeke nû ji metbexê bînim.",ur:"جی ہاں، میں جلدی سے کچن سے نئی ڈش لے کر آتا ہوں۔",ru:"Да, я быстро принесу новое блюдо из кухни.",uk:"Так, я швидко принесу нове блюдо з кухні.",zh:"有的，我马上从厨房拿一盘新的出来。",vi:"Vâng, tôi sẽ nhanh chóng lấy một khay mới từ trong bếp ra.",th:"มีครับ เดี๋ยวผมรีบไปหยิบถาดใหม่จากในครัวมาให้ครับ",ne:"हजुर, म भान्साबाट छिट्टै नयाँ किस्ती (ट्रे) ल्याउँछु।",ps:"هو، زه به ژر له پخلنځي څخه نوی غوری راوړم.",sq:"Po, po shkoj të marr shpejt një pjatancë të re nga kuzhina."}},{id:"ksp_3",category:"🤝 Til kokken (fra Historie 1)",situation:"Kokken beder dig gå i gang med grøntsagerne til dagens suppe.",speakerLabel:"Kokken siger:",speakerQuote:"Sara, starter du med gulerødderne og kartoflerne til suppen nu?",correctText:"Modtaget – først skræller jeg fem kilo gulerødder.",options:["Modtaget – først skræller jeg fem kilo gulerødder.","Industriovnen er allerede slukket for i dag.","Gæsterne spiser frokost klokken tolv."],tokens:[{word:"Modtaget",stress:"ny_info"},{word:"–"},{word:"først",stress:"raekkefoelge"},{word:"skræller"},{word:"jeg"},{word:"fem",stress:"tal",altMatch:["5","fem"]},{word:"kilo"},{word:"gulerødder.",stress:"ny_info"}],whyTip:"Kort og klar bekræftelse med rækkefølgeord (først), tal (fem) og ny info (gulerødder).",translations:{en:"Understood – first I will peel five kilos of carrots.",de:"Verstanden – zuerst schäle ich fünf Kilo Karotten.",es:"Recibido – primero pelo cinco kilos de zanahorias.",pt:"Entendido – primeiro vou descascar cinco quilos de cenouras.",tr:"Anlaşıldı – önce beş kilo havuç soyuyorum.",ar:"عُلِم – أولاً سأقشّر خمسة كيلوغرامات من الجزر.",fa:"چشم (دریافت شد) – اول پنج کیلو هویج پوست می‌کنم.",ku:"Fêhm kir – pêşî ez پênc kîlo gêzeran diqelînim.",ur:"سمجھ گیا – سب سے پہلے میں پانچ کلو گاجریں چھیلتا ہوں۔",ru:"Принято – сначала я почищу пять килограммов моркови.",uk:"Прийнято – спочатку я почищу п’ять кілограмів моркви.",zh:"收到 - 我先削五公斤胡萝卜。",vi:"Đã rõ – trước tiên tôi sẽ gọt năm cân cà rốt.",th:"รับทราบครับ – อย่างแรกผมจะปอกแครอทห้ากิโลกรัมก่อน",ne:"बुझें – पहिले म पाँच किलो गाजर ताछ्छु।",ps:"پوه شوم – لومړی زه پنځه کیلو ګازرې سپینوم.",sq:"Në rregull – fillimisht po qëroj pesë kilogramë karota."}},{id:"ksp_4",category:"⚠️ Sikkerhed i køkkenet (fra Historie 2)",situation:"Du tager en rygende varm bageplade ud af industriovnen, og en kollega står lige bag dig.",speakerLabel:"Situation ved ovnen:",speakerQuote:"Du står med en 200 grader varm plade og skal forbi din kollega.",correctText:"Pas på – jeg kommer med en varm bageplade!",options:["Pas på – jeg kommer med en varm bageplade!","Mælken står inde på hylden i kølerummet.","Jeg har taget et rent forklæde på i morges."],tokens:[{word:"Pas",stress:"ny_info"},{word:"på",stress:"ny_info"},{word:"–"},{word:"jeg"},{word:"kommer"},{word:"med"},{word:"en"},{word:"varm",stress:"beskrivende"},{word:"bageplade!",stress:"ny_info"}],whyTip:'Sikkerhedsfraser som "Pas på – varm plade!" eller "Pas på – skarp kniv!" forhindrer ulykker i et travlt køkken.',translations:{en:"Watch out – I am coming through with a hot baking tray!",de:"Vorsicht – ich komme mit einem heißen Backblech!",es:"¡Cuidado, voy con una bandeja de horno caliente!",pt:"Cuidado – estou passando com uma assadeira quente!",tr:"Dikkat et – sıcak fırın tepsisiyle geliyorum!",ar:"انتبه – أنا قادم بصينية فرن ساخنة!",fa:"مواظب باش – دارم با یک سینی فر داغ می‌آیم!",ku:"Hay jê هەbe – ez bi sîniyeke firinê ya germ têm!",ur:"دھیان سے – میں اوون کی گرم ٹرے لے کر آ رہا ہوں!",ru:"Осторожно – я иду с горячим противнем!",uk:"Обережно – я йду з гарячим деком!",zh:"小心 - 我端着烫烤盘过来了！",vi:"Cẩn thận nhé – tôi đang bưng khay nướng rất nóng!",th:"ระวังนะครับ – ผมกำลังถือถาดอบร้อนๆ มาครับ!",ne:"होसियार – म तातो बेकिङ ट्रे लिएर आउँदैछु!",ps:"پام کوئ – زه له تود پتنوس (ټرې) سره راځم!",sq:"Kujdes – po vij me një tavë të nxehtë!"}},{id:"ksp_5",category:"🤝 Til en kollega (Bed om hjælp)",situation:"Suppegryden med 20 liter suppe er alt for tung til at løfte alene.",speakerLabel:"Situation ved komfuret:",speakerQuote:"Du skal have den store gryde over på bordet uden at skade ryggen.",correctText:"Undskyld, kan du lige hjælpe mig med den tunge gryde?",options:["Undskyld, kan du lige hjælpe mig med den tunge gryde?","Jeg har sat datomærkning på alle bøtterne.","Kokkekniven hænger oppe på magnetlisten."],tokens:[{word:"Undskyld,"},{word:"kan"},{word:"du"},{word:"lige"},{word:"hjælpe",stress:"ny_info"},{word:"mig"},{word:"med"},{word:"den"},{word:"tunge",stress:"beskrivende"},{word:"gryde?",stress:"ny_info"}],whyTip:"Løft aldrig en tung gryde alene – spørg altid en kollega om hjælp!",translations:{en:"Excuse me, can you just help me with the heavy pot?",de:"Entschuldigung, kannst du mir kurz mit dem schweren Topf helfen?",es:"Disculpa, ¿puedes ayudarme un momento con la olla pesada?",pt:"Com licença, pode me ajudar aqui com a panela pesada?",tr:"Affedersin, şu ağır tencere için bana biraz yardım edebilir misin?",ar:"عفواً، هل يمكنك مساعدتي في حمل هذا القدر الثقيل؟",fa:"ببخشید، می‌توانی برای بلند کردن این دیگ سنگین به من کمک کنی؟",ku:"Bibore, tu dikarî ji bo vê beroşa گران alîkariya min bikî?",ur:"معاف کیجیے، کیا آپ اس بھاری پتیلے کو اٹھانے میں میری مدد کر سکتے ہیں؟",ru:"Извини, поможешь мне с этой тяжёлой кастрюлей?",uk:"Вибач, допоможеш мені з цією важкою каструлею?",zh:"打扰一下，你能帮我一起端这口重汤锅吗？",vi:"Xin lỗi, bạn có thể giúp tôi bê nồi súp nặng này một chút được không?",th:"ขอโทษนะครับ ช่วยผมยกหม้อใบหนักนี้หน่อยได้ไหมครับ?",ne:"माफ गर्नुहोस्, के तपाईं मलाई यो गह्रौं भाँडो उचाल्न मद्दत गर्न सक्नुहुन्छ?",ps:"بښنه غواړم، آیا کولی شئ د دې درانه دیګ په پورته کولو کې راسره مرسته وکړئ؟",sq:"Më falni, a mund të më ndihmoni të ngre këtë tenxhere të rëndë?"}},{id:"ksp_6",category:"🤝 Til en kollega (Maskiner i køkkenet)",situation:"Det er din første uge, og du skal tænde den store røremaskine eller industriopvasker.",speakerLabel:"Situation i køkkenet:",speakerQuote:"Du vil være helt sikker på, hvordan røremaskinen startes sikkert.",correctText:"Vil du lige vise mig røremaskinen én gang?",options:["Vil du lige vise mig røremaskinen én gang?","Salaten står allerede ude på buffeten.","Affaldsspanden er tømt og har fået ny pose."],tokens:[{word:"Vil"},{word:"du"},{word:"lige"},{word:"vise",stress:"ny_info"},{word:"mig"},{word:"røremaskinen",stress:"ny_info"},{word:"én",stress:"tal",altMatch:["1","en","én","et"]},{word:"gang?"}],whyTip:"Chefen sætter stor pris på, at du beder om at få vist maskinerne én gang frem for at gætte.",translations:{en:"Will you just show me the stand mixer once?",de:"Würdest du mir die Rührmaschine einmal kurz zeigen?",es:"¿Me enseñas cómo funciona la amasadora una vez?",pt:"Você pode me mostrar a batedeira industrial uma vez?",tr:"Bana karıştırma makinesini bir kez gösterir misin?",ar:"هل يمكنك أن تريني كيفية تشغيل العجّانة مرة واحدة؟",fa:"می‌شود کار با همزن صنعتی را یک بار به من نشان بدهی؟",ku:"Tu dikarî makîneya têkelkirinê carekê nîşanî min bidî?",ur:"کیا آپ مجھے ایک بار مکسنگ مشین چلا کر دکھا دیں گے؟",ru:"Покажешь мне тестомес один раз?",uk:"Покажеш мені тістоміс один раз?",zh:"你能给我演示一遍这台搅拌机怎么用吗？",vi:"Bạn có thể chỉ cho tôi cách dùng máy trộn một lần được không?",th:"ช่วยสอนวิธีใช้เครื่องผสมอาหารให้ผมดูสักครั้งได้ไหมครับ?",ne:"के तपाईं मलाई यो मिक्सर मेसिन एक पटक चलाएर देखाउन सक्नुहुन्छ?",ps:"آیا کولی شئ ماته یو ځل د اوړو ماشین وښایاست؟",sq:"A mund të ma tregoni një herë si përdoret mikseri industrial?"}},{id:"ksp_7",category:"🤝 Til kokken (Hygiejne – fra Historie 3)",situation:"Kokken spørger, om stålbordet snart er klar til at anrette på.",speakerLabel:"Kokken spørger:",speakerQuote:"Er du snart færdig ved stålbordet, så vi kan anrette fadene?",correctText:"Ja, først vasker jeg skærebrættet, og bagefter spritter jeg bordet af.",options:["Ja, først vasker jeg skærebrættet, og bagefter spritter jeg bordet af.","Nej, jeg har glemt mit forklæde derhjemme.","Kølerummet er femten grader varmt."],tokens:[{word:"Ja,"},{word:"først",stress:"raekkefoelge"},{word:"vasker"},{word:"jeg"},{word:"skærebrættet,",stress:"ny_info"},{word:"og"},{word:"bagefter",stress:"raekkefoelge"},{word:"spritter",stress:"ny_info"},{word:"jeg"},{word:"bordet",stress:"ny_info"},{word:"af."}],whyTip:"Viser at du har helt styr på rækkefølgen i god køkkenhygiejne.",translations:{en:"Yes, first I will wash the cutting board, and afterwards I will sanitize the table.",de:"Ja, zuerst wasche ich das Schneidebrett ab, und danach desinfiziere ich den Tisch.",es:"Sí, primero lavo la tabla de cortar y después desinfecto la mesa.",pt:"Sim, primeiro lavo a tábua de corte e depois higienizo a bancada.",tr:"Evet, önce kesme tahtasını yıkıyorum, sonra da masayı dezenfekte edeceğim.",ar:"نعم، أولاً أغسل لوح التقطيع، وبعد ذلك أعقّم الطاولة.",fa:"بله، اول تخته برش را می‌شویم و بعد میز را ضدعفونی می‌کنم.",ku:"Erê, pêşî ez texteyê hûrkirinê dişom, û paşê ez maseyê dezenfekte dikim.",ur:"جی ہاں، پہلے میں چاپنگ بورڈ دھوتا ہوں، اور اس کے بعد میز کو سینیٹائز کروں گا۔",ru:"Да, сначала я помою разделочную доску, а потом продезинфицирую стол.",uk:"Так, спочатку я помию обробну дошку, а потім продезінфікую стіл.",zh:"好的，我先把砧板洗干净，接着把工作台消毒擦拭一遍。",vi:"Vâng, trước tiên tôi rửa thớt, và sau đó tôi sẽ khử trùng mặt bàn.",th:"ครับ อย่างแรกผมจะล้างเขียงก่อน และหลังจากนั้นจะเช็ดฆ่าเชื้อโต๊ะครับ",ne:"हजुर, पहिले म चपिङ बोर्ड धुन्छु, र त्यसपछि टेबल सेनिटाइज गर्छु।",ps:"هو، لومړی زه د پرې کولو تخته مینځم، او وروسته مېز ضدعفوني کوم.",sq:"Po, fillimisht laj dërrasën e prerjes dhe më pas dezinfektoj tavolinën."}},{id:"ksp_8",category:"🤝 Til kokken (Råvarer i kølerummet)",situation:"Du er inde i kølerummet og opdager, at der næsten ikke er flere tomater tilbage.",speakerLabel:"Kokken spørger:",speakerQuote:"Har vi alle råvarer til salaten inde i kølerummet?",correctText:"Vi mangler friske tomater inde i kølerummet.",options:["Vi mangler friske tomater inde i kølerummet.","Grovbollerne står inde i opvaskemaskinen.","Jeg snitter kartoflerne med en sløv ske."],tokens:[{word:"Vi"},{word:"mangler",stress:"ny_info"},{word:"friske",stress:"beskrivende"},{word:"tomater",stress:"ny_info"},{word:"inde"},{word:"i"},{word:"kølerummet.",stress:"ny_info"}],whyTip:"At give besked i god tid, når en råvare er ved at slippe op, er guld værd for kokken.",translations:{en:"We are out of / missing fresh tomatoes in the cold room.",de:"Uns fehlen frische Tomaten im Kühlraum.",es:"Nos faltan tomates frescos en la cámara frigorífica.",pt:"Estamos sem tomates frescos na câmara fria.",tr:"Soğuk hava deposunda taze domatesimiz kalmamış (eksik).",ar:"ينقصنا طماطم طازجة داخل غرفة التبريد.",fa:"داخل سردخانه گوجه‌فرنگی تازه کم داریم.",ku:"Di odeya sarincê de bacanên sor ên taze kêm in.",ur:"کولڈ روم میں تازہ ٹماٹر کم ہیں (ختم ہو رہے ہیں)۔",ru:"У нас не хватает свежих помидоров в холодильной камере.",uk:"У нас бракує свіжих помідорів у холодильній камері.",zh:"冷藏室里缺新鲜番茄了。",vi:"Chúng ta đang thiếu cà chua tươi trong phòng lạnh.",th:"ในห้องเย็นของเรามะเขือเทศสดหมดครับ",ne:"चिस्यान कोठा (कोल्ड रुम) मा ताजा गोलभेडा अपुग छ।",ps:"په سړه خونه کې تازه رومیان کم دي.",sq:"Ka mbetur pak domate e freskët në dhomën frigoriferike."}},{id:"ksp_9",category:"🤝 Til kokken (Datomærkning – fra Historie 3)",situation:"Du har pakket de snittede grøntsager i bøtter til i morgen.",speakerLabel:"Kokken spørger:",speakerQuote:"Huskede du at sætte dato-label på bøtterne i kølerummet?",correctText:"Ja, til sidst satte jeg datomærkning på alle fire bøtter.",options:["Ja, til sidst satte jeg datomærkning på alle fire bøtter.","Nej, jeg smed alle bøtterne i affaldsspanden.","Suppen koger stadig på komfuret."],tokens:[{word:"Ja,"},{word:"til"},{word:"sidst",stress:"raekkefoelge"},{word:"satte"},{word:"jeg"},{word:"datomærkning",stress:"ny_info"},{word:"på"},{word:"alle"},{word:"fire",stress:"tal",altMatch:["4","fire"]},{word:"bøtter.",stress:"ny_info"}],whyTip:"Her bruger du rækkefølgeord (til sidst), ny info (datomærkning/bøtter) og tal (fire).",translations:{en:"Yes, finally I put date labels on all four containers.",de:"Ja, zum Schluss habe ich auf alle vier Behälter ein Datumsetikett geklebt.",es:"Sí, al final puse la etiqueta de fecha en los cuatro recipientes.",pt:"Sim, por fim coloquei etiqueta de data em todos os quatro potes.",tr:"Evet, son olarak dört kabın hepsine tarih etiketi yapıştırdım.",ar:"نعم، في النهاية وضعت ملصق التاريخ على جميع العلب الأربع.",fa:"بله، در آخر روی هر چهار ظرف برچسب تاریخ زدم.",ku:"Erê, di dawiyê de min etîketa dîrokê li her çar qutiyan xist.",ur:"جی ہاں، آخر میں میں نے چاروں ڈبوں پر تاریخ کا لیبل لگا دیا۔",ru:"Да, в конце я наклеил маркировку с датой на все четыре контейнера.",uk:"Так, насамкінець я наклеїв маркування з датою на всі чотири контейнери.",zh:"是的，最后我在四个保鲜盒上都贴了日期标签。",vi:"Vâng, cuối cùng tôi đã dán nhãn ngày tháng lên cả bốn hộp.",th:"ครับ สุดท้ายผมติดป้ายระบุวันที่บนกล่องทั้งสี่ใบเรียบร้อยแล้วครับ",ne:"हजुर, अन्त्यमा मैले चारवटै बट्टामा मितिको स्टिकर टाँसें।",ps:"هو، په پای کې مې په څلورو واړو لوښو د نېټې نښه ولګوله.",sq:"Po, në fund u vendosa etiketën e datës të katër kutive."}},{id:"ksp_10",category:"🤝 Til kokken (Klar til frokost – fra Historie 4)",situation:"Klokken er 11.28, og du har lige stillet de sidste skåle ud i kantinen.",speakerLabel:"Kokken spørger:",speakerQuote:"Er vi klar til at åbne frokostbuffeten for gæsterne nu?",correctText:"Ja, salaten og brødet er heldigvis helt serveringsklare nu.",options:["Ja, salaten og brødet er heldigvis helt serveringsklare nu.","Først skal jeg skrælle ti kilo kartofler.","Røremaskinen står nede i kølerummet."],tokens:[{word:"Ja,"},{word:"salaten",stress:"ny_info"},{word:"og"},{word:"brødet",stress:"ny_info"},{word:"er"},{word:"heldigvis",stress:"beskrivende"},{word:"helt"},{word:"serveringsklare",stress:"beskrivende"},{word:"nu."}],whyTip:"En skøn sætning at kunne sige hver dag kl. 11.30, når buffeten står skarpt!",translations:{en:"Yes, fortunately the salad and the bread are completely ready to serve now.",de:"Ja, der Salat und das Brot sind zum Glück jetzt komplett servierfertig.",es:"Sí, afortunadamente la ensalada y el pan ya están listos para servir.",pt:"Sim, felizmente a salada e o pão já estão totalmente prontos para servir.",tr:"Evet, neyse ki salata ve ekmek şimdi tamamen servise hazır.",ar:"نعم، لحسن الحظ السلطة والخبز جاهزان تماماً للتقديم الآن.",fa:"بله، خوشبختانه سالاد و نان الان کاملاً آماده سرو هستند.",ku:"Erê, bi xêrê selete û nan niha bi temamî amade ne ji bo servîsê.",ur:"جی ہاں، خوش قسمتی سے سلاد اور روٹی اب پیش کرنے کے لیے بالکل تیار ہیں۔",ru:"Да, к счастью, салат и хлеб уже полностью готовы к подаче.",uk:"Так, на щастя, салат і хліб уже повністю готові до подачі.",zh:"是的，幸好沙拉和面包现在都完全准备好可以供应了。",vi:"Vâng, may mắn là món salad và bánh mì hiện đã hoàn toàn sẵn sàng để phục vụ.",th:"ครับ โชคดีที่ตอนนี้สลัดและขนมปังพร้อมเสิร์ฟเรียบร้อยแล้วครับ",ne:"हजुर, धन्न सलाद र रोटी अब पस्कनका लागि पूर्ण रूपमा तयार छन्।",ps:"هو، له نېکه مرغه سلاد او ډوډۍ اوس د وړاندې کولو لپاره بالکل چمتو دي.",sq:"Po, për fat të mirë sallata dhe buka janë gati për t'u shërbyer."}}];let Bt=0,dt=!1;const gt=document.createElement("div");gt.style.cssText="max-width:920px; margin:0 auto; background:rgba(30,41,59,0.72); border:1px solid rgba(255,255,255,0.12); border-radius:20px; padding:1.8rem; box-shadow:0 12px 30px rgba(0,0,0,0.35);";function Ft(){gt.innerHTML="";const n=Jt[Bt];let b=Te();const I=document.createElement("div");I.style.cssText="background:rgba(15,23,42,0.92); border:1.5px solid rgba(34,197,94,0.35); border-radius:16px; padding:1.1rem 1.25rem; margin-bottom:1.4rem;",I.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
                <div style="font-weight:800; font-size:1.05rem; color:#4ade80;">
                    🎯 Regler for dansk betoning (tryk) – Dine første 3 måneder som køkkenassistent
                </div>
                <span style="font-size:0.8rem; color:#94a3b8;">Ord med <u style="text-decoration-thickness:2px; text-underline-offset:3px; color:white;">understregning</u> skal siges med ekstra tryk!</span>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(195px, 1fr)); gap:0.65rem;">
                ${Object.values(Zt).map(E=>`
                    <div style="background:${E.bg}; border-left:4px solid ${E.borderColor}; padding:0.55rem 0.75rem; border-radius:10px;">
                        <div style="font-weight:800; font-size:0.88rem; color:${E.color}; margin-bottom:0.2rem;">${E.label}</div>
                        <div style="font-size:0.78rem; color:#cbd5e1; line-height:1.35;">${E.desc}</div>
                    </div>
                `).join("")}
            </div>
        `,gt.appendChild(I);const ve=document.createElement("div");ve.style.cssText="display:flex; gap:0.4rem; flex-wrap:wrap; justify-content:center; margin-bottom:1.3rem;",Jt.forEach((E,t)=>{const o=document.createElement("button");o.type="button",o.style.cssText=`padding:0.4rem 0.8rem; border-radius:16px; font-weight:800; font-size:0.82rem; cursor:pointer; border:1.5px solid ${t===Bt?"#4ade80":"#475569"}; background:${t===Bt?"#16a34a":"#1e293b"}; color:white;`,o.textContent=`${t+1}`,o.title=E.category,o.onclick=()=>{Bt=t,dt=!1,Ft()},ve.appendChild(o)}),gt.appendChild(ve);const Y=document.createElement("div");Y.style.cssText="background:#0f172a; border-left:4px solid #22c55e; border-radius:14px; padding:1.25rem; margin-bottom:1.3rem;",Y.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.5rem;">
                <span style="background:rgba(34,197,94,0.18); color:#4ade80; border:1px solid rgba(34,197,94,0.4); padding:0.25rem 0.75rem; border-radius:20px; font-size:0.8rem; font-weight:800;">
                    Situation ${Bt+1} / ${Jt.length} • ${n.category}
                </span>
                <button type="button" id="kk-sp-listen-prompt" style="background:#1e293b; color:#4ade80; border:1px solid #16a34a; padding:0.35rem 0.85rem; border-radius:16px; font-weight:700; font-size:0.82rem; cursor:pointer;">
                    🔊 Lyt til replikken
                </button>
            </div>
            <p style="margin:0 0 0.6rem; color:#94a3b8; font-size:0.94rem;"><strong>📍 Situation:</strong> ${n.situation}</p>
            <div style="background:#1e293b; border-radius:12px; padding:0.9rem 1.1rem; border:1px solid rgba(255,255,255,0.08);">
                <div style="font-size:0.8rem; font-weight:800; color:#4ade80; text-transform:uppercase; margin-bottom:0.25rem;">${n.speakerLabel}</div>
                <div style="font-size:1.2rem; font-weight:700; color:white;">"${n.speakerQuote}"</div>
            </div>
        `,Y.querySelector("#kk-sp-listen-prompt").onclick=()=>j(n.speakerQuote,.92),gt.appendChild(Y);const ye=document.createElement("div");ye.style.cssText="margin-bottom:1.4rem;",ye.innerHTML='<h3 style="margin:0 0 0.75rem; font-size:1.15rem; color:white;">1️⃣ Hvad siger du? (Vælg den rigtige sætning):</h3>';const je=document.createElement("div");je.style.cssText="display:flex; flex-direction:column; gap:0.65rem;";const ge=document.createElement("div");ge.style.cssText="margin-top:0.75rem; font-weight:700;";const r=document.createElement("div");r.style.display=dt?"block":"none",Dt([...n.options]).forEach(E=>{const t=document.createElement("button");t.type="button";const o=E===n.correctText;t.style.cssText=`text-align:left; background:${dt&&o?"rgba(34,197,94,0.22)":"#1e293b"}; border:2px solid ${dt&&o?"#22c55e":"#475569"}; color:white; padding:0.95rem 1.2rem; border-radius:12px; font-size:1.05rem; font-weight:700; cursor:pointer;`,t.textContent=`"${E}"`,t.onclick=()=>{o?(dt=!0,Array.from(je.children).forEach(l=>{l.style.opacity="0.55"}),t.style.opacity="1",t.style.background="rgba(34, 197, 94, 0.22)",t.style.borderColor="#22c55e",t.style.color="#4ade80",ge.innerHTML=`<span style="color:#4ade80;">✓ Helt rigtigt! 💡 ${n.whyTip}</span>`,r.style.display="block",j(n.correctText,.9),r.scrollIntoView({behavior:"smooth",block:"nearest"})):(t.style.background="rgba(239, 68, 68, 0.22)",t.style.borderColor="#ef4444",t.style.color="#f87171",ge.innerHTML='<span style="color:#f87171;">✗ Den sætning passer ikke til situationen – prøv en anden!</span>')},je.appendChild(t)}),ye.appendChild(je),ye.appendChild(ge),gt.appendChild(ye);const i=n.tokens.map((E,t)=>{if(!E.stress)return`<span class="kk-sp-token" data-tidx="${t}" style="display:inline-flex; flex-direction:column; align-items:center; margin:0 0.22rem; padding:0.2rem 0.15rem; font-size:1.45rem; font-weight:600; color:#cbd5e1;">
                    <span>${E.word}</span>
                    <span style="font-size:0.68rem; color:transparent; user-select:none; margin-top:0.25rem;">•</span>
                </span>`;const o=Zt[E.stress];return`<span class="kk-sp-token kk-sp-stressed" data-tidx="${t}" style="display:inline-flex; flex-direction:column; align-items:center; margin:0 0.28rem; padding:0.2rem 0.3rem; background:${o.bg}; border-radius:10px;">
                <span style="font-size:1.52rem; font-weight:900; color:white; border-bottom:4px solid ${o.borderColor}; padding-bottom:2px;">
                    ${E.word}
                </span>
                <span style="font-size:0.7rem; font-weight:800; color:${o.color}; margin-top:0.3rem; white-space:nowrap;">
                    ${o.short}
                </span>
            </span>`}).join(" ");r.innerHTML=`
            <div style="background:#0f172a; border:2px solid #22c55e; border-radius:18px; padding:1.5rem; margin-top:1rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.9rem;">
                    <h3 style="margin:0; font-size:1.18rem; color:#4ade80;">
                        2️⃣ Sig sætningen højt – læg ekstra tryk på de <u>understregede</u> ord:
                    </h3>
                    <div style="display:flex; align-items:center; gap:0.4rem;">
                        <span style="font-size:0.8rem; color:#94a3b8; font-weight:700;">🌍 Oversættelse:</span>
                        <select id="kk-sp-trans-lang" style="background:#1e293b; color:white; border:1px solid #22c55e; border-radius:8px; padding:0.25rem 0.55rem; font-size:0.8rem; font-weight:700; cursor:pointer;">
                            ${ne.map(E=>`<option value="${E.code}" ${E.code===b?"selected":""}>${E.label}</option>`).join("")}
                        </select>
                    </div>
                </div>

                <div style="background:#1e293b; border-radius:14px; padding:1.35rem 1rem; text-align:center; line-height:2.1; margin-bottom:0.9rem; border:1px solid rgba(255,255,255,0.08);">
                    ${i}
                </div>

                <div style="background:rgba(34,197,94,0.1); border-left:3px solid #22c55e; padding:0.6rem 0.95rem; border-radius:8px; margin-bottom:1.2rem; color:#e2e8f0; font-size:0.96rem;">
                    🌍 <strong id="kk-sp-trans-out">${n.translations[b]||n.translations.en}</strong>
                </div>

                <div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:1.1rem;">
                    <button type="button" id="kk-sp-listen-normal" style="background:#2563eb; color:white; border:none; padding:0.75rem 1.25rem; border-radius:12px; font-weight:800; font-size:0.95rem; cursor:pointer;">
                        🔊 Lyt i naturligt tempo
                    </button>
                    <button type="button" id="kk-sp-listen-slow" style="background:#1e293b; color:#4ade80; border:1.5px solid #16a34a; padding:0.75rem 1.25rem; border-radius:12px; font-weight:800; font-size:0.95rem; cursor:pointer;">
                        🐢 Lyt langsomt (hør betoningen)
                    </button>
                    <button type="button" id="kk-sp-record-btn" style="background:linear-gradient(135deg, #ef4444, #dc2626); color:white; border:none; padding:0.75rem 1.4rem; border-radius:12px; font-weight:800; font-size:0.98rem; cursor:pointer; box-shadow:0 4px 15px rgba(239,68,68,0.35);">
                        🎙️ Indtal sætningen (Udtalefeedback)
                    </button>
                </div>

                <div id="kk-sp-speech-feedback" style="min-height:48px; text-align:center;"></div>

                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1.2rem; padding-top:1rem; border-top:1px solid rgba(255,255,255,0.08);">
                    <button type="button" id="kk-sp-prev" style="background:#334155; color:white; border:none; padding:0.6rem 1.1rem; border-radius:10px; font-weight:700; cursor:pointer;">
                        ← Forrige
                    </button>
                    <button type="button" id="kk-sp-next" style="background:#22c55e; color:#0f172a; border:none; padding:0.65rem 1.35rem; border-radius:10px; font-weight:800; cursor:pointer;">
                        ${Bt<Jt.length-1?"Næste situation ➔":"Start forfra (Situation 1) 🔄"}
                    </button>
                </div>
            </div>
        `,r.querySelector("#kk-sp-trans-lang").onchange=E=>{b=E.target.value,qe(b),r.querySelector("#kk-sp-trans-out").textContent=n.translations[b]||n.translations.en},r.querySelector("#kk-sp-listen-normal").onclick=()=>j(n.correctText,.92),r.querySelector("#kk-sp-listen-slow").onclick=()=>j(n.correctText,.68),r.querySelector("#kk-sp-prev").onclick=()=>{Bt=(Bt-1+Jt.length)%Jt.length,dt=!1,Ft()},r.querySelector("#kk-sp-next").onclick=()=>{Bt=(Bt+1)%Jt.length,dt=!1,Ft()};const M=r.querySelector("#kk-sp-record-btn"),J=r.querySelector("#kk-sp-speech-feedback");function L(E){return(E||"").toLowerCase().replace(/[.,!?–\-:;"'()]/g,"").trim()}function le(E){const t=E.toLowerCase().replace(/[.,!?–\-:;"'()]/g," ").split(/\s+/).filter(Boolean);let o=0,l=0,h=0,d=0;const W=[];n.tokens.forEach(z=>{const ze=L(z.word);if(!ze)return;o++;const we=[ze,...(z.altMatch||[]).map(Mt=>Mt.toLowerCase())],$e=t.some(Mt=>we.includes(Mt)||ze.length>=5&&Mt.startsWith(ze.slice(0,4)));$e&&l++,z.stress&&(h++,$e&&d++);const rt=!!z.stress;W.push(`
                    <span style="display:inline-block; margin:0.2rem; padding:0.25rem 0.6rem; border-radius:8px; font-weight:${rt?"900":"700"}; font-size:0.95rem; background:${$e?"rgba(34,197,94,0.2)":"rgba(239,68,68,0.2)"}; color:${$e?"#4ade80":"#f87171"}; border:1.5px solid ${$e?"#22c55e":"#ef4444"}; ${rt?"text-decoration:underline; text-underline-offset:3px;":""}">
                        ${$e?"✓":"✗"} ${z.word}
                    </span>
                `)});const v=o>0?Math.round(l/o*100):0,me=h>0?Math.round(d/h*100):100,Z=v>=75?"#4ade80":v>=45?"#fbbf24":"#f87171",U=v>=75?`🎉 Flot udtale! Du ramte ${d} af ${h} betonede nøgleord tydeligt!`:`👍 Godt forsøg! Du fik ${d} af ${h} betonede ord med – prøv gerne igen og læg ekstra tryk på de understregede ord.`;J.innerHTML=`
                <div style="background:rgba(15,23,42,0.9); border:1.5px solid ${Z}; border-radius:14px; padding:1rem; margin-top:0.5rem;">
                    <div style="font-weight:800; font-size:1.05rem; color:${Z}; margin-bottom:0.4rem;">
                        ${U} (Score: ${v}% • Betoning: ${me}%)
                    </div>
                    <div style="font-size:0.88rem; color:#94a3b8; margin-bottom:0.65rem;">
                        🎤 Vi hørte dig sige: <strong style="color:white;">"${E}"</strong>
                    </div>
                    <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.25rem;">
                        ${W.join("")}
                    </div>
                </div>
            `}M.onclick=()=>{const E=window.SpeechRecognition||window.webkitSpeechRecognition;if(!E){J.innerHTML=`
                    <div style="background:rgba(245,158,11,0.16); border:1px solid #f59e0b; color:#fde68a; padding:0.95rem; border-radius:12px; font-weight:700;">
                        ℹ️ Din browser understøtter ikke direkte mikrofon-genkendelse. Klik på <strong>🔊 Lyt i naturligt tempo</strong> og sig sætningen højt med tydeligt tryk på de <u>understregede</u> ord!
                        <div style="margin-top:0.6rem;">
                            <button type="button" id="kk-sp-self-ok" style="background:#22c55e; color:#0f172a; border:none; padding:0.5rem 1.1rem; border-radius:8px; font-weight:800; cursor:pointer;">
                                ✓ Jeg har sagt sætningen højt med betoning!
                            </button>
                        </div>
                    </div>
                `;const t=J.querySelector("#kk-sp-self-ok");t&&(t.onclick=()=>le(n.correctText));return}try{const t=new E;t.lang="da-DK",t.interimResults=!1,t.maxAlternatives=1,M.textContent="🔴 Lytter... Sig sætningen nu!",M.style.background="#f59e0b",M.style.color="#0f172a",J.innerHTML=`<div style="color:#fbbf24; font-weight:700;">🎤 Mikrofonen er åben – sig: <em>"${n.correctText}"</em></div>`,t.onresult=o=>{const l=o.results[0][0].transcript;le(l)},t.onerror=()=>{J.innerHTML=`
                        <div style="background:rgba(239,68,68,0.15); border:1px solid #ef4444; color:#f87171; padding:0.85rem; border-radius:12px; font-weight:700;">
                            ⚠️ Kunne ikke fange lyden fra mikrofonen. Tjek at mikrofon er tilladt, eller prøv igen!
                        </div>
                    `},t.onend=()=>{M.textContent="🎙️ Indtal sætningen igen (Udtalefeedback)",M.style.background="linear-gradient(135deg, #ef4444, #dc2626)",M.style.color="white"},t.start()}catch{le(n.correctText)}},gt.appendChild(r)}Ft(),It.appendChild(gt),Je.appendChild(It),C.appendChild(e)}const nr=[{id:"hue",num:1,word:"en hue",clean:"hue",wordClass:"substantiv",gender:"en",forms:"Bestemt: huen | Flertal: huer",x:13.5,y:39,icon:"🧢",definition:"En varm strikket hovedbeklædning, som man tager på om vinteren, så ørerne ikke fryser.",fixedTerms:"at tage hue på • en varm strikhue",sentence:"Manden har en varm, gul hue på, mens han skovler sne."},{id:"vinterjakke",num:2,word:"en vinterjakke",clean:"vinterjakke",wordClass:"substantiv",gender:"en",forms:"Bestemt: vinterjakken | Flertal: vinterjakker",x:10,y:53,icon:"🧥",definition:"En tyk, foret jakke, der beskytter kroppen mod frost, vind og sne.",fixedTerms:"at lyne sin vinterjakke • en vandtæt vinterjakke",sentence:"Hun lyner sin tykke vinterjakke helt op til hagen, før hun går ud."},{id:"sneskovl",num:3,word:"en sneskovl",clean:"sneskovl",wordClass:"substantiv",gender:"en",forms:"Bestemt: sneskovlen | Flertal: sneskovle",x:16,y:81,icon:"🌨️",definition:"Et bredt redskab med langt skaft til at skubbe og løfte sne væk fra fortove og indkørsler.",fixedTerms:"at rydde fortovet med en sneskovl • at tage sneskovlen frem",sentence:"Han bruger en bred sneskovl til at fjerne nattens sne fra fortovet."},{id:"glat_is",num:4,word:"glat is",clean:"is",wordClass:"substantiv",gender:"et/utælleligt",forms:"Bestemt: isen (utælleligt navneord)",x:28,y:86,icon:"🧊",definition:"Frossent vand på veje, stier og søer. På cykelstien bliver isen ofte spejlblank og farlig.",fixedTerms:"at glide på glat is • der ligger sort is på vejen",sentence:"Der ligger glat is på cykelstien her til morgen."},{id:"kaelk",num:5,word:"en kælk",clean:"kælk",wordClass:"substantiv",gender:"en",forms:"Bestemt: kælken | Flertal: kælke",x:45,y:58,icon:"🛷",definition:"Et lille træ- eller plastikkøretøj med meder, som børn (og voksne) bruger til at glide ned ad snedækkede bakker.",fixedTerms:"at køre på kælk • en træ-kælk ned ad bakken",sentence:"De to børn sidder tæt sammen på kælken i parken."},{id:"snemand",num:6,word:"en snemand",clean:"snemand",wordClass:"substantiv",gender:"en",forms:"Bestemt: snemanden | Flertal: snemænd",x:56,y:73,icon:"⛄",definition:"En figur lavet af store snekugler – traditionelt med gulerodsnæse, tørklæde og knapper.",fixedTerms:"at bygge en snemand • en snemand med halstørklæde",sentence:"Børnene har bygget en stor snemand med hue og halstørklæde i sneen."},{id:"termokande",num:7,word:"en termokande",clean:"termokande",wordClass:"substantiv",gender:"en",forms:"Bestemt: termokanden | Flertal: termokander",x:67.5,y:65,icon:"🫖",definition:"En isoleret flaske eller kande, der holder kaffe, te eller kakao rygende varm udendørs.",fixedTerms:"at have varm te i en termokande • at skænke fra termokanden",sentence:"Han har taget en rød termokande med varm te med ud til vennerne."},{id:"stearinlys",num:8,word:"et stearinlys",clean:"stearinlys",wordClass:"substantiv",gender:"et",forms:"Bestemt: stearinlyset | Flertal: stearinlys",x:79,y:57,icon:"🕯️",definition:"Levende lys af voks/stearin – et af de vigtigste symboler på dansk hygge i de mørke vintermåneder.",fixedTerms:"at tænde stearinlys • levende lys i vindueskarmen",sentence:"Inde i stuen står der tændte stearinlys i vindueskarmen."},{id:"skovle",num:9,word:"at skovle sne",clean:"skovle",wordClass:"verbum",gender:"-",forms:"Nutid: skovler | Datid: skovlede | Førnutid: har skovlet",x:11.5,y:69,icon:"❄️",definition:"At fjerne sne fra fortovet eller indkørslen med en skovl – i Danmark ofte lovpligtigt inden kl. 7–8.",fixedTerms:"at skovle fortovet • at skovle sne væk før arbejde",sentence:"Naboen skovler sne foran rækkehusene, før dagen rigtigt starter."},{id:"kaelke",num:10,word:"at kælke",clean:"kælke",wordClass:"verbum",gender:"-",forms:"Nutid: kælker | Datid: kælkede | Førnutid: har kælket",x:43,y:43,icon:"⛷️",definition:"At glide hurtigt ned ad en sneklædt bakke siddende på en kælk.",fixedTerms:"at tage ud at kælke • at kælke ned ad bakken",sentence:"Børnene elsker at kælke ned ad bakken efter skole."},{id:"skoejte",num:11,word:"at skøjte",clean:"skøjte",wordClass:"verbum",gender:"-",forms:"Nutid: skøjter | Datid: skøjtede | Førnutid: har skøjtet",x:60.5,y:44,icon:"⛸️",definition:"At glide hen over isen med skøjter på fødderne på en skøjtebane eller en sikker, frossen sø.",fixedTerms:"at gå ud at skøjte • at skøjte hånd i hånd",sentence:"To voksne skøjter hånd i hånd på den frosne sø i parken."},{id:"skaenke",num:12,word:"at skænke",clean:"skænke",wordClass:"verbum",gender:"-",forms:"Nutid: skænker | Datid: skænkede | Førnutid: har skænket",x:73,y:71,icon:"☕",definition:"At hælde en drik (f.eks. varm kaffe, te eller kakao) op i et krus eller en kop.",fixedTerms:"at skænke en varm kop te • må jeg skænke dig noget varmt?",sentence:"Han skænker en dampende varm drik op i et krus ude i kulden."},{id:"fryse",num:13,word:"at fryse",clean:"fryse",wordClass:"verbum",gender:"-",forms:"Nutid: fryser | Datid: frøs | Førnutid: har frosset",x:81.5,y:74,icon:"🥶",definition:"At mærke ubehagelig kulde i kroppen (eller når vand bliver til is ved 0 °C og derunder).",fixedTerms:"jeg fryser om fingrene • det fryser fem grader udenfor",sentence:"Drengen til højre ryster og fryser, fordi vinden er iskold."},{id:"taende",num:14,word:"at tænde lys",clean:"tænde",wordClass:"verbum",gender:"-",forms:"Nutid: tænder | Datid: tændte | Førnutid: har tændt",x:85,y:47,icon:"🔥",definition:"At sætte ild til vægen på et stearinlys eller tænde lamper, når vintermørket falder på.",fixedTerms:"at tænde et stearinlys • at tænde cykellygterne",sentence:"Kvinden inde i stuen tænder stearinlys med en tændstik."},{id:"moerk",num:15,word:"mørk",clean:"mørk",wordClass:"adjektiv",gender:"-",forms:"Intetkøn: mørkt | Flertal/bestemt: mørke | Grad: mørkere, mørkest",x:24,y:12,icon:"🌑",definition:"Uden dagslys. Om vinteren i Danmark er det ofte mørkt både klokken 8 om morgenen og fra klokken 16 om eftermiddagen.",fixedTerms:"en mørk vintermorgen • det bliver tidligt mørkt",sentence:"Himlen er dybt mørk, selvom folk allerede er på vej ud ad døren."},{id:"glat",num:16,word:"glat",clean:"glat",wordClass:"adjektiv",gender:"-",forms:"Intetkøn: glat | Flertal/bestemt: glatte | Grad: glattere, glattest",x:32,y:75,icon:"⚠️",definition:"En overflade uden modstand, hvor man let kan vælte eller skride ud – typisk når regn fryser til is.",fixedTerms:"vejen er spejlglat • advarsel om glat føre",sentence:"Cykelstien er meget glat under hjulene denne frostklare morgen."},{id:"hyggelig",num:17,word:"hyggelig",clean:"hyggelig",wordClass:"adjektiv",gender:"-",forms:"Intetkøn: hyggeligt | Flertal/bestemt: hyggelige | Grad: hyggeligere, hyggeligst",x:90,y:60,icon:"✨",definition:"Tryg, varm og rar stemning sammen med andre eller i rolige omgivelser med lys og varme.",fixedTerms:"en hyggelig stue • vinteraftener er ekstra hyggelige indendørs",sentence:"Kontrasten til kulden udenfor er den hyggelige stue med gyldent lys."},{id:"tidligt",num:18,word:"tidligt",clean:"tidligt",wordClass:"adverbium",gender:"-",forms:"Grad: tidligere, tidligst (tidsadverbium)",x:22.5,y:20,icon:"⏰",definition:"I begyndelsen af dagen – eller tidligere end normalt (om vinteren tændes gadelamperne både tidligt og sent).",fixedTerms:"tidligt om morgenen • det bliver tidligt mørkt i december",sentence:"Gadelamperne brænder stadig tidligt om morgenen i januar."},{id:"forsigtigt",num:19,word:"forsigtigt",clean:"forsigtigt",wordClass:"adverbium",gender:"-",forms:"Mådesadverbium (beskriver hvordan man bevæger sig)",x:31,y:46,icon:"🚲",definition:"Langsomt, roligt og med stor opmærksomhed, så man undgår ulykker på glatte stier.",fixedTerms:"at cykle forsigtigt i frostvejr • at træde forsigtigt på isen",sentence:"Cyklisten holder fast i styret og cykler meget forsigtigt på isen."},{id:"indendoers",num:20,word:"indendørs",clean:"indendørs",wordClass:"adverbium",gender:"-",forms:"Stedsadverbium (modsætning til udendørs)",x:89,y:33,icon:"🏠",definition:"Inde i et hus eller en bygning i læ for kulde, vind og sne.",fixedTerms:"at holde sig indendørs • hygge sig indendørs med te",sentence:"Manden i striktrøje nyder en varm kop te indendørs."},{id:"halstoerklaede",num:21,word:"et halstørklæde",clean:"halstørklæde",wordClass:"substantiv",gender:"et",forms:"Bestemt: halstørklædet | Flertal: halstørklæder",x:56,y:61,icon:"🧣",definition:"Et langt stykke strikket stof eller uld, man vikler om halsen mod kold blæst.",fixedTerms:"at binde et halstørklæde om halsen • et varmt uldhalstørklæde",sentence:"Selv snemanden midt i billedet har fået et fint halstørklæde på."},{id:"cykellygte",num:22,word:"en cykellygte",clean:"cykellygte",wordClass:"substantiv",gender:"en",forms:"Bestemt: cykellygten | Flertal: cykellygter",x:37.5,y:58,icon:"💡",definition:"En lygte foran og bagpå cyklen – lovpligtig i Danmark fra solnedgang til solopgang i vintermørket.",fixedTerms:"at tænde sine cykellygter • huske lygter i mørket",sentence:"Cyklisten har tændt sin klare cykellygte i den mørke vintermorgen."},{id:"glide",num:23,word:"at glide",clean:"glide",wordClass:"verbum",gender:"-",forms:"Nutid: glider | Datid: gled | Førnutid: er/har gledet",x:23.5,y:78,icon:"⛸️",definition:"At miste fodfæstet på is eller sne – eller bevæge sig jævnt og hurtigt hen over en glat flade.",fixedTerms:"at glide på den glatte is • pas på ikke at glide!",sentence:"Pas på – her på den blanke is kan cyklen eller fødderne let glide ud."},{id:"varme_sig",num:24,word:"at varme sig",clean:"varme",wordClass:"verbum",gender:"-",forms:"Nutid: varmer sig | Datid: varmede sig | Førnutid: har varmet sig",x:89,y:44,icon:"🫖",definition:"At få varmen tilbage i kolde hænder og krop ved at gå indendørs eller holde om et varmt krus.",fixedTerms:"at varme sig med en kop te • komme ind og varme sig",sentence:"Manden i den varme sweater varmer sig med et krus te inde i stuen."},{id:"kold",num:25,word:"kold",clean:"kold",wordClass:"adjektiv",gender:"-",forms:"Intetkøn: koldt | Flertal/bestemt: kolde | Grad: koldere, koldest",x:49,y:84,icon:"❄️",definition:"Med lav temperatur (ofte omkring eller under frysepunktet om vinteren).",fixedTerms:"en kold vinterdag • det er bidende koldt i dag",sentence:"Sneen på jorden er kold, så man skal have varme støvler på."},{id:"varm",num:26,word:"varm",clean:"varm",wordClass:"adjektiv",gender:"-",forms:"Intetkøn: varmt | Flertal/bestemt: varme | Grad: varmere, varmest",x:95,y:45,icon:"🔥",definition:"Behagelig høj temperatur – f.eks. i en uldtrøje, en opvarmet stue eller nybrygget te.",fixedTerms:"en varm sweater • inde i den varme stue",sentence:"Uldsweateren og koppen i hans hænder holder ham dejlig varm."},{id:"udendoers",num:27,word:"udendørs",clean:"udendørs",wordClass:"adverbium",gender:"-",forms:"Stedsadverbium (modsætning til indendørs)",x:48,y:31,icon:"🌲",definition:"Ude under åben himmel – f.eks. i parken, på vejen eller på kælkebakken.",fixedTerms:"at lege udendørs i sneen • udendørs aktiviteter om vinteren",sentence:"Selvom det fryser, er børnene og naboerne aktive udendørs."},{id:"langsomt",num:28,word:"langsomt",clean:"langsomt",wordClass:"adverbium",gender:"-",forms:"Grad: langsommere, langsomst (mådesadverbium)",x:27,y:64,icon:"🐢",definition:"Med lav fart – vigtigt når man cykler eller går på glatte vinterveje.",fixedTerms:"at køre langsomt i glat føre • gå langsomt hen over isen",sentence:"Cyklisten kører langsomt for ikke at vælte på den isede cykelsti."}];nr.forEach(C=>{Tr[`w${C.num}_def`]&&(C.definition=Tr[`w${C.num}_def`]),Tr[`w${C.num}_sent`]&&(C.sentence=Tr[`w${C.num}_sent`])});const Er=[{prompt:"Klik på det redskab, man bruger til at fjerne sne fra fortovet.",answerId:"sneskovl",hint:"Kig nederst til venstre foran rækkehusene."},{prompt:"Hvor på billedet er det farligt for cyklisten at køre hurtigt?",answerId:"glat_is",hint:"Se på den blanke overflade under og foran cyklen."},{prompt:"Klik på den person, der tyder på, at det er isende koldt udenfor.",answerId:"fryse",hint:"Find personen med armene tæt omkring kroppen og hvid damp fra munden."},{prompt:"Klik på det, der holder drikkevaren varm ude i vinterkulden.",answerId:"termokande",hint:"Kig efter den røde flaske midtfor-højre."},{prompt:"Hvor kan man se skøjteløbere på billedet?",answerId:"skoejte",hint:"Kig længere tilbage i parken mod højre side af den frosne sø."},{prompt:"Klik på de to børn, der bruger en kælk ned ad bakken.",answerId:"kaelk",hint:"Se på skråningen mellem cykelstien og den frosne sø."},{prompt:"Find figuren af sne med gulerodsnæse og halstørklæde.",answerId:"snemand",hint:"Lige midt i forgrunden!"},{prompt:"Klik på stedet, hvor en person skaber dansk hygge i stuen med en tændstik.",answerId:"taende",hint:"Kig ind gennem det store oplyste vindue til højre."},{prompt:"Klik på et tydeligt tegn på, at det stadig er vintermørke.",answerId:"moerk",hint:"Se op mod natte-/morgenhimlen over tagene."},{prompt:"Find det varme hovedtøj på manden, der rydder sne.",answerId:"hue",hint:"Helt øverst på manden til venstre."}],$r=[{word:"kold",wordClass:"Adjektiv",correct:"varm",options:["varm","glat","våd","mørk"],tip:'"Kold" og "varm" er modsætninger. En vinterdag kan være kold, mens stuen er varm.'},{word:"mørk",wordClass:"Adjektiv",correct:"lys",options:["lys","tyk","tung","hurtig"],tip:"Om vinteren er morgenen mørk, mens sommernætter og tændte rum er lyse."},{word:"indendørs",wordClass:"Adverbium",correct:"udendørs",options:["udendørs","forsigtigt","tidligt","pludselig"],tip:'"Indendørs" betyder inde i huset; "udendørs" betyder ude i det fri.'},{word:"at fryse",wordClass:"Verbum",correct:"at svede / have det varmt",options:["at svede / have det varmt","at glide","at skovle","at tænde"],tip:"Når kroppen mangler varme, fryser man. Når kroppen bliver for varm, sveder man."},{word:"glat",wordClass:"Adjektiv",correct:"sikker / ru",options:["sikker / ru","skarp","træt","smal"],tip:"Is gør cykelstien glat; grus eller salt gør overfladen ru og mere sikker at gå på."},{word:"forsigtigt (synonym)",wordClass:"Adverbium",correct:"varsomt & opmærksomt",options:["varsomt & opmærksomt","vildt & stærkt","højt & larmende","tilfældigt"],tip:"At cykle forsigtigt betyder at køre varsomt, roligt og opmærksomt i trafikken."}],rn=[{title:"1. Morgen på cykelstien i frostvejr",level:"A2",summary:"Om at stå tidligt op i vintermørket og cykle sikkert i glat føre.",paragraphs:["Klokken er syv, og det er stadig helt [[mørk|Adjektiv: uden dagslys]] udenfor. Jonas tager sin tykke [[vinterjakke|Substantiv (en): varmt overtøj]] og en varm [[hue|Substantiv (en): strikket hovedbeklædning]] på, før han går ud ad døren.","Ude på vejen møder han naboen, der allerede står og [[skovler|Verbum (at skovle): fjerner sne]] sne fra fortovet. Jonas tjekker lyset på cyklen og kører meget [[forsigtigt|Adverbium: langsomt og opmærksomt]], for der ligger [[glat|Adjektiv: uden fodfæste]] is flere steder på cykelstien."],quiz:[{q:"Hvorfor cykler Jonas forsigtigt om morgenen?",options:["Fordi der ligger glat is på cykelstien.","Fordi det regner så varmt i juni.","Fordi han har glemt sin termokande hjemme."],correct:0,expl:"Når temperaturen er under frysepunktet, bliver cykelstien spejlglat af is."},{q:"Hvad gør naboen allerede klokken syv?",options:["Han skovler sne væk fra fortovet.","Han skøjter på søen med børnene.","Han tænder stearinlys ved spisebordet."],correct:0,expl:"Naboen bruger sneskovlen til at rydde sneen af vejen for folk på fortovet."}]},{title:'2. Eftermiddag med dansk "hygge" indendørs',level:"A2/B1",summary:"Hvordan man skaber varme og ro i stuen, når vinteren føles lang.",paragraphs:["Allerede klokken fire bliver det [[tidligt|Adverbium: før man forventer]] mørkt igen. Efter en lang arbejdsdag i kulden er det dejligt at komme [[indendørs|Adverbium: inde i bygningen]].","Sara [[tænder|Verbum (at tænde): sætter ild til]] tre hvide [[stearinlys|Substantiv (et): levende lys]] i vindueskarmen, og Anders laver en kande te. Det giver en [[hyggelig|Adjektiv: tryg og rar]] stemning i stuen, mens frosten bider udenfor ruden."],quiz:[{q:"Hvordan skaber Sara og Anders en hyggelig stemning i stuen?",options:["Ved at tænde stearinlys og drikke varm te indendørs.","Ved at gå ud og bygge en kæmpe snemand.","Ved at åbne alle vinduer og lufte ud."],correct:0,expl:"Levende lys og varme drikke indendørs er kernen i dansk vinterhygge."}]},{title:"3. Weekend på kælkebakken og ved søen",level:"A2/B1",summary:"Fællesskab i parken med varm drik på termokande.",paragraphs:["Om søndagen mødes hele familien i parken. Børnene tager deres [[kælk|Substantiv (en): køretøj til sne]] med og elsker at [[kælke|Verbum: glide ned ad bakken på kælk]] om kap ned ad bakken, mens et par voksne [[skøjter|Verbum (at skøjte): glide på is med skøjter]] roligt hen over den frosne sø.","Efter en time begynder lille Mikkel at [[fryse|Verbum: mærke stærk kulde]]. Heldigvis har faren taget en rød [[termokande|Substantiv (en): isoleret kande]] med, så han kan [[skænke|Verbum: hælde op i kop]] varm kakao til alle ved siden af deres nye [[snemand|Substantiv (en): figur af sne]]."],quiz:[{q:"Hvad hjælper Mikkel, da han begynder at fryse?",options:["En kop varm kakao fra farens røde termokande.","At tage sin hue af ude i vinden.","At lægge sig i den kolde sne ved siden af snemanden."],correct:0,expl:"Termokanden holder kakaoen varm, så man kan varme sig efter leg i sneen."}]}],Or=[{q:"Hvad bygger børnene i sneen?",correct:["Børnene","bygger","en stor snemand","ude i parken."],scrambled:["ude i parken.","bygger","Børnene","en stor snemand"],tip:"Børnene (1: Subjekt) + bygger (2: Verbum) + en stor snemand (3) + ude i parken (4: Hvor?)."},{q:"Hvad drikker vi for at få varmen?",correct:["Vi","drikker","varm te","inde i stuen."],scrambled:["varm te","inde i stuen.","Vi","drikker"],tip:"Vi (1: Subjekt) + drikker (2: Verbum) + varm te (3) + inde i stuen (4: Hvor?)."},{q:"Hvad rydder naboen væk tidligt om morgenen?",correct:["Naboen","skovler","hvid sne","på fortovet."],scrambled:["på fortovet.","skovler","Naboen","hvid sne"],tip:"Naboen (1: Subjekt) + skovler (2: Verbum) + hvid sne (3) + på fortovet (4: Hvor?)."},{q:"Hvordan cykler man på isen?",correct:["Cyklisten","kører","meget forsigtigt","på den glatte cykelsti."],scrambled:["på den glatte cykelsti.","Cyklisten","meget forsigtigt","kører"],tip:"Cyklisten (1: Subjekt) + kører (2: Verbum) + meget forsigtigt (3) + på den glatte cykelsti (4: Hvor?)."},{q:"Hvad gør Sara med stearinlysene?",correct:["Sara","tænder","tre hvide stearinlys","i vindueskarmen."],scrambled:["i vindueskarmen.","tre hvide stearinlys","tænder","Sara"],tip:"Sara (1: Subjekt) + tænder (2: Verbum) + tre hvide stearinlys (3) + i vindueskarmen (4: Hvor?)."},{q:"Hvor løber parret på skøjter?",correct:["Parret","skøjter","hånd i hånd","på den frosne sø."],scrambled:["på den frosne sø.","hånd i hånd","Parret","skøjter"],tip:"Parret (1: Subjekt) + skøjter (2: Verbum) + hånd i hånd (3) + på den frosne sø (4: Hvor?)."},{q:"Hvad hælder faren op i kruset?",correct:["Faren","skænker","rygende varm kakao","ved siden af snemanden."],scrambled:["ved siden af snemanden.","rygende varm kakao","skænker","Faren"],tip:"Faren (1: Subjekt) + skænker (2: Verbum) + rygende varm kakao (3) + ved siden af snemanden (4: Hvor?)."},{q:"Hvad tager man på mod kulden?",correct:["Vi","bruger","hue og vanter","ude i frostvejret."],scrambled:["ude i frostvejret.","hue og vanter","Vi","bruger"],tip:"Vi (1: Subjekt) + bruger (2: Verbum) + hue og vanter (3) + ude i frostvejret (4: Hvor?)."}],_r=[{title:"Dialog 1: Ankomst til sprogskolen en frostklar morgen",context:"To kursister mødes ved indgangen og ryster kulden af sig.",lines:[{speaker:"Ali",text:"Hold da op, hvor er det bidende koldt i dag! Cyklede du hele vejen hertil?"},{speaker:"Maria",text:"Ja, men jeg måtte køre meget forsigtigt, for der lå glat is på cykelstien."},{speaker:"Ali",text:"Godt du kom sikkert frem! Tag en kop varm kaffe inde i kantinen – så tøer fingrene hurtigt op."},{speaker:"Maria",text:"Mange tak, det lyder virkelig hyggeligt indendørs i dag!"}]},{title:"Dialog 2: Besked fra børnehaven om vintertøj",context:"En forælder taler med pædagogen om tøj til udendørs leg i sneen.",lines:[{speaker:"Forælder",text:"Godmorgen! Jeg har lagt ekstra vanter og en varm strikhue i Lærkes kasse."},{speaker:"Pædagog",text:"Tusind tak! Det er guld værd, for børnene skal ud at kælke på bakken efter frokost."},{speaker:"Forælder",text:"Dejligt – har hun også brug for et par ekstra uldsokker i støvlerne?"},{speaker:"Pædagog",text:"Ja gerne, så slipper hun for at fryse om fødderne, hvis sneen bliver våd."}]},{title:"Dialog 3: Invitation til fredagshygge",context:"En nabo inviterer ind på varm aftensmad efter sne-rydning.",lines:[{speaker:"Nabo",text:"Hej! Sikke et arbejde med at skovle al den sne væk fra fortovet!"},{speaker:"Kursist",text:"Ja, mine skuldre er godt trætte nu, og mine hænder fryser lidt."},{speaker:"Nabo",text:"Vil du ikke kigge ind til varm suppe og tændte stearinlys om en halv time?"},{speaker:"Kursist",text:"Jo, meget gerne – det trænger jeg virkelig til efter den kolde eftermiddag!"}]}],nn=[{word:"vinterjakke",parts:["VIN","ter","jak","ke"],stressIdx:0,ipa:"[ˈvendɐˌjagə]",meaning:"Tyk jakke til frostvejr",tip:"Trykket ligger skarpt på første stavelse: VIN-ter-jakke."},{word:"stearinlys",parts:["ste","a","RIN","lys"],stressIdx:2,ipa:"[sd̥eaˈʁiːnˌlyˀs]",meaning:"Levende lys til hygge i mørket",tip:'Læg mærke til, at trykket ligger på "-RIN-": ste-a-RIN-lys!'},{word:"termokande",parts:["TER","mo","kan","de"],stressIdx:0,ipa:"[ˈtæɐ̯moˌkɑnə]",meaning:"Kande der holder drikkevarer varme",tip:"Første stavelse har hovedtrykket: TER-mo-kan-de."},{word:"glatføre",parts:["GLAT","fø","re"],stressIdx:0,ipa:"[ˈɡ̊lad̥ˌføːɐ]",meaning:"Glatte veje med is eller sne",tip:"Kort, kontant vokal på første led: GLAT-føre."},{word:"forsigtigt",parts:["for","SIG","tigt"],stressIdx:1,ipa:"[fɒˈseɡ̊d̥id̥]",meaning:"Langsomt og opmærksomt",tip:'"For-" er ubetonet – trykket lander på anden stavelse: for-SIG-tigt.'},{word:"indendørs",parts:["IN","den","dørs"],stressIdx:0,ipa:"[ˈenənˌd̥ɶɐ̯ˀs]",meaning:"Inde i en varm bygning",tip:'Hovedtryk på "IN-" og stød på sidste stavelse ("-dørs").'}],Ln=`Du er en varm og pædagogisk dansklærer, der træner hverdagssamtale og ordforråd om "Vinter i Danmark" (niveau A2/B1).

Når brugeren skriver "hej", skal du først spørge på hvilket sprog brugeren vil have feedback/støttesprog (f.eks. engelsk, arabisk eller dansk). Gem dette som [Støttesprog].

Når [Støttesprog] er valgt, starter du en kort samtale på simpelt hverdagsdansk om vinteren i Danmark, hvor du inviterer brugeren til at bruge vinterord som f.eks.: vinterjakke, hue, sneskovl, glat is, at skovle sne, at fryse, stearinlys, termokande, hyggelig, forsigtigt, indendørs.

REGLER FOR SAMTALEN:
1. Stil kun ÉT simpelt spørgsmål ad gangen om brugerens egne oplevelser med kulde, vintertøj, trafik i sne eller dansk "hygge" (f.eks. "Hvordan holder du varmen, når du går ud en frostkold vintermorgen?" eller "Hvad plejer du at lave indendørs, når det bliver tidligt mørkt?").
2. Når brugeren svarer på dansk:
   - Giv kort, opmuntrende svar på dansk, der fører samtalen naturligt videre.
   - Hvis der er grammatiske fejl eller ordvalg, der kan blive mere naturligt dansk, giv 1–2 korte, blide rettelses-hints på brugerens [Støttesprog] uden tung grammatik.
3. Tilbyd afslutningsvis at opsummere de nye vinterord og faste udtryk, brugeren fik brugt i samtalen.`,Pr={substantiv:{label:"Substantiver",short:"Substantiv",color:"#22c55e",bg:"rgba(34, 197, 94, 0.16)"},verbum:{label:"Verber",short:"Verbum",color:"#ef4444",bg:"rgba(239, 68, 68, 0.16)"},adjektiv:{label:"Adjektiver",short:"Adjektiv",color:"#f97316",bg:"rgba(249, 115, 22, 0.16)"},adverbium:{label:"Adverbier",short:"Adverbium",color:"#38bdf8",bg:"rgba(56, 189, 248, 0.16)"}};function In(){if(document.getElementById("aarstider-vinter-styles"))return;const C=document.createElement("style");C.id="aarstider-vinter-styles",C.textContent=`
        .vinter-view {
            max-width: 1120px;
            margin: 0 auto;
            padding: 1rem 1rem 4rem;
            color: #f8fafc;
            box-sizing: border-box;
        }
        .vinter-hero {
            text-align: center;
            margin: 0.75rem 0 1.4rem;
        }
        .vinter-hero-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.35rem 0.95rem;
            border-radius: 20px;
            background: rgba(56, 189, 248, 0.14);
            border: 1px solid rgba(56, 189, 248, 0.45);
            color: #7dd3fc;
            font-size: 0.82rem;
            font-weight: 800;
            margin-bottom: 0.65rem;
        }
        .vinter-hero h1 {
            margin: 0 0 0.5rem;
            font-size: 2rem;
            font-weight: 800;
            color: #ffffff;
        }
        .vinter-hero p {
            margin: 0 auto;
            max-width: 720px;
            color: #cbd5e1;
            font-size: 0.98rem;
            line-height: 1.55;
        }
        .vinter-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            justify-content: center;
            margin-bottom: 1.4rem;
        }
        .vinter-tab-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            padding: 0.62rem 1rem;
            border-radius: 12px;
            border: 1.5px solid rgba(255, 255, 255, 0.14);
            background: rgba(15, 23, 42, 0.75);
            color: #e2e8f0;
            font-weight: 700;
            font-size: 0.88rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .vinter-tab-btn:hover {
            border-color: #38bdf8;
            transform: translateY(-1px);
        }
        .vinter-tab-btn.active {
            background: linear-gradient(135deg, #0284c7, #0369a1);
            border-color: #7dd3fc;
            color: #ffffff;
            box-shadow: 0 6px 18px rgba(56, 189, 248, 0.28);
        }
        .vinter-panel { display: none; }
        .vinter-panel.active { display: block; }
        .vinter-card {
            background: rgba(15, 23, 42, 0.82);
            border: 1.5px solid rgba(255, 255, 255, 0.14);
            border-radius: 22px;
            padding: 1.35rem;
            margin-bottom: 1.4rem;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.32);
            box-sizing: border-box;
        }
        .vinter-toolbar {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 0.7rem;
            margin-bottom: 1rem;
        }
        .vinter-filters {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
        }
        .vinter-filter-btn {
            padding: 0.42rem 0.85rem;
            border-radius: 999px;
            border: 1.5px solid rgba(255, 255, 255, 0.16);
            background: rgba(30, 41, 59, 0.8);
            color: #e2e8f0;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
        }
        .vinter-filter-btn.active {
            border-color: #ffffff;
            background: #0284c7;
            color: #ffffff;
        }
        .vinter-stage-wrap {
            position: relative;
            width: 100%;
            border-radius: 16px;
            overflow: hidden;
            border: 1.5px solid rgba(255, 255, 255, 0.2);
            background: #09111f;
            touch-action: pan-x pan-y pinch-zoom;
        }
        .vinter-stage-inner {
            position: relative;
            width: 100%;
            transition: transform 0.25s ease;
            transform-origin: center center;
        }
        .vinter-stage-img {
            width: 100%;
            height: auto;
            display: block;
            user-select: none;
        }
        .vinter-pin {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 28px;
            height: 28px;
            border-radius: 50%;
            border: 2.5px solid #ffffff;
            color: #ffffff;
            font-size: 0.72rem;
            font-weight: 900;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.65);
            transition: transform 0.18s ease, box-shadow 0.18s ease;
            z-index: 5;
            padding: 0;
        }
        .vinter-pin:hover, .vinter-pin.active {
            transform: translate(-50%, -50%) scale(1.22);
            box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.4), 0 6px 16px rgba(0, 0, 0, 0.75);
            z-index: 15;
        }
        .vinter-pin.found {
            background: #22c55e !important;
            box-shadow: 0 0 0 5px rgba(34, 197, 94, 0.55);
            z-index: 20;
        }
        .vinter-pin.hidden-pin {
            opacity: 0.14;
            pointer-events: none;
        }
        .vinter-detail-box {
            margin-top: 1rem;
            padding: 1.15rem 1.25rem;
            border-radius: 16px;
            background: rgba(7, 13, 25, 0.85);
            border: 1.5px solid rgba(56, 189, 248, 0.35);
            text-align: left;
        }
        .vinter-pill-tag {
            display: inline-block;
            padding: 0.22rem 0.65rem;
            border-radius: 999px;
            font-size: 0.75rem;
            font-weight: 800;
        }
        .vinter-sort-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 0.85rem;
            margin-top: 1rem;
        }
        .vinter-sort-bucket {
            border-radius: 14px;
            padding: 0.9rem;
            background: rgba(7, 13, 25, 0.72);
            border: 1.5px dashed rgba(255, 255, 255, 0.22);
            cursor: pointer;
            transition: all 0.2s ease;
            text-align: left;
        }
        .vinter-sort-bucket:hover {
            border-style: solid;
            transform: translateY(-2px);
        }
        .vinter-chips-pool {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin: 0.85rem 0;
        }
        .vinter-chip {
            padding: 0.5rem 0.9rem;
            border-radius: 10px;
            border: 1.5px solid rgba(255, 255, 255, 0.22);
            background: rgba(30, 41, 59, 0.88);
            color: #f8fafc;
            font-weight: 700;
            font-size: 0.88rem;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .vinter-chip.selected {
            border-color: #fbbf24;
            background: rgba(245, 158, 11, 0.25);
            color: #fde68a;
        }
        .vinter-chip:disabled {
            opacity: 0.42;
            cursor: not-allowed;
        }
        .vinter-opt-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 0.65rem;
            margin: 0.85rem 0;
        }
        .vinter-opt-btn {
            display: flex;
            align-items: center;
            gap: 0.55rem;
            padding: 0.78rem 1rem;
            border-radius: 12px;
            border: 1.5px solid rgba(255, 255, 255, 0.16);
            background: rgba(30, 41, 59, 0.82);
            color: #f8fafc;
            font-weight: 700;
            font-size: 0.9rem;
            text-align: left;
            cursor: pointer;
            transition: all 0.16s ease;
        }
        .vinter-opt-btn:hover:not(:disabled) {
            border-color: #38bdf8;
            background: rgba(51, 65, 85, 0.9);
        }
        .vinter-opt-btn.correct {
            border-color: #22c55e;
            background: rgba(34, 197, 94, 0.22);
            color: #bbf7d0;
        }
        .vinter-opt-btn.incorrect {
            border-color: #ef4444;
            background: rgba(239, 68, 68, 0.22);
            color: #fecaca;
        }
        .vinter-glose {
            display: inline-block;
            padding: 0.05rem 0.38rem;
            border-radius: 6px;
            background: rgba(56, 189, 248, 0.18);
            border: 1px solid rgba(56, 189, 248, 0.45);
            color: #7dd3fc;
            font-weight: 700;
            cursor: pointer;
        }
        .vinter-slots-row {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 0.65rem;
            margin: 1rem 0;
        }
        .vinter-slot {
            min-height: 76px;
            padding: 0.65rem;
            border-radius: 12px;
            background: rgba(7, 13, 25, 0.82);
            border: 1.5px dashed rgba(255, 255, 255, 0.24);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            cursor: pointer;
            text-align: center;
        }
        .vinter-slot.filled {
            border-style: solid;
            background: rgba(30, 41, 59, 0.92);
        }
        .vinter-dialog-line {
            padding: 0.78rem 1rem;
            border-radius: 12px;
            border: 1.5px solid rgba(255, 255, 255, 0.15);
            background: rgba(30, 41, 59, 0.75);
            color: #f1f5f9;
            text-align: left;
            cursor: pointer;
            margin-bottom: 0.5rem;
            width: 100%;
            box-sizing: border-box;
            font-size: 0.92rem;
            line-height: 1.45;
        }
        .vinter-dialog-line.selected-order {
            border-color: #22c55e;
            background: rgba(34, 197, 94, 0.16);
        }
        .vinter-syllable-btn {
            padding: 0.65rem 1.05rem;
            border-radius: 12px;
            border: 1.5px solid rgba(255, 255, 255, 0.2);
            background: rgba(30, 41, 59, 0.85);
            color: #f8fafc;
            font-size: 1.05rem;
            font-weight: 800;
            cursor: pointer;
        }
        .vinter-syllable-btn.stressed {
            border-color: #f59e0b;
            background: rgba(245, 158, 11, 0.25);
            color: #fde68a;
        }
        .vinter-msg {
            margin-top: 0.75rem;
            padding: 0.85rem 1rem;
            border-radius: 12px;
            font-size: 0.92rem;
            line-height: 1.5;
        }
        .vinter-msg.ok {
            background: rgba(34, 197, 94, 0.16);
            border: 1px solid rgba(34, 197, 94, 0.5);
            color: #bbf7d0;
        }
        .vinter-msg.err {
            background: rgba(239, 68, 68, 0.16);
            border: 1px solid rgba(239, 68, 68, 0.45);
            color: #fecaca;
        }
        .vinter-primary-btn {
            padding: 0.65rem 1.2rem;
            border-radius: 11px;
            border: none;
            background: #0284c7;
            color: #ffffff;
            font-weight: 800;
            font-size: 0.9rem;
            cursor: pointer;
        }
        .vinter-secondary-btn {
            padding: 0.55rem 1rem;
            border-radius: 10px;
            border: 1.5px solid rgba(255, 255, 255, 0.2);
            background: rgba(30, 41, 59, 0.85);
            color: #e2e8f0;
            font-weight: 700;
            font-size: 0.85rem;
            cursor: pointer;
        }
        .vinter-tr {
            font-size: 0.82rem;
            color: #93c5fd;
            margin-top: 0.22rem;
            line-height: 1.45;
            font-weight: 500;
        }
        .vinter-tr-sent {
            font-size: 0.85rem;
            color: #93c5fd;
            margin-top: 0.3rem;
            line-height: 1.45;
            font-style: italic;
        }
        @media (max-width: 720px) {
            .vinter-slots-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .vinter-hero h1 { font-size: 1.55rem; }
            .vinter-card { padding: 1rem; }
            .vinter-pin { width: 22px; height: 22px; font-size: 0.64rem; }
        }
    `,document.head.appendChild(C)}function Bn(C,H,D={}){C.innerHTML="",In();const e=Yt()||"da",m=Tn(e)?' dir="rtl"':"",w=document.createElement("div");w.className="view-container vinter-view";const ue=document.createElement("div");ue.className="top-bar";const j=document.createElement("button");j.className="back-btn",j.textContent=`← ${N("back")||"Tilbage til Mit hverdagsliv"}`,j.onclick=()=>H("mit_hverdagsliv"),ue.appendChild(j),w.appendChild(ue);const P=document.createElement("div");P.className="vinter-hero",P.innerHTML=`
        <div class="vinter-hero-badge"${m}>❄️ ${X("hero_badge",e)}</div>
        <h1${m}>${X("hero_title",e)}</h1>
        <p${m}>${X("hero_desc",e)}</p>
    `,w.appendChild(P);const re=[{id:"tab_vrimmel",icon:"🔍",label:X("tab_1",e)},{id:"tab_detektiv",icon:"🕵️",label:X("tab_2",e)},{id:"tab_syn_ant",icon:"🔄",label:X("tab_3",e)},{id:"tab_historie",icon:"📖",label:X("tab_4",e)},{id:"tab_saetning",icon:"✍️",label:X("tab_5",e)},{id:"tab_dialog",icon:"💬",label:X("tab_6",e)},{id:"tab_tryk",icon:"🎯",label:X("tab_7",e)}],ne=String(D?.subPath||"").split("/").filter(Boolean).map(p=>{try{return decodeURIComponent(p)}catch{return p}}),Te=p=>{if(!p)return null;const V=String(p).trim().toLowerCase();return nr.find(te=>String(te.id||"").toLowerCase()===V||String(te.clean||"").toLowerCase()===V||String(te.word||"").toLowerCase()===V||String(te.num)===V)||null},qe=ne[0]||"",He=ne[1]||"",oe=re.some(p=>p.id===qe),S=Te(oe?He||D?.focusWord:qe||D?.focusWord);let et=oe?qe:"tab_vrimmel";const Ye=document.createElement("div");Ye.className="vinter-tabs",re.forEach(p=>{const V=document.createElement("button");V.type="button",V.className=`vinter-tab-btn ${p.id===et?"active":""}`,V.dataset.tab=p.id,V.textContent=`${p.icon} ${p.label}`,V.onclick=()=>ae(p.id),Ye.appendChild(V)}),w.appendChild(Ye);const De=document.createElement("div");w.appendChild(De);function _e(p,V=!1){const te=Yt(),fe=p?`/${encodeURIComponent(p.id)}`:"",Q=`#/${te}/mit_hverdagsliv_aarstider/${et}${et==="tab_vrimmel"?fe:""}`;window.location.hash!==Q&&(V?history.pushState(null,"",Q):history.replaceState(null,"",Q))}function ae(p){et=p,_e(p==="tab_vrimmel"?ie:null,!0),Ye.querySelectorAll(".vinter-tab-btn").forEach(V=>{V.classList.toggle("active",V.dataset.tab===p)}),De.querySelectorAll(".vinter-panel").forEach(V=>{V.classList.toggle("active",V.dataset.panel===p)})}function mt(p){const V=document.createElement("div");return V.className=`vinter-panel ${et===p?"active":""}`,V.dataset.panel=p,V}const at=mt("tab_vrimmel");let g="alle",ie=S||nr[0];const G=document.createElement("div");G.className="vinter-card",G.innerHTML=`
        <div class="vinter-toolbar">
            <div class="vinter-filters">
                <button type="button" class="vinter-filter-btn active" data-filter="alle"${m}>${X("wc_all",e)}</button>
                <button type="button" class="vinter-filter-btn" data-filter="substantiv" style="border-color:#22c55e66;"${m}>🟢 ${X("wc_sub",e)} (${nr.filter(p=>p.wordClass==="substantiv").length})</button>
                <button type="button" class="vinter-filter-btn" data-filter="verbum" style="border-color:#ef444466;"${m}>🔴 ${X("wc_vrb",e)} (${nr.filter(p=>p.wordClass==="verbum").length})</button>
                <button type="button" class="vinter-filter-btn" data-filter="adjektiv" style="border-color:#f9731666;"${m}>🟠 ${X("wc_adj",e)} (${nr.filter(p=>p.wordClass==="adjektiv").length})</button>
                <button type="button" class="vinter-filter-btn" data-filter="adverbium" style="border-color:#38bdf866;"${m}>🔵 ${X("wc_adv",e)} (${nr.filter(p=>p.wordClass==="adverbium").length})</button>
            </div>
        </div>
        <div class="vinter-stage-wrap">
            <div class="vinter-stage-inner" id="vinter-stage-inner">
                <img src="assets/vinter_vrimmel.jpg" alt="Vinter i Danmark vrimlebillede" class="vinter-stage-img" />
                <div id="vinter-pins-layer"></div>
            </div>
        </div>
        <div class="vinter-detail-box" id="vinter-detail-box"></div>
    `;const se=G.querySelector("#vinter-pins-layer"),pe=G.querySelector("#vinter-detail-box");xr(G.querySelector(".vinter-stage-wrap"),se,{lang:e});function Ae(p){const V=Pr[p.wordClass],te={substantiv:X("wc_sub",e),verbum:X("wc_vrb",e),adjektiv:X("wc_adj",e),adverbium:X("wc_adv",e)};pe.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.5rem;">
                <div style="font-size:1.25rem; font-weight:800; color:#ffffff;">${p.icon} ${p.num}. ${p.word}</div>
                <span class="vinter-pill-tag" style="background:${V.bg}; color:${V.color}; border:1px solid ${V.color};">${te[p.wordClass]||V.short}</span>
            </div>
            <div style="color:#94a3b8; font-size:0.85rem; margin-bottom:0.45rem;">${p.forms}</div>
            <p style="margin:0 0 0.25rem; color:#e2e8f0; line-height:1.5;">${p.definition}</p>
            ${Zr(`w${p.num}_def`,"vinter-tr",e)}
            <div style="font-size:0.86rem; color:#fde68a; margin:0.45rem 0;"><strong>${X("lbl_fixed",e)}</strong> ${p.fixedTerms}</div>
            <div style="font-size:0.94rem; color:#bae6fd; background:rgba(56,189,248,0.08); padding:0.55rem 0.8rem; border-radius:10px; border-left:3px solid ${V.color};">
                <div>"${p.sentence}"</div>
                ${Zr(`w${p.num}_sent`,"vinter-tr-sent",e)}
            </div>
        `}function Je(){se.innerHTML="",nr.forEach(p=>{const V=Pr[p.wordClass],te=document.createElement("button");te.type="button",te.className=`vinter-pin ${p.id===ie.id?"active":""} ${g!=="alle"&&p.wordClass!==g?"hidden-pin":""}`,te.style.left=`${p.x}%`,te.style.top=`${p.y}%`,te.style.background=V.color,te.textContent=p.num,te.title=`${p.word} (${V.short})`,te.onclick=()=>{ie=p,Ae(p),Je(),_e(p,!1)},se.appendChild(te)})}G.querySelectorAll(".vinter-filter-btn").forEach(p=>{p.onclick=()=>{g=p.dataset.filter,G.querySelectorAll(".vinter-filter-btn").forEach(V=>V.classList.remove("active")),p.classList.add("active"),Je()}}),Ae(ie),Je(),et==="tab_vrimmel"&&(_e(ie,!1),S&&requestAnimationFrame(()=>pe.scrollIntoView({behavior:"smooth",block:"nearest"}))),at.appendChild(G);const Ke=document.createElement("div");Ke.className="vinter-card",Ke.id="vinter-sort-card";const Re=Dt(nr),he=Re.length,Le={substantiv:[],verbum:[],adjektiv:[],adverbium:[]};let tt=0,B="";function ct(){const p=new Set(Object.values(Le).flat()),V=p.size;p.has(tt)&&(tt=Re.findIndex((R,A)=>!p.has(A)));const te=tt>=0?Re[tt]:null,fe={substantiv:X("wc_sub",e),verbum:X("wc_vrb",e),adjektiv:X("wc_adj",e),adverbium:X("wc_adv",e)};Ke.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.4rem;">
                <h3 style="margin:0; font-size:1.15rem; font-weight:800;"${m}>📦 ${X("fb_sort_title",e)} (${V}/${he})</h3>
                <button type="button" class="vinter-secondary-btn" id="vinter-sort-reset">🔄 ${X("btn_reset",e)}</button>
            </div>
            <p style="margin:0 0 0.85rem; color:#cbd5e1; font-size:0.9rem;"${m}>${X("fb_sort_prompt",e)}</p>
            <div class="vinter-chips-pool" id="vinter-sort-bank" style="padding:0.85rem; border-radius:14px; background:rgba(7,13,25,0.78); border:1px solid rgba(255,255,255,0.12);">
                ${Re.map((Q,R)=>{const A=p.has(R),F=R===tt;return`
                        <button type="button" class="vinter-chip ${F?"selected":""}" data-sidx="${R}" ${A?"disabled":""} style="${A?"text-decoration:line-through; opacity:0.35;":""}${F?"background:#f59e0b; color:#0f172a; border-color:#fef08a; box-shadow:0 0 0 3px rgba(245,158,11,0.35);":""}">
                            ${Q.icon} ${Q.word}
                        </button>
                    `}).join("")}
            </div>
            ${te?`
                <div style="margin:0.85rem 0; padding:0.75rem 1.1rem; border-radius:12px; background:rgba(245,158,11,0.16); border:1.5px solid #f59e0b; color:#fef3c7; font-size:1rem; font-weight:800; display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                    <span style="font-size:1.12rem; color:#ffffff;">${te.icon} ${te.word}</span>
                </div>
            `:`
                <div class="vinter-msg ok"${m}>🏆 ${X("fb_sort_done",e)}</div>
            `}
            <div class="vinter-sort-grid">
                ${Object.entries(Pr).map(([Q,R])=>`
                    <button type="button" class="vinter-sort-bucket" data-bucket="${Q}" style="border-color:${R.color}88; background:${R.bg};">
                        <div style="font-weight:800; color:${R.color}; margin-bottom:0.4rem;"${m}>${fe[Q]||R.label} (${Le[Q].length})</div>
                        <div style="font-size:0.84rem; color:#e2e8f0; line-height:1.45;">
                            ${Le[Q].map(A=>Re[A].word).join(" • ")||`<span${m}>${X("fb_sort_drop",e)}</span>`}
                        </div>
                    </button>
                `).join("")}
            </div>
            ${B?`<div class="vinter-msg ${B.startsWith("✓")?"ok":"err"}"${m}>${B}</div>`:""}
        `,Ke.querySelector("#vinter-sort-reset").onclick=()=>{Le.substantiv=[],Le.verbum=[],Le.adjektiv=[],Le.adverbium=[],tt=0,B="",ct()},Ke.querySelectorAll("#vinter-sort-bank .vinter-chip[data-sidx]").forEach(Q=>{Q.onclick=()=>{const R=Number(Q.dataset.sidx);p.has(R)||(tt=R,B="",ct())}}),te&&Ke.querySelectorAll(".vinter-sort-bucket").forEach(Q=>{Q.onclick=()=>{const R=Q.dataset.bucket;R===te.wordClass?(Le[R].push(tt),B=`✓ ${X("fb_sort_ok",e)} (${te.word})`):B=`${X("fb_sort_err",e)} - ${X(`w${te.num}_def`,e)}`,ct()}})}ct(),at.appendChild(Ke),De.appendChild(at);const ft=mt("tab_detektiv"),Ge=document.createElement("div");Ge.className="vinter-card";let Ie=0,Ue=0;function Ce(){if(Ie>=Er.length){Ge.innerHTML=`
                <div style="text-align:center; padding:1.5rem 0.5rem;">
                    <h2 style="margin:0 0 0.5rem;">🕵️ Alle 10 vinter-missioner er løst!</h2>
                    <p style="color:#cbd5e1; margin-bottom:1.1rem;">Du fandt <strong>${Ue}</strong> af <strong>${Er.length}</strong> rigtige i første forsøg.</p>
                    <button type="button" class="vinter-primary-btn" id="det-restart">Prøv billedjagten igen</button>
                </div>
            `,Ge.querySelector("#det-restart").onclick=()=>{Ie=0,Ue=0,Ce()};return}const p=Er[Ie],V=nr.find(A=>A.id===p.answerId);Ge.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.8rem;">
                <span class="vinter-pill-tag" style="background:rgba(56,189,248,0.16); color:#7dd3fc; border:1px solid #38bdf8;">Mission ${Ie+1} / ${Er.length}</span>
                <span style="font-weight:800; color:#fde68a;">Point: ${Ue}</span>
            </div>
            <h3 style="margin:0 0 0.4rem; font-size:1.2rem;"${m}>${X(`det${Ie+1}_p`,e)}</h3>
            <p style="margin:0 0 0.9rem; color:#94a3b8; font-size:0.88rem;"${m}>${X(`det${Ie+1}_h`,e)}</p>
            <div class="vinter-stage-wrap">
                <div class="vinter-stage-inner">
                    <img src="assets/vinter_vrimmel.jpg" alt="Detektiv vinterbillede" class="vinter-stage-img" />
                    <div id="det-pins-layer"></div>
                </div>
            </div>
            <div id="det-feedback-area"></div>
        `;const te=Ge.querySelector("#det-pins-layer");xr(Ge.querySelector(".vinter-stage-wrap"),te,{lang:e});const fe=Ge.querySelector("#det-feedback-area");let Q=!1,R=!1;nr.forEach(A=>{const F=document.createElement("button");F.type="button",F.className="vinter-pin",F.style.left=`${A.x}%`,F.style.top=`${A.y}%`,F.style.background="#0284c7",F.textContent="?",F.title="Klik for at gætte",F.onclick=()=>{Q||(A.id===p.answerId?(Q=!0,R||Ue++,F.classList.add("found"),F.textContent="✓",fe.innerHTML=`
                        <div class="vinter-msg ok"${m}>
                            <strong>${X("fb_correct",e)} (${V.word})</strong> – ${X(`w${V.num}_def`,e)}
                        </div>
                        <div style="margin-top:0.75rem;">
                            <button type="button" class="vinter-primary-btn" id="det-next">${X("btn_next",e)}</button>
                        </div>
                    `,fe.querySelector("#det-next").onclick=()=>{Ie++,Ce()}):(R=!0,F.style.background="#ef4444",F.textContent="✕",fe.innerHTML=`
                        <div class="vinter-msg err"${m}><strong>${A.word}</strong> (${X(`w${A.num}_def`,e)}) - ${X("det_wrong",e)}</div>
                    `))},te.appendChild(F)})}Ce(),ft.appendChild(Ge),De.appendChild(ft);const pt=mt("tab_syn_ant"),Fe=document.createElement("div");Fe.className="vinter-card";let We=0,be=0,Qe={};function bt(p){return Qe[p]||(Qe[p]=Dt($r[p].options)),Qe[p]}function At(){if(We>=$r.length){Fe.innerHTML=`
                <h3 style="margin:0 0 0.5rem;">🔄 Modsætninger & synonymer gennemført!</h3>
                <p style="color:#cbd5e1;">Du fik <strong>${be}</strong> ud af <strong>${$r.length}</strong> rigtige.</p>
                <button type="button" class="vinter-primary-btn" id="duel-restart">Prøv runden igen</button>
            `,Fe.querySelector("#duel-restart").onclick=()=>{We=0,be=0,Qe={},At()};return}const p=$r[We],V=bt(We);Fe.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
                <span class="vinter-pill-tag" style="background:rgba(249,115,22,0.16); color:#fdba74; border:1px solid #f97316;">Ordklasse: ${p.wordClass}</span>
                <span style="font-weight:800; color:#fde68a;">Opgave ${We+1}/${$r.length} • Point: ${be}</span>
            </div>
            <h3 style="margin:0 0 0.4rem;"${m}>${X("opp_prompt",e)} <span style="color:#7dd3fc;">"${p.word}"</span></h3>
            <div class="vinter-opt-grid" id="duel-opts"></div>
            <div id="duel-fb"></div>
        `;const te=Fe.querySelector("#duel-opts"),fe=Fe.querySelector("#duel-fb");let Q=!1;V.forEach((R,A)=>{const F=document.createElement("button");F.type="button",F.className="vinter-opt-btn",F.innerHTML=`<span>${String.fromCharCode(65+A)})</span> <span>${R}</span>`,F.onclick=()=>{if(Q)return;Q=!0;const c=R===p.correct;c&&be++,te.querySelectorAll(".vinter-opt-btn").forEach(Xe=>{Xe.disabled=!0,Xe.textContent.includes(p.correct)&&Xe.classList.add("correct")}),c||F.classList.add("incorrect"),fe.innerHTML=`
                    <div class="vinter-msg ${c?"ok":"err"}"${m}>
                        <strong>${c?X("fb_correct",e):`${X("opp_wrong_prefix",e)} "${p.correct}".`}</strong> ${X(`opp${We+1}_tip`,e)}
                    </div>
                    <div style="margin-top:0.7rem;">
                        <button type="button" class="vinter-primary-btn" id="duel-next">${X("btn_next",e)}</button>
                    </div>
                `,fe.querySelector("#duel-next").onclick=()=>{We++,At()}},te.appendChild(F)})}At(),pt.appendChild(Fe);const st=document.createElement("div");st.className="vinter-card";const xt=[{term:"kølig (+8° til +4°)",desc:"Man behøver typisk en efterårsjakke, når vinden blæser."},{term:"kold (+3° til 0°)",desc:"Luften bider let – nu skal vinterjakke og måske hue på."},{term:"frost / iskold (-1° til -7°)",desc:"Vandpytter og cykelstier fryser til glat is om natten."},{term:"bidende frost (under -8°)",desc:"Sjældnere i Danmark, men når blæsten rammer, føles det ekstra koldt – så er vanter og halstørklæde nødvendige!"}];let Nt=2;function vt(){st.innerHTML=`
            <h3 style="margin:0 0 0.4rem;"${m}>🌡️ ${X("scale_title",e)}</h3>
            <p style="margin:0 0 0.8rem; color:#cbd5e1; font-size:0.9rem;"${m}>${X("scale_instr",e)}</p>
            <div class="vinter-chips-pool">
                ${xt.map((p,V)=>`
                    <button type="button" class="vinter-chip ${V===Nt?"selected":""}" data-step="${V}">${p.term}</button>
                `).join("")}
            </div>
            <div class="vinter-msg ok"${m} style="border-color:#38bdf8; background:rgba(56,189,248,0.12); color:#e0f2fe;">
                <strong>${xt[Nt].term}:</strong> ${X(`scale${Nt}_desc`,e)}
            </div>
        `,st.querySelectorAll(".vinter-chip").forEach(p=>{p.onclick=()=>{Nt=Number(p.dataset.step),vt()}})}vt(),pt.appendChild(st),De.appendChild(pt);const ke=mt("tab_historie");let Ve=0;const Be=document.createElement("div");Be.className="vinter-card";let Se={};function O(){const p=rn[Ve],V=p.paragraphs.map(Q=>Q.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,(R,A,F)=>`<span class="vinter-glose" data-tip="${F.replace(/"/g,"&quot;")}">${A}</span>`));Be.innerHTML=`
            <div class="vinter-chips-pool" style="margin-top:0;">
                ${rn.map((Q,R)=>`
                    <button type="button" class="vinter-chip ${R===Ve?"selected":""}" data-si="${R}">${Q.title}</button>
                `).join("")}
            </div>
            <div style="margin:0.5rem 0 0.8rem; display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
                <span class="vinter-pill-tag" style="background:rgba(34,197,94,0.16); color:#4ade80; border:1px solid #22c55e;">Niveau ${p.level}</span>
                <span style="color:#94a3b8; font-size:0.88rem;"${m}>${X(`st${Ve+1}_sum`,e)} (${X("story_hint",e)})</span>
            </div>
            <div style="background:rgba(7,13,25,0.75); padding:1.15rem 1.25rem; border-radius:14px; border:1px solid rgba(255,255,255,0.12); line-height:1.78; font-size:1rem; color:#f1f5f9;">
                ${V.map(Q=>`<p style="margin:0 0 0.85rem;">${Q}</p>`).join("")}
            </div>
            <div id="story-glose-tip" style="margin-top:0.7rem;"></div>
            <div id="story-quiz-area" style="margin-top:1.2rem;"></div>
        `,Be.querySelectorAll(".vinter-chip[data-si]").forEach(Q=>{Q.onclick=()=>{Ve=Number(Q.dataset.si),O()}});const te=Be.querySelector("#story-glose-tip");Be.querySelectorAll(".vinter-glose").forEach(Q=>{Q.onclick=()=>{te.innerHTML=`<div class="vinter-msg ok" style="background:rgba(56,189,248,0.14); border-color:#38bdf8; color:#e0f2fe;"><strong>"${Q.textContent}":</strong> ${Q.dataset.tip}</div>`}});const fe=Be.querySelector("#story-quiz-area");p.quiz.forEach((Q,R)=>{const A=`${Ve}_${R}`;if(!Se[A]){const Ne=Dt(Q.options.map((wt,Vt)=>Vt));Se[A]={options:Ne.map(wt=>Q.options[wt]),correctIdx:Ne.indexOf(Q.correct)}}const F=Se[A],c=document.createElement("div");c.style.cssText="padding:0.9rem 1rem; border-radius:12px; background:rgba(30,41,59,0.55); margin-bottom:0.75rem; border:1px solid rgba(255,255,255,0.1);",c.innerHTML=`<div style="font-weight:800; margin-bottom:0.55rem;">Spørgsmål ${R+1}: ${Q.q}</div>`;const Xe=document.createElement("div");Xe.className="vinter-opt-grid";const lt=document.createElement("div");let or=!1;F.options.forEach((Ne,wt)=>{const Vt=document.createElement("button");Vt.type="button",Vt.className="vinter-opt-btn",Vt.innerHTML=`<span>${String.fromCharCode(65+wt)})</span> <span>${Ne}</span>`,Vt.onclick=()=>{if(or)return;or=!0;const Et=wt===F.correctIdx;Xe.querySelectorAll(".vinter-opt-btn").forEach((Ot,Ct)=>{Ot.disabled=!0,Ct===F.correctIdx&&Ot.classList.add("correct")}),Et||Vt.classList.add("incorrect"),lt.innerHTML=`<div class="vinter-msg ${Et?"ok":"err"}"${m}><strong>${Et?X("fb_correct",e):X("fb_wrong",e)}</strong> ${X(`st${Ve+1}_e${R+1}`,e)}</div>`},Xe.appendChild(Vt)}),c.appendChild(Xe),c.appendChild(lt),fe.appendChild(c)})}O(),ke.appendChild(Be),De.appendChild(ke);const zt=mt("tab_saetning"),Oe=document.createElement("div");Oe.className="vinter-card";let ut=0;const Tt=new Set;let a=[null,null,null,null];const Pe=[{label:"Hvem / Hvad?",grammar:"Subjekt (1)",color:"#22c55e"},{label:"Verbum",grammar:"Verbum (2)",color:"#ef4444"},{label:"Resten",grammar:"Objekt / Led (3)",color:"#f97316"},{label:"Hvor?",grammar:"Hvor? (4)",color:"#38bdf8"}];function yt(){const p=Or[ut];Oe.innerHTML=`
            <span class="vinter-pill-tag" style="background:rgba(56,189,248,0.16); color:#7dd3fc; border:1px solid #38bdf8; margin-bottom:0.6rem;"${m}>A. ${X("puz_title",e)}</span>
            <p style="margin:0 0 0.65rem; color:#94a3b8; font-size:0.86rem;"${m}>${X("puz_instr",e)}</p>
            <div class="vinter-chips-pool">
                ${Or.map((R,A)=>`
                    <button type="button" class="vinter-chip ${A===ut?"selected":""}" data-pi="${A}" style="${Tt.has(A)?"border-color:#22c55e;":""}">
                        ${Tt.has(A)?`✓ ${A+1}`:A+1}
                    </button>
                `).join("")}
            </div>
            <h3 style="margin:0.3rem 0 0.7rem;"${m}>${X(`puz${ut+1}_q`,e)}</h3>
            <div class="vinter-slots-row" id="vpz-slots"></div>
            <div class="vinter-chips-pool" id="vpz-bank"></div>
            <div id="vpz-fb"></div>
        `,Oe.querySelectorAll(".vinter-chip[data-pi]").forEach(R=>{R.onclick=()=>{ut=Number(R.dataset.pi),a=[null,null,null,null],yt()}});const V=Oe.querySelector("#vpz-slots"),te=Oe.querySelector("#vpz-bank"),fe=Oe.querySelector("#vpz-fb");function Q(){V.innerHTML="",Pe.forEach((R,A)=>{const F=document.createElement("div");F.className=`vinter-slot ${a[A]?"filled":""}`,F.style.borderColor=R.color,F.innerHTML=`
                    <div style="font-size:0.72rem; font-weight:800; color:${R.color};">${A+1}. ${R.grammar}</div>
                    <div style="font-weight:800; font-size:0.95rem; color:${a[A]?"#ffffff":"#64748b"};">${a[A]||R.label}</div>
                `,F.onclick=()=>{a[A]&&(a[A]=null,fe.innerHTML="",Q())},V.appendChild(F)}),te.innerHTML="",p.scrambled.forEach(R=>{const A=document.createElement("button");A.type="button",A.className="vinter-chip",A.textContent=R,A.disabled=a.includes(R),A.onclick=()=>{const F=a.indexOf(null);F!==-1&&(a[F]=R,Q(),a.includes(null)||(a.every((Xe,lt)=>Xe===p.correct[lt])?(Tt.add(ut),fe.innerHTML=`
                                <div class="vinter-msg ok"${m}><strong>${X("fb_correct",e)}</strong> "${a.join(" ")}"<br><span style="font-size:0.86rem; color:#d1fae5;">${X(`puz${ut+1}_tip`,e)}</span></div>
                                <div style="margin-top:0.65rem;"><button type="button" class="vinter-primary-btn" id="vpz-next">${X("btn_next",e)}</button></div>
                            `,fe.querySelector("#vpz-next").onclick=()=>{ut=(ut+1)%Or.length,a=[null,null,null,null],yt()}):(fe.innerHTML=`
                                <div class="vinter-msg err"${m}>${X("puz_err",e)}</div>
                                <div style="margin-top:0.55rem;"><button type="button" class="vinter-secondary-btn" id="vpz-reset">${X("btn_reset",e)}</button></div>
                            `,fe.querySelector("#vpz-reset").onclick=()=>{a=[null,null,null,null],fe.innerHTML="",Q()})))},te.appendChild(A)})}Q()}yt(),zt.appendChild(Oe);const nt=document.createElement("div");nt.className="vinter-card";const Lt=[{q:"1. Hvem eller hvad? (Subjekt på 1. plads)",color:"#22c55e",opts:["Jeg","Vi","Naboen","Børnene","Cyklisten"]},{q:"2. Hvad gør man? (Verbum på 2. plads)",color:"#ef4444",opts:["ser","nyder","finder","husker","oplever"]},{q:"3. Hvad? (Objekt / Rest på 3. plads)",color:"#f97316",opts:["den hvide sne","de tændte stearinlys","den glatte is","den store snemand","den hyggelige stemning"]},{q:"4. Hvor? (Sted på 4. plads til sidst)",color:"#38bdf8",opts:["på fortovet","ude i parken","inde i stuen","på cykelstien","ved den frosne sø"]}],s=["Vi","nyder","de tændte stearinlys","inde i stuen"];function K(){nt.innerHTML=`
            <span class="vinter-pill-tag" style="background:rgba(34,197,94,0.16); color:#4ade80; border:1px solid #22c55e; margin-bottom:0.6rem;"${m}>B. ${X("builder_title",e)}</span>
            <p style="margin:0.2rem 0 0.85rem; color:#cbd5e1; font-size:0.9rem;"${m}>${X("builder_instr",e)}</p>
            <div id="vb-rows"></div>
            <div style="margin-top:1rem; padding:1rem 1.2rem; border-radius:14px; background:rgba(7,13,25,0.88); border:1.5px solid rgba(56,189,248,0.45); font-size:1.15rem; font-weight:800; line-height:1.6;">
                <span style="color:#4ade80;">${s[0]}</span>
                <span style="color:#f87171;">${s[1]}</span>
                <span style="color:#fb923c;">${s[2]}</span>
                <span style="color:#7dd3fc;">${s[3]}</span>.
            </div>
        `;const p=nt.querySelector("#vb-rows");Lt.forEach((V,te)=>{const fe=document.createElement("div");fe.style.cssText=`margin-bottom:0.8rem; padding-left:0.75rem; border-left:3px solid ${V.color};`,fe.innerHTML=`<div style="font-size:0.86rem; font-weight:800; color:${V.color}; margin-bottom:0.35rem;">${V.q}</div>`;const Q=document.createElement("div");Q.className="vinter-chips-pool",Q.style.margin="0",V.opts.forEach(R=>{const A=document.createElement("button");A.type="button",A.className=`vinter-chip ${s[te]===R?"selected":""}`,A.textContent=R,A.onclick=()=>{s[te]=R,K()},Q.appendChild(A)}),fe.appendChild(Q),p.appendChild(fe)})}K(),zt.appendChild(nt),De.appendChild(zt);const x=mt("tab_dialog"),_=document.createElement("div");_.className="vinter-card";let $=0,ce=Dt(_r[0].lines.map((p,V)=>({...p,origIdx:V}))),y=[];function xe(p){$=p,ce=Dt(_r[p].lines.map((V,te)=>({...V,origIdx:te}))),y=[],de()}function de(){const p=_r[$],V=y.length===p.lines.length,te=V&&y.every((A,F)=>A.origIdx===F);_.innerHTML=`
            <div class="vinter-chips-pool" style="margin-top:0;">
                ${_r.map((A,F)=>`
                    <button type="button" class="vinter-chip ${F===$?"selected":""}" data-di="${F}">Dialog ${F+1}</button>
                `).join("")}
            </div>
            <h3 style="margin:0.35rem 0 0.25rem;">${p.title}</h3>
            <p style="margin:0 0 0.9rem; color:#94a3b8; font-size:0.9rem;"${m}>${X(`dlg${$+1}_ctx`,e)} ${X("dlg_instr",e)}</p>
            <div id="dlg-chosen" style="margin-bottom:0.85rem;"></div>
            <div id="dlg-pool"></div>
            <div id="dlg-fb"></div>
        `,_.querySelectorAll(".vinter-chip[data-di]").forEach(A=>{A.onclick=()=>xe(Number(A.dataset.di))});const fe=_.querySelector("#dlg-chosen");fe.innerHTML=y.length?y.map((A,F)=>`
                <div class="vinter-dialog-line selected-order" style="cursor:default;">
                    <strong>${F+1}. ${A.speaker}:</strong> "${A.text}"
                </div>
            `).join(""):`<div style="color:#64748b; font-size:0.88rem; margin-bottom:0.6rem;"${m}>(${X("dlg_empty",e)})</div>`;const Q=_.querySelector("#dlg-pool");ce.forEach(A=>{if(y.includes(A))return;const F=document.createElement("button");F.type="button",F.className="vinter-dialog-line",F.innerHTML=`<strong>${A.speaker}:</strong> "${A.text}"`,F.onclick=()=>{y.push(A),de()},Q.appendChild(F)});const R=_.querySelector("#dlg-fb");if(V){R.innerHTML=`
                <div class="vinter-msg ${te?"ok":"err"}"${m}>
                    ${te?`✓ ${X("dlg_ok",e)}`:X("dlg_err",e)}
                </div>
                <div style="margin-top:0.65rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
                    <button type="button" class="vinter-secondary-btn" id="dlg-reset">${X("btn_reset",e)}</button>
                    ${te&&$<_r.length-1?`<button type="button" class="vinter-primary-btn" id="dlg-next">${X("btn_next",e)}</button>`:""}
                </div>
            `,R.querySelector("#dlg-reset").onclick=()=>xe($);const A=R.querySelector("#dlg-next");A&&(A.onclick=()=>xe($+1))}}de(),x.appendChild(_),De.appendChild(x);const ee=mt("tab_tryk"),f=document.createElement("div");f.className="vinter-card";let Ee=0,Me=null;function Ze(){const p=nn[Ee];f.innerHTML=`
            <h3 style="margin:0 0 0.35rem;"${m}>🎯 ${X("stress_title",e)}</h3>
            <p style="margin:0 0 0.85rem; color:#cbd5e1; font-size:0.9rem;"${m}>${X("stress_instr",e)}</p>
            <div class="vinter-chips-pool">
                ${nn.map((fe,Q)=>`
                    <button type="button" class="vinter-chip ${Q===Ee?"selected":""}" data-sw="${Q}">${fe.word}</button>
                `).join("")}
            </div>
            <div style="margin:0.85rem 0 0.45rem; color:#94a3b8; font-size:0.88rem;"${m}>${X("lbl_meaning",e)} <strong style="color:#f8fafc;">${X(`str${Ee+1}_m`,e)}</strong> • <code>${p.ipa}</code></div>
            <div class="vinter-chips-pool" id="stress-syllables"></div>
            <div id="stress-fb"></div>
        `,f.querySelectorAll(".vinter-chip[data-sw]").forEach(fe=>{fe.onclick=()=>{Ee=Number(fe.dataset.sw),Me=null,Ze()}});const V=f.querySelector("#stress-syllables"),te=f.querySelector("#stress-fb");p.parts.forEach((fe,Q)=>{const R=document.createElement("button");R.type="button",R.className=`vinter-syllable-btn ${Me!==null&&Q===p.stressIdx?"stressed":""}`,R.textContent=fe.toLowerCase(),R.onclick=()=>{const A=Q===p.stressIdx;Me=A,V.querySelectorAll(".vinter-syllable-btn").forEach((F,c)=>{c===p.stressIdx&&F.classList.add("stressed")}),te.innerHTML=`
                    <div class="vinter-msg ${A?"ok":"err"}"${m}>
                        <strong>${A?X("fb_correct",e):`${X("stress_wrong_prefix",e)} "${p.parts[p.stressIdx]}".`}</strong> ${X(`str${Ee+1}_tip`,e)}
                    </div>
                `},V.appendChild(R)})}Ze(),ee.appendChild(f);const Kt=document.createElement("div");Kt.className="vinter-card",Kt.innerHTML='<h3 style="margin:0 0 0.35rem;">💬 Fri samtale & skriveøvelse om vinteren (med din egen AI)</h3><p style="margin:0; color:#cbd5e1; font-size:0.9rem;">Kopiér instruktionen herunder og øv vinter-samtale på dansk i Google Gemini eller ChatGPT.</p>',Kt.appendChild(yn({idPrefix:"vinter-ai",guideTitle:"Sådan træner du vinter-dansk med din gratis AI-lærer",stepsHtml:["Klik på <strong>Kopiér AI-instruktion</strong> herunder.","Åbn dit foretrukne gratis AI-værktøj (f.eks. <strong>Google Gemini</strong> eller <strong>ChatGPT</strong>).",'Indsæt hele instruktionen i chatten, skriv <strong>"hej"</strong>, vælg støttesprog, og svar på lærerens vinter-spørgsmål!'],promptLabel:"System-prompt: Vinter i Danmark (synlig instruktion)",promptText:Ln})),ee.appendChild(Kt),De.appendChild(ee),C.appendChild(w)}const Rr='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',An='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',fr='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',Nn='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',on='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',an='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="5" rx="1"/><rect x="14" y="16" width="7" height="5" rx="1"/><path d="M6.5 8v4a2 2 0 0 0 2 2h7a2 2 0 0 1 2 2"/></svg>',Mr='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',Dn='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',br={sted_by:{id:"sted_by",num:1,shortTitle:"1. Sted / by",labelKey:"box_q_sted_by",color:"#38bdf8",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Vi","Min familie"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["I dag","For to år siden","Nu"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["Her","I Odense","På min vej"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derfor","Heldigvis"]},at_clause:{labelKey:"cat_at_mening",mode:"at_clause",options:["Jeg er glad for, at","Jeg synes, at","Det er dejligt, at"]}},verbs:["bor","har boet","flyttede ind","trives"],atSubjects:["vi","jeg","min vej","bydelen"],atVerbs:["bor","er","ligger","har boet"],invertedSubjects:["jeg","vi","min familie"],objects:["i Odense på en stille vej","i en rolig bydel","her i to år","i en forstad tæt på byen","for to år siden"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi her er roligt",text:", fordi her er roligt"},{label:", men der er lidt trafik",text:", men der er lidt trafik"},{label:", og jeg trives godt her",text:", og jeg trives godt her"}],extensionsRel:[{label:", som ligger tæt på centrum",text:", som ligger tæt på centrum"},{label:", der er stille og tryg",text:", der er stille og tryg"},{label:", som vi hurtigt blev glade for",text:", som vi hurtigt blev glade for"}]},hus_lejlighed:{id:"hus_lejlighed",num:2,shortTitle:"2. Hus / lejlighed",labelKey:"box_q_hus_lejlighed",color:"#f59e0b",starts:{person:{labelKey:"cat_bolig_person",mode:"normal",options:["Jeg","Min lejlighed","Mit rækkehus","Min husleje"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["Om sommeren","Hver måned","Nu"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["På 2. sal","I stueetagen","På altanen"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Desuden","Derfor","Heldigvis"]},at_clause:{labelKey:"cat_at_mening",mode:"at_clause",options:["Jeg er glad for, at","Jeg synes, at","Jeg håber, at"]}},verbs:["bor","ligger","har","er","betaler"],atSubjects:["min lejlighed","mit hus","vi","jeg"],atVerbs:["har","ligger","er","kan sidde"],invertedSubjects:["jeg","vi","min lejlighed"],objects:["til leje i en lejlighed på 2. sal","i et rækkehus med en lille have","på 2. sal med en solrig altan","6.500 kroner om måneden","en altan, hvor vi drikker kaffe"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi huslejen er rimelig",text:", fordi huslejen er rimelig"},{label:", men der er ingen elevator",text:", men der er ingen elevator"},{label:", og vi sidder ofte på altanen",text:", og vi sidder ofte på altanen"}],extensionsRel:[{label:", som vender mod solen",text:", som vender mod solen"},{label:", der er nem at holde",text:", der er nem at holde"},{label:", som passer godt til os",text:", som passer godt til os"}]},vaerelser_m2:{id:"vaerelser_m2",num:3,shortTitle:"3. Værelser / m²",labelKey:"box_q_vaerelser_m2",color:"#10b981",starts:{person:{labelKey:"cat_rum_bolig",mode:"normal",options:["Min bolig","Min stue","Mit køkken","Mit soveværelse","Vi"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["Om aftenen","Hver uge","I hverdagen"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["I stuen","I køkkenet","I kælderen","I min entré"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Desuden","Derudover","Derfor"]},at_clause:{labelKey:"cat_at_mening",mode:"at_clause",options:["Jeg kan godt lide, at","Det er dejligt, at","Jeg synes, at"]}},verbs:["er","har","vasker","laver"],atSubjects:["stuen","køkkenet","boligen","mit soveværelse"],atVerbs:["er","har","giver"],invertedSubjects:["vi","jeg","der"],objects:["75 kvadratmeter og rummelig","tre værelser, et køkken og et badeværelse","stor og lys","en opvaskemaskine","tøj i vaskerummet i kælderen"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi der kommer meget dagslys ind",text:", fordi der kommer meget dagslys ind"},{label:", men min entré er lidt lille",text:", men min entré er lidt lille"},{label:", og der er god plads til os",text:", og der er god plads til os"}],extensionsRel:[{label:", som er lys og hyggelig",text:", som er lys og hyggelig"},{label:", der har bruser og god plads",text:", der har bruser og god plads"},{label:", som gør hverdagen nem",text:", som gør hverdagen nem"}]},alene_sammen:{id:"alene_sammen",num:4,shortTitle:"4. Alene / sammen med",labelKey:"box_q_alene_sammen",color:"#ec4899",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Vi","Min familie","Min mand og jeg"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["Om aftenen","I weekenden","Hver dag"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["Herhjemme","I stuen","I min lejlighed"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Desuden","Heldigvis","Derfor"]},at_clause:{labelKey:"cat_at_foelelse",mode:"at_clause",options:["Jeg er glad for, at","Jeg synes, at","Det er hyggeligt, at"]}},verbs:["bor","har","spiser","hygger os"],atSubjects:["vi","jeg","børnene","vores kat"],atVerbs:["bor","har","kan være","er"],invertedSubjects:["vi","jeg"],objects:["sammen med min mand og mine to børn","alene i min lejlighed","sammen med min familie","også en lille kat","aftensmad sammen i stuen"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi vi godt kan lide at være sammen",text:", fordi vi godt kan lide at være sammen"},{label:", selvom der nogle gange er larm",text:", selvom der nogle gange er larm"},{label:", og det er meget hyggeligt",text:", og det er meget hyggeligt"}],extensionsRel:[{label:", som giver liv i hjemmet",text:", som giver liv i hjemmet"},{label:", der elsker at ligge i sofaen",text:", der elsker at ligge i sofaen"},{label:", som jeg trives rigtig godt med",text:", som jeg trives rigtig godt med"}]},naboer:{id:"naboer",num:5,shortTitle:"5. Naboer",labelKey:"box_q_naboer",color:"#a855f7",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Mine naboer","Jeg","Vi","Min nabo"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["Om sommeren","Hver dag","I weekenden"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["I opgangen","I gården","I stueetagen"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derfor","Heldigvis","Desuden"]},at_clause:{labelKey:"cat_at_mening",mode:"at_clause",options:["Jeg er glad for, at","Jeg synes, at","Det er rart, at"]}},verbs:["er","hilser på","drikker","hjælper","bor"],atSubjects:["mine naboer","vi","opgangen"],atVerbs:["er","hilser på","hjælper"],invertedSubjects:["vi","jeg","mine naboer"],objects:["søde, rolige og hjælpsomme","mine naboer i opgangen","kaffe sammen i baggården","hinanden i hverdagen","alene i stueetagen"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi alle tager hensyn",text:", fordi alle tager hensyn"},{label:", men vi snakker ikke så tit",text:", men vi snakker ikke så tit"},{label:", og vi siger altid hej",text:", og vi siger altid hej"}],extensionsRel:[{label:", som altid smiler i opgangen",text:", som altid smiler i opgangen"},{label:", der er stille om aftenen",text:", der er stille om aftenen"},{label:", som vi kan låne sukker af",text:", som vi kan låne sukker af"}]},omraade:{id:"omraade",num:6,shortTitle:"6. Område",labelKey:"box_q_omraade",color:"#22c55e",starts:{person:{labelKey:"cat_omraade_person",mode:"normal",options:["Mit område","Jeg","Børnene","Der"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["Hver dag","Om sommeren","Til sidst"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["Tæt på min bolig","I nærheden","På legepladsen"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derfor","Alt i alt","Samtidig"]},at_clause:{labelKey:"cat_at_afrunding",mode:"at_clause",options:["Jeg er glad for, at","Jeg synes, at","Alt i alt føler jeg, at"]}},verbs:["er","ligger","bor","leger","er glad for"],atSubjects:["mit område","der","jeg","vi"],atVerbs:["er","ligger","har","bor"],invertedSubjects:["jeg","vi","der"],objects:["grønt og stille","tæt på indkøb og et busstoppested","en legeplads og gode cykelstier","på legepladsen","at bo i mit område"],extensionsConj:[{label:"Ingen udvidelse",text:""},{label:", fordi det er nemt til arbejde og sprogskole",text:", fordi det er nemt til arbejde og sprogskole"},{label:", men der er lidt langt til centrum",text:", men der er lidt langt til centrum"},{label:", og der er trygt for børn",text:", og der er trygt for børn"}],extensionsRel:[{label:", som ligger fem minutter væk",text:", som ligger fem minutter væk"},{label:", der gør hverdagen meget nem",text:", der gør hverdagen meget nem"},{label:", som jeg er rigtig glad for",text:", som jeg er rigtig glad for"}]}},sn=[{id:"possessive",titleKey:"rev_q1_title",questionKey:"rev_q1_text"},{id:"v2",titleKey:"rev_q2_title",questionKey:"rev_q2_text"},{id:"connectors",titleKey:"rev_q3_title",questionKey:"rev_q3_text"},{id:"mindmap",titleKey:"rev_q4_title",questionKey:"rev_q4_text"},{id:"whole",titleKey:"rev_q5_title",questionKey:"rev_q5_text"}];function Ht(C){return(C||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Kn(C,H){const D=Ht(C);return H?H==="possessive"?D.replace(/\b(min|mit|mine|vores)\s+([a-zæøå]+)/gi,'<mark class="sh-rev-mark">$1 $2</mark>'):H==="v2"?/^(jeg|vi|min|mit|mine|børnene|der)\b/i.test(C.trim())?D:`<mark class="sh-rev-mark">${D}</mark>`:H==="connectors"?D.replace(/\b(fordi|men|selvom|derfor|desuden|derudover|heldigvis|samtidig|og|så|som|der|at)\b/gi,'<mark class="sh-rev-mark">$1</mark>'):H==="whole"||H==="mindmap"?`<mark class="sh-rev-mark-soft">${D}</mark>`:D:D}function Vn(C,H){const D=[],e=[],m=C.map(oe=>oe.text),w=m.length;if(w===0)return[{title:u("hint_start_title",H),text:u("hint_start_text",H),link:{label:u("hint_start_link",H),localTab:"tab_mindmap"}}];const j=m.join(" ").toLowerCase();m.find(oe=>/\bmit\s+(lejlighed|stue|altan|husleje|opgang|entré|vej|bydel|familie|kat|hund)\b/i.test(oe)||/\bmin\s+(hus|rækkehus|køkken|soveværelse|badeværelse|område|kælderrum|vaskerum|kæledyr)\b/i.test(oe)||/\b(min|mit)\s+(naboer|værelser|børn)\b/i.test(oe))&&D.push({title:u("hint_poss_title",H),text:u("hint_poss_text",H),link:{label:u("hint_poss_link",H),localTab:"tab_possessiv"}}),m.find(oe=>/^(i dag|her|for to år siden|på 2\. sal|i stueetagen|om sommeren|i stuen|i køkkenet|i kælderen|i opgangen|i gården|tæt på min bolig|derfor|desuden|alt i alt)\s+(jeg|vi|min|mit|mine)\b/i.test(oe.trim()))&&D.push({title:u("hint_v2_title",H),text:u("hint_v2_text",H),link:{label:u("hint_v2_link",H),route:"ordstilling"}});const ne=["fordi","men","selvom","derfor","desuden"];for(let oe=1;oe<m.length;oe++){const S=m[oe-1].toLowerCase().match(/[a-zæøå]+/g)||[],et=m[oe].toLowerCase().match(/[a-zæøå]+/g)||[],Ye=ne.find(De=>S.includes(De)&&et.includes(De));if(Ye){const De=["men","selvom","og","som / der"].filter(_e=>_e!==Ye).slice(0,3).join("«, »");D.push({title:u("hint_repconn_title",H,{conn:Ye}),text:u("hint_repconn_text",H,{conn:Ye,alts:De}),link:{label:u("hint_repconn_link",H),route:"top_konjunktioner"}});break}}if(w>=2&&m.slice(-2).every(oe=>/^jeg\b/i.test(oe.trim()))&&D.push({title:u("hint_jeg_title",H),text:u("hint_jeg_text",H),link:{label:u("hint_jeg_link",H),route:"ordstilling"}}),D.length>0)return D.slice(0,3);const Te=/\b(fordi|men|selvom|og|så)\b/i.test(j),qe=/\b(som|der)\b/i.test(j),He=/,\s*at\b/i.test(j);return w>=2&&!Te&&e.length<2?e.push({title:u("hint_conj_title",H),text:u("hint_conj_text",H),link:{label:u("hint_conj_link",H),route:"top_konjunktioner"}}):w>=3&&!qe&&e.length<2?e.push({title:u("hint_rel_title",H),text:u("hint_rel_text",H),link:{label:u("hint_rel_link",H),route:"ordstilling"}}):w>=3&&!He&&e.length<2&&e.push({title:u("hint_at_title",H),text:u("hint_at_text",H),link:{label:u("hint_at_link",H),route:"top_konjunktioner"}}),e.length<2&&e.push({title:u("hint_self_title",H),text:u("hint_self_text",H),link:{label:u("hint_self_link",H),localTab:"tab_possessiv"}}),e.slice(0,2)}function On(){if(document.getElementById("mb-skrivevaerksted-styles"))return;const C=document.createElement("style");C.id="mb-skrivevaerksted-styles",C.textContent=`
        .mb-sw-root { color: #f1f5f9; }
        .mb-sw-main-tabs {
            display: inline-flex;
            flex-wrap: wrap;
            max-width: 100%;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 3px;
            gap: 4px;
            margin-bottom: 1.1rem;
        }
        .mb-sw-main-tab {
            background: transparent;
            border: none;
            color: #94a3b8;
            padding: 0.52rem 1.05rem;
            border-radius: 9px;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            transition: all 0.18s ease;
        }
        .mb-sw-main-tab:hover { color: #f1f5f9; }
        .mb-sw-main-tab.active {
            background: #2b6e78;
            color: #ffffff;
        }

        .mb-sw-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 16px;
            padding: 1.2rem 1.3rem;
            margin-bottom: 1.1rem;
        }
        .mb-sw-card-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.65rem;
            margin-bottom: 0.85rem;
        }
        .mb-sw-card-title {
            font-size: 0.82rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: #94a3b8;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            margin: 0;
        }
        .mb-sw-meta-pill {
            font-size: 0.78rem;
            font-weight: 600;
            color: #94a3b8;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            padding: 0.25rem 0.65rem;
            border-radius: 999px;
        }

        .mb-sw-progress-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-bottom: 0.85rem;
        }
        .mb-sw-box-pill {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #94a3b8;
            padding: 0.28rem 0.65rem;
            border-radius: 999px;
            font-size: 0.75rem;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            transition: all 0.15s ease;
        }
        .mb-sw-box-pill:hover { border-color: rgba(203, 213, 225, 0.4); color: #f1f5f9; }
        .mb-sw-box-pill.covered {
            background: rgba(43, 110, 120, 0.26);
            border-color: rgba(76, 155, 166, 0.7);
            color: #e2f5f7;
        }
        .mb-sw-box-pill.current {
            box-shadow: 0 0 0 2px rgba(76, 155, 166, 0.5);
            color: #ffffff;
        }
        .mb-sw-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            display: inline-block;
        }

        .mb-sw-keywords-strip {
            background: #101419;
            border: 1px solid rgba(76, 155, 166, 0.35);
            border-radius: 10px;
            padding: 0.55rem 0.85rem;
            margin-bottom: 0.9rem;
            font-size: 0.84rem;
            color: #cbd5e1;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.45rem;
        }
        .mb-sw-keywords-label {
            font-size: 0.74rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #7ec4ce;
        }

        .mb-sw-doc-surface {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 1.05rem 1.2rem;
            min-height: 82px;
            font-size: 1.06rem;
            line-height: 1.72;
            color: #f1f5f9;
        }
        .mb-sw-doc-empty { color: #64748b; font-style: italic; font-size: 0.94rem; }
        .mb-sw-doc-sentence {
            display: inline;
            padding: 0.08rem 0.2rem;
            border-radius: 5px;
            cursor: pointer;
            transition: background 0.15s ease;
        }
        .mb-sw-doc-sentence:hover { background: rgba(76, 155, 166, 0.22); }

        .sh-rev-mark {
            background: rgba(76, 155, 166, 0.32);
            color: #ffffff;
            padding: 0.06rem 0.28rem;
            border-radius: 4px;
            border-bottom: 1.5px solid #7ec4ce;
        }
        .sh-rev-mark-soft {
            background: rgba(76, 155, 166, 0.14);
            border-radius: 4px;
            padding: 0.04rem 0.16rem;
        }

        .mb-sw-inline-edit {
            margin-top: 0.75rem;
            background: #12171e;
            border: 1px solid rgba(76, 155, 166, 0.5);
            border-radius: 11px;
            padding: 0.7rem 0.85rem;
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            align-items: center;
        }
        .mb-sw-hints-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 0.7rem;
            margin-top: 0.85rem;
        }
        .mb-sw-hint-box {
            background: #12171e;
            border: 1px solid rgba(76, 155, 166, 0.42);
            border-left: 3px solid #4c9ba6;
            border-radius: 10px;
            padding: 0.7rem 0.9rem;
            display: flex;
            gap: 0.55rem;
            align-items: flex-start;
        }
        .mb-sw-hint-icon { color: #7ec4ce; margin-top: 2px; flex-shrink: 0; }
        .mb-sw-hint-title { font-size: 0.8rem; font-weight: 800; color: #7ec4ce; margin-bottom: 0.18rem; }
        .mb-sw-hint-text { font-size: 0.82rem; color: #cbd5e1; line-height: 1.45; }
        .mb-sw-hint-link {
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
        }
        .mb-sw-hint-link:hover { color: #bae6ed; text-decoration: underline; }

        .mb-sw-review-panel {
            margin-top: 0.9rem;
            background: #101419;
            border: 1px solid rgba(76, 155, 166, 0.48);
            border-radius: 13px;
            padding: 1rem 1.1rem;
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
        }
        .mb-sw-review-item {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 10px;
            padding: 0.7rem 0.85rem;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 0.75rem;
            cursor: pointer;
        }
        .mb-sw-review-item.focused { border-color: #4c9ba6; background: #172029; }
        .mb-sw-review-item.checked { opacity: 0.84; }
        .mb-sw-review-check-btn {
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
        .mb-sw-review-check-btn.done {
            background: rgba(43, 110, 120, 0.35);
            border-color: #4c9ba6;
            color: #e2f5f7;
        }

        .mb-sw-doc-actions {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 0.6rem;
            margin-top: 0.85rem;
        }
        .mb-sw-topic-select {
            background: #101419;
            border: 1px solid rgba(76, 155, 166, 0.45);
            color: #f1f5f9;
            padding: 0.45rem 0.85rem;
            border-radius: 10px;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
            max-width: 100%;
        }
        .mb-sw-flow-steps { display: flex; flex-direction: column; gap: 0.75rem; }
        .mb-sw-step {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 13px;
            padding: 0.9rem 1rem;
        }
        .mb-sw-step-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 0.65rem;
        }
        .mb-sw-step-num {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            font-size: 0.82rem;
            font-weight: 800;
            color: #f1f5f9;
        }
        .mb-sw-step-badge {
            width: 22px;
            height: 22px;
            border-radius: 6px;
            background: rgba(43, 110, 120, 0.35);
            border: 1px solid rgba(76, 155, 166, 0.55);
            color: #7ec4ce;
            font-size: 0.75rem;
            font-weight: 800;
            display: inline-flex;
            align-items: center;
            justify-content: center;
        }
        .mb-sw-v2-tag {
            font-size: 0.73rem;
            font-weight: 700;
            color: #7ec4ce;
            background: rgba(43, 110, 120, 0.22);
            border: 1px solid rgba(76, 155, 166, 0.4);
            padding: 0.18rem 0.55rem;
            border-radius: 6px;
        }
        .mb-sw-subtabs { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 0.6rem; }
        .mb-sw-subtab {
            background: transparent;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #94a3b8;
            padding: 0.28rem 0.65rem;
            border-radius: 8px;
            font-size: 0.77rem;
            font-weight: 700;
            cursor: pointer;
        }
        .mb-sw-subtab.active {
            background: rgba(43, 110, 120, 0.3);
            border-color: #4c9ba6;
            color: #f1f5f9;
        }
        .mb-sw-options { display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: center; }
        .mb-sw-chip {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #e2e8f0;
            padding: 0.42rem 0.8rem;
            border-radius: 999px;
            font-size: 0.83rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .mb-sw-chip:hover { border-color: #4c9ba6; color: #ffffff; }
        .mb-sw-chip.active { background: #2b6e78; border-color: #4c9ba6; color: #ffffff; }
        .mb-sw-input {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.2);
            border-radius: 9px;
            padding: 0.42rem 0.75rem;
            color: #f1f5f9;
            font-size: 0.84rem;
            min-width: 190px;
            flex: 1 1 200px;
            max-width: 340px;
        }
        .mb-sw-input:focus { outline: none; border-color: #4c9ba6; }
        .mb-sw-preview-bar {
            margin-top: 0.95rem;
            background: #12171e;
            border: 1.5px solid rgba(76, 155, 166, 0.55);
            border-radius: 13px;
            padding: 0.9rem 1.05rem;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 0.85rem;
        }
        .mb-sw-preview-text { font-size: 1.02rem; font-weight: 700; color: #f1f5f9; }
        .mb-sw-btn-primary {
            background: #2b6e78;
            border: 1px solid #3d8b96;
            color: #ffffff;
            padding: 0.54rem 1.05rem;
            border-radius: 10px;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .mb-sw-btn-primary:hover { background: #35838f; }
        .mb-sw-btn-ghost {
            background: transparent;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #cbd5e1;
            padding: 0.46rem 0.85rem;
            border-radius: 9px;
            font-size: 0.8rem;
            font-weight: 600;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            text-decoration: none;
        }
        .mb-sw-btn-ghost:hover { border-color: rgba(203, 213, 225, 0.45); color: #ffffff; }
        .mb-sw-btn-ghost:disabled { opacity: 0.4; cursor: not-allowed; }
        .mb-sw-prompt-box {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 0.95rem 1.1rem;
            max-height: 220px;
            overflow-y: auto;
            font-size: 0.82rem;
            line-height: 1.55;
            color: #cbd5e1;
            white-space: pre-wrap;
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        }
    `,document.head.appendChild(C)}function Pn({userKeywords:C,navigateFn:H,switchTab:D}){On(),xn();const e="lingcog_min_bolig_skrivevaerksted_v1";let m=[];try{const g=JSON.parse(localStorage.getItem(e)||"[]");Array.isArray(g)&&(m=g.map(ie=>typeof ie=="string"?{text:ie,boxId:null}:ie))}catch{}function w(){try{localStorage.setItem(e,JSON.stringify(m))}catch{}}let ue="workshop",j="sted_by",P="person",re="conj",ne=!1,Te=null,qe={},He=null,oe=wn(),S={};function et(g,ie=!1){const G=br[g];(!ie||!G.starts[P])&&(P="person"),re="conj",S={start:G.starts[P].options[0],verb:G.verbs[0],invSubj:G.invertedSubjects[0],atSubj:G.atSubjects[0],atVerb:G.atVerbs[0],object:G.objects[0],skipStep3:!1,ext:""}}et(j);function Ye(){const ie=br[j].starts[P]?.mode||"normal",G=[];ie==="at_clause"?(S.start.trim()&&G.push(S.start.trim()),S.atSubj.trim()&&G.push(S.atSubj.trim()),S.atVerb.trim()&&G.push(S.atVerb.trim()),S.object.trim()&&G.push(S.object.trim())):(S.start.trim()&&G.push(S.start.trim()),S.verb.trim()&&G.push(S.verb.trim()),ie==="inversion"&&S.invSubj.trim()&&G.push(S.invSubj.trim()),!(ie==="normal"&&S.skipStep3)&&S.object.trim()&&G.push(S.object.trim()));let se=G.join(" ").replace(/\s+/g," ").trim();if(!se)return"";if(se=se.charAt(0).toUpperCase()+se.slice(1),S.ext.trim()){const pe=S.ext.trim();se+=pe.startsWith(",")||pe.startsWith(".")?pe:" "+pe}return/[.!?]$/.test(se)||(se+="."),se}function De(g,ie,G,se){if(!g)return;const pe=()=>{ie.innerHTML=`${Mr}<span>${u("btn_copied",se)}</span>`,setTimeout(()=>{ie.innerHTML=G},2e3)};navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(g).then(pe).catch(()=>{})}const _e=document.createElement("div");_e.className="mb-sw-root";function ae(){const g=Yt()||"da",G=En(g)?' dir="rtl"':"";_e.innerHTML="";const se=document.createElement("div");se.className="mb-sw-main-tabs",se.innerHTML=`
            <button type="button" class="mb-sw-main-tab ${ue==="workshop"?"active":""}" data-swtab="workshop"${G}>
                ${an}<span>${u("subtab_workshop",g)}</span>
            </button>
            <button type="button" class="mb-sw-main-tab ${ue==="prompt"?"active":""}" data-swtab="prompt"${G}>
                ${Rr}<span>${u("subtab_prompt",g)}</span>
            </button>
        `,se.querySelectorAll("[data-swtab]").forEach(pe=>{pe.onclick=()=>{ue=pe.dataset.swtab,ae()}}),_e.appendChild(se),ue==="workshop"?mt(g,G):at(g,G)}function mt(g,ie){const G=br[j],se=G.starts[P]?.mode||"normal",pe=m.map(a=>a.text),Ae=pe.join(" ").trim()?pe.join(" ").trim().split(/\s+/).length:0,Je=Vn(m,g),Ke=new Set(m.map(a=>a.boxId).filter(Boolean)),Re=sn.filter(a=>qe[a.id]).length,he=document.createElement("div");he.className="mb-sw-card",he.innerHTML=`
            <div class="mb-sw-card-head">
                <h3 class="mb-sw-card-title"${ie}>${Rr}<span>${u("doc_title",g)}</span></h3>
                <span class="mb-sw-meta-pill"${ie}>${Ke.size} ${u("doc_meta_boxes",g)} · ${pe.length} ${pe.length===1?u("doc_meta_sent_one",g):u("doc_meta_sent_many",g)} · ${Ae} ${u("doc_meta_words",g)}</span>
            </div>

            <div class="mb-sw-progress-row">
                ${Object.values(br).map(a=>`
                    <button type="button" class="mb-sw-box-pill ${Ke.has(a.id)?"covered":""} ${a.id===j?"current":""}" data-pick-box="${a.id}"${ie}>
                        <span class="mb-sw-dot" style="background:${a.color};"></span>
                        <span>${k("box_"+a.id,g)}</span>
                        ${Ke.has(a.id)?Mr:""}
                    </button>
                `).join("")}
            </div>

            <div class="mb-sw-doc-surface" dir="ltr">
                ${m.length===0?`<span class="mb-sw-doc-empty"${ie}>${u("doc_empty",g)}</span>`:m.map((a,Pe)=>`<span class="mb-sw-doc-sentence" data-edit-idx="${Pe}" title="${Ht(u("doc_edit_title",g))}">${Kn(a.text,ne?Te:null)}</span>`).join(" ")}
            </div>

            ${He!==null&&m[He]!==void 0?`
                <div class="mb-sw-inline-edit">
                    <input type="text" class="mb-sw-input" id="mb-sw-inline-inp" dir="ltr" value="${Ht(m[He].text)}" style="flex:1; max-width:none;" />
                    <button type="button" class="mb-sw-btn-primary" id="mb-sw-inline-save" style="padding:0.4rem 0.8rem; font-size:0.78rem;">${u("btn_save_edit",g)}</button>
                    <button type="button" class="mb-sw-btn-ghost" id="mb-sw-inline-del" style="padding:0.38rem 0.7rem; font-size:0.76rem;">${on}<span>${u("btn_remove",g)}</span></button>
                    <button type="button" class="mb-sw-btn-ghost" id="mb-sw-inline-cancel" style="padding:0.38rem 0.7rem; font-size:0.76rem;">${u("btn_cancel",g)}</button>
                </div>
            `:""}

            ${ne?`
                <div class="mb-sw-review-panel"${ie}>
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                        <div>
                            <div style="font-size:0.88rem; font-weight:800; color:#f1f5f9;">${u("rev_title",g)}</div>
                            <div style="font-size:0.77rem; color:#94a3b8;">${u("rev_subtitle",g)}</div>
                        </div>
                        <span class="mb-sw-meta-pill">${Re} ${u("rev_checked_of",g)}</span>
                    </div>
                    ${sn.map(a=>{const Pe=!!qe[a.id],yt=Te===a.id;return`
                            <div class="mb-sw-review-item ${yt?"focused":""} ${Pe?"checked":""}" data-rev-focus="${a.id}">
                                <div>
                                    <div style="font-size:0.83rem; font-weight:800; color:${yt?"#7ec4ce":"#f1f5f9"}; margin-bottom:0.18rem;">${u(a.titleKey,g)}</div>
                                    <div style="font-size:0.81rem; color:#cbd5e1; line-height:1.45;">${u(a.questionKey,g)}</div>
                                </div>
                                <button type="button" class="mb-sw-review-check-btn ${Pe?"done":""}" data-rev-check="${a.id}">
                                    ${Mr}<span>${Pe?u("rev_btn_checked",g):u("rev_btn_check",g)}</span>
                                </button>
                            </div>
                        `}).join("")}
                </div>
            `:`
                <div class="mb-sw-hints-grid">
                    ${Je.map(a=>`
                        <div class="mb-sw-hint-box"${ie}>
                            <span class="mb-sw-hint-icon">${An}</span>
                            <div>
                                <div class="mb-sw-hint-title">${a.title}</div>
                                <div class="mb-sw-hint-text">${a.text}</div>
                                ${a.link?`<button type="button" class="mb-sw-hint-link" data-hint-route="${a.link.route||""}" data-hint-tab="${a.link.localTab||""}">${a.link.label}</button>`:""}
                            </div>
                        </div>
                    `).join("")}
                </div>
            `}

            <div class="mb-sw-doc-actions">
                <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                    <button type="button" class="mb-sw-btn-ghost" id="mb-sw-copy-btn" ${m.length===0?"disabled":""}>
                        ${fr}<span>${u("btn_copy_text",g)}</span>
                    </button>
                    <button type="button" class="mb-sw-btn-ghost" id="mb-sw-clear-btn" ${m.length===0?"disabled":""}>
                        ${on}<span>${u("btn_clear_text",g)}</span>
                    </button>
                </div>
                ${m.length>0?`
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                        <button type="button" class="${ne?"mb-sw-btn-ghost":"mb-sw-btn-primary"}" id="mb-sw-toggle-rev">
                            ${Mr}<span>${ne?u("btn_review_close",g):u("btn_review_open",g)}</span>
                        </button>
                        <button type="button" class="mb-sw-btn-primary" id="mb-sw-to-mindmap">
                            <span>${u("btn_to_mindmap",g)}</span><span>→</span>
                        </button>
                        <button type="button" class="mb-sw-btn-ghost" id="mb-sw-to-prompt">
                            <span>${u("btn_to_prompt",g)}</span><span>→</span>
                        </button>
                    </div>
                `:""}
            </div>
        `,he.querySelectorAll("[data-pick-box]").forEach(a=>{a.onclick=()=>{j=a.dataset.pickBox,et(j),ae()}}),he.querySelectorAll("[data-edit-idx]").forEach(a=>{a.onclick=()=>{He=parseInt(a.dataset.editIdx,10),ae()}}),he.querySelectorAll("[data-hint-route], [data-hint-tab]").forEach(a=>{a.onclick=()=>{a.dataset.hintTab&&typeof D=="function"?D(a.dataset.hintTab):a.dataset.hintRoute&&typeof H=="function"&&H(a.dataset.hintRoute)}});const Le=he.querySelector("#mb-sw-inline-save");if(Le){const a=()=>{const Pe=(he.querySelector("#mb-sw-inline-inp")?.value||"").trim();Pe?m[He].text=/[.!?]$/.test(Pe)?Pe:Pe+".":m.splice(He,1),He=null,w(),ae()};Le.onclick=a,he.querySelector("#mb-sw-inline-inp").onkeydown=Pe=>{Pe.key==="Enter"&&a()}}const tt=he.querySelector("#mb-sw-inline-del");tt&&(tt.onclick=()=>{m.splice(He,1),He=null,m.length===0&&(ne=!1),w(),ae()});const B=he.querySelector("#mb-sw-inline-cancel");B&&(B.onclick=()=>{He=null,ae()});const ct=he.querySelector("#mb-sw-toggle-rev");ct&&(ct.onclick=()=>{ne=!ne,Te=ne?"possessive":null,ae()}),he.querySelectorAll("[data-rev-focus]").forEach(a=>{a.onclick=()=>{Te=a.dataset.revFocus,ae()}}),he.querySelectorAll("[data-rev-check]").forEach(a=>{a.onclick=Pe=>{Pe.stopPropagation(),qe[a.dataset.revCheck]=!qe[a.dataset.revCheck],Te=a.dataset.revCheck,ae()}});const ft=he.querySelector("#mb-sw-copy-btn");ft&&m.length>0&&(ft.onclick=()=>De(pe.join(" "),ft,`${fr}<span>${u("btn_copy_text",g)}</span>`,g));const Ge=he.querySelector("#mb-sw-clear-btn");Ge&&(Ge.onclick=()=>{m=[],ne=!1,Te=null,qe={},He=null,w(),ae()});const Ie=he.querySelector("#mb-sw-to-mindmap");Ie&&(Ie.onclick=()=>{typeof D=="function"&&D("tab_mindmap")});const Ue=he.querySelector("#mb-sw-to-prompt");Ue&&(Ue.onclick=()=>{ue="prompt",ae()}),_e.appendChild(he);const Ce=document.createElement("div");Ce.className="mb-sw-card";const pt=Ye(),Fe=Dr({mode:se,startCategory:P,draft:S,enabled:oe}),We=re==="rel"?G.extensionsRel:G.extensionsConj,be=C&&C[j]?C[j]:"",Qe=Object.keys(br),bt=Qe.indexOf(j),At=bt>=0&&bt<Qe.length-1?br[Qe[bt+1]]:null,st=Ur(P),xt=oe&&st?`border-left: 3px solid ${st.dot};`:"",Nt=oe?`border-left: 3px solid ${Rt.verb.dot};`:"",vt={noun:u("col_noun",g),verb:u("col_verb",g),adj:u("col_adj",g),sted:u("col_sted",g),tid:u("col_tid",g),toggleOn:u("col_toggle_on",g),toggleOff:u("col_toggle_off",g)};Ce.innerHTML=`
            <div class="mb-sw-card-head">
                <h3 class="mb-sw-card-title"${ie}>${an}<span>${u("flow_title",g)}</span></h3>
                <select class="mb-sw-topic-select" id="mb-sw-box-select"${ie}>
                    ${Object.values(br).map(a=>`
                        <option value="${a.id}" ${a.id===j?"selected":""}>${u(a.labelKey,g)}</option>
                    `).join("")}
                </select>
            </div>

            ${be?`
                <div class="mb-sw-keywords-strip"${ie}>
                    <span class="mb-sw-keywords-label">${u("flow_kw_label",g)}</span>
                    <strong dir="ltr" style="color:#f1f5f9;">${Ht(be)}</strong>
                </div>
            `:""}

            ${$n(oe,vt)}

            <div class="mb-sw-flow-steps">
                <!-- TRIN 1 -->
                <div class="mb-sw-step" style="${xt}">
                    <div class="mb-sw-step-head"${ie}>
                        <span class="mb-sw-step-num"><span class="mb-sw-step-badge">1</span> ${u("step1_title",g)}</span>
                        ${se==="inversion"?`<span class="mb-sw-v2-tag">${u("step1_v2_tag",g)}</span>`:""}
                        ${se==="at_clause"?`<span class="mb-sw-v2-tag">${u("step1_at_tag",g)}</span>`:""}
                    </div>
                    <div class="mb-sw-subtabs">
                        ${Object.entries(G.starts).map(([a,Pe])=>{const yt=Ur(a),nt=oe&&yt?`<span class="ord-col-dot" style="background:${yt.dot}; margin-right:0.3rem;"></span>`:"";return`<button type="button" class="mb-sw-subtab ${P===a?"active":""}" data-scat="${a}"${ie} style="display:inline-flex; align-items:center;">${nt}${u(Pe.labelKey,g)}</button>`}).join("")}
                    </div>
                    <div class="mb-sw-options" dir="ltr">
                        ${G.starts[P].options.map(a=>`
                            <button type="button" class="mb-sw-chip ${S.start===a?"active":""}" data-start-opt="${a}" style="${Xt(st,S.start===a,oe)}">${a}</button>
                        `).join("")}
                        <input type="text" class="mb-sw-input" id="mb-sw-start-inp" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="${Ht(u("ph_start",g))}" value="${G.starts[P].options.includes(S.start)?"":Ht(S.start)}" />
                    </div>
                </div>

                <!-- TRIN 2 -->
                <div class="mb-sw-step" style="${Nt}">
                    <div class="mb-sw-step-head"${ie}>
                        <span class="mb-sw-step-num">
                            <span class="mb-sw-step-badge">2</span>
                            ${oe?`<span class="ord-col-dot" style="background:${Rt.verb.dot};"></span>`:""}
                            ${se==="at_clause"?u("step2_at",g):se==="inversion"?u("step2_inv",g):u("step2_normal",g)}
                        </span>
                    </div>
                    ${se==="at_clause"?`
                        <div class="mb-sw-options" dir="ltr" style="margin-bottom:0.5rem;">
                            <span${ie} style="font-size:0.75rem; color:${oe?Rt.noun.text:"#94a3b8"}; font-weight:700; margin-right:0.2rem; display:inline-flex; align-items:center; gap:0.28rem;">
                                ${oe?`<span class="ord-col-dot" style="background:${Rt.noun.dot};"></span>`:""}${u("lbl_who_what",g)}
                            </span>
                            ${G.atSubjects.map(a=>`
                                <button type="button" class="mb-sw-chip ${S.atSubj===a?"active":""}" data-atsubj="${a}" style="${Xt(Rt.noun,S.atSubj===a,oe)}">${a}</button>
                            `).join("")}
                        </div>
                        <div class="mb-sw-options" dir="ltr">
                            <span${ie} style="font-size:0.75rem; color:${oe?Rt.verb.text:"#94a3b8"}; font-weight:700; margin-right:0.2rem; display:inline-flex; align-items:center; gap:0.28rem;">
                                ${oe?`<span class="ord-col-dot" style="background:${Rt.verb.dot};"></span>`:""}${u("lbl_verb",g)}
                            </span>
                            ${G.atVerbs.map(a=>`
                                <button type="button" class="mb-sw-chip ${S.atVerb===a?"active":""}" data-atverb="${a}" style="${Xt(Rt.verb,S.atVerb===a,oe)}">${a}</button>
                            `).join("")}
                            <input type="text" class="mb-sw-input" id="mb-sw-atverb-inp" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="${Ht(u("ph_verb",g))}" value="${G.atVerbs.includes(S.atVerb)?"":Ht(S.atVerb)}" />
                        </div>
                    `:`
                        <div class="mb-sw-options" dir="ltr">
                            ${G.verbs.map(a=>`
                                <button type="button" class="mb-sw-chip ${S.verb===a?"active":""}" data-verb-opt="${a}" style="${Xt(Rt.verb,S.verb===a,oe)}">${a}</button>
                            `).join("")}
                            <input type="text" class="mb-sw-input" id="mb-sw-verb-inp" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="${Ht(u("ph_verb",g))}" value="${G.verbs.includes(S.verb)?"":Ht(S.verb)}" />
                        </div>
                        ${se==="inversion"?`
                            <div dir="ltr" style="margin-top:0.65rem; padding-top:0.65rem; border-top:1px dashed rgba(203,213,225,0.12); display:flex; flex-wrap:wrap; align-items:center; gap:0.4rem;">
                                <span${ie} style="font-size:0.75rem; color:${oe?Rt.noun.text:"#94a3b8"}; font-weight:700; display:inline-flex; align-items:center; gap:0.28rem;">
                                    ${oe?`<span class="ord-col-dot" style="background:${Rt.noun.dot};"></span>`:""}${u("lbl_place3_subj",g)}
                                </span>
                                ${G.invertedSubjects.map(a=>`
                                    <button type="button" class="mb-sw-chip ${S.invSubj===a?"active":""}" data-invsubj="${a}" style="${Xt(Rt.noun,S.invSubj===a,oe)}">${a}</button>
                                `).join("")}
                            </div>
                        `:""}
                    `}
                </div>

                <!-- TRIN 3 -->
                <div class="mb-sw-step" style="${se==="normal"&&S.skipStep3?"opacity:0.65;":""}">
                    <div class="mb-sw-step-head"${ie}>
                        <span class="mb-sw-step-num"><span class="mb-sw-step-badge">3</span> ${u("step3_title",g)}</span>
                        ${se==="normal"?`
                            <button type="button" class="mb-sw-chip" id="mb-sw-toggle-skip-step3" aria-pressed="${S.skipStep3?"true":"false"}" style="display:inline-flex; align-items:center; gap:0.35rem; padding:0.26rem 0.65rem; font-size:0.75rem; ${S.skipStep3?"border-color:#ef4444; background:rgba(239,68,68,0.18); color:#fecaca;":""}">
                                ${Dn}<span>${S.skipStep3?g==="en"?"Step 3 off":"Trin 3 slået fra":g==="en"?"Skip step 3":"Slå trin 3 fra"}</span>
                            </button>
                        `:""}
                    </div>
                    ${se==="normal"&&S.skipStep3?"":`
                        <div class="mb-sw-options" dir="ltr">
                            ${G.objects.map(a=>{const Pe=_n(a);return`<button type="button" class="mb-sw-chip ${S.object===a?"active":""}" data-obj-opt="${a}" style="${Xt(Pe,S.object===a,oe)}">${a}</button>`}).join("")}
                            <input type="text" class="mb-sw-input" id="mb-sw-obj-inp" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="${Ht(u("ph_obj",g))}" value="${G.objects.includes(S.object)?"":Ht(S.object)}" />
                        </div>
                    `}
                </div>

                <!-- TRIN 4 -->
                <div class="mb-sw-step">
                    <div class="mb-sw-step-head"${ie}>
                        <span class="mb-sw-step-num"><span class="mb-sw-step-badge">4</span> ${u("step4_title",g)}</span>
                    </div>
                    <div class="mb-sw-subtabs">
                        <button type="button" class="mb-sw-subtab ${re==="conj"?"active":""}" data-exttab="conj"${ie}>${u("ext_tab_conj",g)}</button>
                        <button type="button" class="mb-sw-subtab ${re==="rel"?"active":""}" data-exttab="rel"${ie}>${u("ext_tab_rel",g)}</button>
                    </div>
                    <div class="mb-sw-options" dir="ltr">
                        ${We.map(a=>`
                            <button type="button" class="mb-sw-chip ${S.ext===a.text?"active":""}" data-ext-opt="${a.text}">${a.text===""?u("ext_none",g):a.label}</button>
                        `).join("")}
                        <input type="text" class="mb-sw-input" id="mb-sw-ext-inp" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="${Ht(u("ph_ext",g))}" value="${We.some(a=>a.text===S.ext)?"":Ht(S.ext)}" />
                    </div>
                </div>
            </div>

            <div class="mb-sw-preview-bar">
                <div>
                    <div${ie} style="font-size:0.72rem; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; color:#7ec4ce; margin-bottom:0.2rem;">${u("preview_label",g)} (${k("box_"+G.id,g)})</div>
                    <div class="mb-sw-preview-text" id="mb-sw-preview-text" dir="ltr">${Fe||u("preview_empty",g)}</div>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center;">
                    <button type="button" class="mb-sw-btn-primary" id="mb-sw-add-btn" ${pt?"":"disabled"}>
                        ${Nn}<span>${u("btn_add_sentence",g)}</span>
                    </button>
                    ${At?`
                        <button type="button" class="mb-sw-btn-ghost" id="mb-sw-next-box-btn" title="${Ht(k("box_"+At.id,g))}">
                            <span>${u("btn_next_point",g)}</span><span>→</span>
                        </button>
                    `:""}
                </div>
            </div>
        `;const ke=Ce.querySelector("[data-toggle-color-codes]");ke&&(ke.onclick=()=>{oe=!oe,jn(oe),ae()});const Ve=()=>{const a=Ye(),Pe=Dr({mode:se,startCategory:P,draft:S,enabled:oe}),yt=Ce.querySelector("#mb-sw-preview-text"),nt=Ce.querySelector("#mb-sw-add-btn");yt&&(yt.innerHTML=Pe||u("preview_empty",g)),nt&&(nt.disabled=!a)};Ce.querySelector("#mb-sw-box-select").onchange=a=>{j=a.target.value,et(j),ae()},Ce.querySelectorAll("[data-scat]").forEach(a=>{a.onclick=()=>{P=a.dataset.scat,S.start=G.starts[P].options[0],ae()}}),Ce.querySelectorAll("[data-start-opt]").forEach(a=>{a.onclick=()=>{S.start=a.dataset.startOpt,ae()}});const Be=Ce.querySelector("#mb-sw-start-inp");Be&&(Be.oninput=a=>{S.start=a.target.value,Ve()}),Ce.querySelectorAll("[data-verb-opt]").forEach(a=>{a.onclick=()=>{S.verb=a.dataset.verbOpt,ae()}});const Se=Ce.querySelector("#mb-sw-verb-inp");Se&&(Se.oninput=a=>{S.verb=a.target.value,Ve()}),Ce.querySelectorAll("[data-invsubj]").forEach(a=>{a.onclick=()=>{S.invSubj=a.dataset.invsubj,ae()}}),Ce.querySelectorAll("[data-atsubj]").forEach(a=>{a.onclick=()=>{S.atSubj=a.dataset.atsubj,ae()}}),Ce.querySelectorAll("[data-atverb]").forEach(a=>{a.onclick=()=>{S.atVerb=a.dataset.atverb,ae()}});const O=Ce.querySelector("#mb-sw-atverb-inp");O&&(O.oninput=a=>{S.atVerb=a.target.value,Ve()}),Ce.querySelectorAll("[data-obj-opt]").forEach(a=>{a.onclick=()=>{S.object=a.dataset.objOpt,ae()}});const zt=Ce.querySelector("#mb-sw-obj-inp");zt&&(zt.oninput=a=>{S.object=a.target.value,Ve()}),Ce.querySelectorAll("[data-exttab]").forEach(a=>{a.onclick=()=>{re=a.dataset.exttab,ae()}}),Ce.querySelectorAll("[data-ext-opt]").forEach(a=>{a.onclick=()=>{S.ext=a.dataset.extOpt,ae()}});const Oe=Ce.querySelector("#mb-sw-ext-inp");Oe&&(Oe.oninput=a=>{S.ext=a.target.value,Ve()});const ut=Ce.querySelector("#mb-sw-toggle-skip-step3");ut&&(ut.onclick=()=>{S.skipStep3=!S.skipStep3,ae()}),Ce.querySelector("#mb-sw-add-btn").onclick=()=>{const a=Ye();a&&(m.push({text:a,boxId:j}),w(),et(j,!0),ae())};const Tt=Ce.querySelector("#mb-sw-next-box-btn");Tt&&At&&(Tt.onclick=()=>{j=At.id,et(j),ae()}),_e.appendChild(Ce)}function at(g,ie){const G=m.map(Je=>Je.text).join(" ").trim(),se=document.createElement("div");se.className="mb-sw-card",se.innerHTML=`
            <div class="mb-sw-card-head">
                <h3 class="mb-sw-card-title"${ie}>${Rr}<span>${u("prompt_title",g)}</span></h3>
            </div>
            ${G?`
                <div style="background:#101419; border:1px solid rgba(76,155,166,0.45); border-radius:12px; padding:0.9rem 1rem; margin-bottom:0.95rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.45rem;">
                        <span${ie} style="font-size:0.75rem; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; color:#7ec4ce;">${u("prompt_draft_label",g)}</span>
                        <button type="button" class="mb-sw-btn-ghost" id="mb-sw-copy-draft" style="padding:0.3rem 0.65rem; font-size:0.76rem;">
                            ${fr}<span>${u("btn_copy_my_text",g)}</span>
                        </button>
                    </div>
                    <div dir="ltr" style="font-size:0.95rem; color:#f1f5f9; line-height:1.6;">${Ht(G)}</div>
                </div>
            `:`
                <p${ie} style="margin:0 0 0.9rem; font-size:0.86rem; color:#94a3b8;">${u("prompt_empty",g)}</p>
            `}
            <p${ie} style="margin:0 0 0.7rem; font-size:0.85rem; color:#cbd5e1; line-height:1.5;">
                ${Ht(u("prompt_step1",g))}<br/>
                ${Ht(u("prompt_step2",g))}
            </p>
            <div class="mb-sw-prompt-box" dir="ltr">${Ht(tn)}</div>
            <div style="display:flex; flex-wrap:wrap; gap:0.55rem; margin-top:0.9rem;">
                <button type="button" class="mb-sw-btn-primary" id="mb-sw-copy-prompt">${fr}<span>${u("btn_copy_prompt",g)}</span></button>
                <a class="mb-sw-btn-ghost" href="https://chat.openai.com/" target="_blank" rel="noopener">${u("btn_open_chatgpt",g)}</a>
                <a class="mb-sw-btn-ghost" href="https://gemini.google.com/" target="_blank" rel="noopener">${u("btn_open_gemini",g)}</a>
                <a class="mb-sw-btn-ghost" href="https://claude.ai/" target="_blank" rel="noopener">${u("btn_open_claude",g)}</a>
            </div>
        `;const pe=se.querySelector("#mb-sw-copy-draft");pe&&(pe.onclick=()=>De(G,pe,`${fr}<span>${u("btn_copy_my_text",g)}</span>`,g));const Ae=se.querySelector("#mb-sw-copy-prompt");Ae&&(Ae.onclick=()=>De(tn,Ae,`${fr}<span>${u("btn_copy_prompt",g)}</span>`,g)),_e.appendChild(se)}return ae(),_e.refreshFromMindmap=()=>ae(),_e}const Sn="lingcog_min_bolig_udtale_v1",Rn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',Jn='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',ln='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',Fn='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function qr(C){return(C||"").toLowerCase().replace(/[.,!?;:»«"()–-]/g," ").replace(/\s+/g," ").trim()}function Hr(C){return(C||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function dn(C,H=.88){if(!("speechSynthesis"in window)||!C)return;window.speechSynthesis.cancel();const D=new SpeechSynthesisUtterance(C);D.lang="da-DK",D.rate=H,window.speechSynthesis.speak(D)}function Wn(C,H){const D=C.trim().split(/\s+/).filter(Boolean),e=qr(H).split(/\s+/).filter(Boolean),m=qr(C),w=qr(H),ue=D.map(P=>{const re=qr(P);if(!re)return{word:P,score:100};let ne=0;for(const Te of e)if(Te===re){ne=100;break}else if(re.length>2&&(Te.includes(re)||re.includes(Te))){const qe=Math.min(Te.length,re.length)/Math.max(Te.length,re.length);ne=Math.max(ne,Math.round(qe*90))}return{word:P,score:ne}});let j=ue.length>0?Math.round(ue.reduce((P,re)=>P+re.score,0)/ue.length):0;return w&&(w.includes(m)||m.includes(w)&&w.length>=Math.max(4,m.length-3))&&(j=100,ue.forEach(P=>{P.score=100})),{overallScore:j,wordData:ue,transcript:H}}function Un(){if(document.getElementById("mb-udtale-tab-styles"))return;const C=document.createElement("style");C.id="mb-udtale-tab-styles",C.textContent=`
        .mb-ud-root { color: #f1f5f9; }
        .mb-ud-header-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 16px;
            padding: 1.15rem 1.25rem;
            margin-bottom: 1rem;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
        }
        .mb-ud-title {
            margin: 0 0 0.2rem;
            font-size: 1.05rem;
            font-weight: 800;
            color: #f1f5f9;
        }
        .mb-ud-sub {
            margin: 0;
            font-size: 0.84rem;
            color: #94a3b8;
            line-height: 1.45;
        }
        .mb-ud-pill {
            font-size: 0.78rem;
            font-weight: 700;
            color: #7ec4ce;
            background: #101419;
            border: 1px solid rgba(76, 155, 166, 0.4);
            padding: 0.28rem 0.72rem;
            border-radius: 999px;
        }
        .mb-ud-list {
            display: flex;
            flex-direction: column;
            gap: 0.9rem;
        }
        .mb-ud-box {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.1rem 1.2rem;
            transition: border-color 0.2s ease;
        }
        .mb-ud-box.passed {
            border-color: rgba(34, 197, 94, 0.55);
        }
        .mb-ud-box-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.6rem;
        }
        .mb-ud-cat-tag {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            font-size: 0.75rem;
            font-weight: 800;
            padding: 0.2rem 0.6rem;
            border-radius: 999px;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #cbd5e1;
        }
        .mb-ud-sentence {
            font-size: 1.14rem;
            font-weight: 700;
            color: #ffffff;
            line-height: 1.55;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 12px;
            padding: 0.85rem 1rem;
            margin-bottom: 0.8rem;
        }
        .mb-ud-controls {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            align-items: center;
        }
        .mb-ud-btn-mic {
            background: #2b6e78;
            border: 1px solid #3d8b96;
            color: #ffffff;
            padding: 0.52rem 1.05rem;
            border-radius: 10px;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            transition: all 0.16s ease;
        }
        .mb-ud-btn-mic:hover { background: #35838f; }
        .mb-ud-btn-mic.listening {
            background: #dc2626;
            border-color: #f87171;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.28);
        }
        .mb-ud-btn-ghost {
            background: transparent;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #cbd5e1;
            padding: 0.48rem 0.85rem;
            border-radius: 9px;
            font-size: 0.8rem;
            font-weight: 600;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
        }
        .mb-ud-btn-ghost:hover { border-color: #4c9ba6; color: #ffffff; }

        /* Visuel cirkulær feedback fra LegMedVokalerView (haardt_r) */
        .mb-ud-feedback {
            margin-top: 0.95rem;
            padding-top: 0.9rem;
            border-top: 1px solid rgba(203, 213, 225, 0.12);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.85rem;
        }
        .mb-ud-ring-wrap {
            position: relative;
            width: 112px;
            height: 112px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .mb-ud-ring-svg {
            width: 112px;
            height: 112px;
            transform: rotate(-90deg);
        }
        .mb-ud-ring-score {
            position: absolute;
            font-size: 1.55rem;
            font-weight: 800;
            color: #ffffff;
            letter-spacing: -0.02em;
        }
        .mb-ud-word-chips {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 0.45rem;
            width: 100%;
        }
        .mb-ud-word-chip {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 0.35rem 0.7rem;
            border-radius: 8px;
            min-width: 58px;
        }
        .mb-ud-heard {
            font-size: 0.82rem;
            color: #94a3b8;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 9px;
            padding: 0.45rem 0.8rem;
            width: 100%;
            box-sizing: border-box;
            text-align: center;
        }
        .mb-ud-empty {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.4rem 1.3rem;
            text-align: center;
            color: #cbd5e1;
        }
    `,document.head.appendChild(C)}function Jr(C){try{localStorage.setItem(Sn,JSON.stringify(C||[]))}catch{}}function Gn({boxMetaMap:C,getImportedCandidates:H,switchTab:D}){Un();const e=window.SpeechRecognition||window.webkitSpeechRecognition;let m=null;e&&(m=new e,m.lang="da-DK",m.interimResults=!1,m.maxAlternatives=1);let w=[],ue={},j=null,P={};function re(){try{const He=JSON.parse(localStorage.getItem(Sn)||"[]");if(Array.isArray(He)&&He.length>0){w=He;return}}catch{}w=[]}re();const ne=document.createElement("div");ne.className="mb-ud-root";function Te(He){if(!m){P[He]="Talegenkendelse understøttes ikke i denne browser (prøv Chrome eller Safari). Du kan stadig lytte og gentage højt.",qe();return}if(j===He){try{m.stop()}catch{}j=null,qe();return}if(j!==null)try{m.stop()}catch{}window.speechSynthesis?.cancel(),j=He,delete P[He],qe(),m.onresult=oe=>{const S=oe.results?.[0]?.[0]?.transcript||"",et=w[He]?.text||"";ue[He]=Wn(et,S),j=null,qe()},m.onerror=oe=>{j=null,P[He]=oe?.error==="not-allowed"?"Mikrofon-adgang blev afvist. Tillad mikrofonen i browseren for at få visuel udtale-feedback.":"Kunne ikke høre noget - prøv at trykke Tal nu igen og tal tydeligt tæt på mikrofonen.",qe()},m.onend=()=>{j===He&&(j=null,qe())};try{m.start()}catch{j=null,qe()}}function qe(){const He=Yt()||"da",oe=vn(He)?' dir="rtl"':"",S=He==="en",et=w.filter((_e,ae)=>(ue[ae]?.overallScore||0)>=80).length;ne.innerHTML="";const Ye=document.createElement("div");if(Ye.className="mb-ud-header-card",Ye.innerHTML=`
            <div${oe}>
                <h3 class="mb-ud-title">${S?"7. Practice pronunciation":"7. Træn udtale"}</h3>
                <p class="mb-ud-sub">${S?"Listen to each sentence, press Speak now, and get visual word-by-word pronunciation feedback.":"Lyt til hver sætning, tryk på »Tal nu«, og få visuel ord-for-ord feedback på din udtale."}</p>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center;">
                ${w.length>0?`<span class="mb-ud-pill">${S?"Passed":"Bestået"}: ${et} / ${w.length}</span>`:""}
                <button type="button" class="mb-ud-btn-ghost" id="mb-ud-import-now">
                    ${ln}<span>${S?"Import from Mindmap / Writing":"Hent sætninger fra Fane 5–6"}</span>
                </button>
            </div>
        `,Ye.querySelector("#mb-ud-import-now").onclick=()=>{const _e=typeof H=="function"?H():[];_e.length>0?(w=_e,ue={},P={},Jr(w),qe()):typeof D=="function"&&D("tab_mindmap")},ne.appendChild(Ye),w.length===0){const _e=document.createElement("div");_e.className="mb-ud-empty",_e.innerHTML=`
                <p style="margin:0 0 0.9rem; font-size:0.92rem; line-height:1.55;">
                    ${S?"No sentences imported yet. Go to <strong>6. Mindmap (Del 1)</strong> and press <em>Import sentences to 7. Practice pronunciation</em> - or import directly below.":"Der er ingen sætninger importeret endnu. Gå til <strong>6. Mindmap (Del 1)</strong> og tryk på <em>Importér til 7. Træn udtale</em> - eller hent dem direkte herunder."}
                </p>
                <div style="display:flex; justify-content:center; flex-wrap:wrap; gap:0.55rem;">
                    <button type="button" class="mb-ud-btn-mic" id="mb-ud-empty-import">${ln}<span>${S?"Import sentences now":"Importér sætninger nu"}</span></button>
                    <button type="button" class="mb-ud-btn-ghost" id="mb-ud-empty-goto6">${S?"Go to 6. Mindmap →":"Gå til 6. Mindmap →"}</button>
                </div>
            `,_e.querySelector("#mb-ud-empty-import").onclick=()=>{const ae=typeof H=="function"?H():[];ae.length>0&&(w=ae,Jr(w),qe())},_e.querySelector("#mb-ud-empty-goto6").onclick=()=>{typeof D=="function"&&D("tab_mindmap")},ne.appendChild(_e);return}const De=document.createElement("div");De.className="mb-ud-list",w.forEach((_e,ae)=>{const mt=_e.boxId&&C?C[_e.boxId]:null,at=ue[ae],g=j===ae,ie=at&&at.overallScore>=80,G=document.createElement("div");G.className=`mb-ud-box ${ie?"passed":""}`;let se="";if(at){let pe="#ef4444",Ae="drop-shadow(0 0 10px rgba(239, 68, 68, 0.7))";at.overallScore>=80?(pe="#22c55e",Ae="drop-shadow(0 0 10px rgba(34, 197, 94, 0.7))"):at.overallScore>30&&(pe="#eab308",Ae="drop-shadow(0 0 10px rgba(234, 179, 8, 0.7))");const Je=46,Ke=2*Math.PI*Je,Re=Ke-at.overallScore/100*Ke;se=`
                    <div class="mb-ud-feedback">
                        <div class="mb-ud-ring-wrap">
                            <svg class="mb-ud-ring-svg" viewBox="0 0 112 112" aria-hidden="true">
                                <circle cx="56" cy="56" r="${Je}" fill="none" stroke="rgba(203,213,225,0.14)" stroke-width="8"></circle>
                                <circle cx="56" cy="56" r="${Je}" fill="none" stroke="${pe}" stroke-width="8" stroke-linecap="round"
                                    stroke-dasharray="${Ke.toFixed(2)}" stroke-dashoffset="${Re.toFixed(2)}"
                                    style="filter:${Ae}; transition: stroke-dashoffset 0.55s ease;"></circle>
                            </svg>
                            <span class="mb-ud-ring-score">${at.overallScore}%</span>
                        </div>
                        <div class="mb-ud-word-chips" dir="ltr">
                            ${at.wordData.map(he=>{let Le="rgba(239, 68, 68, 0.15)",tt="rgba(239, 68, 68, 0.5)",B="#fca5a5";return he.score>=80?(Le="rgba(34, 197, 94, 0.18)",tt="rgba(34, 197, 94, 0.6)",B="#86efac"):he.score>30&&(Le="rgba(234, 179, 8, 0.18)",tt="rgba(234, 179, 8, 0.6)",B="#fde047"),`
                                    <div class="mb-ud-word-chip" style="background:${Le}; border:1px solid ${tt};">
                                        <span style="font-size:0.9rem; font-weight:700; color:#ffffff;">${Hr(he.word)}</span>
                                        <span style="font-size:0.72rem; font-weight:800; color:${B}; margin-top:2px;">${he.score}%</span>
                                    </div>
                                `}).join("")}
                        </div>
                        ${at.transcript?`
                            <div class="mb-ud-heard" dir="ltr">
                                ${S?"Heard:":"Systemet hørte:"} <strong style="color:#f1f5f9;">»${Hr(at.transcript)}«</strong>
                            </div>
                        `:""}
                    </div>
                `}G.innerHTML=`
                <div class="mb-ud-box-head">
                    <span class="mb-ud-cat-tag" style="${mt?`border-color:${mt.border}; color:${mt.color};`:""}">
                        <span>#${ae+1}</span>
                        ${mt?`<span>· ${k("box_"+_e.boxId,He)}</span>`:""}
                    </span>
                    ${ie?`<span style="color:#4ade80; font-size:0.78rem; font-weight:800; display:inline-flex; align-items:center; gap:0.25rem;">${Fn}<span>${S?"Great!":"Godt udtalt"}</span></span>`:""}
                </div>
                <div class="mb-ud-sentence" dir="ltr">${Hr(_e.text)}</div>
                <div class="mb-ud-controls">
                    <button type="button" class="mb-ud-btn-mic ${g?"listening":""}" data-ud-mic="${ae}">
                        ${Rn}<span>${g?S?"Listening...":"Lytter...":S?"Speak now":"Tal nu"}</span>
                    </button>
                    <button type="button" class="mb-ud-btn-ghost" data-ud-listen="${ae}">
                        ${Jn}<span>${S?"Listen":"Lyt"}</span>
                    </button>
                    <button type="button" class="mb-ud-btn-ghost" data-ud-slow="${ae}">
                        <span>${S?"Slow":"Langsom"}</span>
                    </button>
                </div>
                ${P[ae]?`<div style="margin-top:0.65rem; font-size:0.8rem; color:#fca5a5;">${Hr(P[ae])}</div>`:""}
                ${se}
            `,G.querySelector(`[data-ud-mic="${ae}"]`).onclick=()=>Te(ae),G.querySelector(`[data-ud-listen="${ae}"]`).onclick=()=>dn(_e.text,.9),G.querySelector(`[data-ud-slow="${ae}"]`).onclick=()=>dn(_e.text,.66),De.appendChild(G)}),ne.appendChild(De)}return qe(),ne.importAndRefresh=He=>{Array.isArray(He)&&He.length>0?(w=He,ue={},P={},Jr(w)):re(),qe()},ne}const Gt={sted_by:{id:"sted_by",num:1,title:"1. Sted / by",color:"#38bdf8",border:"rgba(56, 189, 248, 0.78)",bg:"rgba(56, 189, 248, 0.16)",oralQuestion:"Hvor bor du?",modelSentence:"Jeg bor i Odense på en stille vej. Jeg har boet her i to år."},hus_lejlighed:{id:"hus_lejlighed",num:2,title:"2. Hus / lejlighed",color:"#f59e0b",border:"rgba(245, 158, 11, 0.78)",bg:"rgba(245, 158, 11, 0.16)",oralQuestion:"Bor du i hus eller lejlighed?",modelSentence:"Jeg bor i en lejlighed på 2. sal. Jeg har en altan."},vaerelser_m2:{id:"vaerelser_m2",num:3,title:"3. Værelser / m²",color:"#10b981",border:"rgba(16, 185, 129, 0.78)",bg:"rgba(16, 185, 129, 0.16)",oralQuestion:"Hvor stor er din bolig?",modelSentence:"Min lejlighed er 75 kvadratmeter. Den har tre værelser, et køkken og et badeværelse."},alene_sammen:{id:"alene_sammen",num:4,title:"4. Alene / sammen med",color:"#ec4899",border:"rgba(236, 72, 153, 0.78)",bg:"rgba(236, 72, 153, 0.16)",oralQuestion:"Hvem bor du sammen med?",modelSentence:"Jeg bor sammen med min mand og mine to børn."},naboer:{id:"naboer",num:5,title:"5. Naboer",color:"#a855f7",border:"rgba(168, 85, 247, 0.78)",bg:"rgba(168, 85, 247, 0.16)",oralQuestion:"Hvordan er dine naboer?",modelSentence:"Mine naboer er søde og rolige. Vi hilser i opgangen."},omraade:{id:"omraade",num:6,title:"6. Område",color:"#22c55e",border:"rgba(34, 197, 94, 0.78)",bg:"rgba(34, 197, 94, 0.16)",oralQuestion:"Hvordan er dit område?",modelSentence:"Mit område er grønt og stille. Jeg bor tæt på indkøb og bus."}},ur=[{num:1,id:"b1_forstad_bydel",word:"en bydel / en forstad",shortLabel:"bydel / forstad",gender:"en",possessive:"min bydel",forms:"bydelen · bydele",mindmapBox:"sted_by",x:87,y:16,meaning:"Et kvarter i byen (bydel) eller tæt uden for byen (forstad).",sentence:"Jeg bor i en rolig bydel.",stikord:"Odense · rolig bydel"},{num:2,id:"b2_stille_vej",word:"en stille vej",shortLabel:"en stille vej",gender:"en",possessive:"min vej",forms:"vejen · veje",mindmapBox:"sted_by",x:11,y:91,meaning:"En vej uden meget trafik og larm.",sentence:"Jeg bor på en stille vej.",stikord:"stille vej · lidt trafik"},{num:3,id:"b3_flytte_ind",word:"at flytte ind",shortLabel:"at flytte ind",gender:"-",possessive:"-",forms:"flytter ind · flyttede ind · er flyttet ind",mindmapBox:"sted_by",x:58,y:80,meaning:"At begynde at bo i en ny bolig.",sentence:"Vi flyttede ind for to år siden.",stikord:"flyttede ind 2024 · 2 år"},{num:4,id:"b4_lejlighed",word:"en lejlighed (til leje)",shortLabel:"en lejlighed",gender:"en",possessive:"min lejlighed",forms:"lejligheden · lejligheder",mindmapBox:"hus_lejlighed",x:24,y:10,meaning:"En bolig i en bygning med flere familier.",sentence:"Jeg bor til leje i en lejlighed.",stikord:"lejlighed · til leje"},{num:5,id:"b5_raekkehus",word:"et rækkehus",shortLabel:"et rækkehus",gender:"et",possessive:"mit rækkehus",forms:"rækkehuset · rækkehuse",mindmapBox:"hus_lejlighed",x:10,y:44,meaning:"Et hus bygget sammen med nabohusene, tit med en lille have.",sentence:"Min søster bor i et rækkehus.",stikord:"rækkehus · lille have"},{num:6,id:"b6_etage_2sal",word:"i stueetagen / på 2. sal",shortLabel:"stueetagen / 2. sal",gender:"en",possessive:"min etage",forms:"i stueetagen · på 1. sal · på 2. sal",mindmapBox:"hus_lejlighed",x:19,y:66,meaning:"Nederst hedder i stueetagen. Ovenover hedder på 1. sal og 2. sal.",sentence:"Min lejlighed ligger på 2. sal.",stikord:"2. sal (eller: stueetagen)"},{num:7,id:"b7_altan",word:"en altan",shortLabel:"en altan",gender:"en",possessive:"min altan",forms:"altanen · altaner",mindmapBox:"hus_lejlighed",x:14,y:48,meaning:"En lille plads ude foran en lejlighed, hvor man kan sidde i solen.",sentence:"Vi drikker kaffe på min altan.",stikord:"altan · sol · blomster"},{num:8,id:"b8_husleje",word:"en husleje",shortLabel:"en husleje",gender:"en",possessive:"min husleje",forms:"huslejen · huslejer",mindmapBox:"hus_lejlighed",x:66,y:14,meaning:"De penge man betaler hver måned for en lejebolig.",sentence:"Min husleje er 6.500 kroner.",stikord:"husleje 6.500 kr."},{num:9,id:"b9_kvadratmeter",word:"kvadratmeter (m²) & rummelig",shortLabel:"kvadratmeter (m²)",gender:"en",possessive:"-",forms:"75 kvadratmeter · rummelig = god plads",mindmapBox:"vaerelser_m2",x:38,y:10,meaning:'Viser hvor stor boligen er. "m²" udtales kvadratmeter.',sentence:"Min bolig er 75 kvadratmeter.",stikord:"75 m² · rummelig"},{num:10,id:"b10_stue_lys",word:"en lys stue",shortLabel:"en lys stue",gender:"en",possessive:"min stue",forms:"stuen · stuer",mindmapBox:"vaerelser_m2",x:23,y:38,meaning:'Rummet med sofa og bord. "Lys" betyder meget dagslys.',sentence:"Min stue er stor og lys.",stikord:"lys stue · sofa"},{num:11,id:"b11_koekken_opvaskemaskine",word:"et køkken & en opvaskemaskine",shortLabel:"køkken & opvaskemaskine",gender:"et",possessive:"mit køkken",forms:"køkkenet · en opvaskemaskine",mindmapBox:"vaerelser_m2",x:45,y:43,meaning:"Rummet hvor man laver mad og vasker op.",sentence:"Mit køkken har en opvaskemaskine.",stikord:"køkken · opvaskemaskine"},{num:12,id:"b12_sovevaerelse",word:"et soveværelse",shortLabel:"et soveværelse",gender:"et",possessive:"mit soveværelse",forms:"soveværelset · et børneværelse · flere værelser",mindmapBox:"vaerelser_m2",x:29,y:21,meaning:"Rummet med seng. Alle ord med -værelse er et-ord (mit).",sentence:"Mit soveværelse er stille.",stikord:"soveværelse · børneværelse"},{num:13,id:"b13_badevaerelse",word:"et badeværelse",shortLabel:"et badeværelse",gender:"et",possessive:"mit badeværelse",forms:"badeværelset · badeværelser",mindmapBox:"vaerelser_m2",x:45,y:20,meaning:"Rummet med toilet, vask og bruser.",sentence:"Mit badeværelse har en bruser.",stikord:"badeværelse · bruser"},{num:14,id:"b14_entre",word:"en entré",shortLabel:"en entré",gender:"en",possessive:"min entré",forms:"entréen · entréer",mindmapBox:"vaerelser_m2",x:39,y:66,meaning:"Det lille rum ved døren til sko og jakker.",sentence:"Mine sko står i min entré.",stikord:"lille entré"},{num:15,id:"b15_vaskerum_kaelder",word:"et vaskerum (i kælderen)",shortLabel:"vaskerum (kælder)",gender:"et",possessive:"vores vaskerum",forms:"vaskerummet · kælderen · mit kælderrum",mindmapBox:"vaerelser_m2",x:27,y:88,meaning:"Et fælles rum i kælderen med vaskemaskiner.",sentence:"Vi vasker tøj i vaskerummet.",stikord:"vaskerum · kælder"},{num:16,id:"b16_sammen_med_familie",word:"at bo sammen med",shortLabel:"bo sammen med",gender:"-",possessive:"min familie / mine børn",forms:"jeg bor sammen med...",mindmapBox:"alene_sammen",x:31,y:41,meaning:"At dele bolig med familie, kæreste eller venner.",sentence:"Jeg bor sammen med min familie.",stikord:"mand / kone · 2 børn"},{num:17,id:"b17_bo_alene",word:"at bo alene",shortLabel:"at bo alene",gender:"-",possessive:"min bolig",forms:"jeg bor alene",mindmapBox:"alene_sammen",x:26,y:67,meaning:"At være den eneste person i boligen.",sentence:"Min nabo bor alene i stueetagen.",stikord:"bor alene · stille"},{num:18,id:"b18_kaeledyr",word:"et kæledyr (kat / hund)",shortLabel:"et kæledyr",gender:"et",possessive:"mit kæledyr / min kat",forms:"kæledyret · en kat · en hund",mindmapBox:"alene_sammen",x:33,y:53,meaning:"Et dyr som bor hjemme hos familien.",sentence:"Vi har en lille kat.",stikord:"kat (eller: ingen dyr)"},{num:19,id:"b19_opgang_hilse",word:"en opgang & at hilse",shortLabel:"en opgang",gender:"en",possessive:"min opgang",forms:"opgangen · hilser · hilste",mindmapBox:"naboer",x:56,y:35,meaning:"Den fælles trappe i bygningen. Man siger hej til naboerne.",sentence:"Jeg hilser på mine naboer i opgangen.",stikord:"opgang · hilser"},{num:20,id:"b20_hjaelpsom_soed",word:"sød, hjælpsom & rolig",shortLabel:"søde & rolige naboer",gender:"-",possessive:"mine naboer",forms:"søde · hjælpsomme · rolige (flertal)",mindmapBox:"naboer",x:59,y:55,meaning:"Gode ord til at beskrive venlige og stille naboer.",sentence:"Mine naboer er søde og hjælpsomme.",stikord:"søde · hjælpsomme · rolige"},{num:21,id:"b21_baggaard_nabohygge",word:"en gård / en baggård",shortLabel:"en baggård",gender:"en",possessive:"vores gård",forms:"gården · baggården",mindmapBox:"naboer",x:74,y:55,meaning:"Det grønne udeområde bag bygningen til alle beboere.",sentence:"Vi drikker kaffe med naboer i gården.",stikord:"gård · kaffe om sommeren"},{num:22,id:"b22_groent_omraade_legeplads",word:"et grønt område & en legeplads",shortLabel:"grønt område & legeplads",gender:"et",possessive:"mit område",forms:"området · en legeplads · legepladsen",mindmapBox:"omraade",x:72,y:38,meaning:"Et kvarter med træer, græs og plads til børn.",sentence:"Mit område er grønt og har en legeplads.",stikord:"grønt område · legeplads"},{num:23,id:"b23_taet_paa_indkoeb",word:"tæt på indkøb",shortLabel:"tæt på indkøb",gender:"-",possessive:"-",forms:"tæt på (kort vej) · langt fra (lang vej)",mindmapBox:"omraade",x:75,y:78,meaning:"Der er kort vej til supermarked og butikker.",sentence:"Jeg bor tæt på indkøb.",stikord:"tæt på Netto · 5 min."},{num:24,id:"b24_offentlig_transport_bus",word:"et busstoppested",shortLabel:"busstoppested",gender:"et",possessive:"mit busstoppested",forms:"busstoppestedet · en cykelsti",mindmapBox:"omraade",x:88,y:74,meaning:"Stedet hvor bussen stopper. Nemt til arbejde og sprogskole.",sentence:"Der er et busstoppested tæt på.",stikord:"bus · tæt på · cykelsti"}],lr=[{num:1,boxId:"sted_by",q:"Hvor bor du?",correct:["Jeg","bor","i en lejlighed","i Odense."],scrambled:["i Odense.","bor","Jeg","i en lejlighed"]},{num:2,boxId:"sted_by",q:"Hvor længe har I boet her?",correct:["Vi","har boet","på en stille vej","i to år."],scrambled:["i to år.","på en stille vej","Vi","har boet"]},{num:3,boxId:"hus_lejlighed",q:"Hvilken etage bor du på?",correct:["Min lejlighed","ligger","på 2. sal","i byen."],scrambled:["i byen.","ligger","på 2. sal","Min lejlighed"]},{num:4,boxId:"hus_lejlighed",q:"Hvad laver I på altanen?",correct:["Vi","drikker","kaffe","på altanen."],scrambled:["på altanen.","kaffe","Vi","drikker"]},{num:5,boxId:"vaerelser_m2",q:"Hvor stor er din bolig?",correct:["Min bolig","er","75 kvadratmeter","og lys."],scrambled:["og lys.","75 kvadratmeter","Min bolig","er"]},{num:6,boxId:"vaerelser_m2",q:"Hvor vasker I tøj?",correct:["Vi","vasker","tøj","i kælderen."],scrambled:["i kælderen.","Vi","vasker","tøj"]},{num:7,boxId:"alene_sammen",q:"Hvem bor du sammen med?",correct:["Jeg","bor","med min familie","i Odense."],scrambled:["i Odense.","med min familie","bor","Jeg"]},{num:8,boxId:"alene_sammen",q:"Hvordan bor din nabo?",correct:["Min nabo","bor","alene","i stueetagen."],scrambled:["i stueetagen.","alene","Min nabo","bor"]},{num:9,boxId:"naboer",q:"Hvad gør du i opgangen?",correct:["Jeg","hilser","på mine naboer","i opgangen."],scrambled:["i opgangen.","hilser","på mine naboer","Jeg"]},{num:10,boxId:"naboer",q:"Hvordan er dine naboer?",correct:["Mine naboer","er","søde og rolige","hver dag."],scrambled:["hver dag.","søde og rolige","er","Mine naboer"]},{num:11,boxId:"omraade",q:"Hvor leger børnene?",correct:["Børnene","leger","sammen","på legepladsen."],scrambled:["på legepladsen.","sammen","Børnene","leger"]},{num:12,boxId:"omraade",q:"Hvad ligger tæt på?",correct:["Mit område","ligger","tæt på indkøb","og bus."],scrambled:["og bus.","Mit område","tæt på indkøb","ligger"]}],vr=[{num:1,noun:"lejlighed",answer:"min",ruleKey:"pd_en",sentence:"Jeg er glad for ___ lejlighed."},{num:2,noun:"hus",answer:"mit",ruleKey:"pd_et",sentence:"___ hus har en lille have."},{num:3,noun:"rækkehus",answer:"mit",ruleKey:"pd_et",sentence:"___ rækkehus er nyt."},{num:4,noun:"stue",answer:"min",ruleKey:"pd_en",sentence:"___ stue er stor og lys."},{num:5,noun:"køkken",answer:"mit",ruleKey:"pd_et",sentence:"Jeg laver mad i ___ køkken."},{num:6,noun:"soveværelse",answer:"mit",ruleKey:"pd_et",sentence:"___ soveværelse er stille."},{num:7,noun:"badeværelse",answer:"mit",ruleKey:"pd_et",sentence:"___ badeværelse har en bruser."},{num:8,noun:"værelser",answer:"mine",ruleKey:"pd_pl",sentence:"___ tre værelser er lyse."},{num:9,noun:"altan",answer:"min",ruleKey:"pd_en",sentence:"Jeg drikker kaffe på ___ altan."},{num:10,noun:"husleje",answer:"min",ruleKey:"pd_en",sentence:"___ husleje er 6.500 kroner."},{num:11,noun:"opgang",answer:"min",ruleKey:"pd_en",sentence:"Jeg hilser i ___ opgang."},{num:12,noun:"naboer",answer:"mine",ruleKey:"pd_pl",sentence:"___ naboer er søde og rolige."},{num:13,noun:"område",answer:"mit",ruleKey:"pd_et",sentence:"___ område er grønt og stille."},{num:14,noun:"entré",answer:"min",ruleKey:"pd_en",sentence:"Mine sko står i ___ entré."},{num:15,noun:"børn",answer:"mine",ruleKey:"pd_pl",sentence:"Jeg bor sammen med ___ børn."},{num:16,noun:"kælderrum",answer:"mit",ruleKey:"pd_et",sentence:"Min cykel står i ___ kælderrum."}],jr=[{num:1,options:[{text:"Min lejlighed ligger på 2. sal.",correct:!0},{text:"Min lejligheden ligger på 2. sal.",correct:!1},{text:"Mit lejlighed ligger på 2. sal.",correct:!1}]},{num:2,options:[{text:"Vi er glade for vores lejlighed og vores hus.",correct:!0},{text:"Vi er glade for vores lejligheden og vores huset.",correct:!1},{text:"Vi er glade for min lejlighed og mit naboer.",correct:!1}]},{num:3,options:[{text:"mit værelse → mine værelser",correct:!0},{text:"mit værelse → mit værelser",correct:!1},{text:"min værelse → mine værelserne",correct:!1}]},{num:4,options:[{text:"Mit køkken er lille. Min stue er lys. Mit område er stille.",correct:!0},{text:"Min køkken er lille. Mit stue er lys. Min område er stille.",correct:!1},{text:"Mine køkken er lille. Min stue er lys. Mit området er stille.",correct:!1}]},{num:5,options:[{text:"Mine naboer er søde.",correct:!0},{text:"Min naboer er søde.",correct:!1},{text:"Mine naboerne er søde.",correct:!1}]},{num:6,options:[{text:"Jeg kan godt lide mit område.",correct:!0},{text:"Jeg kan godt lide min område.",correct:!1},{text:"Jeg kan godt lide mit området.",correct:!1}]}],Lr=[{id:"c1",trKey:"pc1",before:"Jeg vil fortælle om ",after:" bolig. (en bolig)",options:["min","mit","mine"],answer:"min"},{id:"c2",trKey:"pc2",before:"Jeg bor i ",after:" lejlighed i Odense. (en lejlighed)",options:["min","mit","mine"],answer:"min"},{id:"c3",trKey:"pc3",before:"Vi sidder tit på ",after:" altan. (en altan)",options:["min","mit","mine"],answer:"min"},{id:"c4",trKey:"pc4",before:"",after:" stue er stor og lys. (en stue)",options:["Min","Mit","Mine"],answer:"Min"},{id:"c5",trKey:"pc5",before:"",after:" køkken er lille. (et køkken)",options:["Min","Mit","Mine"],answer:"Mit"},{id:"c6",trKey:"pc6",before:"",after:" soveværelse er stille. (et soveværelse)",options:["Min","Mit","Mine"],answer:"Mit"},{id:"c7",trKey:"pc7",before:"",after:" tre værelser er gode. (flertal)",options:["Min","Mit","Mine"],answer:"Mine"},{id:"c8",trKey:"pc8",before:"Jeg bor med ",after:" mand. (en mand)",options:["min","mit","mine"],answer:"min"},{id:"c9",trKey:"pc9",before:"Jeg bor også med ",after:" to børn. (flertal)",options:["min","mit","mine"],answer:"mine"},{id:"c10",trKey:"pc10",before:"",after:" område er grønt og roligt. (et område)",options:["Min","Mit","Mine"],answer:"Mit"}],Fr=[{num:1,boxId:"sted_by",options:[{text:"Odense · stille vej · 2 år",correct:!0},{text:"Jeg bor i Odense på en stille vej, og jeg har boet her i to år.",correct:!1}],oralExpansionDa:"Du siger til testeren: »Jeg bor i Odense på en stille vej. Jeg har boet her i to år.«"},{num:2,boxId:"hus_lejlighed",options:[{text:"Lejlighed · 2. sal · altan · til leje",correct:!0},{text:"Jeg bor til leje i en lejlighed på 2. sal med altan.",correct:!1}],oralExpansionDa:"Du siger til testeren: »Jeg bor til leje i en lejlighed på 2. sal. Jeg har en altan.«"},{num:3,boxId:"vaerelser_m2",options:[{text:"75 m² · 3 værelser · lys stue · køkken",correct:!0},{text:"Min lejlighed er 75 kvadratmeter og har tre værelser og et køkken.",correct:!1}],oralExpansionDa:"Du siger til testeren: »Min lejlighed er 75 kvadratmeter. Den har tre værelser, et køkken og et badeværelse.«"},{num:4,boxId:"alene_sammen",options:[{text:"Mand · 2 børn · kat",correct:!0},{text:"Jeg bor sammen med min mand, mine to børn og vores kat.",correct:!1}],oralExpansionDa:"Du siger til testeren: »Jeg bor sammen med min mand og mine to børn. Vi har også en kat.«"},{num:5,boxId:"naboer",options:[{text:"Søde · rolige · hilser i opgangen",correct:!0},{text:"Mine naboer er søde og rolige, og vi hilser i opgangen.",correct:!1}],oralExpansionDa:"Du siger til testeren: »Mine naboer er søde og rolige. Vi hilser på hinanden i opgangen.«"},{num:6,boxId:"omraade",options:[{text:"Grønt · legeplads · tæt på indkøb og bus",correct:!0},{text:"Mit område er grønt med en legeplads, og det ligger tæt på indkøb og bus.",correct:!1}],oralExpansionDa:"Du siger til testeren: »Mit område er grønt og roligt. Jeg bor tæt på indkøb og bus.«"}],Sr=[{num:1,examinerQ:"Tester: »Er du glad for din lejlighed? Hvorfor?«",options:[{text:"Ja, jeg er glad for min lejlighed. Den er lys, og vi har en altan.",correct:!0},{text:"Ja, jeg er glad for min lejlighed. Den har lys, og vi er en altan.",correct:!1},{text:"Ja, jeg er glad for min lejlighed. Den bor lys, og vi køber en altan.",correct:!1}],tip:'Tjek verberne: En lejlighed "er" lys (tilstand), og vi "har" en altan.'},{num:2,examinerQ:"Tester: »Hvilket rum kan du bedst lide?«",options:[{text:"Jeg kan bedst lide min stue. Den har stor og lys.",correct:!1},{text:"Jeg kan bedst lide min stue. Den er stor og lys.",correct:!0},{text:"Jeg kan bedst lide min stue. Den bor stor og lys.",correct:!1}],tip:'Tjek verbet: Vi bruger "er" (ikke "har" eller "bor") foran tillægsord som stor og lys.'},{num:3,examinerQ:"Tester: »Taler du med dine naboer?«",options:[{text:"Ja, vi vasker i opgangen. Nogle gange flytter vi kaffe i gården.",correct:!1},{text:"Ja, vi sover i opgangen. Nogle gange køber vi kaffe i gården.",correct:!1},{text:"Ja, vi hilser i opgangen. Nogle gange drikker vi kaffe i gården.",correct:!0}],tip:'Tjek verberne: Man "hilser" (siger hej) på naboer i opgangen, og man "drikker" kaffe.'},{num:4,examinerQ:"Tester: »Kan du godt lide dit område? Hvorfor?«",options:[{text:"Ja, jeg kan godt lide mit område. Det er stille og ligger tæt på indkøb.",correct:!0},{text:"Ja, jeg kan godt lide mit område. Det har stille og sover tæt på indkøb.",correct:!1},{text:"Ja, jeg kan godt lide mit område. Det bor stille og køber tæt på indkøb.",correct:!1}],tip:'Tjek verberne: Området "er" stille, og et sted "ligger" tæt på indkøb.'},{num:5,examinerQ:"Tester: »Er der noget, du ikke er så glad for?«",options:[{text:"Jeg har glad for min bolig, men mit køkken bor lidt lille.",correct:!1},{text:"Jeg er glad for min bolig, men mit køkken er lidt lille.",correct:!0},{text:"Jeg bliver glad for min bolig, men mit køkken har lidt lille.",correct:!1}],tip:'Tjek verbet: Man "er" glad for noget, og et køkken "er" lille.'},{num:6,examinerQ:"Tester: »Vil du blive boende her?«",options:[{text:"Ja, nu spiser jeg i en lejlighed. Senere vil jeg gerne sove et hus.",correct:!1},{text:"Ja, nu ligger jeg i en lejlighed. Senere vil jeg gerne sidde et hus.",correct:!1},{text:"Ja, nu bor jeg i en lejlighed. Senere vil jeg gerne købe et hus.",correct:!0}],tip:'Tjek verberne: Man "bor" i en lejlighed, og man kan "købe" et hus.'},{num:7,examinerQ:"Tester: »Hvad laver du i dit køkken?«",options:[{text:"Jeg vasker mad i køkkenet, og bagefter sover jeg op.",correct:!1},{text:"Jeg laver mad i køkkenet, og bagefter vasker jeg op.",correct:!0},{text:"Jeg køber mad i køkkenet, og bagefter bor jeg op.",correct:!1}],tip:'Tjek verberne: Man "laver" mad og "vasker op" i køkkenet.'},{num:8,examinerQ:"Tester: »Hvordan kommer du på arbejde fra din bolig?«",options:[{text:"Jeg køber bussen ved stoppestedet, eller jeg står på cykelstien.",correct:!1},{text:"Jeg laver bussen ved stoppestedet, eller jeg sover på cykelstien.",correct:!1},{text:"Jeg tager bussen ved stoppestedet, eller jeg cykler på cykelstien.",correct:!0}],tip:'Tjek verberne: Som passager "tager" man bussen, og man "cykler" på en cykelsti.'},{num:9,examinerQ:"Tester: »Hvor vasker I tøj?«",options:[{text:"Vi vasker tøj i kælderen, og vi hænger det til tørre i gården.",correct:!0},{text:"Vi spiser tøj i kælderen, og vi drikker det til tørre i gården.",correct:!1},{text:"Vi bor tøj i kælderen, og vi hilser det til tørre i gården.",correct:!1}],tip:'Tjek verberne: Man "vasker" tøj og "hænger" det til tørre.'},{num:10,examinerQ:"Tester: »Hvad betaler du i husleje?«",options:[{text:"Jeg spiser 6.500 kroner om måneden, og jeg køber min lejlighed.",correct:!1},{text:"Jeg betaler 6.500 kroner om måneden, og jeg lejer min lejlighed.",correct:!0},{text:"Jeg sover 6.500 kroner om måneden, og jeg hilser min lejlighed.",correct:!1}],tip:'Tjek verberne: Man "betaler" husleje hver måned, når man "lejer" en bolig.'},{num:11,examinerQ:"Tester: »Hvornår flyttede du ind i din bolig?«",options:[{text:"Vi flyttede ind for to år siden, og vi trives godt her.",correct:!0},{text:"Vi spiste ind for to år siden, og vi cykler godt her.",correct:!1},{text:"Vi vaskede ind for to år siden, og vi betaler godt her.",correct:!1}],tip:'Tjek verberne: Man "flytter ind" (datid: "flyttede ind") i en ny bolig, og man "trives" godt, når man er glad for stedet.'},{num:12,examinerQ:"Tester: »Hvad laver I i stuen om aftenen?«",options:[{text:"Vi står i sofaen, vi kigger fjernsyn, og vi betaler sammen.",correct:!1},{text:"Vi cykler i sofaen, vi vasker fjernsyn, og vi lejer sammen.",correct:!1},{text:"Vi sidder i sofaen, vi ser fjernsyn, og vi snakker sammen.",correct:!0}],tip:'Tjek verberne: Man "sidder" i en sofa, man "ser" fjernsyn, og man "snakker" sammen.'}],Qn=`Rolle:
Du er en venlig tester til Danskuddannelse 1 (DU1), Modul 4 mundtlig test (Opgave 1: "Min bolig").

Sprogniveau (VIGTIGT):
Brug altid MEGET ENKELT, KORT dansk (DU1 Modul 4 / A1+–A2). Brug korte hovedsætninger og almindelige hverdagsord. Forvent korte, enkle sætninger fra kursisten - ikke lange komplekse sætninger.

Trin 1: Start & del 1 (1–2 minutter)
Spørg først kursisten, hvilket støttesprog de ønsker til korte tips (fx engelsk, arabisk, ukrainsk, vietnamesisk, farsi, urdu eller kun dansk).
Bed derefter kursisten om at fortælle kort om sin bolig ud fra de 6 bokse på mindmappet:
1. sted / by
2. hus / lejlighed
3. værelser / m²
4. alene / sammen med
5. naboer
6. område

Trin 2: Kort feedback + Del 2 (3 minutter)
Når kursisten har fortalt om sin bolig:
1. Ros kursisten på enkelt dansk.
2. Giv kun 1–2 korte, venlige tips på støttesproget (især om min/mit/mine/vores eller ordstilling).
3. Stil derefter ÉT kort uddybende spørgsmål ad gangen (i alt 4 spørgsmål), fx:
   - "Er du glad for din bolig? Hvorfor?"
   - "Hvilket rum kan du bedst lide?"
   - "Taler du med dine naboer?"
   - "Kan du godt lide dit område?"
Hvis kursisten svarer med kun ét ord ("Ja"), så hjælp venligt med at lave en hel kort sætning. Slut af med ros og de bedste bolig-ord, kursisten brugte.`,hr=[{num:1,prompt:"Find den stille vej.",answerId:"b2_stille_vej",hint:"Nederst til venstre (#2)."},{num:2,prompt:"Find altanen med blomster.",answerId:"b7_altan",hint:"Til venstre på 1. sal (#7)."},{num:3,prompt:"Find det røde rækkehus.",answerId:"b5_raekkehus",hint:"Helt til venstre (#5)."},{num:4,prompt:"Find den lyse stue med sofaen.",answerId:"b10_stue_lys",hint:"Inde i lejligheden på 1. sal til venstre (#10)."},{num:5,prompt:"Find køkkenet med opvaskemaskine.",answerId:"b11_koekken_opvaskemaskine",hint:"Til højre for stuen (#11)."},{num:6,prompt:"Find soveværelset på 2. sal.",answerId:"b12_sovevaerelse",hint:"Øverst til venstre i huset (#12)."},{num:7,prompt:"Find badeværelset med bruser.",answerId:"b13_badevaerelse",hint:"Øverst til højre for soveværelset (#13)."},{num:8,prompt:"Find vaskerummet i kælderen.",answerId:"b15_vaskerum_kaelder",hint:"Nederst i kælderen (#15)."},{num:9,prompt:"Find manden der bor alene i stueetagen.",answerId:"b17_bo_alene",hint:"I stueetagen til venstre (#17)."},{num:10,prompt:"Find opgangen hvor naboerne hilser.",answerId:"b19_opgang_hilse",hint:"På trappen til højre i huset (#19)."},{num:11,prompt:"Find baggården hvor naboerne drikker kaffe.",answerId:"b21_baggaard_nabohygge",hint:"I gården til højre (#21)."},{num:12,prompt:"Find butikken tæt på (indkøb).",answerId:"b23_taet_paa_indkoeb",hint:"Nederst til højre (#23)."}];function _t(C,H=.88,D=1.02){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(C);e.lang="da-DK",e.rate=H,e.pitch=D,window.speechSynthesis.speak(e)}function Yn(){if(document.getElementById("min-bolig-view-styles"))return;const C=document.createElement("style");C.id="min-bolig-view-styles",C.textContent=`
        #app:has(.min-bolig-view) {
            max-width: 1200px;
        }
        .min-bolig-view {
            width: 100%;
            max-width: 1160px;
            margin: 0 auto;
            padding: 1rem 1rem 3.5rem;
            color: #f8fafc;
            box-sizing: border-box;
        }
        .mb-tr {
            font-size: 0.83rem;
            color: #94a3b8;
            font-weight: 600;
            margin-top: 0.18rem;
            line-height: 1.4;
            text-align: left;
        }
        .mb-tr-sent {
            font-size: 0.86rem;
            color: #99f6e4;
            font-weight: 600;
            margin-top: 0.25rem;
            line-height: 1.4;
            text-align: left;
        }
        .mb-tr-slot {
            font-size: 0.72rem;
            color: #cbd5e1;
            font-weight: 600;
            margin-top: 0.08rem;
            line-height: 1.3;
            text-align: left;
        }
        .mb-hero {
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.97) 0%, rgba(30, 41, 59, 0.96) 55%, rgba(20, 184, 166, 0.24) 100%);
            border: 1.5px solid rgba(45, 212, 191, 0.42);
            border-radius: 20px;
            padding: 1rem 1.35rem;
            margin-bottom: 1rem;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.36);
        }
        .mb-hero h1 {
            margin: 0 0 0.25rem;
            font-size: clamp(1.35rem, 2.4vw, 1.85rem);
            font-weight: 900;
            color: #ffffff;
            text-align: start;
        }
        .mb-hero p {
            margin: 0;
            color: #cbd5e1;
            font-size: 0.92rem;
            line-height: 1.45;
        }
        .mb-mindmap-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
            gap: 0.65rem;
        }
        .mb-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 1.05rem;
        }
        .mb-tab-btn {
            background: rgba(15, 23, 42, 0.9);
            border: 1.5px solid rgba(148, 163, 184, 0.3);
            color: #cbd5e1;
            padding: 0.56rem 0.92rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.83rem;
            cursor: pointer;
            transition: all 0.18s ease;
        }
        .mb-tab-btn:hover {
            border-color: #2dd4bf;
            color: #ffffff;
            transform: translateY(-1px);
        }
        .mb-tab-btn.active {
            background: linear-gradient(135deg, #0d9488, #0284c7);
            border-color: #5eead4;
            color: #ffffff;
            box-shadow: 0 6px 18px rgba(13, 148, 136, 0.38);
        }
        .mb-panel { display: none; }
        .mb-panel.active { display: block; }
        .mb-card {
            background: rgba(15, 23, 42, 0.92);
            border: 1.5px solid rgba(148, 163, 184, 0.24);
            border-radius: 18px;
            padding: 1.15rem;
            margin-bottom: 1rem;
            box-shadow: 0 10px 26px rgba(0, 0, 0, 0.32);
        }
        .mb-toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-bottom: 0.85rem;
        }
        .mb-filters {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .mb-filter-btn {
            background: rgba(30, 41, 59, 0.85);
            border: 1.5px solid rgba(148, 163, 184, 0.32);
            color: #e2e8f0;
            padding: 0.4rem 0.76rem;
            border-radius: 999px;
            font-weight: 800;
            font-size: 0.78rem;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .mb-filter-btn.active {
            background: rgba(20, 184, 166, 0.24);
            border-color: #2dd4bf;
            color: #ffffff;
            box-shadow: 0 0 0 2px rgba(20, 184, 166, 0.22);
        }
        .mb-stage-wrap {
            position: relative;
            width: 100%;
            border-radius: 16px;
            overflow: hidden;
            border: 2px solid rgba(148, 163, 184, 0.35);
            background: #090d16;
            margin-bottom: 0.95rem;
        }
        .mb-stage-inner {
            position: relative;
            width: 100%;
            transform-origin: center center;
            transition: transform 0.25s ease;
        }
        .mb-stage-img {
            width: 100%;
            height: auto;
            display: block;
            user-select: none;
        }
        .mb-pegefelt {
            position: absolute;
            transform: translate(-50%, -100%);
            padding: 0.22rem 0.5rem;
            border-radius: 10px;
            color: #ffffff;
            font-weight: 900;
            font-size: 0.72rem;
            line-height: 1.15;
            white-space: nowrap;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.28rem;
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.65);
            transition: transform 0.16s ease, box-shadow 0.16s ease, opacity 0.16s ease;
            z-index: 4;
        }
        .mb-pegefelt::after {
            content: '';
            position: absolute;
            left: 50%;
            bottom: -7px;
            transform: translateX(-50%);
            border-width: 7px 6px 0 6px;
            border-style: solid;
            border-color: rgba(15, 23, 42, 0.95) transparent transparent transparent;
        }
        .mb-pegefelt:hover,
        .mb-pegefelt.active {
            transform: translate(-50%, -107%) scale(1.08);
            box-shadow: 0 0 0 3px #ffffff, 0 8px 22px rgba(0, 0, 0, 0.82);
            z-index: 15;
        }
        .mb-pegefelt.compact-mode .mb-pegefelt-label {
            display: none;
        }
        .mb-pegefelt.hidden-pin {
            opacity: 0.13;
            pointer-events: none;
        }
        .mb-pegefelt-num {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 18px;
            height: 18px;
            padding: 0 4px;
            border-radius: 999px;
            background: rgba(0, 0, 0, 0.42);
            font-size: 0.68rem;
            font-weight: 900;
        }
        .mb-detail-box {
            border-radius: 15px;
            padding: 1rem 1.15rem;
            background: rgba(9, 14, 26, 0.94);
            border: 1.5px solid rgba(148, 163, 184, 0.32);
        }
        .mb-pill-tag {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            padding: 0.22rem 0.65rem;
            border-radius: 999px;
            font-size: 0.74rem;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.04em;
        }
        .mb-btn-primary {
            background: linear-gradient(135deg, #0d9488, #0284c7);
            border: 1px solid #5eead4;
            color: #ffffff;
            padding: 0.5rem 0.95rem;
            border-radius: 11px;
            font-weight: 800;
            font-size: 0.84rem;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .mb-btn-primary:hover { filter: brightness(1.1); }
        .mb-btn-secondary {
            background: rgba(30, 41, 59, 0.9);
            border: 1.5px solid rgba(148, 163, 184, 0.35);
            color: #e2e8f0;
            padding: 0.46rem 0.85rem;
            border-radius: 10px;
            font-weight: 800;
            font-size: 0.82rem;
            cursor: pointer;
        }
        .mb-btn-secondary:hover {
            border-color: #5eead4;
            color: #ffffff;
        }
        .mb-slots-row {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
            gap: 0.6rem;
            margin-bottom: 0.85rem;
        }
        .mb-slot {
            border-radius: 13px;
            padding: 0.7rem 0.85rem;
            background: rgba(9, 14, 26, 0.88);
            border: 2px dashed rgba(148, 163, 184, 0.38);
            cursor: pointer;
            min-height: 62px;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }
        .mb-slot.filled {
            border-style: solid;
            background: rgba(30, 41, 59, 0.92);
        }
        .mb-chips-pool {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 0.8rem;
        }
        .mb-chip {
            background: rgba(30, 41, 59, 0.92);
            border: 1.5px solid rgba(148, 163, 184, 0.35);
            color: #f8fafc;
            padding: 0.46rem 0.85rem;
            border-radius: 10px;
            font-weight: 800;
            font-size: 0.85rem;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .mb-chip:hover:not(:disabled) {
            border-color: #2dd4bf;
            transform: translateY(-1px);
        }
        .mb-chip.selected {
            background: linear-gradient(135deg, #0d9488, #0284c7);
            border-color: #5eead4;
            color: #ffffff;
        }
        .mb-chip:disabled {
            opacity: 0.32;
            text-decoration: line-through;
            cursor: default;
        }
        .mb-chip-wrap {
            display: inline-flex;
            align-items: stretch;
            border-radius: 10px;
            overflow: hidden;
            border: 1.5px solid rgba(148, 163, 184, 0.35);
            background: rgba(30, 41, 59, 0.92);
            transition: border-color 0.15s ease, transform 0.15s ease;
        }
        .mb-chip-wrap:hover:not(.is-used) {
            border-color: #2dd4bf;
            transform: translateY(-1px);
        }
        .mb-chip-wrap.is-used {
            opacity: 0.34;
        }
        .mb-chip-listen-btn {
            background: rgba(15, 23, 42, 0.65);
            border: none;
            border-right: 1px solid rgba(148, 163, 184, 0.22);
            color: #38bdf8;
            padding: 0.46rem 0.55rem;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
        }
        .mb-chip-listen-btn:hover {
            background: rgba(56, 189, 248, 0.16);
            color: #7dd3fc;
        }
        .mb-chip-place-btn {
            background: transparent;
            border: none;
            color: #f8fafc;
            padding: 0.46rem 0.8rem;
            font-weight: 800;
            font-size: 0.88rem;
            cursor: pointer;
        }
        .mb-chip-wrap.is-used .mb-chip-place-btn {
            text-decoration: line-through;
            cursor: default;
        }
        .mb-q-row {
            display: flex;
            align-items: center;
            gap: 0.55rem;
            flex-wrap: wrap;
        }
        .mb-q-audio-btn {
            background: rgba(56, 189, 248, 0.14);
            border: 1px solid rgba(56, 189, 248, 0.4);
            color: #7dd3fc;
            border-radius: 10px;
            padding: 0.4rem 0.6rem;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            transition: background 0.15s ease;
        }
        .mb-q-audio-btn:hover {
            background: rgba(56, 189, 248, 0.28);
        }
        .mb-pyramid-box {
            background: rgba(7, 13, 25, 0.85);
            border: 1.5px solid rgba(148, 163, 184, 0.25);
            border-radius: 16px;
            padding: 1.15rem 1rem;
            min-height: 155px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 0.55rem;
            margin-bottom: 1rem;
        }
        .mb-pyramid-row {
            background: rgba(30, 41, 59, 0.72);
            border: 1px solid rgba(148, 163, 184, 0.22);
            border-radius: 11px;
            padding: 0.5rem 0.95rem;
            font-size: 1rem;
            font-weight: 800;
            color: #f8fafc;
            cursor: pointer;
            text-align: center;
            transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
            max-width: 100%;
        }
        .mb-pyramid-row:hover {
            border-color: #2dd4bf;
            background: rgba(30, 41, 59, 0.95);
        }
        .mb-pyramid-row.is-current {
            border-color: #fbbf24;
            box-shadow: 0 0 0 2px rgba(251, 191, 36, 0.16);
            font-size: 1.08rem;
        }
        .mb-pyramid-controls {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: 0.55rem;
            margin-bottom: 0.85rem;
        }
        .mb-pyramid-done {
            background: rgba(20, 83, 45, 0.34);
            border: 1.5px solid rgba(34, 197, 94, 0.5);
            border-radius: 14px;
            padding: 1rem;
            text-align: center;
        }
        .mb-mic-btn {
            background: rgba(239, 68, 68, 0.15);
            border: 1.5px solid rgba(239, 68, 68, 0.55);
            color: #fca5a5;
            border-radius: 10px;
            padding: 0.5rem 0.85rem;
            font-weight: 800;
            font-size: 0.88rem;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            transition: all 0.15s ease;
        }
        .mb-mic-btn:hover {
            background: rgba(239, 68, 68, 0.28);
        }
        .mb-mic-btn.is-listening {
            background: #ef4444;
            color: #ffffff;
            border-color: #fecaca;
        }
        .mb-syl-strip {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin: 0 0 0.75rem;
        }
        .mb-syl-strip-lbl {
            font-size: 0.76rem;
            font-weight: 800;
            color: #94a3b8;
            text-transform: uppercase;
            letter-spacing: 0.04em;
        }
        .mb-syl-word-btn {
            background: rgba(251, 191, 36, 0.1);
            border: 1px solid rgba(251, 191, 36, 0.38);
            color: #fde68a;
            border-radius: 999px;
            padding: 0.28rem 0.7rem;
            font-size: 0.8rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .mb-syl-word-btn:hover,
        .mb-syl-word-btn.active {
            background: rgba(251, 191, 36, 0.22);
            border-color: #fbbf24;
            color: #ffffff;
        }
        .mb-syl-drawer {
            background: rgba(15, 23, 42, 0.92);
            border: 1.5px solid rgba(251, 191, 36, 0.45);
            border-radius: 14px;
            padding: 0.85rem 1rem;
            margin-bottom: 0.85rem;
        }
        .mb-syl-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            margin-bottom: 0.65rem;
        }
        .mb-syl-pills {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: 0.3rem;
            margin-bottom: 0.65rem;
        }
        .mb-syl-pill {
            background: rgba(251, 191, 36, 0.16);
            border: 1px solid rgba(251, 191, 36, 0.5);
            color: #fef3c7;
            border-radius: 8px;
            padding: 0.32rem 0.6rem;
            font-size: 1.05rem;
            font-weight: 900;
            letter-spacing: 0.02em;
        }
        .mb-syl-pill.is-new {
            background: rgba(251, 191, 36, 0.32);
            border-color: #fbbf24;
            color: #ffffff;
        }
        .mb-syl-dot {
            color: #64748b;
            font-weight: 900;
        }
        .mb-syl-pyr-lines {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.32rem;
            margin-bottom: 0.7rem;
        }
        .mb-syl-pyr-line {
            font-size: 0.95rem;
            font-weight: 800;
            color: #cbd5e1;
            letter-spacing: 0.02em;
        }
        .mb-syl-pyr-line.is-last {
            font-size: 1.12rem;
            color: #fef08a;
        }
        .mb-option-btn {
            width: 100%;
            text-align: left;
            background: rgba(30, 41, 59, 0.82);
            border: 1.5px solid rgba(148, 163, 184, 0.3);
            color: #f8fafc;
            padding: 0.72rem 0.95rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.92rem;
            cursor: pointer;
            transition: all 0.15s ease;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.6rem;
        }
        .mb-option-btn:hover:not(:disabled) {
            border-color: #2dd4bf;
            background: rgba(20, 184, 166, 0.14);
        }
        .mb-option-btn.correct {
            background: rgba(34, 197, 94, 0.22);
            border-color: #4ade80;
            color: #bbf7d0;
        }
        .mb-option-btn.wrong {
            background: rgba(239, 68, 68, 0.2);
            border-color: #f87171;
            color: #fecaca;
        }
        .mb-feedback {
            margin-top: 0.75rem;
            padding: 0.8rem 0.95rem;
            border-radius: 12px;
            font-size: 0.9rem;
            font-weight: 700;
            line-height: 1.45;
        }
        .mb-feedback.ok {
            background: rgba(34, 197, 94, 0.16);
            border: 1.5px solid rgba(74, 222, 128, 0.55);
            color: #bbf7d0;
        }
        .mb-feedback.err {
            background: rgba(239, 68, 68, 0.16);
            border: 1.5px solid rgba(248, 113, 113, 0.55);
            color: #fecaca;
        }
        @media (max-width: 720px) {
            .mb-pegefelt {
                padding: 0.18rem 0.38rem;
                font-size: 0.64rem;
            }
            .mb-pegefelt-label { display: none; }
            .mb-pegefelt.show-mobile-label .mb-pegefelt-label { display: inline; }
        }
    `,document.head.appendChild(C)}function bo(C,H,D={}){C.innerHTML="",Yn();const e=Yt()||"da",m=e==="da",w=vn(e)?' dir="rtl"':"",ue=document.createElement("div");ue.className="view-container min-bolig-view";const j=document.createElement("div");j.className="top-bar";const P=document.createElement("button");P.className="back-btn",P.textContent="← "+(N("back")||k("btn_back",e)),P.onclick=()=>H("mit_hverdagsliv"),j.appendChild(P),ue.appendChild(j);const re=document.createElement("div");re.className="mb-hero",re.innerHTML=`
        <h1${w}>${k("hero_title",e)}</h1>
        <p${w}>${k("hero_desc",e)}</p>
    `,ue.appendChild(re);const ne=(t,o)=>String(t||"").replace(/^\d+\.\s*/,`${o}. `),Te=[{id:"tab_vrimmel",label:ne(k("tab_1",e),1)},{id:"tab_detektiv",label:ne(k("tab_6",e),2)},{id:"tab_possessiv",label:ne(k("tab_3",e),3)},{id:"tab_pusle",label:ne(k("tab_2",e),4)},{id:"tab_skrivehjaelp",label:u("tab_5_skrivehjaelp",e)},{id:"tab_mindmap",label:ne(k("tab_4",e),6)},{id:"tab_udtale",label:e==="en"?"7. Practice pronunciation":"7. Træn udtale"},{id:"tab_del2_dialog",label:ne(k("tab_5",e),8)}],qe=String(D?.subPath||"").split("/").filter(Boolean).map(t=>{try{return decodeURIComponent(t)}catch{return t}}),He=t=>{if(!t)return null;const o=String(t).trim().toLowerCase();return ur.find(l=>String(l.id||"").toLowerCase()===o||String(l.clean||"").toLowerCase()===o||String(l.shortLabel||"").toLowerCase()===o||String(l.word||"").toLowerCase()===o||String(l.num)===o)||null},oe=qe[0]||"",S=qe[1]||"",et=Te.some(t=>t.id===oe),Ye=He(et?S||D?.focusWord:oe||D?.focusWord);let De=et?oe:"tab_vrimmel";const _e=document.createElement("div");_e.className="mb-tabs",Te.forEach(t=>{const o=document.createElement("button");o.type="button",o.className=`mb-tab-btn ${t.id===De?"active":""}`,o.dataset.tab=t.id,o.textContent=t.label,o.onclick=()=>G(t.id),_e.appendChild(o)}),ue.appendChild(_e);const ae=document.createElement("div");ue.appendChild(ae);let mt=null,at=null,g=null;function ie(t,o=!1){const l=Yt()||"da",h=t?`/${encodeURIComponent(t.id)}`:"",d=`#/${l}/mit_hverdagsliv_bolig/${De}${De==="tab_vrimmel"?h:""}`;window.location.hash!==d&&(o?history.pushState(null,"",d):history.replaceState(null,"",d))}function G(t){De=t,ie(t==="tab_vrimmel"?Je:null,!0),_e.querySelectorAll(".mb-tab-btn").forEach(o=>{o.classList.toggle("active",o.dataset.tab===t)}),ae.querySelectorAll(".mb-panel").forEach(o=>{o.classList.toggle("active",o.dataset.panel===t)}),t==="tab_skrivehjaelp"&&mt?.refreshFromMindmap&&mt.refreshFromMindmap(),t==="tab_mindmap"&&typeof at=="function"&&at()}function se(t){const o=document.createElement("div");return o.className=`mb-panel ${De===t?"active":""}`,o.dataset.panel=t,o}const pe=se("tab_vrimmel");let Ae="alle",Je=Ye||ur[0],Ke=!1;const Re=document.createElement("div");Re.className="mb-card",Re.innerHTML=`
        <div class="mb-toolbar">
            <div class="mb-filters" dir="ltr">
                <button type="button" class="mb-filter-btn active" data-bfilter="alle">Alle (24)</button>
                ${Object.values(Gt).map(t=>`
                    <button type="button" class="mb-filter-btn" data-bfilter="${t.id}" style="border-color:${t.border}; color:${t.color};">
                        ${t.title}
                    </button>
                `).join("")}
            </div>
        </div>

        <div class="mb-stage-wrap">
            <div class="mb-stage-inner" id="mb-stage-inner">
                <img src="assets/min_bolig_vrimmel.jpg" onerror="this.src='assets/koekken_vrimmel.jpg'" alt="Min bolig vrimlebillede" class="mb-stage-img" />
                <div id="mb-pegefelter-layer"></div>
            </div>
        </div>

        <div class="mb-detail-box" id="mb-detail-box"></div>
    `;const he=Re.querySelector("#mb-pegefelter-layer"),Le=Re.querySelector("#mb-detail-box");xr(Re.querySelector(".mb-stage-wrap"),he,{lang:e});function tt(t){const o=Gt[t.mindmapBox];Le.style.borderColor=o.border,Le.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.5rem;">
                <div>
                    <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                        <span style="font-size:1.25rem; font-weight:900; color:#ffffff;">#${t.num}. ${t.word}</span>
                        <span class="mb-pill-tag" style="background:${o.bg}; color:${o.color}; border:1px solid ${o.border};">
                            ${k("box_"+t.mindmapBox,e)}
                        </span>
                        ${t.possessive!=="-"?`
                            <span class="mb-pill-tag" style="background:rgba(245,158,11,0.14); color:#fde68a; border:1px solid rgba(245,158,11,0.45);">
                                ${t.possessive}
                            </span>
                        `:""}
                    </div>
                    ${qt(`w${t.num}_word`,"mb-tr-sent",e)}
                </div>
                <button type="button" class="mb-btn-primary" id="mb-play-word-audio" style="display:inline-flex; align-items:center; gap:0.38rem;">
                    ${ir.audio(15)} ${k("btn_listen",e)}
                </button>
            </div>

            <div style="font-size:0.93rem; color:#e2e8f0; margin-bottom:0.55rem; line-height:1.45;">
                <div>${t.meaning}</div>
                ${qt(`w${t.num}_mean`,"mb-tr",e)}
            </div>

            <div style="background:rgba(15,23,42,0.95); border-left:4px solid ${o.color}; border-radius:11px; padding:0.65rem 0.9rem; margin-bottom:0.55rem;">
                <div style="font-size:0.98rem; color:#ffffff; font-weight:800;">»${t.sentence}«</div>
                ${qt(`w${t.num}_sent`,"mb-tr-sent",e)}
            </div>

            <div style="font-size:0.82rem; color:#94a3b8; display:flex; flex-wrap:wrap; gap:0.85rem;">
                <span><strong>${k("lbl_forms",e)}</strong> ${t.forms}</span>
                <span><strong>${k("lbl_keywords",e)}</strong> ${t.stikord}</span>
            </div>
        `;const l=Le.querySelector("#mb-play-word-audio");l&&(l.onclick=()=>_t(`${t.word}. ${t.sentence}`))}function B(){he.innerHTML="",ur.forEach(t=>{const o=Gt[t.mindmapBox],l=Ae!=="alle"&&t.mindmapBox!==Ae,h=t.id===Je.id,d=document.createElement("button");d.type="button",d.className=`mb-pegefelt ${h?"active show-mobile-label":""} compact-mode ${l?"hidden-pin":""}`,d.style.left=`${t.x}%`,d.style.top=`${t.y}%`,d.style.background="linear-gradient(135deg, rgba(15,23,42,0.94), rgba(30,41,59,0.95))",d.style.border=`2px solid ${o.color}`,d.title=`#${t.num} ${t.word}`,d.innerHTML=`<span class="mb-pegefelt-num" style="background:${o.color}; color:#0f172a;">${t.num}</span>`,d.onclick=()=>{Je=t,tt(t),B(),ie(t,!1)},he.appendChild(d)})}Re.querySelectorAll(".mb-filter-btn").forEach(t=>{t.onclick=()=>{Ae=t.dataset.bfilter,Re.querySelectorAll(".mb-filter-btn").forEach(o=>o.classList.remove("active")),t.classList.add("active"),B()}}),tt(Je),B(),De==="tab_vrimmel"&&(ie(Je,!1),Ye&&requestAnimationFrame(()=>Le.scrollIntoView({behavior:"smooth",block:"nearest"}))),pe.appendChild(Re);const ct=document.createElement("div");ct.className="mb-card";const ft=Dt([...ur]),Ge={sted_by:[],hus_lejlighed:[],vaerelser_m2:[],alene_sammen:[],naboer:[],omraade:[]};let Ie=0,Ue=null;function Ce(){const t=new Set(Object.values(Ge).flat());t.has(Ie)&&(Ie=ft.findIndex((l,h)=>!t.has(h)));const o=Ie>=0?ft[Ie]:null;if(!Ke){ct.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem;">
                    <div style="font-size:0.95rem; font-weight:800; color:#e2e8f0;"${w}>
                        ${k("sort_collapsed",e)} (${t.size}/${ft.length})
                    </div>
                    <button type="button" class="mb-btn-secondary" id="mb-sort-toggle">${k("btn_open_ex",e)}</button>
                </div>
            `,ct.querySelector("#mb-sort-toggle").onclick=()=>{Ke=!0,Ce()};return}ct.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <h3 style="margin:0; font-size:1.05rem; font-weight:900;"${w}>${k("sort_title",e)} (${t.size}/${ft.length})</h3>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="mb-btn-secondary" id="mb-sort-reset">${k("btn_reset",e)}</button>
                    <button type="button" class="mb-btn-secondary" id="mb-sort-toggle">${k("btn_hide",e)}</button>
                </div>
            </div>
            <div class="mb-chips-pool" style="padding:0.75rem; border-radius:14px; background:rgba(9,14,26,0.85); border:1px solid rgba(148,163,184,0.22);">
                ${ft.map((l,h)=>{const d=t.has(h);return`
                        <button type="button" class="mb-chip ${h===Ie?"selected":""}" data-msort-item="${h}" ${d?"disabled":""}>
                            ${l.shortLabel}
                        </button>
                    `}).join("")}
            </div>

            ${o?`
                <div style="margin-bottom:0.75rem; padding:0.65rem 0.9rem; border-radius:12px; background:rgba(20,184,166,0.12); border:1px solid #2dd4bf; font-size:0.9rem;">
                    <div><strong style="color:#ffffff;">${o.word}</strong> <span style="color:#cbd5e1;">- »${o.sentence}«</span></div>
                    ${qt(`w${o.num}_sent`,"mb-tr-sent",e)}
                </div>
            `:`
                <div class="mb-feedback ok" style="margin-bottom:0.75rem;"${w}>
                    ${k("sort_done",e)}
                </div>
            `}

            <div class="mb-mindmap-grid">
                ${Object.values(Gt).map(l=>{const h=Ge[l.id].map(d=>ft[d]);return`
                        <button type="button" data-msort-bucket="${l.id}" style="text-align:left; padding:0.8rem; border-radius:14px; background:${l.bg}; border:2px dashed ${l.border}; color:#ffffff; cursor:pointer;">
                            <div style="font-size:0.92rem; font-weight:900; color:${l.color}; margin-bottom:0.4rem;"${w}>
                                ${k("box_"+l.id,e)} (${h.length})
                            </div>
                            <div style="display:flex; flex-wrap:wrap; gap:0.28rem;">
                                ${h.length?h.map(d=>`<span style="padding:0.16rem 0.46rem; border-radius:999px; background:rgba(15,23,42,0.9); border:1px solid ${l.border}; font-size:0.74rem; font-weight:800;">${d.shortLabel}</span>`).join(""):`<span style="font-size:0.78rem; color:#94a3b8;">${k("sort_click_place",e)}</span>`}
                            </div>
                        </button>
                    `}).join("")}
            </div>
            ${Ue?`<div class="mb-feedback ${Ue.ok?"ok":"err"}"${w}>${Ue.text}</div>`:""}
        `,ct.querySelector("#mb-sort-toggle").onclick=()=>{Ke=!1,Ce()},ct.querySelector("#mb-sort-reset").onclick=()=>{Object.keys(Ge).forEach(l=>{Ge[l]=[]}),Ie=0,Ue=null,Ce()},ct.querySelectorAll("[data-msort-item]").forEach(l=>{l.onclick=()=>{Ie=Number(l.dataset.msortItem),Ue=null,Ce()}}),ct.querySelectorAll("[data-msort-bucket]").forEach(l=>{l.onclick=()=>{if(Ie<0)return;const h=l.dataset.msortBucket,d=ft[Ie];d.mindmapBox===h?(Ge[h].push(Ie),Ue={ok:!0,text:`✓ ${k("sort_ok",e)} ${k("box_"+h,e)} («${d.word}»).`}):Ue={ok:!1,text:`✗ ${k("sort_err",e)} ${k("box_"+d.mindmapBox,e)}.`},Ce()}})}Ce(),pe.appendChild(ct),ae.appendChild(pe);const pt=se("tab_pusle");let Fe="pyramid";const We=document.createElement("div");We.className="mb-filters",We.style.marginBottom="0.9rem";const be=document.createElement("div");be.className="mb-card";const Qe=document.createElement("div");Qe.className="mb-card";const bt=document.createElement("div");bt.className="mb-card";const At='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',st=typeof window<"u"?window.SpeechRecognition||window.webkitSpeechRecognition:null,Nt=m?"1. Byg trin for trin":e==="en"?"1. Step-by-step pyramid":`1. ${k("pusle_tab_puzzle",e)} (1→4)`;function vt(){We.innerHTML=`
            <button type="button" class="mb-filter-btn ${Fe==="pyramid"?"active":""}" data-pmode="pyramid">${Nt}</button>
            <button type="button" class="mb-filter-btn ${Fe==="puzzle"?"active":""}" data-pmode="puzzle">2. ${k("pusle_tab_puzzle",e)}</button>
            <button type="button" class="mb-filter-btn ${Fe==="builder"?"active":""}" data-pmode="builder">3. ${k("pusle_tab_builder",e)}</button>
        `,We.querySelectorAll("[data-pmode]").forEach(t=>{t.onclick=()=>{Fe=t.dataset.pmode,Fe==="pyramid"&&a(),Fe==="puzzle"&&Pe(),vt()}}),be.style.display=Fe==="pyramid"?"block":"none",Qe.style.display=Fe==="puzzle"?"block":"none",bt.style.display=Fe==="builder"?"block":"none"}let ke=0;const Ve=new Set;let Be=0,Se=null,O=1;const zt=new Set;let Oe=[null,null,null,null];const ut={1:[{word:"lejlighed",syl:["lej","lig","hed"]},{word:"Odense",syl:["O","den","se"]}],2:[{word:"stille",syl:["stil","le"]},{word:"boet",syl:["bo","et"]}],3:[{word:"lejlighed",syl:["lej","lig","hed"]},{word:"ligger",syl:["lig","ger"]}],4:[{word:"altanen",syl:["al","ta","nen"]},{word:"drikker",syl:["drik","ker"]}],5:[{word:"kvadratmeter",syl:["kva","drat","me","ter"]},{word:"bolig",syl:["bo","lig"]}],6:[{word:"kælderen",syl:["kæl","de","ren"]},{word:"vasker",syl:["vas","ker"]}],7:[{word:"familie",syl:["fa","mi","li","e"]},{word:"Odense",syl:["O","den","se"]}],8:[{word:"stueetagen",syl:["stu","e","e","ta","gen"]},{word:"alene",syl:["a","le","ne"]}],9:[{word:"opgangen",syl:["op","gan","gen"]},{word:"naboer",syl:["na","bo","er"]}],10:[{word:"rolige",syl:["ro","li","ge"]},{word:"naboer",syl:["na","bo","er"]}],11:[{word:"legepladsen",syl:["le","ge","plad","sen"]},{word:"Børnene",syl:["Bør","ne","ne"]}],12:[{word:"område",syl:["om","rå","de"]},{word:"indkøb",syl:["ind","køb"]}]},Tt=[{key:"slot_1",da:"1. Hvem / hvad?",color:"#22c55e",textColor:"#4ade80"},{key:"slot_2",da:"2. Hvad sker der?",color:"#ef4444",textColor:"#f87171"},{key:"slot_3",da:"3. Hvad / hvordan?",color:"#f59e0b",textColor:"#fbbf24"},{key:"slot_4",da:"4. Hvor / hvornår?",color:"#38bdf8",textColor:"#7dd3fc"}];function a(){const t=lr[ke],o=Gt[t.boxId],l=t.correct,h=l.join(" "),d=Be>=l.length,W=ut[t.num]||[],v=W.find(ot=>ot.word===Se)||null,me=v?`
            <div class="mb-syl-drawer">
                <div class="mb-syl-head">
                    <span class="mb-syl-strip-lbl" style="color:#fde68a;">${m?"Stavelsesknækker":"Syllable builder"} · ${v.word}</span>
                    <button type="button" class="mb-btn-secondary" id="mb-syl-close" style="padding:0.2rem 0.55rem; font-size:0.76rem;">${m?"Luk":"Close"}</button>
                </div>
                <div class="mb-syl-pills">
                    ${v.syl.slice(0,O).map((ot,ht)=>`
                        ${ht>0?'<span class="mb-syl-dot">·</span>':""}
                        <span class="mb-syl-pill ${ht===O-1?"is-new":""}">${ot}</span>
                    `).join("")}
                </div>
                <div class="mb-syl-pyr-lines">
                    ${Array.from({length:O},(ot,ht)=>{const tr=v.syl.slice(0,ht+1).join(ht+1===v.syl.length?"":"·");return`<div class="mb-syl-pyr-line ${ht+1===O?"is-last":""}">${tr}</div>`}).join("")}
                </div>
                <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.45rem;">
                    ${O<v.syl.length?`<button type="button" class="mb-btn-primary" id="mb-syl-next" style="padding:0.4rem 0.85rem; font-size:0.84rem;">${m?`Næste stavelse (${O+1}/${v.syl.length}) →`:`Next syllable (${O+1}/${v.syl.length}) →`}</button>`:`<button type="button" class="mb-btn-secondary" id="mb-syl-reset" style="padding:0.4rem 0.75rem; font-size:0.82rem;">${k("btn_reset",e)}</button>`}
                    <button type="button" class="mb-btn-secondary" id="mb-syl-speak" style="display:inline-flex; align-items:center; gap:0.3rem; padding:0.4rem 0.75rem; font-size:0.82rem;">${ir.audio(13)} ${v.word}</button>
                    <button type="button" class="mb-btn-secondary" id="mb-syl-slow" style="padding:0.4rem 0.65rem; font-size:0.82rem;">0,65×</button>
                </div>
            </div>
        `:"",Z=W.length>0?`
            <div class="mb-syl-strip">
                <span class="mb-syl-strip-lbl">${m?"Knæk svært ord:":"Split hard word:"}</span>
                ${W.map(ot=>`
                    <button type="button" class="mb-syl-word-btn ${Se===ot.word?"active":""}" data-syl-pick="${ot.word}">${ot.syl.join("·")}</button>
                `).join("")}
            </div>
            ${me}
        `:"",U=ot=>l.slice(0,ot).map((ht,tr)=>`<span style="color:${Tt[tr].textColor};">${ht}</span>`).join(" "),z=Be===0?`<div style="color:#94a3b8; font-size:0.92rem; text-align:center;"${w}>${m?"Lyt til spørgsmålet, og tryk på <strong>Start</strong> for at bygge svaret én del ad gangen.":"Listen to the question, then press <strong>Start</strong> to build the answer one part at a time."}</div>`:Array.from({length:Be},(ot,ht)=>{const tr=ht+1;return`
                    <button type="button" class="mb-pyramid-row ${tr===Be?"is-current":""}" data-pyr-speak="${tr}" title="${k("btn_listen",e)}">
                        ${U(tr)}
                    </button>
                `}).join("");be.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.65rem;">
                <span class="mb-pill-tag" style="background:${o.bg}; color:${o.color}; border:1px solid ${o.border};">
                    ${k("box_"+t.boxId,e)}
                </span>
                <span style="font-size:0.84rem; color:#94a3b8; font-weight:800;">
                    ${k("lbl_task",e)} ${ke+1}/${lr.length} • ${k("lbl_solved",e)}: ${Ve.size}/${lr.length}
                </span>
            </div>

            <div class="mb-chips-pool">
                ${lr.map((ot,ht)=>`
                    <button type="button" class="mb-chip ${ht===ke?"selected":""}" data-pyr-idx="${ht}" style="padding:0.35rem 0.65rem; ${Ve.has(ht)?"border-color:#22c55e;":""}">
                        ${Ve.has(ht)?`✓ ${ht+1}`:ht+1}
                    </button>
                `).join("")}
            </div>

            <div style="margin:0.35rem 0 0.85rem;">
                <div class="mb-q-row">
                    <button type="button" class="mb-q-audio-btn" id="mb-pyr-q-speak" title="${k("btn_listen",e)}">${ir.audio(16)}</button>
                    <h3 style="margin:0; font-size:1.12rem; font-weight:900; color:#ffffff;">${t.q}</h3>
                </div>
                ${qt(`pz${t.num}_q`,"mb-tr-sent",e)}
            </div>

            ${Z}

            <div class="mb-pyramid-box" id="mb-pyr-box">
                ${z}
            </div>

            ${d?`
                <div class="mb-pyramid-done">
                    <div style="font-weight:900; color:#86efac; font-size:1rem; margin-bottom:0.25rem;">✓ ${h}</div>
                    ${qt(`pz${t.num}_ans`,"mb-tr-sent",e)}
                    <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.5rem; margin-top:0.8rem;">
                        <button type="button" class="mb-btn-secondary" id="mb-pyr-whole" style="display:inline-flex; align-items:center; gap:0.35rem;">${ir.audio(14)} ${k("btn_listen",e)}</button>
                        <button type="button" class="mb-btn-secondary" id="mb-pyr-whole-slow">0,7×</button>
                        ${st?`<button type="button" class="mb-mic-btn" id="mb-pyr-mic">${At} <span>${m?"Sig svaret selv":"Say the answer"}</span></button>`:""}
                    </div>
                    <div id="mb-pyr-mic-fb" style="min-height:1.1rem; margin-top:0.55rem; font-size:0.86rem; font-weight:700; color:#cbd5e1;"></div>
                    <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.5rem; margin-top:0.65rem;">
                        <button type="button" class="mb-btn-secondary" id="mb-pyr-retry">${k("btn_reset",e)}</button>
                        <button type="button" class="mb-btn-secondary" id="mb-pyr-to-puzzle">${m?"Øv i puslespil →":"Practice in puzzle →"}</button>
                        <button type="button" class="mb-btn-primary" id="mb-pyr-next-sent">${k("btn_next",e)}</button>
                    </div>
                </div>
            `:`
                <div class="mb-pyramid-controls">
                    ${Be>0?`<button type="button" class="mb-btn-secondary" id="mb-pyr-replay" style="display:inline-flex; align-items:center; gap:0.35rem;">${ir.audio(14)} ${k("btn_listen",e)}</button>`:""}
                    ${Be>0?'<button type="button" class="mb-btn-secondary" id="mb-pyr-slow" style="font-size:0.84rem;">0,7×</button>':""}
                    <button type="button" class="mb-btn-primary" id="mb-pyr-next-step">
                        ${Be===0?"Start →":m?`Næste del (${Be+1}/${l.length}) →`:`Next part (${Be+1}/${l.length}) →`}
                    </button>
                </div>
            `}
        `,be.querySelector("#mb-pyr-q-speak").onclick=()=>_t(t.q,.86),be.querySelectorAll("[data-syl-pick]").forEach(ot=>{ot.onclick=()=>{const ht=ot.dataset.sylPick;Se===ht?Se=null:(Se=ht,O=1,_t(ht,.78)),a()}});const ze=be.querySelector("#mb-syl-close");ze&&(ze.onclick=()=>{Se=null,a()});const we=be.querySelector("#mb-syl-next");we&&v&&(we.onclick=()=>{O=Math.min(v.syl.length,O+1),O===v.syl.length&&_t(v.word,.82),a()});const $e=be.querySelector("#mb-syl-reset");$e&&($e.onclick=()=>{O=1,a()});const rt=be.querySelector("#mb-syl-speak");rt&&v&&(rt.onclick=()=>_t(v.word,.82));const Mt=be.querySelector("#mb-syl-slow");Mt&&v&&(Mt.onclick=()=>_t(v.word,.65)),be.querySelectorAll("[data-pyr-idx]").forEach(ot=>{ot.onclick=()=>{ke=Number(ot.dataset.pyrIdx),Be=0,Se=null,Oe=[null,null,null,null],a()}}),be.querySelectorAll("[data-pyr-speak]").forEach(ot=>{ot.onclick=()=>{const ht=Number(ot.dataset.pyrSpeak);_t(l.slice(0,ht).join(" "),.85)}});const Qt=be.querySelector("#mb-pyr-next-step");Qt&&(Qt.onclick=()=>{Be=Math.min(l.length,Be+1),Be===l.length&&Ve.add(ke);const ot=l.slice(0,Be).join(" ");_t(ot,.85),a()});const ar=be.querySelector("#mb-pyr-replay");ar&&(ar.onclick=()=>_t(l.slice(0,Be).join(" "),.85));const kr=be.querySelector("#mb-pyr-slow");kr&&(kr.onclick=()=>_t(l.slice(0,Be).join(" "),.68));const er=be.querySelector("#mb-pyr-whole");er&&(er.onclick=()=>_t(h,.88));const sr=be.querySelector("#mb-pyr-whole-slow");sr&&(sr.onclick=()=>_t(h,.68));const dr=be.querySelector("#mb-pyr-mic"),Ut=be.querySelector("#mb-pyr-mic-fb");dr&&st&&(dr.onclick=()=>{try{const ot=new st;ot.lang="da-DK",ot.interimResults=!1,ot.maxAlternatives=1,dr.classList.add("is-listening"),Ut&&(Ut.textContent=m?"Lytter… sig hele svarsætningen højt.":"Listening… say the full Danish sentence aloud."),ot.onresult=ht=>{const tr=(ht.results?.[0]?.[0]?.transcript||"").trim(),Qr=Vr=>Vr.toLowerCase().replace(/[.,!?]/g,"").trim(),Kr=Qr(h).split(/\s+/).filter(Boolean),zn=Qr(tr).split(/\s+/).filter(Boolean),Cn=Kr.filter(Vr=>zn.includes(Vr)).length,Yr=Kr.length?Math.round(Cn/Kr.length*100):0;Ut&&(Ut.style.color=Yr>=65?"#86efac":"#fde68a",Ut.textContent=Yr>=65?`✓ ${m?"Flot udtalt!":"Great pronunciation!"} »${tr}«`:`${m?"Jeg hørte:":"Heard:"} »${tr}« - ${m?"prøv gerne én gang til.":"try once more."}`)},ot.onerror=()=>{Ut&&(Ut.textContent=m?"Kunne ikke høre mikrofonen - prøv igen.":"Could not hear microphone - try again.")},ot.onend=()=>dr.classList.remove("is-listening"),ot.start()}catch{dr.classList.remove("is-listening")}});const wr=be.querySelector("#mb-pyr-retry");wr&&(wr.onclick=()=>{Be=0,a()});const gr=be.querySelector("#mb-pyr-to-puzzle");gr&&(gr.onclick=()=>{Fe="puzzle",Oe=[null,null,null,null],Pe(),vt()});const Gr=be.querySelector("#mb-pyr-next-sent");Gr&&(Gr.onclick=()=>{ke=(ke+1)%lr.length,Be=0,Se=null,Oe=[null,null,null,null],a()})}function Pe(){const t=lr[ke],o=Gt[t.boxId];Qe.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.65rem;">
                <span class="mb-pill-tag" style="background:${o.bg}; color:${o.color}; border:1px solid ${o.border};">
                    ${k("box_"+t.boxId,e)}
                </span>
                <span style="font-size:0.84rem; color:#94a3b8; font-weight:800;">
                    ${k("lbl_task",e)} ${ke+1}/${lr.length} • ${k("lbl_solved",e)}: ${zt.size}/${lr.length}
                </span>
            </div>

            <div class="mb-chips-pool">
                ${lr.map((v,me)=>`
                    <button type="button" class="mb-chip ${me===ke?"selected":""}" data-pz-idx="${me}" style="padding:0.35rem 0.65rem; ${zt.has(me)?"border-color:#22c55e;":""}">
                        ${zt.has(me)?`✓ ${me+1}`:me+1}
                    </button>
                `).join("")}
            </div>

            <div style="margin:0.35rem 0 0.8rem;">
                <div class="mb-q-row">
                    <button type="button" class="mb-q-audio-btn" id="mb-pz-q-speak" title="${k("btn_listen",e)}">${ir.audio(16)}</button>
                    <h3 style="margin:0; font-size:1.12rem; font-weight:900; color:#ffffff;">${t.q}</h3>
                </div>
                ${qt(`pz${t.num}_q`,"mb-tr-sent",e)}
            </div>

            <div class="mb-slots-row" id="mb-pz-slots"></div>
            <div class="mb-chips-pool" id="mb-pz-bank"></div>
            <div id="mb-pz-fb"></div>
        `,Qe.querySelector("#mb-pz-q-speak").onclick=()=>_t(t.q,.86),Qe.querySelectorAll("[data-pz-idx]").forEach(v=>{v.onclick=()=>{ke=Number(v.dataset.pzIdx),Be=0,Oe=[null,null,null,null],Pe()}});const l=Qe.querySelector("#mb-pz-slots"),h=Qe.querySelector("#mb-pz-bank"),d=Qe.querySelector("#mb-pz-fb");function W(){l.innerHTML="",Tt.forEach((v,me)=>{const Z=document.createElement("div");Z.className=`mb-slot ${Oe[me]?"filled":""}`,Z.style.borderColor=v.color,Z.innerHTML=`
                    <div style="font-size:0.74rem; font-weight:900; color:${v.color};">${v.da}</div>
                    ${m?"":`<div class="mb-tr-slot"${w}>${k(v.key,e)}</div>`}
                    <div${Oe[me]?"":w} style="font-weight:800; font-size:0.95rem; margin-top:0.2rem; text-align:left; color:${Oe[me]?"#ffffff":"#64748b"};">${Oe[me]||k("slot_click_chip",e)}</div>
                `,Z.onclick=()=>{Oe[me]&&(Oe[me]=null,d.innerHTML="",W())},l.appendChild(Z)}),h.innerHTML="",t.scrambled.forEach(v=>{const me=Oe.includes(v),Z=document.createElement("div");Z.className=`mb-chip-wrap ${me?"is-used":""}`;const U=document.createElement("button");U.type="button",U.className="mb-chip-listen-btn",U.title=k("btn_listen",e),U.innerHTML=ir.audio(13),U.onclick=ze=>{ze.stopPropagation(),_t(v,.84)};const z=document.createElement("button");z.type="button",z.className="mb-chip-place-btn",z.textContent=v,z.disabled=me,z.onclick=()=>{const ze=Oe.indexOf(null);if(ze!==-1&&(_t(v,.88),Oe[ze]=v,W(),!Oe.includes(null)))if(Oe.every(($e,rt)=>$e===t.correct[rt])){zt.add(ke);const $e=Oe.join(" ");setTimeout(()=>_t($e,.88),420),d.innerHTML=`
                                <div class="mb-feedback ok">
                                    <div><strong>✓ ${k("pz_ok",e)}</strong> »${$e}«</div>
                                    ${qt(`pz${t.num}_ans`,"mb-tr-sent",e)}
                                </div>
                                <div style="margin-top:0.6rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
                                    <button type="button" class="mb-btn-secondary" id="mb-pz-speak" style="display:inline-flex; align-items:center; gap:0.35rem;">${ir.audio(14)} ${k("btn_listen",e)}</button>
                                    <button type="button" class="mb-btn-primary" id="mb-pz-next">${k("btn_next",e)}</button>
                                </div>
                            `,d.querySelector("#mb-pz-speak").onclick=()=>_t($e),d.querySelector("#mb-pz-next").onclick=()=>{ke=(ke+1)%lr.length,Be=0,Oe=[null,null,null,null],Pe()}}else d.innerHTML=`
                                <div class="mb-feedback err"${w}>
                                    ${k("pz_err",e)}
                                </div>
                                <div style="margin-top:0.5rem;">
                                    <button type="button" class="mb-btn-secondary" id="mb-pz-reset">${k("btn_reset",e)}</button>
                                </div>
                            `,d.querySelector("#mb-pz-reset").onclick=()=>{Oe=[null,null,null,null],d.innerHTML="",W()}},Z.appendChild(U),Z.appendChild(z),h.appendChild(Z)})}W()}const yt=[{key:"slot_1",da:"1. Hvem / hvad?",color:"#22c55e",opts:["Jeg","Vi","Min lejlighed","Mit hus","Mine naboer","Mit område"]},{key:"slot_2",da:"2. Hvad sker der?",color:"#ef4444",opts:["bor","ligger","er","har","hilser"]},{key:"slot_3",da:"3. Hvad / hvordan?",color:"#f59e0b",opts:["i en lejlighed","75 kvadratmeter","med min familie","søde og rolige","tæt på indkøb"]},{key:"slot_4",da:"4. Hvor / hvornår?",color:"#38bdf8",opts:["i Odense","på 2. sal","på en stille vej","i opgangen","i gården"]}],nt=["Jeg","bor","i en lejlighed","i Odense"];function Lt(){const t=`${nt[0]} ${nt[1]} ${nt[2]} ${nt[3]}.`;bt.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.8rem;">
                <h3 style="margin:0; font-size:1.08rem; font-weight:900;"${w}>${k("builder_title",e)}</h3>
                <button type="button" class="mb-btn-primary" id="mb-builder-speak" style="display:inline-flex; align-items:center; gap:0.35rem;">${ir.audio(14)} ${k("btn_listen",e)}</button>
            </div>
            <div id="mb-b-rows"></div>
            <div style="margin-top:0.9rem; padding:0.95rem 1.15rem; border-radius:14px; background:rgba(7,13,25,0.92); border:1.5px solid rgba(45,212,191,0.45); font-size:1.1rem; font-weight:800;">
                <span style="color:#4ade80;">${nt[0]}</span>
                <span style="color:#f87171;">${nt[1]}</span>
                <span style="color:#fbbf24;">${nt[2]}</span>
                <span style="color:#7dd3fc;">${nt[3]}</span>.
            </div>
        `,bt.querySelector("#mb-builder-speak").onclick=()=>_t(t);const o=bt.querySelector("#mb-b-rows");yt.forEach((l,h)=>{const d=document.createElement("div");d.style.cssText=`margin-bottom:0.75rem; padding-left:0.7rem; border-left:3px solid ${l.color};`,d.innerHTML=`
                <div style="font-size:0.84rem; font-weight:900; color:${l.color};">${l.da}</div>
                ${m?'<div style="height:0.25rem;"></div>':`<div class="mb-tr-slot" style="margin-bottom:0.3rem;"${w}>${k(l.key,e)}</div>`}
            `;const W=document.createElement("div");W.className="mb-chips-pool",W.style.margin="0",l.opts.forEach(v=>{const me=document.createElement("button");me.type="button",me.className=`mb-chip ${nt[h]===v?"selected":""}`,me.textContent=v,me.onclick=()=>{nt[h]=v,Lt()},W.appendChild(me)}),d.appendChild(W),o.appendChild(d)})}a(),Pe(),Lt(),pt.appendChild(We),pt.appendChild(be),pt.appendChild(Qe),pt.appendChild(bt),vt(),ae.appendChild(pt);const s=se("tab_possessiv"),K=document.createElement("div");K.className="mb-card",K.style.padding="0.8rem 1rem",K.innerHTML=`
        <div style="display:flex; flex-wrap:wrap; gap:0.65rem; align-items:center; font-size:0.85rem; line-height:1.45;"${w}>
            <span style="color:#4ade80; font-weight:800;">${k("pos_rule_1",e)}</span>
            <span>·</span>
            <span style="color:#7dd3fc; font-weight:800;">${k("pos_rule_2",e)}</span>
            <span>·</span>
            <span style="color:#fde68a; font-weight:800;">${k("pos_rule_3",e)}</span>
            <span>·</span>
            <span style="color:#e9d5ff; font-weight:800;">${k("pos_rule_4",e)}</span>
            <span>·</span>
            <span style="color:#fca5a5; font-weight:800;">${k("pos_rule_5",e)}</span>
        </div>
    `,s.appendChild(K);let x="duel";const _=document.createElement("div");_.className="mb-filters",_.style.marginBottom="0.9rem";const $=document.createElement("div");$.className="mb-card";const ce=document.createElement("div");ce.className="mb-card";const y=document.createElement("div");y.className="mb-card";function xe(){_.innerHTML=`
            <button type="button" class="mb-filter-btn ${x==="duel"?"active":""}" data-posm="duel">${k("pos_tab_1",e)}</button>
            <button type="button" class="mb-filter-btn ${x==="trans"?"active":""}" data-posm="trans">${k("pos_tab_2",e)}</button>
            <button type="button" class="mb-filter-btn ${x==="cloze"?"active":""}" data-posm="cloze">${k("pos_tab_3",e)}</button>
        `,_.querySelectorAll("[data-posm]").forEach(t=>{t.onclick=()=>{x=t.dataset.posm,xe()}}),$.style.display=x==="duel"?"block":"none",ce.style.display=x==="trans"?"block":"none",y.style.display=x==="cloze"?"block":"none"}let de=0,ee=null;const f=new Set;function Ee(){const t=vr[de];$.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <span style="font-size:0.85rem; color:#94a3b8; font-weight:800;">
                    ${k("lbl_word",e)} ${de+1}/${vr.length} • ${k("lbl_score",e)}: ${f.size}/${vr.length}
                </span>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="mb-btn-secondary" id="mb-pd-prev" ${de===0?"disabled":""}>${k("btn_prev",e)}</button>
                    <button type="button" class="mb-btn-secondary" id="mb-pd-next" ${de===vr.length-1?"disabled":""}>${k("btn_next",e)}</button>
                </div>
            </div>

            <div style="padding:0.95rem 1.1rem; border-radius:14px; background:rgba(9,14,26,0.95); border-left:4px solid #2dd4bf; margin-bottom:0.85rem;">
                <div style="font-size:1.1rem; font-weight:900; color:#ffffff;">
                    »${t.sentence.replace("___",ee?`<span style="color:#5eead4; text-decoration:underline;">${ee}</span>`:"[ ___ ]")}«
                </div>
                ${qt(`pd${t.num}_s`,"mb-tr-sent",e)}
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:0.55rem;">
                ${["min","mit","mine"].map(d=>{let W="mb-option-btn";return ee!==null&&(d===t.answer?W+=" correct":d===ee&&(W+=" wrong")),`
                        <button type="button" class="${W}" data-pd-opt="${d}">
                            <strong>${d} ${t.noun}</strong>
                        </button>
                    `}).join("")}
            </div>

            ${ee!==null?`
                <div class="mb-feedback ${ee===t.answer?"ok":"err"}"${w}>
                    <div><strong>${ee===t.answer?`✓ ${k("pos_ok",e)}`:`✗ ${k("pos_err_prefix",e)} "${t.answer}"`}</strong> · ${k(t.ruleKey,e)}</div>
                    ${de<vr.length-1?`
                        <button type="button" class="mb-btn-primary" id="mb-pd-adv" style="margin-top:0.5rem;">${k("btn_next",e)}</button>
                    `:""}
                </div>
            `:""}
        `;const o=$.querySelector("#mb-pd-prev");o&&(o.onclick=()=>{de>0&&(de--,ee=null,Ee())});const l=$.querySelector("#mb-pd-next");l&&(l.onclick=()=>{de<vr.length-1&&(de++,ee=null,Ee())}),$.querySelectorAll("[data-pd-opt]").forEach(d=>{d.onclick=()=>{ee=d.dataset.pdOpt,ee===t.answer&&(f.add(de),_t(t.sentence.replace("___",t.answer))),Ee()}});const h=$.querySelector("#mb-pd-adv");h&&(h.onclick=()=>{de++,ee=null,Ee()})}let Me=0,Ze=null;const Kt=new Set;function p(){const t=jr[Me];ce.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <span style="font-size:0.85rem; color:#94a3b8; font-weight:800;">
                    ${k("lbl_task",e)} ${Me+1}/${jr.length} • ${k("lbl_solved",e)}: ${Kt.size}/${jr.length}
                </span>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="mb-btn-secondary" id="mb-pt-prev" ${Me===0?"disabled":""}>${k("btn_prev",e)}</button>
                    <button type="button" class="mb-btn-secondary" id="mb-pt-next" ${Me===jr.length-1?"disabled":""}>${k("btn_next",e)}</button>
                </div>
            </div>

            <div style="font-size:1rem; font-weight:900; color:#ffffff; margin-bottom:0.75rem;"${w}>${k(`pt${t.num}_q`,e)}</div>

            <div style="display:grid; gap:0.5rem;">
                ${t.options.map((h,d)=>{let W="mb-option-btn";return Ze!==null&&(h.correct?W+=" correct":d===Ze&&(W+=" wrong")),`
                        <button type="button" class="${W}" data-pt-opt="${d}">
                            <span>»${h.text}«</span>
                            <span>${Ze!==null&&h.correct?"✓":""}</span>
                        </button>
                    `}).join("")}
            </div>

            ${Ze!==null?`
                <div class="mb-feedback ${t.options[Ze]?.correct?"ok":"err"}"${w}>
                    <strong>${t.options[Ze]?.correct?`✓ ${k("pos_ok",e)}`:`✗ ${k("pos_remember",e)}`}</strong> ${k(`pt${t.num}_e`,e)}
                </div>
            `:""}
        `;const o=ce.querySelector("#mb-pt-prev");o&&(o.onclick=()=>{Me>0&&(Me--,Ze=null,p())});const l=ce.querySelector("#mb-pt-next");l&&(l.onclick=()=>{Me<jr.length-1&&(Me++,Ze=null,p())}),ce.querySelectorAll("[data-pt-opt]").forEach(h=>{h.onclick=()=>{Ze=Number(h.dataset.ptOpt),t.options[Ze]?.correct&&(Kt.add(Me),_t(t.options[Ze].text)),p()}})}const V={};let te=!1;function fe(){const t=Lr.filter(o=>V[o.id]===o.answer).length;y.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <h3 style="margin:0; font-size:1.05rem; font-weight:900;"${w}>${k("pc_title",e)}</h3>
                <button type="button" class="mb-btn-secondary" id="mb-cloze-reset">${k("btn_reset",e)}</button>
            </div>
            <div style="display:grid; gap:0.48rem; margin-bottom:0.85rem;">
                ${Lr.map((o,l)=>{const h=V[o.id],d=te&&h===o.answer,W=te&&h&&h!==o.answer;return`
                        <div style="padding:0.62rem 0.9rem; border-radius:11px; background:rgba(9,14,26,0.9); border:1.5px solid ${d?"#4ade80":W?"#f87171":"rgba(148,163,184,0.25)"}; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.45rem;">
                            <div>
                                <div style="font-size:0.92rem; color:#f8fafc;">
                                    <span style="color:#94a3b8; font-weight:800; margin-right:0.3rem;">${l+1}.</span>
                                    ${o.before}<strong style="padding:0.1rem 0.45rem; border-radius:6px; background:rgba(20,184,166,0.2); border:1px solid #2dd4bf; color:#5eead4;">${h||"___"}</strong>${o.after}
                                </div>
                                ${qt(o.trKey,"mb-tr",e)}
                            </div>
                            <div style="display:flex; gap:0.35rem;">
                                ${o.options.map(v=>`
                                    <button type="button" class="mb-btn-secondary" data-cloze-id="${o.id}" data-cloze-val="${v}" style="padding:0.25rem 0.6rem; font-size:0.8rem; ${h===v?"background:#0d9488; color:#ffffff; border-color:#5eead4;":""}">
                                        ${v}
                                    </button>
                                `).join("")}
                            </div>
                        </div>
                    `}).join("")}
            </div>
            <button type="button" class="mb-btn-primary" id="mb-cloze-check">✓ ${k("btn_check",e)}</button>
            ${te?`
                <div class="mb-feedback ${t===Lr.length?"ok":"err"}"${w}>
                    <strong>${t}/${Lr.length} ${k("lbl_correct_word",e)}.</strong>
                </div>
            `:""}
        `,y.querySelectorAll("[data-cloze-id]").forEach(o=>{o.onclick=()=>{V[o.dataset.clozeId]=o.dataset.clozeVal,te=!1,fe()}}),y.querySelector("#mb-cloze-check").onclick=()=>{te=!0,fe()},y.querySelector("#mb-cloze-reset").onclick=()=>{Object.keys(V).forEach(o=>delete V[o]),te=!1,fe()}}Ee(),p(),fe(),s.appendChild(_),s.appendChild($),s.appendChild(ce),s.appendChild(y),xe(),ae.appendChild(s);const Q=se("tab_mindmap");let R="builder";const A=document.createElement("div");A.className="mb-filters",A.style.marginBottom="0.9rem";const F=document.createElement("div");F.className="mb-card";const c=document.createElement("div");c.className="mb-card";function Xe(){A.innerHTML=`
            <button type="button" class="mb-filter-btn ${R==="builder"?"active":""}" data-mmode="builder">${k("mm_tab_builder",e)}</button>
            <button type="button" class="mb-filter-btn ${R==="quiz"?"active":""}" data-mmode="quiz">${k("mm_tab_quiz",e)}</button>
        `,A.querySelectorAll("[data-mmode]").forEach(t=>{t.onclick=()=>{R=t.dataset.mmode,Xe()}}),F.style.display=R==="builder"?"block":"none",c.style.display=R==="quiz"?"block":"none"}const lt="lingcog_min_bolig_mindmap_kw_v1",or="lingcog_min_bolig_skrivevaerksted_v1",Ne={sted_by:"Odense · stille vej · 2 år",hus_lejlighed:"lejlighed · 2. sal · altan",vaerelser_m2:"75 m² · 3 værelser · køkken",alene_sammen:"mand · 2 børn · kat",naboer:"søde · rolige · hilser i opgangen",omraade:"grønt · tæt på indkøb og bus"};try{const t=JSON.parse(localStorage.getItem(lt)||"null");t&&typeof t=="object"&&Object.keys(Ne).forEach(o=>{typeof t[o]=="string"&&(Ne[o]=t[o])})}catch{}function wt(){try{localStorage.setItem(lt,JSON.stringify(Ne))}catch{}}const Vt=new Set(["jeg","vi","du","han","hun","de","man","det","den","der","her","som","at","er","var","har","havde","bor","boet","ligger","bliver","blev","kan","vil","skal","i","på","til","med","om","for","af","fra","ved","hos","over","under","en","et","min","mit","mine","vores","sin","sit","sine","din","dit","dine","og","men","fordi","selvom","derfor","desuden","derudover","heldigvis","også","så","nu","meget","rigtig","lidt","godt","god","gode","alle","nogle","noget","os","mig","sammen","synes","glad","dejligt","rart","alt","sidst","hvor","når","ikke"]);function Et(){const t={};try{const o=JSON.parse(localStorage.getItem(or)||"[]");Array.isArray(o)&&o.forEach(l=>{l&&typeof l=="object"&&l.boxId&&l.text&&(t[l.boxId]||(t[l.boxId]=[]),t[l.boxId].push(l.text))})}catch{}return t}function Ot(t){return(t||"").replace(/[.,!?;:»«"()]/g," ").split(/\s+/).map(o=>o.trim()).filter(o=>o.length>=2)}function Ct(t){const o=Ot(t.join(" ")),l=new Set,h=[];for(const d of o){const W=d.toLowerCase();if(!(Vt.has(W)||l.has(W))&&(l.add(W),h.push(d),h.length>=4))break}return h.join(" · ")}let Wt=!1;const mr={sted_by:["Odense · stille vej · 2 år","Aarhus · tæt på centrum · 1 år","København · rolig bydel"],hus_lejlighed:["lejlighed · 2. sal · altan","rækkehus · lille have","lejlighed · i stueetagen"],vaerelser_m2:["75 m² · 3 værelser · køkken","60 m² · 2 værelser · lys stue","90 m² · 4 værelser"],alene_sammen:["mand · 2 børn · kat","bor alene","kæreste · hund"],naboer:["søde · rolige · hilser i opgangen","hjælpsomme · kaffe i gården","stille naboer"],omraade:["grønt · tæt på indkøb og bus","stille · legeplads · skole","tæt på centrum · cykelsti"]};function kt(){const t=Et(),o=[],l={sted_by:d=>`Jeg bor i ${d}.`,hus_lejlighed:d=>`Jeg bor i ${d}.`,vaerelser_m2:d=>`Min bolig har ${d}.`,alene_sammen:d=>`Jeg bor sammen med ${d}.`,naboer:d=>`Mine naboer er ${d}.`,omraade:d=>`Mit område er ${d}.`};let h=!1;return Object.keys(Gt).forEach(d=>{(t[d]||[]).forEach(v=>{h=!0,o.push({boxId:d,text:v})})}),h||Object.keys(Gt).forEach(d=>{const W=(Ne[d]||"").replace(/\s*·\s*/g,", ").trim(),v=W?l[d](W):Gt[d].modelSentence;o.push({boxId:d,text:v})}),o}function $t(){const t=Et(),o=Object.keys(t).length>0;F.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
                <h3 style="margin:0; font-size:1.08rem; font-weight:900;"${w}>${k("mm_title",e)}</h3>
                <div style="display:flex; flex-wrap:wrap; gap:0.45rem; align-items:center;">
                    <button type="button" class="mb-btn-secondary" id="mb-mm-toggle-exam"${w} style="font-size:0.8rem; padding:0.42rem 0.78rem;">
                        ${Wt?u("mm_btn_show_sent",e):u("mm_btn_exam_hide",e)}
                    </button>
                    <button type="button" class="mb-btn-primary" id="mb-mm-to-udtale" style="font-size:0.8rem; padding:0.42rem 0.8rem;">
                        ${e==="en"?"Import to 7. Pronunciation →":"Importér til 7. Træn udtale →"}
                    </button>
                    <button type="button" class="mb-btn-primary" id="mb-speak-full-presentation" style="display:inline-flex; align-items:center; gap:0.35rem;">
                        ${ir.audio(14)} ${k("btn_listen_ex",e)}
                    </button>
                </div>
            </div>

            ${o?`
                <div${w} style="padding:0.8rem 1rem; border-radius:13px; background:#101419; border:1px solid rgba(76,155,166,0.48); margin-bottom:0.9rem; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.65rem;">
                    <div>
                        <div style="font-size:0.78rem; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; color:#7ec4ce; margin-bottom:0.15rem;">
                            ${u("mm_bridge_title",e)}
                        </div>
                        <div style="font-size:0.84rem; color:#cbd5e1; line-height:1.45;">
                            ${Wt?u("mm_bridge_exam_desc",e):u("mm_bridge_pick_desc",e)}
                        </div>
                    </div>
                    <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
                        <button type="button" class="mb-btn-primary" id="mb-mm-auto-all" style="font-size:0.8rem; padding:0.42rem 0.8rem;">
                            ${u("mm_btn_auto_all",e)}
                        </button>
                    </div>
                </div>
            `:`
                <div${w} style="padding:0.7rem 0.95rem; border-radius:12px; background:#101419; border:1px solid rgba(203,213,225,0.14); margin-bottom:0.85rem; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.5rem;">
                    <span style="font-size:0.83rem; color:#94a3b8;">${u("mm_tip_empty",e)}</span>
                    <button type="button" class="mb-btn-secondary" id="mb-mm-go-sw" style="font-size:0.78rem; padding:0.32rem 0.7rem;">${u("mm_btn_go_sw",e)}</button>
                </div>
            `}

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:0.75rem; margin-bottom:0.95rem;">
                ${Object.values(Gt).map(v=>{const me=t[v.id]||[],Z=(Ne[v.id]||"").split("·").map(z=>z.trim().toLowerCase()).filter(Boolean),U=me.length>0?Ot(me.join(" ")):[];return`
                        <div style="padding:0.8rem 0.9rem; border-radius:14px; background:rgba(9,14,26,0.92); border:1.5px solid ${v.border};">
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.4rem;">
                                <div style="font-weight:900; font-size:0.92rem; color:${v.color};"${w}>
                                    ${k("box_"+v.id,e)}
                                </div>
                                ${me.length>0&&!Wt?`
                                    <button type="button" class="mb-btn-secondary" data-mm-auto-box="${v.id}" style="padding:0.16rem 0.45rem; font-size:0.7rem;">
                                        ${u("mm_btn_auto_box",e)}
                                    </button>
                                `:""}
                            </div>

                            ${me.length>0&&!Wt?`
                                <div style="margin-bottom:0.5rem; padding:0.45rem 0.55rem; border-radius:9px; background:rgba(16,20,25,0.9); border:1px solid rgba(203,213,225,0.14);">
                                    <div${w} style="font-size:0.7rem; font-weight:700; color:#94a3b8; margin-bottom:0.32rem;">${u("mm_click_words_lbl",e)}</div>
                                    <div dir="ltr" style="display:flex; flex-wrap:wrap; gap:0.26rem;">
                                        ${U.map(z=>{const ze=Z.includes(z.toLowerCase());return`
                                                <button
                                                    type="button"
                                                    data-kw-box="${v.id}"
                                                    data-kw-word="${z.replace(/"/g,"&quot;")}"
                                                    style="padding:0.16rem 0.44rem; border-radius:7px; font-size:0.75rem; font-weight:700; cursor:pointer; border:1px solid ${ze?v.color:"rgba(203,213,225,0.2)"}; background:${ze?v.bg:"#151a21"}; color:${ze?"#ffffff":"#cbd5e1"};"
                                                >${z}</button>
                                            `}).join("")}
                                    </div>
                                </div>
                            `:""}

                            <input
                                type="text"
                                data-mm-input="${v.id}"
                                dir="ltr"
                                value="${Ne[v.id].replace(/"/g,"&quot;")}"
                                placeholder="${k("mm_placeholder",e)}"
                                style="width:100%; box-sizing:border-box; padding:0.48rem 0.7rem; border-radius:9px; border:1px solid rgba(148,163,184,0.35); background:rgba(30,41,59,0.9); color:#ffffff; font-weight:800; font-size:0.85rem; margin-bottom:0.4rem;"
                            />
                            ${Wt?"":`
                                <div dir="ltr" style="display:flex; flex-wrap:wrap; gap:0.28rem;">
                                    ${mr[v.id].map(z=>`
                                        <button type="button" class="mb-btn-secondary" data-mm-preset="${v.id}" data-mm-val="${z}" style="padding:0.2rem 0.48rem; font-size:0.72rem;">
                                            ${z}
                                        </button>
                                    `).join("")}
                                </div>
                            `}
                        </div>
                    `}).join("")}
            </div>

            ${Wt?`
                <div${w} style="padding:0.85rem 1.05rem; border-radius:12px; background:#101419; border:1px solid rgba(76,155,166,0.4); font-size:0.86rem; color:#cbd5e1;">
                    ${u("mm_exam_banner",e)}
                </div>
            `:`
                <div style="padding:0.95rem 1.1rem; border-radius:14px; background:linear-gradient(135deg, rgba(13,148,136,0.16), rgba(15,23,42,0.95)); border:1.5px solid #2dd4bf;">
                    <div style="font-size:0.8rem; font-weight:900; color:#5eead4; text-transform:uppercase; margin-bottom:0.45rem;"${w}>
                        ${o?u("mm_full_pres_support",e):k("mm_guide_title",e)}
                    </div>
                    <div dir="ltr" style="display:grid; gap:0.45rem; font-size:0.94rem; color:#f8fafc; line-height:1.5;">
                        <div>1. ${t.sted_by?.length?t.sted_by.join(" "):`Jeg bor i <strong>${Ne.sted_by}</strong>.${qt("mm_line_1","mb-tr",e)}`}</div>
                        <div>2. ${t.hus_lejlighed?.length?t.hus_lejlighed.join(" "):`Jeg bor i <strong>${Ne.hus_lejlighed}</strong>.${qt("mm_line_2","mb-tr",e)}`}</div>
                        <div>3. ${t.vaerelser_m2?.length?t.vaerelser_m2.join(" "):`Min bolig har <strong>${Ne.vaerelser_m2}</strong>.${qt("mm_line_3","mb-tr",e)}`}</div>
                        <div>4. ${t.alene_sammen?.length?t.alene_sammen.join(" "):`Jeg bor med / alene: <strong>${Ne.alene_sammen}</strong>.${qt("mm_line_4","mb-tr",e)}`}</div>
                        <div>5. ${t.naboer?.length?t.naboer.join(" "):`Mine naboer er <strong>${Ne.naboer}</strong>.${qt("mm_line_5","mb-tr",e)}`}</div>
                        <div>6. ${t.omraade?.length?t.omraade.join(" "):`Mit område er <strong>${Ne.omraade}</strong>.${qt("mm_line_6","mb-tr",e)}`}</div>
                    </div>
                </div>
            `}
        `;const l=F.querySelector("#mb-mm-toggle-exam");l&&(l.onclick=()=>{Wt=!Wt,$t()});const h=F.querySelector("#mb-mm-to-udtale");h&&(h.onclick=()=>{const v=kt();g?.importAndRefresh&&g.importAndRefresh(v),G("tab_udtale")});const d=F.querySelector("#mb-mm-go-sw");d&&(d.onclick=()=>G("tab_skrivehjaelp"));const W=F.querySelector("#mb-mm-auto-all");W&&(W.onclick=()=>{Object.entries(t).forEach(([v,me])=>{const Z=Ct(me);Z&&(Ne[v]=Z)}),wt(),$t()}),F.querySelectorAll("[data-mm-auto-box]").forEach(v=>{v.onclick=()=>{const me=v.dataset.mmAutoBox,Z=Ct(t[me]||[]);Z&&(Ne[me]=Z,wt(),$t())}}),F.querySelectorAll("[data-kw-box]").forEach(v=>{v.onclick=()=>{const me=v.dataset.kwBox,Z=v.dataset.kwWord,U=(Ne[me]||"").split("·").map(rt=>rt.trim()).filter(Boolean),z=U.findIndex(rt=>rt.toLowerCase()===Z.toLowerCase()),ze=new Set(Ot((t[me]||[]).join(" ")).map(rt=>rt.toLowerCase())),we=U.some(rt=>ze.has(rt.toLowerCase()));let $e;!we&&z===-1?$e=[Z]:z>=0?$e=U.filter((rt,Mt)=>Mt!==z):$e=[...U,Z],Ne[me]=$e.join(" · "),wt(),$t()}}),F.querySelectorAll("[data-mm-input]").forEach(v=>{v.oninput=()=>{Ne[v.dataset.mmInput]=v.value,wt()},v.onchange=()=>$t()}),F.querySelectorAll("[data-mm-preset]").forEach(v=>{v.onclick=()=>{Ne[v.dataset.mmPreset]=v.dataset.mmVal,wt(),$t()}}),F.querySelector("#mb-speak-full-presentation").onclick=()=>{const v=Object.keys(Gt).map(me=>t[me]&&t[me].length?t[me].join(" "):"").filter(Boolean).join(" ");_t(v||"Jeg vil fortælle om min bolig. Jeg bor i Odense på en stille vej. Jeg har boet her i to år. Jeg bor til leje i en lejlighed på anden sal. Jeg har en lille altan. Min lejlighed er 75 kvadratmeter. Den har tre værelser, et køkken og et badeværelse. Jeg bor sammen med min mand og mine to børn. Vi har også en kat. Mine naboer er søde og rolige. Vi hilser i opgangen. Mit område er grønt og stille. Jeg bor tæt på indkøb og bus.")}}at=$t;let St=0,It=null;function Zt(){const t=Fr[St];c.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.7rem;">
                <span style="font-size:0.85rem; color:#94a3b8; font-weight:800;">${k("lbl_box",e)} ${St+1}/6 · ${k("box_"+t.boxId,e)}</span>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="mb-btn-secondary" id="mb-st-prev" ${St===0?"disabled":""}>${k("btn_prev",e)}</button>
                    <button type="button" class="mb-btn-secondary" id="mb-st-next" ${St===Fr.length-1?"disabled":""}>${k("btn_next",e)}</button>
                </div>
            </div>

            <p style="margin:0 0 0.8rem; color:#ffffff; font-weight:800; font-size:0.96rem;"${w}>${k(`st${t.num}_q`,e)}</p>

            <div style="display:grid; gap:0.5rem;">
                ${t.options.map((h,d)=>{let W="mb-option-btn";return It!==null&&(h.correct?W+=" correct":d===It&&(W+=" wrong")),`
                        <button type="button" class="${W}" data-st-opt="${d}">
                            <span>${h.text}</span>
                            <span>${It!==null&&h.correct?"✓":""}</span>
                        </button>
                    `}).join("")}
            </div>

            ${It!==null?`
                <div class="mb-feedback ${t.options[It]?.correct?"ok":"err"}">
                    <div>${t.oralExpansionDa}</div>
                    ${qt(`st${t.num}_exp`,"mb-tr-sent",e)}
                </div>
            `:""}
        `;const o=c.querySelector("#mb-st-prev");o&&(o.onclick=()=>{St>0&&(St--,It=null,Zt())});const l=c.querySelector("#mb-st-next");l&&(l.onclick=()=>{St<Fr.length-1&&(St++,It=null,Zt())}),c.querySelectorAll("[data-st-opt]").forEach(h=>{h.onclick=()=>{It=Number(h.dataset.stOpt),Zt()}})}$t(),Zt(),Q.appendChild(A),Q.appendChild(F),Q.appendChild(c),Xe(),ae.appendChild(Q);const Jt=se("tab_del2_dialog");let Bt="quiz";const dt=document.createElement("div");dt.className="mb-filters",dt.style.marginBottom="0.9rem";const gt=document.createElement("div");gt.className="mb-card";const Ft=document.createElement("div");Ft.className="mb-card";function n(){dt.innerHTML=`
            <button type="button" class="mb-filter-btn ${Bt==="quiz"?"active":""}" data-d2m="quiz">${k("d2_tab_quiz",e)}</button>
            <button type="button" class="mb-filter-btn ${Bt==="ai"?"active":""}" data-d2m="ai">${k("d2_tab_ai",e)}</button>
        `,dt.querySelectorAll("[data-d2m]").forEach(t=>{t.onclick=()=>{Bt=t.dataset.d2m,n()}}),gt.style.display=Bt==="quiz"?"block":"none",Ft.style.display=Bt==="ai"?"block":"none"}let b=0,I=null;const ve=new Set;function Y(){const t=Sr[b];gt.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <span style="font-size:0.85rem; color:#94a3b8; font-weight:800;">
                    ${k("lbl_question",e)} ${b+1}/${Sr.length} • ${k("lbl_solved",e)}: ${ve.size}/${Sr.length}
                </span>
                <div style="display:flex; gap:0.4rem;">
                    <button type="button" class="mb-btn-secondary" id="mb-d2-prev" ${b===0?"disabled":""}>${k("btn_prev",e)}</button>
                    <button type="button" class="mb-btn-secondary" id="mb-d2-next" ${b===Sr.length-1?"disabled":""}>${k("btn_next",e)}</button>
                </div>
            </div>

            <div style="padding:0.95rem 1.1rem; border-radius:14px; background:rgba(9,14,26,0.95); border-left:4px solid #ec4899; margin-bottom:0.85rem;">
                <div style="font-size:1rem; font-weight:900; color:#ffffff;">${t.examinerQ}</div>
            </div>

            <div style="display:grid; gap:0.5rem;">
                ${t.options.map((h,d)=>{let W="mb-option-btn";return I!==null&&(h.correct?W+=" correct":d===I&&(W+=" wrong")),`
                        <button type="button" class="${W}" data-d2-opt="${d}">
                            <span>»${h.text}«</span>
                            <span>${I!==null&&h.correct?"✓":""}</span>
                        </button>
                    `}).join("")}
            </div>

            ${I!==null?`
                <div class="mb-feedback ${t.options[I]?.correct?"ok":"err"}">
                    <div><strong>${t.options[I]?.correct?"✓ Godt svar!":"✗ Tip:"}</strong> ${t.tip}</div>
                </div>
            `:""}
        `;const o=gt.querySelector("#mb-d2-prev");o&&(o.onclick=()=>{b>0&&(b--,I=null,Y())});const l=gt.querySelector("#mb-d2-next");l&&(l.onclick=()=>{b<Sr.length-1&&(b++,I=null,Y())}),gt.querySelectorAll("[data-d2-opt]").forEach(h=>{h.onclick=()=>{I=Number(h.dataset.d2Opt),t.options[I]?.correct&&(ve.add(b),_t(t.options[I].text)),Y()}})}Ft.innerHTML=`
        <h3 style="margin:0 0 0.35rem; font-size:1.08rem; font-weight:900;"${w}>${k("ai_title",e)}</h3>
        <p style="margin:0 0 0.8rem; color:#cbd5e1; font-size:0.88rem;"${w}>${k("ai_desc",e)}</p>
        <div id="mb-ai-prompt-holder"></div>
    `;const ye=yn(Qn);Ft.querySelector("#mb-ai-prompt-holder").appendChild(ye),Y(),Jt.appendChild(dt),Jt.appendChild(gt),Jt.appendChild(Ft),n(),ae.appendChild(Jt);const je=se("tab_detektiv");let ge=0,r=null,i=!1;const M=new Set,J=document.createElement("div");J.className="mb-card";function L(){const t=hr[ge],l=ur.find(z=>z.id===t.answerId)?.mindmapBox||null,h=l?Gt[l]:null,d=l?ur.filter(z=>z.mindmapBox===l):ur;J.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.75rem;">
                <div>
                    <h3 style="margin:0; font-size:1.08rem; font-weight:900;"${w}>${k("det_title",e)}</h3>
                    <div style="font-size:0.83rem; color:#94a3b8;">${k("lbl_mission",e)} ${ge+1}/${hr.length} • ${k("lbl_found",e)}: ${M.size}/${hr.length}</div>
                </div>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                    <button type="button" class="mb-btn-secondary" id="mb-det-hint">${i?k("btn_hide_hint",e):k("btn_show_hint",e)}</button>
                    <button type="button" class="mb-btn-secondary" id="mb-det-prev" ${ge===0?"disabled":""}>${k("btn_prev",e)}</button>
                    <button type="button" class="mb-btn-secondary" id="mb-det-next" ${ge===hr.length-1?"disabled":""}>${k("btn_next",e)}</button>
                </div>
            </div>

            <div style="padding:0.85rem 1.05rem; border-radius:14px; background:rgba(30,41,59,0.85); border-left:4px solid ${h?h.color:"#14b8a6"}; margin-bottom:0.8rem;">
                ${h?`
                    <div style="display:inline-flex; align-items:center; gap:0.35rem; font-size:0.74rem; font-weight:800; color:${h.color}; background:${h.bg}; border:1px solid ${h.border}; padding:0.16rem 0.55rem; border-radius:999px; margin-bottom:0.42rem;">
                        ${k("box_"+l,e)} (${d.length})
                    </div>
                `:""}
                <div style="font-size:0.98rem; font-weight:900; color:#ffffff;">${t.prompt}</div>
                ${i?`
                    <div style="margin-top:0.35rem; font-size:0.84rem; color:#fde68a;">
                        ${k("lbl_hint",e)} ${t.hint}
                        ${qt(`det${t.num}_h`,"mb-tr",e)}
                    </div>
                `:""}
            </div>

            ${r?`
                <div class="mb-feedback ${r.ok?"ok":"err"}" style="margin-bottom:0.8rem;">
                    <div>${r.text}</div>
                    ${r.subHtml||""}
                    ${r.ok&&ge<hr.length-1?`
                        <button type="button" class="mb-btn-primary" id="mb-det-advance" style="margin-top:0.5rem;">${k("btn_next",e)}</button>
                    `:""}
                </div>
            `:""}

            <div class="mb-stage-wrap">
                <div class="mb-stage-inner">
                    <img src="assets/min_bolig_vrimmel.jpg" onerror="this.src='assets/koekken_vrimmel.jpg'" alt="Min bolig detektiv" class="mb-stage-img" />
                    <div id="mb-det-layer"></div>
                </div>
            </div>
        `;const W=J.querySelector("#mb-det-layer");xr(J.querySelector(".mb-stage-wrap"),W,{lang:e}),d.forEach(z=>{const ze=Gt[z.mindmapBox],we=r?.ok&&z.id===t.answerId,$e=document.createElement("button");$e.type="button",$e.className=`mb-pegefelt ${we?"active show-mobile-label":"compact-mode"}`,$e.style.left=`${z.x}%`,$e.style.top=`${z.y}%`,$e.style.background="linear-gradient(135deg, rgba(15,23,42,0.94), rgba(30,41,59,0.95))",$e.style.border=`2px solid ${ze.color}`,$e.innerHTML=we?`<span class="mb-pegefelt-num" style="background:${ze.color}; color:#0f172a;">${z.num}</span><span class="mb-pegefelt-label">${z.shortLabel}</span>`:`<span class="mb-pegefelt-num" style="background:${ze.color}; color:#0f172a;">${z.num}</span>`,$e.onclick=()=>{z.id===t.answerId?(M.add(ge),r={ok:!0,text:`✓ ${k("det_found_prefix",e)} #${z.num} ${z.word} - »${z.sentence}«`,subHtml:qt(`w${z.num}_sent`,"mb-tr-sent",e)},_t(`${z.word}. ${z.sentence}`)):r={ok:!1,text:`✗ ${k("det_wrong_prefix",e)} #${z.num} (${z.shortLabel}). ${k("det_try_again",e)}`},L()},W.appendChild($e)});const v=J.querySelector("#mb-det-hint");v&&(v.onclick=()=>{i=!i,L()});const me=J.querySelector("#mb-det-prev");me&&(me.onclick=()=>{ge>0&&(ge--,r=null,i=!1,L())});const Z=J.querySelector("#mb-det-next");Z&&(Z.onclick=()=>{ge<hr.length-1&&(ge++,r=null,i=!1,L())});const U=J.querySelector("#mb-det-advance");U&&(U.onclick=()=>{ge++,r=null,i=!1,L()})}L(),je.appendChild(J),ae.appendChild(je);const le=se("tab_skrivehjaelp");mt=Pn({userKeywords:Ne,navigateFn:H,switchTab:G}),le.appendChild(mt),ae.appendChild(le);const E=se("tab_udtale");g=Gn({boxMetaMap:Gt,getImportedCandidates:kt,switchTab:G}),E.appendChild(g),ae.appendChild(E),C.appendChild(ue)}const zr='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',Zn='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',Ir='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',Xn='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',eo='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',mn='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>';function T(C){return(C||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function cr(C,H=.88){if(!C||!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const D=new SpeechSynthesisUtterance(C);D.lang="da-DK",D.rate=H,window.speechSynthesis.speak(D)}function Br(C){return(C||"").toLowerCase().replace(/[.,!?;:»«"()–\-]/g," ").replace(/\s+/g," ").trim()}function to(C,H){const D=C.trim().split(/\s+/).filter(Boolean),e=Br(H).split(/\s+/).filter(Boolean),m=Br(C),w=Br(H),ue=D.map(P=>{const re=Br(P);if(!re)return{word:P,score:100};let ne=0;for(const Te of e)if(Te===re){ne=100;break}else if(re.length>2&&(Te.includes(re)||re.includes(Te))){const qe=Math.min(Te.length,re.length)/Math.max(Te.length,re.length);ne=Math.max(ne,Math.round(qe*90))}return{word:P,score:ne}});let j=ue.length>0?Math.round(ue.reduce((P,re)=>P+re.score,0)/ue.length):0;return w&&(w.includes(m)||m.includes(w)&&w.length>=Math.max(4,m.length-3))&&(j=100,ue.forEach(P=>{P.score=100})),{overallScore:j,wordData:ue,transcript:H}}function cn(C,H,D,e){const m=()=>{H.textContent=e,setTimeout(()=>{H.innerHTML=D},1800)};if(navigator.clipboard?.writeText)navigator.clipboard.writeText(C).then(m).catch(m);else{const w=document.createElement("textarea");w.value=C,w.style.position="fixed",w.style.opacity="0",document.body.appendChild(w),w.select();try{document.execCommand("copy")}catch{}document.body.removeChild(w),m()}}const Pt=[{id:"sprogskole_by",num:1,titleKey:"box_1_title",qKey:"box_1_q",modelKey:"box_1_model",color:"#38bdf8",border:"rgba(56, 189, 248, 0.5)",bg:"rgba(56, 189, 248, 0.13)"},{id:"dage_tid",num:2,titleKey:"box_2_title",qKey:"box_2_q",modelKey:"box_2_model",color:"#f59e0b",border:"rgba(245, 158, 11, 0.5)",bg:"rgba(245, 158, 11, 0.13)"},{id:"kursister_laerer",num:3,titleKey:"box_3_title",qKey:"box_3_q",modelKey:"box_3_model",color:"#10b981",border:"rgba(16, 185, 129, 0.5)",bg:"rgba(16, 185, 129, 0.13)"},{id:"aktiviteter",num:4,titleKey:"box_4_title",qKey:"box_4_q",modelKey:"box_4_model",color:"#ec4899",border:"rgba(236, 72, 153, 0.5)",bg:"rgba(236, 72, 153, 0.13)"},{id:"pauser",num:5,titleKey:"box_5_title",qKey:"box_5_q",modelKey:"box_5_model",color:"#a855f7",border:"rgba(168, 85, 247, 0.5)",bg:"rgba(168, 85, 247, 0.13)"},{id:"transport",num:6,titleKey:"box_6_title",qKey:"box_6_q",modelKey:"box_6_model",color:"#22c55e",border:"rgba(34, 197, 94, 0.5)",bg:"rgba(34, 197, 94, 0.13)"}],Cr=Object.fromEntries(Pt.map(C=>[C.id,C])),rr=[{num:1,id:"sprogskole",word:"en sprogskole",gender:"en",forms:"en sprogskole · sprogskolen · sprogskoler",mindmapBox:"sprogskole_by",x:29,y:78,stikord:"sprogskole · 3 gange/uge"},{num:2,id:"by",word:"en by",gender:"en",forms:"en by · byen · byer",mindmapBox:"sprogskole_by",x:4,y:45,stikord:"stor by · centrum"},{num:3,id:"klassevaerelse",word:"et klasseværelse",gender:"et",forms:"et klasseværelse · klasseværelset · klasseværelser",mindmapBox:"sprogskole_by",x:38,y:45,stikord:"lyst klasseværelse"},{num:4,id:"ur",word:"et ur",gender:"et",forms:"et ur · uret · ure",mindmapBox:"dage_tid",x:28,y:7,stikord:"kl. 9 · undervisning"},{num:5,id:"morgen",word:"en morgen",gender:"en",forms:"en morgen · morgenen · morgener",mindmapBox:"dage_tid",x:14,y:19,stikord:"om morgenen · kl. 9"},{num:6,id:"kalender",word:"en kalender",gender:"en",forms:"en kalender · kalenderen · kalendere",mindmapBox:"dage_tid",x:40,y:18,stikord:"kalender · prøvedato"},{num:7,id:"laerer",word:"en lærer",gender:"en",forms:"en lærer · læreren · lærere",mindmapBox:"kursister_laerer",x:35,y:27,stikord:"sjov og venlig lærer"},{num:8,id:"kursist",word:"en kursist",gender:"en",forms:"en kursist · kursisten · kursister",mindmapBox:"kursister_laerer",x:52,y:61,stikord:"hold med 12 personer"},{num:9,id:"klassekammerat",word:"en klassekammerat",gender:"en",forms:"en klassekammerat · klassekammeraten · klassekammerater",mindmapBox:"kursister_laerer",x:52,y:33,stikord:"klassekammerat · dialoger"},{num:10,id:"gruppe",word:"en gruppe",gender:"en",forms:"en gruppe · gruppen · grupper",mindmapBox:"kursister_laerer",x:69,y:46,stikord:"lille gruppe · tale dansk"},{num:11,id:"tavle",word:"en tavle",gender:"en",forms:"en tavle · tavlen · tavler",mindmapBox:"aktiviteter",x:25,y:23,stikord:"nye ord · tavlen"},{num:12,id:"telefon",word:"en telefon",gender:"en",forms:"en telefon · telefonen · telefoner",mindmapBox:"aktiviteter",x:30,y:47,stikord:"nye ord · telefonen"},{num:13,id:"computer",word:"en computer",gender:"en",forms:"en computer · computeren · computere",mindmapBox:"aktiviteter",x:67,y:51,stikord:"skrive · computer"},{num:14,id:"haefte",word:"et hæfte",gender:"et",forms:"et hæfte · hæftet · hæfter",mindmapBox:"aktiviteter",x:46,y:60,stikord:"hæfte · nye ord"},{num:15,id:"kaffe",word:"en kop kaffe",gender:"en",forms:"kaffe · en kop kaffe",mindmapBox:"pauser",x:84,y:28,stikord:"kaffe · klassekammerater"},{num:16,id:"pause",word:"en pause",gender:"en",forms:"en pause · pausen · pauser",mindmapBox:"pauser",x:76,y:24,stikord:"15 min. pause · formiddag"},{num:17,id:"cykel",word:"en cykel",gender:"en",forms:"en cykel · cyklen · cykler",mindmapBox:"transport",x:77,y:89,stikord:"cykel · til sprogskolen"},{num:18,id:"bus",word:"en bus",gender:"en",forms:"en bus · bussen · busser",mindmapBox:"transport",x:94,y:80,stikord:"bus · om vinteren"},{num:19,id:"tog",word:"et tog",gender:"et",forms:"et tog · toget · tog",mindmapBox:"transport",x:96,y:41,stikord:"tog · fra nabobyen"},{num:20,id:"bil",word:"en bil",gender:"en",forms:"en bil · bilen · biler",mindmapBox:"transport",x:7,y:88,stikord:"bil · til sprogskolen"}],Ar=[{wordId:"sprogskole",box:"sprogskole_by",prompt:"Find indgangen til den bygning, hvor voksne lærer dansk.",hint:"Kig nederst til venstre ved hoveddøren."},{wordId:"ur",box:"dage_tid",prompt:"Find det runde ur, der viser hvad klokken er.",hint:"Hænger helt oppe over tavlen."},{wordId:"kalender",box:"dage_tid",prompt:"Find den lille grønne kalender på væggen ved siden af tavlen.",hint:"Hænger lige til højre for den grønne tavle."},{wordId:"laerer",box:"kursister_laerer",prompt:"Find den sjove og venlige lærer, der står ved tavlen.",hint:"Hun står til venstre i klasseværelset."},{wordId:"gruppe",box:"kursister_laerer",prompt:"Find de fire kursister, der sidder sammen om ét bord.",hint:"Kig i midten til højre."},{wordId:"telefon",box:"aktiviteter",prompt:"Find telefonen på bordet, hvor man kan lære nye ord.",hint:"Ligger på det lille bord forrest til venstre under tavlen."},{wordId:"computer",box:"aktiviteter",prompt:"Find den bærbare computer på gruppebordet.",hint:"Den står åben på bordet hos de fire kursister."},{wordId:"kaffe",box:"pauser",prompt:"Find den dampende kop kaffe på pausebordet.",hint:"Står på bordet øverst til højre."},{wordId:"pause",box:"pauser",prompt:"Find de tre kursister, der hygger sig sammen i pausen.",hint:"Kig øverst til højre i rummet."},{wordId:"cykel",box:"transport",prompt:"Find cyklen på den grønne cykelsti foran skolen.",hint:"Kig nederst på vejen."},{wordId:"bus",box:"transport",prompt:"Find den gule bybus, der kører forbi stoppestedet.",hint:"Kig helt nederst til højre."},{wordId:"tog",box:"transport",prompt:"Find toget, der kører på skinner i baggrunden.",hint:"Kig til højre uden for bygningen."}],pn=[{q:"Jeg går ___ sprogskole tre gange om ugen.",opts:["på","i"],ans:"på",exp:'På dansk siger man altid "gå på sprogskole".'},{q:"Jeg tager ___ bus, når det regner.",opts:["med","på"],ans:"med",exp:'Man kører "med bus" eller "med tog".'},{q:"Vi drikker kaffe ___ pausen.",opts:["i","på"],ans:"i",exp:'Om et tidsrum man er inde i: "i pausen".'},{q:"Jeg kører ___ cykel til skolen.",opts:["på","med"],ans:"på",exp:'Man sidder ovenpå cyklen: "på cykel".'},{q:"Jeg går i skole ___ mandagen og onsdagen.",opts:["om","i"],ans:"om",exp:'Ved faste ugedage bruger dansk "om mandagen".'},{q:"Vores hold sidder ___ et lyst klasseværelse.",opts:["i","på"],ans:"i",exp:'Et rum der omslutter os: "i et klasseværelse".'}],gn=[{base:"sprogskole (gå ___ sprogskole)",opts:["på","i","om"],ans:"på",exp:'"gå på sprogskole".'},{base:"morgenen (___ morgenen kl. 9)",opts:["om","i","på"],ans:"om",exp:'Tid på dagen som vane: "om morgenen".'},{base:"fods (gå ___ fods)",opts:["til","med","på"],ans:"til",exp:'Fast udtryk: "gå til fods".'},{base:"gruppe (tale ___ en lille gruppe)",opts:["i","på","til"],ans:"i",exp:'Inde i fællesskabet: "i en lille gruppe".'},{base:"computer (skrive ___ computer)",opts:["på","i","med"],ans:"på",exp:'Skærm/flade: "skrive på computer".'}],bn=[{before:"Jeg går ",after:" sprogskole tre gange om ugen.",opts:["på","i","om"],ans:"på",exp:'Altid "på sprogskole".'},{before:"Undervisningen starter kl. 9 ",after:" morgenen.",opts:["om","på","til"],ans:"om",exp:'Vane om morgenen: "om morgenen".'},{before:"Vi lærer nye ord ",after:" telefonen.",opts:["på","i","om"],ans:"på",exp:'Skærm/app: "på telefonen".'},{before:"Om vinteren tager jeg ",after:" bus til skolen.",opts:["med","på","i"],ans:"med",exp:'Offentlig transport: "med bus".'},{before:"Læreren skriver de nye ord ",after:" tavlen.",opts:["på","i","om"],ans:"på",exp:'Flade: "på tavlen".'}],Nr=[{target:["Jeg","går","på sprogskole","tre gange om ugen"],pool:["tre gange om ugen","går","Jeg","på sprogskole"]},{target:["Undervisningen","starter","klokken ni","om morgenen"],pool:["om morgenen","Undervisningen","klokken ni","starter"]},{target:["Vores lærer","er","sjov og venlig","i klassen"],pool:["i klassen","Vores lærer","sjov og venlig","er"]},{target:["Vi","lærer","nye ord","på telefonen"],pool:["på telefonen","Vi","nye ord","lærer"]},{target:["Jeg","drikker","en kop kaffe","med mine klassekammerater"],pool:["med mine klassekammerater","en kop kaffe","Jeg","drikker"]},{target:["Jeg","kører","på cykel","til sprogskolen"],pool:["til sprogskolen","kører","Jeg","på cykel"]}],pr={s1:["Jeg","Vi","Vores lærer","Min klassekammerat"],s2:["går","lærer","skriver","drikker","taler","kører"],s3:["på sprogskole","nye ord","en kop kaffe","dansk","på cykel","en tekst"],s4:["på telefonen","i pausen","på tavlen","i en lille gruppe","til sprogskolen","om morgenen"]},Wr={sprogskole_by:{id:"sprogskole_by",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Min sprogskole","Vores klasseværelse"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["I en stor by","Tæt på centrum","På skolen"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["Nu","I dag","Siden august"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derfor","Desuden","Heldigvis"]},at_clause:{labelKey:"cat_at_mening",mode:"at_clause",options:["Jeg er glad for, at","Jeg synes, at"]}},verbs:["går","ligger","er","har"],atSubjects:["min sprogskole","jeg","vores klasseværelse"],atVerbs:["ligger","er","har"],invertedSubjects:["jeg","min sprogskole","vi"],objects:["på sprogskole tre gange om ugen","i en stor by","lyst og pænt","tæt på centrum"],extConj:[{label:"Ingen udvidelse",text:""},{label:", fordi det er tæt på min bolig",text:", fordi det er tæt på min bolig"},{label:", og der er en god stemning",text:", og der er en god stemning"}],extRel:[{label:", som ligger tæt på stationen",text:", som ligger tæt på stationen"},{label:", der er meget lyst og pænt",text:", der er meget lyst og pænt"}]},dage_tid:{id:"dage_tid",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Vi","Undervisningen"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["Om morgenen","Mandag og onsdag","Tre gange om ugen","Klokken ni"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["På sprogskolen","På mit hold"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derfor","Derefter","Bagefter"]},at_clause:{labelKey:"cat_at_mening",mode:"at_clause",options:["Jeg synes, at","Det er godt, at"]}},verbs:["går","har","starter","møder","skriver"],atSubjects:["vi","jeg","undervisningen"],atVerbs:["starter","passer godt","har tid"],invertedSubjects:["jeg","vi","undervisningen"],objects:["på skolen klokken ni","klokken ni om morgenen","prøvedatoen i min kalender","undervisning tre dage om ugen"],extConj:[{label:"Ingen udvidelse",text:""},{label:", så jeg har tid til lektier",text:", så jeg har tid til lektier"},{label:", men om aftenen læser jeg hjemme",text:", men om aftenen læser jeg hjemme"}],extRel:[{label:", som passer godt til min hverdag",text:", som passer godt til min hverdag"},{label:", der giver mig en god rytme",text:", der giver mig en god rytme"}]},kursister_laerer:{id:"kursister_laerer",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Vores lærer","Jeg","Vi","Mine klassekammerater"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["På mit hold","I klassen","I en lille gruppe"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Desuden","Derfor","Heldigvis"]},at_clause:{labelKey:"cat_at_mening",mode:"at_clause",options:["Jeg er glad for, at","Jeg synes, at"]}},verbs:["er","øver","taler","hjælper","kommer"],atSubjects:["vores lærer","vi","kursisterne"],atVerbs:["er sjov og venlig","hjælper hinanden","taler dansk"],invertedSubjects:["vi","jeg","kursisterne"],objects:["sjov og venlig","kursist på et hold med tolv personer","dialoger med min klassekammerat","dansk i en lille gruppe"],extConj:[{label:"Ingen udvidelse",text:""},{label:", fordi alle hjælper hinanden",text:", fordi alle hjælper hinanden"},{label:", og vi griner meget sammen",text:", og vi griner meget sammen"}],extRel:[{label:", som er sjov og venlig",text:", som er sjov og venlig"},{label:", der kommer fra hele verden",text:", der kommer fra hele verden"}]},aktiviteter:{id:"aktiviteter",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Vi","Jeg","Læreren"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["I undervisningen","Hver dag","Først","Bagefter"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["På tavlen","På telefonen","I en lille gruppe"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Desuden","Derefter","Også"]},at_clause:{labelKey:"cat_at_mening",mode:"at_clause",options:["Jeg synes, at","Jeg kan godt lide, at"]}},verbs:["lærer","skriver","taler","øver","laver"],atSubjects:["vi","jeg"],atVerbs:["lærer nye ord","taler dansk","øver udtale"],invertedSubjects:["vi","jeg","læreren"],objects:["nye ord på telefonen","de nye ord på tavlen","en tekst på min computer","nye danske ord i mit hæfte","dialoger med min klassekammerat"],extConj:[{label:"Ingen udvidelse",text:""},{label:", fordi jeg lærer meget af at tale",text:", fordi jeg lærer meget af at tale"},{label:", og vi øver udtale sammen",text:", og vi øver udtale sammen"}],extRel:[{label:", som handler om hverdagen i Danmark",text:", som handler om hverdagen i Danmark"},{label:", der gør mig mere sikker",text:", der gør mig mere sikker"}]},pauser:{id:"pauser",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Vi","Mine klassekammerater og jeg"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["I pausen","Midt på formiddagen","Klokken halv elleve"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["På skolen","Udenfor","Ved bordet"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derfor","Bagefter","Samtidig"]},at_clause:{labelKey:"cat_at_mening",mode:"at_clause",options:["Jeg synes, at","Det er hyggeligt, at"]}},verbs:["drikker","har","snakker","sidder"],atSubjects:["vi","jeg"],atVerbs:["kan slappe af","snakker dansk","hygger os"],invertedSubjects:["jeg","vi"],objects:["en kop kaffe med mine klassekammerater","femten minutters pause midt på formiddagen","en kop te i pausen","med mine venner"],extConj:[{label:"Ingen udvidelse",text:""},{label:", fordi vi trænger til frisk energi",text:", fordi vi trænger til frisk energi"},{label:", og vi øver dansk samtidig",text:", og vi øver dansk samtidig"}],extRel:[{label:", som altid er meget hyggelig",text:", som altid er meget hyggelig"},{label:", der giver ny energi til resten af timen",text:", der giver ny energi til resten af timen"}]},transport:{id:"transport",starts:{person:{labelKey:"cat_person",mode:"normal",options:["Jeg","Min klassekammerat","Nogle kursister","Det"]},tid:{labelKey:"cat_tid",mode:"inversion",options:["Om morgenen","Om vinteren","Når det regner","Hver dag"]},sted:{labelKey:"cat_sted",mode:"inversion",options:["På cykelstien","Fra nabobyen"]},sammenhaeng:{labelKey:"cat_sammenhaeng",mode:"inversion",options:["Derfor","Heldigvis","Men"]},at_clause:{labelKey:"cat_at_mening",mode:"at_clause",options:["Jeg er glad for, at","Jeg synes, at"]}},verbs:["kører","tager","cykler","går"],atSubjects:["det","jeg","bussen"],atVerbs:["er hurtigt","kan cykle","stopper tæt på"],invertedSubjects:["jeg","min klassekammerat","det"],objects:["på cykel til sprogskolen","med bus til skolen","toget fra nabobyen","i bil til sprogskolen","kun femten minutter"],extConj:[{label:"Ingen udvidelse",text:""},{label:", fordi det giver frisk luft",text:", fordi det giver frisk luft"},{label:", men om vinteren tager jeg med bus",text:", men om vinteren tager jeg med bus"}],extRel:[{label:", som stopper lige foran skolen",text:", som stopper lige foran skolen"},{label:", der kun tager femten minutter",text:", der kun tager femten minutter"}]}},ro=new Set(["jeg","vi","du","han","hun","de","det","den","der","som","og","men","fordi","så","at","er","var","har","kan","vil","en","et","i","på","til","fra","med","om","min","mit","mine","vores","sig","også","meget","lidt","godt","her"]);function un(C){const H=[];return C.forEach(D=>{D.replace(/[.,!?;:]/g,"").split(/\s+/).forEach(e=>{const m=e.trim();m.length>=3&&!ro.has(m.toLowerCase())&&!H.some(w=>w.toLowerCase()===m.toLowerCase())&&H.push(m)})}),H.slice(0,4).join(" · ")}const kn=[{q:'Hvad er bedst at skrive i boksen "sprogskole / by" på dit mindmap?',opts:["Odense · centrum · lyst klasseværelse","Jeg går på sprogskole i Odense, og den ligger tæt på centrum."],ans:"Odense · centrum · lyst klasseværelse",exp:"Korte stikord hjælper dig med at tale frit i stedet for at læse op."},{q:'Hvad er et godt stikord til boksen "transport til sprogskolen"?',opts:["cykel 15 min. · bus i regnvejr","Jeg cykler til sprogskolen på 15 minutter, men når det regner tager jeg bussen."],ans:"cykel 15 min. · bus i regnvejr",exp:"2–4 korte stikord er nok til at huske hele din fortælling."}],yr=[{examinerQ:"Hvor går du på sprogskole?",options:[{text:"Jeg går på sprogskole i Odense tre dage om ugen.",correct:!0},{text:"Jeg køber på sprogskole i Odense tre dage om ugen.",correct:!1},{text:"Jeg sover på sprogskole i Odense tre dage om ugen.",correct:!1}],tip:'På dansk bruger vi verbet "går" sammen med skole: "Jeg går på sprogskole".'},{examinerQ:"Hvornår starter undervisningen?",options:[{text:"Undervisningen starter kl. 9 på morgenen.",correct:!1},{text:"Undervisningen starter kl. 9 om morgenen.",correct:!0},{text:"Undervisningen starter kl. 9 i morgenen.",correct:!1}],tip:'Om faste tidspunkter på dagen bruger dansk "om": "om morgenen", "om aftenen".'},{examinerQ:"Hvad laver I sammen i en lille gruppe?",options:[{text:"Vi taler dansk sammen i en lille gruppe.",correct:!0},{text:"Vi sover dansk sammen i en lille gruppe.",correct:!1},{text:"Vi betaler dansk sammen i en lille gruppe.",correct:!1}],tip:'Om sprog bruger vi verbet "taler": "Vi taler dansk sammen".'},{examinerQ:"Hvad laver du med dit hæfte i undervisningen?",options:[{text:"Jeg drikker nye danske ord i mit hæfte.",correct:!1},{text:"Jeg skriver nye danske ord i mit hæfte.",correct:!0},{text:"Jeg cykler nye danske ord i mit hæfte.",correct:!1}],tip:'I et hæfte "skriver" man nye ord og noter.'},{examinerQ:"Hvad drikker du i pausen?",options:[{text:"I pausen spiser jeg te.",correct:!1},{text:"I pausen kører jeg te.",correct:!1},{text:"I pausen drikker jeg te.",correct:!0}],tip:'Til te, kaffe og vand bruger vi verbet "drikker" - ikke "spiser".'},{examinerQ:"Hvem drikker du kaffe med i pausen?",options:[{text:"Jeg drikker en kop kaffe med dine venner.",correct:!1},{text:"Jeg drikker en kop kaffe med mine venner.",correct:!0},{text:"Jeg drikker en kop kaffe med hans venner.",correct:!1}],tip:'Når "Jeg" er personen, passer ejestedordet "mine" til flertal ("mine venner").'},{examinerQ:"Hvordan kommer du til sprogskolen?",options:[{text:"Jeg cykler i sprogskole.",correct:!1},{text:"Jeg cykler på sprogskole.",correct:!1},{text:"Jeg cykler til sprogskole.",correct:!0}],tip:'Når man bevæger sig hen mod et sted, bruger vi "til": "Jeg cykler til sprogskole".'},{examinerQ:"Hvor lang tid tager det?",options:[{text:"Det tager 15 min.",correct:!0},{text:"Det siger 15 min.",correct:!1},{text:"Det spiser 15 min.",correct:!1}],tip:'Om varighed af en tur bruger dansk altid verbet "tager": "Det tager 15 min.".'},{examinerQ:"Hvad vil du gerne lave, når du er færdig med sprogskolen?",options:[{text:"Jeg vil gerne glemme et godt arbejde i Danmark.",correct:!1},{text:"Jeg vil gerne lukke et godt arbejde i Danmark.",correct:!1},{text:"Jeg vil gerne finde et godt arbejde i Danmark.",correct:!0}],tip:'Efter sprogskolen vil mange "finde et godt arbejde" eller tage en uddannelse.'}],fn=`Du er en venlig og tålmodig dansk-eksaminator til mundtlig prøve (A1/A2 - DU1/DU2).
Emnet er "Min sprogskole" med de 6 punkter: 1) sprogskole / by, 2) dage / tid, 3) kursister / lærer, 4) aktiviteter, 5) pauser, 6) transport til sprogskolen.

Start med at byde mig velkommen på enkelt dansk og bed mig fortælle om min sprogskole (Del 1).
Når jeg har fortalt om min sprogskole, skal du stille 4–5 korte, venlige opfølgende spørgsmål ét ad gangen (Del 2) - fx om hvad der er lettest/sværest, hvordan jeg øver dansk hjemme, og hvad mine planer er bagefter.
Brug korte, klare A1/A2-sætninger og giv kun blide sprogtips helt til sidst.`;function no(){if(document.getElementById("min-sprogskole-styles"))return;const C=document.createElement("style");C.id="min-sprogskole-styles",C.textContent=`
        .ms-view {
            max-width: 1080px;
            width: 100%;
            margin: 0 auto;
            padding: 0.75rem 1rem 4.5rem;
            color: #f1f5f9;
            box-sizing: border-box;
            overflow-x: hidden;
        }
        .ms-view *, .ms-view *::before, .ms-view *::after { box-sizing: border-box; }
        .ms-hero { text-align: center; margin: 0.5rem 0 1.4rem; }
        .ms-badge {
            display: inline-flex; align-items: center; gap: 0.45rem;
            background: rgba(20, 184, 166, 0.15); border: 1px solid rgba(45, 212, 191, 0.45);
            color: #5eead4; padding: 0.3rem 0.85rem; border-radius: 999px;
            font-size: 0.8rem; font-weight: 800; margin-bottom: 0.55rem;
        }
        .ms-hero h1 { margin: 0 0 0.4rem; font-size: clamp(1.65rem, 3.4vw, 2.25rem); font-weight: 800; color: #f8fafc; }
        .ms-hero p { margin: 0 auto; max-width: 760px; color: #94a3b8; font-size: 0.96rem; line-height: 1.55; }
        .ms-sub-tr { display: block; font-size: 0.82rem; color: #94a3b8; font-weight: 500; margin-top: 0.22rem; line-height: 1.4; }
        .ms-tabs {
            display: flex; flex-wrap: wrap; gap: 0.35rem; justify-content: center;
            background: #101419; border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px; padding: 5px; margin-bottom: 1.35rem;
        }
        .ms-tab {
            background: transparent; border: none; color: #94a3b8;
            padding: 0.52rem 0.82rem; border-radius: 9px; font-size: 0.82rem; font-weight: 700;
            cursor: pointer; transition: all 0.15s ease;
        }
        .ms-tab:hover { color: #f8fafc; }
        .ms-tab.active { background: #e2e8f0; color: #0f172a; }
        .ms-card {
            background: #151a21; border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 16px; padding: 1.2rem 1.3rem; margin-bottom: 1.15rem;
        }
        .ms-card h2 { margin: 0 0 0.35rem; font-size: 1.08rem; font-weight: 800; color: #f8fafc; }
        .ms-filter-row { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.9rem; }
        .ms-pill {
            background: #1a212b; border: 1px solid rgba(203, 213, 225, 0.18);
            color: #cbd5e1; padding: 0.38rem 0.78rem; border-radius: 999px;
            font-size: 0.8rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 0.35rem;
        }
        .ms-pill:hover { border-color: rgba(203, 213, 225, 0.42); color: #ffffff; }
        .ms-pill.active { background: #2b6e78; border-color: #4c9ba6; color: #ffffff; }
        .ms-stage-wrap {
            position: relative; width: 100%; border-radius: 14px; overflow: hidden;
            border: 1px solid rgba(203, 213, 225, 0.18); background: #0b1017;
        }
        .ms-stage-img { width: 100%; height: auto; display: block; }
        .ms-pins-layer { position: absolute; inset: 0; pointer-events: none; }
        .ms-pin {
            position: absolute; transform: translate(-50%, -50%); pointer-events: auto;
            width: 26px; height: 26px; border-radius: 999px; border: 2px solid #ffffff;
            color: #0f172a; font-size: 0.76rem; font-weight: 900; cursor: pointer;
            display: inline-flex; align-items: center; justify-content: center;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.55); transition: transform 0.15s ease;
        }
        .ms-pin:hover, .ms-pin.selected { transform: translate(-50%, -50%) scale(1.22); z-index: 5; }
        .ms-pin.selected { box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.7), 0 4px 14px rgba(0,0,0,0.6); }
        .ms-detail-box {
            margin-top: 1rem; background: #101419; border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 14px; padding: 1.05rem 1.15rem;
        }
        .ms-btn-primary {
            background: #2b6e78; border: 1px solid #3d8b96; color: #ffffff;
            padding: 0.5rem 1rem; border-radius: 10px; font-size: 0.85rem; font-weight: 700;
            cursor: pointer; display: inline-flex; align-items: center; gap: 0.4rem;
        }
        .ms-btn-primary:hover { background: #35838f; }
        .ms-btn-primary:disabled { opacity: 0.45; cursor: not-allowed; }
        .ms-btn-ghost {
            background: transparent; border: 1px solid rgba(203, 213, 225, 0.22); color: #cbd5e1;
            padding: 0.46rem 0.85rem; border-radius: 9px; font-size: 0.82rem; font-weight: 600;
            cursor: pointer; display: inline-flex; align-items: center; gap: 0.35rem;
        }
        .ms-btn-ghost:hover { border-color: rgba(203, 213, 225, 0.45); color: #ffffff; }
        .ms-mm-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 0.9rem; }
        .ms-mm-box {
            background: #101419; border: 1.5px solid rgba(203, 213, 225, 0.16);
            border-radius: 14px; padding: 0.95rem 1rem; display: flex; flex-direction: column; gap: 0.55rem;
        }
        .ms-input {
            background: #151a21; border: 1px solid rgba(203, 213, 225, 0.22); color: #f8fafc;
            padding: 0.45rem 0.75rem; border-radius: 9px; font-size: 0.88rem; width: 100%;
        }
        .ms-input:focus { outline: none; border-color: #4c9ba6; }
        .ms-chip {
            background: #1a212b; border: 1px solid rgba(203, 213, 225, 0.18); color: #cbd5e1;
            padding: 0.38rem 0.72rem; border-radius: 8px; font-size: 0.83rem; font-weight: 600; cursor: pointer;
        }
        .ms-chip:hover { border-color: rgba(203, 213, 225, 0.45); color: #ffffff; }
        .ms-chip.active { background: #e2e8f0; border-color: #e2e8f0; color: #0f172a; font-weight: 700; }
        .ms-chip.petrol { background: rgba(43, 110, 120, 0.32); border-color: #4c9ba6; color: #e2f5f7; font-weight: 700; }
        .ms-opt-btn {
            width: 100%; text-align: left; background: #101419; border: 1.5px solid rgba(203, 213, 225, 0.18);
            color: #f8fafc; padding: 0.75rem 0.95rem; border-radius: 11px; font-size: 0.92rem; font-weight: 700; cursor: pointer;
        }
        .ms-opt-btn.correct { border-color: #22c55e; background: rgba(34, 197, 94, 0.18); }
        .ms-opt-btn.wrong { border-color: #ef4444; background: rgba(239, 68, 68, 0.18); }
        .ms-slot-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; margin-bottom: 0.85rem; }
        .ms-slot {
            min-height: 58px; background: #101419; border: 1.5px dashed rgba(203, 213, 225, 0.25);
            border-radius: 11px; padding: 0.45rem 0.55rem; display: flex; flex-direction: column; justify-content: center;
            cursor: pointer; text-align: center;
        }
        .ms-ud-ring {
            width: 56px; height: 56px; border-radius: 999px; display: flex; align-items: center; justify-content: center;
            font-weight: 900; font-size: 0.85rem; color: #ffffff; flex-shrink: 0;
        }
        .ms-word-chip { padding: 0.25rem 0.55rem; border-radius: 7px; font-size: 0.82rem; font-weight: 700; border: 1px solid transparent; }
        @media (max-width: 640px) {
            .ms-view { padding: 0.55rem 0.65rem 3.5rem; }
            .ms-card { padding: 0.95rem 0.85rem; }
            .ms-slot-grid { grid-template-columns: repeat(2, 1fr); }
            .ms-input { font-size: 16px; }
        }
    `,document.head.appendChild(C)}function uo(C,H,D={}){no(),xn(),C.innerHTML="";const e="lingcog_min_sprogskole_skrive_v1",m="lingcog_min_sprogskole_mm_v1",w="lingcog_min_sprogskole_udtale_v1",ue=["tab1","tab2","tab3","tab4","tab5","tab6","tab7","tab8"],j=String(D?.subPath||"").split("/").filter(Boolean).map(s=>{try{return decodeURIComponent(s)}catch{return s}}),P=s=>{if(!s)return null;const K=String(s).trim().toLowerCase();return rr.find(x=>String(x.id||"").toLowerCase()===K||String(x.clean||"").toLowerCase()===K||String(x.word||"").toLowerCase()===K||String(x.num)===K)||null},re=j[0]||"",ne=j[1]||"",Te=re==="tab_vrimmel"?"tab1":re,qe=ue.includes(Te),He=P(qe?ne||D?.focusWord:re||D?.focusWord);let oe=qe?Te:"tab1",S="all",et=He?He.id:rr[0].id,Ye=0,De=0,_e=null,ae=0,mt=0,at=!1,g=null,ie="a",G={a:{idx:0,score:0,picked:null},b:{idx:0,score:0,picked:null},c:{idx:0,score:0,picked:null}},se=0,pe=[],Ae=null,Je={s1:pr.s1[0],s2:pr.s2[0],s3:pr.s3[0],s4:pr.s4[0]},Ke=Pt[0].id,Re=wn(),he={};try{he=JSON.parse(localStorage.getItem(e)||"{}")||{}}catch{he={}}Pt.forEach(s=>{Array.isArray(he[s.id])||(he[s.id]=[])});let Le="person",tt="conj",B={};function ct(s,K){const x=Wr[s],_=K&&x.starts[K]?K:"person";Le=_,tt="conj",B={start:x.starts[_].options[0],verb:x.verbs[0],invSubj:x.invertedSubjects[0],atSubj:x.atSubjects[0],atVerb:x.atVerbs[0],object:x.objects[0],skipStep3:!1,ext:""}}ct(Ke);function ft(){try{localStorage.setItem(e,JSON.stringify(he))}catch{}}function Ge(){const K=Wr[Ke].starts[Le]?.mode||"normal",x=[];K==="at_clause"?(B.start.trim()&&x.push(B.start.trim()),B.atSubj.trim()&&x.push(B.atSubj.trim()),B.atVerb.trim()&&x.push(B.atVerb.trim()),B.object.trim()&&x.push(B.object.trim())):(B.start.trim()&&x.push(B.start.trim()),B.verb.trim()&&x.push(B.verb.trim()),K==="inversion"&&B.invSubj.trim()&&x.push(B.invSubj.trim()),!(K==="normal"&&B.skipStep3)&&B.object.trim()&&x.push(B.object.trim()));let _=x.join(" ").replace(/\s+/g," ").trim();if(!_)return"";if(_=_.charAt(0).toUpperCase()+_.slice(1),B.ext.trim()){const $=B.ext.trim();_+=$.startsWith(",")||$.startsWith(".")?$:" "+$}return/[.!?]$/.test(_)||(_+="."),_}let Ie={};try{Ie=JSON.parse(localStorage.getItem(m)||"{}")||{}}catch{Ie={}}let Ue=!1,Ce=0,pt=null;function Fe(){try{localStorage.setItem(m,JSON.stringify(Ie))}catch{}}let We=[];try{We=JSON.parse(localStorage.getItem(w)||"[]")||[]}catch{We=[]}Array.isArray(We)||(We=[]);let be=null,Qe={},bt={};const At=window.SpeechRecognition||window.webkitSpeechRecognition,st=At?new At:null;st&&(st.lang="da-DK",st.interimResults=!1,st.maxAlternatives=1);function xt(){try{localStorage.setItem(w,JSON.stringify(We))}catch{}}function Nt(){const s=[];Pt.forEach(K=>{(he[K.id]||[]).forEach(x=>{x.trim()&&s.push({boxId:K.id,text:x.trim()})})}),s.length>0&&(We=s,Qe={},xt())}let vt="quiz",ke=0,Ve=null;const Be=new Set,Se=document.createElement("div");Se.className="view-container ms-view";function O(){Se.innerHTML="";const s=Yt()||"da",K=Mn(s)?' dir="rtl"':"",x=oe==="tab1"?`#/${s}/mit_hverdagsliv_sprogskole/tab_vrimmel/${encodeURIComponent(et)}`:`#/${s}/mit_hverdagsliv_sprogskole/${oe}`;window.location.hash!==x&&history.replaceState(null,"",x);const _=document.createElement("div");_.className="top-bar";const $=document.createElement("button");$.className="back-btn",$.textContent="← "+q("back_to_hub",s),$.onclick=()=>{window.speechSynthesis?.cancel(),H("mit_hverdagsliv")},_.appendChild($),Se.appendChild(_);const ce=document.createElement("div");ce.className="ms-hero",ce.innerHTML=`
            <div class="ms-badge"${K}>${T(q("page_badge",s))}</div>
            <h1${K}>${T(q("page_title",s))}</h1>
            <p${K}>${T(q("page_subtitle",s))}</p>
        `,Se.appendChild(ce);const y=document.createElement("div");y.className="ms-tabs";const xe=["tab1","tab2","tab3","tab4","tab5","tab6","tab7","tab8"];y.innerHTML=xe.map((de,ee)=>`
            <button type="button" class="ms-tab ${oe===de?"active":""}" data-mstab="${de}"${K}>
                ${T(q("tab_"+(ee+1),s))}
            </button>
        `).join(""),y.querySelectorAll("[data-mstab]").forEach(de=>{de.onclick=()=>{oe=de.dataset.mstab,O()}}),Se.appendChild(y),oe==="tab1"?zt(s,K):oe==="tab2"?Oe(s,K):oe==="tab3"?ut(s,K):oe==="tab4"?Tt(s,K):oe==="tab5"?a(s,K):oe==="tab6"?Pe(s,K):oe==="tab7"?nt(s,K):Lt(s,K)}function zt(s,K){const x=document.createElement("div");x.className="ms-card";const _=document.createElement("div");_.className="ms-filter-row",_.innerHTML=`
            <button type="button" class="ms-pill ${S==="all"?"active":""}" data-filt="all">${T(q("f1_all",s))}</button>
            ${Pt.map(f=>`
                <button type="button" class="ms-pill ${S===f.id?"active":""}" data-filt="${f.id}" style="border-color:${S===f.id?f.color:"rgba(203,213,225,0.18)"};">
                    <span style="width:9px; height:9px; border-radius:999px; background:${f.color}; display:inline-block;"></span>
                    <span>${f.num}. ${T(q(f.titleKey,s))}</span>
                </button>
            `).join("")}
        `,_.querySelectorAll("[data-filt]").forEach(f=>{f.onclick=()=>{S=f.dataset.filt,O()}}),x.appendChild(_);const $=document.createElement("div");$.className="ms-stage-wrap",$.innerHTML=`<img src="${en}assets/min_sprogskole_vrimmel.jpg" alt="Min sprogskole vrimlebillede" class="ms-stage-img" />`;const ce=document.createElement("div");ce.className="ms-pins-layer",rr.forEach(f=>{const Ee=Cr[f.mindmapBox],Me=document.createElement("button");Me.type="button",Me.className=`ms-pin ${f.id===et?"selected":""}`,Me.style.left=`${f.x}%`,Me.style.top=`${f.y}%`,Me.style.background=Ee.color,Me.textContent=String(f.num),Me.title=f.word,S!=="all"&&f.mindmapBox!==S&&(Me.style.display="none"),Me.onclick=()=>{et=f.id,cr(f.word),O()},ce.appendChild(Me)}),$.appendChild(ce),x.appendChild($),xr($,ce,{lang:s});const y=rr.find(f=>f.id===et)||rr[0],xe=Cr[y.mindmapBox],de=document.createElement("div");de.className="ms-detail-box",de.style.borderLeft=`4px solid ${xe.color}`,de.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.6rem;">
                <div>
                    <span style="display:inline-block; background:${xe.bg}; border:1px solid ${xe.border}; color:${xe.color}; font-size:0.74rem; font-weight:800; padding:0.18rem 0.6rem; border-radius:999px; margin-bottom:0.35rem;">
                        ${xe.num}. ${T(q(xe.titleKey,s))}
                    </span>
                    <div style="font-size:1.35rem; font-weight:900; color:#ffffff;">${y.num}. ${y.word}</div>
                </div>
                <button type="button" class="ms-btn-primary" id="ms-speak-word">${zr}<span>${T(q("f1_listen",s))}</span></button>
            </div>
            <div style="font-size:0.86rem; color:#cbd5e1; margin-bottom:0.45rem;">
                <strong${K}>${T(q("f1_forms_lbl",s))}</strong> <span dir="ltr">${y.forms}</span>
            </div>
            <div style="font-size:0.9rem; color:#f1f5f9; margin-bottom:0.45rem;">
                <strong${K}>${T(q("f1_meaning_lbl",s))}</strong> <span dir="ltr">${T(q(`w_${y.id}_m`,"da"))}</span>
                ${Xr(`w_${y.id}_m`,"ms-sub-tr",s)}
            </div>
            <div style="font-size:0.92rem; color:#f8fafc; margin-bottom:0.45rem;">
                <strong${K}>${T(q("f1_example_lbl",s))}</strong> <span dir="ltr">${T(q(`w_${y.id}_s`,"da"))}</span>
                ${Xr(`w_${y.id}_s`,"ms-sub-tr",s)}
            </div>
            <div style="font-size:0.84rem; color:#5eead4; font-weight:700;">
                <strong${K}>${T(q("f1_stikord_lbl",s))}</strong> <span dir="ltr">${y.stikord}</span>
            </div>
        `,de.querySelector("#ms-speak-word").onclick=()=>cr(`${y.word}. ${q(`w_${y.id}_s`,"da")}`),x.appendChild(de),Se.appendChild(x);const ee=document.createElement("div");if(ee.className="ms-card",Ye>=rr.length)ee.style.textAlign="center",ee.innerHTML=`
                <h2${K}>${T(q("f1_sort_done",s))}</h2>
                <p style="color:#94a3b8;">${De} / ${rr.length}</p>
                <button type="button" class="ms-btn-primary" id="ms-sort-restart">${T(q("f1_sort_restart",s))}</button>
            `,ee.querySelector("#ms-sort-restart").onclick=()=>{Ye=0,De=0,_e=null,O()};else{const f=rr[Ye];ee.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.65rem;">
                    <div>
                        <h2${K}>${T(q("f1_sort_title",s))}</h2>
                        <p${K} style="margin:0; font-size:0.85rem; color:#94a3b8;">${T(q("f1_sort_sub",s))}</p>
                    </div>
                    <span class="ms-pill">${Ye+1} / ${rr.length}</span>
                </div>
                <div style="background:#101419; border:1px solid rgba(203,213,225,0.16); border-radius:12px; padding:0.9rem 1.1rem; font-size:1.2rem; font-weight:800; color:#ffffff; margin-bottom:0.8rem; text-align:center;">
                    ${f.word}
                </div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:0.5rem;">
                    ${Pt.map(Ee=>`
                        <button type="button" class="ms-chip" data-sort-box="${Ee.id}" style="border-left:3px solid ${Ee.color}; text-align:left;">
                            ${Ee.num}. ${T(q(Ee.titleKey,s))}
                        </button>
                    `).join("")}
                </div>
                ${_e?`<div style="margin-top:0.75rem; font-size:0.88rem; font-weight:700; color:${_e.ok?"#4ade80":"#f87171"};">${T(_e.msg)}</div>`:""}
            `,ee.querySelectorAll("[data-sort-box]").forEach(Ee=>{Ee.onclick=()=>{Ee.dataset.sortBox===f.mindmapBox?(De++,_e={ok:!0,msg:q("f1_sort_right",s)},Ye++):_e={ok:!1,msg:q("f1_sort_wrong",s)},O()}})}Se.appendChild(ee)}function Oe(s,K){const x=document.createElement("div");if(x.className="ms-card",ae>=Ar.length){x.style.textAlign="center",x.innerHTML=`
                <h2${K}>${T(q("f2_done",s))}</h2>
                <p style="color:#94a3b8; font-size:1rem;">${T(q("f2_score",s))}: <strong style="color:#4ade80;">${mt} / ${Ar.length}</strong></p>
                <button type="button" class="ms-btn-primary" id="ms-det-restart">${T(q("f2_restart",s))}</button>
            `,x.querySelector("#ms-det-restart").onclick=()=>{ae=0,mt=0,at=!1,g=null,O()},Se.appendChild(x);return}const _=Ar[ae],$=Cr[_.box],ce=rr.find(Me=>Me.id===_.wordId),y=document.createElement("div");y.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.65rem;">
                <div>
                    <h2${K}>${T(q("f2_title",s))}</h2>
                    <p${K} style="margin:0; font-size:0.85rem; color:#94a3b8;">${T(q("f2_sub",s))}</p>
                </div>
                <span class="ms-pill">${T(q("f2_mission",s))} ${ae+1}/${Ar.length} · ${T(q("f2_score",s))}: ${mt}</span>
            </div>
            <div style="background:#101419; border:1px solid ${$.border}; border-left:4px solid ${$.color}; border-radius:12px; padding:0.85rem 1rem; margin-bottom:0.85rem;">
                <div style="font-size:0.75rem; font-weight:800; color:${$.color}; margin-bottom:0.25rem;">${$.num}. ${T(q($.titleKey,s))}</div>
                <div style="font-size:1rem; font-weight:700; color:#ffffff;">${_.prompt}</div>
                ${at?`<div style="margin-top:0.4rem; font-size:0.84rem; color:#fbbf24;">${_.hint}</div>`:""}
            </div>
        `,x.appendChild(y);const xe=document.createElement("div");xe.className="ms-stage-wrap",xe.innerHTML=`<img src="${en}assets/min_sprogskole_vrimmel.jpg" alt="Min sprogskole detektiv" class="ms-stage-img" />`;const de=document.createElement("div");de.className="ms-pins-layer",rr.filter(Me=>Me.mindmapBox===_.box).forEach(Me=>{const Ze=document.createElement("button");Ze.type="button",Ze.className="ms-pin",Ze.style.left=`${Me.x}%`,Ze.style.top=`${Me.y}%`,Ze.style.background=$.color,Ze.textContent=String(Me.num),Ze.onclick=()=>{g?.ok||(Me.id===_.wordId?(mt++,g={ok:!0,msg:`${ce.word} - ${q(`w_${ce.id}_s`,"da")}`},cr(ce.word)):g={ok:!1,msg:`Det var nr. ${Me.num} (${Me.word}). Prøv et andet tal i samme kategori.`},O())},de.appendChild(Ze)}),xe.appendChild(de),x.appendChild(xe),xr(xe,de,{lang:s});const ee=document.createElement("div");ee.style.cssText="margin-top:0.85rem; display:flex; flex-wrap:wrap; gap:0.55rem; align-items:center;",ee.innerHTML=`
            ${g?.ok?"":`<button type="button" class="ms-btn-ghost" id="ms-det-hint">${mn}<span>${T(q("f2_hint_btn",s))}</span></button>`}
            ${g?`<span style="font-size:0.9rem; font-weight:700; color:${g.ok?"#4ade80":"#f87171"};">${T(g.msg)}</span>`:""}
            ${g?.ok?`<button type="button" class="ms-btn-primary" id="ms-det-next" style="margin-left:auto;">${T(q("f2_next",s))}</button>`:""}
        `;const f=ee.querySelector("#ms-det-hint");f&&(f.onclick=()=>{at=!0,O()});const Ee=ee.querySelector("#ms-det-next");Ee&&(Ee.onclick=()=>{ae++,at=!1,g=null,O()}),x.appendChild(ee),Se.appendChild(x)}function ut(s,K){const x=document.createElement("div");x.className="ms-card";const _=ie==="a"?pn:ie==="b"?gn:bn,$=G[ie];x.innerHTML=`
            <h2${K}>${T(q("f3_title",s))}</h2>
            <p${K} style="margin:0 0 0.9rem; font-size:0.88rem; color:#94a3b8;">${T(q("f3_sub",s))}</p>
            <div class="ms-filter-row">
                <button type="button" class="ms-pill ${ie==="a"?"active":""}" data-gsub="a">${T(q("f3_step_a",s))} (${pn.length})</button>
                <button type="button" class="ms-pill ${ie==="b"?"active":""}" data-gsub="b">${T(q("f3_step_b",s))} (${gn.length})</button>
                <button type="button" class="ms-pill ${ie==="c"?"active":""}" data-gsub="c">${T(q("f3_step_c",s))} (${bn.length})</button>
            </div>
        `,x.querySelectorAll("[data-gsub]").forEach(y=>{y.onclick=()=>{ie=y.dataset.gsub,O()}});const ce=document.createElement("div");if($.idx>=_.length)ce.style.textAlign="center",ce.innerHTML=`
                <p style="font-size:1.05rem; color:#cbd5e1;">Score: <strong style="color:#4ade80;">${$.score} / ${_.length}</strong></p>
                <button type="button" class="ms-btn-primary" id="ms-g-restart">${T(q("f3_restart",s))}</button>
            `,ce.querySelector("#ms-g-restart").onclick=()=>{G[ie]={idx:0,score:0,picked:null},O()};else{const y=_[$.idx],xe=ie==="a"?y.q:ie==="b"?y.base:`${y.before} ____ ${y.after}`;ce.innerHTML=`
                <div style="font-size:0.8rem; color:#94a3b8; font-weight:700; margin-bottom:0.45rem;">${$.idx+1} / ${_.length} · Score: ${$.score}</div>
                <div style="background:#101419; border:1px solid rgba(203,213,225,0.16); border-radius:12px; padding:1rem 1.1rem; font-size:1.05rem; font-weight:700; color:#ffffff; margin-bottom:0.85rem;">
                    ${xe}
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:0.55rem; margin-bottom:0.85rem;">
                    ${y.opts.map(ee=>{let f="ms-opt-btn";return $.picked!==null&&(ee===y.ans?f+=" correct":ee===$.picked&&(f+=" wrong")),`<button type="button" class="${f}" style="width:auto; min-width:110px; text-align:center;" data-gopt="${ee}" ${$.picked!==null?"disabled":""}>${ee}</button>`}).join("")}
                </div>
                ${$.picked!==null?`
                    <div style="background:#101419; border-left:3px solid ${$.picked===y.ans?"#22c55e":"#f59e0b"}; border-radius:10px; padding:0.75rem 0.95rem; font-size:0.88rem; color:#cbd5e1; margin-bottom:0.85rem;">
                        <strong>${T($.picked===y.ans?q("f3_right",s):q("f3_wrong",s))}</strong> ${y.exp}
                    </div>
                    <button type="button" class="ms-btn-primary" id="ms-g-next">${T(q("f3_next",s))}</button>
                `:""}
            `,ce.querySelectorAll("[data-gopt]").forEach(ee=>{ee.onclick=()=>{$.picked=ee.dataset.gopt,$.picked===y.ans&&$.score++,O()}});const de=ce.querySelector("#ms-g-next");de&&(de.onclick=()=>{$.idx++,$.picked=null,O()})}x.appendChild(ce),Se.appendChild(x)}function Tt(s,K){const x=document.createElement("div");x.className="ms-card";const _=Nr[se%Nr.length],$=["#22c55e","#ef4444","#f97316","#38bdf8"],ce=[q("f4_slot_1",s),q("f4_slot_2",s),q("f4_slot_3",s),q("f4_slot_4",s)];x.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
                <h2${K}>${T(q("f4_part_a",s))}</h2>
                <span class="ms-pill">${se%Nr.length+1} / ${Nr.length}</span>
            </div>
            <div class="ms-slot-grid">
                ${[0,1,2,3].map(f=>`
                    <div class="ms-slot" data-rm-slot="${f}" style="border-color:${pe[f]?$[f]:"rgba(203,213,225,0.22)"};">
                        <span style="font-size:0.68rem; font-weight:800; color:${$[f]}; margin-bottom:0.18rem;">${T(ce[f])}</span>
                        <span style="font-size:0.9rem; font-weight:800; color:#ffffff;">${pe[f]||"-"}</span>
                    </div>
                `).join("")}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.85rem;">
                ${_.pool.map(f=>`
                    <button type="button" class="ms-chip" data-puz-w="${f}" ${pe.includes(f)?'disabled style="opacity:0.35;"':""}>${f}</button>
                `).join("")}
            </div>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
                <button type="button" class="ms-btn-primary" id="ms-puz-check" ${pe.length<4?"disabled":""}>${T(q("f4_check",s))}</button>
                <button type="button" class="ms-btn-ghost" id="ms-puz-clear">${T(q("f4_clear",s))}</button>
                ${Ae==="ok"?`<button type="button" class="ms-btn-ghost" id="ms-puz-listen">${zr}<span>${T(q("f4_listen",s))}</span></button>`:""}
                ${Ae==="ok"?`<button type="button" class="ms-btn-primary" id="ms-puz-next" style="margin-left:auto;">${T(q("f4_next",s))}</button>`:""}
            </div>
            ${Ae?`<div style="margin-top:0.7rem; font-size:0.88rem; font-weight:700; color:${Ae==="ok"?"#4ade80":"#f87171"};">${Ae==="ok"?_.target.join(" ")+".":"Prøv at bytte rundt på brikkerne - husk verbet på Plads 2!"}</div>`:""}
        `,x.querySelectorAll("[data-puz-w]").forEach(f=>{f.onclick=()=>{pe.length<4&&!pe.includes(f.dataset.puzW)&&(pe.push(f.dataset.puzW),Ae=null,O())}}),x.querySelectorAll("[data-rm-slot]").forEach(f=>{f.onclick=()=>{const Ee=parseInt(f.dataset.rmSlot,10);pe[Ee]&&(pe.splice(Ee,1),Ae=null,O())}}),x.querySelector("#ms-puz-check").onclick=()=>{Ae=pe.every((f,Ee)=>f===_.target[Ee])?"ok":"wrong",O()},x.querySelector("#ms-puz-clear").onclick=()=>{pe=[],Ae=null,O()};const y=x.querySelector("#ms-puz-listen");y&&(y.onclick=()=>cr(_.target.join(" ")+"."));const xe=x.querySelector("#ms-puz-next");xe&&(xe.onclick=()=>{se++,pe=[],Ae=null,O()}),Se.appendChild(x);const de=document.createElement("div");de.className="ms-card";const ee=`${Je.s1} ${Je.s2} ${Je.s3} ${Je.s4}.`;de.innerHTML=`
            <h2${K}>${T(q("f4_part_b",s))}</h2>
            ${[{key:"s1",lbl:ce[0],col:$[0],opts:pr.s1},{key:"s2",lbl:ce[1],col:$[1],opts:pr.s2},{key:"s3",lbl:ce[2],col:$[2],opts:pr.s3},{key:"s4",lbl:ce[3],col:$[3],opts:pr.s4}].map(f=>`
                <div style="margin-bottom:0.65rem;">
                    <div style="font-size:0.75rem; font-weight:800; color:${f.col}; margin-bottom:0.3rem;">${T(f.lbl)}</div>
                    <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
                        ${f.opts.map(Ee=>`<button type="button" class="ms-chip ${Je[f.key]===Ee?"active":""}" data-sb-k="${f.key}" data-sb-v="${Ee}">${Ee}</button>`).join("")}
                    </div>
                </div>
            `).join("")}
            <div style="margin-top:0.9rem; background:#101419; border:1px solid rgba(76,155,166,0.5); border-radius:12px; padding:0.9rem 1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem;">
                <strong style="font-size:1.05rem; color:#ffffff;">${ee}</strong>
                <button type="button" class="ms-btn-primary" id="ms-sb-listen">${zr}<span>${T(q("f4_listen",s))}</span></button>
            </div>
        `,de.querySelectorAll("[data-sb-k]").forEach(f=>{f.onclick=()=>{Je[f.dataset.sbK]=f.dataset.sbV,O()}}),de.querySelector("#ms-sb-listen").onclick=()=>cr(ee),Se.appendChild(de)}function a(s,K){const x=Cr[Ke],_=Wr[Ke],$=_.starts[Le]?.mode||"normal",ce=$==="inversion",y=$==="at_clause",xe=Ur(Le),de=Pt.flatMap(c=>he[c.id]||[]).join(" "),ee=document.createElement("div");ee.className="ms-card",ee.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.7rem;">
                <h2${K}>${T(q("f5_doc_title",s))}</h2>
                <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                    <button type="button" class="ms-btn-ghost" id="ms-copy-all" ${de?"":"disabled"}>${Ir}<span>${T(q("f5_btn_copy",s))}</span></button>
                    <button type="button" class="ms-btn-primary" id="ms-go-mm">${T(q("f5_btn_to_mindmap",s))}</button>
                </div>
            </div>
            <div style="background:#101419; border:1px solid rgba(203,213,225,0.14); border-radius:12px; padding:0.9rem 1rem; min-height:66px; line-height:1.7; font-size:0.98rem; margin-bottom:0.85rem;">
                ${de?Pt.map(c=>{const Xe=he[c.id]||[];return Xe.length?`<span style="border-bottom:2px solid ${c.color}; padding-bottom:1px; margin-right:6px;">${T(Xe.join(" "))}</span>`:""}).join(" "):`<span style="color:#64748b; font-style:italic;"${K}>${T(q("f5_doc_empty",s))}</span>`}
            </div>
            <div style="background:#101419; border-left:3px solid #4c9ba6; border-radius:10px; padding:0.7rem 0.9rem; font-size:0.84rem; color:#cbd5e1; margin-bottom:0.9rem;"${K}>
                ${mn} <span>Tjek selv: Starter alle dine sætninger med "Jeg", eller har du også prøvet en tid- eller sted-start med verbet på Plads 2?</span>
                <button type="button" class="ms-btn-ghost" id="ms-hint-ord" style="padding:0.2rem 0.55rem; font-size:0.76rem; margin-left:0.5rem;">Ordstilling →</button>
            </div>
            <div class="ms-filter-row" style="margin-bottom:0;">
                ${Pt.map(c=>{const Xe=(he[c.id]||[]).length;return`
                        <button type="button" class="ms-pill ${c.id===Ke?"active":""}" data-sbox="${c.id}" style="border-color:${c.id===Ke?c.color:"rgba(203,213,225,0.18)"};">
                            <span style="width:8px; height:8px; border-radius:999px; background:${c.color};"></span>
                            <span>${c.num}. ${T(q(c.titleKey,s))} (${Xe})</span>
                        </button>
                    `}).join("")}
            </div>
        `,ee.querySelectorAll("[data-sbox]").forEach(c=>{c.onclick=()=>{Ke=c.dataset.sbox,ct(Ke),O()}}),ee.querySelector("#ms-copy-all").onclick=c=>cn(de,c.currentTarget,`${Ir}<span>${T(q("f5_btn_copy",s))}</span>`,q("f5_btn_copied",s)),ee.querySelector("#ms-go-mm").onclick=()=>{oe="tab6",O()},ee.querySelector("#ms-hint-ord").onclick=()=>H("ordstilling"),Se.appendChild(ee);const f=document.createElement("div");f.className="ms-card",f.style.borderTop=`3px solid ${x.color}`;const Ee=Ge(),Me=Dr({mode:$,startCategory:Le,draft:B,enabled:Re}),Ze=tt==="rel"?_.extRel:_.extConj,Kt=Pt.findIndex(c=>c.id===Ke),p=Pt[(Kt+1)%Pt.length];f.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.65rem;">
                <div>
                    <div style="font-size:0.76rem; font-weight:800; color:${x.color};">${x.num}. ${T(q(x.titleKey,s))}</div>
                    <h2${K}>${T(q(x.qKey,s))}</h2>
                </div>
                <div style="display:flex; gap:0.45rem;">
                    <button type="button" class="ms-btn-ghost" id="ms-clear-box">${T(q("f5_btn_clear_box",s))}</button>
                    <button type="button" class="ms-btn-ghost" id="ms-next-box">${T(q("f5_next_box",s))}</button>
                </div>
            </div>

            ${$n(Re,{noun:u("col_noun",s),verb:u("col_verb",s),adj:u("col_adj",s),sted:u("col_sted",s),tid:u("col_tid",s),toggleOn:u("col_toggle_on",s),toggleOff:u("col_toggle_off",s)})}

            <!-- TRIN 1 -->
            <div style="background:#101419; border:1px solid rgba(203,213,225,0.14); border-radius:12px; padding:0.85rem; margin-bottom:0.65rem;">
                <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.55rem;">
                    <strong>1. Start på sætningen</strong>
                    <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                        ${Object.entries(_.starts).map(([c,Xe])=>`
                            <button type="button" class="ms-chip ${Le===c?"petrol":""}" data-scat="${c}" style="font-size:0.75rem; padding:0.25rem 0.6rem;">${u(Xe.labelKey,s)}</button>
                        `).join("")}
                    </div>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:0.4rem; align-items:center;" dir="ltr">
                    ${_.starts[Le].options.map(c=>`
                        <button type="button" class="ms-chip ${B.start===c?"active":""}" data-pstart="${c}" style="${Xt(xe,B.start===c,Re)}">${c}</button>
                    `).join("")}
                    <input type="text" class="ms-input" id="ms-inp-start" style="flex:1; min-width:150px;" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${_.starts[Le].options.includes(B.start)?"":T(B.start)}" placeholder="..." />
                </div>
            </div>

            <!-- TRIN 2 -->
            <div style="background:#101419; border:1px solid rgba(203,213,225,0.14); border-radius:12px; padding:0.85rem; margin-bottom:0.65rem;">
                <div style="margin-bottom:0.5rem;"><strong>2. ${y?'Subjekt + verbum efter "at"':"Verbum (Plads 2)"}</strong></div>
                ${y?`
                    <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.45rem;" dir="ltr">
                        ${_.atSubjects.map(c=>`<button type="button" class="ms-chip ${B.atSubj===c?"petrol":""}" data-pats="${c}" style="${Xt(Rt.noun,B.atSubj===c,Re)}">${c}</button>`).join("")}
                    </div>
                    <div style="display:flex; flex-wrap:wrap; gap:0.4rem;" dir="ltr">
                        ${_.atVerbs.map(c=>`<button type="button" class="ms-chip ${B.atVerb===c?"active":""}" data-patv="${c}" style="${Xt(Rt.verb,B.atVerb===c,Re)}">${c}</button>`).join("")}
                        <input type="text" class="ms-input" id="ms-inp-atverb" style="flex:1; min-width:140px;" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${_.atVerbs.includes(B.atVerb)?"":T(B.atVerb)}" placeholder="..." />
                    </div>
                `:`
                    <div style="display:flex; flex-wrap:wrap; gap:0.4rem;" dir="ltr">
                        ${_.verbs.map(c=>`<button type="button" class="ms-chip ${B.verb===c?"active":""}" data-pverb="${c}" style="${Xt(Rt.verb,B.verb===c,Re)}">${c}</button>`).join("")}
                        <input type="text" class="ms-input" id="ms-inp-verb" style="flex:1; min-width:140px;" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${_.verbs.includes(B.verb)?"":T(B.verb)}" placeholder="..." />
                    </div>
                `}
            </div>

            <!-- TRIN 3 -->
            <div style="background:#101419; border:1px solid rgba(203,213,225,0.14); border-radius:12px; padding:0.85rem; margin-bottom:0.65rem; ${$==="normal"&&B.skipStep3?"opacity:0.65;":""}">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.5rem;">
                    <strong>3. ${ce?"Subjekt (Plads 3) + indhold":"Indhold / detaljer"}</strong>
                    ${$==="normal"?`
                        <button type="button" class="ms-chip" id="ms-skip3" style="display:inline-flex; align-items:center; gap:0.3rem; font-size:0.75rem; ${B.skipStep3?"border-color:#ef4444; background:rgba(239,68,68,0.2); color:#fecaca;":""}">
                            ${Xn}<span>${B.skipStep3?"Trin 3 slået fra":"Slå trin 3 fra"}</span>
                        </button>
                    `:""}
                </div>
                ${$==="normal"&&B.skipStep3?"":`
                    ${ce?`
                        <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.45rem;" dir="ltr">
                            ${_.invertedSubjects.map(c=>`<button type="button" class="ms-chip ${B.invSubj===c?"petrol":""}" data-pinv="${c}" style="${Xt(Rt.noun,B.invSubj===c,Re)}">${c}</button>`).join("")}
                        </div>
                    `:""}
                    <div style="display:flex; flex-wrap:wrap; gap:0.4rem;" dir="ltr">
                        ${_.objects.map(c=>`<button type="button" class="ms-chip ${B.object===c?"active":""}" data-pobj="${c}" style="${Xt(_n(c),B.object===c,Re)}">${c}</button>`).join("")}
                        <input type="text" class="ms-input" id="ms-inp-obj" style="flex:1; min-width:170px;" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${_.objects.includes(B.object)?"":T(B.object)}" placeholder="..." />
                    </div>
                `}
            </div>

            <!-- TRIN 4 -->
            <div style="background:#101419; border:1px solid rgba(203,213,225,0.14); border-radius:12px; padding:0.85rem; margin-bottom:0.85rem;">
                <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.5rem;">
                    <strong>4. Udvidelse (valgfrit)</strong>
                    <div style="display:flex; gap:0.35rem;">
                        <button type="button" class="ms-chip ${tt==="conj"?"petrol":""}" data-etab="conj" style="font-size:0.75rem;">fordi / men / og</button>
                        <button type="button" class="ms-chip ${tt==="rel"?"petrol":""}" data-etab="rel" style="font-size:0.75rem;">som / der</button>
                    </div>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:0.4rem;" dir="ltr">
                    ${Ze.map(c=>`<button type="button" class="ms-chip ${B.ext===c.text?"active":""}" data-pext="${c.text}">${c.label}</button>`).join("")}
                    <input type="text" class="ms-input" id="ms-inp-ext" style="flex:1; min-width:160px;" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${Ze.some(c=>c.text===B.ext)?"":T(B.ext)}" placeholder=", fordi ..." />
                </div>
            </div>

            <!-- LIVE PREVIEW + INDSÆT -->
            <div style="background:#101419; border:1.5px solid rgba(76,155,166,0.55); border-radius:12px; padding:0.9rem 1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem;">
                <div id="ms-preview-txt" style="font-size:1.02rem; font-weight:700; color:#ffffff;" dir="ltr">${Me||"..."}</div>
                <button type="button" class="ms-btn-primary" id="ms-add-sent" ${Ee?"":"disabled"}>${T(q("f5_btn_add",s))}</button>
            </div>
        `;const V=f.querySelector("[data-toggle-color-codes]");V&&(V.onclick=()=>{Re=!Re,jn(Re),O()}),f.querySelector("#ms-clear-box").onclick=()=>{he[Ke]=[],ft(),O()},f.querySelector("#ms-next-box").onclick=()=>{Ke=p.id,ct(Ke),O()},f.querySelectorAll("[data-scat]").forEach(c=>{c.onclick=()=>{Le=c.dataset.scat,B.start=_.starts[Le].options[0],O()}}),f.querySelectorAll("[data-pstart]").forEach(c=>{c.onclick=()=>{B.start=c.dataset.pstart,O()}}),f.querySelectorAll("[data-pverb]").forEach(c=>{c.onclick=()=>{B.verb=c.dataset.pverb,O()}}),f.querySelectorAll("[data-pats]").forEach(c=>{c.onclick=()=>{B.atSubj=c.dataset.pats,O()}}),f.querySelectorAll("[data-patv]").forEach(c=>{c.onclick=()=>{B.atVerb=c.dataset.patv,O()}}),f.querySelectorAll("[data-pinv]").forEach(c=>{c.onclick=()=>{B.invSubj=c.dataset.pinv,O()}}),f.querySelectorAll("[data-pobj]").forEach(c=>{c.onclick=()=>{B.object=c.dataset.pobj,O()}}),f.querySelectorAll("[data-etab]").forEach(c=>{c.onclick=()=>{tt=c.dataset.etab,O()}}),f.querySelectorAll("[data-pext]").forEach(c=>{c.onclick=()=>{B.ext=c.dataset.pext,O()}});const te=f.querySelector("#ms-skip3");te&&(te.onclick=()=>{B.skipStep3=!B.skipStep3,O()});const fe=()=>{const c=f.querySelector("#ms-preview-txt"),Xe=f.querySelector("#ms-add-sent"),lt=Ge();c&&(c.innerHTML=Dr({mode:$,startCategory:Le,draft:B,enabled:Re})||"..."),Xe&&(Xe.disabled=!lt)};f.querySelector("#ms-inp-start").oninput=c=>{B.start=c.target.value,fe()};const Q=f.querySelector("#ms-inp-verb");Q&&(Q.oninput=c=>{B.verb=c.target.value,fe()});const R=f.querySelector("#ms-inp-atverb");R&&(R.oninput=c=>{B.atVerb=c.target.value,fe()});const A=f.querySelector("#ms-inp-obj");A&&(A.oninput=c=>{B.object=c.target.value,fe()});const F=f.querySelector("#ms-inp-ext");F&&(F.oninput=c=>{B.ext=c.target.value,fe()}),f.querySelector("#ms-add-sent").onclick=()=>{const c=Ge();c&&(he[Ke].push(c),ft(),ct(Ke,Le),O())},Se.appendChild(f)}function Pe(s,K){const x=document.createElement("div");x.className="ms-card",x.innerHTML=`
            <h2${K}>${T(q("f6_title",s))}</h2>
            <p${K} style="margin:0 0 0.9rem; font-size:0.88rem; color:#94a3b8;">${T(q("f6_sub",s))}</p>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
                <button type="button" class="ms-btn-ghost" id="ms-mm-suggest">${T(q("f6_btn_suggest",s))}</button>
                <button type="button" class="ms-btn-ghost" id="ms-mm-toggle-exam">${T(Ue?q("f6_btn_exam_show",s):q("f6_btn_exam_hide",s))}</button>
                <button type="button" class="ms-btn-primary" id="ms-mm-export">${T(q("f6_btn_export",s))}</button>
            </div>
            <div class="ms-mm-grid">
                ${Pt.map(y=>{const de=(he[y.id]||[]).join(" ").replace(/[.,!?;:]/g,"").split(/\s+/).filter(Boolean);return`
                        <div class="ms-mm-box" style="border-color:${y.border};">
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <strong style="color:${y.color}; font-size:0.95rem;">${y.num}. ${T(q(y.titleKey,s))}</strong>
                            </div>
                            <div style="font-size:0.8rem; color:#94a3b8;"${K}>${T(q(y.qKey,s))}</div>
                            ${Ue?"":`
                                <div style="display:flex; flex-wrap:wrap; gap:0.3rem; min-height:28px;">
                                    ${de.length>0?de.map(ee=>`<button type="button" class="ms-chip" style="padding:0.2rem 0.5rem; font-size:0.76rem;" data-mm-add-box="${y.id}" data-mm-add-w="${T(ee)}">+ ${T(ee)}</button>`).join(""):`<span style="font-size:0.78rem; color:#64748b; font-style:italic;"${K}>${T(q("f6_no_text",s))}</span>`}
                                </div>
                            `}
                            <input type="text" class="ms-input" data-mm-inp="${y.id}" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" value="${T(Ie[y.id]||"")}" placeholder="${T(q("f6_stikord_ph",s))}" />
                        </div>
                    `}).join("")}
            </div>
        `,x.querySelector("#ms-mm-suggest").onclick=()=>{Pt.forEach(y=>{const xe=he[y.id]||[];xe.length>0?Ie[y.id]=un(xe):Ie[y.id]||(Ie[y.id]=un([q(y.modelKey,"da")]))}),Fe(),O()},x.querySelector("#ms-mm-toggle-exam").onclick=()=>{Ue=!Ue,O()},x.querySelector("#ms-mm-export").onclick=()=>{Nt(),oe="tab7",O()},x.querySelectorAll("[data-mm-add-box]").forEach(y=>{y.onclick=()=>{const xe=y.dataset.mmAddBox,de=y.dataset.mmAddW,ee=(Ie[xe]||"").trim();Ie[xe]=ee?`${ee} · ${de}`:de,Fe(),O()}}),x.querySelectorAll("[data-mm-inp]").forEach(y=>{y.oninput=xe=>{Ie[y.dataset.mmInp]=xe.target.value,Fe()}}),Se.appendChild(x);const _=document.createElement("div");_.className="ms-card";const $=kn[Ce%kn.length];_.innerHTML=`
            <h2${K}>${T(q("f6_quiz_title",s))}</h2>
            <p${K} style="margin:0 0 0.75rem; font-size:0.86rem; color:#94a3b8;">${T(q("f6_quiz_sub",s))}</p>
            <div style="font-weight:700; margin-bottom:0.65rem;">${$.q}</div>
            <div style="display:flex; flex-direction:column; gap:0.5rem;">
                ${$.opts.map(y=>{let xe="ms-opt-btn";return pt&&(y===$.ans?xe+=" correct":y===pt&&(xe+=" wrong")),`<button type="button" class="${xe}" data-sqopt="${T(y)}" ${pt?"disabled":""}>${T(y)}</button>`}).join("")}
            </div>
            ${pt?`
                <div style="margin-top:0.75rem; font-size:0.86rem; color:#cbd5e1;">${$.exp}</div>
                <button type="button" class="ms-btn-ghost" id="ms-sq-next" style="margin-top:0.6rem;">${T(q("f3_next",s))}</button>
            `:""}
        `,_.querySelectorAll("[data-sqopt]").forEach(y=>{y.onclick=()=>{pt=y.dataset.sqopt,O()}});const ce=_.querySelector("#ms-sq-next");ce&&(ce.onclick=()=>{Ce++,pt=null,O()}),Se.appendChild(_)}function yt(s){if(!st){bt[s]="Talegenkendelse understøttes ikke i denne browser (prøv Chrome eller Safari).",O();return}if(be===s){try{st.stop()}catch{}be=null,O();return}window.speechSynthesis?.cancel(),be=s,delete bt[s],O(),st.onresult=K=>{const x=K.results?.[0]?.[0]?.transcript||"";Qe[s]=to(We[s]?.text||"",x),be=null,O()},st.onerror=()=>{be=null,bt[s]="Kunne ikke høre noget - prøv at trykke Tal nu igen.",O()},st.onend=()=>{be===s&&(be=null,O())};try{st.start()}catch{be=null,O()}}function nt(s,K){const x=document.createElement("div");if(x.className="ms-card",x.innerHTML=`
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                <div>
                    <h2${K}>${T(q("f7_title",s))}</h2>
                    <p${K} style="margin:0; font-size:0.86rem; color:#94a3b8;">${T(q("f7_sub",s))}</p>
                </div>
                <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                    <button type="button" class="ms-btn-primary" id="ms-ud-import">${T(q("f7_import_btn",s))}</button>
                    <button type="button" class="ms-btn-ghost" id="ms-ud-models">${T(q("f7_load_models",s))}</button>
                </div>
            </div>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                <input type="text" class="ms-input" id="ms-ud-new" style="flex:1; min-width:200px;" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="${T(q("f7_add_ph",s))}" />
                <button type="button" class="ms-btn-primary" id="ms-ud-add">${T(q("f7_add_btn",s))}</button>
            </div>
        `,x.querySelector("#ms-ud-import").onclick=()=>{Nt(),O()},x.querySelector("#ms-ud-models").onclick=()=>{We=Pt.map(_=>({boxId:_.id,text:q(_.modelKey,"da")})),Qe={},xt(),O()},x.querySelector("#ms-ud-add").onclick=()=>{const _=(x.querySelector("#ms-ud-new")?.value||"").trim();_&&(We.push({boxId:"sprogskole_by",text:_}),xt(),O())},Se.appendChild(x),We.length===0){const _=document.createElement("div");_.className="ms-card",_.style.textAlign="center",_.innerHTML=`<p style="color:#94a3b8;"${K}>${T(q("f7_empty",s))}</p>`,Se.appendChild(_);return}We.forEach((_,$)=>{const ce=Cr[_.boxId]||Pt[0],y=Qe[$],xe=be===$,de=y?y.overallScore>=85?"#22c55e":y.overallScore>=60?"#f59e0b":"#ef4444":"#334155",ee=document.createElement("div");ee.className="ms-card",ee.style.borderLeft=`4px solid ${ce.color}`,ee.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.8rem; flex-wrap:wrap;">
                    <div style="flex:1; min-width:220px;">
                        <div style="font-size:0.74rem; font-weight:800; color:${ce.color}; margin-bottom:0.25rem;">${ce.num}. ${T(q(ce.titleKey,s))}</div>
                        <div style="font-size:1.05rem; font-weight:800; color:#ffffff; margin-bottom:0.65rem;">${T(_.text)}</div>
                        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                            <button type="button" class="ms-btn-ghost" data-ud-spk="${$}">${zr}<span>${T(q("f7_speak_btn",s))}</span></button>
                            <button type="button" class="ms-btn-primary" data-ud-rec="${$}" style="${xe?"background:#dc2626; border-color:#f87171;":""}">
                                ${Zn}<span>${T(xe?q("f7_stop_btn",s):q("f7_rec_btn",s))}</span>
                            </button>
                            ${y&&y.overallScore<100?`
                                <button type="button" class="ms-btn-primary" data-ud-retry="${$}" style="background:#dc2626; border-color:#fca5a5;">
                                    ${T(q("f7_retry_btn",s))}
                                </button>
                            `:""}
                        </div>
                    </div>
                    ${y?`
                        <div class="ms-ud-ring" style="background:conic-gradient(${de} ${y.overallScore*3.6}deg, rgba(255,255,255,0.12) 0deg);">
                            <span style="background:#151a21; width:44px; height:44px; border-radius:999px; display:flex; align-items:center; justify-content:center;">${y.overallScore}%</span>
                        </div>
                    `:""}
                </div>
                ${y?`
                    <div style="display:flex; flex-wrap:wrap; gap:0.35rem; margin-top:0.75rem;">
                        ${y.wordData.map(Ee=>`<span class="ms-word-chip" style="background:${Ee.score>=85?"rgba(34,197,94,0.2); border-color:#22c55e; color:#bbf7d0;":Ee.score>=50?"rgba(245,158,11,0.2); border-color:#f59e0b; color:#fde68a;":"rgba(239,68,68,0.2); border-color:#ef4444; color:#fecaca;"}">${T(Ee.word)} (${Ee.score}%)</span>`).join("")}
                    </div>
                `:""}
                ${bt[$]?`<div style="margin-top:0.55rem; font-size:0.82rem; color:#fca5a5;">${T(bt[$])}</div>`:""}
            `,ee.querySelector("[data-ud-spk]").onclick=()=>cr(_.text,.88),ee.querySelector("[data-ud-rec]").onclick=()=>yt($);const f=ee.querySelector("[data-ud-retry]");f&&(f.onclick=()=>{delete Qe[$],yt($)}),Se.appendChild(ee)})}function Lt(s,K){const x=document.createElement("div");if(x.className="ms-filter-row",x.innerHTML=`
            <button type="button" class="ms-pill ${vt==="quiz"?"active":""}" data-d2m="quiz">Spørgsmål fra eksaminator (${yr.length})</button>
            <button type="button" class="ms-pill ${vt==="ai"?"active":""}" data-d2m="ai">AI-eksaminator</button>
        `,x.querySelectorAll("[data-d2m]").forEach($=>{$.onclick=()=>{vt=$.dataset.d2m,O()}}),Se.appendChild(x),vt==="quiz"){const $=yr[ke],ce=document.createElement("div");ce.className="ms-card",ce.innerHTML=`
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.85rem;">
                    <span style="font-size:0.85rem; color:#94a3b8; font-weight:800;">
                        Spørgsmål ${ke+1}/${yr.length} · Løst: ${Be.size}/${yr.length}
                    </span>
                    <div style="display:flex; gap:0.4rem;">
                        <button type="button" class="ms-btn-ghost" id="ms-d2-prev" ${ke===0?"disabled":""}>← Forrige</button>
                        <button type="button" class="ms-btn-ghost" id="ms-d2-next" ${ke===yr.length-1?"disabled":""}>Næste →</button>
                    </div>
                </div>

                <div style="padding:0.95rem 1.1rem; border-radius:14px; background:#101419; border-left:4px solid #ec4899; margin-bottom:0.9rem; display:flex; justify-content:space-between; align-items:center; gap:0.6rem; flex-wrap:wrap;">
                    <div style="font-size:1.05rem; font-weight:900; color:#ffffff;">${T($.examinerQ)}</div>
                    <button type="button" class="ms-btn-ghost" id="ms-d2-spk-q">${zr}</button>
                </div>

                <div style="display:grid; gap:0.55rem;">
                    ${$.options.map((y,xe)=>{let de="ms-opt-btn";return Ve!==null&&(y.correct?de+=" correct":xe===Ve&&(de+=" wrong")),`
                            <button type="button" class="${de}" data-d2-opt="${xe}" style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem;">
                                <span>»${T(y.text)}«</span>
                                <span>${Ve!==null&&y.correct?eo:""}</span>
                            </button>
                        `}).join("")}
                </div>

                ${Ve!==null?`
                    <div style="margin-top:0.85rem; background:#101419; border-left:3px solid ${$.options[Ve]?.correct?"#22c55e":"#f59e0b"}; border-radius:10px; padding:0.75rem 0.95rem; font-size:0.88rem; color:#cbd5e1;">
                        <strong>${$.options[Ve]?.correct?"Rigtigt svar!":"Tip:"}</strong> ${T($.tip)}
                    </div>
                `:""}
            `,ce.querySelector("#ms-d2-prev").onclick=()=>{ke>0&&(ke--,Ve=null,O())},ce.querySelector("#ms-d2-next").onclick=()=>{ke<yr.length-1&&(ke++,Ve=null,O())},ce.querySelector("#ms-d2-spk-q").onclick=()=>cr($.examinerQ),ce.querySelectorAll("[data-d2-opt]").forEach(y=>{y.onclick=()=>{Ve=Number(y.dataset.d2Opt),$.options[Ve]?.correct&&(Be.add(ke),cr($.options[Ve].text)),O()}}),Se.appendChild(ce);return}const _=document.createElement("div");_.className="ms-card",_.innerHTML=`
            <h2${K}>${T(q("f8_ai_title",s))}</h2>
            <p${K} style="margin:0 0 0.85rem; font-size:0.88rem; color:#94a3b8;">${T(q("f8_ai_sub",s))}</p>
            <div style="display:flex; gap:0.55rem; flex-wrap:wrap; margin-bottom:0.85rem;">
                <button type="button" class="ms-btn-primary" id="ms-copy-ai">${Ir}<span>Kopiér eksaminator-prompt</span></button>
                <a href="https://gemini.google.com/app" target="_blank" rel="noopener noreferrer" class="ms-btn-ghost" style="text-decoration:none;">Åbn Gemini →</a>
                <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" class="ms-btn-ghost" style="text-decoration:none;">Åbn ChatGPT →</a>
            </div>
            <pre style="margin:0; padding:0.85rem 1rem; background:#101419; border:1px solid rgba(203,213,225,0.12); border-radius:10px; white-space:pre-wrap; font-size:0.82rem; color:#cbd5e1; line-height:1.5;">${T(fn)}</pre>
        `,_.querySelector("#ms-copy-ai").onclick=$=>cn(fn,$.currentTarget,`${Ir}<span>Kopiér eksaminator-prompt</span>`,q("f5_btn_copied",s)),Se.appendChild(_)}O(),C.appendChild(Se)}function ko(C,H){C.innerHTML="";const D=document.createElement("div");D.className="view-container mit-hverdagsliv-hub";const e=document.createElement("div");e.className="top-bar";const m=document.createElement("button");m.className="back-btn",m.innerHTML=`← ${N("back")||"Tilbage"}`,m.onclick=()=>H("word_learning"),e.appendChild(m),D.appendChild(e);const w=document.createElement("style");w.textContent=`
        .mit-hverdagsliv-hub {
            max-width: 1100px;
            margin: 0 auto;
            padding: 1.5rem 1.5rem 4rem;
            color: #f8fafc;
        }
        .mit-hverdagsliv-hub .hub-hero {
            text-align: center;
            margin-bottom: 2.5rem;
        }
        .mit-hverdagsliv-hub .hub-hero h1 {
            font-size: 2.4rem;
            font-weight: 800;
            margin-bottom: 0.8rem;
            background: linear-gradient(135deg, #14b8a6, #38bdf8, #f59e0b);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .mit-hverdagsliv-hub .hub-hero p {
            color: #94a3b8;
            font-size: 1.15rem;
            max-width: 750px;
            margin: 0 auto 1.2rem;
            line-height: 1.6;
        }
        .mit-hverdagsliv-hub .hub-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(20, 184, 166, 0.15);
            border: 1px solid #14b8a6;
            color: #2dd4bf;
            padding: 0.45rem 1.1rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 700;
        }
        .mit-hverdagsliv-hub .hub-scenes-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        .mit-hverdagsliv-hub .scene-card {
            background: var(--card-bg, #1e293b);
            border: 2px solid rgba(255, 255, 255, 0.1);
            border-radius: 24px;
            overflow: hidden;
            cursor: pointer;
            transition: all 0.35s ease;
            display: flex;
            flex-direction: column;
            text-decoration: none;
            color: inherit;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        .mit-hverdagsliv-hub .scene-card:hover {
            transform: translateY(-8px);
            border-color: var(--scene-accent, #14b8a6);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(20, 184, 166, 0.25);
        }
        .mit-hverdagsliv-hub .scene-card-img-wrap {
            position: relative;
            width: 100%;
            height: 210px;
            overflow: hidden;
            background: #0f172a;
        }
        .mit-hverdagsliv-hub .scene-card-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.4s ease;
        }
        .mit-hverdagsliv-hub .scene-card:hover .scene-card-img {
            transform: scale(1.05);
        }
        .mit-hverdagsliv-hub .scene-pill-badge {
            position: absolute;
            top: 1rem;
            left: 1rem;
            background: rgba(15, 23, 42, 0.88);
            border: 1px solid rgba(255, 255, 255, 0.22);
            backdrop-filter: blur(8px);
            padding: 0.35rem 0.85rem;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 800;
            color: #f1f5f9;
        }
        .mit-hverdagsliv-hub .scene-card-content {
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
            flex-grow: 1;
        }
        .mit-hverdagsliv-hub .scene-card-content h3 {
            font-size: 1.45rem;
            font-weight: 800;
            margin-bottom: 0.6rem;
            color: white;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .mit-hverdagsliv-hub .scene-card-content p {
            color: #94a3b8;
            font-size: 0.96rem;
            line-height: 1.55;
            margin-bottom: 1.4rem;
            flex-grow: 1;
        }
        .mit-hverdagsliv-hub .scene-action-btn {
            background: var(--scene-accent, #14b8a6);
            color: #0f172a;
            border: none;
            padding: 0.85rem 1.4rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 1rem;
            text-align: center;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            cursor: pointer;
        }
        .mit-hverdagsliv-hub .scene-card:hover .scene-action-btn {
            filter: brightness(1.1);
        }
    `,D.appendChild(w);const ue=document.createElement("div");ue.className="hub-hero",ue.innerHTML=`
        <div class="hub-badge">${N("mit_hverdagsliv_badge","🏡 Vrimlebilleder & scenarier")}</div>
        <h1 style="margin-top: 0.8rem;">${N("mit_hverdagsliv_title","Mit hverdagsliv")}</h1>
        <p>${N("mit_hverdagsliv_desc","Udforsk forskellige emner og scenarier fra hverdagslivet gennem interaktive vrimlebilleder.")}</p>
    `,D.appendChild(ue);const j=[{id:"mit_hverdagsliv_arbejde",badge:N("mit_hverdagsliv_arbejde_badge","💼 Scenarie 1 • 2 arbejdspladser"),icon:"💼",title:N("mit_hverdagsliv_arbejde_title","Arbejde"),desc:N("mit_hverdagsliv_arbejde_desc","Træn dansk på arbejdspladsen (de første 3 måneder): Vælg mellem 🔧 På bilværkstedet og 👩‍🍳 Som køkkenassistent i storkøkken og kantine."),btnText:N("mit_hverdagsliv_arbejde_btn","Vælg arbejdsplads (2 scenarier) ➔"),img:"assets/koekkenassistent_vrimmel.jpg",accent:"#38bdf8"},{id:"mit_hverdagsliv_fritid",badge:N("mit_hverdagsliv_fritid_badge","⚽ Scenarie 2"),icon:"⚽",title:N("mit_hverdagsliv_fritid_title","Fritid"),desc:N("mit_hverdagsliv_fritid_desc","Udforsk fritidslivet, hobbyer, sport, samvær med venner og familie samt oplevelser i hverdagen."),btnText:N("mit_hverdagsliv_fritid_btn","Åbn Fritid ➔"),img:"assets/natur_fritid_vrimmel.jpg",accent:"#22c55e"},{id:"mit_hverdagsliv_aarstider",badge:N("mit_hverdagsliv_aarstider_badge","❄️ Scenarie 3 • Vinter"),icon:"❄️",title:N("mit_hverdagsliv_aarstider_title","Årstider: Vinter"),desc:N("mit_hverdagsliv_aarstider_desc","Udforsk dansk vintervejr, påklædning, udeliv og hygge indendørs med vrimlebillede (28 målord), pusleopgaver og 7 træningsbaner."),btnText:N("mit_hverdagsliv_aarstider_btn","Åbn Årstider: Vinter ➔"),img:"assets/vinter_vrimmel.jpg",accent:"#38bdf8"},{id:"mit_hverdagsliv_bolig",badge:"🏠 Scenarie 4 • DU1 Modul 4 Mindmap",icon:"🏠",title:"Min bolig",desc:"Lær centrale bolig-ord ud fra emnerne sted/by, hus/lejlighed, værelser/m², alene/sammen med, naboer & område.",btnText:"Åbn Min bolig ➔",img:"assets/min_bolig_vrimmel.jpg",accent:"#14b8a6"},{id:"mit_hverdagsliv_sprogskole",badge:"Scenarie 5 • Mindmap & mundtlig prøve",icon:jt.book,title:"Min sprogskole",desc:"Lær 24 centrale ord om sprogskole/by, dage/tid, kursister/lærer, aktiviteter, pauser og transport - med skrivehjælp, mindmap og udtaletræning.",btnText:"Åbn Min sprogskole ➔",img:"assets/min_sprogskole_vrimmel.jpg",accent:"#38bdf8"}],P=document.createElement("div");P.className="hub-scenes-grid",j.forEach(re=>{const ne=document.createElement("div");ne.className="scene-card",ne.style.setProperty("--scene-accent",re.accent),ne.innerHTML=`
            <div class="scene-card-img-wrap">
                <img src="${re.img}" alt="${re.title} vrimlebillede" class="scene-card-img">
                <span class="scene-pill-badge" style="border-color: ${re.accent}; color: ${re.accent};">${re.badge}</span>
            </div>
            <div class="scene-card-content">
                <h3><span>${re.icon}</span> <span>${re.title}</span></h3>
                <p>${re.desc}</p>
                <button class="scene-action-btn">${re.btnText}</button>
            </div>
        `,ne.onclick=()=>H(re.id),P.appendChild(ne)}),D.appendChild(P),C.appendChild(D)}function oo(C,H,D){C.innerHTML="";const e=document.createElement("div");e.className="view-container mit-hverdagsliv-subview";const m=document.createElement("div");m.className="top-bar";const w=document.createElement("button");w.className="back-btn",w.innerHTML=`← ${N("back")||"Tilbage"}`,w.onclick=()=>H("mit_hverdagsliv"),m.appendChild(w),e.appendChild(m);const ue=document.createElement("style");ue.textContent=`
        .mit-hverdagsliv-subview {
            max-width: 1150px;
            margin: 0 auto;
            padding: 1rem 1.5rem 4rem;
            color: #f8fafc;
        }
        .mit-hverdagsliv-subview .sub-hero {
            text-align: center;
            margin-bottom: 2rem;
        }
        .mit-hverdagsliv-subview .sub-hero h1 {
            font-size: 2.2rem;
            font-weight: 800;
            margin-bottom: 0.5rem;
            color: ${D.accent};
        }
        .mit-hverdagsliv-subview .sub-hero p {
            color: #94a3b8;
            font-size: 1.1rem;
            max-width: 750px;
            margin: 0 auto;
            line-height: 1.5;
        }
        .mit-hverdagsliv-subview .vrimmel-stage-card {
            background: rgba(15, 23, 42, 0.78);
            border: 2px solid ${D.accent}45;
            border-radius: 24px;
            padding: 1.5rem;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.35);
            text-align: center;
        }
        .mit-hverdagsliv-subview .vrimmel-preview-img {
            width: 100%;
            max-height: 520px;
            object-fit: cover;
            border-radius: 16px;
            border: 1px solid rgba(255, 255, 255, 0.15);
            margin-bottom: 1.2rem;
        }
        .mit-hverdagsliv-subview .vrimmel-status-note {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.15);
            padding: 0.65rem 1.2rem;
            border-radius: 14px;
            color: #cbd5e1;
            font-size: 0.95rem;
        }
    `,e.appendChild(ue);const j=document.createElement("div");j.className="sub-hero",j.innerHTML=`
        <h1>${D.icon} ${D.title}</h1>
        <p>${D.desc}</p>
    `,e.appendChild(j);const P=document.createElement("div");P.className="vrimmel-stage-card",P.innerHTML=`
        <img src="${D.img}" alt="${D.title} vrimlebillede" class="vrimmel-preview-img">
        <div class="vrimmel-status-note">
            <span>✨</span>
            <span>Fladen <strong>${D.title}</strong> under <em>Mit hverdagsliv</em> er klar til dine vrimlebilleder og scenarier.</span>
        </div>
    `,e.appendChild(P),C.appendChild(e)}function fo(C,H,D={}){if(D&&D.workplace==="bilvaerksted"){qn(C,H,D);return}if(D&&D.workplace==="koekken"){Hn(C,H,D);return}C.innerHTML="";const e=document.createElement("div");e.className="view-container mit-hverdagsliv-hub";const m=document.createElement("div");m.className="top-bar";const w=document.createElement("button");w.className="back-btn",w.innerHTML=`← ${N("arbejde_back_to_hub","Tilbage til Mit hverdagsliv")}`,w.onclick=()=>H("mit_hverdagsliv"),m.appendChild(w),e.appendChild(m);const ue=document.createElement("style");ue.textContent=`
        .mit-hverdagsliv-hub {
            max-width: 1100px;
            margin: 0 auto;
            padding: 1.5rem 1.5rem 4rem;
            color: #f8fafc;
        }
        .mit-hverdagsliv-hub .hub-hero {
            text-align: center;
            margin-bottom: 2.5rem;
        }
        .mit-hverdagsliv-hub .hub-hero h1 {
            font-size: 2.25rem;
            font-weight: 800;
            margin-bottom: 0.75rem;
            color: #f8fafc;
            letter-spacing: -0.02em;
        }
        .mit-hverdagsliv-hub .hub-hero p {
            color: #94a3b8;
            font-size: 1.1rem;
            max-width: 760px;
            margin: 0 auto 1.2rem;
            line-height: 1.6;
        }
        .mit-hverdagsliv-hub .hub-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(56, 189, 248, 0.15);
            border: 1px solid #38bdf8;
            color: #38bdf8;
            padding: 0.45rem 1.1rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 700;
        }
        .mit-hverdagsliv-hub .hub-scenes-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        .mit-hverdagsliv-hub .scene-card {
            background: var(--card-bg, #1e293b);
            border: 2px solid rgba(255, 255, 255, 0.12);
            border-radius: 24px;
            overflow: hidden;
            cursor: pointer;
            transition: all 0.35s ease;
            display: flex;
            flex-direction: column;
            text-decoration: none;
            color: inherit;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        }
        .mit-hverdagsliv-hub .scene-card:hover {
            transform: translateY(-8px);
            border-color: var(--scene-accent, #38bdf8);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5), 0 0 22px rgba(56, 189, 248, 0.25);
        }
        .mit-hverdagsliv-hub .scene-card-img-wrap {
            position: relative;
            width: 100%;
            height: 235px;
            overflow: hidden;
            background: #0f172a;
        }
        .mit-hverdagsliv-hub .scene-card-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.4s ease;
        }
        .mit-hverdagsliv-hub .scene-card:hover .scene-card-img {
            transform: scale(1.05);
        }
        .mit-hverdagsliv-hub .scene-pill-badge {
            position: absolute;
            top: 1rem;
            left: 1rem;
            background: rgba(15, 23, 42, 0.9);
            border: 1px solid rgba(255, 255, 255, 0.22);
            backdrop-filter: blur(8px);
            padding: 0.38rem 0.9rem;
            border-radius: 20px;
            font-size: 0.82rem;
            font-weight: 800;
            color: #f1f5f9;
        }
        .mit-hverdagsliv-hub .scene-card-content {
            padding: 1.6rem;
            display: flex;
            flex-direction: column;
            flex-grow: 1;
        }
        .mit-hverdagsliv-hub .scene-card-content h3 {
            font-size: 1.45rem;
            font-weight: 800;
            margin-bottom: 0.65rem;
            color: white;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .mit-hverdagsliv-hub .scene-card-content p {
            color: #94a3b8;
            font-size: 0.96rem;
            line-height: 1.55;
            margin-bottom: 1.1rem;
            flex-grow: 1;
        }
        .mit-hverdagsliv-hub .scene-feature-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-bottom: 1.3rem;
        }
        .mit-hverdagsliv-hub .scene-feature-tag {
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.12);
            color: #cbd5e1;
            padding: 0.25rem 0.65rem;
            border-radius: 8px;
            font-size: 0.78rem;
            font-weight: 700;
        }
        .mit-hverdagsliv-hub .scene-action-btn {
            background: var(--scene-accent, #38bdf8);
            color: #0f172a;
            border: none;
            padding: 0.9rem 1.4rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 1rem;
            text-align: center;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            cursor: pointer;
        }
        .mit-hverdagsliv-hub .scene-card:hover .scene-action-btn {
            filter: brightness(1.1);
        }
    `,e.appendChild(ue);const j=document.createElement("div");j.className="hub-hero",j.innerHTML=`
        <div class="hub-badge">${jt.briefcase} <span>${it(N("arbejde_hub_badge","Mit hverdagsliv · Arbejde"))}</span></div>
        <h1 style="margin-top: 0.8rem;">${it(N("arbejde_hub_title","Vælg arbejdsplads"))}</h1>
        <p>${it(N("arbejde_hub_desc","Træn de vigtigste målord, fagudtryk, historier, mundtlige dialoger og faste automatiserede sætninger med dansk betoning til de første 3 måneder på jobbet."))}</p>
    `,e.appendChild(j);const P=[{id:"mit_hverdagsliv_arbejde_bilvaerksted",badge:it(N("arbejde_bilvaerksted_badge","Arbejdsplads 1 · Bilværksted")),icon:jt.wrench,title:it(N("arbejde_bilvaerksted_title","På bilværkstedet")),desc:it(N("arbejde_bilvaerksted_desc","Arbejd som mekaniker eller værkstedsassistent: Lær 32 centrale ord fra autoværkstedet, læs 4 praksisnære historier med klikbare ord, sæt værkstedsdialoger i rækkefølge og træn udtale med dansk betoning.")),tags:["32 Målord","Ord-detektiv","4 Historier","5 Dialoger","Sig det højt (Betoning)"],btnText:it(N("arbejde_bilvaerksted_btn","Åbn Bilværkstedet")),img:"assets/bilvaerksted_vrimmel.jpg",accent:"#38bdf8"},{id:"mit_hverdagsliv_arbejde_koekken",badge:it(N("arbejde_koekken_badge","Arbejdsplads 2 · Storkøkken & kantine")),icon:jt.utensils,title:it(N("arbejde_koekken_title","Som køkkenassistent")),desc:it(N("arbejde_koekken_desc","Arbejd i et dansk storkøkken og kantine: Lær 32 vigtige ord om fødevaresikkerhed, hygiejne, køkkenudstyr og opvask, læs 4 historier med klikbare ord, løs køkkendialoger og træn faste sætninger med betoning.")),tags:["32 Målord","Ord-detektiv","4 Historier","5 Dialoger","Sig det højt (Betoning)"],btnText:it(N("arbejde_koekken_btn","Åbn Køkkenassistent")),img:"assets/koekkenassistent_vrimmel.jpg",accent:"#fb923c"}],re=document.createElement("div");re.className="hub-scenes-grid",P.forEach(ne=>{const Te=document.createElement("div");Te.className="scene-card",Te.style.setProperty("--scene-accent",ne.accent),Te.innerHTML=`
            <div class="scene-card-img-wrap">
                <img src="${ne.img}" alt="${ne.title} vrimlebillede" class="scene-card-img">
                <span class="scene-pill-badge" style="border-color: ${ne.accent}; color: ${ne.accent};">${ne.badge}</span>
            </div>
            <div class="scene-card-content">
                <h3>${ne.icon} <span>${ne.title}</span></h3>
                <p>${ne.desc}</p>
                <div class="scene-feature-tags">
                    ${ne.tags.map(qe=>`<span class="scene-feature-tag">${qe}</span>`).join("")}
                </div>
                <button class="scene-action-btn"><span>${ne.btnText}</span> ${jt.arrowRight}</button>
            </div>
        `,Te.onclick=()=>H(ne.id),re.appendChild(Te)}),e.appendChild(re),C.appendChild(e)}function vo(C,H){oo(C,H,{icon:"⚽",title:N("mit_hverdagsliv_fritid_title","Fritid"),desc:N("mit_hverdagsliv_fritid_desc","Udforsk fritidslivet, hobbyer, sport, samvær med venner og familie samt oplevelser i hverdagen."),img:"assets/natur_fritid_vrimmel.jpg",accent:"#22c55e"})}function ho(C,H,D={}){Bn(C,H,D)}export{Bn as renderAarstiderVinterView,qn as renderArbejdeBilvaerkstedView,Hn as renderArbejdeKoekkenView,bo as renderMinBoligView,uo as renderMinSprogskoleView,ho as renderMitHverdagslivAarstiderView,fo as renderMitHverdagslivArbejdeView,vo as renderMitHverdagslivFritidView,ko as renderMitHverdagslivMenuView};
