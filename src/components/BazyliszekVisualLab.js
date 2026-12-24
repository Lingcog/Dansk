/**
 * BazyliszekVisualLab.js
 *
 * Visuelle forklaringskort (eventyr-illustration + polsk-mærket SVG-diagram-overlay (@andersen 6 principper)) til
 * "Bazyliszek" (Del 1, Del 2 og Del 3) - 100 % polsk i selve forklaringsboksen, ingen oversættelse.
 * 2 fokuserede hybrid-chunks pr. sætning (54 noder i alt) med vrimlebillede-hotspots og korte polske mærkater direkte på billederne.
 */

const ICON_CLOCK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 8.5 14"/></svg>`;
const ICON_HOME = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>`;
const ICON_STAIRS = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4v-4h4v-4h4V8h4"/></svg>`;
const ICON_EYE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/></svg>`;
const ICON_STONE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 19 3 13 8 6 16 5 21 12 18 19 6 19"/></svg>`;
const ICON_MIRROR = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><line x1="9" y1="8" x2="13" y2="12"/><line x1="12" y1="7" x2="15" y2="10"/></svg>`;
const ICON_FLAME = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 1 1-10 0c0-2 1-4 2-6 0 2 1 3 2 3-1-3 0-6 1-8Z"/></svg>`;
const ICON_SHIELD = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
const ICON_SPARK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4"/><path d="M12 18v4"/><path d="M4.93 4.93l2.83 2.83"/><path d="M16.24 16.24l2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="M4.93 19.07l2.83-2.83"/><path d="M16.24 7.76l2.83-2.83"/></svg>`;
const ICON_SOUND = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>`;
const ICON_MUSIC = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`;
const ICON_BOOK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;

// ============================================================================
// @andersen INTEGREREDE 1:1-DIAGRAMMER - DEL 1, DEL 2 & DEL 3 (100 % polsk)
// - Hvert nøgleord sidder 1:1 direkte på sit eget grafiske element (ingen separat tekstboks)
// - Kun pil ved ægte bevægelse/retning; datid altid ← (← teraz)
// - Stort rødt kryds (✕) hen over billedet ved negation
// ============================================================================

// DEL 1 - 18 integrerede 1:1-diagrammer
const OVERLAY_S1_PAST_WARSAW = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 16 130 V 117 L 26 109 L 36 117 V 130 Z" fill="rgba(251,191,36,0.20)" stroke="#fbbf24" stroke-width="1.6"/>
    <path d="M 40 130 V 114 L 52 106 L 64 114 V 130 Z" fill="rgba(126,196,206,0.22)" stroke="#7ec4ce" stroke-width="1.6"/>
    <path d="M 68 130 V 118 L 78 111 L 88 118 V 130 Z" fill="rgba(248,113,113,0.20)" stroke="#f87171" stroke-width="1.6"/>
    <text x="52" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">stara Warszawa</text>
    <text x="150" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">dawno temu</text>
    <text x="216" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="9" font-weight="800">teraz</text>
    <line x1="216" y1="118" x2="216" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 2"/>
    <line x1="210" y1="129" x2="128" y2="129" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="132,124 120,129 132,134" fill="#fde047"/>
    <circle cx="115" cy="129" r="5" fill="#fde047" stroke="#0b1326" stroke-width="1.4"/>
</svg>`;

const OVERLAY_S1_NARROW_COLORFUL_STREET = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <line x1="20" y1="131" x2="46" y2="105" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
    <line x1="90" y1="131" x2="64" y2="105" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
    <line x1="26" y1="118" x2="42" y2="118" stroke="#fde047" stroke-width="2"/>
    <polygon points="40,114 48,118 40,122" fill="#fde047"/>
    <line x1="84" y1="118" x2="68" y2="118" stroke="#fde047" stroke-width="2"/>
    <polygon points="70,114 62,118 70,122" fill="#fde047"/>
    <text x="55" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">wąska ulica</text>
    <path d="M 128 131 V 115 L 140 106 L 152 115 V 131 Z" fill="rgba(251,191,36,0.26)" stroke="#fbbf24" stroke-width="1.8"/>
    <path d="M 158 131 V 112 L 170 104 L 182 112 V 131 Z" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="1.8"/>
    <path d="M 188 131 V 116 L 200 108 L 212 116 V 131 Z" fill="rgba(248,113,113,0.26)" stroke="#f87171" stroke-width="1.8"/>
    <text x="170" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">kolorowe domy</text>
</svg>`;

const OVERLAY_S1_DEEP_DARK_CELLAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 32 121 V 110 L 54 101 L 76 110 V 121 Z" fill="rgba(148,163,184,0.18)" stroke="#cbd5e1" stroke-width="1.8"/>
    <line x1="22" y1="122" x2="86" y2="122" stroke="#94a3b8" stroke-width="1.8"/>
    <line x1="54" y1="124" x2="54" y2="132" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="50,129 54,135 58,129" fill="#fde047"/>
    <text x="54" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">pod domem</text>
    <path d="M 136 132 C 138 104 202 104 204 132 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.2"/>
    <path d="M 152 132 C 154 114 186 114 188 132 Z" fill="#020408"/>
    <text x="170" y="145" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">ciemna piwnica</text>
</svg>`;

const OVERLAY_S1_NOBODY_ENTER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <line x1="68" y1="14" x2="172" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <line x1="172" y1="14" x2="68" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.90)"/>
    <circle cx="48" cy="111" r="4.5" fill="#e2e8f0"/>
    <path d="M 40 127 Q 48 118 56 127" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <circle cx="48" cy="117" r="13" fill="none" stroke="#ef4444" stroke-width="2.2"/>
    <line x1="39" y1="108" x2="57" y2="126" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
    <text x="48" y="144" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="10" font-weight="800">nikt</text>
    <path d="M 134 131 C 136 105 186 105 188 131 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2"/>
    <line x1="146" y1="108" x2="176" y2="130" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="176" y1="108" x2="146" y2="130" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <text x="161" y="144" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">nie chciał wchodzić</text>
</svg>`;

const OVERLAY_S1_MONSTER_IN_CELLAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 26 131 C 28 105 88 105 90 131 Z" fill="#090d14" stroke="#38bdf8" stroke-width="2"/>
    <line x1="58" y1="112" x2="58" y2="126" stroke="#7dd3fc" stroke-width="1.6"/>
    <line x1="51" y1="119" x2="65" y2="119" stroke="#7dd3fc" stroke-width="1.6"/>
    <text x="58" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">zimna piwnica</text>
    <circle cx="176" cy="117" r="13" fill="rgba(74,222,128,0.20)" stroke="#4ade80" stroke-width="2"/>
    <circle cx="170" cy="115" r="3" fill="#fde047"/>
    <circle cx="182" cy="115" r="3" fill="#fde047"/>
    <text x="176" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">bazyliszek</text>
</svg>`;

const OVERLAY_S1_ROOSTER_AND_SNAKE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 44 113 L 49 103 L 55 110 L 61 103 L 66 113" fill="none" stroke="#f87171" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="55" cy="122" r="9" fill="rgba(251,146,60,0.24)" stroke="#fb923c" stroke-width="2"/>
    <polygon points="64,120 72,123 64,126" fill="#fde047"/>
    <text x="56" y="144" text-anchor="middle" fill="#fed7aa" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">głowa koguta</text>
    <text x="118" y="124" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="13" font-weight="800">+</text>
    <path d="M 142 126 Q 158 106 174 124 Q 190 136 208 114" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
    <text x="176" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">ogon węża</text>
</svg>`;

const OVERLAY_S1_YELLOW_GLOWING_EYES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="120" y="109" text-anchor="middle" fill="#fef08a" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">błyszczące</text>
    <path d="M 52 124 Q 76 111 100 124 Q 76 137 52 124 Z" fill="rgba(253,224,71,0.26)" stroke="#fde047" stroke-width="2.2"/>
    <circle cx="76" cy="124" r="4.5" fill="#fde047"/>
    <path d="M 140 124 Q 164 111 188 124 Q 164 137 140 124 Z" fill="rgba(253,224,71,0.26)" stroke="#fde047" stroke-width="2.2"/>
    <circle cx="164" cy="124" r="4.5" fill="#fde047"/>
    <line x1="76" y1="106" x2="76" y2="111" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="164" y1="106" x2="164" y2="111" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>
    <text x="120" y="146" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">żółte oczy</text>
</svg>`;

const OVERLAY_S1_MORE_DANGEROUS_SWORD = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="42" cy="118" r="6" fill="rgba(253,224,71,0.26)" stroke="#fde047" stroke-width="2"/>
    <circle cx="62" cy="118" r="6" fill="rgba(253,224,71,0.26)" stroke="#fde047" stroke-width="2"/>
    <text x="52" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">oczy</text>
    <text x="116" y="112" text-anchor="middle" fill="#fb923c" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">groźniejsze</text>
    <text x="116" y="132" text-anchor="middle" fill="#ef4444" font-family="system-ui,sans-serif" font-size="16" font-weight="900">&gt;</text>
    <line x1="168" y1="129" x2="196" y2="105" stroke="#cbd5e1" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="170" y1="119" x2="180" y2="129" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>
    <text x="184" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">ostry miecz</text>
</svg>`;

const OVERLAY_S1_LOOKED_IN_EYES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 22 118 Q 42 106 62 118 Q 42 130 22 118 Z" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <circle cx="42" cy="118" r="3.5" fill="#e2e8f0"/>
    <text x="42" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">spojrzał</text>
    <line x1="74" y1="118" x2="138" y2="118" stroke="#fde047" stroke-width="2.2" stroke-dasharray="4 3"/>
    <polygon points="135,113 146,118 135,123" fill="#fde047"/>
    <circle cx="172" cy="118" r="7" fill="rgba(253,224,71,0.26)" stroke="#fde047" stroke-width="2"/>
    <circle cx="196" cy="118" r="7" fill="rgba(253,224,71,0.26)" stroke="#fde047" stroke-width="2"/>
    <text x="184" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">w jego oczy</text>
</svg>`;

const OVERLAY_S1_TURNED_TO_STONE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="42" cy="111" r="5" fill="#7ec4ce"/>
    <path d="M 32 130 Q 42 119 52 130" fill="none" stroke="#7ec4ce" stroke-width="2.2" stroke-linecap="round"/>
    <text x="42" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">ktoś</text>
    <text x="112" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">zamieniał się</text>
    <line x1="74" y1="122" x2="142" y2="122" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="139,117 150,122 139,127" fill="#94a3b8"/>
    <polygon points="172,131 167,118 178,106 196,109 202,124 190,131" fill="rgba(148,163,184,0.32)" stroke="#94a3b8" stroke-width="2"/>
    <text x="184" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">w kamień</text>
</svg>`;

const OVERLAY_S1_WALKED_DOWN_STAIRS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 28 112 H 54 V 120 H 80 V 128 H 106 V 136 H 134" fill="none" stroke="#94a3b8" stroke-width="2.4" stroke-linejoin="round"/>
    <text x="116" y="110" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">zeszło</text>
    <line x1="68" y1="106" x2="136" y2="129" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="135,123 144,132 131,133" fill="#fbbf24"/>
    <text x="58" y="145" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800">po schodach</text>
    <text x="188" y="138" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">na dół</text>
</svg>`;

