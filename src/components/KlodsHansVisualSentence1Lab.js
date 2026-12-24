/**
 * KlodsHansVisualSentence1Lab.js
 *
 * Visuel klik-ramme til Sætning 1 i H.C. Andersens "Klods-Hans" (Scene 1: På bondegården):
 * »Ude på landet var der en gammel gård, og i den var der en gammel far, som havde tre sønner, der var så kloge.«
 *
 * Design:
 * - Hybrid-princip: Konkrete indholdsord vises med separate eventyr-billeder;
 *   tid, reference, relation og grad får et ordløst diagram-lag oven på billedet.
 * - Ingen emojis, ingen oplæsning, ingen meta-forklaringer, ingen bund-opgaver.
 * - Kun stramme monokrome SVG-ikoner og rene kontrast-billeder.
 */

import { GRANTRAEET_VISUAL_NODES } from './GrantraeetVisualLab.js';
import { SMOK_WAWELSKI_VISUAL_NODES } from './SmokWawelskiVisualLab.js';
import { BAZYLISZEK_VISUAL_NODES } from './BazyliszekVisualLab.js';
import { LECH_CZECH_RUS_VISUAL_NODES } from './LechCzechRusVisualLab.js';

// ============================================================================
// MONOKROME SVG-IKONER (Stram, redaktionel stil — nul emojis)
// ============================================================================
const ICON_EYE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
const ICON_CLOSE = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
const ICON_NOT_EQUAL = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="5" y1="9" x2="19" y2="9"/><line x1="5" y1="15" x2="19" y2="15"/><line x1="17" y1="4" x2="7" y2="20"/></svg>`;
const ICON_DOT_SOLID = `<svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><circle cx="6" cy="6" r="5"/></svg>`;
const ICON_DOT_RING = `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="6" cy="6" r="4.5"/></svg>`;
const ICON_REF_LOOP = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`;
const ICON_CLOCK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 8.5 14"/></svg>`;
const ICON_LINK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="12" r="3"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="12" r="2.5"/><circle cx="19" cy="18" r="2.5"/><line x1="8" y1="11" x2="16.5" y2="6.5"/><line x1="8" y1="12" x2="16.5" y2="12"/><line x1="8" y1="13" x2="16.5" y2="17.5"/></svg>`;
const ICON_BARS = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="20" x2="6" y2="14"/><line x1="12" y1="20" x2="12" y2="9"/><line x1="18" y1="20" x2="18" y2="4"/></svg>`;
const ICON_HOME = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>`;
const ICON_LANDSCAPE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18c4-5 7-5 11-1 2.5-2.5 4.5-2.5 7 1"/><circle cx="17.5" cy="7.5" r="2.5"/></svg>`;
const ICON_PERSON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/></svg>`;
const ICON_CROWN = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18h18l-2-10-4.5 4L12 5l-2.5 7L5 8l-2 10Z"/></svg>`;
const ICON_SPEECH = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/></svg>`;
const ICON_CALENDAR = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/></svg>`;
const ICON_SEARCH = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>`;
const ICON_TROPHY = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v6a5 5 0 0 1-10 0V4Z"/></svg>`;

// ============================================================================
// VISUELLE KORT FOR DEL 1 (A1 & A2) — @andersen 6 principper
// 1-spalte, ingen vs.-kort, ingen parenteser, korte danske mærkater direkte på billede/diagram,
// ingen bevægelsespile ved sted/ro, rødt kryds (✕) ved negation.
// ============================================================================
function khLabelBand(text, accent = '#7ec4ce', bg = 'rgba(43, 110, 120, 0.28)') {
    return `
        <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
            <rect x="0" y="106" width="240" height="44" fill="rgba(6, 15, 28, 0.86)"/>
            <rect x="18" y="115" width="204" height="26" rx="7" fill="${bg}" stroke="${accent}" stroke-width="1.4"/>
            <text x="120" y="132" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">${text}</text>
        </svg>
    `;
}

function khNegationImageOverlay(text) {
    return `
        <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
            <line x1="62" y1="16" x2="178" y2="96" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
            <line x1="178" y1="16" x2="62" y2="96" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
            <rect x="0" y="106" width="240" height="44" fill="rgba(6, 15, 28, 0.88)"/>
            <rect x="22" y="115" width="196" height="26" rx="7" fill="rgba(239, 68, 68, 0.22)" stroke="#f87171" stroke-width="1.5"/>
            <text x="120" y="132" text-anchor="middle" fill="#fecaca" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">${text}</text>
        </svg>
    `;
}

function khMotionOverlay(text, accent = '#7ec4ce') {
    return `
        <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
            <rect x="0" y="106" width="240" height="44" fill="rgba(6, 15, 28, 0.86)"/>
            <line x1="16" y1="128" x2="46" y2="128" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
            <polygon points="43,122 55,128 43,134" fill="${accent}"/>
            <rect x="62" y="115" width="164" height="26" rx="7" fill="rgba(43, 110, 120, 0.26)" stroke="${accent}" stroke-width="1.4"/>
            <text x="144" y="132" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">${text}</text>
        </svg>
    `;
}

