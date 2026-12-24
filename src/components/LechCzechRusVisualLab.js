/**
 * LechCzechRusVisualLab.js
 *
 * Visuelle forklaringskort (eventyr-illustration + polsk-mærket SVG-diagram-overlay (@andersen 6 principper)) til
 * "Legenda o Lechu, Czechu i Rusie" (Del 1, Del 2 og Del 3) - 100 % polsk i selve forklaringsboksen, ingen oversættelse.
 * 2 fokuserede hybrid-chunks pr. sætning (54 noder i alt: lcr_s1_1..lcr_s3_18) med vrimlebillede-hotspots og korte polske mærkater direkte på billederne.
 */

const ICON_CLOCK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 8.5 14"/></svg>`;
const ICON_TREE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 12h4l-3 6h12l-3-6h4L12 3Z"/><line x1="12" y1="18" x2="12" y2="22"/></svg>`;
const ICON_PEOPLE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7" r="3"/><circle cx="5" cy="9" r="2.5"/><circle cx="19" cy="9" r="2.5"/><path d="M7 20v-2a5 5 0 0 1 10 0v2"/><path d="M2 20v-1.5A3.5 3.5 0 0 1 5.5 15"/><path d="M22 20v-1.5A3.5 3.5 0 0 0 18.5 15"/></svg>`;
const ICON_COMPASS = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/></svg>`;
const ICON_ROAD = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21V11"/><path d="M12 11 5 4"/><path d="M12 11 19 4"/><path d="M12 11V3"/></svg>`;
const ICON_WATER = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></svg>`;
const ICON_SUN = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="14" r="4"/><line x1="2" y1="18" x2="22" y2="18"/><line x1="12" y1="5" x2="12" y2="7"/><line x1="5.6" y1="7.6" x2="7" y2="9"/><line x1="18.4" y1="7.6" x2="17" y2="9"/></svg>`;
const ICON_BIRD = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14c3-5 7-7 9-2 2-5 6-3 9 2"/><path d="M12 12v7"/><path d="M9 19h6"/></svg>`;
const ICON_NEST = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13c0 4 3.5 7 8 7s8-3 8-7H4Z"/><path d="M7 13c1-2 3-3 5-3s4 1 5 3"/></svg>`;
const ICON_CASTLE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V7h3v3h3V7h4v3h3V7h3v14Z"/><path d="M10 21v-5a2 2 0 0 1 4 0v5"/></svg>`;
const ICON_SHIELD = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
const ICON_BOOK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;

// ============================================================================
// @andersen INTEGREREDE 1:1-DIAGRAMMER - DEL 1, DEL 2 & DEL 3 (100 % polsk)
// - Hvert nøgleord sidder 1:1 direkte på sit eget grafiske element (ingen separat tekstboks)
// - Kun pil ved ægte bevægelse; datid altid ← (← teraz), fremtid altid →
// - Stort rødt kryds (✕) hen over billedet ved negation
// ============================================================================

// DEL 1 - 18 integrerede 1:1-diagrammer
const OVERLAY_S1_ANCIENT_FOREST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <polygon points="22,130 30,110 38,130" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="1.6"/>
    <polygon points="40,130 50,105 60,130" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="1.6"/>
    <polygon points="62,130 70,111 78,130" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="1.6"/>
    <text x="50" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">prastare puszcze</text>
    <text x="150" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.4" font-weight="800">zamierzchłe czasy</text>
    <text x="218" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="9" font-weight="800">teraz</text>
    <line x1="218" y1="118" x2="218" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 2"/>
    <line x1="212" y1="129" x2="122" y2="129" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="126,124 114,129 126,134" fill="#fde047"/>
    <circle cx="109" cy="129" r="5" fill="#fde047" stroke="#0b1326" stroke-width="1.4"/>
</svg>`;

const OVERLAY_S1_THREE_BROTHERS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="48" cy="112" r="6" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <path d="M 35 131 Q 48 119 61 131" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
    <text x="48" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10.4" font-weight="800">Lech</text>
    <circle cx="120" cy="112" r="6" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="2"/>
    <path d="M 107 131 Q 120 119 133 131" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>
    <text x="120" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.4" font-weight="800">Czech</text>
    <circle cx="192" cy="112" r="6" fill="rgba(126,196,206,0.22)" stroke="#7ec4ce" stroke-width="2"/>
    <path d="M 179 131 Q 192 119 205 131" fill="none" stroke="#7ec4ce" stroke-width="2.2" stroke-linecap="round"/>
    <text x="192" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10.4" font-weight="800">Rus</text>
</svg>`;

const OVERLAY_S1_CROWDED_LAND = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <line x1="22" y1="118" x2="36" y2="118" stroke="#f87171" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="34,114 42,118 34,122" fill="#f87171"/>
    <line x1="92" y1="118" x2="78" y2="118" stroke="#f87171" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="80,114 72,118 80,122" fill="#f87171"/>
    <rect x="44" y="106" width="26" height="24" rx="4" fill="rgba(239,68,68,0.20)" stroke="#f87171" stroke-width="2"/>
    <text x="57" y="144" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">zbyt ciasna</text>
    <circle cx="146" cy="113" r="4" fill="#e2e8f0"/><circle cx="160" cy="113" r="4" fill="#fde047"/><circle cx="174" cy="113" r="4" fill="#e2e8f0"/><circle cx="188" cy="113" r="4" fill="#7ec4ce"/><circle cx="202" cy="113" r="4" fill="#e2e8f0"/>
    <circle cx="153" cy="125" r="4" fill="#fca5a5"/><circle cx="167" cy="125" r="4" fill="#e2e8f0"/><circle cx="181" cy="125" r="4" fill="#fde047"/><circle cx="195" cy="125" r="4" fill="#e2e8f0"/>
    <text x="174" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">liczne rody</text>
</svg>`;

const OVERLAY_S1_FERTILE_SEARCH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="64" y="114" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">wyruszyli</text>
    <line x1="22" y1="125" x2="104" y2="125" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="100,120 112,125 100,130" fill="#fde047"/>
    <circle cx="198" cy="111" r="6" fill="#fde047"/>
    <path d="M 128 133 Q 174 114 220 133 Z" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <text x="174" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">żyzne ziemie</text>
</svg>`;

const OVERLAY_S1_LONG_JOURNEY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <polygon points="22,130 32,107 42,130" fill="rgba(74,222,128,0.26)" stroke="#4ade80" stroke-width="1.8"/>
    <polygon points="38,130 46,112 54,130" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="1.6"/>
    <text x="38" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">bory</text>
    <line x1="60" y1="121" x2="82" y2="121" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="80,117 88,121 80,125" fill="#fde047"/>
    <path d="M 94 118 Q 106 112 118 118 T 142 118" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 94 126 Q 106 120 118 126 T 142 126" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>
    <text x="118" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">rzeki</text>
    <line x1="148" y1="121" x2="170" y2="121" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="168,117 176,121 168,125" fill="#fde047"/>
    <ellipse cx="204" cy="123" rx="22" ry="9" fill="rgba(74,222,128,0.20)" stroke="#4ade80" stroke-width="1.8"/>
    <text x="204" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">polany</text>
</svg>`;

const OVERLAY_S1_WAGONS_FAMILIES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <rect x="18" y="109" width="32" height="15" rx="3" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="1.8"/>
    <circle cx="26" cy="128" r="4.5" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
    <circle cx="42" cy="128" r="4.5" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
    <line x1="56" y1="119" x2="72" y2="119" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="70,115 78,119 70,123" fill="#fbbf24"/>
    <text x="42" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">wozy</text>
    <circle cx="108" cy="112" r="4.5" fill="#e2e8f0"/><path d="M 100 129 Q 108 120 116 129" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <circle cx="128" cy="114" r="3.8" fill="#bae6fd"/><path d="M 121 129 Q 128 122 135 129" fill="none" stroke="#bae6fd" stroke-width="2"/>
    <text x="118" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">rodziny</text>
    <circle cx="182" cy="121" r="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
    <circle cx="200" cy="121" r="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
    <line x1="168" y1="130" x2="216" y2="130" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
    <text x="192" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">stada</text>
</svg>`;

const OVERLAY_S1_HARMONY_TRUST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="52" cy="117" r="11" fill="none" stroke="#4ade80" stroke-width="2.2"/>
    <circle cx="68" cy="117" r="11" fill="none" stroke="#7ec4ce" stroke-width="2.2"/>
    <text x="60" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">zgoda</text>
    <text x="120" y="122" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="13" font-weight="800">+</text>
    <path d="M 178 103 L 192 108 L 192 117 C 192 123 185 128 178 131 C 171 128 164 123 164 117 L 164 108 Z" fill="rgba(126,196,206,0.20)" stroke="#7ec4ce" stroke-width="2"/>
    <polyline points="172,117 176.5,121.5 184.5,112.5" fill="none" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="178" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">zaufanie</text>
</svg>`;

const OVERLAY_S1_CAMPFIRE_COUNCIL = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 40 106 A 9 9 0 1 0 47 122 A 6.5 6.5 0 1 1 40 106 Z" fill="#fde047"/>
    <text x="42" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">wieczorem</text>
    <path d="M 120 103 C 126 110 130 114 130 120 A 10 10 0 1 1 110 120 C 110 114 114 110 120 103 Z" fill="#fb923c" stroke="#fde047" stroke-width="1.8"/>
    <text x="120" y="144" text-anchor="middle" fill="#fed7aa" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">przy ognisku</text>
    <circle cx="184" cy="114" r="4" fill="#e2e8f0"/>
    <circle cx="198" cy="111" r="4" fill="#fde047"/>
    <circle cx="212" cy="114" r="4" fill="#7ec4ce"/>
    <path d="M 178 128 Q 198 121 218 128" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/>
    <text x="198" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">narada</text>
</svg>`;

const OVERLAY_S1_CROSSROADS_HILL = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 16 132 Q 56 106 96 132 Z" fill="rgba(74,222,128,0.20)" stroke="#4ade80" stroke-width="2"/>
    <text x="56" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">wzgórze</text>
    <path d="M 174 132 V 119 M 174 119 L 146 107 M 174 119 V 104 M 174 119 L 202 107" fill="none" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="174" cy="119" r="3.5" fill="#fde047"/>
    <text x="174" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">wielkie rozdroże</text>
</svg>`;

const OVERLAY_S1_THREE_PATHS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 24 108 Q 120 98 216 108" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="196" y="119" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.4" font-weight="800">horyzont</text>
    <line x1="112" y1="133" x2="112" y2="122" stroke="#fde047" stroke-width="2.4"/>
    <line x1="112" y1="122" x2="62" y2="111" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="67,108 55,110 65,116" fill="#4ade80"/>
    <line x1="112" y1="122" x2="112" y2="107" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="108,110 112,102 116,110" fill="#fde047"/>
    <line x1="112" y1="122" x2="160" y2="111" stroke="#7ec4ce" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="155,108 167,110 157,116" fill="#7ec4ce"/>
    <text x="112" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">trzy szlaki</text>
</svg>`;

const OVERLAY_S1_ONE_PLACE_NOT_ENOUGH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <line x1="68" y1="14" x2="172" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <line x1="172" y1="14" x2="68" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.90)"/>
    <circle cx="56" cy="117" r="12" fill="rgba(126,196,206,0.18)" stroke="#7ec4ce" stroke-width="2"/>
    <text x="56" y="121" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="11" font-weight="900">1</text>
    <text x="56" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">jedna kraina</text>
    <text x="116" y="123" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="14" font-weight="900">≠</text>
    <circle cx="170" cy="117" r="4" fill="#fca5a5"/><circle cx="182" cy="117" r="4" fill="#fca5a5"/><circle cx="194" cy="117" r="4" fill="#fca5a5"/>
    <circle cx="182" cy="117" r="14" fill="none" stroke="#ef4444" stroke-width="2.4"/>
    <line x1="172" y1="107" x2="192" y2="127" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
    <text x="182" y="144" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">nie pomieści</text>