const OVERLAY_S1_NONE_RETURNED_HOME = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <line x1="68" y1="14" x2="172" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <line x1="172" y1="14" x2="68" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.90)"/>
    <line x1="36" y1="120" x2="108" y2="120" stroke="#94a3b8" stroke-width="2.4" stroke-dasharray="4 3"/>
    <polygon points="105,115 115,120 105,125" fill="#94a3b8"/>
    <line x1="62" y1="108" x2="86" y2="131" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="86" y1="108" x2="62" y2="131" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <text x="74" y="144" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">żaden nie wrócił</text>
    <path d="M 164 131 V 115 L 184 103 L 204 115 V 131 Z" fill="rgba(148,163,184,0.16)" stroke="#cbd5e1" stroke-width="2"/>
    <text x="184" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">do domu</text>
</svg>`;

const OVERLAY_S1_CHILDREN_AFRAID_HOUSE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="44" cy="112" r="4.5" fill="#f87171"/>
    <path d="M 36 129 Q 44 120 52 129" fill="none" stroke="#f87171" stroke-width="2"/>
    <circle cx="72" cy="112" r="4.5" fill="#f87171"/>
    <path d="M 64 129 Q 72 120 80 129" fill="none" stroke="#f87171" stroke-width="2"/>
    <line x1="58" y1="104" x2="58" y2="112" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="58" cy="116" r="1.4" fill="#fde047"/>
    <text x="58" y="144" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">dzieci bały się</text>
    <path d="M 156 131 V 115 L 178 103 L 200 115 V 131 Z" fill="rgba(15,23,42,0.7)" stroke="#94a3b8" stroke-width="2"/>
    <rect x="172" y="119" width="12" height="12" fill="#020408" stroke="#64748b" stroke-width="1.4"/>
    <text x="178" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">starego domu</text>
</svg>`;

const OVERLAY_S1_QUIET_EMPTY_STREET = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <line x1="24" y1="119" x2="92" y2="119" stroke="#64748b" stroke-width="2.2" stroke-dasharray="5 4"/>
    <circle cx="58" cy="119" r="3.5" fill="#94a3b8"/>
    <text x="58" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="10" font-weight="800">cicha</text>
    <text x="118" y="124" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="13" font-weight="800">+</text>
    <path d="M 146 130 V 116 L 158 108 L 170 116 V 130" fill="none" stroke="#64748b" stroke-width="1.8"/>
    <path d="M 186 130 V 116 L 198 108 L 210 116 V 130" fill="none" stroke="#64748b" stroke-width="1.8"/>
    <line x1="138" y1="130" x2="218" y2="130" stroke="#94a3b8" stroke-width="2"/>
    <text x="178" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">pusta ulica</text>
</svg>`;

const OVERLAY_S1_DEFEAT_WITHOUT_FIGHT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="58" cy="117" r="12" fill="rgba(126,196,206,0.20)" stroke="#7ec4ce" stroke-width="2"/>
    <text x="58" y="122" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="13" font-weight="900">?</text>
    <text x="58" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">pokonać?</text>
    <line x1="162" y1="128" x2="190" y2="106" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="176" cy="117" r="13" fill="none" stroke="#ef4444" stroke-width="2.2"/>
    <line x1="167" y1="108" x2="185" y2="126" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
    <text x="176" y="144" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="10" font-weight="800">bez walki</text>
</svg>`;

const OVERLAY_S1_SAD_CITIZENS_ASKED = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="56" cy="118" r="11" fill="rgba(148,163,184,0.16)" stroke="#7ec4ce" stroke-width="2"/>
    <circle cx="52" cy="115" r="1.4" fill="#e2e8f0"/>
    <circle cx="60" cy="115" r="1.4" fill="#e2e8f0"/>
    <path d="M 51 123 Q 56 118 61 123" fill="none" stroke="#f87171" stroke-width="2" stroke-linecap="round"/>
    <text x="56" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.4" font-weight="800">smutni mieszkańcy</text>
    <text x="156" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">pytali</text>
    <text x="216" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="9" font-weight="800">teraz</text>
    <line x1="216" y1="118" x2="216" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 2"/>
    <line x1="210" y1="129" x2="128" y2="129" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="132,124 120,129 132,134" fill="#fde047"/>
    <circle cx="115" cy="129" r="5" fill="#fde047" stroke="#0b1326" stroke-width="1.4"/>
</svg>`;

const OVERLAY_S1_WORKSHOP_MACIEK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 38 131 V 115 L 58 103 L 78 115 V 131 Z" fill="rgba(251,191,36,0.20)" stroke="#fbbf24" stroke-width="2"/>
    <rect x="52" y="119" width="12" height="12" fill="rgba(253,224,71,0.25)" stroke="#fde047" stroke-width="1.4"/>
    <text x="58" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">mały warsztat</text>
    <circle cx="176" cy="112" r="6" fill="none" stroke="#fde047" stroke-width="2"/>
    <path d="M 164 130 Q 176 119 188 130" fill="none" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
    <text x="176" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">mądry Maciek</text>
</svg>`;

const OVERLAY_S1_THINKING_SOLUTION = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="38" cy="127" r="2.4" fill="#7ec4ce"/>
    <circle cx="46" cy="122" r="3.4" fill="#7ec4ce"/>
    <circle cx="64" cy="115" r="11" fill="rgba(126,196,206,0.20)" stroke="#7ec4ce" stroke-width="2"/>
    <text x="64" y="120" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="12" font-weight="900">?</text>
    <text x="58" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">długo myślał</text>
    <circle cx="176" cy="117" r="10" fill="rgba(253,224,71,0.24)" stroke="#fde047" stroke-width="2"/>
    <line x1="176" y1="101" x2="176" y2="105" stroke="#fde047" stroke-width="2"/>
    <line x1="160" y1="117" x2="164" y2="117" stroke="#fde047" stroke-width="2"/>
    <line x1="188" y1="117" x2="192" y2="117" stroke="#fde047" stroke-width="2"/>
    <text x="176" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">rozwiązanie</text>
</svg>`;

// DEL 2 - 18 integrerede 1:1-diagrammer
const OVERLAY_S2_LOOK_SMALL_MIRROR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 24 118 Q 44 106 64 118 Q 44 130 24 118 Z" fill="none" stroke="#7ec4ce" stroke-width="2.2"/>
    <circle cx="44" cy="118" r="3.6" fill="#7ec4ce"/>
    <text x="44" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">spojrzał</text>
    <line x1="76" y1="118" x2="142" y2="118" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="4 3"/>
    <polygon points="139,114 148,118 139,122" fill="#7dd3fc"/>
    <rect x="166" y="105" width="24" height="26" rx="4" fill="rgba(125,211,252,0.22)" stroke="#7dd3fc" stroke-width="2"/>
    <line x1="172" y1="111" x2="183" y2="122" stroke="#e0f2fe" stroke-width="1.6"/>
    <text x="178" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">małe lusterko</text>
</svg>`;

const OVERLAY_S2_BRILLIANT_IDEA = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="110" cy="118" r="11" fill="rgba(253,224,71,0.24)" stroke="#fde047" stroke-width="2.2"/>
    <line x1="105" y1="133" x2="115" y2="133" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="110" y1="101" x2="110" y2="105" stroke="#fde047" stroke-width="2"/>
    <line x1="91" y1="118" x2="96" y2="118" stroke="#fde047" stroke-width="2"/>
    <line x1="124" y1="118" x2="129" y2="118" stroke="#fde047" stroke-width="2"/>
    <text x="46" y="123" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">nagle</text>
    <text x="184" y="123" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">genialny pomysł!</text>
</svg>`;

const OVERLAY_S2_GAZE_TO_STONE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="38" cy="118" r="6" fill="rgba(253,224,71,0.26)" stroke="#fde047" stroke-width="2"/>
    <circle cx="56" cy="118" r="6" fill="rgba(253,224,71,0.26)" stroke="#fde047" stroke-width="2"/>
    <text x="47" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">patrzy</text>
    <text x="114" y="112" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">zamienia</text>
    <line x1="78" y1="122" x2="144" y2="122" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="141,117 152,122 141,127" fill="#94a3b8"/>
    <polygon points="172,131 167,118 178,106 196,109 202,124 190,131" fill="rgba(148,163,184,0.32)" stroke="#94a3b8" stroke-width="2"/>
    <text x="184" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">w kamień</text>
</svg>`;

const OVERLAY_S2_MUST_SEE_SELF = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="52" cy="118" r="11" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <circle cx="48" cy="116" r="2.4" fill="#fde047"/>
    <circle cx="56" cy="116" r="2.4" fill="#fde047"/>
    <text x="58" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">samego siebie!</text>
    <text x="118" y="109" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">zobaczyć</text>
    <line x1="76" y1="116" x2="152" y2="116" stroke="#fde047" stroke-width="2.2"/>
    <polygon points="149,112 158,116 149,120" fill="#fde047"/>
    <line x1="154" y1="125" x2="78" y2="125" stroke="#7dd3fc" stroke-width="2.2"/>
    <polygon points="81,121 72,125 81,129" fill="#7dd3fc"/>
    <rect x="168" y="104" width="24" height="28" rx="4" fill="rgba(125,211,252,0.24)" stroke="#7dd3fc" stroke-width="2"/>
    <text x="180" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">w lustrze</text>
</svg>`;

const OVERLAY_S2_WENT_TO_GLAZIER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="38" cy="111" r="5" fill="#7ec4ce"/>
    <path d="M 28 130 Q 38 119 48 130" fill="none" stroke="#7ec4ce" stroke-width="2.2" stroke-linecap="round"/>
    <text x="38" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">chłopiec</text>
    <text x="108" y="112" text-anchor="middle" fill="#7ec4ce" font-family="system-ui,sans-serif" font-size="10" font-weight="800">poszedł</text>
    <line x1="66" y1="122" x2="144" y2="122" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="141,117 152,122 141,127" fill="#7ec4ce"/>
    <rect x="168" y="105" width="32" height="26" rx="3" fill="rgba(125,211,252,0.22)" stroke="#7dd3fc" stroke-width="2"/>
    <line x1="175" y1="111" x2="188" y2="124" stroke="#e0f2fe" stroke-width="1.6"/>
    <text x="184" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">do szklarza</text>
</svg>`;

const OVERLAY_S2_BIG_CLEAN_MIRROR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="26" y="123" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">wielkie</text>
    <line x1="56" y1="105" x2="56" y2="130" stroke="#fde047" stroke-width="2"/>
    <polygon points="53,108 56,101 59,108" fill="#fde047"/>
    <polygon points="53,127 56,134 59,127" fill="#fde047"/>
    <rect x="74" y="102" width="46" height="31" rx="4" fill="rgba(125,211,252,0.22)" stroke="#b45309" stroke-width="3"/>
    <rect x="79" y="107" width="36" height="21" rx="2" fill="rgba(125,211,252,0.22)" stroke="#7dd3fc" stroke-width="1.5"/>
    <line x1="85" y1="112" x2="97" y2="123" stroke="#e0f2fe" stroke-width="1.8" stroke-linecap="round"/>
    <text x="97" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">czyste lustro</text>
    <rect x="166" y="106" width="38" height="24" rx="3" fill="rgba(180,83,9,0.28)" stroke="#d97706" stroke-width="2.4"/>
    <text x="185" y="145" text-anchor="middle" fill="#fed7aa" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">drewniana rama</text>
