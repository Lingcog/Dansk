/**
 * KlodsHansKeySentenceBridge.js
 *
 * Scenediagram ("Nøglesætningsbro") til Scene 1 i Klods-Hans.
 * Placerer de grammatiske elementer rumligt på en teaterscene med de 6 kognitive
 * grundfunktioner (Tid · Aktivitet · Bestemmer · Beskrivelse · Person · Modtager)
 * oversat til brugerens sprog (alle 18 sprog inkl. RTL):
 *   - Bagtæppe (Tid):             En dag
 *   - Venstre scene (Person):     den (Bestemmer) · gamle (Beskrivelse) · far (Person)
 *   - Midt i spotlys (Aktivitet): fortalte  [V2]
 *   - Højre scene (Modtager):     dem
 *
 * I Lag 1 ("Ord") er selve ordene på rent dansk, mens funktionerne står på brugerens sprog,
 * og klik på scenens elementer hopper direkte til ordklasse-fanen.
 * I Lag 2 ("Sætningsdele") samles sætningen i 4 tydelige sætningsled med oversatte blokke.
 *
 * Stil: Kølig skandinavisk minimalisme, nul Unicode-emojis.
 */

const RTL_LANGS = new Set(['ar', 'fa', 'ur', 'ps']);

const LANG_LABELS = {
    da: 'Dansk',
    en: 'English',
    de: 'Deutsch',
    es: 'Español',
    pt: 'Português',
    tr: 'Türkçe',
    ar: 'العربية',
    fa: 'فارسی',
    ku: 'Kurdî',
    ur: 'اردو',
    ps: 'پښتو',
    ru: 'Русский',
    uk: 'Українська',
    zh: '中文',
    vi: 'Tiếng Việt',
    sq: 'Shqip',
    th: 'ไทย',
    ne: 'नेपाली'
};

