import { grantraeetEn } from './grantraeet_i18n_en.js';
import { grantraeetG1 } from './grantraeet_i18n_g1.js';
import { grantraeetG2 } from './grantraeet_i18n_g2.js';
import { grantraeetG3 } from './grantraeet_i18n_g3.js';
import { grantraeetG4 } from './grantraeet_i18n_g4.js';

const RTL_LANGS = new Set(['ar', 'fa', 'ur', 'ps']);

const BUNDLES = {
    en: grantraeetEn,
    ...grantraeetG1,
    ...grantraeetG2,
    ...grantraeetG3,
    ...grantraeetG4
};

// Reverse lookup: English diagram descEn -> diagram key ('d0'..'d18')
const DIAGRAM_EN_TO_KEY = {};
for (const [k, v] of Object.entries(grantraeetEn.diagrams || {})) {
    DIAGRAM_EN_TO_KEY[v] = k;
}

export function registerGrantraeetBundles(map) {
    Object.assign(BUNDLES, map);
}

export function getGrantraeetSupportLang(appLang) {
    const code = String(appLang || '').toLowerCase();
    if (code && code !== 'da' && BUNDLES[code]) return code;
    return 'en';
}

export function isGrantraeetRtl(appLang) {
    return RTL_LANGS.has(getGrantraeetSupportLang(appLang));
}

export function getGrantraeetBundle(appLang) {
    const code = getGrantraeetSupportLang(appLang);
    return BUNDLES[code] || grantraeetEn;
}

const FEEDBACK_UI = {
    da: { correctLabel: 'Rigtigt!', incorrectLabel: 'Ikke helt:', nextBtn: 'Næste opgave →', seeResultBtn: 'Se resultat →' },
    en: { correctLabel: 'Correct!', incorrectLabel: 'Not quite:', nextBtn: 'Next question →', seeResultBtn: 'See result →' },
    de: { correctLabel: 'Richtig!', incorrectLabel: 'Nicht ganz:', nextBtn: 'Nächste Aufgabe →', seeResultBtn: 'Ergebnis ansehen →' },
    es: { correctLabel: '¡Correcto!', incorrectLabel: 'No del todo:', nextBtn: 'Siguiente pregunta →', seeResultBtn: 'Ver resultado →' },
    pt: { correctLabel: 'Certo!', incorrectLabel: 'Não exatamente:', nextBtn: 'Próxima pergunta →', seeResultBtn: 'Ver resultado →' },
    tr: { correctLabel: 'Doğru!', incorrectLabel: 'Tam değil:', nextBtn: 'Sonraki soru →', seeResultBtn: 'Sonucu gör →' },
    ar: { correctLabel: 'صحيح!', incorrectLabel: 'ليس تماماً:', nextBtn: 'السؤال التالي ←', seeResultBtn: 'عرض النتيجة ←' },
    fa: { correctLabel: 'درست است!', incorrectLabel: 'نه کاملاً:', nextBtn: 'سوال بعدی ←', seeResultBtn: 'مشاهده نتیجه ←' },
    ku: { correctLabel: 'Rast e!', incorrectLabel: 'Ne bi temamî:', nextBtn: 'Pirsa din →', seeResultBtn: 'Encamê bibîne →' },
    ur: { correctLabel: 'درست!', incorrectLabel: 'بالکل نہیں:', nextBtn: 'اگلا سوال ←', seeResultBtn: 'نتیجہ دیکھیں ←' },
    ps: { correctLabel: 'سمه ده!', incorrectLabel: 'پوره نه:', nextBtn: 'بله پوښتنه ←', seeResultBtn: 'پایله وګورئ ←' },
    ru: { correctLabel: 'Верно!', incorrectLabel: 'Не совсем:', nextBtn: 'Следующий вопрос →', seeResultBtn: 'Показать результат →' },
    uk: { correctLabel: 'Правильно!', incorrectLabel: 'Не зовсім:', nextBtn: 'Наступне питання →', seeResultBtn: 'Переглянути результат →' },
    sq: { correctLabel: 'Saktë!', incorrectLabel: 'Jo plotësisht:', nextBtn: 'Pyetja tjetër →', seeResultBtn: 'Shiko rezultatin →' },
    zh: { correctLabel: '正确！', incorrectLabel: '不太对：', nextBtn: '下一题 →', seeResultBtn: '查看结果 →' },
    vi: { correctLabel: 'Đúng rồi!', incorrectLabel: 'Chưa hẳn:', nextBtn: 'Câu tiếp theo →', seeResultBtn: 'Xem kết quả →' },
    th: { correctLabel: 'ถูกต้อง!', incorrectLabel: 'ยังไม่ถูกทีเดียว:', nextBtn: 'ข้อถัดไป →', seeResultBtn: 'ดูผลลัพธ์ →' },
    ne: { correctLabel: 'सही!', incorrectLabel: 'ठ्याक्कै होइन:', nextBtn: 'अर्को प्रश्न →', seeResultBtn: 'नतिजा हेर्नुहोस् →' }
};