</svg>`;

const OVERLAY_S2_BRIGHT_TORCH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="58" y="113" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">dali</text>
    <line x1="28" y1="123" x2="96" y2="123" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="93,118 104,123 93,128" fill="#fde047"/>
    <line x1="168" y1="120" x2="168" y2="133" stroke="#b45309" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 168 101 C 174 108 178 112 178 117 A 10 10 0 1 1 158 117 C 158 112 162 108 168 101 Z" fill="#fb923c" stroke="#fde047" stroke-width="1.8"/>
    <text x="168" y="145" text-anchor="middle" fill="#ffedd5" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">jasna pochodnia</text>
</svg>`;

const OVERLAY_S2_COMPLETELY_DARK_CELLAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 30 131 C 32 105 90 105 92 131 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2"/>
    <text x="61" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">w piwnicy</text>
    <rect x="142" y="105" width="68" height="26" rx="5" fill="#020408" stroke="#475569" stroke-width="1.8"/>
    <path d="M 178 110 A 8 8 0 1 0 184 124 A 6 6 0 1 1 178 110 Z" fill="#64748b"/>
    <text x="176" y="144" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">zupełnie ciemno</text>
</svg>`;

const OVERLAY_S2_HELD_MIRROR_IN_FRONT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="58" cy="117" r="10" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <circle cx="62" cy="115" r="1.6" fill="#e2e8f0"/>
    <text x="58" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">przed twarzą</text>
    <rect x="160" y="103" width="22" height="29" rx="3" fill="rgba(125,211,252,0.24)" stroke="#7dd3fc" stroke-width="2.2"/>
    <line x1="166" y1="109" x2="176" y2="119" stroke="#e0f2fe" stroke-width="1.6"/>
    <text x="171" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">trzymał lustro</text>
</svg>`;

const OVERLAY_S2_PROTECT_OWN_EYES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 60 103 L 74 108 L 74 118 C 74 124 67 128 60 131 C 53 128 46 124 46 118 L 46 108 Z" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <polyline points="54,117 58.5,121.5 67,113" fill="none" stroke="#86efac" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="60" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">chronić</text>
    <path d="M 148 118 Q 162 110 176 118 Q 162 126 148 118 Z" fill="none" stroke="#7ec4ce" stroke-width="2"/>
    <circle cx="162" cy="118" r="2.8" fill="#7ec4ce"/>
    <path d="M 182 118 Q 196 110 210 118 Q 196 126 182 118 Z" fill="none" stroke="#7ec4ce" stroke-width="2"/>
    <circle cx="196" cy="118" r="2.8" fill="#7ec4ce"/>
    <text x="179" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">własne oczy</text>
</svg>`;

const OVERLAY_S2_SLOWLY_DOWN_STAIRS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 38 112 H 70 V 120 H 102 V 128 H 134 V 136 H 170" fill="none" stroke="#94a3b8" stroke-width="2.4" stroke-linejoin="round"/>
    <text x="148" y="110" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">powoli zszedł</text>
    <line x1="78" y1="105" x2="152" y2="128" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="4 3" stroke-linecap="round"/>
    <polygon points="150,122 160,131 147,132" fill="#fbbf24"/>
    <text x="104" y="146" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">po kamiennych schodach</text>
</svg>`;

const OVERLAY_S2_STRAIGHT_INTO_CELLAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="68" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">prosto</text>
    <line x1="22" y1="122" x2="114" y2="122" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="111,116 123,122 111,128" fill="#fde047"/>
    <path d="M 142 131 C 144 105 206 105 208 131 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.2"/>
    <text x="175" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">do ciemnej piwnicy</text>
</svg>`;

const OVERLAY_S2_DEEP_SILENCE_BELOW = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <line x1="52" y1="104" x2="52" y2="124" stroke="#7ec4ce" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="47,121 52,130 57,121" fill="#7ec4ce"/>
    <text x="52" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">na dole</text>
    <line x1="126" y1="119" x2="214" y2="119" stroke="#64748b" stroke-width="2.2" stroke-dasharray="5 4"/>
    <circle cx="170" cy="119" r="3.5" fill="#94a3b8"/>
    <text x="170" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">głęboka cisza</text>
</svg>`;

const OVERLAY_S2_STATUES_AND_EYES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="44" cy="109" r="4" fill="#94a3b8"/>
    <rect x="37" y="114" width="14" height="17" rx="2" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" stroke-width="1.6"/>
    <circle cx="72" cy="109" r="4" fill="#94a3b8"/>
    <rect x="65" y="114" width="14" height="17" rx="2" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" stroke-width="1.6"/>
    <text x="58" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">kamienne posągi</text>
    <circle cx="164" cy="118" r="6" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="2"/>
    <circle cx="188" cy="118" r="6" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="2"/>
    <text x="176" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">dwa żółte oczy</text>
</svg>`;

const OVERLAY_S2_MONSTER_FROM_CORNER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <rect x="24" y="105" width="46" height="26" rx="3" fill="#090d14" stroke="#475569" stroke-width="2"/>
    <text x="48" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.4" font-weight="800">z ciemnego kąta</text>
    <text x="116" y="112" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">wyszedł</text>
    <line x1="78" y1="122" x2="148" y2="122" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="145,117 156,122 145,127" fill="#4ade80"/>
    <circle cx="190" cy="118" r="11" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <circle cx="186" cy="116" r="2.5" fill="#fde047"/>
    <circle cx="194" cy="116" r="2.5" fill="#fde047"/>
    <text x="190" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">bazyliszek</text>
</svg>`;

const OVERLAY_S2_ANGRY_GAZE_AT_BOY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="38" cy="118" r="5" fill="#ef4444"/>
    <circle cx="54" cy="118" r="5" fill="#ef4444"/>
    <line x1="33" y1="109" x2="43" y2="113" stroke="#fca5a5" stroke-width="2"/>
    <line x1="59" y1="109" x2="49" y2="113" stroke="#fca5a5" stroke-width="2"/>
    <text x="46" y="144" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">ze złością</text>
    <text x="114" y="112" text-anchor="middle" fill="#f87171" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">spojrzał</text>
    <line x1="74" y1="122" x2="146" y2="122" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="143,117 154,122 143,127" fill="#ef4444"/>
    <circle cx="190" cy="111" r="5" fill="#e2e8f0"/>
    <path d="M 180 130 Q 190 119 200 130" fill="none" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round"/>
    <text x="190" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">na chłopca</text>
</svg>`;

const OVERLAY_S2_INSTEAD_OF_MACIEK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="52" cy="112" r="5" fill="#94a3b8"/>
    <path d="M 42 130 Q 52 120 62 130" fill="none" stroke="#94a3b8" stroke-width="2"/>
    <text x="52" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">zamiast Maćka</text>
    <text x="116" y="124" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="14" font-weight="900">≠</text>
    <rect x="160" y="103" width="38" height="29" rx="4" fill="rgba(125,211,252,0.20)" stroke="#7dd3fc" stroke-width="2"/>
    <circle cx="173" cy="116" r="3" fill="#fde047"/>
    <circle cx="185" cy="116" r="3" fill="#fde047"/>
    <text x="179" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">w lustrze</text>
</svg>`;

const OVERLAY_S2_OWN_SCARY_FACE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="44" y="124" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">własna</text>
    <circle cx="110" cy="121" r="16" fill="rgba(239,68,68,0.22)" stroke="#f87171" stroke-width="2.2"/>
    <circle cx="104" cy="117" r="3" fill="#fde047"/>
    <circle cx="116" cy="117" r="3" fill="#fde047"/>
    <polyline points="101,129 105.5,124 110,129 114.5,124 119,129" fill="none" stroke="#f8fafc" stroke-width="1.8"/>
    <text x="184" y="124" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="10" font-weight="800">straszna twarz!</text>
</svg>`;

// DEL 3 - 18 integrerede 1:1-diagrammer
const OVERLAY_S3_INSTANT_REFLECTION = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="90" y="111" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">spojrzenie</text>
    <line x1="150" y1="122" x2="40" y2="122" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="44,116 30,122 44,128" fill="#fde047"/>
    <text x="90" y="144" text-anchor="middle" fill="#fef08a" font-family="system-ui,sans-serif" font-size="10" font-weight="800">wróciło</text>
    <rect x="172" y="103" width="26" height="29" rx="4" fill="rgba(125,211,252,0.25)" stroke="#7dd3fc" stroke-width="2.2"/>
    <line x1="178" y1="109" x2="189" y2="120" stroke="#e0f2fe" stroke-width="1.6"/>
    <text x="185" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">z lustra</text>
</svg>`;

const OVERLAY_S3_STRAIGHT_TO_MONSTER_EYES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="68" y="112" text-anchor="middle" fill="#fb923c" font-family="system-ui,sans-serif" font-size="10" font-weight="800">prosto</text>
    <line x1="22" y1="122" x2="114" y2="122" stroke="#fb923c" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="111,116 123,122 111,128" fill="#fb923c"/>
    <circle cx="162" cy="118" r="7" fill="rgba(253,224,71,0.26)" stroke="#fde047" stroke-width="2"/>
    <circle cx="188" cy="118" r="7" fill="rgba(253,224,71,0.26)" stroke="#fde047" stroke-width="2"/>
    <text x="175" y="144" text-anchor="middle" fill="#fed7aa" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">w oczy bazyliszka</text>
</svg>`;

const OVERLAY_S3_MONSTER_HISSED = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="52" cy="118" r="11" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <circle cx="48" cy="115" r="2.4" fill="#fde047"/>
    <circle cx="56" cy="115" r="2.4" fill="#fde047"/>
    <text x="52" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">potwór</text>
    <path d="M 140 110 A 11 11 0 0 1 140 126" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 155 105 A 17 17 0 0 1 155 131" fill="none" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 172 101 A 23 23 0 0 1 172 135" fill="none" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <text x="166" y="145" text-anchor="middle" fill="#fed7aa" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">głośno syknął</text>
</svg>`;

const OVERLAY_S3_MONSTER_TO_HEAVY_STONE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="44" cy="118" r="11" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <circle cx="40" cy="116" r="2.4" fill="#fde047"/>
    <circle cx="48" cy="116" r="2.4" fill="#fde047"/>
    <text x="44" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">potwór</text>
    <text x="112" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">zamienił się</text>
    <line x1="76" y1="122" x2="144" y2="122" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="141,117 152,122 141,127" fill="#94a3b8"/>
    <polygon points="172,131 167,118 178,106 196,109 202,124 190,131" fill="rgba(148,163,184,0.34)" stroke="#94a3b8" stroke-width="2"/>
    <text x="184" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">szary kamień</text>
</svg>`;

const OVERLAY_S3_EVIL_MAGIC_VANISHED = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <line x1="68" y1="14" x2="172" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <line x1="172" y1="14" x2="68" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.90)"/>
    <text x="52" y="125" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">zniknęła</text>
    <polygon points="118,104 121,114 131,114 123,120 126,130 118,124 110,130 113,120 105,114 115,114" fill="rgba(192,132,252,0.24)" stroke="#c084fc" stroke-width="1.8"/>
    <line x1="103" y1="106" x2="133" y2="130" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="133" y1="106" x2="103" y2="130" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <text x="186" y="125" text-anchor="middle" fill="#e9d5ff" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">zła magia</text>
</svg>`;

