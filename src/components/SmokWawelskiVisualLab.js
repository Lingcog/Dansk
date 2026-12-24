/**
 * SmokWawelskiVisualLab.js
 *
 * Visuelle forklaringskort (eventyr-illustration + polsk-mærket SVG-diagram-overlay (@andersen 6 principper)) til
 * "Smok Wawelski" (Del 1, Del 2 og Del 3) - 100 % polsk i selve forklaringsboksen, ingen oversættelse.
 * 2–3 fokuserede hybrid-chunks pr. sætning med vrimlebillede-hotspots og korte polske mærkater direkte på billederne.
 */

const ICON_CASTLE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V9l2-2V4h3v3h4V4h3v3l2 2v12"/><path d="M10 21v-5a2 2 0 0 1 4 0v5"/></svg>`;
const ICON_CROWN = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 18h20L19 7l-5 4-2-6-2 6-5-4-3 11Z"/></svg>`;
const ICON_FLAME = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 1 1-10 0c0-2 1-4 2-6 0 2 1 3 2 3-1-3 0-6 1-8Z"/></svg>`;
const ICON_SOUND = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>`;
const ICON_HOME = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>`;
const ICON_CLOCK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 8.5 14"/></svg>`;
const ICON_WAVE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></svg>`;
const ICON_SHIELD = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
const ICON_SPARK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4"/><path d="M12 18v4"/><path d="M4.93 4.93l2.83 2.83"/><path d="M16.24 16.24l2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="M4.93 19.07l2.83-2.83"/><path d="M16.24 7.76l2.83-2.83"/></svg>`;
const ICON_SEW = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18"/><path d="M6 8l2 8"/><path d="M11 8l2 8"/><path d="M16 8l2 8"/></svg>`;
const ICON_DROP = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.7 6.3 10.6a7 7 0 1 0 11.4 0L12 2.7Z"/></svg>`;
const ICON_MUSIC = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`;

// ============================================================================
// @andersen INTEGREREDE 1:1-DIAGRAMMER - DEL 1, DEL 2 & DEL 3 (100 % polsk)
// - Hvert nøgleord sidder 1:1 direkte på sit eget grafiske element (ingen separat tekstboks)
// - Kun pil ved ægte bevægelse; datid altid ← (← teraz), fremtid altid →
// - Stort rødt kryds (✕) hen over billedet ved negation
// ============================================================================

// DEL 1 - 19 integrerede 1:1-diagrammer (Grantræet-metoden: hvert ord direkte på sit grafiske element, ingen separat tekstboks)
const OVERLAY_PAST_LEFT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 16 130 V 117 L 26 109 L 36 117 V 130 Z" fill="rgba(126,196,206,0.18)" stroke="#7ec4ce" stroke-width="1.6"/>
    <path d="M 40 130 V 114 L 52 106 L 64 114 V 130 Z" fill="rgba(126,196,206,0.22)" stroke="#7ec4ce" stroke-width="1.6"/>
    <path d="M 68 130 V 118 L 78 111 L 88 118 V 130 Z" fill="rgba(126,196,206,0.18)" stroke="#7ec4ce" stroke-width="1.6"/>
    <text x="52" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">spokojne miasto</text>
    <text x="148" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">dawno temu</text>
    <text x="216" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="9" font-weight="800">teraz</text>
    <line x1="216" y1="118" x2="216" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 2"/>
    <line x1="210" y1="129" x2="128" y2="129" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="132,124 120,129 132,134" fill="#fde047"/>
    <circle cx="115" cy="129" r="5" fill="#fde047" stroke="#0b1326" stroke-width="1.4"/>
</svg>`;

const OVERLAY_WIDE_RIVER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="120" y="109" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">szeroka</text>
    <line x1="34" y1="116" x2="206" y2="116" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="36,112 25,116 36,120" fill="#fde047"/>
    <polygon points="204,112 215,116 204,120" fill="#fde047"/>
    <path d="M 18 128 Q 36 122 54 128 T 90 128 T 126 128 T 162 128 T 198 128 T 224 128" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 18 135 Q 36 129 54 135 T 90 135 T 126 135 T 162 135 T 198 135 T 224 135" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>
    <text x="120" y="147" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">rzeka Wisła</text>
</svg>`;

const OVERLAY_ABOVE_HILL = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="36" y="128" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">wysoki</text>
    <line x1="72" y1="106" x2="72" y2="132" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
    <polygon points="68.5,109 72,101 75.5,109" fill="#fde047"/>
    <polygon points="68.5,129 72,137 75.5,129" fill="#fde047"/>
    <path d="M 96 130 L 96 104 L 103 104 L 103 109 L 111 109 L 111 104 L 121 104 L 121 109 L 129 109 L 129 104 L 136 104 L 136 130 Z" fill="rgba(250, 204, 21, 0.22)" stroke="#fde047" stroke-width="1.8" stroke-linejoin="round"/>
    <text x="176" y="120" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="10.8" font-weight="800">zamek</text>
    <path d="M 76 148 Q 148 122 224 148" fill="rgba(74, 222, 128, 0.18)" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
    <text x="150" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">na wzgórzu</text>
</svg>`;

const OVERLAY_LIVE_IN_CASTLE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 16 134 V 104 H 26 V 109 H 36 V 104 H 66 V 109 H 76 V 104 H 86 V 134 Z" fill="rgba(126,196,206,0.16)" stroke="#7ec4ce" stroke-width="1.8" stroke-linejoin="round"/>
    <polygon points="36,126 39,115 46,121 51,113 56,121 63,115 66,126" fill="#fde047"/>
    <text x="51" y="145" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800">król Krak · w zamku</text>
    <text x="152" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">mieszkał</text>
    <text x="216" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="9" font-weight="800">teraz</text>
    <line x1="216" y1="118" x2="216" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 2"/>
    <line x1="210" y1="129" x2="128" y2="129" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="132,124 120,129 132,134" fill="#fde047"/>
    <circle cx="115" cy="129" r="5" fill="#fde047" stroke="#0b1326" stroke-width="1.4"/>
</svg>`;

const OVERLAY_PEACE_LINK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="64" cy="116" r="12" fill="rgba(126,196,206,0.16)" stroke="#7ec4ce" stroke-width="2"/>
    <circle cx="60" cy="113" r="1.5" fill="#e2e8f0"/>
    <circle cx="68" cy="113" r="1.5" fill="#e2e8f0"/>
    <path d="M 59 119 Q 64 124 69 119" fill="none" stroke="#86efac" stroke-width="2" stroke-linecap="round"/>
    <text x="64" y="143" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800">spokojnie</text>
    <text x="120" y="122" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="12" font-weight="800">+</text>
    <path d="M 176 103 L 189 108 L 189 117 C 189 123 182.5 127 176 130 C 169.5 127 163 123 163 117 L 163 108 Z" fill="rgba(74,222,128,0.20)" stroke="#4ade80" stroke-width="2"/>
    <polyline points="170,116 174.5,120.5 182.5,112" fill="none" stroke="#86efac" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="176" y="143" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800">bezpiecznie</text>
</svg>`;

const OVERLAY_NEAR_DARK_CAVE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 12 117 Q 24 111 36 117 T 60 117" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 12 125 Q 24 119 36 125 T 60 125" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>
    <text x="36" y="143" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">rzeki</text>
    <text x="98" y="114" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">blisko</text>
    <line x1="74" y1="123" x2="122" y2="123" stroke="#fde047" stroke-width="2.2"/>
    <polygon points="76,119 68,123 76,127" fill="#fde047"/>
    <polygon points="120,119 128,123 120,127" fill="#fde047"/>
    <path d="M 148 131 C 150 103 206 103 208 131 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.2"/>
    <path d="M 162 131 C 164 113 192 113 194 131 Z" fill="#020408"/>
    <text x="178" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">ciemna jaskinia</text>
</svg>`;

const OVERLAY_DRAGON_INTO_CAVE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 16 121 Q 28 107 40 118 Q 52 107 64 121" fill="none" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
    <text x="42" y="143" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">zielony smok</text>
    <text x="116" y="110" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">przyleciał</text>
    <path d="M 70 119 Q 116 106 154 124" fill="none" stroke="#4ade80" stroke-width="2.6" stroke-dasharray="4 3"/>
    <polygon points="150,118 162,127 148,128" fill="#4ade80"/>
    <path d="M 164 132 C 166 106 216 106 218 132 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.2"/>
    <text x="191" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="10" font-weight="800">tam (jaskinia)</text>
</svg>`.replace("tam (jaskinia)", "tam");

const OVERLAY_DRAGON_PARTS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 14 122 Q 28 108 42 122 Q 54 130 64 116" fill="none" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
    <text x="39" y="143" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">długi ogon</text>
    <polyline points="92,113 99,126 106,113 113,126 120,113 127,126 134,113" fill="none" stroke="#f8fafc" stroke-width="2.4" stroke-linejoin="round"/>
    <text x="113" y="143" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">ostre zęby</text>
    <path d="M 164 125 Q 178 106 192 121 Q 206 106 220 125" fill="none" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <text x="192" y="143" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">skrzydła</text>
</svg>`;

const OVERLAY_MOST_SCARY_FIRE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <rect x="24" y="122" width="16" height="10" rx="2" fill="#64748b"/>
    <rect x="46" y="114" width="16" height="18" rx="2" fill="#f59e0b"/>
    <rect x="68" y="103" width="18" height="29" rx="2" fill="#ef4444" stroke="#fde047" stroke-width="1.8"/>
    <text x="56" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800">najbardziej</text>
    <text x="116" y="122" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="13" font-weight="800">=</text>
    <path d="M 178 101 C 185 109 190 113 190 120 A 12 12 0 1 1 166 120 C 166 114 171 110 178 101 Z" fill="#fb923c" stroke="#fde047" stroke-width="1.8"/>
    <text x="178" y="145" text-anchor="middle" fill="#ffedd5" font-family="system-ui,sans-serif" font-size="10" font-weight="800">gorący ogień</text>
</svg>`;

const OVERLAY_DAILY_OUT_CAVE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="22" cy="119" r="5" fill="#fde047"/>
    <circle cx="42" cy="119" r="5" fill="#fde047"/>
    <circle cx="62" cy="119" r="5" fill="#fde047"/>
    <text x="42" y="143" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800">codziennie</text>
    <path d="M 90 131 C 92 105 134 105 136 131 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2"/>
    <text x="113" y="143" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800">z jaskini</text>
    <text x="184" y="112" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">wychodził</text>
    <line x1="126" y1="122" x2="212" y2="122" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
    <polygon points="208,116 221,122 208,128" fill="#4ade80"/>
</svg>`;

const OVERLAY_LOUD_ROAR_CITY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="26" cy="118" r="6" fill="#fb923c"/>
    <path d="M 42 110 A 12 12 0 0 1 42 126" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 56 105 A 18 18 0 0 1 56 131" fill="none" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 72 101 A 24 24 0 0 1 72 135" fill="none" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <text x="56" y="146" text-anchor="middle" fill="#fed7aa" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">ryczał głośno</text>
    <path d="M 134 130 V 117 L 146 108 L 158 117 V 130 Z" fill="rgba(203,213,225,0.14)" stroke="#cbd5e1" stroke-width="1.8"/>
    <path d="M 164 130 V 114 L 176 105 L 188 114 V 130 Z" fill="rgba(203,213,225,0.18)" stroke="#cbd5e1" stroke-width="1.8"/>
    <path d="M 194 130 V 117 L 206 108 L 218 117 V 130 Z" fill="rgba(203,213,225,0.14)" stroke="#cbd5e1" stroke-width="1.8"/>
    <text x="176" y="146" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">nad miastem</text>
</svg>`;