export function getGrantraeetUi(appLang) {
    const code = getGrantraeetSupportLang(appLang);
    const ui = (BUNDLES[code] && BUNDLES[code].ui) || grantraeetEn.ui;
    const isDaApp = String(appLang || '').toLowerCase() === 'da';
    const fb = FEEDBACK_UI[isDaApp ? 'da' : code] || FEEDBACK_UI.en;
    return {
        lang: code,
        dir: RTL_LANGS.has(code) ? 'rtl' : 'ltr',
        tag: ui.tag || code.toUpperCase(),
        supportOn: isDaApp ? 'Støtte: Til' : (ui.supportOn || grantraeetEn.ui.supportOn),
        daOnly: isDaApp ? 'Kun dansk' : (ui.daOnly || grantraeetEn.ui.daOnly),
        supportTitle: isDaApp ? 'Slå støttesprog i mindre skrift til/fra' : (ui.supportTitle || `${ui.tag || code.toUpperCase()} · ${ui.supportOn || 'Support'}`),
        tasksTitle: isDaApp ? 'Opgaver til scenen' : (ui.tasksTitle || grantraeetEn.ui.tasksTitle),
        tasksSubtitle: isDaApp ? 'Træn ord, ordklasser og sætningsdele fra denne scene:' : (ui.tasksSubtitle || grantraeetEn.ui.tasksSubtitle),
        inTextAbove: isDaApp ? 'I teksten ovenfor:' : (ui.inTextAbove || grantraeetEn.ui.inTextAbove),
        correctLabel: fb.correctLabel,
        incorrectLabel: fb.incorrectLabel,
        nextBtn: fb.nextBtn,
        seeResultBtn: fb.seeResultBtn,
        reflTitle: isDaApp ? 'Spørgsmål du kan tænke over' : (ui.reflTitle || grantraeetEn.ui.reflTitle),
        reflIntro: ui.reflIntro || grantraeetEn.ui.reflIntro,
        reflWritePrompt: ui.reflWritePrompt || grantraeetEn.ui.reflWritePrompt,
        reflDrawerLabel: isDaApp ? 'Spørgsmål du kan tænke over · 4 refleksioner' : (ui.reflDrawerLabel || grantraeetEn.ui.reflDrawerLabel)
    };
}

export function getGrantraeetDiagramDesc(descEn, appLang) {
    if (!descEn) return '';
    const key = DIAGRAM_EN_TO_KEY[descEn];
    if (!key) return descEn;
    const bundle = getGrantraeetBundle(appLang);
    return (bundle.diagrams && bundle.diagrams[key]) || descEn;
}