const OVERLAY_S3_STATUES_ALIVE_AGAIN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="44" cy="109" r="4.5" fill="#94a3b8"/>
    <rect x="37" y="114" width="14" height="17" rx="2" fill="rgba(148,163,184,0.30)" stroke="#94a3b8" stroke-width="1.8"/>
    <text x="44" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">posągi</text>
    <text x="114" y="112" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">znowu</text>
    <line x1="74" y1="122" x2="146" y2="122" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="143,117 154,122 143,127" fill="#4ade80"/>
    <circle cx="186" cy="110" r="5" fill="#4ade80"/>
    <path d="M 176 121 L 186 117 L 196 121" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="186" y1="117" x2="186" y2="131" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
    <text x="186" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">żywe!</text>
</svg>`;

const OVERLAY_S3_THANKED_MACIEK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="36" cy="112" r="4.5" fill="#e2e8f0"/>
    <path d="M 28 129 Q 36 120 44 129" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <circle cx="56" cy="112" r="4.5" fill="#e2e8f0"/>
    <path d="M 48 129 Q 56 120 64 129" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <text x="46" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800">mieszkańcy</text>
    <path d="M 110 113 C 110 107 118 107 120 113 C 122 107 130 107 130 113 C 130 121 120 128 120 128 C 120 128 110 121 110 113 Z" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="2"/>
    <text x="120" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">podziękowali</text>
    <circle cx="194" cy="112" r="5" fill="#7ec4ce"/>
    <path d="M 184 129 Q 194 119 204 129" fill="none" stroke="#7ec4ce" stroke-width="2.2"/>
    <text x="194" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">Maćkowi</text>
</svg>`;

const OVERLAY_S3_OUT_TO_BRIGHT_STREET = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 24 134 H 44 V 126 H 64 V 118 H 84" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linejoin="round"/>
    <text x="96" y="110" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">wyszli</text>
    <line x1="46" y1="130" x2="128" y2="112" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="122,108 135,110 125,118" fill="#fde047"/>
    <circle cx="182" cy="117" r="10" fill="rgba(253,224,71,0.34)" stroke="#fde047" stroke-width="2"/>
    <text x="182" y="144" text-anchor="middle" fill="#fef08a" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">na jasną ulicę</text>
</svg>`;

const OVERLAY_S3_CELEBRATED_COURAGE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <line x1="20" y1="108" x2="108" y2="108" stroke="#cbd5e1" stroke-width="1.8"/>
    <polygon points="24,108 42,108 33,124" fill="#fde047"/>
    <polygon points="54,108 72,108 63,124" fill="#4ade80"/>
    <polygon points="84,108 102,108 93,124" fill="#38bdf8"/>
    <text x="64" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.4" font-weight="800">Warszawa świętowała</text>
    <path d="M 182 103 L 196 108 L 196 118 C 196 124 189 128 182 131 C 175 128 168 124 168 118 L 168 108 Z" fill="rgba(251,191,36,0.24)" stroke="#fbbf24" stroke-width="2"/>
    <text x="182" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">odwagę</text>
</svg>`;

const OVERLAY_S3_SANG_AND_CLAPPED = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 48 126 V 107 L 70 104 V 123" fill="none" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="44" cy="126" r="4.5" fill="#fbbf24"/>
    <circle cx="66" cy="123" r="4.5" fill="#fbbf24"/>
    <text x="56" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">śpiewali</text>
    <text x="118" y="124" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="13" font-weight="800">+</text>
    <path d="M 164 126 L 176 111 L 188 126" fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="176" y1="102" x2="176" y2="107" stroke="#fde047" stroke-width="2"/>
    <line x1="164" y1="106" x2="168" y2="110" stroke="#fde047" stroke-width="2"/>
    <line x1="188" y1="106" x2="184" y2="110" stroke="#fde047" stroke-width="2"/>
    <text x="176" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">klaskali</text>
</svg>`;

const OVERLAY_S3_DEFEAT_FEAR_WITH_MIND = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="48" cy="117" r="11" fill="rgba(253,224,71,0.24)" stroke="#fde047" stroke-width="2"/>
    <line x1="48" y1="101" x2="48" y2="104" stroke="#fde047" stroke-width="2"/>
    <line x1="32" y1="117" x2="35" y2="117" stroke="#fde047" stroke-width="2"/>
    <line x1="61" y1="117" x2="64" y2="117" stroke="#fde047" stroke-width="2"/>
    <text x="48" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">rozumem</text>
    <text x="116" y="112" text-anchor="middle" fill="#7ec4ce" font-family="system-ui,sans-serif" font-size="10" font-weight="800">pokonać</text>
    <line x1="76" y1="122" x2="148" y2="122" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="145,117 156,122 145,127" fill="#7ec4ce"/>
    <circle cx="190" cy="117" r="11" fill="rgba(239,68,68,0.20)" stroke="#ef4444" stroke-width="2"/>
    <line x1="183" y1="110" x2="197" y2="124" stroke="#f87171" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="197" y1="110" x2="183" y2="124" stroke="#f87171" stroke-width="2.4" stroke-linecap="round"/>
    <text x="190" y="144" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">strach</text>
</svg>`;

const OVERLAY_S3_NOT_ONLY_SWORD = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <line x1="68" y1="14" x2="172" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <line x1="172" y1="14" x2="68" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.90)"/>
    <text x="50" y="125" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">nie tylko</text>
    <line x1="102" y1="131" x2="132" y2="105" stroke="#cbd5e1" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="104" y1="106" x2="130" y2="130" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <text x="186" y="125" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">siłą i mieczem</text>
</svg>`;

const OVERLAY_S3_FROM_THAT_DAY_HAPPY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="56" cy="117" r="10" fill="rgba(253,224,71,0.30)" stroke="#fde047" stroke-width="2"/>
    <text x="56" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">od tego dnia</text>
    <path d="M 142 131 V 116 L 156 106 L 170 116 V 131 Z" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="1.8"/>
    <path d="M 176 131 V 114 L 190 105 L 204 114 V 131 Z" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="1.8"/>
    <text x="173" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">ulica wesoła</text>
</svg>`;

const OVERLAY_S3_PLAYING_CHILDREN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 46 110 A 10 10 0 0 1 46 126" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 60 105 A 16 16 0 0 1 60 131" fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round"/>
    <text x="54" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">głośna</text>
    <circle cx="156" cy="110" r="4.5" fill="#fde047"/>
    <path d="M 148 118 L 156 115 L 164 118" fill="none" stroke="#fde047" stroke-width="2"/>
    <line x1="156" y1="115" x2="156" y2="129" stroke="#fde047" stroke-width="2"/>
    <circle cx="192" cy="110" r="4.5" fill="#7ec4ce"/>
    <path d="M 184 118 L 192 115 L 200 118" fill="none" stroke="#7ec4ce" stroke-width="2"/>
    <line x1="192" y1="115" x2="192" y2="129" stroke="#7ec4ce" stroke-width="2"/>
    <text x="174" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">bawiące się dzieci</text>
</svg>`;

const OVERLAY_S3_MIRROR_SYMBOL = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <rect x="44" y="103" width="28" height="29" rx="4" fill="rgba(125,211,252,0.22)" stroke="#7dd3fc" stroke-width="2"/>
    <line x1="50" y1="109" x2="62" y2="121" stroke="#e0f2fe" stroke-width="1.6"/>
    <text x="58" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">wielkie lustro</text>
    <text x="118" y="124" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="14" font-weight="800">=</text>
    <polygon points="178,103 182,113 192,113 184,119 187,129 178,123 169,129 172,119 164,113 174,113" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="1.8"/>
    <text x="178" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">symbol</text>
</svg>`;

const OVERLAY_S3_WISDOM_PEACE_COURAGE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="42" cy="116" r="10" fill="rgba(253,224,71,0.24)" stroke="#fde047" stroke-width="2"/>
    <line x1="38" y1="130" x2="46" y2="130" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
    <text x="42" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">mądrość</text>
    <circle cx="120" cy="116" r="10" fill="rgba(126,196,206,0.20)" stroke="#7ec4ce" stroke-width="2"/>
    <path d="M 115 118 Q 120 123 125 118" fill="none" stroke="#86efac" stroke-width="2" stroke-linecap="round"/>
    <text x="120" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">spokój</text>
    <path d="M 198 104 L 210 109 L 210 118 C 210 124 204 128 198 130 C 192 128 186 124 186 118 L 186 109 Z" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <text x="198" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">odwaga</text>
</svg>`;

const OVERLAY_S3_SIGN_TODAY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <rect x="34" y="105" width="52" height="26" rx="4" fill="rgba(251,191,36,0.20)" stroke="#fbbf24" stroke-width="2"/>
    <circle cx="52" cy="118" r="3.2" fill="#fde047"/>
    <circle cx="68" cy="118" r="3.2" fill="#fde047"/>
    <text x="60" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">znak bazyliszka</text>
    <circle cx="178" cy="117" r="11" fill="none" stroke="#7ec4ce" stroke-width="2"/>
    <polyline points="178,110 178,117 183,120" fill="none" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
    <text x="178" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">do dziś</text>
</svg>`;

const OVERLAY_S3_REMINDS_OLD_LEGEND = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 28 107 H 52 V 130 H 28 Z M 52 107 H 76 V 130 H 52 Z" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="1.8"/>
    <text x="52" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">stara legenda</text>
    <text x="156" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">przypomina</text>
    <text x="216" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="9" font-weight="800">teraz</text>
    <line x1="216" y1="118" x2="216" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 2"/>
    <line x1="210" y1="129" x2="128" y2="129" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="132,124 120,129 132,134" fill="#fde047"/>
    <circle cx="115" cy="129" r="5" fill="#fde047" stroke="#0b1326" stroke-width="1.4"/>
