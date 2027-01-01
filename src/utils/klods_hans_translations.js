import { klodsHansEn } from './klods_hans_i18n_en.js';
import { klodsHansG1 } from './klods_hans_i18n_g1.js';
import { klodsHansG2 } from './klods_hans_i18n_g2.js';
import { klodsHansG3 } from './klods_hans_i18n_g3.js';
import { klodsHansG4 } from './klods_hans_i18n_g4.js';
import { getGrantraeetSupportLang, getGrantraeetDiagramDesc, getGrantraeetCatDesc } from './grantraeet_translations.js';

const KH_BUNDLES = {
    en: klodsHansEn,
    ...klodsHansG1,
    ...klodsHansG2,
    ...klodsHansG3,
    ...klodsHansG4
};

// Extra diagram descriptions specific to Klods-Hans (not in grantraeet_i18n)
const KH_EXTRA_DIAGRAMS = {
    'The DOER of the action - usually stands before or right next to the verb (Jeg taler, Han red, Den sprang, Det havde, De lo).': {
        en: 'The DOER of the action - usually stands before or right next to the verb (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        de: 'Der HANDELNDE – steht meist vor oder direkt neben dem Verb (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        es: 'Quien REALIZA la acción: suele ir antes o justo al lado del verbo (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        pt: 'Quem PRATICA a ação – normalmente fica antes ou logo ao lado do verbo (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        tr: 'Eylemi YAPAN kişi – genellikle fiilden önce veya hemen yanında durur (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        ar: 'الفاعل (من يقوم بالفعل) – يأتي عادةً قبل الفعل أو بجانبه مباشرةً (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        fa: 'انجام‌دهنده کار (فاعل) – معمولاً پیش از فعل یا دقیقاً کنار آن می‌آید (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        ku: 'Kiroxê çalakiyê (kirde) – bi gelemperî berî lêkerê an rasterast li kêleka wê tê (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        ur: 'کام کرنے والا (فاعل) – عام طور پر فعل سے پہلے یا بالکل ساتھ آتا ہے (Jeg taler, Han red, Den sprang, Det havde, De lo)۔',
        ps: 'د عمل کوونکی (فاعل) – معمولاً له فعل مخکې یا سمدستي ورسره څنګ ته راځي (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        ru: 'Тот, кто ВЫПОЛНЯЕТ действие – обычно стоит перед глаголом или сразу рядом с ним (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        uk: 'Той, хто ВИКОНУЄ дію – зазвичай стоїть перед дієсловом або поруч із ним (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        sq: 'Ai që KRYEN veprimin – zakonisht qëndron para ose menjëherë pranë foljes (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        zh: '动作的执行者（主语）——通常位于动词之前或紧挨着动词（Jeg taler, Han red, Den sprang, Det havde, De lo）。',
        vi: 'Người THỰC HIỆN hành động – thường đứng trước hoặc ngay cạnh động từ (Jeg taler, Han red, Den sprang, Det havde, De lo).',
        th: 'ผู้กระทำกริยา (ประธาน) – มักอยู่หน้าหรือติดกับคำกริยา (Jeg taler, Han red, Den sprang, Det havde, De lo)',
        ne: 'कार्य गर्ने व्यक्ति (कर्ता) – सामान्यतया क्रियाभन्दा अगाडि वा ठीक छेउमा आउँछ (Jeg taler, Han red, Den sprang, Det havde, De lo)।'
    },
    'The RECEIVER of the action - stands after the verb or a preposition (giv mig, lo af ham, kiggede på dem).': {
        en: 'The RECEIVER of the action - stands after the verb or a preposition (giv mig, lo af ham, kiggede på dem).',
        de: 'Der EMPFÄNGER der Handlung – steht nach dem Verb oder einer Präposition (giv mig, lo af ham, kiggede på dem).',
        es: 'Quien RECIBE la acción: va después del verbo o de una preposición (giv mig, lo af ham, kiggede på dem).',
        pt: 'Quem RECEBE a ação – fica depois do verbo ou de uma preposição (giv mig, lo af ham, kiggede på dem).',
        tr: 'Eylemden ETKİLENEN kişi – fiilden veya bir edattan sonra gelir (giv mig, lo af ham, kiggede på dem).',
        ar: 'المفعول به (متلقي الفعل) – يأتي بعد الفعل أو بعد حرف جر (giv mig, lo af ham, kiggede på dem).',
        fa: 'دریافت‌کننده کار (مفعول) – پس از فعل یا حرف اضافه می‌آید (giv mig, lo af ham, kiggede på dem).',
        ku: 'Wergirê çalakiyê (berkar) – piştî lêkerê an daçekekê tê (giv mig, lo af ham, kiggede på dem).',
        ur: 'کام کا اثر قبول کرنے والا (مفعول) – فعل یا حرفِ جار کے بعد آتا ہے (giv mig, lo af ham, kiggede på dem)۔',
        ps: 'د عمل اخیستونکی (مفعول) – له فعل یا سربل وروسته راځي (giv mig, lo af ham, kiggede på dem).',
        ru: 'Тот, на кого НАПРАВЛЕНО действие – стоит после глагола или предлога (giv mig, lo af ham, kiggede på dem).',
        uk: 'Той, на кого СПРЯМОВАНА дія – стоїть після дієслова або прийменника (giv mig, lo af ham, kiggede på dem).',
        sq: 'Ai që MERR veprimin – qëndron pas foljes ose pas një parafjale (giv mig, lo af ham, kiggede på dem).',
        zh: '动作的承受者（宾语）——位于动词或介词之后（giv mig, lo af ham, kiggede på dem）。',
        vi: 'Người NHẬN hành động (tân ngữ) – đứng sau động từ hoặc giới từ (giv mig, lo af ham, kiggede på dem).',
        th: 'ผู้ถูกกระทำ (กรรม) – อยู่หลังคำกริยาหรือคำบุพบท (giv mig, lo af ham, kiggede på dem)',
        ne: 'कार्यको प्रभाव पर्ने व्यक्ति (कर्म) – क्रिया वा नामयोगी पछि आउँछ (giv mig, lo af ham, kiggede på dem)।'
    },
    'Refers back to the subject itself (satte sig, sin egen jakke) and matches gender: en-words (min/din/sin) vs. et-words (mit/dit/sit).': {
        en: 'Refers back to the subject itself (satte sig, sin egen jakke) and matches gender: en-words (min/din/sin) vs. et-words (mit/dit/sit).',
        de: 'Verweist auf das Subjekt selbst zurück (satte sig, sin egen jakke) und richtet sich nach dem Geschlecht: en-Wörter (min/din/sin) vs. et-Wörter (mit/dit/sit).',
        es: 'Se refiere al propio sujeto (satte sig, sin egen jakke) y concuerda con el género: palabras con en (min/din/sin) frente a et (mit/dit/sit).',
        pt: 'Refere-se ao próprio sujeito (satte sig, sin egen jakke) e concorda com o género: palavras com en (min/din/sin) vs. et (mit/dit/sit).',
        tr: 'Öznenin kendisine geri döner (satte sig, sin egen jakke) ve cinsiyete uyar: en-kelimeleri (min/din/sin) ile et-kelimeleri (mit/dit/sit).',
        ar: 'يعود على الفاعل نفسه (satte sig, sin egen jakke) ويطابق الجنس النحوي: كلمات en تأخذ (min/din/sin) وكلمات et تأخذ (mit/dit/sit).',
        fa: 'به خود فاعل برمی‌گردد (satte sig, sin egen jakke) و با جنس اسم هماهنگ می‌شود: کلمات en با (min/din/sin) و کلمات et با (mit/dit/sit).',
        ku: 'Li kirdeyê bi xwe vedigere (satte sig, sin egen jakke) û li gorî zayendê diguhere: peyvên en (min/din/sin) û peyvên et (mit/dit/sit).',
        ur: 'خود فاعل کی طرف اشارہ کرتا ہے (satte sig, sin egen jakke) اور جنس کے مطابق بدلتا ہے: en-الفاظ (min/din/sin) بمقابلہ et-الفاظ (mit/dit/sit)۔',
        ps: 'بېرته خپل فاعل ته اشاره کوي (satte sig, sin egen jakke) او له جنس سره سمون خوري: en-کلمې (min/din/sin) او et-کلمې (mit/dit/sit).',
        ru: 'Указывает обратно на само подлежащее (satte sig, sin egen jakke) и согласуется по роду: слова с en (min/din/sin) и слова с et (mit/dit/sit).',
        uk: 'Вказує назад на сам підмет (satte sig, sin egen jakke) і узгоджується за родом: слова з en (min/din/sin) та слова з et (mit/dit/sit).',
        sq: 'I referohet vetë kryefjalës (satte sig, sin egen jakke) dhe përshtatet me gjininë: fjalët me en (min/din/sin) kundrejt et (mit/dit/sit).',
        zh: '指回主语本身（satte sig, sin egen jakke），并与名词性别一致：en词用（min/din/sin），et词用（mit/dit/sit）。',
        vi: 'Quy chiếu lại chính chủ ngữ (satte sig, sin egen jakke) và phù hợp giống từ: từ en (min/din/sin) so với từ et (mit/dit/sit).',
        th: 'อ้างกลับไปยังประธานเอง (satte sig, sin egen jakke) และผันตามเพศของคำนาม: คำ en (min/din/sin) เทียบกับคำ et (mit/dit/sit)',
        ne: 'कर्ता स्वयंलाई जनाउँछ (satte sig, sin egen jakke) र लिङ्गअनुसार मिल्छ: en-शब्द (min/din/sin) र et-शब्द (mit/dit/sit)।'
    },
    'Describes 1 person or thing in indefinite singular: en-words in base form (en gammel far) and et-words with -t (et stort hus).': {
        en: 'Describes 1 person or thing in indefinite singular: en-words in base form (en gammel far) and et-words with -t (et stort hus).',
        de: 'Beschreibt 1 Person oder Sache im unbestimmten Singular: en-Wörter in Grundform (en gammel far) und et-Wörter mit -t (et stort hus).',
        es: 'Describe 1 persona o cosa en singular indefinido: palabras con en en forma base (en gammel far) y palabras con et con -t (et stort hus).',
        pt: 'Descreve 1 pessoa ou coisa no singular indefinido: palavras com en na forma base (en gammel far) e palavras com et com -t (et stort hus).',
        tr: 'Belirsiz tekil 1 kişi veya nesneyi tanımlar: en-kelimelerinde kök hal (en gammel far), et-kelimelerinde -t eki (et stort hus).',
        ar: 'يصف شخصاً واحداً أو شيئاً واحداً في المفرد النكرة: كلمات en بالصيغة الأساسية (en gammel far) وكلمات et بإضافة -t (et stort hus).',
        fa: 'یک شخص یا چیز را در مفرد نکره توصیف می‌کند: کلمات en در شکل پایه (en gammel far) و کلمات et با پسوند -t (et stort hus).',
        ku: '1 kes an tişt di yekjimarê nediyar de dide nasîn: peyvên en bi forma bingehîn (en gammel far) û peyvên et bi -t (et stort hus).',
        ur: 'واحد نکرہ میں 1 شخص یا چیز کی صفت بیان کرتا ہے: en-الفاظ بنیادی شکل میں (en gammel far) اور et-الفاظ -t کے ساتھ (et stort hus)۔',
        ps: 'په مفرد نکره کې ۱ کس یا شی بیانوي: en-کلمې په بنسټیزه بڼه (en gammel far) او et-کلمې له -t سره (et stort hus).',
        ru: 'Описывает 1 человека или предмет в неопределённом единственном числе: слова с en в базовой форме (en gammel far), слова с et с -t (et stort hus).',
        uk: 'Описує 1 особу або предмет у неозначеній однині: слова з en у базовій формі (en gammel far), слова з et із -t (et stort hus).',
        sq: 'Përshkruan 1 person ose send në njëjës të pashquar: fjalët me en në formë bazë (en gammel far) dhe fjalët me et me -t (et stort hus).',
        zh: '描述不定单数的1个人或物：en词用原形（en gammel far），et词加 -t（et stort hus）。',
        vi: 'Mô tả 1 người hoặc vật ở số ít không xác định: từ en dùng dạng gốc (en gammel far), từ et thêm -t (et stort hus).',
        th: 'บรรยายคนหรือสิ่งของ 1 สิ่งในรูปเอกพจน์ไม่ชี้เฉพาะ: คำ en ใช้รูปเดิม (en gammel far) และคำ et เติม -t (et stort hus)',
        ne: 'अनिश्चित एकवचनमा १ व्यक्ति वा वस्तुको वर्णन गर्छ: en-शब्द मूल रूपमा (en gammel far) र et-शब्दमा -t थपिन्छ (et stort hus)।'
    }
};

export function getKlodsHansTaskSupport(q, appLang) {
    if (!q) return { promptSupport: '', optionsSupport: null, explanationSupport: '' };
    const code = getGrantraeetSupportLang(appLang);
    const bundle = KH_BUNDLES[code] || klodsHansEn;
    const tr = (bundle && q.id && bundle[q.id]) || (klodsHansEn && q.id && klodsHansEn[q.id]) || null;
    return {
        promptSupport: (tr && tr.p) || q.promptEn || '',
        optionsSupport: (tr && Array.isArray(tr.o) && tr.o.length === (q.options || []).length)
            ? tr.o
            : (q.optionsEn || null),
        explanationSupport: (tr && tr.e) || q.explanationEn || ''
    };
}

const KH_SAMMENHAENG_DESC = {
    en: 'Practice linking words (og, men, for, så, da, fordi, som) that connect clauses and show time, contrast, or cause:',
    de: 'Übe Bindewörter (og, men, for, så, da, fordi, som), die Sätze verbinden und Zeit, Gegensatz oder Grund zeigen:',
    es: 'Practica las palabras de enlace (og, men, for, så, da, fordi, som) que conectan frases y muestran tiempo, contraste o causa:',
    pt: 'Pratica as palavras de ligação (og, men, for, så, da, fordi, som) que ligam frases e mostram tempo, contraste ou causa:',
    tr: 'Cümleleri birbirine bağlayan ve zaman, zıtlık veya neden gösteren bağlaçları (og, men, for, så, da, fordi, som) çalış:',
    ar: 'تدرّب على أدوات الربط (og, men, for, så, da, fordi, som) التي تربط الجمل وتوضّح الزمن أو التناقض أو السبب:',
    fa: 'کلمات ربط (og, men, for, så, da, fordi, som) را تمرین کنید که جمله‌ها را به هم وصل می‌کنند و زمان، تضاد یا علت را نشان می‌دهند:',
    ku: 'Peyvên girêdanê (og, men, for, så, da, fordi, som) yên ku hevokan bi hev ve girê didin û dem, dijberî an sedemê nîşan didin, bixebite:',
    ur: 'ربط کے الفاظ (og, men, for, så, da, fordi, som) کی مشق کریں جو جملوں کو جوڑتے ہیں اور وقت، تضاد یا وجہ ظاہر کرتے ہیں:',
    ps: 'د تړاو کلمې (og, men, for, så, da, fordi, som) تمرین کړئ چې جملې سره نښلوي او وخت، تضاد یا لامل ښيي:',
    ru: 'Потренируй союзы (og, men, for, så, da, fordi, som), которые соединяют предложения и показывают время, противопоставление или причину:',
    uk: 'Потренуй сполучники (og, men, for, så, da, fordi, som), які поєднують речення й показують час, протиставлення або причину:',
    sq: 'Praktiko lidhëzat (og, men, for, så, da, fordi, som) që lidhin fjalitë dhe tregojnë kohë, kontrast ose shkak:',
    zh: '练习连接词（og, men, for, så, da, fordi, som），连接句子并表示时间、转折或原因：',
    vi: 'Luyện tập các từ nối (og, men, for, så, da, fordi, som) để liên kết câu và chỉ thời gian, sự tương phản hoặc nguyên nhân:',
    th: 'ฝึกคำเชื่อม (og, men, for, så, da, fordi, som) ที่เชื่อมประโยคและบอกเวลา ความขัดแย้ง หรือเหตุผล:',
    ne: 'वाक्यहरू जोड्ने र समय, विरोधाभास वा कारण देखाउने संयोजक शब्दहरू (og, men, for, så, da, fordi, som) अभ्यास गर्नुहोस्:'
};

export function getKlodsHansCatDesc(sectionIndex, catKey, fallbackEn, appLang) {
    if (catKey === 'sammenhaeng') {
        const code = getGrantraeetSupportLang(appLang);
        return KH_SAMMENHAENG_DESC[code] || KH_SAMMENHAENG_DESC.en;
    }
    return getGrantraeetCatDesc(sectionIndex, catKey, fallbackEn, appLang);
}

export function getKlodsHansDiagramDesc(descEn, appLang) {
    if (!descEn) return '';
    const extra = KH_EXTRA_DIAGRAMS[descEn];
    if (extra) {
        const code = getGrantraeetSupportLang(appLang);
        return extra[code] || extra.en || descEn;
    }
    return getGrantraeetDiagramDesc(descEn, appLang);
}