// Sprogdata for alle 18 sprog: spørgsmål + de 6 funktioner (Tid · Aktivitet · Bestemmer · Beskrivelse · Person · Modtager)
const STAGE_I18N = {
    da: {
        kickerOrd: 'Scenediagram · Ord på scenen',
        kickerParts: 'Scenediagram · Sætningsdele på scenen',
        subOrd: 'Klik på et element på scenen for at åbne ordklassen',
        subParts: 'Hver plads på scenen besvarer et universelt spørgsmål',
        backdrop: { q: 'HVORNÅR?', fn: 'Tid', block: 'En dag' },
        actor: { q: 'HVEM?', fn: 'Person', block: 'den gamle far' },
        action: { q: 'HVAD SKETE DER?', fn: 'Aktivitet', block: 'fortalte' },
        receiver: { q: 'TIL HVEM?', fn: 'Modtager', block: 'dem' },
        wordRoles: { art: 'Bestemmer', adj: 'Beskrivelse', noun: 'Person' },
        orderLabel: 'Dansk rækkefølge (V2):',
        footNote: 'På scenen udfører personen aktiviteten over for modtageren - men når tid (1) står først på dansk, låses aktiviteten altid på plads 2.'
    },
    en: {
        kickerOrd: 'Stage Diagram · Words on Stage',
        kickerParts: 'Stage Diagram · Sentence Parts on Stage',
        subOrd: 'Click any element on stage to open its word class',
        subParts: 'Each place on stage answers a universal human question',
        backdrop: { q: 'WHEN?', fn: 'Time', block: 'One day' },
        actor: { q: 'WHO?', fn: 'Person', block: 'the old father' },
        action: { q: 'WHAT HAPPENED?', fn: 'Action', block: 'told' },
        receiver: { q: 'TO WHOM?', fn: 'Receiver', block: 'them' },
        wordRoles: { art: 'Determiner', adj: 'Description', noun: 'Person' },
        orderLabel: 'Danish word order (V2):',
        footNote: 'On the mental stage, the person performs the action for the receiver - in Danish, when time (1) opens the sentence, the action stays locked in position 2.'
    },
    de: {
        kickerOrd: 'Bühnendiagramm · Wörter auf der Bühne',
        kickerParts: 'Bühnendiagramm · Satzglieder auf der Bühne',
        subOrd: 'Klicke auf ein Element auf der Bühne',
        subParts: 'Jeder Platz auf der Bühne beantwortet eine Grundfrage',
        backdrop: { q: 'WANN?', fn: 'Zeit', block: 'Eines Tages' },
        actor: { q: 'WER?', fn: 'Person', block: 'der alte Vater' },
        action: { q: 'WAS GESCHAH?', fn: 'Aktivität', block: 'erzählte' },
        receiver: { q: 'WEM?', fn: 'Empfänger', block: 'ihnen' },
        wordRoles: { art: 'Bestimmer', adj: 'Beschreibung', noun: 'Person' },
        orderLabel: 'Dänische Wortstellung (V2):',
        footNote: 'Wenn die Zeit (1) am Satzanfang steht, bleibt die Aktivität im Dänischen fest auf Position 2.'
    },
    es: {
        kickerOrd: 'Diagrama de escena · Palabras',
        kickerParts: 'Diagrama de escena · Partes de la oración',
        subOrd: 'Haz clic en un elemento del escenario',
        subParts: 'Cada lugar en el escenario responde a una pregunta universal',
        backdrop: { q: '¿CUÁNDO?', fn: 'Tiempo', block: 'Un día' },
        actor: { q: '¿QUIÉN?', fn: 'Persona', block: 'el viejo padre' },
        action: { q: '¿QUÉ PASÓ?', fn: 'Actividad', block: 'contó' },
        receiver: { q: '¿A QUIÉN?', fn: 'Receptor', block: 'a ellos' },
        wordRoles: { art: 'Determinante', adj: 'Descripción', noun: 'Persona' },
        orderLabel: 'Orden danés (V2):',
        footNote: 'Cuando el tiempo (1) abre la frase, la actividad en danés se mantiene siempre en posición 2.'
    },
    pt: {
        kickerOrd: 'Diagrama de cena · Palavras',
        kickerParts: 'Diagrama de cena · Partes da frase',
        subOrd: 'Clique num elemento no palco',
        subParts: 'Cada lugar no palco responde a uma pergunta universal',
        backdrop: { q: 'QUANDO?', fn: 'Tempo', block: 'Um dia' },
        actor: { q: 'QUEM?', fn: 'Pessoa', block: 'o velho pai' },
        action: { q: 'O QUE ACONTECEU?', fn: 'Atividade', block: 'contou' },
        receiver: { q: 'A QUEM?', fn: 'Recetor', block: 'a eles' },
        wordRoles: { art: 'Determinante', adj: 'Descrição', noun: 'Pessoa' },
        orderLabel: 'Ordem dinamarquesa (V2):',
        footNote: 'Quando o tempo (1) inicia a frase, a atividade em dinamarquês fica sempre na posição 2.'
    },
    tr: {
        kickerOrd: 'Sahne Diyagramı · Kelimeler',
        kickerParts: 'Sahne Diyagramı · Cümle Ögeleri',
        subOrd: 'Kelime türünü açmak için sahnedeki bir ögeye tıkla',
        subParts: 'Sahnedeki her yer evrensel bir soruyu yanıtlar',
        backdrop: { q: 'NE ZAMAN?', fn: 'Zaman', block: 'Bir gün' },
        actor: { q: 'KİM?', fn: 'Kişi', block: 'yaşlı baba' },
        action: { q: 'NE OLDU?', fn: 'Eylem', block: 'anlattı' },
        receiver: { q: 'KİME?', fn: 'Alıcı', block: 'onlara' },
        wordRoles: { art: 'Belirleyici', adj: 'Açıklama', noun: 'Kişi' },
        orderLabel: 'Danca söz dizimi (V2):',
        footNote: 'Zaman (1) cümle başında olduğunda, Dancada eylem her zaman 2. sırada kalır.'
    },
    ar: {
        kickerOrd: 'مخطط المشهد · الكلمات على المسرح',
        kickerParts: 'مخطط المشهد · أجزاء الجملة على المسرح',
        subOrd: 'انقر على أي عنصر في المشهد لفتح نوع الكلمة',
        subParts: 'كل مكان على المسرح يجيب عن سؤال إنساني واحد',
        backdrop: { q: 'متى؟', fn: 'الزمن', block: 'ذات يوم' },
        actor: { q: 'من؟', fn: 'الشخص', block: 'الأب العجوز' },
        action: { q: 'ماذا حدث؟', fn: 'النشاط', block: 'أخبر' },
        receiver: { q: 'لمن؟', fn: 'المتلقّي', block: 'لهم' },
        wordRoles: { art: 'أداة تعريف', adj: 'وصف', noun: 'شخص' },
        orderLabel: 'ترتيب الجملة الدنماركية (V2):',
        footNote: 'عندما يبدأ الزمن (1) الجملة في الدنماركية، يبقى النشاط دائماً في الموقع الثاني (2).'
    },
    fa: {
        kickerOrd: 'نمودار صحنه · واژه‌ها روی صحنه',
        kickerParts: 'نمودار صحنه · اجزای جمله روی صحنه',
        subOrd: 'روی هر بخش صحنه کلیک کنید',
        subParts: 'هر جایگاه روی صحنه به یک پرسش همگانی پاسخ می‌دهد',
        backdrop: { q: 'کی؟', fn: 'زمان', block: 'یک روز' },
        actor: { q: 'چه کسی؟', fn: 'شخص', block: 'پدر پیر' },
        action: { q: 'چه اتفاقی افتاد؟', fn: 'فعالیت', block: 'گفت' },
        receiver: { q: 'به چه کسی؟', fn: 'گیرنده', block: 'به آن‌ها' },
        wordRoles: { art: 'تعیین‌کننده', adj: 'توصیف', noun: 'شخص' },
        orderLabel: 'ترتيب واژگان دانمارکی (V2):',
        footNote: 'وقتی زمان (1) در آغاز جمله می‌آید، فعالیت در دانمارکی همیشه در جایگاه دوم (2) می‌ماند.'
    },
    ku: {
        kickerOrd: 'Dîyagrama Sehneyê · Peyv',
        kickerParts: 'Dîyagrama Sehneyê · Beşên Hevokê',
        subOrd: 'Li ser hêmanekê li ser sehneyê bikirtîne',
        subParts: 'Her cihê li ser sehneyê bersiva pirsekê dide',
        backdrop: { q: 'KENGÎ?', fn: 'Dem', block: 'Rojekê' },
        actor: { q: 'KÎ?', fn: 'Kes', block: 'bavê kal' },
        action: { q: 'ÇI BÛ?', fn: 'Çalakî', block: 'got' },
        receiver: { q: 'JI KÊ RE?', fn: 'Wergir', block: 'ji wan re' },
        wordRoles: { art: 'Diyarker', adj: 'Danasîn', noun: 'Kes' },
        orderLabel: 'Rêza danîmarkî (V2):',
        footNote: 'Dema ku dem (1) li pêşiyê be, çalakî di danîmarkî de her tim li cihê 2 dimîne.'
    },
    ur: {
        kickerOrd: 'اسٹیج ڈایاگرام · الفاظ',
        kickerParts: 'اسٹیج ڈایاگرام · جملے کے حصے',
        subOrd: 'اسٹیج پر کسی بھی حصے پر کلک کریں',
        subParts: 'اسٹیج کی ہر جگہ ایک بنیادی سوال کا جواب دیتی ہے',
        backdrop: { q: 'کب؟', fn: 'وقت', block: 'ایک دن' },
        actor: { q: 'کون؟', fn: 'شخص', block: 'بوڑھے باپ نے' },
        action: { q: 'کیا ہوا؟', fn: 'عمل', block: 'بتایا' },
        receiver: { q: 'کس کو؟', fn: 'وصول کنندہ', block: 'ان کو' },
        wordRoles: { art: 'متعین کنندہ', adj: 'وضاحت', noun: 'شخص' },
        orderLabel: 'ڈینش ترتیب (V2):',
        footNote: 'جب وقت (1) جملے کے شروع میں آئے تو ڈینش میں عمل ہمیشہ دوسری جگہ (2) رہتا ہے۔'
    },
    ps: {
        kickerOrd: 'د صحنې ډیاګرام · کلمې',
        kickerParts: 'د صحنې ډیاګرام · د جملې برخې',
        subOrd: 'په صحنه کې پر هرې برخې کلیک وکړئ',
        subParts: 'په صحنه کې هر ځای یوې بنسټیزې پوښتنې ته ځواب وايي',
        backdrop: { q: 'کله؟', fn: 'وخت', block: 'یوه ورځ' },
        actor: { q: 'څوک؟', fn: 'شخص', block: 'بوډا پلار' },
        action: { q: 'څه وشول؟', fn: 'کړنه', block: 'وویل' },
        receiver: { q: 'چا ته؟', fn: 'ترلاسه کوونکی', block: 'هغوی ته' },
        wordRoles: { art: 'ټاکونکی', adj: 'تشرېح', noun: 'شخص' },
        orderLabel: 'ډنمارکي ترتیب (V2):',
        footNote: 'کله چې وخت (1) په پیل کې راشي، کړنه په ډنمارکي کې تل په ۲م ځای کې پاتې کېږي.'
    },
    ru: {
        kickerOrd: 'Схема сцены · Слова на сцене',
        kickerParts: 'Схема сцены · Члены предложения',
        subOrd: 'Нажмите на элемент сцены, чтобы открыть часть речи',
        subParts: 'Каждое место на сцене отвечает на универсальный вопрос',
        backdrop: { q: 'КОГДА?', fn: 'Время', block: 'Однажды' },
        actor: { q: 'КТО?', fn: 'Человек', block: 'старый отец' },
        action: { q: 'ЧТО СЛУЧИЛОСЬ?', fn: 'Действие', block: 'рассказал' },
        receiver: { q: 'КОМУ?', fn: 'Получатель', block: 'им' },
        wordRoles: { art: 'Определитель', adj: 'Описание', noun: 'Человек' },
        orderLabel: 'Датский порядок слов (V2):',
        footNote: 'Когда время (1) стоит в начале, действие в датском всегда остаётся на 2-м месте.'
    },
    uk: {
        kickerOrd: 'Схема сцены · Слова на сцені',
        kickerParts: 'Схема сцени · Члени речення',
        subOrd: 'Натисніть на елемент сцени, щоб відкрити частину мови',
        subParts: 'Кожне місце на сцені відповідає на універсальне питання',
        backdrop: { q: 'КОЛИ?', fn: 'Час', block: 'Одного дня' },
        actor: { q: 'ХТО?', fn: 'Особа', block: 'старий батько' },
        action: { q: 'ЩО СТАЛОСЯ?', fn: 'Дія', block: 'розповів' },
        receiver: { q: 'КОМУ?', fn: 'Отримувач', block: 'їм' },
        wordRoles: { art: 'Визначник', adj: 'Опис', noun: 'Особа' },
        orderLabel: 'Данський порядок слів (V2):',
        footNote: 'Коли час (1) стоїть на початку, дія в данській завжди лишається на 2-му місці.'
    },
    zh: {
        kickerOrd: '舞台图示 · 舞台上的词',
        kickerParts: '舞台图示 · 舞台上的句子成分',
        subOrd: '点击舞台上的任意元素打开对应词类',
        subParts: '舞台上的每个位置都回答一个通用问题',
        backdrop: { q: '什么时候？', fn: '时间', block: '有一天' },
        actor: { q: '谁？', fn: '人物', block: '老父亲' },
        action: { q: '发生了什么？', fn: '动作', block: '告诉了' },
        receiver: { q: '对谁？', fn: '接收者', block: '他们' },
        wordRoles: { art: '限定词', adj: '描述', noun: '人物' },
        orderLabel: '丹麦语语序 (V2)：',
        footNote: '当时间 (1) 放在句首时，丹麦语动作必须固定在第 2 位。'
    },
    vi: {
        kickerOrd: 'Sơ đồ sân khấu · Từ loại',
        kickerParts: 'Sơ đồ sân khấu · Thành phần câu',
        subOrd: 'Nhấn vào một vị trí trên sân khấu để mở từ loại',
        subParts: 'Mỗi vị trí trên sân khấu trả lời một câu hỏi chung',
        backdrop: { q: 'KHI NÀO?', fn: 'Thời gian', block: 'Một ngày nọ' },
        actor: { q: 'AI?', fn: 'Người', block: 'người cha già' },
        action: { q: 'CHUYỆN GÌ XẢY RA?', fn: 'Hành động', block: 'kể' },
        receiver: { q: 'CHO AI?', fn: 'Người nhận', block: 'họ' },
        wordRoles: { art: 'Từ xác định', adj: 'Mô tả', noun: 'Người' },
        orderLabel: 'Trật tự câu tiếng Đan Mạch (V2):',
        footNote: 'Khi thời gian (1) đứng đầu câu, hành động tiếng Đan Mạch luôn ở vị trí số 2.'
    },
    sq: {
        kickerOrd: 'Diagrami i skenës · Fjalët',
        kickerParts: 'Diagrami i skenës · Gjymtyrët e fjalisë',
        subOrd: 'Kliko një element në skenë për të hapur klasën e fjalës',
        subParts: 'Çdo vend në skenë i përgjigjet një pyetjeje universale',
        backdrop: { q: 'KUR?', fn: 'Koha', block: 'Një ditë' },
        actor: { q: 'KUSH?', fn: 'Person', block: 'babai i vjetër' },
        action: { q: 'ÇFARË NDODHI?', fn: 'Aktivitet', block: 'tregoi' },
        receiver: { q: 'KUJT?', fn: 'Marrës', block: 'atyre' },
        wordRoles: { art: 'Përcaktues', adj: 'Përshkrim', noun: 'Person' },
        orderLabel: 'Rendi danez (V2):',
        footNote: 'Kur koha (1) vjen e para, aktiviteti në danisht mbetet gjithmonë në vendin 2.'
    },
    th: {
        kickerOrd: 'แผนภาพเวที · ชนิดของคำ',
        kickerParts: 'แผนภาพเวที · ส่วนประกอบของประโยค',
        subOrd: 'คลิกที่ตำแหน่งบนเวทีเพื่อเปิดชนิดของคำ',
        subParts: 'แต่ละตำแหน่งบนเวทีตอบคำถามพื้นฐานของมนุษย์',
        backdrop: { q: 'เมื่อไหร่?', fn: 'เวลา', block: 'วันหนึ่ง' },
        actor: { q: 'ใคร?', fn: 'บุคคล', block: 'พ่อชรา' },
        action: { q: 'เกิดอะไรขึ้น?', fn: 'กิจกรรม', block: 'เล่า' },
        receiver: { q: 'ให้ใคร?', fn: 'ผู้รับ', block: 'พวกเขา' },
        wordRoles: { art: 'คำชี้เฉพาะ', adj: 'คำอธิบาย', noun: 'บุคคล' },
        orderLabel: 'ลำดับคำภาษาเดนมาร์ก (V2):',
        footNote: 'เมื่อเวลา (1) อยู่ต้นประโยค กิจกรรมในภาษาเดนมาร์กจะอยู่ตำแหน่งที่ 2 เสมอ'
    },
    ne: {
        kickerOrd: 'मञ्च चित्र · शब्दहरू',
        kickerParts: 'मञ्च चित्र · वाक्यका भागहरू',
        subOrd: 'शब्द वर्ग खोल्न मञ्चको कुनै भागमा क्लिक गर्नुहोस्',
        subParts: 'मञ्चको हरेक स्थानले एउटा आधारभूत प्रश्नको उत्तर दिन्छ',
        backdrop: { q: 'कहिले?', fn: 'समय', block: 'एक दिन' },
        actor: { q: 'को?', fn: 'व्यक्ति', block: 'बूढा बुबाले' },
        action: { q: 'के भयो?', fn: 'गतिविधि', block: 'भने' },
        receiver: { q: 'कसलाई?', fn: 'प्राप्तकर्ता', block: 'उनीहरूलाई' },
        wordRoles: { art: 'निर्धारक', adj: 'वर्णन', noun: 'व्यक्ति' },
        orderLabel: 'डेनिस क्रम (V2):',
        footNote: 'जब समय (1) सुरुमा आउँछ, डेनिस भाषामा गतिविधि सधैँ दोस्रो स्थान (2) मा रहन्छ।'
    }
};