</svg>`;

const OVERLAY_S1_DECISION_SPLIT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="48" cy="117" r="11" fill="rgba(253,224,71,0.20)" stroke="#fde047" stroke-width="2"/>
    <polyline points="42,117 46.5,121.5 54.5,112.5" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="48" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">decyzja</text>
    <path d="M 164 132 V 119 L 134 106 M 164 119 V 104 M 164 119 L 194 106" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
    <text x="164" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">rozdzielenie dróg</text>
</svg>`;

const OVERLAY_S1_CZECH_SOUTH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="44" cy="112" r="5.5" fill="rgba(251,191,36,0.24)" stroke="#fbbf24" stroke-width="2"/>
    <path d="M 32 130 Q 44 119 56 130" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>
    <text x="44" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">Czech</text>
    <circle cx="104" cy="120" r="12" fill="none" stroke="#fbbf24" stroke-width="2"/>
    <text x="104" y="124" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="11.5" font-weight="900">S</text>
    <line x1="130" y1="106" x2="130" y2="128" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="125,125 130,135 135,125" fill="#fbbf24"/>
    <path d="M 152 128 Q 186 112 222 128" fill="none" stroke="#4ade80" stroke-width="2"/>
    <circle cx="187" cy="112" r="5" fill="#fde047"/>
    <text x="187" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">na południe</text>
</svg>`;

const OVERLAY_S1_RUS_EAST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="42" cy="112" r="5.5" fill="rgba(126,196,206,0.24)" stroke="#7ec4ce" stroke-width="2"/>
    <path d="M 30 130 Q 42 119 54 130" fill="none" stroke="#7ec4ce" stroke-width="2.2" stroke-linecap="round"/>
    <text x="42" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">Rus</text>
    <circle cx="102" cy="120" r="12" fill="none" stroke="#7ec4ce" stroke-width="2"/>
    <text x="102" y="124" text-anchor="middle" fill="#7ec4ce" font-family="system-ui,sans-serif" font-size="11.5" font-weight="900">E</text>
    <line x1="122" y1="120" x2="152" y2="120" stroke="#7ec4ce" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="149,115 160,120 149,125" fill="#7ec4ce"/>
    <line x1="166" y1="128" x2="224" y2="128" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
    <text x="195" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">na wschód</text>
</svg>`;

const OVERLAY_S1_LECH_NORTHWEST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <line x1="74" y1="128" x2="46" y2="108" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="53,106 40,104 46,115" fill="#4ade80"/>
    <text x="58" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">północ i zachód</text>
    <circle cx="124" cy="120" r="13" fill="none" stroke="#4ade80" stroke-width="2"/>
    <text x="124" y="124" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="900">NW</text>
    <circle cx="192" cy="112" r="5.5" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="2"/>
    <path d="M 180 130 Q 192 119 204 130" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
    <text x="192" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">Lech</text>
</svg>`;

const OVERLAY_S1_UNKNOWN_FORESTS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="52" cy="116" r="12" fill="rgba(253,224,71,0.18)" stroke="#fde047" stroke-width="2"/>
    <text x="52" y="121" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="13" font-weight="900">?</text>
    <text x="52" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">nieznane</text>
    <polygon points="128,131 138,108 148,131" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="1.8"/>
    <polygon points="150,131 162,103 174,131" fill="rgba(74,222,128,0.30)" stroke="#4ade80" stroke-width="1.8"/>
    <polygon points="176,131 186,108 196,131" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="1.8"/>
    <text x="162" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">dziewicze puszcze</text>
</svg>`;

const OVERLAY_S1_FAREWELL_CROSSROADS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="34" cy="113" r="4.5" fill="#4ade80"/><path d="M 25 129 Q 34 120 43 129" fill="none" stroke="#4ade80" stroke-width="2"/>
    <circle cx="64" cy="111" r="4.5" fill="#fbbf24"/><path d="M 55 129 Q 64 120 73 129" fill="none" stroke="#fbbf24" stroke-width="2"/>
    <circle cx="94" cy="113" r="4.5" fill="#7ec4ce"/><path d="M 85 129 Q 94 120 103 129" fill="none" stroke="#7ec4ce" stroke-width="2"/>
    <text x="64" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">pożegnanie braci</text>
    <path d="M 178 131 V 119 M 178 119 L 156 108 M 178 119 V 105 M 178 119 L 200 108" fill="none" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/>
    <text x="178" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">na rozstaju</text>
</svg>`;

const OVERLAY_S1_SHARED_MEMORY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="28" cy="119" r="6" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="1.8"/>
    <circle cx="50" cy="119" r="6" fill="rgba(251,191,36,0.24)" stroke="#fbbf24" stroke-width="1.8"/>
    <circle cx="72" cy="119" r="6" fill="rgba(126,196,206,0.24)" stroke="#7ec4ce" stroke-width="1.8"/>
    <line x1="34" y1="119" x2="44" y2="119" stroke="#e2e8f0" stroke-width="1.8"/>
    <line x1="56" y1="119" x2="66" y2="119" stroke="#e2e8f0" stroke-width="1.8"/>
    <text x="50" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.4" font-weight="800">wspólne korzenie</text>
    <text x="152" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">pamięć</text>
    <text x="218" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="9" font-weight="800">teraz</text>
    <line x1="218" y1="118" x2="218" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 2"/>
    <line x1="212" y1="129" x2="124" y2="129" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="128,124 116,129 128,134" fill="#fde047"/>
    <circle cx="111" cy="129" r="5" fill="#fde047" stroke="#0b1326" stroke-width="1.4"/>
</svg>`;

// DEL 2 - 18 integrerede 1:1-diagrammer
const OVERLAY_S2_THROUGH_WOODS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <polygon points="20,130 29,107 38,130" fill="rgba(74,222,128,0.26)" stroke="#4ade80" stroke-width="1.8"/>
    <polygon points="40,130 50,104 60,130" fill="rgba(74,222,128,0.30)" stroke="#4ade80" stroke-width="1.8"/>
    <text x="40" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">gęste knieje</text>
    <text x="116" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">marsz</text>
    <line x1="74" y1="122" x2="152" y2="122" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="148,117 160,122 148,127" fill="#fde047"/>
    <circle cx="196" cy="112" r="5.5" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <path d="M 184 130 Q 196 119 208 130" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
    <text x="196" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">Lech i lud</text>
</svg>`;

const OVERLAY_S2_OPEN_PLAIN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="48" y="113" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">wyszli</text>
    <line x1="18" y1="124" x2="86" y2="124" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="82,119 94,124 82,129" fill="#fde047"/>
    <circle cx="164" cy="112" r="7.5" fill="#fde047"/>
    <line x1="108" y1="131" x2="222" y2="131" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round"/>
    <text x="165" y="145" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="10" font-weight="800">słoneczna równina</text>
</svg>`;

const OVERLAY_S2_LAKES_MEADOWS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 16 130 Q 60 110 104 130 Z" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="2.2"/>
    <line x1="46" y1="122" x2="42" y2="112" stroke="#86efac" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="60" y1="120" x2="60" y2="109" stroke="#86efac" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="74" y1="122" x2="78" y2="112" stroke="#86efac" stroke-width="1.8" stroke-linecap="round"/>
    <text x="60" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">żyzne łąki</text>
    <ellipse cx="176" cy="120" rx="42" ry="12" fill="rgba(56,189,248,0.26)" stroke="#38bdf8" stroke-width="2"/>
    <path d="M 148 120 Q 162 115 176 120 T 204 120" fill="none" stroke="#bae6fd" stroke-width="1.8" stroke-linecap="round"/>
    <text x="176" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">czyste jeziora</text>
</svg>`;

const OVERLAY_S2_ABUNDANCE_NATURE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 22 119 Q 40 108 58 119 Q 40 130 22 119 Z" fill="rgba(56,189,248,0.26)" stroke="#38bdf8" stroke-width="2"/>
    <polygon points="58,119 67,113 67,125" fill="#38bdf8"/>
    <text x="44" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">ryby</text>
    <polygon points="108,130 118,105 128,130" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="1.8"/>
    <text x="118" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">lasy</text>
    <polygon points="190,104 194,114 204,114 196,120 199,130 190,124 181,130 184,120 176,114 186,114" fill="rgba(253,224,71,0.24)" stroke="#fde047" stroke-width="1.8"/>
    <text x="190" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">bogactwo</text>
</svg>`;

const OVERLAY_S2_CAMP_ON_HILL = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 18 133 Q 68 116 118 133" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="50,126 68,104 86,126" fill="rgba(251,191,36,0.24)" stroke="#fbbf24" stroke-width="2" stroke-linejoin="round"/>
    <text x="68" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">postój na wzgórzu</text>
    <line x1="150" y1="128" x2="216" y2="128" stroke="#fb923c" stroke-width="2"/>
    <path d="M 166 128 A 17 17 0 0 1 200 128 Z" fill="rgba(251,146,60,0.36)" stroke="#fb923c" stroke-width="2"/>
    <text x="183" y="145" text-anchor="middle" fill="#fed7aa" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">schyłek dnia</text>
</svg>`;

const OVERLAY_S2_EVENING_REST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 54 106 A 10 10 0 1 0 63 124 A 7 7 0 1 1 54 106 Z" fill="#fde047"/>
    <circle cx="72" cy="109" r="1.8" fill="#fef3c7"/>
    <circle cx="80" cy="116" r="1.4" fill="#fef3c7"/>
    <text x="58" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">wieczór</text>
    <path d="M 134 118 Q 156 113 178 118 T 220 118" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M 142 126 Q 160 122 178 126 T 212 126" fill="none" stroke="#64748b" stroke-width="1.8" stroke-linecap="round"/>
    <text x="177" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">cisza i odpoczynek</text>
</svg>`;

const OVERLAY_S2_MIGHTY_OAK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="36" y="124" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">potężny</text>
    <line x1="72" y1="106" x2="72" y2="132" stroke="#fde047" stroke-width="2"/>
    <polygon points="68.5,109 72,101 75.5,109" fill="#fde047"/>
    <polygon points="68.5,129 72,137 75.5,129" fill="#fde047"/>
    <line x1="120" y1="120" x2="120" y2="135" stroke="#b45309" stroke-width="5.5"/>
    <circle cx="120" cy="112" r="11" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
    <circle cx="109" cy="117" r="7" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="1.6"/>
    <circle cx="131" cy="117" r="7" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="1.6"/>
    <text x="120" y="146" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">wiekowy dąb</text>
    <path d="M 156 132 Q 190 116 224 132" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="2"/>
    <text x="190" y="145" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">na wzgórzu</text>
</svg>`;

const OVERLAY_S2_OAK_LANDMARK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="120" y="109" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">rozłożysta korona</text>
    <line x1="36" y1="115" x2="204" y2="115" stroke="#fde047" stroke-width="2"/>
    <polygon points="38,111.5 28,115 38,118.5" fill="#fde047"/>
    <polygon points="202,111.5 212,115 202,118.5" fill="#fde047"/>
    <path d="M 24 133 Q 72 121 120 133 Q 168 121 216 133" fill="none" stroke="#7ec4ce" stroke-width="2.2" stroke-linecap="round"/>
    <text x="120" y="146" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">nad całą okolicą</text>
</svg>`;