export const SENTENCE_1_VISUAL_NODES = [
    {
        id: 'ude_paa_landet',
        icon: ICON_LANDSCAPE,
        chipLabel: 'Ude på landet',
        matchTokens: ['ude', 'på', 'landet', 'land'],
        leftTitle: 'Ude på landet',
        leftImg: 'assets/klods_hans_s1/ude_landet.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.86)"/>
                <rect x="14" y="112" width="54" height="28" rx="5" fill="rgba(148,163,184,0.16)" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
                <text x="41" y="130" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">i byen</text>
                <rect x="82" y="112" width="144" height="28" rx="6" fill="rgba(34, 197, 94, 0.22)" stroke="#4ade80" stroke-width="1.4"/>
                <text x="154" y="130" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">ude på landet</text>
            </svg>
        `,
        vrimmelSpot: { x: 22, y: 26, radius: 14, label: 'Ude på landet' }
    },
    {
        id: 'var_der',
        icon: ICON_CLOCK,
        chipLabel: 'var der',
        matchTokens: ['var', 'der', 'være'],
        leftTitle: 'var der',
        leftImg: 'assets/klods_hans_s1/var_der_dengang.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.88)"/>
                <text x="72" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">var der · før</text>
                <text x="206" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800">nu</text>
                <line x1="206" y1="118" x2="206" y2="140" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                <line x1="200" y1="129" x2="86" y2="129" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                <polygon points="90,123 76,129 90,135" fill="#fde047"/>
                <circle cx="68" cy="129" r="6" fill="#fde047" stroke="#0b1326" stroke-width="1.5"/>
            </svg>
        `,
        vrimmelSpot: { x: 20, y: 32, radius: 14, label: 'var der' }
    },
    {
        id: 'kh_a1_her_bor',
        icon: ICON_HOME,
        chipLabel: 'Her bor',
        matchTokens: ['her', 'bor', 'bo'],
        leftTitle: 'Her bor',
        leftImg: 'assets/klods_hans_s1/en_gaard.jpg',
        hybridOverlaySvg: khLabelBand('her bor · nu', '#4ade80', 'rgba(34, 197, 94, 0.22)'),
        vrimmelSpot: { x: 20, y: 32, radius: 14, label: 'Her bor' }
    },
    {
        id: 'gammel_gaard',
        icon: ICON_HOME,
        chipLabel: 'en gammel gård',
        matchTokens: ['gammel_1'],
        leftTitle: 'en gammel gård',
        leftImg: 'assets/klods_hans_s1/gammel_gaard.jpg',
        hybridOverlaySvg: khLabelBand('en gammel gård', '#fcd34d', 'rgba(245, 158, 11, 0.22)'),
        vrimmelSpot: { x: 20, y: 32, radius: 14, label: 'Gammel gård' }
    },
    {
        id: 'gaard',
        icon: ICON_HOME,
        chipLabel: 'en gård',
        matchTokens: ['gård', 'en_1'],
        leftTitle: 'en gård',
        leftImg: 'assets/klods_hans_s1/en_gaard.jpg',
        hybridOverlaySvg: khLabelBand('en gård', '#4ade80', 'rgba(34, 197, 94, 0.22)'),
        vrimmelSpot: { x: 20, y: 32, radius: 14, label: 'En gård' }
    },
    {
        id: 'i_den',
        icon: ICON_REF_LOOP,
        chipLabel: 'i den',
        matchTokens: ['i', 'den'],
        leftTitle: 'i den',
        leftImg: 'assets/klods_hans_s1/i_den.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.86)"/>
                <rect x="20" y="112" width="84" height="28" rx="6" fill="rgba(56, 189, 248, 0.2)" stroke="#38bdf8" stroke-width="1.6"/>
                <text x="62" y="130" text-anchor="middle" fill="#e0f2fe" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">en gård</text>
                <text x="120" y="131" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="900">=</text>
                <rect x="136" y="112" width="84" height="28" rx="6" fill="rgba(244, 114, 182, 0.22)" stroke="#f472b6" stroke-width="1.6"/>
                <text x="178" y="130" text-anchor="middle" fill="#fce7f3" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">i den</text>
            </svg>
        `,
        vrimmelSpot: { x: 20, y: 32, radius: 15, label: 'den = gården' }
    },
    {
        id: 'gammel_far',
        icon: ICON_PERSON,
        chipLabel: 'en gammel far',
        matchTokens: ['gammel_2'],
        leftTitle: 'en gammel far',
        leftImg: 'assets/klods_hans_s1/gammel_far.jpg',
        hybridOverlaySvg: khLabelBand('faren · en gammel far', '#fcd34d', 'rgba(245, 158, 11, 0.22)'),
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Gammel far' }
    },
    {
        id: 'far_havde_soenner',
        icon: ICON_LINK,
        chipLabel: 'far og tre sønner',
        matchTokens: ['far', 'som', 'havde', 'have', 'tre', 'sønner', 'søn'],
        leftTitle: 'far og tre sønner',
        leftImg: 'assets/klods_hans_s1/far_tre_soenner.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.86)"/>
                <rect x="14" y="113" width="54" height="26" rx="6" fill="rgba(56, 189, 248, 0.22)" stroke="#38bdf8" stroke-width="1.4"/>
                <text x="41" y="130" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">en far</text>
                <circle cx="88" cy="126" r="5" fill="#4ade80"/>
                <circle cx="102" cy="126" r="5" fill="#4ade80"/>
                <circle cx="116" cy="126" r="5" fill="#4ade80"/>
                <rect x="130" y="113" width="96" height="26" rx="6" fill="rgba(34, 197, 94, 0.22)" stroke="#4ade80" stroke-width="1.4"/>
                <text x="178" y="130" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">tre sønner</text>
            </svg>
        `,
        vrimmelSpot: {
            x: 88,
            y: 58,
            radius: 12,
            label: 'Far',
            multiTargets: [
                { x: 38, y: 44, label: '1. søn' },
                { x: 46, y: 44, label: '2. søn' },
                { x: 62, y: 54, label: '3. søn' }
            ]
        }
    },
    {
        id: 'der_var_saa_kloge',
        icon: ICON_BARS,
        chipLabel: 'så kloge',
        matchTokens: ['der_rel', 'så', 'kloge', 'klog'],
        leftTitle: 'så kloge',
        leftImg: 'assets/klods_hans_s1/saa_kloge.jpg',
        hybridOverlaySvg: khLabelBand('så kloge', '#fcd34d', 'rgba(245, 158, 11, 0.22)'),
        vrimmelSpot: {
            x: 38,
            y: 38,
            radius: 13,
            label: 'Så kloge',
            multiTargets: [
                { x: 52, y: 40, label: '2. søn' },
                { x: 70, y: 55, label: '3. søn' }
            ]
        }
    },
    {
        id: 'kh_a1_ikke_klog',
        icon: ICON_BARS,
        chipLabel: 'ikke så klog',
        matchTokens: ['ikke'],
        leftTitle: 'ikke så klog',
        leftImg: 'assets/klods_hans_s1/saa_kloge.jpg',
        hybridOverlaySvg: khNegationImageOverlay('ikke så klog'),
        vrimmelSpot: { x: 62, y: 52, radius: 13, label: 'Ikke så klog' }
    },
    {
        id: 'storebror',
        icon: ICON_LINK,
        chipLabel: 'storebror',
        matchTokens: ['storebror', 'storebroren'],
        leftTitle: 'storebror',
        leftDiagramType: 'family_top',
        diagramLabel: 'storebror · ældst',
        vrimmelSpot: { x: 38, y: 46, radius: 13, label: 'Storebror' }
    },
    {
        id: 'mellembror',
        icon: ICON_LINK,
        chipLabel: 'mellembror',
        matchTokens: ['mellembror', 'mellembroren'],
        leftTitle: 'mellembror',
        leftDiagramType: 'family_middle',
        diagramLabel: 'mellembror · i midten',
        vrimmelSpot: { x: 52, y: 46, radius: 13, label: 'Mellembror' }
    },
    {
        id: 'en_dag',
        icon: ICON_CALENDAR,
        chipLabel: 'En dag',
        matchTokens: ['dag', 'en dag'],
        leftTitle: 'En dag',
        leftDiagramType: 's2_one_day',
        diagramLabel: 'én dag ud af mange'
    },
    {
        id: 'fortalte_dem',
        icon: ICON_SPEECH,
        chipLabel: 'fortalte dem',
        matchTokens: ['fortalte', 'fortælle', 'siger', 'dem'],
        leftTitle: 'fortalte dem',
        leftImg: 'assets/klods_hans_s1/far_tre_soenner.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.86)"/>
                <text x="48" y="130" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">siger</text>
                <path d="M 80 118 Q 90 126 80 134" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M 88 113 Q 102 126 88 139" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
                <circle cx="122" cy="126" r="4" fill="#4ade80"/>
                <circle cx="136" cy="126" r="4" fill="#4ade80"/>
                <circle cx="150" cy="126" r="4" fill="#4ade80"/>
                <text x="194" y="130" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">lytter</text>
            </svg>
        `,
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Far fortæller' }
    },
    {
        id: 'kongen',
        icon: ICON_CROWN,
        chipLabel: 'Kongen',
        matchTokens: ['kongen', 'konge'],
        leftTitle: 'Kongen',
        leftImg: 'assets/klods_hans_s1/kongen.jpg',
        hybridOverlaySvg: khLabelBand('Kongen', '#fde047', 'rgba(234, 179, 8, 0.22)')
    },
    {
        id: 'har_sagt',
        icon: ICON_CLOCK,
        chipLabel: 'har sagt',
        matchTokens: ['har sagt', 'sagt'],
        leftTitle: 'har sagt',
        leftDiagramType: 's2_har_sagt',
        diagramLabel: 'har sagt · gælder nu'
    },
    {
        id: 'hans_datter',
        icon: ICON_REF_LOOP,
        chipLabel: 'prinsessen',
        matchTokens: ['hans', 'datter', 'prinsessen', 'prinsesse'],
        leftTitle: 'Prinsessen',
        leftImg: 'assets/klods_hans_s1/prinsessen.jpg',
        hybridOverlaySvg: khLabelBand('Prinsessen · kongens datter', '#f472b6', 'rgba(244, 114, 182, 0.22)')
    },
    {
        id: 'skal_finde_mand',
        icon: ICON_SEARCH,
        chipLabel: 'skal finde en mand',
        matchTokens: ['skal', 'skulle', 'skal finde', 'finde', 'mand'],
        leftTitle: 'skal finde en mand',
        leftDiagramType: 's2_finde_mand',
        diagramLabel: 'finde en mand →'
    },
    {
        id: 'taler_bedst',
        icon: ICON_BARS,
        chipLabel: 'taler bedst',
        matchTokens: ['taler', 'bedst', 'godt'],
        leftTitle: 'taler bedst',
        leftDiagramType: 's2_taler_bedst',
        diagramLabel: 'godt → bedre → bedst'
    },
    {
        id: 'vinder_hende',
        icon: ICON_TROPHY,
        chipLabel: 'vinder hende',
        matchTokens: ['vinder', 'vinde', 'hende', 'hun'],
        leftTitle: 'vinder hende',
        leftImg: 'assets/klods_hans_s1/prinsessen.jpg',
        hybridOverlaySvg: khLabelBand('vinder hende', '#fde047', 'rgba(234, 179, 8, 0.22)')
    },
    {
        id: 'tager_til_slottet',
        icon: ICON_CROWN,
        chipLabel: 'tager til slottet',
        matchTokens: ['tager', 'tage', 'slottet', 'slot'],
        leftTitle: 'tager til slottet',
        leftImg: 'assets/klods_hans_s1/et_slot.jpg',
        hybridOverlaySvg: khMotionOverlay('tager til slottet', '#fde047'),
        vrimmelSpot: { x: 59, y: 28, radius: 13, label: 'Slottet' }
    },
    {
        id: 'sagde_stolt',
        icon: ICON_SPEECH,
        chipLabel: 'sagde stolt',
        matchTokens: ['sagde', 'stolt'],
        leftTitle: 'sagde stolt',
        leftDiagramType: 's3_stolt',
        diagramLabel: 'sagde stolt',
        vrimmelSpot: { x: 38, y: 46, radius: 13, label: 'Storebror' }
    },
    {
        id: 'kan_tale',
        icon: ICON_SPEECH,
        chipLabel: 'kan tale',
        matchTokens: ['kan tale', 'tale', 'kan', 'kunne'],
        leftTitle: 'kan tale',
        leftDiagramType: 's3_kan_tale',
        diagramLabel: 'kan tale godt',
        vrimmelSpot: { x: 38, y: 46, radius: 13, label: 'Storebror taler' }
    },
    {
        id: 'kh_a1_kan_ikke_tale',
        icon: ICON_SPEECH,
        chipLabel: 'kan ikke tale',
        matchTokens: ['kan ikke tale'],
        leftTitle: 'kan ikke tale',
        leftDiagramType: 's3_kan_tale',
        diagramLabel: 'kan ikke tale',
        diagramNegated: true,
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Kan ikke tale' }
    },
    {
        id: 'kh_a1_mange_flere',
        icon: ICON_BARS,
        chipLabel: 'mange · flere · flest',
        matchTokens: ['mange', 'flere', 'flest', 'ord'],
        leftTitle: 'mange · flere · flest',
        leftDiagramType: 's3_kompliceret',
        diagramLabel: 'mange → flere → flest'
    },
    {
        id: 'store_komplicerede',
        icon: ICON_BARS,
        chipLabel: 'store og komplicerede',
        matchTokens: ['store', 'komplicerede', 'kompliceret', 'ting'],
        leftTitle: 'store og komplicerede',
        leftDiagramType: 's3_kompliceret',
        diagramLabel: 'store og komplicerede ting'
    },
    {
        id: 'meget_klog',
        icon: ICON_BARS,
        chipLabel: 'meget klog',
        matchTokens: ['meget', 'klog'],
        leftTitle: 'meget klog',
        leftImg: 'assets/klods_hans_s1/saa_kloge.jpg',
        hybridOverlaySvg: khLabelBand('meget klog', '#fcd34d', 'rgba(245, 158, 11, 0.22)'),
        vrimmelSpot: { x: 38, y: 38, radius: 13, label: 'Meget klog' }
    },
    {
        id: 'traadte_frem',
        icon: ICON_PERSON,
        chipLabel: 'trådte frem',
        matchTokens: ['trådte', 'træde', 'frem'],
        leftTitle: 'trådte frem',
        leftDiagramType: 's4_frem',
        diagramLabel: 'trådte frem →',
        vrimmelSpot: { x: 46, y: 44, radius: 13, label: 'Mellembror' }
    },
    {
        id: 'glad_smilede',
        icon: ICON_PERSON,
        chipLabel: 'glad',
        matchTokens: ['smilede', 'smile', 'glad'],
        leftTitle: 'glad',
        leftDiagramType: 's4_glad',
        diagramLabel: 'glad · smiler',
        vrimmelSpot: { x: 46, y: 44, radius: 13, label: 'Glad' }
    },
    {
        id: 'vil_ogsaa_gaa',
        icon: ICON_LINK,
        chipLabel: 'vil også med',
        matchTokens: ['vil', 'ville', 'også', 'ogsaa', 'gå'],
        leftTitle: 'vil også med',
        leftDiagramType: 's4_ogsaa',
        diagramLabel: 'vil også med · +1',
        vrimmelSpot: { x: 46, y: 44, radius: 13, label: 'Vil også med' }
    },
    {
        id: 'mange_sange',
        icon: ICON_BARS,
        chipLabel: 'sange · synger',
        matchTokens: ['kender', 'kende', 'sange', 'sang', 'synge', 'synger'],
        leftTitle: 'synger sange',
        leftImg: 'assets/klods_hans_s1/synger_sange.jpg',
        hybridOverlaySvg: khLabelBand('sange · synger', '#38bdf8', 'rgba(56, 189, 248, 0.22)'),
        vrimmelSpot: { x: 46, y: 44, radius: 13, label: 'Synger' }
    },
    {
        id: 'altid',
        icon: ICON_CALENDAR,
        chipLabel: 'altid',
        matchTokens: ['altid'],
        leftTitle: 'altid',
        leftDiagramType: 's2_all_days',
        diagramLabel: 'altid · hver dag'
    },
    {
        id: 'god_til',
        icon: ICON_TROPHY,
        chipLabel: 'god til at synge',
        matchTokens: ['god'],
        leftTitle: 'god til at synge',
        leftDiagramType: 's4_god_til',
        diagramLabel: 'god til at synge'
    },
    {
        id: 'raabte',
        icon: ICON_SPEECH,
        chipLabel: 'råber',
        matchTokens: ['råbte', 'råber', 'råbe'],
        leftTitle: 'råber',
        leftDiagramType: 's5_raabte',
        diagramLabel: 'råber højt',
        vrimmelSpot: { x: 68, y: 48, radius: 13, label: 'Klods-Hans råber' }
    },
    {
        id: 'klods_hans_yngst',
        icon: ICON_PERSON,
        chipLabel: 'Klods-Hans',
        matchTokens: ['klods-hans'],
        leftTitle: 'Klods-Hans',
        leftImg: 'assets/klods_hans_s1/klodset.jpg',
        hybridOverlaySvg: khLabelBand('Klods-Hans', '#7ec4ce', 'rgba(43, 110, 120, 0.28)'),
        vrimmelSpot: { x: 62, y: 52, radius: 13, label: 'Klods-Hans' }
    },
    {
        id: 'hest_vs_ged',
        icon: ICON_REF_LOOP,
        chipLabel: 'ingen hest',
        matchTokens: ['ingen', 'hest', 'får'],
        leftTitle: 'ingen hest',
        leftImg: 'assets/klods_hans_s1/hest.jpg',
        hybridOverlaySvg: khNegationImageOverlay('ingen hest'),
        vrimmelSpot: { x: 24, y: 58, radius: 14, label: 'Ingen hest' }
    },
    {
        id: 'kh_a1_maa_faa',
        icon: ICON_SPEECH,
        chipLabel: 'må jeg få',
        matchTokens: ['må', 'få', 'spørger', 'spørge'],
        leftTitle: 'må jeg få',
        leftDiagramType: 's6_tilladelse',
        diagramLabel: 'spørger: må jeg få?',
        vrimmelSpot: { x: 62, y: 52, radius: 13, label: 'Må jeg få?' }
    },
    {
        id: 'rystede_paa_hovedet',
        icon: ICON_PERSON,
        chipLabel: 'rystede på hovedet',
        matchTokens: ['rystede', 'ryste', 'hovedet', 'hoved', 'nej'],
        leftTitle: 'nej',
        leftDiagramType: 's6_ryste_hoved',
        diagramLabel: 'nej · rystede på hovedet',
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Faren siger nej' }
    },
    {
        id: 'svarede',
        icon: ICON_SPEECH,
        chipLabel: 'svarer',
        matchTokens: ['svarede', 'svarer', 'svare'],
        leftTitle: 'svarer',
        leftDiagramType: 's6_svarede',
        diagramLabel: 'svarer retur',
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Faren svarer' }
    },
    {
        id: 'tredje_bror',
        icon: ICON_LINK,
        chipLabel: 'den tredje bror',
        matchTokens: ['tredje', 'bror', 'brødre', 'brødrene'],
        leftTitle: 'den tredje bror',
        leftDiagramType: 'family_bottom',
        diagramLabel: 'den tredje bror · yngst',
        vrimmelSpot: { x: 68, y: 48, radius: 13, label: 'Tredje bror' }
    },
    {
        id: 'ingen_regnede_med',
        icon: ICON_PERSON,
        chipLabel: 'ingen regnede ham med',
        matchTokens: ['regnede', 'regne'],
        leftTitle: 'ingen regnede ham med',
        leftDiagramType: 's7_udenfor',
        diagramLabel: 'ikke regnet med',
        vrimmelSpot: { x: 68, y: 48, radius: 13, label: 'Ikke regnet med' }
    },
    {
        id: 'lo_hoejt',
        icon: ICON_SPEECH,
        chipLabel: 'griner af ham',
        matchTokens: ['lo', 'le', 'højt', 'griner', 'grine'],
        leftTitle: 'griner højt',
        leftDiagramType: 's7_lo',
        diagramLabel: 'griner højt',
        vrimmelSpot: { x: 42, y: 45, radius: 14, label: 'Brødrene griner' }
    },
    {
        id: 'red_af_sted',
        icon: ICON_LANDSCAPE,
        chipLabel: 'rider på fine heste',
        matchTokens: ['red', 'rider', 'ride', 'af sted', 'fine', 'fin', 'heste', 'væk', 'giv', 'give'],
        leftTitle: 'rider på fine heste',
        leftImg: 'assets/klods_hans_s1/hest.jpg',
        hybridOverlaySvg: khMotionOverlay('rider på fine heste', '#4ade80'),
        vrimmelSpot: { x: 44, y: 52, radius: 14, label: 'Fine heste' }
    },
    {
        id: 'blive_gift',
        icon: ICON_TROPHY,
        chipLabel: 'giftes',
        matchTokens: ['lyst', 'blive gift', 'gift', 'giftes'],
        leftTitle: 'blive gift',
        leftDiagramType: 's2_finde_mand',
        diagramLabel: 'blive gift · et par'
    },
    {
        id: 'tager_alligevel',
        icon: ICON_BARS,
        chipLabel: 'alligevel',
        matchTokens: ['hvis', 'alligevel'],
        leftTitle: 'alligevel',
        leftDiagramType: 's5_proever',
        diagramLabel: 'alligevel · trods nej',
        vrimmelSpot: { x: 62, y: 52, radius: 13, label: 'Klods-Hans' }
    },
    {
        id: 'kan_baere',
        icon: ICON_PERSON,
        chipLabel: 'en ged',
        matchTokens: ['ged', 'geden', 'den her'],
        leftTitle: 'en ged',
        leftImg: 'assets/klods_hans_s1/ged.jpg',
        hybridOverlaySvg: khLabelBand('en ged · min ged', '#4ade80', 'rgba(34, 197, 94, 0.22)'),
        vrimmelSpot: { x: 72, y: 66, radius: 14, label: 'Geden' }
    },
    {
        id: 'min_egen',
        icon: ICON_LINK,
        chipLabel: 'min egen',
        matchTokens: ['egen', 'min'],
        leftTitle: 'min egen',
        leftDiagramType: 's8_egen',
        diagramLabel: 'min egen',
        vrimmelSpot: { x: 72, y: 66, radius: 14, label: 'Min egen ged' }
    },
    {
        id: 'baere_mig',
        icon: ICON_BARS,
        chipLabel: 'kan bære mig',
        matchTokens: ['bære'],
        leftTitle: 'kan bære mig',
        leftDiagramType: 's8_baere',
        diagramLabel: 'kan bære mig',
        vrimmelSpot: { x: 72, y: 64, radius: 14, label: 'Bærer ham' }
    },
    {
        id: 'sprang_op',
        icon: ICON_TROPHY,
        chipLabel: 'hopper op på geden',
        matchTokens: ['sprang', 'springe', 'hopper', 'hoppe', 'op'],
        leftTitle: 'hopper op på geden',
        leftDiagramType: 's8_sprang',
        diagramLabel: 'hopper op på geden →',
        vrimmelSpot: { x: 68, y: 50, radius: 14, label: 'Hopper op!' }
    },
    {
        id: 'her_kommer_jeg',
        icon: ICON_LANDSCAPE,
        chipLabel: 'Her kommer jeg!',
        matchTokens: ['kommer', 'komme'],
        leftTitle: 'Her kommer jeg!',
        leftDiagramType: 's8_kommer',
        diagramLabel: 'Her kommer jeg! →',
        vrimmelSpot: { x: 68, y: 48, radius: 14, label: 'Her kommer jeg!' }
    },
    {
        id: 'red_ud_ad_vejen',
        icon: ICON_LANDSCAPE,
        chipLabel: 'ud ad vejen',
        matchTokens: ['vejen', 'vej'],
        leftTitle: 'red ud ad vejen',
        leftImg: 'assets/klods_hans_s1/klods_hans.jpg',
        hybridOverlaySvg: khMotionOverlay('ud ad vejen', '#fde047'),
        vrimmelSpot: { x: 70, y: 58, radius: 15, label: 'Ud ad vejen' }
    }
];

export function findSentence2NodeByToken(token) {
    if (!token) return null;
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();

    if (rawText === 'gamle' || rawText === 'far' || rawText === 'faren' || rawKey === 'gammel' || rawKey === 'far') {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'gammel_far') || null;
    }

    const s2Ids = ['en_dag', 'fortalte_dem', 'kongen', 'har_sagt', 'hans_datter', 'skal_finde_mand', 'taler_bedst', 'vinder_hende'];
    for (const id of s2Ids) {
        const node = SENTENCE_1_VISUAL_NODES.find(n => n.id === id);
        if (node && (node.matchTokens.includes(rawText) || node.matchTokens.includes(rawKey))) {
            return node;
        }
    }
    return null;
}

export function findDel1VisualNodeByToken(lineIndex, token, level = 'a2') {
    if (!token) return null;
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();

    // A1 Del 1 (9 prosa-linjer: 0..8) — 100 % synk med den faktiske A1-tekst, ingen støj-enkeltord
    if (level === 'a1') {
        const a1LineMap = {
            0: ['gammel_gaard', 'ude_paa_landet', 'kh_a1_her_bor', 'far_havde_soenner'],
            1: ['en_dag', 'fortalte_dem', 'gammel_far', 'hans_datter', 'skal_finde_mand', 'taler_bedst'],
            2: ['tager_til_slottet', 'storebror', 'kh_a1_mange_flere', 'kan_tale', 'meget_klog'],
            3: ['mellembror', 'vil_ogsaa_gaa', 'tager_til_slottet', 'mange_sange', 'taler_bedst'],
            4: ['tredje_bror', 'kh_a1_ikke_klog', 'glad_smilede', 'klods_hans_yngst'],
            5: ['vil_ogsaa_gaa', 'raabte', 'klods_hans_yngst', 'lo_hoejt', 'red_af_sted'],
            6: ['klods_hans_yngst', 'kan_baere', 'glad_smilede', 'kh_a1_maa_faa', 'gammel_far', 'blive_gift'],
            7: ['rystede_paa_hovedet', 'svarede', 'gammel_far', 'hest_vs_ged', 'kh_a1_kan_ikke_tale'],
            8: ['kan_baere', 'klods_hans_yngst', 'baere_mig', 'sprang_op', 'mange_sange', 'her_kommer_jeg', 'raabte']
        };
        if (lineIndex === 0 && (rawText === 'gammel' || rawText === 'gård' || rawKey === 'gård' || rawKey === 'gammel')) {
            return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'gammel_gaard') || null;
        }
        if (lineIndex === 4 && (rawText === 'ikke' || rawText === 'klog' || rawKey === 'klog')) {
            return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'kh_a1_ikke_klog') || null;
        }
        if (lineIndex === 6 && (rawText === 'gamle' || rawText === 'ged' || rawKey === 'ged' || rawKey === 'gammel')) {
            return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'kan_baere') || null;
        }
        if (lineIndex === 6 && (rawText === 'hest' || rawKey === 'hest')) {
            return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'red_af_sted') || null;
        }
        if (lineIndex === 7 && (rawText === 'kan' || rawText === 'ikke' || rawText === 'tale' || rawKey === 'tale')) {
            return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'kh_a1_kan_ikke_tale') || null;
        }
        if (lineIndex === 7 && (rawText === 'får' || rawText === 'ingen' || rawText === 'hest' || rawKey === 'hest')) {
            return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'hest_vs_ged') || null;
        }
        const a1Ids = a1LineMap[lineIndex];
        if (!a1Ids) return null;
        for (const id of a1Ids) {
            const node = SENTENCE_1_VISUAL_NODES.find(n => n.id === id);
            if (node && (node.matchTokens.includes(rawText) || node.matchTokens.includes(rawKey))) {
                return node;
            }
        }
        return null;
    }

    // A2 Del 1 (linjer 1..8; linje 0 bruger findSentence1NodeByToken)
    if (lineIndex === 1) return findSentence2NodeByToken(token);

    const lineNodeMap = {
        2: ['storebror', 'tager_til_slottet', 'sagde_stolt', 'kan_tale', 'store_komplicerede', 'meget_klog'],
        3: ['mellembror', 'traadte_frem', 'glad_smilede', 'vil_ogsaa_gaa', 'mange_sange', 'altid', 'god_til'],
        4: ['tredje_bror', 'ingen_regnede_med', 'kh_a1_ikke_klog', 'klods_hans_yngst'],
        5: ['storebror', 'mellembror', 'klods_hans_yngst', 'vil_ogsaa_gaa', 'raabte', 'lo_hoejt', 'red_af_sted'],
        6: ['gammel_far', 'red_af_sted', 'raabte', 'blive_gift', 'tager_alligevel'],
        7: ['gammel_far', 'rystede_paa_hovedet', 'svarede', 'hest_vs_ged', 'kh_a1_kan_ikke_tale', 'der_var_saa_kloge', 'tredje_bror'],
        8: ['min_egen', 'baere_mig', 'sprang_op', 'raabte', 'her_kommer_jeg', 'red_ud_ad_vejen', 'mange_sange', 'kan_baere']
    };
    const ids = lineNodeMap[lineIndex];
    if (!ids) return null;

    if ((lineIndex === 6 || lineIndex === 7) && (rawText === 'faren' || rawText === 'far' || rawKey === 'far')) {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'gammel_far') || null;
    }
    if (lineIndex === 4 && (rawText === 'ikke' || rawText === 'klog' || rawKey === 'klog')) {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'kh_a1_ikke_klog') || null;
    }
    if (lineIndex === 4 && (rawText === 'kaldte' || rawKey === 'kalde')) {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'klods_hans_yngst') || null;
    }
    if (lineIndex === 7 && (rawText === 'får' || rawText === 'ingen' || rawText === 'hest' || rawKey === 'hest')) {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'hest_vs_ged') || null;
    }
    if (lineIndex === 7 && (rawText === 'kan' || rawText === 'ikke' || rawText === 'tale' || rawKey === 'tale')) {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'kh_a1_kan_ikke_tale') || null;
    }
    if (lineIndex === 8 && (rawText === 'sang' || rawKey === 'synge')) {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'mange_sange') || null;
    }

    for (const id of ids) {
        const node = SENTENCE_1_VISUAL_NODES.find(n => n.id === id);
        if (node && (node.matchTokens.includes(rawText) || node.matchTokens.includes(rawKey))) {
            return node;
        }
    }
    return null;
}

export function findVisualNodeForBrotherToken(token) {
    if (!token) return null;
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();
    if (rawText === 'storebror' || rawKey === 'storebror') {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'storebror') || null;
    }
    if (rawText === 'mellembror' || rawKey === 'mellembror') {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'mellembror') || null;
    }
    return null;
}

// ============================================================================
// VISUELLE KORT FOR SCENE 2 (På landevejen til slottet — 100 % visuel/diagram-dækning, nul ordopslag)
// ============================================================================
export const SCENE_2_VISUAL_NODES = [
    {
        id: 's2_doed_krage',
        icon: ICON_SEARCH,
        chipLabel: 'en død krage',
        matchTokens: ['død', 'krage'],
        leftTitle: 'En død krage',
        leftImg: 'assets/klods_hans_s2/krage.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="100" width="240" height="50" fill="rgba(6, 15, 28, 0.88)"/>
                <circle cx="30" cy="125" r="11" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" stroke-width="1.8"/>
                <line x1="25" y1="120" x2="35" y2="130" stroke="#f87171" stroke-width="2.6" stroke-linecap="round"/>
                <line x1="35" y1="120" x2="25" y2="130" stroke="#f87171" stroke-width="2.6" stroke-linecap="round"/>
                <text x="50" y="129" text-anchor="start" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">død</text>
                <circle cx="96" cy="125" r="2.2" fill="#64748b"/>
                <path d="M 114 128 Q 124 114 138 122 Q 128 126 134 132 Q 122 132 114 128 Z" fill="#94a3b8"/>
                <text x="148" y="129" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">en krage</text>
            </svg>
        `,
        rightTitle: 'Fin gave fra slottet',
        rightImg: 'assets/klods_hans_s1/et_slot.jpg',
        vrimmelSpot: { x: 81, y: 20, radius: 13, label: 'En død krage' }
    },
    {
        id: 's2_gammel_traesko',
        icon: ICON_SEARCH,
        chipLabel: 'en gammel træsko',
        matchTokens: ['træsko', 'gammel'],
        leftTitle: 'En gammel træsko',
        leftImg: 'assets/klods_hans_s2/traesko.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="100" width="240" height="50" fill="rgba(6, 15, 28, 0.88)"/>
                <polyline points="20,113 28,121 22,128 31,137" fill="none" stroke="#fcd34d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                <text x="40" y="129" text-anchor="start" fill="#fcd34d" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">gammel</text>
                <path d="M 106 132 L 134 132 Q 140 132 138 125 L 128 119 L 116 119 Q 108 119 106 127 Z" fill="#d97706" stroke="#fde68a" stroke-width="1.5"/>
                <text x="148" y="129" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">en træsko</text>
            </svg>
        `,
        rightTitle: 'Nyt og fint',
        rightImg: 'assets/klods_hans_s1/et_slot.jpg',
        vrimmelSpot: { x: 19, y: 88, radius: 13, label: 'En gammel træsko' }
    },
    {
        id: 's2_mudder_groeften',
        icon: ICON_SEARCH,
        chipLabel: 'mudder fra grøften',
        matchTokens: ['mudder', 'grøften', 'grøft'],
        leftTitle: 'Mudder fra grøften',
        leftImg: 'assets/klods_hans_s2/mudder.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.88)"/>
                <path d="M 16 124 L 38 124 L 48 140 L 84 140 L 94 124 L 114 124" fill="none" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 52 138 Q 66 127 80 138 Z" fill="#b45309"/>
                <line x1="66" y1="131" x2="66" y2="110" stroke="#fcd34d" stroke-width="3" stroke-linecap="round"/>
                <polygon points="60,113 66,102 72,113" fill="#fcd34d"/>
                <text x="172" y="119" text-anchor="middle" fill="#fcd34d" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">mudder</text>
                <text x="172" y="137" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700">fra grøften</text>
            </svg>
        `,
        rightTitle: 'Et fint slot',
        rightImg: 'assets/klods_hans_s1/et_slot.jpg',
        vrimmelSpot: { x: 23, y: 82, radius: 14, label: 'Mudder fra grøften' }
    },
    {
        id: 's2_fineste_slags',
        icon: ICON_CROWN,
        chipLabel: 'den fineste slags',
        matchTokens: ['fineste', 'fin', 'slags'],
        leftTitle: 'Den fineste slags',
        leftImg: 'assets/klods_hans_s2/fineste_slags.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="94" width="240" height="56" fill="rgba(6, 15, 28, 0.88)"/>
                <rect x="24" y="119" width="26" height="12" rx="3" fill="#1e3a5f" stroke="#38bdf8" stroke-width="1.6"/>
                <text x="37" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="700">fin</text>
                <line x1="56" y1="125" x2="68" y2="125" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
                <polygon points="66,121 74,125 66,129" fill="#64748b"/>
                <rect x="80" y="111" width="28" height="20" rx="3" fill="#0369a1" stroke="#7ec4ce" stroke-width="1.6"/>
                <text x="94" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="700">finere</text>
                <line x1="115" y1="121" x2="129" y2="121" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
                <polygon points="127,117 136,121 127,125" fill="#fde047"/>
                <rect x="144" y="101" width="64" height="30" rx="4" fill="#ca8a04" stroke="#fde047" stroke-width="2"/>
                <polygon points="168,108 172,115 179,115 173,119 175,126 168,122 161,126 163,119 157,115 164,115" fill="#fef08a"/>
                <text x="176" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">den fineste</text>
            </svg>
        `,
        rightTitle: 'Almindeligt mudder i grøften',
        rightImg: 'assets/klods_hans_s2/mudder.jpg',
        vrimmelSpot: { x: 23, y: 82, radius: 14, label: 'Den fineste slags!' }
    },
    {
        id: 's2_fyldte_lommen',
        icon: ICON_SEARCH,
        chipLabel: 'fyldte han lommen',
        matchTokens: ['fyldte', 'fylder', 'fylde', 'lommen', 'lomme', 'tager', 'tage'],
        leftTitle: 'Fyldte lommen',
        leftImg: 'assets/klods_hans_s2/fyldt_lomme.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.88)"/>
                <path d="M 32 115 L 32 134 Q 32 142 40 142 L 66 142 Q 74 142 74 134 L 74 115" fill="rgba(245, 158, 11, 0.34)" stroke="#fcd34d" stroke-width="2.4" stroke-linecap="round"/>
                <line x1="36" y1="126" x2="70" y2="126" stroke="#fde68a" stroke-width="2" stroke-dasharray="3 2"/>
                <line x1="53" y1="100" x2="53" y2="117" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
                <polygon points="47,114 53,124 59,114" fill="#4ade80"/>
                <text x="154" y="119" text-anchor="middle" fill="#4ade80" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">fyldte</text>
                <text x="154" y="137" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">lommen</text>
            </svg>
        `,
        rightTitle: 'Tom lomme',
        rightImg: 'assets/klods_hans_s2/tom_lomme.jpg',
        vrimmelSpot: { x: 74, y: 54, radius: 14, label: 'Fyldte lommen' }
    },
    {
        id: 's2_to_broedre',
        icon: ICON_PERSON,
        chipLabel: 'De to brødre',
        matchTokens: ['de', 'to', 'brødre', 'brødrene', 'bror', 'deres'],
        leftTitle: 'De to brødre',
        leftImg: 'assets/klods_hans_s2/broedre_foran.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="100" width="240" height="50" fill="rgba(6, 15, 28, 0.88)"/>
                <circle cx="34" cy="125" r="11" fill="rgba(56, 189, 248, 0.28)" stroke="#38bdf8" stroke-width="2"/>
                <text x="34" y="129" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">1</text>
                <circle cx="64" cy="125" r="11" fill="rgba(56, 189, 248, 0.28)" stroke="#38bdf8" stroke-width="2"/>
                <text x="64" y="129" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">2</text>
                <text x="154" y="129" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">de to brødre</text>
            </svg>
        `,
        rightTitle: 'Klods-Hans alene',
        rightImg: 'assets/klods_hans_s2/klods_hans_ged.jpg',
        vrimmelSpot: { x: 38, y: 50, radius: 15, label: 'De to brødre' }
    },
    {
        id: 's2_foran_heste',
        icon: ICON_LANDSCAPE,
        chipLabel: 'red foran på heste',
        matchTokens: ['red', 'rider', 'ride', 'foran', 'bagved', 'på', 'heste', 'hest'],
        leftTitle: 'Foran på heste',
        leftImg: 'assets/klods_hans_s2/broedre_foran.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.88)"/>
                <line x1="18" y1="120" x2="206" y2="120" stroke="#475569" stroke-width="2" stroke-dasharray="4 3"/>
                <circle cx="38" cy="120" r="5" fill="#94a3b8"/>
                <text x="38" y="141" text-anchor="middle" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700">bagved</text>
                <circle cx="130" cy="120" r="7" fill="#38bdf8" stroke="#0b1326" stroke-width="1.5"/>
                <circle cx="149" cy="120" r="7" fill="#fde047" stroke="#0b1326" stroke-width="1.5"/>
                <line x1="162" y1="120" x2="204" y2="120" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                <polygon points="201,114 214,120 201,126" fill="#fde047"/>
                <text x="156" y="141" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">foran · på heste</text>
            </svg>
        `,
        rightTitle: 'Bagefter på ged',
        rightImg: 'assets/klods_hans_s2/klods_hans_ged.jpg',
        vrimmelSpot: { x: 38, y: 55, radius: 15, label: 'Foran på heste' }
    },
    {
        id: 's2_talte_ikke',
        icon: ICON_SPEECH,
        chipLabel: 'talte ikke',
        matchTokens: ['talte', 'taler', 'tale', 'ikke'],
        leftTitle: 'Talte ikke',
        leftDiagramType: 's2_ikke_sagt',
        diagramLabel: 'talte ikke · helt stille',
        rightTitle: 'Taler højt',
        rightDiagramType: 's3_kan_tale',
        vrimmelSpot: { x: 42, y: 48, radius: 14, label: 'Stille på vejen' }
    },
    {
        id: 's2_for_aarsag',
        icon: ICON_LINK,
        chipLabel: 'for / og / så',
        matchTokens: ['for', 'og', 'så'],
        leftTitle: 'Årsag & sammenhæng',
        leftDiagramType: 's2_cause_for',
        diagramLabel: 'for · og · så',
        rightTitle: 'Uden sammenhæng',
        rightDiagramType: 's2_no_link',
        vrimmelSpot: { x: 42, y: 48, radius: 14, label: 'Sammenhæng' }
    },
    {
        id: 's2_taenkte_kloge',
        icon: ICON_BARS,
        chipLabel: 'tænkte over alt det kloge',
        matchTokens: ['tænkte', 'tænker', 'tænke', 'over', 'kloge', 'klog', 'ord', 'sige'],
        leftTitle: 'Tænker over kloge ord',
        leftImg: 'assets/klods_hans_s1/saa_kloge.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.88)"/>
                <circle cx="22" cy="136" r="3" fill="#94a3b8"/>
                <circle cx="33" cy="129" r="4.5" fill="#cbd5e1"/>
                <ellipse cx="96" cy="121" rx="48" ry="16" fill="rgba(253, 224, 71, 0.2)" stroke="#fde047" stroke-width="1.8"/>
                <text x="96" y="125" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">kloge ord</text>
                <text x="192" y="125" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">tænkte</text>
            </svg>
        `,
        rightTitle: 'Tænker ikke over fine ord',
        rightImg: 'assets/klods_hans_s1/ikke_klog.jpg',
        vrimmelSpot: { x: 42, y: 48, radius: 14, label: 'Tænker over kloge ord' }
    },
    {
        id: 's2_vil_skal',
        icon: ICON_CLOCK,
        chipLabel: 'vil / skal',
        matchTokens: ['vil', 'ville', 'skal', 'skulle', 'have', 'blive', 'gør', 'gøre'],
        leftTitle: 'Vil / skal',
        leftDiagramType: 's6_tilladelse',
        diagramLabel: 'vil · skal →',
        rightTitle: 'Vil ikke / stop',
        rightDiagramType: 's6_forbud',
        vrimmelSpot: { x: 50, y: 24, radius: 14, label: 'Plan mod slottet' }
    },
    {
        id: 's2_her_kommer_jeg',
        icon: ICON_LANDSCAPE,
        chipLabel: 'Her kommer jeg!',
        matchTokens: ['her', 'kommer', 'komme', 'jeg', 'er', 'være'],
        leftTitle: 'Her kommer jeg!',
        leftDiagramType: 's8_kommer',
        diagramLabel: 'her kommer jeg →',
        rightTitle: 'Går væk',
        rightDiagramType: 's8_gaar_vaek',
        vrimmelSpot: { x: 74, y: 44, radius: 14, label: 'Her kommer jeg!' }
    },
    {
        id: 's2_raabte',
        icon: ICON_SPEECH,
        chipLabel: 'råbte / sagde / spurgte',
        matchTokens: ['råbte', 'råber', 'råbe', 'spurgte', 'spørger', 'spørge', 'sagde', 'siger', 'svarede', 'svarer', 'svare'],
        leftTitle: 'Råbte højt',
        leftDiagramType: 's5_raabte',
        diagramLabel: 'råbte · sagde · spurgte',
        rightTitle: 'Hviskede stille',
        rightDiagramType: 's5_hviskede',
        vrimmelSpot: { x: 74, y: 44, radius: 14, label: 'Råber på vejen' }
    },
    {
        id: 's2_se_fundet',
        icon: ICON_SEARCH,
        chipLabel: 'har fundet / viste',
        matchTokens: ['se', 'har', 'havde', 'fundet', 'finder', 'finde', 'viste', 'viser', 'vise', 'kigger', 'kigge'],
        leftTitle: 'Har fundet og viser frem',
        leftImg: 'assets/klods_hans_s2/krage.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.88)"/>
                <polygon points="54,104 57,112 65,115 57,118 54,126 51,118 43,115 51,112" fill="#fde047"/>
                <text x="54" y="141" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">har fundet</text>
                <line x1="86" y1="116" x2="142" y2="116" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                <polygon points="139,110 152,116 139,122" fill="#38bdf8"/>
                <circle cx="176" cy="116" r="7" fill="#38bdf8"/>
                <path d="M 190 107 Q 198 116 190 125" fill="none" stroke="#7ec4ce" stroke-width="2.2" stroke-linecap="round"/>
                <text x="182" y="141" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">viste</text>
            </svg>
        `,
        rightTitle: 'Tom hånd',
        rightImg: 'assets/klods_hans_s1/var_der_tom.jpg',
        vrimmelSpot: { x: 81, y: 20, radius: 14, label: 'Se, hvad jeg har fundet!' }
    },
    {
        id: 's2_landevejen',
        icon: ICON_LANDSCAPE,
        chipLabel: 'på landevejen',
        matchTokens: ['landevejen', 'landevej', 'vejen', 'vej', 'videre', 'græsset', 'græs', 'slottet', 'slot', 'senere', 'fremme', 'længere', 'lidt'],
        leftTitle: 'Videre frem ad landevejen',
        leftImg: 'assets/klods_hans_s2/landevej.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.88)"/>
                <line x1="20" y1="115" x2="196" y2="115" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
                <polygon points="193,109 208,115 193,121" fill="#7ec4ce"/>
                <line x1="20" y1="124" x2="192" y2="124" stroke="#475569" stroke-width="1.8" stroke-dasharray="6 4"/>
                <text x="72" y="142" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">på landevejen</text>
                <text x="184" y="142" text-anchor="middle" fill="#7ec4ce" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">videre frem</text>
            </svg>
        `,
        rightTitle: 'Inde i byen',
        rightImg: 'assets/klods_hans_s1/inde_byen.jpg',
        vrimmelSpot: { x: 50, y: 50, radius: 16, label: 'Landevejen' }
    },
    {
        id: 's2_give_prinsessen',
        icon: ICON_CROWN,
        chipLabel: 'give til prinsessen',
        matchTokens: ['give', 'kongedatteren', 'kongedatter', 'prinsessen', 'prinsesse'],
        leftTitle: 'Give til prinsessen',
        leftImg: 'assets/klods_hans_s1/prinsessen.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="94" width="240" height="56" fill="rgba(6, 15, 28, 0.88)"/>
                <circle cx="34" cy="124" r="7" fill="#38bdf8"/>
                <path d="M 46 116 Q 94 96 142 114" fill="none" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
                <polygon points="136,118 149,116 141,106" fill="#fde047"/>
                <text x="94" y="134" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">give</text>
                <polygon points="164,126 168,110 177,120 186,110 190,126" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.2"/>
                <text x="177" y="143" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">til prinsessen</text>
            </svg>
        `,
        rightTitle: 'Klods-Hans på landevejen',
        rightImg: 'assets/klods_hans_s1/klods_hans.jpg',
        vrimmelSpot: { x: 50, y: 22, radius: 14, label: 'Slottet & prinsessen' }
    },
    {
        id: 's2_han_dem_du',
        icon: ICON_PERSON,
        chipLabel: 'han / hun / du / dem',
        matchTokens: ['han', 'dem', 'du', 'hun', 'sig', 'hvad', 'hvor'],
        leftTitle: 'Taler sammen',
        leftDiagramType: 's6_svarede',
        diagramLabel: 'han → dem · du',
        rightTitle: 'Helt alene',
        rightDiagramType: 's7_udenfor',
        vrimmelSpot: { x: 55, y: 48, radius: 15, label: 'Samtale på vejen' }
    },
    {
        id: 's2_den_det',
        icon: ICON_REF_LOOP,
        chipLabel: 'den / det / til / fra / med',
        matchTokens: ['den', 'det', 'med', 'fra', 'til'],
        leftTitle: 'Peger på tingen',
        leftDiagramType: 's2_give_to',
        diagramLabel: 'den · det · til · fra',
        rightTitle: 'Væk fra målet',
        rightDiagramType: 's8_gaar_vaek',
        vrimmelSpot: { x: 81, y: 20, radius: 14, label: 'Peger på fundet' }
    },
    {
        id: 's2_lo_hoejt',
        icon: ICON_SPEECH,
        chipLabel: 'lo højt',
        matchTokens: ['lo', 'ler', 'le', 'griner', 'grine', 'højt', 'smiler', 'smile', 'bare', 'jo'],
        leftTitle: 'Lo højt',
        leftDiagramType: 's7_lo',
        diagramLabel: 'lo højt',
        rightTitle: 'Alvorlig / ked af det',
        rightDiagramType: 's4_ked',
        vrimmelSpot: { x: 38, y: 50, radius: 14, label: 'Brødrene ler højt' }
    },
    {
        id: 's2_glad_fantastisk',
        icon: ICON_BARS,
        chipLabel: 'glad / helt fantastisk',
        matchTokens: ['glad', 'fantastisk', 'pludselig', 'helt'],
        leftTitle: 'Glad & begejstret',
        leftDiagramType: 's4_glad',
        diagramLabel: 'glad · helt fantastisk',
        rightTitle: 'Ked af det',
        rightDiagramType: 's4_ked',
        vrimmelSpot: { x: 74, y: 44, radius: 14, label: 'Glad & munter' }
    },
    {
        id: 's2_igen_nu',
        icon: ICON_CLOCK,
        chipLabel: 'nu / igen / også',
        matchTokens: ['igen', 'nu', 'også'],
        leftTitle: 'Igen / også',
        leftDiagramType: 's4_ogsaa',
        diagramLabel: 'nu · igen · også',
        rightTitle: 'Kun én gang',
        rightDiagramType: 's4_kun_en',
        vrimmelSpot: { x: 74, y: 44, radius: 14, label: 'Igen!' }
    },
    {
        id: 's2_vendte_om',
        icon: ICON_REF_LOOP,
        chipLabel: 'vendte sig om',
        matchTokens: ['vendte', 'vender', 'vende', 'om', 'ryster', 'ryste', 'hovedet', 'hoved'],
        leftTitle: 'Vendte sig om',
        leftDiagramType: 's2_turn_around',
        diagramLabel: 'vendte sig om',
        rightTitle: 'Kigger lige frem',
        rightDiagramType: 's4_frem',
        vrimmelSpot: { x: 38, y: 50, radius: 14, label: 'Vendte sig om' }
    }
];

export function findDel2VisualNodeByToken(token) {
    if (!token) return null;
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();
    if (!rawText && !rawKey) return null;
    return SCENE_2_VISUAL_NODES.find(node =>
        node.matchTokens.includes(rawText) || (rawKey && node.matchTokens.includes(rawKey))
    ) || null;
}

