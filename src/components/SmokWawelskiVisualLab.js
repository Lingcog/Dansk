/**
 * SmokWawelskiVisualLab.js
 *
 * Visuelle forklaringskort (eventyr-illustration + ordløst SVG-diagram-overlay) til
 * "Smok Wawelski" (Del 1) — 100 % polsk i selve forklaringsboksen, ingen oversættelse.
 * 2–3 fokuserede hybrid-chunks pr. sætning med ekstra støtte til de 3 forståelsesspørgsmål.
 */

const ICON_CASTLE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V9l2-2V4h3v3h4V4h3v3l2 2v12"/><path d="M10 21v-5a2 2 0 0 1 4 0v5"/></svg>`;
const ICON_CROWN = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 18h20L19 7l-5 4-2-6-2 6-5-4-3 11Z"/></svg>`;
const ICON_FLAME = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 1 1-10 0c0-2 1-4 2-6 0 2 1 3 2 3-1-3 0-6 1-8Z"/></svg>`;
const ICON_SOUND = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>`;
const ICON_HOME = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>`;
const ICON_CLOCK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 8.5 14"/></svg>`;
const ICON_WAVE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></svg>`;
const ICON_SHIELD = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;

// ============================================================================
// ORDLØSE SVG-DIAGRAM-OVERLAYS (nederste tredjedel af illustrationen)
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
    <!-- Castle box -->
    <path d="M 88 142 L 88 116 L 98 116 L 98 121 L 108 121 L 108 116 L 132 116 L 132 121 L 142 121 L 142 116 L 152 116 L 152 142 Z" fill="rgba(126,196,206,0.22)" stroke="#7ec4ce" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Golden crown INSIDE castle -->
    <polygon points="108,137 110,126 116,132 120,124 124,132 130,126 132,137" fill="#fde047" stroke="#0b1326" stroke-width="1.2"/>
    <!-- Past arrow on left -->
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
    <!-- River waves left -->
    <path d="M 24 126 Q 42 118 60 126 T 92 126" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
    <path d="M 24 136 Q 42 128 60 136 T 92 136" fill="none" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Short distance arrow (blisko) -->
    <line x1="102" y1="129" x2="132" y2="129" stroke="#fde047" stroke-width="2.6"/>
    <polygon points="104,124 96,129 104,134" fill="#fde047"/>
    <polygon points="130,124 138,129 130,134" fill="#fde047"/>
    <!-- Deep dark cave arch right -->
    <path d="M 150 144 C 152 114 198 114 200 144 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.6"/>
    <path d="M 162 144 C 164 124 186 124 188 144 Z" fill="#020408" stroke="#475569" stroke-width="1.5"/>
</svg>`;

// 3B. Dragen flyver IND i hulen (Q1-støtte: stor grøn prik/drage ↷ ind i mørk hule)
const OVERLAY_DRAGON_INTO_CAVE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <!-- Flying arc from sky into cave -->
    <circle cx="42" cy="122" r="10" fill="#4ade80" fill-opacity="0.35" stroke="#4ade80" stroke-width="2.6"/>
    <path d="M 56 118 Q 108 102 152 126" fill="none" stroke="#4ade80" stroke-width="3" stroke-dasharray="5,4"/>
    <polygon points="148,119 162,129 145,131" fill="#4ade80"/>
    <!-- Dark cave receiving the dragon -->
    <path d="M 156 144 C 158 114 208 114 210 144 Z" fill="#090d14" stroke="#fde047" stroke-width="2.4"/>
    <circle cx="183" cy="133" r="6" fill="#4ade80"/>
</svg>`;

// 4A. Kropsdele: lang hale + skarpe tænder + store vinger
const OVERLAY_DRAGON_PARTS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <!-- Long tail wave -->
    <path d="M 22 132 Q 44 116 66 132 Q 78 140 88 126" fill="none" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>
    <!-- Sharp teeth zig-zag -->
    <polyline points="104,122 110,136 116,122 122,136 128,122 134,136 140,122" fill="none" stroke="#f8fafc" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Big wings -->
    <path d="M 158 134 Q 174 112 190 130 Q 206 112 222 134" fill="none" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
</svg>`;