// Scene 2 nøglesætning: "Så viste han dem en død krage." (oversatte blokke til alle 18 sprog)
const SCENE_2_BLOCKS = {
    da: { backdrop: 'Så', actor: 'han (dem)', action: 'viste', receiver: 'en død krage', thingLabel: 'Ting / dyr', whatQ: 'HVAD?' },
    en: { backdrop: 'Then', actor: 'he (them)', action: 'showed', receiver: 'a dead crow', thingLabel: 'Thing', whatQ: 'WHAT?' },
    de: { backdrop: 'Dann', actor: 'er (ihnen)', action: 'zeigte', receiver: 'eine tote Krähe', thingLabel: 'Ding', whatQ: 'WAS?' },
    es: { backdrop: 'Entonces', actor: 'él (les)', action: 'mostró', receiver: 'un cuervo muerto', thingLabel: 'Cosa', whatQ: '¿QUÉ?' },
    pt: { backdrop: 'Então', actor: 'ele (lhes)', action: 'mostrou', receiver: 'um corvo morto', thingLabel: 'Coisa', whatQ: 'O QUÊ?' },
    tr: { backdrop: 'Sonra', actor: 'o (onlara)', action: 'gösterdi', receiver: 'ölü bir karga', thingLabel: 'Nesne', whatQ: 'NE?' },
    ar: { backdrop: 'ثمّ', actor: 'هو (لهم)', action: 'أرى', receiver: 'غراباً ميتاً', thingLabel: 'شيء', whatQ: 'ماذا؟' },
    fa: { backdrop: 'سپس', actor: 'او (به آن‌ها)', action: 'نشان داد', receiver: 'کلاغی مرده', thingLabel: 'چیز', whatQ: 'چه چیزی؟' },
    ku: { backdrop: 'Paşê', actor: 'wî (ji wan re)', action: 'nîşan da', receiver: 'qirikeke mirî', thingLabel: 'Tişt', whatQ: 'ÇI?' },
    ur: { backdrop: 'پھر', actor: 'اس نے (ان کو)', action: 'دکھایا', receiver: 'ایک مرا ہوا کوا', thingLabel: 'چیز', whatQ: 'کیا؟' },
    ps: { backdrop: 'بیا', actor: 'هغه (هغوی ته)', action: 'وښود', receiver: 'یو مړ کارغه', thingLabel: 'شی', whatQ: 'څه؟' },
    ru: { backdrop: 'Затем', actor: 'он (им)', action: 'показал', receiver: 'мёртвую ворону', thingLabel: 'Предмет', whatQ: 'ЧТО?' },
    uk: { backdrop: 'Потім', actor: 'він (їм)', action: 'показав', receiver: 'мертву ворону', thingLabel: 'Річ', whatQ: 'ЩО?' },
    zh: { backdrop: '然后', actor: '他（给他们）', action: '展示了', receiver: '一只死乌鸦', thingLabel: '事物', whatQ: '什么？' },
    vi: { backdrop: 'Rồi', actor: 'anh ấy (cho họ)', action: 'cho xem', receiver: 'một con quạ chết', thingLabel: 'Vật', whatQ: 'CÁI GÌ?' },
    sq: { backdrop: 'Pastaj', actor: 'ai (atyre)', action: 'tregoi', receiver: 'një sorrë të ngordhur', thingLabel: 'Send', whatQ: 'ÇFARË?' },
    th: { backdrop: 'แล้ว', actor: 'เขา (ให้พวกเขา)', action: 'โชว์', receiver: 'อีกาตายหนึ่งตัว', thingLabel: 'สิ่งของ', whatQ: 'อะไร?' },
    ne: { backdrop: 'त्यसपछि', actor: 'उनले (उनीहरूलाई)', action: 'देखाए', receiver: 'एउटा मरेको काग', thingLabel: 'वस्तु', whatQ: 'के?' }
};

