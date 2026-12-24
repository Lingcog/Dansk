/**
 * PolskOrdstillingView.js
 *
 * "Polsk ordstilling" (#/da/polsk_ordstilling) - søsterflade til PolskGrammatikSansningView.js
 * og PolskOrdSansningView.js i samme nordiske skifer & petrol-designsystem:
 * #151a21, #1a212b, #2b6e78, #fbbf24, #4ade80, #38bdf8, #f87171, nul emojis,
 * inline monokrome SVG'er (kun <polygon>-pilehoveder, ingen <marker>-ID'er),
 * skjult ? Hvorfor? og delt Dansk støtte: Til / Tylko po polsku.
 */

import { baseUrl } from '../utils/config.js';
import {
    POLSK_SYNTAX_ROLES,
    POLSK_SYNTAX_INTRO,
    POLSK_SYNTAX_TRACKS,
    POLSK_SYNTAX_ZOOM,
    POLSK_SYNTAX_BUILDERS
} from '../data/polsk_ordstilling_data.js';

const ROLE_QUESTION_CUES = {
    subj: {
        qDa: 'Hvem?',
        shortDa: 'Subjekt',
        qPl: 'Kto?',
        shortPl: 'Podmiot'
    },
    verb: {
        qDa: 'Hvad gør?',
        shortDa: 'Verbum',
        qPl: 'Co robi?',
        shortPl: 'Orzeczenie'
    },
    obj: {
        qDa: 'Hvad / hvem?',
        shortDa: 'Objekt',
        qPl: 'Co / kogo?',
        shortPl: 'Dopełnienie'
    },
    frame: {
        qDa: 'Hvornår / Hvor?',
        shortDa: 'Tid & sted',
        qPl: 'Kiedy / Gdzie?',
        shortPl: 'Czas i miejsce'
    },
    neg: {
        qDa: 'Ikke?',
        shortDa: 'Nægtelse',
        qPl: 'Nie?',
        shortPl: 'Przeczenie'
    },
    clitic: {
        qDa: 'Spørger / Småord',
        shortDa: 'Czy / się',
        qPl: 'Pytanie / Enklityki',
        shortPl: 'Czy / się'
    },
    adj: {
        qDa: 'Hvilken?',
        shortDa: 'Adjektiv',
        qPl: 'Jaki?',
        shortPl: 'Przymiotnik'
    }
};

const BICYCLE_ANCHOR_CHUNKS = [
    {
        id: 'who',
        role: 'subj',
        qDa: 'Hvem?',
        qPl: 'Kto?',
        pl: 'Kobieta',
        da: 'Kvinden',
        noteDa: 'Svarer på "Hvem?" - subjektet står i nominativ.',
        notePl: 'Odpowiada na „Kto?” - podmiot w mianowniku.'
    },
    {
        id: 'verb',
        role: 'verb',
        qDa: 'Hvad gør?',
        qPl: 'Co robi?',
        pl: 'jedzie',
        da: 'cykler',
        noteDa: 'Svarer på "Hvad gør?" - selve handlingen (verbet).',
        notePl: 'Odpowiada na „Co robi?” - czynność (orzeczenie).'
    },
    {
        id: 'how',
        role: 'obj',
        qDa: 'Med hvad?',
        qPl: 'Czym?',
        pl: 'rowerem',
        da: 'på cykel',
        noteDa: 'Svarer på "Med hvad?" - transportmiddel i instrumental uden præposition.',
        notePl: 'Odpowiada na „Czym?” - środek transportu w narzędniku.'
    },
    {
        id: 'where',
        role: 'frame',
        qDa: 'Hvor?',
        qPl: 'Gdzie?',
        pl: 'po ulicy',
        da: 'hen ad gaden',
        noteDa: 'Svarer på "Hvor?" - sted og rute i sætningen.',
        notePl: 'Odpowiada na „Gdzie?” - miejsce i trasa ruchu.'
    },
    {
        id: 'when',
        role: 'frame',
        qDa: 'Hvornår?',
        qPl: 'Kiedy?',
        pl: 'rano',
        da: 'om morgenen',
        noteDa: 'Svarer på "Hvornår?" - kan stå sidst eller først (uden dansk V2!).',
        notePl: 'Odpowiada na „Kiedy?” - może stać na końcu lub na początku.'
    }
];

const DONE_STORAGE_KEY = 'polsk_ordstilling_done_v1';
const SUPPORT_STORAGE_KEY = 'polsk_sansning_da_support_v1';

// Inline monochrome SVG icons (zero Unicode emojis)
const SVG_BACK = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>`;
const SVG_ARROW = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
const SVG_CHECK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const SVG_HELP = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
const SVG_GLOBE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
const SVG_ROTATE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>`;
const SVG_ZOOM_IN = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`;
const SVG_ZOOM_OUT = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`;

const TAB_FALLBACK_LABELS = {
    intro: { da: 'Intro · Dansk vs. Polsk', pl: 'Intro · Duński vs. Polski' },
    'bane-1': { da: '1. Ingen V2', pl: '1. Bez V2' },
    'bane-2': { da: '2. Kendt → Nyt', pl: '2. Znane → Nowe' },
    'bane-3': { da: '3. Nægtelse (nie)', pl: '3. Przeczenie (nie)' },
    'bane-4': { da: '4. Småord (się / go)', pl: '4. Enklityki (się / go)' },
    'bane-5': { da: '5. Spørgsmål & adj.', pl: '5. Pytania i przym.' },
    'bane-6': { da: '6. Ledsætninger', pl: '6. Zdania podrzędne' },
    zoom: { da: '7. Sætningsdele (Zoom)', pl: '7. Części zdania (Zoom)' }
};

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
    } catch { /* ignore */ }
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
    } catch { /* ignore */ }
}

function escHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function fmtMd(str) {
    return escHtml(str)
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function getRoleMeta(roleKey) {
    const roles = POLSK_SYNTAX_ROLES || {};
    if (roleKey && roles[roleKey]) return roles[roleKey];
    return {
        labelDa: roleKey || 'Led',
        labelPl: roleKey || 'Część',
        color: '#cbd5e1',
        bg: 'rgba(203, 213, 225, 0.12)',
        border: 'rgba(203, 213, 225, 0.35)'
    };
}

function getRoleLabel(meta, supportDa) {
    if (!meta) return '';
    return supportDa
        ? (meta.labelDa || meta.da || meta.nameDa || meta.label || '')
        : (meta.labelPl || meta.pl || meta.namePl || meta.labelDa || meta.label || '');
}

function getLegendRoleHtml(roleKey, meta, supportDa) {
    const cue = ROLE_QUESTION_CUES[roleKey];
    const qText = supportDa
        ? (meta?.qDa || meta?.questionDa || cue?.qDa || '')
        : (meta?.qPl || meta?.questionPl || cue?.qPl || '');
    const nameText = supportDa
        ? (cue?.shortDa || meta?.labelDa || '')
        : (cue?.shortPl || meta?.labelPl || meta?.labelDa || '');

    if (qText && nameText && qText.toLowerCase() !== nameText.toLowerCase()) {
        return `<span class="plo-role-q">${escHtml(qText)}</span><span class="plo-role-sep" aria-hidden="true">&middot;</span><span class="plo-role-name">${escHtml(nameText)}</span>`;
    }
    return `<span>${escHtml(qText || nameText || getRoleLabel(meta, supportDa))}</span>`;
}

function capitalizeFirst(str) {
    const s = String(str ?? '').trim();
    if (!s) return '';
    return s.charAt(0).toUpperCase() + s.slice(1);
}

function getTileText(tile) {
    if (typeof tile === 'string') return tile;
    return String(tile?.text ?? tile?.t ?? tile?.word ?? tile?.pl ?? '');
}

function getTileRole(tile) {
    if (!tile || typeof tile === 'string') return '';
    return tile.role || tile.r || tile.type || '';
}

function formatSentenceTokens(texts) {
    return texts
        .map(t => String(t ?? '').trim())
        .filter(Boolean)
        .join(' ')
        .replace(/\s+([?.!,;:])/g, '$1');
}

function normalizeSentence(str) {
    return String(str ?? '')
        .trim()
        .replace(/\s+([?.!,;:])/g, '$1')
        .replace(/\s+/g, ' ')
        .toLowerCase();
}

function matchesAcceptedOrder(placedTexts, acceptedOrders) {
    const joined = normalizeSentence(formatSentenceTokens(placedTexts));
    const joinedNoPunct = joined.replace(/[?.!,;:]+$/g, '').trim();
    const list = Array.isArray(acceptedOrders) ? acceptedOrders : [];
    return list.some(acc => {
        const accStr = Array.isArray(acc) ? formatSentenceTokens(acc) : String(acc ?? '');
        const normAcc = normalizeSentence(accStr);
        const normAccNoPunct = normAcc.replace(/[?.!,;:]+$/g, '').trim();
        return joined === normAcc || joinedNoPunct === normAccNoPunct;
    });
}

function getPrimaryTargetSentence(task) {
    const list = Array.isArray(task?.acceptedOrders) ? task.acceptedOrders : [];
    if (list.length > 0) {
        return Array.isArray(list[0]) ? formatSentenceTokens(list[0]) : String(list[0]);
    }
    const tiles = Array.isArray(task?.tiles) ? task.tiles : [];
    return formatSentenceTokens(tiles.map(getTileText));
}

function deterministicShuffleIndices(length, seed, tiles, acceptedOrders) {
    const idxs = Array.from({ length }, (_, i) => i);
    if (length <= 1) return idxs;

    let s = ((seed + 1) * 2654435761) >>> 0;
    const nextRand = () => {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        return s / 4294967296;
    };

    const isSolved = (arr) => {
        const isIdentical = arr.every((v, i) => v === i);
        if (isIdentical) return true;
        const texts = arr.map(i => getTileText(tiles[i]));
        return matchesAcceptedOrder(texts, acceptedOrders);
    };

    for (let attempt = 0; attempt < 20; attempt++) {
        const candidate = [...idxs];
        for (let i = candidate.length - 1; i > 0; i--) {
            const j = Math.floor(nextRand() * (i + 1));
            [candidate[i], candidate[j]] = [candidate[j], candidate[i]];
        }
        if (!isSolved(candidate)) return candidate;
    }

    const reversed = [...idxs].reverse();
    if (!isSolved(reversed)) return reversed;
    return [...idxs.slice(1), idxs[0]];
}

function resolveInitialTab(subPath) {
    const valid = ['intro', 'bane-1', 'bane-2', 'bane-3', 'bane-4', 'bane-5', 'bane-6', 'zoom'];
    if (typeof subPath === 'string') {
        const cleaned = subPath.trim().toLowerCase();
        if (valid.includes(cleaned)) return cleaned;
    }
    return 'intro';
}

/**
 * Interactive SVG Contrast Diagram for Intro tab (viewBox="0 0 460 148",
 * zero emojis, zero <marker> IDs - arrowheads via <polygon> only).
 */
function renderIntroContrastSvg(contrastId, supportDa) {
    const id = String(contrastId || 'no_v2');
    let body = '';

    if (id === 'no_v2') {
        const dkLbl = supportDa ? 'DANSK · V2-LÅS' : 'DUŃSKI · BLOKADA V2';
        const plLbl = supportDa ? 'POLSK · INGEN V2' : 'POLSKI · BEZ V2';
        const timeTxt = supportDa ? 'Tid' : 'Czas';
        const subjTxt = supportDa ? 'Subjekt' : 'Podmiot';
        const verbTxt = supportDa ? 'Verbum' : 'Czasownik';
        const lockTxt = supportDa ? '2: LÅST' : '2: STAŁE';
        body = `
            <!-- Danish V2 Lane -->
            <text x="20" y="24" font-size="9.5" font-weight="800" fill="#94a3b8" letter-spacing="0.06em">${escHtml(dkLbl)}</text>
            <rect x="20" y="32" width="98" height="32" rx="7" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="1.5"/>
            <text x="69" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5eead4">1. ${escHtml(timeTxt)}</text>

            <line x1="122" y1="48" x2="146" y2="48" stroke="#64748b" stroke-width="1.8"/>
            <polygon points="145,44 153,48 145,52" fill="#64748b"/>

            <rect x="156" y="30" width="128" height="36" rx="7" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 2"/>
            <text x="220" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fde68a">${escHtml(verbTxt)}</text>
            <text x="220" y="60" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fbbf24">${escHtml(lockTxt)}</text>

            <line x1="288" y1="48" x2="312" y2="48" stroke="#64748b" stroke-width="1.8"/>
            <polygon points="311,44 319,48 311,52" fill="#64748b"/>

            <rect x="322" y="32" width="118" height="32" rx="7" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="381" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7dd3fc">3. ${escHtml(subjTxt)}</text>

            <!-- Divider -->
            <line x1="20" y1="79" x2="440" y2="79" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>

            <!-- Polish Free Flow Lane -->
            <text x="20" y="96" font-size="9.5" font-weight="800" fill="#7ec4ce" letter-spacing="0.06em">${escHtml(plLbl)}</text>
            <rect x="20" y="104" width="98" height="32" rx="7" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="1.5"/>
            <text x="69" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5eead4">${escHtml(timeTxt)}</text>

            <line x1="122" y1="120" x2="146" y2="120" stroke="#7ec4ce" stroke-width="2"/>
            <polygon points="145,116 153,120 145,124" fill="#7ec4ce"/>

            <rect x="156" y="104" width="128" height="32" rx="7" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.8"/>
            <text x="220" y="124" text-anchor="middle" font-size="11.5" font-weight="800" fill="#bae6fd">${escHtml(subjTxt)}</text>

            <line x1="288" y1="120" x2="312" y2="120" stroke="#7ec4ce" stroke-width="2"/>
            <polygon points="311,116 319,120 311,124" fill="#7ec4ce"/>

            <rect x="322" y="104" width="118" height="32" rx="7" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="1.8"/>
            <text x="381" y="124" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fde68a">${escHtml(verbTxt)}</text>
        `;
    } else if (id === 'known_new') {
        const leftLbl = supportDa ? 'KENDT · SCENE' : 'ZNANE · TŁO';
        const midLbl = supportDa ? 'BRO · VERBUM' : 'MOST · AKCJA';
        const rightLbl = supportDa ? 'NYT · FOKUS' : 'NOWE · FOKUS';
        const flowLbl = supportDa ? 'Informationsflow: fra kendt scene til nyt fokus sidst' : 'Przepływ informacji: najważniejsze na końcu';
        body = `
            <text x="230" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="#94a3b8">${escHtml(flowLbl)}</text>

            <!-- Spotlight cone over right slot -->
            <polygon points="364,28 296,104 432,104" fill="rgba(56,189,248,0.12)"/>
            <circle cx="364" cy="30" r="4" fill="#fbbf24"/>

            <!-- Three slots -->
            <rect x="26" y="54" width="118" height="46" rx="9" fill="rgba(45,212,191,0.14)" stroke="#2dd4bf" stroke-width="1.5"/>
            <text x="85" y="75" text-anchor="middle" font-size="11" font-weight="800" fill="#5eead4">${escHtml(leftLbl)}</text>
            <text x="85" y="90" text-anchor="middle" font-size="9.5" fill="#94a3b8">${supportDa ? 'udgangspunkt' : 'punkt wyjścia'}</text>

            <line x1="149" y1="77" x2="173" y2="77" stroke="#7ec4ce" stroke-width="2.2"/>
            <polygon points="172,72.5 181,77 172,81.5" fill="#7ec4ce"/>

            <rect x="184" y="54" width="96" height="46" rx="9" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="232" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fde68a">${escHtml(midLbl)}</text>
            <text x="232" y="90" text-anchor="middle" font-size="9.5" fill="#94a3b8">${supportDa ? 'handling' : 'czasownik'}</text>

            <line x1="285" y1="77" x2="309" y2="77" stroke="#fbbf24" stroke-width="2.6"/>
            <polygon points="308,72 318,77 308,82" fill="#fbbf24"/>

            <rect x="320" y="50" width="116" height="54" rx="9" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.2"/>
            <text x="378" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#bae6fd">${escHtml(rightLbl)}</text>
            <text x="378" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fbbf24">${supportDa ? 'stærkest tryk' : 'główny akcent'}</text>

            <!-- Bottom progression bar -->
            <line x1="36" y1="124" x2="420" y2="124" stroke="#334155" stroke-width="2"/>
            <line x1="250" y1="124" x2="420" y2="124" stroke="#fbbf24" stroke-width="2.5"/>
            <polygon points="418,119.5 428,124 418,128.5" fill="#fbbf24"/>
            <text x="36" y="139" font-size="9" fill="#64748b">${supportDa ? 'Kendt' : 'Znane'}</text>
            <text x="428" y="139" text-anchor="end" font-size="9" font-weight="700" fill="#fbbf24">${supportDa ? 'Nyt' : 'Nowe'}</text>
        `;
    } else if (id === 'neg_magnet') {
        const dkLbl = supportDa ? 'DANSK · EFTER VERBET' : 'DUŃSKI · PO CZASOWNIKU';
        const plLbl = supportDa ? 'POLSK · NIE-MAGNET FORAN VERBET' : 'POLSKI · MAGNES NIE PRZED CZASOWNIKIEM';
        const verbTxt = supportDa ? 'Verbum' : 'Czasownik';
        body = `
            <!-- Danish -->
            <text x="24" y="23" font-size="9.5" font-weight="800" fill="#94a3b8" letter-spacing="0.06em">${escHtml(dkLbl)}</text>
            <rect x="24" y="31" width="118" height="32" rx="7" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="83" y="51" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fde68a">${escHtml(verbTxt)}</text>

            <line x1="147" y1="47" x2="177" y2="47" stroke="#64748b" stroke-width="1.8"/>
            <polygon points="176,43 184,47 176,51" fill="#64748b"/>

            <rect x="188" y="31" width="90" height="32" rx="7" fill="rgba(248,113,113,0.16)" stroke="#f87171" stroke-width="1.5"/>
            <text x="233" y="51" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fca5a5">ikke</text>

            <!-- Divider -->
            <line x1="24" y1="77" x2="436" y2="77" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>

            <!-- Polish magnet pair -->
            <text x="24" y="94" font-size="9.5" font-weight="800" fill="#f87171" letter-spacing="0.06em">${escHtml(plLbl)}</text>

            <rect x="92" y="100" width="276" height="40" rx="10" fill="rgba(248,113,113,0.07)" stroke="rgba(248,113,113,0.45)" stroke-width="1.4" stroke-dasharray="4 3"/>

            <rect x="104" y="106" width="84" height="28" rx="7" fill="rgba(248,113,113,0.22)" stroke="#f87171" stroke-width="2"/>
            <text x="146" y="124" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fecaca">nie</text>

            <!-- Magnetic attraction arcs + arrow -->
            <path d="M 196 112 Q 204 120 196 128" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M 203 109 Q 213 120 203 131" fill="none" stroke="#fbbf24" stroke-width="1.5" stroke-linecap="round" opacity="0.75"/>
            <line x1="212" y1="120" x2="229" y2="120" stroke="#fbbf24" stroke-width="2.2"/>
            <polygon points="228,115.5 236,120 228,124.5" fill="#fbbf24"/>

            <rect x="240" y="106" width="116" height="28" rx="7" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2"/>
            <text x="298" y="124" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fde68a">${escHtml(verbTxt)}</text>
        `;
    } else {
        // czy_q
        const dkLbl = supportDa ? 'DANSK · OMVENDE VERBUM + SUBJEKT' : 'DUŃSKI · INWERSJA CZASOWNIK + PODMIOT';
        const plLbl = supportDa ? 'POLSK · CZY-PORTAL + NORMAL RÆKKEFØLGE' : 'POLSKI · CZY + NORMALNY SZYK';
        const subjTxt = supportDa ? 'Subjekt' : 'Podmiot';
        const verbTxt = supportDa ? 'Verbum' : 'Czasownik';
        const objTxt = supportDa ? 'Objekt' : 'Dopełnienie';
        body = `
            <!-- Danish inversion -->
            <text x="20" y="23" font-size="9.5" font-weight="800" fill="#94a3b8" letter-spacing="0.06em">${escHtml(dkLbl)}</text>
            <rect x="20" y="31" width="96" height="30" rx="7" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="68" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#fde68a">${escHtml(verbTxt)}</text>

            <line x1="121" y1="46" x2="145" y2="46" stroke="#c084fc" stroke-width="1.8"/>
            <polygon points="144,42 152,46 144,50" fill="#c084fc"/>

            <rect x="156" y="31" width="96" height="30" rx="7" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="204" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#7dd3fc">${escHtml(subjTxt)}</text>

            <rect x="266" y="31" width="96" height="30" rx="7" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1.4"/>
            <text x="314" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#86efac">${escHtml(objTxt)}</text>
            <text x="378" y="51" font-size="16" font-weight="800" fill="#94a3b8">?</text>

            <!-- Divider -->
            <line x1="20" y1="75" x2="440" y2="75" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>

            <!-- Polish Czy portal -->
            <text x="20" y="92" font-size="9.5" font-weight="800" fill="#c084fc" letter-spacing="0.06em">${escHtml(plLbl)}</text>

            <rect x="20" y="102" width="66" height="34" rx="8" fill="rgba(192,132,252,0.22)" stroke="#c084fc" stroke-width="2"/>
            <text x="53" y="123" text-anchor="middle" font-size="13" font-weight="800" fill="#e9d5ff">Czy</text>

            <line x1="91" y1="119" x2="112" y2="119" stroke="#c084fc" stroke-width="2.2"/>
            <polygon points="111,114.5 119,119 111,123.5" fill="#c084fc"/>

            <!-- Intact SVO frame -->
            <rect x="122" y="99" width="292" height="40" rx="9" fill="rgba(43,110,120,0.16)" stroke="#3d8b96" stroke-width="1.4"/>
            <rect x="130" y="105" width="84" height="28" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="172" y="123" text-anchor="middle" font-size="10.5" font-weight="700" fill="#bae6fd">${escHtml(subjTxt)}</text>

            <rect x="222" y="105" width="86" height="28" rx="6" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="1.5"/>
            <text x="265" y="123" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fde68a">${escHtml(verbTxt)}</text>

            <rect x="316" y="105" width="90" height="28" rx="6" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1.4"/>
            <text x="361" y="123" text-anchor="middle" font-size="10.5" font-weight="700" fill="#bbf7d0">${escHtml(objTxt)}</text>

            <text x="426" y="125" font-size="17" font-weight="800" fill="#c084fc">?</text>
        `;
    }

    return `
        <svg viewBox="0 0 460 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escHtml(id)}">
            <rect x="0" y="0" width="460" height="148" rx="10" fill="#101419"/>
            ${body}
        </svg>
    `;
}

function injectStyles() {
    if (document.getElementById('polsk-ordstilling-styles')) return;
    const style = document.createElement('style');
    style.id = 'polsk-ordstilling-styles';
    style.textContent = `
        .plo-wrap {
            max-width: 1020px;
            margin: 0 auto;
            padding: 1.1rem 1rem 3.5rem;
            color: #f1f5f9;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .plo-wrap * {
            box-sizing: border-box;
        }

        /* Top Navigation Bar */
        .plo-topbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.65rem;
            margin-bottom: 1rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.13);
        }
        .plo-topbar-left {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }
        .plo-btn-ghost {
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
        .plo-btn-ghost:hover:not(:disabled) {
            background: #232d3b;
            border-color: rgba(203, 213, 225, 0.34);
            color: #f8fafc;
        }
        .plo-btn-ghost:disabled {
            opacity: 0.42;
            cursor: default;
        }
        .plo-btn-primary {
            display: inline-flex;
            align-items: center;
            gap: 0.42rem;
            background: #2b6e78;
            color: #f8fafc;
            border: 1px solid #3d8b96;
            border-radius: 8px;
            padding: 0.5rem 0.98rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s, opacity 0.15s;
        }
        .plo-btn-primary:hover:not(:disabled) {
            background: #35838f;
            border-color: #52a6b3;
        }
        .plo-btn-primary:disabled {
            opacity: 0.42;
            cursor: default;
        }
        .plo-sister-group {
            display: inline-flex;
            align-items: center;
            flex-wrap: wrap;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 999px;
            padding: 0.18rem;
            gap: 0.2rem;
        }
        .plo-sister-pill {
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
        .plo-sister-pill:hover {
            color: #f8fafc;
        }
        .plo-sister-pill.is-active {
            background: #2b6e78;
            color: #ffffff;
        }
        .plo-support-toggle {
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
        .plo-support-toggle.is-on {
            background: rgba(43, 110, 120, 0.24);
            border-color: #3d8b96;
            color: #7ec4ce;
        }

        /* Hero + Legend */
        .plo-hero {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.15rem 1.35rem 1.05rem;
            margin-bottom: 1rem;
        }
        .plo-kicker {
            font-size: 0.73rem;
            font-weight: 800;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.3rem;
        }
        .plo-hero h1 {
            margin: 0 0 0.35rem;
            font-size: 1.42rem;
            font-weight: 800;
            color: #f8fafc;
            letter-spacing: -0.01em;
        }
        .plo-hero p {
            margin: 0 0 0.85rem;
            color: #94a3b8;
            font-size: 0.9rem;
            line-height: 1.5;
            max-width: 74ch;
        }
        .plo-legend {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.4rem;
            padding-top: 0.75rem;
            border-top: 1px solid rgba(203, 213, 225, 0.1);
        }
        .plo-legend-label {
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #64748b;
            margin-right: 0.25rem;
        }
        .plo-role-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.36rem;
            border-radius: 999px;
            padding: 0.2rem 0.62rem;
            font-size: 0.75rem;
            font-weight: 700;
            border: 1px solid transparent;
            line-height: 1.2;
        }
        .plo-role-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            flex-shrink: 0;
        }

        /* 7-Tab Bar */
        .plo-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
            margin-bottom: 1.05rem;
        }
        .plo-tab {
            display: inline-flex;
            align-items: center;
            gap: 0.38rem;
            background: #151a21;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 9px;
            padding: 0.48rem 0.82rem;
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .plo-tab:hover {
            background: #1a212b;
            border-color: rgba(203, 213, 225, 0.32);
            color: #e2e8f0;
        }
        .plo-tab.is-done {
            border-color: rgba(74, 222, 128, 0.38);
            color: #cbd5e1;
        }
        .plo-tab.is-active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .plo-tab-check {
            display: inline-flex;
            color: #4ade80;
        }
        .plo-tab.is-active .plo-tab-check {
            color: #bbf7d0;
        }

        /* Workspace Card */
        .plo-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1.3rem 1.35rem;
        }
        .plo-card-head {
            display: flex;
            flex-wrap: wrap;
            align-items: flex-start;
            justify-content: space-between;
            gap: 0.75rem;
            margin-bottom: 0.9rem;
        }
        .plo-badge {
            display: inline-block;
            font-size: 0.73rem;
            font-weight: 800;
            color: #fbbf24;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            margin-bottom: 0.2rem;
        }
        .plo-title {
            margin: 0 0 0.22rem;
            font-size: 1.24rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .plo-sub {
            margin: 0;
            font-size: 0.88rem;
            color: #94a3b8;
            line-height: 1.45;
        }
        .plo-why-box {
            background: #101419;
            border: 1px solid rgba(126, 196, 206, 0.3);
            border-left: 3px solid #2b6e78;
            border-radius: 9px;
            padding: 0.8rem 0.98rem;
            margin-bottom: 1rem;
            font-size: 0.88rem;
            color: #cbd5e1;
            line-height: 1.54;
        }
        .plo-why-box strong {
            color: #fde68a;
        }

        /* Intro Tab */
        .plo-contrast-strip {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 0.95rem;
        }
        .plo-contrast-btn {
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 9px;
            padding: 0.48rem 0.88rem;
            font-size: 0.84rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .plo-contrast-btn:hover {
            border-color: #7ec4ce;
            color: #f8fafc;
        }
        .plo-contrast-btn.is-active {
            background: #2b6e78;
            border-color: #fbbf24;
            color: #ffffff;
        }
        .plo-svg-stage {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.55rem;
            margin-bottom: 1rem;
        }
        .plo-svg-stage svg {
            display: block;
            width: 100%;
            max-width: 560px;
            height: auto;
            margin: 0 auto;
        }
        .plo-compare-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 0.8rem;
            margin-bottom: 0.95rem;
        }
        .plo-compare-box {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.85rem 0.95rem;
        }
        .plo-compare-box.is-pl {
            border-color: rgba(61, 139, 150, 0.45);
        }
        .plo-compare-lang {
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #94a3b8;
            margin-bottom: 0.55rem;
        }
        .plo-compare-box.is-pl .plo-compare-lang {
            color: #7ec4ce;
        }
        .plo-token-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
            align-items: center;
        }
        .plo-token {
            display: inline-flex;
            align-items: center;
            border-radius: 8px;
            padding: 0.36rem 0.68rem;
            font-size: 0.92rem;
            font-weight: 700;
            border: 1.5px solid transparent;
        }
        .plo-point-box {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-left: 3px solid #fbbf24;
            border-radius: 10px;
            padding: 0.85rem 1rem;
            font-size: 0.91rem;
            color: #e2e8f0;
            line-height: 1.55;
            margin-bottom: 1.05rem;
        }
        .plo-intro-foot {
            display: flex;
            justify-content: flex-end;
        }

        /* Sentence Builder (Bane 1-5) */
        .plo-progress-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.65rem;
            margin-bottom: 0.75rem;
        }
        .plo-progress-dots {
            display: flex;
            align-items: center;
            gap: 0.32rem;
        }
        .plo-dot {
            width: 24px;
            height: 6px;
            border-radius: 999px;
            background: #1e2733;
            border: 1px solid rgba(203, 213, 225, 0.12);
            transition: background 0.15s;
        }
        .plo-dot.is-done {
            background: #4ade80;
            border-color: #4ade80;
        }
        .plo-dot.is-current {
            background: #fbbf24;
            border-color: #fbbf24;
        }
        .plo-progress-count {
            font-size: 0.82rem;
            font-weight: 800;
            color: #94a3b8;
        }
        .plo-cue-box {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-left: 3px solid #fbbf24;
            border-radius: 10px;
            padding: 0.8rem 1rem;
            margin-bottom: 0.95rem;
        }
        .plo-cue-label {
            font-size: 0.71rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #fbbf24;
            margin-bottom: 0.25rem;
        }
        .plo-cue-text {
            margin: 0;
            font-size: 1.02rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.45;
        }
        .plo-zone-label {
            font-size: 0.73rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #94a3b8;
            margin-bottom: 0.42rem;
        }
        .plo-dropzone {
            min-height: 68px;
            background: #101419;
            border: 1.5px dashed rgba(203, 213, 225, 0.25);
            border-radius: 11px;
            padding: 0.68rem 0.78rem;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.48rem;
            margin-bottom: 0.95rem;
            transition: border-color 0.2s, background 0.2s;
        }
        .plo-dropzone.has-tiles {
            border-style: solid;
            border-color: rgba(126, 196, 206, 0.35);
        }
        .plo-dropzone.is-ok {
            border-style: solid;
            border-color: #4ade80;
            background: rgba(34, 197, 94, 0.08);
        }
        .plo-dropzone.is-err {
            border-style: solid;
            border-color: #f87171;
            background: rgba(239, 68, 68, 0.08);
        }
        .plo-placeholder {
            font-size: 0.86rem;
            color: #64748b;
            font-style: italic;
        }
        .plo-bank {
            min-height: 58px;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 1rem;
        }
        .plo-tile {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            border-radius: 9px;
            padding: 0.52rem 0.88rem;
            font-size: 0.96rem;
            font-weight: 700;
            border: 1.5px solid transparent;
            cursor: pointer;
            transition: transform 0.12s ease, box-shadow 0.12s ease, opacity 0.15s ease;
            user-select: none;
        }
        .plo-tile:hover:not(:disabled) {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28);
        }
        .plo-tile:disabled {
            cursor: default;
        }
        .plo-tile-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            flex-shrink: 0;
        }
        .plo-actions {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.6rem;
            margin-bottom: 0.85rem;
        }
        .plo-actions-left,
        .plo-actions-right {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }
        .plo-feedback {
            border-radius: 10px;
            padding: 0.85rem 1rem;
            font-size: 0.9rem;
            line-height: 1.5;
            margin-bottom: 0.85rem;
        }
        .plo-feedback.is-ok {
            background: rgba(34, 197, 94, 0.12);
            border: 1px solid rgba(74, 222, 128, 0.4);
            color: #dcfce7;
        }
        .plo-feedback.is-err {
            background: rgba(239, 68, 68, 0.12);
            border: 1px solid rgba(248, 113, 113, 0.4);
            color: #fee2e2;
        }
        .plo-feedback-head {
            display: flex;
            align-items: center;
            gap: 0.42rem;
            font-weight: 800;
            margin-bottom: 0.3rem;
        }
        .plo-feedback.is-ok .plo-feedback-head {
            color: #4ade80;
        }
        .plo-feedback.is-err .plo-feedback-head {
            color: #f87171;
        }
        .plo-target-hint {
            margin-top: 0.45rem;
            padding-top: 0.45rem;
            border-top: 1px solid rgba(248, 113, 113, 0.25);
            font-size: 0.88rem;
            color: #fde68a;
            font-weight: 700;
        }

        /* Completion Card */
        .plo-complete-card {
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(74, 222, 128, 0.42);
            border-radius: 12px;
            padding: 1.2rem 1.3rem;
        }
        .plo-complete-title {
            display: flex;
            align-items: center;
            gap: 0.45rem;
            font-size: 1.08rem;
            font-weight: 800;
            color: #86efac;
            margin: 0 0 0.4rem;
        }
        .plo-complete-text {
            margin: 0 0 0.95rem;
            font-size: 0.92rem;
            color: #e2e8f0;
            line-height: 1.5;
        }
        .plo-complete-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
        }

        /* Bane 6: Zoom Tab */
        .plo-zoom-toolbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.65rem;
            margin-bottom: 1rem;
        }
        .plo-zoom-sentences {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
        }
        .plo-zoom-quick {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
        }
        .plo-zoom-blocks {
            display: flex;
            flex-wrap: wrap;
            gap: 0.65rem;
            margin-bottom: 1.05rem;
            align-items: stretch;
        }
        .plo-zoom-block {
            flex: 1 1 170px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 0.45rem;
            border-radius: 12px;
            padding: 0.85rem 1rem;
            border: 1.5px solid transparent;
            text-align: left;
            cursor: pointer;
            transition: transform 0.14s ease, box-shadow 0.14s ease;
        }
        .plo-zoom-block:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
        }
        .plo-zoom-block.is-selected {
            box-shadow: 0 0 0 2px #fbbf24;
        }
        .plo-zoom-block-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.4rem;
        }
        .plo-zoom-role {
            font-size: 0.7rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            opacity: 0.92;
        }
        .plo-zoom-lvl {
            font-size: 0.72rem;
            font-weight: 800;
            background: rgba(16, 20, 25, 0.55);
            border: 1px solid rgba(255, 255, 255, 0.16);
            border-radius: 999px;
            padding: 0.12rem 0.48rem;
            color: #f8fafc;
        }
        .plo-zoom-text {
            font-size: 1.06rem;
            font-weight: 800;
            color: #f8fafc;
            line-height: 1.35;
        }
        .plo-zoom-hint {
            font-size: 0.74rem;
            color: rgba(241, 245, 249, 0.72);
        }
        .plo-inspector {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-left: 3px solid #2b6e78;
            border-radius: 11px;
            padding: 1rem 1.1rem;
        }
        .plo-insp-label {
            font-size: 0.71rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #7ec4ce;
            margin-bottom: 0.32rem;
        }
        .plo-insp-sentence {
            font-size: 1.12rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.5;
            margin: 0 0 0.75rem;
        }
        .plo-insp-chunk {
            display: inline;
            padding: 0.08rem 0.25rem;
            border-radius: 5px;
            transition: background 0.15s;
        }
        .plo-insp-detail {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 0.65rem;
            padding-top: 0.7rem;
            border-top: 1px solid rgba(203, 213, 225, 0.12);
        }
        .plo-insp-cell {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.11);
            border-radius: 8px;
            padding: 0.62rem 0.78rem;
            font-size: 0.85rem;
            color: #cbd5e1;
            line-height: 1.48;
        }
        .plo-insp-cell-tag {
            display: block;
            font-size: 0.69rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #fbbf24;
            margin-bottom: 0.22rem;
        }

        /* Question-driven Color Legend */
        .plo-role-q {
            font-weight: 800;
        }
        .plo-role-sep {
            opacity: 0.55;
        }
        .plo-role-name {
            opacity: 0.85;
            font-weight: 600;
        }

        /* Recurring Bicycle Anchor Card */
        .plo-anchor-card {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 12px;
            padding: 0.9rem 0.95rem;
            margin-bottom: 1.05rem;
        }
        .plo-anchor-card.is-compact {
            padding: 0.78rem 0.88rem;
            margin-bottom: 0.95rem;
        }
        .plo-anchor-head {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            justify-content: space-between;
            gap: 0.4rem;
            margin-bottom: 0.6rem;
        }
        .plo-anchor-kicker {
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #7ec4ce;
        }
        .plo-anchor-caption {
            font-size: 0.8rem;
            color: #94a3b8;
        }
        .plo-anchor-img-wrap {
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid rgba(203, 213, 225, 0.14);
            background: #151a21;
            margin-bottom: 0.72rem;
        }
        .plo-anchor-img {
            display: block;
            width: 100%;
            max-height: 265px;
            object-fit: cover;
            border-radius: 10px;
        }
        .plo-anchor-card.is-compact .plo-anchor-img {
            max-height: 210px;
            object-fit: cover;
            border-radius: 10px;
        }
        .plo-anchor-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 0.42rem;
        }
        .plo-anchor-pill {
            flex: 1 1 135px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 0.16rem;
            border-radius: 9px;
            padding: 0.46rem 0.68rem;
            border: 1.5px solid transparent;
            cursor: pointer;
            text-align: left;
            transition: transform 0.12s ease, box-shadow 0.12s ease, border-color 0.15s ease;
        }
        .plo-anchor-pill:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
        }
        .plo-anchor-pill.is-active {
            box-shadow: 0 0 0 2px #fbbf24;
        }
        .plo-anchor-pill-q {
            font-size: 0.69rem;
            font-weight: 800;
            letter-spacing: 0.03em;
            opacity: 0.9;
        }
        .plo-anchor-pill-a {
            font-size: 0.94rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .plo-anchor-readout {
            margin-top: 0.65rem;
            padding: 0.6rem 0.78rem;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.11);
            border-left: 3px solid #2b6e78;
            border-radius: 8px;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.45rem 0.85rem;
            font-size: 0.84rem;
            color: #cbd5e1;
        }
        .plo-anchor-sentence {
            font-size: 0.92rem;
            font-weight: 700;
            color: #f8fafc;
        }
        .plo-anchor-chunk-hl {
            padding: 0.06rem 0.28rem;
            border-radius: 5px;
            font-weight: 800;
        }
        .plo-anchor-note {
            color: #94a3b8;
            font-size: 0.82rem;
        }

        /* Two-step Sub-mode Switcher inside Bane 1-5 */
        .plo-submode-bar {
            display: inline-flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.26rem;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 10px;
            padding: 0.24rem;
            margin-bottom: 1rem;
        }
        .plo-submode-pill {
            background: transparent;
            color: #94a3b8;
            border: 1px solid transparent;
            border-radius: 8px;
            padding: 0.44rem 0.86rem;
            font-size: 0.83rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .plo-submode-pill:hover {
            color: #f8fafc;
            background: rgba(255, 255, 255, 0.04);
        }
        .plo-submode-pill.is-active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }

        /* Trin 1 · Sæt-sammen Question-Slot Builder */
        .plo-builder-stage {
            background: #101419;
            border: 1px solid rgba(126, 196, 206, 0.3);
            border-radius: 11px;
            padding: 0.92rem 1rem;
            margin-bottom: 0.95rem;
        }
        .plo-builder-stage-label {
            font-size: 0.71rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #7ec4ce;
            margin-bottom: 0.5rem;
        }
        .plo-builder-live-pills {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.45rem;
            margin-bottom: 0.52rem;
        }
        .plo-builder-live-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.38rem;
            border-radius: 9px;
            padding: 0.44rem 0.78rem;
            font-size: 1rem;
            font-weight: 800;
            border: 1.5px solid transparent;
        }
        .plo-builder-live-da {
            font-size: 0.92rem;
            color: #cbd5e1;
            padding-top: 0.45rem;
            border-top: 1px solid rgba(203, 213, 225, 0.1);
        }
        .plo-builder-live-da strong {
            color: #fde68a;
            font-weight: 700;
        }
        .plo-builder-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(158px, 1fr));
            gap: 0.65rem;
            margin-bottom: 0.95rem;
        }
        .plo-slot-col {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 10px;
            padding: 0.68rem;
            display: flex;
            flex-direction: column;
            gap: 0.46rem;
        }
        .plo-slot-head {
            display: flex;
            align-items: center;
            gap: 0.38rem;
            border-radius: 7px;
            padding: 0.36rem 0.55rem;
            font-size: 0.76rem;
            font-weight: 800;
            border: 1px solid transparent;
            line-height: 1.25;
        }
        .plo-slot-opts {
            display: flex;
            flex-direction: column;
            gap: 0.36rem;
        }
        .plo-slot-opt {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 0.1rem;
            width: 100%;
            background: #101419;
            color: #e2e8f0;
            border: 1.5px solid rgba(203, 213, 225, 0.14);
            border-radius: 8px;
            padding: 0.46rem 0.62rem;
            cursor: pointer;
            text-align: left;
            transition: background 0.14s, border-color 0.14s, transform 0.12s;
        }
        .plo-slot-opt:hover {
            background: #161d26;
            border-color: rgba(203, 213, 225, 0.34);
        }
        .plo-slot-opt.is-selected {
            transform: translateY(-1px);
        }
        .plo-slot-opt-pl {
            font-size: 0.92rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .plo-slot-opt-da {
            font-size: 0.76rem;
            color: #94a3b8;
        }
        .plo-builder-foot {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: flex-end;
            gap: 0.6rem;
            margin-top: 0.85rem;
        }
    `;
    document.head.appendChild(style);
}

export function renderPolskOrdstillingView(container, navigateFn, extraData = {}) {
    injectStyles();

    const intros = Array.isArray(POLSK_SYNTAX_INTRO) ? POLSK_SYNTAX_INTRO : [];
    const tracks = Array.isArray(POLSK_SYNTAX_TRACKS) ? POLSK_SYNTAX_TRACKS : [];
    const zoomItems = Array.isArray(POLSK_SYNTAX_ZOOM) ? POLSK_SYNTAX_ZOOM : [];

    let supportDa = getDanishSupport();
    let activeTab = resolveInitialTab(extraData?.subPath);
    let activeIntroIdx = 0;
    let activeAnchorIdx = 0;

    // Per-track state: { subMode: 'builder' | 'puzzle', builderSelections: number[], taskIdx, placed: number[], checked: null | { ok: boolean }, showWhy: boolean, completed: boolean }
    const trackState = {};
    // Per-zoom sentence state: { sentenceIdx, levels: number[], activeBlockIdx: number }
    let zoomSentenceIdx = 0;
    const zoomLevelsBySentence = {};
    let activeZoomBlockIdx = 0;

    function getTrackByTab(tabKey) {
        const match = /^bane-(\d+)$/.exec(tabKey);
        if (!match) return null;
        const num = Number(match[1]);
        return tracks.find((t, i) => (t.id === tabKey) || (Number(t.num) === num) || (i === num - 1)) || null;
    }

    function getTrackIdx(tabKey) {
        const match = /^bane-(\d+)$/.exec(tabKey);
        return match ? Math.max(0, Number(match[1]) - 1) : 0;
    }

    function getTrackState(tabKey) {
        if (!trackState[tabKey]) {
            trackState[tabKey] = {
                subMode: 'builder',
                builderSelections: [],
                taskIdx: 0,
                placed: [],
                checked: null,
                showWhy: false,
                completed: false
            };
        }
        return trackState[tabKey];
    }

    function getZoomBlocks(item) {
        if (!item) return [];
        return Array.isArray(item.blocks) ? item.blocks
            : (Array.isArray(item.parts) ? item.parts
                : (Array.isArray(item.chunks) ? item.chunks : []));
    }

    function getZoomLevels(sIdx) {
        const item = zoomItems[sIdx];
        const blocks = getZoomBlocks(item);
        if (!zoomLevelsBySentence[sIdx] || zoomLevelsBySentence[sIdx].length !== blocks.length) {
            zoomLevelsBySentence[sIdx] = blocks.map(() => 0);
        }
        return zoomLevelsBySentence[sIdx];
    }

    function getTabLabel(tabKey) {
        const track = getTrackByTab(tabKey);
        if (track) {
            const shortTxt = supportDa
                ? (track.shortDa || track.tabDa || track.shortTitleDa)
                : (track.shortPl || track.tabPl || track.shortTitlePl);
            if (shortTxt) return `${track.num || (getTrackIdx(tabKey) + 1)}. ${shortTxt}`;
        }
        const fb = TAB_FALLBACK_LABELS[tabKey];
        return fb ? (supportDa ? fb.da : fb.pl) : tabKey;
    }

    function render() {
        const doneSet = getDoneSet();
        container.innerHTML = '';

        const wrap = document.createElement('div');
        wrap.className = 'plo-wrap';

        // 1. Top Navigation Bar
        const topbar = document.createElement('div');
        topbar.className = 'plo-topbar';

        const topLeft = document.createElement('div');
        topLeft.className = 'plo-topbar-left';

        const backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'plo-btn-ghost';
        backBtn.innerHTML = `${SVG_BACK}<span>${supportDa ? 'Træn polsk' : 'Kurs polskiego'}</span>`;
        backBtn.onclick = () => navigateFn('polsk_hub');
        topLeft.appendChild(backBtn);

        const sisterGroup = document.createElement('div');
        sisterGroup.className = 'plo-sister-group';

        const gramPill = document.createElement('button');
        gramPill.type = 'button';
        gramPill.className = 'plo-sister-pill';
        gramPill.textContent = supportDa ? 'Grammatik' : 'Gramatyka';
        gramPill.onclick = () => navigateFn('polsk_grammatik_sansning');
        sisterGroup.appendChild(gramPill);

        const ordPill = document.createElement('button');
        ordPill.type = 'button';
        ordPill.className = 'plo-sister-pill';
        ordPill.textContent = supportDa ? 'Ord & præfikser' : 'Słowa i przedrostki';
        ordPill.onclick = () => navigateFn('polsk_ord_sansning');
        sisterGroup.appendChild(ordPill);

        const syntaxPill = document.createElement('button');
        syntaxPill.type = 'button';
        syntaxPill.className = 'plo-sister-pill is-active';
        syntaxPill.textContent = supportDa ? 'Ordstilling' : 'Szyk zdania';
        sisterGroup.appendChild(syntaxPill);

        topLeft.appendChild(sisterGroup);

        const supBtn = document.createElement('button');
        supBtn.type = 'button';
        supBtn.className = `plo-support-toggle ${supportDa ? 'is-on' : ''}`;
        supBtn.innerHTML = `${SVG_GLOBE}<span>${supportDa ? 'Dansk støtte: Til' : 'Tylko po polsku'}</span>`;
        supBtn.onclick = () => {
            supportDa = !supportDa;
            setDanishSupport(supportDa);
            render();
        };

        topbar.appendChild(topLeft);
        topbar.appendChild(supBtn);
        wrap.appendChild(topbar);

        // 2. Header + Color-Code Legend Bar
        const completedTracksCount = ['bane-1', 'bane-2', 'bane-3', 'bane-4', 'bane-5', 'bane-6']
            .filter(k => doneSet.has(k)).length;

        const hero = document.createElement('div');
        hero.className = 'plo-hero';

        const roleEntries = Object.entries(POLSK_SYNTAX_ROLES || {});
        const legendHtml = roleEntries.map(([roleKey, meta]) => {
            const innerHtml = getLegendRoleHtml(roleKey, meta, supportDa);
            const color = meta.color || '#cbd5e1';
            const bg = meta.bg || 'rgba(203, 213, 225, 0.12)';
            const border = meta.border || 'rgba(203, 213, 225, 0.35)';
            return `
                <span class="plo-role-pill" style="color:${escHtml(color)};background:${escHtml(bg)};border-color:${escHtml(border)};">
                    <span class="plo-role-dot" style="background:${escHtml(color)};"></span>
                    ${innerHtml}
                </span>
            `;
        }).join('');

        hero.innerHTML = `
            <div class="plo-kicker">${supportDa
                ? `POLSK · ORDSTILLING · 6 BYGGEBANER + ZOOM · ${completedTracksCount} / 6 FULDFØRT`
                : `POLSKI · SZYK ZDANIA · 6 TORÓW + ZOOM · ${completedTracksCount} / 6 UKOŃCZONO`}</div>
            <h1>${supportDa ? 'Polsk ordstilling - fra dansk V2 til polsk flow' : 'Polski szyk zdania - rytm i akcent'}</h1>
            <p>${supportDa
                ? 'Byg polske sætninger med farvekodede sætningsled: slip den danske V2-lås, sæt nyt fokus sidst, klæb nie foran verbet, og zoom ind på hele sætningsdele.'
                : 'Układaj polskie zdania z kolorowych części zdania: bez duńskiego V2, z nowym akcentem na końcu, z nie przed czasownikiem i z rozbudową części zdania.'}</p>
            <div class="plo-legend">
                <span class="plo-legend-label">${supportDa ? 'Spørgsmål & farver:' : 'Pytania i kolory:'}</span>
                ${legendHtml}
            </div>
        `;
        wrap.appendChild(hero);

        // 3. 7-Tab Navigation Bar
        const tabKeys = ['intro', 'bane-1', 'bane-2', 'bane-3', 'bane-4', 'bane-5', 'bane-6', 'zoom'];
        const tabBar = document.createElement('div');
        tabBar.className = 'plo-tabs';
        tabBar.setAttribute('role', 'tablist');

        tabKeys.forEach(key => {
            const isDone = doneSet.has(key);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', activeTab === key ? 'true' : 'false');
            btn.className = `plo-tab ${activeTab === key ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`;
            btn.innerHTML = `
                <span>${escHtml(getTabLabel(key))}</span>
                ${isDone ? `<span class="plo-tab-check" aria-hidden="true">${SVG_CHECK}</span>` : ''}
            `;
            btn.onclick = () => {
                activeTab = key;
                render();
            };
            tabBar.appendChild(btn);
        });
        wrap.appendChild(tabBar);

        // 4. Active Tab Body
        if (activeTab === 'intro') {
            renderIntroTab(wrap);
        } else if (activeTab === 'zoom') {
            renderZoomTab(wrap);
        } else {
            renderTrackTab(wrap, activeTab);
        }

        container.appendChild(wrap);
    }

    function renderBicycleAnchorCard({ compact = false } = {}) {
        const box = document.createElement('div');
        box.className = `plo-anchor-card ${compact ? 'is-compact' : ''}`;

        const head = document.createElement('div');
        head.className = 'plo-anchor-head';
        head.innerHTML = `
            <span class="plo-anchor-kicker">${supportDa
                ? 'ANKERSCENE · STIL SPØRGSMÅL TIL BILLEDET'
                : 'SCENA KLUCZOWA · ZADAJ PYTANIA DO OBRAZKA'}</span>
            <span class="plo-anchor-caption">${supportDa
                ? 'Klik på spørgsmålene under billedet og se hvert sætningsled'
                : 'Kliknij pytania pod obrazkiem i zobacz każdą część zdania'}</span>
        `;
        box.appendChild(head);

        const imgWrap = document.createElement('div');
        imgWrap.className = 'plo-anchor-img-wrap';
        const imgSrc = `${baseUrl}assets/polsk_cykel_anker.jpg`;
        imgWrap.innerHTML = `
            <img
                class="plo-anchor-img"
                src="${escHtml(imgSrc)}"
                alt="${escHtml(supportDa
                    ? 'Kvinde på cykel hen ad gaden om morgenen - Kobieta jedzie rowerem po ulicy rano'
                    : 'Kobieta jedzie rowerem po ulicy rano')}"
                loading="lazy"
            />
        `;
        box.appendChild(imgWrap);

        const safeIdx = Math.max(0, Math.min(activeAnchorIdx, BICYCLE_ANCHOR_CHUNKS.length - 1));
        const pillsRow = document.createElement('div');
        pillsRow.className = 'plo-anchor-pills';

        BICYCLE_ANCHOR_CHUNKS.forEach((chunk, idx) => {
            const role = getRoleMeta(chunk.role);
            const isSel = idx === safeIdx;
            const qLabel = supportDa ? `${chunk.qDa} · ${chunk.qPl}` : chunk.qPl;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `plo-anchor-pill ${isSel ? 'is-active' : ''}`;
            btn.style.background = role.bg;
            btn.style.borderColor = role.border;
            btn.innerHTML = `
                <span class="plo-anchor-pill-q" style="color:${escHtml(role.color)};">${escHtml(qLabel)}</span>
                <span class="plo-anchor-pill-a">${escHtml(chunk.pl)}</span>
            `;
            btn.onclick = () => {
                activeAnchorIdx = idx;
                render();
            };
            pillsRow.appendChild(btn);
        });
        box.appendChild(pillsRow);

        const activeChunk = BICYCLE_ANCHOR_CHUNKS[safeIdx];
        const sentenceHtml = BICYCLE_ANCHOR_CHUNKS.map((ch, idx) => {
            if (idx !== safeIdx) return escHtml(ch.pl);
            const r = getRoleMeta(ch.role);
            return `<span class="plo-anchor-chunk-hl" style="color:${escHtml(r.color)};background:${escHtml(r.bg)};border:1px solid ${escHtml(r.border)};">${escHtml(ch.pl)}</span>`;
        }).join(' ');

        const readout = document.createElement('div');
        readout.className = 'plo-anchor-readout';
        readout.innerHTML = `
            <div class="plo-anchor-sentence">${sentenceHtml}.</div>
            <div class="plo-anchor-note">${supportDa
                ? `${escHtml(activeChunk.da)} - ${escHtml(activeChunk.noteDa)}`
                : escHtml(activeChunk.notePl)}</div>
        `;
        box.appendChild(readout);

        return box;
    }

    function renderIntroTab(wrap) {
        const card = document.createElement('div');
        card.className = 'plo-card';

        if (!intros.length) {
            card.innerHTML = `<p class="plo-sub">${supportDa ? 'Ingen intro-kontraster fundet.' : 'Brak danych.'}</p>`;
            wrap.appendChild(card);
            return;
        }

        const safeIdx = Math.max(0, Math.min(activeIntroIdx, intros.length - 1));
        const current = intros[safeIdx];

        const head = document.createElement('div');
        head.className = 'plo-card-head';
        head.innerHTML = `
            <div>
                <div class="plo-badge">${supportDa ? 'INTRO · 4 NØGLEKONTRASTER' : 'INTRO · 4 KLUCZOWE RÓŻNICE'}</div>
                <h2 class="plo-title">${supportDa ? 'Dansk vs. Polsk ordstilling' : 'Duński a polski szyk zdania'}</h2>
                <p class="plo-sub">${supportDa
                    ? 'Klik på de fire kontraster og se direkte i farverne, hvor polsk bevæger sig anderledes end dansk.'
                    : 'Kliknij cztery kontrasty i zobacz na kolorach, czym różni się polski szyk zdania od duńskiego.'}</p>
            </div>
        `;
        card.appendChild(head);

        // Recurring Bicycle Anchor Scene
        card.appendChild(renderBicycleAnchorCard({ compact: false }));

        // 4 clickable contrast buttons
        const strip = document.createElement('div');
        strip.className = 'plo-contrast-strip';
        intros.forEach((item, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `plo-contrast-btn ${idx === safeIdx ? 'is-active' : ''}`;
            const label = supportDa
                ? (item.titleDa || item.titelDa || item.labelDa || item.id)
                : (item.titlePl || item.titelPl || item.labelPl || item.titleDa || item.id);
            btn.textContent = label;
            btn.onclick = () => {
                activeIntroIdx = idx;
                render();
            };
            strip.appendChild(btn);
        });
        card.appendChild(strip);

        // Interactive SVG Diagram
        const svgStage = document.createElement('div');
        svgStage.className = 'plo-svg-stage';
        svgStage.innerHTML = renderIntroContrastSvg(current.id, supportDa);
        card.appendChild(svgStage);

        // Side-by-side color-coded token strips: Dansk vs. Polsk
        const daTokens = current.daTokens || current.dkTokens || current.dansk || [];
        const plTokens = current.plTokens || current.polsk || [];

        const renderTokenList = (tokens) => tokens.map(tok => {
            const role = getRoleMeta(getTileRole(tok));
            const txt = getTileText(tok);
            const roleTitle = getRoleLabel(role, supportDa);
            return `<span class="plo-token" title="${escHtml(roleTitle)}" style="color:${escHtml(role.color)};background:${escHtml(role.bg)};border-color:${escHtml(role.border)};">${escHtml(txt)}</span>`;
        }).join('');

        const compareGrid = document.createElement('div');
        compareGrid.className = 'plo-compare-grid';
        compareGrid.innerHTML = `
            <div class="plo-compare-box">
                <div class="plo-compare-lang">${supportDa ? 'Dansk' : 'Duński'}</div>
                <div class="plo-token-row">${renderTokenList(daTokens)}</div>
            </div>
            <div class="plo-compare-box is-pl">
                <div class="plo-compare-lang">${supportDa ? 'Polsk' : 'Polski'}</div>
                <div class="plo-token-row">${renderTokenList(plTokens)}</div>
            </div>
        `;
        card.appendChild(compareGrid);

        // Concise cognitive explanation
        const pointText = supportDa
            ? (current.pointDa || current.descDa || current.pointPl || '')
            : (current.pointPl || current.descPl || current.pointDa || '');
        if (pointText) {
            const pointBox = document.createElement('div');
            pointBox.className = 'plo-point-box';
            pointBox.innerHTML = fmtMd(pointText);
            card.appendChild(pointBox);
        }

        // CTA button -> Start Bane 1
        const foot = document.createElement('div');
        foot.className = 'plo-intro-foot';
        const cta = document.createElement('button');
        cta.type = 'button';
        cta.className = 'plo-btn-primary';
        cta.innerHTML = `<span>${supportDa ? 'Start Bane 1' : 'Zacznij Tor 1'}</span>${SVG_ARROW}`;
        cta.onclick = () => {
            activeTab = 'bane-1';
            render();
        };
        foot.appendChild(cta);
        card.appendChild(foot);

        wrap.appendChild(card);
    }

    function renderTrackBlueprintSvg(trackId, task, supportDa) {
        const tiles = Array.isArray(task?.tiles) ? task.tiles : [];
        const firstRole = tiles[0]?.role || '';
        const hasNegCount = tiles.filter(t => t.role === 'neg').length;
        const hasCzy = tiles.some(t => t.role === 'clitic');

        // Bane 1: Ingen V2 (Tid/Sted -> Subjekt -> Verbum)
        if (trackId === 'ingen_v2') {
            return `
                <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Ingen dansk V2-ombytning">
                    <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                    <text x="230" y="23" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="800" letter-spacing="0.06em">${supportDa ? 'POLSK MØNSTER · INGEN DANSK V2-OMBYTNING' : 'SZYK POLSKI · BEZ INWERSJI V2'}</text>
                    <rect x="18" y="38" width="96" height="44" rx="9" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="1.6"/>
                    <text x="66" y="57" text-anchor="middle" fill="#2dd4bf" font-size="10.5" font-weight="800">${supportDa ? 'TID / STED' : 'CZAS / MIEJSCE'}</text>
                    <text x="66" y="73" text-anchor="middle" fill="#cbd5e1" font-size="9">Jutro · Rano</text>
                    <line x1="118" y1="60" x2="134" y2="60" stroke="#64748b" stroke-width="2"/>
                    <polygon points="132,55 141,60 132,65" fill="#64748b"/>
                    <rect x="144" y="38" width="92" height="44" rx="9" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.6"/>
                    <text x="190" y="57" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="800">${supportDa ? 'SUBJEKT' : 'PODMIOT'}</text>
                    <text x="190" y="73" text-anchor="middle" fill="#cbd5e1" font-size="9">${supportDa ? 'før verbet' : 'przed czas.'}</text>
                    <line x1="240" y1="60" x2="256" y2="60" stroke="#fbbf24" stroke-width="2.2"/>
                    <polygon points="254,55 263,60 254,65" fill="#fbbf24"/>
                    <rect x="266" y="38" width="84" height="44" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.8"/>
                    <text x="308" y="57" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">${supportDa ? 'VERBUM' : 'ORZECZENIE'}</text>
                    <text x="308" y="73" text-anchor="middle" fill="#fef08a" font-size="9">jedzie · pije</text>
                    <line x1="354" y1="60" x2="368" y2="60" stroke="#64748b" stroke-width="2"/>
                    <polygon points="366,55 375,60 366,65" fill="#64748b"/>
                    <rect x="378" y="38" width="66" height="44" rx="9" fill="rgba(74,222,128,0.14)" stroke="#4ade80" stroke-width="1.4"/>
                    <text x="411" y="64" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="800">${supportDa ? 'MÅL' : 'CEL'}</text>
                    <text x="230" y="102" text-anchor="middle" fill="#7ec4ce" font-size="9.5" font-weight="700">${supportDa ? 'Lige linje: Subjektet bliver stående foran verbet - selv når tid/sted står først' : 'Prosta linia: podmiot zostaje przed czasownikiem nawet po okoliczniku'}</text>
                </svg>
            `;
        }

        // Bane 2: Kendt -> Nyt (dynamic spotlight diagram per task!)
        if (trackId === 'kendt_nyt') {
            const newAtEnd = firstRole === 'frame';
            if (newAtEnd) {
                return `
                    <svg viewBox="0 0 460 128" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Kendt sted først, ny ting i projektøren til sidst">
                        <rect x="4" y="4" width="452" height="120" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                        <text x="230" y="22" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="800" letter-spacing="0.06em">${supportDa ? 'PROJEKTØREN PEGER PÅ DET NYE (»EN …«) TIL SIDST' : 'REFLEKTOR NA NOWEJ INFORMACJI NA KOŃCU'}</text>
                        <!-- Spotlight beam onto slot 3 -->
                        <polygon points="368,26 302,94 434,94" fill="rgba(251,191,36,0.14)"/>
                        <circle cx="368" cy="29" r="4" fill="#fbbf24"/>
                        <!-- Slot 1: Kendt sted -->
                        <rect x="18" y="42" width="118" height="46" rx="9" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="1.6"/>
                        <text x="77" y="61" text-anchor="middle" fill="#2dd4bf" font-size="10.5" font-weight="800">${supportDa ? '1. KENDT STED' : '1. ZNANE MIEJSCE'}</text>
                        <text x="77" y="78" text-anchor="middle" fill="#cbd5e1" font-size="9">${supportDa ? 'på bordet · i rummet' : 'Na stole · W pokoju'}</text>
                        <line x1="142" y1="65" x2="164" y2="65" stroke="#64748b" stroke-width="2"/>
                        <polygon points="162,60 171,65 162,70" fill="#64748b"/>
                        <!-- Slot 2: Verbum -->
                        <rect x="174" y="42" width="104" height="46" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                        <text x="226" y="61" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">${supportDa ? '2. VERBUM' : '2. CZASOWNIK'}</text>
                        <text x="226" y="78" text-anchor="middle" fill="#fef08a" font-size="9">leży · stoi · siedzi</text>
                        <line x1="284" y1="65" x2="306" y2="65" stroke="#fbbf24" stroke-width="2.4"/>
                        <polygon points="304,60 313,65 304,70" fill="#fbbf24"/>
                        <!-- Slot 3: NY TING in spotlight -->
                        <rect x="316" y="40" width="126" height="50" rx="10" fill="rgba(56,189,248,0.22)" stroke="#fbbf24" stroke-width="2.2"/>
                        <text x="379" y="60" text-anchor="middle" fill="#fde047" font-size="10.5" font-weight="900">${supportDa ? '3. NY TING (»EN …«)' : '3. NOWA RZECZ'}</text>
                        <text x="379" y="78" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">książka · kot · auto</text>
                        <text x="230" y="112" text-anchor="middle" fill="#94a3b8" font-size="9.2">${supportDa ? 'Polsk har ikke »en/et« - derfor sætter man det NYE til sidst i projektøren' : 'Nowa informacja stoi na końcu zdania w świetle reflektora'}</text>
                    </svg>
                `;
            }
            return `
                <svg viewBox="0 0 460 128" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Kendt ting først, sted i projektøren til sidst">
                    <rect x="4" y="4" width="452" height="120" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                    <text x="230" y="22" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="800" letter-spacing="0.06em">${supportDa ? 'KENDT TING (»…-EN«) FØRST → STEDET I PROJEKTØREN TIL SIDST' : 'ZNANA RZECZ NA POCZĄTKU → MIEJSCE NA KOŃCU'}</text>
                    <!-- Spotlight beam onto slot 3 -->
                    <polygon points="376,26 310,94 442,94" fill="rgba(45,212,191,0.14)"/>
                    <circle cx="376" cy="29" r="4" fill="#2dd4bf"/>
                    <!-- Slot 1: Kendt ting -->
                    <rect x="18" y="42" width="124" height="46" rx="9" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="1.8"/>
                    <text x="80" y="61" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="800">${supportDa ? '1. KENDT (»…-EN«)' : '1. ZNANE'}</text>
                    <text x="80" y="78" text-anchor="middle" fill="#f1f5f9" font-size="9">Książka · Kot</text>
                    <line x1="148" y1="65" x2="170" y2="65" stroke="#64748b" stroke-width="2"/>
                    <polygon points="168,60 177,65 168,70" fill="#64748b"/>
                    <!-- Slot 2: Verbum -->
                    <rect x="180" y="42" width="104" height="46" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                    <text x="232" y="61" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">${supportDa ? '2. VERBUM' : '2. CZASOWNIK'}</text>
                    <text x="232" y="78" text-anchor="middle" fill="#fef08a" font-size="9">leży · siedzi</text>
                    <line x1="290" y1="65" x2="312" y2="65" stroke="#2dd4bf" stroke-width="2.4"/>
                    <polygon points="310,60 319,65 310,70" fill="#2dd4bf"/>
                    <!-- Slot 3: Stedet i fokus -->
                    <rect x="322" y="40" width="120" height="50" rx="10" fill="rgba(45,212,191,0.2)" stroke="#2dd4bf" stroke-width="2.2"/>
                    <text x="382" y="60" text-anchor="middle" fill="#5eead4" font-size="10.5" font-weight="900">${supportDa ? '3. HVOR? (NYT)' : '3. GDZIE?'}</text>
                    <text x="382" y="78" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">na stole · w pokoju</text>
                    <text x="230" y="112" text-anchor="middle" fill="#94a3b8" font-size="9.2">${supportDa ? 'Når vi allerede kender tingen (bogen / katten), står den først i sætningen' : 'Gdy rzecz jest już znana, otwiera zdanie jako temat'}</text>
                </svg>
            `;
        }

        // Bane 3: Nægtelsens magnet (nie + verbum locked)
        if (trackId === 'naegtelse') {
            return `
                <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Nægtelsens magnet: nie lige foran verbet">
                    <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                    <text x="230" y="23" text-anchor="middle" fill="#fca5a5" font-size="9.5" font-weight="800" letter-spacing="0.06em">${hasNegCount >= 2 ? (supportDa ? 'DOBBELT NÆGTELSE · BEGGE SKAL MED!' : 'PODWÓJNE PRZECZENIE') : (supportDa ? 'NÆGTELSENS MAGNET · NIE SIDDER FAST FORAN VERBET' : 'MAGNES PRZECZENIA · NIE ZAWSZE PRZED CZASOWNIKIEM')}</text>
                    <rect x="20" y="38" width="96" height="44" rx="9" fill="${hasNegCount >= 2 ? 'rgba(248,113,113,0.18)' : 'rgba(56,189,248,0.16)'}" stroke="${hasNegCount >= 2 ? '#f87171' : '#38bdf8'}" stroke-width="1.6"/>
                    <text x="68" y="57" text-anchor="middle" fill="${hasNegCount >= 2 ? '#fca5a5' : '#38bdf8'}" font-size="10.5" font-weight="800">${hasNegCount >= 2 ? 'NIKT / NIGDY' : (supportDa ? 'SUBJEKT' : 'PODMIOT')}</text>
                    <text x="68" y="73" text-anchor="middle" fill="#cbd5e1" font-size="9">${hasNegCount >= 2 ? (supportDa ? 'ingen / aldrig' : 'przeczenie 1') : 'Marek · Anna'}</text>
                    <line x1="120" y1="60" x2="140" y2="60" stroke="#f87171" stroke-width="2.2"/>
                    <polygon points="138,55 147,60 138,65" fill="#f87171"/>
                    <!-- Locked magnet pair: nie + verbum -->
                    <rect x="150" y="34" width="166" height="52" rx="11" fill="rgba(248,113,113,0.1)" stroke="#f87171" stroke-width="2" stroke-dasharray="5 3"/>
                    <rect x="158" y="42" width="54" height="36" rx="7" fill="rgba(248,113,113,0.26)" stroke="#f87171" stroke-width="1.6"/>
                    <text x="185" y="64" text-anchor="middle" fill="#fecaca" font-size="12" font-weight="900">nie</text>
                    <rect x="218" y="42" width="90" height="36" rx="7" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="1.6"/>
                    <text x="263" y="64" text-anchor="middle" fill="#fde047" font-size="11" font-weight="800">${supportDa ? 'VERBUM' : 'CZASOWNIK'}</text>
                    <line x1="322" y1="60" x2="342" y2="60" stroke="#64748b" stroke-width="2"/>
                    <polygon points="340,55 349,60 340,65" fill="#64748b"/>
                    <rect x="352" y="38" width="90" height="44" rx="9" fill="rgba(74,222,128,0.14)" stroke="#4ade80" stroke-width="1.5"/>
                    <text x="397" y="57" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="800">${supportDa ? 'OBJEKT' : 'DOPEŁNIENIE'}</text>
                    <text x="397" y="73" text-anchor="middle" fill="#cbd5e1" font-size="9">${supportDa ? 'ofte i Genitiv' : 'Dopełniacz'}</text>
                    <text x="230" y="103" text-anchor="middle" fill="#94a3b8" font-size="9.2">${supportDa ? 'Modsat dansk står »nie« ALTID lige foran verbet - aldrig bagefter' : 'Słowo „nie” stoi zawsze bezpośrednio przed czasownikiem'}</text>
                </svg>
            `;
        }

        // Bane 4: Klitika (się / go / mi / ci - never first!)
        if (trackId === 'klitika') {
            return `
                <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Småord må aldrig stå først">
                    <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                    <text x="230" y="23" text-anchor="middle" fill="#d8b4fe" font-size="9.5" font-weight="800" letter-spacing="0.06em">${supportDa ? 'SMÅORD (SIĘ · GO · MI · CI) · ALDRIG PÅ PLADS 1' : 'ENKLITYKI (SIĘ · GO · MI · CI) · NIGDY NA POCZĄTKU'}</text>
                    <!-- Slot 1: Anchor word + forbidden badge -->
                    <rect x="18" y="38" width="116" height="44" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                    <text x="76" y="57" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">${supportDa ? '1. ANKERORD' : '1. SŁOWO OTWARCIA'}</text>
                    <text x="76" y="73" text-anchor="middle" fill="#fef08a" font-size="9">${supportDa ? 'Verbum / Subjekt' : 'Czasownik / Podmiot'}</text>
                    <line x1="138" y1="60" x2="158" y2="60" stroke="#c084fc" stroke-width="2.4"/>
                    <polygon points="156,55 165,60 156,65" fill="#c084fc"/>
                    <!-- Slot 2: Safe clitic spot -->
                    <rect x="168" y="34" width="132" height="52" rx="10" fill="rgba(192,132,252,0.22)" stroke="#c084fc" stroke-width="2.2"/>
                    <text x="234" y="55" text-anchor="middle" fill="#e9d5ff" font-size="11.5" font-weight="900">się · go · mi · ci</text>
                    <text x="234" y="74" text-anchor="middle" fill="#c084fc" font-size="9" font-weight="700">${supportDa ? 'Læner sig op ad plads 1' : 'Opiera się o pozycję 1'}</text>
                    <line x1="304" y1="60" x2="324" y2="60" stroke="#64748b" stroke-width="2"/>
                    <polygon points="322,55 331,60 322,65" fill="#64748b"/>
                    <!-- Slot 3: Rest -->
                    <rect x="334" y="38" width="108" height="44" rx="9" fill="rgba(45,212,191,0.14)" stroke="#2dd4bf" stroke-width="1.4"/>
                    <text x="388" y="57" text-anchor="middle" fill="#2dd4bf" font-size="10" font-weight="800">${supportDa ? '3. RESTEN' : '3. RESZTA'}</text>
                    <text x="388" y="73" text-anchor="middle" fill="#cbd5e1" font-size="9">${supportDa ? 'tid · sted · objekt' : 'czas · miejsce'}</text>
                    <text x="230" y="103" text-anchor="middle" fill="#94a3b8" font-size="9.2">${supportDa ? 'Småord har intet eget tryk - de læner sig altid ind i sætningen efter første ord' : 'Krótkie zaimki bez akcentu zawsze potrzebują oparcia przed sobą'}</text>
                </svg>
            `;
        }

        // Bane 6: Ledsætninger (ingen inversion efter kommaet / obligatorisk że)
        if (trackId === 'ledsaetninger') {
            const isZeOrCzy = tiles.some(t => t.role === 'clitic' && (t.text === 'że' || t.text === 'czy'));
            if (isZeOrCzy) {
                return `
                    <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Ledsætning med obligatorisk że eller czy efter kommaet">
                        <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                        <text x="230" y="23" text-anchor="middle" fill="#d8b4fe" font-size="9.5" font-weight="800" letter-spacing="0.06em">${supportDa ? 'KOMMA + ŻE (AT) / CZY (OM) · ALDRIG UDELADT' : 'PRZECINEK + ŻE / CZY · ZAWSZE OBOWIĄZKOWE'}</text>
                        <rect x="18" y="38" width="104" height="44" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                        <text x="70" y="57" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">Myślę / Nie wiem,</text>
                        <text x="70" y="73" text-anchor="middle" fill="#fef08a" font-size="9">${supportDa ? 'hovedsætning ,' : 'zdanie główne ,'}</text>
                        <line x1="126" y1="60" x2="144" y2="60" stroke="#c084fc" stroke-width="2.2"/>
                        <polygon points="142,55 151,60 142,65" fill="#c084fc"/>
                        <rect x="154" y="36" width="66" height="48" rx="9" fill="rgba(192,132,252,0.24)" stroke="#c084fc" stroke-width="2.2"/>
                        <text x="187" y="57" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="900">że / czy</text>
                        <text x="187" y="74" text-anchor="middle" fill="#c084fc" font-size="8.5">${supportDa ? 'skal med!' : 'wymagane'}</text>
                        <line x1="224" y1="60" x2="242" y2="60" stroke="#38bdf8" stroke-width="2.2"/>
                        <polygon points="240,55 249,60 240,65" fill="#38bdf8"/>
                        <rect x="252" y="38" width="90" height="44" rx="9" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.6"/>
                        <text x="297" y="64" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="800">${supportDa ? 'SUBJEKT' : 'PODMIOT'}</text>
                        <line x1="346" y1="60" x2="362" y2="60" stroke="#fbbf24" stroke-width="2"/>
                        <polygon points="360,55 369,60 360,65" fill="#fbbf24"/>
                        <rect x="372" y="38" width="72" height="44" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                        <text x="408" y="64" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="800">${supportDa ? 'VERBUM' : 'ORZECZ.'}</text>
                        <text x="230" y="103" text-anchor="middle" fill="#94a3b8" font-size="9.2">${supportDa ? 'Sæt altid komma + »że« (at) eller »czy« (om) - derefter helt normal ordstilling' : 'Zawsze stawiaj przecinek przed „że” lub „czy” i zachowaj zwykły szyk'}</text>
                    </svg>
                `;
            }
            return `
                <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Ledsætning forrest uden dansk inversion efter kommaet">
                    <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                    <text x="230" y="23" text-anchor="middle" fill="#5eead4" font-size="9.5" font-weight="800" letter-spacing="0.06em">${supportDa ? 'LEDSÆTNING FORREST · INGEN INVERSION EFTER KOMMAET' : 'ZDANIE PODRZĘDNE NA POCZĄTKU · BEZ INWERSJI PO PRZECINKU'}</text>
                    <rect x="18" y="36" width="150" height="48" rx="9" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="1.8"/>
                    <text x="93" y="55" text-anchor="middle" fill="#2dd4bf" font-size="10.5" font-weight="800">Kiedy · Jeśli · Chociaż</text>
                    <text x="93" y="73" text-anchor="middle" fill="#cbd5e1" font-size="9">${supportDa ? 'hele ledsætningen ,' : 'całe zdanie podrzędne ,'}</text>
                    <line x1="172" y1="60" x2="192" y2="60" stroke="#38bdf8" stroke-width="2.4"/>
                    <polygon points="190,55 199,60 190,65" fill="#38bdf8"/>
                    <rect x="202" y="38" width="104" height="44" rx="9" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="1.8"/>
                    <text x="254" y="57" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="900">${supportDa ? 'SUBJEKT' : 'PODMIOT'}</text>
                    <text x="254" y="73" text-anchor="middle" fill="#e0f2fe" font-size="9">${supportDa ? 'før verbet!' : 'przed czas.!'}</text>
                    <line x1="310" y1="60" x2="330" y2="60" stroke="#fbbf24" stroke-width="2.4"/>
                    <polygon points="328,55 337,60 328,65" fill="#fbbf24"/>
                    <rect x="340" y="38" width="102" height="44" rx="9" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="1.8"/>
                    <text x="391" y="57" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">${supportDa ? 'VERBUM' : 'ORZECZENIE'}</text>
                    <text x="391" y="73" text-anchor="middle" fill="#fef08a" font-size="9">jedzie · pracuje</text>
                    <text x="230" y="103" text-anchor="middle" fill="#94a3b8" font-size="9.2">${supportDa ? 'Modsat dansk bytter subjekt og verbum IKKE plads efter kommaet på polsk' : 'W przeciwieństwie do duńskiego podmiot zostaje przed czasownikiem po przecinku'}</text>
                </svg>
            `;
        }

        // Bane 5: Spørgsmål (Czy) vs. Adjektivets plads (dynamic per task!)
        if (hasCzy) {
            return `
                <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Spørgsmål med Czy uden inversion">
                    <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                    <text x="230" y="23" text-anchor="middle" fill="#d8b4fe" font-size="9.5" font-weight="800" letter-spacing="0.06em">${supportDa ? 'SPØRGSMÅL MED CZY · INGEN INVERSION' : 'PYTANIE Z CZY · BEZ INWERSJI'}</text>
                    <rect x="20" y="38" width="84" height="44" rx="9" fill="rgba(192,132,252,0.22)" stroke="#c084fc" stroke-width="2"/>
                    <text x="62" y="58" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="900">Czy / Gdzie</text>
                    <text x="62" y="74" text-anchor="middle" fill="#c084fc" font-size="8.5">${supportDa ? 'spørge-åbner' : 'otwiera pytanie'}</text>
                    <line x1="108" y1="60" x2="128" y2="60" stroke="#c084fc" stroke-width="2.2"/>
                    <polygon points="126,55 135,60 126,65" fill="#c084fc"/>
                    <rect x="138" y="38" width="96" height="44" rx="9" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.6"/>
                    <text x="186" y="64" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="800">${supportDa ? 'SUBJEKT' : 'PODMIOT'}</text>
                    <line x1="238" y1="60" x2="256" y2="60" stroke="#fbbf24" stroke-width="2.2"/>
                    <polygon points="254,55 263,60 254,65" fill="#fbbf24"/>
                    <rect x="266" y="38" width="84" height="44" rx="9" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                    <text x="308" y="64" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="800">${supportDa ? 'VERBUM' : 'ORZECZENIE'}</text>
                    <line x1="354" y1="60" x2="368" y2="60" stroke="#64748b" stroke-width="2"/>
                    <polygon points="366,55 375,60 366,65" fill="#64748b"/>
                    <rect x="378" y="38" width="66" height="44" rx="9" fill="rgba(74,222,128,0.14)" stroke="#4ade80" stroke-width="1.4"/>
                    <text x="411" y="64" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="800">${supportDa ? 'RESTEN?' : 'RESZTA?'}</text>
                    <text x="230" y="103" text-anchor="middle" fill="#94a3b8" font-size="9.2">${supportDa ? 'Sæt »Czy« foran en helt almindelig sætning - rækkefølgen bagefter ændres ikke' : 'Postaw „Czy” na początku - reszta zdania zachowuje zwykły szyk'}</text>
                </svg>
            `;
        }
        return `
            <svg viewBox="0 0 460 118" width="100%" style="max-width:520px;display:block;margin:0 auto;" role="img" aria-label="Adjektiv før ved smag, efter ved fast type">
                <rect x="4" y="4" width="452" height="110" rx="12" fill="#10151c" stroke="rgba(203,213,225,0.14)" stroke-width="1.2"/>
                <text x="230" y="23" text-anchor="middle" fill="#fdba74" font-size="9.5" font-weight="800" letter-spacing="0.06em">${supportDa ? 'ADJEKTIVETS PLADS · SMAG (FØR) VS. FAST TYPE (EFTER)' : 'MIEJSCE PRZYMIOTNIKA · CECHA (PRZED) VS. GATUNEK (PO)'}</text>
                <!-- Left: Egenskab FØR -->
                <rect x="18" y="36" width="200" height="50" rx="10" fill="#151a21" stroke="rgba(251,146,60,0.4)" stroke-width="1.4"/>
                <rect x="28" y="46" width="84" height="30" rx="6" fill="rgba(251,146,60,0.22)" stroke="#fb923c" stroke-width="1.5"/>
                <text x="70" y="65" text-anchor="middle" fill="#fdba74" font-size="10.5" font-weight="800">gorąca</text>
                <rect x="120" y="46" width="88" height="30" rx="6" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1.5"/>
                <text x="164" y="65" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="800">herbata</text>
                <text x="118" y="102" text-anchor="middle" fill="#94a3b8" font-size="9">${supportDa ? 'Egenskab / vurdering: FØR' : 'Cecha chwilowa: PRZED'}</text>
                <!-- Right: Fast type EFTER -->
                <rect x="242" y="36" width="200" height="50" rx="10" fill="#151a21" stroke="rgba(251,191,36,0.5)" stroke-width="1.6"/>
                <rect x="252" y="46" width="88" height="30" rx="6" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1.5"/>
                <text x="296" y="65" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="800">język / kawa</text>
                <rect x="348" y="46" width="84" height="30" rx="6" fill="rgba(251,146,60,0.26)" stroke="#fb923c" stroke-width="1.8"/>
                <text x="390" y="65" text-anchor="middle" fill="#fed7aa" font-size="10.5" font-weight="900">polski / czarna</text>
                <text x="342" y="102" text-anchor="middle" fill="#fde047" font-size="9" font-weight="700">${supportDa ? 'Fast kategori / type: EFTER' : 'Stała kategoria / typ: PO'}</text>
            </svg>
        `;
    }

    function renderTrackBuilderMode(card, track, st) {
        const builder = POLSK_SYNTAX_BUILDERS?.[track.id];
        const slots = Array.isArray(builder?.slots) ? builder.slots : [];

        // Compact Bicycle Anchor Scene
        card.appendChild(renderBicycleAnchorCard({ compact: true }));

        if (!builder || !slots.length) {
            return;
        }

        if (!Array.isArray(st.builderSelections) || st.builderSelections.length !== slots.length) {
            st.builderSelections = slots.map(() => 0);
        }

        const selectedItems = slots.map((slot, sIdx) => {
            const opts = Array.isArray(slot.options) ? slot.options : [];
            const selIdx = Math.max(0, Math.min(st.builderSelections[sIdx] || 0, Math.max(0, opts.length - 1)));
            const opt = opts[selIdx] || { pl: '', da: '' };
            return { slot, opt, selIdx };
        });

        // Visual Blueprint Diagram (also visible in 1. Sæt-sammen so spotlight / magnet / no-V2 is crystal clear!)
        const bpStage = document.createElement('div');
        bpStage.className = 'plo-svg-stage';
        const sampleTask = {
            tiles: slots.map(sl => ({ role: sl.role }))
        };
        bpStage.innerHTML = renderTrackBlueprintSvg(track.id, sampleTask, supportDa);
        card.appendChild(bpStage);

        // Live assembled Polish sentence + live Danish translation
        const stage = document.createElement('div');
        stage.className = 'plo-builder-stage';

        const stageTitle = supportDa
            ? (builder.titleDa || 'Sæt-sammen lige nu')
            : (builder.titlePl || builder.titleDa || 'Twoje zdanie teraz');

        const pillsHtml = selectedItems.map(({ slot, opt }) => {
            const role = getRoleMeta(opt.role || slot.role);
            const qTip = supportDa
                ? `${slot.qDa || ''}${slot.qPl ? ` · ${slot.qPl}` : ''}`
                : (slot.qPl || slot.qDa || '');
            return `
                <span class="plo-builder-live-pill" title="${escHtml(qTip)}" style="color:${escHtml(role.color)};background:${escHtml(role.bg)};border-color:${escHtml(role.border)};">
                    <span class="plo-tile-dot" style="background:${escHtml(role.color)};"></span>
                    <span>${escHtml(opt.pl || '')}</span>
                </span>
            `;
        }).join('');

        const daPartsHtml = selectedItems.map(({ opt }) => {
            const txt = String(opt.da ?? '').trim();
            if (!txt) return '';
            if (txt.startsWith('(') && txt.endsWith(')')) {
                return `<span style="color:#64748b;font-size:0.84rem;">${escHtml(txt)}</span>`;
            }
            return escHtml(txt);
        }).filter(Boolean).join(' ');

        stage.innerHTML = `
            <div class="plo-builder-stage-label">${escHtml(stageTitle)}</div>
            <div class="plo-builder-live-pills">${pillsHtml}</div>
            ${supportDa && daPartsHtml ? `<div class="plo-builder-live-da"><strong>Dansk:</strong> ${daPartsHtml}</div>` : ''}
        `;
        card.appendChild(stage);

        // Interactive question-slot columns
        const grid = document.createElement('div');
        grid.className = 'plo-builder-grid';

        slots.forEach((slot, sIdx) => {
            const role = getRoleMeta(slot.role);
            const opts = Array.isArray(slot.options) ? slot.options : [];
            const curSel = Math.max(0, Math.min(st.builderSelections[sIdx] || 0, Math.max(0, opts.length - 1)));
            const qHeader = supportDa
                ? `${slot.qDa || ''}${slot.qPl && slot.qPl !== slot.qDa ? ` · ${slot.qPl}` : ''}`
                : (slot.qPl || slot.qDa || '');

            const col = document.createElement('div');
            col.className = 'plo-slot-col';

            const colHead = document.createElement('div');
            colHead.className = 'plo-slot-head';
            colHead.style.color = role.color;
            colHead.style.background = role.bg;
            colHead.style.borderColor = role.border;
            colHead.innerHTML = `<span class="plo-role-dot" style="background:${escHtml(role.color)};"></span><span>${escHtml(qHeader)}</span>`;
            col.appendChild(colHead);

            const optsWrap = document.createElement('div');
            optsWrap.className = 'plo-slot-opts';

            opts.forEach((opt, oIdx) => {
                const isSel = oIdx === curSel;
                const optBtn = document.createElement('button');
                optBtn.type = 'button';
                optBtn.className = `plo-slot-opt ${isSel ? 'is-selected' : ''}`;
                if (isSel) {
                    optBtn.style.background = role.bg;
                    optBtn.style.borderColor = role.border;
                }
                optBtn.innerHTML = `
                    <span class="plo-slot-opt-pl" style="${isSel ? `color:${escHtml(role.color)};` : ''}">${escHtml(opt.pl || '')}</span>
                    ${supportDa && opt.da ? `<span class="plo-slot-opt-da">${escHtml(opt.da)}</span>` : ''}
                `;
                optBtn.onclick = () => {
                    st.builderSelections[sIdx] = oIdx;
                    render();
                };
                optsWrap.appendChild(optBtn);
            });

            col.appendChild(optsWrap);
            grid.appendChild(col);
        });
        card.appendChild(grid);

        // Cognitive note from builder.noteDa / builder.notePl
        const noteHtml = supportDa
            ? (builder.noteDa || builder.notePl || '')
            : (builder.notePl || builder.noteDa || '');
        if (noteHtml) {
            const noteBox = document.createElement('div');
            noteBox.className = 'plo-point-box';
            noteBox.innerHTML = noteHtml;
            card.appendChild(noteBox);
        }

        // Primary CTA button -> switch straight to 2. Puslebane
        const foot = document.createElement('div');
        foot.className = 'plo-builder-foot';
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'plo-btn-primary';
        nextBtn.innerHTML = `<span>${supportDa ? 'Videre til 2. Puslebane' : 'Dalej: 2. Układanka'}</span>${SVG_ARROW}`;
        nextBtn.onclick = () => {
            st.subMode = 'puzzle';
            render();
        };
        foot.appendChild(nextBtn);
        card.appendChild(foot);
    }

    function renderTrackTab(wrap, tabKey) {
        const track = getTrackByTab(tabKey);
        const tIdx = getTrackIdx(tabKey);
        const st = getTrackState(tabKey);

        const card = document.createElement('div');
        card.className = 'plo-card';

        if (!track || !Array.isArray(track.tasks) || !track.tasks.length) {
            card.innerHTML = `<p class="plo-sub">${supportDa ? 'Ingen opgaver fundet for denne bane.' : 'Brak zadań dla tego toru.'}</p>`;
            wrap.appendChild(card);
            return;
        }

        const title = supportDa
            ? (track.titleDa || track.titelDa || getTabLabel(tabKey))
            : (track.titlePl || track.titelPl || track.titleDa || getTabLabel(tabKey));
        const sub = supportDa
            ? (track.subtitleDa || track.undertitelDa || '')
            : (track.subtitlePl || track.undertitelPl || track.subtitleDa || '');
        const why = supportDa
            ? (track.hvorforDa || track.whyDa || '')
            : (track.hvorforPl || track.whyPl || track.hvorforDa || '');

        // Track header + hidden-by-default ? Hvorfor? toggle
        const head = document.createElement('div');
        head.className = 'plo-card-head';

        const headInfo = document.createElement('div');
        headInfo.innerHTML = `
            <div class="plo-badge">${supportDa ? `BANE ${tIdx + 1} AF 6` : `TOR ${tIdx + 1} Z 6`}</div>
            <h2 class="plo-title">${escHtml(title)}</h2>
            ${sub ? `<p class="plo-sub">${escHtml(sub)}</p>` : ''}
        `;
        head.appendChild(headInfo);

        if (why) {
            const whyBtn = document.createElement('button');
            whyBtn.type = 'button';
            whyBtn.className = 'plo-btn-ghost';
            whyBtn.setAttribute('aria-expanded', st.showWhy ? 'true' : 'false');
            whyBtn.innerHTML = `${SVG_HELP}<span>${supportDa ? 'Hvorfor?' : 'Dlaczego?'}</span>`;
            whyBtn.onclick = () => {
                st.showWhy = !st.showWhy;
                render();
            };
            head.appendChild(whyBtn);
        }
        card.appendChild(head);

        if (why && st.showWhy) {
            const whyBox = document.createElement('div');
            whyBox.className = 'plo-why-box';
            whyBox.innerHTML = fmtMd(why);
            card.appendChild(whyBox);
        }

        // Two-step Sub-mode Switcher: 1. Sæt-sammen vs 2. Puslebane
        const hasBuilder = Boolean(POLSK_SYNTAX_BUILDERS && POLSK_SYNTAX_BUILDERS[track.id]);
        if (hasBuilder) {
            const subModeBar = document.createElement('div');
            subModeBar.className = 'plo-submode-bar';
            subModeBar.setAttribute('role', 'tablist');

            const builderBtn = document.createElement('button');
            builderBtn.type = 'button';
            builderBtn.setAttribute('role', 'tab');
            builderBtn.setAttribute('aria-selected', st.subMode === 'builder' ? 'true' : 'false');
            builderBtn.className = `plo-submode-pill ${st.subMode === 'builder' ? 'is-active' : ''}`;
            builderBtn.textContent = supportDa
                ? '1. Sæt-sammen (Stil spørgsmål)'
                : '1. Ułóż z pytaniami';
            builderBtn.onclick = () => {
                st.subMode = 'builder';
                render();
            };

            const puzzleBtn = document.createElement('button');
            puzzleBtn.type = 'button';
            puzzleBtn.setAttribute('role', 'tab');
            puzzleBtn.setAttribute('aria-selected', st.subMode === 'puzzle' ? 'true' : 'false');
            puzzleBtn.className = `plo-submode-pill ${st.subMode === 'puzzle' ? 'is-active' : ''}`;
            puzzleBtn.textContent = supportDa
                ? `2. Puslebane (${track.tasks.length} blandede opgaver)`
                : `2. Układanka (${track.tasks.length} zadań)`;
            puzzleBtn.onclick = () => {
                st.subMode = 'puzzle';
                render();
            };

            subModeBar.appendChild(builderBtn);
            subModeBar.appendChild(puzzleBtn);
            card.appendChild(subModeBar);
        }

        // Trin 1 · Sæt-sammen (Guided Question-Slot Builder)
        if (hasBuilder && st.subMode === 'builder') {
            renderTrackBuilderMode(card, track, st);
            wrap.appendChild(card);
            return;
        }

        // Completion state (Trin 2 · Puslebane)
        if (st.completed) {
            const nextKey = tIdx < 5 ? `bane-${tIdx + 2}` : 'zoom';
            const nextLabel = tIdx < 5
                ? (supportDa ? `Næste: ${getTabLabel(nextKey)}` : `Dalej: ${getTabLabel(nextKey)}`)
                : (supportDa ? 'Næste: 7. Sætningsdele (Zoom)' : 'Dalej: 7. Części zdania (Zoom)');

            const comp = document.createElement('div');
            comp.className = 'plo-complete-card';
            comp.innerHTML = `
                <h3 class="plo-complete-title">${SVG_CHECK}<span>${supportDa ? `Bane ${tIdx + 1} fuldført` : `Tor ${tIdx + 1} ukończony`}</span></h3>
                <p class="plo-complete-text">${supportDa
                    ? `Du har bygget alle ${track.tasks.length} sætninger i "${title}". Mønsteret sidder nu i fingrene.`
                    : `Ułożyłeś wszystkie ${track.tasks.length} zdań w torze „${title}”.`}</p>
            `;

            const actions = document.createElement('div');
            actions.className = 'plo-complete-actions';

            const retryBtn = document.createElement('button');
            retryBtn.type = 'button';
            retryBtn.className = 'plo-btn-ghost';
            retryBtn.innerHTML = `${SVG_ROTATE}<span>${supportDa ? 'Gentag bane' : 'Powtórz tor'}</span>`;
            retryBtn.onclick = () => {
                st.taskIdx = 0;
                st.placed = [];
                st.checked = null;
                st.completed = false;
                render();
            };

            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'plo-btn-primary';
            nextBtn.innerHTML = `<span>${escHtml(nextLabel)}</span>${SVG_ARROW}`;
            nextBtn.onclick = () => {
                activeTab = nextKey;
                render();
            };

            actions.appendChild(retryBtn);
            actions.appendChild(nextBtn);
            comp.appendChild(actions);
            card.appendChild(comp);
            wrap.appendChild(card);
            return;
        }

        const totalTasks = track.tasks.length;
        const safeTaskIdx = Math.max(0, Math.min(st.taskIdx, totalTasks - 1));
        const task = track.tasks[safeTaskIdx];
        const tiles = Array.isArray(task.tiles) ? task.tiles : [];
        const shuffledOrder = deterministicShuffleIndices(
            tiles.length,
            tIdx * 31 + safeTaskIdx * 7 + 3,
            tiles,
            task.acceptedOrders
        );

        // Progress counter + dots
        const progRow = document.createElement('div');
        progRow.className = 'plo-progress-row';
        const dotsHtml = Array.from({ length: totalTasks }, (_, i) => {
            const cls = i < safeTaskIdx ? 'is-done' : (i === safeTaskIdx ? 'is-current' : '');
            return `<span class="plo-dot ${cls}"></span>`;
        }).join('');
        progRow.innerHTML = `
            <div class="plo-progress-dots" aria-hidden="true">${dotsHtml}</div>
            <div class="plo-progress-count">${safeTaskIdx + 1} / ${totalTasks}</div>
        `;
        card.appendChild(progRow);

        // Visual Blueprint Diagram (task-aware + amber error-mirroring when wrong)
        const bpStage = document.createElement('div');
        bpStage.className = 'plo-svg-stage';
        if (st.checked && !st.checked.ok) {
            bpStage.style.borderColor = '#fbbf24';
            bpStage.style.boxShadow = '0 0 0 2px rgba(251, 191, 36, 0.25)';
        }
        bpStage.innerHTML = renderTrackBlueprintSvg(track.id, task, supportDa);
        card.appendChild(bpStage);

        // Cue box
        const cueText = supportDa
            ? (task.cueDa || task.promptDa || task.cuePl || '')
            : (task.cuePl || task.promptPl || task.cueDa || '');
        const cueBox = document.createElement('div');
        cueBox.className = 'plo-cue-box';
        cueBox.innerHTML = `
            <div class="plo-cue-label">${supportDa ? 'Byg denne sætning på polsk' : 'Ułóż to zdanie po polsku'}</div>
            <p class="plo-cue-text">${fmtMd(cueText)}</p>
        `;
        card.appendChild(cueBox);

        // Answer drop zone
        const dzLabel = document.createElement('div');
        dzLabel.className = 'plo-zone-label';
        dzLabel.textContent = supportDa ? 'Din sætning (klik på en brik for at fjerne den)' : 'Twoje zdanie (kliknij kafelek, aby go cofnąć)';
        card.appendChild(dzLabel);

        const dropzone = document.createElement('div');
        dropzone.className = `plo-dropzone ${st.placed.length ? 'has-tiles' : ''} ${st.checked ? (st.checked.ok ? 'is-ok' : 'is-err') : ''}`;

        if (st.placed.length === 0) {
            const ph = document.createElement('span');
            ph.className = 'plo-placeholder';
            ph.textContent = supportDa
                ? 'Klik på farvebrikkerne nedenfor i den rigtige polske rækkefølge...'
                : 'Kliknij kolorowe kafelki poniżej we właściwej kolejności...';
            dropzone.appendChild(ph);
        } else {
            st.placed.forEach((tileIdx, posInPlaced) => {
                const tile = tiles[tileIdx];
                const role = getRoleMeta(getTileRole(tile));
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'plo-tile';
                btn.disabled = Boolean(st.checked && st.checked.ok);
                btn.title = getRoleLabel(role, supportDa);
                btn.style.color = role.color;
                btn.style.background = role.bg;
                btn.style.borderColor = role.border;
                btn.innerHTML = `<span class="plo-tile-dot" style="background:${escHtml(role.color)};"></span><span>${escHtml(getTileText(tile))}</span>`;
                btn.onclick = () => {
                    if (st.checked && st.checked.ok) return;
                    st.placed.splice(posInPlaced, 1);
                    st.checked = null;
                    render();
                };
                dropzone.appendChild(btn);
            });
        }
        card.appendChild(dropzone);

        // Shuffled tile bank
        const bankLabel = document.createElement('div');
        bankLabel.className = 'plo-zone-label';
        bankLabel.textContent = supportDa ? 'Ordbrikker' : 'Kafelki';
        card.appendChild(bankLabel);

        const placedSet = new Set(st.placed);
        const bank = document.createElement('div');
        bank.className = 'plo-bank';

        const remaining = shuffledOrder.filter(idx => !placedSet.has(idx));
        if (remaining.length === 0) {
            const allPlacedNote = document.createElement('span');
            allPlacedNote.className = 'plo-placeholder';
            allPlacedNote.textContent = supportDa ? 'Alle brikker er placeret.' : 'Wszystkie kafelki zostały użyte.';
            bank.appendChild(allPlacedNote);
        } else {
            remaining.forEach(tileIdx => {
                const tile = tiles[tileIdx];
                const role = getRoleMeta(getTileRole(tile));
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'plo-tile';
                btn.disabled = Boolean(st.checked && st.checked.ok);
                btn.title = getRoleLabel(role, supportDa);
                btn.style.color = role.color;
                btn.style.background = role.bg;
                btn.style.borderColor = role.border;
                btn.innerHTML = `<span class="plo-tile-dot" style="background:${escHtml(role.color)};"></span><span>${escHtml(getTileText(tile))}</span>`;
                btn.onclick = () => {
                    if (st.checked && st.checked.ok) return;
                    st.placed.push(tileIdx);
                    st.checked = null;
                    render();
                };
                bank.appendChild(btn);
            });
        }
        card.appendChild(bank);

        // Action row
        const actions = document.createElement('div');
        actions.className = 'plo-actions';

        const leftAct = document.createElement('div');
        leftAct.className = 'plo-actions-left';

        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'plo-btn-ghost';
        clearBtn.disabled = st.placed.length === 0 || Boolean(st.checked && st.checked.ok);
        clearBtn.innerHTML = `${SVG_ROTATE}<span>${supportDa ? 'Ryd' : 'Wyczyść'}</span>`;
        clearBtn.onclick = () => {
            st.placed = [];
            st.checked = null;
            render();
        };
        leftAct.appendChild(clearBtn);

        const rightAct = document.createElement('div');
        rightAct.className = 'plo-actions-right';

        const checkBtn = document.createElement('button');
        checkBtn.type = 'button';
        checkBtn.className = 'plo-btn-primary';
        checkBtn.disabled = st.placed.length !== tiles.length || Boolean(st.checked && st.checked.ok);
        checkBtn.innerHTML = `${SVG_CHECK}<span>${supportDa ? 'Tjek sætning' : 'Sprawdź'}</span>`;
        checkBtn.onclick = () => {
            const placedTexts = st.placed.map(i => getTileText(tiles[i]));
            const ok = matchesAcceptedOrder(placedTexts, task.acceptedOrders);
            st.checked = { ok };
            render();
        };
        rightAct.appendChild(checkBtn);

        actions.appendChild(leftAct);
        actions.appendChild(rightAct);
        card.appendChild(actions);

        // Feedback box + Next button
        if (st.checked) {
            const fb = document.createElement('div');
            fb.className = `plo-feedback ${st.checked.ok ? 'is-ok' : 'is-err'}`;
            const fbText = supportDa
                ? (task.feedbackDa || task.feedbackPl || '')
                : (task.feedbackPl || task.feedbackDa || '');
            const targetSentence = getPrimaryTargetSentence(task);

            fb.innerHTML = `
                <div class="plo-feedback-head">
                    ${st.checked.ok ? SVG_CHECK : ''}
                    <span>${st.checked.ok
                        ? (supportDa ? 'Helt rigtigt!' : 'Świetnie!')
                        : (supportDa ? 'Ikke helt - prøv igen eller se løsningen:' : 'Jeszcze nie całkiem - zobacz wzór:')}</span>
                </div>
                ${fbText ? `<div>${fmtMd(fbText)}</div>` : ''}
                ${!st.checked.ok && targetSentence ? `<div class="plo-target-hint">${supportDa ? 'Målsætning: ' : 'Poprawnie: '}${escHtml(targetSentence)}</div>` : ''}
            `;
            card.appendChild(fb);

            const nextRow = document.createElement('div');
            nextRow.className = 'plo-actions';
            const spacer = document.createElement('div');
            const nextBtns = document.createElement('div');
            nextBtns.className = 'plo-actions-right';

            if (!st.checked.ok) {
                const tryAgainBtn = document.createElement('button');
                tryAgainBtn.type = 'button';
                tryAgainBtn.className = 'plo-btn-ghost';
                tryAgainBtn.innerHTML = `${SVG_ROTATE}<span>${supportDa ? 'Prøv igen' : 'Spróbuj ponownie'}</span>`;
                tryAgainBtn.onclick = () => {
                    st.placed = [];
                    st.checked = null;
                    render();
                };
                nextBtns.appendChild(tryAgainBtn);
            }

            const isLast = safeTaskIdx >= totalTasks - 1;
            const nextTaskBtn = document.createElement('button');
            nextTaskBtn.type = 'button';
            nextTaskBtn.className = 'plo-btn-primary';
            nextTaskBtn.innerHTML = `<span>${isLast
                ? (supportDa ? 'Afslut bane' : 'Zakończ tor')
                : (supportDa ? 'Næste opgave' : 'Następne zadanie')}</span>${SVG_ARROW}`;
            nextTaskBtn.onclick = () => {
                if (isLast) {
                    markDone(tabKey);
                    st.completed = true;
                } else {
                    st.taskIdx = safeTaskIdx + 1;
                    st.placed = [];
                    st.checked = null;
                }
                render();
            };
            nextBtns.appendChild(nextTaskBtn);

            nextRow.appendChild(spacer);
            nextRow.appendChild(nextBtns);
            card.appendChild(nextRow);
        }

        wrap.appendChild(card);
    }

    function renderZoomTab(wrap) {
        const card = document.createElement('div');
        card.className = 'plo-card';

        if (!zoomItems.length) {
            card.innerHTML = `<p class="plo-sub">${supportDa ? 'Ingen zoom-sætninger fundet.' : 'Brak zdań do rozbudowy.'}</p>`;
            wrap.appendChild(card);
            return;
        }

        const safeSentenceIdx = Math.max(0, Math.min(zoomSentenceIdx, zoomItems.length - 1));
        const item = zoomItems[safeSentenceIdx];
        const blocks = getZoomBlocks(item);
        const levels = getZoomLevels(safeSentenceIdx);
        const safeBlockIdx = Math.max(0, Math.min(activeZoomBlockIdx, Math.max(0, blocks.length - 1)));

        const head = document.createElement('div');
        head.className = 'plo-card-head';
        head.innerHTML = `
            <div>
                <div class="plo-badge">${supportDa ? 'BANE 6 · SÆTNINGSDELE' : 'TOR 6 · CZĘŚCI ZDANIA'}</div>
                <h2 class="plo-title">${supportDa ? 'Zoom ind & zoom ud på sætningsled' : 'Przybliżaj i oddalaj części zdania'}</h2>
                <p class="plo-sub">${supportDa
                    ? 'Et sætningsled kan være ét ord eller en hel gruppe. Klik på hver farveblok for at zoome ind i detaljer og se kasus og kongruens følge med.'
                    : 'Część zdania może być jednym słowem lub całą grupą. Kliknij każdy kolorowy blok, aby go rozbudować i zobaczyć odmianę.'}</p>
            </div>
        `;
        card.appendChild(head);

        // Toolbar: 4 sentence selectors + Zoom all out / Zoom all in
        const toolbar = document.createElement('div');
        toolbar.className = 'plo-zoom-toolbar';

        const sentGroup = document.createElement('div');
        sentGroup.className = 'plo-zoom-sentences';
        zoomItems.forEach((z, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `plo-contrast-btn ${idx === safeSentenceIdx ? 'is-active' : ''}`;
            const lbl = supportDa
                ? (z.titleDa || z.titelDa || z.labelDa || `Sætning ${idx + 1}`)
                : (z.titlePl || z.titelPl || z.labelPl || z.titleDa || `Zdanie ${idx + 1}`);
            btn.textContent = lbl;
            btn.onclick = () => {
                zoomSentenceIdx = idx;
                activeZoomBlockIdx = 0;
                render();
            };
            sentGroup.appendChild(btn);
        });

        const quickGroup = document.createElement('div');
        quickGroup.className = 'plo-zoom-quick';

        const outBtn = document.createElement('button');
        outBtn.type = 'button';
        outBtn.className = 'plo-btn-ghost';
        outBtn.innerHTML = `${SVG_ZOOM_OUT}<span>${supportDa ? 'Zoom alt ud (simpel)' : 'Oddal wszystko (prosto)'}</span>`;
        outBtn.onclick = () => {
            zoomLevelsBySentence[safeSentenceIdx] = blocks.map(() => 0);
            render();
        };

        const inBtn = document.createElement('button');
        inBtn.type = 'button';
        inBtn.className = 'plo-btn-ghost';
        inBtn.innerHTML = `${SVG_ZOOM_IN}<span>${supportDa ? 'Zoom alt ind (fuld sætning)' : 'Przybliż wszystko (pełne zdanie)'}</span>`;
        inBtn.onclick = () => {
            zoomLevelsBySentence[safeSentenceIdx] = blocks.map(b => Math.max(0, (b.levels?.length || 1) - 1));
            markDone('zoom');
            render();
        };

        quickGroup.appendChild(outBtn);
        quickGroup.appendChild(inBtn);
        toolbar.appendChild(sentGroup);
        toolbar.appendChild(quickGroup);
        card.appendChild(toolbar);

        // Big clickable color-coded blocks
        const blocksWrap = document.createElement('div');
        blocksWrap.className = 'plo-zoom-blocks';

        blocks.forEach((blk, bIdx) => {
            const role = getRoleMeta(blk.role);
            const blockRoleLabel = supportDa
                ? (blk.labelDa || getRoleLabel(role, true))
                : (blk.labelPl || blk.labelDa || getRoleLabel(role, false));
            const lvlList = Array.isArray(blk.levels) ? blk.levels : [];
            const curLvl = Math.max(0, Math.min(levels[bIdx] || 0, Math.max(0, lvlList.length - 1)));
            const lvlObj = lvlList[curLvl] || { pl: '', da: '' };
            const isSel = bIdx === safeBlockIdx;

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `plo-zoom-block ${isSel ? 'is-selected' : ''}`;
            btn.style.background = role.bg;
            btn.style.borderColor = role.border;
            btn.innerHTML = `
                <div class="plo-zoom-block-top">
                    <span class="plo-zoom-role" style="color:${escHtml(role.color)};">${escHtml(blockRoleLabel)}</span>
                    <span class="plo-zoom-lvl">${curLvl + 1}/${Math.max(1, lvlList.length)}</span>
                </div>
                <div class="plo-zoom-text">${escHtml(lvlObj.pl || '')}</div>
                <div class="plo-zoom-hint">${supportDa ? 'Klik for at zoome' : 'Kliknij, aby zmienić'}</div>
            `;
            btn.onclick = () => {
                const nextLvl = lvlList.length > 0 ? (curLvl + 1) % lvlList.length : 0;
                levels[bIdx] = nextLvl;
                activeZoomBlockIdx = bIdx;
                markDone('zoom');
                render();
            };
            blocksWrap.appendChild(btn);
        });
        card.appendChild(blocksWrap);

        // Live inspector strip below
        const activeBlock = blocks[safeBlockIdx];
        const activeRole = getRoleMeta(activeBlock?.role);
        const activeBlockLabel = supportDa
            ? (activeBlock?.labelDa || getRoleLabel(activeRole, true))
            : (activeBlock?.labelPl || activeBlock?.labelDa || getRoleLabel(activeRole, false));
        const activeLvlList = Array.isArray(activeBlock?.levels) ? activeBlock.levels : [];
        const activeLvlIdx = Math.max(0, Math.min(levels[safeBlockIdx] || 0, Math.max(0, activeLvlList.length - 1)));
        const activeLvlObj = activeLvlList[activeLvlIdx] || {};

        const assembledHtml = blocks.map((blk, bIdx) => {
            const r = getRoleMeta(blk.role);
            const lList = Array.isArray(blk.levels) ? blk.levels : [];
            const lIdx = Math.max(0, Math.min(levels[bIdx] || 0, Math.max(0, lList.length - 1)));
            const text = lList[lIdx]?.pl || '';
            const isSel = bIdx === safeBlockIdx;
            return `<span class="plo-insp-chunk" style="${isSel ? `background:${escHtml(r.bg)};color:${escHtml(r.color)};outline:1px solid ${escHtml(r.border)};` : ''}">${escHtml(text)}</span>`;
        }).join(' ');

        const blockDa = activeLvlObj.da || '';
        const noteText = supportDa
            ? (activeLvlObj.noteDa || activeBlock?.noteDa || activeLvlObj.notePl || activeBlock?.notePl || '')
            : (activeLvlObj.notePl || activeBlock?.notePl || activeLvlObj.noteDa || activeBlock?.noteDa || '');

        const inspector = document.createElement('div');
        inspector.className = 'plo-inspector';
        inspector.innerHTML = `
            <div class="plo-insp-label">${supportDa ? 'Samlet polsk sætning lige nu' : 'Całe polskie zdanie teraz'}</div>
            <div class="plo-insp-sentence">${assembledHtml}.</div>
            <div class="plo-insp-detail">
                <div class="plo-insp-cell">
                    <span class="plo-insp-cell-tag">${escHtml(activeBlockLabel)} · ${supportDa ? `Trin ${activeLvlIdx + 1}/${Math.max(1, activeLvlList.length)}` : `Poziom ${activeLvlIdx + 1}/${Math.max(1, activeLvlList.length)}`}</span>
                    <strong>${escHtml(activeLvlObj.pl || '')}</strong>
                    ${supportDa && blockDa ? `<div style="color:#94a3b8;margin-top:0.2rem;">${escHtml(blockDa)}</div>` : ''}
                </div>
                <div class="plo-insp-cell">
                    <span class="plo-insp-cell-tag">${supportDa ? 'Kasus & kongruens' : 'Przypadek i zgoda'}</span>
                    <div>${noteText ? fmtMd(noteText) : (supportDa ? 'Klik på blokken for at udvide leddet.' : 'Kliknij blok, aby rozbudować grupę.')}</div>
                </div>
            </div>
        `;
        card.appendChild(inspector);

        wrap.appendChild(card);
    }

    render();
}