const OVERLAY_S2_NEST_IN_BRANCHES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 22 130 L 54 118 L 86 124 M 54 118 L 74 106" fill="none" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>
    <text x="54" y="144" text-anchor="middle" fill="#fed7aa" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">wśród konarów</text>
    <path d="M 140 117 C 140 129 154 133 174 133 C 194 133 208 129 208 117 Z" fill="rgba(180,83,9,0.45)" stroke="#fbbf24" stroke-width="2"/>
    <path d="M 148 117 Q 174 108 200 117" fill="none" stroke="#fde047" stroke-width="2"/>
    <text x="174" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">wielkie gniazdo</text>
</svg>`;

const OVERLAY_S2_SAFE_CROWN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 56 103 L 70 108 L 70 117 C 70 123 63 128 56 131 C 49 128 42 123 42 117 L 42 108 Z" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <polyline points="50,117 54.5,121.5 62.5,112.5" fill="none" stroke="#86efac" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="56" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">bezpiecznie</text>
    <circle cx="174" cy="117" r="14" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <path d="M 164 119 C 164 125 184 125 184 119 Z" fill="#b45309" stroke="#fde047" stroke-width="1.4"/>
    <text x="174" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">w koronie drzewa</text>
</svg>`;

const OVERLAY_S2_WHITE_EAGLE_RISES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 16 123 Q 34 107 52 119 Q 70 107 88 123" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <text x="52" y="144" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="10" font-weight="800">biały orzeł</text>
    <line x1="126" y1="132" x2="126" y2="109" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="121,112 126,102 131,112" fill="#fde047"/>
    <text x="126" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">wzbił się</text>
    <path d="M 166 124 Q 174 112 186 116 Q 194 108 206 116 Q 216 115 218 124 Z" fill="rgba(186,230,253,0.20)" stroke="#7dd3fc" stroke-width="1.8"/>
    <text x="192" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">w niebo</text>
</svg>`;

const OVERLAY_S2_SOARING_WINGS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 22 122 Q 48 103 74 118 Q 100 103 126 122" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <text x="74" y="144" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">szerokie skrzydła</text>
    <path d="M 152 132 Q 188 115 224 132" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="2"/>
    <path d="M 164 114 Q 188 103 212 114" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="188" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">nad wzgórzem</text>
</svg>`;

const OVERLAY_S2_RED_SUNSET = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <line x1="26" y1="130" x2="214" y2="130" stroke="#f87171" stroke-width="2"/>
    <path d="M 92 130 A 28 28 0 0 1 148 130 Z" fill="rgba(239,68,68,0.52)" stroke="#ef4444" stroke-width="2.2"/>
    <line x1="120" y1="98" x2="120" y2="103" stroke="#fca5a5" stroke-width="2"/>
    <line x1="82" y1="108" x2="88" y2="112" stroke="#fca5a5" stroke-width="2"/>
    <line x1="158" y1="108" x2="152" y2="112" stroke="#fca5a5" stroke-width="2"/>
    <text x="56" y="145" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">czerwona łuna</text>
    <text x="182" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">zachód słońca</text>
</svg>`;

const OVERLAY_S2_WHITE_ON_RED = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 20 124 Q 36 108 52 119 Q 68 108 84 124" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <text x="52" y="144" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="10" font-weight="800">biały orzeł</text>
    <text x="114" y="122" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="10" font-weight="800">na tle</text>
    <rect x="148" y="106" width="66" height="24" rx="4" fill="rgba(220,38,38,0.58)" stroke="#f87171" stroke-width="2"/>
    <text x="181" y="144" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">czerwone niebo</text>
</svg>`;

const OVERLAY_S2_GOOD_OMEN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 26 118 Q 52 104 78 118 Q 52 132 26 118 Z" fill="none" stroke="#7ec4ce" stroke-width="2.2"/>
    <circle cx="52" cy="118" r="4.5" fill="#7ec4ce"/>
    <text x="52" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">Lech widzi</text>
    <text x="116" y="123" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="13" font-weight="800">=</text>
    <polygon points="178,103 182,113 193,113 184,119 187,130 178,123 169,130 172,119 163,113 174,113" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="2"/>
    <text x="178" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">pomyślny znak</text>
</svg>`;

const OVERLAY_S2_FREEDOM_STRENGTH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 16 123 Q 28 110 40 119 Q 52 110 64 123" fill="none" stroke="#f8fafc" stroke-width="2.6" stroke-linecap="round"/>
    <text x="40" y="144" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">wolność</text>
    <path d="M 118 104 L 130 109 L 130 118 C 130 124 124 128 118 131 C 112 128 106 124 106 118 L 106 109 Z" fill="rgba(126,196,206,0.24)" stroke="#7ec4ce" stroke-width="2"/>
    <text x="118" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">siła</text>
    <line x1="166" y1="119" x2="210" y2="119" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="207,114 218,119 207,124" fill="#fde047"/>
    <text x="192" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">przyszłość</text>
</svg>`;

const OVERLAY_S2_JOURNEY_ENDS_HERE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="56" cy="113" r="7" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="2.2"/>
    <line x1="56" y1="120" x2="56" y2="132" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
    <text x="56" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">w tym miejscu</text>
    <line x1="130" y1="120" x2="196" y2="120" stroke="#94a3b8" stroke-width="2.4" stroke-dasharray="4 3"/>
    <line x1="202" y1="108" x2="202" y2="132" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>
    <text x="174" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">koniec tułaczki</text>
</svg>`;

const OVERLAY_S2_BUILD_SETTLEMENT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 28 131 V 107 H 38 V 112 H 48 V 107 H 64 V 112 H 74 V 107 H 84 V 131 Z" fill="rgba(126,196,206,0.20)" stroke="#7ec4ce" stroke-width="1.8" stroke-linejoin="round"/>
    <text x="56" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">gród</text>
    <text x="118" y="123" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="13" font-weight="800">+</text>
    <path d="M 156 131 V 115 L 178 103 L 200 115 V 131 Z" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2" stroke-linejoin="round"/>
    <text x="178" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">stała siedziba</text>
</svg>`;

// DEL 3 - 18 integrerede 1:1-diagrammer
const OVERLAY_S3_STRONGHOLD_GNIEZNO = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 14 122 Q 28 116 42 122 T 70 122" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 14 129 Q 28 123 42 129 T 70 129" fill="none" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round"/>
    <text x="42" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">jeziora</text>
    <path d="M 92 131 V 107 H 102 V 112 H 112 V 107 H 128 V 112 H 138 V 107 H 148 V 131 Z" fill="rgba(126,196,206,0.22)" stroke="#7ec4ce" stroke-width="2" stroke-linejoin="round"/>
    <text x="120" y="145" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">warowny gród</text>
    <path d="M 170 122 Q 184 116 198 122 T 226 122" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 170 129 Q 184 123 198 129 T 226 129" fill="none" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round"/>
    <text x="198" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">wzgórze</text>
</svg>`;

const OVERLAY_S3_NAME_FROM_NEST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 28 130 V 106 H 38 V 111 H 48 V 106 H 66 V 111 H 76 V 106 H 86 V 130 Z" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="1.8" stroke-linejoin="round"/>
    <text x="57" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.4" font-weight="800">Gniezno</text>
    <text x="118" y="123" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="13" font-weight="800">=</text>
    <path d="M 150 116 C 150 128 162 132 180 132 C 198 132 210 128 210 116 Z" fill="rgba(180,83,9,0.45)" stroke="#fbbf24" stroke-width="2"/>
    <path d="M 158 116 Q 180 107 202 116" fill="none" stroke="#fde047" stroke-width="1.8"/>
    <text x="180" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="10" font-weight="800">orle gniazdo</text>
</svg>`;

const OVERLAY_S3_FIRST_CAPITAL = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <polygon points="40,115 43,105 51,111 58,103 65,111 73,105 76,115" fill="#fde047"/>
    <rect x="36" y="117" width="44" height="14" rx="2" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="1.8"/>
    <text x="58" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">pierwsza stolica</text>
    <rect x="148" y="122" width="14" height="9" rx="2" fill="#64748b"/>
    <rect x="168" y="114" width="14" height="17" rx="2" fill="#7ec4ce"/>
    <rect x="188" y="104" width="16" height="27" rx="2" fill="#4ade80" stroke="#fde047" stroke-width="1.6"/>
    <text x="176" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">rozkwit</text>
</svg>`;

const OVERLAY_S3_TRADE_GROWTH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <rect x="30" y="108" width="24" height="10" rx="2" fill="rgba(148,163,184,0.28)" stroke="#cbd5e1" stroke-width="1.8"/>
    <line x1="42" y1="118" x2="42" y2="131" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
    <text x="42" y="145" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">rzemiosło</text>
    <circle cx="120" cy="118" r="11" fill="rgba(251,191,36,0.24)" stroke="#fbbf24" stroke-width="2"/>
    <circle cx="120" cy="118" r="5" fill="none" stroke="#fde047" stroke-width="1.6"/>
    <text x="120" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">handel</text>
    <path d="M 176 130 V 117 L 188 107 L 200 117 V 130 Z" fill="rgba(126,196,206,0.22)" stroke="#7ec4ce" stroke-width="1.8"/>
    <path d="M 196 130 V 120 L 206 112 L 216 120 V 130 Z" fill="rgba(126,196,206,0.18)" stroke="#7ec4ce" stroke-width="1.6"/>
    <text x="196" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">osady</text>
</svg>`;

const OVERLAY_S3_EMBLEM_EAGLE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="48" y="122" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="10" font-weight="800">biały orzeł</text>
    <path d="M 120 102 L 138 108 L 138 120 C 138 127 129 132 120 135 C 111 132 102 127 102 120 L 102 108 Z" fill="rgba(220,38,38,0.65)" stroke="#f87171" stroke-width="2"/>
    <path d="M 108 120 Q 114 112 120 117 Q 126 112 132 120" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
    <text x="120" y="146" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">godło państwa</text>
    <text x="194" y="122" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="10" font-weight="800">czerwone tło</text>
</svg>`;

const OVERLAY_S3_WHITE_RED_BANNERS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <line x1="78" y1="103" x2="78" y2="142" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="81" y="105" width="76" height="14" fill="#ffffff"/>
    <rect x="81" y="119" width="76" height="14" fill="#dc2626"/>
    <text x="44" y="115" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">biel</text>
    <text x="44" y="130" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">czerwień</text>
    <text x="196" y="124" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">na sztandarach</text>
</svg>`;

const OVERLAY_S3_CZECH_SOUTH_VALLEY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="44" cy="118" r="12" fill="none" stroke="#fbbf24" stroke-width="2"/>
    <text x="44" y="122" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="11.5" font-weight="900">S</text>
    <text x="44" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">na południu</text>
    <circle cx="114" cy="112" r="5.5" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="2"/>
    <path d="M 102 129 Q 114 119 126 129" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>
    <text x="114" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">Czech</text>
    <path d="M 152 114 Q 186 136 220 114" fill="rgba(74,222,128,0.20)" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
    <text x="186" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">żyzna kotlina</text>
</svg>`;

const OVERLAY_S3_CZECH_RIVERS_HILLS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <polyline points="18,130 34,108 48,125 60,113 74,130" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linejoin="round"/>
    <text x="46" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">góry</text>
    <path d="M 102 130 V 117 L 114 107 L 126 117 V 130 Z" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="1.8"/>
    <text x="114" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">osady</text>
    <path d="M 158 117 Q 174 111 190 117 T 222 117" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 158 125 Q 174 119 190 125 T 222 125" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>
    <text x="190" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">rzeki</text>
</svg>`;