// Grantræet nøglesætninger for Scene 1, 2 og 3 (oversatte blokke til engelsk + dansk)
const GRANTRAEET_SCENES = {
    0: {
        da: { backdrop: 'En decemberdag', actor: 'mændene', action: 'fældede', receiver: 'det unge grantræ', chips: ['det', 'unge', 'grantræ'] },
        en: { backdrop: 'One December day', actor: 'the men', action: 'felled', receiver: 'the young fir tree' }
    },
    1: {
        da: { backdrop: 'I aften', actor: 'pigerne', action: 'tændte', receiver: 'de små lys', chips: ['de', 'små', 'lys'] },
        en: { backdrop: 'Tonight', actor: 'the girls', action: 'lit', receiver: 'the small candles' }
    },
    2: {
        da: { backdrop: 'Næste morgen', actor: 'de', action: 'slæbte', receiver: 'det gamle træ', chips: ['det', 'gamle', 'træ'] },
        en: { backdrop: 'The next morning', actor: 'they', action: 'dragged', receiver: 'the old tree' }
    }
};

// Smok Wawelski (Polsk) nøglesætninger for Del 1, 2 og 3 med dansk støtte
const SMOK_WAWELSKI_SCENES = {
    0: {
        da: {
            backdrop: 'Codziennie rano',
            backdropQ: 'HVORNÅR?',
            backdropFn: 'Tid',
            actor: 'smok',
            action: 'zjadał',
            receiver: 'białe owce',
            chips: ['białe', 'owce']
        },
        en: { backdrop: 'Hver morgen', actor: 'dragen', action: 'spiste', receiver: 'hvide får' }
    },
    1: {
        da: {
            backdropSvo: 'przed ciemną jaskinią',
            backdropSvoQ: 'HVOR?',
            backdropSvoFn: 'Sted/Tid',
            backdrop: 'Wieczorem',
            backdropQ: 'HVORNÅR?',
            backdropFn: 'Tid',
            actor: 'Skuba',
            keepActorCase: true,
            action: 'położył',
            receiverSvo: 'białą owcę',
            receiver: 'białą owcę przed jaskinią',
            chips: ['białą', 'owcę']
        },
        en: {
            backdropSvo: 'foran den mørke hule',
            backdrop: 'Om aftenen',
            actor: 'Skuba',
            action: 'lagde',
            receiverSvo: 'et hvidt får',
            receiver: 'et hvidt får foran hulen'
        }
    },
    2: {
        da: {
            backdrop: 'Nad rzeką Wisłą',
            backdropQ: 'HVOR?',
            backdropFn: 'Sted',
            actor: 'smok',
            action: 'pił',
            receiver: 'zimną wodę',
            chips: ['zimną', 'wodę']
        },
        en: { backdrop: 'Ved floden Wisła', actor: 'dragen', action: 'drak', receiver: 'koldt vand' }
    }
};