const OVERLAY_HUNGRY_SHEEP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 24 118 C 24 110 38 110 42 118 C 46 126 60 126 60 118 C 60 110 46 110 42 118 C 38 126 24 126 24 118 Z" fill="none" stroke="#fde047" stroke-width="2.4"/>
    <text x="44" y="143" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.4" font-weight="800">zawsze głodny</text>
    <text x="104" y="112" text-anchor="middle" fill="#fb923c" font-family="system-ui,sans-serif" font-size="9.4" font-weight="800">zjadał</text>
    <line x1="82" y1="121" x2="122" y2="121" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="119,116 130,121 119,126" fill="#fb923c"/>
    <line x1="142" y1="130" x2="222" y2="130" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="164" cy="120" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
    <circle cx="198" cy="120" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
    <text x="182" y="144" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">białe owce</text>
</svg>`;

const OVERLAY_SCARED_CHILDREN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="52" cy="116" r="12" fill="rgba(239,68,68,0.24)" stroke="#ef4444" stroke-width="2.2"/>
    <line x1="52" y1="109" x2="52" y2="118" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="52" cy="123" r="1.6" fill="#fde047"/>
    <text x="52" y="144" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="10" font-weight="800">straszył</text>
    <line x1="74" y1="118" x2="112" y2="118" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="109,113 120,118 109,123" fill="#ef4444"/>
    <circle cx="144" cy="112" r="4.5" fill="#e2e8f0"/><path d="M 136 128 Q 144 119 152 128" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <circle cx="174" cy="112" r="4.5" fill="#e2e8f0"/><path d="M 166 128 Q 174 119 182 128" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <circle cx="204" cy="112" r="4.5" fill="#e2e8f0"/><path d="M 196 128 Q 204 119 212 128" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <text x="174" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">wszystkie dzieci</text>
</svg>`;

const OVERLAY_HEAR_ROAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 38 109 A 12 12 0 0 1 38 127" fill="none" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 54 104 A 19 19 0 0 1 54 132" fill="none" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <text x="48" y="145" text-anchor="middle" fill="#fed7aa" font-family="system-ui,sans-serif" font-size="10" font-weight="800">ryk smoka</text>
    <line x1="84" y1="118" x2="132" y2="118" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="129,113 140,118 129,123" fill="#fde047"/>
    <path d="M 176 105 C 188 105 194 114 191 123 C 188 130 181 132 176 128" fill="none" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="179" cy="118" r="2.8" fill="#7ec4ce"/>
    <text x="182" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">słyszeli</text>
</svg>`;

const OVERLAY_FAST_INSIDE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.90)"/>
    <text x="46" y="110" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800">szybko biegli</text>
    <line x1="12" y1="121" x2="26" y2="121" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
    <line x1="14" y1="129" x2="72" y2="129" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="69,124 79,129 69,134" fill="#fde047"/>
    <path d="M 88 132 V 114 L 106 103 L 124 114 V 132 Z" fill="rgba(253,224,71,0.14)" stroke="#cbd5e1" stroke-width="1.8" stroke-linejoin="round"/>
    <text x="106" y="145" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">domów</text>
    <rect x="172" y="106" width="22" height="26" rx="2" fill="rgba(239,68,68,0.34)" stroke="#f87171" stroke-width="2.2"/>
    <circle cx="189" cy="119" r="2" fill="#fde047"/>
    <text x="183" y="145" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">ciężkie drzwi</text>
</svg>`;

const OVERLAY_STRONG_BUT_NO_SLEEP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <line x1="68" y1="14" x2="172" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <line x1="172" y1="14" x2="68" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.90)"/>
    <path d="M 52 103 L 65 108 L 65 117 C 65 123 58.5 127 52 130 C 45.5 127 39 123 39 117 L 39 108 Z" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <text x="52" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">zamek silny</text>
    <text x="114" y="124" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="14" font-weight="900">≠</text>
    <path d="M 180 106 A 10 10 0 1 0 188 123 A 7 7 0 1 1 180 106 Z" fill="#fde047" opacity="0.85"/>
    <circle cx="178" cy="116" r="12" fill="none" stroke="#ef4444" stroke-width="2.4"/>
    <line x1="169" y1="107" x2="187" y2="125" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
    <text x="178" y="144" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">nikt nie śpi</text>
</svg>`;

const OVERLAY_SAD_KING_SAID = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <polygon points="44,107 46,101 51,105 55,100 59,105 64,101 66,107" fill="#fde047"/>
    <circle cx="55" cy="120" r="11" fill="rgba(148,163,184,0.16)" stroke="#7ec4ce" stroke-width="2"/>
    <circle cx="51" cy="117" r="1.4" fill="#e2e8f0"/>
    <circle cx="59" cy="117" r="1.4" fill="#e2e8f0"/>
    <path d="M 50 125 Q 55 120 60 125" fill="none" stroke="#f87171" stroke-width="2" stroke-linecap="round"/>
    <text x="55" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">smutny król</text>
    <text x="152" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">powiedział</text>
    <text x="216" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="9" font-weight="800">teraz</text>
    <line x1="216" y1="118" x2="216" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 2"/>
    <line x1="210" y1="129" x2="128" y2="129" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="132,124 120,129 132,134" fill="#fde047"/>
    <circle cx="115" cy="129" r="5" fill="#fde047" stroke="#0b1326" stroke-width="1.4"/>
</svg>`;

const OVERLAY_WHO_DEFEATS_DRAGON = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="40" cy="117" r="12" fill="rgba(253,224,71,0.18)" stroke="#fde047" stroke-width="2"/>
    <text x="40" y="122" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="13" font-weight="900">?</text>
    <text x="40" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">kto?</text>
    <text x="114" y="111" text-anchor="middle" fill="#7ec4ce" font-family="system-ui,sans-serif" font-size="10" font-weight="800">pokona</text>
    <line x1="64" y1="120" x2="152" y2="120" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="149,115 160,120 149,125" fill="#7ec4ce"/>
    <circle cx="192" cy="117" r="12" fill="rgba(74,222,128,0.20)" stroke="#4ade80" stroke-width="2"/>
    <line x1="184" y1="109" x2="200" y2="125" stroke="#f87171" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="200" y1="109" x2="184" y2="125" stroke="#f87171" stroke-width="2.4" stroke-linecap="round"/>
    <text x="192" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">smoka</text>
</svg>`;

const OVERLAY_SAVE_OUR_CITY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="26" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="9" font-weight="800">teraz</text>
    <text x="86" y="112" text-anchor="middle" fill="#7ec4ce" font-family="system-ui,sans-serif" font-size="10" font-weight="800">uratuje</text>
    <line x1="26" y1="118" x2="26" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 2"/>
    <line x1="32" y1="129" x2="114" y2="129" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="111,124 122,129 111,134" fill="#7ec4ce"/>
    <path d="M 180 102 L 198 108 L 198 119 C 198 125 189 130 180 133 C 171 130 162 125 162 119 L 162 108 Z" fill="rgba(74,222,128,0.20)" stroke="#4ade80" stroke-width="2"/>
    <path d="M 171 124 V 116 L 180 110 L 189 116 V 124 Z" fill="none" stroke="#e2e8f0" stroke-width="1.6"/>
    <text x="180" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">nasze miasto</text>
</svg>`;

// DEL 2 - 18 integrerede 1:1-diagrammer (ingen separat tekstboks)
const OVERLAY_S2_NEXT_DAY_CASTLE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="32" cy="117" r="7" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="1.8"/>
    <text x="34" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.2" font-weight="800">następnego dnia</text>
    <text x="110" y="112" text-anchor="middle" fill="#7ec4ce" font-family="system-ui,sans-serif" font-size="10" font-weight="800">przyszedł</text>
    <line x1="78" y1="121" x2="142" y2="121" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="139,116 150,121 139,126" fill="#7ec4ce"/>
    <path d="M 164 132 V 104 H 172 V 109 H 180 V 104 H 196 V 109 H 204 V 104 H 212 V 132 Z" fill="rgba(126,196,206,0.18)" stroke="#7ec4ce" stroke-width="1.8"/>
    <text x="188" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">do zamku</text>
</svg>`;

const OVERLAY_S2_BRAVE_SHOEMAKER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 52 114 C 52 108 60 108 62 114 C 64 108 72 108 72 114 C 72 122 62 129 62 129 C 62 129 52 122 52 114 Z" fill="rgba(251,191,36,0.25)" stroke="#fbbf24" stroke-width="2"/>
    <text x="62" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">młody, odważny</text>
    <circle cx="174" cy="112" r="6" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <path d="M 162 130 Q 174 119 186 130" fill="none" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round"/>
    <text x="174" y="144" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">szewczyk Skuba</text>
</svg>`;

const OVERLAY_S2_KNIGHTS_FIGHT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 42 104 L 54 109 L 54 118 C 54 124 48 128 42 130 C 36 128 30 124 30 118 L 30 109 Z" fill="rgba(251,146,60,0.24)" stroke="#fb923c" stroke-width="2"/>
    <text x="42" y="144" text-anchor="middle" fill="#fed7aa" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">rycerze</text>
    <text x="114" y="112" text-anchor="middle" fill="#fb923c" font-family="system-ui,sans-serif" font-size="10" font-weight="800">walczyli</text>
    <line x1="72" y1="121" x2="148" y2="121" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="145,116 156,121 145,126" fill="#fb923c"/>
    <circle cx="192" cy="117" r="11" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <text x="192" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">ze smokiem</text>
</svg>`;

const OVERLAY_S2_NOBODY_WON = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <line x1="68" y1="14" x2="172" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <line x1="172" y1="14" x2="68" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.90)"/>
    <polygon points="104,126 107,112 114,119 120,108 126,119 133,112 136,126" fill="rgba(253,224,71,0.24)" stroke="#fde047" stroke-width="1.8"/>
    <line x1="98" y1="106" x2="142" y2="130" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="142" y1="106" x2="98" y2="130" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <text x="120" y="145" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="10.8" font-weight="800">nikt nie wygrał</text>
</svg>`;

const OVERLAY_S2_SMART_IDEA = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="120" cy="117" r="11" fill="rgba(253,224,71,0.24)" stroke="#fde047" stroke-width="2.2"/>
    <line x1="115" y1="132" x2="125" y2="132" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="120" y1="100" x2="120" y2="104" stroke="#fde047" stroke-width="2"/>
    <line x1="101" y1="117" x2="106" y2="117" stroke="#fde047" stroke-width="2"/>
    <line x1="134" y1="117" x2="139" y2="117" stroke="#fde047" stroke-width="2"/>
    <text x="48" y="122" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">prosty</text>
    <text x="192" y="122" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">mądry pomysł!</text>
</svg>`;

const OVERLAY_S2_QUIET_SPOKE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="38" cy="117" r="9" fill="rgba(126,196,206,0.16)" stroke="#7ec4ce" stroke-width="2"/>
    <path d="M 55 112 A 8 8 0 0 1 55 122" fill="none" stroke="#7ec4ce" stroke-width="2" stroke-linecap="round"/>
    <text x="52" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">cicho Skuba</text>
    <text x="150" y="112" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">powiedział</text>
    <text x="216" y="112" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="9" font-weight="800">teraz</text>
    <line x1="216" y1="118" x2="216" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 2"/>
    <line x1="210" y1="129" x2="128" y2="129" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="132,124 120,129 132,134" fill="#fde047"/>
    <circle cx="115" cy="129" r="5" fill="#fde047" stroke="#0b1326" stroke-width="1.4"/>
</svg>`;