const OVERLAY_S3_RUS_EAST_LANDS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="44" cy="118" r="12" fill="none" stroke="#7ec4ce" stroke-width="2"/>
    <text x="44" y="122" text-anchor="middle" fill="#7ec4ce" font-family="system-ui,sans-serif" font-size="11.5" font-weight="900">E</text>
    <text x="44" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">na wschodzie</text>
    <circle cx="112" cy="112" r="5.5" fill="rgba(126,196,206,0.22)" stroke="#7ec4ce" stroke-width="2"/>
    <path d="M 100 129 Q 112 119 124 129" fill="none" stroke="#7ec4ce" stroke-width="2.2" stroke-linecap="round"/>
    <text x="112" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">Rus</text>
    <line x1="150" y1="120" x2="220" y2="120" stroke="#4ade80" stroke-width="2.2"/>
    <polygon points="152,116.5 143,120 152,123.5" fill="#4ade80"/>
    <polygon points="218,116.5 227,120 218,123.5" fill="#4ade80"/>
    <text x="185" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">rozległe ziemie</text>
</svg>`;

const OVERLAY_S3_RUS_STEPPES_RIVERS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 22 130 V 109 H 30 V 114 H 38 V 109 H 50 V 114 H 58 V 109 H 66 V 130 Z" fill="rgba(126,196,206,0.20)" stroke="#7ec4ce" stroke-width="1.8"/>
    <text x="44" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">grody</text>
    <path d="M 88 118 Q 104 112 120 118 T 152 118" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 88 126 Q 104 120 120 126 T 152 126" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>
    <text x="120" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">rzeki</text>
    <line x1="168" y1="128" x2="224" y2="128" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="176" y1="120" x2="216" y2="120" stroke="#86efac" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="196" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">stepy</text>
</svg>`;

const OVERLAY_S3_THREE_NATIONS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="48" cy="117" r="12" fill="rgba(220,38,38,0.34)" stroke="#f87171" stroke-width="2"/>
    <text x="48" y="144" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="10" font-weight="800">Polska</text>
    <circle cx="120" cy="117" r="12" fill="rgba(251,191,36,0.30)" stroke="#fbbf24" stroke-width="2"/>
    <text x="120" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">Czechy</text>
    <circle cx="192" cy="117" r="12" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/>
    <text x="192" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">Ruś</text>
</svg>`;

const OVERLAY_S3_SLAVIC_KINSHIP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="96" cy="117" r="12" fill="none" stroke="#4ade80" stroke-width="2"/>
    <circle cx="118" cy="117" r="12" fill="none" stroke="#fde047" stroke-width="2"/>
    <circle cx="140" cy="117" r="12" fill="none" stroke="#7ec4ce" stroke-width="2"/>
    <text x="58" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">pokrewna mowa</text>
    <text x="180" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">dziedzictwo</text>
</svg>`;

const OVERLAY_S3_GENERATIONS_MEMORY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="42" cy="118" r="7" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="2"/>
    <line x1="54" y1="118" x2="98" y2="118" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="95,114 104,118 95,122" fill="#fde047"/>
    <circle cx="120" cy="118" r="7" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="2"/>
    <line x1="132" y1="118" x2="176" y2="118" stroke="#7ec4ce" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="173,114 182,118 173,122" fill="#7ec4ce"/>
    <circle cx="198" cy="118" r="7" fill="rgba(126,196,206,0.28)" stroke="#7ec4ce" stroke-width="2"/>
    <text x="120" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="10" font-weight="800">z pokolenia na pokolenie</text>
</svg>`;

const OVERLAY_S3_CHRONICLES_IDENTITY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 32 106 H 58 V 131 H 32 Z M 62 106 H 88 V 131 H 62 Z" fill="rgba(148,163,184,0.18)" stroke="#cbd5e1" stroke-width="1.8"/>
    <text x="60" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="10" font-weight="800">kroniki</text>
    <text x="120" y="123" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="13" font-weight="800">+</text>
    <circle cx="178" cy="118" r="12" fill="rgba(126,196,206,0.20)" stroke="#7ec4ce" stroke-width="2"/>
    <circle cx="178" cy="118" r="5" fill="#fde047"/>
    <text x="178" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">tożsamość</text>
</svg>`;

const OVERLAY_S3_EAGLE_TODAY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 52 103 L 68 109 L 68 120 C 68 126 60 131 52 134 C 44 131 36 126 36 120 L 36 109 Z" fill="rgba(220,38,38,0.62)" stroke="#f87171" stroke-width="2"/>
    <path d="M 41 120 Q 46.5 113 52 117 Q 57.5 113 63 120" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
    <text x="52" y="145" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="10" font-weight="800">biały orzeł</text>
    <line x1="92" y1="120" x2="196" y2="120" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="193,115 204,120 193,125" fill="#fde047"/>
    <line x1="210" y1="106" x2="210" y2="132" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 2"/>
    <text x="170" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">do dziś</text>
</svg>`;

const OVERLAY_S3_HISTORY_TRADITION = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="32" cy="118" r="5" fill="#7ec4ce"/><line x1="37" y1="118" x2="51" y2="118" stroke="#7ec4ce" stroke-width="2"/><circle cx="56" cy="118" r="5" fill="#7ec4ce"/>
    <text x="44" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">historia</text>
    <polygon points="106,125 109,113 115,119 120,111 125,119 131,113 134,125" fill="#fde047"/>
    <text x="120" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">godność</text>
    <path d="M 180 107 H 196 V 129 H 180 Z M 200 107 H 216 V 129 H 200 Z" fill="rgba(251,191,36,0.20)" stroke="#fbbf24" stroke-width="1.8"/>
    <text x="198" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">tradycja</text>
</svg>`;

const OVERLAY_S3_CULTURAL_FOUNDATION = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <rect x="26" y="121" width="64" height="10" rx="2" fill="rgba(126,196,206,0.26)" stroke="#7ec4ce" stroke-width="1.8"/>
    <rect x="36" y="109" width="44" height="10" rx="2" fill="rgba(126,196,206,0.18)" stroke="#7ec4ce" stroke-width="1.6"/>
    <text x="58" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">fundament</text>
    <path d="M 150 107 H 176 V 131 H 150 Z M 180 107 H 206 V 131 H 180 Z" fill="rgba(253,224,71,0.18)" stroke="#fde047" stroke-width="1.8"/>
    <text x="178" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">pamięć kultury</text>
</svg>`;

const OVERLAY_S3_TIMELESS_MESSAGE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="34" cy="118" r="8" fill="none" stroke="#7ec4ce" stroke-width="2"/>
    <circle cx="48" cy="118" r="8" fill="none" stroke="#fde047" stroke-width="2"/>
    <text x="41" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">wspólnota</text>
    <path d="M 120 131 V 119 L 104 108 M 120 119 L 136 108" fill="none" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>
    <text x="120" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">droga</text>
    <path d="M 180 130 V 116 L 198 104 L 216 116 V 130 Z" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2" stroke-linejoin="round"/>
    <text x="198" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">dom</text>
</svg>`;

