import{h as q,g as ve,o as ke,m as s,l as Ke}from"./translations-bundle-YTSO-kTR.js";import{e as Se,f as He,i as Ve,A as Ie}from"./index-BMjHLzf7.js";import{r as v}from"./designSystemIcons-BbycS5p3.js";function N(K){return K?K.replace(/[\p{Extended_Pictographic}\uFE0F]/gu,"").trim():""}function Ye(K,Be,V={}){K.innerHTML="",Se(He());const F=document.createElement("div");F.className="view-container adverbier-smaaord-view";const ee=document.createElement("div");ee.className="top-bar";const O=document.createElement("button");if(O.className="back-btn",O.innerHTML=`← ${q("back")}`,O.onclick=()=>Be("top100_adverbier"),ee.appendChild(O),F.appendChild(ee),Ve()){const t=He(),e=document.createElement("div");e.className="adv-localhost-toggle-bar",e.innerHTML=`
            <div class="adv-toggle-label">
                <span class="adv-pulse-dot"></span>
                <strong>Localhost Adverbium-nuance:</strong>
                <span class="adv-toggle-hint">Vælg mellem 4 dybblå nuancer live mod vinrød bund:</span>
            </div>
            <div class="adv-toggle-buttons">
                ${Object.values(Ie).map(r=>`
                    <button class="adv-nuance-btn ${r.id===t?"active":""}" 
                            data-nuance="${r.id}" 
                            title="${r.desc}">
                        <span>${r.name}</span>
                    </button>
                `).join("")}
            </div>
        `,e.querySelectorAll(".adv-nuance-btn").forEach(r=>{r.onclick=()=>{const o=r.dataset.nuance;Se(o),e.querySelectorAll(".adv-nuance-btn").forEach(n=>{n.classList.toggle("active",n.dataset.nuance===o)})}}),F.appendChild(e)}function u(t){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(t);e.lang="da-DK",e.rate=.9,window.speechSynthesis.speak(e)}const A=[{id:"jo",word:"jo",category:"magiske",x:19,y:46,meaning:"Fælles viden / selvfølge",sceneDesc:'Kollegaen ler ved frokostbordet: "Det ved vi jo alle sammen!"',sentence:"Det ved vi jo alle.",contextSentence:"Du behøver ikke forklare det, for det ved vi jo alle.",ruleHint:'Bruges når både taler og lytter kender svaret i forvejen ("vi er enige").',translations:{en:{word:"as you know / obviously (shared knowledge)",sentence:"You don't need to explain, for as we all know."},de:{word:"ja / doch (gemeinsames Wissen)",sentence:"Du brauchst es nicht erklären, das wissen wir ja alle."},es:{word:"como ya sabes / obviamente",sentence:"No necesitas explicarlo, porque como todos sabemos."},ar:{word:"كما تعلم / بالطبع (معرفة مشتركة)",sentence:"لا داعي للشرح، فكلنا نعرف ذلك بالطبع."},tr:{word:"bildiğin gibi / zaten",sentence:"Açıklamana gerek yok, bunu hepimiz biliyoruz zaten."},uk:{word:"як відомо / ж (спільне знання)",sentence:"Тобі не треба пояснювати, ми ж усі це знаємо."}}},{id:"da",word:"da",category:"magiske",x:9,y:45,meaning:"Selvfølgelighed & opmuntring",sceneDesc:'Manden slår ud med hånden og opmuntrer venligt: "Det kan du da sagtens!"',sentence:"Det kan du da sagtens!",contextSentence:"Vær ikke bange for opgaven – det kan du da sagtens klare!",ruleHint:'Fjerner tvivl og opmuntrer modtageren ("selvfølgelig, vær ikke genert!").',translations:{en:{word:"of course / surely (encouragement)",sentence:"Don't fear the task – you can surely manage that!"},de:{word:"doch / natürlich / freilich",sentence:"Hab keine Angst vor der Aufgabe – das schaffst du doch mit Leichtigkeit!"},es:{word:"por supuesto / claro que sí",sentence:"No temas la tarea, ¡claro que puedes hacerlo!"},ar:{word:"بالتأكيد / بكل سرور",sentence:"لا تخف من المهمة، يمكنك بالتأكيد القيام بذلك بسهولة!"},tr:{word:"elbette / tabii ki",sentence:"Görevden korkma, bunu kesinlikle kolayca yapabilirsin!"},uk:{word:"звісно / авжеж",sentence:"Не бійся завдання – ти ж звісно впораєшся!"}}},{id:"nok",word:"nok",category:"magiske",x:26,y:48,meaning:"Eget logisk gæt & trøst",sceneDesc:'Manden med kaffen smiler beroligende: "Det skal nok gå fint."',sentence:"Det skal nok gå.",contextSentence:"Tag det roligt foran præsentationen, det skal nok gå fint.",ruleHint:"Udtrykker talerens eget logiske gæt eller en varm beroligelse.",translations:{en:{word:"probably / it will be fine",sentence:"Take it easy before the presentation, it will all go fine."},de:{word:"wohl / schon (Beruhigung)",sentence:"Bleib ruhig vor der Präsentation, es wird schon gut gehen."},es:{word:"seguramente / todo irá bien",sentence:"Tranquilo antes de la presentación, seguro que todo saldrá bien."},ar:{word:"على الأرجح / سيكون كل شيء بخير",sentence:"اهدأ قبل العرض، سوف تسير الأمور على ما يرام."},tr:{word:"büyük ihtimalle / hallolur",sentence:"Sunumdan önce sakin ol, her şey yoluna girecektir."},uk:{word:"напевно / все буде гаразд",sentence:"Заспокойся перед презентацією, все напевно буде добре."}}},{id:"bare",word:"bare",category:"stemning",x:6,y:79,meaning:"Høflig tilladelse / opmuntring",sceneDesc:'Kvinden byder venligt: "Tag bare den sidste kanelsnegl!"',sentence:"Tag bare en stol.",contextSentence:"Der er masser af plads ved bordet, så tag bare en stol.",ruleHint:'Giver grønt lys og fjerner tøven ("du gør det bare uden bekymring").',translations:{en:{word:"just / feel free (permission)",sentence:"There is plenty of room at the table, so just take a chair."},de:{word:"nur / ruhig (Erlaubnis)",sentence:"Es gibt viel Platz am Tisch, nimm dir ruhig einen Stuhl."},es:{word:"solo / con confianza",sentence:"Hay mucho espacio en la mesa, toma una silla con confianza."},ar:{word:"فقط / تفضل براحتك",sentence:"يوجد متسع على الطاولة، تفضل وخذ كرسيًا بكل بساطة."},tr:{word:"sadece / rahatça al",sentence:"Masada bolca yer var, rahatça bir sandalye al."},uk:{word:"просто / вільно",sentence:"За столом багато місця, просто візьми стілець."}}},{id:"lige",word:"lige",category:"stemning",x:17,y:80,meaning:"Høflighedsdæmper / hurtig handling",sceneDesc:'Manden rækker ud og spørger: "Må jeg lige låne servietterne?"',sentence:"Må jeg lige låne den?",contextSentence:"Undskyld forstyrrelsen, må jeg lige låne din saks et øjeblik?",ruleHint:"Gør en anmodning blød, høflig og uformel på ægte dansk.",translations:{en:{word:"just / for a moment (polite softener)",sentence:"Excuse the interruption, may I just borrow your scissors for a moment?"},de:{word:"mal / kurz (Höflichkeitsformel)",sentence:"Entschuldige die Störung, darf ich mir mal kurz deine Schere leihen?"},es:{word:"un momento / solo",sentence:"Disculpa la molestia, ¿me prestas tus tijeras un segundo?"},ar:{word:"لحظة / لو سمحت",sentence:"عذرًا على الإزعاج، هل يمكنني استعارة مقصك للحظة؟"},tr:{word:"hemen / bir saniye",sentence:"Kusura bakmayın, makasınızı bir saniyeliğine ödünç alabilir miyim?"},uk:{word:"на хвилинку / просто",sentence:"Вибачте, що турбую, можна я позичу ваші ножиці на хвилинку?"}}},{id:"mon",word:"mon",category:"talesprog",x:62,y:26,meaning:"Undren / retorisk spørgsmål",sceneDesc:'Kollegaen kigger nysgerrigt på kaffemaskinen: "Mon der er mere kaffe?"',sentence:"Mon det regner i morgen?",contextSentence:"Himlen ser lidt grå ud. Mon det regner i morgen?",ruleHint:'Stiller et åbent, tænksomt spørgsmål ("gad vide om...?").',translations:{en:{word:"I wonder if / could it be",sentence:"The sky looks a bit grey. I wonder if it will rain tomorrow?"},de:{word:"wohl / ob wohl",sentence:"Der Himmel sieht grau aus. Ob es morgen wohl regnet?"},es:{word:"¿será que...?",sentence:"El cielo se ve gris. ¿Será que llueve mañana?"},ar:{word:"يا ترى هل...",sentence:"السماء تبدو رمادية، يا ترى هل ستمطر غدًا؟"},tr:{word:"acaba",sentence:"Gökyüzü biraz gri görünüyor. Acaba yarın yağmur yağar mı?"},uk:{word:"цікаво, чи...",sentence:"Небо трохи сіре. Цікаво, чи піде завтра дощ?"}}},{id:"skam",word:"skam",category:"stemning",x:76,y:26,meaning:"Høflig understregning / beroligelse",sceneDesc:'Manden rækker en kop frem og smiler: "Det er skam friskbrygget kaffe."',sentence:"Det gør skam ingenting.",contextSentence:"Du skal ikke sige undskyld, det gør skam ingenting.",ruleHint:"Høflig, pæn bekræftelse der beroliger modtageren.",translations:{en:{word:"really / indeed (polite reassurance)",sentence:"You don't need to apologize, it really doesn't matter at all."},de:{word:"durchaus / wirklich (höflich)",sentence:"Du brauchst dich nicht entschuldigen, das macht wirklich gar nichts."},es:{word:"de verdad / ciertamente",sentence:"No tienes que disculparte, de verdad que no pasa nada."},ar:{word:"حقًا / بكل تأكيد (بأدب)",sentence:"لا داعي للاعتذار، فالأمر لا بأس به حقًا."},tr:{word:"gerçekten / kesinlikle",sentence:"Özür dilemene gerek yok, gerçekten hiç sorun değil."},uk:{word:"справді / дійсно",sentence:"Не варто вибачатися, це справді нічого страшного."}}},{id:"vist",word:"vist",category:"magiske",x:53,y:25,meaning:"Ekstern kilde / rygte / usikker erindring",sceneDesc:'Kollegaen deler et rygte: "Chefens møde er vist aflyst i dag."',sentence:"Han kommer vist for sent.",contextSentence:"Jeg hørte nogen nævne, at bussen vist er forsinket.",ruleHint:"Viser at du har hørt det udefra eller ikke vil lægge hovedet på blokken.",translations:{en:{word:"apparently / I hear (external rumor)",sentence:"I heard someone mention that the bus is delayed, apparently."},de:{word:"wohl / angeblich",sentence:"Ich habe gehört, dass der Bus wohl Verspätung hat."},es:{word:"al parecer / según parece",sentence:"Escuché a alguien mencionar que el autobús al parecer viene retrasado."},ar:{word:"يبدو أن / على ما يبدو",sentence:"سمعت أحدهم يذكر أن الحافلة متأخرة على ما يبدو."},tr:{word:"görünüşe göre / sanırım",sentence:"Birinin otobüsün görünüşe göre geciktiğini söylediğini duydum."},uk:{word:"мабуть / здається (за чутками)",sentence:"Я чув, як хтось сказав, що автобус, здається, запізнюється."}}},{id:"sgu",word:"sgu",category:"talesprog",x:48,y:26,meaning:"Uformel emphase i talesprog",sceneDesc:'Kollegaen ler overrasket og udbryder: "Det var sgu en god idé!"',sentence:"Det passer sgu!",contextSentence:"Jeg troede ikke på det først, men det passer sgu.",ruleHint:"Meget udbredt uformelt hverdagsord, der giver sætningen saft og kraft.",translations:{en:{word:"damn well / truly (informal emphasis)",sentence:"I didn't believe it at first, but it is damn well true."},de:{word:"verdammt noch mal / echt",sentence:"Ich habe es erst nicht geglaubt, aber es stimmt echt."},es:{word:"vaya que sí / ciertamente",sentence:"No lo creía al principio, pero vaya que es verdad."},ar:{word:"حقًا / بالتأكيد (عامية)",sentence:"لم أصدق ذلك في البداية، لكنه صحيح حقًا."},tr:{word:"kesinlikle / valla",sentence:"Önce inanmadım ama valla doğru."},uk:{word:"їй-богу / точно",sentence:"Спочатку я не повірив, але це їй-богу правда."}}},{id:"godt",word:"godt",category:"stemning",x:32,y:28,meaning:"Indrømmelse / accept",sceneDesc:'Manden i baggrunden nikker: "Jeg ved godt, det var en svær opgave."',sentence:"Jeg ved godt, det er svært.",contextSentence:"Selvom du er træt, ved jeg godt, at du gør dit bedste.",ruleHint:"Udtrykker forståelse, sympati eller indrømmelse.",translations:{en:{word:"well / indeed (acknowledgment)",sentence:"Even though you are tired, I know well that you do your best."},de:{word:"wohl / schon (Verständnis)",sentence:"Obwohl du müde bist, weiß ich wohl, dass du dein Bestes gibst."},es:{word:"bien / ya sé",sentence:"Aunque estés cansado, bien sé que haces lo mejor que puedes."},ar:{word:"تمامًا / أعلم جيدًا",sentence:"على الرغم من أنك متعب، أعلم جيدًا أنك تبذل قصارى جهدك."},tr:{word:"gayet iyi / bilincindeyim",sentence:"Yorgun olsan da elinden geleni yaptığını gayet iyi biliyorum."},uk:{word:"добре / чудово розумію",sentence:"Хоч ти й втомився, я добре знаю, що ти стараєшся."}}},{id:"ellers",word:"ellers",category:"valg",x:40,y:27,meaning:"I øvrigt / normalt / betingelse",sceneDesc:'Kollegaen spørger interesseret: "Hvordan går det ellers med projektet?"',sentence:"Hvordan går det ellers?",contextSentence:"Bortset fra det travle møde, hvordan går det ellers med arbejdet?",ruleHint:'Skifter samtaleemne venligt ("hvad med alt det andet?").',translations:{en:{word:"otherwise / by the way",sentence:"Apart from the busy meeting, how is work going otherwise?"},de:{word:"sonst / übrigens",sentence:"Abgesehen von dem stressigen Meeting, wie läuft die Arbeit sonst?"},es:{word:"por lo demás / en general",sentence:"Aparte de la reunión ocupada, ¿cómo va el trabajo por lo demás?"},ar:{word:"على أي حال / بخلاف ذلك",sentence:"بصرف النظر عن الاجتماع المزدحم، كيف يسير العمل بخلاف ذلك؟"},tr:{word:"bunun dışında / genel olarak",sentence:"Yoğun toplantı dışında, genel olarak işler nasıl gidiyor?"},uk:{word:"інакше / взагалі",sentence:"Крім напруженої зустрічі, як взагалі йде робота?"}}},{id:"vel",word:"vel",category:"magiske",x:38,y:55,meaning:'Appel om bekræftelse / "ikke sandt?"',sceneDesc:'Kvinden med brillerne kigger spørgende: "Du har vel ikke glemt rapporten?"',sentence:"Du er vel ikke sur?",contextSentence:"Jeg kom lidt for sent, men du er vel ikke sur over det?",ruleHint:'Søger bekræftelse fra den anden person ("det er sådan, ikke sandt?").',translations:{en:{word:"presumably / right? (seeking confirmation)",sentence:"I was a bit late, but you aren't angry about that, are you?"},de:{word:"wohl / doch (Bestätigung)",sentence:"Ich kam etwas zu spät, aber du bist wohl nicht sauer deswegen, oder?"},es:{word:"¿verdad? / supongo que...",sentence:"Llegué un poco tarde, pero no estás enfadado por eso, ¿verdad?"},ar:{word:"أليس كذلك؟ / لعلك...",sentence:"تأخرت قليلًا، لكنك لست غاضبًا من ذلك، أليس كذلك؟"},tr:{word:"herhalde / değil mi?",sentence:"Biraz geç kaldım ama buna kızgın değilsin, değil mi?"},uk:{word:"мабуть / чи не так?",sentence:"Я трохи запізнився, але ти ж не сердишся через це, правда?"}}},{id:"nu",word:"nu",category:"talesprog",x:48,y:52,meaning:"Dæmpende samtale-markør",sceneDesc:'Manden gestikulerer roligt: "Hør nu lige her, det var sådan det skete."',sentence:"Hør nu her.",contextSentence:"Inden du bliver urolig, så hør nu lige hvad der skete.",ruleHint:"Fanger opmærksomheden eller dæmper en diskussion i hverdagen.",translations:{en:{word:"now / listen here (conversation marker)",sentence:"Before you get anxious, just listen now to what happened."},de:{word:"nun / mal (Gesprächsmarker)",sentence:"Bevor du dich aufregst, hör jetzt mal zu, was passiert ist."},es:{word:"ahora / oye bien",sentence:"Antes de que te preocupes, escucha ahora lo que sucedió."},ar:{word:"الآن / استمع هنا",sentence:"قبل أن تقلق، استمع إليّ الآن لما حدث."},tr:{word:"şimdi / dinle bak",sentence:"Endişelenmeden önce, ne olduğunu şimdi dinle."},uk:{word:"ну ж бо / послухай",sentence:"Перш ніж хвилюватися, послухай-но зараз, що сталося."}}},{id:"heller",word:"heller",category:"valg",x:59,y:48,meaning:'Negativ enighed ("heller ikke")',sceneDesc:'Kollegaen hvisker samstemmende: "Jeg forstår det heller ikke helt."',sentence:"Jeg ved det heller ikke.",contextSentence:"Du spurgte om retningen, men jeg ved det heller ikke.",ruleHint:'Bruges altid med nægtelse ("heller ikke") for at vise fælles enighed.',translations:{en:{word:"neither / either (negative agreement)",sentence:"You asked about the direction, but I don't know either."},de:{word:"auch nicht (Verneinung)",sentence:"Du hast nach der Richtung gefragt, aber ich weiß es auch nicht."},es:{word:"tampoco",sentence:"Preguntaste por la dirección, pero yo tampoco lo sé."},ar:{word:"ولا أنا / أيضًا لا",sentence:"سألت عن الاتجاه، لكني لا أعلم ذلك أيضًا."},tr:{word:"de ... değil / ben de",sentence:"Yönü sordun ama ben de bilmiyorum."},uk:{word:"теж не / також не",sentence:"Ти запитав про дорогу, але я теж не знаю."}}},{id:"engang",word:"engang",category:"valg",x:66,y:49,meaning:'Forstærket benægtelse ("ikke engang")',sceneDesc:'Kollegaen med orange hår spærrer øjnene op: "Ikke engang chefen vidste det!"',sentence:"Ikke engang min bror vidste det.",contextSentence:"Nyheden var så hemmelig, at ikke engang lederen vidste det.",ruleHint:'Understreger det uventede i en benægtelse (svarer til "not even").',translations:{en:{word:"even (not even)",sentence:"The news was so secret that not even the manager knew it."},de:{word:"einmal (nicht einmal)",sentence:"Die Nachricht war so geheim, dass nicht einmal der Chef es wusste."},es:{word:"ni siquiera",sentence:"La noticia era tan secreta que ni siquiera el jefe lo sabía."},ar:{word:"حتى (ولا حتى)",sentence:"كان الخبر سريًا لدرجة أن المدير نفسه لم يكن يعلم به."},tr:{word:"bile (bile değil)",sentence:"Haber o kadar gizliydi ki müdür bile bilmiyordu."},uk:{word:"навіть (навіть не)",sentence:"Новина була настільки таємною, що навіть керівник не знав."}}},{id:"endda",word:"endda",category:"talesprog",x:61,y:68,meaning:"Overraskende tilføjelse / tilmed",sceneDesc:'Manden i den grønne trøje nikker anerkendende: "Han kom endda før tid!"',sentence:"Han kom endda til tiden.",contextSentence:"Toget var forsinket, men han nåede frem og kom endda før tid.",ruleHint:'Tilføjer en positiv eller overraskende bonus (svarer til "tilmed / even").',translations:{en:{word:"even / furthermore",sentence:"The train was delayed, but he made it and even arrived ahead of time."},de:{word:"sogar / obendrein",sentence:"Der Zug hatte Verspätung, aber er schaffte es und kam sogar vor der Zeit an."},es:{word:"incluso / además",sentence:"El tren se retrasó, pero llegó e incluso antes de tiempo."},ar:{word:"حتى / علاوة على ذلك",sentence:"تأخر القطار، لكنه وصل بل وجاء قبل الموعد."},tr:{word:"hatta / üstelik",sentence:"Tren gecikti ama o başardı ve hatta vaktinden önce geldi."},uk:{word:"навіть / до того ж",sentence:"Потяг затримався, але він встиг і навіть прибув раніше часу."}}},{id:"hellere",word:"hellere",category:"valg",x:77,y:64,meaning:'Præference ("vil hellere")',sceneDesc:'Manden tænker højt: "Jeg vil hellere tage cyklen i dag end bussen."',sentence:"Jeg vil hellere have kaffe.",contextSentence:"Mange tak for tilbuddet om te, men jeg vil hellere have kaffe.",ruleHint:"Udtrykker et personligt valg mellem to muligheder (komparativ).",translations:{en:{word:"rather / prefer",sentence:"Many thanks for the offer of tea, but I would rather have coffee."},de:{word:"lieber",sentence:"Vielen Dank für den Tee, aber ich möchte lieber Kaffee."},es:{word:"más bien / preferir",sentence:"Muchas gracias por ofrecer té, pero prefiero café."},ar:{word:"أفضل بالأحرى",sentence:"شكرًا جزيلاً على تقديم الشاي، لكني أفضل القهوة بالأحرى."},tr:{word:"tercihen / daha ziyade",sentence:"Çay teklifi için çok teşekkürler ama kahveyi tercih ederim."},uk:{word:"краще / скоріше",sentence:"Дуже дякую за пропозицію чаю, але я краще вип'ю кави."}}},{id:"helst",word:"helst",category:"valg",x:90,y:64,meaning:'Stærkeste præference ("vil helst")',sceneDesc:'Kvinden med tommelfingeren op smiler: "Jeg vil helst sidde ved vinduet."',sentence:"Jeg vil helst blive hjemme.",contextSentence:"Vejret er koldt og blæsende, så jeg vil helst blive hjemme i dag.",ruleHint:"Superlativ af præference: den absolut bedste løsning for taleren.",translations:{en:{word:"prefer most / preferably",sentence:"The weather is cold and windy, so I would preferably stay home today."},de:{word:"am liebsten",sentence:"Das Wetter ist kalt und stürmisch, daher möchte ich heute am liebsten zu Hause bleiben."},es:{word:"de preferencia / lo que más prefiero",sentence:"El tiempo está frío y ventoso, así que preferiría quedarme en casa hoy."},ar:{word:"الأفضل على الإطلاق",sentence:"الطقس بارد وعاصف، لذا فإنني أفضل البقاء في المنزل اليوم."},tr:{word:"en çok / en iyisi",sentence:"Hava soğuk ve rüzgarlı, bu yüzden bugün en çok evde kalmak isterim."},uk:{word:"найбільше / найохочіше",sentence:"Погода холодна та вітряна, тому я найохочіше залишився б удома."}}}];function Te(t){const e=ve(),r=Ke(t.id,5,e);return r&&r.meaning?{word:r.meaning,sentence:r.sentence||""}:t.translations&&t.translations[e]?t.translations[e]:t.translations&&t.translations.en?t.translations.en:{word:t.meaning,sentence:""}}const fe=document.createElement("style");fe.textContent=`
        .adverbier-smaaord-view,
        .adverbier-smaaord-view * {
            box-sizing: border-box;
        }
        .adverbier-smaaord-view {
            max-width: 1200px;
            width: 100%;
            margin: 0 auto;
            padding: 1.5rem 1.5rem 5rem;
            color: #f8fafc;
            overflow-x: hidden;
        }

        /* Hero Header */
        .smaaord-hero {
            text-align: center;
            margin-bottom: 2rem;
        }
        .smaaord-hero-tag {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: var(--adv-surface-input, #050E1A);
            border: 1px solid var(--adv-border, #1E3A66);
            color: var(--adv-border-focus, #93C5FD);
            padding: 0.4rem 1.2rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 0.8rem;
        }
        .smaaord-hero h1 {
            font-size: 2.6rem;
            font-weight: 900;
            margin-bottom: 0.6rem;
            color: #FFFFFF !important;
            background: none !important;
            -webkit-text-fill-color: #FFFFFF !important;
            text-shadow: 0 2px 10px rgba(0,0,0,0.5);
        }
        .smaaord-hero p {
            color: #94a3b8;
            font-size: 1.15rem;
            max-width: 800px;
            margin: 0 auto 1.5rem;
            line-height: 1.6;
        }

        /* Golden Didactic Rule Banner */
        .golden-rule-banner {
            background: var(--adv-surface, #0A192F);
            border: 2px solid var(--adv-border, #1E3A66);
            border-radius: 20px;
            padding: 1.4rem 2rem;
            max-width: 900px;
            margin: 0 auto 2.5rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
            display: flex;
            align-items: center;
            gap: 1.5rem;
        }
        .rule-icon {
            font-size: 2.8rem;
            flex-shrink: 0;
        }
        .rule-content h4 {
            color: var(--adv-border-focus, #93C5FD);
            font-size: 1.2rem;
            font-weight: 800;
            margin-bottom: 0.35rem;
        }
        .rule-content p {
            color: #cbd5e1;
            font-size: 0.98rem;
            line-height: 1.5;
            margin: 0;
        }
        .rule-pills-row {
            display: flex;
            gap: 0.6rem;
            margin-top: 0.8rem;
            flex-wrap: wrap;
        }
        .rule-pill {
            padding: 0.3rem 0.8rem;
            border-radius: 8px;
            font-size: 0.85rem;
            font-weight: 800;
            background: var(--adv-surface-input, #050E1A);
            border: 1px solid var(--adv-border, #1E3A66);
            color: var(--adv-border-focus, #93C5FD);
        }

        /* Tabs Navigation - Dyb Safirblå ramme */
        .adv-tabs-nav {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
            justify-content: center;
            margin-bottom: 2.2rem;
            background: var(--adv-surface, #0A192F);
            padding: 0.6rem;
            border-radius: 18px;
            border: 2px solid var(--adv-border, #1E3A66);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
        }
        .adv-tab-btn {
            background: transparent;
            color: var(--adv-text-muted, #BFDBFE);
            border: 1px solid transparent;
            padding: 0.8rem 1.4rem;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.25s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        .adv-tab-btn:hover {
            color: #FFFFFF;
            background: var(--adv-surface-hover, #112240);
            border-color: var(--adv-border, #1E3A66);
        }
        .adv-tab-btn.active {
            background: var(--adv-primary, #3B82F6);
            color: white;
            border: 1.5px solid var(--adv-border-focus, #93C5FD);
            box-shadow: 0 4px 15px var(--adv-glow, rgba(59, 130, 246, 0.5));
        }

        /* Tab 1: Vrimmel Layout */
        .vrimmel-layout {
            max-width: 1050px;
            margin: 0 auto;
        }
        .vrimmel-stage-card {
            background: var(--adv-surface, #0A192F);
            border-radius: 20px;
            overflow: hidden;
            border: 2px solid var(--adv-border, #1E3A66);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        .vrimmel-controls-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.8rem 1.2rem;
            background: var(--adv-surface-input, #050E1A);
            border-bottom: 1px solid var(--adv-border, #1E3A66);
            flex-wrap: wrap;
            gap: 0.8rem;
        }
        .vrimmel-filters {
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .filter-btn {
            background: var(--adv-surface, #0A192F);
            color: var(--adv-text-muted, #BFDBFE);
            border: 1px solid var(--adv-border, #1E3A66);
            padding: 0.4rem 0.85rem;
            border-radius: 8px;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
        }
        .filter-btn:hover {
            background: var(--adv-surface-hover, #112240);
            border-color: var(--adv-primary, #3B82F6);
            color: #FFFFFF;
        }
        .filter-btn.active {
            background: var(--adv-primary, #3B82F6);
            color: white;
            border-color: var(--adv-border-focus, #93C5FD);
        }
        .pure-toggle-btn {
            background: rgba(255, 255, 255, 0.08);
            color: #cbd5e1;
            border: 1px solid rgba(255, 255, 255, 0.15);
            padding: 0.4rem 0.85rem;
            border-radius: 8px;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.4rem;
            transition: all 0.2s;
        }
        .pure-toggle-btn.active {
            background: var(--adv-primary, #3B82F6);
            color: white;
            border-color: var(--adv-border-focus, #93C5FD);
        }

        .vrimmel-stage {
            position: relative;
            width: 100%;
            aspect-ratio: 16 / 9;
            background: #020617;
            overflow: hidden;
        }
        .vrimmel-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            user-select: none;
        }

        /* Hotspot Pins (Pegefelter i Safirblå) */
        .hotspot-pin {
            position: absolute;
            transform: translate(-50%, -50%);
            width: 34px;
            height: 34px;
            border-radius: 50%;
            background: #1D4ED8;
            border: 2.5px solid #ffffff;
            color: white;
            font-weight: 900;
            font-size: 0.8rem;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.5), 0 0 12px rgba(59, 130, 246, 0.7);
            transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            z-index: 10;
        }
        .hotspot-pin:hover {
            transform: translate(-50%, -50%) scale(1.3);
            background: #2563EB;
            box-shadow: 0 6px 20px rgba(96, 165, 250, 0.9);
            z-index: 20;
        }
        .hotspot-pin.active {
            background: #3B82F6;
            transform: translate(-50%, -50%) scale(1.4);
            border-color: #BAE6FD;
            box-shadow: 0 0 25px rgba(59, 130, 246, 0.95), 0 0 45px rgba(59, 130, 246, 0.6);
            z-index: 30;
        }
        .hotspot-label {
            position: absolute;
            top: 105%;
            left: 50%;
            transform: translateX(-50%);
            background: var(--adv-surface-input, #050E1A);
            color: var(--adv-text-muted, #BFDBFE);
            font-size: 0.74rem;
            font-weight: 800;
            padding: 0.2rem 0.55rem;
            border-radius: 6px;
            white-space: nowrap;
            border: 1px solid var(--adv-border-focus, #93C5FD);
            pointer-events: none;
            box-shadow: 0 2px 6px rgba(0,0,0,0.5);
        }

        .hotspot-toggle-btn {
            background: var(--adv-surface, #0A192F);
            color: #cbd5e1;
            border: 1px solid var(--adv-border, #1E3A66);
            padding: 0.5rem 1rem;
            border-radius: 999px;
            font-weight: 700;
            font-size: 0.85rem;
            cursor: pointer;
            transition: all 0.2s;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .hotspot-toggle-btn.active {
            background: rgba(59, 130, 246, 0.15);
            border-color: var(--adv-primary, #3B82F6);
            color: #93c5fd;
        }
        .hotspot-toggle-btn:hover {
            background: #112240;
            color: #ffffff;
        }

        /* Streamlined Inspector Mode (Model A) */
        .vrimmel-inspector.is-streamlined {
            display: flex !important;
            flex-direction: column !important;
            gap: 1.15rem;
            background: linear-gradient(145deg, #0d1e38 0%, #071326 100%);
            border: 1.5px solid #254a7f;
            border-radius: 18px;
            padding: 1.4rem 1.6rem;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
            margin-top: 1.5rem;
        }
        .streamlined-header-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.8rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            padding-bottom: 0.8rem;
        }
        .streamlined-hero-left {
            display: flex;
            align-items: center;
            gap: 0.9rem;
            flex-wrap: wrap;
        }
        .streamlined-word-title {
            font-size: 2.1rem;
            font-weight: 900;
            color: #ffffff;
            margin: 0;
            letter-spacing: -0.02em;
        }
        .streamlined-audio-btn {
            background: var(--adv-primary, #3B82F6);
            color: white;
            border: none;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
            box-shadow: 0 4px 10px rgba(59, 130, 246, 0.3);
        }
        .streamlined-audio-btn:hover {
            background: var(--adv-primary-hover, #1D4ED8);
            transform: scale(1.08);
        }
        .streamlined-scale-chip {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.3rem 0.8rem;
            border-radius: 999px;
            font-size: 0.82rem;
            font-weight: 700;
        }
        .streamlined-scale-chip.magiske {
            background: rgba(234, 179, 8, 0.15);
            border: 1px solid rgba(234, 179, 8, 0.4);
            color: #fde047;
        }
        .streamlined-scale-chip.stemning {
            background: rgba(16, 185, 129, 0.15);
            border: 1px solid rgba(16, 185, 129, 0.4);
            color: #6ee7b7;
        }
        .streamlined-scale-chip.talesprog {
            background: rgba(59, 130, 246, 0.15);
            border: 1px solid rgba(59, 130, 246, 0.4);
            color: #93c5fd;
        }
        .streamlined-scale-chip.valg {
            background: rgba(139, 92, 246, 0.15);
            border: 1px solid rgba(139, 92, 246, 0.4);
            color: #c4b5fd;
        }
        .streamlined-trans-pill {
            font-size: 0.88rem;
            color: #94a3b8;
            font-style: italic;
        }
        .streamlined-trans-pill strong {
            color: #cbd5e1;
            font-style: normal;
        }
        .streamlined-speech-box {
            background: rgba(15, 23, 42, 0.75);
            border-left: 4px solid var(--adv-primary, #3B82F6);
            border-radius: 0 14px 14px 0;
            padding: 1.1rem 1.3rem;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        .streamlined-quote-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
            flex-wrap: wrap;
        }
        .streamlined-quote-text {
            font-size: 1.25rem;
            font-weight: 700;
            color: #ffffff;
            line-height: 1.45;
            margin: 0;
        }
        .streamlined-quote-text mark {
            background: rgba(59, 130, 246, 0.25);
            color: #93c5fd;
            padding: 0.1rem 0.4rem;
            border-radius: 6px;
            font-weight: 800;
        }
        .streamlined-speak-btn {
            background: rgba(59, 130, 246, 0.18);
            border: 1px solid var(--adv-primary, #3B82F6);
            color: var(--adv-border-focus, #93C5FD);
            padding: 0.45rem 0.9rem;
            border-radius: 999px;
            font-weight: 700;
            font-size: 0.82rem;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            transition: all 0.2s;
            white-space: nowrap;
        }
        .streamlined-speak-btn:hover {
            background: var(--adv-primary, #3B82F6);
            color: #ffffff;
        }
        .streamlined-scene-context {
            font-size: 0.9rem;
            color: #94a3b8;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .streamlined-footer-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
            flex-wrap: wrap;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
            padding-top: 0.9rem;
            margin-top: 0.2rem;
        }
        .streamlined-rule-hint {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.92rem;
            color: #cbd5e1;
            flex: 1;
            min-width: 250px;
        }
        .streamlined-rule-hint svg {
            color: #fbbf24;
            flex-shrink: 0;
        }
        .streamlined-rule-hint strong {
            color: #ffffff;
        }
        .streamlined-nav-btns {
            display: flex;
            align-items: center;
            gap: 0.6rem;
        }
        .streamlined-nav-btn {
            background: rgba(15, 23, 42, 0.8);
            border: 1px solid #1E3A66;
            color: #cbd5e1;
            padding: 0.45rem 0.9rem;
            border-radius: 8px;
            font-weight: 600;
            font-size: 0.85rem;
            cursor: pointer;
            transition: all 0.2s;
        }
        .streamlined-nav-btn:hover {
            background: #1e293b;
            color: #ffffff;
            border-color: #3b82f6;
        }
        .streamlined-nav-btn.next-primary {
            background: var(--adv-primary, #3B82F6);
            border-color: var(--adv-primary, #3B82F6);
            color: #ffffff;
        }
        .streamlined-nav-btn.next-primary:hover {
            background: var(--adv-primary-hover, #1D4ED8);
        }

        /* Inspector Card */
        .vrimmel-inspector {
            background: var(--adv-surface, #0A192F);
            border-radius: 20px;
            padding: 2rem;
            border: 2px solid var(--adv-border, #1E3A66);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
            display: grid;
            grid-template-columns: 1.15fr 1fr;
            gap: 2rem;
            margin-top: 1.8rem;
            animation: fadeIn 0.3s ease;
            transition: all 0.3s ease;
        }
        .vrimmel-inspector.updated {
            animation: inspectorPulse 0.4s ease-out;
            border-color: var(--adv-border-focus, #93C5FD);
            box-shadow: 0 0 35px var(--adv-glow, rgba(59, 130, 246, 0.45)), 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        @keyframes inspectorPulse {
            0% { transform: translateY(6px) scale(0.99); }
            50% { transform: translateY(-2px) scale(1.01); }
            100% { transform: translateY(0) scale(1); }
        }
        @media (max-width: 850px) {
            .vrimmel-inspector {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
        }
        .inspector-left,
        .inspector-right {
            display: flex;
            flex-direction: column;
            gap: 1.1rem;
        }
        .inspector-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 0.6rem;
            border-bottom: 1px solid var(--adv-border, #1E3A66);
            padding-bottom: 0.8rem;
            gap: 0.8rem;
            flex-wrap: wrap;
        }
        .inspector-badge-row {
            display: flex;
            gap: 0.5rem;
            align-items: center;
            flex-wrap: wrap;
        }
        .inspector-badge {
            background: rgba(59, 130, 246, 0.15);
            border: 1px solid var(--adv-border-focus, #93C5FD);
            color: var(--adv-border-focus, #93C5FD);
            padding: 0.35rem 0.85rem;
            border-radius: 12px;
            font-size: 0.85rem;
            font-weight: 800;
        }
        .inspector-word-title {
            font-size: 2.2rem;
            font-weight: 900;
            color: white;
            margin: 0;
            display: flex;
            align-items: center;
            gap: 0.7rem;
        }
        .inspector-audio-btn {
            background: var(--adv-surface, #0A192F);
            color: #cbd5e1;
            border: 1px solid var(--adv-border, #1E3A66);
            width: 42px;
            height: 42px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
            font-size: 1.2rem;
        }
        .inspector-audio-btn:hover {
            background: var(--adv-primary, #3B82F6);
            color: white;
            transform: scale(1.1);
        }
        .inspector-trans-box {
            background: var(--adv-surface-input, #050E1A);
            border: 1.5px solid var(--adv-border, #1E3A66);
            border-left: 4px solid var(--adv-primary, #3B82F6);
            border-radius: 14px;
            padding: 0.9rem 1.3rem;
            display: flex;
            flex-direction: column;
            gap: 0.35rem;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }
        .trans-badge-label {
            font-size: 0.75rem;
            font-weight: 800;
            color: var(--adv-border-focus, #93C5FD);
            text-transform: uppercase;
            letter-spacing: 0.05em;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .trans-word-val {
            font-size: 1.35rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .inspector-scene-box {
            background: var(--adv-surface-input, #050E1A);
            border-radius: 14px;
            padding: 1rem 1.2rem;
            border: 1px solid var(--adv-border, #1E3A66);
        }
        .scene-heading {
            font-size: 0.85rem;
            color: var(--adv-border-focus, #93C5FD);
            font-weight: 800;
            margin-bottom: 0.4rem;
            text-transform: uppercase;
        }
        .scene-text {
            font-size: 1.05rem;
            color: #cbd5e1;
            line-height: 1.5;
            margin: 0;
        }
        .inspector-sentence-card {
            background: var(--adv-surface-input, #050E1A);
            border: 1.5px solid var(--adv-border, #1E3A66);
            border-radius: 14px;
            padding: 1.1rem 1.3rem;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
        }
        .sentence-quote-text {
            font-size: 1.25rem;
            font-weight: 800;
            color: white;
            line-height: 1.4;
            margin: 0 0 0.4rem 0;
        }
        .sentence-trans-text {
            font-size: 0.98rem;
            color: #cbd5e1;
            font-style: italic;
            margin: 0 0 0.8rem 0;
            line-height: 1.4;
        }
        .inspector-speak-btn {
            background: var(--adv-primary, #3B82F6);
            color: white;
            border: 1.5px solid var(--adv-border-focus, #93C5FD);
            padding: 0.5rem 1rem;
            border-radius: 10px;
            font-weight: 700;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .inspector-speak-btn:hover {
            background: var(--adv-primary-hover, #1D4ED8);
            transform: translateY(-2px);
        }
        .inspector-actions {
            display: flex;
            gap: 0.8rem;
            margin-top: auto;
        }
        .inspector-btn-action {
            flex: 1;
            background: var(--adv-surface, #0A192F);
            color: white;
            border: 1.5px solid var(--adv-border, #1E3A66);
            padding: 0.85rem;
            border-radius: 12px;
            font-weight: 700;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
        }
        .inspector-btn-action:hover {
            background: var(--adv-surface-hover, #112240);
            border-color: var(--adv-primary, #3B82F6);
        }

        /* Tab 2: Aha-værkstedet */
        .vaerksted-container {
            max-width: 950px;
            margin: 0 auto;
        }
        .vaerksted-subtabs {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-bottom: 2rem;
            flex-wrap: wrap;
        }
        .vaerksted-subtab-btn {
            background: var(--adv-surface, #0A192F);
            color: var(--adv-text-muted, #BFDBFE);
            border: 2px solid var(--adv-border, #1E3A66);
            padding: 0.8rem 1.6rem;
            border-radius: 14px;
            font-weight: 800;
            font-size: 1.05rem;
            cursor: pointer;
            transition: all 0.2s;
        }
        .vaerksted-subtab-btn:hover {
            border-color: var(--adv-primary, #3B82F6);
            color: white;
        }
        .vaerksted-subtab-btn.active {
            background: var(--adv-primary, #3B82F6);
            border-color: var(--adv-border-focus, #93C5FD);
            color: white;
            box-shadow: 0 4px 15px var(--adv-glow, rgba(59, 130, 246, 0.4));
        }

        /* Bud 2: Videns-Radaren (Aha-værkstedet) */
        .radar-card {
            background: linear-gradient(145deg, #0d1e38 0%, #071326 100%);
            border: 2px solid #254a7f;
            border-radius: 20px;
            padding: 1.6rem 1.8rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
            margin-bottom: 2rem;
            display: flex;
            flex-direction: column;
            gap: 1.3rem;
        }
        .radar-top-controls {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            padding-bottom: 1rem;
        }
        .radar-title-group h3 {
            font-size: 1.4rem;
            font-weight: 900;
            color: #ffffff;
            margin: 0 0 0.25rem 0;
        }
        .radar-title-group p {
            font-size: 0.9rem;
            color: #94a3b8;
            margin: 0;
        }
        .radar-pills-row {
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
            align-items: center;
        }
        .radar-pill-btn {
            background: #0f172a;
            border: 1.5px solid #1E3A66;
            color: #cbd5e1;
            padding: 0.45rem 1rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s;
        }
        .radar-pill-btn:hover {
            border-color: #3b82f6;
            color: #ffffff;
            transform: translateY(-1px);
        }
        .radar-pill-btn.active {
            color: #ffffff;
            border-color: var(--pill-color, #3B82F6);
            background: var(--pill-bg, rgba(59, 130, 246, 0.25));
            box-shadow: 0 0 15px var(--pill-glow, rgba(59, 130, 246, 0.4));
        }
        .radar-stage-box {
            position: relative;
            background: #040a14;
            border: 1.5px solid #1E3A66;
            border-radius: 16px;
            padding: 0.5rem;
            overflow: hidden;
        }
        .radar-node-circle {
            cursor: pointer;
            transition: all 0.25s ease;
        }
        .radar-node-circle:hover {
            filter: brightness(1.25);
        }
        .radar-pulse-ring {
            animation: radarPulseAnim 2.2s infinite ease-in-out;
            transform-origin: center;
        }
        @keyframes radarPulseAnim {
            0%, 100% {
                r: 32px;
                opacity: 0.35;
            }
            50% {
                r: 44px;
                opacity: 0.85;
            }
        }
        .radar-dialogue-box {
            background: rgba(15, 23, 42, 0.85);
            border: 1.5px solid #1E3A66;
            border-left: 4px solid var(--dialogue-accent, #3B82F6);
            border-radius: 0 14px 14px 0;
            padding: 1.2rem 1.4rem;
            display: flex;
            flex-direction: column;
            gap: 0.85rem;
        }
        .radar-quote-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
            flex-wrap: wrap;
        }
        .radar-quote-text {
            font-size: 1.35rem;
            font-weight: 800;
            color: #ffffff;
            margin: 0;
            line-height: 1.4;
        }
        .radar-quote-text mark {
            background: rgba(59, 130, 246, 0.25);
            color: #93c5fd;
            padding: 0.1rem 0.45rem;
            border-radius: 6px;
            font-weight: 900;
        }
        .radar-listen-btn {
            background: rgba(59, 130, 246, 0.18);
            border: 1.5px solid var(--adv-primary, #3B82F6);
            color: #93c5fd;
            padding: 0.5rem 1rem;
            border-radius: 999px;
            font-weight: 700;
            font-size: 0.88rem;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            transition: all 0.2s;
            white-space: nowrap;
        }
        .radar-listen-btn:hover {
            background: var(--adv-primary, #3B82F6);
            color: #ffffff;
            transform: translateY(-2px);
        }
        .radar-meta-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            font-size: 0.92rem;
            color: #cbd5e1;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
            padding-top: 0.85rem;
        }
        @media (max-width: 700px) {
            .radar-meta-grid {
                grid-template-columns: 1fr;
            }
        }
        .radar-meta-item strong {
            color: #93c5fd;
            display: block;
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 0.25rem;
        }
        .matrix-row.radar-active-row {
            background: rgba(59, 130, 246, 0.18) !important;
            border-left: 4px solid var(--adv-border-focus, #93C5FD);
        }

        /* Matrix Card */
        .matrix-table-wrap {
            background: var(--adv-surface, #0A192F);
            border-radius: 20px;
            padding: 1.8rem;
            border: 2px solid var(--adv-border, #1E3A66);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
            margin-bottom: 2rem;
            overflow-x: auto;
        }
        .matrix-table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
        }
        .matrix-table th {
            padding: 1rem;
            background: var(--adv-surface-input, #050E1A);
            color: var(--adv-border-focus, #93C5FD);
            font-size: 0.95rem;
            font-weight: 800;
            border-bottom: 2px solid var(--adv-border, #1E3A66);
        }
        .matrix-table td {
            padding: 1.2rem 1rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            font-size: 0.95rem;
            line-height: 1.5;
            color: #cbd5e1;
        }
        .matrix-word-badge {
            display: inline-block;
            background: rgba(59, 130, 246, 0.2);
            border: 1.5px solid var(--adv-border-focus, #93C5FD);
            color: var(--adv-border-focus, #93C5FD);
            padding: 0.3rem 0.8rem;
            border-radius: 8px;
            font-weight: 900;
            font-size: 1.1rem;
        }
        .matrix-row:hover {
            background: rgba(59, 130, 246, 0.08);
        }

        /* Sentence Transformer Card */
        .transformer-card {
            background: var(--adv-surface, #0A192F);
            border-radius: 20px;
            padding: 2rem;
            border: 2px solid var(--adv-border, #1E3A66);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
            text-align: center;
        }
        .transformer-base {
            font-size: 1.2rem;
            color: #94a3b8;
            margin-bottom: 1.2rem;
        }
        .transformer-buttons-grid {
            display: flex;
            gap: 0.8rem;
            justify-content: center;
            flex-wrap: wrap;
            margin-bottom: 2rem;
        }
        .trans-opt-btn {
            background: var(--adv-surface-input, #050E1A);
            color: white;
            border: 2px solid var(--adv-border, #1E3A66);
            padding: 0.7rem 1.4rem;
            border-radius: 12px;
            font-size: 1.15rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s;
        }
        .trans-opt-btn:hover {
            border-color: var(--adv-primary, #3B82F6);
            transform: translateY(-2px);
        }
        .trans-opt-btn.active {
            background: var(--adv-primary, #3B82F6);
            border-color: var(--adv-border-focus, #93C5FD);
            box-shadow: 0 4px 15px var(--adv-glow, rgba(59, 130, 246, 0.4));
        }
        .trans-display-box {
            background: var(--adv-surface-input, #050E1A);
            border-radius: 16px;
            padding: 1.8rem;
            border: 2px solid var(--adv-border, #1E3A66);
            margin-bottom: 1.5rem;
        }
        .trans-quote {
            font-size: 1.8rem;
            font-weight: 900;
            color: white;
            margin-bottom: 0.8rem;
        }
        .trans-quote span.highlight {
            color: var(--adv-border-focus, #93C5FD);
            text-decoration: underline;
        }
        .trans-explanation {
            font-size: 1.1rem;
            color: #cbd5e1;
            line-height: 1.5;
        }

        /* Tab 3: Dialog-Detektiven */
        .detektiv-container {
            background: var(--adv-surface, #0A192F);
            border-radius: 20px;
            padding: 2rem;
            border: 2px solid var(--adv-border, #1E3A66);
            max-width: 850px;
            margin: 0 auto;
        }
        .detektiv-card {
            background: var(--adv-surface-input, #050E1A);
            border-radius: 16px;
            padding: 2rem;
            border: 1px solid var(--adv-border, #1E3A66);
            margin-bottom: 1.5rem;
        }
        .detektiv-context-tag {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(59, 130, 246, 0.15);
            border: 1px solid var(--adv-border, #1E3A66);
            color: var(--adv-border-focus, #93C5FD);
            padding: 0.35rem 0.9rem;
            border-radius: 10px;
            font-size: 0.85rem;
            font-weight: 800;
            margin-bottom: 1.2rem;
            text-transform: uppercase;
        }
        .detektiv-prompt-text {
            font-size: 1.25rem;
            color: #f8fafc;
            line-height: 1.6;
            margin-bottom: 1.8rem;
            font-weight: 600;
        }
        .detektiv-sentence-quote {
            font-size: 1.45rem;
            font-weight: 800;
            color: white;
            background: var(--adv-surface, #0A192F);
            padding: 1.2rem;
            border-radius: 14px;
            border-left: 5px solid var(--adv-primary, #3B82F6);
            margin-bottom: 2rem;
            text-align: center;
        }
        .detektiv-options-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .detektiv-opt-btn {
            background: var(--adv-surface, #0A192F);
            color: #f8fafc;
            border: 2px solid var(--adv-border, #1E3A66);
            padding: 1.1rem 1.4rem;
            border-radius: 14px;
            font-size: 1.15rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s;
            text-align: center;
        }
        .detektiv-opt-btn:hover {
            border-color: var(--adv-primary, #3B82F6);
            background: var(--adv-surface-hover, #112240);
            transform: translateY(-2px);
        }
        .detektiv-opt-btn.correct {
            background: rgba(34, 197, 94, 0.25) !important;
            border-color: #22c55e !important;
            color: #4ade80 !important;
        }
        .detektiv-opt-btn.wrong {
            background: rgba(239, 68, 68, 0.25) !important;
            border-color: #ef4444 !important;
            color: #fca5a5 !important;
        }
        .detektiv-feedback-box {
            border-radius: 14px;
            padding: 1.4rem;
            margin-top: 1.5rem;
            line-height: 1.6;
            font-size: 1.05rem;
            display: none;
            animation: fadeIn 0.3s ease;
        }
        .detektiv-feedback-box.show { display: block; }
        .detektiv-feedback-box.correct {
            background: rgba(34, 197, 94, 0.12);
            border: 2px solid #22c55e;
            color: #86efac;
        }
        .detektiv-feedback-box.wrong {
            background: rgba(239, 68, 68, 0.12);
            border: 2px solid #ef4444;
            color: #fca5a5;
        }

        /* Tab 4: Sætningsbyggeren */
        .builder-container {
            max-width: 950px;
            margin: 0 auto;
        }
        .builder-card {
            background: var(--adv-surface, #0A192F);
            border-radius: 20px;
            padding: 2.2rem;
            border: 2px solid var(--adv-border, #1E3A66);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        .builder-step-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(59, 130, 246, 0.2);
            border: 1px solid var(--adv-border-focus, #93C5FD);
            color: var(--adv-border-focus, #93C5FD);
            padding: 0.4rem 1rem;
            border-radius: 12px;
            font-weight: 800;
            font-size: 0.85rem;
            text-transform: uppercase;
            margin-bottom: 1.2rem;
        }

        /* Grammar Architecture Diagram */
        .flow-container {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 0.8rem;
            margin-bottom: 2rem;
        }
        @media (max-width: 750px) {
            .flow-container { grid-template-columns: 1fr 1fr; }
        }
        .flow-step {
            background: var(--adv-surface-input, #050E1A);
            border-radius: 12px;
            padding: 0.9rem;
            text-align: center;
            border: 2px solid var(--adv-border, #1E3A66);
        }
        .flow-step.flow-subjekt { border-color: #22c55e; }
        .flow-step.flow-verbum { border-color: #ef4444; }
        .flow-step.flow-smaaord { border-color: var(--adv-primary, #3B82F6); }
        .flow-step.flow-rest { border-color: #0ea5e9; }
        .flow-step-num { font-size: 0.75rem; font-weight: 800; margin-bottom: 0.2rem; }
        .flow-step.flow-subjekt .flow-step-num { color: #86efac; }
        .flow-step.flow-verbum .flow-step-num { color: #fca5a5; }
        .flow-step.flow-smaaord .flow-step-num { color: var(--adv-border-focus, #93C5FD); }
        .flow-step.flow-rest .flow-step-num { color: #7dd3fc; }
        .flow-step-title { font-size: 0.95rem; font-weight: 800; color: white; }

        /* Step 1 Target Sentence Display with Dashed Blank */
        .sb-sentence-display {
            font-size: 1.45rem;
            font-weight: 800;
            color: white;
            background: var(--adv-surface-input, #050E1A);
            padding: 1.4rem;
            border-radius: 16px;
            border: 2px solid var(--adv-border, #1E3A66);
            text-align: center;
            margin-bottom: 1.8rem;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-wrap: wrap;
            gap: 0.6rem;
        }
        .sb-blank-slot {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 110px;
            padding: 0.2rem 1rem;
            border: 2.5px dashed var(--adv-primary, #3B82F6);
            background: rgba(59, 130, 246, 0.15);
            border-radius: 10px;
            color: var(--adv-border-focus, #93C5FD);
            font-weight: 900;
            letter-spacing: 2px;
            box-shadow: 0 0 15px var(--adv-glow, rgba(59, 130, 246, 0.3));
            transition: all 0.3s;
        }
        .sb-blank-slot.filled {
            border: 2px solid #22c55e;
            background: rgba(34, 197, 94, 0.22);
            color: #4ade80;
            letter-spacing: normal;
        }

        /* Puzzle Slots Grid */
        .sb-puzzle-slots {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 1rem;
            margin-bottom: 1.8rem;
        }
        @media (max-width: 750px) {
            .sb-puzzle-slots { grid-template-columns: 1fr 1fr; }
        }
        .sb-puzzle-slot {
            background: var(--adv-surface, #0A192F);
            border: 2px dashed rgba(255, 255, 255, 0.2);
            border-radius: 14px;
            padding: 1.2rem 0.8rem;
            min-height: 95px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            transition: all 0.2s;
            position: relative;
            cursor: pointer;
        }
        .sb-puzzle-slot.slot-smaaord {
            border: 2.5px dashed var(--adv-primary, #3B82F6);
            background: rgba(59, 130, 246, 0.08);
            box-shadow: inset 0 0 15px var(--adv-glow, rgba(59, 130, 246, 0.2));
        }
        .sb-puzzle-slot.filled.slot-subjekt {
            border-style: solid;
            border-color: #22c55e !important;
            background: rgba(34, 197, 94, 0.15) !important;
            color: #86efac !important;
        }
        .sb-puzzle-slot.filled.slot-verbum {
            border-style: solid;
            border-color: #ef4444 !important;
            background: rgba(239, 68, 68, 0.15) !important;
            color: #fca5a5 !important;
        }
        .sb-puzzle-slot.filled.slot-smaaord {
            border-style: solid;
            border-color: var(--adv-primary, #3B82F6) !important;
            background: rgba(59, 130, 246, 0.25) !important;
            color: #BAE6FD !important;
        }
        .sb-puzzle-slot.filled.slot-rest {
            border-style: solid;
            border-color: #0ea5e9 !important;
            background: rgba(14, 165, 233, 0.15) !important;
            color: #7dd3fc !important;
        }
        .slot-badge-callout {
            position: absolute;
            top: -12px;
            font-size: 0.72rem;
            font-weight: 800;
            padding: 0.15rem 0.6rem;
            border-radius: 10px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.4);
            white-space: nowrap;
        }
        .callout-subjekt { background: #22c55e; color: #022c22; }
        .callout-verbum { background: #ef4444; color: white; }
        .callout-smaaord { background: var(--adv-primary, #3B82F6); color: white; }
        .callout-rest { background: #0ea5e9; color: white; }

        .sb-puzzle-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 0.8rem;
            justify-content: center;
            margin-bottom: 1.8rem;
        }
        .sb-puzzle-chip {
            background: var(--adv-surface, #0A192F);
            color: white;
            border: 2px solid var(--adv-border, #1E3A66);
            padding: 0.9rem 1.6rem;
            border-radius: 14px;
            font-size: 1.15rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }
        .sb-puzzle-chip:hover {
            background: var(--adv-surface-hover, #112240);
            border-color: var(--adv-primary, #3B82F6);
            transform: translateY(-2px);
        }
        .sb-puzzle-chip.used {
            opacity: 0.25;
            pointer-events: none;
        }

        /* Tab 5: Kontekst-testen */
        .kontekst-container {
            max-width: 850px;
            margin: 0 auto;
        }
        .progress-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
            font-weight: 800;
            color: #cbd5e1;
        }
        .progress-bar-wrap {
            height: 10px;
            background: var(--adv-surface-input, #050E1A);
            border: 1px solid var(--adv-border, #1E3A66);
            border-radius: 10px;
            overflow: hidden;
            margin-bottom: 2rem;
        }
        .progress-bar-fill {
            height: 100%;
            background: var(--adv-primary, #3B82F6);
            transition: width 0.3s ease;
        }
        .action-btn-primary {
            background: var(--adv-primary, #3B82F6);
            color: white;
            border: 1.5px solid var(--adv-border-focus, #93C5FD);
            padding: 0.85rem 1.8rem;
            border-radius: 12px;
            font-size: 1.05rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }
        .action-btn-primary:hover {
            background: var(--adv-primary-hover, #1D4ED8);
            box-shadow: 0 4px 15px var(--adv-glow, rgba(59, 130, 246, 0.4));
            transform: translateY(-2px);
        }

        /* Specialized Training Tabs */
        .special-tab-container {
            max-width: 920px;
            margin: 0 auto;
        }
        .special-intro-box {
            text-align: center;
            margin-bottom: 2rem;
        }
        .special-intro-box h2 {
            font-size: 2.2rem;
            color: #FFFFFF;
            margin-bottom: 0.5rem;
            font-weight: 900;
        }
        .special-intro-box p {
            color: #cbd5e1;
            font-size: 1.05rem;
            max-width: 750px;
            margin: 0 auto;
            line-height: 1.6;
        }
        .special-rule-cards-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 1.2rem;
            margin-bottom: 2.2rem;
        }
        .special-rule-card {
            background: var(--adv-surface, #0A192F);
            border-radius: 18px;
            padding: 1.3rem 1.4rem;
            border: 2px solid var(--adv-border, #1E3A66);
            transition: all 0.25s ease;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
        }
        .special-rule-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px var(--adv-glow, rgba(59, 130, 246, 0.25));
            border-color: var(--adv-primary, #3B82F6);
        }
        .special-rule-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .special-rule-word {
            font-size: 1.4rem;
            font-weight: 900;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .special-rule-role {
            font-size: 0.72rem;
            font-weight: 800;
            padding: 0.25rem 0.65rem;
            border-radius: 6px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }
        .special-rule-desc {
            font-size: 0.95rem;
            color: #cbd5e1;
            line-height: 1.45;
        }
        .special-rule-example {
            background: var(--adv-surface-input, #050E1A);
            border: 1px solid var(--adv-border, #1E3A66);
            border-radius: 10px;
            padding: 0.65rem 0.9rem;
            font-size: 0.95rem;
            color: #f8fafc;
            font-style: italic;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            margin-top: 0.2rem;
        }
        .rule-speak-btn {
            background: var(--adv-surface, #0A192F);
            color: white;
            border: 1px solid var(--adv-border, #1E3A66);
            width: 32px;
            height: 32px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 0.9rem;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            transition: all 0.2s;
        }
        .rule-speak-btn:hover {
            background: var(--adv-primary, #3B82F6);
            transform: scale(1.1);
        }

        .exercise-dialog-quote {
            font-size: 1.45rem;
            color: white;
            line-height: 1.8;
            margin-bottom: 2rem;
            background: var(--adv-surface-input, #050E1A);
            padding: 1.5rem;
            border-radius: 14px;
            border-left: 5px solid var(--adv-primary, #3B82F6);
            border-top: 1px solid var(--adv-border, #1E3A66);
            border-right: 1px solid var(--adv-border, #1E3A66);
            border-bottom: 1px solid var(--adv-border, #1E3A66);
        }

        .score-celebration-card {
            background: var(--adv-surface, #0A192F);
            border: 2px solid var(--adv-border, #1E3A66);
            border-radius: 20px;
            padding: 2.5rem;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }

        .vaerksted-hero-header {
            text-align: center;
            margin-bottom: 2rem;
        }
        .vaerksted-hero-title {
            font-size: 2.2rem;
            color: #FFFFFF;
            margin: 0 0 0.5rem 0;
            line-height: 1.2;
        }
        .vaerksted-hero-desc {
            color: #cbd5e1;
            font-size: 1.1rem;
            max-width: 750px;
            margin: 0 auto;
            line-height: 1.55;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Mobil-optimering: Aha-værkstedet & hele Småord-fladen */
        @media (max-width: 780px) {
            .adverbier-smaaord-view {
                padding: 0.2rem 0.15rem 4.5rem;
            }
            .adv-localhost-toggle-bar {
                display: none;
            }
            .smaaord-hero {
                margin-bottom: 0.75rem;
            }
            .smaaord-hero-tag {
                font-size: 0.7rem;
                padding: 0.24rem 0.7rem;
                margin-bottom: 0.4rem;
            }
            .smaaord-hero h1 {
                font-size: 1.35rem;
                line-height: 1.18;
                margin-bottom: 0.35rem;
            }
            .smaaord-hero p {
                font-size: 0.86rem;
                line-height: 1.4;
                margin-bottom: 0.7rem;
            }
            .golden-rule-banner {
                flex-direction: row;
                text-align: left;
                align-items: flex-start;
                padding: 0.65rem 0.8rem;
                gap: 0.6rem;
                margin-bottom: 0.85rem;
                border-radius: 12px;
            }
            .rule-icon {
                font-size: 1.35rem;
                margin-top: 0.1rem;
            }
            .rule-content h4 {
                font-size: 0.9rem;
                margin-bottom: 0.2rem;
            }
            .rule-content p {
                font-size: 0.8rem;
                line-height: 1.35;
            }
            .adverbier-smaaord-view .adv-tabs-nav {
                display: flex;
                flex-wrap: nowrap;
                justify-content: flex-start;
                overflow-x: auto;
                -webkit-overflow-scrolling: touch;
                scrollbar-width: none;
                padding: 0.35rem !important;
                gap: 0.35rem !important;
                margin-bottom: 0.95rem;
                border-radius: 12px !important;
            }
            .adverbier-smaaord-view .adv-tabs-nav::-webkit-scrollbar {
                display: none;
            }
            .adverbier-smaaord-view .adv-tab-btn {
                flex: 0 0 auto;
                justify-content: center !important;
                text-align: center;
                white-space: nowrap;
                padding: 0.45rem 0.72rem !important;
                font-size: 0.78rem !important;
                line-height: 1.2;
                border-radius: 9px !important;
            }
            .vaerksted-hero-header {
                margin-bottom: 0.8rem;
            }
            .vaerksted-hero-title {
                font-size: 1.22rem;
                margin-bottom: 0.3rem;
            }
            .vaerksted-hero-desc {
                font-size: 0.85rem;
                line-height: 1.4;
            }
            [data-theme="vinroed-praecision"] .vaerksted-subtabs,
            .vaerksted-subtabs {
                display: grid !important;
                grid-template-columns: 1fr 1fr;
                padding: 4px !important;
                gap: 4px !important;
                margin-bottom: 0.85rem !important;
            }
            [data-theme="vinroed-praecision"] .vaerksted-subtab-btn,
            .vaerksted-subtab-btn {
                width: 100% !important;
                text-align: center !important;
                padding: 0.5rem 0.4rem !important;
                font-size: 0.78rem !important;
                line-height: 1.25;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .radar-card {
                padding: 0.75rem;
                border-radius: 14px;
                gap: 0.75rem;
                margin-bottom: 0.95rem;
            }
            .radar-top-controls {
                gap: 0.55rem;
                padding-bottom: 0.65rem;
            }
            .radar-title-group h3 {
                font-size: 1.02rem;
                margin-bottom: 0.15rem;
            }
            .radar-title-group p {
                font-size: 0.8rem;
            }
            .radar-pills-row {
                display: grid;
                grid-template-columns: repeat(5, minmax(0, 1fr));
                width: 100%;
                gap: 0.3rem;
            }
            .radar-pill-btn {
                padding: 0.38rem 0.2rem;
                font-size: 0.8rem;
                text-align: center;
                border-radius: 9px;
                white-space: nowrap;
            }
            .radar-stage-box {
                padding: 0.35rem;
                border-radius: 12px;
                touch-action: pan-x pan-y pinch-zoom;
            }
            .radar-svg-canvas {
                display: block;
                width: 100%;
                height: auto;
            }
            .radar-dialogue-box {
                padding: 0.7rem 0.8rem;
                gap: 0.55rem;
            }
            .radar-quote-text {
                font-size: 0.98rem;
                line-height: 1.35;
            }
            .radar-listen-btn {
                width: 100%;
                justify-content: center;
                padding: 0.45rem 0.75rem;
                font-size: 0.82rem;
            }
            .radar-meta-grid {
                grid-template-columns: 1fr 1fr;
                gap: 0.6rem;
                font-size: 0.82rem;
                padding-top: 0.6rem;
            }
            .radar-meta-item strong {
                font-size: 0.7rem;
                margin-bottom: 0.12rem;
            }
            .matrix-table-wrap {
                padding: 0.75rem;
                border-radius: 14px;
                overflow-x: visible;
                margin-bottom: 1rem;
            }
            .matrix-table thead {
                display: none;
            }
            .matrix-table,
            .matrix-table tbody,
            .matrix-table tr,
            .matrix-table td {
                display: block;
                width: 100%;
            }
            .matrix-table tr.matrix-row {
                background: rgba(15, 23, 42, 0.78);
                border: 1.5px solid rgba(148, 163, 184, 0.22);
                border-radius: 12px;
                padding: 0.7rem 0.8rem;
                margin-bottom: 0.6rem;
            }
            .matrix-table tr.matrix-row:last-child {
                margin-bottom: 0;
            }
            .matrix-table tr.matrix-row.radar-active-row {
                border-color: var(--adv-border-focus, #93C5FD);
                border-left: 4px solid var(--adv-border-focus, #93C5FD);
            }
            .matrix-table td {
                border-bottom: none;
                padding: 0.22rem 0;
                font-size: 0.84rem;
                line-height: 1.35;
            }
            .matrix-table td.matrix-word-cell {
                padding: 0 0 0.4rem 0;
                margin-bottom: 0.35rem;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                display: flex;
                align-items: center;
                justify-content: space-between;
            }
            .matrix-word-badge {
                font-size: 0.95rem;
                padding: 0.2rem 0.65rem;
            }
            .matrix-table td[data-label]::before {
                content: attr(data-label);
                display: block;
                font-size: 0.66rem;
                font-weight: 800;
                text-transform: uppercase;
                letter-spacing: 0.04em;
                color: #93c5fd;
                margin-bottom: 0.08rem;
            }
            .transformer-card {
                padding: 0.85rem;
                border-radius: 14px;
            }
            .transformer-base {
                font-size: 0.9rem;
                margin-bottom: 0.85rem;
                line-height: 1.35;
            }
            .transformer-buttons-grid {
                display: grid;
                grid-template-columns: repeat(5, minmax(0, 1fr));
                gap: 0.3rem;
                margin-bottom: 0.9rem;
            }
            .trans-opt-btn {
                padding: 0.42rem 0.2rem;
                font-size: 0.84rem;
                border-radius: 9px;
            }
            .trans-display-box {
                padding: 0.85rem;
                border-radius: 12px;
                margin-bottom: 0.85rem;
            }
            .trans-quote {
                font-size: 1.1rem;
                line-height: 1.35;
            }
            .trans-explanation {
                font-size: 0.86rem;
            }
            .detektiv-container,
            .builder-card {
                padding: 0.9rem;
                border-radius: 14px;
            }
            .detektiv-card {
                padding: 0.9rem;
            }
            .detektiv-sentence-quote,
            .sb-sentence-display {
                font-size: 1.1rem;
                padding: 0.85rem;
            }
            .special-intro-box h2 {
                font-size: 1.35rem;
            }
            .special-intro-box p {
                font-size: 0.88rem;
            }
            .adverbier-smaaord-view .action-btn-primary {
                width: 100%;
                justify-content: center;
                padding: 0.75rem 1rem;
                font-size: 0.92rem;
            }
        }
    `,F.appendChild(fe);const re=document.createElement("div");re.className="smaaord-hero",re.innerHTML=`
        <div class="smaaord-hero-tag">
            ${N(q("top100_adv_f5_badge"))}
        </div>
        <h1>${N(q("adv_f5_hero_title"))}</h1>
        <p>${N(q("adv_f5_hero_desc"))}</p>
    `,F.appendChild(re);const te=document.createElement("div");te.className="golden-rule-banner",te.innerHTML=`
        <div class="rule-icon">${v("thought","",{size:28})}</div>
        <div class="rule-content">
            <h4>${N(q("adv_rule_title"))}</h4>
            <p>${N(q("adv_f5_rule_modal"))}</p>
        </div>
    `,F.appendChild(te);const I=document.createElement("div");I.className="adv-tabs-nav";const Ce=[{id:"vrimmel",label:"1. Frokoststuen (vrimlebilledet)",icon:v("image","",{size:16})},{id:"vaerksted",label:'2. Aha-værkstedet ("Hvem ved hvad?")',icon:v("thought","",{size:16})},{id:"detektiv",label:"3. Dialog-detektiven (10 gåder)",icon:v("search","",{size:16})},{id:"builder",label:"4. Sætningsbyggeren og puslespillet",icon:v("bricks","",{size:16})},{id:"kontekst",label:"5. Kontekst-testen (14 opgaver)",icon:v("target","",{size:16})},{id:"hellere",label:"6. Heller, hellere, helst",icon:v("balance","",{size:16})},{id:"boosters",label:"7. Forstærkere (sgu, mon ikke, skam...)",icon:v("zap","",{size:16})}];let he="vrimmel";Ce.forEach(t=>{const e=document.createElement("button");e.className=`adv-tab-btn ${he===t.id?"active":""}`,e.id=`tab-btn-${t.id}`,e.innerHTML=`${t.icon} <span>${N(t.label)}</span>`,e.onclick=()=>xe(t.id),I.appendChild(e)}),F.appendChild(I);const _=document.createElement("div");_.className="tab-content-area",F.appendChild(_);function xe(t){he=t;const e=ve();history.pushState(null,"","#/"+e+"/adverbier_smaaord/"+t),I.querySelectorAll(".adv-tab-btn").forEach(o=>o.classList.remove("active"));const r=I.querySelector(`#tab-btn-${t}`);r&&(r.classList.add("active"),requestAnimationFrame(()=>{r.isConnected&&r.scrollIntoView({behavior:"auto",inline:"center",block:"nearest"})})),_.innerHTML="",t==="vrimmel"?we(_):t==="vaerksted"?ae(_):t==="detektiv"?se(_):t==="builder"?W(_):t==="kontekst"?de(_):t==="hellere"?je(_):t==="boosters"&&ze(_)}let G="alle",D=!0,C=null;function we(t){t.innerHTML="",C||(C=A[0]);const e=document.createElement("div");e.className="vrimmel-layout";const r=document.createElement("div");r.className="vrimmel-stage-card";const o=document.createElement("div");o.className="vrimmel-controls-bar";const n=document.createElement("div");n.className="vrimmel-filters",[{id:"alle",label:"Alle (18)"},{id:"magiske",label:"De 5 magiske ⭐"},{id:"stemning",label:"Høflighed & opmuntring"},{id:"talesprog",label:"Talesprog & emphase"},{id:"valg",label:"Enighed & præference"}].forEach(d=>{const S=document.createElement("button");S.className=`filter-btn ${G===d.id?"active":""}`,S.textContent=d.label,S.onclick=()=>{G=d.id,we(t)},n.appendChild(S)});const l=document.createElement("button");l.className=`hotspot-toggle-btn ${D?"active":""}`,l.innerHTML=`<span>Pegefelter: ${D?"TIL":"FRA"}</span>`,l.onclick=()=>{D=!D,l.className=`hotspot-toggle-btn ${D?"active":""}`,l.innerHTML=`<span>Pegefelter: ${D?"TIL":"FRA"}</span>`,a.querySelectorAll(".hotspot-pin").forEach(d=>{d.style.display=D?"flex":"none"})},o.appendChild(n),o.appendChild(l),r.appendChild(o);const a=document.createElement("div");a.className="vrimmel-stage";const i=document.createElement("img");i.src="assets/adverbier_smaaord_vrimmel.jpg",i.alt="Samtaler og småord i frokoststuen",i.className="vrimmel-img",a.appendChild(i),A.filter(d=>G==="alle"?!0:d.category===G).forEach((d,S)=>{const y=document.createElement("div");y.className=`hotspot-pin ${C&&C.id===d.id?"active":""}`,y.style.left=`${d.x}%`,y.style.top=`${d.y}%`,y.style.display=D?"flex":"none",y.dataset.id=d.id,y.innerHTML=`
                <span>${S+1}</span>
                <span class="hotspot-label">${d.word}</span>
            `,y.onclick=L=>{L.stopPropagation(),p(d,!0),u(d.sentence||d.word)},a.appendChild(y)}),r.appendChild(a),e.appendChild(r);const g=document.createElement("div");g.className="vrimmel-inspector is-streamlined",g.id="smaaord-inspector-box",e.appendChild(g),t.appendChild(e);function p(d,S=!1){C=d,a.querySelectorAll(".hotspot-pin").forEach(M=>{M.classList.toggle("active",M.dataset.id===d.id)});const y=Te(d),L=ve(),ce=A.findIndex(M=>M.id===d.id),$e=(ce-1+A.length)%A.length,Ee=(ce+1)%A.length,ge=A[$e],me=A[Ee];g.className="vrimmel-inspector is-streamlined";const Le=L==="da"?d.translations?.en?.word||y.word||"translation":d.translations?.[L]?.word||y.word||d.translations?.en?.word||"",Me=L==="da"?"Engelsk støtte:":`${L.toUpperCase()}:`;let pe="",Y="";const be=(d.sceneDesc||"").match(/^(.*?):\s*"(.*)"\s*$/);be?(pe=be[1].trim(),Y=be[2].trim()):(pe=d.sceneDesc||"I frokoststuen",Y=d.sentence||d.contextSentence||"");const qe=new RegExp(`\\b(${d.word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")})\\b`,"gi");let ue=Y.replace(qe,"<mark>$1</mark>");if(!ue.includes("<mark>")){const M=new RegExp(`(${d.word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")})`,"gi");ue=Y.replace(M,"<mark>$1</mark>")}const Ae={magiske:{icon:"zap",class:"magiske"},stemning:{icon:"handshake",class:"stemning"},talesprog:{icon:"thought",class:"talesprog"},valg:{icon:"scale",class:"valg"}}[d.category]||{icon:"tag",class:"magiske"},De=d.ruleHint||d.meaning||"",Ne=ke(De,`smaa_r_${ce+1}`);g.innerHTML=`
                <div class="streamlined-header-row">
                    <div class="streamlined-hero-left">
                        <h2 class="streamlined-word-title">${d.word}</h2>
                        <button class="streamlined-audio-btn" id="streamlined-word-audio" title="Hør udtale">
                            ${v("volume","",{size:18})}
                        </button>
                        <span class="streamlined-scale-chip ${Ae.class}">
                            ${v(Ae.icon,"",{size:14})} ${d.meaning}
                        </span>
                    </div>
                    <div class="streamlined-trans-pill">
                        ${Me} <strong>${Le}</strong>
                    </div>
                </div>

                <div class="streamlined-speech-box">
                    <div class="streamlined-scene-context">
                        ${v("user","",{size:14})} ${pe}:
                    </div>
                    <div class="streamlined-quote-row">
                        <p class="streamlined-quote-text">
                            "${ue}"
                        </p>
                        <button class="streamlined-speak-btn" id="streamlined-speech-audio" title="Hør replik">
                            ${v("volume","",{size:15})} <span>Hør replik</span>
                        </button>
                    </div>
                </div>

                <div class="streamlined-footer-row">
                    <div class="streamlined-rule-hint">
                        ${v("lightbulb","",{size:16})}
                        <span><strong>Hvornår bruger vi det?</strong> ${De}${Ne}</span>
                    </div>
                    <div class="streamlined-nav-btns">
                        <button class="streamlined-nav-btn" id="streamlined-btn-prev">← Forrige (${$e+1})</button>
                        <button class="streamlined-nav-btn next-primary" id="streamlined-btn-next">Næste (${Ee+1}) →</button>
                    </div>
                </div>
            `,g.querySelector("#streamlined-word-audio").onclick=()=>u(d.word),g.querySelector("#streamlined-speech-audio").onclick=()=>u(Y),g.querySelector("#streamlined-btn-prev").onclick=()=>{p(ge,!0),u(ge.sentence||ge.word)},g.querySelector("#streamlined-btn-next").onclick=()=>{p(me,!0),u(me.sentence||me.word)},S&&g.scrollIntoView({behavior:"smooth",block:"nearest"})}p(C,!1)}let R="matrix",j="jo",b="jo";const P={jo:{word:"jo",name:"Fælles viden & selvfølge",badge:"Fælles viden (100% sikkerhed)",sentence:"Vi har jo fri i morgen, for det er helligdag!",speakerRole:"Ved det (100% sikker)",listenerRole:"Forventes at vide det i forvejen",source:"Fælles viden / erfaring",color:"#10B981",pillBg:"rgba(16, 185, 129, 0.22)",pillGlow:"rgba(16, 185, 129, 0.45)",x:450,y:102,desc:'Taleren appellerer til en viden, som begge parter i virkeligheden allerede kender ("vi er enige – kig på kalenderen").',radarHint:"Fælles viden & 100% vished (begge parter ved det)",arrowSummary:"Fælles viden forbinder taler & lytter"},da:{word:"da",name:"Selvfølgelighed & opmuntring",badge:"Opmuntring (fjerner tvivl)",sentence:"Du må da gerne smage et stykke kage!",speakerRole:"100% sikker (selvfølge)",listenerRole:"Tøver / tvivler / genert",source:"Selvindlysende / opmuntring",color:"#06B6D4",pillBg:"rgba(6, 182, 212, 0.22)",pillGlow:"rgba(6, 182, 212, 0.45)",x:285,y:102,desc:'Lytteren tøver eller er usikker. Taleren har 100% overskud og skubber tvivlen væk: "Selvfølgelig må/kan du!"',radarHint:"Taler har 100% vished (skubber lytterens tøven væk)",arrowSummary:"Kraftig pil fra taler bryder lytterens tøve-sky"},nok:{word:"nok",name:"Eget logisk gæt & trøst",badge:"Eget logisk gæt (~75%)",sentence:"Der er mange skyer, så det regner nok snart.",speakerRole:"Eget logisk gæt (~70-80%)",listenerRole:"Ved det ikke",source:"Egne observationer / trøst",color:"#3B82F6",pillBg:"rgba(59, 130, 246, 0.22)",pillGlow:"rgba(59, 130, 246, 0.45)",x:340,y:200,desc:"Taleren har gjort en observation (f.eks. kigget på vejret eller skærmen) og drager en personlig, beroligende konklusion.",radarHint:"Talerens eget logiske gæt baseret på observation",arrowSummary:"Observation ➔ taler ➔ blød bølgepil til lytter"},vel:{word:"vel",name:"Appel om bekræftelse",badge:'Appel om bekræftelse ("Ikke sandt?")',sentence:"Av, du slog foden! Det gør vel ondt?",speakerRole:"Formoder det (spørgende)",listenerRole:"Ved det bedst (ejer facit)",source:"Appel om bekræftelse",color:"#A855F7",pillBg:"rgba(168, 85, 247, 0.22)",pillGlow:"rgba(168, 85, 247, 0.45)",x:555,y:208,desc:'Taleren regner situationen ud, men anerkender, at lytteren er den sande autoritet og skal bekræfte: "Det er rigtigt, ikke?"',radarHint:"Lytteren ejer facit / taler appellerer til bekræftelse",arrowSummary:"Spørgepil til lytter, stor bekræftelsespil retur"},vist:{word:"vist",name:"Ekstern kilde / forbehold",badge:"Eksternt rygte (forbehold)",sentence:"Jeg hørte i radioen, at toget vist er aflyst.",speakerRole:"Har hørt det (fralægger sig ansvar)",listenerRole:"Ved det ikke",source:"Ekstern kilde / rygte",color:"#F59E0B",pillBg:"rgba(245, 158, 11, 0.22)",pillGlow:"rgba(245, 158, 11, 0.45)",x:365,y:294,desc:"Taleren har oplysningen udefra (radio, opslag, rygtebørs) og lægger ikke hovedet på blokken for sandhedsværdien.",radarHint:"Ekstern kilde / rygte (taler fralægger sig ansvaret)",arrowSummary:"Stiplet pil fra ekstern kilde ➔ taler ➔ lytter"}},ye={jo:{word:"jo",sentence:"Toget kommer jo klokken 14:00.",highlightPart:"jo",effect:"Fælles viden",desc:"Det ved vi begge to i forvejen! Kig på køreplanen eller huskesedlen. Vi er 100% enige."},da:{word:"da",sentence:"Toget kommer da klokken 14:00.",highlightPart:"da",effect:"Selvfølgelighed & fjerner tvivl",desc:"Hvorfor er du i tvivl? Selvfølgelig gør det det! Det er helt oplagt."},nok:{word:"nok",sentence:"Toget kommer nok klokken 14:00.",highlightPart:"nok",effect:"Eget logisk gæt & beroligelse",desc:"Det er mit eget gæt baseret på skærmen, men der kan være forsinkelser. Det skal nok gå."},vel:{word:"vel",sentence:"Toget kommer vel klokken 14:00?",highlightPart:"vel",effect:"Appel om bekræftelse",desc:'Det tror jeg, men jeg vil gerne have, at du bekræfter det: "Det er rigtigt, ikke sandt?"'},vist:{word:"vist",sentence:"Toget kommer vist klokken 14:00.",highlightPart:"vist",effect:"Ekstern kilde / rygte",desc:"Det sagde højttaleren for lidt siden, men jeg hørte det ikke helt klart udefra."}};function ae(t){t.innerHTML="";const e=document.createElement("div");e.className="vaerksted-container",e.innerHTML=`
            <div class="vaerksted-hero-header">
                <h2 class="vaerksted-hero-title">Aha-værkstedet: "Hvem ved hvad?"</h2>
                <p class="vaerksted-hero-desc">
                    Få det fulde overblik over de 5 magiske småord, og se hvordan en enkelt stavelse forvandler en sætnings sociale betydning.
                    ${s("smaa_vk_intro")}
                </p>
            </div>

            <div class="vaerksted-subtabs">
                <button class="vaerksted-subtab-btn ${R==="matrix"?"active":""}" id="v-subtab-matrix">
                    1. Videns-radaren & matricen
                </button>
                <button class="vaerksted-subtab-btn ${R==="transformer"?"active":""}" id="v-subtab-trans">
                    2. Sætnings-transformeren
                </button>
            </div>

            <div id="vaerksted-slot"></div>
        `;const r=e.querySelector("#vaerksted-slot");e.querySelector("#v-subtab-matrix").onclick=()=>{R="matrix",ae(t)},e.querySelector("#v-subtab-trans").onclick=()=>{R="transformer",ae(t)},R==="matrix"?_e(r):Fe(r),t.appendChild(e)}function _e(t){t.innerHTML="";const e=P[b]||P.jo;let r="";b==="jo"?r=`
                <line x1="105" y1="175" x2="415" y2="104" stroke="#10B981" stroke-width="3.5" stroke-dasharray="5,5" marker-end="url(#radar-arrow-jo)" />
                <line x1="795" y1="175" x2="485" y2="104" stroke="#10B981" stroke-width="3.5" stroke-dasharray="5,5" marker-end="url(#radar-arrow-jo)" />
                <text x="450" y="62" text-anchor="middle" fill="#10B981" font-size="12" font-weight="800">🤝 Begge parter ved det (fælles viden)</text>
            `:b==="da"?r=`
                <line x1="105" y1="175" x2="252" y2="112" stroke="#06B6D4" stroke-width="4" marker-end="url(#radar-arrow-da)" />
                <path d="M 318 112 Q 430 155 550 135" fill="none" stroke="#06B6D4" stroke-width="4.5" marker-end="url(#radar-arrow-da)" />
                <text x="605" y="122" text-anchor="middle" fill="#06B6D4" font-size="11" font-weight="bold">➡️ Opmuntrer / fjerner lytterens tøven</text>
            `:b==="nok"?r=`
                <path d="M 105 175 Q 195 232 308 208" fill="none" stroke="#3B82F6" stroke-width="3.5" marker-end="url(#radar-arrow-nok)" />
                <path d="M 374 200 Q 422 184 470 200" fill="none" stroke="#3B82F6" stroke-width="3.5" stroke-dasharray="4,4" marker-end="url(#radar-arrow-nok)" />
                <text x="452" y="170" text-anchor="middle" fill="#60A5FA" font-size="11" font-weight="bold">Talerens personlige gæt (~75%)</text>
            `:b==="vel"?r=`
                <path d="M 105 175 Q 315 128 520 202" fill="none" stroke="#C084FC" stroke-width="2.5" stroke-dasharray="4,4" marker-end="url(#radar-arrow-vel)" />
                <path d="M 795 175 Q 700 128 590 198" fill="none" stroke="#A855F7" stroke-width="5" marker-end="url(#radar-arrow-vel)" />
                <text x="682" y="138" text-anchor="middle" fill="#C084FC" font-size="11" font-weight="bold">⬅️ Lytteren ejer facit!</text>
            `:b==="vist"&&(r=`
                <line x1="240" y1="276" x2="328" y2="290" stroke="#F59E0B" stroke-width="3" stroke-dasharray="3,3" marker-end="url(#radar-arrow-vist)" />
                <path d="M 105 175 Q 205 245 332 284" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4,4" />
                <line x1="400" y1="294" x2="545" y2="294" stroke="#F59E0B" stroke-width="3" stroke-dasharray="4,4" marker-end="url(#radar-arrow-vist)" />
                <text x="505" y="314" text-anchor="middle" fill="#F59E0B" font-size="11" font-weight="bold">Stærkt forbehold: Har kun hørt det</text>
            `);const o=["jo","da","nok","vel","vist"].map(g=>{const p=P[g];return g===b?`
                    <g class="radar-node-circle" data-word="${p.word}" style="cursor: pointer;">
                        <circle class="radar-pulse-ring" cx="${p.x}" cy="${p.y}" r="38" fill="${p.color}" fill-opacity="0.25" stroke="${p.color}" stroke-width="2" />
                        <circle cx="${p.x}" cy="${p.y}" r="30" fill="${p.color}" stroke="#FFFFFF" stroke-width="3.5" />
                        <text x="${p.x}" y="${p.y+7}" text-anchor="middle" fill="#FFFFFF" font-weight="900" font-size="20">${p.word}</text>
                    </g>
                `:`
                    <g class="radar-node-circle" data-word="${p.word}" style="cursor: pointer;">
                        <circle cx="${p.x}" cy="${p.y}" r="22" fill="#0F172A" stroke="${p.color}" stroke-width="2" stroke-opacity="0.75" />
                        <text x="${p.x}" y="${p.y+5}" text-anchor="middle" fill="${p.color}" font-weight="800" font-size="15">${p.word}</text>
                    </g>
                `}).join(""),n=document.createElement("div");n.className="radar-subtab-container";const c=document.createElement("div");c.className="radar-card",c.style.setProperty("--dialogue-accent",e.color);const l=new RegExp(`\\b(${e.word})\\b`,"gi"),a=e.sentence.replace(l,"<mark>$1</mark>");c.innerHTML=`
            <div class="radar-top-controls">
                <div class="radar-title-group">
                    <h3>En videns-radar i et koordinatkort</h3>
                    <p>Hvem ejer viden, og hvor udspringer sikkerheden eller tvivlen?</p>
                </div>
                <div class="radar-pills-row">
                    ${["jo","da","nok","vel","vist"].map(g=>{const p=P[g];return`
                            <button class="radar-pill-btn ${g===b?"active":""}" 
                                    data-word="${g}"
                                    style="--pill-color: ${p.color}; --pill-bg: ${p.pillBg}; --pill-glow: ${p.pillGlow};">
                                ${g} ⭐
                            </button>
                        `}).join("")}
                </div>
            </div>

            <!-- SVG Vector Radar Area -->
            <div class="radar-stage-box">
                <svg viewBox="0 0 900 370" class="radar-svg-canvas" style="width: 100%; height: auto; max-width: 900px; display: block; margin: 0 auto; user-select: none;">
                    <defs>
                        <marker id="radar-arrow-jo" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
                            <path d="M0,0 L0,6 L7,3 z" fill="#10B981" />
                        </marker>
                        <marker id="radar-arrow-da" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
                            <path d="M0,0 L0,6 L7,3 z" fill="#06B6D4" />
                        </marker>
                        <marker id="radar-arrow-nok" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
                            <path d="M0,0 L0,6 L7,3 z" fill="#3B82F6" />
                        </marker>
                        <marker id="radar-arrow-vel" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
                            <path d="M0,0 L0,6 L7,3 z" fill="#A855F7" />
                        </marker>
                        <marker id="radar-arrow-vist" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
                            <path d="M0,0 L0,6 L7,3 z" fill="#F59E0B" />
                        </marker>
                    </defs>

                    <!-- Radar Grid Frame -->
                    <rect x="140" y="40" width="620" height="290" rx="20" fill="#071326" stroke="#1E3A66" stroke-width="2" />

                    <!-- Coordinates Lines -->
                    <line x1="450" y1="40" x2="450" y2="330" stroke="#1E3A66" stroke-width="2" stroke-dasharray="4,4" />
                    <line x1="140" y1="185" x2="760" y2="185" stroke="#1E3A66" stroke-width="2" stroke-dasharray="4,4" />

                    <!-- Axis Labels -->
                    <text x="154" y="60" fill="#10B981" font-size="11" font-weight="800" letter-spacing="0.05em">⬆️ 100% SIKKERHED</text>
                    <text x="154" y="318" fill="#EF4444" font-size="11" font-weight="800" letter-spacing="0.05em">⬇️ USIKKERHED / RYGTE</text>

                    <rect x="380" y="26" width="140" height="22" rx="11" fill="#071326" stroke="#1E3A66" stroke-width="1.5" />
                    <text x="450" y="41" text-anchor="middle" fill="#FCD34D" font-size="11" font-weight="800">🤝 FÆLLES VIDEN</text>

                    <rect x="148" y="175" width="128" height="20" rx="6" fill="#071326" stroke="#1E3A66" stroke-width="1" />
                    <text x="212" y="189" text-anchor="middle" fill="#93C5FD" font-size="11" font-weight="800">TALERENS DOMÆNE</text>

                    <rect x="624" y="175" width="128" height="20" rx="6" fill="#071326" stroke="#1E3A66" stroke-width="1" />
                    <text x="688" y="189" text-anchor="middle" fill="#C4B5FD" font-size="11" font-weight="800">LYTTERENS DOMÆNE</text>

                    <!-- TALER Silhouette Left -->
                    <g transform="translate(60, 135)">
                        <circle cx="35" cy="35" r="28" fill="#1E3A8A" stroke="#3B82F6" stroke-width="2.5" />
                        <path d="M 12 85 C 12 55 58 55 58 85 Z" fill="#1E293B" stroke="#3B82F6" stroke-width="2" />
                        <rect x="-5" y="92" width="80" height="24" rx="6" fill="#0F172A" stroke="#3B82F6" stroke-width="1.5" />
                        <text x="35" y="108" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">🗣️ TALER</text>
                    </g>

                    <!-- LYTTER Silhouette Right -->
                    <g transform="translate(775, 135)">
                        <circle cx="35" cy="35" r="28" fill="#312E81" stroke="#818CF8" stroke-width="2.5" />
                        <path d="M 12 85 C 12 55 58 55 58 85 Z" fill="#1E293B" stroke="#818CF8" stroke-width="2" />
                        <rect x="-5" y="92" width="80" height="24" rx="6" fill="#0F172A" stroke="#818CF8" stroke-width="1.5" />
                        <text x="35" y="108" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">👂 LYTTER</text>
                    </g>

                    <!-- External Source Tag for vist -->
                    <g transform="translate(155, 260)">
                        <rect x="0" y="0" width="85" height="30" rx="6" fill="#1C1917" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="3,3" />
                        <text x="42" y="19" text-anchor="middle" fill="#FCD34D" font-size="9" font-weight="bold">📻 Kilde udefra</text>
                    </g>

                    <!-- Active Vector Beams -->
                    ${r}

                    <!-- All 5 Nodes -->
                    ${o}

                    <!-- Active Node Location Pill -->
                    <rect x="${Math.max(146,e.x-152)}" y="${b==="vist"?336:b==="nok"?e.y+38:e.y+42}" width="304" height="26" rx="6" fill="#0F172A" stroke="${e.color}" stroke-width="1.5" />
                    <text x="${Math.max(146,e.x-152)+152}" y="${(b==="vist"?336:b==="nok"?e.y+38:e.y+42)+17}" text-anchor="middle" fill="#F8FAFC" font-size="11" font-weight="800">${e.radarHint}</text>
                </svg>
            </div>

            <!-- Dialogue & Didactic Context Card -->
            <div class="radar-dialogue-box">
                <div class="radar-quote-row">
                    <p class="radar-quote-text">
                        "${a}"
                    </p>
                    <button class="radar-listen-btn" id="radar-audio-btn" title="Hør sætning i autentisk dialog">
                        ${v("volume","",{size:16})} <span>Hør eksempel</span>
                    </button>
                </div>

                <div style="font-size: 0.95rem; color: #cbd5e1; line-height: 1.5;">
                    <strong style="color: var(--dialogue-accent, #3B82F6);">Hvorfor bruger vi "${e.word}" her?</strong> ${e.desc}
                </div>

                <div class="radar-meta-grid">
                    <div class="radar-meta-item">
                        <strong>Talerens viden:</strong>
                        <span>${e.speakerRole}</span>
                    </div>
                    <div class="radar-meta-item">
                        <strong>Lytterens viden:</strong>
                        <span>${e.listenerRole}</span>
                    </div>
                    <div class="radar-meta-item">
                        <strong>Videnskilde:</strong>
                        <span>${e.source}</span>
                    </div>
                    <div class="radar-meta-item">
                        <strong>Pilenes dynamik:</strong>
                        <span style="color: var(--dialogue-accent, #3B82F6); font-weight: 700;">${e.arrowSummary}</span>
                    </div>
                </div>
            </div>
        `;const i=document.createElement("div");i.className="matrix-table-wrap",i.innerHTML=`
            <div style="margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
                <h4 style="margin: 0; color: #ffffff; font-size: 1.15rem; font-weight: 800;">
                    ${v("lightbulb","",{size:16})} Hvem ved hvad? – Den didaktiske matrix
                </h4>
                <span style="font-size: 0.82rem; color: #94a3b8;">Klik på en række for at fremhæve den på radaren</span>
            </div>
            <table class="matrix-table">
                <thead>
                    <tr>
                        <th>Småord ${s("smaa_mx_h_1")}</th>
                        <th>Talerens viden ${s("smaa_mx_h_2")}</th>
                        <th>Lytterens viden ${s("smaa_mx_h_3")}</th>
                        <th>Videnskilde ${s("smaa_mx_h_4")}</th>
                        <th>Typisk hverdags-eksempel ${s("smaa_mx_h_5")}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr class="matrix-row ${b==="jo"?"radar-active-row":""}" data-word="jo" style="cursor: pointer;">
                        <td class="matrix-word-cell"><span class="matrix-word-badge" style="border-color: #10B981; color: #10B981; background: rgba(16, 185, 129, 0.15);">jo</span></td>
                        <td data-label="Talerens viden">Ved det ${s("smaa_mx_1_t")}</td>
                        <td data-label="Lytterens viden">Forventes at vide det ${s("smaa_mx_1_l")}</td>
                        <td data-label="Videnskilde">Fælles viden / erfaring ${s("smaa_mx_1_k")}</td>
                        <td data-label="Eksempel">"Vi har <strong>jo</strong> fri i morgen, for det er helligdag!" ${s("smaa_mx_1_e")}</td>
                    </tr>
                    <tr class="matrix-row ${b==="da"?"radar-active-row":""}" data-word="da" style="cursor: pointer;">
                        <td class="matrix-word-cell"><span class="matrix-word-badge" style="border-color: #06B6D4; color: #06B6D4; background: rgba(6, 182, 212, 0.15);">da</span></td>
                        <td data-label="Talerens viden">100% sikker ${s("smaa_mx_2_t")}</td>
                        <td data-label="Lytterens viden">Tøver / tvivler ${s("smaa_mx_2_l")}</td>
                        <td data-label="Videnskilde">Selvindlysende / opmuntring ${s("smaa_mx_2_k")}</td>
                        <td data-label="Eksempel">"Du må <strong>da</strong> gerne smage et stykke kage!" ${s("smaa_mx_2_e")}</td>
                    </tr>
                    <tr class="matrix-row ${b==="nok"?"radar-active-row":""}" data-word="nok" style="cursor: pointer;">
                        <td class="matrix-word-cell"><span class="matrix-word-badge" style="border-color: #3B82F6; color: #3B82F6; background: rgba(59, 130, 246, 0.15);">nok</span></td>
                        <td data-label="Talerens viden">Eget logisk gæt ${s("smaa_mx_3_t")}</td>
                        <td data-label="Lytterens viden">Ved det ikke ${s("smaa_mx_3_l")}</td>
                        <td data-label="Videnskilde">Egne observationer / trøst ${s("smaa_mx_3_k")}</td>
                        <td data-label="Eksempel">"Der er mange skyer, så det regner <strong>nok</strong> snart." ${s("smaa_mx_3_e")}</td>
                    </tr>
                    <tr class="matrix-row ${b==="vel"?"radar-active-row":""}" data-word="vel" style="cursor: pointer;">
                        <td class="matrix-word-cell"><span class="matrix-word-badge" style="border-color: #A855F7; color: #A855F7; background: rgba(168, 85, 247, 0.15);">vel</span></td>
                        <td data-label="Talerens viden">Formoder det ${s("smaa_mx_4_t")}</td>
                        <td data-label="Lytterens viden">Ved det bedst ${s("smaa_mx_4_l")}</td>
                        <td data-label="Videnskilde">Appel om bekræftelse ${s("smaa_mx_4_k")}</td>
                        <td data-label="Eksempel">"Av, du slog foden! Det gør <strong>vel</strong> ondt?" ${s("smaa_mx_4_e")}</td>
                    </tr>
                    <tr class="matrix-row ${b==="vist"?"radar-active-row":""}" data-word="vist" style="cursor: pointer;">
                        <td class="matrix-word-cell"><span class="matrix-word-badge" style="border-color: #F59E0B; color: #F59E0B; background: rgba(245, 158, 11, 0.15);">vist</span></td>
                        <td data-label="Talerens viden">Har hørt det ${s("smaa_mx_5_t")}</td>
                        <td data-label="Lytterens viden">Ved det ikke ${s("smaa_mx_5_l")}</td>
                        <td data-label="Videnskilde">Ekstern kilde / rygte ${s("smaa_mx_5_k")}</td>
                        <td data-label="Eksempel">"Jeg hørte i radioen, at toget <strong>vist</strong> er aflyst." ${s("smaa_mx_5_e")}</td>
                    </tr>
                </tbody>
            </table>
        `;function x(g){b=g,_e(t),u(P[g].sentence)}c.querySelectorAll(".radar-pill-btn").forEach(g=>{g.onclick=()=>x(g.dataset.word)}),c.querySelectorAll(".radar-node-circle").forEach(g=>{g.onclick=()=>x(g.dataset.word)}),i.querySelectorAll(".matrix-row").forEach(g=>{g.onclick=()=>x(g.dataset.word)}),c.querySelector("#radar-audio-btn").onclick=()=>{u(e.sentence)},n.appendChild(c),n.appendChild(i),t.appendChild(n)}function Fe(t){const e=document.createElement("div");e.className="transformer-card";const r=ye[j],n=["jo","da","nok","vel","vist"].indexOf(j)+1;e.innerHTML=`
            <div class="transformer-base">
                Grundlæggende information: <strong>"Toget ankommer klokken 14:00."</strong>
                ${s("smaa_tr_base")}
            </div>

            <div class="transformer-buttons-grid">
                <button class="trans-opt-btn ${j==="jo"?"active":""}" data-word="jo">jo ⭐</button>
                <button class="trans-opt-btn ${j==="da"?"active":""}" data-word="da">da ⭐</button>
                <button class="trans-opt-btn ${j==="nok"?"active":""}" data-word="nok">nok ⭐</button>
                <button class="trans-opt-btn ${j==="vel"?"active":""}" data-word="vel">vel ⭐</button>
                <button class="trans-opt-btn ${j==="vist"?"active":""}" data-word="vist">vist ⭐</button>
            </div>

            <div class="trans-display-box">
                <div class="trans-quote">
                    "${r.sentence}"
                </div>
                <div style="font-size: 0.9rem; color: var(--adv-border-focus, #93C5FD); font-weight: 800; text-transform: uppercase; margin-bottom: 0.5rem;">
                    Signalerer: ${r.effect} ${ke(r.effect,`smaa_tr_eff_${n}`)}
                </div>
                <div class="trans-explanation">
                    ${r.desc}
                    ${s(r.desc,`smaa_tr_dsc_${n}`)}
                </div>
            </div>

            <button class="action-btn-primary" id="trans-listen-btn">
                Hør udtale i dialog
            </button>
        `,e.querySelectorAll(".trans-opt-btn").forEach(c=>{c.onclick=()=>{j=c.getAttribute("data-word"),u(ye[j].sentence),t.innerHTML="",Fe(t)}}),e.querySelector("#trans-listen-btn").onclick=()=>{u(r.sentence)},t.appendChild(e)}const z=[{dialog:'A: "Jeg har ikke læst den nye rapport endnu."<br>B: "Det har jeg ______ ikke."',options:["heller","hellere","helst"],correct:"heller",feedback:'Korrekt! "Heller ikke" bruges altid ved benægtelse ("ikke") til at udtrykke negativ enighed (neither / nor).',ruleHighlight:'Negativ enighed ("... heller ikke")'},{dialog:'A: "Vil du have kaffe eller te?"<br>B: "Tak, jeg vil ______ have kaffe end te."',options:["heller","hellere","helst"],correct:"hellere",feedback:'Korrekt! "Hellere ... end" er komparativ og bruges ved valg mellem to muligheder (would rather / prefer A over B).',ruleHighlight:'Valg mellem 2 ("A frem for B")'},{dialog:'A: "Hvor i lokalet vil du sidde?"<br>B: "Hvis jeg må vælge helt frit, vil jeg ______ sidde ved vinduet."',options:["heller","hellere","helst"],correct:"helst",feedback:'Korrekt! "Helst" er superlativ og angiver den absolut bedste løsning / 1. prioritet (most prefer / ideally).',ruleHighlight:'Absolut 1. prioritet ("allerhelst")'},{dialog:'A: "Jeg forstår slet ikke det nye IT-system."<br>B: "Nej, jeg forstår det ærlig talt ______ ikke!"',options:["heller","hellere","helst"],correct:"heller",feedback:'Korrekt! Sætningen indeholder "ikke", så her hedder det altid "heller" (negativ enighed).',ruleHighlight:'Negativ enighed med "ikke"'},{dialog:'A: "Skal vi tage bussen eller cykle i det fine vejr?"<br>B: "Solen skinner, så jeg cykler ______!"',options:["heller","hellere","helst"],correct:"hellere",feedback:'Korrekt! Valg af cyklen frem for bussen (to alternativer) → "hellere".',ruleHighlight:"Komparativ præference"},{dialog:'A: "Hvilken ret på frokostmenuen frister dig mest?"<br>B: "Jeg vil ______ have dagens laks, den ser fantastisk ud."',options:["heller","hellere","helst"],correct:"helst",feedback:'Korrekt! Din klare favorit blandt alle muligheder på menukortet → "helst".',ruleHighlight:"Superlativ / førstevalg"},{dialog:'A: "Peter kunne ikke komme til personalemødet i dag."<br>B: "Nej, og Maria kunne desværre ______ ikke nå det."',options:["heller","hellere","helst"],correct:"heller",feedback:"Korrekt! Fælles benægtelse: Maria kunne heller ikke nå det.",ruleHighlight:'Fælles benægtelse ("heller ikke")'},{dialog:'A: "Skal vi gå i biografen eller blive hjemme og se en film?"<br>B: "Jeg vil ______ blive hjemme på sofaen i aften."',options:["heller","hellere","helst"],correct:"hellere",feedback:'Korrekt! Sammenligning mellem to forslag ("blive hjemme frem for biografen") → "hellere".',ruleHighlight:"Valg mellem 2 forslag"},{dialog:'A: "Hvad tid på dagen arbejder du bedst?"<br>B: "Jeg arbejder ______ om formiddagen, hvor jeg er mest frisk."',options:["heller","hellere","helst"],correct:"helst",feedback:'Korrekt! Din generelle, optimale præference over alle andre tider → "helst".',ruleHighlight:"Overordnet favorit / 1. valg"}];let k=0,U=0,H=new Array(z.length).fill(null);function je(t){t.innerHTML="";const e=document.createElement("div");e.className="special-tab-container",e.innerHTML=`
            <div class="special-intro-box">
                <h2>Heller, hellere eller helst?</h2>
                <p>
                    Tre ord der lyder næsten ens, men har vidt forskellige funktioner. Lær den gyldne forskel på <strong>negativ enighed</strong> og <strong>personlig præference</strong>:
                    ${s("smaa_hel_intro")}
                </p>
            </div>

            <!-- 3 Gyldne Regelkort -->
            <div class="special-rule-cards-grid">
                <div class="special-rule-card" style="border-color: rgba(239, 68, 68, 0.4);">
                    <div class="special-rule-header">
                        <div class="special-rule-word" style="color: #f87171;">
                            heller
                        </div>
                        <span class="special-rule-role" style="background: rgba(239, 68, 68, 0.2); color: #fca5a5; border: 1px solid #ef4444;">Negation</span>
                    </div>
                    <div class="special-rule-desc">
                        Bruges <strong>altid</strong> sammen med nægtelse (<em>ikke</em>, <em>aldrig</em>) for at udtrykke negativ enighed ("heller ikke" = neither / nor).
                        ${s("smaa_hel_d_1")}
                    </div>
                    <div class="special-rule-example" style="border-left-color: #ef4444;">
                        <span>"Det ved jeg <strong>heller</strong> ikke."</span>
                        <button class="rule-speak-btn" title="Hør udtale" data-speak="Det ved jeg heller ikke."><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg></button>
                    </div>
                </div>

                <div class="special-rule-card" style="border-color: var(--adv-border, #1E3A66);">
                    <div class="special-rule-header">
                        <div class="special-rule-word" style="color: var(--adv-border-focus, #93C5FD);">
                            hellere
                        </div>
                        <span class="special-rule-role" style="background: rgba(59, 130, 246, 0.2); color: #93C5FD; border: 1px solid #3B82F6;">Komparativ</span>
                    </div>
                    <div class="special-rule-desc">
                        Bruges ved et <strong>valg mellem to alternativer</strong> ("A frem for B" / would rather / prefer).
                        ${s("smaa_hel_d_2")}
                    </div>
                    <div class="special-rule-example" style="border-left-color: #3B82F6;">
                        <span>"Jeg vil <strong>hellere</strong> have te end kaffe."</span>
                        <button class="rule-speak-btn" title="Hør udtale" data-speak="Jeg vil hellere have te end kaffe."><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg></button>
                    </div>
                </div>

                <div class="special-rule-card" style="border-color: rgba(34, 197, 94, 0.4);">
                    <div class="special-rule-header">
                        <div class="special-rule-word" style="color: #4ade80;">
                            helst
                        </div>
                        <span class="special-rule-role" style="background: rgba(34, 197, 94, 0.2); color: #86efac; border: 1px solid #22c55e;">Superlativ</span>
                    </div>
                    <div class="special-rule-desc">
                        Bruges om den <strong>absolut bedste løsning</strong> / 1. prioritet blandt alle muligheder (most prefer / ideally).
                        ${s("smaa_hel_d_3")}
                    </div>
                    <div class="special-rule-example" style="border-left-color: #22c55e;">
                        <span>"Jeg vil <strong>helst</strong> blive hjemme i dag."</span>
                        <button class="rule-speak-btn" title="Hør udtale" data-speak="Jeg vil helst blive hjemme i dag."><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg></button>
                    </div>
                </div>
            </div>

            <div id="hellere-exercise-area"></div>
        `,e.querySelectorAll(".rule-speak-btn").forEach(o=>{o.onclick=()=>u(o.getAttribute("data-speak"))});const r=e.querySelector("#hellere-exercise-area");oe(r,t),t.appendChild(e)}function oe(t,e){if(t.innerHTML="",k>=z.length){const a=document.createElement("div");a.className="score-celebration-card",a.innerHTML=`
                <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">${v("trophy","",{size:48})}</div>
                <h3 style="font-size: 2rem; color: #FFFFFF; margin-bottom: 0.6rem;">Fremragende klaret!</h3>
                <p style="font-size: 1.25rem; color: #f8fafc; margin-bottom: 1.5rem;">
                    Du fik <strong>${U}</strong> ud af <strong>${z.length}</strong> rigtige i præference-testen.
                </p>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 1.2rem; border-radius: 12px; max-width: 500px; margin: 0 auto 2rem; text-align: left; font-size: 0.95rem; line-height: 1.5; color: #cbd5e1;">
                    <strong>Huskereglen:</strong><br>
                    • <em>ikke</em> / <em>aldrig</em> → altid <strong>heller</strong><br>
                    • Valg mellem to ting → <strong>hellere</strong><br>
                    • Førstevalg / favorit → <strong>helst</strong>
                </div>
                <button class="action-btn-primary" id="hellere-restart-btn">
                    Start forfra
                </button>
            `,a.querySelector("#hellere-restart-btn").onclick=()=>{k=0,U=0,H=new Array(z.length).fill(null),je(e)},t.appendChild(a);return}const r=z[k],o=H[k]!==null,n=document.createElement("div");n.className="exercise-action-card",n.innerHTML=`
            <div class="progress-header">
                <span>Spørgsmål ${k+1} af ${z.length}</span>
                <span>Score: ${U} / ${z.length}</span>
            </div>

            <div class="progress-bar-wrap">
                <div class="progress-bar-fill" style="width: ${(k+1)/z.length*100}%;"></div>
            </div>

            <div class="detektiv-context-tag">
                ${r.ruleHighlight}
            </div>

            <div class="exercise-dialog-quote">
                ${r.dialog}
            </div>

            <div class="detektiv-options-grid" id="hellere-opts-grid"></div>

            <div class="detektiv-feedback-box ${o?"show "+(H[k]===r.correct?"correct":"wrong"):""}" id="hellere-fb">
                ${o?H[k]===r.correct?`<strong>Flot!</strong> ${r.feedback}`:`<strong>Husk reglen:</strong> ${r.feedback}`:""}
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.5rem;">
                <button class="filter-btn" id="hellere-prev-btn" ${k===0?'disabled style="opacity: 0.4;"':""}>
                    ← Forrige
                </button>
                <button class="action-btn-primary" id="hellere-next-btn">
                    ${k<z.length-1?"Næste spørgsmål →":"Se samlet resultat"}
                </button>
            </div>
        `;const c=n.querySelector("#hellere-opts-grid"),l=n.querySelector("#hellere-fb");r.options.forEach(a=>{const i=document.createElement("button");i.className=`detektiv-opt-btn ${o?a===r.correct?"correct":a===H[k]?"wrong":"":""}`,i.textContent=a,i.onclick=()=>{H[k]===null&&(H[k]=a,a===r.correct?(U++,i.classList.add("correct"),l.className="detektiv-feedback-box show correct",l.innerHTML=`<strong>Rigtigt!</strong> ${r.feedback}`,u(r.dialog.replace(/<[^>]*>?/gm," ").replace("______",a))):(i.classList.add("wrong"),l.className="detektiv-feedback-box show wrong",l.innerHTML=`<strong>Ikke helt:</strong> ${r.feedback}`,c.querySelectorAll(".detektiv-opt-btn").forEach(x=>{x.textContent===r.correct&&x.classList.add("correct")})))},c.appendChild(i)}),n.querySelector("#hellere-prev-btn").onclick=()=>{k>0&&(k--,oe(t,e))},n.querySelector("#hellere-next-btn").onclick=()=>{k++,oe(t,e)},t.appendChild(n)}const $=[{dialog:'A: "Er du helt sikker på, at jeg må tage kage i kantinen?"<br>B: "Ja, det kan du ______ roligt tro på! Værsgo og tag et stykke."',options:["skam","sgu","mon ikke","vist"],correct:"skam",feedback:'Korrekt! "Skam" bruges som en høflig og venlig forsikring ("certainly / indeed"), der fjerner modpartens tøven eller beskedenhed.',badge:"Høflig forsikring"},{dialog:'A: "Vejrudsigten truer med mørke skyer i eftermiddag."<br>B: "Bare rolig, ______ det holder tørvejr, indtil vi når frem?"',options:["mon ikke","skam","sgu","sandelig"],correct:"mon ikke",feedback:`Korrekt! "Mon ikke" bruges til at tænke højt og udtrykke en formodning, man har stor tillid til ("surely / won't it...").`,badge:"Håbefuld formodning"},{dialog:'Kollegaen smiler overvældet over nyheden:<br>"Hvad, fik du jobbet?! Det var ______ en fantastisk nyhed!"',options:["sgu","skam","mon ikke","nok"],correct:"sgu",feedback:'Korrekt! "Sgu" giver sætningen saft og kraft i uformelt hverdagssprog blandt venner og kolleger ("damn well / truly").',badge:"Uformel emphase"},{dialog:'Chefen roser teamet efter en stor indsats:<br>"I har ______ leveret et imponerende stykke arbejde i denne uge."',options:["sandelig","sgu","mon ikke","ellers"],correct:"sandelig",feedback:'Korrekt! "Sandelig" bruges i en mere formel eller eftertrykkelig tone til at udtrykke oprigtig beundring og sandhed ("indeed / truly").',badge:"Højtidelig bekræftelse"},{dialog:'A: "Undskyld hvis jeg forstyrrer dig midt i frokostpausen!"<br>B: "Du forstyrrer ______ overhovedet ikke, sæt dig bare ned!"',options:["skam","sgu","mon ikke","vel"],correct:"skam",feedback:'Korrekt! "Du forstyrrer skam overhovedet ikke" er den klassiske, venlige måde at fjerne en andens undskyldning på.',badge:"Venlig beroligelse"},{dialog:'A: "Klokken er 14:25, og toget kører 14:30!"<br>B: "Slap bare af, ______ vi når det inden afgang?"',options:["mon ikke","skam","sgu","engang"],correct:"mon ikke",feedback:'Korrekt! "Mon ikke vi når det?" beroliger med en forventning om, at det nok skal lykkes.',badge:"Tillidsfuld forventning"},{dialog:'Kollegaen leder forvirret i tasken og på skrivebordet:<br>"Hvor er mine nøgler? De lå ______ lige her for to minutter siden!"',options:["sgu","skam","mon ikke","vist"],correct:"sgu",feedback:'Korrekt! "De lå sgu lige her!" udtrykker ægte hverdags-forundring og tryk på udsagnet.',badge:"Hverdags-eftertryk"},{dialog:'A: "Vinteren i år har været ualmindelig kold og lang."<br>B: "Ja, det må man ______ sige!"',options:["sandelig","mon ikke","lige","ellers"],correct:"sandelig",feedback:'Korrekt! Den faste vending "Det må man sandelig sige!" understreger 100% oprigtig enighed.',badge:"Oprigtig enighed"},{dialog:'A: "Huskede du at betale regningen til tiden?"<br>B: "Ja da, den har jeg ______ betalt for længe siden!"',options:["skam","mon ikke","sgu","vel"],correct:"skam",feedback:'Korrekt! "Den har jeg skam betalt" forsikrer roligt og høfligt om, at sagen er i orden.',badge:"Høflig forsikring"}];let f=0,Q=0,B=new Array($.length).fill(null);function ze(t){t.innerHTML="";const e=document.createElement("div");e.className="special-tab-container",e.innerHTML=`
            <div class="special-intro-box">
                <h2>Forstærkende ord & samtale-boostere</h2>
                <p>
                    Danskere krydrer deres sprog med småord, der viser entusiasme, høflig forsikring eller overbevisning. Mestre de fire mest almindelige hverdags-boostere:
                    ${s("smaa_bst_intro")}
                </p>
            </div>

            <!-- 4 Booster Regelkort -->
            <div class="special-rule-cards-grid" style="grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));">
                <div class="special-rule-card" style="border-color: rgba(249, 115, 22, 0.4);">
                    <div class="special-rule-header">
                        <div class="special-rule-word" style="color: #fb923c;">
                            sgu
                        </div>
                        <span class="special-rule-role" style="background: rgba(249, 115, 22, 0.2); color: #fdba74; border: 1px solid #f97316;">Uformel</span>
                    </div>
                    <div class="special-rule-desc">
                        Giver sætningen <strong>kraft og saft</strong> blandt venner og kolleger. Ikke et grimt bandeord, men et folkeligt eftertryk.
                        ${s("smaa_bst_d_1")}
                    </div>
                    <div class="special-rule-example" style="border-left-color: #f97316;">
                        <span>"Det passer <strong>sgu</strong>!"</span>
                        <button class="rule-speak-btn" title="Hør udtale" data-speak="Det passer sgu!"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg></button>
                    </div>
                </div>

                <div class="special-rule-card" style="border-color: var(--adv-border, #1E3A66);">
                    <div class="special-rule-header">
                        <div class="special-rule-word" style="color: var(--adv-border-focus, #93C5FD);">
                            mon ikke
                        </div>
                        <span class="special-rule-role" style="background: rgba(59, 130, 246, 0.2); color: #93C5FD; border: 1px solid #3B82F6;">Formodning</span>
                    </div>
                    <div class="special-rule-desc">
                        Udtrykker en <strong>håbefuld forventning med tillid</strong> ("surely / won't it..."). Tænker højt for at berolige.
                        ${s("smaa_bst_d_2")}
                    </div>
                    <div class="special-rule-example" style="border-left-color: #3B82F6;">
                        <span>"<strong>Mon ikke</strong> det går?"</span>
                        <button class="rule-speak-btn" title="Hør udtale" data-speak="Mon ikke det går?"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg></button>
                    </div>
                </div>

                <div class="special-rule-card" style="border-color: rgba(16, 185, 129, 0.4);">
                    <div class="special-rule-header">
                        <div class="special-rule-word" style="color: #34d399;">
                            skam
                        </div>
                        <span class="special-rule-role" style="background: rgba(16, 185, 129, 0.2); color: #6ee7b7; border: 1px solid #10b981;">Høflig</span>
                    </div>
                    <div class="special-rule-desc">
                        En <strong>venlig og beroligende forsikring</strong> ("certainly / indeed"), der fjerner tvivl eller undskyldninger.
                        ${s("smaa_bst_d_3")}
                    </div>
                    <div class="special-rule-example" style="border-left-color: #10b981;">
                        <span>"Det kan du <strong>skam</strong> godt!"</span>
                        <button class="rule-speak-btn" title="Hør udtale" data-speak="Det kan du skam godt!"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg></button>
                    </div>
                </div>

                <div class="special-rule-card" style="border-color: rgba(234, 179, 8, 0.4);">
                    <div class="special-rule-header">
                        <div class="special-rule-word" style="color: #facc15;">
                            sandelig
                        </div>
                        <span class="special-rule-role" style="background: rgba(234, 179, 8, 0.2); color: #fde047; border: 1px solid #eab308;">Eftertryk</span>
                    </div>
                    <div class="special-rule-desc">
                        En <strong>højtidelig eller oprigtig bekræftelse</strong> ("truly / indeed"), der viser stærk anerkendelse eller enighed.
                        ${s("smaa_bst_d_4")}
                    </div>
                    <div class="special-rule-example" style="border-left-color: #eab308;">
                        <span>"Det var <strong>sandelig</strong> flot!"</span>
                        <button class="rule-speak-btn" title="Hør udtale" data-speak="Det var sandelig flot!"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg></button>
                    </div>
                </div>
            </div>

            <div id="boosters-exercise-area"></div>
        `,e.querySelectorAll(".rule-speak-btn").forEach(o=>{o.onclick=()=>u(o.getAttribute("data-speak"))});const r=e.querySelector("#boosters-exercise-area");ne(r,t),t.appendChild(e)}function ne(t,e){if(t.innerHTML="",f>=$.length){const a=document.createElement("div");a.className="score-celebration-card",a.innerHTML=`
                <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">${v("trophy","",{size:48})}</div>
                <h3 style="font-size: 2rem; color: #FFFFFF; margin-bottom: 0.6rem;">Flot samtale-mesterskab!</h3>
                <p style="font-size: 1.25rem; color: #f8fafc; margin-bottom: 1.5rem;">
                    Du fik <strong>${Q}</strong> ud af <strong>${$.length}</strong> rigtige i booster-testen.
                </p>
                <div style="background: rgba(15, 23, 42, 0.7); padding: 1.2rem; border-radius: 12px; max-width: 500px; margin: 0 auto 2rem; text-align: left; font-size: 0.95rem; line-height: 1.5; color: #cbd5e1;">
                    <strong>Hurtigt overblik over boosterne:</strong><br>
                    • <strong>sgu:</strong> Uformel kraft og saft mellem venner<br>
                    • <strong>mon ikke:</strong> Håbefuld formodning med tillid<br>
                    • <strong>skam:</strong> Venlig og høflig forsikring<br>
                    • <strong>sandelig:</strong> Oprigtig anerkendelse og stærk enighed
                </div>
                <button class="action-btn-primary" id="boosters-restart-btn">
                    Start forfra
                </button>
            `,a.querySelector("#boosters-restart-btn").onclick=()=>{f=0,Q=0,B=new Array($.length).fill(null),ze(e)},t.appendChild(a);return}const r=$[f],o=B[f]!==null,n=document.createElement("div");n.className="exercise-action-card",n.innerHTML=`
            <div class="progress-header">
                <span>Spørgsmål ${f+1} af ${$.length}</span>
                <span>Score: ${Q} / ${$.length}</span>
            </div>

            <div class="progress-bar-wrap">
                <div class="progress-bar-fill" style="width: ${(f+1)/$.length*100}%;"></div>
            </div>

            <div class="detektiv-context-tag">
                ${r.badge}
            </div>

            <div class="exercise-dialog-quote">
                ${r.dialog}
            </div>

            <div class="detektiv-options-grid" id="boosters-opts-grid"></div>

            <div class="detektiv-feedback-box ${o?"show "+(B[f]===r.correct?"correct":"wrong"):""}" id="boosters-fb">
                ${o?B[f]===r.correct?`<strong>Flot!</strong> ${r.feedback}`:`<strong>Prøv igen:</strong> ${r.feedback}`:""}
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.5rem;">
                <button class="filter-btn" id="boosters-prev-btn" ${f===0?'disabled style="opacity: 0.4;"':""}>
                    ← Forrige
                </button>
                <button class="action-btn-primary" id="boosters-next-btn">
                    ${f<$.length-1?"Næste spørgsmål →":"Se samlet resultat"}
                </button>
            </div>
        `;const c=n.querySelector("#boosters-opts-grid"),l=n.querySelector("#boosters-fb");r.options.forEach(a=>{const i=document.createElement("button");i.className=`detektiv-opt-btn ${o?a===r.correct?"correct":a===B[f]?"wrong":"":""}`,i.textContent=a,i.onclick=()=>{B[f]===null&&(B[f]=a,a===r.correct?(Q++,i.classList.add("correct"),l.className="detektiv-feedback-box show correct",l.innerHTML=`<strong>Rigtigt!</strong> ${r.feedback}`,u(r.dialog.replace(/<[^>]*>?/gm," ").replace("______",a))):(i.classList.add("wrong"),l.className="detektiv-feedback-box show wrong",l.innerHTML=`<strong>Ikke helt:</strong> ${r.feedback}`,c.querySelectorAll(".detektiv-opt-btn").forEach(x=>{x.textContent===r.correct&&x.classList.add("correct")})))},c.appendChild(i)}),n.querySelector("#boosters-prev-btn").onclick=()=>{f>0&&(f--,ne(t,e))},n.querySelector("#boosters-next-btn").onclick=()=>{f++,ne(t,e)},t.appendChild(n)}const X=[{context:"Nyheder fra radioen",prompt:"Du hørte i morges en vejrudsigt i radioen. Hvilket småord viser, at din viden kommer fra en ekstern kilde?",quote:"Jeg hørte i radioen i morges, at det ______ bliver regnvejr i eftermiddag.",options:["nok","vel","vist"],correct:"vist",hints:{nok:'Nej. "Nok" udtrykker dit eget personlige gæt – men her bygger du på radioens officielle kilde.',vel:'Nej. "Vel" appellerer til lytterens bekræftelse, men du videregiver en melding, du har hørt udefra.',vist:'Korrekt! Du bruger "vist", fordi din viden stammer fra en ekstern kilde (radioen).'}},{context:"En kollega slår sig",prompt:"En kollega skærer sig i fingeren i køkkenet. Du ser det ske og henvender dig direkte for at vise medfølelse:",quote:"Av, du skar dig! Det gør ______ ondt?",options:["nok","vel","vist"],correct:"vel",hints:{nok:"Nej. Du kan ikke selv mærke smerten, så det er ikke en neutral logisk beregning.",vist:"Nej. Du har ikke hørt det som et rygte udefra – du står lige over for kollegaen.",vel:'Korrekt! Du bruger "vel", fordi du appellerer direkte til modtagerens egen oplevelse ("ikke sandt?").'}},{context:"Mørke tordenskyer på himlen",prompt:"Du kigger ud ad vinduet og ser tykke, sorte skyer. Hvilket ord viser din egen logiske konklusion?",quote:"Mørke skyer trækker op. Det bliver ______ regnvejr.",options:["nok","vel","vist"],correct:"nok",hints:{vel:"Nej. Du søger ikke bekræftelse, du drager en selvstændig logisk slutning ud fra skyerne.",vist:"Nej. Du har ikke hørt det fra andre udefra; du observerer selv himlen.",nok:'Korrekt! Du bruger "nok", fordi det er din egen logiske vurdering baseret på det, du ser.'}},{context:"Kollegaens rapport",prompt:"Peter kom ud fra chefen og så bekymret ud. Han sagde noget til dig, som du nu fortæller videre:",quote:"Peter sagde til mig, at mødet ______ gik meget dårligt.",options:["nok","vel","vist"],correct:"vist",hints:{nok:"Nej. Det er ikke din egen vurdering, du videreformidler Peters ord.",vel:"Nej. Du appellerer ikke om enighed.",vist:'Korrekt! "Vist" refererer til andres ord og rygter som din kilde.'}},{context:"Regnearket og tidsplanen",prompt:"Du har siddet hele formiddagen og beregnet tallene for projektet. Nu konkluderer du:",quote:"Jeg har kigget grundigt på tallene, og vi klarer den ______ inden deadline.",options:["nok","vel","vist"],correct:"nok",hints:{vel:"Nej. Du har selv lavet beregningerne og fremlægger din konklusion.",vist:"Nej. Du bygger ikke på rygter, men på dine egne tal.",nok:'Korrekt! "Nok" udtrykker din egen velovervejede vurdering af situationen.'}},{context:"Sprogkundskaber i hverdagen",prompt:"Du taler med en kollega, der har boet fem år i Danmark. Du forventer et bekræftende ja:",quote:"Du har boet i Danmark i fem år, så du forstår ______ dansk nu?",options:["nok","vel","vist"],correct:"vel",hints:{nok:"Nej. Du henvender dig direkte til personen og forventer en bekræftelse.",vist:"Nej. Du kender personens baggrund, så det er et forventende spørgsmål.",vel:'Korrekt! "Vel" bruges som en stærk forventning rettet mod modtageren.'}},{context:"Låne en blyant ved bordet",prompt:'En kollega spørger: "Må jeg låne din blyant et øjeblik?" Hvad svarer du for at være imødekommende og fjerne al tvivl?',quote:"Ja, det må du ______ gerne!",options:["da","jo","vist"],correct:"da",hints:{jo:'Nej. "Jo" betyder fælles viden ("det ved du jo"), men her giver du tilladelse.',vist:'Nej. "Vist" udtrykker usikkerhed eller rygte.',da:'Korrekt! "Da" fjerner enhver tøven: "Selvfølgelig må du det, tag den endelig!"'}},{context:"Solskin og overtøj",prompt:"Din ven ser dig tage overtøj på og spørger hvorfor. I har aftalt at gå en tur lige om lidt:",quote:"Hvorfor tager du jakke på? – Vi skal ______ ud at gå en tur lige om lidt!",options:["jo","nok","vel"],correct:"jo",hints:{nok:"Nej. Det er ikke et gæt – I har en fast fælles aftale.",vel:"Nej. Du minder modtageren om noget, I begge to godt ved.",jo:'Korrekt! "Jo" henviser til jeres fælles viden og aftale ("det ved vi jo begge").'}},{context:"Fødselsdagskagen på kontoret",prompt:"En kasse kage står på bordet, men ingen rører den. Du hørte nogen sige, at teamet lige har spist:",quote:"De tager ikke kage, for de har ______ lige spist frokost.",options:["vist","nok","vel"],correct:"vist",hints:{nok:"Nej. Du bygger på noget, du hørte andre sige udefra.",vel:"Nej. Du appellerer ikke til modtagerens oplevelse.",vist:'Korrekt! "Vist" viser, at du videregiver noget, du har hørt fra andre.'}},{context:"Paraplyen i entreen",prompt:'Din bofælle siger "Husk paraplyen!", men himlen er fuldstændig skyfri. Du kigger ud:',quote:"Det behøver jeg ikke, solen skinner og det regner ______ ikke i dag!",options:["jo","da","vist"],correct:"jo",hints:{da:'Nej. "Da" bruges ofte til opmuntring eller indrømmelse.',vist:"Nej. Du kan se det med dine egne øjne, så det er ikke et usikkert rygte.",jo:'Korrekt! "Jo" appellerer til det åbenlyse faktum, I begge kan se lige foran jer.'}}];let w=0;function se(t){t.innerHTML="";const e=document.createElement("div");e.className="detektiv-container";const r=X[w];e.innerHTML=`
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.5rem; color: #FFFFFF; margin: 0;">Dialog-detektiven (10 gåder)</h3>
                <span style="color: #94a3b8; font-weight: 800;">Gåde ${w+1} af ${X.length}</span>
            </div>

            <div class="detektiv-card">
                <div class="detektiv-context-tag">${r.context} ${ke(r.context,`smaa_det_c_${w+1}`)}</div>
                <div class="detektiv-prompt-text">${r.prompt} ${s(r.prompt,`smaa_det_p_${w+1}`)}</div>
                <div class="detektiv-sentence-quote">"${r.quote}"</div>

                <div class="detektiv-options-grid" id="detektiv-opts"></div>
                <div class="detektiv-feedback-box" id="detektiv-feedback"></div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center;">
                <button class="filter-btn" id="detektiv-prev-btn" ${w===0?'disabled style="opacity: 0.4;"':""}>
                    ← Forrige gåde
                </button>
                <button class="action-btn-primary" id="detektiv-next-btn">
                    ${w<X.length-1?"Næste gåde →":"Start forfra"}
                </button>
            </div>
        `;const o=e.querySelector("#detektiv-opts"),n=e.querySelector("#detektiv-feedback");r.options.forEach(c=>{const l=document.createElement("button");l.className="detektiv-opt-btn",l.textContent=c,l.onclick=()=>{o.querySelectorAll(".detektiv-opt-btn").forEach(a=>a.classList.remove("correct","wrong")),n.className="detektiv-feedback-box show",c===r.correct?(l.classList.add("correct"),n.classList.add("correct"),n.innerHTML=`<strong>Korrekt!</strong> ${r.hints[c]}`,u(r.quote.replace("______",c))):(l.classList.add("wrong"),n.classList.add("wrong"),n.innerHTML=`<strong>Prøv igen:</strong> ${r.hints[c]}`)},o.appendChild(l)}),e.querySelector("#detektiv-prev-btn").onclick=()=>{w>0&&(w--,se(t))},e.querySelector("#detektiv-next-btn").onclick=()=>{w<X.length-1?w++:w=0,se(t)},t.appendChild(e)}const ie=[{subjekt:"Vi",verbum:"drikker",smaaord:"jo",rest:"kaffe i pausen",options:["jo","nok","vel","da"],correctWord:"jo",hint:"Fælles viden for alle kolleger i frokoststuen."},{subjekt:"Han",verbum:"kommer",smaaord:"nok",rest:"om ti minutter",options:["nok","vist","vel","jo"],correctWord:"nok",hint:"Talerens eget logiske gæt baseret på klokken."},{subjekt:"Du",verbum:"kender",smaaord:"vel",rest:"vores nye kollega?",options:["vel","nok","vist","da"],correctWord:"vel",hint:"Taler appellerer om bekræftelse fra lytteren."},{subjekt:"Hun",verbum:"hjælper",smaaord:"da",rest:"gerne med opgaven",options:["da","jo","vel","nok"],correctWord:"da",hint:"Selvfølgelighed og venlig opmuntring."},{subjekt:"Mødet",verbum:"blev",smaaord:"vist",rest:"aflyst af chefen",options:["vist","nok","vel","da"],correctWord:"vist",hint:"Rygte eller ekstern kilde udefra."},{subjekt:"De",verbum:"forstår",smaaord:"godt",rest:"den svære besked",options:["godt","sgu","mon","nu"],correctWord:"godt",hint:"Indrømmelse og sympati for situationen."},{subjekt:"Jeg",verbum:"vil",smaaord:"hellere",rest:"have kaffe i dag",options:["heller","hellere","helst","nok"],correctWord:"hellere",hint:"Præference mellem to muligheder (kaffe frem for te)."},{subjekt:"Det",verbum:"var",smaaord:"sgu",rest:"en god idé",options:["sgu","skam","heller","vel"],correctWord:"sgu",hint:"Uformel emphase og folkelig understregning."}];let J=0,le=1,m={subjekt:null,verbum:null,smaaord:null,rest:null};function W(t){t.innerHTML="";const e=ie[J],r=document.createElement("div");r.className="builder-container";const o=document.createElement("div");if(o.className="builder-card",le===1){o.innerHTML=`
                <div class="builder-step-badge">
                    <span>1️⃣</span> Trin 1: Vælg det rette småord i sætningslinjen
                </div>

                <h3 style="font-size: 1.4rem; color: white; margin-bottom: 0.5rem;">
                    Opgave ${J+1} af ${ie.length}
                </h3>
                <p style="color: #94a3b8; font-size: 1rem; margin-bottom: 1.5rem;">
                    Kontekst: <em>${e.hint}</em>
                    ${s(e.hint,`smaa_bld_h_${J+1}`)}
                </p>

                <!-- Architecture flow diagram -->
                <div class="flow-container">
                    <div class="flow-step flow-subjekt">
                        <div class="flow-step-num">1. SUBJEKT</div>
                        <div class="flow-step-title">Hvem handler?</div>
                    </div>
                    <div class="flow-step flow-verbum">
                        <div class="flow-step-num">2. VERBUM</div>
                        <div class="flow-step-title">Hvad sker der?</div>
                    </div>
                    <div class="flow-step flow-smaaord">
                        <div class="flow-step-num">3. SMÅORD</div>
                        <div class="flow-step-title">Hvem ved hvad?</div>
                    </div>
                    <div class="flow-step flow-rest">
                        <div class="flow-step-num">4. RESTLED</div>
                        <div class="flow-step-title">Hvad / hvor / hvornår?</div>
                    </div>
                </div>

                <!-- Display sentence with explicit blank slot -->
                <div class="sb-sentence-display">
                    <span>${e.subjekt}</span>
                    <span>${e.verbum}</span>
                    <span class="sb-blank-slot" id="sb-live-blank">_______</span>
                    <span>${e.rest}</span>
                </div>

                <div style="font-weight: 800; color: var(--adv-border-focus, #93C5FD); margin-bottom: 1rem; text-align: center;">
                    Hvilket småord passer bedst her?
                    ${s("smaa_bld_q")}
                </div>

                <div class="detektiv-options-grid" id="step1-opts"></div>
                <div class="detektiv-feedback-box" id="step1-feedback"></div>
            `;const n=o.querySelector("#step1-opts"),c=o.querySelector("#step1-feedback"),l=o.querySelector("#sb-live-blank");e.options.forEach(a=>{const i=document.createElement("button");i.className="detektiv-opt-btn",i.textContent=a,i.onclick=()=>{n.querySelectorAll(".detektiv-opt-btn").forEach(x=>x.classList.remove("correct","wrong")),c.className="detektiv-feedback-box show",a===e.correctWord?(i.classList.add("correct"),l.classList.add("filled"),l.textContent=a,c.classList.add("correct"),c.innerHTML=`
                            <strong>Perfekt!</strong> "${a}" passer præcist til situationen.<br>
                            Lad os nu samle sætningen i det grammatiske puslespil!
                        `,u(`${e.subjekt} ${e.verbum} ${a} ${e.rest}`),setTimeout(()=>{le=2,m={subjekt:null,verbum:null,smaaord:null,rest:null},W(t)},1200)):(i.classList.add("wrong"),c.classList.add("wrong"),c.innerHTML=`<strong>Ikke helt:</strong> Tænk på konteksten: <em>${e.hint}</em>. Prøv igen!`)},n.appendChild(i)})}else{o.innerHTML=`
                <div class="builder-step-badge">
                    <span>2️⃣</span> Trin 2: Puslespil & syntaks
                </div>

                <h3 style="font-size: 1.4rem; color: white; margin-bottom: 0.5rem;">
                    Placér brikkerne i den rette rækkefølge
                </h3>
                <p style="color: #cbd5e1; font-size: 1rem; margin-bottom: 1.8rem;">
                    Læg mærke til de faste farver: <strong>grøn</strong> (subjekt), <strong>rød</strong> (verbum), <strong>turkis</strong> (småord) og <strong>blå</strong> (restled).
                </p>

                <!-- 4 Colored Target Slots -->
                <div class="sb-puzzle-slots">
                    <div class="sb-puzzle-slot slot-subjekt ${m.subjekt?"filled":""}" id="slot-subjekt">
                        <span class="slot-badge-callout callout-subjekt">1. Subjekt</span>
                        <div style="font-size: 1.15rem; font-weight: 800;">${m.subjekt||"Tom plads"}</div>
                    </div>
                    <div class="sb-puzzle-slot slot-verbum ${m.verbum?"filled":""}" id="slot-verbum">
                        <span class="slot-badge-callout callout-verbum">2. Verbum</span>
                        <div style="font-size: 1.15rem; font-weight: 800;">${m.verbum||"Tom plads"}</div>
                    </div>
                    <div class="sb-puzzle-slot slot-smaaord ${m.smaaord?"filled":""}" id="slot-smaaord">
                        <span class="slot-badge-callout callout-smaaord">3. Småord</span>
                        <div style="font-size: 1.15rem; font-weight: 800;">${m.smaaord||"Tom plads"}</div>
                    </div>
                    <div class="sb-puzzle-slot slot-rest ${m.rest?"filled":""}" id="slot-rest">
                        <span class="slot-badge-callout callout-rest">4. Restled</span>
                        <div style="font-size: 1.15rem; font-weight: 800;">${m.rest||"Tom plads"}</div>
                    </div>
                </div>

                <div style="font-weight: 800; color: #94a3b8; margin-bottom: 1rem; text-align: center;">
                    Klik på brikkerne i rigtig rækkefølge:
                </div>

                <!-- Chips pool -->
                <div class="sb-puzzle-chips" id="puzzle-chips"></div>

                <div class="detektiv-feedback-box" id="puzzle-feedback"></div>

                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.5rem;">
                    <button class="filter-btn" id="puzzle-reset-btn">
                        Nulstil brikker
                    </button>
                    <button class="action-btn-primary" id="puzzle-next-btn" style="display: none;">
                        Næste sætning →
                    </button>
                </div>
            `;const n=[{role:"subjekt",text:e.subjekt},{role:"verbum",text:e.verbum},{role:"smaaord",text:e.correctWord},{role:"rest",text:e.rest}].sort(()=>Math.random()-.5),c=o.querySelector("#puzzle-chips"),l=o.querySelector("#puzzle-feedback");o.querySelector("#puzzle-next-btn"),n.forEach(a=>{const i=document.createElement("button");i.className="sb-puzzle-chip",i.textContent=a.text,i.onclick=()=>{if(!m.subjekt&&a.role==="subjekt")m.subjekt=a.text,i.classList.add("used");else if(m.subjekt&&!m.verbum&&a.role==="verbum")m.verbum=a.text,i.classList.add("used");else if(m.subjekt&&m.verbum&&!m.smaaord&&a.role==="smaaord")m.smaaord=a.text,i.classList.add("used");else if(m.subjekt&&m.verbum&&m.smaaord&&!m.rest&&a.role==="rest")m.rest=a.text,i.classList.add("used");else{l.className="detektiv-feedback-box show wrong",l.innerHTML="Husk rækkefølgen: 1. Subjekt → 2. Verbum → 3. Småord → 4. Restled.";return}if(W(t),m.subjekt&&m.verbum&&m.smaaord&&m.rest){const x=t.querySelector("#puzzle-feedback"),g=t.querySelector("#puzzle-next-btn");x&&(x.className="detektiv-feedback-box show correct",x.innerHTML=`<strong>Korrekt opbygget!</strong> "${e.subjekt} ${e.verbum} ${e.correctWord} ${e.rest}".`),g&&(g.style.display="inline-flex"),u(`${e.subjekt} ${e.verbum} ${e.correctWord} ${e.rest}`)}},c.appendChild(i)}),o.querySelector("#puzzle-reset-btn").onclick=()=>{m={subjekt:null,verbum:null,smaaord:null,rest:null},W(t)},o.querySelector("#puzzle-next-btn").onclick=()=>{le=1,J=(J+1)%ie.length,m={subjekt:null,verbum:null,smaaord:null,rest:null},W(t)}}r.appendChild(o),t.appendChild(r)}const E=[{dialog:'A: "Er denne plads i kantinen optaget?"<br>B: "Nej, du sætter dig ______!"',options:["bare","slet","altid"],correct:"bare",feedback:'"Bare" bruges her som en høflig og venlig tilladelse: "Tag roligt plads!"'},{dialog:'A: "Har chefen sendt referatet ud endnu?"<br>B: "Ja, hun har ______ sendt det på mail til alle."',options:["vist","godt","slet"],correct:"vist",feedback:'"Vist" viser, at taleren husker eller har hørt det udefra uden 100% garanti.'},{dialog:'A: "Skal du have mælk i kaffen?"<br>B: "Nej tak, jeg drikker den ______ helt sort."',options:["helst","jo","da"],correct:"helst",feedback:'"Helst" udtrykker personens klare førstevalg og stærkeste præference.'},{dialog:'A: "Jeg er så nervøs for eksamen i morgen!"<br>B: "Tag det roligt, det skal ______ gå fint!"',options:["nok","vel","vist"],correct:"nok",feedback:'"Det skal nok gå" er den klassiske danske måde at trøste og berolige på.'},{dialog:'A: "Hvorfor har du ikke paraply med?"<br>B: "Det behøver jeg ikke, det regner ______ ikke i dag!"',options:["jo","nok","vel"],correct:"jo",feedback:'"Jo" henviser til, at himlen er blå, og det er åbenlyst for begge parter.'},{dialog:'A: "Du har prøvet at køre med den nye metro før, ______?"<br>B: "Ja, det har jeg mange gange."',options:["vel","nok","vist"],correct:"vel",feedback:'"Vel" appellerer til modtageren om bekræftelse ("ikke sandt?").'},{dialog:'A: "Må jeg tage det sidste stykke wienerbrød?"<br>B: "Ja, det må du ______ gerne!"',options:["da","vel","vist"],correct:"da",feedback:'"Da" viser selvfølgelighed og fjerner enhver form for tøven eller beskedenhed.'},{dialog:'A: "Hvor blev bussen af? Den er ti minutter forsinket."<br>B: "______ den er gået i stykker på vejen?"',options:["Mon","Bare","Lige"],correct:"Mon",feedback:'"Mon" indleder en undren eller et retorisk spørgsmål ("gad vide om...").'},{dialog:'A: "Undskyld, kan du ______ holde døren et øjeblik?"<br>B: "Selvfølgelig, værsgo!"',options:["lige","sgu","engang"],correct:"lige",feedback:'"Lige" er det uundværlige høflighedsord, der blødgør anmodninger på dansk.'},{dialog:'A: "Jeg kan virkelig ikke lide sild."<br>B: "Nej, det kan jeg ______ ikke!"',options:["heller","hellere","helst"],correct:"heller",feedback:'"Heller ikke" bruges til at udtrykke enighed i en benægtelse.'},{dialog:'A: "Hvor er Maria i dag?"<br>B: "Hun er ______ blevet syg, sagde Peter."',options:["vist","nok","vel"],correct:"vist",feedback:'"Vist" angiver, at oplysningen stammer fra en ekstern kilde (Peter).'},{dialog:'A: "Vidste kollegerne om flytningen?"<br>B: "Nej, ikke ______ ledelsen vidste det."',options:["engang","heller","ellers"],correct:"engang",feedback:'"Ikke engang" forstærker overraskelsen over, at ingen vidste det (not even).'},{dialog:'A: "Det er en virkelig svær grammatisk regel!"<br>B: "Ja, jeg ved ______ at den kræver meget øvelse."',options:["godt","sgu","mon"],correct:"godt",feedback:'"Jeg ved godt" viser anerkendelse, indrømmelse og forståelse.'},{dialog:'A: "Skynd dig at tage sko på!"<br>B: "Hvorfor?"<br>A: "______ kommer vi for sent til toget!"',options:["Ellers","Heller","Bare"],correct:"Ellers",feedback:'"Ellers" udtrykker konsekvensen, hvis man ikke skynder sig.'}];let h=0,Z=0,T=new Array(E.length).fill(null);function de(t){t.innerHTML="";const e=document.createElement("div");e.className="kontekst-container";const r=E[h],o=T[h]!==null;e.innerHTML=`
            <div class="progress-header">
                <span>Spørgsmål ${h+1} af ${E.length}</span>
                <span>Score: ${Z} / ${E.length}</span>
            </div>

            <div class="progress-bar-wrap">
                <div class="progress-bar-fill" style="width: ${(h+1)/E.length*100}%;"></div>
            </div>

            <div class="detektiv-card">
                <div class="detektiv-context-tag">Hverdagssamtale</div>
                <div style="font-size: 1.45rem; color: white; line-height: 1.8; margin-bottom: 2rem; background: rgba(15, 23, 42, 0.7); padding: 1.4rem; border-radius: 14px; border-left: 5px solid var(--adv-primary, #3B82F6);">
                    ${r.dialog}
                </div>

                <div class="detektiv-options-grid" id="kontekst-opts"></div>
                <div class="detektiv-feedback-box ${o?"show "+(T[h]===r.correct?"correct":"wrong"):""}" id="kontekst-feedback">
                    ${o?T[h]===r.correct?`<strong>Korrekt!</strong> ${r.feedback}`:`<strong>Ikke helt:</strong> ${r.feedback}`:""}
                </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center;">
                <button class="filter-btn" id="kontekst-prev-btn" ${h===0?'disabled style="opacity: 0.4;"':""}>
                    ← Forrige
                </button>
                <button class="action-btn-primary" id="kontekst-next-btn">
                    ${h<E.length-1?"Næste spørgsmål →":"Se resultat / start forfra"}
                </button>
            </div>
        `;const n=e.querySelector("#kontekst-opts"),c=e.querySelector("#kontekst-feedback");r.options.forEach(l=>{const a=document.createElement("button");a.className=`detektiv-opt-btn ${o?l===r.correct?"correct":l===T[h]?"wrong":"":""}`,a.textContent=l,a.onclick=()=>{T[h]===null&&(T[h]=l,l===r.correct?(Z++,a.classList.add("correct"),c.className="detektiv-feedback-box show correct",c.innerHTML=`<strong>Korrekt!</strong> ${r.feedback}`,u(r.dialog.replace(/<[^>]*>?/gm," ").replace("______",l))):(a.classList.add("wrong"),c.className="detektiv-feedback-box show wrong",c.innerHTML=`<strong>Ikke helt:</strong> ${r.feedback}`),e.querySelector(".progress-header span:last-child").textContent=`Score: ${Z} / ${E.length}`)},n.appendChild(a)}),e.querySelector("#kontekst-prev-btn").onclick=()=>{h>0&&(h--,de(t))},e.querySelector("#kontekst-next-btn").onclick=()=>{h<E.length-1?h++:(h=0,Z=0,T=new Array(E.length).fill(null)),de(t)},t.appendChild(e)}xe(V&&(V.subPath||V.tab)?V.subPath||V.tab:"vrimmel"),K.appendChild(F)}export{Ye as renderAdverbierSmaaordView};
