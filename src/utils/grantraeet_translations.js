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

export function getGrantraeetUi(appLang) {
    const code = getGrantraeetSupportLang(appLang);
    const ui = (BUNDLES[code] && BUNDLES[code].ui) || grantraeetEn.ui;
    const isDaApp = String(appLang || '').toLowerCase() === 'da';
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