export const LECH_CZECH_RUS_VISUAL_NODES = [
    // ========================================================================
    // DEL 1 (scene: 0) - 9 sætninger × 2 chunks = 18 noder (lcr_s1_1..lcr_s1_18)
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'lcr_s1_1',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'W zamierzchłych czasach pośród bezkresnych puszcz Słowiańszczyzny',
        matchTokens: ['zamierzchłych', 'dawnych', 'czasach', 'pośród', 'bezkresnych', 'prastarych', 'puszcz', 'puszczy', 'lasów', 'słowiańszczyzny', 'dawno', 'temu'],
        leftTitle: 'Zamierzchłe czasy w prastarej puszczy',
        leftImg: 'assets/lech_czech_rus_s1/puszcza_wedrowka.jpg',
        hybridOverlaySvg: OVERLAY_S1_ANCIENT_FOREST,
        vrimmelSpot: { x: 20, y: 34, radius: 15, label: 'Prastara puszcza Słowiańszczyzny' }
    },
    {
        id: 'lcr_s1_2',
        scene: 0,
        icon: ICON_PEOPLE,
        chipLabel: 'żyli trzej bracia – Lech, Czech i Rus – wraz ze swoimi plemionami',
        matchTokens: ['żyli', 'trzej', 'bracia', 'lech', 'czech', 'rus', 'wraz', 'swoimi', 'plemionami', 'rodami', 'ludem'],
        leftTitle: 'Trzej bracia: Lech, Czech i Rus',
        leftImg: 'assets/lech_czech_rus_s1/trzej_bracia.jpg',
        hybridOverlaySvg: OVERLAY_S1_THREE_BROTHERS,
        vrimmelSpot: { x: 34, y: 58, radius: 16, label: 'Trzej bracia i ich plemiona' }
    },

    // --- SÆTNING 2 (Line 1) ---
    {
        id: 'lcr_s1_3',
        scene: 0,
        icon: ICON_PEOPLE,
        chipLabel: 'Gdy ich dawna kraina stała się zbyt ciasna dla licznych rodów',
        matchTokens: ['gdy', 'kiedy', 'dawna', 'kraina', 'ziemia', 'stała', 'zbyt', 'ciasna', 'licznych', 'rodów', 'rozrastały', 'plemiona'],
        leftTitle: 'Zbyt ciasna kraina dla licznych rodów',
        leftImg: 'assets/lech_czech_rus_s1/wozy_rodziny.jpg',
        hybridOverlaySvg: OVERLAY_S1_CROWDED_LAND,
        vrimmelSpot: { x: 24, y: 70, radius: 15, label: 'Liczne rody opuszczają dawną ziemię' }
    },
    {
        id: 'lcr_s1_4',
        scene: 0,
        icon: ICON_COMPASS,
        chipLabel: 'wyruszyli w poszukiwaniu żyznych ziem i bezpiecznej siedziby',
        matchTokens: ['wyruszyli', 'poszukiwaniu', 'szukając', 'żyznych', 'ziem', 'nowych', 'bezpiecznej', 'siedziby', 'osady', 'domu'],
        leftTitle: 'Poszukiwanie żyznych ziem i siedziby',
        leftImg: 'assets/lech_czech_rus_s1/puszcza_wedrowka.jpg',
        hybridOverlaySvg: OVERLAY_S1_FERTILE_SEARCH,
        vrimmelSpot: { x: 30, y: 46, radius: 15, label: 'Poszukiwanie żyznych ziem' }
    },

    // --- SÆTNING 3 (Line 2) ---
    {
        id: 'lcr_s1_5',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'Wędrówka wiodła przez gęste bory, wartkie rzeki i leśne polany',
        matchTokens: ['wędrówka', 'podróż', 'wiodła', 'przez', 'gęste', 'bory', 'lasy', 'wartkie', 'rzeki', 'polany', 'szlaki'],
        leftTitle: 'Wędrówka przez bory, rzeki i polany',
        leftImg: 'assets/lech_czech_rus_s1/puszcza_wedrowka.jpg',
        hybridOverlaySvg: OVERLAY_S1_LONG_JOURNEY,
        vrimmelSpot: { x: 42, y: 42, radius: 15, label: 'Wędrówka przez gęste bory' }
    },
    {
        id: 'lcr_s1_6',
        scene: 0,
        icon: ICON_PEOPLE,
        chipLabel: 'a za wodzami ciągnęły wozy z dobytkiem, rodziny i stada',
        matchTokens: ['wodzami', 'ciągnęły', 'wozy', 'dobytkiem', 'rodziny', 'stada', 'kobiety', 'dzieci', 'tabor', 'ludzie'],
        leftTitle: 'Wozy z dobytkiem, rodziny i stada',
        leftImg: 'assets/lech_czech_rus_s1/wozy_rodziny.jpg',
        hybridOverlaySvg: OVERLAY_S1_WAGONS_FAMILIES,
        vrimmelSpot: { x: 46, y: 74, radius: 16, label: 'Wozy, rodziny i stada w drodze' }
    },

    // --- SÆTNING 4 (Line 3) ---
    {
        id: 'lcr_s1_7',
        scene: 0,
        icon: ICON_SHIELD,
        chipLabel: 'Mimo trudów długiej drogi bracia zachowywali zgodę i zaufanie',
        matchTokens: ['mimo', 'trudów', 'długiej', 'drogi', 'zachowywali', 'zgodę', 'zaufanie', 'jedność', 'braterską', 'wspólnie'],
        leftTitle: 'Zgoda i braterskie zaufanie w drodze',
        leftImg: 'assets/lech_czech_rus_s1/trzej_bracia.jpg',
        hybridOverlaySvg: OVERLAY_S1_HARMONY_TRUST,
        vrimmelSpot: { x: 52, y: 54, radius: 15, label: 'Zgoda i zaufanie między braćmi' }
    },
    {
        id: 'lcr_s1_8',
        scene: 0,
        icon: ICON_COMPASS,
        chipLabel: 'naradzając się wieczorami przy ognisku nad kierunkiem marszu',
        matchTokens: ['naradzając', 'narad', 'wieczorami', 'ognisku', 'ogniska', 'kierunkiem', 'marszu', 'dalszym', 'planem', 'rozmawiali'],
        leftTitle: 'Narada przy ognisku o kierunku marszu',
        leftImg: 'assets/lech_czech_rus_s1/trzej_bracia.jpg',
        hybridOverlaySvg: OVERLAY_S1_CAMPFIRE_COUNCIL,
        vrimmelSpot: { x: 56, y: 66, radius: 14, label: 'Wieczorna narada przy ognisku' }
    },

    // --- SÆTNING 5 (Line 4) ---
    {
        id: 'lcr_s1_9',
        scene: 0,
        icon: ICON_ROAD,
        chipLabel: 'Wreszcie dotarli na rozległe wzgórze u wielkiego rozdroża',
        matchTokens: ['wreszcie', 'dotarli', 'przybyli', 'rozległe', 'wzgórze', 'wielkiego', 'rozdroża', 'rozstaju', 'dróg'],
        leftTitle: 'Przybycie na wzgórze u wielkiego rozdroża',
        leftImg: 'assets/lech_czech_rus_s1/rozdroze_decyzja.jpg',
        hybridOverlaySvg: OVERLAY_S1_CROSSROADS_HILL,
        vrimmelSpot: { x: 64, y: 50, radius: 15, label: 'Wzgórze u wielkiego rozdroża' }
    },
    {
        id: 'lcr_s1_10',
        scene: 0,
        icon: ICON_COMPASS,
        chipLabel: 'skąd otwierały się trzy odmienne szlaki ku horyzontowi',
        matchTokens: ['skąd', 'otwierały', 'trzy', 'odmienne', 'szlaki', 'drogi', 'kierunki', 'horyzontowi', 'horyzont', 'strony', 'świata'],
        leftTitle: 'Trzy odmienne szlaki ku horyzontowi',
        leftImg: 'assets/lech_czech_rus_s1/horyzont_drogi.jpg',
        hybridOverlaySvg: OVERLAY_S1_THREE_PATHS,
        vrimmelSpot: { x: 72, y: 38, radius: 15, label: 'Trzy szlaki ku horyzontowi' }
    },

    // --- SÆTNING 6 (Line 5) ---
    {
        id: 'lcr_s1_11',
        scene: 0,
        icon: ICON_PEOPLE,
        chipLabel: 'Zrozumieli wówczas, że jedna kraina nie pomieści wszystkich plemion',
        matchTokens: ['zrozumieli', 'wówczas', 'jedna', 'jedno', 'miejsce', 'pomieści', 'wszystkich', 'plemion', 'ludzi', 'zbyt', 'wiele'],
        leftTitle: 'Jedno miejsce nie pomieści wszystkich',
        leftImg: 'assets/lech_czech_rus_s1/rozdroze_decyzja.jpg',
        hybridOverlaySvg: OVERLAY_S1_ONE_PLACE_NOT_ENOUGH,
        vrimmelSpot: { x: 66, y: 60, radius: 15, label: 'Świadomość potrzeby rozdzielenia' }
    },
    {
        id: 'lcr_s1_12',
        scene: 0,
        icon: ICON_ROAD,
        chipLabel: 'i podjęli dojrzałą decyzję o rozdzieleniu swoich dróg',
        matchTokens: ['podjęli', 'dojrzałą', 'decyzję', 'postanowili', 'rozdzieleniu', 'rozdzielić', 'własnych', 'dróg', 'osobno', 'każdy'],
        leftTitle: 'Decyzja o rozdzieleniu dróg braci',
        leftImg: 'assets/lech_czech_rus_s1/rozdroze_decyzja.jpg',
        hybridOverlaySvg: OVERLAY_S1_DECISION_SPLIT,
        vrimmelSpot: { x: 70, y: 64, radius: 15, label: 'Decyzja o rozdzieleniu dróg' }
    },

    // --- SÆTNING 7 (Line 6) ---
    {
        id: 'lcr_s1_13',
        scene: 0,
        icon: ICON_COMPASS,
        chipLabel: 'Czech obrał kierunek na południe ku słonecznym dolinom',
        matchTokens: ['czech', 'obrał', 'wybrał', 'kierunek', 'południe', 'południowy', 'słonecznym', 'ciepłym', 'dolinom', 'gór'],
        leftTitle: 'Czech ruszył na południe',
        leftImg: 'assets/lech_czech_rus_s1/horyzont_drogi.jpg',
        hybridOverlaySvg: OVERLAY_S1_CZECH_SOUTH,
        vrimmelSpot: { x: 78, y: 58, radius: 15, label: 'Szlak Czecha na południe' }
    },
    {
        id: 'lcr_s1_14',
        scene: 0,
        icon: ICON_COMPASS,
        chipLabel: 'Rus natomiast poprowadził swój lud na rozległy wschód',
        matchTokens: ['rus', 'natomiast', 'poprowadził', 'skierował', 'rozległy', 'wschód', 'wschodni', 'niezmierzony', 'stepy', 'równiny'],
        leftTitle: 'Rus poprowadził lud na wschód',
        leftImg: 'assets/lech_czech_rus_s1/horyzont_drogi.jpg',
        hybridOverlaySvg: OVERLAY_S1_RUS_EAST,
        vrimmelSpot: { x: 86, y: 46, radius: 15, label: 'Szlak Rusa na wschód' }
    },

    // --- SÆTNING 8 (Line 7) ---
    {
        id: 'lcr_s1_15',
        scene: 0,
        icon: ICON_COMPASS,
        chipLabel: 'Lech skierował swoją drużynę na północ i zachód',
        matchTokens: ['lech', 'skierował', 'ruszył', 'drużynę', 'północ', 'zachód', 'północny', 'zachodni', 'swoim', 'ludem'],
        leftTitle: 'Lech ruszył na północ i zachód',
        leftImg: 'assets/lech_czech_rus_s1/trzej_bracia.jpg',
        hybridOverlaySvg: OVERLAY_S1_LECH_NORTHWEST,
        vrimmelSpot: { x: 60, y: 36, radius: 15, label: 'Szlak Lecha na północ i zachód' }
    },
    {
        id: 'lcr_s1_16',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'ku nieznanym, dziewiczym ziemiom pokrytym prastarą puszczą',
        matchTokens: ['nieznanym', 'dziewiczym', 'ziemiom', 'pokrytym', 'prastarą', 'puszczą', 'lasami', 'krainom', 'niezbadanym'],
        leftTitle: 'Ku nieznanym, dziewiczym ziemiom',
        leftImg: 'assets/lech_czech_rus_s1/puszcza_wedrowka.jpg',
        hybridOverlaySvg: OVERLAY_S1_UNKNOWN_FORESTS,
        vrimmelSpot: { x: 48, y: 30, radius: 15, label: 'Nieznane, dziewicze ziemie' }
    },

    // --- SÆTNING 9 (Line 8) ---
    {
        id: 'lcr_s1_17',
        scene: 0,
        icon: ICON_PEOPLE,
        chipLabel: 'Na leśnym rozstaju bracia uroczyście się pożegnali',
        matchTokens: ['leśnym', 'rozstaju', 'bracia', 'uroczyście', 'pożegnali', 'uścisnęli', 'rozstali', 'pożegnanie'],
        leftTitle: 'Uroczyste pożegnanie braci na rozstaju',
        leftImg: 'assets/lech_czech_rus_s1/rozdroze_decyzja.jpg',
        hybridOverlaySvg: OVERLAY_S1_FAREWELL_CROSSROADS,
        vrimmelSpot: { x: 74, y: 74, radius: 15, label: 'Pożegnanie braci na rozstaju' }
    },
    {
        id: 'lcr_s1_18',
        scene: 0,
        icon: ICON_BOOK,
        chipLabel: 'obiecując, że nigdy nie zapomną o wspólnym pochodzeniu',
        matchTokens: ['obiecując', 'przysięgając', 'nigdy', 'zapomną', 'pamiętać', 'wspólnym', 'pochodzeniu', 'korzeniach', 'rodowodzie', 'więzi'],
        leftTitle: 'Pamięć o wspólnym pochodzeniu',
        leftImg: 'assets/lech_czech_rus_s1/wozy_rodziny.jpg',
        hybridOverlaySvg: OVERLAY_S1_SHARED_MEMORY,
        vrimmelSpot: { x: 82, y: 72, radius: 15, label: 'Obietnica pamięci o korzeniach' }
    },

    // ========================================================================
    // DEL 2 (scene: 1) - 9 sætninger × 2 chunks = 18 noder (lcr_s2_1..lcr_s2_18)
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'lcr_s2_1',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'Po wielu dniach marszu przez nieprzebyte knieje Lech i jego lud',
        matchTokens: ['wielu', 'dniach', 'marszu', 'wędrówki', 'nieprzebyte', 'knieje', 'bory', 'puszczę', 'lech', 'lud', 'drużyna'],
        leftTitle: 'Marsz Lecha przez nieprzebyte knieje',
        leftImg: 'assets/lech_czech_rus_s2/rownina_jeziora.jpg',
        hybridOverlaySvg: OVERLAY_S2_THROUGH_WOODS,
        vrimmelSpot: { x: 18, y: 58, radius: 15, label: 'Wyjście z nieprzebytej puszczy' }
    },
    {
        id: 'lcr_s2_2',
        scene: 1,
        icon: ICON_SUN,
        chipLabel: 'wyszli wreszcie na rozległą, nasłonecznioną równinę',
        matchTokens: ['wyszli', 'wreszcie', 'dotarli', 'rozległą', 'szeroką', 'nasłonecznioną', 'otwartą', 'równinę', 'polanę', 'krainę'],
        leftTitle: 'Szeroka, nasłoneczniona równina',
        leftImg: 'assets/lech_czech_rus_s2/rownina_jeziora.jpg',
        hybridOverlaySvg: OVERLAY_S2_OPEN_PLAIN,
        vrimmelSpot: { x: 32, y: 64, radius: 16, label: 'Rozległa, nasłoneczniona równina' }
    },

    // --- SÆTNING 2 (Line 1) ---
    {
        id: 'lcr_s2_3',
        scene: 1,
        icon: ICON_WATER,
        chipLabel: 'Kraina zachwycała żyznymi łąkami i przejrzystymi jeziorami',
        matchTokens: ['kraina', 'zachwycała', 'żyznymi', 'łąkami', 'polami', 'przejrzystymi', 'czystymi', 'jeziorami', 'wodami', 'rzekami'],
        leftTitle: 'Żyzne łąki i czyste jeziora',
        leftImg: 'assets/lech_czech_rus_s2/rownina_jeziora.jpg',
        hybridOverlaySvg: OVERLAY_S2_LAKES_MEADOWS,
        vrimmelSpot: { x: 26, y: 74, radius: 15, label: 'Żyzne łąki i przejrzyste jeziora' }
    },
    {
        id: 'lcr_s2_4',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'pełnymi ryb, zwierzyny oraz bogactwa dziewiczej przyrody',
        matchTokens: ['pełnymi', 'ryb', 'zwierzyny', 'bogactwa', 'obfitości', 'dziewiczej', 'przyrody', 'lasów', 'natury', 'urodzaju'],
        leftTitle: 'Bogactwo wody, zwierzyny i przyrody',
        leftImg: 'assets/lech_czech_rus_s2/rownina_jeziora.jpg',
        hybridOverlaySvg: OVERLAY_S2_ABUNDANCE_NATURE,
        vrimmelSpot: { x: 38, y: 72, radius: 15, label: 'Bogactwo okolicznej przyrody' }
    },

    // --- SÆTNING 3 (Line 2) ---
    {
        id: 'lcr_s2_5',
        scene: 1,
        icon: ICON_SUN,
        chipLabel: 'U schyłku dnia wędrowcy zatrzymali się na łagodnym wzgórzu',
        matchTokens: ['schyłku', 'dnia', 'wieczorem', 'wędrowcy', 'zatrzymali', 'postój', 'łagodnym', 'wzgórzu', 'pagórku', 'obóz'],
        leftTitle: 'Postój na wzgórzu u schyłku dnia',
        leftImg: 'assets/lech_czech_rus_s2/zachod_slonca.jpg',
        hybridOverlaySvg: OVERLAY_S2_CAMP_ON_HILL,
        vrimmelSpot: { x: 46, y: 60, radius: 15, label: 'Postój drużyny na wzgórzu' }
    },
    {
        id: 'lcr_s2_6',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'by odpocząć w ciszy nadchodzącego wieczoru',
        matchTokens: ['odpocząć', 'odpoczynek', 'zmęczeni', 'ciszy', 'spokoju', 'nadchodzącego', 'wieczoru', 'zmierzchu', 'nocy'],
        leftTitle: 'Odpoczynek w ciszy wieczoru',
        leftImg: 'assets/lech_czech_rus_s2/zachod_slonca.jpg',
        hybridOverlaySvg: OVERLAY_S2_EVENING_REST,
        vrimmelSpot: { x: 52, y: 66, radius: 14, label: 'Cisza nadchodzącego wieczoru' }
    },

    // --- SÆTNING 4 (Line 3) ---
    {
        id: 'lcr_s2_7',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'Na szczycie wzgórza rósł potężny, wiekowy dąb',
        matchTokens: ['szczycie', 'wzgórza', 'rósł', 'stał', 'potężny', 'wiekowy', 'stary', 'wielki', 'dąb', 'drzewo'],
        leftTitle: 'Potężny, wiekowy dąb na wzgórzu',
        leftImg: 'assets/lech_czech_rus_s2/stary_dab.jpg',
        hybridOverlaySvg: OVERLAY_S2_MIGHTY_OAK,
        vrimmelSpot: { x: 58, y: 50, radius: 16, label: 'Potężny, wiekowy dąb' }
    },
    {
        id: 'lcr_s2_8',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'którego rozłożysta korona górowała nad całą okolicą',
        matchTokens: ['którego', 'rozłożysta', 'korona', 'gałęzie', 'konary', 'górowała', 'wznosiła', 'całą', 'okolicą', 'krajobrazem'],
        leftTitle: 'Rozłożysta korona górująca nad okolicą',
        leftImg: 'assets/lech_czech_rus_s2/stary_dab.jpg',
        hybridOverlaySvg: OVERLAY_S2_OAK_LANDMARK,
        vrimmelSpot: { x: 60, y: 38, radius: 15, label: 'Rozłożysta korona starego dębu' }
    },

    // --- SÆTNING 5 (Line 4) ---
    {
        id: 'lcr_s2_9',
        scene: 1,
        icon: ICON_NEST,
        chipLabel: 'Wysoko wśród konarów Lech dostrzegł wielkie ptasie gniazdo',
        matchTokens: ['wysoko', 'wśród', 'konarów', 'gałęzi', 'dostrzegł', 'zauważył', 'wielkie', 'ptasie', 'gniazdo', 'orle'],
        leftTitle: 'Wielkie ptasie gniazdo w konarach',
        leftImg: 'assets/lech_czech_rus_s2/gniazdo_znak.jpg',
        hybridOverlaySvg: OVERLAY_S2_NEST_IN_BRANCHES,
        vrimmelSpot: { x: 64, y: 34, radius: 15, label: 'Orle gniazdo w konarach dębu' }
    },
    {
        id: 'lcr_s2_10',
        scene: 1,
        icon: ICON_SHIELD,
        chipLabel: 'ukryte bezpiecznie w koronie starego drzewa',
        matchTokens: ['ukryte', 'bezpiecznie', 'schronienie', 'spokojnie', 'koronie', 'starego', 'drzewa', 'pisklęta', 'chronione'],
        leftTitle: 'Bezpieczne schronienie w koronie drzewa',
        leftImg: 'assets/lech_czech_rus_s2/stary_dab.jpg',
        hybridOverlaySvg: OVERLAY_S2_SAFE_CROWN,
        vrimmelSpot: { x: 62, y: 44, radius: 14, label: 'Bezpieczna korona drzewa' }
    },

    // --- SÆTNING 6 (Line 5) ---
    {
        id: 'lcr_s2_11',
        scene: 1,
        icon: ICON_BIRD,
        chipLabel: 'Nagle z gniazda wzbił się w powietrze majestatyczny biały orzeł',
        matchTokens: ['nagle', 'gniazda', 'wzbił', 'wzleciał', 'powietrze', 'majestatyczny', 'biały', 'orzeł', 'ptak', 'dostojny'],
        leftTitle: 'Biały orzeł wzbił się w niebo',
        leftImg: 'assets/lech_czech_rus_s2/bialy_orzel.jpg',
        hybridOverlaySvg: OVERLAY_S2_WHITE_EAGLE_RISES,
        vrimmelSpot: { x: 72, y: 28, radius: 16, label: 'Majestatyczny biały orzeł' }
    },
    {
        id: 'lcr_s2_12',
        scene: 1,
        icon: ICON_BIRD,
        chipLabel: 'rozpościerając szeroko skrzydła i krążąc nad wzgórzem',
        matchTokens: ['rozpościerając', 'szeroko', 'skrzydła', 'krążąc', 'szybował', 'wzgórzem', 'niebem', 'lot', 'płynął'],
        leftTitle: 'Szeroko rozpostarte skrzydła nad wzgórzem',
        leftImg: 'assets/lech_czech_rus_s2/bialy_orzel.jpg',
        hybridOverlaySvg: OVERLAY_S2_SOARING_WINGS,
        vrimmelSpot: { x: 76, y: 26, radius: 15, label: 'Rozpostarte skrzydła orła' }
    },

    // --- SÆTNING 7 (Line 6) ---
    {
        id: 'lcr_s2_13',
        scene: 1,
        icon: ICON_SUN,
        chipLabel: 'W tej samej chwili czerwona łuna zachodzącego słońca rozświetliła niebo',
        matchTokens: ['chwili', 'momencie', 'czerwona', 'purpurowa', 'łuna', 'zachodzącego', 'słońca', 'rozświetliła', 'zabarwiła', 'niebo', 'zachód'],
        leftTitle: 'Czerwona łuna zachodzącego słońca',
        leftImg: 'assets/lech_czech_rus_s2/zachod_slonca.jpg',
        hybridOverlaySvg: OVERLAY_S2_RED_SUNSET,
        vrimmelSpot: { x: 84, y: 34, radius: 16, label: 'Czerwony zachód słońca' }
    },
    {
        id: 'lcr_s2_14',
        scene: 1,
        icon: ICON_BIRD,
        chipLabel: 'a śnieżnobiała sylwetka orła zabłysła na tle płomiennego horyzontu',
        matchTokens: ['śnieżnobiała', 'biel', 'sylwetka', 'orła', 'zabłysła', 'tle', 'płomiennego', 'czerwonego', 'horyzontu', 'kontrast'],
        leftTitle: 'Biały orzeł na tle czerwonego nieba',
        leftImg: 'assets/lech_czech_rus_s2/bialy_orzel.jpg',
        hybridOverlaySvg: OVERLAY_S2_WHITE_ON_RED,
        vrimmelSpot: { x: 80, y: 30, radius: 15, label: 'Biały orzeł na czerwonym tle' }
    },

    // --- SÆTNING 8 (Line 7) ---
    {
        id: 'lcr_s2_15',
        scene: 1,
        icon: ICON_NEST,
        chipLabel: 'Lech odczytał to niezwykłe zjawisko jako pomyślny znak losu',
        matchTokens: ['odczytał', 'uznał', 'niezwykłe', 'zjawisko', 'widok', 'pomyślny', 'znak', 'wróżbę', 'losu', 'przeznaczenia'],
        leftTitle: 'Niezwykły widok jako pomyślny znak',
        leftImg: 'assets/lech_czech_rus_s2/gniazdo_znak.jpg',
        hybridOverlaySvg: OVERLAY_S2_GOOD_OMEN,
        vrimmelSpot: { x: 68, y: 48, radius: 15, label: 'Pomyślny znak losu dla Lecha' }
    },
    {
        id: 'lcr_s2_16',
        scene: 1,
        icon: ICON_SHIELD,
        chipLabel: 'symbol wolności, siły oraz bezpiecznej przyszłości swojego plemienia',
        matchTokens: ['symbol', 'wolności', 'siły', 'mocy', 'bezpiecznej', 'przyszłości', 'plemienia', 'narodu', 'nadziei'],
        leftTitle: 'Symbol wolności, siły i przyszłości',
        leftImg: 'assets/lech_czech_rus_s2/bialy_orzel.jpg',
        hybridOverlaySvg: OVERLAY_S2_FREEDOM_STRENGTH,
        vrimmelSpot: { x: 74, y: 44, radius: 15, label: 'Symbol wolności i siły' }
    },

    // --- SÆTNING 9 (Line 8) ---
    {
        id: 'lcr_s2_17',
        scene: 1,
        icon: ICON_COMPASS,
        chipLabel: 'Wódz ogłosił stanowczo, że w tym miejscu kończy się tułaczka',
        matchTokens: ['wódz', 'ogłosił', 'oznajmił', 'stanowczo', 'miejscu', 'kończy', 'kres', 'tułaczka', 'tułaczki', 'zostajemy'],
        leftTitle: 'W tym miejscu kończy się tułaczka',
        leftImg: 'assets/lech_czech_rus_s2/gniazdo_znak.jpg',
        hybridOverlaySvg: OVERLAY_S2_JOURNEY_ENDS_HERE,
        vrimmelSpot: { x: 54, y: 74, radius: 15, label: 'Koniec wędrówki i wybór miejsca' }
    },
    {
        id: 'lcr_s2_18',
        scene: 1,
        icon: ICON_CASTLE,
        chipLabel: 'i tu wzniosą gród oraz założą swoją stałą siedzibę',
        matchTokens: ['wzniosą', 'zbudujemy', 'zbudują', 'gród', 'osadę', 'założą', 'stałą', 'siedzibę', 'ojczyznę', 'dom'],
        leftTitle: 'Tu zbudujemy gród i stałą siedzibę',
        leftImg: 'assets/lech_czech_rus_s2/stary_dab.jpg',
        hybridOverlaySvg: OVERLAY_S2_BUILD_SETTLEMENT,
        vrimmelSpot: { x: 64, y: 72, radius: 15, label: 'Miejsce przyszłego grodu' }
    },

    // ========================================================================
    // DEL 3 (scene: 2) - 9 sætninger × 2 chunks = 18 noder (lcr_s3_1..lcr_s3_18)
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'lcr_s3_1',
        scene: 2,
        icon: ICON_CASTLE,
        chipLabel: 'Na wzgórzu otoczonym jeziorami wzniesiono warowny gród',
        matchTokens: ['wzgórzu', 'otoczonym', 'jeziorami', 'wzniesiono', 'zbudowano', 'powstał', 'warowny', 'gród', 'osada', 'wały'],
        leftTitle: 'Warowny gród na wzgórzu wśród jezior',
        leftImg: 'assets/lech_czech_rus_s3/grod_gniezno.jpg',
        hybridOverlaySvg: OVERLAY_S3_STRONGHOLD_GNIEZNO,
        vrimmelSpot: { x: 24, y: 54, radius: 16, label: 'Warowny gród Gniezno' }
    },
    {
        id: 'lcr_s3_2',
        scene: 2,
        icon: ICON_NEST,
        chipLabel: 'któremu na pamiątkę orlego gniazda nadano nazwę Gniezno',
        matchTokens: ['pamiątkę', 'orlego', 'gniazda', 'nadano', 'nazwano', 'nazwę', 'gniezno', 'gnieznem', 'pochodzi'],
        leftTitle: 'Nazwa Gniezno od orlego gniazda',
        leftImg: 'assets/lech_czech_rus_s3/grod_gniezno.jpg',
        hybridOverlaySvg: OVERLAY_S3_NAME_FROM_NEST,
        vrimmelSpot: { x: 28, y: 44, radius: 15, label: 'Nazwa Gniezno od orlego gniazda' }
    },

    // --- SÆTNING 2 (Line 1) ---
    {
        id: 'lcr_s3_3',
        scene: 2,
        icon: ICON_CASTLE,
        chipLabel: 'Pod sprawiedliwymi rządami Lecha rozkwitła pierwsza stolica',
        matchTokens: ['sprawiedliwymi', 'mądrymi', 'rządami', 'lecha', 'rozkwitła', 'pierwsza', 'stolica', 'państwa', 'polan'],
        leftTitle: 'Rozkwit pierwszej stolicy pod rządami Lecha',
        leftImg: 'assets/lech_czech_rus_s3/grod_gniezno.jpg',
        hybridOverlaySvg: OVERLAY_S3_FIRST_CAPITAL,
        vrimmelSpot: { x: 32, y: 62, radius: 15, label: 'Pierwsza stolica Lecha' }
    },
    {
        id: 'lcr_s3_4',
        scene: 2,
        icon: ICON_CASTLE,
        chipLabel: 'gdzie prężnie rozwijały się rzemiosło, handel i osadnictwo',
        matchTokens: ['prężnie', 'rozwijały', 'rozwój', 'rzemiosło', 'handel', 'osadnictwo', 'rolnictwo', 'kupcy', 'dobrobyt'],
        leftTitle: 'Rozwój rzemiosła, handlu i osadnictwa',
        leftImg: 'assets/lech_czech_rus_s3/grod_gniezno.jpg',
        hybridOverlaySvg: OVERLAY_S3_TRADE_GROWTH,
        vrimmelSpot: { x: 36, y: 70, radius: 15, label: 'Rzemiosło, handel i dobrobyt' }
    },

    // --- SÆTNING 3 (Line 2) ---
    {
        id: 'lcr_s3_5',
        scene: 2,
        icon: ICON_SHIELD,
        chipLabel: 'Biały orzeł na czerwonym tle stał się zaszczytnym godłem państwa',
        matchTokens: ['biały', 'orzeł', 'czerwonym', 'tle', 'stał', 'zaszczytnym', 'godłem', 'herbem', 'państwa', 'znakiem'],
        leftTitle: 'Biały orzeł na czerwonym tle jako godło',
        leftImg: 'assets/lech_czech_rus_s3/godlo_orzel.jpg',
        hybridOverlaySvg: OVERLAY_S3_EMBLEM_EAGLE,
        vrimmelSpot: { x: 48, y: 40, radius: 16, label: 'Godło z białym orłem' }
    },
    {
        id: 'lcr_s3_6',
        scene: 2,
        icon: ICON_SHIELD,
        chipLabel: 'a barwy bieli i czerwieni utrwalono na sztandarach oraz tarczach',
        matchTokens: ['barwy', 'bieli', 'czerwieni', 'utrwalono', 'sztandarach', 'chorągwiach', 'tarczach', 'fladze', 'kolory'],
        leftTitle: 'Barwy bieli i czerwieni na sztandarach',
        leftImg: 'assets/lech_czech_rus_s3/godlo_orzel.jpg',
        hybridOverlaySvg: OVERLAY_S3_WHITE_RED_BANNERS,
        vrimmelSpot: { x: 52, y: 50, radius: 15, label: 'Biało-czerwone sztandary i tarcze' }
    },

    // --- SÆTNING 4 (Line 3) ---
    {
        id: 'lcr_s3_7',
        scene: 2,
        icon: ICON_COMPASS,
        chipLabel: 'Tymczasem na południu Czech założył swój kraj w żyznej kotlinie',
        matchTokens: ['tymczasem', 'południu', 'czech', 'założył', 'kraj', 'czechy', 'żyznej', 'kotlinie', 'dolinie', 'osiadł'],
        leftTitle: 'Czech założył swój kraj na południu',
        leftImg: 'assets/lech_czech_rus_s3/czech_poludnie.jpg',
        hybridOverlaySvg: OVERLAY_S3_CZECH_SOUTH_VALLEY,
        vrimmelSpot: { x: 64, y: 66, radius: 15, label: 'Kraina Czecha na południu' }
    },
    {
        id: 'lcr_s3_8',
        scene: 2,
        icon: ICON_WATER,
        chipLabel: 'gdzie jego lud rozwinął osady u stóp gór i nad rzekami',
        matchTokens: ['jego', 'lud', 'rozwinął', 'osady', 'stóp', 'gór', 'wzgórz', 'rzekami', 'wełtawą', 'królestwo'],
        leftTitle: 'Osady u stóp gór i nad rzekami',
        leftImg: 'assets/lech_czech_rus_s3/czech_poludnie.jpg',
        hybridOverlaySvg: OVERLAY_S3_CZECH_RIVERS_HILLS,
        vrimmelSpot: { x: 68, y: 74, radius: 15, label: 'Czeskie osady wśród gór i rzek' }
    },

    // --- SÆTNING 5 (Line 4) ---
    {
        id: 'lcr_s3_9',
        scene: 2,
        icon: ICON_COMPASS,
        chipLabel: 'Na dalekim wschodzie Rus utworzył rozległe, potężne ziemie',
        matchTokens: ['dalekim', 'wschodzie', 'rus', 'utworzył', 'stworzył', 'rozległe', 'potężne', 'ziemie', 'ruś', 'władztwo'],
        leftTitle: 'Rus utworzył rozległe ziemie na wschodzie',
        leftImg: 'assets/lech_czech_rus_s3/rus_wschod.jpg',
        hybridOverlaySvg: OVERLAY_S3_RUS_EAST_LANDS,
        vrimmelSpot: { x: 82, y: 44, radius: 15, label: 'Ziemie Rusa na wschodzie' }
    },
    {
        id: 'lcr_s3_10',
        scene: 2,
        icon: ICON_WATER,
        chipLabel: 'budując grody nad szerokimi rzekami i bezkresnymi stepami',
        matchTokens: ['budując', 'grody', 'miasta', 'szerokimi', 'rzekami', 'bezkresnymi', 'stepami', 'równinami', 'wschodnie'],
        leftTitle: 'Grody nad szerokimi rzekami i stepami',
        leftImg: 'assets/lech_czech_rus_s3/rus_wschod.jpg',
        hybridOverlaySvg: OVERLAY_S3_RUS_STEPPES_RIVERS,
        vrimmelSpot: { x: 86, y: 54, radius: 15, label: 'Wschodnie grody nad rzekami' }
    },

    // --- SÆTNING 6 (Line 5) ---
    {
        id: 'lcr_s3_11',
        scene: 2,
        icon: ICON_PEOPLE,
        chipLabel: 'Z trzech braterskich plemion wyrosły trzy wielkie narody',
        matchTokens: ['trzech', 'braterskich', 'plemion', 'wyrosły', 'powstały', 'trzy', 'wielkie', 'narody', 'państwa', 'słowiańskie'],
        leftTitle: 'Trzy wielkie narody z trzech plemion',
        leftImg: 'assets/lech_czech_rus_s3/wspolne_korzenie.jpg',
        hybridOverlaySvg: OVERLAY_S3_THREE_NATIONS,
        vrimmelSpot: { x: 74, y: 36, radius: 16, label: 'Trzy słowiańskie narody' }
    },
    {
        id: 'lcr_s3_12',
        scene: 2,
        icon: ICON_BOOK,
        chipLabel: 'których odrębne dzieje łączy pokrewna mowa i dziedzictwo',
        matchTokens: ['odrębne', 'dzieje', 'historia', 'łączy', 'pokrewna', 'mowa', 'język', 'dziedzictwo', 'kultura', 'bliskość'],
        leftTitle: 'Pokrewna mowa i słowiańskie dziedzictwo',
        leftImg: 'assets/lech_czech_rus_s3/wspolne_korzenie.jpg',
        hybridOverlaySvg: OVERLAY_S3_SLAVIC_KINSHIP,
        vrimmelSpot: { x: 76, y: 48, radius: 15, label: 'Pokrewna mowa i dziedzictwo' }
    },

    // --- SÆTNING 7 (Line 6) ---
    {
        id: 'lcr_s3_13',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'Pamięć o wspólnym źródle przekazywano z pokolenia na pokolenie',
        matchTokens: ['pamięć', 'wspólnym', 'źródle', 'początku', 'przekazywano', 'pokolenia', 'pokolenie', 'wieki', 'przetrwała'],
        leftTitle: 'Pamięć przekazywana przez pokolenia',
        leftImg: 'assets/lech_czech_rus_s3/wspolne_korzenie.jpg',
        hybridOverlaySvg: OVERLAY_S3_GENERATIONS_MEMORY,
        vrimmelSpot: { x: 58, y: 74, radius: 15, label: 'Pamięć z pokolenia na pokolenie' }
    },
    {
        id: 'lcr_s3_14',
        scene: 2,
        icon: ICON_BOOK,
        chipLabel: 'w kronikach i podaniach utrwalających słowiańską tożsamość',
        matchTokens: ['kronikach', 'podaniach', 'legendach', 'utrwalających', 'zapisano', 'słowiańską', 'tożsamość', 'korzenie'],
        leftTitle: 'Kroniki i podania o słowiańskiej tożsamości',
        leftImg: 'assets/lech_czech_rus_s3/wspolne_korzenie.jpg',
        hybridOverlaySvg: OVERLAY_S3_CHRONICLES_IDENTITY,
        vrimmelSpot: { x: 62, y: 80, radius: 14, label: 'Kroniki i podania historyczne' }
    },

    // --- SÆTNING 8 (Line 7) ---
    {
        id: 'lcr_s3_15',
        scene: 2,
        icon: ICON_SHIELD,
        chipLabel: 'Biały orzeł po dziś dzień pozostaje najważniejszym symbolem Polski',
        matchTokens: ['biały', 'orzeł', 'dziś', 'dzień', 'współcześnie', 'pozostaje', 'najważniejszym', 'symbolem', 'polski', 'godłem'],
        leftTitle: 'Biały orzeł symbolem Polski do dziś',
        leftImg: 'assets/lech_czech_rus_s3/godlo_orzel.jpg',
        hybridOverlaySvg: OVERLAY_S3_EAGLE_TODAY,
        vrimmelSpot: { x: 48, y: 28, radius: 16, label: 'Biały orzeł do dziś symbolem Polski' }
    },
    {
        id: 'lcr_s3_16',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'będąc wyrazem ciągłości historii, godności i narodowej tradycji',
        matchTokens: ['wyrazem', 'ciągłości', 'historii', 'dziejów', 'godności', 'dumy', 'narodowej', 'tradycji', 'niepodległości'],
        leftTitle: 'Ciągłość historii, godności i tradycji',
        leftImg: 'assets/lech_czech_rus_s3/godlo_orzel.jpg',
        hybridOverlaySvg: OVERLAY_S3_HISTORY_TRADITION,
        vrimmelSpot: { x: 44, y: 34, radius: 14, label: 'Ciągłość historii i tradycji' }
    },

    // --- SÆTNING 9 (Line 8) ---
    {
        id: 'lcr_s3_17',
        scene: 2,
        icon: ICON_BOOK,
        chipLabel: 'Opowieść o Lechu, Czechu i Rusie stanowi fundament kulturowej pamięci',
        matchTokens: ['opowieść', 'legenda', 'lechu', 'czechu', 'rusie', 'stanowi', 'fundament', 'kulturowej', 'pamięci', 'wspólnej'],
        leftTitle: 'Fundament kulturowej pamięci o braciach',
        leftImg: 'assets/lech_czech_rus_s3/wspolne_korzenie.jpg',
        hybridOverlaySvg: OVERLAY_S3_CULTURAL_FOUNDATION,
        vrimmelSpot: { x: 80, y: 74, radius: 15, label: 'Fundament kulturowej pamięci' }
    },
    {
        id: 'lcr_s3_18',
        scene: 2,
        icon: ICON_CASTLE,
        chipLabel: 'niosąc ponadczasowe przesłanie o wspólnocie, wyborze drogi i domu',
        matchTokens: ['niosąc', 'ponadczasowe', 'przesłanie', 'wspólnocie', 'braterstwie', 'wyborze', 'drogi', 'domu', 'ojczyźnie'],
        leftTitle: 'Przesłanie o wspólnocie, drodze i domu',
        leftImg: 'assets/lech_czech_rus_s3/grod_gniezno.jpg',
        hybridOverlaySvg: OVERLAY_S3_TIMELESS_MESSAGE,
        vrimmelSpot: { x: 22, y: 68, radius: 15, label: 'Wspólnota, wybór drogi i dom' }
    }
];