// 4B. MEST skræmmende = VARME ILD (Q2-støtte: 3 stigende søjler + top-flamme #1!)
const OVERLAY_MOST_SCARY_FIRE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <!-- Rising intensity bars -->
    <rect x="36" y="132" width="18" height="10" rx="2" fill="#64748b"/>
    <rect x="64" y="124" width="18" height="18" rx="2" fill="#f59e0b"/>
    <rect x="92" y="114" width="20" height="28" rx="2" fill="#ef4444" stroke="#fde047" stroke-width="2"/>
    <!-- Arrow to blazing fire peak -->
    <line x1="122" y1="128" x2="152" y2="128" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="150,122 162,128 150,134" fill="#fde047"/>
    <!-- Big flame icon -->
    <path d="M 186 111 C 194 120 202 124 202 133 A 14 14 0 1 1 174 133 C 174 126 179 122 182 118 C 181 124 185 126 187 126 C 185 121 185 115 186 111 Z" fill="#fb923c" stroke="#fde047" stroke-width="2"/>
</svg>`;

// 5A. Hver morgen UD af den mørke hule (Q1-støtte: gentagne morgener + pil UD af hulen)
const OVERLAY_DAILY_OUT_CAVE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <!-- Repeating daily dots -->
    <circle cx="32" cy="128" r="5" fill="#fde047"/>
    <circle cx="52" cy="128" r="5" fill="#fde047"/>
    <circle cx="72" cy="128" r="5" fill="#fde047"/>
    <!-- Cave + arrow exiting OUT -->
    <path d="M 98 144 C 100 116 144 116 146 144 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="126" y1="130" x2="196" y2="130" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="193,123 207,130 193,137" fill="#4ade80"/>
</svg>`;

// 5B. Brøler MEGET HØJT over hele byen
const OVERLAY_LOUD_ROAR_CITY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <!-- Sound waves expanding right -->
    <circle cx="48" cy="128" r="7" fill="#fb923c"/>
    <path d="M 66 119 A 14 14 0 0 1 66 137" fill="none" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 82 114 A 22 22 0 0 1 82 142" fill="none" stroke="#fb923c" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 100 110 A 30 30 0 0 1 100 146" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>
    <!-- City roofs below wave -->
    <polygon points="136,136 148,124 160,136" fill="none" stroke="#cbd5e1" stroke-width="2"/>
    <polygon points="164,136 176,124 188,136" fill="none" stroke="#cbd5e1" stroke-width="2"/>
    <polygon points="192,136 204,124 216,136" fill="none" stroke="#cbd5e1" stroke-width="2"/>
</svg>`;

// 6A. Altid sulten → spiser hvide får fra grøn mark
const OVERLAY_HUNGRY_SHEEP = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <!-- Always/cycle symbol -->
    <path d="M 38 128 C 38 119 52 119 56 128 C 60 137 74 137 74 128 C 74 119 60 119 56 128 C 52 137 38 137 38 128 Z" fill="none" stroke="#fde047" stroke-width="2.5"/>
    <line x1="88" y1="128" x2="126" y2="128" stroke="#fb923c" stroke-width="3" stroke-linecap="round"/>
    <polygon points="124,122 136,128 124,134" fill="#fb923c"/>
    <!-- White sheep dots on green line -->
    <line x1="142" y1="139" x2="216" y2="139" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
    <circle cx="156" cy="128" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
    <circle cx="180" cy="128" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
    <circle cx="204" cy="128" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
</svg>`;

