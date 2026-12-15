/**
 * SmokWawelskiVisualLab.js
 *
 * Visuelle forklaringskort (eventyr-illustration + ordløst SVG-diagram-overlay) til
 * "Smok Wawelski" (Del 1, Del 2 og Del 3) — 100 % polsk i selve forklaringsboksen, ingen oversættelse.
 * 2–3 fokuserede hybrid-chunks pr. sætning med vrimlebillede-hotspots og ordløse overlays.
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
// ORDLØSE SVG-DIAGRAM-OVERLAYS — DEL 1 (nederste tredjedel af illustrationen)
// ============================================================================

// 1A. Datid langt tilbage (←)
const OVERLAY_PAST_LEFT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.80)"/>
    <line x1="20" y1="128" x2="214" y2="128" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
    <polygon points="212,122 224,128 212,134" fill="#94a3b8"/>
    <line x1="180" y1="114" x2="180" y2="142" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3,3"/>
    <path d="M 174 120 Q 124 96 76 120" fill="none" stroke="#fde047" stroke-width="3"/>
    <polygon points="80,113 69,122 83,123" fill="#fde047"/>
    <circle cx="66" cy="128" r="7.5" fill="#fde047" stroke="#0b1326" stroke-width="2"/>
    <circle cx="66" cy="128" r="13" fill="none" stroke="#38bdf8" stroke-width="2"/>
</svg>`;

// 1B. Bred flod (↔ bredde + bølger)
const OVERLAY_WIDE_RIVER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.80)"/>
    <path d="M 24 122 Q 54 114 84 122 T 144 122 T 216 122" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
    <path d="M 24 134 Q 54 126 84 134 T 144 134 T 216 134" fill="none" stroke="#7dd3fc" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="48" y1="142" x2="192" y2="142" stroke="#fde047" stroke-width="2.4"/>
    <polygon points="50,138 40,142 50,146" fill="#fde047"/>
    <polygon points="190,138 200,142 190,146" fill="#fde047"/>
</svg>`;

// 1C. Højt oppe på højen (↑ slot over høj)
const OVERLAY_ABOVE_HILL = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.80)"/>
    <path d="M 26 144 Q 120 118 214 144" fill="none" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>
    <path d="M 120 134 L 120 112" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="113,117 120,107 127,117" fill="#fde047"/>
    <rect x="104" y="116" width="32" height="12" rx="2" fill="rgba(253,224,71,0.18)" stroke="#fde047" stroke-width="2"/>
</svg>`;

// 2A. Bo INDE i slottet (Q1-støtte: krone inde i slot + ← datid)
const OVERLAY_LIVE_IN_CASTLE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <path d="M 88 142 L 88 116 L 98 116 L 98 121 L 108 121 L 108 116 L 132 116 L 132 121 L 142 121 L 142 116 L 152 116 L 152 142 Z" fill="rgba(126,196,206,0.22)" stroke="#7ec4ce" stroke-width="2.4" stroke-linejoin="round"/>
    <polygon points="108,137 110,126 116,132 120,124 124,132 130,126 132,137" fill="#fde047" stroke="#0b1326" stroke-width="1.2"/>
    <line x1="66" y1="128" x2="34" y2="128" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="38,122 26,128 38,134" fill="#fde047"/>
</svg>`;

// 2B. Klog konge → roligt og trygt liv
const OVERLAY_PEACE_LINK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.80)"/>
    <polygon points="44,134 47,122 54,128 58,120 62,128 69,122 72,134" fill="#fde047"/>
    <line x1="84" y1="128" x2="148" y2="128" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
    <polygon points="146,122 158,128 146,134" fill="#7ec4ce"/>
    <path d="M 182 115 L 198 121 L 198 131 C 198 137 190 141 182 143 C 174 141 166 137 166 131 L 166 121 Z" fill="rgba(134,239,172,0.22)" stroke="#86efac" stroke-width="2.3"/>
    <polyline points="175,129 180,134 190,123" fill="none" stroke="#86efac" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// 3A. Tæt på floden: mørk, dyb hule (Q1-støtte: flod ↔ mørk hule)
const OVERLAY_NEAR_DARK_CAVE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <path d="M 24 126 Q 42 118 60 126 T 92 126" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
    <path d="M 24 136 Q 42 128 60 136 T 92 136" fill="none" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="102" y1="129" x2="132" y2="129" stroke="#fde047" stroke-width="2.6"/>
    <polygon points="104,124 96,129 104,134" fill="#fde047"/>
    <polygon points="130,124 138,129 130,134" fill="#fde047"/>
    <path d="M 150 144 C 152 114 198 114 200 144 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.6"/>
    <path d="M 162 144 C 164 124 186 124 188 144 Z" fill="#020408" stroke="#475569" stroke-width="1.5"/>
</svg>`;

// 3B. Dragen flyver IND i hulen (Q1-støtte: stor grøn prik/drage ↷ ind i mørk hule)
const OVERLAY_DRAGON_INTO_CAVE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="42" cy="122" r="10" fill="#4ade80" fill-opacity="0.35" stroke="#4ade80" stroke-width="2.6"/>
    <path d="M 56 118 Q 108 102 152 126" fill="none" stroke="#4ade80" stroke-width="3" stroke-dasharray="5,4"/>
    <polygon points="148,119 162,129 145,131" fill="#4ade80"/>
    <path d="M 156 144 C 158 114 208 114 210 144 Z" fill="#090d14" stroke="#fde047" stroke-width="2.4"/>
    <circle cx="183" cy="133" r="6" fill="#4ade80"/>
</svg>`;

// 4A. Kropsdele: lang hale + skarpe tænder + store vinger
const OVERLAY_DRAGON_PARTS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <path d="M 22 132 Q 44 116 66 132 Q 78 140 88 126" fill="none" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>
    <polyline points="104,122 110,136 116,122 122,136 128,122 134,136 140,122" fill="none" stroke="#f8fafc" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 158 134 Q 174 112 190 130 Q 206 112 222 134" fill="none" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
</svg>`;

// 4B. MEST skræmmende = VARME ILD (Q2-støtte: 3 stigende søjler + top-flamme #1!)
const OVERLAY_MOST_SCARY_FIRE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <rect x="36" y="132" width="18" height="10" rx="2" fill="#64748b"/>
    <rect x="64" y="124" width="18" height="18" rx="2" fill="#f59e0b"/>
    <rect x="92" y="114" width="20" height="28" rx="2" fill="#ef4444" stroke="#fde047" stroke-width="2"/>
    <line x1="122" y1="128" x2="152" y2="128" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="150,122 162,128 150,134" fill="#fde047"/>
    <path d="M 186 111 C 194 120 202 124 202 133 A 14 14 0 1 1 174 133 C 174 126 179 122 182 118 C 181 124 185 126 187 126 C 185 121 185 115 186 111 Z" fill="#fb923c" stroke="#fde047" stroke-width="2"/>
</svg>`;

// 5A. Hver morgen UD af den mørke hule (Q1-støtte: gentagne morgener + pil UD af hulen)
const OVERLAY_DAILY_OUT_CAVE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="32" cy="128" r="5" fill="#fde047"/>
    <circle cx="52" cy="128" r="5" fill="#fde047"/>
    <circle cx="72" cy="128" r="5" fill="#fde047"/>
    <path d="M 98 144 C 100 116 144 116 146 144 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="126" y1="130" x2="196" y2="130" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="193,123 207,130 193,137" fill="#4ade80"/>
</svg>`;

// 5B. Brøler MEGET HØJT over hele byen
const OVERLAY_LOUD_ROAR_CITY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="48" cy="128" r="7" fill="#fb923c"/>
    <path d="M 66 119 A 14 14 0 0 1 66 137" fill="none" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 82 114 A 22 22 0 0 1 82 142" fill="none" stroke="#fb923c" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 100 110 A 30 30 0 0 1 100 146" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="136,136 148,124 160,136" fill="none" stroke="#cbd5e1" stroke-width="2"/>
    <polygon points="164,136 176,124 188,136" fill="none" stroke="#cbd5e1" stroke-width="2"/>
    <polygon points="192,136 204,124 216,136" fill="none" stroke="#cbd5e1" stroke-width="2"/>
</svg>`;

// 6A. Altid sulten → spiser hvide får fra grøn mark
const OVERLAY_HUNGRY_SHEEP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <path d="M 38 128 C 38 119 52 119 56 128 C 60 137 74 137 74 128 C 74 119 60 119 56 128 C 52 137 38 137 38 128 Z" fill="none" stroke="#fde047" stroke-width="2.5"/>
    <line x1="88" y1="128" x2="126" y2="128" stroke="#fb923c" stroke-width="3" stroke-linecap="round"/>
    <polygon points="124,122 136,128 124,134" fill="#fb923c"/>
    <line x1="142" y1="139" x2="216" y2="139" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
    <circle cx="156" cy="128" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
    <circle cx="180" cy="128" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
    <circle cx="204" cy="128" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
</svg>`;

// 6B. Skræmte alle børnene (! + små figurer)
const OVERLAY_SCARED_CHILDREN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="56" cy="128" r="14" fill="rgba(239,68,68,0.25)" stroke="#ef4444" stroke-width="2.5"/>
    <line x1="56" y1="120" x2="56" y2="130" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <circle cx="56" cy="136" r="2" fill="#fde047"/>
    <line x1="80" y1="128" x2="118" y2="128" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="116,122 128,128 116,134" fill="#ef4444"/>
    <circle cx="150" cy="121" r="5" fill="#e2e8f0"/><path d="M 142 138 Q 150 128 158 138" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
    <circle cx="176" cy="121" r="5" fill="#e2e8f0"/><path d="M 168 138 Q 176 128 184 138" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
    <circle cx="202" cy="121" r="5" fill="#e2e8f0"/><path d="M 194 138 Q 202 128 210 138" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
</svg>`;

// 7A. Når de HØRTE dragens brøl (lydbølger → reaktion)
const OVERLAY_HEAR_ROAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <path d="M 46 118 A 14 14 0 0 1 46 138" fill="none" stroke="#fb923c" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 62 113 A 22 22 0 0 1 62 143" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
    <line x1="84" y1="128" x2="146" y2="128" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="144,122 156,128 144,134" fill="#fde047"/>
    <circle cx="176" cy="128" r="9" fill="none" stroke="#7ec4ce" stroke-width="2.5"/>
    <circle cx="202" cy="128" r="9" fill="none" stroke="#7ec4ce" stroke-width="2.5"/>
</svg>`;

// 7B. Løb hurtigt ind i husene og lukkede tunge døre
const OVERLAY_FAST_INSIDE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <line x1="28" y1="122" x2="62" y2="122" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="20" y1="132" x2="56" y2="132" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M 74 128 L 138 128" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="135,121 148,128 135,135" fill="#fde047"/>
    <rect x="158" y="114" width="38" height="28" rx="3" fill="none" stroke="#e2e8f0" stroke-width="2.5"/>
    <line x1="158" y1="114" x2="158" y2="142" stroke="#f87171" stroke-width="4.5"/>
</svg>`;

// 8A. Stærkt slot ≠ INGEN sover roligt (Q3-støtte: skjold ✓ ≠ krydset måne ✕)
const OVERLAY_STRONG_BUT_NO_SLEEP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 54 114 L 70 120 L 70 130 C 70 136 62 140 54 143 C 46 140 38 136 38 130 L 38 120 Z" fill="rgba(134,239,172,0.22)" stroke="#86efac" stroke-width="2.4"/>
    <line x1="106" y1="123" x2="128" y2="123" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="106" y1="133" x2="128" y2="133" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="123" y1="117" x2="111" y2="139" stroke="#fde047" stroke-width="2.5"/>
    <path d="M 184 116 A 12 12 0 1 0 194 136 A 9 9 0 1 1 184 116 Z" fill="#fde047" opacity="0.85"/>
    <circle cx="182" cy="128" r="15" fill="none" stroke="#ef4444" stroke-width="2.8"/>
    <line x1="171" y1="117" x2="193" y2="139" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
</svg>`;

// 8B. Trist konge sagde (Q3-støtte: krone + trist ansigt + taleboble + ← datid)
const OVERLAY_SAD_KING_SAID = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="64" y1="128" x2="32" y2="128" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="36,122 24,128 36,134" fill="#94a3b8"/>
    <polygon points="108,116 110,109 116,113 120,108 124,113 130,109 132,116" fill="#fde047"/>
    <circle cx="120" cy="130" r="13" fill="rgba(148,163,184,0.18)" stroke="#7ec4ce" stroke-width="2.4"/>
    <circle cx="115" cy="127" r="1.8" fill="#e2e8f0"/>
    <circle cx="125" cy="127" r="1.8" fill="#e2e8f0"/>
    <path d="M 114 136 Q 120 131 126 136" fill="none" stroke="#f87171" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 148 120 L 194 120 L 194 136 L 160 136 L 148 142 Z" fill="rgba(126,196,206,0.16)" stroke="#7ec4ce" stroke-width="2"/>
</svg>`;

// 9A. Hvem besejrer den store drage? (Q3-støtte: ?-helt → overvinder drage i fremtiden)
const OVERLAY_WHO_DEFEATS_DRAGON = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="54" cy="128" r="14" fill="rgba(253,224,71,0.2)" stroke="#fde047" stroke-width="2.5"/>
    <path d="M 49 124 C 49 119 59 119 59 124 C 59 127 54 128 54 131" fill="none" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="54" cy="136" r="1.8" fill="#fde047"/>
    <line x1="78" y1="128" x2="146" y2="128" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
    <polygon points="144,122 156,128 144,134" fill="#7ec4ce"/>
    <circle cx="184" cy="128" r="13" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2.4"/>
    <line x1="175" y1="119" x2="193" y2="137" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="193" y1="119" x2="175" y2="137" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>
</svg>`;

// 9B. Og redder vores by? (fremtid → + beskyttende skjold over byen)
const OVERLAY_SAVE_OUR_CITY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="26" y1="128" x2="128" y2="128" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="58" y1="116" x2="58" y2="140" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3,3"/>
    <path d="M 64 122 Q 96 106 126 122" fill="none" stroke="#7ec4ce" stroke-width="2.8"/>
    <polygon points="122,116 135,124 120,126" fill="#7ec4ce"/>
    <path d="M 176 112 L 200 119 L 200 131 C 200 138 188 142 176 144 C 164 142 152 138 152 131 L 152 119 Z" fill="rgba(126,196,206,0.22)" stroke="#86efac" stroke-width="2.4"/>
    <polygon points="164,134 176,122 188,134" fill="none" stroke="#fde047" stroke-width="2.2"/>
</svg>`;

// ============================================================================
// ORDLØSE SVG-DIAGRAM-OVERLAYS — DEL 2 (Skubas list)
// ============================================================================

// S2-0A. Næste dag → hen til slottet
const OVERLAY_S2_NEXT_DAY_CASTLE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="38" cy="128" r="8" fill="#64748b"/>
    <path d="M 52 124 Q 76 110 100 124" fill="none" stroke="#fde047" stroke-width="2.6"/>
    <polygon points="97,118 108,126 95,128" fill="#fde047"/>
    <circle cx="118" cy="128" r="9" fill="#fde047"/>
    <line x1="134" y1="128" x2="162" y2="128" stroke="#7ec4ce" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="160,122 170,128 160,134" fill="#7ec4ce"/>
    <path d="M 176 142 L 176 118 L 184 118 L 184 123 L 194 123 L 194 118 L 204 118 L 204 123 L 214 123 L 214 118 L 222 118 L 222 142 Z" fill="rgba(126,196,206,0.22)" stroke="#7ec4ce" stroke-width="2.2"/>
</svg>`;

// S2-0B. Ung, modig skomager Skuba (stjerne-skjold)
const OVERLAY_S2_BRAVE_SHOEMAKER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="62" cy="121" r="6" fill="#fde047"/>
    <path d="M 50 140 Q 62 128 74 140" fill="none" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="88" y1="128" x2="134" y2="128" stroke="#86efac" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="132,122 144,128 132,134" fill="#86efac"/>
    <path d="M 176 113 L 196 119 L 196 130 C 196 137 186 141 176 143 C 166 141 156 137 156 130 L 156 119 Z" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="2.4"/>
    <polygon points="176,120 179,126 185,127 180,131 182,137 176,134 170,137 172,131 167,127 173,126" fill="#fde047"/>
</svg>`;

// S2-1A. Mange stærke riddere kæmpede mod dragen
const OVERLAY_S2_KNIGHTS_FIGHT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="38" cy="122" r="5" fill="#cbd5e1"/><path d="M 30 138 Q 38 128 46 138" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
    <circle cx="60" cy="122" r="5" fill="#cbd5e1"/><path d="M 52 138 Q 60 128 68 138" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
    <circle cx="82" cy="122" r="5" fill="#cbd5e1"/><path d="M 74 138 Q 82 128 90 138" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
    <line x1="102" y1="128" x2="152" y2="128" stroke="#fb923c" stroke-width="3" stroke-linecap="round"/>
    <polygon points="150,122 162,128 150,134" fill="#fb923c"/>
    <circle cx="190" cy="128" r="13" fill="rgba(74,222,128,0.25)" stroke="#4ade80" stroke-width="2.6"/>
</svg>`;

// S2-1B. Men INGEN vandt (≠ krydset sejrskrone/pokal)
const OVERLAY_S2_NOBODY_WON = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="56" y1="123" x2="80" y2="123" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="56" y1="133" x2="80" y2="133" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="74" y1="116" x2="62" y2="140" stroke="#fde047" stroke-width="2.6"/>
    <polygon points="146,136 149,122 156,129 162,118 168,129 175,122 178,136" fill="#fde047" opacity="0.65"/>
    <circle cx="162" cy="128" r="16" fill="none" stroke="#ef4444" stroke-width="2.8"/>
    <line x1="150" y1="116" x2="174" y2="140" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
</svg>`;

// S2-2A. Enkel og klog idé (lysende pære/gnist)
const OVERLAY_S2_SMART_IDEA = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="120" cy="126" r="11" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="2.6"/>
    <line x1="115" y1="141" x2="125" y2="141" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="120" y1="109" x2="120" y2="112" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="94" y1="126" x2="102" y2="126" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="138" y1="126" x2="146" y2="126" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="100" y1="114" x2="106" y2="118" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="140" y1="114" x2="134" y2="118" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
</svg>`;

// S2-2B. Sagde stille Skuba (lille stille lydbølge + ← datid)
const OVERLAY_S2_QUIET_SPOKE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <line x1="68" y1="128" x2="36" y2="128" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="40,122 28,128 40,134" fill="#94a3b8"/>
    <circle cx="106" cy="128" r="9" fill="rgba(126,196,206,0.22)" stroke="#7ec4ce" stroke-width="2.4"/>
    <path d="M 126 123 A 8 8 0 0 1 126 133" fill="none" stroke="#7ec4ce" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3,2"/>
    <path d="M 146 121 L 194 121 L 194 135 L 158 135 L 146 141 Z" fill="rgba(126,196,206,0.14)" stroke="#7ec4ce" stroke-width="2"/>
</svg>`;

// S2-3A. Tog hvidt fåreskind
const OVERLAY_S2_TAKE_SHEEPSKIN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="54" cy="128" r="9" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="2.4"/>
    <line x1="72" y1="128" x2="128" y2="128" stroke="#7ec4ce" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="126,122 138,128 126,134" fill="#7ec4ce"/>
    <path d="M 152 132 C 150 120 162 114 174 118 C 184 113 198 118 198 128 C 202 136 190 142 178 139 C 166 143 152 139 152 132 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
</svg>`;

// S2-3B. Hældte gul svovl IND i midten (↓ gule korn i midten)
const OVERLAY_S2_POUR_SULFUR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 90 136 C 88 122 104 116 120 118 C 136 116 152 122 150 136 C 148 143 92 143 90 136 Z" fill="rgba(248,250,252,0.18)" stroke="#f8fafc" stroke-width="2.2"/>
    <line x1="120" y1="108" x2="120" y2="126" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="114,123 120,132 126,123" fill="#fde047"/>
    <circle cx="110" cy="135" r="3.2" fill="#facc15"/>
    <circle cx="120" cy="136" r="3.6" fill="#fde047"/>
    <circle cx="130" cy="135" r="3.2" fill="#facc15"/>
</svg>`;

// S2-4A. Syede skindet omhyggeligt med tyk tråd (sting-linje)
const OVERLAY_S2_SEW_THREAD = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <line x1="36" y1="128" x2="196" y2="128" stroke="#f8fafc" stroke-width="2" stroke-dasharray="6,4"/>
    <line x1="56" y1="118" x2="66" y2="138" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <line x1="88" y1="118" x2="98" y2="138" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <line x1="120" y1="118" x2="130" y2="138" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <line x1="152" y1="118" x2="162" y2="138" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="196,124 212,128 196,132" fill="#7ec4ce"/>
</svg>`;

// S2-4B. Så ud som et ægte, fedt får (≈ lighed)
const OVERLAY_S2_LIKE_REAL_SHEEP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <ellipse cx="64" cy="128" rx="22" ry="12" fill="rgba(248,250,252,0.22)" stroke="#f8fafc" stroke-width="2.2" stroke-dasharray="4,3"/>
    <circle cx="64" cy="128" r="5" fill="#fde047"/>
    <path d="M 106 124 Q 113 119 120 124 T 134 124" fill="none" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 106 133 Q 113 128 120 133 T 134 133" fill="none" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="176" cy="128" rx="22" ry="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
    <circle cx="196" cy="125" r="5" fill="#1e293b"/>
</svg>`;

// S2-5A. Om aftenen gik Skuba stille hen til den mørke hule
const OVERLAY_S2_EVENING_APPROACH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 42 116 A 11 11 0 1 0 51 135 A 8.5 8.5 0 1 1 42 116 Z" fill="#fde047"/>
    <circle cx="76" cy="130" r="3" fill="#7ec4ce"/>
    <circle cx="96" cy="126" r="3" fill="#7ec4ce"/>
    <circle cx="116" cy="130" r="3" fill="#7ec4ce"/>
    <line x1="128" y1="128" x2="152" y2="128" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="150,122 160,128 150,134" fill="#7ec4ce"/>
    <path d="M 166 144 C 168 115 212 115 214 144 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.4"/>
</svg>`;

// S2-5B. Lagde fåret FORAN indgangen
const OVERLAY_S2_PLACE_IN_FRONT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <path d="M 134 144 C 136 114 196 114 198 144 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.4"/>
    <ellipse cx="94" cy="134" rx="16" ry="9" fill="#f8fafc" stroke="#fde047" stroke-width="2.2"/>
    <line x1="94" y1="112" x2="94" y2="122" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="89,119 94,126 99,119" fill="#fde047"/>
</svg>`;

// S2-6A. Om morgenen kom den sultne drage UD af hulen
const OVERLAY_S2_MORNING_EXIT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="44" cy="128" r="9" fill="#fde047"/>
    <line x1="44" y1="113" x2="44" y2="116" stroke="#fde047" stroke-width="2"/>
    <line x1="44" y1="140" x2="44" y2="143" stroke="#fde047" stroke-width="2"/>
    <line x1="29" y1="128" x2="32" y2="128" stroke="#fde047" stroke-width="2"/>
    <line x1="56" y1="128" x2="59" y2="128" stroke="#fde047" stroke-width="2"/>
    <path d="M 86 144 C 88 115 134 115 136 144 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="118" y1="130" x2="190" y2="130" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="187,123 201,130 187,137" fill="#4ade80"/>
</svg>`;

// S2-6B. Og så med det samme det hvide får (øje → hvidt får)
const OVERLAY_S2_SAW_SHEEP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <path d="M 32 128 Q 52 114 72 128 Q 52 142 32 128 Z" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2.4"/>
    <circle cx="52" cy="128" r="5" fill="#fde047"/>
    <line x1="82" y1="128" x2="148" y2="128" stroke="#fde047" stroke-width="2.8" stroke-dasharray="5,3"/>
    <polygon points="146,122 158,128 146,134" fill="#fde047"/>
    <ellipse cx="186" cy="128" rx="16" ry="10" fill="#f8fafc" stroke="#7ec4ce" stroke-width="2"/>
</svg>`;

// S2-7A. Slugte hele fåret sammen med varm svovl
const OVERLAY_S2_SWALLOW_SULFUR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <ellipse cx="58" cy="128" rx="16" ry="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
    <circle cx="58" cy="128" r="5" fill="#facc15"/>
    <line x1="84" y1="128" x2="142" y2="128" stroke="#fb923c" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="140,121 153,128 140,135" fill="#fb923c"/>
    <circle cx="184" cy="128" r="16" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="2.6"/>
    <circle cx="184" cy="128" r="6" fill="#facc15"/>
</svg>`;

// S2-7B. For den tænkte ikke på en fælde/list
const OVERLAY_S2_NO_TRAP_THOUGHT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="62" cy="128" r="12" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2.4"/>
    <circle cx="88" cy="132" r="3" fill="#94a3b8"/>
    <circle cx="102" cy="128" r="4" fill="#94a3b8"/>
    <ellipse cx="152" cy="128" rx="28" ry="14" fill="rgba(148,163,184,0.16)" stroke="#cbd5e1" stroke-width="2"/>
    <path d="M 147 124 C 147 119 157 119 157 124 C 157 127 152 128 152 131" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="152" cy="136" r="1.8" fill="#fde047"/>
    <line x1="136" y1="116" x2="168" y2="140" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
</svg>`;

// S2-8A. Pludselig brød en forfærdelig ild ud i dragens mave
const OVERLAY_S2_FIRE_IN_BELLY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="120" cy="128" r="17" fill="rgba(74,222,128,0.20)" stroke="#4ade80" stroke-width="2.6"/>
    <path d="M 120 114 C 126 121 131 124 131 131 A 11 11 0 1 1 109 131 C 109 125 113 122 116 119 C 115 123 118 125 120 125 C 119 121 119 117 120 114 Z" fill="#fb923c" stroke="#fde047" stroke-width="1.8"/>
    <line x1="84" y1="128" x2="96" y2="128" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="144" y1="128" x2="156" y2="128" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;

// S2-8B. Så dragen begyndte at brøle højt
const OVERLAY_S2_BEGAN_ROAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 48 114 C 54 121 58 124 58 131 A 10 10 0 1 1 38 131 C 38 125 42 122 45 119 Z" fill="#fb923c" stroke="#fde047" stroke-width="1.8"/>
    <line x1="70" y1="128" x2="104" y2="128" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="102,122 112,128 102,134" fill="#fde047"/>
    <circle cx="128" cy="128" r="7" fill="#ef4444"/>
    <path d="M 146 119 A 14 14 0 0 1 146 137" fill="none" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 164 114 A 22 22 0 0 1 164 142" fill="none" stroke="#fb923c" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 182 110 A 30 30 0 0 1 182 146" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>
</svg>`;

// ============================================================================
// ORDLØSE SVG-DIAGRAM-OVERLAYS — DEL 3 (Dragen ved Wisła og festen)
// ============================================================================

// S3-0A. Dragen følte stor tørst (ild → stor vanddråbe)
const OVERLAY_S3_GREAT_THIRST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 60 114 C 66 121 71 124 71 131 A 11 11 0 1 1 49 131 C 49 125 53 122 56 119 Z" fill="#fb923c" stroke="#fde047" stroke-width="1.8"/>
    <line x1="86" y1="128" x2="140" y2="128" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
    <polygon points="138,122 150,128 138,134" fill="#38bdf8"/>
    <path d="M 178 112 L 166 129 A 12 12 0 1 0 190 129 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/>
</svg>`;

// S3-0B. Løb hurtigt NED til den brede flod Wisła (↘ bølger)
const OVERLAY_S3_RAN_DOWN_RIVER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <line x1="36" y1="114" x2="108" y2="134" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="104,126 118,137 100,139" fill="#fde047"/>
    <path d="M 124 124 Q 148 116 172 124 T 218 124" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
    <path d="M 124 136 Q 148 128 172 136 T 218 136" fill="none" stroke="#7dd3fc" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;

// S3-1A. Begyndte at drikke koldt vand — drak og drak
const OVERLAY_S3_DRANK_AND_DRANK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <path d="M 46 117 L 39 128 A 7 7 0 1 0 53 128 Z" fill="#38bdf8"/>
    <path d="M 78 117 L 71 128 A 7 7 0 1 0 85 128 Z" fill="#7dd3fc"/>
    <path d="M 110 117 L 103 128 A 7 7 0 1 0 117 128 Z" fill="#38bdf8"/>
    <line x1="128" y1="128" x2="162" y2="128" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
    <polygon points="160,122 172,128 160,134" fill="#38bdf8"/>
    <circle cx="196" cy="128" r="13" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="2.5"/>
</svg>`;

// S3-1B. Men ilden i maven gik IKKE ud (vand ≠ ild fortsætter)
const OVERLAY_S3_FIRE_DID_NOT_STOP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 56 115 L 46 130 A 10 10 0 1 0 66 130 Z" fill="#38bdf8"/>
    <line x1="104" y1="123" x2="128" y2="123" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="104" y1="133" x2="128" y2="133" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="122" y1="116" x2="110" y2="140" stroke="#fde047" stroke-width="2.5"/>
    <path d="M 178 112 C 185 120 191 124 191 132 A 13 13 0 1 1 165 132 C 165 125 170 122 173 118 Z" fill="#ef4444" stroke="#fde047" stroke-width="2"/>
</svg>`;

// S3-2A. Dragen drak næsten halvdelen af floden (vandstand halveret)
const OVERLAY_S3_HALF_RIVER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <rect x="34" y="118" width="172" height="20" rx="5" fill="rgba(148,163,184,0.16)" stroke="#94a3b8" stroke-width="2"/>
    <rect x="36" y="120" width="84" height="16" rx="4" fill="#38bdf8"/>
    <line x1="120" y1="112" x2="120" y2="144" stroke="#fde047" stroke-width="2.6" stroke-dasharray="3,2"/>
</svg>`;

// S3-2B. Så hans grønne mave blev enorm som et bjerg
const OVERLAY_S3_BELLY_MOUNTAIN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="44" cy="130" r="8" fill="rgba(74,222,128,0.35)" stroke="#4ade80" stroke-width="2"/>
    <line x1="62" y1="130" x2="90" y2="130" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="88,124 98,130 88,136" fill="#fde047"/>
    <circle cx="122" cy="128" r="16" fill="rgba(74,222,128,0.38)" stroke="#4ade80" stroke-width="2.6"/>
    <polygon points="164,142 188,112 212,142" fill="rgba(148,163,184,0.28)" stroke="#e2e8f0" stroke-width="2.4" stroke-linejoin="round"/>
</svg>`;

// S3-3A. Pludselig lød et mægtigt brag (eksplosions-stjerne + chokbølger)
const OVERLAY_S3_HUGE_BANG = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <polygon points="120,111 125,121 137,118 130,128 138,137 125,135 120,145 115,135 102,137 110,128 103,118 115,121" fill="#fde047" stroke="#ef4444" stroke-width="2"/>
    <path d="M 86 116 A 20 20 0 0 0 86 140" fill="none" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 154 116 A 20 20 0 0 1 154 140" fill="none" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 68 112 A 28 28 0 0 0 68 144" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 172 112 A 28 28 0 0 1 172 144" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;

// S3-3B. Og den store drage sprængtes i tusind små stykker!
const OVERLAY_S3_BURST_PIECES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="52" cy="128" r="14" fill="rgba(74,222,128,0.25)" stroke="#4ade80" stroke-width="2.4" stroke-dasharray="4,3"/>
    <line x1="76" y1="128" x2="112" y2="128" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="110,122 122,128 110,134" fill="#fde047"/>
    <circle cx="146" cy="118" r="4" fill="#4ade80"/>
    <circle cx="166" cy="126" r="3.5" fill="#4ade80"/>
    <circle cx="152" cy="138" r="3.5" fill="#4ade80"/>
    <circle cx="182" cy="116" r="3" fill="#4ade80"/>
    <circle cx="196" cy="128" r="4" fill="#4ade80"/>
    <circle cx="178" cy="138" r="3.5" fill="#4ade80"/>
    <circle cx="210" cy="119" r="3" fill="#fde047"/>
</svg>`;

// S3-4A. Alle mennesker i Kraków gik UD af deres huse
const OVERLAY_S3_CAME_OUT_HOMES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <path d="M 42 124 L 62 112 L 82 124 L 82 142 L 42 142 Z" fill="rgba(126,196,206,0.18)" stroke="#e2e8f0" stroke-width="2.2"/>
    <rect x="57" y="128" width="10" height="14" fill="#fde047" opacity="0.65"/>
    <line x1="92" y1="128" x2="146" y2="128" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>
    <polygon points="144,122 156,128 144,134" fill="#86efac"/>
    <circle cx="176" cy="122" r="4.5" fill="#fde047"/><path d="M 169 138 Q 176 128 183 138" fill="none" stroke="#fde047" stroke-width="2.2"/>
    <circle cx="198" cy="122" r="4.5" fill="#fde047"/><path d="M 191 138 Q 198 128 205 138" fill="none" stroke="#fde047" stroke-width="2.2"/>
</svg>`;

// S3-4B. Og råbte glædeligt på gaden (arme i vejret + stråler)
const OVERLAY_S3_CHEERED_STREET = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="74" cy="124" r="5" fill="#fde047"/><path d="M 62 116 L 74 130 L 86 116" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="120" cy="124" r="5" fill="#86efac"/><path d="M 108 116 L 120 130 L 132 116" fill="none" stroke="#86efac" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="166" cy="124" r="5" fill="#7ec4ce"/><path d="M 154 116 L 166 130 L 178 116" fill="none" stroke="#7ec4ce" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="40" y1="142" x2="200" y2="142" stroke="#94a3b8" stroke-width="2"/>
</svg>`;

// S3-5A. Den kloge kong Krak takkede den modige skomager
const OVERLAY_S3_KING_THANKED = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <polygon points="44,136 47,122 54,129 59,119 64,129 71,122 74,136" fill="#fde047"/>
    <line x1="86" y1="128" x2="148" y2="128" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>
    <polygon points="146,122 158,128 146,134" fill="#86efac"/>
    <circle cx="184" cy="128" r="13" fill="rgba(134,239,172,0.22)" stroke="#86efac" stroke-width="2.4"/>
    <polyline points="177,128 182,133 192,122" fill="none" stroke="#fde047" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// S3-5B. Og gav ham guld samt sin datters hånd
const OVERLAY_S3_GOLD_AND_DAUGHTER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="62" cy="130" r="9" fill="#facc15" stroke="#fef08a" stroke-width="2"/>
    <circle cx="80" cy="126" r="9" fill="#eab308" stroke="#fef08a" stroke-width="2"/>
    <line x1="108" y1="128" x2="128" y2="128" stroke="#cbd5e1" stroke-width="2.4"/>
    <line x1="118" y1="118" x2="118" y2="138" stroke="#cbd5e1" stroke-width="2.4"/>
    <path d="M 176 138 C 162 129 158 118 167 115 C 172 113 176 117 176 120 C 176 117 180 113 185 115 C 194 118 190 129 176 138 Z" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.8"/>
</svg>`;

// S3-6A. I hele byen fandt en stor fest sted (vimpler over byen)
const OVERLAY_S3_GREAT_FEAST = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <path d="M 24 116 Q 120 132 216 116" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <polygon points="56,121 68,122 62,134" fill="#fde047"/>
    <polygon points="94,124 106,125 100,137" fill="#38bdf8"/>
    <polygon points="134,125 146,124 140,137" fill="#f472b6"/>
    <polygon points="172,122 184,121 178,134" fill="#86efac"/>
</svg>`;

// S3-6B. Med musik, dans og lækker mad
const OVERLAY_S3_MUSIC_DANCE_FOOD = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="52" cy="136" r="5" fill="#fde047"/><line x1="57" y1="136" x2="57" y2="116" stroke="#fde047" stroke-width="2.4"/>
    <circle cx="74" cy="133" r="5" fill="#fde047"/><line x1="79" y1="133" x2="79" y2="113" stroke="#fde047" stroke-width="2.4"/>
    <line x1="57" y1="116" x2="79" y2="113" stroke="#fde047" stroke-width="3"/>
    <path d="M 106 134 Q 120 116 134 134 T 158 124" fill="none" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M 178 134 L 210 134 A 16 12 0 0 1 178 134 Z" fill="#fb923c" stroke="#fde047" stroke-width="2"/>
    <line x1="174" y1="134" x2="214" y2="134" stroke="#e2e8f0" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;

// S3-7A. Fra den dag var Kraków igen en rolig og tryg by
const OVERLAY_S3_FROM_THAT_DAY_SAFE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <circle cx="48" cy="128" r="6" fill="#fde047"/>
    <line x1="58" y1="128" x2="134" y2="128" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>
    <polygon points="132,122 144,128 132,134" fill="#86efac"/>
    <path d="M 182 113 L 200 119 L 200 130 C 200 137 191 141 182 143 C 173 141 164 137 164 130 L 164 119 Z" fill="rgba(134,239,172,0.22)" stroke="#86efac" stroke-width="2.4"/>
    <polyline points="174,129 180,134 191,123" fill="none" stroke="#86efac" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// S3-7B. Ved floden Wisła (rolige bølger under byen)
const OVERLAY_S3_BY_VISTULA = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <polygon points="84,124 96,114 108,124" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <polygon points="112,124 124,112 136,124" fill="none" stroke="#fde047" stroke-width="2"/>
    <polygon points="140,124 152,114 164,124" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <path d="M 32 134 Q 62 127 92 134 T 152 134 T 212 134" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
    <path d="M 48 142 Q 78 136 108 142 T 168 142 T 204 142" fill="none" stroke="#7dd3fc" stroke-width="2.2" stroke-linecap="round"/>
</svg>`;

// S3-8A. Og under slottet på Wawel står den dag i dag en bronzestatue af dragen
const OVERLAY_S3_STATUE_TODAY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="28" y1="128" x2="118" y2="128" stroke="#94a3b8" stroke-width="2.6"/>
    <circle cx="42" cy="128" r="5" fill="#94a3b8"/>
    <circle cx="118" cy="128" r="7.5" fill="#fde047" stroke="#0b1326" stroke-width="2"/>
    <circle cx="118" cy="128" r="12" fill="none" stroke="#38bdf8" stroke-width="2"/>
    <rect x="164" y="134" width="42" height="8" rx="2" fill="#b45309" stroke="#fbbf24" stroke-width="1.8"/>
    <circle cx="185" cy="122" r="9" fill="rgba(217,119,6,0.35)" stroke="#f59e0b" stroke-width="2.4"/>
</svg>`;

// S3-8B. Som spyr ild (statue → flamme)
const OVERLAY_S3_BREATHES_FIRE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="64" cy="128" r="11" fill="rgba(217,119,6,0.35)" stroke="#f59e0b" stroke-width="2.4"/>
    <line x1="84" y1="128" x2="132" y2="128" stroke="#fb923c" stroke-width="3" stroke-linecap="round"/>
    <polygon points="130,122 142,128 130,134" fill="#fb923c"/>
    <path d="M 176 112 C 184 120 191 124 191 132 A 13 13 0 1 1 165 132 C 165 125 170 122 173 118 Z" fill="#fb923c" stroke="#fde047" stroke-width="2"/>
</svg>`;

export const SMOK_WAWELSKI_VISUAL_NODES = [
    // ========================================================================
    // DEL 1 (scene: 0) — 9 sætninger
    // ========================================================================

    // --- SÆTNING 1 (3 chunks) ---
    {
        id: 'sw_s1_dawno_spokojne_miasto',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'Dawno temu w Polsce było spokojne miasto Kraków',
        matchTokens: ['dawno', 'temu', 'polsce', 'było', 'spokojne', 'miasto', 'kraków'],
        leftTitle: 'Dawno temu było spokojne miasto (←)',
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
        leftTitle: 'Szeroka rzeka Wisła (↔)',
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
        leftTitle: 'Wysoki zamek na wzgórzu (↑)',
        leftImg: 'assets/smok_wawelski_s1/zamek_rzeka.jpg',
        hybridOverlaySvg: OVERLAY_ABOVE_HILL,
        vrimmelSpot: { x: 18, y: 24, radius: 16, label: 'Wysoki zamek na wzgórzu' }
    },

    // --- SÆTNING 2 (2 chunks — Q1-støtte) ---
    {
        id: 'sw_s1_madry_krol_krak',
        scene: 0,
        icon: ICON_CROWN,
        chipLabel: 'W pięknym zamku mieszkał mądry król Krak',
        matchTokens: ['pięknym', 'zamku', 'mieszkał', 'mądry', 'król', 'krak'],
        leftTitle: 'Mądry król Krak mieszkał w zamku (←)',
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

    // --- SÆTNING 3 (2 chunks — Q1-støtte) ---
    {
        id: 'sw_s1_blisko_ciemna_jaskinia',
        scene: 0,
        icon: ICON_WAVE,
        chipLabel: 'Blisko rzeki była głęboka, ciemna jaskinia',
        matchTokens: ['blisko', 'rzeki', 'była', 'jednak', 'głęboka', 'ciemna', 'jaskinia'],
        leftTitle: 'Głęboka, ciemna jaskinia blisko rzeki (↔)',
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
        leftTitle: 'Przyleciał tam wielki, zielony smok (↷)',
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.jpg',
        hybridOverlaySvg: OVERLAY_DRAGON_INTO_CAVE,
        vrimmelSpot: { x: 65, y: 65, radius: 16, label: 'Wielki, zielony smok' }
    },

    // --- SÆTNING 4 (2 chunks — Q2-støtte) ---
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

    // --- SÆTNING 5 (2 chunks — Q1-støtte + lyd) ---
    {
        id: 'sw_s1_codziennie_wychodzil',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'Codziennie rano smok wychodził z ciemnej jaskini',
        matchTokens: ['codziennie', 'rano', 'wychodził', 'ciemnej', 'jaskini'],
        leftTitle: 'Codziennie wychodził z ciemnej jaskini (• • • →)',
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
        leftTitle: 'Zawsze głodny — zjadał białe owce z zielonego pola',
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
        leftTitle: 'Straszył wszystkie dzieci (!)',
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

    // --- SÆTNING 8 (2 chunks — Q3-støtte) ---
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
        leftTitle: 'Powiedział smutny król Krak (←)',
        leftImg: 'assets/smok_wawelski_s1/krol_krak.jpg',
        hybridOverlaySvg: OVERLAY_SAD_KING_SAID,
        vrimmelSpot: { x: 21, y: 27, radius: 12, label: 'Smutny król Krak' }
    },

    // --- SÆTNING 9 (2 chunks — Q3-støtte) ---
    {
        id: 'sw_s1_kto_pokona_smoka',
        scene: 0,
        icon: ICON_CROWN,
        chipLabel: 'Kto pokona wielkiego smoka',
        matchTokens: ['kto', 'pokona', 'wielkiego'],
        leftTitle: 'Kto pokona wielkiego smoka? (→)',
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
        leftTitle: 'Uratuje nasze miasto? (→)',
        leftImg: 'assets/smok_wawelski_s1/zamek_rzeka.jpg',
        hybridOverlaySvg: OVERLAY_SAVE_OUR_CITY,
        vrimmelSpot: { x: 14, y: 70, radius: 16, label: 'Uratuje nasze miasto' }
    },

    // ========================================================================
    // DEL 2 (scene: 1) — 9 sætninger × 2 chunks = 18 noder
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'sw_s2_nastepnego_dnia_zamek',
        scene: 1,
        icon: ICON_CASTLE,
        chipLabel: 'Następnego dnia do zamku przyszedł',
        matchTokens: ['następnego', 'dnia', 'do', 'zamku', 'przyszedł'],
        leftTitle: 'Następnego dnia do zamku przyszedł (→)',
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
        leftTitle: 'Wielu silnych rycerzy walczyło ze smokiem (→)',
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
        leftTitle: 'Ale nikt nie wygrał (≠)',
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
        leftTitle: 'Mam prosty i mądry pomysł! (!)',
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
        leftTitle: 'Powiedział cicho Skuba (←)',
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
        leftTitle: 'Wziął białą skórę owcy (→)',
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
        leftTitle: 'Wsypał do środka żółtą siarkę (↓)',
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
        leftTitle: 'Wyglądała jak prawdziwa, tłusta owca (≈)',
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
        leftTitle: 'Wieczorem cicho podszedł do ciemnej jaskini (→)',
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
        leftTitle: 'Położył owcę przed wejściem (↓)',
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
        leftTitle: 'Rano głodny smok wyszedł z jaskini (→)',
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
        leftTitle: 'Od razu zobaczył białą owcę (→)',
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
        leftTitle: 'Szybko połknął owcę razem z gorącą siarką (→)',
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
        leftTitle: 'Nie myślał o podstępie (≠ ?)',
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
        leftTitle: 'W brzuchu smoka zapłonął straszny ogień (!)',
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
        leftTitle: 'Smok zaczął głośno ryczeć (→)',
        leftImg: 'assets/smok_wawelski_s2/ogien_brzuch.jpg',
        hybridOverlaySvg: OVERLAY_S2_BEGAN_ROAR,
        vrimmelSpot: { x: 84, y: 55, radius: 15, label: 'Zaczął głośno ryczeć' }
    },

    // ========================================================================
    // DEL 3 (scene: 2) — 9 sætninger × 2 chunks = 18 noder
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'sw_s3_wielkie_pragnienie',
        scene: 2,
        icon: ICON_DROP,
        chipLabel: 'Smok czuł wielkie pragnienie',
        matchTokens: ['smok', 'czuł', 'wielkie', 'pragnienie'],
        leftTitle: 'Smok czuł wielkie pragnienie (→)',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_GREAT_THIRST,
        vrimmelSpot: { x: 18, y: 79, radius: 15, label: 'Wielkie pragnienie' }
    },
    {
        id: 'sw_s3_pobiegl_w_dol_wisla',
        scene: 2,
        icon: ICON_WAVE,
        chipLabel: 'dlatego szybko pobiegł w dół nad szeroką rzekę Wisłę',
        matchTokens: ['dlatego', 'szybko', 'pobiegł', 'dół', 'szeroką', 'rzekę', 'wisłę'],
        leftTitle: 'Szybko pobiegł w dół nad rzekę Wisłę (↘)',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_RAN_DOWN_RIVER,
        vrimmelSpot: { x: 14, y: 72, radius: 15, label: 'Pobiegł w dół nad Wisłę' }
    },

    // --- SÆTNING 2 (Line 1) ---
    {
        id: 'sw_s3_pic_zimna_wode',
        scene: 2,
        icon: ICON_DROP,
        chipLabel: 'Zaczął pić zimną wodę z rzeki — pił i pił',
        matchTokens: ['zaczął', 'pić', 'zimną', 'wodę', 'rzeki', 'pił'],
        leftTitle: 'Pił zimną wodę z rzeki — pił i pił (• • •)',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_DRANK_AND_DRANK,
        vrimmelSpot: { x: 16, y: 83, radius: 15, label: 'Pił zimną wodę z rzeki' }
    },
    {
        id: 'sw_s3_ogien_nie_gasl',
        scene: 2,
        icon: ICON_FLAME,
        chipLabel: 'ale ogień w brzuchu nie gasł',
        matchTokens: ['ale', 'ogień', 'brzuchu', 'nie', 'gasł'],
        leftTitle: 'Ale ogień w brzuchu nie gasł (≠)',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_FIRE_DID_NOT_STOP,
        vrimmelSpot: { x: 36, y: 66, radius: 14, label: 'Ogień w brzuchu nie gasł' }
    },

    // --- SÆTNING 3 (Line 2) ---
    {
        id: 'sw_s3_wypil_polowe_rzeki',
        scene: 2,
        icon: ICON_WAVE,
        chipLabel: 'Smok wypił prawie połowę rzeki',
        matchTokens: ['wypił', 'prawie', 'połowę'],
        leftTitle: 'Wypił prawie połowę rzeki (1/2)',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_HALF_RIVER,
        vrimmelSpot: { x: 16, y: 84, radius: 15, label: 'Wypił prawie połowę rzeki' }
    },
    {
        id: 'sw_s3_brzuch_jak_gora',
        scene: 2,
        icon: ICON_DROP,
        chipLabel: 'więc jego zielony brzuch zrobił się ogromny jak góra',
        matchTokens: ['więc', 'jego', 'zielony', 'brzuch', 'zrobił', 'ogromny', 'jak', 'góra'],
        leftTitle: 'Zielony brzuch ogromny jak góra (→)',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_BELLY_MOUNTAIN,
        vrimmelSpot: { x: 38, y: 66, radius: 16, label: 'Brzuch ogromny jak góra' }
    },

    // --- SÆTNING 4 (Line 3) ---
    {
        id: 'sw_s3_potezny_huk',
        scene: 2,
        icon: ICON_SOUND,
        chipLabel: 'Nagle rozległ się potężny huk',
        matchTokens: ['nagle', 'rozległ', 'potężny', 'huk'],
        leftTitle: 'Nagle rozległ się potężny huk (!)',
        leftImg: 'assets/smok_wawelski_s3/smok_pekl.jpg',
        hybridOverlaySvg: OVERLAY_S3_HUGE_BANG,
        vrimmelSpot: { x: 23, y: 30, radius: 16, label: 'Potężny huk' }
    },
    {
        id: 'sw_s3_smok_pekl_kawalki',
        scene: 2,
        icon: ICON_SPARK,
        chipLabel: 'i wielki smok pękł na tysiąc małych kawałków!',
        matchTokens: ['wielki', 'pękł', 'tysiąc', 'małych', 'kawałków'],
        leftTitle: 'Wielki smok pękł na tysiąc małych kawałków! (→)',
        leftImg: 'assets/smok_wawelski_s3/smok_pekl.jpg',
        hybridOverlaySvg: OVERLAY_S3_BURST_PIECES,
        vrimmelSpot: { x: 23, y: 36, radius: 16, label: 'Smok pękł na kawałki' }
    },

    // --- SÆTNING 5 (Line 4) ---
    {
        id: 'sw_s3_ludzie_wyszli_z_domow',
        scene: 2,
        icon: ICON_HOME,
        chipLabel: 'Wszyscy ludzie w Krakowie wyszli ze swoich domów',
        matchTokens: ['wszyscy', 'ludzie', 'krakowie', 'wyszli', 'swoich', 'domów'],
        leftTitle: 'Ludzie wyszli ze swoich domów (→)',
        leftImg: 'assets/smok_wawelski_s3/ludzie_radosc.jpg',
        hybridOverlaySvg: OVERLAY_S3_CAME_OUT_HOMES,
        vrimmelSpot: { x: 8, y: 52, radius: 15, label: 'Ludzie wyszli z domów' }
    },
    {
        id: 'sw_s3_radosnie_krzyczeli',
        scene: 2,
        icon: ICON_SOUND,
        chipLabel: 'i radośnie krzyczeli na ulicy',
        matchTokens: ['radośnie', 'krzyczeli', 'ulicy'],
        leftTitle: 'Radośnie krzyczeli na ulicy (↑)',
        leftImg: 'assets/smok_wawelski_s3/ludzie_radosc.jpg',
        hybridOverlaySvg: OVERLAY_S3_CHEERED_STREET,
        vrimmelSpot: { x: 14, y: 48, radius: 15, label: 'Radośnie krzyczeli na ulicy' }
    },

    // --- SÆTNING 6 (Line 5) ---
    {
        id: 'sw_s3_krol_podziekowal_szewczykowi',
        scene: 2,
        icon: ICON_CROWN,
        chipLabel: 'Mądry król Krak podziękował odważnemu szewczykowi',
        matchTokens: ['mądry', 'król', 'krak', 'podziękował', 'odważnemu', 'szewczykowi'],
        leftTitle: 'Król Krak podziękował szewczykowi (→)',
        leftImg: 'assets/smok_wawelski_s3/uczta_krol.jpg',
        hybridOverlaySvg: OVERLAY_S3_KING_THANKED,
        vrimmelSpot: { x: 76, y: 72, radius: 15, label: 'Król podziękował szewczykowi' }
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
        vrimmelSpot: { x: 79, y: 74, radius: 15, label: 'Złoto i ręka córki' }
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
        vrimmelSpot: { x: 86, y: 58, radius: 15, label: 'Wielka uczta w mieście' }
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
        vrimmelSpot: { x: 64, y: 64, radius: 15, label: 'Muzyka, taniec i jedzenie' }
    },

    // --- SÆTNING 8 (Line 7) ---
    {
        id: 'sw_s3_od_tego_dnia_znow',
        scene: 2,
        icon: ICON_SHIELD,
        chipLabel: 'Od tego dnia Kraków znów był spokojnym i bezpiecznym miastem',
        matchTokens: ['od', 'tego', 'dnia', 'kraków', 'znów', 'był', 'spokojnym', 'bezpiecznym', 'miastem'],
        leftTitle: 'Od tego dnia Kraków był spokojny i bezpieczny (→)',
        leftImg: 'assets/smok_wawelski_s3/ludzie_radosc.jpg',
        hybridOverlaySvg: OVERLAY_S3_FROM_THAT_DAY_SAFE,
        vrimmelSpot: { x: 74, y: 22, radius: 15, label: 'Spokojny i bezpieczny Kraków' }
    },
    {
        id: 'sw_s3_nad_rzeka_wisla',
        scene: 2,
        icon: ICON_WAVE,
        chipLabel: 'nad rzeką Wisłą',
        matchTokens: ['nad', 'rzeką', 'wisłą'],
        leftTitle: 'Nad rzeką Wisłą (↔)',
        leftImg: 'assets/smok_wawelski_s3/smok_pije.jpg',
        hybridOverlaySvg: OVERLAY_S3_BY_VISTULA,
        vrimmelSpot: { x: 10, y: 66, radius: 15, label: 'Nad rzeką Wisłą' }
    },

    // --- SÆTNING 9 (Line 8) ---
    {
        id: 'sw_s3_pod_zamkiem_do_dzis',
        scene: 2,
        icon: ICON_CASTLE,
        chipLabel: 'A pod zamkiem na Wawelu do dziś stoi brązowy pomnik smoka',
        matchTokens: ['pod', 'zamkiem', 'wawelu', 'dziś', 'stoi', 'brązowy', 'pomnik', 'smoka'],
        leftTitle: 'Pod zamkiem do dziś stoi brązowy pomnik smoka (→ •)',
        leftImg: 'assets/smok_wawelski_s3/pomnik_smoka.jpg',
        hybridOverlaySvg: OVERLAY_S3_STATUE_TODAY,
        vrimmelSpot: { x: 94, y: 83, radius: 15, label: 'Brązowy pomnik smoka do dziś' }
    },
    {
        id: 'sw_s3_ktory_zionie_ogniem',
        scene: 2,
        icon: ICON_FLAME,
        chipLabel: 'który zionie ogniem',
        matchTokens: ['który', 'zionie', 'ogniem'],
        leftTitle: 'Który zionie ogniem (→)',
        leftImg: 'assets/smok_wawelski_s3/pomnik_smoka.jpg',
        hybridOverlaySvg: OVERLAY_S3_BREATHES_FIRE,
        vrimmelSpot: { x: 90, y: 79, radius: 14, label: 'Który zionie ogniem' }
    }
];

export function findSmokWawelskiVisualNode(sectionIndex, token, lineIndex = -1) {
    if (!token || !token.text) return null;
    const raw = token.text.toLowerCase().replace(/[»«.,!?;:—–()"„”]/g, '').trim();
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