const LINE_NODE_PAIRS = {
    0: [
        ['lcr_s1_1', 'lcr_s1_2'],
        ['lcr_s1_3', 'lcr_s1_4'],
        ['lcr_s1_5', 'lcr_s1_6'],
        ['lcr_s1_7', 'lcr_s1_8'],
        ['lcr_s1_9', 'lcr_s1_10'],
        ['lcr_s1_11', 'lcr_s1_12'],
        ['lcr_s1_13', 'lcr_s1_14'],
        ['lcr_s1_15', 'lcr_s1_16'],
        ['lcr_s1_17', 'lcr_s1_18']
    ],
    1: [
        ['lcr_s2_1', 'lcr_s2_2'],
        ['lcr_s2_3', 'lcr_s2_4'],
        ['lcr_s2_5', 'lcr_s2_6'],
        ['lcr_s2_7', 'lcr_s2_8'],
        ['lcr_s2_9', 'lcr_s2_10'],
        ['lcr_s2_11', 'lcr_s2_12'],
        ['lcr_s2_13', 'lcr_s2_14'],
        ['lcr_s2_15', 'lcr_s2_16'],
        ['lcr_s2_17', 'lcr_s2_18']
    ],
    2: [
        ['lcr_s3_1', 'lcr_s3_2'],
        ['lcr_s3_3', 'lcr_s3_4'],
        ['lcr_s3_5', 'lcr_s3_6'],
        ['lcr_s3_7', 'lcr_s3_8'],
        ['lcr_s3_9', 'lcr_s3_10'],
        ['lcr_s3_11', 'lcr_s3_12'],
        ['lcr_s3_13', 'lcr_s3_14'],
        ['lcr_s3_15', 'lcr_s3_16'],
        ['lcr_s3_17', 'lcr_s3_18']
    ]
};