// Bazyliszek (Polsk B1) nøglesætninger for Del 1, 2 og 3 med dansk støtte
const BAZYLISZEK_SCENES = {
    0: {
        da: {
            backdrop: 'Pod starym domem',
            backdropQ: 'HVOR?',
            backdropFn: 'Sted',
            actor: 'straszny bazyliszek',
            action: 'mieszkał',
            receiver: 'w ciemnej piwnicy',
            chips: ['w ciemnej', 'piwnicy']
        },
        en: { backdrop: 'Under det gamle hus', actor: 'den skræmmende basilisk', action: 'boede', receiver: 'i den mørke kælder' }
    },
    1: {
        da: {
            backdrop: 'Przed swoją twarzą',
            backdropQ: 'HVOR?',
            backdropFn: 'Sted',
            actor: 'mądry chłopiec',
            action: 'trzymał',
            receiver: 'wielkie lustro',
            chips: ['wielkie', 'lustro']
        },
        en: { backdrop: 'Foran sit ansigt', actor: 'den kloge dreng', action: 'holdt', receiver: 'et stort spejl' }
    },
    2: {
        da: {
            backdrop: 'Na jasnym rynku',
            backdropQ: 'HVOR?',
            backdropFn: 'Sted',
            actor: 'cała Warszawa',
            action: 'świętowała',
            receiver: 'odwagę Maćka',
            chips: ['odwagę', 'Maćka']
        },
        en: { backdrop: 'På det lyse torv', actor: 'hele Warszawa', action: 'fejrede', receiver: 'Macieks mod' }
    }
};

// Lech, Czech i Rus (Polsk B2–C1) nøglesætninger for Del 1, 2 og 3 med dansk støtte
const LECH_CZECH_RUS_SCENES = {
    0: {
        da: {
            backdrop: 'Wśród puszcz',
            backdropQ: 'HVOR?',
            backdropFn: 'Sted',
            actor: 'trzej bracia',
            action: 'szukali',
            receiver: 'własnej ojczyzny',
            chips: ['własnej', 'ojczyzny']
        },
        en: { backdrop: 'Blandt urskovene', actor: 'de tre brødre', action: 'søgte', receiver: 'et eget fædreland' }
    },
    1: {
        da: {
            backdrop: 'O zachodzie słońca',
            backdropQ: 'HVORNÅR?',
            backdropFn: 'Tid',
            actor: 'biały orzeł',
            action: 'unosił się',
            receiver: 'nad starym dębem',
            chips: ['nad starym', 'dębem']
        },
        en: { backdrop: 'Ved solnedgang', actor: 'en hvid ørn', action: 'svævede', receiver: 'over den gamle eg' }
    },
    2: {
        da: {
            backdrop: 'Na zielonym wzgórzu',
            backdropQ: 'HVOR?',
            backdropFn: 'Sted',
            actor: 'mądry Lech',
            action: 'założył',
            receiver: 'gród Gniezno',
            chips: ['gród', 'Gniezno']
        },
        en: { backdrop: 'På den grønne høj', actor: 'den kloge Lech', action: 'grundlagde', receiver: 'borgen Gniezno' }
    }
};

/**
 * Opretter Scenediagrammet (Nøglesætningsbroen) til Klods-Hans, Grantræet eller polske eventyr.
 * Returnerer et DOM-element med metoden `setMode('ord' | 'saetningsdele')`.
 */