const OVERLAY_S2_TAKE_SHEEPSKIN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="48" y="116" text-anchor="middle" fill="#7ec4ce" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">wziął</text>
    <line x1="26" y1="125" x2="86" y2="125" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="83,120 94,125 83,130" fill="#7ec4ce"/>
    <circle cx="144" cy="119" r="9" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6"/>
    <circle cx="158" cy="117" r="9" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6"/>
    <circle cx="170" cy="121" r="5.5" fill="#cbd5e1"/>
    <text x="158" y="144" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">biała skóra owcy</text>
</svg>`;

const OVERLAY_S2_POUR_SULFUR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="52" y="114" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">żółtą siarkę</text>
    <circle cx="114" cy="106" r="2.4" fill="#fde047"/>
    <circle cx="122" cy="105" r="2.4" fill="#fde047"/>
    <circle cx="118" cy="112" r="2.4" fill="#fde047"/>
    <line x1="118" y1="115" x2="118" y2="128" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="113,125 118,133 123,125" fill="#fde047"/>
    <ellipse cx="118" cy="139" rx="22" ry="6" fill="rgba(248,250,252,0.22)" stroke="#e2e8f0" stroke-width="1.8"/>
    <text x="188" y="124" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="10" font-weight="800">wsypał</text>
    <text x="188" y="139" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">do środka</text>
</svg>`;

const OVERLAY_S2_SEW_THREAD = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="120" y="110" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">zaszył</text>
    <path d="M 28 124 Q 54 114 80 124 T 132 124 T 184 124 T 214 124" fill="none" stroke="#7ec4ce" stroke-width="2.4" stroke-dasharray="6 4"/>
    <line x1="76" y1="114" x2="84" y2="134" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="128" y1="114" x2="136" y2="134" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="180" y1="114" x2="188" y2="134" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
    <text x="120" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">grubą nicią</text>
</svg>`;

const OVERLAY_S2_LIKE_REAL_SHEEP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="58" y="124" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="10" font-weight="800">wyglądała jak</text>
    <text x="114" y="126" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="14" font-weight="900">≈</text>
    <circle cx="158" cy="117" r="9" fill="#f8fafc" stroke="#4ade80" stroke-width="1.8"/>
    <circle cx="171" cy="116" r="8" fill="#f8fafc" stroke="#4ade80" stroke-width="1.8"/>
    <polyline points="186,117 192,123 203,110" fill="none" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="176" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">prawdziwa owca</text>
</svg>`;

const OVERLAY_S2_EVENING_APPROACH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 32 106 A 9 9 0 1 0 39 121 A 6.5 6.5 0 1 1 32 106 Z" fill="#fde047"/>
    <text x="36" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800">wieczorem</text>
    <text x="112" y="112" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">cicho podszedł</text>
    <line x1="74" y1="122" x2="146" y2="122" stroke="#94a3b8" stroke-width="2.4" stroke-dasharray="4 3"/>
    <polygon points="143,117 154,122 143,127" fill="#94a3b8"/>
    <path d="M 162 132 C 164 106 214 106 216 132 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2"/>
    <text x="189" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">do jaskini</text>
</svg>`;

const OVERLAY_S2_PLACE_IN_FRONT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="54" cy="112" r="7" fill="#f8fafc" stroke="#fde047" stroke-width="1.6"/>
    <line x1="54" y1="121" x2="54" y2="129" stroke="#fde047" stroke-width="2.2"/>
    <polygon points="50,127 54,134 58,127" fill="#fde047"/>
    <text x="54" y="145" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">położył owcę</text>
    <path d="M 142 132 C 144 106 202 106 204 132 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2"/>
    <text x="173" y="145" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">przed wejściem</text>
</svg>`;

const OVERLAY_S2_MORNING_EXIT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="28" cy="118" r="7" fill="#fde047"/>
    <text x="28" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">rano</text>
    <path d="M 64 132 C 66 106 114 106 116 132 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2"/>
    <text x="90" y="144" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800">z jaskini</text>
    <text x="176" y="112" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">wyszedł</text>
    <line x1="112" y1="122" x2="212" y2="122" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
    <polygon points="208,116 221,122 208,128" fill="#4ade80"/>
</svg>`;

const OVERLAY_S2_SAW_SHEEP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 24 118 Q 44 105 64 118 Q 44 131 24 118 Z" fill="none" stroke="#fde047" stroke-width="2.2"/>
    <circle cx="44" cy="118" r="4" fill="#fde047"/>
    <text x="44" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">zobaczył</text>
    <line x1="76" y1="118" x2="144" y2="118" stroke="#fde047" stroke-width="2" stroke-dasharray="4 3"/>
    <polygon points="141,114 150,118 141,122" fill="#fde047"/>
    <circle cx="182" cy="118" r="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6"/>
    <text x="182" y="144" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">białą owcę</text>
</svg>`;

const OVERLAY_S2_SWALLOW_SULFUR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="46" cy="117" r="10" fill="#f8fafc" stroke="#fde047" stroke-width="2"/>
    <circle cx="46" cy="117" r="4.5" fill="#fde047"/>
    <text x="48" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800">owcę z siarką</text>
    <text x="122" y="112" text-anchor="middle" fill="#fb923c" font-family="system-ui,sans-serif" font-size="10" font-weight="800">połknął</text>
    <line x1="80" y1="121" x2="156" y2="121" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="153,116 164,121 153,126" fill="#fb923c"/>
    <path d="M 176 108 L 198 120 L 176 132" fill="none" stroke="#4ade80" stroke-width="2.8" stroke-linejoin="round"/>
    <text x="190" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">smok</text>
</svg>`;

const OVERLAY_S2_NO_TRAP_THOUGHT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <line x1="68" y1="14" x2="172" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <line x1="172" y1="14" x2="68" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.90)"/>
    <circle cx="120" cy="116" r="12" fill="rgba(126,196,206,0.16)" stroke="#7ec4ce" stroke-width="2"/>
    <text x="120" y="121" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="13" font-weight="900">?</text>
    <line x1="106" y1="104" x2="134" y2="128" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="134" y1="104" x2="106" y2="128" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <text x="120" y="145" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">nie myślał o podstępie</text>
</svg>`;

const OVERLAY_S2_FIRE_IN_BELLY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="120" cy="122" r="20" fill="rgba(74,222,128,0.14)" stroke="#4ade80" stroke-width="2.2"/>
    <path d="M 120 107 C 126 114 129 118 129 124 A 9 9 0 1 1 111 124 C 111 118 115 114 120 107 Z" fill="#fb923c" stroke="#fde047" stroke-width="1.6"/>
    <text x="50" y="126" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">w brzuchu</text>
    <text x="190" y="126" text-anchor="middle" fill="#ffedd5" font-family="system-ui,sans-serif" font-size="10" font-weight="800">straszny ogień</text>
</svg>`;

const OVERLAY_S2_BEGAN_ROAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="76" cy="118" r="7" fill="#fb923c"/>
    <path d="M 94 109 A 13 13 0 0 1 94 127" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 110 104 A 19 19 0 0 1 110 132" fill="none" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 128 100 A 25 25 0 0 1 128 136" fill="none" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <text x="120" y="146" text-anchor="middle" fill="#fed7aa" font-family="system-ui,sans-serif" font-size="10.4" font-weight="800">zaczął głośno ryczeć</text>
</svg>`;

// DEL 3 - 18 integrerede 1:1-diagrammer (ingen separat tekstboks)
const OVERLAY_S3_GREAT_THIRST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 76 102 C 76 102 66 115 66 121 A 10 10 0 1 0 86 121 C 86 115 76 102 76 102 Z" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/>
    <path d="M 102 114 Q 114 108 126 114 T 150 114" fill="none" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 102 124 Q 114 118 126 124 T 150 124" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
    <text x="120" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800">wielkie pragnienie</text>
</svg>`;

const OVERLAY_S3_RAN_DOWN_RIVER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="64" y="110" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">pobiegł w dół</text>
    <line x1="26" y1="114" x2="96" y2="132" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="94,125 104,134 90,135" fill="#38bdf8"/>
    <path d="M 116 124 Q 134 118 152 124 T 188 124 T 222 124" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 116 132 Q 134 126 152 132 T 188 132 T 222 132" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>
    <text x="170" y="146" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">nad Wisłę</text>
</svg>`;

const OVERLAY_S3_DRANK_AND_DRANK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="32" cy="118" r="5" fill="#38bdf8"/>
    <circle cx="52" cy="118" r="5" fill="#38bdf8"/>
    <circle cx="72" cy="118" r="5" fill="#38bdf8"/>
    <text x="52" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10" font-weight="800">pił i pił</text>
    <path d="M 122 118 Q 142 111 162 118 T 202 118 T 224 118" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 122 127 Q 142 120 162 127 T 202 127 T 224 127" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>
    <text x="172" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">zimną wodę</text>
</svg>`;

const OVERLAY_S3_FIRE_DID_NOT_STOP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <line x1="68" y1="14" x2="172" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <line x1="172" y1="14" x2="68" y2="88" stroke="#ef4444" stroke-width="7.5" stroke-linecap="round"/>
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.90)"/>
    <path d="M 120 102 C 126 109 130 113 130 119 A 10 10 0 1 1 110 119 C 110 113 115 109 120 102 Z" fill="#fb923c" stroke="#fde047" stroke-width="1.8"/>
    <text x="120" y="145" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="10.8" font-weight="800">ogień nie gasł</text>
</svg>`;

const OVERLAY_S3_HALF_RIVER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <text x="48" y="125" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">wypił</text>
    <rect x="86" y="106" width="68" height="24" rx="4" fill="none" stroke="#38bdf8" stroke-width="2"/>
    <rect x="86" y="118" width="68" height="12" rx="2" fill="rgba(56,189,248,0.36)"/>
    <text x="120" y="116" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.5" font-weight="800">1/2</text>
    <text x="196" y="125" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10" font-weight="800">połowę rzeki</text>
</svg>`;

const OVERLAY_S3_BELLY_MOUNTAIN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="56" cy="117" r="14" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="2.2"/>
    <text x="56" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">ogromny brzuch</text>
    <text x="120" y="122" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="14" font-weight="900">=</text>
    <polygon points="152,130 184,103 216,130" fill="rgba(148,163,184,0.22)" stroke="#cbd5e1" stroke-width="2" stroke-linejoin="round"/>
    <text x="184" y="144" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="10" font-weight="800">jak góra</text>
</svg>`;

const OVERLAY_S3_HUGE_BANG = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <polygon points="120,100 125,111 137,108 129,117 139,126 126,124 120,133 114,124 101,126 111,117 103,108 115,111" fill="rgba(239,68,68,0.28)" stroke="#fb923c" stroke-width="1.8"/>
    <text x="46" y="122" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">nagle</text>
    <text x="192" y="122" text-anchor="middle" fill="#fed7aa" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">potężny huk!</text>
