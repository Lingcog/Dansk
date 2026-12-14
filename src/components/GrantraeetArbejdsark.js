/**
 * GrantraeetArbejdsark.js
 *
 * Printvenligt 18-sproget A4-arbejdsark (2 sider + fuld RTL for ar/fa/ur/ps) til "Grantræet":
 * - Følger automatisk appens valgte sprog (getLang()), og giver derudover en hurtig
 *   sprogvælger i værktøjslinjen (skjult ved print), så en lærer nemt kan printe/gemme
 *   PDF-ark på præcis de sprog, klassen bruger.
 * - Side 1: 4 faste ord-kasser + spørgsmålsstyrede sætningslinjer med V2-markering.
 * - Side 2: "Tegn en scene" (eget lille vrimlebillede) + 3 styrede sætninger + makker-opgave.
 *
 * Bruger kun minimalistiske inline SVG-ikoner (0 Unicode-emojis) og ren @media print CSS.
 */

import { getLang } from '../utils/i18n.js';
import { ARBEJDSARK_I18N_A } from '../utils/grantraeet_arbejdsark_i18n_a.js';
import { ARBEJDSARK_I18N_B } from '../utils/grantraeet_arbejdsark_i18n_b.js';

const ALL_I18N = { ...ARBEJDSARK_I18N_A, ...ARBEJDSARK_I18N_B };
const RTL_LANGS = new Set(['ar', 'fa', 'ur', 'ps']);
const LANG_ORDER = ['da', 'en', 'de', 'es', 'pt', 'tr', 'ar', 'fa', 'ku', 'ur', 'ps', 'ru', 'uk', 'sq', 'zh', 'vi', 'th', 'ne'];
const DANISH_POS = ['Substantiv', 'Verbum', 'Adjektiv', 'Adverbium', 'Sammenhængsord'];

export function getArbejdsarkTabLabel(langCode) {
    const code = (langCode || getLang() || 'da').toLowerCase();
    return (ALL_I18N[code] || ALL_I18N.da).tabLabel;
}

const PRESETS = {
    blank: {
        del: '',
        words: [
            { word: '', posIdx: -1, form: '', sound: '', syn: '', ant: '', collocation: '' },
            { word: '', posIdx: -1, form: '', sound: '', syn: '', ant: '', collocation: '' },
            { word: '', posIdx: -1, form: '', sound: '', syn: '', ant: '', collocation: '' },
            { word: '', posIdx: -1, form: '', sound: '', syn: '', ant: '', collocation: '' }
        ],
        fairyExample: ['', '', '', '', ''],
        everydayHint: ['', '', '', '', '']
    },
    del1: {
        del: '1',
        words: [
            { word: 'står (stod)', posIdx: 1, form: 'at stå · står · stod', sound: 'stod → stumt d', syn: 'er placeret', ant: 'ligger / sidder', collocation: 'står ved vinduet' },
            { word: 'kold', posIdx: 2, form: 'en kold · et koldt · kolde', sound: 'kold → stumt d', syn: 'kølig', ant: 'varm', collocation: 'en kold morgen' },
            { word: 'altid', posIdx: 3, form: 'bøjes ikke', sound: 'altid → stumt d', syn: 'hver gang (100 %)', ant: 'aldrig (0 %)', collocation: 'venter altid på bussen' },
            { word: 'men', posIdx: 4, form: 'binder to sætninger', sound: 'kort e', syn: 'dog', ant: 'og', collocation: 'fin, men kold' }
        ],
        fairyExample: ['I skoven', 'stod', 'det lille grantræ,', 'midt i solen,', 'men det ville vokse.'],
        everydayHint: ['Om morgenen', 'er', 'stuen helt kold,', '...', 'men nu ringer jeg.']
    },
    del2: {
        del: '2',
        words: [
            { word: 'tager (tog)', posIdx: 1, form: 'at tage · tager · tog', sound: 'tager → blødt/stumt g', syn: 'henter / køber', ant: 'giver / lægger', collocation: 'tager en pose æbler' },
            { word: 'små', posIdx: 2, form: 'lille → små (flertal)', sound: 'langt å', syn: 'korte / små', ant: 'store', collocation: 'seks små boller' },
            { word: 'pludselig', posIdx: 3, form: 'bøjes ikke', sound: 'stumt d og g', syn: 'lige med ét', ant: 'langsomt', collocation: 'kom pludselig' },
            { word: 'før', posIdx: 4, form: 'tid (rækkefølge)', sound: 'langt ø', syn: 'inden', ant: 'efter', collocation: 'før det bliver sent' }
        ],
        fairyExample: ['Juleaften', 'pyntede', 'de træet', 'med små lys,', 'før børnene kom ind.'],
        everydayHint: ['På lørdag', 'spiser', 'vi klokken seks,', '...', 'før det bliver sent.']
    },
    del3: {
        del: '3',
        words: [
            { word: 'begynder', posIdx: 1, form: 'at begynde · begynder · begyndte', sound: 'stumt d', syn: 'starter', ant: 'slutter / stopper', collocation: 'mødet begynder kl. 8.30' },
            { word: 'gammel', posIdx: 2, form: 'gammel · gammelt · gamle', sound: 'dobbelt m', syn: 'ældre', ant: 'ny / ung', collocation: 'hans gamle farmor' },
            { word: 'aldrig', posIdx: 3, form: 'bøjes ikke', sound: 'stumt g', syn: 'ikke én gang (0 %)', ant: 'altid (100 %)', collocation: 'glemmer aldrig' },
            { word: 'indtil', posIdx: 4, form: 'tid (vendepunkt)', sound: 'stumt d', syn: 'til', ant: 'fra / siden', collocation: 'indtil bilen kommer' }
        ],
        fairyExample: ['På loftet', 'ventede', 'det gamle træ,', 'helt alene,', 'indtil foråret kom.'],
        everydayHint: ['Tingene', 'kan stå', 'i gården,', '...', 'indtil torsdag.']
    }
};