export function getGrantraeetTaskSupport(q, appLang) {
    if (!q) return { promptSupport: '', optionsSupport: null, explanationSupport: '' };
    const bundle = getGrantraeetBundle(appLang);
    const tr = (bundle.questions && q.id && bundle.questions[q.id]) || null;
    return {
        promptSupport: (tr && tr.p) || q.promptEn || '',
        optionsSupport: (tr && Array.isArray(tr.o) && tr.o.length === (q.options || []).length)
            ? tr.o
            : (q.optionsEn || null),
        explanationSupport: (tr && tr.e) || q.explanationEn || ''
    };
}

export function getGrantraeetCatDesc(sectionIndex, catKey, fallbackEn, appLang) {
    const bundle = getGrantraeetBundle(appLang);
    const key = `s${sectionIndex + 1}_${catKey}`;
    return (bundle.catDescs && bundle.catDescs[key]) || fallbackEn || '';
}

export function getGrantraeetReflection(qNum, appLang) {
    const bundle = getGrantraeetBundle(appLang);
    const key = `q${qNum}`;
    return (bundle.reflection && bundle.reflection[key]) || grantraeetEn.reflection[key] || null;
}

const READING_FLOW_UI = {
    da: {
        readHint: 'Læs replikkerne sætning for sætning og tryk på de ord du ikke forstår.',
        nextSentenceBtn: 'Jeg forstår sætningen – Næste sætning',
        nextSentenceHint: 'Tryk når du har forstået sætningen og er klar til at gå videre i handlingen.'
    },
    en: {
        readHint: 'Read the text sentence by sentence and tap the words you do not understand.',
        nextSentenceBtn: 'I understand the sentence – Next sentence',
        nextSentenceHint: 'Tap when you have understood the sentence and are ready to move on in the story.'
    },
    de: {
        readHint: 'Lies den Text Satz für Satz und tippe auf die Wörter, die du nicht verstehst.',
        nextSentenceBtn: 'Ich verstehe den Satz – Nächster Satz',
        nextSentenceHint: 'Tippe, wenn du den Satz verstanden hast und bereit bist, in der Geschichte weiterzugehen.'
    },
    es: {
        readHint: 'Lee el texto frase por frase y toca las palabras que no entiendas.',
        nextSentenceBtn: 'Entiendo la frase – Siguiente frase',
        nextSentenceHint: 'Toca cuando hayas entendido la frase y estés listo para continuar con la historia.'
    },
    pt: {
        readHint: 'Lê o texto frase a frase e toca nas palavras que não compreendes.',
        nextSentenceBtn: 'Compreendo a frase – Próxima frase',
        nextSentenceHint: 'Toca quando tiveres compreendido a frase e estiveres pronto para continuar na história.'
    },
    tr: {
        readHint: 'Metni cümle cümle oku ve anlamadığın kelimelere dokun.',
        nextSentenceBtn: 'Cümleyi anlıyorum – Sonraki cümle',
        nextSentenceHint: 'Cümleyi anladığında ve hikâyede ilerlemeye hazır olduğunda dokun.'
    },
    ar: {
        readHint: 'اقرأ النص جملةً تلو الأخرى واضغط على الكلمات التي لا تفهمها.',
        nextSentenceBtn: 'أفهم الجملة – الجملة التالية',
        nextSentenceHint: 'اضغط عندما تفهم الجملة وتكون مستعداً للمتابعة في القصة.'
    },
    fa: {
        readHint: 'متن را جمله به جمله بخوانید و روی کلماتی که نمی‌فهمید بزنید.',
        nextSentenceBtn: 'جمله را می‌فهمم – جمله بعدی',
        nextSentenceHint: 'وقتی جمله را فهمیدید و آماده ادامه داستان هستید، اینجا بزنید.'
    },
    ku: {
        readHint: 'Nivîsê hevok bi hevok bixwîne û li peyvên ku tu fêm nakî bitikîne.',
        nextSentenceBtn: 'Ez hevokê fêm dikim – Hevoka din',
        nextSentenceHint: 'Dema ku te hevok fêm kir û tu amade yî di çîrokê de pêş ve biçî, bitikîne.'
    },
    ur: {
        readHint: 'متن کو جملہ بہ جملہ پڑھیں اور جن الفاظ کو آپ نہیں سمجھتے ان پر ٹیپ کریں۔',
        nextSentenceBtn: 'میں جملہ سمجھ گیا/گئی – اگلا جملہ',
        nextSentenceHint: 'جب آپ جملہ سمجھ جائیں اور کہانی میں آگے بڑھنے کے لیے تیار ہوں تو ٹیپ کریں۔'
    },
    ps: {
        readHint: 'متن جمله په جمله ولولئ او پر هغو کلمو کلیک وکړئ چې نه پرې پوهېږئ.',
        nextSentenceBtn: 'زه په جمله پوهېږم – بله جمله',
        nextSentenceHint: 'کله چې په جمله پوه شوئ او د کیسې د دوام لپاره چمتو یاست، کلیک وکړئ.'
    },
    ru: {
        readHint: 'Читай текст предложение за предложением и нажимай на слова, которые не понимаешь.',
        nextSentenceBtn: 'Я понимаю предложение – Следующее предложение',
        nextSentenceHint: 'Нажми, когда поймёшь предложение и будешь готов(а) идти дальше по сюжету.'
    },
    uk: {
        readHint: 'Читай текст речення за реченням і натискай на слова, яких не розумієш.',
        nextSentenceBtn: 'Я розумію речення – Наступне речення',
        nextSentenceHint: 'Натисни, коли зрозумієш речення і будеш готовий(а) рухатися далі за сюжетом.'
    },
    sq: {
        readHint: 'Lexoje tekstin fjali pas fjalie dhe prek fjalët që nuk i kupton.',
        nextSentenceBtn: 'E kuptoj fjalinë – Fjalia tjetër',
        nextSentenceHint: 'Prek kur ta kesh kuptuar fjalinë dhe të jesh gati të vazhdosh me ngjarjen.'
    },
    zh: {
        readHint: '逐句阅读文本，并点击你不理解的词语。',
        nextSentenceBtn: '我理解这句话 – 下一句',
        nextSentenceHint: '当你理解了这句话并准备好继续阅读故事时，请点击这里。'
    },
    vi: {
        readHint: 'Đọc văn bản từng câu một và chạm vào những từ bạn chưa hiểu.',
        nextSentenceBtn: 'Tôi hiểu câu này – Câu tiếp theo',
        nextSentenceHint: 'Chạm khi bạn đã hiểu câu này và sẵn sàng tiếp tục câu chuyện.'
    },
    th: {
        readHint: 'อ่านข้อความทีละประโยคและแตะคำที่คุณไม่เข้าใจ',
        nextSentenceBtn: 'ฉันเข้าใจประโยคนี้แล้ว – ประโยคถัดไป',
        nextSentenceHint: 'แตะเมื่อคุณเข้าใจประโยคนี้และพร้อมที่จะไปต่อในเนื้อเรื่อง'
    },
    ne: {
        readHint: 'पाठ वाक्य-वाक्य गरेर पढ्नुहोस् र नबुझेका शब्दहरूमा ट्याप गर्नुहोस्।',
        nextSentenceBtn: 'मैले यो वाक्य बुझेँ – अर्को वाक्य',
        nextSentenceHint: 'तपाईंले वाक्य बुझेपछि र कथामा अगाडि बढ्न तयार भएपछि ट्याप गर्नुहोस्।'
    }
};

export function getHCReadingFlowUi(appLang) {
    const code = String(appLang || 'da').toLowerCase();
    const strings = READING_FLOW_UI[code] || READING_FLOW_UI.da;
    const isRtl = RTL_LANGS.has(code);
    return {
        ...strings,
        dir: isRtl ? 'rtl' : 'ltr',
        arrow: isRtl ? '←' : '→'
    };
}