export function createKeySentenceBridge({ storyId = 'klods_hans', sceneIndex = 0, lang = 'da', supportOn = true, onPickCategory = null, onPickPart = null, onSwitchLayer = null } = {}) {
    let mode = 'ord';
    let collapsed = true;
    let activePartKey = null;
    // Følger brugerens valgte app-sprog (eller 'en' ved dansk som støttesprog), når støttesprog er slået til i Opgaver til scenen.
    const userLang = (lang && STAGE_I18N[lang] && lang !== 'da') ? lang : 'en';
    let displayLang = supportOn ? userLang : 'da';
    const isGrantraeet = storyId === 'grantraeet';
    const isPolish = storyId === 'smok_wawelski' || storyId === 'bazyliszek' || storyId === 'lech_czech_rus';
    const isS2 = !isGrantraeet && !isPolish && sceneIndex === 1;
    const isRightPackage = isS2 || isGrantraeet || isPolish;
    const spotId = `hcStageSpot_${storyId}_${sceneIndex}`;
    const floorId = `hcFloorGrad_${storyId}_${sceneIndex}`;
    const arrowId = `hcStageArrow_${storyId}_${sceneIndex}`;

    const wrap = document.createElement('div');
    wrap.className = 'hc-ks-bridge';

    function render() {
        const isParts = mode === 'saetningsdele';
        const t = isPolish ? (STAGE_I18N.da || STAGE_I18N.en) : (STAGE_I18N[displayLang] || STAGE_I18N.en);
        const s2b = isPolish ? (SCENE_2_BLOCKS.da || SCENE_2_BLOCKS.en) : (SCENE_2_BLOCKS[displayLang] || SCENE_2_BLOCKS.en);
        const grScene = isGrantraeet
            ? (GRANTRAEET_SCENES[sceneIndex] || GRANTRAEET_SCENES[0])
            : (storyId === 'lech_czech_rus'
                ? (LECH_CZECH_RUS_SCENES[sceneIndex] || LECH_CZECH_RUS_SCENES[0])
                : (storyId === 'bazyliszek'
                    ? (BAZYLISZEK_SCENES[sceneIndex] || BAZYLISZEK_SCENES[0])
                    : (storyId === 'smok_wawelski'
                        ? (SMOK_WAWELSKI_SCENES[sceneIndex] || SMOK_WAWELSKI_SCENES[0])
                        : null)));
        const isNonDa = displayLang !== 'da';
        const isRtl = RTL_LANGS.has(displayLang);
        const dirAttr = isRtl ? 'rtl' : 'ltr';

        const daBackdropInv = grScene
            ? ((!isParts && grScene.da.backdropSvo) ? grScene.da.backdropSvo : grScene.da.backdrop)
            : (isS2 ? 'Så' : 'En dag');
        const daActorInv = grScene ? grScene.da.actor : (isS2 ? 'han (dem)' : 'den gamle far');
        const daAction = grScene ? grScene.da.action : (isS2 ? 'viste' : 'fortalte');
        const daReceiver = grScene
            ? ((!isParts && grScene.da.receiverSvo) ? grScene.da.receiverSvo : grScene.da.receiver)
            : (isS2 ? 'en død krage' : 'dem');
        const rightChips = grScene ? grScene.da.chips : ['en', 'død', 'krage'];

        const backdropQ = (isPolish && grScene)
            ? ((!isParts && grScene.da.backdropSvoQ) ? grScene.da.backdropSvoQ : (grScene.da.backdropQ || t.backdrop.q))
            : t.backdrop.q;
        const backdropFn = (isPolish && grScene)
            ? ((!isParts && grScene.da.backdropSvoFn) ? grScene.da.backdropSvoFn : (grScene.da.backdropFn || t.backdrop.fn))
            : t.backdrop.fn;

        // I Lag 1 (1. Ord): normal, ligefrem ordstilling (1. Subjekt -> 2. Verbum -> 3. Objekt -> 4. Tid/Sted)
        // I Lag 2 (2. Sætningsdele):
        //   - Dansk: inversion med tid først (1. Tid -> 2. Verbum (V2) -> 3. Subjekt -> 4. Objekt)
        //   - Polsk (Smok / Bazyliszek): ingen tvungen V2 (1. Tid/Sted -> 2. Subjekt -> 3. Verbum -> 4. Objekt)
        const capFirst = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
        const lowFirst = (s) => s ? s.charAt(0).toLowerCase() + s.slice(1) : s;
        const daBackdrop = isParts ? daBackdropInv : lowFirst(daBackdropInv);
        const daActor = (grScene && grScene.da.keepActorCase)
            ? daActorInv
            : (isParts ? daActorInv : capFirst(daActorInv));

        const posBackdrop = isParts ? '1' : '4';
        const posActor = isParts ? (isPolish ? '2' : '3') : '1';
        const posAction = isParts ? (isPolish ? '3' : 'V2') : '2';
        const posReceiver = isParts ? '4' : '3';

        const orderSlot1 = isParts ? { text: `1. ${daBackdrop}  →`, color: '#7dd3fc' } : { text: `1. ${daActor}  →`, color: '#86efac' };
        const orderSlot2 = (isParts && isPolish)
            ? { text: `2. ${daActor}  →`, color: '#86efac' }
            : { text: `2. ${daAction}  →`, color: '#fca5a5' };
        const orderSlot3 = isParts
            ? (isPolish ? { text: `3. ${daAction}  →`, color: '#fca5a5' } : { text: `3. ${daActor}  →`, color: '#86efac' })
            : { text: `3. ${daReceiver}  →`, color: isRightPackage ? '#86efac' : '#f9a8d4' };
        const orderSlot4 = isParts ? { text: `4. ${daReceiver}`, color: isRightPackage ? '#86efac' : '#f9a8d4' } : { text: `4. ${daBackdrop}`, color: '#7dd3fc' };

        const trBackdrop = grScene
            ? ((!isParts && grScene.en.backdropSvo) ? grScene.en.backdropSvo : grScene.en.backdrop)
            : (isS2 ? s2b.backdrop : t.backdrop.block);
        const trActor = grScene ? grScene.en.actor : (isS2 ? s2b.actor : t.actor.block);
        const trAction = grScene ? grScene.en.action : (isS2 ? s2b.action : t.action.block);
        const trReceiver = grScene
            ? ((!isParts && grScene.en.receiverSvo) ? grScene.en.receiverSvo : grScene.en.receiver)
            : (isS2 ? s2b.receiver : t.receiver.block);

        const orderLabelText = isPolish
            ? (isParts ? 'Polsk (uden V2):' : 'Polsk (SVO):')
            : t.orderLabel;
        const footNoteText = isPolish
            ? 'På polsk er grundrækkefølgen Person → Aktivitet → Modtager (SVO), og når tid eller sted (1) står først, behøver verbet ikke at stå på plads 2 som på dansk.'
            : t.footNote;

        const rightQ = isRightPackage ? s2b.whatQ : t.receiver.q;
        const rightFn = isRightPackage ? s2b.thingLabel : t.receiver.fn;
        const leftTab = (isS2 || (isGrantraeet && sceneIndex === 2)) ? 'pronominer' : 'substantiver';
        const rightTab = isRightPackage ? 'substantiver' : 'pronominer';

        wrap.classList.toggle('is-collapsed', collapsed);
        wrap.classList.toggle('mode-parts', isParts);

        wrap.innerHTML = `
            <div class="hc-ks-head">
                <div class="hc-ks-title-group">
                    <span class="hc-ks-kicker">${isParts ? t.kickerParts : t.kickerOrd}</span>
                    <span class="hc-ks-sub" dir="${dirAttr}">${isParts ? t.subParts : t.subOrd}</span>
                </div>
                <div class="hc-ks-controls">
                    <button type="button" class="hc-ks-toggle-btn" aria-expanded="${!collapsed}">
                        ${collapsed ? 'Vis scene' : 'Skjul'}
                    </button>
                </div>
            </div>

            ${collapsed ? '' : `
                <div class="hc-stage-wrap">
                    <svg class="hc-stage-svg" viewBox="0 0 640 278" role="img" aria-label="Scenediagram for nøglesætningen">
                        <defs>
                            <radialGradient id="${spotId}" cx="50%" cy="22%" r="54%">
                                <stop offset="0%" stop-color="#f87171" stop-opacity="0.16"/>
                                <stop offset="65%" stop-color="#7ec4ce" stop-opacity="0.04"/>
                                <stop offset="100%" stop-color="#0f141b" stop-opacity="0"/>
                            </radialGradient>
                            <linearGradient id="${floorId}" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="#141b24"/>
                                <stop offset="100%" stop-color="#1b2430"/>
                            </linearGradient>
                            <marker id="${arrowId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7ec4ce"/>
                            </marker>
                        </defs>

                        <!-- Sceneramme / Proscenium -->
                        <rect x="6" y="6" width="628" height="222" rx="14" fill="#0f141b" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>
                        <!-- Perspektiv-scenegulv -->
                        <polygon points="28,220 96,90 544,90 612,220" fill="url(#${floorId})" stroke="rgba(203,213,225,0.14)" stroke-width="1"/>
                        <!-- Diskrete gulvlinjer for dybde -->
                        <line x1="74" y1="132" x2="566" y2="132" stroke="rgba(203,213,225,0.05)" stroke-width="1"/>
                        <line x1="50" y1="176" x2="590" y2="176" stroke="rgba(203,213,225,0.05)" stroke-width="1"/>
                        <!-- Spotlys-kegle på midterscenen (Aktivitet) -->
                        <polygon points="274,78 366,78 414,220 226,220" fill="url(#${spotId})"/>

                        <!-- 1. BAGTÆPPE: TID -->
                        <g class="hc-stage-slot slot-adv" data-tab-key="adverbier" tabindex="0" role="button">
                            <rect x="138" y="14" width="364" height="62" rx="10" fill="#131c26" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.72"/>
                            <!-- Lille ur-ikon -->
                            <circle cx="164" cy="45" r="10" fill="none" stroke="#7dd3fc" stroke-width="1.5"/>
                            <path d="M 164 39 L 164 45 L 169 47" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
                            <!-- Plads-badge (Tid: 4 i 1. Ord / 1 i 2. Sætningsdele) -->
                            <circle cx="484" cy="30" r="9" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1"/>
                            <text x="484" y="33.5" text-anchor="middle" fill="#bae6fd" font-size="9.5" font-weight="800">${posBackdrop}</text>

                            <text x="320" y="30" text-anchor="middle" fill="#7dd3fc" font-size="9.8" font-weight="800" letter-spacing="0.04em">${backdropQ}  ·  ${backdropFn}</text>
                            <text x="320" y="${isParts && isNonDa ? 50 : 55}" text-anchor="middle" fill="#f8fafc" font-size="${daBackdrop.length > 18 ? 14 : 16}" font-weight="800">${daBackdrop}</text>
                            ${isParts && isNonDa ? `<text x="320" y="67" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="600">${trBackdrop}</text>` : ''}
                        </g>

                        <!-- 2. VENSTRE SCENE: PERSON -->
                        <g class="hc-stage-slot slot-sub" data-tab-key="${leftTab}" tabindex="0" role="button">
                            <rect x="34" y="102" width="194" height="106" rx="11" fill="#141e1c" stroke="#4ade80" stroke-width="1.5" stroke-opacity="0.72"/>
                            <!-- Minimalistisk person-silhuet -->
                            <circle cx="54" cy="121" r="4.8" fill="none" stroke="#4ade80" stroke-width="1.5"/>
                            <path d="M 46 134 C 46 129, 62 129, 62 134" fill="none" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round"/>
                            <!-- Plads-badge (Subjekt: 1 i 1. Ord / 3 i 2. Sætningsdele) -->
                            <circle cx="212" cy="118" r="9" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1"/>
                            <text x="212" y="121.5" text-anchor="middle" fill="#bbf7d0" font-size="9.5" font-weight="800">${posActor}</text>

                            <text x="131" y="121" text-anchor="middle" fill="#86efac" font-size="9.2" font-weight="800" letter-spacing="0.03em">${t.actor.q}</text>
                            <text x="131" y="135" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="700">${t.actor.fn}</text>

                            ${isParts || isRightPackage ? `
                                <text x="131" y="${isParts && isNonDa ? 165 : 173}" text-anchor="middle" fill="#f8fafc" font-size="${daActor.length > 15 ? 13.5 : 16}" font-weight="800">${daActor}</text>
                                ${isParts && isNonDa ? `<text x="131" y="188" text-anchor="middle" fill="#cbd5e1" font-size="${trActor.length > 18 ? 10.2 : 11.5}" font-weight="600">${trActor}</text>` : ''}
                            ` : `
                                <!-- I Scene 1 Ord-tilstand: 3 klikbare del-brikker (Bestemmer · Beskrivelse · Person) -->
                                <g class="hc-stage-subchip" data-tab-key="substantiver">
                                    <rect x="41" y="146" width="58" height="48" rx="6" fill="#1b2430" stroke="#64748b" stroke-width="1"/>
                                    <text x="70" y="166" text-anchor="middle" fill="#e2e8f0" font-size="12.5" font-weight="700">den</text>
                                    <text x="70" y="182" text-anchor="middle" fill="#94a3b8" font-size="7.8">${t.wordRoles.art}</text>
                                </g>
                                <g class="hc-stage-subchip" data-tab-key="adjektiver">
                                    <rect x="103" y="146" width="62" height="48" rx="6" fill="#231f16" stroke="#fbbf24" stroke-width="1.3"/>
                                    <text x="134" y="166" text-anchor="middle" fill="#fef3c7" font-size="12.5" font-weight="800">gamle</text>
                                    <text x="134" y="182" text-anchor="middle" fill="#fcd34d" font-size="7.8">${t.wordRoles.adj}</text>
                                </g>
                                <g class="hc-stage-subchip" data-tab-key="substantiver">
                                    <rect x="169" y="146" width="52" height="48" rx="6" fill="#15241c" stroke="#4ade80" stroke-width="1.3"/>
                                    <text x="195" y="166" text-anchor="middle" fill="#dcfce7" font-size="12.5" font-weight="800">far</text>
                                    <text x="195" y="182" text-anchor="middle" fill="#86efac" font-size="7.8">${t.wordRoles.noun}</text>
                                </g>
                            `}
                        </g>

                        <!-- Handlingspil: Person -> Aktivitet -->
                        <line x1="230" y1="155" x2="250" y2="155" stroke="#7ec4ce" stroke-width="2" marker-end="url(#${arrowId})"/>

                        <!-- 3. MIDTSCENE I SPOTLYS: AKTIVITET (V2) -->
                        <g class="hc-stage-slot slot-vrb" data-tab-key="verber" tabindex="0" role="button">
                            <rect x="254" y="96" width="144" height="114" rx="12" fill="#21161a" stroke="#f87171" stroke-width="2"/>
                            <!-- Plads-badge (Verbum: 2 i 1. Ord / V2 i 2. Sætningsdele) -->
                            <rect x="366" y="104" width="24" height="17" rx="5" fill="rgba(248,113,113,0.22)" stroke="#f87171" stroke-width="1"/>
                            <text x="378" y="116" text-anchor="middle" fill="#fecaca" font-size="9" font-weight="800">${posAction}</text>

                            <text x="326" y="121" text-anchor="middle" fill="#fca5a5" font-size="8.8" font-weight="800" letter-spacing="0.03em">${t.action.q}</text>
                            <text x="326" y="136" text-anchor="middle" fill="#e2e8f0" font-size="9.8" font-weight="700">${t.action.fn}</text>
                            <text x="326" y="${isParts && isNonDa ? 166 : 174}" text-anchor="middle" fill="#ffffff" font-size="${daAction.length > 9 ? 15.5 : 18}" font-weight="800">${daAction}</text>
                            ${isParts && isNonDa ? `<text x="326" y="190" text-anchor="middle" fill="#fecaca" font-size="12" font-weight="600">${trAction}</text>` : ''}
                        </g>

                        <!-- Handlingspil: Aktivitet -> Modtager / Ting -->
                        <line x1="400" y1="155" x2="424" y2="155" stroke="#7ec4ce" stroke-width="2" marker-end="url(#${arrowId})"/>

                        <!-- 4. HØJRE SCENE: MODTAGER / TING -->
                        <g class="hc-stage-slot slot-pro" data-tab-key="${rightTab}" tabindex="0" role="button">
                            <rect x="428" y="102" width="184" height="106" rx="11" fill="#211622" stroke="${isRightPackage ? '#4ade80' : '#f472b6'}" stroke-width="1.5" stroke-opacity="0.72"/>
                            <!-- Plads-badge (Objekt: 3 i 1. Ord / 4 i 2. Sætningsdele) -->
                            <circle cx="596" cy="118" r="9" fill="${isRightPackage ? 'rgba(74,222,128,0.16)' : 'rgba(244,114,182,0.16)'}" stroke="${isRightPackage ? '#4ade80' : '#f472b6'}" stroke-width="1"/>
                            <text x="596" y="121.5" text-anchor="middle" fill="${isRightPackage ? '#bbf7d0' : '#fbcfe8'}" font-size="9.5" font-weight="800">${posReceiver}</text>

                            <text x="520" y="121" text-anchor="middle" fill="${isRightPackage ? '#86efac' : '#f9a8d4'}" font-size="9.2" font-weight="800" letter-spacing="0.03em">${rightQ}</text>
                            <text x="520" y="135" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="700">${rightFn}</text>

                            ${!isParts && isRightPackage ? (rightChips.length === 2 ? `
                                <!-- I Ord-tilstand (Polsk uden kendeord): 2 klikbare del-brikker (Beskrivelse · Ting) -->
                                <g class="hc-stage-subchip" data-tab-key="adjektiver">
                                    <rect x="440" y="146" width="76" height="48" rx="6" fill="#231f16" stroke="#fbbf24" stroke-width="1.3"/>
                                    <text x="478" y="166" text-anchor="middle" fill="#fef3c7" font-size="12.5" font-weight="800">${rightChips[0]}</text>
                                    <text x="478" y="182" text-anchor="middle" fill="#fcd34d" font-size="7.8">${t.wordRoles.adj}</text>
                                </g>
                                <g class="hc-stage-subchip" data-tab-key="substantiver">
                                    <rect x="524" y="146" width="76" height="48" rx="6" fill="#15241c" stroke="#4ade80" stroke-width="1.3"/>
                                    <text x="562" y="166" text-anchor="middle" fill="#dcfce7" font-size="12.5" font-weight="800">${rightChips[1]}</text>
                                    <text x="562" y="182" text-anchor="middle" fill="#86efac" font-size="7.8">${s2b.thingLabel}</text>
                                </g>
                            ` : `
                                <!-- I Ord-tilstand: 3 klikbare del-brikker (Bestemmer · Beskrivelse · Ting) -->
                                <g class="hc-stage-subchip" data-tab-key="substantiver">
                                    <rect x="434" y="146" width="52" height="48" rx="6" fill="#1b2430" stroke="#64748b" stroke-width="1"/>
                                    <text x="460" y="166" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">${rightChips[0]}</text>
                                    <text x="460" y="182" text-anchor="middle" fill="#94a3b8" font-size="7.5">${t.wordRoles.art}</text>
                                </g>
                                <g class="hc-stage-subchip" data-tab-key="adjektiver">
                                    <rect x="490" y="146" width="58" height="48" rx="6" fill="#231f16" stroke="#fbbf24" stroke-width="1.3"/>
                                    <text x="519" y="166" text-anchor="middle" fill="#fef3c7" font-size="12" font-weight="800">${rightChips[1]}</text>
                                    <text x="519" y="182" text-anchor="middle" fill="#fcd34d" font-size="7.5">${t.wordRoles.adj}</text>
                                </g>
                                <g class="hc-stage-subchip" data-tab-key="substantiver">
                                    <rect x="552" y="146" width="54" height="48" rx="6" fill="#15241c" stroke="#4ade80" stroke-width="1.3"/>
                                    <text x="579" y="166" text-anchor="middle" fill="#dcfce7" font-size="11.5" font-weight="800">${rightChips[2]}</text>
                                    <text x="579" y="182" text-anchor="middle" fill="#86efac" font-size="7.5">${s2b.thingLabel}</text>
                                </g>
                            `) : `
                                <text x="520" y="${isParts && isNonDa ? 165 : 173}" text-anchor="middle" fill="#f8fafc" font-size="${daReceiver.length > 18 ? 11.2 : (isRightPackage ? 14.5 : 17)}" font-weight="800">${daReceiver}</text>
                                ${isParts && isNonDa ? `<text x="520" y="188" text-anchor="middle" fill="${isRightPackage ? '#bbf7d0' : '#fbcfe8'}" font-size="${trReceiver.length > 20 ? 10.2 : 11.5}" font-weight="600">${trReceiver}</text>` : ''}
                            `}
                        </g>

                        <!-- SCENEKANT: Ordstilling (normal SVO i 1. Ord · inversion V2 / polsk uden V2 i 2. Sætningsdele) -->
                        <rect x="6" y="236" width="628" height="36" rx="9" fill="#131922" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>
                        ${isPolish ? `
                            <text x="18" y="258" font-size="9.0" font-weight="700">
                                <tspan fill="#94a3b8">${orderLabelText}  </tspan>
                                <tspan fill="${orderSlot1.color}">${orderSlot1.text}  </tspan>
                                <tspan fill="${orderSlot2.color}" font-weight="800">${orderSlot2.text}  </tspan>
                                <tspan fill="${orderSlot3.color}">${orderSlot3.text}  </tspan>
                                <tspan fill="${orderSlot4.color}">${orderSlot4.text}</tspan>
                            </text>
                        ` : `
                            <text x="18" y="258" fill="#94a3b8" font-size="9.6" font-weight="700">${orderLabelText}</text>
                            <text x="172" y="258" fill="${orderSlot1.color}" font-size="10.2" font-weight="700">${orderSlot1.text}</text>
                            <text x="292" y="258" fill="${orderSlot2.color}" font-size="10.6" font-weight="800">${orderSlot2.text}</text>
                            <text x="388" y="258" fill="${orderSlot3.color}" font-size="10.2" font-weight="700">${orderSlot3.text}</text>
                            <text x="518" y="258" fill="${orderSlot4.color}" font-size="10.2" font-weight="700">${orderSlot4.text}</text>
                        `}
                    </svg>
                </div>

                <div class="hc-ks-foot" dir="${dirAttr}">
                    <span>${footNoteText}</span>
                    ${!isParts ? `<button type="button" class="hc-ks-jump-parts">2. Sætningsdele →</button>` : ''}
                </div>
            `}
        `;

        const toggleBtn = wrap.querySelector('.hc-ks-toggle-btn');
        if (toggleBtn) {
            toggleBtn.onclick = () => {
                collapsed = !collapsed;
                render();
            };
        }

        // Klik på del-brikker inde i Person-feltet (Bestemmer / Beskrivelse / Person) stopper bobling
        wrap.querySelectorAll('.hc-stage-subchip').forEach(chip => {
            chip.onclick = (e) => {
                e.stopPropagation();
                const key = chip.dataset.tabKey;
                if (key && onPickCategory) onPickCategory(key);
            };
        });

        wrap.querySelectorAll('.hc-stage-slot').forEach(slot => {
            const key = slot.dataset.tabKey;
            slot.classList.toggle('is-active-slot', isParts && activePartKey === key);
            slot.onclick = () => {
                if (!key) return;
                if (!isParts) {
                    if (onPickCategory) onPickCategory(key);
                } else {
                    activePartKey = (activePartKey === key) ? null : key;
                    wrap.querySelectorAll('.hc-stage-slot').forEach(s => {
                        s.classList.toggle('is-active-slot', s.dataset.tabKey === activePartKey);
                    });
                    if (onPickPart) onPickPart(activePartKey);
                }
            };
        });

        const jumpPartsBtn = wrap.querySelector('.hc-ks-jump-parts');
        if (jumpPartsBtn) {
            jumpPartsBtn.onclick = () => {
                if (onSwitchLayer) onSwitchLayer('2');
            };
        }
    }

    wrap.setMode = (nextMode) => {
        const normalized = nextMode === 'saetningsdele' ? 'saetningsdele' : 'ord';
        if (mode !== normalized) {
            mode = normalized;
            render();
        }
    };

    wrap.setSupportMode = (isOn) => {
        const nextLang = isOn ? userLang : 'da';
        if (displayLang !== nextLang) {
            displayLang = nextLang;
            render();
        }
    };

    render();
    return wrap;
}