const SLOT_STYLES = [
    { num: '1', color: '#d97706', bg: '#fffbeb', border: '#fcd34d' },
    { num: '2', color: '#dc2626', bg: '#fef2f2', border: '#fca5a5' },
    { num: '3', color: '#2563eb', bg: '#eff6ff', border: '#93c5fd' },
    { num: '4', color: '#059669', bg: '#ecfdf5', border: '#6ee7b7' },
    { num: '5', color: '#7c3aed', bg: '#f5f3ff', border: '#c4b5fd' }
];

function injectArbejdsarkStyles() {
    if (document.getElementById('ga-arbejdsark-styles')) return;
    const style = document.createElement('style');
    style.id = 'ga-arbejdsark-styles';
    style.textContent = `
        .ga-ws-wrap {
            max-width: 960px;
            margin: 0 auto;
            padding: 0.5rem 0 2.5rem;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .ga-ws-toolbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            background: rgba(15, 23, 42, 0.72);
            border: 1px solid rgba(148, 163, 184, 0.25);
            border-radius: 14px;
            padding: 0.85rem 1.1rem;
            margin-bottom: 1.25rem;
        }
        .ga-ws-preset-group {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
        }
        .ga-ws-preset-btn {
            background: rgba(30, 41, 59, 0.9);
            color: #cbd5e1;
            border: 1px solid rgba(148, 163, 184, 0.3);
            border-radius: 999px;
            padding: 0.42rem 0.9rem;
            font-size: 0.84rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.16s ease;
        }
        .ga-ws-preset-btn:hover {
            border-color: #38bdf8;
            color: #f8fafc;
        }
        .ga-ws-preset-btn.active {
            background: #0284c7;
            border-color: #38bdf8;
            color: #ffffff;
        }
        .ga-ws-actions {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.55rem;
        }
        .ga-ws-lang-wrap {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            font-size: 0.82rem;
            color: #cbd5e1;
            font-weight: 600;
        }
        .ga-ws-lang-select {
            background: rgba(30, 41, 59, 0.95);
            color: #f8fafc;
            border: 1px solid rgba(148, 163, 184, 0.4);
            border-radius: 8px;
            padding: 0.42rem 0.65rem;
            font-size: 0.84rem;
            font-weight: 600;
            cursor: pointer;
            outline: none;
        }
        .ga-ws-lang-select:focus {
            border-color: #38bdf8;
        }
        .ga-ws-print-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #10b981;
            color: #052e16;
            border: none;
            border-radius: 10px;
            padding: 0.52rem 1.05rem;
            font-size: 0.88rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.16s ease;
        }
        .ga-ws-print-btn:hover {
            background: #34d399;
        }
        .ga-ws-clear-btn {
            background: transparent;
            color: #cbd5e1;
            border: 1px solid rgba(148, 163, 184, 0.35);
            border-radius: 10px;
            padding: 0.5rem 0.85rem;
            font-size: 0.84rem;
            font-weight: 600;
            cursor: pointer;
        }
        .ga-ws-clear-btn:hover {
            border-color: #f8fafc;
            color: #ffffff;
        }
        .ga-ws-note {
            font-size: 0.82rem;
            color: #94a3b8;
            margin: -0.6rem 0 1.15rem 0.2rem;
        }

        /* Selve A4-arket */
        .ga-a4-page {
            background: #ffffff;
            color: #0f172a;
            border-radius: 8px;
            box-shadow: 0 14px 36px rgba(2, 6, 23, 0.35);
            padding: 18mm 16mm 15mm;
            margin-bottom: 1.5rem;
            box-sizing: border-box;
        }
        .ga-a4-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            border-bottom: 2px solid #0f172a;
            padding-bottom: 0.55rem;
            margin-bottom: 0.85rem;
            gap: 1rem;
        }
        .ga-a4-kicker {
            font-size: 0.7rem;
            font-weight: 700;
            letter-spacing: 0.04em;
            color: #475569;
            margin-bottom: 0.15rem;
        }
        .ga-a4-lang-pill {
            display: inline-block;
            background: #e2e8f0;
            color: #0f172a;
            border-radius: 4px;
            padding: 0.05rem 0.4rem;
            font-size: 0.66rem;
            font-weight: 800;
            margin-inline-start: 0.35rem;
        }
        .ga-a4-title {
            font-size: 1.22rem;
            font-weight: 800;
            margin: 0;
            color: #0f172a;
            line-height: 1.25;
        }
        .ga-a4-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 0.85rem;
            font-size: 0.78rem;
            color: #334155;
            align-items: center;
        }
        .ga-a4-meta-field {
            display: inline-flex;
            align-items: baseline;
            gap: 0.3rem;
        }
        .ga-a4-line-input {
            border: none;
            border-bottom: 1px solid #64748b;
            background: transparent;
            color: #0f172a;
            font-size: 0.8rem;
            padding: 0.05rem 0.25rem;
            min-width: 92px;
            outline: none;
        }
        .ga-a4-line-input:focus {
            border-bottom-color: #0284c7;
            background: #f0f9ff;
        }
        .ga-a4-del-checks {
            display: inline-flex;
            gap: 0.45rem;
            align-items: center;
        }
        .ga-a4-del-checks label {
            display: inline-flex;
            align-items: center;
            gap: 0.2rem;
            cursor: pointer;
            font-weight: 600;
        }

        .ga-a4-sec-head {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin: 0.65rem 0 0.45rem;
        }
        .ga-a4-sec-title {
            font-size: 0.86rem;
            font-weight: 800;
            color: #0f172a;
            margin: 0;
        }
        .ga-a4-sec-sub {
            font-size: 0.74rem;
            color: #475569;
        }

        /* 2x2 Ord-kasser */
        .ga-word-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 0.65rem;
            margin-bottom: 0.9rem;
        }
        .ga-word-card {
            border: 1.5px solid #cbd5e1;
            border-radius: 8px;
            padding: 0.55rem 0.65rem;
            background: #ffffff;
            display: flex;
            flex-direction: column;
            gap: 0.38rem;
        }
        .ga-wc-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 0.35rem;
        }
        .ga-wc-word-wrap {
            flex: 1;
            display: flex;
            flex-direction: column;
        }
        .ga-wc-lbl {
            font-size: 0.65rem;
            font-weight: 700;
            color: #64748b;
            line-height: 1.25;
        }
        .ga-wc-word-input {
            border: none;
            border-bottom: 1px dashed #94a3b8;
            font-size: 0.98rem;
            font-weight: 800;
            color: #0f172a;
            padding: 0.1rem 0.15rem;
            background: transparent;
            width: 100%;
            outline: none;
        }
        .ga-wc-word-input:focus {
            background: #f0f9ff;
            border-bottom-color: #0284c7;
        }
        .ga-wc-pos-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.35rem;
            font-size: 0.66rem;
            color: #334155;
        }
        .ga-wc-pos-item {
            display: inline-flex;
            align-items: center;
            gap: 0.16rem;
            cursor: pointer;
        }
        .ga-wc-pos-item input {
            margin: 0;
            width: 11px;
            height: 11px;
        }
        .ga-wc-two-col {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.45rem;
        }
        .ga-wc-box {
            border: 1px solid #e2e8f0;
            border-radius: 5px;
            padding: 0.28rem 0.4rem;
            background: #f8fafc;
        }
        .ga-wc-text-input {
            width: 100%;
            border: none;
            background: transparent;
            font-size: 0.76rem;
            color: #0f172a;
            padding: 0.12rem 0 0.05rem;
            outline: none;
            box-sizing: border-box;
        }
        .ga-wc-text-input:focus {
            background: #ffffff;
        }
        .ga-wc-bottom {
            display: grid;
            grid-template-columns: 74px 1fr;
            gap: 0.45rem;
            align-items: stretch;
        }
        .ga-wc-sketch {
            border: 1.25px dashed #94a3b8;
            border-radius: 6px;
            min-height: 48px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            padding: 0.2rem;
            background: #ffffff;
        }
        .ga-wc-sketch span {
            font-size: 0.6rem;
            color: #94a3b8;
        }
        .ga-wc-right-stack {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 0.28rem;
        }
        .ga-wc-selfcheck {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
            font-size: 0.65rem;
            color: #475569;
            padding-top: 0.15rem;
            border-top: 1px dotted #cbd5e1;
        }
        .ga-wc-selfcheck label {
            display: inline-flex;
            align-items: center;
            gap: 0.18rem;
            cursor: pointer;
        }
        .ga-wc-selfcheck input {
            margin: 0;
            width: 11px;
            height: 11px;
        }

        /* Spørgsmålsstyret sætningslinje */
        .ga-sent-block {
            border: 1.5px solid #cbd5e1;
            border-radius: 8px;
            padding: 0.55rem 0.65rem;
            margin-bottom: 0.55rem;
            background: #ffffff;
        }
        .ga-sent-tag {
            font-size: 0.72rem;
            font-weight: 800;
            color: #0f172a;
            margin-bottom: 0.35rem;
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.3rem;
            align-items: center;
        }
        .ga-sent-tag small {
            font-weight: 500;
            color: #64748b;
            font-size: 0.68rem;
        }
        /* Sætningslinjens 5 felter følger altid dansk venstre-mod-højre ordstilling (1 -> 2 V2 -> 3 -> 4 -> 5) */
        .ga-sent-grid {
            display: grid;
            grid-template-columns: 1.05fr 0.85fr 1.05fr 0.95fr 1.1fr;
            gap: 0.35rem;
            direction: ltr;
        }
        .ga-sent-slot {
            border-radius: 6px;
            padding: 0.3rem 0.38rem;
            border: 1.25px solid #cbd5e1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 46px;
        }
        .ga-sent-slot-q {
            font-size: 0.62rem;
            font-weight: 700;
            line-height: 1.2;
            margin-bottom: 0.2rem;
        }
        .ga-sent-slot-input {
            border: none;
            border-bottom: 1px solid rgba(15, 23, 42, 0.28);
            background: transparent;
            font-size: 0.78rem;
            font-weight: 600;
            color: #0f172a;
            width: 100%;
            padding: 0.08rem 0;
            outline: none;
            direction: ltr;
            text-align: left;
        }
        .ga-sent-slot-input:focus {
            background: #ffffff;
        }

        /* Side 2: Tegn en scene */
        .ga-scene-frame {
            border: 2px dashed #64748b;
            border-radius: 10px;
            min-height: 118mm;
            background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
            background-size: 16px 16px;
            background-color: #ffffff;
            padding: 0.6rem 0.8rem;
            margin-bottom: 0.85rem;
            position: relative;
        }
        .ga-scene-corner {
            display: inline-block;
            background: rgba(255, 255, 255, 0.92);
            border: 1px solid #cbd5e1;
            border-radius: 6px;
            padding: 0.25rem 0.55rem;
            font-size: 0.72rem;
            color: #475569;
            font-weight: 600;
        }
        .ga-story-lines {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            margin-bottom: 0.9rem;
        }
        .ga-story-line-row {
            display: grid;
            grid-template-columns: 205px 1fr;
            align-items: baseline;
            gap: 0.6rem;
        }
        .ga-story-line-q {
            font-size: 0.76rem;
            font-weight: 700;
            color: #334155;
        }
        .ga-story-line-input {
            border: none;
            border-bottom: 1.25px solid #94a3b8;
            font-size: 0.84rem;
            padding: 0.2rem 0.25rem;
            color: #0f172a;
            background: transparent;
            outline: none;
            width: 100%;
            direction: ltr;
            text-align: left;
        }
        .ga-partner-box {
            border: 1.5px solid #0f172a;
            border-radius: 8px;
            padding: 0.6rem 0.8rem;
            background: #f8fafc;
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        .ga-partner-badge {
            font-size: 0.68rem;
            font-weight: 800;
            background: #0f172a;
            color: #ffffff;
            padding: 0.25rem 0.55rem;
            border-radius: 5px;
            white-space: nowrap;
        }
        .ga-partner-text {
            font-size: 0.8rem;
            color: #1e293b;
            line-height: 1.45;
        }

        @media (max-width: 760px) {
            .ga-a4-page { padding: 1.1rem; }
            .ga-word-grid { grid-template-columns: 1fr; }
            .ga-sent-grid { grid-template-columns: 1fr; }
            .ga-story-line-row { grid-template-columns: 1fr; gap: 0.15rem; }
        }

        /* Skarp A4-print: skjul hele appen undtagen selve A4-siderne */
        @media print {
            @page {
                size: A4 portrait;
                margin: 10mm;
            }
            body * {
                visibility: hidden !important;
            }
            .ga-print-root,
            .ga-print-root * {
                visibility: visible !important;
            }
            .ga-print-root {
                position: absolute !important;
                left: 0 !important;
                top: 0 !important;
                width: 100% !important;
                margin: 0 !important;
                padding: 0 !important;
            }
            .ga-no-print {
                display: none !important;
            }
            .ga-a4-page {
                box-shadow: none !important;
                border-radius: 0 !important;
                padding: 4mm 2mm !important;
                margin: 0 !important;
                page-break-after: always;
                break-after: page;
            }
            .ga-a4-page:last-child {
                page-break-after: auto;
                break-after: auto;
            }
            .ga-word-grid {
                grid-template-columns: repeat(2, 1fr) !important;
            }
            .ga-sent-grid {
                grid-template-columns: 1.05fr 0.85fr 1.05fr 0.95fr 1.1fr !important;
            }
            .ga-scene-frame {
                min-height: 145mm !important;
            }
        }
    `;
    document.head.appendChild(style);
}