// 6B. Skræmte alle børnene (! + små figurer)
const OVERLAY_SCARED_CHILDREN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <!-- Exclamation danger badge -->
    <circle cx="56" cy="128" r="14" fill="rgba(239,68,68,0.25)" stroke="#ef4444" stroke-width="2.5"/>
    <line x1="56" y1="120" x2="56" y2="130" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <circle cx="56" cy="136" r="2" fill="#fde047"/>
    <line x1="80" y1="128" x2="118" y2="128" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="116,122 128,128 116,134" fill="#ef4444"/>
    <!-- Three small child figures -->
    <circle cx="150" cy="121" r="5" fill="#e2e8f0"/><path d="M 142 138 Q 150 128 158 138" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
    <circle cx="176" cy="121" r="5" fill="#e2e8f0"/><path d="M 168 138 Q 176 128 184 138" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
    <circle cx="202" cy="121" r="5" fill="#e2e8f0"/><path d="M 194 138 Q 202 128 210 138" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
</svg>`;

// 7A. Når de HØRTE dragens brøl (lydbølger → reaktion)
const OVERLAY_HEAR_ROAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <!-- Sound waves -->
    <path d="M 46 118 A 14 14 0 0 1 46 138" fill="none" stroke="#fb923c" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 62 113 A 22 22 0 0 1 62 143" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
    <!-- Arrow to listening people -->
    <line x1="84" y1="128" x2="146" y2="128" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="144,122 156,128 144,134" fill="#fde047"/>
    <!-- Alert heads -->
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
    <!-- Strong shield left -->
    <path d="M 54 114 L 70 120 L 70 130 C 70 136 62 140 54 143 C 46 140 38 136 38 130 L 38 120 Z" fill="rgba(134,239,172,0.22)" stroke="#86efac" stroke-width="2.4"/>
    <!-- Contrast ≠ -->
    <line x1="106" y1="123" x2="128" y2="123" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="106" y1="133" x2="128" y2="133" stroke="#94a3b8" stroke-width="2.5"/>
    <line x1="123" y1="117" x2="111" y2="139" stroke="#fde047" stroke-width="2.5"/>
    <!-- Crescent moon crossed out (nobody sleeps!) -->
    <path d="M 184 116 A 12 12 0 1 0 194 136 A 9 9 0 1 1 184 116 Z" fill="#fde047" opacity="0.85"/>
    <circle cx="182" cy="128" r="15" fill="none" stroke="#ef4444" stroke-width="2.8"/>
    <line x1="171" y1="117" x2="193" y2="139" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
</svg>`;

// 8B. Trist konge sagde (Q3-støtte: krone + trist ansigt + taleboble + ← datid)
const OVERLAY_SAD_KING_SAID = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <!-- Past arrow left -->
    <line x1="64" y1="128" x2="32" y2="128" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="36,122 24,128 36,134" fill="#94a3b8"/>
    <!-- Crown + sad face center -->
    <polygon points="108,116 110,109 116,113 120,108 124,113 130,109 132,116" fill="#fde047"/>
    <circle cx="120" cy="130" r="13" fill="rgba(148,163,184,0.18)" stroke="#7ec4ce" stroke-width="2.4"/>
    <circle cx="115" cy="127" r="1.8" fill="#e2e8f0"/>
    <circle cx="125" cy="127" r="1.8" fill="#e2e8f0"/>
    <path d="M 114 136 Q 120 131 126 136" fill="none" stroke="#f87171" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Speech waves right -->
    <path d="M 148 120 L 194 120 L 194 136 L 160 136 L 148 142 Z" fill="rgba(126,196,206,0.16)" stroke="#7ec4ce" stroke-width="2"/>
</svg>`;

// 9A. Hvem besejrer den store drage? (Q3-støtte: ?-helt → overvinder drage i fremtiden)
const OVERLAY_WHO_DEFEATS_DRAGON = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <!-- Question-mark hero circle -->
    <circle cx="54" cy="128" r="14" fill="rgba(253,224,71,0.2)" stroke="#fde047" stroke-width="2.5"/>
    <path d="M 49 124 C 49 119 59 119 59 124 C 59 127 54 128 54 131" fill="none" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="54" cy="136" r="1.8" fill="#fde047"/>
    <!-- Future arrow → -->
    <line x1="78" y1="128" x2="146" y2="128" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
    <polygon points="144,122 156,128 144,134" fill="#7ec4ce"/>
    <!-- Crossed dragon target -->
    <circle cx="184" cy="128" r="13" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2.4"/>
    <line x1="175" y1="119" x2="193" y2="137" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="193" y1="119" x2="175" y2="137" stroke="#f87171" stroke-width="2.8" stroke-linecap="round"/>
</svg>`;