</svg>`;

const OVERLAY_S3_BURST_PIECES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="96" cy="112" r="3.5" fill="#4ade80"/><circle cx="114" cy="106" r="4" fill="#4ade80"/><circle cx="134" cy="109" r="3.5" fill="#4ade80"/>
    <circle cx="104" cy="126" r="4" fill="#4ade80"/><circle cx="126" cy="124" r="3.5" fill="#4ade80"/><circle cx="144" cy="122" r="3" fill="#4ade80"/>
    <text x="44" y="122" text-anchor="middle" fill="#fca5a5" font-family="system-ui,sans-serif" font-size="10.5" font-weight="800">pękł!</text>
    <text x="120" y="145" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">na tysiąc małych kawałków</text>
</svg>`;

const OVERLAY_S3_CAME_OUT_HOMES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 22 132 V 114 L 38 103 L 54 114 V 132 Z" fill="rgba(74,222,128,0.14)" stroke="#cbd5e1" stroke-width="1.8"/>
    <text x="38" y="145" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">z domów</text>
    <text x="114" y="112" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">wyszli</text>
    <line x1="66" y1="121" x2="152" y2="121" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="149,116 160,121 149,126" fill="#4ade80"/>
    <circle cx="186" cy="113" r="4.5" fill="#fde047"/><path d="M 178 128 Q 186 120 194 128" fill="none" stroke="#fde047" stroke-width="2"/>
    <circle cx="208" cy="113" r="4.5" fill="#7ec4ce"/><path d="M 200 128 Q 208 120 216 128" fill="none" stroke="#7ec4ce" stroke-width="2"/>
    <text x="196" y="145" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">ludzie</text>
</svg>`;

const OVERLAY_S3_CHEERED_STREET = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="96" cy="111" r="4.5" fill="#fde047"/><path d="M 86 109 L 96 118 L 106 109" fill="none" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/><line x1="96" y1="118" x2="96" y2="131" stroke="#fde047" stroke-width="2.2"/>
    <circle cx="144" cy="111" r="4.5" fill="#86efac"/><path d="M 134 109 L 144 118 L 154 109" fill="none" stroke="#86efac" stroke-width="2.2" stroke-linecap="round"/><line x1="144" y1="118" x2="144" y2="131" stroke="#86efac" stroke-width="2.2"/>
    <text x="120" y="145" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="10" font-weight="800">radośnie krzyczeli na ulicy</text>
</svg>`;

const OVERLAY_S3_KING_THANKED = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <polygon points="30,124 33,111 40,117 44,108 48,117 55,111 58,124" fill="#fbbf24"/>
    <text x="44" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">król Krak</text>
    <path d="M 111 114 C 111 108 118 108 120 114 C 122 108 129 108 129 114 C 129 121 120 127 120 127 C 120 127 111 121 111 114 Z" fill="rgba(248,113,113,0.28)" stroke="#f87171" stroke-width="2"/>
    <text x="120" y="144" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">podziękował</text>
    <circle cx="196" cy="113" r="5" fill="#7ec4ce"/><path d="M 186 128 Q 196 119 206 128" fill="none" stroke="#7ec4ce" stroke-width="2"/>
    <text x="196" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">Skubie</text>
</svg>`;

const OVERLAY_S3_GOLD_AND_DAUGHTER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="64" cy="116" r="11" fill="rgba(250,204,21,0.24)" stroke="#fde047" stroke-width="2"/>
    <circle cx="64" cy="116" r="5.5" fill="none" stroke="#fde047" stroke-width="1.4"/>
    <text x="64" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">złoto</text>
    <text x="120" y="122" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="13" font-weight="800">+</text>
    <path d="M 166 113 C 166 107 174 107 176 113 C 178 107 186 107 186 113 C 186 121 176 128 176 128 C 176 128 166 121 166 113 Z" fill="rgba(248,113,113,0.28)" stroke="#f87171" stroke-width="2"/>
    <text x="176" y="144" text-anchor="middle" fill="#fecaca" font-family="system-ui,sans-serif" font-size="10" font-weight="800">ręka córki</text>
</svg>`;

const OVERLAY_S3_GREAT_FEAST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <line x1="24" y1="106" x2="216" y2="106" stroke="#cbd5e1" stroke-width="1.8"/>
    <polygon points="34,106 50,106 42,120" fill="#fde047"/>
    <polygon points="74,106 90,106 82,120" fill="#4ade80"/>
    <polygon points="114,106 130,106 122,120" fill="#38bdf8"/>
    <polygon points="154,106 170,106 162,120" fill="#fb923c"/>
    <polygon points="194,106 210,106 202,120" fill="#f87171"/>
    <text x="120" y="142" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10.4" font-weight="800">wielka uczta w całym mieście</text>
</svg>`;

const OVERLAY_S3_MUSIC_DANCE_FOOD = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 36 126 V 108 L 52 105 V 123" fill="none" stroke="#7ec4ce" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="32" cy="126" r="3.8" fill="#7ec4ce"/><circle cx="48" cy="123" r="3.8" fill="#7ec4ce"/>
    <text x="42" y="144" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">muzyka</text>
    <circle cx="120" cy="109" r="4.5" fill="#fde047"/><path d="M 110 118 L 120 115 L 130 112" fill="none" stroke="#fde047" stroke-width="2.2"/><line x1="120" y1="115" x2="120" y2="129" stroke="#fde047" stroke-width="2.2"/>
    <text x="120" y="144" text-anchor="middle" fill="#fef3c7" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">taniec</text>
    <path d="M 178 124 A 16 12 0 0 1 210 124 Z" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="2"/>
    <line x1="172" y1="125" x2="216" y2="125" stroke="#cbd5e1" stroke-width="2"/>
    <text x="194" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="9.8" font-weight="800">jedzenie</text>
</svg>`;

const OVERLAY_S3_FROM_THAT_DAY_SAFE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="64" cy="116" r="12" fill="rgba(126,196,206,0.16)" stroke="#7ec4ce" stroke-width="2"/>
    <circle cx="60" cy="113" r="1.5" fill="#e2e8f0"/><circle cx="68" cy="113" r="1.5" fill="#e2e8f0"/>
    <path d="M 59 119 Q 64 124 69 119" fill="none" stroke="#86efac" stroke-width="2" stroke-linecap="round"/>
    <text x="64" y="143" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">spokojnym</text>
    <text x="120" y="122" text-anchor="middle" fill="#64748b" font-family="system-ui,sans-serif" font-size="12" font-weight="800">+</text>
    <path d="M 176 103 L 189 108 L 189 117 C 189 123 182.5 127 176 130 C 169.5 127 163 123 163 117 L 163 108 Z" fill="rgba(74,222,128,0.20)" stroke="#4ade80" stroke-width="2"/>
    <polyline points="170,116 174.5,120.5 182.5,112" fill="none" stroke="#86efac" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="176" y="143" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10.2" font-weight="800">bezpiecznym</text>
</svg>`;

const OVERLAY_S3_BY_VISTULA = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <path d="M 22 120 Q 44 112 66 120 T 110 120 T 154 120 T 198 120 T 222 120" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 22 129 Q 44 121 66 129 T 110 129 T 154 129 T 198 129 T 222 129" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>
    <text x="120" y="145" text-anchor="middle" fill="#bae6fd" font-family="system-ui,sans-serif" font-size="10.4" font-weight="800">nad rzeką Wisłą</text>
</svg>`;

const OVERLAY_S3_STATUE_TODAY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <rect x="34" y="123" width="44" height="8" rx="2" fill="rgba(180,83,9,0.5)" stroke="#fbbf24" stroke-width="1.8"/>
    <circle cx="56" cy="112" r="9" fill="rgba(245,158,11,0.24)" stroke="#fbbf24" stroke-width="2"/>
    <text x="56" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">pomnik smoka</text>
    <line x1="118" y1="120" x2="196" y2="120" stroke="#7ec4ce" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="202" cy="120" r="6" fill="#4ade80" stroke="#0b1326" stroke-width="1.5"/>
    <text x="180" y="144" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-size="10" font-weight="800">do dziś</text>
</svg>`;

const OVERLAY_S3_BREATHES_FIRE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.89)"/>
    <circle cx="44" cy="119" r="10" fill="rgba(245,158,11,0.28)" stroke="#fbbf24" stroke-width="2"/>
    <text x="44" y="144" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="9.6" font-weight="800">pomnik</text>
    <text x="114" y="112" text-anchor="middle" fill="#fb923c" font-family="system-ui,sans-serif" font-size="10" font-weight="800">zionie</text>
    <line x1="68" y1="120" x2="152" y2="120" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="149,115 160,120 149,125" fill="#fb923c"/>
    <path d="M 192 104 C 198 111 201 115 201 120 A 9 9 0 1 1 183 120 C 183 115 187 111 192 104 Z" fill="#fb923c" stroke="#fde047" stroke-width="1.6"/>
    <text x="192" y="144" text-anchor="middle" fill="#ffedd5" font-family="system-ui,sans-serif" font-size="10" font-weight="800">ogniem</text>
</svg>`;

