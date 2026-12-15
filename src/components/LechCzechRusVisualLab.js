/**
 * LechCzechRusVisualLab.js
 *
 * Visuelle forklaringskort (eventyr-illustration + ordløst SVG-diagram-overlay) til
 * "Legenda o Lechu, Czechu i Rusie" (Del 1, Del 2 og Del 3) — 100 % polsk i selve forklaringsboksen, ingen oversættelse.
 * 2 fokuserede hybrid-chunks pr. sætning (54 noder i alt: lcr_s1_1..lcr_s3_18) med vrimlebillede-hotspots og ordløse overlays.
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
// ORDLØSE SVG-DIAGRAM-OVERLAYS — DEL 1 (Puszcza, trzej bracia i rozdroże)
// ============================================================================

const OVERLAY_S1_ANCIENT_FOREST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="20" y1="130" x2="128" y2="130" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 118 122 Q 82 106 48 122" fill="none" stroke="#fde047" stroke-width="2.8"/>
    <polygon points="52,116 42,124 55,125" fill="#fde047"/>
    <circle cx="38" cy="130" r="6" fill="#fde047"/>
    <polygon points="154,140 166,116 178,140" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
    <polygon points="178,140 192,112 206,140" fill="rgba(74,222,128,0.34)" stroke="#4ade80" stroke-width="2"/>
</svg>`;

const OVERLAY_S1_THREE_BROTHERS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="64" cy="121" r="6" fill="#fde047"/><path d="M 52 140 Q 64 128 76 140" fill="none" stroke="#fde047" stroke-width="2.6"/>
    <circle cx="120" cy="119" r="6.5" fill="#38bdf8"/><path d="M 107 140 Q 120 127 133 140" fill="none" stroke="#38bdf8" stroke-width="2.6"/>
    <circle cx="176" cy="121" r="6" fill="#4ade80"/><path d="M 164 140 Q 176 128 188 140" fill="none" stroke="#4ade80" stroke-width="2.6"/>
    <line x1="76" y1="128" x2="104" y2="128" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3,3"/>
    <line x1="136" y1="128" x2="164" y2="128" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3,3"/>
</svg>`;

const OVERLAY_S1_CROWDED_LAND = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <rect x="46" y="114" width="60" height="28" rx="4" fill="rgba(251,146,60,0.18)" stroke="#fb923c" stroke-width="2.2"/>
    <circle cx="60" cy="128" r="4" fill="#fde047"/><circle cx="76" cy="128" r="4" fill="#fde047"/><circle cx="92" cy="128" r="4" fill="#fde047"/>
    <line x1="118" y1="128" x2="156" y2="128" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="154,122 166,128 154,134" fill="#38bdf8"/>
    <circle cx="190" cy="128" r="14" fill="none" stroke="#4ade80" stroke-width="2.4" stroke-dasharray="4,3"/>
</svg>`;

const OVERLAY_S1_FERTILE_SEARCH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="54" cy="126" r="10" fill="none" stroke="#fde047" stroke-width="2.4"/>
    <line x1="62" y1="134" x2="72" y2="142" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="88" y1="128" x2="142" y2="128" stroke="#7ec4ce" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="140,122 152,128 140,134" fill="#7ec4ce"/>
    <path d="M 164 138 Q 186 122 212 138" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2.4"/>
    <circle cx="196" cy="120" r="5" fill="#fde047"/>
</svg>`;

const OVERLAY_S1_LONG_JOURNEY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 28 136 Q 68 114 108 134 T 192 126" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="189,120 202,126 190,133" fill="#fde047"/>
    <circle cx="66" cy="122" r="3" fill="#4ade80"/><circle cx="122" cy="134" r="3" fill="#38bdf8"/><circle cx="164" cy="122" r="3" fill="#4ade80"/>
</svg>`;

const OVERLAY_S1_WAGONS_FAMILIES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <rect x="44" y="116" width="46" height="18" rx="4" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="2.2"/>
    <circle cx="56" cy="138" r="5" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
    <circle cx="78" cy="138" r="5" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
    <line x1="104" y1="128" x2="148" y2="128" stroke="#7ec4ce" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="146,122 158,128 146,134" fill="#7ec4ce"/>
    <circle cx="176" cy="122" r="4.5" fill="#e2e8f0"/><path d="M 168 138 Q 176 128 184 138" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
    <circle cx="198" cy="124" r="4" fill="#86efac"/><path d="M 192 138 Q 198 130 204 138" fill="none" stroke="#86efac" stroke-width="2.2"/>
</svg>`;

const OVERLAY_S1_HARMONY_TRUST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="88" cy="128" r="14" fill="rgba(253,224,71,0.18)" stroke="#fde047" stroke-width="2.2"/>
    <circle cx="120" cy="128" r="14" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.2"/>
    <circle cx="152" cy="128" r="14" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="2.2"/>
</svg>`;

const OVERLAY_S1_CAMPFIRE_COUNCIL = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="68" cy="128" r="7" fill="rgba(126,196,206,0.28)" stroke="#7ec4ce" stroke-width="2.2"/>
    <path d="M 120 112 C 126 118 129 124 129 130 A 9 9 0 1 1 111 130 C 111 124 115 118 120 112 Z" fill="#fb923c" stroke="#fde047" stroke-width="2"/>
    <circle cx="172" cy="128" r="7" fill="rgba(134,239,172,0.28)" stroke="#86efac" stroke-width="2.2"/>
    <line x1="82" y1="128" x2="104" y2="128" stroke="#fde047" stroke-width="2" stroke-dasharray="3,3"/>
    <line x1="136" y1="128" x2="158" y2="128" stroke="#fde047" stroke-width="2" stroke-dasharray="3,3"/>
</svg>`;

const OVERLAY_S1_CROSSROADS_HILL = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 36 142 Q 120 112 204 142" fill="rgba(148,163,184,0.20)" stroke="#cbd5e1" stroke-width="2.4"/>
    <circle cx="120" cy="126" r="7" fill="#fde047" stroke="#0b1326" stroke-width="2"/>
    <circle cx="120" cy="126" r="13" fill="none" stroke="#38bdf8" stroke-width="2"/>
</svg>`;

const OVERLAY_S1_THREE_PATHS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="120" cy="138" r="5" fill="#e2e8f0"/>
    <line x1="120" y1="136" x2="54" y2="116" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="58,111 45,114 54,122" fill="#fde047"/>
    <line x1="120" y1="136" x2="120" y2="112" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="114,116 120,107 126,116" fill="#38bdf8"/>
    <line x1="120" y1="136" x2="186" y2="116" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="182,111 195,114 186,122" fill="#4ade80"/>
</svg>`;

const OVERLAY_S1_ONE_PLACE_NOT_ENOUGH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="72" cy="128" r="14" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="2.4"/>
    <line x1="62" y1="118" x2="82" y2="138" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="98" y1="128" x2="134" y2="128" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="132,122 144,128 132,134" fill="#fde047"/>
    <circle cx="164" cy="128" r="8" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="2"/>
    <circle cx="186" cy="128" r="8" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/>
    <circle cx="208" cy="128" r="8" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
</svg>`;

const OVERLAY_S1_DECISION_SPLIT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="42" y1="128" x2="108" y2="128" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
    <line x1="108" y1="128" x2="178" y2="114" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="175,109 188,113 177,120" fill="#fde047"/>
    <line x1="108" y1="128" x2="184" y2="128" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="182,123 194,128 182,133" fill="#38bdf8"/>
    <line x1="108" y1="128" x2="178" y2="142" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="177,136 188,143 175,146" fill="#4ade80"/>
</svg>`;

const OVERLAY_S1_CZECH_SOUTH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="62" cy="128" r="10" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.4"/>
    <line x1="88" y1="116" x2="150" y2="138" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
    <polygon points="146,131 159,141 143,142" fill="#38bdf8"/>
    <circle cx="190" cy="128" r="9" fill="#fde047"/>
</svg>`;

const OVERLAY_S1_RUS_EAST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="52" cy="128" r="10" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2.4"/>
    <line x1="74" y1="128" x2="174" y2="128" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="172,121 186,128 172,135" fill="#4ade80"/>
    <line x1="196" y1="114" x2="196" y2="142" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3,3"/>
</svg>`;

const OVERLAY_S1_LECH_NORTHWEST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="176" cy="132" r="9" fill="rgba(253,224,71,0.25)" stroke="#fde047" stroke-width="2.4"/>
    <line x1="160" y1="130" x2="66" y2="116" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="71,111 56,115 68,123" fill="#fde047"/>
    <polygon points="36,140 46,120 56,140" fill="rgba(74,222,128,0.30)" stroke="#4ade80" stroke-width="2"/>
</svg>`;

const OVERLAY_S1_UNKNOWN_FORESTS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <polygon points="40,142 54,114 68,142" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
    <polygon points="70,142 86,112 102,142" fill="rgba(74,222,128,0.34)" stroke="#4ade80" stroke-width="2"/>
    <line x1="116" y1="128" x2="156" y2="128" stroke="#fde047" stroke-width="2.8" stroke-dasharray="5,3"/>
    <polygon points="154,122 166,128 154,134" fill="#fde047"/>
    <circle cx="192" cy="128" r="12" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.2"/>
</svg>`;

const OVERLAY_S1_FAREWELL_CROSSROADS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="56" cy="128" r="8" fill="#fde047"/>
    <line x1="72" y1="128" x2="104" y2="128" stroke="#cbd5e1" stroke-width="2.4"/>
    <circle cx="120" cy="128" r="8" fill="#38bdf8"/>
    <line x1="136" y1="128" x2="168" y2="128" stroke="#cbd5e1" stroke-width="2.4"/>
    <circle cx="184" cy="128" r="8" fill="#4ade80"/>
</svg>`;

const OVERLAY_S1_SHARED_MEMORY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="120" cy="138" r="6" fill="#fde047"/>
    <path d="M 120 132 Q 86 116 56 122" fill="none" stroke="#fde047" stroke-width="2.4"/>
    <path d="M 120 132 Q 120 116 120 114" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
    <path d="M 120 132 Q 154 116 184 122" fill="none" stroke="#4ade80" stroke-width="2.4"/>
    <circle cx="56" cy="122" r="4" fill="#fde047"/><circle cx="120" cy="114" r="4" fill="#38bdf8"/><circle cx="184" cy="122" r="4" fill="#4ade80"/>
</svg>`;

// ============================================================================
// ORDLØSE SVG-DIAGRAM-OVERLAYS — DEL 2 (Równina, dąb i biały orzeł)
// ============================================================================

const OVERLAY_S2_THROUGH_WOODS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <polygon points="36,142 48,116 60,142" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
    <polygon points="62,142 74,118 86,142" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
    <line x1="98" y1="128" x2="174" y2="128" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="172,122 184,128 172,134" fill="#fde047"/>
</svg>`;

const OVERLAY_S2_OPEN_PLAIN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="24" y1="138" x2="216" y2="138" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
    <path d="M 38 138 Q 92 122 148 138" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2"/>
    <circle cx="182" cy="120" r="8" fill="#fde047"/>
</svg>`;

const OVERLAY_S2_LAKES_MEADOWS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 32 124 Q 54 116 76 124 T 120 124" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 32 136 Q 54 128 76 136 T 120 136" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 142 138 Q 174 116 208 138" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2.4"/>
</svg>`;

const OVERLAY_S2_ABUNDANCE_NATURE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="58" cy="128" r="10" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="2.2"/>
    <polygon points="108,140 120,114 132,140" fill="rgba(74,222,128,0.3)" stroke="#4ade80" stroke-width="2.2"/>
    <circle cx="182" cy="128" r="10" fill="rgba(253,224,71,0.25)" stroke="#fde047" stroke-width="2.2"/>
</svg>`;

const OVERLAY_S2_CAMP_ON_HILL = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 36 142 Q 120 116 204 142" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="2.2"/>
    <polygon points="102,132 120,114 138,132" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="2.2"/>
</svg>`;

const OVERLAY_S2_EVENING_REST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="28" y1="138" x2="212" y2="138" stroke="#94a3b8" stroke-width="2.2"/>
    <path d="M 96 138 A 24 24 0 0 1 144 138" fill="rgba(251,146,60,0.45)" stroke="#fb923c" stroke-width="2.4"/>
    <line x1="120" y1="109" x2="120" y2="112" stroke="#fde047" stroke-width="2.2"/>
    <line x1="88" y1="122" x2="94" y2="125" stroke="#fde047" stroke-width="2.2"/>
    <line x1="152" y1="122" x2="146" y2="125" stroke="#fde047" stroke-width="2.2"/>
</svg>`;

const OVERLAY_S2_MIGHTY_OAK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <rect x="114" y="128" width="12" height="16" fill="#d97706"/>
    <circle cx="120" cy="121" r="14" fill="rgba(74,222,128,0.30)" stroke="#4ade80" stroke-width="2.4"/>
    <circle cx="104" cy="125" r="9" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="2"/>
    <circle cx="136" cy="125" r="9" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="2"/>
</svg>`;

const OVERLAY_S2_OAK_LANDMARK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="34" y1="140" x2="206" y2="140" stroke="#94a3b8" stroke-width="2"/>
    <line x1="120" y1="140" x2="120" y2="124" stroke="#d97706" stroke-width="5"/>
    <ellipse cx="120" cy="120" rx="28" ry="11" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2.2"/>
    <line x1="60" y1="128" x2="84" y2="124" stroke="#fde047" stroke-width="2.2" stroke-dasharray="3,3"/>
    <line x1="180" y1="128" x2="156" y2="124" stroke="#fde047" stroke-width="2.2" stroke-dasharray="3,3"/>
</svg>`;

const OVERLAY_S2_NEST_IN_BRANCHES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 60 142 L 104 128 L 180 142" fill="none" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>
    <path d="M 90 124 C 90 136 150 136 150 124 Z" fill="rgba(251,191,36,0.30)" stroke="#fbbf24" stroke-width="2.4"/>
    <circle cx="112" cy="122" r="4" fill="#f8fafc"/><circle cx="128" cy="122" r="4" fill="#f8fafc"/>
</svg>`;

const OVERLAY_S2_SAFE_CROWN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 120 110 L 146 117 L 146 130 C 146 138 133 142 120 144 C 107 142 94 138 94 130 L 94 117 Z" fill="rgba(74,222,128,0.20)" stroke="#4ade80" stroke-width="2.4"/>
    <path d="M 106 127 C 106 134 134 134 134 127 Z" fill="#fbbf24"/>
</svg>`;

const OVERLAY_S2_WHITE_EAGLE_RISES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 52 134 Q 86 112 120 126 Q 154 112 188 134" fill="none" stroke="#f8fafc" stroke-width="3.4" stroke-linecap="round"/>
    <line x1="120" y1="142" x2="120" y2="118" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="114,122 120,112 126,122" fill="#fde047"/>
</svg>`;

const OVERLAY_S2_SOARING_WINGS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 42 130 Q 82 110 120 124 Q 158 110 198 130" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round"/>
    <ellipse cx="120" cy="134" rx="54" ry="8" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5,4"/>
</svg>`;

const OVERLAY_S2_RED_SUNSET = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(127, 29, 29, 0.82)"/>
    <line x1="20" y1="138" x2="220" y2="138" stroke="#fca5a5" stroke-width="2.2"/>
    <path d="M 92 138 A 28 28 0 0 1 148 138" fill="#ef4444" stroke="#fde047" stroke-width="2.4"/>
</svg>`;

const OVERLAY_S2_WHITE_ON_RED = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(153, 27, 27, 0.86)"/>
    <path d="M 54 134 Q 88 112 120 126 Q 152 112 186 134" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="120" cy="122" r="4" fill="#fde047"/>
</svg>`;

const OVERLAY_S2_GOOD_OMEN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 42 130 Q 64 116 86 126" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <line x1="100" y1="128" x2="146" y2="128" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="144,122 156,128 144,134" fill="#fde047"/>
    <polygon points="184,113 188,123 199,124 190,131 193,142 184,136 175,142 178,131 169,124 180,123" fill="#fde047"/>
</svg>`;

const OVERLAY_S2_FREEDOM_STRENGTH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 46 132 Q 70 114 94 126" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <path d="M 120 112 L 138 118 L 138 129 C 138 136 129 140 120 142 C 111 140 102 136 102 129 L 102 118 Z" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="2.2"/>
    <circle cx="180" cy="128" r="11" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="2.2"/>
</svg>`;

const OVERLAY_S2_JOURNEY_ENDS_HERE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="34" y1="128" x2="152" y2="128" stroke="#94a3b8" stroke-width="2.8" stroke-dasharray="5,3"/>
    <circle cx="170" cy="128" r="10" fill="#fde047" stroke="#0b1326" stroke-width="2"/>
    <line x1="170" y1="112" x2="170" y2="144" stroke="#38bdf8" stroke-width="2.4"/>
</svg>`;

const OVERLAY_S2_BUILD_SETTLEMENT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="120" y1="112" x2="120" y2="122" stroke="#fde047" stroke-width="2.8"/>
    <polygon points="114,120 120,128 126,120" fill="#fde047"/>
    <rect x="86" y="129" width="68" height="14" fill="rgba(217,119,6,0.34)" stroke="#fbbf24" stroke-width="2.2"/>
    <line x1="100" y1="129" x2="100" y2="143" stroke="#fbbf24" stroke-width="2"/>
    <line x1="140" y1="129" x2="140" y2="143" stroke="#fbbf24" stroke-width="2"/>
</svg>`;

// ============================================================================
// ORDLØSE SVG-DIAGRAM-OVERLAYS — DEL 3 (Gniezno, godło i wspólne korzenie)
// ============================================================================

const OVERLAY_S3_STRONGHOLD_GNIEZNO = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 64 142 V 120 H 78 V 126 H 96 V 116 H 144 V 126 H 162 V 120 H 176 V 142 Z" fill="rgba(217,119,6,0.28)" stroke="#fbbf24" stroke-width="2.4"/>
    <path d="M 110 142 V 130 A 10 10 0 0 1 130 130 V 142" fill="#0b1326" stroke="#fbbf24" stroke-width="2"/>
</svg>`;

const OVERLAY_S3_NAME_FROM_NEST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 42 126 C 42 138 88 138 88 126 Z" fill="rgba(251,191,36,0.30)" stroke="#fbbf24" stroke-width="2.4"/>
    <line x1="102" y1="128" x2="142" y2="128" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="140,122 152,128 140,134" fill="#fde047"/>
    <rect x="162" y="116" width="42" height="24" rx="3" fill="rgba(217,119,6,0.30)" stroke="#fbbf24" stroke-width="2.2"/>
</svg>`;

const OVERLAY_S3_FIRST_CAPITAL = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <polygon points="88,136 96,118 110,128 120,114 130,128 144,118 152,136" fill="rgba(253,224,71,0.30)" stroke="#fde047" stroke-width="2.4" stroke-linejoin="round"/>
    <line x1="86" y1="140" x2="154" y2="140" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;

const OVERLAY_S3_TRADE_GROWTH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <rect x="52" y="130" width="18" height="12" fill="#7ec4ce"/>
    <rect x="82" y="124" width="18" height="18" fill="#38bdf8"/>
    <rect x="112" y="118" width="18" height="24" fill="#4ade80"/>
    <rect x="142" y="112" width="18" height="30" fill="#fde047"/>
    <line x1="172" y1="138" x2="198" y2="114" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="191,113 203,110 199,122" fill="#fde047"/>
</svg>`;

const OVERLAY_S3_EMBLEM_EAGLE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 120 110 L 146 116 L 146 129 C 146 137 133 142 120 144 C 107 142 94 137 94 129 L 94 116 Z" fill="#dc2626" stroke="#fde047" stroke-width="2.4"/>
    <path d="M 102 129 Q 112 119 120 125 Q 128 119 138 129" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
</svg>`;

const OVERLAY_S3_WHITE_RED_BANNERS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <rect x="74" y="114" width="92" height="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
    <rect x="74" y="128" width="92" height="14" fill="#dc2626" stroke="#fca5a5" stroke-width="1.4"/>
</svg>`;

const OVERLAY_S3_CZECH_SOUTH_VALLEY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="56" y1="114" x2="56" y2="134" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
    <polygon points="50,132 56,142 62,132" fill="#38bdf8"/>
    <polygon points="94,142 118,116 142,142" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="2.2"/>
    <polygon points="134,142 162,114 190,142" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="2.2"/>
</svg>`;

const OVERLAY_S3_CZECH_RIVERS_HILLS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 38 134 Q 78 114 118 134 T 198 130" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
    <rect x="104" y="114" width="32" height="14" rx="2" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="2"/>
</svg>`;

const OVERLAY_S3_RUS_EAST_LANDS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="42" y1="128" x2="112" y2="128" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
    <polygon points="110,122 122,128 110,134" fill="#4ade80"/>
    <rect x="134" y="115" width="66" height="26" rx="4" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2.4"/>
</svg>`;

const OVERLAY_S3_RUS_STEPPES_RIVERS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="28" y1="138" x2="212" y2="138" stroke="#4ade80" stroke-width="2.6"/>
    <path d="M 48 126 Q 84 116 120 126 T 192 126" fill="none" stroke="#38bdf8" stroke-width="2.6"/>
    <circle cx="176" cy="116" r="5" fill="#fde047"/>
</svg>`;

const OVERLAY_S3_THREE_NATIONS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="60" cy="128" r="13" fill="rgba(220,38,38,0.28)" stroke="#fca5a5" stroke-width="2.4"/>
    <circle cx="120" cy="128" r="13" fill="rgba(56,189,248,0.26)" stroke="#38bdf8" stroke-width="2.4"/>
    <circle cx="180" cy="128" r="13" fill="rgba(74,222,128,0.26)" stroke="#4ade80" stroke-width="2.4"/>
</svg>`;

const OVERLAY_S3_SLAVIC_KINSHIP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="120" cy="140" r="6" fill="#fde047"/>
    <line x1="120" y1="134" x2="66" y2="118" stroke="#fca5a5" stroke-width="2.6"/>
    <line x1="120" y1="134" x2="120" y2="114" stroke="#38bdf8" stroke-width="2.6"/>
    <line x1="120" y1="134" x2="174" y2="118" stroke="#4ade80" stroke-width="2.6"/>
    <circle cx="66" cy="118" r="5" fill="#fca5a5"/><circle cx="120" cy="114" r="5" fill="#38bdf8"/><circle cx="174" cy="118" r="5" fill="#4ade80"/>
</svg>`;

const OVERLAY_S3_GENERATIONS_MEMORY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="48" cy="128" r="7" fill="#94a3b8"/>
    <line x1="60" y1="128" x2="104" y2="128" stroke="#fde047" stroke-width="2.6"/>
    <circle cx="120" cy="128" r="8" fill="#38bdf8"/>
    <line x1="134" y1="128" x2="176" y2="128" stroke="#fde047" stroke-width="2.6"/>
    <circle cx="192" cy="128" r="9" fill="#fde047"/>
</svg>`;

const OVERLAY_S3_CHRONICLES_IDENTITY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 68 116 Q 100 112 120 118 L 120 140 Q 100 135 68 139 Z" fill="rgba(253,224,71,0.20)" stroke="#fde047" stroke-width="2"/>
    <path d="M 172 116 Q 140 112 120 118 L 120 140 Q 140 135 172 139 Z" fill="rgba(253,224,71,0.20)" stroke="#fde047" stroke-width="2"/>
</svg>`;

const OVERLAY_S3_EAGLE_TODAY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="28" y1="128" x2="112" y2="128" stroke="#94a3b8" stroke-width="2.6"/>
    <circle cx="112" cy="128" r="7" fill="#fde047" stroke="#0b1326" stroke-width="2"/>
    <path d="M 166 111 L 190 117 L 190 129 C 190 136 178 141 166 143 C 154 141 142 136 142 129 L 142 117 Z" fill="#dc2626" stroke="#fde047" stroke-width="2.2"/>
    <path d="M 150 128 Q 158 120 166 125 Q 174 120 182 128" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;

const OVERLAY_S3_HISTORY_TRADITION = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="36" y1="128" x2="192" y2="128" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="190,122 202,128 190,134" fill="#fde047"/>
    <circle cx="62" cy="128" r="5" fill="#cbd5e1"/><circle cx="112" cy="128" r="5" fill="#38bdf8"/><circle cx="162" cy="128" r="6" fill="#fde047"/>
</svg>`;

const OVERLAY_S3_CULTURAL_FOUNDATION = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <rect x="52" y="132" width="136" height="10" rx="2" fill="rgba(253,224,71,0.30)" stroke="#fde047" stroke-width="2"/>
    <rect x="74" y="120" width="20" height="12" fill="rgba(252,165,165,0.35)" stroke="#fca5a5" stroke-width="1.8"/>
    <rect x="110" y="120" width="20" height="12" fill="rgba(56,189,248,0.35)" stroke="#38bdf8" stroke-width="1.8"/>
    <rect x="146" y="120" width="20" height="12" fill="rgba(74,222,128,0.35)" stroke="#4ade80" stroke-width="1.8"/>
</svg>`;

const OVERLAY_S3_TIMELESS_MESSAGE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="64" cy="128" r="11" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="2.2"/>
    <path d="M 100 128 L 140 128" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="138,122 148,128 138,134" fill="#7ec4ce"/>
    <path d="M 164 126 L 182 114 L 200 126 L 200 142 L 164 142 Z" fill="rgba(134,239,172,0.22)" stroke="#86efac" stroke-width="2.2"/>
</svg>`;

export const LECH_CZECH_RUS_VISUAL_NODES = [
    // ========================================================================
    // DEL 1 (scene: 0) — 9 sætninger × 2 chunks = 18 noder (lcr_s1_1..lcr_s1_18)
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'lcr_s1_1',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'W zamierzchłych czasach pośród bezkresnych puszcz Słowiańszczyzny',
        matchTokens: ['zamierzchłych', 'dawnych', 'czasach', 'pośród', 'bezkresnych', 'prastarych', 'puszcz', 'puszczy', 'lasów', 'słowiańszczyzny', 'dawno', 'temu'],
        leftTitle: 'Zamierzchłe czasy w prastarej puszczy (←)',
        leftImg: 'assets/lech_czech_rus_s1/puszcza_wedrowka.svg',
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
        leftImg: 'assets/lech_czech_rus_s1/trzej_bracia.svg',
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
        leftImg: 'assets/lech_czech_rus_s1/wozy_rodziny.svg',
        hybridOverlaySvg: OVERLAY_S1_CROWDED_LAND,
        vrimmelSpot: { x: 24, y: 70, radius: 15, label: 'Liczne rody opuszczają dawną ziemię' }
    },
    {
        id: 'lcr_s1_4',
        scene: 0,
        icon: ICON_COMPASS,
        chipLabel: 'wyruszyli w poszukiwaniu żyznych ziem i bezpiecznej siedziby',
        matchTokens: ['wyruszyli', 'poszukiwaniu', 'szukając', 'żyznych', 'ziem', 'nowych', 'bezpiecznej', 'siedziby', 'osady', 'domu'],
        leftTitle: 'Poszukiwanie żyznych ziem i siedziby (→)',
        leftImg: 'assets/lech_czech_rus_s1/puszcza_wedrowka.svg',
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
        leftImg: 'assets/lech_czech_rus_s1/puszcza_wedrowka.svg',
        hybridOverlaySvg: OVERLAY_S1_LONG_JOURNEY,
        vrimmelSpot: { x: 42, y: 42, radius: 15, label: 'Wędrówka przez gęste bory' }
    },
    {
        id: 'lcr_s1_6',
        scene: 0,
        icon: ICON_PEOPLE,
        chipLabel: 'a za wodzami ciągnęły wozy z dobytkiem, rodziny i stada',
        matchTokens: ['wodzami', 'ciągnęły', 'wozy', 'dobytkiem', 'rodziny', 'stada', 'kobiety', 'dzieci', 'tabor', 'ludzie'],
        leftTitle: 'Wozy z dobytkiem, rodziny i stada (→)',
        leftImg: 'assets/lech_czech_rus_s1/wozy_rodziny.svg',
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
        leftImg: 'assets/lech_czech_rus_s1/trzej_bracia.svg',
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
        leftImg: 'assets/lech_czech_rus_s1/trzej_bracia.svg',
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
        leftImg: 'assets/lech_czech_rus_s1/rozdroze_decyzja.svg',
        hybridOverlaySvg: OVERLAY_S1_CROSSROADS_HILL,
        vrimmelSpot: { x: 64, y: 50, radius: 15, label: 'Wzgórze u wielkiego rozdroża' }
    },
    {
        id: 'lcr_s1_10',
        scene: 0,
        icon: ICON_COMPASS,
        chipLabel: 'skąd otwierały się trzy odmienne szlaki ku horyzontowi',
        matchTokens: ['skąd', 'otwierały', 'trzy', 'odmienne', 'szlaki', 'drogi', 'kierunki', 'horyzontowi', 'horyzont', 'strony', 'świata'],
        leftTitle: 'Trzy odmienne szlaki ku horyzontowi (← ↑ →)',
        leftImg: 'assets/lech_czech_rus_s1/horyzont_drogi.svg',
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
        leftTitle: 'Jedno miejsce nie pomieści wszystkich (≠)',
        leftImg: 'assets/lech_czech_rus_s1/rozdroze_decyzja.svg',
        hybridOverlaySvg: OVERLAY_S1_ONE_PLACE_NOT_ENOUGH,
        vrimmelSpot: { x: 66, y: 60, radius: 15, label: 'Świadomość potrzeby rozdzielenia' }
    },
    {
        id: 'lcr_s1_12',
        scene: 0,
        icon: ICON_ROAD,
        chipLabel: 'i podjęli dojrzałą decyzję o rozdzieleniu swoich dróg',
        matchTokens: ['podjęli', 'dojrzałą', 'decyzję', 'postanowili', 'rozdzieleniu', 'rozdzielić', 'własnych', 'dróg', 'osobno', 'każdy'],
        leftTitle: 'Decyzja o rozdzieleniu dróg braci (→)',
        leftImg: 'assets/lech_czech_rus_s1/rozdroze_decyzja.svg',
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
        leftTitle: 'Czech ruszył na południe (↓)',
        leftImg: 'assets/lech_czech_rus_s1/horyzont_drogi.svg',
        hybridOverlaySvg: OVERLAY_S1_CZECH_SOUTH,
        vrimmelSpot: { x: 78, y: 58, radius: 15, label: 'Szlak Czecha na południe' }
    },
    {
        id: 'lcr_s1_14',
        scene: 0,
        icon: ICON_COMPASS,
        chipLabel: 'Rus natomiast poprowadził swój lud na rozległy wschód',
        matchTokens: ['rus', 'natomiast', 'poprowadził', 'skierował', 'rozległy', 'wschód', 'wschodni', 'niezmierzony', 'stepy', 'równiny'],
        leftTitle: 'Rus poprowadził lud na wschód (→)',
        leftImg: 'assets/lech_czech_rus_s1/horyzont_drogi.svg',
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
        leftTitle: 'Lech ruszył na północ i zachód (←)',
        leftImg: 'assets/lech_czech_rus_s1/trzej_bracia.svg',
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
        leftImg: 'assets/lech_czech_rus_s1/puszcza_wedrowka.svg',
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
        leftImg: 'assets/lech_czech_rus_s1/rozdroze_decyzja.svg',
        hybridOverlaySvg: OVERLAY_S1_FAREWELL_CROSSROADS,
        vrimmelSpot: { x: 74, y: 74, radius: 15, label: 'Pożegnanie braci na rozstaju' }
    },
    {
        id: 'lcr_s1_18',
        scene: 0,
        icon: ICON_BOOK,
        chipLabel: 'obiecując, że nigdy nie zapomną o wspólnym pochodzeniu',
        matchTokens: ['obiecując', 'przysięgając', 'nigdy', 'zapomną', 'pamiętać', 'wspólnym', 'pochodzeniu', 'korzeniach', 'rodowodzie', 'więzi'],
        leftTitle: 'Pamięć o wspólnym pochodzeniu (←)',
        leftImg: 'assets/lech_czech_rus_s1/wozy_rodziny.svg',
        hybridOverlaySvg: OVERLAY_S1_SHARED_MEMORY,
        vrimmelSpot: { x: 82, y: 72, radius: 15, label: 'Obietnica pamięci o korzeniach' }
    },

    // ========================================================================
    // DEL 2 (scene: 1) — 9 sætninger × 2 chunks = 18 noder (lcr_s2_1..lcr_s2_18)
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'lcr_s2_1',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'Po wielu dniach marszu przez nieprzebyte knieje Lech i jego lud',
        matchTokens: ['wielu', 'dniach', 'marszu', 'wędrówki', 'nieprzebyte', 'knieje', 'bory', 'puszczę', 'lech', 'lud', 'drużyna'],
        leftTitle: 'Marsz Lecha przez nieprzebyte knieje (→)',
        leftImg: 'assets/lech_czech_rus_s2/rownina_jeziora.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/rownina_jeziora.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/rownina_jeziora.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/rownina_jeziora.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/zachod_slonca.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/zachod_slonca.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/stary_dab.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/stary_dab.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/gniazdo_znak.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/stary_dab.svg',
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
        leftTitle: 'Biały orzeł wzbił się w niebo (↑)',
        leftImg: 'assets/lech_czech_rus_s2/bialy_orzel.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/bialy_orzel.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/zachod_slonca.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/bialy_orzel.svg',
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
        leftTitle: 'Niezwykły widok jako pomyślny znak (→)',
        leftImg: 'assets/lech_czech_rus_s2/gniazdo_znak.svg',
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
        leftImg: 'assets/lech_czech_rus_s2/bialy_orzel.svg',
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
        leftTitle: 'W tym miejscu kończy się tułaczka (•)',
        leftImg: 'assets/lech_czech_rus_s2/gniazdo_znak.svg',
        hybridOverlaySvg: OVERLAY_S2_JOURNEY_ENDS_HERE,
        vrimmelSpot: { x: 54, y: 74, radius: 15, label: 'Koniec wędrówki i wybór miejsca' }
    },
    {
        id: 'lcr_s2_18',
        scene: 1,
        icon: ICON_CASTLE,
        chipLabel: 'i tu wzniosą gród oraz założą swoją stałą siedzibę',
        matchTokens: ['wzniosą', 'zbudujemy', 'zbudują', 'gród', 'osadę', 'założą', 'stałą', 'siedzibę', 'ojczyznę', 'dom'],
        leftTitle: 'Tu zbudujemy gród i stałą siedzibę (↓)',
        leftImg: 'assets/lech_czech_rus_s2/stary_dab.svg',
        hybridOverlaySvg: OVERLAY_S2_BUILD_SETTLEMENT,
        vrimmelSpot: { x: 64, y: 72, radius: 15, label: 'Miejsce przyszłego grodu' }
    },

    // ========================================================================
    // DEL 3 (scene: 2) — 9 sætninger × 2 chunks = 18 noder (lcr_s3_1..lcr_s3_18)
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'lcr_s3_1',
        scene: 2,
        icon: ICON_CASTLE,
        chipLabel: 'Na wzgórzu otoczonym jeziorami wzniesiono warowny gród',
        matchTokens: ['wzgórzu', 'otoczonym', 'jeziorami', 'wzniesiono', 'zbudowano', 'powstał', 'warowny', 'gród', 'osada', 'wały'],
        leftTitle: 'Warowny gród na wzgórzu wśród jezior',
        leftImg: 'assets/lech_czech_rus_s3/grod_gniezno.svg',
        hybridOverlaySvg: OVERLAY_S3_STRONGHOLD_GNIEZNO,
        vrimmelSpot: { x: 24, y: 54, radius: 16, label: 'Warowny gród Gniezno' }
    },
    {
        id: 'lcr_s3_2',
        scene: 2,
        icon: ICON_NEST,
        chipLabel: 'któremu na pamiątkę orlego gniazda nadano nazwę Gniezno',
        matchTokens: ['pamiątkę', 'orlego', 'gniazda', 'nadano', 'nazwano', 'nazwę', 'gniezno', 'gnieznem', 'pochodzi'],
        leftTitle: 'Nazwa Gniezno od orlego gniazda (→)',
        leftImg: 'assets/lech_czech_rus_s3/grod_gniezno.svg',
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
        leftImg: 'assets/lech_czech_rus_s3/grod_gniezno.svg',
        hybridOverlaySvg: OVERLAY_S3_FIRST_CAPITAL,
        vrimmelSpot: { x: 32, y: 62, radius: 15, label: 'Pierwsza stolica Lecha' }
    },
    {
        id: 'lcr_s3_4',
        scene: 2,
        icon: ICON_CASTLE,
        chipLabel: 'gdzie prężnie rozwijały się rzemiosło, handel i osadnictwo',
        matchTokens: ['prężnie', 'rozwijały', 'rozwój', 'rzemiosło', 'handel', 'osadnictwo', 'rolnictwo', 'kupcy', 'dobrobyt'],
        leftTitle: 'Rozwój rzemiosła, handlu i osadnictwa (↑)',
        leftImg: 'assets/lech_czech_rus_s3/grod_gniezno.svg',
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
        leftImg: 'assets/lech_czech_rus_s3/godlo_orzel.svg',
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
        leftImg: 'assets/lech_czech_rus_s3/godlo_orzel.svg',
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
        leftTitle: 'Czech założył swój kraj na południu (↓)',
        leftImg: 'assets/lech_czech_rus_s3/czech_poludnie.svg',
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
        leftImg: 'assets/lech_czech_rus_s3/czech_poludnie.svg',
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
        leftTitle: 'Rus utworzył rozległe ziemie na wschodzie (→)',
        leftImg: 'assets/lech_czech_rus_s3/rus_wschod.svg',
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
        leftImg: 'assets/lech_czech_rus_s3/rus_wschod.svg',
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
        leftImg: 'assets/lech_czech_rus_s3/wspolne_korzenie.svg',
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
        leftImg: 'assets/lech_czech_rus_s3/wspolne_korzenie.svg',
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
        leftTitle: 'Pamięć przekazywana przez pokolenia (→)',
        leftImg: 'assets/lech_czech_rus_s3/wspolne_korzenie.svg',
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
        leftImg: 'assets/lech_czech_rus_s3/wspolne_korzenie.svg',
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
        leftTitle: 'Biały orzeł symbolem Polski do dziś (→ •)',
        leftImg: 'assets/lech_czech_rus_s3/godlo_orzel.svg',
        hybridOverlaySvg: OVERLAY_S3_EAGLE_TODAY,
        vrimmelSpot: { x: 48, y: 28, radius: 16, label: 'Biały orzeł do dziś symbolem Polski' }
    },
    {
        id: 'lcr_s3_16',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'będąc wyrazem ciągłości historii, godności i narodowej tradycji',
        matchTokens: ['wyrazem', 'ciągłości', 'historii', 'dziejów', 'godności', 'dumy', 'narodowej', 'tradycji', 'niepodległości'],
        leftTitle: 'Ciągłość historii, godności i tradycji (→)',
        leftImg: 'assets/lech_czech_rus_s3/godlo_orzel.svg',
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
        leftImg: 'assets/lech_czech_rus_s3/wspolne_korzenie.svg',
        hybridOverlaySvg: OVERLAY_S3_CULTURAL_FOUNDATION,
        vrimmelSpot: { x: 80, y: 74, radius: 15, label: 'Fundament kulturowej pamięci' }
    },
    {
        id: 'lcr_s3_18',
        scene: 2,
        icon: ICON_CASTLE,
        chipLabel: 'niosąc ponadczasowe przesłanie o wspólnocie, wyborze drogi i domu',
        matchTokens: ['niosąc', 'ponadczasowe', 'przesłanie', 'wspólnocie', 'braterstwie', 'wyborze', 'drogi', 'domu', 'ojczyźnie'],
        leftTitle: 'Przesłanie o wspólnocie, drodze i domu (→)',
        leftImg: 'assets/lech_czech_rus_s3/grod_gniezno.svg',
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
    const raw = token.text.toLowerCase().replace(/[»«.,!?;:—–()"„”]/g, '').trim();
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