const LINE_SECOND_CHUNK_STEMS = {
    0: [
        ['trzej', 'brac', 'lech', 'czech', 'rus', 'plemi', 'ród', 'rod', 'lud', 'żyl', 'mieszk'],
        ['wyrusz', 'poszukiw', 'szuka', 'żyzn', 'now', 'ziemi', 'bezpiecz', 'siedzib', 'osad', 'dom'],
        ['wodz', 'ciągn', 'woz', 'dobyt', 'rodzin', 'stad', 'tabor', 'kobiet', 'dziec', 'podąż'],
        ['naradz', 'narad', 'wieczor', 'ognisk', 'kierunk', 'marsz', 'plan', 'rozmaw', 'dalsz'],
        ['skąd', 'otwier', 'trzy', 'odmien', 'szlak', 'drog', 'kierun', 'horyzont', 'stron', 'świat'],
        ['podję', 'dojrzał', 'decyz', 'postanow', 'rozdziel', 'własn', 'osobn', 'każd', 'dróg'],
        ['rus', 'natomiast', 'poprowadz', 'skierow', 'rozleg', 'wschód', 'wschod', 'step', 'niezmierz'],
        ['nieznan', 'dziewicz', 'ziemi', 'pokryt', 'prastar', 'puszcz', 'las', 'krain', 'niezbad'],
        ['obiec', 'przysięg', 'nigd', 'zapomn', 'pamięt', 'wspóln', 'pochodz', 'korzen', 'rodowod', 'więz']
    ],
    1: [
        ['wysz', 'wreszc', 'dotar', 'rozleg', 'szerok', 'nasłonecz', 'otwart', 'równin', 'polan', 'krain'],
        ['pełn', 'ryb', 'zwierz', 'bogactw', 'obfitoś', 'dziewicz', 'przyrod', 'las', 'natur', 'urodzaj'],
        ['odpocz', 'zmęcz', 'cisz', 'spokoj', 'nadchodz', 'wieczor', 'zmierzch', 'noc'],
        ['któr', 'rozłoż', 'koron', 'gałęz', 'konar', 'górow', 'wznosi', 'okolic', 'krajobraz'],
        ['ukryt', 'bezpiecz', 'schron', 'spokoj', 'koron', 'star', 'drzew', 'piskl', 'chroni'],
        ['rozpośc', 'rozpostar', 'szerok', 'skrzyd', 'krąż', 'szybow', 'wzgórz', 'nieb', 'lot', 'płyn'],
        ['śnieżnobiał', 'biel', 'sylwet', 'orł', 'zabłys', 'tle', 'płomien', 'czerwon', 'horyzont', 'kontrast'],
        ['symbol', 'wolnoś', 'sił', 'moc', 'bezpiecz', 'przyszł', 'plemi', 'narod', 'nadzie'],
        ['wznios', 'zbuduj', 'gród', 'grod', 'osad', 'założ', 'stał', 'siedzib', 'ojczyz', 'dom']
    ],
    2: [
        ['pamiątk', 'orleg', 'gniazd', 'nadan', 'nazwan', 'nazw', 'gniezn', 'pochodz'],
        ['prężn', 'rozwij', 'rozwój', 'rzemios', 'handl', 'osadnictw', 'rolnictw', 'kupc', 'dobrobyt'],
        ['barw', 'biel', 'czerwie', 'utrwal', 'sztandar', 'chorągw', 'tarcz', 'flag', 'kolor'],
        ['lud', 'rozwin', 'osad', 'stóp', 'gór', 'wzgórz', 'rzek', 'wełtaw', 'królestw'],
        ['buduj', 'grod', 'miast', 'szerok', 'rzek', 'bezkres', 'step', 'równin', 'wschod'],
        ['odręb', 'dziej', 'histori', 'łącz', 'pokrew', 'mow', 'język', 'dziedzictw', 'kultur', 'bliskoś'],
        ['kronik', 'podan', 'legend', 'utrwal', 'zapisan', 'słowiań', 'tożsamoś', 'korzen'],
        ['wyraz', 'ciągłoś', 'histori', 'dziej', 'godnoś', 'dum', 'narodow', 'tradyc', 'niepodleg'],
        ['nios', 'ponadczas', 'przesłan', 'wspólno', 'braterst', 'wybor', 'drog', 'dom', 'ojczyz']
    ]
};