function escapeAttr(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

export function renderGrantraeetArbejdsark(container) {
    injectArbejdsarkStyles();
    const initialLang = (getLang() || 'da').toLowerCase();
    let activeLang = ALL_I18N[initialLang] ? initialLang : 'da';
    let activePresetKey = 'del1';

    function render() {
        const t = ALL_I18N[activeLang] || ALL_I18N.da;
        const dir = RTL_LANGS.has(activeLang) ? 'rtl' : 'ltr';
        const preset = PRESETS[activePresetKey] || PRESETS.blank;

        const presetButtons = [
            { key: 'blank', label: t.presetBlank },
            { key: 'del1', label: t.presetDel1 },
            { key: 'del2', label: t.presetDel2 },
            { key: 'del3', label: t.presetDel3 }
        ];

        const wordCardsHtml = preset.words.map((w, idx) => `
            <div class="ga-word-card">
                <div class="ga-wc-top">
                    <div class="ga-wc-word-wrap">
                        <span class="ga-wc-lbl">${t.wordLabel} ${idx + 1} · ${t.newWordLabel}</span>
                        <input class="ga-wc-word-input" dir="ltr" type="text" value="${escapeAttr(w.word)}" placeholder="${escapeAttr(t.newWordPh)}" />
                    </div>
                </div>
                <div class="ga-wc-pos-row" dir="ltr">
                    ${DANISH_POS.map((posLabel, pIdx) => `
                        <label class="ga-wc-pos-item">
                            <input type="checkbox" ${w.posIdx === pIdx ? 'checked' : ''} />
                            <span>${posLabel}</span>
                        </label>
                    `).join('')}
                </div>
                <div class="ga-wc-two-col">
                    <div class="ga-wc-box">
                        <div class="ga-wc-lbl">${t.lblForm}</div>
                        <input class="ga-wc-text-input" dir="ltr" type="text" value="${escapeAttr(w.form)}" placeholder="${escapeAttr(t.phForm)}" />
                    </div>
                    <div class="ga-wc-box">
                        <div class="ga-wc-lbl">${t.lblSound}</div>
                        <input class="ga-wc-text-input" dir="ltr" type="text" value="${escapeAttr(w.sound)}" placeholder="${escapeAttr(t.phSound)}" />
                    </div>
                </div>
                <div class="ga-wc-two-col">
                    <div class="ga-wc-box">
                        <div class="ga-wc-lbl">${t.lblSyn}</div>
                        <input class="ga-wc-text-input" dir="ltr" type="text" value="${escapeAttr(w.syn)}" placeholder="${escapeAttr(t.phSyn)}" />
                    </div>
                    <div class="ga-wc-box">
                        <div class="ga-wc-lbl">${t.lblAnt}</div>
                        <input class="ga-wc-text-input" dir="ltr" type="text" value="${escapeAttr(w.ant)}" placeholder="${escapeAttr(t.phAnt)}" />
                    </div>
                </div>
                <div class="ga-wc-bottom">
                    <div class="ga-wc-sketch">
                        <span>${t.lblSketch}</span>
                    </div>
                    <div class="ga-wc-right-stack">
                        <div class="ga-wc-box">
                            <div class="ga-wc-lbl">${t.lblColloc}</div>
                            <input class="ga-wc-text-input" dir="ltr" type="text" value="${escapeAttr(w.collocation)}" placeholder="${escapeAttr(t.phColloc)}" />
                        </div>
                        <div class="ga-wc-box">
                            <div class="ga-wc-lbl">${t.lblNative}</div>
                            <input class="ga-wc-text-input" dir="${dir}" type="text" value="" placeholder="" />
                        </div>
                    </div>
                </div>
                <div class="ga-wc-selfcheck">
                    <label><input type="checkbox" /> ${t.scNew}</label>
                    <label><input type="checkbox" /> ${t.scUnderstand}</label>
                    <label><input type="checkbox" /> ${t.scUse}</label>
                </div>
            </div>
        `).join('');

        const buildSentenceRow = (label, hint, values) => `
            <div class="ga-sent-block">
                <div class="ga-sent-tag">
                    <span>${label}</span>
                    <small>${hint}</small>
                </div>
                <div class="ga-sent-grid">
                    ${SLOT_STYLES.map((s, sIdx) => `
                        <div class="ga-sent-slot" style="background:${s.bg}; border-color:${s.border};">
                            <div class="ga-sent-slot-q" dir="${dir}" style="color:${s.color};">${s.num}. ${t.slots[sIdx]}</div>
                            <input class="ga-sent-slot-input" dir="ltr" type="text" value="${escapeAttr(values[sIdx] || '')}" placeholder="..." />
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        container.innerHTML = `
            <div class="ga-ws-wrap">
                <div class="ga-ws-toolbar ga-no-print" dir="${dir}">
                    <div class="ga-ws-preset-group">
                        ${presetButtons.map(p => `
                            <button type="button" class="ga-ws-preset-btn ${p.key === activePresetKey ? 'active' : ''}" data-preset="${p.key}">${p.label}</button>
                        `).join('')}
                    </div>
                    <div class="ga-ws-actions">
                        <label class="ga-ws-lang-wrap">
                            <span>${t.langSelectLabel}</span>
                            <select class="ga-ws-lang-select" id="ga-ws-lang-select">
                                ${LANG_ORDER.map(code => `
                                    <option value="${code}" ${code === activeLang ? 'selected' : ''}>${ALL_I18N[code].langName} (${code.toUpperCase()})</option>
                                `).join('')}
                            </select>
                        </label>
                        <button type="button" class="ga-ws-clear-btn" data-action="blank">${t.clearBtn}</button>
                        <button type="button" class="ga-ws-print-btn" data-action="print">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                            ${t.printBtn}
                        </button>
                    </div>
                </div>
                <p class="ga-ws-note ga-no-print" dir="${dir}">${t.screenNote}</p>

                <div class="ga-print-root" dir="${dir}">
                    <!-- SIDE 1: ORD-KASSER + SPØRGSMÅLSSTYREDE SÆTNINGSLINJER -->
                    <section class="ga-a4-page">
                        <header class="ga-a4-header">
                            <div>
                                <div class="ga-a4-kicker">
                                    ${t.page1Kicker}
                                    <span class="ga-a4-lang-pill">${t.langName}</span>
                                </div>
                                <h2 class="ga-a4-title">${t.page1Title}</h2>
                            </div>
                            <div class="ga-a4-meta">
                                <span class="ga-a4-meta-field">${t.metaName} <input class="ga-a4-line-input" type="text" /></span>
                                <span class="ga-a4-meta-field">${t.metaDate} <input class="ga-a4-line-input" style="min-width:68px;" type="text" /></span>
                                <span class="ga-a4-del-checks">
                                    ${t.metaPart}
                                    <label><input type="checkbox" ${preset.del === '1' ? 'checked' : ''} /> 1</label>
                                    <label><input type="checkbox" ${preset.del === '2' ? 'checked' : ''} /> 2</label>
                                    <label><input type="checkbox" ${preset.del === '3' ? 'checked' : ''} /> 3</label>
                                </span>
                            </div>
                        </header>

                        <div class="ga-a4-sec-head">
                            <h3 class="ga-a4-sec-title">${t.sec1Title}</h3>
                            <span class="ga-a4-sec-sub">${t.sec1Sub}</span>
                        </div>
                        <div class="ga-word-grid">
                            ${wordCardsHtml}
                        </div>

                        <div class="ga-a4-sec-head">
                            <h3 class="ga-a4-sec-title">${t.sec2Title}</h3>
                            <span class="ga-a4-sec-sub">${t.sec2Sub}</span>
                        </div>
                        ${buildSentenceRow(t.sentALabel, t.sentAHint, preset.fairyExample)}
                        ${buildSentenceRow(t.sentBLabel, t.sentBHint, preset.everydayHint)}
                    </section>

                    <!-- SIDE 2: TEGN EN SCENE (EGET VRIMLEBILLEDE) + MAKKER-OPGAVE -->
                    <section class="ga-a4-page">
                        <header class="ga-a4-header">
                            <div>
                                <div class="ga-a4-kicker">
                                    ${t.page2Kicker}
                                    <span class="ga-a4-lang-pill">${t.langName}</span>
                                </div>
                                <h2 class="ga-a4-title">${t.page2Title}</h2>
                            </div>
                            <div class="ga-a4-meta">
                                <span class="ga-a4-meta-field">${t.metaName} <input class="ga-a4-line-input" type="text" /></span>
                            </div>
                        </header>

                        <div class="ga-a4-sec-head">
                            <h3 class="ga-a4-sec-title">${t.sec3Title}</h3>
                            <span class="ga-a4-sec-sub">${t.sec3Sub}</span>
                        </div>
                        <div class="ga-scene-frame">
                            <span class="ga-scene-corner">${t.sceneCorner}</span>
                        </div>

                        <div class="ga-a4-sec-head">
                            <h3 class="ga-a4-sec-title">${t.sec4Title}</h3>
                            <span class="ga-a4-sec-sub">${t.sec4Sub}</span>
                        </div>
                        <div class="ga-story-lines">
                            <div class="ga-story-line-row">
                                <span class="ga-story-line-q">${t.storyQ1}</span>
                                <input class="ga-story-line-input" dir="ltr" type="text" placeholder="${escapeAttr(t.writePh)}" />
                            </div>
                            <div class="ga-story-line-row">
                                <span class="ga-story-line-q">${t.storyQ2}</span>
                                <input class="ga-story-line-input" dir="ltr" type="text" placeholder="${escapeAttr(t.writePh)}" />
                            </div>
                            <div class="ga-story-line-row">
                                <span class="ga-story-line-q">${t.storyQ3}</span>
                                <input class="ga-story-line-input" dir="ltr" type="text" placeholder="${escapeAttr(t.writePh)}" />
                            </div>
                        </div>

                        <div class="ga-partner-box">
                            <span class="ga-partner-badge">${t.partnerBadge}</span>
                            <div class="ga-partner-text">
                                <strong>${t.partnerTitle}</strong> ${t.partnerBody}
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        `;

        container.querySelectorAll('.ga-ws-preset-btn').forEach(btn => {
            btn.onclick = () => {
                activePresetKey = btn.dataset.preset;
                render();
            };
        });
        const langSelect = container.querySelector('#ga-ws-lang-select');
        if (langSelect) {
            langSelect.onchange = (e) => {
                activeLang = e.target.value;
                render();
            };
        }
        const clearBtn = container.querySelector('[data-action="blank"]');
        if (clearBtn) {
            clearBtn.onclick = () => {
                activePresetKey = 'blank';
                render();
            };
        }
        const printBtn = container.querySelector('[data-action="print"]');
        if (printBtn) {
            printBtn.onclick = () => window.print();
        }
    }

    render();
}