export const SMOK_WAWELSKI_VISUAL_NODES = [
    // ========================================================================
    // DEL 1 (scene: 0) - 9 sætninger
    // ========================================================================

    // --- SÆTNING 1 (3 chunks) ---
    {
        id: 'sw_s1_dawno_spokojne_miasto',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'Dawno temu w Polsce było spokojne miasto Kraków',
        matchTokens: ['dawno', 'temu', 'polsce', 'było', 'spokojne', 'miasto', 'kraków'],
        leftTitle: 'Dawno temu było spokojne miasto',
        leftImg: 'assets/smok_wawelski_s1/zamek_rzeka.jpg',
        hybridOverlaySvg: OVERLAY_PAST_LEFT,
        vrimmelSpot: { x: 12, y: 72, radius: 15, label: 'Spokojne miasto Kraków' }
    },
    {
        id: 'sw_s1_szeroka_rzeka_wisla',
        scene: 0,
        icon: ICON_WAVE,
        chipLabel: 'nad szeroką rzeką Wisłą',
        matchTokens: ['nad', 'szeroką', 'rzeką', 'wisłą'],
        leftTitle: 'Szeroka rzeka Wisła',
        leftImg: 'assets/smok_wawelski_s1/zamek_rzeka.jpg',
        hybridOverlaySvg: OVERLAY_WIDE_RIVER,
        vrimmelSpot: { x: 39, y: 78, radius: 15, label: 'Szeroka rzeka Wisła' }
    },
    {
        id: 'sw_s1_zamek_nad_rzeka',
        scene: 0,
        icon: ICON_CASTLE,
        chipLabel: 'stał wysoki zamek na wzgórzu',
        matchTokens: ['stał', 'wysoki', 'zamek', 'wzgórzu'],
        leftTitle: 'Wysoki zamek na wzgórzu',
        leftImg: 'assets/smok_wawelski_s1/zamek_rzeka.jpg',
        hybridOverlaySvg: OVERLAY_ABOVE_HILL,
        vrimmelSpot: { x: 18, y: 24, radius: 16, label: 'Wysoki zamek na wzgórzu' }
    },

    // --- SÆTNING 2 (2 chunks - Q1-støtte) ---
    {
        id: 'sw_s1_madry_krol_krak',
        scene: 0,
        icon: ICON_CROWN,
        chipLabel: 'W pięknym zamku mieszkał mądry król Krak',
        matchTokens: ['pięknym', 'zamku', 'mieszkał', 'mądry', 'król', 'krak'],
        leftTitle: 'Mądry król Krak mieszkał w zamku',
        leftImg: 'assets/smok_wawelski_s1/krol_krak.jpg',
        hybridOverlaySvg: OVERLAY_LIVE_IN_CASTLE,
        vrimmelSpot: { x: 20, y: 26, radius: 13, label: 'Król Krak w zamku' }
    },
    {
        id: 'sw_s1_ludzie_spokojnie',
        scene: 0,
        icon: ICON_SHIELD,
        chipLabel: 'więc ludzie żyli tam bardzo spokojnie i bezpiecznie',
        matchTokens: ['więc', 'ludzie', 'żyli', 'tam', 'bardzo', 'spokojnie', 'bezpiecznie'],
        leftTitle: 'Ludzie żyli bardzo spokojnie i bezpiecznie',
        leftImg: 'assets/smok_wawelski_s1/zamek_rzeka.jpg',
        hybridOverlaySvg: OVERLAY_PEACE_LINK,
        vrimmelSpot: { x: 16, y: 74, radius: 15, label: 'Spokojnie i bezpiecznie' }
    },

    // --- SÆTNING 3 (2 chunks - Q1-støtte) ---
    {
        id: 'sw_s1_blisko_ciemna_jaskinia',
        scene: 0,
        icon: ICON_WAVE,
        chipLabel: 'Blisko rzeki była głęboka, ciemna jaskinia',
        matchTokens: ['blisko', 'rzeki', 'była', 'jednak', 'głęboka', 'ciemna', 'jaskinia'],
        leftTitle: 'Głęboka, ciemna jaskinia blisko rzeki',
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.jpg',
        hybridOverlaySvg: OVERLAY_NEAR_DARK_CAVE,
        vrimmelSpot: { x: 64, y: 52, radius: 15, label: 'Ciemna jaskinia blisko rzeki' }
    },
    {
        id: 'sw_s1_przylecial_wielki_smok',
        scene: 0,
        icon: ICON_FLAME,
        chipLabel: 'pewnego dnia przyleciał tam wielki, zielony smok',
        matchTokens: ['pewnego', 'dnia', 'przyleciał', 'wielki', 'zielony', 'smok'],
        leftTitle: 'Przyleciał tam wielki, zielony smok',
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.jpg',
        hybridOverlaySvg: OVERLAY_DRAGON_INTO_CAVE,
        vrimmelSpot: { x: 65, y: 65, radius: 16, label: 'Wielki, zielony smok' }
    },

    // --- SÆTNING 4 (2 chunks - Q2-støtte) ---
    {
        id: 'sw_s1_smok_cialo',
        scene: 0,
        icon: ICON_FLAME,
        chipLabel: 'Smok miał długi ogon, ostre zęby i wielkie skrzydła',
        matchTokens: ['miał', 'długi', 'ogon', 'ostre', 'zęby', 'wielkie', 'skrzydła'],
        leftTitle: 'Długi ogon, ostre zęby i wielkie skrzydła',
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.jpg',
        hybridOverlaySvg: OVERLAY_DRAGON_PARTS,
        vrimmelSpot: { x: 74, y: 68, radius: 15, label: 'Długi ogon, ostre zęby i skrzydła' }
    },
    {
        id: 'sw_s1_smok_ogien',
        scene: 0,
        icon: ICON_FLAME,
        chipLabel: 'ale najbardziej straszny był jego gorący ogień',
        matchTokens: ['ale', 'najbardziej', 'straszny', 'był', 'jego', 'gorący', 'ogień'],
        leftTitle: 'Najbardziej straszny był jego gorący ogień',
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.jpg',
        hybridOverlaySvg: OVERLAY_MOST_SCARY_FIRE,
        vrimmelSpot: { x: 50, y: 58, radius: 14, label: 'Gorący ogień smoka' }
    },

    // --- SÆTNING 5 (2 chunks - Q1-støtte + lyd) ---
    {
        id: 'sw_s1_codziennie_wychodzil',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'Codziennie rano smok wychodził z ciemnej jaskini',
        matchTokens: ['codziennie', 'rano', 'wychodził', 'ciemnej', 'jaskini'],
        leftTitle: 'Codziennie wychodził z ciemnej jaskini',
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.jpg',
        hybridOverlaySvg: OVERLAY_DAILY_OUT_CAVE,
        vrimmelSpot: { x: 64, y: 55, radius: 15, label: 'Wychodził z ciemnej jaskini' }
    },
    {
        id: 'sw_s1_ryczal_glosno',
        scene: 0,
        icon: ICON_SOUND,
        chipLabel: 'i ryczał bardzo głośno nad całym miastem',
        matchTokens: ['ryczał', 'głośno', 'całym', 'miastem'],
        leftTitle: 'Ryczał bardzo głośno nad całym miastem',
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.jpg',
        hybridOverlaySvg: OVERLAY_LOUD_ROAR_CITY,
        vrimmelSpot: { x: 56, y: 60, radius: 15, label: 'Ryczał bardzo głośno' }
    },

    // --- SÆTNING 6 (2 chunks) ---
    {
        id: 'sw_s1_glodny_owce',
        scene: 0,
        icon: ICON_FLAME,
        chipLabel: 'Był zawsze głodny, bo zjadał białe owce z zielonego pola',
        matchTokens: ['zawsze', 'głodny', 'bo', 'zjadał', 'białe', 'owce', 'zielonego', 'pola'],
        leftTitle: 'Zawsze głodny - zjadał białe owce z zielonego pola',
        leftImg: 'assets/smok_wawelski_s1/smok_owce.jpg',
        hybridOverlaySvg: OVERLAY_HUNGRY_SHEEP,
        vrimmelSpot: { x: 88, y: 78, radius: 14, label: 'Białe owce na zielonym polu' }
    },
    {
        id: 'sw_s1_straszyl_dzieci',
        scene: 0,
        icon: ICON_SOUND,
        chipLabel: 'i straszył wszystkie dzieci',
        matchTokens: ['straszył', 'wszystkie', 'dzieci'],
        leftTitle: 'Straszył wszystkie dzieci',
        leftImg: 'assets/smok_wawelski_s1/ludzie_domy.jpg',
        hybridOverlaySvg: OVERLAY_SCARED_CHILDREN,
        vrimmelSpot: { x: 24, y: 86, radius: 13, label: 'Wszystkie dzieci' }
    },

    // --- SÆTNING 7 (2 chunks) ---
    {
        id: 'sw_s1_slyszeli_ryk',
        scene: 0,
        icon: ICON_SOUND,
        chipLabel: 'Kiedy ludzie słyszeli ryk smoka',
        matchTokens: ['kiedy', 'słyszeli', 'ryk', 'smoka'],
        leftTitle: 'Kiedy ludzie słyszeli ryk smoka',
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.jpg',
        hybridOverlaySvg: OVERLAY_HEAR_ROAR,
        vrimmelSpot: { x: 58, y: 62, radius: 15, label: 'Ryk smoka' }
    },
    {
        id: 'sw_s1_szybko_biegli_domy',
        scene: 0,
        icon: ICON_HOME,
        chipLabel: 'szybko biegli do swoich domów i zamykali ciężkie drzwi',
        matchTokens: ['szybko', 'biegli', 'swoich', 'domów', 'zamykali', 'ciężkie', 'drzwi'],
        leftTitle: 'Szybko biegli do domów i zamykali ciężkie drzwi',
        leftImg: 'assets/smok_wawelski_s1/ludzie_domy.jpg',
        hybridOverlaySvg: OVERLAY_FAST_INSIDE,
        vrimmelSpot: { x: 18, y: 82, radius: 15, label: 'Biegli do domów i zamykali drzwi' }
    },

    // --- SÆTNING 8 (2 chunks - Q3-støtte) ---
    {
        id: 'sw_s1_nikt_nie_spi',
        scene: 0,
        icon: ICON_SHIELD,
        chipLabel: 'Nasz zamek jest silny, ale nikt nie śpi spokojnie!',
        matchTokens: ['nasz', 'jest', 'silny', 'nikt', 'nie', 'śpi'],
        leftTitle: 'Zamek jest silny ≠ nikt nie śpi spokojnie',
        leftImg: 'assets/smok_wawelski_s1/noc_zamek.jpg',
        hybridOverlaySvg: OVERLAY_STRONG_BUT_NO_SLEEP,
        vrimmelSpot: { x: 16, y: 24, radius: 15, label: 'Nikt nie śpi spokojnie' }
    },
    {
        id: 'sw_s1_smutny_krol_powiedzial',
        scene: 0,
        icon: ICON_CROWN,
        chipLabel: 'powiedział smutny król Krak',
        matchTokens: ['powiedział', 'smutny'],
        leftTitle: 'Powiedział smutny król Krak',
        leftImg: 'assets/smok_wawelski_s1/krol_krak.jpg',
        hybridOverlaySvg: OVERLAY_SAD_KING_SAID,
        vrimmelSpot: { x: 21, y: 27, radius: 12, label: 'Smutny król Krak' }
    },

    // --- SÆTNING 9 (2 chunks - Q3-støtte) ---
    {
        id: 'sw_s1_kto_pokona_smoka',
        scene: 0,
        icon: ICON_CROWN,
        chipLabel: 'Kto pokona wielkiego smoka',
        matchTokens: ['kto', 'pokona', 'wielkiego'],
        leftTitle: 'Kto pokona wielkiego smoka?',
        leftImg: 'assets/smok_wawelski_s1/krol_krak.jpg',
        hybridOverlaySvg: OVERLAY_WHO_DEFEATS_DRAGON,
        vrimmelSpot: { x: 65, y: 65, radius: 15, label: 'Kto pokona wielkiego smoka?' }
    },
    {
        id: 'sw_s1_uratuje_miasto',
        scene: 0,
        icon: ICON_SHIELD,
        chipLabel: 'i uratuje nasze miasto? zapytał głośno król',
        matchTokens: ['uratuje', 'nasze', 'zapytał'],
        leftTitle: 'Uratuje nasze miasto?',
        leftImg: 'assets/smok_wawelski_s1/zamek_rzeka.jpg',
        hybridOverlaySvg: OVERLAY_SAVE_OUR_CITY,
        vrimmelSpot: { x: 14, y: 70, radius: 16, label: 'Uratuje nasze miasto' }
    },

    // ========================================================================
    // DEL 2 (scene: 1) - 9 sætninger × 2 chunks = 18 noder
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'sw_s2_nastepnego_dnia_zamek',
        scene: 1,
        icon: ICON_CASTLE,
        chipLabel: 'Następnego dnia do zamku przyszedł',
        matchTokens: ['następnego', 'dnia', 'do', 'zamku', 'przyszedł'],
        leftTitle: 'Następnego dnia do zamku przyszedł',
        leftImg: 'assets/smok_wawelski_s2/szewczyk_rycerze.jpg',
        hybridOverlaySvg: OVERLAY_S2_NEXT_DAY_CASTLE,
        vrimmelSpot: { x: 14, y: 24, radius: 15, label: 'Do zamku przyszedł' }
    },
    {
        id: 'sw_s2_mlody_szewczyk_skuba',
        scene: 1,
        icon: ICON_SHIELD,
        chipLabel: 'młody, odważny szewczyk Skuba',
        matchTokens: ['młody', 'odważny', 'szewczyk', 'skuba'],
        leftTitle: 'Młody, odważny szewczyk Skuba',
        leftImg: 'assets/smok_wawelski_s2/szewczyk_rycerze.jpg',
        hybridOverlaySvg: OVERLAY_S2_BRAVE_SHOEMAKER,
        vrimmelSpot: { x: 25, y: 68, radius: 14, label: 'Odważny szewczyk Skuba' }
    },

    // --- SÆTNING 2 (Line 1) ---
    {
        id: 'sw_s2_wielu_rycerzy_walczylo',
        scene: 1,
        icon: ICON_SHIELD,
        chipLabel: 'Wielu silnych rycerzy próbowało walczyć ze smokiem',
        matchTokens: ['wielu', 'silnych', 'rycerzy', 'próbowało', 'walczyć', 'ze', 'smokiem'],
        leftTitle: 'Wielu silnych rycerzy walczyło ze smokiem',
        leftImg: 'assets/smok_wawelski_s2/szewczyk_rycerze.jpg',
        hybridOverlaySvg: OVERLAY_S2_KNIGHTS_FIGHT,
        vrimmelSpot: { x: 13, y: 45, radius: 15, label: 'Wielu silnych rycerzy' }
    },
    {
        id: 'sw_s2_nikt_nie_wygral',
        scene: 1,
        icon: ICON_CROWN,
        chipLabel: 'ale nikt nie wygrał',
        matchTokens: ['ale', 'nikt', 'nie', 'wygrał'],
        leftTitle: 'Ale nikt nie wygrał',
        leftImg: 'assets/smok_wawelski_s2/szewczyk_rycerze.jpg',
        hybridOverlaySvg: OVERLAY_S2_NOBODY_WON,
        vrimmelSpot: { x: 13, y: 45, radius: 14, label: 'Nikt nie wygrał' }
    },

    // --- SÆTNING 3 (Line 2) ---
    {
        id: 'sw_s2_prosty_madry_pomysl',
        scene: 1,
        icon: ICON_SPARK,
        chipLabel: 'Panie królu, mam prosty i mądry pomysł!',
        matchTokens: ['panie', 'królu', 'mam', 'prosty', 'mądry', 'pomysł'],
        leftTitle: 'Mam prosty i mądry pomysł!',
        leftImg: 'assets/smok_wawelski_s2/szewczyk_rycerze.jpg',
        hybridOverlaySvg: OVERLAY_S2_SMART_IDEA,
        vrimmelSpot: { x: 22, y: 57, radius: 14, label: 'Prosty i mądry pomysł' }
    },
    {
        id: 'sw_s2_powiedzial_cicho_skuba',
        scene: 1,
        icon: ICON_SOUND,
        chipLabel: 'powiedział cicho Skuba',
        matchTokens: ['powiedział', 'cicho'],
        leftTitle: 'Powiedział cicho Skuba',
        leftImg: 'assets/smok_wawelski_s2/szewczyk_rycerze.jpg',
        hybridOverlaySvg: OVERLAY_S2_QUIET_SPOKE,
        vrimmelSpot: { x: 25, y: 68, radius: 13, label: 'Powiedział cicho Skuba' }
    },

    // --- SÆTNING 4 (Line 3) ---
    {
        id: 'sw_s2_biala_skora_owcy',
        scene: 1,
        icon: ICON_SEW,
        chipLabel: 'Młody szewczyk wziął białą skórę owcy',
        matchTokens: ['wziął', 'białą', 'skórę', 'owcy'],
        leftTitle: 'Wziął białą skórę owcy',
        leftImg: 'assets/smok_wawelski_s2/skora_siarka.jpg',
        hybridOverlaySvg: OVERLAY_S2_TAKE_SHEEPSKIN,
        vrimmelSpot: { x: 48, y: 79, radius: 15, label: 'Biała skóra owcy' }
    },
    {
        id: 'sw_s2_wsypal_zolta_siarke',
        scene: 1,
        icon: ICON_FLAME,
        chipLabel: 'i wsypał do środka żółtą siarkę',
        matchTokens: ['wsypał', 'środka', 'żółtą', 'siarkę'],
        leftTitle: 'Wsypał do środka żółtą siarkę',
        leftImg: 'assets/smok_wawelski_s2/skora_siarka.jpg',
        hybridOverlaySvg: OVERLAY_S2_POUR_SULFUR,
        vrimmelSpot: { x: 46, y: 71, radius: 14, label: 'Żółta siarka do środka' }
    },

    // --- SÆTNING 5 (Line 4) ---
    {
        id: 'sw_s2_zaszyl_gruba_nicia',
        scene: 1,
        icon: ICON_SEW,
        chipLabel: 'Potem dokładnie zaszył skórę grubą nicią',
        matchTokens: ['potem', 'dokładnie', 'zaszył', 'grubą', 'nicią'],
        leftTitle: 'Dokładnie zaszył skórę grubą nicią',
        leftImg: 'assets/smok_wawelski_s2/skora_siarka.jpg',
        hybridOverlaySvg: OVERLAY_S2_SEW_THREAD,
        vrimmelSpot: { x: 52, y: 74, radius: 14, label: 'Zaszył grubą nicią' }
    },
    {
        id: 'sw_s2_jak_prawdziwa_owca',
        scene: 1,
        icon: ICON_SPARK,
        chipLabel: 'więc wyglądała jak prawdziwa, tłusta owca',
        matchTokens: ['więc', 'wyglądała', 'jak', 'prawdziwa', 'tłusta', 'owca'],
        leftTitle: 'Wyglądała jak prawdziwa, tłusta owca',
        leftImg: 'assets/smok_wawelski_s2/skora_siarka.jpg',
        hybridOverlaySvg: OVERLAY_S2_LIKE_REAL_SHEEP,
        vrimmelSpot: { x: 48, y: 79, radius: 14, label: 'Jak prawdziwa, tłusta owca' }
    },

    // --- SÆTNING 6 (Line 5) ---
    {
        id: 'sw_s2_wieczorem_podszedl_jaskinia',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'Wieczorem Skuba cicho podszedł do ciemnej jaskini',
        matchTokens: ['wieczorem', 'podszedł', 'ciemnej', 'jaskini'],
        leftTitle: 'Wieczorem cicho podszedł do ciemnej jaskini',
        leftImg: 'assets/smok_wawelski_s2/skuba_jaskinia.jpg',
        hybridOverlaySvg: OVERLAY_S2_EVENING_APPROACH,
        vrimmelSpot: { x: 79, y: 31, radius: 15, label: 'Wieczorem podszedł do jaskini' }
    },
    {
        id: 'sw_s2_polozyl_owce_przed_wejsciem',
        scene: 1,
        icon: ICON_HOME,
        chipLabel: 'i położył owcę przed wejściem',
        matchTokens: ['położył', 'owcę', 'przed', 'wejściem'],
        leftTitle: 'Położył owcę przed wejściem',
        leftImg: 'assets/smok_wawelski_s2/skuba_jaskinia.jpg',
        hybridOverlaySvg: OVERLAY_S2_PLACE_IN_FRONT,
        vrimmelSpot: { x: 85, y: 27, radius: 14, label: 'Owca przed wejściem' }
    },

    // --- SÆTNING 7 (Line 6) ---
    {
        id: 'sw_s2_rano_glodny_smok_wyszedl',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'Rano głodny smok wyszedł ze swojej jaskini',
        matchTokens: ['rano', 'głodny', 'smok', 'wyszedł', 'swojej'],
        leftTitle: 'Rano głodny smok wyszedł z jaskini',
        leftImg: 'assets/smok_wawelski_s2/smok_polknal.jpg',
        hybridOverlaySvg: OVERLAY_S2_MORNING_EXIT,
        vrimmelSpot: { x: 85, y: 57, radius: 15, label: 'Rano smok wyszedł z jaskini' }
    },
    {
        id: 'sw_s2_od_razu_zobaczyl_owce',
        scene: 1,
        icon: ICON_SPARK,
        chipLabel: 'i od razu zobaczył białą owcę',
        matchTokens: ['od', 'razu', 'zobaczył'],
        leftTitle: 'Od razu zobaczył białą owcę',
        leftImg: 'assets/smok_wawelski_s2/smok_polknal.jpg',
        hybridOverlaySvg: OVERLAY_S2_SAW_SHEEP,
        vrimmelSpot: { x: 80, y: 58, radius: 14, label: 'Zobaczył białą owcę' }
    },

    // --- SÆTNING 8 (Line 7) ---
    {
        id: 'sw_s2_polknal_owce_z_siarka',
        scene: 1,
        icon: ICON_FLAME,
        chipLabel: 'Smok szybko połknął całą owcę razem z gorącą siarką',
        matchTokens: ['szybko', 'połknął', 'całą', 'razem', 'gorącą', 'siarką'],
        leftTitle: 'Szybko połknął owcę razem z gorącą siarką',
        leftImg: 'assets/smok_wawelski_s2/smok_polknal.jpg',
        hybridOverlaySvg: OVERLAY_S2_SWALLOW_SULFUR,
        vrimmelSpot: { x: 82, y: 58, radius: 15, label: 'Połknął owcę z siarką' }
    },
    {
        id: 'sw_s2_nie_myslal_o_podstepie',
        scene: 1,
        icon: ICON_SPARK,
        chipLabel: 'bo nie myślał o podstępie',
        matchTokens: ['bo', 'myślał', 'podstępie'],
        leftTitle: 'Nie myślał o podstępie',
        leftImg: 'assets/smok_wawelski_s2/smok_polknal.jpg',
        hybridOverlaySvg: OVERLAY_S2_NO_TRAP_THOUGHT,
        vrimmelSpot: { x: 85, y: 56, radius: 14, label: 'Nie myślał o podstępie' }
    },

    // --- SÆTNING 9 (Line 8) ---
    {
        id: 'sw_s2_ogien_w_brzuchu',
        scene: 1,
        icon: ICON_FLAME,
        chipLabel: 'Nagle w brzuchu smoka zapłonął straszny ogień',
        matchTokens: ['nagle', 'brzuchu', 'smoka', 'zapłonął', 'straszny', 'ogień'],
        leftTitle: 'W brzuchu smoka zapłonął straszny ogień',
        leftImg: 'assets/smok_wawelski_s2/ogien_brzuch.jpg',
        hybridOverlaySvg: OVERLAY_S2_FIRE_IN_BELLY,
        vrimmelSpot: { x: 82, y: 74, radius: 15, label: 'Ogień w brzuchu smoka' }
    },
    {
        id: 'sw_s2_zaczal_glosno_ryczec',
        scene: 1,
        icon: ICON_SOUND,
        chipLabel: 'więc smok zaczął głośno ryczeć',
        matchTokens: ['zaczął', 'głośno', 'ryczeć'],
        leftTitle: 'Smok zaczął głośno ryczeć',
        leftImg: 'assets/smok_wawelski_s2/ogien_brzuch.jpg',
        hybridOverlaySvg: OVERLAY_S2_BEGAN_ROAR,
        vrimmelSpot: { x: 84, y: 55, radius: 15, label: 'Zaczął głośno ryczeć' }
    },

    // ========================================================================
    // DEL 3 (scene: 2) - 9 sætninger × 2 chunks = 18 noder
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'sw_s3_wielkie_pragnienie',
        scene: 2,
        icon: ICON_DROP,
        chipLabel: 'Smok czuł wielkie pragnienie',
        matchTokens: ['smok', 'czuł', 'wielkie', 'pragnienie'],
        leftTitle: 'Smok czuł wielkie pragnienie',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_GREAT_THIRST,
        vrimmelSpot: { x: 23, y: 26, radius: 14, label: 'Wielkie pragnienie' }
    },
    {
        id: 'sw_s3_pobiegl_w_dol_wisla',
        scene: 2,
        icon: ICON_WAVE,
        chipLabel: 'dlatego szybko pobiegł w dół nad szeroką rzekę Wisłę',
        matchTokens: ['dlatego', 'szybko', 'pobiegł', 'dół', 'szeroką', 'rzekę', 'wisłę'],
        leftTitle: 'Szybko pobiegł w dół nad rzekę Wisłę',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_RAN_DOWN_RIVER,
        vrimmelSpot: { x: 20, y: 27, radius: 14, label: 'Pobiegł w dół nad Wisłę' }
    },

    // --- SÆTNING 2 (Line 1) ---
    {
        id: 'sw_s3_pic_zimna_wode',
        scene: 2,
        icon: ICON_DROP,
        chipLabel: 'Zaczął pić zimną wodę z rzeki - pił i pił',
        matchTokens: ['zaczął', 'pić', 'zimną', 'wodę', 'rzeki', 'pił'],
        leftTitle: 'Pił zimną wodę z rzeki - pił i pił',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_DRANK_AND_DRANK,
        vrimmelSpot: { x: 23, y: 27, radius: 14, label: 'Pił zimną wodę z rzeki' }
    },
    {
        id: 'sw_s3_ogien_nie_gasl',
        scene: 2,
        icon: ICON_FLAME,
        chipLabel: 'ale ogień w brzuchu nie gasł',
        matchTokens: ['ale', 'ogień', 'brzuchu', 'nie', 'gasł'],
        leftTitle: 'Ale ogień w brzuchu nie gasł',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_FIRE_DID_NOT_STOP,
        vrimmelSpot: { x: 15, y: 21, radius: 14, label: 'Ogień w brzuchu nie gasł' }
    },

    // --- SÆTNING 3 (Line 2) ---
    {
        id: 'sw_s3_wypil_polowe_rzeki',
        scene: 2,
        icon: ICON_WAVE,
        chipLabel: 'Smok wypił prawie połowę rzeki',
        matchTokens: ['wypił', 'prawie', 'połowę'],
        leftTitle: 'Wypił prawie połowę rzeki',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_HALF_RIVER,
        vrimmelSpot: { x: 22, y: 28, radius: 14, label: 'Wypił prawie połowę rzeki' }
    },
    {
        id: 'sw_s3_brzuch_jak_gora',
        scene: 2,
        icon: ICON_DROP,
        chipLabel: 'więc jego zielony brzuch zrobił się ogromny jak góra',
        matchTokens: ['więc', 'jego', 'zielony', 'brzuch', 'zrobił', 'ogromny', 'jak', 'góra'],
        leftTitle: 'Zielony brzuch ogromny jak góra',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_BELLY_MOUNTAIN,
        vrimmelSpot: { x: 15, y: 21, radius: 15, label: 'Brzuch ogromny jak góra' }
    },

    // --- SÆTNING 4 (Line 3) ---
    {
        id: 'sw_s3_potezny_huk',
        scene: 2,
        icon: ICON_SOUND,
        chipLabel: 'Nagle rozległ się potężny huk',
        matchTokens: ['nagle', 'rozległ', 'potężny', 'huk'],
        leftTitle: 'Nagle rozległ się potężny huk',
        leftImg: 'assets/smok_wawelski_s3/smok_pekl.jpg',
        hybridOverlaySvg: OVERLAY_S3_HUGE_BANG,
        vrimmelSpot: { x: 25, y: 17, radius: 14, label: 'Potężny huk' }
    },
    {
        id: 'sw_s3_smok_pekl_kawalki',
        scene: 2,
        icon: ICON_SPARK,
        chipLabel: 'i wielki smok pękł na tysiąc małych kawałków!',
        matchTokens: ['wielki', 'pękł', 'tysiąc', 'małych', 'kawałków'],
        leftTitle: 'Wielki smok pękł na tysiąc małych kawałków!',
        leftImg: 'assets/smok_wawelski_s3/smok_pekl.jpg',
        hybridOverlaySvg: OVERLAY_S3_BURST_PIECES,
        vrimmelSpot: { x: 17, y: 21, radius: 15, label: 'Smok pękł na kawałki' }
    },

    // --- SÆTNING 5 (Line 4) ---
    {
        id: 'sw_s3_ludzie_wyszli_z_domow',
        scene: 2,
        icon: ICON_HOME,
        chipLabel: 'Wszyscy ludzie w Krakowie wyszli ze swoich domów',
        matchTokens: ['wszyscy', 'ludzie', 'krakowie', 'wyszli', 'swoich', 'domów'],
        leftTitle: 'Ludzie wyszli ze swoich domów',
        leftImg: 'assets/smok_wawelski_s3/ludzie_radosc.jpg',
        hybridOverlaySvg: OVERLAY_S3_CAME_OUT_HOMES,
        vrimmelSpot: { x: 56, y: 45, radius: 15, label: 'Ludzie wyszli z domów' }
    },
    {
        id: 'sw_s3_radosnie_krzyczeli',
        scene: 2,
        icon: ICON_SOUND,
        chipLabel: 'i radośnie krzyczeli na ulicy',
        matchTokens: ['radośnie', 'krzyczeli', 'ulicy'],
        leftTitle: 'Radośnie krzyczeli na ulicy',
        leftImg: 'assets/smok_wawelski_s3/ludzie_radosc.jpg',
        hybridOverlaySvg: OVERLAY_S3_CHEERED_STREET,
        vrimmelSpot: { x: 64, y: 44, radius: 15, label: 'Radośnie krzyczeli na ulicy' }
    },

    // --- SÆTNING 6 (Line 5) ---
    {
        id: 'sw_s3_krol_podziekowal_szewczykowi',
        scene: 2,
        icon: ICON_CROWN,
        chipLabel: 'Mądry król Krak podziękował odważnemu szewczykowi',
        matchTokens: ['mądry', 'król', 'krak', 'podziękował', 'odważnemu', 'szewczykowi'],
        leftTitle: 'Król Krak podziękował szewczykowi',
        leftImg: 'assets/smok_wawelski_s3/uczta_krol.jpg',
        hybridOverlaySvg: OVERLAY_S3_KING_THANKED,
        vrimmelSpot: { x: 40, y: 72, radius: 15, label: 'Król podziękował szewczykowi' }
    },
    {
        id: 'sw_s3_zloto_i_reka_corki',
        scene: 2,
        icon: ICON_CROWN,
        chipLabel: 'i dał mu złoto oraz rękę swojej córki',
        matchTokens: ['dał', 'mu', 'złoto', 'oraz', 'rękę', 'swojej', 'córki'],
        leftTitle: 'Dał mu złoto oraz rękę swojej córki',
        leftImg: 'assets/smok_wawelski_s3/uczta_krol.jpg',
        hybridOverlaySvg: OVERLAY_S3_GOLD_AND_DAUGHTER,
        vrimmelSpot: { x: 36, y: 74, radius: 15, label: 'Złoto i ręka córki' }
    },

    // --- SÆTNING 7 (Line 6) ---
    {
        id: 'sw_s3_wielka_uczta_w_miescie',
        scene: 2,
        icon: ICON_SPARK,
        chipLabel: 'W całym mieście odbyła się wielka uczta',
        matchTokens: ['całym', 'mieście', 'odbyła', 'wielka', 'uczta'],
        leftTitle: 'W całym mieście była wielka uczta',
        leftImg: 'assets/smok_wawelski_s3/uczta_krol.jpg',
        hybridOverlaySvg: OVERLAY_S3_GREAT_FEAST,
        vrimmelSpot: { x: 60, y: 82, radius: 15, label: 'Wielka uczta w mieście' }
    },
    {
        id: 'sw_s3_muzyka_taniec_jedzenie',
        scene: 2,
        icon: ICON_MUSIC,
        chipLabel: 'z muzyką, tańcem i pysznym jedzeniem',
        matchTokens: ['muzyką', 'tańcem', 'pysznym', 'jedzeniem'],
        leftTitle: 'Z muzyką, tańcem i pysznym jedzeniem',
        leftImg: 'assets/smok_wawelski_s3/uczta_krol.jpg',
        hybridOverlaySvg: OVERLAY_S3_MUSIC_DANCE_FOOD,
        vrimmelSpot: { x: 63, y: 58, radius: 15, label: 'Muzyka, taniec i jedzenie' }
    },

    // --- SÆTNING 8 (Line 7) ---
    {
        id: 'sw_s3_od_tego_dnia_znow',
        scene: 2,
        icon: ICON_SHIELD,
        chipLabel: 'Od tego dnia Kraków znów był spokojnym i bezpiecznym miastem',
        matchTokens: ['od', 'tego', 'dnia', 'kraków', 'znów', 'był', 'spokojnym', 'bezpiecznym', 'miastem'],
        leftTitle: 'Od tego dnia Kraków był spokojny i bezpieczny',
        leftImg: 'assets/smok_wawelski_s3/ludzie_radosc.jpg',
        hybridOverlaySvg: OVERLAY_S3_FROM_THAT_DAY_SAFE,
        vrimmelSpot: { x: 63, y: 21, radius: 15, label: 'Spokojny i bezpieczny Kraków' }
    },
    {
        id: 'sw_s3_nad_rzeka_wisla',
        scene: 2,
        icon: ICON_WAVE,
        chipLabel: 'nad rzeką Wisłą',
        matchTokens: ['nad', 'rzeką', 'wisłą'],
        leftTitle: 'Nad rzeką Wisłą',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_BY_VISTULA,
        vrimmelSpot: { x: 42, y: 38, radius: 15, label: 'Nad rzeką Wisłą' }
    },

    // --- SÆTNING 9 (Line 8) ---
    {
        id: 'sw_s3_pod_zamkiem_do_dzis',
        scene: 2,
        icon: ICON_CASTLE,
        chipLabel: 'A pod zamkiem na Wawelu do dziś stoi brązowy pomnik smoka',
        matchTokens: ['pod', 'zamkiem', 'wawelu', 'dziś', 'stoi', 'brązowy', 'pomnik', 'smoka'],
        leftTitle: 'Pod zamkiem do dziś stoi brązowy pomnik smoka',
        leftImg: 'assets/smok_wawelski_s3/pomnik_smoka.jpg',
        hybridOverlaySvg: OVERLAY_S3_STATUE_TODAY,
        vrimmelSpot: { x: 84, y: 79, radius: 15, label: 'Brązowy pomnik smoka do dziś' }
    },
    {
        id: 'sw_s3_ktory_zionie_ogniem',
        scene: 2,
        icon: ICON_FLAME,
        chipLabel: 'który zionie ogniem',
        matchTokens: ['który', 'zionie', 'ogniem'],
        leftTitle: 'Który zionie ogniem',
        leftImg: 'assets/smok_wawelski_s3/pomnik_smoka.jpg',
        hybridOverlaySvg: OVERLAY_S3_BREATHES_FIRE,
        vrimmelSpot: { x: 80, y: 71, radius: 14, label: 'Który zionie ogniem' }
    }
];