function matchesAnyStem(word, stems) {
    if (!Array.isArray(stems)) return false;
    return stems.some(stem => word === stem || (stem.length >= 3 && word.startsWith(stem)));
}

export function findLechCzechRusVisualNode(sectionIndex, token, lineIndex = -1) {
    if (!token || !token.text) return null;
    const raw = token.text.toLowerCase().replace(/[»«.,!?;:\-–()"„”]/g, '').trim();
    if (!raw) return null;

    const pool = LECH_CZECH_RUS_VISUAL_NODES.filter(n => n.scene === sectionIndex);
    if (pool.length === 0) return null;
    const byId = (id) => pool.find(n => n.id === id) || null;

    // 1) Præcis sætning-for-sætning mapping + B2–C1-robust stamme-match og garanteret linje-fallback
    const pair = LINE_NODE_PAIRS[sectionIndex]?.[lineIndex];
    if (pair) {
        const [firstId, secondId] = pair;
        const firstNode = byId(firstId);
        const secondNode = byId(secondId);

        // Eksakt token-match i anden eller første chunk
        if (secondNode && Array.isArray(secondNode.matchTokens) && secondNode.matchTokens.includes(raw)) {
            return secondNode;
        }
        if (firstNode && Array.isArray(firstNode.matchTokens) && firstNode.matchTokens.includes(raw)) {
            return firstNode;
        }

        // B2–C1-robust ordstamme-match for anden chunk af linjen
        const secondStems = LINE_SECOND_CHUNK_STEMS[sectionIndex]?.[lineIndex];
        if (secondNode && matchesAnyStem(raw, secondStems)) {
            return secondNode;
        }

        // Garanteret fallback til linjens første chunk så 100 % af klikbare ord i B2–C1-sætninger rammer en gyldig node
        if (firstNode) return firstNode;
    }

    // 2) Generel fallback uden lineIndex (matchTokens + stamme-match + scene-fallback)
    return (
        pool.find(n => Array.isArray(n.matchTokens) && n.matchTokens.includes(raw)) ||
        pool.find(n => Array.isArray(n.matchTokens) && n.matchTokens.some(t => t.length >= 4 && raw.startsWith(t.slice(0, 4)))) ||
        pool[0] ||
        null
    );
}
