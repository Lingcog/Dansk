/**
 * PolskOrdSansningView.js
 *
 * "Ord og min sansning af verden - Polsk" (Trin 1: 12 sansefelter · 60 verber,
 * Trin 2: Præfiks-værksted 4×6, Trin 3: Ordbogs-grenen WSJP).
 * Søsterflade til PolskGrammatikSansningView.js i samme nordiske skifer & petrol-designsystem:
 * #151a21, #1a212b, #2b6e78, #fbbf24, #4ade80, #f87171, nul emojis, inline monokrome SVG'er,
 * fejl-spejling i SVG-diagrammer, skjult ? Hvorfor? og Dansk støtte Til / Tylko po polsku.
 */

import { baseUrl } from '../utils/config.js';
import { POLSK_ORD_FELTER_PART1 } from '../data/polsk_ord_sansning_part1.js';
import { POLSK_ORD_FELTER_PART2, POLSK_PRAEFIKS_VAERKSTED } from '../data/polsk_ord_sansning_part2.js';
import { POLSK_ORDBOG_VAERKSTED } from '../data/polsk_ordbog_vaerksted.js';

const ALL_FELTER = [...POLSK_ORD_FELTER_PART1, ...POLSK_ORD_FELTER_PART2];

const DONE_STORAGE_KEY = 'polsk_ord_sansning_done_v1';
const SUPPORT_STORAGE_KEY = 'polsk_sansning_da_support_v1';

// Inline monochrome icons (zero emojis)
const SVG_BACK = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>`;
const SVG_NEXT = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`;
const SVG_ARROW = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
const SVG_CHECK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const SVG_HELP = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
const SVG_GLOBE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
const SVG_BOOK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;
const SVG_EXTERNAL = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;
const SVG_GRID = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`;
const SVG_COMPASS = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`;

function getDoneSet() {
    try {
        const raw = sessionStorage.getItem(DONE_STORAGE_KEY);
        return new Set(raw ? JSON.parse(raw) : []);
    } catch {
        return new Set();
    }
}

function markDone(key) {
    const s = getDoneSet();
    s.add(key);
    try {
        sessionStorage.setItem(DONE_STORAGE_KEY, JSON.stringify([...s]));
    } catch {}
}

function getDanishSupport() {
    try {
        const v = localStorage.getItem(SUPPORT_STORAGE_KEY);
        return v === null ? true : v === 'true';
    } catch {
        return true;
    }
}

function setDanishSupport(val) {
    try {
        localStorage.setItem(SUPPORT_STORAGE_KEY, val ? 'true' : 'false');
    } catch {}
}

function escHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function fmtMd(str) {
    return String(str ?? '')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function formatSentenceWithBlank(sentence) {
    const html = fmtMd(sentence || '');
    return html.replace(/_{3,}/g, '<span class="pos-blank">____</span>');
}

function getOrderedVerbs(felt) {
    const list = Array.isArray(felt.ord) ? felt.ord : [];
    if (Array.isArray(felt.skalaOrder) && felt.skalaOrder.length) {
        const byLemma = new Map(list.map(v => [v.lemma, v]));
        const ordered = felt.skalaOrder.map(l => byLemma.get(l)).filter(Boolean);
        list.forEach(v => {
            if (!ordered.includes(v)) ordered.push(v);
        });
        return ordered;
    }
    return [...list].sort((a, b) => (a.kraft || 0) - (b.kraft || 0));
}

function getPrefixRoots(ws) {
    const raw = ws.roedder || ws.roots || [];
    return raw.map(r => {
        if (typeof r === 'string') return { id: r, labelDa: r, labelPl: r, da: '', combos: null };
        return {
            id: r.key || r.id || r.root || r.label,
            labelDa: r.label || r.pl || r.key || r.id,
            labelPl: r.labelPl || r.label || r.key || r.id,
            da: r.baseDa || r.da || r.glossDa || '',
            combos: r.combos || null
        };
    });
}

function getPrefixList(ws) {
    const raw = ws.praefikser || ws.prefixes || [];
    return raw.map(p => {
        if (typeof p === 'string') return { id: p, label: p, da: '', pl: '' };
        return {
            id: p.key || p.id || p.prefix || p.label,
            label: p.label || p.pl || p.key || p.id,
            da: p.daMeaning || p.da || p.vectorDescDa || '',
            pl: p.plMeaning || p.pl || ''
        };
    });
}

function normalizePrefixKey(prefixId) {
    const s = String(prefixId || '').toLowerCase().replace(/[^a-z]/g, '');
    if (s.startsWith('przy')) return 'przy';
    if (s.startsWith('prze')) return 'prze';
    if (s.startsWith('wy')) return 'wy';
    if (s.startsWith('od')) return 'od';
    if (s.startsWith('do')) return 'do';
    if (s.startsWith('w')) return 'w';
    return s;
}

function findPrefixCombo(ws, rootId, prefixId) {
    if (!ws) return null;
    const pNorm = normalizePrefixKey(prefixId);
    // Primary shape: ws.roedder[i].combos[prefixKey]
    const roots = ws.roedder || ws.roots || [];
    const rootObj = roots.find(r => (r.key || r.id) === rootId);
    if (rootObj && rootObj.combos) {
        if (rootObj.combos[prefixId]) return rootObj.combos[prefixId];
        if (rootObj.combos[pNorm]) return rootObj.combos[pNorm];
    }
    // Fallback shapes
    const combos = ws.kombinationer || ws.matrix || ws.combos || {};
    if (Array.isArray(combos)) {
        return combos.find(c =>
            (c.root === rootId || c.rod === rootId || c.rootId === rootId) &&
            (c.prefix === prefixId || c.praefiks === prefixId || c.prefixId === prefixId ||
                normalizePrefixKey(c.prefix || c.praefiks) === pNorm)
        ) || null;
    }
    if (combos[rootId] && combos[rootId][prefixId]) return combos[rootId][prefixId];
    if (combos[rootId] && combos[rootId][pNorm]) return combos[rootId][pNorm];
    return combos[`${rootId}_${prefixId}`] || combos[`${rootId}-${prefixId}`] || null;
}

/**
 * Interactive SVG Spectrum Diagram (viewBox="0 0 680 156", zero emojis, zero <marker> IDs).
 * Renders all 5 verbs along 1->5 intensity scale as clickable nodes with height bars matching
/**
 * Intuitive Danish-style 3-box force-dynamics diagrams (ported from OrdSansningView.js):
 * 1. Retning & rum  2. Kraft-barometer (1-5)  3. Linse & perspektiv (inkl. lugt-ikoner i Felt 4)
 */
function renderDirectionSvg(retning, supportDa) {
    const arrowMap = {
        ind: `<line x1="18" y1="24" x2="62" y2="24" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/><polyline points="54,17 63,24 54,31" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="78" cy="24" r="9" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/>`,
        ud: `<circle cx="24" cy="24" r="9" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2"/><line x1="36" y1="24" x2="82" y2="24" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/><polyline points="74,17 83,24 74,31" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
        neutral: `<circle cx="52" cy="24" r="14" fill="rgba(94,234,212,0.12)" stroke="#5eead4" stroke-width="2" stroke-dasharray="4 3"/><circle cx="52" cy="24" r="4" fill="#5eead4"/>`,
        ro: `<circle cx="52" cy="24" r="14" fill="rgba(94,234,212,0.12)" stroke="#5eead4" stroke-width="2" stroke-dasharray="4 3"/><circle cx="52" cy="24" r="4" fill="#5eead4"/>`,
        frem: `<line x1="16" y1="24" x2="84" y2="24" stroke="#5eead4" stroke-width="2.6" stroke-linecap="round"/><polyline points="75,17 85,24 75,31" fill="none" stroke="#5eead4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
        op: `<line x1="52" y1="40" x2="52" y2="10" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/><polyline points="44,18 52,9 60,18" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
        ned: `<line x1="52" y1="8" x2="52" y2="38" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/><polyline points="44,30 52,39 60,30" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
        vaek: `<circle cx="28" cy="24" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><line x1="40" y1="24" x2="78" y2="14" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="4 3"/><polyline points="71,10 80,13 74,20" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
    };
    const labelMapDa = { ind: 'Ind mod dig', ud: 'Ud fra dig / kilden', neutral: 'Ro på stedet', ro: 'Ro på stedet', frem: 'Fremad i rummet', op: 'Opad', ned: 'Nedad', vaek: 'Slip / væk' };
    const labelMapPl = { ind: 'Do wewnątrz (do ciebie)', ud: 'Na zewnątrz (od ciebie)', neutral: 'Spokój w miejscu', ro: 'Spokój w miejscu', frem: 'Naprzód', op: 'W górę', ned: 'W dół', vaek: 'Odejście / puszczenie' };
    const key = arrowMap[retning] ? retning : 'neutral';
    const lbl = supportDa ? (labelMapDa[key] || 'Ro på stedet') : (labelMapPl[key] || 'W miejscu');
    return `
        <svg viewBox="0 0 104 48" width="104" height="48" style="display:block;" aria-hidden="true">${arrowMap[key]}</svg>
        <div class="pos-meter-sub">${escHtml(lbl)}</div>
    `;
}

function renderLensSvg(linse, lemma, supportDa) {
    // Specialiserede lugt-diagrammer i Felt 4 (pachnieć, śmierdzieć, czuć, wyczuwać)
    let effective = linse || 'bred';
    const l = String(lemma || '').toLowerCase();
    if (l === 'pachnieć') effective = 'behagelig_lugt';
    else if (l === 'śmierdzieć') effective = 'ubehagelig_lugt';
    else if (l === 'czuć') effective = 'neutral_lugt';
    else if (l === 'wyczuwać') effective = 'svag_anelse';

    const svgMap = {
        bred: `<circle cx="18" cy="24" r="6" fill="#38bdf8"/><polygon points="26,24 90,6 90,42" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.5"/>`,
        smal: `<circle cx="18" cy="24" r="6" fill="#fbbf24"/><polygon points="26,24 90,15 90,33" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="1.5"/>`,
        punkt: `<circle cx="18" cy="24" r="6" fill="#fbbf24"/><line x1="26" y1="24" x2="82" y2="24" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4 3"/><circle cx="86" cy="24" r="5" fill="#fbbf24"/>`,
        lukket: `<rect x="26" y="10" width="52" height="28" rx="8" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="2"/>`,
        neutral_lugt: `<circle cx="18" cy="24" r="6.5" fill="rgba(148,163,184,0.22)" stroke="#94a3b8" stroke-width="2"/><line x1="30" y1="15" x2="68" y2="15" stroke="#94a3b8" stroke-width="2.1" stroke-linecap="round"/><line x1="30" y1="24" x2="72" y2="24" stroke="#cbd5e1" stroke-width="2.1" stroke-linecap="round"/><line x1="30" y1="33" x2="68" y2="33" stroke="#94a3b8" stroke-width="2.1" stroke-linecap="round"/><circle cx="86" cy="24" r="8" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="1.8"/><line x1="82" y1="24" x2="90" y2="24" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>`,
        behagelig_lugt: `<circle cx="18" cy="24" r="6.5" fill="rgba(94,234,212,0.22)" stroke="#5eead4" stroke-width="2"/><path d="M30 16 Q42 10 52 16 T72 15" fill="none" stroke="#5eead4" stroke-width="2.1" stroke-linecap="round"/><path d="M30 25 Q42 19 52 25 T72 24" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/><path d="M30 34 Q42 28 52 34 T72 33" fill="none" stroke="#5eead4" stroke-width="2.1" stroke-linecap="round"/><circle cx="87" cy="24" r="9" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1.8"/><line x1="87" y1="19" x2="87" y2="29" stroke="#4ade80" stroke-width="2" stroke-linecap="round"/><line x1="82" y1="24" x2="92" y2="24" stroke="#4ade80" stroke-width="2" stroke-linecap="round"/>`,
        ubehagelig_lugt: `<circle cx="18" cy="24" r="6.5" fill="rgba(248,113,113,0.22)" stroke="#f87171" stroke-width="2"/><polyline points="30,15 39,10 47,18 56,10 65,18 72,13" fill="none" stroke="#f87171" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><polyline points="30,24 39,19 47,27 56,19 65,27 72,22" fill="none" stroke="#f87171" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="30,33 39,28 47,36 56,28 65,36 72,31" fill="none" stroke="#fb923c" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="87" cy="24" r="9" fill="rgba(248,113,113,0.16)" stroke="#f87171" stroke-width="1.8"/><line x1="82" y1="24" x2="92" y2="24" stroke="#f87171" stroke-width="2.2" stroke-linecap="round"/>`,
        svag_anelse: `<path d="M18 28 Q34 18 48 26 T76 22" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 4" stroke-linecap="round"/><circle cx="84" cy="22" r="5" fill="rgba(56,189,248,0.18)" stroke="#7dd3fc" stroke-width="1.6" stroke-dasharray="2 2"/>`
    };
    const labelMapDa = {
        bred: 'Bredt overblik',
        smal: 'Smal fokusstråle',
        punkt: 'Skarpt punkt',
        lukket: 'Afgrænset ramme',
        neutral_lugt: 'Neutral karakter (mærker lugt)',
        behagelig_lugt: 'Behagelig (+)',
        ubehagelig_lugt: 'Ubehagelig (−)',
        svag_anelse: 'Svag antydning'
    };
    const labelMapPl = {
        bred: 'Szerokie pole',
        smal: 'Wąskie skupienie',
        punkt: 'Ostry punkt',
        lukket: 'Zamknięta rama',
        neutral_lugt: 'Neutralny zapach',
        behagelig_lugt: 'Przyjemny (+)',
        ubehagelig_lugt: 'Nieprzyjemny (−)',
        svag_anelse: 'Słaby ślad'
    };
    const lbl = supportDa ? (labelMapDa[effective] || 'Bredt overblik') : (labelMapPl[effective] || 'Szerokie pole');
    return `
        <svg viewBox="0 0 104 48" width="104" height="48" style="display:block;" aria-hidden="true">${svgMap[effective] || svgMap.bred}</svg>
        <div class="pos-meter-sub">${escHtml(lbl)}</div>
    `;
}

function renderDanishMetersStage(activeVerb, felt, mirrorAmber, supportDa) {
    if (!activeVerb) return '';
    const kraft = Math.max(1, Math.min(5, Number(activeVerb.kraft) || 1));
    const ikonLabel = supportDa
        ? (activeVerb.ikonLabelDa || activeVerb.ikonLabelPl || '')
        : (activeVerb.ikonLabelPl || activeVerb.ikonLabelDa || '');
    const mirrorCls = mirrorAmber ? ' is-mirror-amber' : '';
    return `
        <div class="pos-meters-head">
            <span class="pos-meters-verb">${escHtml(activeVerb.lemma)}</span>
            ${activeVerb.aspektPar ? `<span class="pos-aspect-badge">${escHtml(activeVerb.aspektPar)}</span>` : ''}
            ${supportDa && activeVerb.daGloss ? `<span class="pos-meters-gloss">${escHtml(activeVerb.daGloss)}</span>` : ''}
        </div>
        <div class="pos-meters-grid">
            <div class="pos-meter-box${mirrorCls}">
                <div class="pos-meter-label">${supportDa ? 'Retning &amp; rum' : 'Kierunek i przestrzeń'}</div>
                ${renderDirectionSvg(activeVerb.retning, supportDa)}
            </div>
            <div class="pos-meter-box${mirrorCls}">
                <div class="pos-meter-label">${supportDa ? `Kraft-barometer (${kraft} / 5)` : `Siła i intensywność (${kraft} / 5)`}</div>
                <div class="pos-bar-row">
                    ${[1, 2, 3, 4, 5].map(n => `<div class="pos-bar-seg ${n <= kraft ? 'lit' : ''}" style="height:${14 + n * 6}px;"></div>`).join('')}
                </div>
                <div class="pos-meter-sub">${escHtml(ikonLabel)}</div>
            </div>
            <div class="pos-meter-box${mirrorCls}">
                <div class="pos-meter-label">${supportDa ? 'Linse &amp; perspektiv' : 'Soczewka i fokus'}</div>
                ${renderLensSvg(activeVerb.linse, activeVerb.lemma, supportDa)}
            </div>
        </div>
    `;
}

/**
 * Interactive SVG Spatial Diagram for Præfiks-værkstedet (viewBox="0 0 460 148",
 * zero emojis, zero <marker> IDs - arrowheads drawn via <polygon>).
 */
function renderPrefixSpatialSvg(prefixId, activeVerb, mirrorAmber, supportDa) {
    const key = normalizePrefixKey(prefixId);
    const vecColor = mirrorAmber ? '#fbbf24' : '#7ec4ce';
    const vecGlow = mirrorAmber ? 'rgba(251, 191, 36, 0.22)' : 'rgba(126, 196, 206, 0.18)';
    const boxStroke = '#475569';
    const boxFill = '#161e28';

    let sceneSvg = '';
    let caption = '';

    if (key === 'w') {
        caption = supportDa ? 'w- / we- · ind over tærsklen' : 'w- / we- · do środka';
        sceneSvg = `
            <!-- Room box on right with open doorway on left wall -->
            <rect x="236" y="34" width="154" height="84" rx="8" fill="${boxFill}" stroke="${boxStroke}" stroke-width="2"/>
            <!-- Doorway gap cover on left wall -->
            <rect x="233" y="61" width="6" height="30" fill="#101419"/>
            <line x1="236" y1="61" x2="226" y2="54" stroke="#7ec4ce" stroke-width="1.6" stroke-dasharray="3 2"/>
            <line x1="236" y1="91" x2="226" y2="98" stroke="#7ec4ce" stroke-width="1.6" stroke-dasharray="3 2"/>
            <!-- Origin dot outside -->
            <circle cx="88" cy="76" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Bold arrow entering room -->
            <line x1="98" y1="76" x2="306" y2="76" stroke="${vecColor}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="304,68 320,76 304,84" fill="${vecColor}"/>
            <circle cx="332" cy="76" r="8" fill="${vecGlow}" stroke="${vecColor}" stroke-width="2"/>
            <circle cx="332" cy="76" r="3" fill="${vecColor}"/>
        `;
    } else if (key === 'wy') {
        caption = supportDa ? 'wy- · ud over tærsklen' : 'wy- · na zewnątrz';
        sceneSvg = `
            <!-- Room box on left with open doorway on right wall -->
            <rect x="70" y="34" width="154" height="84" rx="8" fill="${boxFill}" stroke="${boxStroke}" stroke-width="2"/>
            <rect x="221" y="61" width="6" height="30" fill="#101419"/>
            <line x1="224" y1="61" x2="234" y2="54" stroke="#7ec4ce" stroke-width="1.6" stroke-dasharray="3 2"/>
            <line x1="224" y1="91" x2="234" y2="98" stroke="#7ec4ce" stroke-width="1.6" stroke-dasharray="3 2"/>
            <!-- Origin dot inside -->
            <circle cx="136" cy="76" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Bold arrow exiting room -->
            <line x1="146" y1="76" x2="352" y2="76" stroke="${vecColor}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="350,68 366,76 350,84" fill="${vecColor}"/>
            <circle cx="378" cy="76" r="7" fill="${vecGlow}" stroke="${vecColor}" stroke-width="1.8"/>
        `;
    } else if (key === 'przy') {
        caption = supportDa ? 'przy- · ankomst helt hen til målet' : 'przy- · dotarcie do celu';
        sceneSvg = `
            <!-- Origin dot on left -->
            <circle cx="88" cy="76" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Target beacon on right -->
            <circle cx="352" cy="76" r="22" fill="${vecGlow}" stroke="${vecColor}" stroke-width="1.4" stroke-dasharray="4 3"/>
            <circle cx="352" cy="76" r="11" fill="${boxFill}" stroke="${vecColor}" stroke-width="2.2"/>
            <circle cx="352" cy="76" r="4" fill="#fbbf24"/>
            <!-- Arrival trajectory -->
            <line x1="98" y1="76" x2="318" y2="76" stroke="${vecColor}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="316,68 332,76 316,84" fill="${vecColor}"/>
        `;
    } else if (key === 'od') {
        caption = supportDa ? 'od- / ode- · væk fra udgangspunktet' : 'od- / ode- · oddalenie od punktu';
        sceneSvg = `
            <!-- Origin landmark on left -->
            <rect x="76" y="42" width="46" height="68" rx="7" fill="${boxFill}" stroke="${boxStroke}" stroke-width="2"/>
            <circle cx="99" cy="76" r="7" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
            <!-- Dashed wake + bold departure arrow -->
            <line x1="128" y1="76" x2="176" y2="76" stroke="${vecColor}" stroke-width="2.5" stroke-dasharray="5 5"/>
            <line x1="182" y1="76" x2="356" y2="76" stroke="${vecColor}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="354,68 370,76 354,84" fill="${vecColor}"/>
            <circle cx="382" cy="76" r="4.5" fill="${vecColor}"/>
        `;
    } else if (key === 'prze') {
        caption = supportDa ? 'prze- · tværs over / igennem grænsen' : 'prze- · przez granicę / na drugą stronę';
        sceneSvg = `
            <!-- Center barrier / threshold pillar -->
            <rect x="218" y="34" width="24" height="84" rx="5" fill="${boxFill}" stroke="#64748b" stroke-width="2"/>
            <line x1="222" y1="46" x2="238" y2="56" stroke="#475569" stroke-width="1.4"/>
            <line x1="222" y1="62" x2="238" y2="72" stroke="#475569" stroke-width="1.4"/>
            <line x1="222" y1="78" x2="238" y2="88" stroke="#475569" stroke-width="1.4"/>
            <line x1="222" y1="94" x2="238" y2="104" stroke="#475569" stroke-width="1.4"/>
            <!-- Origin dot on left -->
            <circle cx="88" cy="78" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Arching crossing trajectory over/through barrier -->
            <path d="M 96 78 Q 230 34 356 76" fill="none" stroke="${vecColor}" stroke-width="4" stroke-linecap="round"/>
            <circle cx="230" cy="56" r="6" fill="${vecGlow}" stroke="#fbbf24" stroke-width="1.8"/>
            <polygon points="352,67 368,78 350,83" fill="${vecColor}"/>
            <circle cx="378" cy="78" r="5" fill="${vecColor}"/>
        `;
    } else {
        // do-
        caption = supportDa ? 'do- · helt frem til grænsen / målet' : 'do- · aż do granicy / końca';
        sceneSvg = `
            <!-- Finish wall / boundary line on right -->
            <line x1="358" y1="34" x2="358" y2="118" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>
            <rect x="358" y="34" width="24" height="84" rx="4" fill="rgba(251,191,36,0.08)" stroke="rgba(251,191,36,0.28)" stroke-width="1.2"/>
            <!-- Origin dot on left -->
            <circle cx="88" cy="76" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <!-- Trajectory touching the finish line -->
            <line x1="98" y1="76" x2="338" y2="76" stroke="${vecColor}" stroke-width="4" stroke-linecap="round"/>
            <polygon points="336,68 352,76 336,84" fill="${vecColor}"/>
            <!-- Contact spark at finish line -->
            <circle cx="358" cy="76" r="7" fill="rgba(251,191,36,0.26)" stroke="#fbbf24" stroke-width="2"/>
        `;
    }

    const verbLabel = escHtml(activeVerb || '');

    return `
        <svg viewBox="0 0 460 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escHtml(caption)}">
            <rect x="0" y="0" width="460" height="148" rx="10" fill="#101419"/>
            <!-- Ground baseline -->
            <line x1="36" y1="120" x2="424" y2="120" stroke="rgba(203,213,225,0.16)" stroke-width="1.2"/>
            <!-- Top verb pill -->
            <rect x="164" y="8" width="132" height="22" rx="11" fill="#1a212b" stroke="${mirrorAmber ? '#fbbf24' : '#3d8b96'}" stroke-width="1.3"/>
            <text x="230" y="23" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fbbf24">${verbLabel}</text>
            ${sceneSvg}
            <!-- Bottom caption -->
            <text x="230" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#94a3b8">${escHtml(caption)}</text>
        </svg>
    `;
}

function injectStyles() {
    if (document.getElementById('polsk-ord-sansning-styles')) return;
    const style = document.createElement('style');
    style.id = 'polsk-ord-sansning-styles';
    style.textContent = `
        .pos-wrap {
            max-width: 980px;
            margin: 0 auto;
            padding: 1.25rem 1rem 3.5rem;
            color: #e2e8f0;
            font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .pos-topbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.65rem;
            margin-bottom: 1rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.13);
        }
        .pos-topbar-left {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }
        .pos-btn-ghost {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 8px;
            padding: 0.46rem 0.82rem;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
            text-decoration: none;
            transition: background 0.15s, border-color 0.15s, color 0.15s;
        }
        .pos-btn-ghost:hover:not(:disabled) {
            background: #232d3b;
            border-color: rgba(203, 213, 225, 0.32);
            color: #f8fafc;
        }
        .pos-btn-ghost:disabled {
            opacity: 0.42;
            cursor: default;
        }
        .pos-sister-group {
            display: inline-flex;
            align-items: center;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 999px;
            padding: 0.18rem;
            gap: 0.2rem;
        }
        .pos-sister-pill {
            background: transparent;
            color: #94a3b8;
            border: none;
            border-radius: 999px;
            padding: 0.34rem 0.78rem;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-sister-pill:hover {
            color: #f8fafc;
        }
        .pos-sister-pill.is-active {
            background: #2b6e78;
            color: #ffffff;
        }
        .pos-support-toggle {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 999px;
            padding: 0.42rem 0.9rem;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-support-toggle.is-on {
            background: rgba(43, 110, 120, 0.24);
            border-color: #3d8b96;
            color: #7ec4ce;
        }

        /* Mode Tabs */
        .pos-mode-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 1.15rem;
        }
        .pos-mode-tab {
            display: inline-flex;
            align-items: center;
            gap: 0.48rem;
            background: #151a21;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 10px;
            padding: 0.58rem 1rem;
            font-size: 0.88rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-mode-tab:hover {
            background: #1a212b;
            color: #e2e8f0;
        }
        .pos-mode-tab.is-active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .pos-tab-sub {
            font-size: 0.76rem;
            font-weight: 600;
            opacity: 0.82;
        }

        /* Hero */
        .pos-hero {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.3rem 1.45rem;
            margin-bottom: 1.2rem;
        }
        .pos-kicker {
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.4rem;
        }
        .pos-hero h1 {
            margin: 0 0 0.4rem;
            font-size: 1.5rem;
            font-weight: 800;
            color: #f8fafc;
            letter-spacing: -0.01em;
        }
        .pos-hero p {
            margin: 0;
            color: #94a3b8;
            font-size: 0.93rem;
            line-height: 1.55;
            max-width: 72ch;
        }

        /* 12-card Overview Grid */
        .pos-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(275px, 1fr));
            gap: 0.95rem;
        }
        .pos-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 13px;
            padding: 1.1rem 1.15rem;
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
            cursor: pointer;
            transition: border-color 0.15s, transform 0.15s;
        }
        .pos-card:hover {
            border-color: #3d8b96;
            transform: translateY(-1px);
        }
        .pos-card.is-done {
            border-color: rgba(74, 222, 128, 0.35);
        }
        .pos-card-thumb {
            width: 100%;
            aspect-ratio: 16 / 9;
            object-fit: cover;
            border-radius: 9px;
            display: block;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            margin-bottom: 0.15rem;
        }
        .pos-card-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
        }
        .pos-felt-num {
            font-size: 0.74rem;
            font-weight: 800;
            color: #fbbf24;
            background: rgba(251, 191, 36, 0.12);
            border: 1px solid rgba(251, 191, 36, 0.28);
            border-radius: 6px;
            padding: 0.15rem 0.5rem;
        }
        .pos-done-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.28rem;
            font-size: 0.74rem;
            font-weight: 700;
            color: #4ade80;
            background: rgba(74, 222, 128, 0.12);
            border: 1px solid rgba(74, 222, 128, 0.32);
            border-radius: 999px;
            padding: 0.14rem 0.52rem;
        }
        .pos-pending-badge {
            font-size: 0.74rem;
            font-weight: 700;
            color: #64748b;
        }
        .pos-card-title {
            margin: 0;
            font-size: 1.06rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pos-card-sub {
            margin: 0;
            font-size: 0.84rem;
            color: #94a3b8;
            line-height: 1.4;
        }
        .pos-verb-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 0.3rem;
            margin-top: 0.2rem;
        }
        .pos-verb-chip {
            font-size: 0.73rem;
            font-weight: 600;
            color: #cbd5e1;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 6px;
            padding: 0.16rem 0.45rem;
        }
        .pos-card-foot {
            margin-top: auto;
            padding-top: 0.55rem;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            border-top: 1px solid rgba(203, 213, 225, 0.08);
        }

        /* Primary Button */
        .pos-btn-primary {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #2b6e78;
            color: #f8fafc;
            border: 1px solid #3d8b96;
            border-radius: 8px;
            padding: 0.48rem 0.92rem;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s;
        }
        .pos-btn-primary:hover {
            background: #35838f;
        }

        /* Danish-style 3-box force-dynamics meters */
        .pos-meters-head {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.7rem;
        }
        .pos-meters-verb {
            font-size: 1.08rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pos-meters-gloss {
            font-size: 0.85rem;
            color: #94a3b8;
            font-weight: 600;
        }
        .pos-meters-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 0.7rem;
        }
        .pos-meter-box {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 12px;
            padding: 0.78rem 0.9rem;
            transition: border-color 0.2s ease, background 0.2s ease;
        }
        .pos-meter-box.is-mirror-amber {
            border-color: #fbbf24;
            background: rgba(251, 191, 36, 0.08);
        }
        .pos-meter-label {
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #94a3b8;
            margin-bottom: 0.45rem;
        }
        .pos-meter-sub {
            font-size: 0.82rem;
            color: #cbd5e1;
            font-weight: 700;
            margin-top: 0.25rem;
        }
        .pos-bar-row {
            display: flex;
            gap: 0.3rem;
            align-items: flex-end;
            height: 46px;
            margin: 0.35rem 0;
        }
        .pos-bar-seg {
            flex: 1;
            border-radius: 5px;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            transition: background 0.2s ease, border-color 0.2s ease;
        }
        .pos-bar-seg.lit {
            background: rgba(251, 191, 36, 0.3);
            border-color: #fbbf24;
        }

        /* Felt Workspace */
        .pos-felt-nav {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.55rem;
            margin-bottom: 0.85rem;
        }
        .pos-felt-nav-arrows {
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }
        .pos-felt-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 0.32rem;
            margin-bottom: 1rem;
        }
        .pos-felt-pill {
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 7px;
            padding: 0.3rem 0.62rem;
            font-size: 0.77rem;
            font-weight: 700;
            cursor: pointer;
        }
        .pos-felt-pill.is-done {
            border-color: rgba(74, 222, 128, 0.4);
            color: #86efac;
        }
        .pos-felt-pill.is-active {
            background: #e2e8f0;
            color: #0f172a;
            border-color: #e2e8f0;
        }
        .pos-lab-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1.3rem 1.35rem;
        }
        .pos-lab-head {
            display: flex;
            flex-wrap: wrap;
            align-items: flex-start;
            justify-content: space-between;
            gap: 0.75rem;
            margin-bottom: 0.9rem;
        }
        .pos-lab-badge {
            display: inline-block;
            font-size: 0.74rem;
            font-weight: 800;
            color: #fbbf24;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            margin-bottom: 0.2rem;
        }
        .pos-lab-title {
            margin: 0 0 0.25rem;
            font-size: 1.3rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pos-lab-sub {
            margin: 0;
            font-size: 0.88rem;
            color: #94a3b8;
        }
        .pos-why-box {
            background: rgba(16, 20, 25, 0.8);
            border: 1px solid rgba(126, 196, 206, 0.28);
            border-radius: 9px;
            padding: 0.78rem 0.95rem;
            margin-bottom: 1rem;
            font-size: 0.88rem;
            color: #cbd5e1;
            line-height: 1.52;
        }
        .pos-why-box strong {
            color: #fde68a;
        }

        /* SVG Stage */
        .pos-svg-stage {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.55rem;
            margin-bottom: 0.75rem;
            transition: border-color 0.25s, box-shadow 0.25s;
        }
        .pos-svg-stage svg {
            display: block;
            width: 100%;
            height: auto;
            margin: 0 auto;
        }
        .pos-svg-stage.is-prefix svg {
            max-width: 500px;
        }
        .pos-svg-stage.pos-mirror-flash {
            border-color: #fbbf24;
            box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.26);
        }
        .pos-spec-node {
            cursor: pointer;
            outline: none;
        }
        .pos-spec-node:hover rect:first-child {
            stroke: rgba(126, 196, 206, 0.55);
        }
        .pos-verb-strip {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
            margin-bottom: 0.95rem;
        }
        .pos-verb-btn {
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 8px;
            padding: 0.42rem 0.78rem;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-verb-btn:hover {
            border-color: #7ec4ce;
            color: #f8fafc;
        }
        .pos-verb-btn.is-active {
            background: #2b6e78;
            border-color: #fbbf24;
            color: #ffffff;
        }

        /* Selected Verb Inspector Card */
        .pos-inspector {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-left: 3px solid #2b6e78;
            border-radius: 11px;
            padding: 1rem 1.1rem;
            margin-bottom: 1.1rem;
        }
        .pos-insp-top {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            justify-content: space-between;
            gap: 0.5rem;
            margin-bottom: 0.45rem;
        }
        .pos-insp-lemma-wrap {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }
        .pos-insp-lemma {
            font-size: 1.24rem;
            font-weight: 800;
            color: #fbbf24;
        }
        .pos-aspect-badge {
            font-size: 0.76rem;
            font-weight: 700;
            color: #7ec4ce;
            background: rgba(43, 110, 120, 0.22);
            border: 1px solid rgba(126, 196, 206, 0.35);
            border-radius: 999px;
            padding: 0.16rem 0.58rem;
        }
        .pos-insp-gloss {
            font-size: 0.88rem;
            font-weight: 700;
            color: #e2e8f0;
        }
        .pos-insp-cue {
            font-size: 0.82rem;
            color: #94a3b8;
            margin-bottom: 0.55rem;
        }
        .pos-anker-pl {
            font-size: 1.02rem;
            font-weight: 600;
            color: #f8fafc;
            line-height: 1.45;
            margin: 0 0 0.22rem;
        }
        .pos-anker-da {
            font-size: 0.87rem;
            color: #94a3b8;
            margin: 0;
        }

        /* Sub-tabs (used in Trin 1 felt workspace & trin 3 Ordbogs-grenen) */
        .pos-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 1rem;
        }
        .pos-tab {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 999px;
            padding: 0.42rem 0.9rem;
            font-size: 0.83rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s, color 0.15s;
        }
        .pos-tab:hover {
            background: #232d3b;
            border-color: rgba(203, 213, 225, 0.34);
            color: #f8fafc;
        }
        .pos-tab.is-active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }

        /* Ordbogs-grenen (Trin 3 · WSJP) */
        .pos-ordbog-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 0.6rem;
            margin-top: 0.7rem;
        }
        .pos-ordbog-cell {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 8px;
            padding: 0.62rem 0.78rem;
            font-size: 0.83rem;
            color: #cbd5e1;
            line-height: 1.48;
        }
        .pos-ordbog-label {
            display: block;
            font-size: 0.7rem;
            font-weight: 800;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            color: #fbbf24;
            margin-bottom: 0.24rem;
        }
        .pos-ordbog-foot {
            margin-top: 0.75rem;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 0.5rem;
            flex-wrap: wrap;
        }
        .pos-ob-filter-strip {
            display: flex;
            flex-wrap: wrap;
            gap: 0.32rem;
            margin-bottom: 0.9rem;
        }
        .pos-ob-filter-pill {
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 7px;
            padding: 0.28rem 0.62rem;
            font-size: 0.76rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-ob-filter-pill:hover {
            border-color: #7ec4ce;
            color: #f8fafc;
        }
        .pos-ob-filter-pill.is-active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .pos-ob-word-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));
            gap: 0.42rem;
            margin-bottom: 1rem;
        }
        .pos-ob-word-chip {
            background: #1a212b;
            color: #e2e8f0;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 9px;
            padding: 0.48rem 0.68rem;
            text-align: left;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            gap: 0.12rem;
            transition: border-color 0.15s, background 0.15s;
        }
        .pos-ob-word-chip:hover {
            border-color: #7ec4ce;
            background: #202a36;
        }
        .pos-ob-word-chip.is-active {
            background: rgba(43, 110, 120, 0.32);
            border-color: #fbbf24;
            color: #ffffff;
        }
        .pos-ob-word-lemma {
            font-size: 0.88rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pos-ob-word-chip.is-active .pos-ob-word-lemma {
            color: #fbbf24;
        }
        .pos-ob-word-meta {
            font-size: 0.71rem;
            color: #94a3b8;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .pos-ob-wsjp-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.42rem;
            background: #2b6e78;
            color: #ffffff;
            border: 1px solid #4c9ba6;
            border-radius: 8px;
            padding: 0.48rem 0.92rem;
            font-size: 0.84rem;
            font-weight: 700;
            text-decoration: none;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s;
        }
        .pos-ob-wsjp-btn:hover {
            background: #35838f;
            border-color: #7ec4ce;
            color: #ffffff;
        }
        .pos-ob-word-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
            margin-bottom: 1rem;
        }
        .pos-ob-word-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.42rem;
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 999px;
            padding: 0.4rem 0.85rem;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-ob-word-pill:hover {
            border-color: #7ec4ce;
            color: #f8fafc;
        }
        .pos-ob-word-pill.is-active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }
        .pos-ob-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            display: inline-block;
            background: rgba(148, 163, 184, 0.35);
        }
        .pos-ob-dot.is-done {
            background: #4ade80;
        }
        .pos-ob-stage {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 1rem 1.05rem;
            margin-bottom: 1rem;
        }
        .pos-ob-force-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(205px, 1fr));
            gap: 0.6rem;
            margin-top: 0.75rem;
        }
        .pos-ob-force-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-left-width: 3px;
            border-radius: 10px;
            padding: 0.7rem 0.82rem;
        }
        .pos-ob-force-title {
            font-size: 0.88rem;
            font-weight: 800;
            color: #f8fafc;
            margin-bottom: 0.25rem;
        }
        .pos-ob-force-ex {
            font-size: 0.8rem;
            color: #94a3b8;
            line-height: 1.42;
        }
        .pos-ob-quote {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-left: 3px solid #7ec4ce;
            border-radius: 9px;
            padding: 0.85rem 1rem;
            margin-bottom: 0.85rem;
        }
        .pos-ob-quote-pl {
            font-size: 1.06rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.48;
            margin: 0;
        }
        .pos-ob-quote-da {
            font-size: 0.86rem;
            color: #94a3b8;
            margin: 0.28rem 0 0;
            line-height: 1.42;
        }
        .pos-ob-force-opts {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(205px, 1fr));
            gap: 0.55rem;
            margin-bottom: 0.85rem;
        }
        .pos-ob-force-btn {
            background: #1a212b;
            color: #f8fafc;
            border: 1.5px solid rgba(203, 213, 225, 0.18);
            border-left-width: 4px;
            border-radius: 10px;
            padding: 0.68rem 0.82rem;
            text-align: left;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            gap: 0.18rem;
            transition: background 0.15s, border-color 0.15s;
        }
        .pos-ob-force-btn:hover:not(:disabled) {
            background: #232d3b;
            border-color: #7ec4ce;
        }
        .pos-ob-force-btn:disabled {
            cursor: default;
        }
        .pos-ob-force-btn.is-correct {
            background: rgba(34, 197, 94, 0.18);
            border-color: #4ade80;
        }
        .pos-ob-force-btn.is-wrong {
            background: rgba(239, 68, 68, 0.16);
            border-color: #f87171;
        }
        .pos-ob-bridge-list {
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
            margin-bottom: 0.85rem;
        }
        .pos-ob-bridge-btn {
            background: #1a212b;
            color: #f1f5f9;
            border: 1.5px solid rgba(203, 213, 225, 0.18);
            border-radius: 10px;
            padding: 0.68rem 0.95rem;
            text-align: left;
            cursor: pointer;
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.45rem;
            transition: background 0.15s, border-color 0.15s;
        }
        .pos-ob-bridge-btn:hover:not(:disabled) {
            background: #243040;
            border-color: #7ec4ce;
        }
        .pos-ob-bridge-btn:disabled {
            cursor: default;
        }
        .pos-ob-bridge-btn.is-correct {
            background: rgba(34, 197, 94, 0.18);
            border-color: #4ade80;
            color: #bbf7d0;
        }
        .pos-ob-bridge-btn.is-wrong {
            background: rgba(239, 68, 68, 0.16);
            border-color: #f87171;
            color: #fecaca;
        }
        .pos-ob-bridge-ord {
            font-size: 0.98rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pos-ob-bridge-kraft {
            font-size: 0.83rem;
            color: #94a3b8;
            font-weight: 500;
        }

        /* Sporjagt / Context Tasks */
        .pos-quiz-box {
            margin-top: 1.15rem;
            padding-top: 1.05rem;
            border-top: 1px solid rgba(203, 213, 225, 0.12);
        }
        .pos-quiz-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 0.55rem;
        }
        .pos-quiz-tag {
            font-size: 0.76rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #fbbf24;
        }
        .pos-quiz-count {
            font-size: 0.8rem;
            font-weight: 700;
            color: #94a3b8;
        }
        .pos-quiz-prompt {
            font-size: 0.92rem;
            color: #cbd5e1;
            margin: 0 0 0.5rem;
            line-height: 1.45;
        }
        .pos-quiz-sentence {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-left: 3px solid #fbbf24;
            border-radius: 8px;
            padding: 0.72rem 0.95rem;
            font-size: 1.04rem;
            font-weight: 600;
            color: #f8fafc;
            margin-bottom: 0.8rem;
        }
        .pos-blank {
            display: inline-block;
            min-width: 56px;
            text-align: center;
            color: #fbbf24;
            border-bottom: 2px solid #fbbf24;
            padding: 0 0.25rem;
            font-weight: 800;
        }
        .pos-options {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
            margin-bottom: 0.8rem;
        }
        .pos-opt-btn {
            background: #1a212b;
            color: #f1f5f9;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 9px;
            padding: 0.55rem 1rem;
            font-size: 0.94rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-opt-btn:hover:not(:disabled) {
            background: #243040;
            border-color: #7ec4ce;
        }
        .pos-opt-btn.is-correct {
            background: rgba(34, 197, 94, 0.2);
            border-color: #4ade80;
            color: #bbf7d0;
        }
        .pos-opt-btn.is-wrong {
            background: rgba(239, 68, 68, 0.18);
            border-color: #f87171;
            color: #fecaca;
        }
        .pos-feedback {
            border-radius: 9px;
            padding: 0.78rem 0.95rem;
            font-size: 0.89rem;
            line-height: 1.5;
            margin-bottom: 0.75rem;
        }
        .pos-feedback.is-ok {
            background: rgba(34, 197, 94, 0.12);
            border: 1px solid rgba(74, 222, 128, 0.35);
            color: #dcfce7;
        }
        .pos-feedback.is-err {
            background: rgba(239, 68, 68, 0.12);
            border: 1px solid rgba(248, 113, 113, 0.35);
            color: #fee2e2;
        }
        .pos-mirror-cue {
            margin-top: 0.35rem;
            font-size: 0.81rem;
            font-weight: 700;
            color: #fbbf24;
        }

        /* Completion Card */
        .pos-complete-card {
            margin-top: 1rem;
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(74, 222, 128, 0.4);
            border-radius: 12px;
            padding: 1.05rem 1.2rem;
        }
        .pos-complete-title {
            display: flex;
            align-items: center;
            gap: 0.45rem;
            font-size: 1.02rem;
            font-weight: 800;
            color: #86efac;
            margin: 0 0 0.35rem;
        }
        .pos-complete-text {
            margin: 0 0 0.85rem;
            font-size: 0.9rem;
            color: #e2e8f0;
            line-height: 1.48;
        }
        .pos-complete-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
        }

        /* Prefix Lab 4x6 */
        .pos-matrix-row {
            margin-bottom: 0.8rem;
        }
        .pos-matrix-label {
            font-size: 0.74rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #94a3b8;
            margin-bottom: 0.4rem;
        }
        .pos-matrix-btns {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
        }
        .pos-matrix-btn {
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 8px;
            padding: 0.48rem 0.85rem;
            font-size: 0.88rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pos-matrix-btn:hover {
            border-color: #7ec4ce;
            color: #f8fafc;
        }
        .pos-matrix-btn.is-active {
            background: #2b6e78;
            border-color: #fbbf24;
            color: #ffffff;
        }
        .pos-matrix-btn-sub {
            font-size: 0.74rem;
            font-weight: 500;
            opacity: 0.8;
            margin-left: 0.35rem;
        }

        /* 5-Zone Panorama Vrimmelbillede */
        .pos-vrimmel-card {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 0.8rem;
            margin-bottom: 0.9rem;
        }
        .pos-vrimmel-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 0.65rem;
        }
        .pos-vrimmel-bar-group {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.4rem;
        }
        .pos-vr-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 999px;
            padding: 0.32rem 0.75rem;
            font-size: 0.79rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s, color 0.15s;
        }
        .pos-vr-pill:hover:not(:disabled) {
            background: #232d3b;
            border-color: rgba(203, 213, 225, 0.34);
            color: #f8fafc;
        }
        .pos-vr-pill.is-active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }
        .pos-vr-pill.is-primary {
            background: #2b6e78;
            border-color: #3d8b96;
            color: #ffffff;
        }
        .pos-vr-pill.is-primary:hover:not(:disabled) {
            background: #35838f;
            border-color: #4c9ba6;
        }
        .pos-vr-pill:disabled {
            opacity: 0.48;
            cursor: not-allowed;
        }
        .pos-vrimmel-frame {
            position: relative;
            width: 100%;
            border-radius: 10px;
            overflow: hidden;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
        }
        .pos-vrimmel-frame img {
            width: 100%;
            height: auto;
            display: block;
        }
        .pos-vrimmel-zone {
            position: absolute;
            top: 0;
            bottom: 0;
            border: 2px solid transparent;
            background: rgba(15, 20, 27, 0.08);
            cursor: pointer;
            transition: background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: center;
            padding: 0.42rem 0.2rem;
            box-sizing: border-box;
        }
        .pos-vrimmel-zone:hover {
            background: rgba(251, 191, 36, 0.08);
            border-color: rgba(251, 191, 36, 0.55);
        }
        .pos-vrimmel-zone.is-active {
            background: rgba(251, 191, 36, 0.13);
            border-color: #fbbf24;
            box-shadow: inset 0 0 0 1px rgba(251, 191, 36, 0.5);
        }
        .pos-vrimmel-zone.is-ok {
            border-color: #4ade80;
            background: rgba(22, 163, 74, 0.15);
        }
        .pos-vrimmel-zone.is-no {
            border-color: #f87171;
            background: rgba(220, 38, 38, 0.15);
        }
        .pos-vz-badge {
            background: rgba(15, 20, 27, 0.88);
            border: 1px solid rgba(203, 213, 225, 0.28);
            color: #f8fafc;
            font-size: 0.72rem;
            font-weight: 800;
            padding: 0.18rem 0.5rem;
            border-radius: 999px;
            max-width: 96%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            backdrop-filter: blur(4px);
        }
        .pos-vrimmel-zone.is-active .pos-vz-badge {
            background: #fbbf24;
            border-color: #fbbf24;
            color: #0f172a;
        }
        .pos-vrimmel-dropdowns {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 0.5rem;
            margin-top: 0.72rem;
        }
        @media (max-width: 720px) {
            .pos-vrimmel-dropdowns { grid-template-columns: 1fr; }
        }
        .pos-vd-cell {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 10px;
            padding: 0.52rem 0.58rem;
            display: flex;
            flex-direction: column;
            gap: 0.32rem;
        }
        .pos-vd-cell.is-ok { border-color: #4ade80; }
        .pos-vd-cell.is-no { border-color: #f87171; }
        .pos-vd-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.73rem;
            font-weight: 800;
            color: #94a3b8;
        }
        .pos-vd-select {
            width: 100%;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.24);
            color: #f8fafc;
            border-radius: 8px;
            padding: 0.42rem 0.48rem;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
        }
        .pos-vd-fb {
            font-size: 0.74rem;
            line-height: 1.32;
            display: flex;
            align-items: flex-start;
            gap: 0.25rem;
        }
        .pos-vd-fb.is-ok { color: #86efac; }
        .pos-vd-fb.is-no { color: #fde68a; }
        .pos-vrimmel-foot {
            margin-top: 0.72rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
    `;
    document.head.appendChild(style);
}

export function renderPolskOrdSansningView(container, navigateFn, extraData = {}) {
    injectStyles();

    let supportDa = getDanishSupport();
    let activeTab = 'felter'; // 'felter' | 'praefiks' | 'ordbog'
    let activeFeltIdx = null; // null = 12-card overview, 0..11 = felt workspace

    // Felt workspace state (Trin 1)
    let feltSubTab = 'udforsk'; // 'udforsk' | 'sporjagt'
    let selectedLemma = null;
    let showFeltWhy = false;
    let feltTaskIdx = 0;
    let feltAnswered = null; // { selectedIdx, isCorrect }
    let feltDone = false;
    let feltMirrorAmber = false;

    // 5-zone panorama (vrimmelbillede) state
    let vrimmelMode = 'udforsk'; // 'udforsk' | 'gaet'
    let vrimmelPure = false;
    let vrimmelHelpPower = false;
    let vrimmelGuesses = ['', '', '', '', ''];
    let vrimmelChecked = false;

    // Prefix workshop state (Trin 2)
    const ws = POLSK_PRAEFIKS_VAERKSTED || {};
    const prefixRoots = getPrefixRoots(ws);
    const prefixList = getPrefixList(ws);
    let activeRootId = prefixRoots[0]?.id || '-jść';
    let activePrefixId = prefixList[0]?.id || 'w';
    let showPrefixWhy = false;
    let prefixTaskIdx = 0;
    let prefixAnswered = null; // { selectedIdx, isCorrect }
    let prefixDone = false;
    let prefixMirrorAmber = false;

    // Ordbogs-grenen state (Trin 3 · WSJP)
    const obWs = POLSK_ORDBOG_VAERKSTED || {};
    let ordbogSubTab = 'udforsk'; // 'udforsk' | 'baneA' | 'baneB' | 'baneC'
    let showOrdbogWhy = false;
    let ordbogFilterFelt = 'all'; // 'all' | 0..11
    let ordbogSelectedLemma = null;

    // Trin 3 · Bane A (Mærk kraften i ordet - 8 ord)
    let baWordIdx = 0;
    let baTaskIdx = 0;
    let baChoice = null; // force id
    let baScore = 0;
    let baDone = false;
    const baCompletedWords = new Set();

    // Trin 3 · Bane B (Byg broen - 8 opgaver)
    let bbIdx = 0;
    let bbChoice = null; // choice index
    let bbScore = 0;
    let bbDone = false;

    // Trin 3 · Bane C (Ordbogs-detektiv - 5 WSJP-missioner)
    let bcIdx = 0;
    let bcChoice = null; // choice index
    let bcScore = 0;
    let bcDone = false;

    // Deep-link parsing (supports extraData.subRoute or extraData.subPath)
    const rawSub = String(extraData?.subRoute || extraData?.subPath || '').trim();
    if (rawSub) {
        const parts = rawSub.split('/').filter(Boolean).map(p => {
            try { return decodeURIComponent(p); } catch { return p; }
        });
        const p0 = (parts[0] || '').toLowerCase();
        const p1 = (parts[1] || '').toLowerCase();
        const p2 = parts[2] || '';

        if (p0 === 'praefiks' || p0 === 'prefiks' || p0 === 'trin2') {
            activeTab = 'praefiks';
        } else if (p0 === 'ordbog' || p0 === 'trin3') {
            activeTab = 'ordbog';
            if (p1 === 'banea' || p1 === 'kraft') {
                ordbogSubTab = 'baneA';
                if (p2 && Array.isArray(obWs.kraftOrd)) {
                    const foundW = obWs.kraftOrd.findIndex(w =>
                        String(w.id || '').toLowerCase() === p2.toLowerCase() ||
                        String(w.ord || '').toLowerCase() === p2.toLowerCase()
                    );
                    if (foundW >= 0) baWordIdx = foundW;
                }
            } else if (p1 === 'baneb') {
                ordbogSubTab = 'baneB';
            } else if (p1 === 'banec') {
                ordbogSubTab = 'baneC';
            } else {
                ordbogSubTab = 'udforsk';
                if (p2) ordbogSelectedLemma = p2;
            }
        } else {
            const m = p0.match(/felt[-_]?(\d+)/);
            if (m) {
                const num = Number(m[1]);
                if (num >= 1 && num <= ALL_FELTER.length) {
                    activeTab = 'felter';
                    activeFeltIdx = num - 1;
                    if (p1 === 'sporjagt') feltSubTab = 'sporjagt';
                }
            }
        }
    }

    function openFelt(idx) {
        activeTab = 'felter';
        activeFeltIdx = idx;
        const felt = ALL_FELTER[idx];
        const ordered = getOrderedVerbs(felt);
        selectedLemma = ordered[0]?.lemma || null;
        feltSubTab = 'udforsk';
        showFeltWhy = false;
        feltTaskIdx = 0;
        feltAnswered = null;
        feltDone = false;
        feltMirrorAmber = false;
        vrimmelMode = 'udforsk';
        vrimmelPure = false;
        vrimmelHelpPower = false;
        vrimmelGuesses = ['', '', '', '', ''];
        vrimmelChecked = false;
        render();
    }

    function openPrefixWorkshop() {
        activeTab = 'praefiks';
        showPrefixWhy = false;
        prefixMirrorAmber = false;
        render();
    }

    function openOrdbogWorkshop(subTab = null) {
        activeTab = 'ordbog';
        if (subTab) ordbogSubTab = subTab;
        showOrdbogWhy = false;
        render();
    }

    function flashStage(elementId) {
        const el = document.getElementById(elementId);
        if (!el) return;
        el.classList.add('pos-mirror-flash');
        setTimeout(() => el.classList.remove('pos-mirror-flash'), 1250);
    }

    function render() {
        const doneSet = getDoneSet();
        container.innerHTML = '';

        const wrap = document.createElement('div');
        wrap.className = 'pos-wrap';

        // 1. Top Navigation Bar
        const topbar = document.createElement('div');
        topbar.className = 'pos-topbar';

        const topLeft = document.createElement('div');
        topLeft.className = 'pos-topbar-left';

        const backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'pos-btn-ghost';
        backBtn.innerHTML = `${SVG_BACK}<span>${supportDa ? 'Træn polsk' : 'Kurs polskiego'}</span>`;
        backBtn.onclick = () => navigateFn('polsk_hub');
        topLeft.appendChild(backBtn);

        const sisterGroup = document.createElement('div');
        sisterGroup.className = 'pos-sister-group';

        const gramPill = document.createElement('button');
        gramPill.type = 'button';
        gramPill.className = 'pos-sister-pill';
        gramPill.textContent = supportDa
            ? 'Grammatik og min sansning (polsk)'
            : 'Gramatyka i zmysły (Polski)';
        gramPill.onclick = () => navigateFn('polsk_grammatik_sansning');
        sisterGroup.appendChild(gramPill);

        const ordPill = document.createElement('button');
        ordPill.type = 'button';
        ordPill.className = 'pos-sister-pill is-active';
        ordPill.textContent = supportDa
            ? 'Ord og min sansning (polsk)'
            : 'Słowa i zmysły (Polski)';
        sisterGroup.appendChild(ordPill);

        topLeft.appendChild(sisterGroup);

        const guideLink = document.createElement('a');
        guideLink.className = 'pos-btn-ghost';
        guideLink.href = 'polsk_ord_vejledning.html';
        guideLink.target = '_blank';
        guideLink.rel = 'noopener';
        guideLink.style.textDecoration = 'none';
        guideLink.title = 'Åbn brugervejledningen i en ny fane';
        guideLink.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg><span>${supportDa ? 'Brugervejledning' : 'Instrukcja'}</span>`;
        topLeft.appendChild(guideLink);

        const supBtn = document.createElement('button');
        supBtn.type = 'button';
        supBtn.className = `pos-support-toggle ${supportDa ? 'is-on' : ''}`;
        supBtn.innerHTML = `${SVG_GLOBE}<span>${supportDa ? 'Dansk støtte: til' : 'Tylko po polsku'}</span>`;
        supBtn.onclick = () => {
            supportDa = !supportDa;
            setDanishSupport(supportDa);
            render();
        };

        topbar.appendChild(topLeft);
        topbar.appendChild(supBtn);
        wrap.appendChild(topbar);

        // 2. Three-Stage Top-Level Menu (matching OrdSansningView.js)
        const modeTabs = document.createElement('div');
        modeTabs.className = 'pos-mode-tabs';
        modeTabs.setAttribute('role', 'tablist');

        const tab1 = document.createElement('button');
        tab1.type = 'button';
        tab1.className = `pos-mode-tab ${activeTab === 'felter' ? 'is-active' : ''}`;
        tab1.innerHTML = `${SVG_GRID}<span>${supportDa ? 'Trin 1 · De 12 sansefelter (60 ord)' : 'Etap 1 · 12 pól zmysłowych (60 słów)'}</span>`;
        tab1.onclick = () => {
            activeTab = 'felter';
            render();
        };

        const tab2 = document.createElement('button');
        tab2.type = 'button';
        tab2.className = `pos-mode-tab ${activeTab === 'praefiks' ? 'is-active' : ''}`;
        tab2.innerHTML = `${SVG_COMPASS}<span>${supportDa ? 'Trin 2 · Præfiks-værksted' : 'Etap 2 · Warsztat przedrostków'}</span>`;
        tab2.onclick = () => openPrefixWorkshop();

        const tab3 = document.createElement('button');
        tab3.type = 'button';
        tab3.className = `pos-mode-tab ${activeTab === 'ordbog' ? 'is-active' : ''}`;
        tab3.innerHTML = `${SVG_BOOK}<span>${supportDa ? 'Trin 3 · Ordbogs-grenen (WSJP)' : 'Etap 3 · Gałąź słownikowa (WSJP)'}</span>`;
        tab3.onclick = () => openOrdbogWorkshop();

        modeTabs.appendChild(tab1);
        modeTabs.appendChild(tab2);
        modeTabs.appendChild(tab3);
        wrap.appendChild(modeTabs);

        // 3. Body
        if (activeTab === 'praefiks') {
            renderPrefixWorkshop(wrap, doneSet);
        } else if (activeTab === 'ordbog') {
            renderOrdbogWorkshop(wrap);
        } else if (activeFeltIdx === null) {
            renderFelterOverview(wrap, doneSet);
        } else {
            renderFeltWorkspace(wrap, doneSet);
        }

        container.appendChild(wrap);
    }

    function renderFelterOverview(wrap, doneSet) {
        const doneCount = ALL_FELTER.filter(f => doneSet.has(f.id || `felt-${f.num}`)).length;
        const totalVerbs = ALL_FELTER.reduce((acc, f) => acc + (Array.isArray(f.ord) ? f.ord.length : 0), 0);

        const hero = document.createElement('div');
        hero.className = 'pos-hero';
        hero.innerHTML = `
            <div class="pos-kicker">${supportDa ? `POLSK · ${ALL_FELTER.length} SANSEFELTER · ${totalVerbs} VERBER · ${doneCount} / ${ALL_FELTER.length} FULDFØRT` : `POLSKI · ${ALL_FELTER.length} PÓL · ${totalVerbs} CZASOWNIKÓW · ${doneCount} / ${ALL_FELTER.length}`}</div>
            <h1>${supportDa ? 'Ord og min sansning af verden - polsk' : 'Słowa i moje zmysły - polski'}</h1>
            <p>${supportDa
                ? 'Udforsk 60 højfrekvente polske verber fordelt på 12 sansefelter fra kraft 1 til 5 - med aspektpar, retning, linse, ordbogs-gren (metafor, metonymi, meronymi, WSJP) og sporjagt.'
                : 'Odkryj 60 polskich czasowników w 12 polach zmysłowych w skali od 1 do 5 - z parami aspektowymi, kierunkiem, soczewką i zadaniami w kontekście.'}</p>
        `;
        wrap.appendChild(hero);

        const grid = document.createElement('div');
        grid.className = 'pos-grid';

        ALL_FELTER.forEach((felt, idx) => {
            const feltKey = felt.id || `felt-${felt.num}`;
            const isDone = doneSet.has(feltKey);
            const ordered = getOrderedVerbs(felt);
            const title = supportDa ? (felt.titelDa || felt.titelPl) : (felt.titelPl || felt.titelDa);
            const sub = supportDa
                ? (felt.undertitelDa || felt.subtitleDa || felt.undertitelPl || '')
                : (felt.undertitelPl || felt.subtitlePl || felt.undertitelDa || '');

            const card = document.createElement('div');
            card.className = `pos-card ${isDone ? 'is-done' : ''}`;
            const thumbFallback = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 340"><rect width="1000" height="340" fill="#0f141b"/>${ordered.map((o, i) => `<g><rect x="${i * 200 + 8}" y="12" width="184" height="316" rx="14" fill="#151a21" stroke="rgba(203,213,225,0.18)" stroke-width="1.5"/><rect x="${i * 200 + 76}" y="${220 - o.kraft * 24}" width="48" height="${o.kraft * 24}" rx="6" fill="${i < 2 ? '#38bdf8' : (i === 2 ? '#5eead4' : '#fbbf24')}" opacity="0.78"/><text x="${i * 200 + 100}" y="270" text-anchor="middle" fill="#f1f5f9" font-family="system-ui,sans-serif" font-size="22" font-weight="700">${o.lemma}</text></g>`).join('')}</svg>`)}`;
            card.innerHTML = `
                ${felt.vrimmelImg ? `<img class="pos-card-thumb" src="${escHtml(`${baseUrl}${felt.vrimmelImg}`)}" alt="${escHtml(title)}" loading="lazy" onerror="this.onerror=null; this.src='${thumbFallback}';" />` : ''}
                <div class="pos-card-head">
                    <span class="pos-felt-num">${supportDa ? `Felt ${felt.num}` : `Pole ${felt.num}`}</span>
                    ${isDone
                        ? `<span class="pos-done-badge">${SVG_CHECK}<span>${supportDa ? 'Fuldført' : 'Ukończono'}</span></span>`
                        : `<span class="pos-pending-badge">${ordered.length} ${supportDa ? 'verber' : 'słów'}</span>`}
                </div>
                <h2 class="pos-card-title">${escHtml(title)}</h2>
                <p class="pos-card-sub">${escHtml(sub)}</p>
                <div class="pos-verb-chips">
                    ${ordered.map(v => `<span class="pos-verb-chip">${escHtml(v.lemma)}</span>`).join('')}
                </div>
                <div class="pos-card-foot">
                    <button type="button" class="pos-btn-primary">
                        <span>${supportDa ? 'Åbn felt' : 'Otwórz'}</span>${SVG_ARROW}
                    </button>
                </div>
            `;
            card.onclick = () => openFelt(idx);
            grid.appendChild(card);
        });

        wrap.appendChild(grid);
    }

    function renderFeltWorkspace(wrap, doneSet) {
        const felt = ALL_FELTER[activeFeltIdx];
        if (!felt) {
            activeFeltIdx = null;
            render();
            return;
        }
        const feltKey = felt.id || `felt-${felt.num}`;
        const ordered = getOrderedVerbs(felt);
        if (!selectedLemma || !ordered.some(v => v.lemma === selectedLemma)) {
            selectedLemma = ordered[0]?.lemma || null;
        }
        const activeVerb = ordered.find(v => v.lemma === selectedLemma) || ordered[0];

        // Top Felt nav bar: Back to 12 felter + Prev/Next
        const navBar = document.createElement('div');
        navBar.className = 'pos-felt-nav';

        const backToGrid = document.createElement('button');
        backToGrid.type = 'button';
        backToGrid.className = 'pos-btn-ghost';
        backToGrid.innerHTML = `${SVG_BACK}<span>${supportDa ? 'Alle 12 sansefelter' : 'Wszystkie 12 pól'}</span>`;
        backToGrid.onclick = () => {
            activeFeltIdx = null;
            render();
        };

        const arrows = document.createElement('div');
        arrows.className = 'pos-felt-nav-arrows';

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'pos-btn-ghost';
        prevBtn.disabled = activeFeltIdx <= 0;
        prevBtn.innerHTML = `${SVG_BACK}<span>${supportDa ? 'Forrige' : 'Poprzednie'}</span>`;
        prevBtn.onclick = () => {
            if (activeFeltIdx > 0) openFelt(activeFeltIdx - 1);
        };

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'pos-btn-ghost';
        nextBtn.disabled = activeFeltIdx >= ALL_FELTER.length - 1;
        nextBtn.innerHTML = `<span>${supportDa ? 'Næste' : 'Następne'}</span>${SVG_NEXT}`;
        nextBtn.onclick = () => {
            if (activeFeltIdx < ALL_FELTER.length - 1) openFelt(activeFeltIdx + 1);
        };

        arrows.appendChild(prevBtn);
        arrows.appendChild(nextBtn);
        navBar.appendChild(backToGrid);
        navBar.appendChild(arrows);
        wrap.appendChild(navBar);

        // Quick 1..12 Felt selector strip
        const pillStrip = document.createElement('div');
        pillStrip.className = 'pos-felt-pills';
        ALL_FELTER.forEach((f, idx) => {
            const fKey = f.id || `felt-${f.num}`;
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `pos-felt-pill ${idx === activeFeltIdx ? 'is-active' : ''} ${doneSet.has(fKey) ? 'is-done' : ''}`;
            b.textContent = `${f.num}. ${supportDa ? (f.titelDa || f.titelPl) : (f.titelPl || f.titelDa)}`;
            b.onclick = () => openFelt(idx);
            pillStrip.appendChild(b);
        });
        wrap.appendChild(pillStrip);

        // Main Workspace Card
        const card = document.createElement('div');
        card.className = 'pos-lab-card';

        // Header + hidden-by-default ? Hvorfor?
        const title = supportDa ? (felt.titelDa || felt.titelPl) : (felt.titelPl || felt.titelDa);
        const sub = supportDa
            ? (felt.undertitelDa || felt.subtitleDa || felt.undertitelPl || '')
            : (felt.undertitelPl || felt.subtitlePl || felt.undertitelDa || '');

        const head = document.createElement('div');
        head.className = 'pos-lab-head';
        head.innerHTML = `
            <div>
                <span class="pos-lab-badge">${supportDa ? `Felt ${felt.num} af ${ALL_FELTER.length}` : `Pole ${felt.num} z ${ALL_FELTER.length}`}</span>
                <h2 class="pos-lab-title">${escHtml(title)}</h2>
                <p class="pos-lab-sub">${escHtml(sub)}</p>
            </div>
            <button type="button" class="pos-btn-ghost" id="pos-felt-why-btn">
                ${SVG_HELP}<span>${supportDa ? (showFeltWhy ? 'Skjul forklaring' : 'Hvorfor?') : (showFeltWhy ? 'Ukryj' : 'Dlaczego?')}</span>
            </button>
        `;
        head.querySelector('#pos-felt-why-btn').onclick = () => {
            showFeltWhy = !showFeltWhy;
            render();
        };
        card.appendChild(head);

        if (showFeltWhy) {
            const whyBox = document.createElement('div');
            whyBox.className = 'pos-why-box';
            whyBox.innerHTML = fmtMd(supportDa ? (felt.hvorforDa || felt.hvorforPl) : (felt.hvorforPl || felt.hvorforDa));
            card.appendChild(whyBox);
        }

        // 2-tab bar inside each felt: Udforsk | Sporjagt (5 opgaver)
        const subTabs = document.createElement('div');
        subTabs.className = 'pos-tabs';
        subTabs.setAttribute('role', 'tablist');
        const tasksCount = Array.isArray(felt.sporjagt) ? felt.sporjagt.length : 5;
        const subTabDefs = [
            { id: 'udforsk', label: supportDa ? '1. Udforsk (Panorama & spektrum)' : '1. Odkrywaj (Obraz i spektrum)' },
            { id: 'sporjagt', label: supportDa ? `2. Sporjagt (${tasksCount} opgaver)` : `2. Zadania w kontekście (${tasksCount})` }
        ];
        subTabDefs.forEach(def => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `pos-tab ${feltSubTab === def.id ? 'is-active' : ''}`;
            b.textContent = def.label;
            b.onclick = () => {
                feltSubTab = def.id;
                render();
            };
            subTabs.appendChild(b);
        });
        card.appendChild(subTabs);

        // Interactive 5-Zone Panorama ("vrimmelbillede") on Udforsk tab
        if (feltSubTab === 'udforsk' && felt.vrimmelImg && Array.isArray(felt.vrimmelZones) && felt.vrimmelZones.length) {
            const zones = felt.vrimmelZones;
            const sortedOptions = [...ordered].map(o => o.lemma).sort((a, b) => a.localeCompare(b, 'pl'));
            const allPicked = zones.every((_, i) => Boolean(vrimmelGuesses[i]));
            const correctCount = zones.reduce((acc, z, i) => acc + (vrimmelGuesses[i] === z.lemma ? 1 : 0), 0);

            const vrCard = document.createElement('div');
            vrCard.className = 'pos-vrimmel-card';
            vrCard.innerHTML = `
                <div class="pos-vrimmel-toolbar">
                    <div class="pos-vrimmel-bar-group">
                        <button type="button" class="pos-vr-pill ${vrimmelMode === 'udforsk' ? 'is-active' : ''}" data-pos-vr-mode="udforsk">
                            ${supportDa ? 'Udforsk billedet' : 'Odkrywaj obraz'}
                        </button>
                        <button type="button" class="pos-vr-pill ${vrimmelMode === 'gaet' ? 'is-active' : ''}" data-pos-vr-mode="gaet">
                            ${supportDa ? 'Gæt på billedet (Rullemenu)' : 'Zgadnij na obrazie'}
                        </button>
                    </div>
                    <div class="pos-vrimmel-bar-group">
                        ${vrimmelMode === 'gaet' ? `
                            <button type="button" class="pos-vr-pill ${vrimmelHelpPower ? 'is-active' : ''}" id="pos-vr-help">
                                ${supportDa
                                    ? (vrimmelHelpPower ? 'Skjul kraft-hjælp' : 'Vis kraft-hjælp')
                                    : (vrimmelHelpPower ? 'Ukryj siłę' : 'Pokaż siłę')}
                            </button>
                        ` : `
                            <button type="button" class="pos-vr-pill ${vrimmelPure ? 'is-active' : ''}" id="pos-vr-pure">
                                ${supportDa
                                    ? (vrimmelPure ? 'Vis felter' : 'Rent billede')
                                    : (vrimmelPure ? 'Pokaż pola' : 'Czysty obraz')}
                            </button>
                        `}
                    </div>
                </div>

                <div class="pos-vrimmel-frame">
                    <img src="${escHtml(`${baseUrl}${felt.vrimmelImg}`)}" alt="${escHtml(title)}" onerror="this.onerror=null; this.src='data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 340"><rect width="1000" height="340" fill="#0f141b"/>${zones.map((z, i) => { const wObj = ordered.find(o => o.lemma === z.lemma) || { kraft: i + 1 }; return `<g><rect x="${i * 200 + 8}" y="12" width="184" height="316" rx="14" fill="#151a21" stroke="rgba(203,213,225,0.18)" stroke-width="1.5"/><rect x="${i * 200 + 76}" y="${230 - wObj.kraft * 24}" width="48" height="${wObj.kraft * 24}" rx="6" fill="${i < 2 ? '#38bdf8' : (i === 2 ? '#5eead4' : '#fbbf24')}" opacity="0.75"/></g>`; }).join('')}</svg>`)}';" />
                    ${!vrimmelPure ? zones.map((z, idx) => {
                        const wordObj = ordered.find(o => o.lemma === z.lemma);
                        const isActive = vrimmelMode === 'udforsk' && z.lemma === selectedLemma;
                        let stateCls = isActive ? 'is-active' : '';
                        if (vrimmelMode === 'gaet' && vrimmelChecked) {
                            stateCls = vrimmelGuesses[idx] === z.lemma ? 'is-ok' : 'is-no';
                        }
                        const badgeText = vrimmelMode === 'udforsk'
                            ? `${idx + 1}. ${z.lemma}`
                            : (vrimmelHelpPower && wordObj ? `${idx + 1} · ${wordObj.kraft}/5` : `${idx + 1}`);
                        const zoneTitle = vrimmelMode === 'udforsk'
                            ? z.lemma
                            : (supportDa ? `Felt ${idx + 1}` : `Pole ${idx + 1}`);
                        return `
                            <button type="button" class="pos-vrimmel-zone ${stateCls}" data-pos-vr-zone="${idx}"
                                style="left:${z.leftPct}%; width:${z.widthPct}%;" title="${escHtml(zoneTitle)}">
                                <span class="pos-vz-badge">${escHtml(badgeText)}</span>
                                <span></span>
                            </button>
                        `;
                    }).join('') : ''}
                </div>

                ${vrimmelMode === 'gaet' ? `
                    <div class="pos-vrimmel-dropdowns">
                        ${zones.map((z, idx) => {
                            const wordObj = ordered.find(o => o.lemma === z.lemma);
                            const isOk = vrimmelChecked && vrimmelGuesses[idx] === z.lemma;
                            const isNo = vrimmelChecked && vrimmelGuesses[idx] !== z.lemma;
                            const cueText = supportDa ? (z.cueDa || z.cuePl || '') : (z.cuePl || z.cueDa || '');
                            return `
                                <div class="pos-vd-cell ${isOk ? 'is-ok' : ''} ${isNo ? 'is-no' : ''}">
                                    <div class="pos-vd-head">
                                        <span>${supportDa ? `Felt ${idx + 1}` : `Pole ${idx + 1}`}</span>
                                        ${vrimmelHelpPower && wordObj ? `<span style="color:#fbbf24;">${supportDa ? 'Kraft' : 'Siła'} ${wordObj.kraft}/5</span>` : ''}
                                    </div>
                                    <select class="pos-vd-select" data-pos-vr-select="${idx}" aria-label="${escHtml(supportDa ? `Vælg verbum til felt ${idx + 1}` : `Wybierz czasownik dla pola ${idx + 1}`)}">
                                        <option value="">${supportDa ? 'Vælg ord...' : 'Wybierz słowo...'}</option>
                                        ${sortedOptions.map(opt => `<option value="${escHtml(opt)}" ${vrimmelGuesses[idx] === opt ? 'selected' : ''}>${escHtml(opt)}</option>`).join('')}
                                    </select>
                                    ${vrimmelChecked ? `
                                        <div class="pos-vd-fb ${isOk ? 'is-ok' : 'is-no'}">
                                            ${isOk
                                                ? `<span style="flex-shrink:0; margin-top:1px;">${SVG_CHECK}</span><span>${escHtml(cueText)}</span>`
                                                : `<span>${supportDa ? 'Rigtigt:' : 'Poprawnie:'} <strong>${escHtml(z.lemma)}</strong></span>`}
                                        </div>
                                    ` : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <div class="pos-vrimmel-foot">
                        <span style="font-size:0.84rem; color:${vrimmelChecked ? (correctCount === zones.length ? '#86efac' : '#fde68a') : '#94a3b8'};">
                            ${!vrimmelChecked
                                ? (supportDa
                                    ? 'Vælg et polsk verbum i hver af de 5 rullemenuer - brug billedets scener som holdepunkter.'
                                    : 'Wybierz czasownik w każdej z 5 list - dopasuj słowa do scen na obrazie.')
                                : (supportDa
                                    ? `${correctCount} / ${zones.length} rigtige${correctCount === zones.length ? ' - alle fem scener sidder i skabet!' : ' - ret de røde felter eller tjek i Udforsk billedet.'}`
                                    : `${correctCount} / ${zones.length} poprawnych${correctCount === zones.length ? ' - wszystkie pięć scen dopasowanych!' : ' - popraw czerwone pola lub sprawdź w trybie Odkrywaj obraz.'}`)}
                        </span>
                        <div class="pos-vrimmel-bar-group">
                            ${vrimmelChecked ? `<button type="button" class="pos-vr-pill" id="pos-vr-reset">${supportDa ? 'Prøv igen' : 'Spróbuj ponownie'}</button>` : ''}
                            <button type="button" class="pos-vr-pill is-primary" id="pos-vr-check" ${!allPicked ? 'disabled' : ''}>
                                ${supportDa ? 'Tjek svar' : 'Sprawdź'}
                            </button>
                        </div>
                    </div>
                ` : ''}
            `;

            vrCard.querySelectorAll('[data-pos-vr-mode]').forEach(btn => {
                btn.onclick = () => {
                    vrimmelMode = btn.getAttribute('data-pos-vr-mode');
                    vrimmelPure = false;
                    render();
                };
            });
            const vrPureBtn = vrCard.querySelector('#pos-vr-pure');
            if (vrPureBtn) {
                vrPureBtn.onclick = () => {
                    vrimmelPure = !vrimmelPure;
                    render();
                };
            }
            const vrHelpBtn = vrCard.querySelector('#pos-vr-help');
            if (vrHelpBtn) {
                vrHelpBtn.onclick = () => {
                    vrimmelHelpPower = !vrimmelHelpPower;
                    render();
                };
            }
            vrCard.querySelectorAll('[data-pos-vr-zone]').forEach(btn => {
                btn.onclick = () => {
                    const zIdx = parseInt(btn.getAttribute('data-pos-vr-zone'), 10);
                    const zone = zones[zIdx];
                    if (!zone) return;
                    if (vrimmelMode === 'udforsk') {
                        selectedLemma = zone.lemma;
                        feltMirrorAmber = false;
                        render();
                    } else {
                        const sel = vrCard.querySelector(`[data-pos-vr-select="${zIdx}"]`);
                        if (sel) sel.focus();
                    }
                };
            });
            vrCard.querySelectorAll('[data-pos-vr-select]').forEach(sel => {
                sel.onchange = () => {
                    const zIdx = parseInt(sel.getAttribute('data-pos-vr-select'), 10);
                    vrimmelGuesses[zIdx] = sel.value;
                    vrimmelChecked = false;
                    render();
                };
            });
            const vrCheckBtn = vrCard.querySelector('#pos-vr-check');
            if (vrCheckBtn) {
                vrCheckBtn.onclick = () => {
                    vrimmelChecked = true;
                    render();
                };
            }
            const vrResetBtn = vrCard.querySelector('#pos-vr-reset');
            if (vrResetBtn) {
                vrResetBtn.onclick = () => {
                    vrimmelGuesses = ['', '', '', '', ''];
                    vrimmelChecked = false;
                    render();
                };
            }

            card.appendChild(vrCard);
        }

        // Synchronized 5-verb selector strip (right above the 3-box meters in Udforsk, matching OrdSansningView)
        if (feltSubTab === 'udforsk') {
            const verbStrip = document.createElement('div');
            verbStrip.className = 'pos-verb-strip';
            ordered.forEach(v => {
                const vb = document.createElement('button');
                vb.type = 'button';
                vb.className = `pos-verb-btn ${v.lemma === selectedLemma ? 'is-active' : ''}`;
                vb.textContent = `${v.kraft || ''} · ${v.lemma}`;
                vb.onclick = () => {
                    selectedLemma = v.lemma;
                    feltMirrorAmber = false;
                    render();
                };
                verbStrip.appendChild(vb);
            });
            card.appendChild(verbStrip);
        }

        // Intuitive Danish-style 3-box Force-Dynamics Diagrams (visible on Udforsk & Sporjagt for live error-mirroring)
        if (feltSubTab === 'udforsk' || feltSubTab === 'sporjagt') {
            const svgStage = document.createElement('div');
            svgStage.className = 'pos-svg-stage';
            svgStage.id = 'pos-spectrum-stage';
            svgStage.innerHTML = renderDanishMetersStage(activeVerb, felt, feltMirrorAmber, supportDa);
            card.appendChild(svgStage);
        }

        // Selected Verb Inspector Card (Udforsk tab)
        if (feltSubTab === 'udforsk' && activeVerb) {
            const insp = document.createElement('div');
            insp.className = 'pos-inspector';
            insp.innerHTML = `
                <div class="pos-insp-top">
                    <div class="pos-insp-lemma-wrap">
                        <span class="pos-insp-lemma">${escHtml(activeVerb.lemma)}</span>
                        ${activeVerb.aspektPar ? `<span class="pos-aspect-badge">${escHtml(activeVerb.aspektPar)}</span>` : ''}
                    </div>
                    ${supportDa && activeVerb.daGloss ? `<span class="pos-insp-gloss">${escHtml(activeVerb.daGloss)}</span>` : ''}
                </div>
                <div class="pos-insp-cue">
                    ${escHtml(supportDa ? (activeVerb.ikonLabelDa || activeVerb.ikonLabelPl || '') : (activeVerb.ikonLabelPl || activeVerb.ikonLabelDa || ''))}
                    ${activeVerb.kraft ? ` · ${supportDa ? 'Kraft' : 'Siła'} ${activeVerb.kraft}/5` : ''}
                    ${activeVerb.retning ? ` · ${supportDa ? 'Retning' : 'Kierunek'}: ${escHtml(activeVerb.retning)}` : ''}
                    ${activeVerb.linse ? ` · ${supportDa ? 'Linse' : 'Soczewka'}: ${escHtml(activeVerb.linse)}` : ''}
                </div>
                <p class="pos-anker-pl">${fmtMd(activeVerb.ankerPl || '')}</p>
                ${supportDa && activeVerb.ankerDa ? `<p class="pos-anker-da">${fmtMd(activeVerb.ankerDa)}</p>` : ''}
            `;
            card.appendChild(insp);
        }

        // 5 Interactive Sporjagt Tasks (Sporjagt tab)
        if (feltSubTab === 'sporjagt') {
        const tasks = Array.isArray(felt.sporjagt) ? felt.sporjagt : [];
        const curTask = tasks[feltTaskIdx];
        const quizBox = document.createElement('div');
        quizBox.className = 'pos-quiz-box';

        if (!feltDone && curTask) {
            const promptText = supportDa ? (curTask.promptDa || curTask.promptPl || '') : (curTask.promptPl || curTask.promptDa || '');
            const sentenceText = curTask.sentencePl || curTask.saetningPl || curTask.saetning || '';

            quizBox.innerHTML = `
                <div class="pos-quiz-head">
                    <span class="pos-quiz-tag">${supportDa ? 'Sporjagt' : 'Zadanie w kontekście'}</span>
                    <span class="pos-quiz-count">${feltTaskIdx + 1} / ${tasks.length}</span>
                </div>
                ${promptText ? `<p class="pos-quiz-prompt">${fmtMd(promptText)}</p>` : ''}
                <div class="pos-quiz-sentence">${formatSentenceWithBlank(sentenceText)}</div>
                <div class="pos-options" id="pos-felt-options"></div>
                <div id="pos-felt-fb"></div>
            `;

            const optWrap = quizBox.querySelector('#pos-felt-options');
            const fbSlot = quizBox.querySelector('#pos-felt-fb');
            const opts = Array.isArray(curTask.options) ? curTask.options : [];

            opts.forEach((optText, oIdx) => {
                const ob = document.createElement('button');
                ob.type = 'button';
                ob.className = 'pos-opt-btn';
                ob.textContent = optText;

                const correctIdx = typeof curTask.correct === 'number'
                    ? curTask.correct
                    : opts.indexOf(curTask.correct);

                if (feltAnswered) {
                    ob.disabled = true;
                    if (oIdx === correctIdx) ob.classList.add('is-correct');
                    else if (oIdx === feltAnswered.selectedIdx) ob.classList.add('is-wrong');
                }

                ob.onclick = () => {
                    if (feltAnswered) return;
                    const isCorrect = oIdx === correctIdx;
                    feltAnswered = { selectedIdx: oIdx, isCorrect };
                    if (curTask.targetLemma) {
                        selectedLemma = curTask.targetLemma;
                    }
                    feltMirrorAmber = !isCorrect;
                    render();
                    if (!isCorrect) {
                        flashStage('pos-spectrum-stage');
                    }
                };
                optWrap.appendChild(ob);
            });

            if (feltAnswered) {
                const fb = document.createElement('div');
                fb.className = `pos-feedback ${feltAnswered.isCorrect ? 'is-ok' : 'is-err'}`;
                const fbText = supportDa ? (curTask.feedbackDa || curTask.feedbackPl || '') : (curTask.feedbackPl || curTask.feedbackDa || '');
                fb.innerHTML = `
                    <div>${fmtMd(fbText)}</div>
                    ${!feltAnswered.isCorrect ? `<div class="pos-mirror-cue">↑ ${supportDa ? 'Se målverbet fremhævet i spektrum-diagrammet ovenfor' : 'Zobacz właściwy czasownik podświetlony na spektrum powyżej'}</div>` : ''}
                `;
                fbSlot.appendChild(fb);

                const isLast = feltTaskIdx >= tasks.length - 1;
                const nextBtn = document.createElement('button');
                nextBtn.type = 'button';
                nextBtn.className = 'pos-btn-primary';
                nextBtn.innerHTML = `<span>${isLast ? (supportDa ? 'Fuldfør felt' : 'Zakończ pole') : (supportDa ? 'Næste opgave' : 'Następne zadanie')}</span>${SVG_ARROW}`;
                nextBtn.onclick = () => {
                    if (isLast) {
                        markDone(feltKey);
                        feltDone = true;
                        feltAnswered = null;
                        feltMirrorAmber = false;
                    } else {
                        feltTaskIdx++;
                        feltAnswered = null;
                        feltMirrorAmber = false;
                    }
                    render();
                };
                fbSlot.appendChild(nextBtn);
            }
        }

        card.appendChild(quizBox);
        } // end feltSubTab === 'sporjagt'

        // Completion Card
        if (feltDone || doneSet.has(feltKey)) {
            const hasNextFelt = activeFeltIdx < ALL_FELTER.length - 1;
            const comp = document.createElement('div');
            comp.className = 'pos-complete-card';
            comp.innerHTML = `
                <h3 class="pos-complete-title">${SVG_CHECK}<span>${supportDa ? `Felt ${felt.num} fuldført: ${title}` : `Pole ${felt.num} ukończone: ${title}`}</span></h3>
                <p class="pos-complete-text">${supportDa
                    ? (hasNextFelt
                        ? 'Du har arbejdet dig gennem alle fem verber i feltet. Gå videre til næste sansefelt, eller gentag sporjagten.'
                        : 'Du har gennemført alle 12 sansefelter! Prøv nu Præfiks-værkstedet og kombiner rødder med rumlige præfikser.')
                    : (hasNextFelt
                        ? 'Ukończyłeś wszystkie pięć czasowników w tym polu. Przejdź do następnego pola lub powtórz zadania.'
                        : 'Ukończyłeś wszystkie 12 pól! Wypróbuj teraz Warsztat przedrostków.')}</p>
                <div class="pos-complete-actions" id="pos-felt-comp-actions"></div>
            `;
            const acts = comp.querySelector('#pos-felt-comp-actions');

            if (hasNextFelt) {
                const nextF = ALL_FELTER[activeFeltIdx + 1];
                const nb = document.createElement('button');
                nb.type = 'button';
                nb.className = 'pos-btn-primary';
                nb.innerHTML = `<span>${supportDa ? `Næste felt: ${nextF.num}. ${nextF.titelDa || nextF.titelPl}` : `Następne pole: ${nextF.num}. ${nextF.titelPl || nextF.titelDa}`}</span>${SVG_ARROW}`;
                nb.onclick = () => openFelt(activeFeltIdx + 1);
                acts.appendChild(nb);
            } else {
                const pb = document.createElement('button');
                pb.type = 'button';
                pb.className = 'pos-btn-primary';
                pb.innerHTML = `<span>${supportDa ? 'Videre til Præfiks-værkstedet' : 'Przejdź do Warsztatu przedrostków'}</span>${SVG_ARROW}`;
                pb.onclick = () => openPrefixWorkshop();
                acts.appendChild(pb);
            }

            if (feltDone) {
                const retry = document.createElement('button');
                retry.type = 'button';
                retry.className = 'pos-btn-ghost';
                retry.textContent = supportDa ? 'Prøv sporjagten igen' : 'Powtórz zadania';
                retry.onclick = () => {
                    feltTaskIdx = 0;
                    feltAnswered = null;
                    feltDone = false;
                    feltMirrorAmber = false;
                    render();
                };
                acts.appendChild(retry);
            }

            card.appendChild(comp);
        }

        wrap.appendChild(card);
    }

    function renderPrefixWorkshop(wrap, doneSet) {
        const combo = findPrefixCombo(ws, activeRootId, activePrefixId);
        const card = document.createElement('div');
        card.className = 'pos-lab-card';

        const title = supportDa
            ? (ws.titelDa || 'Præfiks-værksted: Rumlige vektorer')
            : (ws.titelPl || 'Warsztat przedrostków: Wektory przestrzenne');
        const sub = supportDa
            ? (ws.undertitelDa || ws.subtitleDa || 'Kombinér 4 kernerødder med 6 rumlige præfikser og se bevægelsen i rummet.')
            : (ws.undertitelPl || ws.subtitlePl || 'Połącz 4 rdzenie z 6 przedrostkami przestrzennymi i zobacz wektor ruchu.');

        // Header + hidden-by-default ? Hvorfor?
        const head = document.createElement('div');
        head.className = 'pos-lab-head';
        head.innerHTML = `
            <div>
                <span class="pos-lab-badge">${supportDa ? '4 × 6 PRÆFIKS-LAB · 24 KOMBINATIONER' : '4 × 6 LABORATORIUM · 24 KOMBINACJE'}</span>
                <h2 class="pos-lab-title">${escHtml(title)}</h2>
                <p class="pos-lab-sub">${escHtml(sub)}</p>
            </div>
            <button type="button" class="pos-btn-ghost" id="pos-prefix-why-btn">
                ${SVG_HELP}<span>${supportDa ? (showPrefixWhy ? 'Skjul forklaring' : 'Hvorfor?') : (showPrefixWhy ? 'Ukryj' : 'Dlaczego?')}</span>
            </button>
        `;
        head.querySelector('#pos-prefix-why-btn').onclick = () => {
            showPrefixWhy = !showPrefixWhy;
            render();
        };
        card.appendChild(head);

        if (showPrefixWhy) {
            const whyBox = document.createElement('div');
            whyBox.className = 'pos-why-box';
            whyBox.innerHTML = fmtMd(supportDa ? (ws.hvorforDa || ws.hvorforPl || '') : (ws.hvorforPl || ws.hvorforDa || ''));
            card.appendChild(whyBox);
        }

        // Row 1: 4 Roots
        const rootRow = document.createElement('div');
        rootRow.className = 'pos-matrix-row';
        rootRow.innerHTML = `<div class="pos-matrix-label">${supportDa ? '1. Vælg verberod (4 rødder)' : '1. Wybierz rdzeń (4 rdzenie)'}</div><div class="pos-matrix-btns" id="pos-root-btns"></div>`;
        const rootBtns = rootRow.querySelector('#pos-root-btns');
        prefixRoots.forEach(r => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `pos-matrix-btn ${r.id === activeRootId ? 'is-active' : ''}`;
            b.innerHTML = `<span>${escHtml(supportDa ? r.labelDa : r.labelPl)}</span>`;
            b.onclick = () => {
                activeRootId = r.id;
                prefixMirrorAmber = false;
                render();
            };
            rootBtns.appendChild(b);
        });
        card.appendChild(rootRow);

        // Row 2: 6 Prefixes
        const prefRow = document.createElement('div');
        prefRow.className = 'pos-matrix-row';
        prefRow.innerHTML = `<div class="pos-matrix-label">${supportDa ? '2. Vælg rumligt præfiks (6 vektorer)' : '2. Wybierz przedrostek (6 wektorów)'}</div><div class="pos-matrix-btns" id="pos-pref-btns"></div>`;
        const prefBtns = prefRow.querySelector('#pos-pref-btns');
        prefixList.forEach(p => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `pos-matrix-btn ${p.id === activePrefixId ? 'is-active' : ''}`;
            b.innerHTML = `<span>${escHtml(p.label)}</span>${supportDa && p.da ? `<span class="pos-matrix-btn-sub">${escHtml(p.da)}</span>` : ''}`;
            b.onclick = () => {
                activePrefixId = p.id;
                prefixMirrorAmber = false;
                render();
            };
            prefBtns.appendChild(b);
        });
        card.appendChild(prefRow);

        // Interactive SVG Spatial Diagram
        const svgStage = document.createElement('div');
        svgStage.className = 'pos-svg-stage is-prefix';
        svgStage.id = 'pos-prefix-stage';
        svgStage.innerHTML = renderPrefixSpatialSvg(activePrefixId, combo?.verb || '', prefixMirrorAmber, supportDa);
        card.appendChild(svgStage);

        // Result Card
        if (combo) {
            const res = document.createElement('div');
            res.className = 'pos-inspector';
            res.innerHTML = `
                <div class="pos-insp-top">
                    <div class="pos-insp-lemma-wrap">
                        <span class="pos-insp-lemma">${escHtml(combo.verb || '')}</span>
                        <span class="pos-aspect-badge">dk${combo.ndk ? ` · ndk: ${escHtml(combo.ndk)}` : ''}</span>
                    </div>
                    ${supportDa && combo.da ? `<span class="pos-insp-gloss">${escHtml(combo.da)}</span>` : ''}
                </div>
                <p class="pos-anker-pl">${fmtMd(combo.ankerPl || '')}</p>
                ${supportDa && combo.ankerDa ? `<p class="pos-anker-da">${fmtMd(combo.ankerDa)}</p>` : ''}
            `;
            card.appendChild(res);
        }

        // 10 Interactive Context Tasks
        const tasks = Array.isArray(ws.opgaver) ? ws.opgaver : [];
        const curTask = tasks[prefixTaskIdx];
        const quizBox = document.createElement('div');
        quizBox.className = 'pos-quiz-box';

        if (!prefixDone && curTask) {
            const promptText = supportDa ? (curTask.promptDa || curTask.promptPl || '') : (curTask.promptPl || curTask.promptDa || '');
            const sentenceText = curTask.sentencePl || curTask.saetningPl || curTask.saetning || '';

            quizBox.innerHTML = `
                <div class="pos-quiz-head">
                    <span class="pos-quiz-tag">${supportDa ? 'Præfiks-test i kontekst' : 'Test przedrostków w kontekście'}</span>
                    <span class="pos-quiz-count">${prefixTaskIdx + 1} / ${tasks.length}</span>
                </div>
                ${promptText ? `<p class="pos-quiz-prompt">${fmtMd(promptText)}</p>` : ''}
                <div class="pos-quiz-sentence">${formatSentenceWithBlank(sentenceText)}</div>
                <div class="pos-options" id="pos-prefix-options"></div>
                <div id="pos-prefix-fb"></div>
            `;

            const optWrap = quizBox.querySelector('#pos-prefix-options');
            const fbSlot = quizBox.querySelector('#pos-prefix-fb');
            const opts = Array.isArray(curTask.options) ? curTask.options : [];
            const correctIdx = typeof curTask.correct === 'number'
                ? curTask.correct
                : opts.indexOf(curTask.correct);

            opts.forEach((optText, oIdx) => {
                const ob = document.createElement('button');
                ob.type = 'button';
                ob.className = 'pos-opt-btn';
                ob.textContent = optText;

                if (prefixAnswered) {
                    ob.disabled = true;
                    if (oIdx === correctIdx) ob.classList.add('is-correct');
                    else if (oIdx === prefixAnswered.selectedIdx) ob.classList.add('is-wrong');
                }

                ob.onclick = () => {
                    if (prefixAnswered) return;
                    const isCorrect = oIdx === correctIdx;
                    prefixAnswered = { selectedIdx: oIdx, isCorrect };

                    // Sync spatial diagram to targetRoot + targetPrefix (especially on error-mirroring)
                    if (curTask.targetRoot) {
                        const matchedRoot = prefixRoots.find(r =>
                            r.id === curTask.targetRoot ||
                            r.labelDa === curTask.targetRoot ||
                            r.labelPl === curTask.targetRoot
                        );
                        activeRootId = matchedRoot ? matchedRoot.id : curTask.targetRoot;
                    }
                    if (curTask.targetPrefix) {
                        const matchedPref = prefixList.find(p =>
                            p.id === curTask.targetPrefix ||
                            normalizePrefixKey(p.id) === normalizePrefixKey(curTask.targetPrefix)
                        );
                        activePrefixId = matchedPref ? matchedPref.id : curTask.targetPrefix;
                    }
                    prefixMirrorAmber = !isCorrect;
                    render();
                    if (!isCorrect) {
                        flashStage('pos-prefix-stage');
                    }
                };
                optWrap.appendChild(ob);
            });

            if (prefixAnswered) {
                const fb = document.createElement('div');
                fb.className = `pos-feedback ${prefixAnswered.isCorrect ? 'is-ok' : 'is-err'}`;
                const fbText = supportDa ? (curTask.feedbackDa || curTask.feedbackPl || '') : (curTask.feedbackPl || curTask.feedbackDa || '');
                fb.innerHTML = `
                    <div>${fmtMd(fbText)}</div>
                    ${!prefixAnswered.isCorrect ? `<div class="pos-mirror-cue">↑ ${supportDa ? 'Se den rumlige vektor fremhævet i diagrammet ovenfor' : 'Zobacz wektor przestrzenny na diagramie powyżej'}</div>` : ''}
                `;
                fbSlot.appendChild(fb);

                const isLast = prefixTaskIdx >= tasks.length - 1;
                const nextBtn = document.createElement('button');
                nextBtn.type = 'button';
                nextBtn.className = 'pos-btn-primary';
                nextBtn.innerHTML = `<span>${isLast ? (supportDa ? 'Fuldfør værksted' : 'Zakończ warsztat') : (supportDa ? 'Næste opgave' : 'Następne zadanie')}</span>${SVG_ARROW}`;
                nextBtn.onclick = () => {
                    if (isLast) {
                        markDone('praefiks_vaerksted');
                        prefixDone = true;
                        prefixAnswered = null;
                        prefixMirrorAmber = false;
                    } else {
                        prefixTaskIdx++;
                        prefixAnswered = null;
                        prefixMirrorAmber = false;
                    }
                    render();
                };
                fbSlot.appendChild(nextBtn);
            }
        }

        card.appendChild(quizBox);

        if (prefixDone || doneSet.has('praefiks_vaerksted')) {
            const comp = document.createElement('div');
            comp.className = 'pos-complete-card';
            comp.innerHTML = `
                <h3 class="pos-complete-title">${SVG_CHECK}<span>${supportDa ? 'Præfiks-værksted fuldført!' : 'Warsztat przedrostków ukończony!'}</span></h3>
                <p class="pos-complete-text">${supportDa
                    ? 'Du har testet alle 10 rumlige præfiks-opgaver. Udforsk frit 4 × 6-matricen ovenfor, eller gå tilbage til de 12 sansefelter.'
                    : 'Rozwiązałeś wszystkie 10 zadań z przedrostkami. Eksploruj dowolnie matrycę 4 × 6 powyżej lub wróć do 12 pól.'}</p>
                <div class="pos-complete-actions" id="pos-pref-comp-actions"></div>
            `;
            const acts = comp.querySelector('#pos-pref-comp-actions');

            const toOrdbog = document.createElement('button');
            toOrdbog.type = 'button';
            toOrdbog.className = 'pos-btn-primary';
            toOrdbog.innerHTML = `${SVG_BOOK}<span>${supportDa ? 'Videre til Trin 3 · Ordbogs-grenen' : 'Przejdź do Etapu 3 · Gałąź słownikowa'}</span>${SVG_ARROW}`;
            toOrdbog.onclick = () => openOrdbogWorkshop('udforsk');
            acts.appendChild(toOrdbog);

            const backFelter = document.createElement('button');
            backFelter.type = 'button';
            backFelter.className = 'pos-btn-ghost';
            backFelter.innerHTML = `${SVG_GRID}<span>${supportDa ? 'Til 12 Sansefelter' : 'Do 12 Pól zmysłowych'}</span>`;
            backFelter.onclick = () => {
                activeTab = 'felter';
                activeFeltIdx = null;
                render();
            };
            acts.appendChild(backFelter);

            if (prefixDone) {
                const retry = document.createElement('button');
                retry.type = 'button';
                retry.className = 'pos-btn-ghost';
                retry.textContent = supportDa ? 'Prøv de 10 opgaver igen' : 'Powtórz 10 zadań';
                retry.onclick = () => {
                    prefixTaskIdx = 0;
                    prefixAnswered = null;
                    prefixDone = false;
                    prefixMirrorAmber = false;
                    render();
                };
                acts.appendChild(retry);
            }
            card.appendChild(comp);
        }

        wrap.appendChild(card);
    }

    function renderOrdbogWorkshop(wrap) {
        const card = document.createElement('div');
        card.className = 'pos-lab-card';

        // Header + hidden-by-default ? Hvorfor?
        const head = document.createElement('div');
        head.className = 'pos-lab-head';
        head.innerHTML = `
            <div>
                <span class="pos-lab-badge">${supportDa ? 'TRIN 3 · ORDBOGS-GRENEN (WSJP)' : 'ETAP 3 · GAŁĄŹ SŁOWNIKOWA (WSJP)'}</span>
                <h2 class="pos-lab-title">${supportDa ? 'Ordbogs-grenen · Betydnings-værksted (WSJP)' : 'Gałąź słownikowa · Warsztat znaczeń (WSJP)'}</h2>
                <p class="pos-lab-sub">${supportDa
                    ? 'Træn øjet i at se, hvordan konkrete kropsverber vokser til metaforer, metonymier og faste udtryk i Wielki słownik języka polskiego.'
                    : 'Zobacz, jak konkretne czasowniki cielesne rozrastają się w metafory, metonimie i stałe związki w Wielkim słowniku języka polskiego.'}</p>
            </div>
            <button type="button" class="pos-btn-ghost" id="pos-ob-why-btn">
                ${SVG_HELP}<span>${supportDa ? (showOrdbogWhy ? 'Skjul forklaring' : 'Hvorfor?') : (showOrdbogWhy ? 'Ukryj' : 'Dlaczego?')}</span>
            </button>
        `;
        head.querySelector('#pos-ob-why-btn').onclick = () => {
            showOrdbogWhy = !showOrdbogWhy;
            render();
        };
        card.appendChild(head);

        if (showOrdbogWhy) {
            const whyBox = document.createElement('div');
            whyBox.className = 'pos-why-box';
            whyBox.innerHTML = fmtMd(supportDa ? (obWs.hvorforDa || obWs.hvorforPl || '') : (obWs.hvorforPl || obWs.hvorforDa || ''));
            card.appendChild(whyBox);
        }

        // 4 Sub-tab pills
        const kraftCount = Array.isArray(obWs.kraftOrd) ? obWs.kraftOrd.length : 8;
        const baneBCount = Array.isArray(obWs.baneB) ? obWs.baneB.length : 8;
        const baneCCount = Array.isArray(obWs.baneC) ? obWs.baneC.length : 5;
        const totalVerbs = ALL_FELTER.reduce((acc, f) => acc + (Array.isArray(f.ord) ? f.ord.length : 0), 0);

        const subTabs = document.createElement('div');
        subTabs.className = 'pos-tabs';
        subTabs.setAttribute('role', 'tablist');
        const subDefs = [
            { id: 'udforsk', label: supportDa ? `1. Udforsk alle ${totalVerbs} ord` : `1. Odkrywaj wszystkie ${totalVerbs} słów` },
            { id: 'baneA', label: supportDa ? `2. Mærk kraften i ordet (${kraftCount} ord)` : `2. Poczuj siłę w słowie (${kraftCount} słów)` },
            { id: 'baneB', label: supportDa ? `3. Byg broen (${baneBCount})` : `3. Zbuduj most (${baneBCount})` },
            { id: 'baneC', label: supportDa ? `4. Ordbogs-detektiv (${baneCCount})` : `4. Detektyw słownikowy (${baneCCount})` }
        ];
        subDefs.forEach(def => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `pos-tab ${ordbogSubTab === def.id ? 'is-active' : ''}`;
            b.textContent = def.label;
            b.onclick = () => {
                ordbogSubTab = def.id;
                render();
            };
            subTabs.appendChild(b);
        });
        card.appendChild(subTabs);

        // SUB-TAB 1: 1. Udforsk alle 60 ord
        if (ordbogSubTab === 'udforsk') {
            const filterStrip = document.createElement('div');
            filterStrip.className = 'pos-ob-filter-strip';

            const allBtn = document.createElement('button');
            allBtn.type = 'button';
            allBtn.className = `pos-ob-filter-pill ${ordbogFilterFelt === 'all' ? 'is-active' : ''}`;
            allBtn.textContent = supportDa ? `Alle ${ALL_FELTER.length} felter (${totalVerbs})` : `Wszystkie ${ALL_FELTER.length} pól (${totalVerbs})`;
            allBtn.onclick = () => {
                ordbogFilterFelt = 'all';
                render();
            };
            filterStrip.appendChild(allBtn);

            ALL_FELTER.forEach((f, fIdx) => {
                const fb = document.createElement('button');
                fb.type = 'button';
                fb.className = `pos-ob-filter-pill ${ordbogFilterFelt === fIdx ? 'is-active' : ''}`;
                fb.textContent = `${f.num}. ${supportDa ? (f.titelDa || f.titelPl) : (f.titelPl || f.titelDa)}`;
                fb.onclick = () => {
                    ordbogFilterFelt = fIdx;
                    const fOrdered = getOrderedVerbs(f);
                    if (fOrdered.length && !fOrdered.some(v => v.lemma === ordbogSelectedLemma)) {
                        ordbogSelectedLemma = fOrdered[0].lemma;
                    }
                    render();
                };
                filterStrip.appendChild(fb);
            });
            card.appendChild(filterStrip);

            // Flatten filtered verbs with felt reference
            const entries = [];
            ALL_FELTER.forEach((f, fIdx) => {
                if (ordbogFilterFelt !== 'all' && ordbogFilterFelt !== fIdx) return;
                getOrderedVerbs(f).forEach(v => {
                    entries.push({ verb: v, felt: f });
                });
            });

            if (!ordbogSelectedLemma || !entries.some(e => e.verb.lemma === ordbogSelectedLemma)) {
                ordbogSelectedLemma = entries[0]?.verb?.lemma || null;
            }
            const activeEntry = entries.find(e => e.verb.lemma === ordbogSelectedLemma) || entries[0];

            // Selected verb detail card (placed above grid on narrow screens? Better: detail card right below grid or above? Let's put detail card right above or below: placing detail card directly below filter & above or below grid - let's put grid then detail card, or detail card first so clicking any of 60 verbs updates immediately in view! Actually in OrdSansningView.js, grid is compact and clicking shows detail card; let's render the detail card right above the grid if a verb is selected, OR grid first? Let's follow the prompt order: Field filter strip -> Grid of clickable Polish verbs -> Detail card for the selected verb.)
            const wordGrid = document.createElement('div');
            wordGrid.className = 'pos-ob-word-grid';
            entries.forEach(({ verb, felt }) => {
                const isSel = activeEntry && verb.lemma === activeEntry.verb.lemma;
                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = `pos-ob-word-chip ${isSel ? 'is-active' : ''}`;
                chip.innerHTML = `
                    <span class="pos-ob-word-lemma">${escHtml(verb.lemma)}</span>
                    <span class="pos-ob-word-meta">${supportDa ? (verb.daGloss || `Felt ${felt.num}`) : `Pole ${felt.num}`}</span>
                `;
                chip.onclick = () => {
                    ordbogSelectedLemma = verb.lemma;
                    render();
                };
                wordGrid.appendChild(chip);
            });
            card.appendChild(wordGrid);

            if (activeEntry) {
                const v = activeEntry.verb;
                const f = activeEntry.felt;
                const ob = v.ordbog || {};
                const metafor = supportDa ? (ob.metaforDa || ob.metafor || ob.metaforPl || '') : (ob.metaforPl || ob.metafor || ob.metaforDa || '');
                const metonymi = supportDa ? (ob.metonymiDa || ob.metonymi || ob.metonymiPl || '') : (ob.metonymiPl || ob.metonymi || ob.metonymiDa || '');
                const meronymi = supportDa ? (ob.meronymiDa || ob.meronymi || ob.meronymiPl || '') : (ob.meronymiPl || ob.meronymi || ob.meronymiDa || '');
                const wsjpUrl = ob.wsjpUrl || `https://wsjp.pl/szukaj/podstawowe/wyniki?szukaj=${encodeURIComponent(v.lemma)}`;
                const feltLabel = supportDa ? `Felt ${f.num} · ${f.titelDa || f.titelPl}` : `Pole ${f.num} · ${f.titelPl || f.titelDa}`;

                const detail = document.createElement('div');
                detail.className = 'pos-inspector';
                detail.style.marginBottom = '0';
                detail.innerHTML = `
                    <div class="pos-insp-top">
                        <div class="pos-insp-lemma-wrap">
                            <span class="pos-insp-lemma">${escHtml(v.lemma)}</span>
                            ${v.aspektPar ? `<span class="pos-aspect-badge">${escHtml(v.aspektPar)}</span>` : ''}
                            <span class="pos-verb-chip">${escHtml(feltLabel)}</span>
                        </div>
                        ${supportDa && v.daGloss ? `<span class="pos-insp-gloss">${escHtml(v.daGloss)}</span>` : ''}
                    </div>
                    <p class="pos-anker-pl">${fmtMd(v.ankerPl || '')}</p>
                    ${supportDa && v.ankerDa ? `<p class="pos-anker-da">${fmtMd(v.ankerDa)}</p>` : ''}
                    <div class="pos-ordbog-grid">
                        ${metafor ? `<div class="pos-ordbog-cell"><span class="pos-ordbog-label">${supportDa ? 'Metafor' : 'Metafora'}</span>${fmtMd(metafor)}</div>` : ''}
                        ${metonymi ? `<div class="pos-ordbog-cell"><span class="pos-ordbog-label">${supportDa ? 'Metonymi' : 'Metonimia'}</span>${fmtMd(metonymi)}</div>` : ''}
                        ${meronymi ? `<div class="pos-ordbog-cell"><span class="pos-ordbog-label">${supportDa ? 'Meronymi' : 'Meronimia'}</span>${fmtMd(meronymi)}</div>` : ''}
                    </div>
                    <div class="pos-ordbog-foot">
                        <a class="pos-ob-wsjp-btn" href="${escHtml(wsjpUrl)}" target="_blank" rel="noopener noreferrer">
                            ${SVG_EXTERNAL}<span>${supportDa ? `Slå «${v.lemma}» op i WSJP` : `Sprawdź «${v.lemma}» w WSJP`}</span>
                        </a>
                    </div>
                `;
                card.appendChild(detail);
            }
        }

        // SUB-TAB 2: 2. Mærk kraften i ordet (8 ord)
        if (ordbogSubTab === 'baneA') {
            const kraftOrd = Array.isArray(obWs.kraftOrd) ? obWs.kraftOrd : [];
            const curWord = kraftOrd[baWordIdx] || kraftOrd[0];

            if (curWord) {
                const nextWordIdx = (baWordIdx + 1) % kraftOrd.length;
                const nextWord = kraftOrd[nextWordIdx];
                const opgList = Array.isArray(curWord.opgaver) ? curWord.opgaver : [];
                const kraefter = Array.isArray(curWord.kraefter) ? curWord.kraefter : [];
                const wsjpUrl = curWord.wsjpUrl || `https://wsjp.pl/szukaj/podstawowe/wyniki?szukaj=${encodeURIComponent(curWord.ord)}`;

                // 8-verb selector pill strip
                const kicker = document.createElement('div');
                kicker.className = 'pos-kicker';
                kicker.style.marginBottom = '0.5rem';
                kicker.textContent = supportDa
                    ? `VÆLG ET KERNEVERBUM · ${baCompletedWords.size} / ${kraftOrd.length} FULDFØRT`
                    : `WYBIERZ CZASOWNIK · ${baCompletedWords.size} / ${kraftOrd.length} UKOŃCZONO`;
                card.appendChild(kicker);

                const wordPills = document.createElement('div');
                wordPills.className = 'pos-ob-word-pills';
                kraftOrd.forEach((w, idx) => {
                    const isAct = idx === baWordIdx;
                    const isDone = baCompletedWords.has(w.id || w.ord);
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = `pos-ob-word-pill ${isAct ? 'is-active' : ''}`;
                    btn.innerHTML = `<span>${escHtml(w.ord)}</span><span class="pos-ob-dot ${isDone ? 'is-done' : ''}"></span>`;
                    btn.onclick = () => {
                        if (idx !== baWordIdx) {
                            baWordIdx = idx;
                            baTaskIdx = 0;
                            baChoice = null;
                            baScore = 0;
                            baDone = false;
                            render();
                        }
                    };
                    wordPills.appendChild(btn);
                });
                card.appendChild(wordPills);

                // Active verb header + 4 color-coded physical-force cards
                const stage = document.createElement('div');
                stage.className = 'pos-ob-stage';
                stage.innerHTML = `
                    <div class="pos-insp-top" style="margin-bottom:0.5rem;">
                        <div>
                            <div class="pos-insp-lemma-wrap">
                                <span class="pos-insp-lemma">${escHtml(curWord.ord)}</span>
                                ${supportDa && curWord.daGloss ? `<span class="pos-insp-gloss">${escHtml(curWord.daGloss)}</span>` : ''}
                                ${curWord.wsjpRange ? `<span class="pos-aspect-badge">${escHtml(curWord.wsjpRange)}</span>` : ''}
                            </div>
                            <p class="pos-anker-pl" style="margin-top:0.35rem;">${fmtMd(curWord.ankerPl || '')}</p>
                            ${supportDa && curWord.ankerDa ? `<p class="pos-anker-da">${fmtMd(curWord.ankerDa)}</p>` : ''}
                        </div>
                        <a class="pos-ob-wsjp-btn" href="${escHtml(wsjpUrl)}" target="_blank" rel="noopener noreferrer">
                            ${SVG_EXTERNAL}<span>${supportDa ? `Åbn «${curWord.ord}» i WSJP` : `Otwórz «${curWord.ord}» w WSJP`}</span>
                        </a>
                    </div>
                    <div class="pos-ob-force-grid">
                        ${kraefter.map(k => {
                            const fTitle = supportDa ? (k.titleDa || k.title || k.titlePl || '') : (k.titlePl || k.title || k.titleDa || '');
                            return `
                                <div class="pos-ob-force-card" style="border-left-color:${escHtml(k.color || '#7ec4ce')};">
                                    <div class="pos-ob-force-title" style="color:${escHtml(k.color || '#f8fafc')};">${escHtml(fTitle)}</div>
                                    <div class="pos-ob-force-ex">${escHtml(k.ex || '')}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                `;
                card.appendChild(stage);

                // 4 interactive quote tasks
                if (baDone) {
                    const comp = document.createElement('div');
                    comp.className = 'pos-complete-card';
                    comp.style.marginTop = '0';
                    comp.innerHTML = `
                        <h3 class="pos-complete-title">${SVG_CHECK}<span>${supportDa ? `«${curWord.ord}» fuldført · ${baScore} / ${opgList.length} rigtige` : `«${curWord.ord}» ukończono · ${baScore} / ${opgList.length} poprawnych`}</span></h3>
                        <p class="pos-complete-text">${supportDa
                            ? `Du mærkede den fysiske kraft bag alle fire betydninger af <strong>${escHtml(curWord.ord)}</strong> i WSJP.`
                            : `Rozpoznałeś fizyczną siłę we wszystkich czterech użyciach czasownika <strong>${escHtml(curWord.ord)}</strong>.`}</p>
                        <div class="pos-complete-actions" id="pos-ba-comp-actions"></div>
                    `;
                    const acts = comp.querySelector('#pos-ba-comp-actions');

                    const retryBtn = document.createElement('button');
                    retryBtn.type = 'button';
                    retryBtn.className = 'pos-btn-ghost';
                    retryBtn.textContent = supportDa ? `Prøv «${curWord.ord}» igen` : `Powtórz «${curWord.ord}»`;
                    retryBtn.onclick = () => {
                        baTaskIdx = 0;
                        baChoice = null;
                        baScore = 0;
                        baDone = false;
                        render();
                    };
                    acts.appendChild(retryBtn);

                    if (nextWord) {
                        const nextWordBtn = document.createElement('button');
                        nextWordBtn.type = 'button';
                        nextWordBtn.className = 'pos-btn-primary';
                        nextWordBtn.innerHTML = `<span>${supportDa ? `Næste ord: «${nextWord.ord}»` : `Następne słowo: «${nextWord.ord}»`}</span>${SVG_ARROW}`;
                        nextWordBtn.onclick = () => {
                            baWordIdx = nextWordIdx;
                            baTaskIdx = 0;
                            baChoice = null;
                            baScore = 0;
                            baDone = false;
                            render();
                        };
                        acts.appendChild(nextWordBtn);
                    }

                    const toBaneB = document.createElement('button');
                    toBaneB.type = 'button';
                    toBaneB.className = 'pos-btn-ghost';
                    toBaneB.innerHTML = `<span>${supportDa ? 'Videre til: Byg broen' : 'Przejdź do: Zbuduj most'}</span>${SVG_ARROW}`;
                    toBaneB.onclick = () => {
                        ordbogSubTab = 'baneB';
                        render();
                    };
                    acts.appendChild(toBaneB);

                    card.appendChild(comp);
                } else if (opgList[baTaskIdx]) {
                    const q = opgList[baTaskIdx];
                    const isOk = baChoice === q.svar;
                    const quizBox = document.createElement('div');
                    quizBox.className = 'pos-quiz-box';
                    quizBox.style.marginTop = '0';
                    quizBox.style.paddingTop = '0.2rem';
                    quizBox.style.borderTop = 'none';

                    quizBox.innerHTML = `
                        <div class="pos-quiz-head">
                            <span class="pos-quiz-tag">${supportDa ? `Hvilken kraft i «${curWord.ord}» kan du mærke?` : `Jaką siłę czujesz w słowie «${curWord.ord}»?`}</span>
                            <span class="pos-quiz-count">${baTaskIdx + 1} / ${opgList.length}</span>
                        </div>
                        <div class="pos-ob-quote">
                            <p class="pos-ob-quote-pl">${fmtMd(q.citatPl || q.citat || '')}</p>
                            ${supportDa && q.citatDa ? `<p class="pos-ob-quote-da">${fmtMd(q.citatDa)}</p>` : ''}
                        </div>
                        <div class="pos-ob-force-opts" id="pos-ba-opts"></div>
                        <div id="pos-ba-fb"></div>
                    `;

                    const optWrap = quizBox.querySelector('#pos-ba-opts');
                    const fbSlot = quizBox.querySelector('#pos-ba-fb');

                    kraefter.forEach(k => {
                        const fTitle = supportDa ? (k.titleDa || k.title || k.titlePl || '') : (k.titlePl || k.title || k.titleDa || '');
                        const btn = document.createElement('button');
                        btn.type = 'button';
                        btn.className = 'pos-ob-force-btn';
                        btn.style.borderLeftColor = k.color || '#7ec4ce';
                        btn.innerHTML = `
                            <span style="font-size:0.88rem; font-weight:800; color:#f8fafc;">${escHtml(fTitle)}</span>
                            <span style="font-size:0.76rem; color:#94a3b8;">${escHtml(k.ex || '')}</span>
                        `;

                        if (baChoice !== null) {
                            btn.disabled = true;
                            if (k.id === q.svar) btn.classList.add('is-correct');
                            else if (k.id === baChoice) btn.classList.add('is-wrong');
                        }

                        btn.onclick = () => {
                            if (baChoice !== null) return;
                            baChoice = k.id;
                            if (baChoice === q.svar) baScore++;
                            render();
                        };
                        optWrap.appendChild(btn);
                    });

                    if (baChoice !== null) {
                        const fb = document.createElement('div');
                        fb.className = `pos-feedback ${isOk ? 'is-ok' : 'is-err'}`;
                        const fbText = supportDa ? (q.feedbackDa || q.feedbackPl || '') : (q.feedbackPl || q.feedbackDa || '');
                        fb.innerHTML = `<div>${fmtMd(fbText)}</div>`;
                        fbSlot.appendChild(fb);

                        const isLast = baTaskIdx >= opgList.length - 1;
                        const nextBtn = document.createElement('button');
                        nextBtn.type = 'button';
                        nextBtn.className = 'pos-btn-primary';
                        nextBtn.innerHTML = `<span>${isLast ? (supportDa ? 'Se resultat' : 'Zobacz wynik') : (supportDa ? 'Næste opgave' : 'Następne zadanie')}</span>${SVG_ARROW}`;
                        nextBtn.onclick = () => {
                            if (isLast) {
                                baDone = true;
                                baCompletedWords.add(curWord.id || curWord.ord);
                            } else {
                                baTaskIdx++;
                                baChoice = null;
                            }
                            render();
                        };
                        fbSlot.appendChild(nextBtn);
                    }

                    card.appendChild(quizBox);
                }
            }
        }

        // SUB-TAB 3: 3. Byg broen (8)
        if (ordbogSubTab === 'baneB') {
            const list = Array.isArray(obWs.baneB) ? obWs.baneB : [];

            if (bbDone) {
                const comp = document.createElement('div');
                comp.className = 'pos-complete-card';
                comp.style.marginTop = '0';
                comp.innerHTML = `
                    <h3 class="pos-complete-title">${SVG_CHECK}<span>${supportDa ? `Byg broen fuldført · ${bbScore} / ${list.length} rigtige` : `Zbuduj most ukończono · ${bbScore} / ${list.length} poprawnych`}</span></h3>
                    <p class="pos-complete-text">${supportDa
                        ? 'Godt gået! Du kan nu koble fysiske handlinger til overførte udtryk på polsk.'
                        : 'Świetna robota! Potrafisz już łączyć fizyczne czynności z przenośnymi wyrażeniami po polsku.'}</p>
                    <div class="pos-complete-actions" id="pos-bb-comp-actions"></div>
                `;
                const acts = comp.querySelector('#pos-bb-comp-actions');

                const retryBtn = document.createElement('button');
                retryBtn.type = 'button';
                retryBtn.className = 'pos-btn-ghost';
                retryBtn.textContent = supportDa ? 'Prøv igen' : 'Spróbuj ponownie';
                retryBtn.onclick = () => {
                    bbIdx = 0;
                    bbChoice = null;
                    bbScore = 0;
                    bbDone = false;
                    render();
                };
                acts.appendChild(retryBtn);

                const toC = document.createElement('button');
                toC.type = 'button';
                toC.className = 'pos-btn-primary';
                toC.innerHTML = `<span>${supportDa ? 'Videre til: Ordbogs-detektiv' : 'Przejdź do: Detektyw słownikowy'}</span>${SVG_ARROW}`;
                toC.onclick = () => {
                    ordbogSubTab = 'baneC';
                    render();
                };
                acts.appendChild(toC);

                card.appendChild(comp);
            } else if (list[bbIdx]) {
                const item = list[bbIdx];
                const isOk = bbChoice === item.correct;
                const feltBadge = supportDa ? (item.feltDa || item.felt || item.feltPl || '') : (item.feltPl || item.felt || item.feltDa || '');
                const rawSent = item.saetningPl || item.saetning || '';
                const correctOrd = item.valg && item.valg[item.correct] ? item.valg[item.correct].ord : '';
                const formattedSent = bbChoice !== null
                    ? fmtMd(rawSent).replace(/_{3,}/g, `<strong style="color:#4ade80; text-decoration:underline; text-underline-offset:3px;">${escHtml(correctOrd)}</strong>`)
                    : formatSentenceWithBlank(rawSent);

                const quizBox = document.createElement('div');
                quizBox.className = 'pos-quiz-box';
                quizBox.style.marginTop = '0';
                quizBox.style.paddingTop = '0.2rem';
                quizBox.style.borderTop = 'none';

                quizBox.innerHTML = `
                    <div class="pos-quiz-head">
                        <span class="pos-quiz-tag">${supportDa ? 'Byg broen' : 'Zbuduj most'}${feltBadge ? ` · ${escHtml(feltBadge)}` : ''}</span>
                        <span class="pos-quiz-count">${bbIdx + 1} / ${list.length}</span>
                    </div>
                    <div class="pos-quiz-sentence" style="border-left-color:#38bdf8;">
                        <div>${formattedSent}</div>
                        ${supportDa && item.saetningDa ? `<div class="pos-ob-quote-da">${fmtMd(item.saetningDa)}</div>` : ''}
                    </div>
                    <p class="pos-quiz-prompt">${supportDa
                        ? 'Hvilket kropsverbum passer ind i hullet - ud fra den fysiske kraft?'
                        : 'Który czasownik cielesny pasuje w lukę - na podstawie jego fizycznej siły?'}</p>
                    <div class="pos-ob-bridge-list" id="pos-bb-opts"></div>
                    <div id="pos-bb-fb"></div>
                `;

                const optWrap = quizBox.querySelector('#pos-bb-opts');
                const fbSlot = quizBox.querySelector('#pos-bb-fb');
                const valg = Array.isArray(item.valg) ? item.valg : [];

                valg.forEach((v, idx) => {
                    const kraftTxt = supportDa ? (v.kraftDa || v.kraft || v.kraftPl || '') : (v.kraftPl || v.kraft || v.kraftDa || '');
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'pos-ob-bridge-btn';
                    btn.innerHTML = `
                        <span class="pos-ob-bridge-ord">${escHtml(v.ord || '')}</span>
                        <span class="pos-ob-bridge-kraft">${escHtml(kraftTxt)}</span>
                    `;

                    if (bbChoice !== null) {
                        btn.disabled = true;
                        if (idx === item.correct) btn.classList.add('is-correct');
                        else if (idx === bbChoice) btn.classList.add('is-wrong');
                    }

                    btn.onclick = () => {
                        if (bbChoice !== null) return;
                        bbChoice = idx;
                        if (bbChoice === item.correct) bbScore++;
                        render();
                    };
                    optWrap.appendChild(btn);
                });

                if (bbChoice !== null) {
                    const fb = document.createElement('div');
                    fb.className = `pos-feedback ${isOk ? 'is-ok' : 'is-err'}`;
                    const fbText = supportDa ? (item.feedbackDa || item.feedbackPl || '') : (item.feedbackPl || item.feedbackDa || '');
                    fb.innerHTML = `<div>${fmtMd(fbText)}</div>`;
                    fbSlot.appendChild(fb);

                    const isLast = bbIdx >= list.length - 1;
                    const nextBtn = document.createElement('button');
                    nextBtn.type = 'button';
                    nextBtn.className = 'pos-btn-primary';
                    nextBtn.innerHTML = `<span>${isLast ? (supportDa ? 'Se resultat' : 'Zobacz wynik') : (supportDa ? 'Næste' : 'Następne')}</span>${SVG_ARROW}`;
                    nextBtn.onclick = () => {
                        if (isLast) {
                            bbDone = true;
                        } else {
                            bbIdx++;
                            bbChoice = null;
                        }
                        render();
                    };
                    fbSlot.appendChild(nextBtn);
                }

                card.appendChild(quizBox);
            }
        }

        // SUB-TAB 4: 4. Ordbogs-detektiv (5)
        if (ordbogSubTab === 'baneC') {
            const list = Array.isArray(obWs.baneC) ? obWs.baneC : [];

            if (bcDone) {
                const comp = document.createElement('div');
                comp.className = 'pos-complete-card';
                comp.style.marginTop = '0';
                comp.innerHTML = `
                    <h3 class="pos-complete-title">${SVG_CHECK}<span>${supportDa ? `Alle WSJP-missioner klaret · ${bcScore} / ${list.length} rigtige` : `Wszystkie misje WSJP ukończone · ${bcScore} / ${list.length} poprawnych`}</span></h3>
                    <p class="pos-complete-text">${supportDa
                        ? 'Du er nu fortrolig med at slå polske kerneverber op i WSJP og se forbindelsen mellem grundbetydning og faste vendinger.'
                        : 'Potrafisz już wyszukiwać czasowniki w WSJP i rozpoznawać związek między znaczeniem dosłownym a frazeologizmami.'}</p>
                    <div class="pos-complete-actions" id="pos-bc-comp-actions"></div>
                `;
                const acts = comp.querySelector('#pos-bc-comp-actions');

                const retryBtn = document.createElement('button');
                retryBtn.type = 'button';
                retryBtn.className = 'pos-btn-ghost';
                retryBtn.textContent = supportDa ? 'Prøv missionerne igen' : 'Powtórz misje';
                retryBtn.onclick = () => {
                    bcIdx = 0;
                    bcChoice = null;
                    bcScore = 0;
                    bcDone = false;
                    render();
                };
                acts.appendChild(retryBtn);

                const toUdforsk = document.createElement('button');
                toUdforsk.type = 'button';
                toUdforsk.className = 'pos-btn-primary';
                toUdforsk.innerHTML = `${SVG_BOOK}<span>${supportDa ? `Udforsk alle ${totalVerbs} ord` : `Odkrywaj wszystkie ${totalVerbs} słów`}</span>`;
                toUdforsk.onclick = () => {
                    ordbogSubTab = 'udforsk';
                    render();
                };
                acts.appendChild(toUdforsk);

                card.appendChild(comp);
            } else if (list[bcIdx]) {
                const item = list[bcIdx];
                const isOk = bcChoice === item.correct;
                const wsjpUrl = item.wsjpUrl || `https://wsjp.pl/szukaj/podstawowe/wyniki?szukaj=${encodeURIComponent(item.ord || '')}`;
                const missionTxt = supportDa ? (item.missionDa || item.mission || item.missionPl || '') : (item.missionPl || item.mission || item.missionDa || '');
                const choices = supportDa
                    ? (item.valgDa || item.valg || item.valgPl || [])
                    : (item.valgPl || item.valg || item.valgDa || []);

                const quizBox = document.createElement('div');
                quizBox.className = 'pos-quiz-box';
                quizBox.style.marginTop = '0';
                quizBox.style.paddingTop = '0.2rem';
                quizBox.style.borderTop = 'none';

                quizBox.innerHTML = `
                    <div class="pos-quiz-head">
                        <span class="pos-quiz-tag">${supportDa ? 'Ordbogs-detektiv · WSJP-mission' : 'Detektyw słownikowy · Misja WSJP'}</span>
                        <span class="pos-quiz-count">${bcIdx + 1} / ${list.length}</span>
                    </div>
                    <div style="display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.9rem;">
                        <p class="pos-quiz-prompt" style="margin:0; flex:1; min-width:220px; font-size:0.98rem; color:#f1f5f9;">${fmtMd(missionTxt)}</p>
                        <a class="pos-ob-wsjp-btn" href="${escHtml(wsjpUrl)}" target="_blank" rel="noopener noreferrer">
                            ${SVG_EXTERNAL}<span>${supportDa ? `Slå «${item.ord}» op i WSJP` : `Sprawdź «${item.ord}» w WSJP`}</span>
                        </a>
                    </div>
                    <div class="pos-ob-bridge-list" id="pos-bc-opts"></div>
                    <div id="pos-bc-fb"></div>
                `;

                const optWrap = quizBox.querySelector('#pos-bc-opts');
                const fbSlot = quizBox.querySelector('#pos-bc-fb');

                choices.forEach((choiceText, idx) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'pos-ob-bridge-btn';
                    btn.innerHTML = `<span style="font-size:0.92rem; font-weight:700;">${escHtml(choiceText)}</span>`;

                    if (bcChoice !== null) {
                        btn.disabled = true;
                        if (idx === item.correct) btn.classList.add('is-correct');
                        else if (idx === bcChoice) btn.classList.add('is-wrong');
                    }

                    btn.onclick = () => {
                        if (bcChoice !== null) return;
                        bcChoice = idx;
                        if (bcChoice === item.correct) bcScore++;
                        render();
                    };
                    optWrap.appendChild(btn);
                });

                if (bcChoice !== null) {
                    const fb = document.createElement('div');
                    fb.className = `pos-feedback ${isOk ? 'is-ok' : 'is-err'}`;
                    const fbText = supportDa ? (item.feedbackDa || item.feedbackPl || '') : (item.feedbackPl || item.feedbackDa || '');
                    fb.innerHTML = `<div>${fmtMd(fbText)}</div>`;
                    fbSlot.appendChild(fb);

                    const isLast = bcIdx >= list.length - 1;
                    const nextBtn = document.createElement('button');
                    nextBtn.type = 'button';
                    nextBtn.className = 'pos-btn-primary';
                    nextBtn.innerHTML = `<span>${isLast ? (supportDa ? 'Se resultat' : 'Zobacz wynik') : (supportDa ? 'Næste mission' : 'Następna misja')}</span>${SVG_ARROW}`;
                    nextBtn.onclick = () => {
                        if (isLast) {
                            bcDone = true;
                        } else {
                            bcIdx++;
                            bcChoice = null;
                        }
                        render();
                    };
                    fbSlot.appendChild(nextBtn);
                }

                card.appendChild(quizBox);
            }
        }

        wrap.appendChild(card);
    }

    render();
}