export function findSmokWawelskiVisualNode(sectionIndex, token, lineIndex = -1) {
    if (!token || !token.text) return null;
    const raw = token.text.toLowerCase().replace(/[»«.,!?;:\-–()"„”]/g, '').trim();
    if (!raw) return null;

    const pool = SMOK_WAWELSKI_VISUAL_NODES.filter(n => n.scene === sectionIndex);
    if (pool.length === 0) return null;
    const byId = (id) => pool.find(n => n.id === id) || null;

    // Præcis sætning-for-sætning mapping pr. del så hvert ord rammer sin rigtige chunk-forklaring
    if (sectionIndex === 0) {
        if (lineIndex === 0) {
            if (['nad', 'szeroką', 'rzeką', 'wisłą'].includes(raw)) return byId('sw_s1_szeroka_rzeka_wisla');
            if (['stał', 'wysoki', 'zamek', 'na', 'wzgórzu'].includes(raw)) return byId('sw_s1_zamek_nad_rzeka');
            if (['dawno', 'temu', 'w', 'polsce', 'było', 'spokojne', 'miasto', 'kraków'].includes(raw)) return byId('sw_s1_dawno_spokojne_miasto');
        }
        if (lineIndex === 1) {
            if (['w', 'pięknym', 'zamku', 'mieszkał', 'mądry', 'król', 'krak'].includes(raw)) return byId('sw_s1_madry_krol_krak');
            if (['więc', 'ludzie', 'żyli', 'tam', 'bardzo', 'spokojnie', 'i', 'bezpiecznie'].includes(raw)) return byId('sw_s1_ludzie_spokojnie');
        }
        if (lineIndex === 2) {
            if (['blisko', 'rzeki', 'była', 'jednak', 'głęboka', 'ciemna', 'jaskinia'].includes(raw)) return byId('sw_s1_blisko_ciemna_jaskinia');
            if (['pewnego', 'dnia', 'przyleciał', 'tam', 'wielki', 'zielony', 'smok'].includes(raw)) return byId('sw_s1_przylecial_wielki_smok');
        }
        if (lineIndex === 3) {
            if (['smok', 'miał', 'długi', 'ogon', 'ostre', 'zęby', 'i', 'wielkie', 'skrzydła'].includes(raw)) return byId('sw_s1_smok_cialo');
            if (['ale', 'najbardziej', 'straszny', 'był', 'jego', 'gorący', 'ogień'].includes(raw)) return byId('sw_s1_smok_ogien');
        }
        if (lineIndex === 4) {
            if (['codziennie', 'rano', 'smok', 'wychodził', 'z', 'ciemnej', 'jaskini'].includes(raw)) return byId('sw_s1_codziennie_wychodzil');
            if (['i', 'ryczał', 'bardzo', 'głośno', 'nad', 'całym', 'miastem'].includes(raw)) return byId('sw_s1_ryczal_glosno');
        }
        if (lineIndex === 5) {
            if (['był', 'zawsze', 'głodny', 'bo', 'zjadał', 'białe', 'owce', 'z', 'zielonego', 'pola'].includes(raw)) return byId('sw_s1_glodny_owce');
            if (['i', 'straszył', 'wszystkie', 'dzieci'].includes(raw)) return byId('sw_s1_straszyl_dzieci');
        }
        if (lineIndex === 6) {
            if (['kiedy', 'ludzie', 'słyszeli', 'ryk', 'smoka'].includes(raw)) return byId('sw_s1_slyszeli_ryk');
            if (['szybko', 'biegli', 'do', 'swoich', 'domów', 'i', 'zamykali', 'ciężkie', 'drzwi'].includes(raw)) return byId('sw_s1_szybko_biegli_domy');
        }
        if (lineIndex === 7) {
            if (['nasz', 'zamek', 'jest', 'silny', 'ale', 'nikt', 'nie', 'śpi', 'spokojnie'].includes(raw)) return byId('sw_s1_nikt_nie_spi');
            if (['powiedział', 'smutny', 'król', 'krak'].includes(raw)) return byId('sw_s1_smutny_krol_powiedzial');
        }
        if (lineIndex === 8) {
            if (['kto', 'pokona', 'wielkiego', 'smoka'].includes(raw)) return byId('sw_s1_kto_pokona_smoka');
            if (['i', 'uratuje', 'nasze', 'miasto', 'zapytał', 'głośno', 'król'].includes(raw)) return byId('sw_s1_uratuje_miasto');
        }
    } else if (sectionIndex === 1) {
        if (lineIndex === 0) {
            if (['następnego', 'dnia', 'do', 'zamku', 'przyszedł'].includes(raw)) return byId('sw_s2_nastepnego_dnia_zamek');
            if (['młody', 'odważny', 'szewczyk', 'skuba'].includes(raw)) return byId('sw_s2_mlody_szewczyk_skuba');
        }
        if (lineIndex === 1) {
            if (['wielu', 'silnych', 'rycerzy', 'próbowało', 'walczyć', 'ze', 'smokiem'].includes(raw)) return byId('sw_s2_wielu_rycerzy_walczylo');
            if (['ale', 'nikt', 'nie', 'wygrał'].includes(raw)) return byId('sw_s2_nikt_nie_wygral');
        }
        if (lineIndex === 2) {
            if (['panie', 'królu', 'mam', 'prosty', 'i', 'mądry', 'pomysł'].includes(raw)) return byId('sw_s2_prosty_madry_pomysl');
            if (['powiedział', 'cicho', 'skuba'].includes(raw)) return byId('sw_s2_powiedzial_cicho_skuba');
        }
        if (lineIndex === 3) {
            if (['młody', 'szewczyk', 'wziął', 'białą', 'skórę', 'owcy'].includes(raw)) return byId('sw_s2_biala_skora_owcy');
            if (['i', 'wsypał', 'do', 'środka', 'żółtą', 'siarkę'].includes(raw)) return byId('sw_s2_wsypal_zolta_siarke');
        }
        if (lineIndex === 4) {
            if (['potem', 'dokładnie', 'zaszył', 'skórę', 'grubą', 'nicią'].includes(raw)) return byId('sw_s2_zaszyl_gruba_nicia');
            if (['więc', 'wyglądała', 'jak', 'prawdziwa', 'tłusta', 'owca'].includes(raw)) return byId('sw_s2_jak_prawdziwa_owca');
        }
        if (lineIndex === 5) {
            if (['wieczorem', 'skuba', 'cicho', 'podszedł', 'do', 'ciemnej', 'jaskini'].includes(raw)) return byId('sw_s2_wieczorem_podszedl_jaskinia');
            if (['i', 'położył', 'owcę', 'przed', 'wejściem'].includes(raw)) return byId('sw_s2_polozyl_owce_przed_wejsciem');
        }
        if (lineIndex === 6) {
            if (['rano', 'głodny', 'smok', 'wyszedł', 'ze', 'swojej', 'jaskini'].includes(raw)) return byId('sw_s2_rano_glodny_smok_wyszedl');
            if (['i', 'od', 'razu', 'zobaczył', 'białą', 'owcę'].includes(raw)) return byId('sw_s2_od_razu_zobaczyl_owce');
        }
        if (lineIndex === 7) {
            if (['smok', 'szybko', 'połknął', 'całą', 'owcę', 'razem', 'z', 'gorącą', 'siarką'].includes(raw)) return byId('sw_s2_polknal_owce_z_siarka');
            if (['bo', 'nie', 'myślał', 'o', 'podstępie'].includes(raw)) return byId('sw_s2_nie_myslal_o_podstepie');
        }
        if (lineIndex === 8) {
            if (['nagle', 'w', 'brzuchu', 'smoka', 'zapłonął', 'straszny', 'ogień'].includes(raw)) return byId('sw_s2_ogien_w_brzuchu');
            if (['więc', 'smok', 'zaczął', 'głośno', 'ryczeć'].includes(raw)) return byId('sw_s2_zaczal_glosno_ryczec');
        }
    } else if (sectionIndex === 2) {
        if (lineIndex === 0) {
            if (['smok', 'czuł', 'wielkie', 'pragnienie'].includes(raw)) return byId('sw_s3_wielkie_pragnienie');
            if (['dlatego', 'szybko', 'pobiegł', 'w', 'dół', 'nad', 'szeroką', 'rzekę', 'wisłę'].includes(raw)) return byId('sw_s3_pobiegl_w_dol_wisla');
        }
        if (lineIndex === 1) {
            if (['zaczął', 'pić', 'zimną', 'wodę', 'z', 'rzeki', 'pił', 'i'].includes(raw)) return byId('sw_s3_pic_zimna_wode');
            if (['ale', 'ogień', 'w', 'brzuchu', 'nie', 'gasł'].includes(raw)) return byId('sw_s3_ogien_nie_gasl');
        }
        if (lineIndex === 2) {
            if (['smok', 'wypił', 'prawie', 'połowę', 'rzeki'].includes(raw)) return byId('sw_s3_wypil_polowe_rzeki');
            if (['więc', 'jego', 'zielony', 'brzuch', 'zrobił', 'się', 'ogromny', 'jak', 'góra'].includes(raw)) return byId('sw_s3_brzuch_jak_gora');
        }
        if (lineIndex === 3) {
            if (['nagle', 'rozległ', 'się', 'potężny', 'huk'].includes(raw)) return byId('sw_s3_potezny_huk');
            if (['i', 'wielki', 'smok', 'pękł', 'na', 'tysiąc', 'małych', 'kawałków'].includes(raw)) return byId('sw_s3_smok_pekl_kawalki');
        }
        if (lineIndex === 4) {
            if (['wszyscy', 'ludzie', 'w', 'krakowie', 'wyszli', 'ze', 'swoich', 'domów'].includes(raw)) return byId('sw_s3_ludzie_wyszli_z_domow');
            if (['i', 'radośnie', 'krzyczeli', 'na', 'ulicy'].includes(raw)) return byId('sw_s3_radosnie_krzyczeli');
        }
        if (lineIndex === 5) {
            if (['mądry', 'król', 'krak', 'podziękował', 'odważnemu', 'szewczykowi'].includes(raw)) return byId('sw_s3_krol_podziekowal_szewczykowi');
            if (['i', 'dał', 'mu', 'złoto', 'oraz', 'rękę', 'swojej', 'córki'].includes(raw)) return byId('sw_s3_zloto_i_reka_corki');
        }
        if (lineIndex === 6) {
            if (['w', 'całym', 'mieście', 'odbyła', 'się', 'wielka', 'uczta'].includes(raw)) return byId('sw_s3_wielka_uczta_w_miescie');
            if (['z', 'muzyką', 'tańcem', 'i', 'pysznym', 'jedzeniem'].includes(raw)) return byId('sw_s3_muzyka_taniec_jedzenie');
        }
        if (lineIndex === 7) {
            if (['od', 'tego', 'dnia', 'kraków', 'znów', 'był', 'spokojnym', 'i', 'bezpiecznym', 'miastem'].includes(raw)) return byId('sw_s3_od_tego_dnia_znow');
            if (['nad', 'rzeką', 'wisłą'].includes(raw)) return byId('sw_s3_nad_rzeka_wisla');
        }
        if (lineIndex === 8) {
            if (['a', 'pod', 'zamkiem', 'na', 'wawelu', 'do', 'dziś', 'stoi', 'brązowy', 'pomnik', 'smoka'].includes(raw)) return byId('sw_s3_pod_zamkiem_do_dzis');
            if (['który', 'zionie', 'ogniem'].includes(raw)) return byId('sw_s3_ktory_zionie_ogniem');
        }
    }

    return pool.find(n => Array.isArray(n.matchTokens) && n.matchTokens.includes(raw)) || null;
}