// ============================================================================
// VISUELLE KORT FOR SCENE 3 (I riddersalen ved slottet — Integreret 1:1-grafik)
// ============================================================================
export const SCENE_3_VISUAL_NODES = [
    {
        id: 's3_riddersalen',
        icon: ICON_HOME,
        chipLabel: 'inde i riddersalen',
        matchTokens: ['inde', 'riddersalen', 'salen', 'slottet'],
        leftTitle: 'Inde i riddersalen',
        leftImg: 'assets/klods_hans_s3/riddersalen.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <rect x="18" y="109" width="44" height="30" rx="5" fill="rgba(56, 189, 248, 0.14)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3"/>
                <circle cx="40" cy="124" r="6" fill="#fcd34d"/>
                <text x="74" y="128" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">inde i riddersalen</text>
            </svg>
        `,
        vrimmelSpot: { x: 50, y: 24, radius: 14, label: 'Riddersalen' }
    },
    {
        id: 's3_kongen_trone',
        icon: ICON_CROWN,
        chipLabel: 'kongen på sin trone',
        matchTokens: ['kongen', 'sad', 'sidder', 'siger', 'trone', 'tronen', 'vis', 'kan'],
        leftTitle: 'Kongen på sin trone',
        leftImg: 'assets/klods_hans_s3/kongen_trone.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <polygon points="20,120 23,110 29,115 34,108 39,115 45,110 48,120" fill="#fcd34d"/>
                <path d="M 22 124 L 22 138 M 46 124 L 46 138 M 20 132 L 48 132" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
                <text x="60" y="128" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">kongen · sad på sin trone</text>
            </svg>
        `,
        vrimmelSpot: { x: 86, y: 53, radius: 13, label: 'Kongen på tronen' }
    },
    {
        id: 's3_svedte_varmt',
        icon: ICON_PERSON,
        chipLabel: 'så varmt og svedte',
        matchTokens: ['svedte', 'sveder', 'stammede', 'stammer', 'varmt', 'stønnede', 'stønner', 'storebror', 'mellembror'],
        leftTitle: 'Så varmt og svedte',
        leftImg: 'assets/klods_hans_s3/broedre_sveder.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <path d="M 20 137 Q 24 130 20 124 Q 16 118 20 111" fill="none" stroke="#f97316" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M 30 137 Q 34 130 30 124 Q 26 118 30 111" fill="none" stroke="#fb923c" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M 46 112 Q 54 125 54 130 A 8 8 0 0 1 38 130 Q 38 125 46 112 Z" fill="#38bdf8"/>
                <text x="66" y="128" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">så varmt · svedte</text>
            </svg>
        `,
        vrimmelSpot: { x: 18, y: 54, radius: 14, label: 'Det er så varmt' }
    },
    {
        id: 's3_huske_glemt',
        icon: ICON_SPEECH,
        chipLabel: 'kan ikke huske',
        matchTokens: ['huske', 'husker', 'glemt', 'glemmer', 'ikke', 'sige', 'alt'],
        leftTitle: 'Kan ikke huske',
        leftImg: 'assets/klods_hans_s3/broedre_sveder.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <rect x="16" y="109" width="38" height="24" rx="10" fill="rgba(239, 68, 68, 0.16)" stroke="#94a3b8" stroke-width="1.8"/>
                <circle cx="24" cy="138" r="2.5" fill="#94a3b8"/>
                <line x1="29" y1="115" x2="41" y2="127" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
                <line x1="41" y1="115" x2="29" y2="127" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
                <text x="64" y="128" text-anchor="start" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">kan ikke huske · glemt</text>
            </svg>
        `,
        vrimmelSpot: { x: 23, y: 56, radius: 13, label: 'Kan ikke huske / glemt' }
    },
    {
        id: 's3_varm_ovn',
        icon: ICON_BARS,
        chipLabel: 'varm ovn',
        matchTokens: ['ovn', 'ovnen', 'varme', 'ild', 'stege', 'mad', 'bruge', 'god'],
        leftTitle: 'Varm ovn og stege mad',
        leftImg: 'assets/klods_hans_s3/varm_ovn.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <path d="M 32 138 C 21 138 19 125 27 117 C 28 122 31 122 32 110 C 41 117 44 128 39 135 C 37 137 35 138 32 138 Z" fill="#f97316"/>
                <path d="M 32 136 C 28 136 27 130 31 126 C 35 129 36 136 32 136 Z" fill="#fde047"/>
                <path d="M 50 135 Q 53 128 50 121 Q 47 115 50 109" fill="none" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/>
                <path d="M 58 135 Q 61 128 58 121 Q 55 115 58 109" fill="none" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/>
                <text x="72" y="128" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">varm ovn · stege mad</text>
            </svg>
        `,
        vrimmelSpot: { x: 74, y: 55, radius: 12, label: 'Varm ovn / stege mad' }
    },
    {
        id: 's3_red_ind_ged',
        icon: ICON_LANDSCAPE,
        chipLabel: 'red lige ind på sin ged',
        matchTokens: ['red', 'rider', 'ind', 'ged', 'hilste', 'hej', 'kom', 'kommer', 'med', 'klods-hans'],
        leftTitle: 'Red lige ind på sin ged',
        leftImg: 'assets/klods_hans_s3/klods_hans_ged_sal.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <path d="M 38 140 L 38 110 L 56 110 L 56 140" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                <line x1="14" y1="125" x2="44" y2="125" stroke="#fcd34d" stroke-width="3" stroke-linecap="round"/>
                <polygon points="41,119 52,125 41,131" fill="#fcd34d"/>
                <text x="66" y="128" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">red lige ind · på sin ged</text>
            </svg>
        `,
        vrimmelSpot: { x: 61, y: 71, radius: 14, label: 'Red lige ind på sin ged' }
    },
    {
        id: 's3_prinsessen_lyste',
        icon: ICON_CROWN,
        chipLabel: 'prinsessen lyste op',
        matchTokens: ['prinsessen', 'lyste', 'lyser', 'smiler', 'op', 'spurgte', 'spørger', 'fortæl', 'mere', 'vide', 'se'],
        leftTitle: 'Prinsessen lyste op',
        leftImg: 'assets/klods_hans_s3/prinsessen_ler.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <circle cx="30" cy="124" r="6" fill="#fcd34d"/>
                <line x1="30" y1="110" x2="30" y2="114" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
                <line x1="30" y1="134" x2="30" y2="138" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
                <line x1="16" y1="124" x2="20" y2="124" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
                <line x1="40" y1="124" x2="44" y2="124" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
                <line x1="20" y1="114" x2="23" y2="117" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
                <line x1="37" y1="131" x2="40" y2="134" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
                <path d="M 52 117 Q 58 124 52 131" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M 57 113 Q 65 124 57 135" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
                <text x="72" y="128" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">lyste op · fortæl mere</text>
            </svg>
        `,
        vrimmelSpot: { x: 78, y: 52, radius: 13, label: 'Prinsessen lyste op' }
    },
    {
        id: 's3_krage_traesko',
        icon: ICON_SEARCH,
        chipLabel: 'kragen i træskoen',
        matchTokens: ['krage', 'kragen', 'død', 'træsko', 'træskoen', 'den', 'tænkte', 'lave'],
        leftTitle: 'Kragen i træskoen',
        leftImg: 'assets/klods_hans_s3/krage_traesko.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <path d="M 18 136 L 56 136 Q 63 136 60 128 L 49 121 L 28 121 Q 19 121 18 131 Z" fill="rgba(217, 119, 6, 0.35)" stroke="#fde68a" stroke-width="1.8"/>
                <path d="M 27 121 Q 36 108 48 115 Q 41 119 44 123 Q 34 124 27 121 Z" fill="#cbd5e1"/>
                <text x="74" y="128" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">kragen · i træskoen</text>
            </svg>
        `,
        vrimmelSpot: { x: 43, y: 51, radius: 12, label: 'Kragen i træskoen' }
    },
    {
        id: 's3_selvfoelgelig_toeve',
        icon: ICON_SPEECH,
        chipLabel: 'selvfølgelig uden at tøve',
        matchTokens: ['selvfølgelig', 'uden', 'tøve', 'svarede', 'svarer', 'sagde', 'hurtigt'],
        leftTitle: 'Uden at tøve',
        leftImg: 'assets/klods_hans_s3/klods_hans_ged_sal.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <line x1="14" y1="124" x2="36" y2="124" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
                <polygon points="33,118 43,124 33,130" fill="#38bdf8"/>
                <polyline points="48,124 53,129 63,117" fill="none" stroke="#34d399" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                <text x="72" y="128" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">selvfølgelig · uden at tøve</text>
            </svg>
        `,
        vrimmelSpot: { x: 49, y: 58, radius: 13, label: 'Uden at tøve' }
    },
    {
        id: 's3_sovs_mudder',
        icon: ICON_SEARCH,
        chipLabel: 'sovsen og mudderet',
        matchTokens: ['sovs', 'sovsen', 'mudder', 'mudderet', 'rakte', 'viser', 'frem', 'her', 'råbte', 'råber'],
        leftTitle: 'Sovsen og mudderet',
        leftImg: 'assets/klods_hans_s3/sovs_mudder.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <path d="M 24 111 Q 32 124 32 129 A 8 8 0 0 1 16 129 Q 16 124 24 111 Z" fill="#b45309" stroke="#fcd34d" stroke-width="1.4"/>
                <line x1="38" y1="124" x2="54" y2="124" stroke="#fcd34d" stroke-width="2.8" stroke-linecap="round"/>
                <polygon points="51,118 61,124 51,130" fill="#fcd34d"/>
                <text x="68" y="128" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">sovsen · rakte mudderet frem</text>
            </svg>
        `,
        vrimmelSpot: { x: 55, y: 58, radius: 11, label: 'Sovsen og mudderet' }
    },
    {
        id: 's3_lo_klappede',
        icon: ICON_SPEECH,
        chipLabel: 'lo og klappede',
        matchTokens: ['lo', 'griner', 'klappede', 'klapper', 'hænderne', 'igen', 'hun'],
        leftTitle: 'Lo og klappede',
        leftImg: 'assets/klods_hans_s3/prinsessen_ler.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <line x1="22" y1="133" x2="31" y2="117" stroke="#fcd34d" stroke-width="3" stroke-linecap="round"/>
                <line x1="42" y1="133" x2="33" y2="117" stroke="#fcd34d" stroke-width="3" stroke-linecap="round"/>
                <line x1="32" y1="106" x2="32" y2="111" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
                <line x1="22" y1="109" x2="26" y2="113" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
                <line x1="42" y1="109" x2="38" y2="113" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
                <path d="M 48 122 Q 55 131 62 122" fill="none" stroke="#34d399" stroke-width="2.4" stroke-linecap="round"/>
                <text x="70" y="128" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">lo · klappede i hænderne</text>
            </svg>
        `,
        vrimmelSpot: { x: 78, y: 52, radius: 13, label: 'Lo og klappede' }
    },
    {
        id: 's3_anderledes',
        icon: ICON_EYE,
        chipLabel: 'virkelig anderledes',
        matchTokens: ['virkelig', 'anderledes', 'dig', 'vil', 'have', 'jeg'],
        leftTitle: 'Virkelig anderledes',
        leftImg: 'assets/klods_hans_s3/klods_hans_ged_sal.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.88)"/>
                <circle cx="34" cy="117" r="7" fill="#64748b"/>
                <circle cx="56" cy="117" r="7" fill="#64748b"/>
                <text x="45" y="140" text-anchor="middle" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">ens</text>
                <line x1="94" y1="107" x2="94" y2="142" stroke="#334155" stroke-width="1.5"/>
                <circle cx="132" cy="117" r="10" fill="rgba(251, 191, 36, 0.25)"/>
                <polygon points="132,108 135,114 141,115 136,119 138,125 132,122 126,125 128,119 123,115 129,114" fill="#fbbf24"/>
                <text x="150" y="121" text-anchor="start" fill="#fcd34d" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">anderledes</text>
            </svg>
        `,
        vrimmelSpot: { x: 49, y: 58, radius: 14, label: 'Virkelig anderledes' }
    },
    {
        id: 's3_rejste_sig_valgt',
        icon: ICON_CROWN,
        chipLabel: 'rejste sig og har valgt',
        matchTokens: ['rejste', 'rejser', 'sig', 'erklærede', 'ser', 'ud', 'valgt', 'vælger', 'mand', 'sin'],
        leftTitle: 'Rejste sig og har valgt',
        leftImg: 'assets/klods_hans_s3/kongen_trone.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <line x1="26" y1="138" x2="26" y2="117" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                <polygon points="20,120 26,109 32,120" fill="#38bdf8"/>
                <polyline points="42,125 48,131 59,117" fill="none" stroke="#fcd34d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <text x="70" y="128" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">rejste sig · har valgt</text>
            </svg>
        `,
        vrimmelSpot: { x: 86, y: 53, radius: 13, label: 'Rejste sig og erklærede' }
    },
    {
        id: 's3_hele_salen_jublede',
        icon: ICON_TROPHY,
        chipLabel: 'hele salen jublede',
        matchTokens: ['hele', 'jublede', 'jubler', 'kor', 'hurra', 'alle'],
        leftTitle: 'Hele salen jublede',
        leftImg: 'assets/klods_hans_s3/hele_salen_jubler.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="98" width="240" height="52" fill="rgba(6, 15, 28, 0.88)"/>
                <circle cx="20" cy="123" r="4" fill="#94a3b8"/>
                <path d="M 14 136 L 20 128 L 26 136 M 13 118 L 20 126 L 27 118" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/>
                <circle cx="38" cy="120" r="4.5" fill="#fcd34d"/>
                <path d="M 32 136 L 38 126 L 44 136 M 30 114 L 38 124 L 46 114" fill="none" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
                <circle cx="56" cy="123" r="4" fill="#94a3b8"/>
                <path d="M 50 136 L 56 128 L 62 136 M 49 118 L 56 126 L 63 118" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/>
                <line x1="38" y1="104" x2="38" y2="110" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
                <line x1="27" y1="106" x2="31" y2="111" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
                <line x1="49" y1="106" x2="45" y2="111" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
                <text x="72" y="128" text-anchor="start" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">hele salen · jublede i kor</text>
            </svg>
        `,
        vrimmelSpot: { x: 44, y: 55, radius: 15, label: 'Hele salen jublede' }
    },
    {
        id: 's3_vundet_hjerte',
        icon: ICON_TROPHY,
        chipLabel: 'vundet hendes hjerte',
        matchTokens: ['vundet', 'vinder', 'vinde', 'hjerte', 'hendes'],
        leftTitle: 'vundet hendes hjerte',
        leftImg: 'assets/klods_hans_s3/prinsessen_ler.jpg',
        hybridOverlaySvg: `
            <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.88)"/>
                <path d="M 48 118 C 48 110 36 108 36 117 C 36 125 48 134 48 134 C 48 134 60 125 60 117 C 60 108 48 110 48 118 Z" fill="rgba(244,114,182,0.34)" stroke="#f472b6" stroke-width="1.8"/>
                <text x="48" y="144" text-anchor="middle" fill="#f9a8d4" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">hjerte</text>
                <line x1="70" y1="123" x2="100" y2="123" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
                <polygon points="98,118 108,123 98,128" fill="#fde047"/>
                <rect x="114" y="109" width="114" height="28" rx="7" fill="rgba(234, 179, 8, 0.22)" stroke="#fde047" stroke-width="1.4"/>
                <text x="171" y="127" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">vundet hendes hjerte</text>
            </svg>
        `,
        vrimmelSpot: { x: 78, y: 52, radius: 13, label: 'Vundet hendes hjerte' }
    }
];

export function findDel3VisualNodeByToken(token) {
    if (!token) return null;
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();
    if (!rawText && !rawKey) return null;
    if (rawText) {
        const byExactText = SCENE_3_VISUAL_NODES.find(node => node.matchTokens.includes(rawText));
        if (byExactText) return byExactText;
    }
    if (rawKey) {
        const byExactKey = SCENE_3_VISUAL_NODES.find(node => node.matchTokens.includes(rawKey));
        if (byExactKey) return byExactKey;
    }
    const parts = rawText.replace(/[^a-zæøå0-9-]+/gi, ' ').trim().split(/\s+/).filter(Boolean);
    for (const p of parts) {
        const byPart = SCENE_3_VISUAL_NODES.find(node => node.matchTokens.includes(p));
        if (byPart) return byPart;
    }
    return null;
}