</svg>`;

export const BAZYLISZEK_VISUAL_NODES = [
    // ========================================================================
    // DEL 1 (scene: 0) - 9 sætninger × 2 chunks = 18 noder
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'bz_s1_dawno_stara_warszawa',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'Dawno temu w starej Warszawie',
        matchTokens: ['dawno', 'temu', 'starej', 'warszawie'],
        leftTitle: 'Dawno temu w starej Warszawie',
        leftImg: 'assets/bazyliszek_s1/ulica_warszawa.jpg',
        hybridOverlaySvg: OVERLAY_S1_PAST_WARSAW,
        vrimmelSpot: { x: 24, y: 28, radius: 15, label: 'Stara Warszawa dawno temu' }
    },
    {
        id: 'bz_s1_waska_ulica_domy',
        scene: 0,
        icon: ICON_HOME,
        chipLabel: 'była wąska ulica Krzywe Koło z kolorowymi domami',
        matchTokens: ['była', 'wąska', 'ulica', 'krzywe', 'koło', 'kolorowymi', 'domami'],
        leftTitle: 'Wąska ulica Krzywe Koło z kolorowymi domami',
        leftImg: 'assets/bazyliszek_s1/ulica_warszawa.jpg',
        hybridOverlaySvg: OVERLAY_S1_NARROW_COLORFUL_STREET,
        vrimmelSpot: { x: 30, y: 62, radius: 16, label: 'Ulica Krzywe Koło z kolorowymi domami' }
    },

    // --- SÆTNING 2 (Line 1) ---
    {
        id: 'bz_s1_pod_domem_piwnica',
        scene: 0,
        icon: ICON_STAIRS,
        chipLabel: 'Pod jednym starym domem była głęboka, ciemna piwnica',
        matchTokens: ['pod', 'jednym', 'starym', 'domem', 'głęboka', 'ciemna', 'piwnica'],
        leftTitle: 'Pod starym domem głęboka, ciemna piwnica',
        leftImg: 'assets/bazyliszek_s1/piwnica_schody.jpg',
        hybridOverlaySvg: OVERLAY_S1_DEEP_DARK_CELLAR,
        vrimmelSpot: { x: 54, y: 58, radius: 15, label: 'Głęboka, ciemna piwnica' }
    },
    {
        id: 'bz_s1_nikt_nie_wchodzil',
        scene: 0,
        icon: ICON_SHIELD,
        chipLabel: 'do której nikt nie chciał wchodzić',
        matchTokens: ['której', 'nikt', 'nie', 'chciał', 'wchodzić'],
        leftTitle: 'Nikt nie chciał wchodzić do piwnicy',
        leftImg: 'assets/bazyliszek_s1/piwnica_schody.jpg',
        hybridOverlaySvg: OVERLAY_S1_NOBODY_ENTER,
        vrimmelSpot: { x: 50, y: 42, radius: 14, label: 'Nikt nie chciał wchodzić' }
    },

    // --- SÆTNING 3 (Line 2) ---
    {
        id: 'bz_s1_zimna_piwnica_bazyliszek',
        scene: 0,
        icon: ICON_EYE,
        chipLabel: 'W tej zimnej piwnicy mieszkał straszny bazyliszek',
        matchTokens: ['tej', 'zimnej', 'piwnicy', 'mieszkał', 'straszny', 'bazyliszek'],
        leftTitle: 'W zimnej piwnicy mieszkał straszny bazyliszek',
        leftImg: 'assets/bazyliszek_s1/bazyliszek_potwor.jpg',
        hybridOverlaySvg: OVERLAY_S1_MONSTER_IN_CELLAR,
        vrimmelSpot: { x: 66, y: 60, radius: 16, label: 'Straszny bazyliszek w piwnicy' }
    },
    {
        id: 'bz_s1_glowa_koguta_ogon_weza',
        scene: 0,
        icon: ICON_SPARK,
        chipLabel: 'potwór z głową koguta i ogonem węża',
        matchTokens: ['potwór', 'głową', 'koguta', 'ogonem', 'węża'],
        leftTitle: 'Potwór z głową koguta i ogonem węża',
        leftImg: 'assets/bazyliszek_s1/bazyliszek_potwor.jpg',
        hybridOverlaySvg: OVERLAY_S1_ROOSTER_AND_SNAKE,
        vrimmelSpot: { x: 70, y: 54, radius: 15, label: 'Głowa koguta i ogon węża' }
    },

    // --- SÆTNING 4 (Line 3) ---
    {
        id: 'bz_s1_zolte_blyszczace_oczy',
        scene: 0,
        icon: ICON_EYE,
        chipLabel: 'Bazyliszek miał żółte, błyszczące oczy',
        matchTokens: ['miał', 'żółte', 'błyszczące', 'oczy'],
        leftTitle: 'Żółte, błyszczące oczy bazyliszka',
        leftImg: 'assets/bazyliszek_s1/bazyliszek_potwor.jpg',
        hybridOverlaySvg: OVERLAY_S1_YELLOW_GLOWING_EYES,
        vrimmelSpot: { x: 64, y: 46, radius: 14, label: 'Żółte, błyszczące oczy' }
    },
    {
        id: 'bz_s1_niebezpieczne_niz_miecz',
        scene: 0,
        icon: ICON_SHIELD,
        chipLabel: 'które były bardziej niebezpieczne niż ostry miecz',
        matchTokens: ['które', 'były', 'bardziej', 'niebezpieczne', 'niż', 'ostry', 'miecz'],
        leftTitle: 'Bardziej niebezpieczne niż ostry miecz',
        leftImg: 'assets/bazyliszek_s1/bazyliszek_potwor.jpg',
        hybridOverlaySvg: OVERLAY_S1_MORE_DANGEROUS_SWORD,
        vrimmelSpot: { x: 68, y: 48, radius: 15, label: 'Niebezpieczne oczy' }
    },

    // --- SÆTNING 5 (Line 4) ---
    {
        id: 'bz_s1_kiedy_spojrzal_oczy',
        scene: 0,
        icon: ICON_EYE,
        chipLabel: 'Kiedy ktoś spojrzał w jego oczy',
        matchTokens: ['kiedy', 'ktoś', 'spojrzał', 'jego'],
        leftTitle: 'Kiedy ktoś spojrzał w jego oczy',
        leftImg: 'assets/bazyliszek_s1/kamien_posagi.jpg',
        hybridOverlaySvg: OVERLAY_S1_LOOKED_IN_EYES,
        vrimmelSpot: { x: 76, y: 66, radius: 15, label: 'Spojrzał w jego oczy' }
    },
    {
        id: 'bz_s1_zamienial_sie_w_kamien',
        scene: 0,
        icon: ICON_STONE,
        chipLabel: 'od razu zamieniał się w zimny, szary kamień',
        matchTokens: ['od', 'razu', 'zamieniał', 'się', 'zimny', 'szary', 'kamień'],
        leftTitle: 'Od razu zamieniał się w szary kamień',
        leftImg: 'assets/bazyliszek_s1/kamien_posagi.jpg',
        hybridOverlaySvg: OVERLAY_S1_TURNED_TO_STONE,
        vrimmelSpot: { x: 82, y: 72, radius: 15, label: 'Zimny, szary kamień' }
    },

    // --- SÆTNING 6 (Line 5) ---
    {
        id: 'bz_s1_odwazni_zeszli_na_dol',
        scene: 0,
        icon: ICON_STAIRS,
        chipLabel: 'Wielu odważnych ludzi zeszło po schodach na dół',
        matchTokens: ['wielu', 'odważnych', 'ludzi', 'zeszło', 'po', 'schodach', 'dół'],
        leftTitle: 'Wielu ludzi zeszło po schodach na dół',
        leftImg: 'assets/bazyliszek_s1/piwnica_schody.jpg',
        hybridOverlaySvg: OVERLAY_S1_WALKED_DOWN_STAIRS,
        vrimmelSpot: { x: 52, y: 52, radius: 15, label: 'Zeszli po schodach na dół' }
    },
    {
        id: 'bz_s1_zaden_nie_wrocil',
        scene: 0,
        icon: ICON_HOME,
        chipLabel: 'ale żaden z nich nie wrócił do domu',
        matchTokens: ['ale', 'żaden', 'nich', 'wrócił', 'domu'],
        leftTitle: 'Żaden z nich nie wrócił do domu',
        leftImg: 'assets/bazyliszek_s1/kamien_posagi.jpg',
        hybridOverlaySvg: OVERLAY_S1_NONE_RETURNED_HOME,
        vrimmelSpot: { x: 80, y: 74, radius: 15, label: 'Nikt nie wrócił do domu' }
    },

    // --- SÆTNING 7 (Line 6) ---
    {
        id: 'bz_s1_dzieci_baly_sie',
        scene: 0,
        icon: ICON_HOME,
        chipLabel: 'Dzieci bały się chodzić obok starego domu',
        matchTokens: ['dzieci', 'bały', 'chodzić', 'obok', 'starego'],
        leftTitle: 'Dzieci bały się chodzić obok starego domu',
        leftImg: 'assets/bazyliszek_s1/ulica_warszawa.jpg',
        hybridOverlaySvg: OVERLAY_S1_CHILDREN_AFRAID_HOUSE,
        vrimmelSpot: { x: 24, y: 76, radius: 14, label: 'Dzieci bały się starego domu' }
    },
    {
        id: 'bz_s1_ulica_cicha_pusta',
        scene: 0,
        icon: ICON_SOUND,
        chipLabel: 'więc ulica była cicha i pusta',
        matchTokens: ['więc', 'cicha', 'pusta'],
        leftTitle: 'Ulica była cicha i pusta',
        leftImg: 'assets/bazyliszek_s1/ulica_warszawa.jpg',
        hybridOverlaySvg: OVERLAY_S1_QUIET_EMPTY_STREET,
        vrimmelSpot: { x: 34, y: 78, radius: 15, label: 'Cicha i pusta ulica' }
    },

    // --- SÆTNING 8 (Line 7) ---
    {
        id: 'bz_s1_pokonac_bez_walki',
        scene: 0,
        icon: ICON_SHIELD,
        chipLabel: 'Jak możemy pokonać tego strasznego potwora bez walki?',
        matchTokens: ['jak', 'możemy', 'pokonać', 'tego', 'strasznego', 'potwora', 'bez', 'walki'],
        leftTitle: 'Jak pokonać potwora bez walki?',
        leftImg: 'assets/bazyliszek_s1/ulica_warszawa.jpg',
        hybridOverlaySvg: OVERLAY_S1_DEFEAT_WITHOUT_FIGHT,
        vrimmelSpot: { x: 40, y: 72, radius: 15, label: 'Pokonać potwora bez walki' }
    },
    {
        id: 'bz_s1_pytali_smutni_mieszkancy',
        scene: 0,
        icon: ICON_SOUND,
        chipLabel: 'pytali smutni mieszkańcy Warszawy',
        matchTokens: ['pytali', 'smutni', 'mieszkańcy', 'warszawy'],
        leftTitle: 'Pytali smutni mieszkańcy Warszawy',
        leftImg: 'assets/bazyliszek_s1/ulica_warszawa.jpg',
        hybridOverlaySvg: OVERLAY_S1_SAD_CITIZENS_ASKED,
        vrimmelSpot: { x: 22, y: 70, radius: 15, label: 'Smutni mieszkańcy Warszawy' }
    },

    // --- SÆTNING 9 (Line 8) ---
    {
        id: 'bz_s1_maly_warsztat_maciek',
        scene: 0,
        icon: ICON_HOME,
        chipLabel: 'W małym warsztacie mieszkał mądry chłopiec o imieniu Maciek',
        matchTokens: ['małym', 'warsztacie', 'mądry', 'chłopiec', 'imieniu', 'maciek'],
        leftTitle: 'Mądry chłopiec Maciek w małym warsztacie',
        leftImg: 'assets/bazyliszek_s1/maciek_warsztat.jpg',
        hybridOverlaySvg: OVERLAY_S1_WORKSHOP_MACIEK,
        vrimmelSpot: { x: 18, y: 80, radius: 15, label: 'Maciek w małym warsztacie' }
    },
    {
        id: 'bz_s1_dlugo_myslal_rozwiazanie',
        scene: 0,
        icon: ICON_SPARK,
        chipLabel: 'który długo myślał o rozwiązaniu',
        matchTokens: ['który', 'długo', 'myślał', 'rozwiązaniu'],
        leftTitle: 'Długo myślał o rozwiązaniu',
        leftImg: 'assets/bazyliszek_s1/maciek_warsztat.jpg',
        hybridOverlaySvg: OVERLAY_S1_THINKING_SOLUTION,
        vrimmelSpot: { x: 20, y: 74, radius: 14, label: 'Długo myślał o rozwiązaniu' }
    },

    // ========================================================================
    // DEL 2 (scene: 1) - 9 sætninger × 2 chunks = 18 noder
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'bz_s2_spojrzal_na_lusterko',
        scene: 1,
        icon: ICON_MIRROR,
        chipLabel: 'Pewnego ranka Maciek spojrzał na swoje małe lusterko',
        matchTokens: ['pewnego', 'ranka', 'maciek', 'spojrzał', 'swoje', 'małe', 'lusterko'],
        leftTitle: 'Maciek spojrzał na małe lusterko',
        leftImg: 'assets/bazyliszek_s2/maciek_pomysl.jpg',
        hybridOverlaySvg: OVERLAY_S2_LOOK_SMALL_MIRROR,
        vrimmelSpot: { x: 22, y: 33, radius: 14, label: 'Maciek i małe lusterko' }
    },
    {
        id: 'bz_s2_genialny_pomysl',
        scene: 1,
        icon: ICON_SPARK,
        chipLabel: 'i nagle wpadł na genialny pomysł',
        matchTokens: ['nagle', 'wpadł', 'genialny', 'pomysł'],
        leftTitle: 'Nagle wpadł na genialny pomysł!',
        leftImg: 'assets/bazyliszek_s2/maciek_pomysl.jpg',
        hybridOverlaySvg: OVERLAY_S2_BRILLIANT_IDEA,
        vrimmelSpot: { x: 22, y: 28, radius: 14, label: 'Genialny pomysł Maćka' }
    },

    // --- SÆTNING 2 (Line 1) ---
    {
        id: 'bz_s2_zamienia_wszystko_patrzy',
        scene: 1,
        icon: ICON_STONE,
        chipLabel: 'Bazyliszek zamienia w kamień wszystko, na co patrzy',
        matchTokens: ['bazyliszek', 'zamienia', 'kamień', 'wszystko', 'co', 'patrzy'],
        leftTitle: 'Zamienia w kamień wszystko, na co patrzy',
        leftImg: 'assets/bazyliszek_s2/maciek_pomysl.jpg',
        hybridOverlaySvg: OVERLAY_S2_GAZE_TO_STONE,
        vrimmelSpot: { x: 63, y: 49, radius: 14, label: 'Zamienia w kamień wszystko' }
    },
    {
        id: 'bz_s2_zobaczyc_samego_siebie',
        scene: 1,
        icon: ICON_MIRROR,
        chipLabel: 'więc musi zobaczyć samego siebie! powiedział głośno',
        matchTokens: ['więc', 'musi', 'zobaczyć', 'samego', 'siebie', 'powiedział', 'głośno'],
        leftTitle: 'Musi zobaczyć samego siebie!',
        leftImg: 'assets/bazyliszek_s2/maciek_pomysl.jpg',
        hybridOverlaySvg: OVERLAY_S2_MUST_SEE_SELF,
        vrimmelSpot: { x: 42, y: 60, radius: 15, label: 'Zobaczyć samego siebie' }
    },

    // --- SÆTNING 3 (Line 2) ---
    {
        id: 'bz_s2_poszedl_do_szklarza',
        scene: 1,
        icon: ICON_HOME,
        chipLabel: 'Chłopiec poszedł do szklarza i poprosił',
        matchTokens: ['chłopiec', 'poszedł', 'szklarza', 'poprosił'],
        leftTitle: 'Chłopiec poszedł do szklarza',
        leftImg: 'assets/bazyliszek_s2/szklarz_lustro.jpg',
        hybridOverlaySvg: OVERLAY_S2_WENT_TO_GLAZIER,
        vrimmelSpot: { x: 14, y: 27, radius: 14, label: 'Chłopiec u szklarza' }
    },
    {
        id: 'bz_s2_wielkie_czyste_lustro',
        scene: 1,
        icon: ICON_MIRROR,
        chipLabel: 'o wielkie, czyste lustro w drewnianej ramie',
        matchTokens: ['wielkie', 'czyste', 'lustro', 'drewnianej', 'ramie'],
        leftTitle: 'Wielkie, czyste lustro w drewnianej ramie',
        leftImg: 'assets/bazyliszek_s2/szklarz_lustro.jpg',
        hybridOverlaySvg: OVERLAY_S2_BIG_CLEAN_MIRROR,
        vrimmelSpot: { x: 17, y: 31, radius: 14, label: 'Wielkie lustro w drewnianej ramie' }
    },

    // --- SÆTNING 4 (Line 3) ---
    {
        id: 'bz_s2_dali_jasna_pochodnie',
        scene: 1,
        icon: ICON_FLAME,
        chipLabel: 'Mieszkańcy pomogli Maćkowi i dali mu też jasną pochodnię',
        matchTokens: ['mieszkańcy', 'pomogli', 'maćkowi', 'dali', 'mu', 'też', 'jasną', 'pochodnię'],
        leftTitle: 'Dali Maćkowi jasną pochodnię',
        leftImg: 'assets/bazyliszek_s2/pochodnia_schody.jpg',
        hybridOverlaySvg: OVERLAY_S2_BRIGHT_TORCH,
        vrimmelSpot: { x: 25, y: 25, radius: 14, label: 'Jasna pochodnia' }
    },
    {
        id: 'bz_s2_w_piwnicy_ciemno',
        scene: 1,
        icon: ICON_STAIRS,
        chipLabel: 'bo w piwnicy było zupełnie ciemno',
        matchTokens: ['bo', 'piwnicy', 'było', 'zupełnie', 'ciemno'],
        leftTitle: 'W piwnicy było zupełnie ciemno',
        leftImg: 'assets/bazyliszek_s2/pochodnia_schody.jpg',
        hybridOverlaySvg: OVERLAY_S2_COMPLETELY_DARK_CELLAR,
        vrimmelSpot: { x: 56, y: 24, radius: 15, label: 'W piwnicy zupełnie ciemno' }
    },

    // --- SÆTNING 5 (Line 4) ---
    {
        id: 'bz_s2_mocno_trzymal_lustro',
        scene: 1,
        icon: ICON_MIRROR,
        chipLabel: 'Maciek mocno trzymał lustro przed swoją twarzą',
        matchTokens: ['mocno', 'trzymał', 'przed', 'swoją', 'twarzą'],
        leftTitle: 'Mocno trzymał lustro przed swoją twarzą',
        leftImg: 'assets/bazyliszek_s2/pochodnia_schody.jpg',
        hybridOverlaySvg: OVERLAY_S2_HELD_MIRROR_IN_FRONT,
        vrimmelSpot: { x: 38, y: 62, radius: 15, label: 'Lustro przed twarzą' }
    },
    {
        id: 'bz_s2_aby_chronic_oczy',
        scene: 1,
        icon: ICON_SHIELD,
        chipLabel: 'aby chronić własne oczy',
        matchTokens: ['aby', 'chronić', 'własne', 'oczy'],
        leftTitle: 'Aby chronić własne oczy',
        leftImg: 'assets/bazyliszek_s2/pochodnia_schody.jpg',
        hybridOverlaySvg: OVERLAY_S2_PROTECT_OWN_EYES,
        vrimmelSpot: { x: 35, y: 55, radius: 14, label: 'Chronić własne oczy' }
    },

    // --- SÆTNING 6 (Line 5) ---
    {
        id: 'bz_s2_powoli_ostroznie_zszedl',
        scene: 1,
        icon: ICON_STAIRS,
        chipLabel: 'Powoli i ostrożnie zszedł po starych, kamiennych schodach',
        matchTokens: ['powoli', 'ostrożnie', 'zszedł', 'po', 'starych', 'kamiennych', 'schodach'],
        leftTitle: 'Powoli zszedł po kamiennych schodach',
        leftImg: 'assets/bazyliszek_s2/pochodnia_schody.jpg',
        hybridOverlaySvg: OVERLAY_S2_SLOWLY_DOWN_STAIRS,
        vrimmelSpot: { x: 16, y: 66, radius: 15, label: 'Zszedł po kamiennych schodach' }
    },
    {
        id: 'bz_s2_prosto_do_ciemnej_piwnicy',
        scene: 1,
        icon: ICON_STAIRS,
        chipLabel: 'prosto do ciemnej piwnicy',
        matchTokens: ['prosto', 'ciemnej'],
        leftTitle: 'Prosto do ciemnej piwnicy',
        leftImg: 'assets/bazyliszek_s2/piwnica_oczy.jpg',
        hybridOverlaySvg: OVERLAY_S2_STRAIGHT_INTO_CELLAR,
        vrimmelSpot: { x: 24, y: 74, radius: 15, label: 'Prosto do ciemnej piwnicy' }
    },

    // --- SÆTNING 7 (Line 6) ---
    {
        id: 'bz_s2_na_dole_gleboka_cisza',
        scene: 1,
        icon: ICON_SOUND,
        chipLabel: 'Na dole panowała głęboka cisza',
        matchTokens: ['dole', 'panowała', 'głęboka', 'cisza'],
        leftTitle: 'Na dole panowała głęboka cisza',
        leftImg: 'assets/bazyliszek_s2/piwnica_oczy.jpg',
        hybridOverlaySvg: OVERLAY_S2_DEEP_SILENCE_BELOW,
        vrimmelSpot: { x: 56, y: 48, radius: 15, label: 'Głęboka cisza na dole' }
    },
    {
        id: 'bz_s2_posagi_dwa_zolte_oczy',
        scene: 1,
        icon: ICON_EYE,
        chipLabel: 'a wśród kamiennych posągów błyszczały dwa żółte oczy',
        matchTokens: ['wśród', 'posągów', 'błyszczały', 'dwa', 'żółte'],
        leftTitle: 'Wśród posągów błyszczały dwa żółte oczy',
        leftImg: 'assets/bazyliszek_s2/piwnica_oczy.jpg',
        hybridOverlaySvg: OVERLAY_S2_STATUES_AND_EYES,
        vrimmelSpot: { x: 86, y: 46, radius: 15, label: 'Dwa żółte oczy wśród posągów' }
    },

    // --- SÆTNING 8 (Line 7) ---
    {
        id: 'bz_s2_wyszedl_z_ciemnego_kata',
        scene: 1,
        icon: ICON_EYE,
        chipLabel: 'Głodny bazyliszek wyszedł z ciemnego kąta',
        matchTokens: ['głodny', 'wyszedł', 'ciemnego', 'kąta'],
        leftTitle: 'Głodny bazyliszek wyszedł z ciemnego kąta',
        leftImg: 'assets/bazyliszek_s2/piwnica_oczy.jpg',
        hybridOverlaySvg: OVERLAY_S2_MONSTER_FROM_CORNER,
        vrimmelSpot: { x: 72, y: 65, radius: 15, label: 'Wyszedł z ciemnego kąta' }
    },
    {
        id: 'bz_s2_ze_zloscia_spojrzal',
        scene: 1,
        icon: ICON_EYE,
        chipLabel: 'i ze złością spojrzał prosto na chłopca',
        matchTokens: ['ze', 'złością', 'chłopca'],
        leftTitle: 'Ze złością spojrzał prosto na chłopca',
        leftImg: 'assets/bazyliszek_s2/lustro_odbicie.jpg',
        hybridOverlaySvg: OVERLAY_S2_ANGRY_GAZE_AT_BOY,
        vrimmelSpot: { x: 63, y: 49, radius: 14, label: 'Spojrzał prosto na chłopca' }
    },

    // --- SÆTNING 9 (Line 8) ---
    {
        id: 'bz_s2_zamiast_macka_w_lustrze',
        scene: 1,
        icon: ICON_MIRROR,
        chipLabel: 'Ale zamiast Maćka potwór zobaczył w wielkim lustrze',
        matchTokens: ['ale', 'zamiast', 'maćka', 'potwór', 'wielkim', 'lustrze'],
        leftTitle: 'Zamiast Maćka zobaczył w wielkim lustrze',
        leftImg: 'assets/bazyliszek_s2/lustro_odbicie.jpg',
        hybridOverlaySvg: OVERLAY_S2_INSTEAD_OF_MACIEK,
        vrimmelSpot: { x: 42, y: 60, radius: 15, label: 'Odbicie w wielkim lustrze' }
    },
    {
        id: 'bz_s2_swoja_wlasna_twarz',
        scene: 1,
        icon: ICON_EYE,
        chipLabel: 'swoją własną, straszną twarz!',
        matchTokens: ['własną', 'straszną', 'twarz'],
        leftTitle: 'Swoją własną, straszną twarz!',
        leftImg: 'assets/bazyliszek_s2/lustro_odbicie.jpg',
        hybridOverlaySvg: OVERLAY_S2_OWN_SCARY_FACE,
        vrimmelSpot: { x: 42, y: 56, radius: 14, label: 'Własna, straszna twarz' }
    },

    // ========================================================================
    // DEL 3 (scene: 2) - 9 sætninger × 2 chunks = 18 noder
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'bz_s3_w_jednej_sekundzie_wrocilo',
        scene: 2,
        icon: ICON_MIRROR,
        chipLabel: 'W jednej sekundzie magiczne spojrzenie wróciło z lustra',
        matchTokens: ['jednej', 'sekundzie', 'magiczne', 'spojrzenie', 'wróciło', 'lustra'],
        leftTitle: 'Magiczne spojrzenie wróciło z lustra',
        leftImg: 'assets/bazyliszek_s3/kamienny_bazyliszek.jpg',
        hybridOverlaySvg: OVERLAY_S3_INSTANT_REFLECTION,
        vrimmelSpot: { x: 10, y: 23, radius: 14, label: 'Spojrzenie wróciło z lustra' }
    },
    {
        id: 'bz_s3_prosto_w_oczy_bazyliszka',
        scene: 2,
        icon: ICON_EYE,
        chipLabel: 'prosto w oczy bazyliszka',
        matchTokens: ['prosto', 'oczy', 'bazyliszka'],
        leftTitle: 'Prosto w oczy bazyliszka',
        leftImg: 'assets/bazyliszek_s3/kamienny_bazyliszek.jpg',
        hybridOverlaySvg: OVERLAY_S3_STRAIGHT_TO_MONSTER_EYES,
        vrimmelSpot: { x: 16, y: 20, radius: 14, label: 'Prosto w oczy bazyliszka' }
    },

    // --- SÆTNING 2 (Line 1) ---
    {
        id: 'bz_s3_potwor_glosno_syknal',
        scene: 2,
        icon: ICON_SOUND,
        chipLabel: 'Straszny potwór głośno syknął',
        matchTokens: ['straszny', 'potwór', 'głośno', 'syknął'],
        leftTitle: 'Straszny potwór głośno syknął',
        leftImg: 'assets/bazyliszek_s3/kamienny_bazyliszek.jpg',
        hybridOverlaySvg: OVERLAY_S3_MONSTER_HISSED,
        vrimmelSpot: { x: 16, y: 22, radius: 14, label: 'Potwór głośno syknął' }
    },
    {
        id: 'bz_s3_zamienil_sie_w_kamien',
        scene: 2,
        icon: ICON_STONE,
        chipLabel: 'i na oczach Maćka zamienił się w ciężki, szary kamień',
        matchTokens: ['oczach', 'maćka', 'zamienił', 'ciężki', 'szary', 'kamień'],
        leftTitle: 'Zamienił się w ciężki, szary kamień',
        leftImg: 'assets/bazyliszek_s3/kamienny_bazyliszek.jpg',
        hybridOverlaySvg: OVERLAY_S3_MONSTER_TO_HEAVY_STONE,
        vrimmelSpot: { x: 16, y: 25, radius: 15, label: 'Kamienny bazyliszek' }
    },

    // --- SÆTNING 3 (Line 2) ---
    {
        id: 'bz_s3_zniknela_zla_magia',
        scene: 2,
        icon: ICON_SPARK,
        chipLabel: 'Natychmiast zniknęła zła magia',
        matchTokens: ['natychmiast', 'zniknęła', 'zła', 'magia'],
        leftTitle: 'Natychmiast zniknęła zła magia',
        leftImg: 'assets/bazyliszek_s3/zywi_ludzie.jpg',
        hybridOverlaySvg: OVERLAY_S3_EVIL_MAGIC_VANISHED,
        vrimmelSpot: { x: 22, y: 21, radius: 14, label: 'Zniknęła zła magia' }
    },
    {
        id: 'bz_s3_posagi_zywymi_ludzmi',
        scene: 2,
        icon: ICON_SPARK,
        chipLabel: 'a wszystkie kamienne posągi w piwnicy znowu stały się żywymi ludźmi!',
        matchTokens: ['wszystkie', 'kamienne', 'posągi', 'piwnicy', 'znowu', 'stały', 'żywymi', 'ludźmi'],
        leftTitle: 'Kamienne posągi stały się żywymi ludźmi',
        leftImg: 'assets/bazyliszek_s3/zywi_ludzie.jpg',
        hybridOverlaySvg: OVERLAY_S3_STATUES_ALIVE_AGAIN,
        vrimmelSpot: { x: 25, y: 28, radius: 14, label: 'Żywi ludzie w piwnicy' }
    },

    // --- SÆTNING 4 (Line 3) ---
    {
        id: 'bz_s3_podziekowali_mackowi',
        scene: 2,
        icon: ICON_SHIELD,
        chipLabel: 'Uratowani mieszkańcy podziękowali Maćkowi',
        matchTokens: ['uratowani', 'mieszkańcy', 'podziękowali', 'maćkowi'],
        leftTitle: 'Uratowani mieszkańcy podziękowali Maćkowi',
        leftImg: 'assets/bazyliszek_s3/zywi_ludzie.jpg',
        hybridOverlaySvg: OVERLAY_S3_THANKED_MACIEK,
        vrimmelSpot: { x: 61, y: 74, radius: 15, label: 'Podziękowali Maćkowi' }
    },
    {
        id: 'bz_s3_wyszli_na_jasna_ulice',
        scene: 2,
        icon: ICON_HOME,
        chipLabel: 'i razem z nim szybko wyszli na jasną ulicę',
        matchTokens: ['razem', 'nim', 'szybko', 'wyszli', 'jasną', 'ulicę'],
        leftTitle: 'Szybko wyszli na jasną ulicę',
        leftImg: 'assets/bazyliszek_s3/zywi_ludzie.jpg',
        hybridOverlaySvg: OVERLAY_S3_OUT_TO_BRIGHT_STREET,
        vrimmelSpot: { x: 53, y: 76, radius: 15, label: 'Wyszli na jasną ulicę' }
    },

    // --- SÆTNING 5 (Line 4) ---
    {
        id: 'bz_s3_warszawa_swietowala_odwage',
        scene: 2,
        icon: ICON_SPARK,
        chipLabel: 'Cała Warszawa świętowała odwagę mądrego chłopca',
        matchTokens: ['cała', 'warszawa', 'świętowała', 'odwagę', 'mądrego', 'chłopca'],
        leftTitle: 'Warszawa świętowała odwagę chłopca',
        leftImg: 'assets/bazyliszek_s3/swieto_rynek.jpg',
        hybridOverlaySvg: OVERLAY_S3_CELEBRATED_COURAGE,
        vrimmelSpot: { x: 69, y: 31, radius: 16, label: 'Święto na rynku w Warszawie' }
    },
    {
        id: 'bz_s3_spiewali_i_klaskali',
        scene: 2,
        icon: ICON_MUSIC,
        chipLabel: 'wszyscy śpiewali i klaskali na rynku',
        matchTokens: ['wszyscy', 'śpiewali', 'klaskali', 'rynku'],
        leftTitle: 'Wszyscy śpiewali i klaskali na rynku',
        leftImg: 'assets/bazyliszek_s3/swieto_rynek.jpg',
        hybridOverlaySvg: OVERLAY_S3_SANG_AND_CLAPPED,
        vrimmelSpot: { x: 25, y: 65, radius: 15, label: 'Śpiewali i klaskali na rynku' }
    },

    // --- SÆTNING 6 (Line 5) ---
    {
        id: 'bz_s3_pokonac_rozumem',
        scene: 2,
        icon: ICON_SPARK,
        chipLabel: 'Ludzie zrozumieli, że strach można pokonać rozumem',
        matchTokens: ['ludzie', 'zrozumieli', 'że', 'strach', 'można', 'pokonać', 'rozumem'],
        leftTitle: 'Strach można pokonać rozumem',
        leftImg: 'assets/bazyliszek_s3/swieto_rynek.jpg',
        hybridOverlaySvg: OVERLAY_S3_DEFEAT_FEAR_WITH_MIND,
        vrimmelSpot: { x: 53, y: 74, radius: 15, label: 'Pokonać strach rozumem' }
    },
    {
        id: 'bz_s3_nie_tylko_sila_mieczem',
        scene: 2,
        icon: ICON_SHIELD,
        chipLabel: 'a nie tylko siłą i mieczem',
        matchTokens: ['nie', 'tylko', 'siłą', 'mieczem'],
        leftTitle: 'Nie tylko siłą i mieczem',
        leftImg: 'assets/bazyliszek_s3/swieto_rynek.jpg',
        hybridOverlaySvg: OVERLAY_S3_NOT_ONLY_SWORD,
        vrimmelSpot: { x: 46, y: 74, radius: 15, label: 'Nie tylko siłą i mieczem' }
    },

    // --- SÆTNING 7 (Line 6) ---
    {
        id: 'bz_s3_od_tego_dnia_ulica',
        scene: 2,
        icon: ICON_HOME,
        chipLabel: 'Od tego dnia ulica Krzywe Koło znów była wesoła',
        matchTokens: ['od', 'tego', 'dnia', 'ulica', 'krzywe', 'koło', 'znów', 'była', 'wesoła'],
        leftTitle: 'Od tego dnia ulica znów była wesoła',
        leftImg: 'assets/bazyliszek_s3/ulica_dzieci.jpg',
        hybridOverlaySvg: OVERLAY_S3_FROM_THAT_DAY_HAPPY,
        vrimmelSpot: { x: 38, y: 45, radius: 15, label: 'Wesoła ulica Krzywe Koło' }
    },
    {
        id: 'bz_s3_glosna_pelna_dzieci',
        scene: 2,
        icon: ICON_SOUND,
        chipLabel: 'głośna i pełna bawiących się dzieci',
        matchTokens: ['głośna', 'pełna', 'bawiących', 'dzieci'],
        leftTitle: 'Głośna i pełna bawiących się dzieci',
        leftImg: 'assets/bazyliszek_s3/ulica_dzieci.jpg',
        hybridOverlaySvg: OVERLAY_S3_PLAYING_CHILDREN,
        vrimmelSpot: { x: 17, y: 80, radius: 15, label: 'Bawiące się dzieci' }
    },

    // --- SÆTNING 8 (Line 7) ---
    {
        id: 'bz_s3_wielkie_lustro_symbolem',
        scene: 2,
        icon: ICON_MIRROR,
        chipLabel: 'A wielkie lustro stało się w mieście symbolem',
        matchTokens: ['wielkie', 'lustro', 'stało', 'mieście', 'symbolem'],
        leftTitle: 'Wielkie lustro stało się symbolem',
        leftImg: 'assets/bazyliszek_s3/znak_bazyliszka.jpg',
        hybridOverlaySvg: OVERLAY_S3_MIRROR_SYMBOL,
        vrimmelSpot: { x: 46, y: 74, radius: 15, label: 'Wielkie lustro jako symbol' }
    },
    {
        id: 'bz_s3_madrosci_spokoju_odwagi',
        scene: 2,
        icon: ICON_SHIELD,
        chipLabel: 'mądrości, spokoju i odwagi',
        matchTokens: ['mądrości', 'spokoju', 'odwagi'],
        leftTitle: 'Mądrości, spokoju i odwagi',
        leftImg: 'assets/bazyliszek_s3/znak_bazyliszka.jpg',
        hybridOverlaySvg: OVERLAY_S3_WISDOM_PEACE_COURAGE,
        vrimmelSpot: { x: 53, y: 76, radius: 15, label: 'Mądrość, spokój i odwaga' }
    },

    // --- SÆTNING 9 (Line 8) ---
    {
        id: 'bz_s3_do_dzis_znak_bazyliszka',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'Do dziś w starej Warszawie można zobaczyć znak bazyliszka',
        matchTokens: ['do', 'dziś', 'starej', 'warszawie', 'zobaczyć', 'znak'],
        leftTitle: 'Do dziś można zobaczyć znak bazyliszka',
        leftImg: 'assets/bazyliszek_s3/znak_bazyliszka.jpg',
        hybridOverlaySvg: OVERLAY_S3_SIGN_TODAY,
        vrimmelSpot: { x: 82, y: 71, radius: 14, label: 'Znak bazyliszka do dziś' }
    },
    {
        id: 'bz_s3_przypomina_stara_legende',
        scene: 2,
        icon: ICON_BOOK,
        chipLabel: 'który przypomina tę starą legendę',
        matchTokens: ['który', 'przypomina', 'tę', 'starą', 'legendę'],
        leftTitle: 'Który przypomina tę starą legendę',
        leftImg: 'assets/bazyliszek_s3/znak_bazyliszka.jpg',
        hybridOverlaySvg: OVERLAY_S3_REMINDS_OLD_LEGEND,
        vrimmelSpot: { x: 88, y: 83, radius: 14, label: 'Przypomina starą legendę' }
    }
];

const LINE_NODE_PAIRS = {
    0: [
        ['bz_s1_dawno_stara_warszawa', 'bz_s1_waska_ulica_domy'],
        ['bz_s1_pod_domem_piwnica', 'bz_s1_nikt_nie_wchodzil'],
        ['bz_s1_zimna_piwnica_bazyliszek', 'bz_s1_glowa_koguta_ogon_weza'],
        ['bz_s1_zolte_blyszczace_oczy', 'bz_s1_niebezpieczne_niz_miecz'],
        ['bz_s1_kiedy_spojrzal_oczy', 'bz_s1_zamienial_sie_w_kamien'],
        ['bz_s1_odwazni_zeszli_na_dol', 'bz_s1_zaden_nie_wrocil'],
        ['bz_s1_dzieci_baly_sie', 'bz_s1_ulica_cicha_pusta'],
        ['bz_s1_pokonac_bez_walki', 'bz_s1_pytali_smutni_mieszkancy'],
        ['bz_s1_maly_warsztat_maciek', 'bz_s1_dlugo_myslal_rozwiazanie']
    ],
    1: [
        ['bz_s2_spojrzal_na_lusterko', 'bz_s2_genialny_pomysl'],
        ['bz_s2_zamienia_wszystko_patrzy', 'bz_s2_zobaczyc_samego_siebie'],
        ['bz_s2_poszedl_do_szklarza', 'bz_s2_wielkie_czyste_lustro'],
        ['bz_s2_dali_jasna_pochodnie', 'bz_s2_w_piwnicy_ciemno'],
        ['bz_s2_mocno_trzymal_lustro', 'bz_s2_aby_chronic_oczy'],
        ['bz_s2_powoli_ostroznie_zszedl', 'bz_s2_prosto_do_ciemnej_piwnicy'],
        ['bz_s2_na_dole_gleboka_cisza', 'bz_s2_posagi_dwa_zolte_oczy'],
        ['bz_s2_wyszedl_z_ciemnego_kata', 'bz_s2_ze_zloscia_spojrzal'],
        ['bz_s2_zamiast_macka_w_lustrze', 'bz_s2_swoja_wlasna_twarz']
    ],
    2: [
        ['bz_s3_w_jednej_sekundzie_wrocilo', 'bz_s3_prosto_w_oczy_bazyliszka'],
        ['bz_s3_potwor_glosno_syknal', 'bz_s3_zamienil_sie_w_kamien'],
        ['bz_s3_zniknela_zla_magia', 'bz_s3_posagi_zywymi_ludzmi'],
        ['bz_s3_podziekowali_mackowi', 'bz_s3_wyszli_na_jasna_ulice'],
        ['bz_s3_warszawa_swietowala_odwage', 'bz_s3_spiewali_i_klaskali'],
        ['bz_s3_pokonac_rozumem', 'bz_s3_nie_tylko_sila_mieczem'],
        ['bz_s3_od_tego_dnia_ulica', 'bz_s3_glosna_pelna_dzieci'],
        ['bz_s3_wielkie_lustro_symbolem', 'bz_s3_madrosci_spokoju_odwagi'],
        ['bz_s3_do_dzis_znak_bazyliszka', 'bz_s3_przypomina_stara_legende']
    ]
};

const LINE_SECOND_CHUNK_STEMS = {
    0: [
        ['wąsk', 'ulic', 'krzyw', 'koł', 'kolor', 'barwn', 'dom', 'kamienic', 'zaułk', 'brukow'],
        ['któr', 'nikt', 'nie', 'chc', 'odważ', 'wchodz', 'zejś', 'przekracz', 'omija'],
        ['potw', 'stworz', 'głow', 'kogut', 'ptas', 'ogon', 'węż', 'gad', 'skrzyd', 'pazur'],
        ['któr', 'bardz', 'niebezpiecz', 'groź', 'śmierteln', 'niż', 'ostr', 'miecz', 'broń', 'sztylet'],
        ['raz', 'natychmiast', 'zamien', 'przemien', 'stawa', 'zimn', 'szar', 'kamie', 'posąg', 'głaz'],
        ['ale', 'lecz', 'jednak', 'żaden', 'nikt', 'nich', 'nie', 'wróc', 'powróc', 'dom', 'rodzin'],
        ['więc', 'dlatego', 'ulic', 'cich', 'pust', 'opustosza', 'milcz', 'spokoj'],
        ['pyta', 'dopytyw', 'zastanawi', 'smutn', 'przeraż', 'zaniepokoj', 'mieszkańc', 'ludzi', 'warszaw'],
        ['któr', 'dług', 'myśl', 'rozmyśl', 'rozwiąz', 'sposob', 'plan', 'pomysł', 'ratunk']
    ],
    1: [
        ['nagl', 'wpad', 'genialn', 'świetn', 'znakomit', 'pomysł', 'plan', 'olśni', 'zrozumia'],
        ['więc', 'dlatego', 'zatem', 'mus', 'powinien', 'zobacz', 'ujrz', 'sam', 'sieb', 'powiedz', 'zawoł', 'krzykn', 'głośn'],
        ['wielk', 'duż', 'czyst', 'błyszcz', 'lustr', 'zwierciadł', 'drewnian', 'ram', 'tafl'],
        ['bo', 'ponieważ', 'gdyż', 'piwnic', 'podziem', 'loch', 'panow', 'zupełn', 'całkowi', 'ciemn', 'mrok'],
        ['aby', 'żeby', 'chron', 'osłon', 'zabezpiecz', 'własn', 'swoj', 'ocz', 'wzrok'],
        ['prost', 'wprost', 'ciemn', 'mroczn', 'piwnic', 'podziem', 'głębi', 'loch'],
        ['wśród', 'między', 'kamien', 'posąg', 'figur', 'błyszcz', 'świec', 'lśni', 'dwa', 'żółt', 'ocz', 'ślep'],
        ['złoś', 'gniew', 'wściekł', 'spojrz', 'popatrz', 'utkwi', 'prost', 'chłopc', 'maćk', 'niego'],
        ['swoj', 'własn', 'straszn', 'przerażaj', 'groźn', 'twarz', 'oblicz', 'odbi', 'posta']
    ],
    2: [
        ['prost', 'wprost', 'ocz', 'wzrok', 'bazyliszk', 'potwor', 'stwor'],
        ['ocz', 'maćk', 'zamien', 'przemien', 'ciężk', 'tward', 'szar', 'kamie', 'posąg', 'głaz'],
        ['wszystk', 'kamien', 'posąg', 'figur', 'piwnic', 'znow', 'ponown', 'stał', 'oży', 'żyw', 'ludź', 'człowiek'],
        ['razem', 'nim', 'wspóln', 'szybk', 'wysz', 'pobieg', 'jasn', 'słoneczn', 'ulic', 'światł'],
        ['wszysc', 'śpiew', 'klask', 'wiwatow', 'tańcz', 'rynk', 'plac', 'radost', 'okrzyk'],
        ['nie', 'tylk', 'wyłączn', 'sił', 'przemoc', 'miecz', 'broni', 'walk'],
        ['głośn', 'gwarn', 'pełn', 'bawi', 'śmiej', 'biegaj', 'dziec', 'radoś'],
        ['mądroś', 'rozsądk', 'spokoj', 'pokoj', 'odwag', 'męstw', 'rozumu'],
        ['któr', 'przypomin', 'upamiętni', 'star', 'dawn', 'legend', 'histori', 'opowieś']
    ]
};

function matchesAnyStem(word, stems) {
    if (!Array.isArray(stems)) return false;
    return stems.some(stem => word === stem || (stem.length >= 3 && word.startsWith(stem)));
}

export function findBazyliszekVisualNode(sectionIndex, token, lineIndex = -1) {
    if (!token || !token.text) return null;
    const raw = token.text.toLowerCase().replace(/[»«.,!?;:\-–()"„”]/g, '').trim();
    if (!raw) return null;

    const pool = BAZYLISZEK_VISUAL_NODES.filter(n => n.scene === sectionIndex);
    if (pool.length === 0) return null;
    const byId = (id) => pool.find(n => n.id === id) || null;

    // 1) Præcis sætning-for-sætning mapping + B1-robust stamme-match og linje-fallback
    const pair = LINE_NODE_PAIRS[sectionIndex]?.[lineIndex];
    if (pair) {
        const [firstId, secondId] = pair;
        const firstNode = byId(firstId);
        const secondNode = byId(secondId);

        // Eksakt token-match i første eller anden chunk
        if (secondNode && Array.isArray(secondNode.matchTokens) && secondNode.matchTokens.includes(raw)) {
            return secondNode;
        }
        if (firstNode && Array.isArray(firstNode.matchTokens) && firstNode.matchTokens.includes(raw)) {
            return firstNode;
        }

        // B1-robust ordstamme-match for anden chunk af linjen
        const secondStems = LINE_SECOND_CHUNK_STEMS[sectionIndex]?.[lineIndex];
        if (secondNode && matchesAnyStem(raw, secondStems)) {
            return secondNode;
        }

        // Fallback til linjens første chunk så 100 % af klikbare ord i B1-sætninger rammer en gyldig node
        if (firstNode) return firstNode;
    }

    // 2) Generel fallback uden lineIndex (matchTokens + stamme-match)
    return (
        pool.find(n => Array.isArray(n.matchTokens) && n.matchTokens.includes(raw)) ||
        pool.find(n => Array.isArray(n.matchTokens) && n.matchTokens.some(t => t.length >= 4 && raw.startsWith(t.slice(0, 4)))) ||
        pool[0] ||
        null
    );
}