// 9B. Og redder vores by? (fremtid → + beskyttende skjold over byen)
const OVERLAY_SAVE_OUR_CITY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <!-- Timeline now → future -->
    <line x1="26" y1="128" x2="128" y2="128" stroke="#94a3b8" stroke-width="2.6"/>
    <line x1="58" y1="116" x2="58" y2="140" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3,3"/>
    <path d="M 64 122 Q 96 106 126 122" fill="none" stroke="#7ec4ce" stroke-width="2.8"/>
    <polygon points="122,116 135,124 120,126" fill="#7ec4ce"/>
    <!-- Protective shield around city roofs -->
    <path d="M 176 112 L 200 119 L 200 131 C 200 138 188 142 176 144 C 164 142 152 138 152 131 L 152 119 Z" fill="rgba(126,196,206,0.22)" stroke="#86efac" stroke-width="2.4"/>
    <polygon points="164,134 176,122 188,134" fill="none" stroke="#fde047" stroke-width="2.2"/>
</svg>`;

export const SMOK_WAWELSKI_VISUAL_NODES = [
    // --- SÆTNING 1 (3 chunks) ---
    {
        id: 'sw_s1_dawno_spokojne_miasto',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'Dawno temu w Polsce było spokojne miasto Kraków',
        matchTokens: ['dawno', 'temu', 'polsce', 'było', 'spokojne', 'miasto', 'kraków'],
        leftTitle: 'Dawno temu było spokojne miasto (←)',
        leftImg: 'assets/smok_wawelski_s1/zamek_rzeka.svg',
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
        leftImg: 'assets/smok_wawelski_s1/zamek_rzeka.svg',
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
        leftImg: 'assets/smok_wawelski_s1/zamek_rzeka.svg',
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
        leftImg: 'assets/smok_wawelski_s1/krol_krak.svg',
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
        leftImg: 'assets/smok_wawelski_s1/zamek_rzeka.svg',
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
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.svg',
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
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.svg',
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
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.svg',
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
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.svg',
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
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.svg',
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
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.svg',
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
        leftImg: 'assets/smok_wawelski_s1/smok_owce.svg',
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
        leftImg: 'assets/smok_wawelski_s1/ludzie_domy.svg',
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
        leftImg: 'assets/smok_wawelski_s1/smok_jaskinia.svg',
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
        leftImg: 'assets/smok_wawelski_s1/ludzie_domy.svg',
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
        leftImg: 'assets/smok_wawelski_s1/noc_zamek.svg',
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
        leftImg: 'assets/smok_wawelski_s1/krol_krak.svg',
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
        leftImg: 'assets/smok_wawelski_s1/krol_krak.svg',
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
        leftImg: 'assets/smok_wawelski_s1/zamek_rzeka.svg',
        hybridOverlaySvg: OVERLAY_SAVE_OUR_CITY,
        vrimmelSpot: { x: 14, y: 70, radius: 16, label: 'Uratuje nasze miasto' }
    }
];

export function findSmokWawelskiVisualNode(sectionIndex, token, lineIndex = -1) {
    if (!token || !token.text) return null;
    const raw = token.text.toLowerCase().replace(/[»«.,!?;:—–()"„”]/g, '').trim();
    if (!raw) return null;

    const pool = SMOK_WAWELSKI_VISUAL_NODES.filter(n => n.scene === sectionIndex);
    if (pool.length === 0) return null;
    const byId = (id) => pool.find(n => n.id === id) || null;

    // Præcis sætning-for-sætning mapping så hvert ord rammer sin rigtige chunk-forklaring
    if (lineIndex === 0) {
        if (['nad', 'szeroką', 'rzeką', 'wisłą'].includes(raw)) return byId('sw_s1_szeroka_rzeka_wisla');
        if (['stał', 'wysoki', 'zamek', 'na', 'wzgórzu'].includes(raw)) return byId('sw_s1_zamek_nad_rzeka');
        if (['dawno', 'temu', 'polsce', 'było', 'spokojne', 'miasto', 'kraków'].includes(raw)) return byId('sw_s1_dawno_spokojne_miasto');
    }
    if (lineIndex === 1) {
        if (['pięknym', 'zamku', 'mieszkał', 'mądry', 'król', 'krak'].includes(raw)) return byId('sw_s1_madry_krol_krak');
        if (['więc', 'ludzie', 'żyli', 'tam', 'bardzo', 'spokojnie', 'bezpiecznie'].includes(raw)) return byId('sw_s1_ludzie_spokojnie');
    }
    if (lineIndex === 2) {
        if (['blisko', 'rzeki', 'była', 'jednak', 'głęboka', 'ciemna', 'jaskinia'].includes(raw)) return byId('sw_s1_blisko_ciemna_jaskinia');
        if (['pewnego', 'dnia', 'przyleciał', 'tam', 'wielki', 'zielony', 'smok'].includes(raw)) return byId('sw_s1_przylecial_wielki_smok');
    }
    if (lineIndex === 3) {
        if (['smok', 'miał', 'długi', 'ogon', 'ostre', 'zęby', 'wielkie', 'skrzydła'].includes(raw)) return byId('sw_s1_smok_cialo');
        if (['ale', 'najbardziej', 'straszny', 'był', 'jego', 'gorący', 'ogień'].includes(raw)) return byId('sw_s1_smok_ogien');
    }
    if (lineIndex === 4) {
        if (['codziennie', 'rano', 'smok', 'wychodził', 'ciemnej', 'jaskini'].includes(raw)) return byId('sw_s1_codziennie_wychodzil');
        if (['ryczał', 'bardzo', 'głośno', 'nad', 'całym', 'miastem'].includes(raw)) return byId('sw_s1_ryczal_glosno');
    }
    if (lineIndex === 5) {
        if (['był', 'zawsze', 'głodny', 'bo', 'zjadał', 'białe', 'owce', 'zielonego', 'pola'].includes(raw)) return byId('sw_s1_glodny_owce');
        if (['straszył', 'wszystkie', 'dzieci'].includes(raw)) return byId('sw_s1_straszyl_dzieci');
    }
    if (lineIndex === 6) {
        if (['kiedy', 'ludzie', 'słyszeli', 'ryk', 'smoka'].includes(raw)) return byId('sw_s1_slyszeli_ryk');
        if (['szybko', 'biegli', 'swoich', 'domów', 'zamykali', 'ciężkie', 'drzwi'].includes(raw)) return byId('sw_s1_szybko_biegli_domy');
    }
    if (lineIndex === 7) {
        if (['nasz', 'zamek', 'jest', 'silny', 'ale', 'nikt', 'nie', 'śpi', 'spokojnie'].includes(raw)) return byId('sw_s1_nikt_nie_spi');
        if (['powiedział', 'smutny', 'król', 'krak'].includes(raw)) return byId('sw_s1_smutny_krol_powiedzial');
    }
    if (lineIndex === 8) {
        if (['kto', 'pokona', 'wielkiego', 'smoka'].includes(raw)) return byId('sw_s1_kto_pokona_smoka');
        if (['uratuje', 'nasze', 'miasto', 'zapytał', 'głośno', 'król'].includes(raw)) return byId('sw_s1_uratuje_miasto');
    }

    return pool.find(n => Array.isArray(n.matchTokens) && n.matchTokens.includes(raw)) || null;
}