function renderCustomDiagram(variant) {
    // 1. Familietræ (storebror / mellembror)
    if (variant.startsWith('family_')) {
        return renderFamilyTreeDiagram(variant);
    }

    // 2. Sætning 2 ordløse universelle diagrammer
    switch (variant) {
        case 'gr_past_timeline_full':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="26" y1="78" x2="234" y2="78" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
                <line x1="194" y1="36" x2="194" y2="112" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
                <text x="194" y="28" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="800">NU</text>
                <path d="M 184 78 L 84 78" stroke="#f87171" stroke-width="4" stroke-linecap="round"/>
                <polygon points="92,69 72,78 92,87" fill="#f87171"/>
                <circle cx="62" cy="78" r="13" fill="#ef4444" stroke="#fca5a5" stroke-width="2.5"/>
                <text x="62" y="116" text-anchor="middle" fill="#fca5a5" font-size="10" font-weight="800">DATID</text>
            </svg>`;
        case 'gr_hoere_ear':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Indkommende lydbølger mod øret -->
                <path d="M 62 56 A 26 26 0 0 1 62 94" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
                <path d="M 80 46 A 38 38 0 0 1 80 104" fill="none" stroke="#7dd3fc" stroke-width="2.8" stroke-linecap="round"/>
                <path d="M 98 38 A 48 48 0 0 1 98 112" fill="none" stroke="#bae6fd" stroke-width="3" stroke-linecap="round"/>
                <!-- Pil ind mod øret -->
                <path d="M 112 75 L 132 75" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
                <polygon points="128,69 138,75 128,81" fill="#7ec4ce"/>
                <!-- Minimalistisk øre -->
                <path d="M 150 58 C 150 38, 190 38, 190 64 C 190 80, 174 84, 174 96 C 174 106, 162 112, 154 106" fill="none" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M 162 62 C 162 52, 178 52, 178 65 C 178 74, 166 76, 166 86" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
            </svg>`;
        case 'gr_s1_mere_ikke_set_diag':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Øje (se / set) -->
                <path d="M 54 66 Q 130 16, 206 66 Q 130 116, 54 66 Z" fill="rgba(56,189,248,0.14)" stroke="#7dd3fc" stroke-width="3" stroke-linejoin="round"/>
                <circle cx="130" cy="66" r="20" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.6"/>
                <circle cx="130" cy="66" r="8" fill="#f8fafc"/>
                <!-- Stort tydeligt rødt kryds hen over øjet -->
                <line x1="66" y1="24" x2="194" y2="108" stroke="#f87171" stroke-width="4.8" stroke-linecap="round" stroke-opacity="0.9"/>
                <line x1="194" y1="24" x2="66" y2="108" stroke="#f87171" stroke-width="4.8" stroke-linecap="round" stroke-opacity="0.9"/>
                <!-- Mærkat -->
                <text x="130" y="135" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="13.5" font-weight="800">mere har vi ikke set</text>
            </svg>`;
        case 'gr_s1_en_dag_diag':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <text x="130" y="34" text-anchor="middle" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">mange dage</text>
                <!-- Række af 7 dage i kalenderen -->
                <rect x="24" y="48" width="24" height="28" rx="5" fill="#1e293b" stroke="#475569" stroke-width="1.6"/>
                <rect x="56" y="48" width="24" height="28" rx="5" fill="#1e293b" stroke="#475569" stroke-width="1.6"/>
                <rect x="88" y="48" width="24" height="28" rx="5" fill="#1e293b" stroke="#475569" stroke-width="1.6"/>
                <rect x="120" y="48" width="24" height="28" rx="5" fill="#1e293b" stroke="#475569" stroke-width="1.6"/>
                <!-- Den ene udvalgte dag (lyser guld op) -->
                <rect x="150" y="44" width="28" height="36" rx="6" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="2.6"/>
                <circle cx="164" cy="62" r="5.5" fill="#fde047"/>
                <rect x="186" y="48" width="24" height="28" rx="5" fill="#1e293b" stroke="#475569" stroke-width="1.6"/>
                <rect x="218" y="48" width="24" height="28" rx="5" fill="#1e293b" stroke="#475569" stroke-width="1.6"/>
                <!-- Pil op til den ene dag + mærkat -->
                <line x1="164" y1="112" x2="164" y2="88" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
                <polygon points="158,92 164,82 170,92" fill="#fbbf24"/>
                <text x="164" y="132" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="13.5" font-weight="800">én dag</text>
            </svg>`;
        case 'gr_s1_lyttede_ikke_diag':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Indkommende lydbølger mod øret -->
                <path d="M 62 48 A 24 24 0 0 1 62 84" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
                <path d="M 80 39 A 35 35 0 0 1 80 93" fill="none" stroke="#7dd3fc" stroke-width="2.6" stroke-linecap="round"/>
                <path d="M 98 32 A 44 44 0 0 1 98 100" fill="none" stroke="#bae6fd" stroke-width="2.8" stroke-linecap="round"/>
                <!-- Pil ind mod øret -->
                <path d="M 112 66 L 132 66" stroke="#7ec4ce" stroke-width="2.4" stroke-linecap="round"/>
                <polygon points="128,60 138,66 128,72" fill="#7ec4ce"/>
                <!-- Minimalistisk øre -->
                <path d="M 150 50 C 150 32, 188 32, 188 56 C 188 71, 173 75, 173 86 C 173 95, 162 101, 154 95" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>
                <path d="M 162 54 C 162 45, 176 45, 176 57 C 176 65, 166 67, 166 76" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
                <!-- Stort tydeligt kryds hen over -->
                <line x1="56" y1="24" x2="202" y2="106" stroke="#f87171" stroke-width="4.5" stroke-linecap="round" stroke-opacity="0.88"/>
                <line x1="202" y1="24" x2="56" y2="106" stroke="#f87171" stroke-width="4.5" stroke-linecap="round" stroke-opacity="0.88"/>
                <!-- Mærkat -->
                <text x="130" y="134" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800">lyttede ikke</text>
            </svg>`;
        case 'gr_hoere_mute':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <path d="M 118 58 C 118 38, 158 38, 158 64 C 158 80, 142 84, 142 96 C 142 106, 130 112, 122 106" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
                <line x1="94" y1="108" x2="174" y2="40" stroke="#f87171" stroke-width="3.5" stroke-linecap="round"/>
            </svg>`;
        case 'gr_om_season':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="48" fill="rgba(56,189,248,0.08)" stroke="#475569" stroke-width="2"/>
                <line x1="130" y1="27" x2="130" y2="123" stroke="#334155" stroke-width="1.5"/>
                <line x1="82" y1="75" x2="178" y2="75" stroke="#334155" stroke-width="1.5"/>
                <!-- Op-lyst årstids-kvadrant -->
                <path d="M 130 75 L 130 27 A 48 48 0 0 1 178 75 Z" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/>
                <!-- Sol-prik (sommer) og sne-prik (vinter) -->
                <circle cx="152" cy="54" r="8" fill="#fbbf24"/>
                <circle cx="108" cy="96" r="7" fill="#bae6fd"/>
                <circle cx="108" cy="54" r="5" fill="#4ade80" opacity="0.6"/>
                <circle cx="152" cy="96" r="5" fill="#fb923c" opacity="0.6"/>
            </svg>`;
        case 'gr_over_arc':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="32" y1="120" x2="228" y2="120" stroke="#334155" stroke-width="2"/>
                <!-- Grantræ i midten -->
                <polygon points="130,66 112,96 122,96 106,120 154,120 138,96 148,96" fill="rgba(74,222,128,0.34)" stroke="#4ade80" stroke-width="2"/>
                <!-- Bue-pil HEN OVER toppen -->
                <path d="M 52 96 Q 130 14 202 90" fill="none" stroke="#7dd3fc" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="194,94 210,96 204,81" fill="#7dd3fc"/>
            </svg>`;
        case 'gr_saa_degree':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <rect x="64" y="92" width="26" height="30" rx="5" fill="rgba(148,163,184,0.22)" stroke="#64748b" stroke-width="2"/>
                <rect x="116" y="64" width="26" height="58" rx="5" fill="rgba(251,191,36,0.26)" stroke="#fbbf24" stroke-width="2"/>
                <rect x="168" y="28" width="26" height="94" rx="5" fill="rgba(248,113,113,0.42)" stroke="#f87171" stroke-width="2.5"/>
                <circle cx="181" cy="18" r="5" fill="#fca5a5"/>
            </svg>`;
        case 'gr_past_left_arrow':
            return `<svg viewBox="0 0 260 66" class="kh-pure-diagram" style="margin-top:0.45rem; aspect-ratio:auto; height:64px;" aria-hidden="true">
                <rect x="0" y="0" width="260" height="66" rx="8" fill="#10151c" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>
                <line x1="24" y1="36" x2="236" y2="36" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="196" y1="14" x2="196" y2="54" stroke="#64748b" stroke-width="2" stroke-dasharray="3 3"/>
                <text x="196" y="11" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-weight="800">NU</text>
                <path d="M 188 36 L 82 36" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="88,29 72,36 88,43" fill="#f87171"/>
                <circle cx="62" cy="36" r="9" fill="#ef4444" stroke="#fca5a5" stroke-width="2"/>
                <text x="62" y="59" text-anchor="middle" fill="#fca5a5" font-size="8.5" font-weight="800">DATID</text>
            </svg>`;
        case 'gr_igen_repeat':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="76" cy="76" r="18" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" stroke-width="2.2"/>
                <text x="76" y="81" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800">1</text>
                <circle cx="184" cy="76" r="22" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="3"/>
                <text x="184" y="82" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="900">2</text>
                <path d="M 88 52 Q 130 10, 174 48" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="165,50 180,54 175,38" fill="#38bdf8"/>
                <path d="M 170 100 Q 130 124, 92 100" fill="none" stroke="#7dd3fc" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round"/>
                <polygon points="98,96 86,97 93,107" fill="#7dd3fc"/>
                <text x="130" y="140" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800">igen</text>
            </svg>`;
        case 'gr_pronoun_det_den':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Kun: et træ <- det -->
                <rect x="20" y="50" width="92" height="50" rx="11" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="2.2"/>
                <polygon points="42,62 31,86 53,86" fill="#4ade80"/>
                <text x="80" y="80" text-anchor="middle" fill="#bbf7d0" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800">et træ</text>
                <path d="M 164 75 L 122 75" stroke="#7dd3fc" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="126,69 114,75 126,81" fill="#7dd3fc"/>
                <rect x="168" y="50" width="72" height="50" rx="11" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.5"/>
                <text x="204" y="81" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="900">det</text>
            </svg>`;
        case 'gr_helt_oppe_toppen':
            return `<svg viewBox="0 0 260 92" class="kh-pure-diagram" style="margin-top:0.45rem; aspect-ratio:auto; height:88px;" aria-hidden="true">
                <rect x="0" y="0" width="260" height="92" rx="8" fill="#10151c" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>
                <polygon points="108,24 88,52 98,52 78,78 138,78 118,52 128,52" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
                <polygon points="108,6 111,14 119,14 113,19 115,27 108,22 101,27 103,19 97,14 105,14" fill="#fbbf24" stroke="#fef08a" stroke-width="1.2"/>
                <circle cx="108" cy="17" r="13" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 2"/>
                <path d="M 176 74 L 176 22" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="169,26 176,13 183,26" fill="#38bdf8"/>
                <path d="M 168 18 L 128 18" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="3 3"/>
            </svg>`;
        case 'gr_morgen_vs_aften_future':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Venstre: Morgen (NU) -->
                <rect x="14" y="18" width="96" height="114" rx="10" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="2"/>
                <line x1="26" y1="84" x2="98" y2="84" stroke="#fbbf24" stroke-width="2"/>
                <path d="M 42 84 A 20 20 0 0 1 82 84 Z" fill="#fbbf24"/>
                <line x1="62" y1="48" x2="62" y2="56" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
                <line x1="40" y1="58" x2="46" y2="63" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
                <line x1="84" y1="58" x2="78" y2="63" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
                <text x="62" y="114" text-anchor="middle" fill="#fef08a" font-size="10.5" font-weight="800">MORGEN</text>
                <!-- Fremtidspil -> -->
                <path d="M 114 75 L 140 75" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="136,68 148,75 136,82" fill="#38bdf8"/>
                <!-- Højre: Aften (FREMTID) -->
                <rect x="150" y="18" width="96" height="114" rx="10" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.5"/>
                <path d="M 204 48 A 18 18 0 1 0 218 74 A 14 14 0 1 1 204 48 Z" fill="#fde047"/>
                <circle cx="174" cy="46" r="2.2" fill="#e0f2fe"/>
                <circle cx="226" cy="44" r="2.5" fill="#e0f2fe"/>
                <circle cx="182" cy="78" r="2" fill="#e0f2fe"/>
                <text x="198" y="114" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="800">I AFTEN →</text>
            </svg>`;
        case 'gr_straale':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="66" r="42" fill="rgba(251,191,36,0.14)"/>
                <circle cx="130" cy="66" r="24" fill="rgba(251,191,36,0.32)"/>
                <polygon points="130,38 137,57 157,57 141,69 147,89 130,77 113,89 119,69 103,57 123,57" fill="#fbbf24" stroke="#fef08a" stroke-width="2"/>
                <g stroke="#fde047" stroke-width="2.8" stroke-linecap="round">
                    <line x1="130" y1="10" x2="130" y2="26"/>
                    <line x1="130" y1="106" x2="130" y2="118"/>
                    <line x1="68" y1="66" x2="88" y2="66"/>
                    <line x1="172" y1="66" x2="192" y2="66"/>
                    <line x1="86" y1="24" x2="98" y2="36"/>
                    <line x1="162" y1="96" x2="174" y2="108"/>
                    <line x1="174" y1="24" x2="162" y2="36"/>
                    <line x1="98" y1="96" x2="86" y2="108"/>
                </g>
                <text x="130" y="140" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800">stråle</text>
            </svg>`;
        case 'gr_de_ref_piger':
            return `<svg viewBox="0 0 260 66" class="kh-pure-diagram" style="margin-top:0.45rem; aspect-ratio:auto; height:64px;" aria-hidden="true">
                <rect x="0" y="0" width="260" height="66" rx="8" fill="#10151c" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>
                <circle cx="52" cy="24" r="8" fill="none" stroke="#4ade80" stroke-width="2.2"/>
                <path d="M 40 50 C 40 38, 64 38, 64 50" fill="none" stroke="#4ade80" stroke-width="2.2"/>
                <circle cx="82" cy="24" r="8" fill="none" stroke="#4ade80" stroke-width="2.2"/>
                <path d="M 70 50 C 70 38, 94 38, 94 50" fill="none" stroke="#4ade80" stroke-width="2.2"/>
                <path d="M 164 33 L 112 33" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="118,26 104,33 118,40" fill="#38bdf8"/>
                <rect x="172" y="14" width="68" height="38" rx="9" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.5"/>
                <text x="206" y="38" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="900">de (1)</text>
            </svg>`;
        case 'gr_de_ref_lys':
            return `<svg viewBox="0 0 260 66" class="kh-pure-diagram" style="margin-top:0.45rem; aspect-ratio:auto; height:64px;" aria-hidden="true">
                <rect x="0" y="0" width="260" height="66" rx="8" fill="#10151c" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>
                <rect x="20" y="14" width="68" height="38" rx="9" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="2.5"/>
                <text x="54" y="38" text-anchor="middle" fill="#fef08a" font-size="13.5" font-weight="900">de (2)</text>
                <path d="M 96 33 L 148 33" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="142,26 156,33 142,40" fill="#fbbf24"/>
                <rect x="172" y="28" width="8" height="24" rx="2" fill="#e2e8f0"/>
                <ellipse cx="176" cy="20" rx="4" ry="7" fill="#fbbf24"/>
                <rect x="196" y="28" width="8" height="24" rx="2" fill="#e2e8f0"/>
                <ellipse cx="200" cy="20" rx="4" ry="7" fill="#fbbf24"/>
                <rect x="220" y="28" width="8" height="24" rx="2" fill="#e2e8f0"/>
                <ellipse cx="224" cy="20" rx="4" ry="7" fill="#fbbf24"/>
            </svg>`;
        case 'gr_vidunderligt':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Trin 1: Neutral -->
                <circle cx="52" cy="88" r="18" fill="rgba(148,163,184,0.15)" stroke="#64748b" stroke-width="2"/>
                <circle cx="46" cy="84" r="2" fill="#94a3b8"/><circle cx="58" cy="84" r="2" fill="#94a3b8"/>
                <line x1="46" y1="95" x2="58" y2="95" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
                <!-- Trin 2: Glad -->
                <circle cx="122" cy="76" r="22" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="2.2"/>
                <circle cx="115" cy="71" r="2.5" fill="#86efac"/><circle cx="129" cy="71" r="2.5" fill="#86efac"/>
                <path d="M 113 82 Q 122 91, 131 82" fill="none" stroke="#86efac" stroke-width="2.4" stroke-linecap="round"/>
                <text x="122" y="138" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">glad</text>
                <!-- Trin 3: Vidunderligt! (maksimal glæde + stjerner) -->
                <circle cx="198" cy="64" r="28" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="3"/>
                <circle cx="188" cy="56" r="3" fill="#fef08a"/><circle cx="208" cy="56" r="3" fill="#fef08a"/>
                <path d="M 184 70 Q 198 85, 212 70 Z" fill="#fde047"/>
                <polygon points="198,12 201,20 209,20 203,24 205,32 198,27 191,32 193,24 187,20 195,20" fill="#fbbf24"/>
                <polygon points="236,34 238,40 244,40 239,43 241,49 236,45 231,49 233,43 228,40 234,40" fill="#7dd3fc"/>
                <path d="M 74 88 L 94 80 M 148 72 L 164 68" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                <text x="198" y="138" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">vidunderligt!</text>
            </svg>`;
        case 'gr_ryste':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <polygon points="130,20 106,58 118,58 96,94 164,94 142,58 154,58" fill="rgba(74,222,128,0.3)" stroke="#4ade80" stroke-width="2.4"/>
                <line x1="130" y1="94" x2="130" y2="110" stroke="#86efac" stroke-width="4" stroke-linecap="round"/>
                <!-- Ryste-buer venstre -->
                <path d="M 86 40 Q 74 64, 84 86" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                <path d="M 70 34 Q 56 64, 68 92" fill="none" stroke="#7dd3fc" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round"/>
                <!-- Ryste-buer højre -->
                <path d="M 174 40 Q 186 64, 176 86" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                <path d="M 190 34 Q 204 64, 192 92" fill="none" stroke="#7dd3fc" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round"/>
                <!-- Dobbeltpil frem og tilbage -->
                <path d="M 96 120 L 164 120" stroke="#fbbf24" stroke-width="2.5"/>
                <polygon points="100,115 90,120 100,125" fill="#fbbf24"/>
                <polygon points="160,115 170,120 160,125" fill="#fbbf24"/>
                <text x="130" y="142" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">rystede</text>
            </svg>`;
        case 'gr_ondt':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Brændende gnist / smerte-stjerne -->
                <polygon points="94,24 104,50 130,44 110,64 132,84 104,80 94,108 84,80 56,84 78,64 58,44 84,50" fill="rgba(239,68,68,0.35)" stroke="#ef4444" stroke-width="2.6"/>
                <circle cx="94" cy="66" r="10" fill="#fbbf24"/>
                <!-- Smerte-ansigt (Av!) -->
                <circle cx="188" cy="68" r="28" fill="rgba(239,68,68,0.16)" stroke="#f87171" stroke-width="2.5"/>
                <path d="M 174 58 L 182 64 L 174 70" fill="none" stroke="#fca5a5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 202 58 L 194 64 L 202 70" fill="none" stroke="#fca5a5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 176 84 Q 188 74, 200 84" fill="none" stroke="#fca5a5" stroke-width="2.8" stroke-linecap="round"/>
                <text x="140" y="138" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800">ondt!</text>
            </svg>`;
        case 'gr_pludselig':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Rolig linje -->
                <line x1="22" y1="80" x2="146" y2="80" stroke="#64748b" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>
                <circle cx="48" cy="80" r="5" fill="#94a3b8"/>
                <circle cx="96" cy="80" r="5" fill="#94a3b8"/>
                <text x="76" y="136" text-anchor="middle" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">rolig</text>
                <!-- Skarpt lyn / pludseligt udbrud -->
                <polygon points="178,18 152,72 176,72 164,118 212,58 186,58" fill="#fbbf24" stroke="#fef08a" stroke-width="2.2" stroke-linejoin="round"/>
                <circle cx="222" cy="36" r="5" fill="#f87171"/>
                <line x1="222" y1="50" x2="222" y2="84" stroke="#f87171" stroke-width="4.5" stroke-linecap="round"/>
                <circle cx="222" cy="96" r="3.5" fill="#f87171"/>
                <text x="190" y="136" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">pludselig!</text>
            </svg>`;
        case 'gr_stille_lyd_ring':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Venstre (nedtonet): Larm / tale -->
                <g opacity="0.38">
                    <polygon points="34,58 48,58 62,44 62,90 48,76 34,76" fill="#94a3b8"/>
                    <path d="M 72 54 Q 82 67, 72 80" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
                    <path d="M 82 44 Q 96 67, 82 90" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
                </g>
                <text x="62" y="136" text-anchor="middle" fill="#64748b" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">lyd</text>
                <!-- Højre (FREMHÆVET MED TYDELIG RING): Helt stille / 0 lyd -->
                <circle cx="178" cy="67" r="42" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="3.6"/>
                <polygon points="152,58 164,58 176,46 176,88 164,76 152,76" fill="#7dd3fc"/>
                <line x1="188" y1="54" x2="206" y2="80" stroke="#f87171" stroke-width="4" stroke-linecap="round"/>
                <line x1="206" y1="54" x2="188" y2="80" stroke="#f87171" stroke-width="4" stroke-linecap="round"/>
                <text x="178" y="136" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">stille (ingen lyd)</text>
            </svg>`;
        case 'gr_jublede_loud':
            return `<svg viewBox="0 0 260 88" class="kh-pure-diagram" style="margin-top:0.45rem; aspect-ratio:auto; height:84px;" aria-hidden="true">
                <rect x="0" y="0" width="260" height="88" rx="8" fill="#10151c" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>
                <!-- Almindelig tale (lille, nedtonet) -->
                <g opacity="0.42">
                    <circle cx="34" cy="44" r="10" fill="none" stroke="#94a3b8" stroke-width="2"/>
                    <path d="M 52 38 Q 58 44, 52 50" fill="none" stroke="#94a3b8" stroke-width="2"/>
                </g>
                <text x="86" y="49" text-anchor="middle" fill="#64748b" font-size="14" font-weight="900">&lt;&lt;</text>
                <!-- JUBEL! (meget kraftigere bølger + !) -->
                <circle cx="128" cy="44" r="14" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="3"/>
                <path d="M 150 32 Q 160 44, 150 56" fill="none" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M 164 24 Q 178 44, 164 64" fill="none" stroke="#f97316" stroke-width="3.8" stroke-linecap="round"/>
                <path d="M 178 16 Q 196 44, 178 72" fill="none" stroke="#ef4444" stroke-width="4.4" stroke-linecap="round"/>
                <path d="M 194 10 Q 216 44, 194 78" fill="none" stroke="#f87171" stroke-width="4.8" stroke-linecap="round"/>
                <line x1="230" y1="18" x2="230" y2="54" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
                <circle cx="230" cy="68" r="4" fill="#fde047"/>
            </svg>`;
        case 'gr_stille_no_move':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Grantræ i fuldstændig ro -->
                <polygon points="130,16 106,54 118,54 96,90 164,90 142,54 154,54" fill="rgba(74,222,128,0.3)" stroke="#4ade80" stroke-width="2.4"/>
                <line x1="130" y1="90" x2="130" y2="104" stroke="#86efac" stroke-width="4"/>
                <line x1="74" y1="104" x2="186" y2="104" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
                <!-- Overstreget bevægelsespil = INGEN BEVÆGELSE -->
                <path d="M 88 120 L 172 120" stroke="#94a3b8" stroke-width="2.4"/>
                <polygon points="94,115 82,120 94,125" fill="#94a3b8"/>
                <polygon points="166,115 178,120 166,125" fill="#94a3b8"/>
                <line x1="112" y1="110" x2="148" y2="130" stroke="#ef4444" stroke-width="3.6" stroke-linecap="round"/>
                <line x1="148" y1="110" x2="112" y2="130" stroke="#ef4444" stroke-width="3.6" stroke-linecap="round"/>
                <text x="130" y="145" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">helt stille</text>
            </svg>`;
        case 'gr_i_morgen_future':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="24" y1="88" x2="236" y2="88" stroke="#334155" stroke-width="2.5"/>
                <!-- I DAG -->
                <circle cx="58" cy="88" r="10" fill="#64748b" stroke="#cbd5e1" stroke-width="2"/>
                <text x="58" y="120" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-weight="800">I DAG</text>
                <!-- Fremtidspil -> -->
                <path d="M 76 88 L 164 88" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
                <polygon points="158,79 176,88 158,97" fill="#38bdf8"/>
                <!-- I MORGEN (solopgang + fremtid) -->
                <circle cx="204" cy="64" r="18" fill="rgba(251,191,36,0.32)" stroke="#fbbf24" stroke-width="2.5"/>
                <circle cx="204" cy="88" r="11" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2.5"/>
                <text x="204" y="120" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="900">I MORGEN →</text>
            </svg>`;
        case 'gr_finere_comp':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- 1: Fin -->
                <rect x="24" y="76" width="56" height="48" rx="8" fill="rgba(148,163,184,0.16)" stroke="#64748b" stroke-width="2"/>
                <polygon points="52,86 55,94 63,94 57,99 59,107 52,102 45,107 47,99 41,94 49,94" fill="#cbd5e1"/>
                <text x="52" y="141" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">fin</text>
                <!-- Pil -->
                <path d="M 86 96 L 98 86" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
                <!-- 2: Finere -->
                <rect x="102" y="54" width="56" height="70" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.5"/>
                <polygon points="120,76 123,84 131,84 125,89 127,97 120,92 113,97 115,89 109,84 117,84" fill="#7dd3fc"/>
                <polygon points="142,64 145,72 153,72 147,77 149,85 142,80 135,85 137,77 131,72 139,72" fill="#7dd3fc"/>
                <text x="130" y="141" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="900">finere</text>
                <!-- Pil -->
                <path d="M 164 76 L 176 62" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
                <!-- 3: Finest -->
                <rect x="180" y="26" width="60" height="98" rx="8" fill="rgba(251,191,36,0.24)" stroke="#fbbf24" stroke-width="3"/>
                <polygon points="210,36 213,44 221,44 215,49 217,57 210,52 203,57 205,49 199,44 207,44" fill="#fbbf24"/>
                <polygon points="198,66 201,74 209,74 203,79 205,87 198,82 191,87 193,79 187,74 195,74" fill="#fde047"/>
                <polygon points="222,66 225,74 233,74 227,79 229,87 222,82 215,87 217,79 211,74 219,74" fill="#fde047"/>
                <text x="210" y="141" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="900">finest</text>
            </svg>`;
        case 'gr_s2_hundrede_lys':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Samme mængdediagram som i "hængte" (2x3 farvede prikker) -->
                <circle cx="84" cy="48" r="12" fill="#f87171"/>
                <circle cx="130" cy="48" r="12" fill="#fbbf24"/>
                <circle cx="176" cy="48" r="12" fill="#4ade80"/>
                <circle cx="84" cy="88" r="12" fill="#fbbf24"/>
                <circle cx="130" cy="88" r="12" fill="#7dd3fc"/>
                <circle cx="176" cy="88" r="12" fill="#f87171"/>
                <text x="130" y="134" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="900">100 lys</text>
            </svg>`;
        case 'gr_slet_ikke_x':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- 3 alternativer med tydeligt kryds over alle -->
                <circle cx="62" cy="75" r="24" fill="rgba(148,163,184,0.12)" stroke="#64748b" stroke-width="2"/>
                <line x1="46" y1="59" x2="78" y2="91" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
                <line x1="78" y1="59" x2="46" y2="91" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>

                <circle cx="130" cy="75" r="24" fill="rgba(148,163,184,0.12)" stroke="#64748b" stroke-width="2"/>
                <line x1="114" y1="59" x2="146" y2="91" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
                <line x1="146" y1="59" x2="114" y2="91" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>

                <circle cx="198" cy="75" r="24" fill="rgba(148,163,184,0.12)" stroke="#64748b" stroke-width="2"/>
                <line x1="182" y1="59" x2="214" y2="91" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
                <line x1="214" y1="59" x2="182" y2="91" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
            </svg>`;
        case 'gr_eller_valg':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Valg mellem 2 ting (gaffel-pil + eller) -->
                <circle cx="38" cy="75" r="14" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.5"/>
                <text x="38" y="81" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="900">?</text>
                <path d="M 54 71 Q 100 42, 152 42" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                <polygon points="146,35 160,42 146,49" fill="#fbbf24"/>
                <path d="M 54 79 Q 100 108, 152 108" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
                <polygon points="146,101 160,108 146,115" fill="#4ade80"/>
                <text x="108" y="80" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800">eller</text>
                <!-- Mulighed A (sol) -->
                <rect x="166" y="22" width="78" height="40" rx="12" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2"/>
                <circle cx="186" cy="42" r="7" fill="#fde047"/>
                <text x="218" y="46" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">sol</text>
                <!-- Mulighed B (luft) -->
                <rect x="166" y="88" width="78" height="40" rx="12" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="2"/>
                <path d="M 178 108 Q 186 102, 194 108" fill="none" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round"/>
                <text x="218" y="112" text-anchor="middle" fill="#bbf7d0" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">luft</text>
            </svg>`;
        case 'gr_hvad_sker_der_saa':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- 3 små pile i rækkefølge + stort spørgsmålstegn -->
                <path d="M 24 75 L 54 75" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="48,68 62,75 48,82" fill="#94a3b8"/>
                <path d="M 74 75 L 104 75" stroke="#7dd3fc" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="98,68 112,75 98,82" fill="#7dd3fc"/>
                <path d="M 124 75 L 154 75" stroke="#38bdf8" stroke-width="3.8" stroke-linecap="round"/>
                <polygon points="148,68 162,75 148,82" fill="#38bdf8"/>
                <!-- Stort spørgsmålstegn -->
                <circle cx="206" cy="75" r="32" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="3"/>
                <text x="206" y="89" text-anchor="middle" fill="#fde047" font-size="40" font-weight="900">?</text>
            </svg>`;
        case 'gr_ikke_negation':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="44" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="5"/>
                <line x1="99" y1="44" x2="161" y2="106" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
                <line x1="161" y1="44" x2="99" y2="106" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
            </svg>`;
        case 'gr_skal_future':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="24" y1="82" x2="236" y2="82" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
                <!-- NU -->
                <line x1="64" y1="54" x2="64" y2="106" stroke="#64748b" stroke-width="2" stroke-dasharray="3 3"/>
                <circle cx="64" cy="82" r="9" fill="#64748b" stroke="#cbd5e1" stroke-width="2"/>
                <text x="64" y="46" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="800">NU</text>
                <!-- Fremtidspil -> -->
                <path d="M 78 82 L 180 82" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
                <polygon points="174,73 192,82 174,91" fill="#38bdf8"/>
                <circle cx="204" cy="82" r="11" fill="#0284c7" stroke="#7dd3fc" stroke-width="2.5"/>
                <text x="204" y="116" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="900">FREMTID →</text>
            </svg>`;
        case 'gr_mund_toner':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Profil-ansigt med åben syngende mund -->
                <path d="M 48 34 C 76 34, 88 52, 86 70 L 96 78 L 84 84 C 86 96, 80 108, 66 114 L 48 118" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="72" cy="58" r="3" fill="#e2e8f0"/>
                <!-- Åben mund -->
                <ellipse cx="86" cy="88" rx="9" ry="7" fill="rgba(248,113,113,0.45)" stroke="#fca5a5" stroke-width="2.2"/>
                <!-- Musiknoder der svæver ud af munden -->
                <path d="M 110 88 Q 130 78, 146 66" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="4 3"/>
                <!-- Node 1 -->
                <ellipse cx="132" cy="76" rx="7" ry="5" transform="rotate(-18 132 76)" fill="#fbbf24"/>
                <line x1="138" y1="74" x2="138" y2="44" stroke="#fbbf24" stroke-width="2.8"/>
                <path d="M 138 44 Q 150 48, 148 58" fill="none" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
                <!-- Dobbelt-node 2 -->
                <ellipse cx="170" cy="64" rx="7" ry="5" transform="rotate(-18 170 64)" fill="#38bdf8"/>
                <line x1="176" y1="62" x2="176" y2="34" stroke="#38bdf8" stroke-width="2.8"/>
                <ellipse cx="198" cy="56" rx="7" ry="5" transform="rotate(-18 198 56)" fill="#38bdf8"/>
                <line x1="204" y1="54" x2="204" y2="28" stroke="#38bdf8" stroke-width="2.8"/>
                <line x1="176" y1="34" x2="204" y2="28" stroke="#38bdf8" stroke-width="4"/>
                <!-- Node 3 -->
                <ellipse cx="220" cy="92" rx="7" ry="5" transform="rotate(-18 220 92)" fill="#4ade80"/>
                <line x1="226" y1="90" x2="226" y2="62" stroke="#4ade80" stroke-width="2.8"/>
                <path d="M 226 62 Q 238 66, 236 76" fill="none" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
                <text x="166" y="138" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="12.5" font-weight="800">julesange</text>
            </svg>`;
        case 'gr_naeste_morgen':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Aften/nat (måne) til venstre -->
                <rect x="16" y="18" width="88" height="110" rx="10" fill="rgba(30,41,59,0.7)" stroke="#475569" stroke-width="2"/>
                <path d="M 64 44 A 16 16 0 1 0 76 68 A 12 12 0 1 1 64 44 Z" fill="#94a3b8"/>
                <circle cx="40" cy="44" r="2" fill="#cbd5e1"/><circle cx="82" cy="40" r="2" fill="#cbd5e1"/>
                <text x="60" y="114" text-anchor="middle" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">nat</text>
                <!-- Pil til næste morgen -->
                <line x1="110" y1="73" x2="140" y2="73" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="136,66 148,73 136,80" fill="#38bdf8"/>
                <!-- Næste morgen (solopgang) til højre -->
                <rect x="154" y="18" width="90" height="110" rx="10" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2.5"/>
                <line x1="168" y1="80" x2="230" y2="80" stroke="#fbbf24" stroke-width="2.2"/>
                <path d="M 181 80 A 18 18 0 0 1 217 80 Z" fill="#fbbf24"/>
                <line x1="199" y1="44" x2="199" y2="54" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
                <line x1="176" y1="54" x2="183" y2="60" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
                <line x1="222" y1="54" x2="215" y2="60" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
                <text x="199" y="114" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">næste morgen</text>
            </svg>`;
        case 'gr_trae_taenke_spm':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Grantræ til venstre -->
                <polygon points="60,44 42,80 51,80 34,112 86,112 69,80 78,80" fill="rgba(74,222,128,0.34)" stroke="#4ade80" stroke-width="2.2"/>
                <line x1="60" y1="112" x2="60" y2="122" stroke="#86efac" stroke-width="3.5"/>
                <text x="60" y="140" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">tænkte</text>
                <!-- Tankeboble med stort spørgsmålstegn -->
                <circle cx="96" cy="78" r="4" fill="#cbd5e1"/>
                <circle cx="110" cy="66" r="6" fill="#e2e8f0"/>
                <rect x="124" y="18" width="116" height="82" rx="32" fill="rgba(56,189,248,0.16)" stroke="#7dd3fc" stroke-width="2.6"/>
                <text x="182" y="72" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="42" font-weight="900">?</text>
                <text x="182" y="124" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">Hvad betyder det?</text>
            </svg>`;
        case 'gr_hvem_er_du':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Spørger (lille prik) peger på ukendt person/væsen med ? -->
                <circle cx="48" cy="84" r="12" fill="rgba(148,163,184,0.3)" stroke="#cbd5e1" stroke-width="2.2"/>
                <line x1="68" y1="76" x2="124" y2="66" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="118,60 132,64 121,74" fill="#38bdf8"/>
                <!-- Ukendt figur med stort ? -->
                <circle cx="182" cy="46" r="22" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.6"/>
                <path d="M 148 110 C 148 80, 216 80, 216 110" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
                <text x="182" y="55" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="900">?</text>
                <text x="130" y="138" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="12.5" font-weight="800">Hvem er du?</text>
            </svg>`;
        case 'gr_hvor_fra':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Ukendt oprindelsessted (?) -->
                <rect x="22" y="30" width="70" height="68" rx="14" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2.6" stroke-dasharray="5 3"/>
                <text x="57" y="76" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="900">?</text>
                <text x="57" y="128" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">hvor fra?</text>
                <!-- Pil FRA (?) HEN TIL (HER) -->
                <line x1="100" y1="64" x2="164" y2="64" stroke="#38bdf8" stroke-width="3.8" stroke-linecap="round"/>
                <polygon points="158,55 174,64 158,73" fill="#38bdf8"/>
                <!-- Her (nuværende sted) -->
                <circle cx="206" cy="64" r="24" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2.6"/>
                <circle cx="206" cy="64" r="8" fill="#4ade80"/>
                <text x="206" y="128" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">her</text>
            </svg>`;
        case 'gr_trae_smiley_datid':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Grantræ til venstre -->
                <polygon points="54,28 38,62 47,62 30,94 78,94 61,62 70,62" fill="rgba(202,138,4,0.4)" stroke="#eab308" stroke-width="2.2"/>
                <!-- Tankeboble med glad smiley -->
                <circle cx="90" cy="58" r="3.5" fill="#cbd5e1"/>
                <circle cx="104" cy="48" r="5" fill="#e2e8f0"/>
                <rect x="120" y="12" width="116" height="72" rx="32" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2.4"/>
                <circle cx="178" cy="42" r="20" fill="rgba(251,191,36,0.3)" stroke="#fde047" stroke-width="2.2"/>
                <circle cx="171" cy="37" r="2.4" fill="#fef08a"/><circle cx="185" cy="37" r="2.4" fill="#fef08a"/>
                <path d="M 169 47 Q 178 56, 187 47" fill="none" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round"/>
                <text x="178" y="76" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">glædet mig</text>
                <!-- Datidspil før <- nu nederst -->
                <line x1="226" y1="114" x2="76" y2="114" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="82,108 68,114 82,120" fill="#f87171"/>
                <circle cx="58" cy="114" r="7" fill="#ef4444" stroke="#fca5a5" stroke-width="1.8"/>
                <line x1="226" y1="102" x2="226" y2="126" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                <text x="64" y="140" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">før</text>
                <text x="226" y="140" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">nu</text>
            </svg>`;
        case 'gr_dejlige_tider_boble':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <defs>
                    <clipPath id="grDejligeClip">
                        <rect x="106" y="10" width="138" height="78" rx="20"/>
                    </clipPath>
                </defs>
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Grantræet til venstre -->
                <polygon points="44,28 28,60 36,60 22,92 66,92 52,60 60,60" fill="rgba(202,138,4,0.42)" stroke="#eab308" stroke-width="2"/>
                <!-- Tankeboble med illustration af træets liv indeni -->
                <circle cx="76" cy="56" r="3.5" fill="#cbd5e1"/>
                <circle cx="90" cy="46" r="5" fill="#e2e8f0"/>
                <image href="assets/grantraeet_scene1.jpg" x="106" y="10" width="138" height="78" preserveAspectRatio="xMidYMid slice" clip-path="url(#grDejligeClip)"/>
                <rect x="106" y="64" width="138" height="24" fill="rgba(6, 15, 28, 0.80)" clip-path="url(#grDejligeClip)"/>
                <text x="175" y="80" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">dejlige tider</text>
                <rect x="106" y="10" width="138" height="78" rx="20" fill="none" stroke="#7dd3fc" stroke-width="2.4"/>
                <!-- Datidspil før <- nu nedenunder -->
                <line x1="230" y1="116" x2="90" y2="116" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="96,110 82,116 96,122" fill="#f87171"/>
                <circle cx="54" cy="116" r="15" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" stroke-width="2.2"/>
                <circle cx="49" cy="113" r="2" fill="#fef08a"/><circle cx="59" cy="113" r="2" fill="#fef08a"/>
                <path d="M 47 119 Q 54 126, 61 119" fill="none" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round"/>
                <line x1="230" y1="104" x2="230" y2="128" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                <text x="104" y="142" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">før</text>
                <text x="230" y="142" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">nu</text>
            </svg>`;
        case 'gr_saa_paa_sig_selv':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Grantræet i midten (gule/visne grene) -->
                <polygon points="104,18 84,54 94,54 74,92 134,92 114,54 124,54" fill="rgba(202,138,4,0.38)" stroke="#eab308" stroke-width="2.4"/>
                <!-- Øje på træet -->
                <path d="M 92 46 Q 104 36, 116 46 Q 104 56, 92 46 Z" fill="#0f172a" stroke="#7dd3fc" stroke-width="2"/>
                <circle cx="104" cy="46" r="3.5" fill="#38bdf8"/>
                <!-- Refleksiv blik-pil der buer ud og peger direkte tilbage på sig selv -->
                <path d="M 122 44 C 194 20, 206 94, 136 82" fill="none" stroke="#38bdf8" stroke-width="3.4" stroke-linecap="round"/>
                <polygon points="142,74 126,80 139,89" fill="#38bdf8"/>
                <text x="188" y="34" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">sig selv</text>
                <!-- Datidspil før <- nu nederst -->
                <line x1="226" y1="116" x2="72" y2="116" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                <polygon points="78,110 64,116 78,122" fill="#f87171"/>
                <circle cx="54" cy="116" r="6.5" fill="#ef4444" stroke="#fca5a5" stroke-width="1.8"/>
                <line x1="226" y1="104" x2="226" y2="128" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                <text x="64" y="142" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">så (før)</text>
                <text x="226" y="142" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">nu</text>
            </svg>`;
        case 'gr_der_stage':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <rect x="26" y="14" width="208" height="102" rx="12" fill="rgba(126,196,206,0.08)" stroke="#7ec4ce" stroke-width="2" stroke-dasharray="5 4"/>
                <!-- Ting 1: Grantræ -->
                <polygon points="74,38 56,74 66,74 50,100 98,100 82,74 92,74" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
                <line x1="74" y1="100" x2="74" y2="108" stroke="#86efac" stroke-width="3"/>
                <!-- Ting 2: Sol / objekt -->
                <circle cx="136" cy="46" r="13" fill="rgba(251,191,36,0.26)" stroke="#fbbf24" stroke-width="2"/>
                <rect x="122" y="76" width="28" height="24" rx="4" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/>
                <!-- Person -->
                <circle cx="192" cy="56" r="11" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
                <path d="M 176 98 C 176 80, 208 80, 208 98" fill="none" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round"/>
                <text x="130" y="138" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="12.5" font-weight="800">der</text>
            </svg>`;
        case 'gr_havde_own':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="48" fill="rgba(74,222,128,0.1)" stroke="#4ade80" stroke-width="2" stroke-dasharray="4 4"/>
                <polygon points="130,42 110,92 150,92" fill="rgba(74,222,128,0.38)" stroke="#86efac" stroke-width="2"/>
                <circle cx="96" cy="54" r="8" fill="#fbbf24"/>
                <circle cx="166" cy="58" r="7" fill="#38bdf8"/>
                <circle cx="162" cy="96" r="7" fill="#7ec4ce"/>
            </svg>`;
        case 'gr_frisk_luft':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <path d="M 38 42 Q 86 26, 134 42 T 218 36" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>
                <path d="M 48 68 Q 102 54, 152 68 T 226 64" fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M 34 94 Q 88 82, 140 94 T 212 88" fill="none" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
                <ellipse cx="196" cy="38" rx="9" ry="4.5" transform="rotate(-18 196 38)" fill="#4ade80"/>
                <ellipse cx="168" cy="90" rx="8" ry="4" transform="rotate(14 168 90)" fill="#86efac"/>
                <text x="130" y="132" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800">frisk luft</text>
            </svg>`;
        case 'gr_rundt_omkring':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="68" r="42" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4"/>
                <circle cx="130" cy="68" r="10" fill="#4ade80" stroke="#bbf7d0" stroke-width="2"/>
                <circle cx="130" cy="26" r="6.5" fill="#7ec4ce"/><circle cx="166" cy="47" r="6.5" fill="#7ec4ce"/>
                <circle cx="166" cy="89" r="6.5" fill="#7ec4ce"/><circle cx="130" cy="110" r="6.5" fill="#7ec4ce"/>
                <circle cx="94" cy="89" r="6.5" fill="#7ec4ce"/><circle cx="94" cy="47" r="6.5" fill="#7ec4ce"/>
                <text x="130" y="140" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">rundt om</text>
            </svg>`;
        case 'gr_men_contrast':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="130" y1="24" x2="130" y2="108" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4 4"/>
                <path d="M 116 54 L 56 54" stroke="#7ec4ce" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="62,46 46,54 62,62" fill="#7ec4ce"/>
                <path d="M 144 80 L 204 80" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="198,72 214,80 198,88" fill="#fbbf24"/>
                <text x="130" y="136" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800">men</text>
            </svg>`;
        case 'gr_travlt':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="42" y1="60" x2="78" y2="60" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
                <line x1="30" y1="76" x2="74" y2="76" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                <line x1="48" y1="92" x2="78" y2="92" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
                <circle cx="144" cy="75" r="34" fill="rgba(248,113,113,0.14)" stroke="#f87171" stroke-width="3"/>
                <path d="M 144 52 L 144 75 L 164 82" fill="none" stroke="#fecaca" stroke-width="3" stroke-linecap="round"/>
                <path d="M 192 60 L 210 75 L 192 90" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
        case 'gr_rolig':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="34" fill="rgba(74,222,128,0.1)" stroke="#4ade80" stroke-width="2.5"/>
                <path d="M 130 56 L 130 75 L 144 75" fill="none" stroke="#86efac" stroke-width="2.8" stroke-linecap="round"/>
            </svg>`;
        case 'gr_blive_change':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="64" cy="75" r="14" fill="rgba(148,163,184,0.22)" stroke="#94a3b8" stroke-width="2.2"/>
                <path d="M 88 75 L 142 75" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
                <polygon points="136,68 150,75 136,82" fill="#7ec4ce"/>
                <circle cx="190" cy="75" r="28" fill="rgba(74,222,128,0.26)" stroke="#4ade80" stroke-width="2.8"/>
            </svg>`;
        case 'gr_s1_ud_over_hele_verden_bubble':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <defs>
                    <clipPath id="gr-verden-bubble-clip">
                        <rect x="82" y="12" width="168" height="124" rx="18"/>
                    </clipPath>
                </defs>
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Lille træ der drømmer (samme figur som i "bare jeg var") -->
                <polygon points="32,74 18,118 46,118" fill="#4ade80" stroke="#fde047" stroke-width="1.4"/>
                <text x="32" y="135" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800">nu (lille)</text>
                <!-- Tankeboble-prikker -->
                <circle cx="56" cy="96" r="3.6" fill="#cbd5e1"/>
                <circle cx="69" cy="84" r="5.5" fill="#e2e8f0"/>
                <!-- Billedet af hele verden inde i tankeboblen -->
                <image href="assets/grantraeet_s1/hele_verden.jpg" x="82" y="12" width="168" height="124" preserveAspectRatio="xMidYMid slice" clip-path="url(#gr-verden-bubble-clip)"/>
                <rect x="82" y="108" width="168" height="28" fill="rgba(6, 15, 28, 0.82)" clip-path="url(#gr-verden-bubble-clip)"/>
                <text x="166" y="126" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">ud over hele verden</text>
                <rect x="82" y="12" width="168" height="124" rx="18" fill="none" stroke="#7dd3fc" stroke-width="2.4"/>
            </svg>`;
        case 'gr_s1_taenkte_bubble':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Det lille grantræ der tænker -->
                <polygon points="36,72 22,114 50,114" fill="#4ade80" stroke="#fde047" stroke-width="1.4"/>
                <text x="36" y="132" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">tænkte</text>
                <!-- Tankeboble-prikker -->
                <circle cx="62" cy="88" r="4" fill="#7ec4ce"/>
                <circle cx="75" cy="76" r="6" fill="#7ec4ce"/>
                <!-- Tankeboble med diagrammet fra "Det havde en god plads" -->
                <rect x="86" y="14" width="164" height="106" rx="22" fill="rgba(126,196,206,0.12)" stroke="#7ec4ce" stroke-width="2"/>
                <!-- Mini-diagram: det -> sol, frisk luft, god plads -->
                <circle cx="112" cy="67" r="12" fill="#15803d" stroke="#fde047" stroke-width="1.8"/>
                <polygon points="112,59 106,73 118,73" fill="#86efac"/>
                <line x1="125" y1="62" x2="156" y2="42" stroke="#4ade80" stroke-width="2"/>
                <line x1="125" y1="67" x2="156" y2="67" stroke="#4ade80" stroke-width="2"/>
                <line x1="125" y1="72" x2="156" y2="92" stroke="#4ade80" stroke-width="2"/>
                <circle cx="166" cy="42" r="5" fill="#fbbf24"/>
                <text x="176" y="46" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">sol</text>
                <path d="M 160 67 Q 166 62, 172 67" fill="none" stroke="#7dd3fc" stroke-width="2.2" stroke-linecap="round"/>
                <text x="176" y="71" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">frisk luft</text>
                <rect x="160" y="87" width="12" height="9" rx="2" fill="rgba(74,222,128,0.45)" stroke="#4ade80" stroke-width="1.4"/>
                <text x="176" y="96" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">god plads</text>
                <!-- Stort tydeligt kryds hen over tankeboblen -->
                <line x1="100" y1="26" x2="236" y2="108" stroke="#f87171" stroke-width="4.2" stroke-linecap="round" stroke-opacity="0.82"/>
                <line x1="236" y1="26" x2="100" y2="108" stroke="#f87171" stroke-width="4.2" stroke-linecap="round" stroke-opacity="0.82"/>
                <text x="168" y="138" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">slet ikke</text>
            </svg>`;
        case 'gr_taenkte_bubble':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="76" cy="84" r="16" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>
                <path d="M 54 118 C 54 102, 98 102, 98 118" fill="none" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/>
                <text x="76" y="138" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">tænkte</text>
                <circle cx="108" cy="74" r="5" fill="#7ec4ce"/>
                <circle cx="124" cy="60" r="7.5" fill="#7ec4ce"/>
                <ellipse cx="172" cy="46" rx="44" ry="26" fill="rgba(126,196,206,0.18)" stroke="#7ec4ce" stroke-width="2.4"/>
                <polygon points="172,31 160,55 184,55" fill="#4ade80"/>
            </svg>`;
        case 'gr_grow_bars':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="36" y1="122" x2="224" y2="122" stroke="#334155" stroke-width="2"/>
                <polygon points="72,92 56,122 88,122" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
                <polygon points="130,64 108,122 152,122" fill="rgba(74,222,128,0.42)" stroke="#4ade80" stroke-width="2"/>
                <polygon points="194,28 164,122 224,122" fill="rgba(74,222,128,0.62)" stroke="#86efac" stroke-width="2.4"/>
                <path d="M 64 76 L 170 28" stroke="#7ec4ce" stroke-width="2.5" stroke-linecap="round"/>
                <polygon points="164,23 177,25 169,35" fill="#7ec4ce"/>
            </svg>`;
        case 'gr_stay_small':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="36" y1="122" x2="224" y2="122" stroke="#334155" stroke-width="2"/>
                <polygon points="72,92 56,122 88,122" fill="rgba(148,163,184,0.2)" stroke="#64748b" stroke-width="2"/>
                <polygon points="130,92 114,122 146,122" fill="rgba(148,163,184,0.2)" stroke="#64748b" stroke-width="2"/>
                <polygon points="188,92 172,122 204,122" fill="rgba(148,163,184,0.2)" stroke="#64748b" stroke-width="2"/>
                <line x1="56" y1="84" x2="204" y2="84" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 4"/>
            </svg>`;
        case 'gr_neg_no':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="38" fill="rgba(248,113,113,0.14)" stroke="#f87171" stroke-width="3"/>
                <line x1="112" y1="57" x2="148" y2="93" stroke="#fca5a5" stroke-width="4" stroke-linecap="round"/>
                <line x1="148" y1="57" x2="112" y2="93" stroke="#fca5a5" stroke-width="4" stroke-linecap="round"/>
            </svg>`;
        case 'gr_pos_yes':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="38" fill="rgba(74,222,128,0.14)" stroke="#4ade80" stroke-width="3"/>
                <polyline points="110,76 124,90 152,60" fill="none" stroke="#86efac" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
        case 'gr_dir_out':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <rect x="46" y="42" width="90" height="66" rx="10" fill="rgba(56,189,248,0.08)" stroke="#64748b" stroke-width="2.2"/>
                <circle cx="196" cy="75" r="14" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.5"/>
                <path d="M 104 75 L 174 75" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>
                <polygon points="168,68 180,75 168,82" fill="#7dd3fc"/>
            </svg>`;
        case 'gr_dir_in':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <rect x="124" y="34" width="90" height="66" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.4"/>
                <circle cx="169" cy="67" r="14" fill="rgba(56,189,248,0.35)" stroke="#bae6fd" stroke-width="2.5"/>
                <path d="M 48 67 L 146 67" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>
                <polygon points="140,60 152,67 140,74" fill="#7dd3fc"/>
                <text x="130" y="134" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">ind / inde</text>
            </svg>`;
        case 'gr_many_dots':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="84" cy="44" r="10.5" fill="#7ec4ce"/><circle cx="116" cy="40" r="10.5" fill="#7ec4ce"/><circle cx="148" cy="44" r="10.5" fill="#7ec4ce"/><circle cx="178" cy="48" r="10.5" fill="#7ec4ce"/>
                <circle cx="96" cy="74" r="10.5" fill="#bae6fd"/><circle cx="130" cy="70" r="10.5" fill="#bae6fd"/><circle cx="164" cy="76" r="10.5" fill="#bae6fd"/>
                <circle cx="112" cy="100" r="10.5" fill="#7ec4ce"/><circle cx="148" cy="100" r="10.5" fill="#7ec4ce"/>
                <text x="130" y="136" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">mange / alle</text>
            </svg>`;
        case 'gr_one_dot':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="15" fill="none" stroke="#64748b" stroke-width="2.5"/>
                <circle cx="130" cy="75" r="7" fill="#94a3b8"/>
            </svg>`;
        case 's2_cause_for':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="72" cy="75" r="24" fill="rgba(126,196,206,0.16)" stroke="#7ec4ce" stroke-width="2.5"/>
                <circle cx="72" cy="75" r="7" fill="#7ec4ce"/>
                <path d="M 102 75 L 154 75" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
                <polygon points="150,68 164,75 150,82" fill="#7ec4ce"/>
                <circle cx="192" cy="75" r="24" fill="rgba(126,196,206,0.22)" stroke="#e2e8f0" stroke-width="2.5"/>
                <circle cx="192" cy="75" r="9" fill="#e2e8f0"/>
            </svg>`;
        case 's2_no_link':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="72" cy="75" r="22" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
                <line x1="120" y1="62" x2="140" y2="88" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="140" y1="62" x2="120" y2="88" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="192" cy="75" r="22" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
            </svg>`;
        case 's2_turn_around':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <path d="M 88 92 A 42 42 0 1 1 170 92" fill="none" stroke="#7ec4ce" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="80,82 88,98 100,85" fill="#7ec4ce"/>
                <circle cx="130" cy="78" r="10" fill="#e2e8f0"/>
            </svg>`;
        case 's2_give_to':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="62" cy="64" r="13" fill="none" stroke="#94a3b8" stroke-width="2.2"/>
                <path d="M 44 102 C 44 86, 80 86, 80 102" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M 92 75 Q 130 46 168 75" fill="none" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
                <polygon points="163,67 175,78 159,80" fill="#7ec4ce"/>
                <rect x="118" y="42" width="20" height="20" rx="4" fill="rgba(126,196,206,0.28)" stroke="#7ec4ce" stroke-width="2"/>
                <circle cx="198" cy="64" r="13" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
                <path d="M 180 102 C 180 86, 216 86, 216 102" fill="none" stroke="#e2e8f0" stroke-width="2.4" stroke-linecap="round"/>
            </svg>`;
        case 's2_one_day':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <g fill="rgba(51,65,85,0.45)" stroke="#475569" stroke-width="2">
                        <rect x="20" y="54" width="26" height="42" rx="5"/>
                        <rect x="54" y="54" width="26" height="42" rx="5"/>
                        <rect x="88" y="54" width="26" height="42" rx="5"/>
                        <rect x="156" y="54" width="26" height="42" rx="5"/>
                        <rect x="190" y="54" width="26" height="42" rx="5"/>
                    </g>
                    <rect x="122" y="42" width="26" height="66" rx="6" fill="#fde047" stroke="#38bdf8" stroke-width="2.5"/>
                    <circle cx="135" cy="24" r="6" fill="#fde047"/>
                </svg>
            `;
        case 's2_all_days':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <g fill="rgba(251,146,60,0.45)" stroke="#fb923c" stroke-width="2">
                        <rect x="20" y="54" width="26" height="42" rx="5"/>
                        <rect x="54" y="54" width="26" height="42" rx="5"/>
                        <rect x="88" y="54" width="26" height="42" rx="5"/>
                        <rect x="122" y="54" width="26" height="42" rx="5"/>
                        <rect x="156" y="54" width="26" height="42" rx="5"/>
                        <rect x="190" y="54" width="26" height="42" rx="5"/>
                    </g>
                </svg>
            `;
        case 's2_har_sagt':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <!-- Konge-krone ved fortidspunkt + lydbølger -->
                    <polygon points="48,54 53,42 64,50 75,42 80,54" fill="#fde047"/>
                    <path d="M 92 40 Q 104 52 92 64" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 102 33 Q 118 52 102 71" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
                    <!-- Perfektum-tidslinje: før → gælder stadig NU -->
                    <line x1="22" y1="112" x2="216" y2="112" stroke="#475569" stroke-width="3"/>
                    <line x1="64" y1="112" x2="180" y2="112" stroke="#fde047" stroke-width="4"/>
                    <polygon points="178,105 192,112 178,119" fill="#fde047"/>
                    <circle cx="64" cy="112" r="8" fill="#fde047"/>
                    <line x1="192" y1="92" x2="192" y2="132" stroke="#38bdf8" stroke-width="3"/>
                    <circle cx="192" cy="112" r="7" fill="#38bdf8"/>
                </svg>
            `;
        case 's2_ikke_sagt':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="120" cy="64" r="24" fill="none" stroke="#fb923c" stroke-width="3" stroke-dasharray="5,4"/>
                    <line x1="102" y1="82" x2="138" y2="46" stroke="#fb923c" stroke-width="3.5"/>
                    <line x1="22" y1="116" x2="216" y2="116" stroke="#475569" stroke-width="2.5" stroke-dasharray="5,5"/>
                </svg>
            `;
        case 's2_finde_mand':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <!-- Prinsesse-node til venstre + fremtidspil mod mål -->
                    <circle cx="52" cy="75" r="18" fill="rgba(244,114,182,0.25)" stroke="#f472b6" stroke-width="3"/>
                    <line x1="76" y1="75" x2="142" y2="75" stroke="#fde047" stroke-width="3.5" stroke-dasharray="6,4"/>
                    <polygon points="140,68 154,75 140,82" fill="#fde047"/>
                    <!-- Mål: Par med to sammenkoblede cirkler -->
                    <circle cx="176" cy="75" r="16" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="3"/>
                    <circle cx="198" cy="75" r="16" fill="rgba(253,224,71,0.25)" stroke="#fde047" stroke-width="3"/>
                </svg>
            `;
        case 's2_blive_alene':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="80" cy="75" r="18" fill="rgba(148,163,184,0.2)" stroke="#94a3b8" stroke-width="2.5"/>
                    <circle cx="164" cy="75" r="20" fill="none" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="5,4"/>
                    <line x1="148" y1="91" x2="180" y2="59" stroke="#fb923c" stroke-width="3"/>
                </svg>
            `;
        case 's2_taler_bedst':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <!-- 3 stigende søjler: god → bedre → BEDST -->
                    <rect x="36" y="96" width="32" height="34" rx="4" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>
                    <rect x="82" y="72" width="32" height="58" rx="4" fill="#0369a1" stroke="#38bdf8" stroke-width="2"/>
                    <rect x="128" y="42" width="36" height="88" rx="5" fill="#ca8a04" stroke="#fde047" stroke-width="3"/>
                    <!-- Krone over den højeste søjle -->
                    <polygon points="134,34 138,22 146,30 154,22 158,34" fill="#fde047"/>
                    <!-- Talebølger ud fra nr. 1 -->
                    <path d="M 176 58 Q 190 74 176 90" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 188 48 Q 208 74 188 100" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
                </svg>
            `;
        case 's2_taler_daarligst':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <rect x="44" y="108" width="34" height="22" rx="4" fill="rgba(251,146,60,0.45)" stroke="#fb923c" stroke-width="2"/>
                    <rect x="92" y="42" width="34" height="88" rx="5" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="4,4"/>
                    <line x1="158" y1="62" x2="188" y2="92" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                    <line x1="188" y1="62" x2="158" y2="92" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                </svg>
            `;
        case 's2_taber':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="120" cy="75" r="32" fill="none" stroke="#fb923c" stroke-width="3" stroke-dasharray="6,4"/>
                    <line x1="100" y1="55" x2="140" y2="95" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                    <line x1="140" y1="55" x2="100" y2="95" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                </svg>
            `;
        // --- SÆTNING 3 (Linje 2) ---
        case 's3_stolt':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="105" cy="50" r="15" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="3"/>
                    <path d="M 80 114 Q 105 78 130 114" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="3"/>
                    <polygon points="92,28 97,16 105,24 113,16 118,28" fill="#fde047"/>
                    <line x1="142" y1="70" x2="142" y2="30" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="135,34 142,20 149,34" fill="#fde047"/>
                    <path d="M 164 42 Q 178 58 164 74" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 176 34 Q 196 58 176 82" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
                    <text x="120" y="139" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="12.5" font-weight="800">stolt</text>
                </svg>
            `;
        case 's3_genert':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="115" cy="82" r="14" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" stroke-width="2.5"/>
                    <path d="M 96 126 Q 115 104 134 126" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
                    <line x1="154" y1="54" x2="154" y2="94" stroke="#fb923c" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="147,90 154,104 161,90" fill="#fb923c"/>
                </svg>
            `;
        case 'gr_s1_vred_smiley':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#141a22"/>
                    <!-- Vredt ansigt -->
                    <circle cx="120" cy="64" r="38" fill="rgba(239,68,68,0.18)" stroke="#f87171" stroke-width="3.2"/>
                    <!-- Rynkede øjenbryn -->
                    <line x1="97" y1="48" x2="113" y2="56" stroke="#fca5a5" stroke-width="3.4" stroke-linecap="round"/>
                    <line x1="143" y1="48" x2="127" y2="56" stroke="#fca5a5" stroke-width="3.4" stroke-linecap="round"/>
                    <!-- Øjne -->
                    <circle cx="106" cy="61" r="3.8" fill="#fef2f2"/>
                    <circle cx="134" cy="61" r="3.8" fill="#fef2f2"/>
                    <!-- Sur mund -->
                    <path d="M 103 84 Q 120 71, 137 84" fill="none" stroke="#f87171" stroke-width="3.4" stroke-linecap="round"/>
                    <!-- Mærkat -->
                    <text x="120" y="130" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800">vred / vredt</text>
                </svg>
            `;
        case 'gr_s1_sagde_lytte':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="52" cy="68" r="18" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="3"/>
                    <path d="M 82 50 Q 96 68 82 86" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 94 38 Q 114 68 94 98" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
                    <text x="86" y="128" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800">sagde</text>
                    <circle cx="156" cy="46" r="12" fill="rgba(253,224,71,0.2)" stroke="#fde047" stroke-width="2.4"/>
                    <circle cx="192" cy="74" r="15" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.4"/>
                    <circle cx="154" cy="96" r="10.5" fill="rgba(43,110,120,0.4)" stroke="#7ec4ce" stroke-width="2.4"/>
                    <text x="172" y="128" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800">lytte</text>
                </svg>
            `;
        case 's3_kan_tale':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="58" cy="76" r="18" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="3"/>
                    <path d="M 88 58 Q 102 76 88 94" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 100 46 Q 120 76 100 106" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
                    <circle cx="154" cy="52" r="13" fill="rgba(253,224,71,0.2)" stroke="#fde047" stroke-width="2.5"/>
                    <circle cx="188" cy="82" r="16" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.5"/>
                    <circle cx="150" cy="104" r="11" fill="rgba(43,110,120,0.4)" stroke="#7ec4ce" stroke-width="2.5"/>
                </svg>
            `;
        case 's3_kompliceret':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <g stroke="#38bdf8" stroke-width="2.2" opacity="0.85">
                        <line x1="56" y1="42" x2="120" y2="34"/><line x1="120" y1="34" x2="184" y2="50"/>
                        <line x1="56" y1="42" x2="88" y2="88"/><line x1="120" y1="34" x2="152" y2="84"/>
                        <line x1="184" y1="50" x2="152" y2="84"/><line x1="88" y1="88" x2="152" y2="84"/>
                        <line x1="88" y1="88" x2="62" y2="120"/><line x1="152" y1="84" x2="182" y2="118"/>
                        <line x1="62" y1="120" x2="124" y2="116"/><line x1="124" y1="116" x2="182" y2="118"/>
                        <line x1="56" y1="42" x2="152" y2="84"/><line x1="120" y1="34" x2="88" y2="88"/>
                    </g>
                    <g fill="#fde047" stroke="#0b1326" stroke-width="2">
                        <circle cx="56" cy="42" r="9"/><circle cx="120" cy="34" r="11"/><circle cx="184" cy="50" r="9"/>
                        <circle cx="88" cy="88" r="10"/><circle cx="152" cy="84" r="11"/>
                        <circle cx="62" cy="120" r="8"/><circle cx="124" cy="116" r="9"/><circle cx="182" cy="118" r="8"/>
                    </g>
                </svg>
            `;
        case 's3_enkelt':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <line x1="70" y1="75" x2="170" y2="75" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="70" cy="75" r="9" fill="#fb923c"/>
                    <circle cx="170" cy="75" r="9" fill="#fb923c"/>
                </svg>
            `;
        // --- SÆTNING 4 (Linje 3) ---
        case 's4_frem':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="52" cy="54" r="11" fill="rgba(148,163,184,0.22)" stroke="#64748b" stroke-width="2"/>
                    <circle cx="52" cy="96" r="11" fill="rgba(148,163,184,0.22)" stroke="#64748b" stroke-width="2"/>
                    <line x1="78" y1="75" x2="152" y2="75" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="150,67 166,75 150,83" fill="#fde047"/>
                    <circle cx="186" cy="75" r="16" fill="#fde047" stroke="#38bdf8" stroke-width="3"/>
                </svg>
            `;
        case 's4_tilbage':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="58" cy="75" r="15" fill="rgba(251,146,60,0.3)" stroke="#fb923c" stroke-width="2.5"/>
                    <line x1="164" y1="75" x2="90" y2="75" stroke="#fb923c" stroke-width="3.5" stroke-dasharray="5,4"/>
                    <polygon points="92,67 76,75 92,83" fill="#fb923c"/>
                    <circle cx="182" cy="75" r="13" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4,4"/>
                </svg>
            `;
        case 's4_glad':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="120" cy="75" r="42" fill="rgba(253,224,71,0.14)" stroke="#fde047" stroke-width="3.5"/>
                    <circle cx="104" cy="64" r="4.5" fill="#fde047"/>
                    <circle cx="136" cy="64" r="4.5" fill="#fde047"/>
                    <path d="M 98 84 Q 120 106 142 84" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
                </svg>
            `;
        case 's4_ked':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="120" cy="75" r="42" fill="rgba(148,163,184,0.1)" stroke="#94a3b8" stroke-width="3"/>
                    <circle cx="104" cy="64" r="4" fill="#94a3b8"/>
                    <circle cx="136" cy="64" r="4" fill="#94a3b8"/>
                    <path d="M 98 98 Q 120 78 142 98" fill="none" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                </svg>
            `;
        case 's4_ogsaa':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="56" cy="52" r="14" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="2.5"/>
                    <line x1="76" y1="52" x2="170" y2="66" stroke="#38bdf8" stroke-width="3"/>
                    <circle cx="56" cy="100" r="14" fill="#fde047" stroke="#38bdf8" stroke-width="2.5"/>
                    <line x1="76" y1="100" x2="170" y2="82" stroke="#fde047" stroke-width="3.5"/>
                    <polygon points="168,75 184,78 169,88" fill="#fde047"/>
                    <circle cx="196" cy="75" r="14" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="2.5"/>
                </svg>
            `;
        case 's4_kun_en':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="56" cy="52" r="14" fill="rgba(148,163,184,0.25)" stroke="#94a3b8" stroke-width="2.5"/>
                    <line x1="76" y1="52" x2="174" y2="52" stroke="#94a3b8" stroke-width="3"/>
                    <polygon points="172,46 186,52 172,58" fill="#94a3b8"/>
                    <circle cx="56" cy="104" r="14" fill="none" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="4,3"/>
                    <line x1="82" y1="94" x2="104" y2="114" stroke="#fb923c" stroke-width="3"/>
                    <line x1="104" y1="94" x2="82" y2="114" stroke="#fb923c" stroke-width="3"/>
                </svg>
            `;
        case 's4_mange_sange':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <g stroke="#fde047" stroke-width="3" fill="#fde047">
                        <circle cx="52" cy="96" r="7"/><line x1="59" y1="96" x2="59" y2="52"/>
                        <circle cx="88" cy="88" r="7"/><line x1="95" y1="88" x2="95" y2="44"/>
                        <line x1="59" y1="52" x2="95" y2="44" stroke-width="4.5"/>
                    </g>
                    <g stroke="#38bdf8" stroke-width="3" fill="#38bdf8">
                        <circle cx="136" cy="76" r="7"/><line x1="143" y1="76" x2="143" y2="34"/>
                        <circle cx="176" cy="68" r="7"/><line x1="183" y1="68" x2="183" y2="26"/>
                        <line x1="143" y1="34" x2="183" y2="26" stroke-width="4.5"/>
                    </g>
                    <g stroke="#7ec4ce" stroke-width="2.5" fill="#7ec4ce">
                        <circle cx="146" cy="118" r="6"/><line x1="152" y1="118" x2="152" y2="84"/>
                        <circle cx="192" cy="110" r="6"/><line x1="198" y1="110" x2="198" y2="76"/>
                        <line x1="152" y1="84" x2="198" y2="76" stroke-width="3.5"/>
                    </g>
                </svg>
            `;
        case 's4_ingen_sange':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="114" cy="92" r="9" fill="none" stroke="#64748b" stroke-width="2.5"/>
                    <line x1="123" y1="92" x2="123" y2="48" stroke="#64748b" stroke-width="2.5"/>
                    <line x1="88" y1="108" x2="152" y2="42" stroke="#fb923c" stroke-width="4" stroke-linecap="round"/>
                </svg>
            `;
        case 's4_aldrig':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <g fill="rgba(51,65,85,0.3)" stroke="#475569" stroke-width="2" stroke-dasharray="4,3">
                        <rect x="20" y="54" width="26" height="42" rx="5"/>
                        <rect x="54" y="54" width="26" height="42" rx="5"/>
                        <rect x="88" y="54" width="26" height="42" rx="5"/>
                        <rect x="122" y="54" width="26" height="42" rx="5"/>
                        <rect x="156" y="54" width="26" height="42" rx="5"/>
                        <rect x="190" y="54" width="26" height="42" rx="5"/>
                    </g>
                    <line x1="30" y1="108" x2="210" y2="42" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                </svg>
            `;
        case 's4_god_til':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="146" cy="75" r="42" fill="none" stroke="#38bdf8" stroke-width="3" opacity="0.5"/>
                    <circle cx="146" cy="75" r="25" fill="none" stroke="#38bdf8" stroke-width="3"/>
                    <circle cx="146" cy="75" r="10" fill="#fde047"/>
                    <line x1="36" y1="75" x2="132" y2="75" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="128,67 144,75 128,83" fill="#fde047"/>
                </svg>
            `;
        case 's4_svaer':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="152" cy="75" r="38" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5,4"/>
                    <circle cx="152" cy="75" r="12" fill="none" stroke="#64748b" stroke-width="2"/>
                    <path d="M 34 86 Q 82 96 108 118" fill="none" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="102,122 118,124 110,110" fill="#fb923c"/>
                </svg>
            `;
        // --- SÆTNING 5 (Linje 4) ---
        case 's5_proever':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="48" cy="102" r="14" fill="#fde047" stroke="#38bdf8" stroke-width="2.5"/>
                    <rect x="108" y="82" width="14" height="44" rx="4" fill="#475569"/>
                    <path d="M 64 96 Q 115 24 176 62" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="172,54 188,67 170,70" fill="#fde047"/>
                    <circle cx="196" cy="74" r="13" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="3"/>
                </svg>
            `;
        case 's5_giver_op':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="62" cy="102" r="14" fill="rgba(148,163,184,0.25)" stroke="#94a3b8" stroke-width="2.5"/>
                    <rect x="114" y="42" width="14" height="84" rx="4" fill="#fb923c" opacity="0.65"/>
                    <line x1="78" y1="102" x2="104" y2="102" stroke="#fb923c" stroke-width="3" stroke-dasharray="4,4"/>
                </svg>
            `;
        case 's5_raabte':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="62" cy="75" r="20" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="3.5"/>
                    <path d="M 96 54 Q 114 75 96 96" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <path d="M 116 38 Q 144 75 116 112" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
                    <path d="M 140 24 Q 178 75 140 126" fill="none" stroke="#7ec4ce" stroke-width="3.5" stroke-linecap="round"/>
                </svg>
            `;
        case 's5_hviskede':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="88" cy="75" r="16" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" stroke-width="2.5"/>
                    <path d="M 116 68 Q 124 75 116 82" fill="none" stroke="#fb923c" stroke-width="2" stroke-dasharray="3,3"/>
                </svg>
            `;
        // --- SÆTNING 6 (Linje 5) ---
        case 's6_ryste_hoved':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="120" cy="75" r="28" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="3"/>
                    <line x1="78" y1="75" x2="36" y2="75" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="40,67 24,75 40,83" fill="#fde047"/>
                    <line x1="162" y1="75" x2="204" y2="75" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="200,67 216,75 200,83" fill="#fde047"/>
                </svg>
            `;
        case 's6_nikke':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="120" cy="75" r="26" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" stroke-width="2.5"/>
                    <line x1="120" y1="40" x2="120" y2="18" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="113,22 120,10 127,22" fill="#fb923c"/>
                    <line x1="120" y1="110" x2="120" y2="132" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="113,128 120,140 127,128" fill="#fb923c"/>
                </svg>
            `;
        case 's6_svarede':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <rect x="26" y="34" width="76" height="40" rx="10" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.5"/>
                    <rect x="138" y="76" width="76" height="40" rx="10" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="3"/>
                    <path d="M 108 54 Q 134 54 146 72" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4,3"/>
                    <path d="M 132 96 Q 94 96 74 82" fill="none" stroke="#fde047" stroke-width="3.5"/>
                    <polygon points="79,77 65,77 73,88" fill="#fde047"/>
                </svg>
            `;
        case 's6_tilladelse':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <line x1="120" y1="26" x2="120" y2="50" stroke="#7ec4ce" stroke-width="5" stroke-linecap="round"/>
                    <line x1="120" y1="100" x2="120" y2="124" stroke="#7ec4ce" stroke-width="5" stroke-linecap="round"/>
                    <line x1="46" y1="75" x2="180" y2="75" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
                    <polygon points="176,66 196,75 176,84" fill="#fde047"/>
                </svg>
            `;
        case 's6_forbud':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <line x1="128" y1="24" x2="128" y2="126" stroke="#fb923c" stroke-width="6" stroke-linecap="round"/>
                    <circle cx="76" cy="75" r="22" fill="none" stroke="#fb923c" stroke-width="3.5"/>
                    <line x1="60" y1="91" x2="92" y2="59" stroke="#fb923c" stroke-width="3.5"/>
                </svg>
            `;
        case 's7_udenfor':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="88" cy="75" r="46" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2.5"/>
                    <circle cx="72" cy="64" r="12" fill="#38bdf8"/>
                    <circle cx="104" cy="86" r="12" fill="#38bdf8"/>
                    <line x1="142" y1="75" x2="176" y2="75" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="4,4"/>
                    <circle cx="196" cy="75" r="14" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="3"/>
                </svg>
            `;
        case 's7_alle_med':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="120" cy="75" r="50" fill="rgba(148,163,184,0.12)" stroke="#94a3b8" stroke-width="2.5"/>
                    <circle cx="98" cy="64" r="11" fill="#fb923c"/>
                    <circle cx="142" cy="64" r="11" fill="#fb923c"/>
                    <circle cx="120" cy="96" r="11" fill="#fb923c"/>
                </svg>
            `;
        case 's7_lo':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="96" cy="75" r="36" fill="rgba(253,224,71,0.15)" stroke="#fde047" stroke-width="3"/>
                    <path d="M 80 65 Q 86 58 92 65" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 100 65 Q 106 58 112 65" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 78 80 Q 96 102 114 80 Z" fill="#38bdf8"/>
                    <path d="M 146 52 Q 162 75 146 98" fill="none" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                    <path d="M 164 40 Q 186 75 164 110" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                </svg>
            `;
        // --- SÆTNING 9 · Linje 8: egen, bære, sprang, kommer ---
        case 's8_egen':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <rect x="40" y="34" width="160" height="82" rx="41" fill="rgba(56,189,248,0.12)" stroke="#fde047" stroke-width="3"/>
                    <circle cx="88" cy="75" r="18" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="3"/>
                    <line x1="108" y1="75" x2="134" y2="75" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                    <circle cx="152" cy="75" r="16" fill="#fde047" stroke="#0b1326" stroke-width="2"/>
                </svg>
            `;
        case 's8_andens':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="54" cy="75" r="15" fill="rgba(148,163,184,0.2)" stroke="#94a3b8" stroke-width="2.5"/>
                    <line x1="76" y1="75" x2="106" y2="75" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="4,3"/>
                    <rect x="116" y="38" width="98" height="74" rx="37" fill="rgba(251,146,60,0.12)" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="5,4"/>
                    <circle cx="146" cy="75" r="13" fill="#fb923c"/>
                    <circle cx="186" cy="75" r="13" fill="rgba(148,163,184,0.3)" stroke="#94a3b8" stroke-width="2"/>
                </svg>
            `;
        case 's8_baere':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="120" cy="48" r="18" fill="#fde047" stroke="#38bdf8" stroke-width="2.5"/>
                    <rect x="64" y="74" width="112" height="16" rx="8" fill="#2b6e78" stroke="#7ec4ce" stroke-width="2.5"/>
                    <line x1="92" y1="126" x2="92" y2="98" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="85,102 92,90 99,102" fill="#38bdf8"/>
                    <line x1="148" y1="126" x2="148" y2="98" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="141,102 148,90 155,102" fill="#38bdf8"/>
                </svg>
            `;
        case 's8_for_tung':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="120" cy="54" r="18" fill="rgba(251,146,60,0.3)" stroke="#fb923c" stroke-width="2.5"/>
                    <path d="M 56 82 Q 120 116 184 82" fill="none" stroke="#fb923c" stroke-width="4" stroke-dasharray="6,4" stroke-linecap="round"/>
                    <line x1="120" y1="96" x2="120" y2="128" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="113,124 120,136 127,124" fill="#fb923c"/>
                </svg>
            `;
        case 's8_sprang':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <!-- Jordlinje til venstre + høj ryg/sadel til højre -->
                    <line x1="22" y1="122" x2="108" y2="122" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
                    <rect x="132" y="84" width="84" height="22" rx="11" fill="#2b6e78" stroke="#7ec4ce" stroke-width="2.5"/>
                    <!-- Start-position stiplet -->
                    <circle cx="48" cy="104" r="12" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4,3"/>
                    <!-- Høj dynamisk spring-bue op på ryggen -->
                    <path d="M 54 92 Q 96 14 162 56" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
                    <polygon points="154,58 170,63 163,47" fill="#fde047"/>
                    <!-- Landings-position øverst -->
                    <circle cx="174" cy="66" r="14" fill="#fde047" stroke="#38bdf8" stroke-width="3"/>
                </svg>
            `;
        case 's8_blev_nede':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <line x1="22" y1="122" x2="218" y2="122" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="72" cy="104" r="14" fill="rgba(148,163,184,0.25)" stroke="#94a3b8" stroke-width="2.5"/>
                    <rect x="136" y="84" width="76" height="22" rx="11" fill="none" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="5,4"/>
                </svg>
            `;
        case 's8_kommer':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <line x1="28" y1="62" x2="66" y2="62" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
                    <line x1="20" y1="75" x2="62" y2="75" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                    <line x1="28" y1="88" x2="66" y2="88" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
                    <circle cx="96" cy="75" r="18" fill="#fde047" stroke="#38bdf8" stroke-width="3"/>
                    <line x1="122" y1="75" x2="188" y2="75" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
                    <polygon points="184,66 204,75 184,84" fill="#fde047"/>
                </svg>
            `;
        case 's8_gaar_vaek':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="152" cy="75" r="16" fill="rgba(148,163,184,0.22)" stroke="#94a3b8" stroke-width="2.5"/>
                    <line x1="126" y1="75" x2="54" y2="75" stroke="#fb923c" stroke-width="3.5" stroke-dasharray="5,4" stroke-linecap="round"/>
                    <polygon points="58,67 42,75 58,83" fill="#fb923c"/>
                </svg>
            `;
        default:
            return '';
    }
}

function renderFamilyTreeDiagram(variant) {
    // 1 forældre-node til venstre → 3 sønne-prikker lodret til højre (øverst = storebror, midt = mellembror, nederst = yngste)
    const nodes = [
        { y: 34, key: 'top' },
        { y: 75, key: 'middle' },
        { y: 116, key: 'bottom' }
    ];

    const isLit = (key) => {
        if (variant === 'family_top') return key === 'top';
        if (variant === 'family_middle') return key === 'middle';
        if (variant === 'family_bottom') return key === 'bottom';
        if (variant === 'family_not_top') return key !== 'top';
        if (variant === 'family_not_middle') return key !== 'middle';
        if (variant === 'family_not_bottom') return key !== 'bottom';
        return false;
    };

    const isPrimary = variant === 'family_top' || variant === 'family_middle';
    const bg = isPrimary ? '#0b1326' : '#18121e';
    const activeFill = isPrimary ? '#fde047' : '#fb923c';
    const activeGlow = isPrimary ? 'rgba(253, 224, 71, 0.28)' : 'rgba(251, 146, 60, 0.22)';
    const activeStroke = isPrimary ? '#38bdf8' : '#fdba74';

    const branches = nodes.map(n => {
        const lit = isLit(n.key);
        return `<line x1="74" y1="75" x2="156" y2="${n.y}" stroke="${lit ? activeFill : '#334155'}" stroke-width="${lit ? 3.5 : 2}" stroke-dasharray="${lit ? '' : '4,4'}"/>`;
    }).join('');

    const dots = nodes.map(n => {
        const lit = isLit(n.key);
        if (lit) {
            return `
                <circle cx="176" cy="${n.y}" r="22" fill="${activeGlow}"/>
                <circle cx="176" cy="${n.y}" r="14" fill="${activeFill}" stroke="${activeStroke}" stroke-width="2.5"/>
            `;
        }
        return `
            <circle cx="176" cy="${n.y}" r="11" fill="rgba(51,65,85,0.45)" stroke="#475569" stroke-width="2"/>
        `;
    }).join('');

    return `
        <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
            <rect width="240" height="150" rx="9" fill="${bg}"/>
            <!-- Forældre-node (far) -->
            <circle cx="52" cy="75" r="22" fill="rgba(56,189,248,0.16)" stroke="#94a3b8" stroke-width="2.5"/>
            <circle cx="52" cy="69" r="6.5" fill="#cbd5e1"/>
            <path d="M 41 86 Q 52 77 63 86" fill="none" stroke="#cbd5e1" stroke-width="2.8" stroke-linecap="round"/>
            ${branches}
            ${dots}
        </svg>
    `;
}

export function findSentence1NodeByToken(token, tokenIndex = 0) {
    if (!token) return SENTENCE_1_VISUAL_NODES[0];
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();

    if (rawText === 'gammel' || rawKey === 'gammel') {
        return tokenIndex <= 9
            ? SENTENCE_1_VISUAL_NODES.find(n => n.id === 'gammel_gaard')
            : SENTENCE_1_VISUAL_NODES.find(n => n.id === 'gammel_far');
    }

    if (rawText === 'der' || rawKey === 'der') {
        if (token.type === 'pro' || tokenIndex >= 20) {
            return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'der_var_saa_kloge');
        }
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'var_der');
    }

    if (rawText === 'var' || rawKey === 'være') {
        if (tokenIndex >= 20) {
            return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'der_var_saa_kloge');
        }
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'var_der');
    }

    for (const node of SENTENCE_1_VISUAL_NODES) {
        if (node.matchTokens.includes(rawText) || node.matchTokens.includes(rawKey)) {
            return node;
        }
    }
    return SENTENCE_1_VISUAL_NODES[0];
}

// ============================================================================
// ORDLØSE DIAGRAM-LAG TIL GRAMMATISKE / RELATIONELLE ORD
// ============================================================================
const HYBRID_DIAGRAM_IDS = new Set([
    'var_der', 'i_den', 'far_havde_soenner', 'der_var_saa_kloge',
    'fortalte_dem', 'hans_datter', 'vinder_hende',
    'tager_til_slottet', 'hest_vs_ged',
    // Grantræet Del 1 hybrid-chunks (billede + grammatisk overlay)
    'gr_s1_ude_i_skoven', 'gr_s1_vinterskov', 'gr_s1_stod_der_grantrae', 'gr_s1_havde_god_plads',
    'gr_s1_rundt_omkring_graner', 'gr_s1_travlt_blive_stort', 'gr_s1_kom_boern_kurve', 'gr_s1_satte', 'gr_s1_skov_solskin', 'gr_s1_ungdom', 'gr_s1_vidunderligt', 'gr_s1_lagde',
    'gr_s1_ligesom_gamle_traeer', 'gr_s1_hare_sprang_over', 'gr_s1_hvert_aar_voksede',
    'gr_s1_bare_stort_trae', 'gr_s1_bliver_faeldet', 'gr_s1_ind_varm_stue',
    // Grantræet Del 2 hybrid-chunks (billede + grammatisk overlay / ren label-strip)
    'gr_s2_vaagnede', 'gr_s2_balje_sand', 'gr_s2_kom_begyndte',
    'gr_s2_haengte_satte', 'gr_s2_helt_oppe_toppen', 'gr_s2_de_piger',
    'gr_s2_de_lys', 'gr_s2_roeg_kvist', 'gr_s2_det_kvist', 'gr_s2_doere',
    'gr_s2_jublede', 'gr_s2_boern_dans', 'gr_s2_gave_zoom',
    'gr_s2_varm_stue', 'gr_s2_taepper', 'gr_s2_malerier', 'gr_s2_piger',
    'gr_s2_kurve', 'gr_s2_pynt_detalje', 'gr_s2_grantraeet_rent',
    'gr_s2_guldstjerne', 'gr_s2_sang',
    // Grantræet Del 3 hybrid-chunks (billede + grammatisk overlay / ren label-strip)
    'gr_s3_tjenestefolk_tog', 'gr_s3_slaebte_op_loft', 'gr_s3_aldrig_sollys', 'gr_s3_planter_ude_igen',
    'gr_s3_dagene_gik_ensomt', 'gr_s3_fortalte_mus', 'gr_s3_set_meget', 'gr_s3_vaeret_lykkelig',
    'gr_s3_foraar_endelig', 'gr_s3_trak_ned_gaard', 'gr_s3_gule_visne_grene', 'gr_s3_livet_igen_jubel',
    'gr_s3_drenge_danset_jul', 'gr_s3_rev_stjerne_af', 'gr_s3_sukkede_stille', 'gr_s3_forbi_suk', 'gr_s3_karl_oekse',
    'gr_s3_vinter', 'gr_s3_paa_loftet', 'gr_s3_lyse_gaard'
]);

function renderHybridOverlaySvg(nodeId, side) {
    if (!HYBRID_DIAGRAM_IDS.has(nodeId)) return '';
    const isLeft = side === 'left';

    switch (nodeId) {
        case 'var_der':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.78)"/>
                        <line x1="20" y1="128" x2="214" y2="128" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
                        <polygon points="212,122 224,128 212,134" fill="#94a3b8"/>
                        <line x1="180" y1="114" x2="180" y2="142" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3,3"/>
                        <path d="M 174 120 Q 124 96 76 120" fill="none" stroke="#fde047" stroke-width="3"/>
                        <polygon points="80,113 69,122 83,123" fill="#fde047"/>
                        <circle cx="68" cy="128" r="8" fill="#fde047" stroke="#0b1326" stroke-width="2"/>
                        <circle cx="68" cy="128" r="14" fill="none" stroke="#38bdf8" stroke-width="2"/>
                    </svg>
                `
                : `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <circle cx="120" cy="60" r="24" fill="rgba(15,23,42,0.52)" stroke="#fb923c" stroke-width="3" stroke-dasharray="6,4"/>
                        <line x1="102" y1="78" x2="138" y2="42" stroke="#fb923c" stroke-width="3.5"/>
                        <rect x="0" y="106" width="240" height="44" fill="rgba(24, 18, 30, 0.78)"/>
                        <line x1="20" y1="128" x2="214" y2="128" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
                        <polygon points="212,122 224,128 212,134" fill="#94a3b8"/>
                        <circle cx="68" cy="128" r="6" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="3,2"/>
                        <line x1="180" y1="112" x2="180" y2="144" stroke="#fb923c" stroke-width="2.5"/>
                        <circle cx="180" cy="128" r="8" fill="#fb923c"/>
                    </svg>
                `;

        case 'i_den':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="28" y="22" width="124" height="104" rx="10" fill="rgba(56,189,248,0.10)" stroke="#38bdf8" stroke-width="3"/>
                        <circle cx="206" cy="110" r="16" fill="rgba(244,114,182,0.88)" stroke="#ffffff" stroke-width="2.5"/>
                        <circle cx="206" cy="110" r="5" fill="#ffffff"/>
                        <path d="M 202 90 Q 176 22 118 68" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
                        <polygon points="126,71 108,76 117,59" fill="#fde047"/>
                    </svg>
                `
                : `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="14" y="22" width="102" height="104" rx="10" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6,4"/>
                        <line x1="122" y1="78" x2="176" y2="78" stroke="#fb923c" stroke-width="4.5" stroke-linecap="round"/>
                        <polygon points="172,70 188,78 172,86" fill="#fb923c"/>
                        <circle cx="206" cy="78" r="14" fill="rgba(251,146,60,0.85)" stroke="#ffffff" stroke-width="2.5"/>
                    </svg>
                `;

        case 'far_havde_soenner':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.78)"/>
                        <circle cx="48" cy="126" r="13" fill="#0284c7" stroke="#fde047" stroke-width="2.5"/>
                        <line x1="62" y1="120" x2="132" y2="112" stroke="#4ade80" stroke-width="3"/>
                        <line x1="62" y1="126" x2="132" y2="126" stroke="#4ade80" stroke-width="3"/>
                        <line x1="62" y1="132" x2="132" y2="140" stroke="#4ade80" stroke-width="3"/>
                        <circle cx="144" cy="112" r="6" fill="#4ade80"/>
                        <circle cx="144" cy="126" r="6" fill="#4ade80"/>
                        <circle cx="144" cy="140" r="6" fill="#4ade80"/>
                        <circle cx="186" cy="126" r="5" fill="#fde047"/>
                        <circle cx="202" cy="126" r="5" fill="#fde047"/>
                        <circle cx="218" cy="126" r="5" fill="#fde047"/>
                    </svg>
                `
                : `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="102" width="240" height="48" fill="rgba(24, 18, 30, 0.78)"/>
                        <circle cx="56" cy="126" r="13" fill="#334155" stroke="#94a3b8" stroke-width="2.5"/>
                        <line x1="74" y1="126" x2="148" y2="126" stroke="#fb923c" stroke-width="3" stroke-dasharray="6,5"/>
                        <circle cx="176" cy="126" r="15" fill="none" stroke="#fb923c" stroke-width="3" stroke-dasharray="5,3"/>
                        <line x1="164" y1="138" x2="188" y2="114" stroke="#fb923c" stroke-width="3"/>
                    </svg>
                `;

        case 'gr_s1_ude_i_skoven':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <!-- Hus/ramme (inde) til venstre med mærkat -->
                    <rect x="14" y="107" width="56" height="32" rx="5" fill="rgba(148,163,184,0.16)" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
                    <text x="42" y="127" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">inde</text>
                    <!-- Træer + mærkat (ude i skoven) til højre — ingen bevægelsespil -->
                    <polygon points="104,104 94,134 114,134" fill="#4ade80"/>
                    <polygon points="124,101 112,134 136,134" fill="#22c55e" stroke="#fde047" stroke-width="1.4"/>
                    <rect x="142" y="111" width="88" height="24" rx="6" fill="rgba(34, 197, 94, 0.22)" stroke="#4ade80" stroke-width="1.3"/>
                    <text x="186" y="127" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">ude i skoven</text>
                </svg>
            ` : '';

        case 'gr_s1_vinterskov':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <rect x="12" y="107" width="52" height="32" rx="5" fill="rgba(148,163,184,0.16)" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
                    <text x="38" y="127" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">inde</text>
                    <polygon points="94,104 85,134 103,134" fill="#93c5fd"/>
                    <polygon points="113,101 102,134 124,134" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.3"/>
                    <rect x="130" y="111" width="100" height="24" rx="6" fill="rgba(56, 189, 248, 0.2)" stroke="#7dd3fc" stroke-width="1.3"/>
                    <text x="180" y="127" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">i skoven · vinter</text>
                </svg>
            ` : '';

        case 'gr_s1_stod_der_grantrae':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <!-- Scene-ramme med det lille grantræ + mærkat -->
                    <rect x="10" y="103" width="108" height="40" rx="6" fill="rgba(126,196,206,0.14)" stroke="#7ec4ce" stroke-width="1.8" stroke-dasharray="4 3"/>
                    <polygon points="26,110 17,135 35,135" fill="#4ade80" stroke="#fde047" stroke-width="1.1"/>
                    <text x="76" y="121" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">et lille</text>
                    <text x="76" y="134" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">grantræ</text>
                    <!-- Enkel tidslinje: stod (før) <- nu -->
                    <text x="164" y="112" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800">stod (før)</text>
                    <text x="218" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                    <line x1="218" y1="118" x2="218" y2="140" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <line x1="214" y1="129" x2="152" y2="129" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="156,123 144,129 156,135" fill="#f87171"/>
                    <circle cx="139" cy="129" r="5.5" fill="#ef4444" stroke="#fca5a5" stroke-width="1.6"/>
                </svg>
            ` : '';

        case 'gr_s1_havde_god_plads':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <!-- Grantræet (det) -->
                    <circle cx="34" cy="119" r="12" fill="#15803d" stroke="#fde047" stroke-width="2"/>
                    <polygon points="34,111 28,125 40,125" fill="#86efac"/>
                    <text x="34" y="143" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800">det</text>
                    <!-- 3 forbindelseslinjer med klare mærkater -->
                    <line x1="48" y1="114" x2="108" y2="108" stroke="#4ade80" stroke-width="2.2"/>
                    <line x1="48" y1="119" x2="108" y2="123" stroke="#4ade80" stroke-width="2.2"/>
                    <line x1="48" y1="124" x2="108" y2="138" stroke="#4ade80" stroke-width="2.2"/>
                    <circle cx="120" cy="108" r="5" fill="#fbbf24"/>
                    <text x="131" y="111.5" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">sol</text>
                    <path d="M 114 123 Q 120 119, 126 123" fill="none" stroke="#7dd3fc" stroke-width="2.2" stroke-linecap="round"/>
                    <text x="131" y="126.5" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">frisk luft</text>
                    <rect x="114" y="133" width="12" height="9" rx="2" fill="rgba(74,222,128,0.45)" stroke="#4ade80" stroke-width="1.4"/>
                    <text x="131" y="141.5" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">god plads</text>
                </svg>
            ` : '';

        case 'gr_s1_rundt_omkring_graner':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <!-- Lille træ i centrum omgivet af større træer -->
                    <circle cx="52" cy="117" r="15" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 3"/>
                    <polygon points="52,111 48,121 56,121" fill="#fde047"/>
                    <circle cx="36" cy="117" r="3.5" fill="#4ade80"/>
                    <circle cx="68" cy="117" r="3.5" fill="#4ade80"/>
                    <circle cx="44" cy="104" r="3.5" fill="#4ade80"/>
                    <circle cx="60" cy="104" r="3.5" fill="#4ade80"/>
                    <circle cx="44" cy="130" r="3.5" fill="#4ade80"/>
                    <circle cx="60" cy="130" r="3.5" fill="#4ade80"/>
                    <text x="52" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">rundt omkring</text>
                    <!-- Størrelseskontrast til højre -->
                    <polygon points="122,120 116,133 128,133" fill="#fde047"/>
                    <text x="122" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">lille</text>
                    <polygon points="162,107 153,133 171,133" fill="#4ade80"/>
                    <polygon points="188,102 177,133 199,133" fill="#22c55e"/>
                    <text x="178" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">større graner</text>
                </svg>
            ` : '';

        case 'gr_s1_travlt_blive_stort':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <!-- Hurtige fremad-pile + mærkat -->
                    <path d="M 16 118 L 56 118" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="52,112 63,118 52,124" fill="#f97316"/>
                    <polygon points="66,112 77,118 66,124" fill="#fbbf24"/>
                    <text x="46" y="141" text-anchor="middle" fill="#fdba74" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">travlt</text>
                    <!-- 3 stigende vækst-søjler med lille -> stort -->
                    <rect x="104" y="120" width="24" height="13" rx="3" fill="rgba(148,163,184,0.45)" stroke="#94a3b8" stroke-width="1.4"/>
                    <text x="116" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">lille</text>
                    <rect x="142" y="111" width="24" height="22" rx="3" fill="rgba(56,189,248,0.5)" stroke="#38bdf8" stroke-width="1.6"/>
                    <rect x="180" y="102" width="34" height="31" rx="4" fill="rgba(74,222,128,0.55)" stroke="#4ade80" stroke-width="2"/>
                    <text x="197" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800">stort</text>
                </svg>
            ` : '';

        case 'gr_s1_kom_boern_kurve':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <!-- Ind-pil ind i skov + mærkat -->
                    <line x1="14" y1="118" x2="54" y2="118" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="50,112 61,118 50,124" fill="#38bdf8"/>
                    <rect x="65" y="104" width="34" height="28" rx="5" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="1.8"/>
                    <polygon points="82,109 74,126 90,126" fill="#4ade80"/>
                    <text x="54" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800">kom ind</text>
                    <!-- Fyldt kurv med bær + mærkat -->
                    <rect x="134" y="104" width="66" height="28" rx="6" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" stroke-width="1.6"/>
                    <circle cx="151" cy="113" r="4" fill="#f87171"/>
                    <circle cx="167" cy="113" r="4" fill="#f87171"/>
                    <circle cx="183" cy="113" r="4" fill="#f87171"/>
                    <circle cx="151" cy="124" r="4" fill="#fbbf24"/>
                    <circle cx="167" cy="124" r="4" fill="#fbbf24"/>
                    <circle cx="183" cy="124" r="4" fill="#fbbf24"/>
                    <text x="167" y="144" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800">fulde af bær</text>
                </svg>
            ` : '';

        case 'gr_s1_satte':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <!-- Børn (de) der sætter sig ned ved træet -->
                    <circle cx="26" cy="112" r="5" fill="#fde047"/>
                    <path d="M 19 130 Q 26 121, 33 130" fill="none" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
                    <path d="M 42 108 Q 52 114, 52 126" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
                    <polygon points="47,122 52,131 57,122" fill="#38bdf8"/>
                    <text x="40" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">de satte sig</text>
                    <!-- Ved træet -->
                    <polygon points="108,104 98,132 118,132" fill="#4ade80" stroke="#fde047" stroke-width="1.2"/>
                    <text x="108" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">ved træet</text>
                    <!-- Tidslinje: før <- nu -->
                    <text x="176" y="112" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                    <text x="220" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                    <line x1="220" y1="118" x2="220" y2="138" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <line x1="216" y1="128" x2="176" y2="128" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="180,122 169,128 180,134" fill="#f87171"/>
                    <circle cx="164" cy="128" r="4.8" fill="#ef4444" stroke="#fca5a5" stroke-width="1.4"/>
                </svg>
            ` : '';

        case 'gr_s1_skov_solskin':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="108" width="240" height="42" fill="rgba(6, 15, 28, 0.84)"/>
                    <circle cx="54" cy="129" r="9" fill="#fbbf24" stroke="#fef08a" stroke-width="1.6"/>
                    <line x1="54" y1="115" x2="54" y2="112" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
                    <line x1="54" y1="143" x2="54" y2="146" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
                    <line x1="40" y1="129" x2="37" y2="129" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
                    <line x1="68" y1="129" x2="71" y2="129" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
                    <text x="142" y="133" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">varm sol · solskin</text>
                </svg>
            ` : '';

        case 'gr_s1_ungdom':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="108" width="240" height="42" fill="rgba(6, 15, 28, 0.84)"/>
                    <polygon points="62,115 52,140 72,140" fill="#4ade80" stroke="#fde047" stroke-width="1.3"/>
                    <rect x="82" y="117" width="104" height="24" rx="6" fill="rgba(34, 197, 94, 0.22)" stroke="#4ade80" stroke-width="1.3"/>
                    <text x="134" y="133" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">ungdom</text>
                </svg>
            ` : '';

        case 'gr_s1_vidunderligt':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <!-- 3-trins glædesskala fra vidunderligt-diagrammet -->
                    <circle cx="28" cy="126" r="9" fill="rgba(148,163,184,0.18)" stroke="#64748b" stroke-width="1.6"/>
                    <circle cx="25" cy="124" r="1.3" fill="#94a3b8"/><circle cx="31" cy="124" r="1.3" fill="#94a3b8"/>
                    <line x1="25" y1="129" x2="31" y2="129" stroke="#94a3b8" stroke-width="1.4" stroke-linecap="round"/>

                    <circle cx="58" cy="123" r="11" fill="rgba(74,222,128,0.2)" stroke="#4ade80" stroke-width="1.8"/>
                    <circle cx="54.5" cy="120.5" r="1.5" fill="#86efac"/><circle cx="61.5" cy="120.5" r="1.5" fill="#86efac"/>
                    <path d="M 53.5 126 Q 58 130.5, 62.5 126" fill="none" stroke="#86efac" stroke-width="1.6" stroke-linecap="round"/>

                    <circle cx="96" cy="120" r="14" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" stroke-width="2.2"/>
                    <circle cx="91.5" cy="116.5" r="1.8" fill="#fef08a"/><circle cx="100.5" cy="116.5" r="1.8" fill="#fef08a"/>
                    <path d="M 89.5 122.5 Q 96 129.5, 102.5 122.5 Z" fill="#fde047"/>
                    <polygon points="113,102 115,107 120,107 116,110 117.5,115 113,112 108.5,115 110,110 106,107 111,107" fill="#fbbf24"/>
                    <!-- Mærkat -->
                    <text x="176" y="120" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">helt</text>
                    <text x="176" y="135" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">vidunderligt!</text>
                </svg>
            ` : '';

        case 'gr_s1_lagde':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <!-- Ned-pil der lægger træet vandret på vognen -->
                    <line x1="60" y1="103" x2="60" y2="117" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
                    <polygon points="55,114 60,122 65,114" fill="#38bdf8"/>
                    <!-- Vandret træ på vogn -->
                    <rect x="26" y="124" width="68" height="9" rx="3.5" fill="rgba(74,222,128,0.65)" stroke="#4ade80" stroke-width="1.6"/>
                    <line x1="20" y1="135" x2="100" y2="135" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>
                    <circle cx="34" cy="141" r="4" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
                    <circle cx="86" cy="141" r="4" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
                    <!-- Mærkater -->
                    <text x="172" y="120" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">lagde (før)</text>
                    <text x="172" y="136" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">på vognen</text>
                </svg>
            ` : '';

        case 'gr_s1_ligesom_gamle_traeer':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <polygon points="24,119 17,134 31,134" fill="rgba(56,189,248,0.5)" stroke="#7dd3fc" stroke-width="1.3"/>
                    <polygon points="54,104 42,134 66,134" fill="rgba(56,189,248,0.85)" stroke="#7dd3fc" stroke-width="1.8"/>
                    <text x="54" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">stort</text>
                    <!-- Lighedstegn + ligesom -->
                    <line x1="94" y1="117" x2="116" y2="117" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
                    <line x1="94" y1="125" x2="116" y2="125" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
                    <text x="105" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">ligesom</text>
                    <!-- Gammelt stort træ -->
                    <polygon points="182,102 169,134 195,134" fill="rgba(74,222,128,0.65)" stroke="#4ade80" stroke-width="1.8"/>
                    <text x="182" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">de gamle træer</text>
                </svg>
            ` : '';

        case 'gr_s1_bare_stort_trae':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <polygon points="34,116 25,134 43,134" fill="#4ade80"/>
                    <text x="34" y="145" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu (lille)</text>
                    <circle cx="58" cy="127" r="2.8" fill="#cbd5e1"/>
                    <circle cx="69" cy="122" r="4" fill="#e2e8f0"/>
                    <rect x="80" y="102" width="150" height="40" rx="16" fill="rgba(56,189,248,0.16)" stroke="#7dd3fc" stroke-width="1.8"/>
                    <polygon points="103,107 93,134 113,134" fill="rgba(251,191,36,0.75)" stroke="#fde047" stroke-width="1.6"/>
                    <text x="168" y="119" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">drøm:</text>
                    <text x="168" y="133" text-anchor="middle" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">et stort træ</text>
                </svg>
            ` : '';

        case 'gr_s1_bliver_faeldet':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <!-- Kraft udefra -->
                    <line x1="16" y1="118" x2="62" y2="118" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="58,112 69,118 58,124" fill="#f87171"/>
                    <text x="42" y="142" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">udefra</text>
                    <!-- Stående træ -> vælter -->
                    <polygon points="94,104 84,132 104,132" fill="rgba(74,222,128,0.3)" stroke="#4ade80" stroke-width="1.5" stroke-dasharray="3 2"/>
                    <path d="M 108 110 Q 130 106, 140 124" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
                    <polygon points="134,123 144,129 144,117" fill="#fbbf24"/>
                    <rect x="148" y="122" width="32" height="9" rx="3" fill="rgba(74,222,128,0.65)" stroke="#4ade80" stroke-width="1.5"/>
                    <text x="164" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800">bliver fældet</text>
                </svg>
            ` : '';

        case 'gr_s1_ind_varm_stue':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <polygon points="28,107 19,132 37,132" fill="#4ade80"/>
                    <text x="28" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">ude</text>
                    <text x="76" y="113" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">sat ind i</text>
                    <line x1="48" y1="122" x2="98" y2="122" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="94,116 105,122 94,128" fill="#38bdf8"/>
                    <rect x="114" y="103" width="116" height="40" rx="7" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2"/>
                    <polygon points="132,110 124,134 140,134" fill="#4ade80" stroke="#fde047" stroke-width="1.2"/>
                    <text x="184" y="127" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="800">en varm stue</text>
                </svg>
            ` : '';

        case 'gr_s1_hare_sprang_over':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <!-- Gentagelse (ofte) -->
                    <circle cx="20" cy="122" r="3.5" fill="#fde047"/>
                    <circle cx="32" cy="122" r="3.5" fill="#fde047"/>
                    <circle cx="44" cy="122" r="3.5" fill="#fde047"/>
                    <text x="32" y="142" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">ofte</text>
                    <!-- Bue-pil HEN OVER det lille træ -->
                    <text x="148" y="107" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800">hen over</text>
                    <path d="M 88 134 Q 148 100, 204 130" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="197,133 210,133 204,121" fill="#7dd3fc"/>
                    <polygon points="148,118 140,134 156,134" fill="#4ade80"/>
                    <text x="148" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">det lille træ</text>
                </svg>
            ` : '';

        case 'gr_s1_hvert_aar_voksede':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
                    <!-- Årshjul + mærkat -->
                    <path d="M 46 106 A 12 12 0 1 1 35 121" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
                    <polygon points="43,102 52,107 43,112" fill="#38bdf8"/>
                    <text x="44" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">hvert år</text>
                    <!-- 4 jævnt stigende vækst-trin med mærkater -->
                    <rect x="92" y="124" width="20" height="9" rx="2" fill="rgba(74,222,128,0.35)" stroke="#4ade80" stroke-width="1.3"/>
                    <text x="102" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9" font-weight="800">år 1</text>
                    <rect x="122" y="118" width="20" height="15" rx="2" fill="rgba(74,222,128,0.5)" stroke="#4ade80" stroke-width="1.4"/>
                    <rect x="152" y="111" width="20" height="22" rx="2" fill="rgba(74,222,128,0.68)" stroke="#4ade80" stroke-width="1.6"/>
                    <rect x="182" y="102" width="26" height="31" rx="3" fill="rgba(251,191,36,0.72)" stroke="#fde047" stroke-width="1.8"/>
                    <text x="195" y="144" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">højere</text>
                </svg>
            ` : '';

        // --- GRANTRÆET DEL 2 HYBRID-OVERLAYS ---
        case 'gr_s2_vaagnede':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Gentagelse (igen) -->
                    <circle cx="28" cy="116" r="7" fill="rgba(148,163,184,0.25)" stroke="#94a3b8" stroke-width="1.6"/>
                    <path d="M 36 110 Q 52 99, 68 110" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
                    <polygon points="63,111 72,113 69,104" fill="#38bdf8"/>
                    <circle cx="78" cy="116" r="8.5" fill="rgba(56,189,248,0.35)" stroke="#7dd3fc" stroke-width="2"/>
                    <text x="53" y="141" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">igen</text>
                    <!-- Datidspil før <- nu -->
                    <line x1="214" y1="116" x2="138" y2="116" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="144,110 132,116 144,122" fill="#f87171"/>
                    <circle cx="126" cy="116" r="6" fill="#ef4444" stroke="#fca5a5" stroke-width="1.6"/>
                    <line x1="214" y1="104" x2="214" y2="128" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="148" y="141" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">vågnede (før)</text>
                    <text x="214" y="141" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        case 'gr_s2_balje_sand':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Træ sat ned i balje -->
                    <polygon points="52,101 44,114 60,114" fill="#4ade80"/>
                    <path d="M 38 115 L 43 128 L 61 128 L 66 115 Z" fill="rgba(251,191,36,0.32)" stroke="#fbbf24" stroke-width="1.8"/>
                    <text x="52" y="143" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">i en balje</text>
                    <!-- Datidspil før <- nu -->
                    <line x1="214" y1="116" x2="128" y2="116" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="134,110 122,116 134,122" fill="#f87171"/>
                    <circle cx="116" cy="116" r="6" fill="#ef4444" stroke="#fca5a5" stroke-width="1.6"/>
                    <line x1="214" y1="104" x2="214" y2="128" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="142" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">sat (før)</text>
                    <text x="214" y="143" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        case 'gr_s2_kom_begyndte':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- 2 piger -> ind i stuen -->
                    <circle cx="30" cy="114" r="5.5" fill="#4ade80"/><circle cx="45" cy="114" r="5.5" fill="#4ade80"/>
                    <text x="38" y="142" text-anchor="middle" fill="#bbf7d0" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">to piger</text>
                    <line x1="62" y1="115" x2="128" y2="115" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="122,109 135,115 122,121" fill="#38bdf8"/>
                    <text x="98" y="142" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">kom ind</text>
                    <rect x="144" y="102" width="76" height="25" rx="5" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="1.8"/>
                    <text x="182" y="119" text-anchor="middle" fill="#e2e8f0" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800">i stuen</text>
                    <text x="182" y="142" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">begyndte</text>
                </svg>
            ` : '';

        case 'gr_s2_haengte_satte':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Mange pynteprikker (over 100) -> på træet -->
                    <circle cx="28" cy="110" r="4" fill="#f87171"/><circle cx="44" cy="110" r="4" fill="#fbbf24"/><circle cx="60" cy="110" r="4" fill="#4ade80"/>
                    <circle cx="28" cy="123" r="4" fill="#fbbf24"/><circle cx="44" cy="123" r="4" fill="#7dd3fc"/><circle cx="60" cy="123" r="4" fill="#f87171"/>
                    <text x="44" y="142" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">over 100</text>
                    <line x1="76" y1="116" x2="122" y2="116" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="117,110 129,116 117,122" fill="#fde047"/>
                    <text x="102" y="142" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">hængte op</text>
                    <polygon points="154,101 142,128 166,128" fill="rgba(74,222,128,0.45)" stroke="#4ade80" stroke-width="1.8"/>
                    <text x="154" y="142" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">træet</text>
                    <!-- Datidspil før <- nu -->
                    <line x1="224" y1="116" x2="188" y2="116" stroke="#f87171" stroke-width="2.6" stroke-linecap="round"/>
                    <polygon points="193,111 182,116 193,121" fill="#f87171"/>
                    <text x="206" y="142" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                </svg>
            ` : '';

        case 'gr_s2_helt_oppe_toppen':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Lille træ med ring omkring toppen -->
                    <polygon points="64,110 50,134 78,134" fill="rgba(74,222,128,0.38)" stroke="#4ade80" stroke-width="1.8"/>
                    <circle cx="64" cy="107" r="7.5" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 2"/>
                    <circle cx="64" cy="107" r="3" fill="#fde047"/>
                    <text x="64" y="146" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">i toppen</text>
                    <!-- Op-pil helt op til toppen -->
                    <line x1="154" y1="134" x2="154" y2="108" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="147,112 154,100 161,112" fill="#38bdf8"/>
                    <line x1="142" y1="107" x2="78" y2="107" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4 3"/>
                    <text x="154" y="146" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">helt oppe</text>
                </svg>
            ` : '';

        case 'gr_s2_de_piger':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <circle cx="38" cy="110" r="6" fill="none" stroke="#4ade80" stroke-width="2"/>
                    <path d="M 29 128 C 29 119, 47 119, 47 128" fill="none" stroke="#4ade80" stroke-width="2"/>
                    <circle cx="64" cy="110" r="6" fill="none" stroke="#4ade80" stroke-width="2"/>
                    <path d="M 55 128 C 55 119, 73 119, 73 128" fill="none" stroke="#4ade80" stroke-width="2"/>
                    <text x="51" y="143" text-anchor="middle" fill="#bbf7d0" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">to piger</text>
                    <line x1="152" y1="118" x2="96" y2="118" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="102,112 88,118 102,124" fill="#38bdf8"/>
                    <rect x="160" y="104" width="58" height="28" rx="8" fill="rgba(56,189,248,0.32)" stroke="#38bdf8" stroke-width="2.2"/>
                    <text x="189" y="123" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="900">de</text>
                </svg>
            ` : '';

        case 'gr_s2_de_lys':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <rect x="20" y="104" width="58" height="28" rx="8" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="49" y="123" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="900">de</text>
                    <line x1="86" y1="118" x2="140" y2="118" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="134,112 148,118 134,124" fill="#fbbf24"/>
                    <rect x="164" y="114" width="6" height="16" rx="1.5" fill="#e2e8f0"/><ellipse cx="167" cy="108" rx="3" ry="4.5" fill="#fbbf24"/>
                    <rect x="186" y="114" width="6" height="16" rx="1.5" fill="#e2e8f0"/><ellipse cx="189" cy="108" rx="3" ry="4.5" fill="#fbbf24"/>
                    <rect x="208" y="114" width="6" height="16" rx="1.5" fill="#e2e8f0"/><ellipse cx="211" cy="108" rx="3" ry="4.5" fill="#fbbf24"/>
                    <text x="189" y="143" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">små lys</text>
                </svg>
            ` : '';

        case 'gr_s2_roeg_kvist':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Gnist på kvist -->
                    <polygon points="56,101 61,111 71,109 64,117 71,126 61,123 56,132 51,123 41,126 48,117 41,109 51,111" fill="rgba(239,68,68,0.45)" stroke="#ef4444" stroke-width="1.8"/>
                    <circle cx="56" cy="117" r="4" fill="#fde047"/>
                    <text x="58" y="144" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">brændte kvist</text>
                    <!-- Datidspil før <- nu -->
                    <line x1="214" y1="116" x2="134" y2="116" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="140,110 128,116 140,122" fill="#f87171"/>
                    <circle cx="122" cy="116" r="6" fill="#ef4444" stroke="#fca5a5" stroke-width="1.6"/>
                    <line x1="214" y1="104" x2="214" y2="128" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="144" y="144" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                    <text x="214" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        case 'gr_s2_det_kvist':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Gnist på kvist <- det -->
                    <polygon points="56,101 61,111 71,109 64,117 71,126 61,123 56,132 51,123 41,126 48,117 41,109 51,111" fill="rgba(239,68,68,0.45)" stroke="#ef4444" stroke-width="1.8"/>
                    <circle cx="56" cy="117" r="4" fill="#fde047"/>
                    <text x="56" y="144" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">brændt kvist</text>
                    <line x1="152" y1="118" x2="94" y2="118" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="100,112 86,118 100,124" fill="#38bdf8"/>
                    <rect x="160" y="104" width="58" height="28" rx="8" fill="rgba(56,189,248,0.32)" stroke="#38bdf8" stroke-width="2.2"/>
                    <text x="189" y="123" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="900">det</text>
                </svg>
            ` : '';

        case 'gr_s2_doere':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Dobbeltdøre der går op til begge sider -->
                    <rect x="52" y="103" width="22" height="26" rx="3" fill="rgba(56,189,248,0.22)" stroke="#7dd3fc" stroke-width="1.8"/>
                    <rect x="78" y="103" width="22" height="26" rx="3" fill="rgba(56,189,248,0.22)" stroke="#7dd3fc" stroke-width="1.8"/>
                    <path d="M 48 116 L 26 116" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="31,111 20,116 31,121" fill="#fde047"/>
                    <path d="M 104 116 L 126 116" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="121,111 132,116 121,121" fill="#fde047"/>
                    <text x="76" y="143" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">dørene gik op</text>
                    <!-- Datidspil før <- nu -->
                    <line x1="220" y1="116" x2="168" y2="116" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="174,111 162,116 174,121" fill="#f87171"/>
                    <line x1="220" y1="105" x2="220" y2="127" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="176" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                    <text x="220" y="143" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        case 'gr_s2_jublede':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Lille tale << KRAFTIG JUBEL! -->
                    <g opacity="0.45">
                        <circle cx="28" cy="116" r="6" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
                        <path d="M 38 111 Q 43 116, 38 121" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
                    </g>
                    <text x="34" y="142" text-anchor="middle" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">stille</text>
                    <text x="68" y="121" text-anchor="middle" fill="#64748b" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="900">&lt;&lt;</text>
                    <circle cx="98" cy="116" r="8.5" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" stroke-width="2.2"/>
                    <path d="M 114 109 Q 122 116, 114 123" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
                    <path d="M 128 105 Q 138 116, 128 127" fill="none" stroke="#f97316" stroke-width="3.2" stroke-linecap="round"/>
                    <path d="M 144 101 Q 156 116, 144 131" fill="none" stroke="#ef4444" stroke-width="3.6" stroke-linecap="round"/>
                    <line x1="196" y1="101" x2="196" y2="120" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <circle cx="196" cy="127" r="3" fill="#fde047"/>
                    <text x="150" y="142" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800">jublede højt!</text>
                </svg>
            ` : '';

        case 'gr_s2_boern_dans':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Dans rundt om træet (cirkel-pil) -->
                    <ellipse cx="64" cy="116" rx="32" ry="13" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="5 3"/>
                    <polygon points="64,104 56,123 72,123" fill="#4ade80"/>
                    <polygon points="92,111 100,117 90,121" fill="#38bdf8"/>
                    <text x="64" y="143" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">dansede rundt</text>
                    <!-- Datidspil før <- nu -->
                    <line x1="216" y1="116" x2="140" y2="116" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="146,110 134,116 146,122" fill="#f87171"/>
                    <circle cx="128" cy="116" r="6" fill="#ef4444" stroke="#fca5a5" stroke-width="1.6"/>
                    <line x1="216" y1="104" x2="216" y2="128" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="148" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                    <text x="216" y="143" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        case 'gr_s3_drenge_danset_jul':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Dans rundt om træet (cirkel-pil) -->
                    <ellipse cx="64" cy="116" rx="32" ry="13" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="5 3"/>
                    <polygon points="64,104 56,123 72,123" fill="#4ade80"/>
                    <polygon points="92,111 100,117 90,121" fill="#38bdf8"/>
                    <text x="64" y="143" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">danset rundt</text>
                    <!-- Datidspil før <- nu -->
                    <line x1="216" y1="116" x2="140" y2="116" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="146,110 134,116 146,122" fill="#f87171"/>
                    <circle cx="128" cy="116" r="6" fill="#ef4444" stroke="#fca5a5" stroke-width="1.6"/>
                    <line x1="216" y1="104" x2="216" y2="128" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="148" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                    <text x="216" y="143" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        case 'gr_s2_gave_zoom':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Den ene gave efter den anden (1 -> 2 -> 3 + ned-pil) -->
                    <rect x="20" y="105" width="22" height="20" rx="3" fill="rgba(248,113,113,0.35)" stroke="#f87171" stroke-width="1.8"/>
                    <text x="31" y="119" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="900">1</text>
                    <line x1="46" y1="115" x2="60" y2="115" stroke="#fde047" stroke-width="2.2"/>
                    <rect x="64" y="105" width="22" height="20" rx="3" fill="rgba(251,191,36,0.35)" stroke="#fbbf24" stroke-width="1.8"/>
                    <text x="75" y="119" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="900">2</text>
                    <line x1="90" y1="115" x2="104" y2="115" stroke="#fde047" stroke-width="2.2"/>
                    <rect x="108" y="105" width="22" height="20" rx="3" fill="rgba(74,222,128,0.35)" stroke="#4ade80" stroke-width="1.8"/>
                    <text x="119" y="119" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="900">3</text>
                    <text x="75" y="142" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">én efter én</text>
                    <!-- Ned-pil fra grenene -->
                    <line x1="184" y1="102" x2="184" y2="122" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="178,119 184,129 190,119" fill="#38bdf8"/>
                    <text x="184" y="142" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">tog ned</text>
                </svg>
            ` : '';

        // --- GRANTRÆET DEL 2 RENE BILLEDBOKSE (bund-mærkat) ---
        case 'gr_s2_varm_stue':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.80)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">en stor, varm stue</text>
                </svg>
            ` : '';

        case 'gr_s2_taepper':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.80)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">bløde tæpper</text>
                </svg>
            ` : '';

        case 'gr_s2_malerier':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.80)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">fine malerier</text>
                </svg>
            ` : '';

        case 'gr_s2_piger':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.80)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#bbf7d0" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">to piger</text>
                </svg>
            ` : '';

        case 'gr_s2_kurve':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.80)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">store kurve</text>
                </svg>
            ` : '';

        case 'gr_s2_pynt_detalje':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.82)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">papirhjerter · æbler · nødder</text>
                </svg>
            ` : '';

        case 'gr_s2_grantraeet_rent':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.80)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">grantræet</text>
                </svg>
            ` : '';

        case 'gr_s2_guldstjerne':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.82)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="800">guldstjerne &amp; tændte lys</text>
                </svg>
            ` : '';

        case 'gr_s2_sang':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.80)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">sang julesange</text>
                </svg>
            ` : '';

        // --- GRANTRÆET DEL 3 HYBRID-OVERLAYS ---
        case 'gr_s3_tjenestefolk_tog':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Stue -> ud-pil med træ -->
                    <rect x="16" y="103" width="38" height="24" rx="5" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.8"/>
                    <text x="35" y="142" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">stuen</text>
                    <line x1="60" y1="115" x2="108" y2="115" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="103,109 116,115 103,121" fill="#38bdf8"/>
                    <polygon points="134,102 124,126 144,126" fill="#4ade80"/>
                    <text x="108" y="142" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">tog træet</text>
                    <!-- Datidspil før <- nu -->
                    <line x1="222" y1="115" x2="174" y2="115" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="180,110 168,115 180,120" fill="#f87171"/>
                    <line x1="222" y1="104" x2="222" y2="126" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="180" y="142" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                    <text x="222" y="142" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        case 'gr_s3_foraar_endelig':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Gradvis ankomst trin for trin indtil foråret endelig er der -->
                    <circle cx="24" cy="116" r="3.8" fill="#64748b"/>
                    <line x1="34" y1="116" x2="52" y2="116" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2"/>
                    <circle cx="64" cy="116" r="5.5" fill="#94a3b8"/>
                    <line x1="76" y1="116" x2="96" y2="116" stroke="#7dd3fc" stroke-width="2.4" stroke-dasharray="3 2"/>
                    <circle cx="110" cy="116" r="7.5" fill="#38bdf8"/>
                    <line x1="124" y1="116" x2="152" y2="116" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="146,110 160,116 146,122" fill="#fbbf24"/>
                    <text x="72" y="142" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">endelig</text>
                    <!-- Forårssol -->
                    <circle cx="192" cy="116" r="12" fill="rgba(251,191,36,0.38)" stroke="#fde047" stroke-width="2.4"/>
                    <circle cx="192" cy="116" r="5" fill="#fde047"/>
                    <text x="192" y="142" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">foråret kom</text>
                </svg>
            ` : '';

        case 'gr_s3_sukkede_stille':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Stille suk-bue nedad fra træet -->
                    <polygon points="44,102 33,128 55,128" fill="rgba(202,138,4,0.5)" stroke="#eab308" stroke-width="1.8"/>
                    <path d="M 62 110 Q 94 106, 108 125" fill="none" stroke="#7dd3fc" stroke-width="2.8" stroke-dasharray="4 3" stroke-linecap="round"/>
                    <polygon points="102,124 112,130 113,119" fill="#7dd3fc"/>
                    <text x="72" y="143" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">sukkede stille</text>
                    <!-- Datidspil før <- nu -->
                    <line x1="220" y1="116" x2="156" y2="116" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="162,111 150,116 162,121" fill="#f87171"/>
                    <line x1="220" y1="104" x2="220" y2="128" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="164" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                    <text x="220" y="143" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        case 'gr_s3_slaebte_op_loft':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Trappe op til mørkt loft -->
                    <polyline points="18,128 34,128 34,120 50,120 50,112 66,112 66,104 82,104" fill="none" stroke="#94a3b8" stroke-width="2.2"/>
                    <path d="M 22 122 L 70 102" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
                    <polygon points="65,100 76,100 70,108" fill="#38bdf8"/>
                    <text x="54" y="143" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">op på loftet</text>
                    <!-- Overstreget sol -->
                    <circle cx="128" cy="115" r="9.5" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="1.8"/>
                    <line x1="116" y1="126" x2="140" y2="104" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
                    <text x="128" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">mørkt</text>
                    <!-- Datidspil før <- nu -->
                    <line x1="222" y1="115" x2="176" y2="115" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="182,110 170,115 182,120" fill="#f87171"/>
                    <line x1="222" y1="104" x2="222" y2="126" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="182" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                    <text x="222" y="143" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        case 'gr_s3_planter_ude_igen':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Fremtidspil -> forår + plante ude igen -->
                    <line x1="20" y1="116" x2="78" y2="116" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="73,110 86,116 73,122" fill="#38bdf8"/>
                    <text x="52" y="142" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">til foråret</text>
                    <polygon points="122,101 111,126 133,126" fill="#4ade80" stroke="#86efac" stroke-width="1.5"/>
                    <line x1="105" y1="126" x2="139" y2="126" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="122" y="142" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">planter ude</text>
                    <!-- Gentagelsesloop (igen) -->
                    <path d="M 192 104 A 12 12 0 1 1 181 120" fill="none" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
                    <polygon points="188,99 197,105 188,110" fill="#fde047"/>
                    <text x="190" y="142" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">igen</text>
                </svg>
            ` : '';

        case 'gr_s3_dagene_gik_ensomt':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Dage der går -> indtil lille mus -->
                    <circle cx="24" cy="116" r="4" fill="#64748b"/>
                    <circle cx="44" cy="116" r="4" fill="#94a3b8"/>
                    <circle cx="64" cy="116" r="4" fill="#cbd5e1"/>
                    <line x1="76" y1="116" x2="120" y2="116" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="114,110 126,116 114,122" fill="#38bdf8"/>
                    <text x="72" y="142" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">dagene gik</text>
                    <!-- Lille mus + ? -->
                    <ellipse cx="162" cy="118" rx="11" ry="7" fill="rgba(148,163,184,0.45)" stroke="#e2e8f0" stroke-width="1.8"/>
                    <circle cx="154" cy="111" r="3.5" fill="#cbd5e1"/>
                    <text x="198" y="123" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="19" font-weight="900">?</text>
                    <text x="176" y="142" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">lille mus</text>
                </svg>
            ` : '';

        case 'gr_s3_fortalte_mus':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Træet fortæller -> skov, sol, jul -->
                    <circle cx="38" cy="116" r="11" fill="#15803d" stroke="#fde047" stroke-width="2"/>
                    <polygon points="38,108 32,121 44,121" fill="#86efac"/>
                    <text x="38" y="142" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">fortalte</text>
                    <line x1="54" y1="112" x2="108" y2="106" stroke="#7dd3fc" stroke-width="2.2"/>
                    <line x1="54" y1="116" x2="108" y2="116" stroke="#7dd3fc" stroke-width="2.2"/>
                    <line x1="54" y1="120" x2="108" y2="126" stroke="#7dd3fc" stroke-width="2.2"/>
                    <polygon points="126,102 120,113 132,113" fill="#4ade80"/>
                    <circle cx="164" cy="114" r="5.5" fill="#fbbf24"/>
                    <polygon points="202,107 204,112 209,112 205,115 206,120 202,117 198,120 199,115 195,112 200,112" fill="#fde047"/>
                    <text x="164" y="142" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">skov · sol · jul</text>
                </svg>
            ` : '';

        case 'gr_s3_aldrig_sollys':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="0" width="240" height="150" fill="rgba(6, 15, 28, 0.25)"/>
                    <line x1="36" y1="16" x2="204" y2="112" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/>
                    <line x1="204" y1="16" x2="36" y2="112" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/>
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.84)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">aldrig sollys</text>
                </svg>
            ` : '';

        case 'gr_s3_set_meget':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Øje -> ser mange oplevelser (skov, sol, stjerne) + ! -->
                    <path d="M 18 115 Q 42 98, 66 115 Q 42 132, 18 115 Z" fill="rgba(56,189,248,0.22)" stroke="#7dd3fc" stroke-width="2.2"/>
                    <circle cx="42" cy="115" r="6" fill="#38bdf8"/>
                    <text x="42" y="142" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">set</text>
                    <line x1="74" y1="115" x2="102" y2="115" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
                    <polygon points="97,110 108,115 97,120" fill="#fde047"/>
                    <polygon points="126,104 118,125 134,125" fill="#4ade80"/>
                    <circle cx="156" cy="115" r="7" fill="#fbbf24"/>
                    <polygon points="186,104 189,112 197,112 191,117 193,125 186,120 179,125 181,117 175,112 183,112" fill="#fde047"/>
                    <line x1="216" y1="102" x2="216" y2="119" stroke="#f87171" stroke-width="3.6" stroke-linecap="round"/>
                    <circle cx="216" cy="126" r="2.6" fill="#f87171"/>
                    <text x="166" y="142" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="800">meget!</text>
                </svg>
            ` : '';

        case 'gr_s3_vaeret_lykkelig':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Strålende glad smiley + datidspil før <- nu -->
                    <circle cx="50" cy="115" r="14" fill="rgba(251,191,36,0.32)" stroke="#fbbf24" stroke-width="2.2"/>
                    <circle cx="45" cy="112" r="2" fill="#fef08a"/><circle cx="55" cy="112" r="2" fill="#fef08a"/>
                    <path d="M 43 119 Q 50 126, 57 119 Z" fill="#fde047"/>
                    <text x="50" y="143" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">lykkelig!</text>
                    <line x1="216" y1="115" x2="128" y2="115" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="134,109 122,115 134,121" fill="#f87171"/>
                    <circle cx="116" cy="115" r="6" fill="#ef4444" stroke="#fca5a5" stroke-width="1.6"/>
                    <line x1="216" y1="104" x2="216" y2="126" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="136" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                    <text x="216" y="143" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        case 'gr_s3_dejlige_tider':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <rect x="16" y="102" width="102" height="28" rx="14" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1.8"/>
                    <circle cx="40" cy="116" r="7" fill="#fbbf24"/>
                    <path d="M 62 116 L 70 123 L 86 108" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    <text x="67" y="143" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">dejlige tider</text>
                    <line x1="218" y1="116" x2="148" y2="116" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="154,110 142,116 154,122" fill="#f87171"/>
                    <line x1="218" y1="104" x2="218" y2="128" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="156" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                    <text x="218" y="143" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        case 'gr_s3_trak_ned_gaard':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Trappe NEDAD med grantræ -->
                    <polyline points="18,104 38,104 38,112 58,112 58,120 78,120 78,128 100,128" fill="none" stroke="#94a3b8" stroke-width="2.2"/>
                    <path d="M 36 101 L 90 124" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="84,127 96,127 90,117" fill="#38bdf8"/>
                    <polygon points="122,107 113,128 131,128" fill="rgba(202,138,4,0.65)" stroke="#eab308" stroke-width="1.6"/>
                    <text x="72" y="143" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">trak ned</text>
                    <!-- Datidspil før <- nu -->
                    <line x1="220" y1="115" x2="164" y2="115" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="170,110 158,115 170,120" fill="#f87171"/>
                    <line x1="220" y1="104" x2="220" y2="126" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="172" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                    <text x="220" y="143" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        case 'gr_s3_livet_igen_jubel':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Gradvis vækst (livet) -->
                    <rect x="18" y="120" width="14" height="9" rx="2" fill="rgba(74,222,128,0.4)" stroke="#4ade80" stroke-width="1.4"/>
                    <rect x="38" y="112" width="16" height="17" rx="2" fill="rgba(74,222,128,0.65)" stroke="#4ade80" stroke-width="1.6"/>
                    <rect x="60" y="102" width="18" height="27" rx="2.5" fill="rgba(251,191,36,0.75)" stroke="#fde047" stroke-width="1.8"/>
                    <text x="48" y="143" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">livet</text>
                    <!-- Loop (igen) -->
                    <path d="M 114 104 A 11 11 0 1 1 103 118" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
                    <polygon points="110,100 119,105 110,109" fill="#38bdf8"/>
                    <text x="112" y="143" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">igen</text>
                    <!-- Jubel-bølger + ! -->
                    <path d="M 150 108 Q 158 116, 150 124" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
                    <path d="M 164 104 Q 174 116, 164 128" fill="none" stroke="#f97316" stroke-width="3.2" stroke-linecap="round"/>
                    <line x1="204" y1="102" x2="204" y2="119" stroke="#fde047" stroke-width="3.8" stroke-linecap="round"/>
                    <circle cx="204" cy="126" r="2.8" fill="#fde047"/>
                    <text x="180" y="143" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">jublede!</text>
                </svg>
            ` : '';

        case 'gr_s3_gule_visne_grene':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Tilstandsforandring: grøn -> gul & vissen -->
                    <polygon points="56,101 44,128 68,128" fill="rgba(74,222,128,0.55)" stroke="#4ade80" stroke-width="1.8"/>
                    <text x="56" y="143" text-anchor="middle" fill="#86efac" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">grøn</text>
                    <line x1="84" y1="115" x2="146" y2="115" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="140,109 154,115 140,121" fill="#fbbf24"/>
                    <polygon points="184,101 172,128 196,128" fill="rgba(202,138,4,0.55)" stroke="#eab308" stroke-width="1.8" stroke-dasharray="4 2"/>
                    <text x="184" y="143" text-anchor="middle" fill="#fde047" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">gul &amp; vissen</text>
                </svg>
            ` : '';

        case 'gr_s3_rev_stjerne_af':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Stjerne revet af toppen -->
                    <polygon points="44,104 34,129 54,129" fill="rgba(202,138,4,0.45)" stroke="#eab308" stroke-width="1.8"/>
                    <line x1="60" y1="112" x2="106" y2="112" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="101,106 113,112 101,118" fill="#f87171"/>
                    <polygon points="130,102 133,110 141,110 135,115 137,123 130,118 123,123 125,115 119,110 127,110" fill="#fbbf24"/>
                    <text x="86" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">rev af</text>
                    <!-- Råbe-bølger -->
                    <path d="M 174 108 Q 182 116, 174 124" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
                    <path d="M 186 104 Q 198 116, 186 128" fill="none" stroke="#f97316" stroke-width="3.2" stroke-linecap="round"/>
                    <path d="M 200 100 Q 214 116, 200 132" fill="none" stroke="#ef4444" stroke-width="3.6" stroke-linecap="round"/>
                    <text x="192" y="143" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">råbte!</text>
                </svg>
            ` : '';

        case 'gr_s3_forbi_suk':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Tidslinje der slutter brat (Forbi!) -->
                    <line x1="24" y1="115" x2="132" y2="115" stroke="#94a3b8" stroke-width="2.8" stroke-linecap="round"/>
                    <circle cx="132" cy="115" r="5.5" fill="#ef4444"/>
                    <line x1="146" y1="101" x2="146" y2="129" stroke="#ef4444" stroke-width="3.6" stroke-linecap="round"/>
                    <!-- Nedadgående suk-bue -->
                    <path d="M 172 106 Q 194 106, 202 124" fill="none" stroke="#7dd3fc" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="196,122 204,130 207,119" fill="#7dd3fc"/>
                    <text x="120" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800">forbi, forbi!</text>
                </svg>
            ` : '';

        case 'gr_s3_karl_oekse':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.84)"/>
                    <!-- Hel stamme -> hugget i små stykker -->
                    <rect x="18" y="110" width="40" height="11" rx="3" fill="rgba(202,138,4,0.55)" stroke="#eab308" stroke-width="1.8"/>
                    <line x1="64" y1="115" x2="94" y2="115" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="89,110 100,115 89,120" fill="#f87171"/>
                    <rect x="106" y="110" width="11" height="11" rx="2" fill="#eab308"/>
                    <rect x="121" y="110" width="11" height="11" rx="2" fill="#eab308"/>
                    <rect x="136" y="110" width="11" height="11" rx="2" fill="#eab308"/>
                    <text x="82" y="143" text-anchor="middle" fill="#fde68a" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">huggede i stykker</text>
                    <!-- Datidspil før <- nu -->
                    <line x1="222" y1="115" x2="174" y2="115" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="180,110 168,115 180,120" fill="#f87171"/>
                    <line x1="222" y1="104" x2="222" y2="126" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="180" y="143" text-anchor="middle" fill="#fca5a5" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">før</text>
                    <text x="222" y="143" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="800">nu</text>
                </svg>
            ` : '';

        // --- GRANTRÆET DEL 3 RENE BILLEDBOKSE (bund-mærkat) ---
        case 'gr_s3_vinter':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.80)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#bae6fd" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">vinter</text>
                </svg>
            ` : '';

        case 'gr_s3_paa_loftet':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.80)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">på loftet</text>
                </svg>
            ` : '';

        case 'gr_s3_lyse_gaard':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
                    <rect x="0" y="118" width="240" height="32" fill="rgba(6, 15, 28, 0.80)"/>
                    <text x="120" y="139" text-anchor="middle" fill="#fef08a" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800">den lyse gård</text>
                </svg>
            ` : '';

        case 'der_var_saa_kloge':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="10" y="72" width="84" height="68" rx="10" fill="rgba(6, 11, 25, 0.82)" stroke="#fde047" stroke-width="2"/>
                        <rect x="20" y="112" width="14" height="20" rx="3" fill="#1e3a5f" stroke="#38bdf8" stroke-width="1.5"/>
                        <rect x="42" y="96" width="14" height="36" rx="3" fill="#0369a1" stroke="#38bdf8" stroke-width="1.5"/>
                        <rect x="64" y="80" width="18" height="52" rx="4" fill="#ca8a04" stroke="#fde047" stroke-width="2"/>
                        <path d="M 73 72 L 75 76 L 79 78 L 75 80 L 73 84 L 71 80 L 67 78 L 71 76 Z" fill="#fde047"/>
                    </svg>
                `
                : `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="10" y="72" width="84" height="68" rx="10" fill="rgba(24, 18, 30, 0.82)" stroke="#fb923c" stroke-width="2"/>
                        <rect x="22" y="120" width="18" height="12" rx="3" fill="rgba(251,146,60,0.45)" stroke="#fb923c" stroke-width="1.5"/>
                        <rect x="52" y="80" width="20" height="52" rx="4" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4,3"/>
                        <line x1="56" y1="98" x2="68" y2="110" stroke="#fb923c" stroke-width="2.5" stroke-linecap="round"/>
                        <line x1="68" y1="98" x2="56" y2="110" stroke="#fb923c" stroke-width="2.5" stroke-linecap="round"/>
                    </svg>
                `;
        case 'fortalte_dem':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.78)"/>
                        <circle cx="48" cy="128" r="11" fill="#fde047"/>
                        <path d="M 68 118 Q 78 128 68 138" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                        <path d="M 78 113 Q 92 128 78 143" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
                        <line x1="98" y1="128" x2="152" y2="128" stroke="#fde047" stroke-width="3"/>
                        <polygon points="150,122 162,128 150,134" fill="#fde047"/>
                        <circle cx="180" cy="128" r="6" fill="#4ade80"/>
                        <circle cx="198" cy="128" r="6" fill="#4ade80"/>
                        <circle cx="216" cy="128" r="6" fill="#4ade80"/>
                    </svg>
                `
                : `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="106" width="240" height="44" fill="rgba(24, 18, 30, 0.78)"/>
                        <circle cx="120" cy="128" r="14" fill="none" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="4,3"/>
                        <line x1="109" y1="139" x2="131" y2="117" stroke="#fb923c" stroke-width="3"/>
                    </svg>
                `;
        case 'hans_datter':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="104" width="240" height="46" fill="rgba(6, 11, 25, 0.8)"/>
                        <polygon points="34,132 39,120 48,128 57,120 62,132" fill="#fde047"/>
                        <line x1="72" y1="128" x2="154" y2="128" stroke="#f472b6" stroke-width="3"/>
                        <polygon points="152,122 164,128 152,134" fill="#f472b6"/>
                        <circle cx="184" cy="128" r="12" fill="rgba(244,114,182,0.3)" stroke="#f472b6" stroke-width="2.5"/>
                        <circle cx="184" cy="128" r="5" fill="#f472b6"/>
                    </svg>
                `
                : '';
        case 'vinder_hende':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="10" y="10" width="66" height="42" rx="10" fill="rgba(6, 11, 25, 0.82)" stroke="#fde047" stroke-width="2"/>
                        <polygon points="26,38 31,24 43,32 55,24 60,38" fill="#fde047"/>
                        <path d="M 80 32 Q 112 32 126 56" fill="none" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                        <polygon points="119,56 130,64 131,50" fill="#fde047"/>
                    </svg>
                `
                : '';
        case 'tager_til_slottet':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="108" width="240" height="42" fill="rgba(6, 11, 25, 0.72)"/>
                        <circle cx="34" cy="129" r="7" fill="#38bdf8"/>
                        <line x1="48" y1="129" x2="188" y2="129" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                        <polygon points="184,121 202,129 184,137" fill="#fde047"/>
                        <circle cx="212" cy="129" r="8" fill="#fde047"/>
                    </svg>
                `
                : '';
        case 'hest_vs_ged':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="6" y="6" width="228" height="138" rx="8" fill="none" stroke="#38bdf8" stroke-width="3"/>
                    </svg>
                `
                : `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect width="240" height="150" fill="rgba(16, 20, 25, 0.42)"/>
                        <circle cx="120" cy="75" r="36" fill="rgba(16, 20, 25, 0.65)" stroke="#fb923c" stroke-width="4"/>
                        <line x1="94" y1="49" x2="146" y2="101" stroke="#fb923c" stroke-width="4.5" stroke-linecap="round"/>
                        <line x1="146" y1="49" x2="94" y2="101" stroke="#fb923c" stroke-width="4.5" stroke-linecap="round"/>
                    </svg>
                `;
        default:
            return '';
    }
}

// ============================================================================
// RENDER-FUNKTION: KUN DEN VALGTE KASSE DUKKER OP VED KLIK PÅ ET ORD
// ============================================================================
export function createSentence1VisualLab(vrimmelStageEl) {
    if (!document.getElementById('kh-s1-visual-styles')) {
        const st = document.createElement('style');
        st.id = 'kh-s1-visual-styles';
        st.textContent = `
            .kh-s1-hint-pill {
                margin-top: 0.55rem;
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: rgba(21, 26, 33, 0.72);
                border: 1px dashed rgba(203, 213, 225, 0.24);
                color: #94a3b8;
                padding: 0.3rem 0.75rem;
                border-radius: 999px;
                font-size: 0.78rem;
                font-weight: 600;
            }
            .kh-s1-lab-wrap {
                margin-top: 0.75rem;
                background: #12171e;
                border: 1.5px solid rgba(76, 155, 166, 0.55);
                border-radius: 14px;
                padding: 0.85rem 1rem;
                box-shadow: 0 10px 24px rgba(0, 0, 0, 0.36);
                color: #f1f5f9;
            }
            .kh-s1-top-bar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 0.5rem;
                margin-bottom: 0.65rem;
            }
            .kh-s1-active-pill {
                background: #1a212b;
                border: 1px solid rgba(76, 155, 166, 0.55);
                color: #f1f5f9;
                padding: 0.3rem 0.8rem;
                border-radius: 999px;
                font-size: 0.86rem;
                font-weight: 700;
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
            }
            .kh-s1-close-btn {
                background: transparent;
                border: 1px solid rgba(203, 213, 225, 0.18);
                color: #94a3b8;
                padding: 0.28rem 0.65rem;
                border-radius: 8px;
                font-size: 0.78rem;
                font-weight: 600;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 0.35rem;
                transition: all 0.16s ease;
            }
            .kh-s1-close-btn:hover {
                color: #f1f5f9;
                border-color: rgba(203, 213, 225, 0.45);
                background: rgba(255, 255, 255, 0.05);
            }
            .kh-s1-dichotomy-grid {
                display: grid;
                grid-template-columns: 1fr auto 1fr;
                gap: 0.65rem;
                align-items: stretch;
            }
            @media (max-width: 680px) {
                .kh-s1-dichotomy-grid {
                    grid-template-columns: 1fr;
                }
            }
            .kh-s1-pic-card {
                background: #1a212b;
                border-radius: 11px;
                padding: 0.55rem;
                border: 1px solid rgba(76, 155, 166, 0.42);
                display: flex;
                flex-direction: column;
                gap: 0.4rem;
            }
            .kh-s1-pic-card.antonym {
                border-color: rgba(203, 213, 225, 0.16);
            }
            .kh-s1-card-title {
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
                font-size: 0.82rem;
                font-weight: 700;
                color: #7ec4ce;
            }
            .kh-s1-pic-card.antonym .kh-s1-card-title {
                color: #94a3b8;
            }
            .kh-s1-hybrid-stage {
                position: relative;
                width: 100%;
                border-radius: 8px;
                overflow: hidden;
            }
            .kh-s1-illus-img {
                width: 100%;
                aspect-ratio: 16 / 10;
                object-fit: cover;
                border-radius: 8px;
                border: 1px solid rgba(203, 213, 225, 0.14);
                display: block;
            }
            .kh-s1-hybrid-overlay {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
            }
            .kh-s1-vs-pillar {
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .kh-s1-vs-badge {
                background: #151a21;
                border: 1.5px solid rgba(76, 155, 166, 0.6);
                color: #7ec4ce;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 34px;
                height: 34px;
                border-radius: 999px;
            }
            .kh-vrimmel-spotlight-ring {
                position: absolute;
                transform: translate(-50%, -50%);
                border: 2.5px solid #7ec4ce;
                background: rgba(76, 155, 166, 0.16);
                border-radius: 999px;
                box-shadow: 0 0 0 4px rgba(16, 20, 25, 0.45), 0 0 22px rgba(76, 155, 166, 0.75);
                pointer-events: none;
                z-index: 18;
                display: flex;
                align-items: flex-end;
                justify-content: center;
                animation: khPulseSpot 1.6s infinite ease-in-out;
            }
            .kh-vrimmel-spotlight-lbl {
                transform: translateY(115%);
                background: rgba(16, 20, 25, 0.94);
                border: 1px solid rgba(126, 196, 206, 0.7);
                color: #e2e8f0;
                font-size: 0.73rem;
                font-weight: 700;
                padding: 0.18rem 0.55rem;
                border-radius: 999px;
                white-space: nowrap;
            }
            @keyframes khPulseSpot {
                0%, 100% { transform: translate(-50%, -50%) scale(1); }
                50% { transform: translate(-50%, -50%) scale(1.07); }
            }
        `;
        document.head.appendChild(st);
    }

    const host = document.createElement('div');
    let activeNodeId = null;
    let showIdleHint = true;

    function clearVrimmelOverlay() {
        if (!vrimmelStageEl) return;
        vrimmelStageEl.querySelectorAll('.kh-vrimmel-spotlight-ring').forEach(el => el.remove());
    }

    function updateVrimmelOverlay(node) {
        clearVrimmelOverlay();
        if (!vrimmelStageEl || !node || !node.vrimmelSpot) return;

        const spots = [node.vrimmelSpot, ...(node.vrimmelSpot.multiTargets || [])];
        spots.forEach(sp => {
            const ring = document.createElement('div');
            ring.className = 'kh-vrimmel-spotlight-ring';
            const size = (sp.radius || 12) * 5.2;
            ring.style.left = `${sp.x}%`;
            ring.style.top = `${sp.y}%`;
            ring.style.width = `${size}px`;
            ring.style.height = `${size}px`;
            ring.innerHTML = `<span class="kh-vrimmel-spotlight-lbl">${sp.label}</span>`;
            vrimmelStageEl.appendChild(ring);
        });
    }

    function render() {
        if (!activeNodeId) {
            clearVrimmelOverlay();
            host.innerHTML = showIdleHint
                ? `<div class="kh-s1-hint-pill">${ICON_EYE}<span>Klik på et ord i sætningen</span></div>`
                : '';
            return;
        }

        const node = SENTENCE_1_VISUAL_NODES.find(n => n.id === activeNodeId)
            || SCENE_2_VISUAL_NODES.find(n => n.id === activeNodeId)
            || SCENE_3_VISUAL_NODES.find(n => n.id === activeNodeId)
            || GRANTRAEET_VISUAL_NODES.find(n => n.id === activeNodeId)
            || SMOK_WAWELSKI_VISUAL_NODES.find(n => n.id === activeNodeId)
            || BAZYLISZEK_VISUAL_NODES.find(n => n.id === activeNodeId)
            || LECH_CZECH_RUS_VISUAL_NODES.find(n => n.id === activeNodeId)
            || SENTENCE_1_VISUAL_NODES[0];
        updateVrimmelOverlay(node);

        const leftMedia = node.leftDiagramType
            ? (node.diagramLabel
                ? `
                    <div class="kh-s1-hybrid-stage">
                        ${renderCustomDiagram(node.leftDiagramType)}
                        ${node.diagramNegated ? khNegationImageOverlay(node.diagramLabel) : khLabelBand(node.diagramLabel)}
                    </div>
                `
                : renderCustomDiagram(node.leftDiagramType))
            : `
                <div class="kh-s1-hybrid-stage">
                    <img src="${node.leftImg}" alt="${node.leftTitle}" class="kh-s1-illus-img" />
                    ${node.hybridOverlaySvg || renderHybridOverlaySvg(node.id, 'left')}
                </div>
                ${node.leftBelowDiagramType ? renderCustomDiagram(node.leftBelowDiagramType) : ''}
            `;

        const isGrantraeetCleanBox = Boolean(node && typeof node.id === 'string' && (node.id.startsWith('gr_s1_') || node.id.startsWith('gr_s2_') || node.id.startsWith('gr_s3_')));
        const isKlodsHansDel1CleanBox = Boolean(node && SENTENCE_1_VISUAL_NODES.some(n => n.id === node.id));
        const isKlodsHansDel2CleanBox = Boolean(node && SCENE_2_VISUAL_NODES.some(n => n.id === node.id));
        const isKlodsHansDel3CleanBox = Boolean(node && SCENE_3_VISUAL_NODES.some(n => n.id === node.id));
        const isSmokWawelskiCleanBox = Boolean(node && typeof node.id === 'string' && node.id.startsWith('sw_s'));
        const isBazyliszekCleanBox = Boolean(node && typeof node.id === 'string' && node.id.startsWith('bz_s'));
        const isLechCleanBox = Boolean(node && typeof node.id === 'string' && node.id.startsWith('lcr_s'));
        const isCleanAndersenBox = isGrantraeetCleanBox || isKlodsHansDel1CleanBox || isKlodsHansDel2CleanBox || isKlodsHansDel3CleanBox || isSmokWawelskiCleanBox || isBazyliszekCleanBox || isLechCleanBox;

        const hasRight = !isCleanAndersenBox && Boolean(node.rightDiagramType || node.rightImg);
        const rightMedia = !hasRight ? '' : (node.rightDiagramType
            ? renderCustomDiagram(node.rightDiagramType)
            : `
                <div class="kh-s1-hybrid-stage">
                    <img src="${node.rightImg}" alt="${node.rightTitle}" class="kh-s1-illus-img" />
                    ${renderHybridOverlaySvg(node.id, 'right')}
                </div>
            `);

        host.innerHTML = `
            <div class="kh-s1-lab-wrap mode-hybrid">
                <div class="kh-s1-top-bar" ${isCleanAndersenBox ? 'style="justify-content: flex-end;"' : ''}>
                    ${isCleanAndersenBox ? '' : `
                        <span class="kh-s1-active-pill">
                            ${node.icon}
                            <span>${node.chipLabel}</span>
                        </span>
                    `}
                    <button type="button" class="kh-s1-close-btn" id="kh-s1-close-btn">
                        ${ICON_CLOSE}
                        <span>Luk</span>
                    </button>
                </div>

                <div class="kh-s1-dichotomy-grid" ${!hasRight ? 'style="grid-template-columns: minmax(0, 340px); justify-content: center;"' : ''}>
                    <div class="kh-s1-pic-card" id="kh-s1-left-pic">
                        ${(node.hideLeftTitle || isCleanAndersenBox) ? '' : `<div class="kh-s1-card-title">${ICON_DOT_SOLID}<span>${node.leftTitle}</span></div>`}
                        ${leftMedia}
                    </div>
                    ${hasRight ? `
                        <div class="kh-s1-vs-pillar">
                            <span class="kh-s1-vs-badge" aria-label="Modsat">${ICON_NOT_EQUAL}</span>
                        </div>

                        <div class="kh-s1-pic-card antonym" id="kh-s1-right-pic">
                            <div class="kh-s1-card-title">${ICON_DOT_RING}<span>${node.rightTitle}</span></div>
                            ${rightMedia}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;

        const closeBtn = host.querySelector('#kh-s1-close-btn');
        if (closeBtn) {
            closeBtn.onclick = () => {
                activeNodeId = null;
                render();
            };
        }
    }

    host.selectToken = (token, tokenIdx = 0) => {
        const brotherMatch = findVisualNodeForBrotherToken(token);
        const matched = brotherMatch || findSentence1NodeByToken(token, tokenIdx);
        if (matched) {
            activeNodeId = matched.id;
            render();
        }
    };

    host.selectNodeById = (nodeId) => {
        if (!nodeId) return;
        activeNodeId = nodeId;
        render();
    };

    host.close = (hideHint = false) => {
        activeNodeId = null;
        showIdleHint = !hideHint;
        render();
    };

    render();
    return host;
}
