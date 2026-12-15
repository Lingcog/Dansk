/**
 * BazyliszekVisualLab.js
 *
 * Visuelle forklaringskort (eventyr-illustration + ordløst SVG-diagram-overlay) til
 * "Bazyliszek" (Del 1, Del 2 og Del 3) — 100 % polsk i selve forklaringsboksen, ingen oversættelse.
 * 2 fokuserede hybrid-chunks pr. sætning (54 noder i alt) med vrimlebillede-hotspots og ordløse overlays.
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
// ORDLØSE SVG-DIAGRAM-OVERLAYS — DEL 1 (Warszawa, piwnica og Bazyliszek)
// ============================================================================

// S1-0A. Datid langt tilbage i det gamle Warszawa (←)
const OVERLAY_S1_PAST_WARSAW = `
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

// S1-0B. Smal gade med farverige huse (↔ smal + farvede huse)
const OVERLAY_S1_NARROW_COLORFUL_STREET = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.82)"/>
    <rect x="34" y="122" width="22" height="20" fill="#f97316" fill-opacity="0.35" stroke="#fb923c" stroke-width="2"/>
    <polygon points="32,122 45,112 58,122" fill="#fb923c"/>
    <rect x="62" y="120" width="22" height="22" fill="#fde047" fill-opacity="0.30" stroke="#fde047" stroke-width="2"/>
    <polygon points="60,120 73,110 86,120" fill="#fde047"/>
    <path d="M 102 144 L 114 114 L 126 114 L 138 144" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>
    <line x1="94" y1="128" x2="106" y2="128" stroke="#38bdf8" stroke-width="2.4"/>
    <line x1="134" y1="128" x2="146" y2="128" stroke="#38bdf8" stroke-width="2.4"/>
    <rect x="156" y="120" width="22" height="22" fill="#38bdf8" fill-opacity="0.30" stroke="#38bdf8" stroke-width="2"/>
    <polygon points="154,120 167,110 180,120" fill="#38bdf8"/>
    <rect x="184" y="122" width="22" height="20" fill="#4ade80" fill-opacity="0.30" stroke="#4ade80" stroke-width="2"/>
    <polygon points="182,122 195,112 208,122" fill="#4ade80"/>
</svg>`;

// S1-1A. Under et gammelt hus var en dyb, mørk kælder (hus over ↓ mørk bue)
const OVERLAY_S1_DEEP_DARK_CELLAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <polygon points="56,120 74,110 92,120" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
    <rect x="60" y="120" width="28" height="18" fill="rgba(226,232,240,0.16)" stroke="#e2e8f0" stroke-width="2"/>
    <line x1="112" y1="114" x2="112" y2="136" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="106,133 112,143 118,133" fill="#fde047"/>
    <path d="M 144 144 C 146 114 198 114 200 144 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.6"/>
    <path d="M 156 144 C 158 124 186 124 188 144 Z" fill="#020408" stroke="#475569" stroke-width="1.6"/>
</svg>`;

// S1-1B. Som ingen ønskede at gå ind i (pil ind i kælder + rødt kryds ✕)
const OVERLAY_S1_NOBODY_ENTER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="48" cy="122" r="5" fill="#e2e8f0"/>
    <path d="M 40 138 Q 48 128 56 138" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
    <line x1="68" y1="128" x2="124" y2="128" stroke="#94a3b8" stroke-width="2.8" stroke-dasharray="4,3"/>
    <polygon points="122,122 134,128 122,134" fill="#94a3b8"/>
    <circle cx="102" cy="128" r="14" fill="rgba(239,68,68,0.20)" stroke="#ef4444" stroke-width="2.6"/>
    <line x1="93" y1="119" x2="111" y2="137" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="111" y1="119" x2="93" y2="137" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 154 144 C 156 115 202 115 204 144 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.4"/>
</svg>`;

// S1-2A. I den kolde kælder boede den skræmmende basilisk (kold bue + øjne indeni)
const OVERLAY_S1_MONSTER_IN_CELLAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 38 128 L 58 128 M 48 118 L 48 138 M 41 121 L 55 135 M 55 121 L 41 135" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M 92 144 C 94 112 166 112 168 144 Z" fill="#090d14" stroke="#7ec4ce" stroke-width="2.6"/>
    <circle cx="122" cy="129" r="4" fill="#fde047"/>
    <circle cx="138" cy="129" r="4" fill="#fde047"/>
    <circle cx="194" cy="128" r="12" fill="rgba(239,68,68,0.20)" stroke="#ef4444" stroke-width="2.4"/>
    <line x1="194" y1="121" x2="194" y2="129" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="194" cy="134" r="1.8" fill="#fde047"/>
</svg>`;

// S1-2B. Uhyre med hanehoved og slangehale (hanekam + slangebølge)
const OVERLAY_S1_ROOSTER_AND_SNAKE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="64" cy="131" r="10" fill="rgba(251,146,60,0.25)" stroke="#fb923c" stroke-width="2.4"/>
    <path d="M 56 122 L 59 114 L 64 119 L 68 113 L 72 121" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <polygon points="74,129 85,131 74,134" fill="#fde047"/>
    <line x1="104" y1="128" x2="122" y2="128" stroke="#cbd5e1" stroke-width="2.4"/>
    <line x1="113" y1="119" x2="113" y2="137" stroke="#cbd5e1" stroke-width="2.4"/>
    <path d="M 140 132 Q 156 116 172 132 T 204 128" fill="none" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="202,123 214,128 202,133" fill="#4ade80"/>
</svg>`;

// S1-3A. Gule, skinnende øjne (to lysende gule øjne med stråler)
const OVERLAY_S1_YELLOW_GLOWING_EYES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 46 128 Q 74 113 102 128 Q 74 143 46 128 Z" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="2.4"/>
    <circle cx="74" cy="128" r="6" fill="#fde047"/>
    <circle cx="74" cy="128" r="2.2" fill="#0b1326"/>
    <path d="M 138 128 Q 166 113 194 128 Q 166 143 138 128 Z" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="2.4"/>
    <circle cx="166" cy="128" r="6" fill="#fde047"/>
    <circle cx="166" cy="128" r="2.2" fill="#0b1326"/>
    <line x1="120" y1="112" x2="120" y2="118" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="120" y1="138" x2="120" y2="144" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
</svg>`;

// S1-3B. Mere farlige end et skarpt sværd (øje > sværd)
const OVERLAY_S1_MORE_DANGEROUS_SWORD = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 30 128 Q 56 114 82 128 Q 56 142 30 128 Z" fill="rgba(253,224,71,0.26)" stroke="#fde047" stroke-width="2.6"/>
    <circle cx="56" cy="128" r="6" fill="#ef4444"/>
    <polyline points="108,118 126,128 108,138" fill="none" stroke="#fde047" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="154" y1="138" x2="196" y2="114" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
    <line x1="158" y1="128" x2="168" y2="140" stroke="#94a3b8" stroke-width="2.8" stroke-linecap="round"/>
</svg>`;

// S1-4A. Når nogen så ind i hans øjne (blikkontakt-linje)
const OVERLAY_S1_LOOKED_IN_EYES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="48" cy="122" r="5.5" fill="#e2e8f0"/>
    <path d="M 38 139 Q 48 128 58 139" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
    <line x1="68" y1="128" x2="148" y2="128" stroke="#fde047" stroke-width="2.8" stroke-dasharray="5,3"/>
    <polygon points="146,122 158,128 146,134" fill="#fde047"/>
    <path d="M 164 128 Q 186 115 208 128 Q 186 141 164 128 Z" fill="rgba(253,224,71,0.25)" stroke="#fde047" stroke-width="2.4"/>
    <circle cx="186" cy="128" r="5" fill="#fde047"/>
</svg>`;

// S1-4B. Blev straks til kold, grå sten (person → grå stenblok)
const OVERLAY_S1_TURNED_TO_STONE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="52" cy="121" r="5.5" fill="#fde047"/>
    <path d="M 42 139 Q 52 128 62 139" fill="none" stroke="#fde047" stroke-width="2.4"/>
    <line x1="76" y1="128" x2="136" y2="128" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
    <polygon points="134,122 146,128 134,134" fill="#38bdf8"/>
    <polygon points="164,142 160,126 174,114 194,116 202,130 194,142" fill="#64748b" stroke="#cbd5e1" stroke-width="2.2" stroke-linejoin="round"/>
</svg>`;

// S1-5A. Mange modige mennesker gik ned ad trapperne (trappe ↘)
const OVERLAY_S1_WALKED_DOWN_STAIRS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <polyline points="42,114 78,114 78,124 114,124 114,134 150,134 150,144 196,144" fill="none" stroke="#94a3b8" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="56" y1="109" x2="164" y2="136" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="160,129 174,138 157,140" fill="#fde047"/>
</svg>`;

// S1-5B. Men ingen vendte hjem igen (pil hjemad ✕)
const OVERLAY_S1_NONE_RETURNED_HOME = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 42 124 L 58 112 L 74 124 L 74 142 L 42 142 Z" fill="rgba(126,196,206,0.18)" stroke="#e2e8f0" stroke-width="2.2"/>
    <path d="M 184 134 Q 134 112 92 128" fill="none" stroke="#94a3b8" stroke-width="2.8" stroke-dasharray="4,3"/>
    <polygon points="96,121 84,130 98,133" fill="#94a3b8"/>
    <circle cx="136" cy="126" r="14" fill="rgba(239,68,68,0.20)" stroke="#ef4444" stroke-width="2.6"/>
    <line x1="127" y1="117" x2="145" y2="135" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="145" y1="117" x2="127" y2="135" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round"/>
</svg>`;

// S1-6A. Børnene var bange for at gå forbi det gamle hus
const OVERLAY_S1_CHILDREN_AFRAID_HOUSE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 38 124 L 56 112 L 74 124 L 74 142 L 38 142 Z" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="2.2"/>
    <line x1="88" y1="128" x2="128" y2="128" stroke="#fb923c" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="126,122 138,128 126,134" fill="#fb923c"/>
    <circle cx="162" cy="121" r="5" fill="#e2e8f0"/><path d="M 154 138 Q 162 128 170 138" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
    <circle cx="192" cy="121" r="5" fill="#e2e8f0"/><path d="M 184 138 Q 192 128 200 138" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
</svg>`;

// S1-6B. Derfor var gaden stille og tom (tom gade + slukket lyd)
const OVERLAY_S1_QUIET_EMPTY_STREET = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 34 142 L 66 116 L 106 116 L 138 142" fill="none" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="86" y1="122" x2="86" y2="138" stroke="#64748b" stroke-width="2" stroke-dasharray="3,3"/>
    <circle cx="178" cy="128" r="14" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="2.2"/>
    <line x1="168" y1="118" x2="188" y2="138" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;

// S1-7A. Hvordan kan vi besejre uhyret uden kamp? (? + krydset sværd)
const OVERLAY_S1_DEFEAT_WITHOUT_FIGHT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="52" cy="128" r="14" fill="rgba(253,224,71,0.2)" stroke="#fde047" stroke-width="2.5"/>
    <path d="M 47 124 C 47 119 57 119 57 124 C 57 127 52 128 52 131" fill="none" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="52" cy="136" r="1.8" fill="#fde047"/>
    <line x1="82" y1="128" x2="128" y2="128" stroke="#7ec4ce" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="126,122 138,128 126,134" fill="#7ec4ce"/>
    <line x1="164" y1="138" x2="196" y2="116" stroke="#cbd5e1" stroke-width="2.8" stroke-linecap="round"/>
    <circle cx="180" cy="128" r="15" fill="none" stroke="#ef4444" stroke-width="2.6"/>
    <line x1="169" y1="117" x2="191" y2="139" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;

// S1-7B. Spurgte de triste indbyggere i Warszawa
const OVERLAY_S1_SAD_CITIZENS_ASKED = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="62" cy="128" r="13" fill="rgba(148,163,184,0.18)" stroke="#7ec4ce" stroke-width="2.4"/>
    <circle cx="57" cy="125" r="1.8" fill="#e2e8f0"/>
    <circle cx="67" cy="125" r="1.8" fill="#e2e8f0"/>
    <path d="M 56 135 Q 62 130 68 135" fill="none" stroke="#f87171" stroke-width="2.3" stroke-linecap="round"/>
    <circle cx="102" cy="128" r="13" fill="rgba(148,163,184,0.18)" stroke="#7ec4ce" stroke-width="2.4"/>
    <circle cx="97" cy="125" r="1.8" fill="#e2e8f0"/>
    <circle cx="107" cy="125" r="1.8" fill="#e2e8f0"/>
    <path d="M 96 135 Q 102 130 108 135" fill="none" stroke="#f87171" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M 136 118 L 194 118 L 194 136 L 152 136 L 136 142 Z" fill="rgba(253,224,71,0.16)" stroke="#fde047" stroke-width="2.2"/>
    <circle cx="165" cy="127" r="2.2" fill="#fde047"/>
    <circle cx="155" cy="127" r="2.2" fill="#fde047"/>
    <circle cx="175" cy="127" r="2.2" fill="#fde047"/>
</svg>`;

// S1-8A. I et lille værksted boede en klog dreng ved navn Maciek
const OVERLAY_S1_WORKSHOP_MACIEK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 46 123 L 70 111 L 94 123 L 94 142 L 46 142 Z" fill="rgba(253,224,71,0.14)" stroke="#fde047" stroke-width="2.2"/>
    <circle cx="70" cy="127" r="4.5" fill="#fde047"/>
    <path d="M 62 140 Q 70 132 78 140" fill="none" stroke="#fde047" stroke-width="2.2"/>
    <line x1="110" y1="128" x2="148" y2="128" stroke="#7ec4ce" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="146,122 158,128 146,134" fill="#7ec4ce"/>
    <circle cx="182" cy="128" r="13" fill="rgba(134,239,172,0.20)" stroke="#86efac" stroke-width="2.4"/>
    <polygon points="182,119 185,125 191,126 186,130 188,136 182,133 176,136 178,130 173,126 179,125" fill="#fde047"/>
</svg>`;

// S1-8B. Som tænkte længe over en løsning (tankebobler + lysende gnist)
const OVERLAY_S1_THINKING_SOLUTION = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="52" cy="128" r="10" fill="rgba(126,196,206,0.22)" stroke="#7ec4ce" stroke-width="2.4"/>
    <circle cx="78" cy="132" r="3" fill="#cbd5e1"/>
    <circle cx="94" cy="128" r="4.5" fill="#cbd5e1"/>
    <ellipse cx="152" cy="128" rx="34" ry="15" fill="rgba(253,224,71,0.16)" stroke="#fde047" stroke-width="2.2"/>
    <circle cx="152" cy="128" r="6" fill="#fde047"/>
    <line x1="152" y1="116" x2="152" y2="119" stroke="#fde047" stroke-width="2"/>
    <line x1="152" y1="137" x2="152" y2="140" stroke="#fde047" stroke-width="2"/>
    <line x1="138" y1="128" x2="142" y2="128" stroke="#fde047" stroke-width="2"/>
    <line x1="162" y1="128" x2="166" y2="128" stroke="#fde047" stroke-width="2"/>
</svg>`;

// ============================================================================
// ORDLØSE SVG-DIAGRAM-OVERLAYS — DEL 2 (Spejl-ideen og mødet i kælderen)
// ============================================================================

// S2-0A. En morgen kiggede Maciek på sit lille spejl
const OVERLAY_S2_LOOK_SMALL_MIRROR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="42" cy="128" r="8" fill="#fde047"/>
    <line x1="62" y1="128" x2="126" y2="128" stroke="#7ec4ce" stroke-width="2.8" stroke-dasharray="5,3"/>
    <polygon points="124,122 136,128 124,134" fill="#7ec4ce"/>
    <ellipse cx="174" cy="128" rx="14" ry="16" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="2.6"/>
    <line x1="168" y1="122" x2="178" y2="132" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/>
</svg>`;

// S2-0B. Og fik pludselig en genial idé (lysende pære)
const OVERLAY_S2_BRILLIANT_IDEA = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="120" cy="126" r="11" fill="rgba(253,224,71,0.32)" stroke="#fde047" stroke-width="2.6"/>
    <line x1="115" y1="141" x2="125" y2="141" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="120" y1="109" x2="120" y2="112" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="94" y1="126" x2="102" y2="126" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="138" y1="126" x2="146" y2="126" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="100" y1="114" x2="106" y2="118" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="140" y1="114" x2="134" y2="118" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
</svg>`;

// S2-1A. Basilisken forvandler alt den ser på til sten (blik → sten)
const OVERLAY_S2_GAZE_TO_STONE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 32 128 Q 54 115 76 128 Q 54 141 32 128 Z" fill="rgba(253,224,71,0.25)" stroke="#fde047" stroke-width="2.4"/>
    <circle cx="54" cy="128" r="5" fill="#fde047"/>
    <line x1="86" y1="128" x2="146" y2="128" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="144,122 156,128 144,134" fill="#fde047"/>
    <polygon points="168,142 164,126 178,114 198,116 206,130 198,142" fill="#64748b" stroke="#cbd5e1" stroke-width="2.2"/>
</svg>`;

// S2-1B. Så den må se sig selv! (stråle rammer spejl og vender tilbage)
const OVERLAY_S2_MUST_SEE_SELF = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="52" cy="128" r="10" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="2.4"/>
    <line x1="68" y1="122" x2="162" y2="122" stroke="#fde047" stroke-width="2.6"/>
    <polygon points="160,117 170,122 160,127" fill="#fde047"/>
    <line x1="168" y1="134" x2="74" y2="134" stroke="#38bdf8" stroke-width="2.8"/>
    <polygon points="76,129 66,134 76,139" fill="#38bdf8"/>
    <rect x="176" y="112" width="12" height="32" rx="2" fill="#38bdf8" fill-opacity="0.35" stroke="#e0f2fe" stroke-width="2.4"/>
</svg>`;

// S2-2A. Drengen gik hen til glarmesteren og bad om
const OVERLAY_S2_WENT_TO_GLAZIER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="48" cy="122" r="5" fill="#fde047"/>
    <path d="M 40 138 Q 48 128 56 138" fill="none" stroke="#fde047" stroke-width="2.4"/>
    <line x1="68" y1="128" x2="140" y2="128" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
    <polygon points="138,122 150,128 138,134" fill="#7ec4ce"/>
    <rect x="164" y="114" width="38" height="28" rx="3" fill="rgba(56,189,248,0.20)" stroke="#38bdf8" stroke-width="2.4"/>
    <line x1="173" y1="120" x2="185" y2="132" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/>
</svg>`;

// S2-2B. Et stort, rent spejl i træramme
const OVERLAY_S2_BIG_CLEAN_MIRROR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <rect x="78" y="112" width="84" height="32" rx="4" fill="rgba(56,189,248,0.26)" stroke="#d97706" stroke-width="3.6"/>
    <line x1="96" y1="118" x2="112" y2="134" stroke="#e0f2fe" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="114" y1="118" x2="124" y2="128" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
    <circle cx="146" cy="122" r="3" fill="#fde047"/>
</svg>`;

// S2-3A. Indbyggerne hjalp Maciek og gav ham en lys fakkel
const OVERLAY_S2_BRIGHT_TORCH = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="48" cy="122" r="5" fill="#e2e8f0"/><path d="M 40 138 Q 48 128 56 138" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
    <line x1="68" y1="128" x2="124" y2="128" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="122,122 134,128 122,134" fill="#fde047"/>
    <line x1="168" y1="142" x2="168" y2="126" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
    <path d="M 168 110 C 174 116 177 120 177 125 A 9 9 0 1 1 159 125 C 159 120 163 116 168 110 Z" fill="#fb923c" stroke="#fde047" stroke-width="2"/>
</svg>`;

// S2-3B. For i kælderen var det helt mørkt (mørk bue + lyskegle)
const OVERLAY_S2_COMPLETELY_DARK_CELLAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.86)"/>
    <path d="M 88 144 C 90 112 152 112 154 144 Z" fill="#020408" stroke="#475569" stroke-width="2.4"/>
    <polygon points="48,128 116,116 116,140" fill="rgba(253,224,71,0.22)"/>
    <circle cx="46" cy="128" r="5" fill="#fde047"/>
</svg>`;

// S2-4A. Maciek holdt spejlet fast foran sit ansigt
const OVERLAY_S2_HELD_MIRROR_IN_FRONT = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="76" cy="128" r="11" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="2.4"/>
    <line x1="94" y1="128" x2="122" y2="128" stroke="#7ec4ce" stroke-width="2.8" stroke-linecap="round"/>
    <rect x="130" y="112" width="14" height="32" rx="2" fill="rgba(56,189,248,0.35)" stroke="#38bdf8" stroke-width="2.6"/>
    <line x1="154" y1="120" x2="184" y2="120" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3,3"/>
    <line x1="154" y1="136" x2="184" y2="136" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3,3"/>
</svg>`;

// S2-4B. For at beskytte sine egne øjne (skjold + øjne)
const OVERLAY_S2_PROTECT_OWN_EYES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 120 111 L 146 118 L 146 130 C 146 138 133 142 120 144 C 107 142 94 138 94 130 L 94 118 Z" fill="rgba(134,239,172,0.22)" stroke="#86efac" stroke-width="2.4"/>
    <circle cx="111" cy="127" r="4" fill="#e2e8f0"/>
    <circle cx="129" cy="127" r="4" fill="#e2e8f0"/>
    <circle cx="111" cy="127" r="1.6" fill="#0b1326"/>
    <circle cx="129" cy="127" r="1.6" fill="#0b1326"/>
</svg>`;

// S2-5A. Langsomt og forsigtigt gik han ned ad de gamle stentrapper
const OVERLAY_S2_SLOWLY_DOWN_STAIRS = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <polyline points="44,114 82,114 82,124 120,124 120,134 158,134 158,144 196,144" fill="none" stroke="#94a3b8" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="64" cy="110" r="3" fill="#fde047"/>
    <circle cx="102" cy="120" r="3" fill="#fde047"/>
    <circle cx="140" cy="130" r="3" fill="#fde047"/>
    <circle cx="176" cy="140" r="3.5" fill="#38bdf8"/>
</svg>`;

// S2-5B. Lige ind i den mørke kælder (lige pil → mørk bue)
const OVERLAY_S2_STRAIGHT_INTO_CELLAR = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="34" y1="128" x2="122" y2="128" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="120,121 134,128 120,135" fill="#fde047"/>
    <path d="M 144 144 C 146 114 202 114 204 144 Z" fill="#090d14" stroke="#94a3b8" stroke-width="2.6"/>
</svg>`;

// S2-6A. Nede herskede en dyb stilhed (↓ + dæmpet bølge)
const OVERLAY_S2_DEEP_SILENCE_BELOW = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="56" y1="114" x2="56" y2="136" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
    <polygon points="50,133 56,143 62,133" fill="#7ec4ce"/>
    <line x1="96" y1="128" x2="196" y2="128" stroke="#64748b" stroke-width="2.4" stroke-dasharray="6,4"/>
    <circle cx="146" cy="128" r="12" fill="none" stroke="#94a3b8" stroke-width="2"/>
    <line x1="138" y1="120" x2="154" y2="136" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
</svg>`;

// S2-6B. Blandt stenstatuer lyste to gule øjne
const OVERLAY_S2_STATUES_AND_EYES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.86)"/>
    <rect x="38" y="120" width="16" height="22" rx="3" fill="#475569" stroke="#94a3b8" stroke-width="1.8"/>
    <rect x="64" y="118" width="16" height="24" rx="3" fill="#475569" stroke="#94a3b8" stroke-width="1.8"/>
    <rect x="160" y="118" width="16" height="24" rx="3" fill="#475569" stroke="#94a3b8" stroke-width="1.8"/>
    <rect x="186" y="120" width="16" height="22" rx="3" fill="#475569" stroke="#94a3b8" stroke-width="1.8"/>
    <circle cx="109" cy="128" r="6" fill="#fde047"/>
    <circle cx="131" cy="128" r="6" fill="#fde047"/>
    <circle cx="109" cy="128" r="2.2" fill="#0b1326"/>
    <circle cx="131" cy="128" r="2.2" fill="#0b1326"/>
</svg>`;

// S2-7A. Den sultne basilisk kom ud af det mørke hjørne
const OVERLAY_S2_MONSTER_FROM_CORNER = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <polygon points="24,144 24,112 88,144" fill="#020408" stroke="#64748b" stroke-width="2"/>
    <circle cx="64" cy="130" r="9" fill="rgba(251,146,60,0.3)" stroke="#fb923c" stroke-width="2.4"/>
    <line x1="82" y1="128" x2="178" y2="128" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="176,121 190,128 176,135" fill="#ef4444"/>
</svg>`;

// S2-7B. Og kiggede vredt direkte på drengen (rød-gul stråle →)
const OVERLAY_S2_ANGRY_GAZE_AT_BOY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 32 128 Q 52 115 72 128 Q 52 141 32 128 Z" fill="rgba(239,68,68,0.28)" stroke="#ef4444" stroke-width="2.4"/>
    <circle cx="52" cy="128" r="5" fill="#fde047"/>
    <line x1="82" y1="128" x2="156" y2="128" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="154,121 168,128 154,135" fill="#ef4444"/>
    <circle cx="192" cy="122" r="5.5" fill="#7ec4ce"/>
    <path d="M 182 139 Q 192 128 202 139" fill="none" stroke="#7ec4ce" stroke-width="2.4"/>
</svg>`;

// S2-8A. Men i stedet for Maciek så uhyret i det store spejl (Maciek ≠ spejl)
const OVERLAY_S2_INSTEAD_OF_MACIEK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="52" cy="128" r="11" fill="rgba(126,196,206,0.2)" stroke="#7ec4ce" stroke-width="2.2"/>
    <line x1="42" y1="118" x2="62" y2="138" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="92" y1="123" x2="116" y2="123" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="92" y1="133" x2="116" y2="133" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="110" y1="117" x2="98" y2="139" stroke="#fde047" stroke-width="2.4"/>
    <rect x="148" y="112" width="52" height="32" rx="3" fill="rgba(56,189,248,0.28)" stroke="#d97706" stroke-width="3"/>
</svg>`;

// S2-8B. Sit eget, skræmmende ansigt! (spejlede øjne i rammen)
const OVERLAY_S2_OWN_SCARY_FACE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.86)"/>
    <rect x="78" y="111" width="84" height="34" rx="4" fill="rgba(56,189,248,0.24)" stroke="#d97706" stroke-width="3"/>
    <circle cx="106" cy="127" r="6" fill="#fde047" stroke="#ef4444" stroke-width="2"/>
    <circle cx="134" cy="127" r="6" fill="#fde047" stroke="#ef4444" stroke-width="2"/>
    <line x1="100" y1="118" x2="112" y2="122" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="140" y1="118" x2="128" y2="122" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;

// ============================================================================
// ORDLØSE SVG-DIAGRAM-OVERLAYS — DEL 3 (Forstening, redning og fest)
// ============================================================================

// S3-0A. På et sekund vendte det magiske blik tilbage fra spejlet (←)
const OVERLAY_S3_INSTANT_REFLECTION = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <rect x="176" y="112" width="14" height="32" rx="2" fill="rgba(56,189,248,0.35)" stroke="#38bdf8" stroke-width="2.6"/>
    <line x1="168" y1="128" x2="64" y2="128" stroke="#fde047" stroke-width="3.4" stroke-linecap="round"/>
    <polygon points="66,121 52,128 66,135" fill="#fde047"/>
    <polygon points="120,114 126,124 136,128 126,132 120,142 114,132 104,128 114,124" fill="#38bdf8" opacity="0.85"/>
</svg>`;

// S3-0B. Lige ind i basiliskens øjne (stråle rammer to øjne)
const OVERLAY_S3_STRAIGHT_TO_MONSTER_EYES = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="34" y1="128" x2="126" y2="128" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
    <polygon points="124,121 138,128 124,135" fill="#fde047"/>
    <circle cx="160" cy="128" r="7" fill="#fde047" stroke="#ef4444" stroke-width="2.2"/>
    <circle cx="186" cy="128" r="7" fill="#fde047" stroke="#ef4444" stroke-width="2.2"/>
</svg>`;

// S3-1A. Det skræmmende uhyre hvæsede højt (lydbølger)
const OVERLAY_S3_MONSTER_HISSED = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="62" cy="128" r="10" fill="rgba(239,68,68,0.28)" stroke="#ef4444" stroke-width="2.4"/>
    <path d="M 86 118 A 14 14 0 0 1 86 138" fill="none" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 106 113 A 22 22 0 0 1 106 143" fill="none" stroke="#fb923c" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M 128 109 A 30 30 0 0 1 128 147" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
</svg>`;

// S3-1B. Og forvandledes til en tung, grå sten (uhyre → tung grå sten)
const OVERLAY_S3_MONSTER_TO_HEAVY_STONE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="52" cy="128" r="11" fill="rgba(251,146,60,0.28)" stroke="#fb923c" stroke-width="2.4"/>
    <line x1="76" y1="128" x2="134" y2="128" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
    <polygon points="132,122 144,128 132,134" fill="#94a3b8"/>
    <polygon points="158,142 154,124 172,113 196,115 206,130 198,142" fill="#64748b" stroke="#e2e8f0" stroke-width="2.4"/>
</svg>`;

// S3-2A. Straks forsvandt den onde magi (ond magi krydset ud + klare gnister)
const OVERLAY_S3_EVIL_MAGIC_VANISHED = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <polygon points="62,114 52,128 64,128 56,142 78,125 66,125" fill="#a855f7" opacity="0.65"/>
    <circle cx="64" cy="128" r="15" fill="none" stroke="#ef4444" stroke-width="2.6"/>
    <line x1="53" y1="117" x2="75" y2="139" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="94" y1="128" x2="144" y2="128" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="142,122 154,128 142,134" fill="#fde047"/>
    <circle cx="180" cy="128" r="11" fill="rgba(253,224,71,0.25)" stroke="#fde047" stroke-width="2.2"/>
    <circle cx="180" cy="128" r="4" fill="#fde047"/>
</svg>`;

// S3-2B. Alle stenstatuer blev igen levende mennesker! (grå blokke → varme figurer)
const OVERLAY_S3_STATUES_ALIVE_AGAIN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <rect x="36" y="118" width="16" height="24" rx="3" fill="#64748b" stroke="#94a3b8" stroke-width="2"/>
    <rect x="60" y="118" width="16" height="24" rx="3" fill="#64748b" stroke="#94a3b8" stroke-width="2"/>
    <line x1="90" y1="128" x2="134" y2="128" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>
    <polygon points="132,122 144,128 132,134" fill="#86efac"/>
    <circle cx="168" cy="121" r="5" fill="#fde047"/><path d="M 160 138 Q 168 128 176 138" fill="none" stroke="#fde047" stroke-width="2.4"/>
    <circle cx="196" cy="121" r="5" fill="#86efac"/><path d="M 188 138 Q 196 128 204 138" fill="none" stroke="#86efac" stroke-width="2.4"/>
</svg>`;

// S3-3A. De reddede indbyggere takkede Maciek
const OVERLAY_S3_THANKED_MACIEK = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="48" cy="122" r="5" fill="#e2e8f0"/><path d="M 40 138 Q 48 128 56 138" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
    <circle cx="72" cy="122" r="5" fill="#e2e8f0"/><path d="M 64 138 Q 72 128 80 138" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
    <line x1="92" y1="128" x2="144" y2="128" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>
    <polygon points="142,122 154,128 142,134" fill="#86efac"/>
    <circle cx="182" cy="128" r="13" fill="rgba(134,239,172,0.22)" stroke="#86efac" stroke-width="2.4"/>
    <polyline points="175,128 180,133 190,122" fill="none" stroke="#fde047" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// S3-3B. Og gik hurtigt sammen med ham ud på den lyse gade (↗ sol)
const OVERLAY_S3_OUT_TO_BRIGHT_STREET = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <polyline points="34,142 64,142 64,132 94,132 94,122 124,122" fill="none" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="56" y1="138" x2="146" y2="116" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <polygon points="141,111 156,114 145,123" fill="#fde047"/>
    <circle cx="186" cy="126" r="10" fill="#fde047"/>
</svg>`;

// S3-4A. Hele Warszawa fejrede den kloge drengs mod (vimpler + stjerneskjold)
const OVERLAY_S3_CELEBRATED_COURAGE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 24 115 Q 120 130 216 115" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <polygon points="54,120 66,121 60,133" fill="#fde047"/>
    <polygon points="94,123 106,124 100,136" fill="#38bdf8"/>
    <polygon points="134,124 146,123 140,136" fill="#f472b6"/>
    <polygon points="174,121 186,120 180,133" fill="#86efac"/>
</svg>`;

// S3-4B. Alle sang og klappede på torvet (noder + jubel)
const OVERLAY_S3_SANG_AND_CLAPPED = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="54" cy="136" r="5" fill="#fde047"/><line x1="59" y1="136" x2="59" y2="116" stroke="#fde047" stroke-width="2.4"/>
    <circle cx="78" cy="133" r="5" fill="#fde047"/><line x1="83" y1="133" x2="83" y2="113" stroke="#fde047" stroke-width="2.4"/>
    <line x1="59" y1="116" x2="83" y2="113" stroke="#fde047" stroke-width="3"/>
    <circle cx="136" cy="124" r="5" fill="#86efac"/><path d="M 124 116 L 136 130 L 148 116" fill="none" stroke="#86efac" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="178" cy="124" r="5" fill="#7ec4ce"/><path d="M 166 116 L 178 130 L 190 116" fill="none" stroke="#7ec4ce" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;

// S3-5A. Folk forstod, at frygt kan besejres med fornuft (lys pære →)
const OVERLAY_S3_DEFEAT_FEAR_WITH_MIND = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="62" cy="126" r="11" fill="rgba(253,224,71,0.3)" stroke="#fde047" stroke-width="2.4"/>
    <line x1="57" y1="141" x2="67" y2="141" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="88" y1="128" x2="144" y2="128" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>
    <polygon points="142,122 154,128 142,134" fill="#86efac"/>
    <circle cx="182" cy="128" r="13" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="2.2"/>
    <line x1="173" y1="119" x2="191" y2="137" stroke="#86efac" stroke-width="2.8" stroke-linecap="round"/>
</svg>`;

// S3-5B. Og ikke kun med styrke og sværd (sværd ≠ fornuft)
const OVERLAY_S3_NOT_ONLY_SWORD = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="54" y1="138" x2="94" y2="114" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
    <line x1="58" y1="128" x2="68" y2="140" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="112" y1="123" x2="134" y2="123" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="112" y1="133" x2="134" y2="133" stroke="#94a3b8" stroke-width="2.4"/>
    <line x1="129" y1="117" x2="117" y2="139" stroke="#fde047" stroke-width="2.4"/>
    <circle cx="176" cy="126" r="11" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="2.4"/>
    <line x1="171" y1="141" x2="181" y2="141" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;

// S3-6A. Fra den dag var gaden Krzywe Koło igen glad (→ glad gade)
const OVERLAY_S3_FROM_THAT_DAY_HAPPY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="48" cy="128" r="6" fill="#fde047"/>
    <line x1="58" y1="128" x2="136" y2="128" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>
    <polygon points="134,122 146,128 134,134" fill="#86efac"/>
    <circle cx="180" cy="128" r="13" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="2.4"/>
    <circle cx="175" cy="125" r="1.8" fill="#fde047"/>
    <circle cx="185" cy="125" r="1.8" fill="#fde047"/>
    <path d="M 174 132 Q 180 137 186 132" fill="none" stroke="#86efac" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;

// S3-6B. Højlydt og fuld af legende børn
const OVERLAY_S3_PLAYING_CHILDREN = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="64" cy="122" r="5" fill="#fde047"/><path d="M 54 136 Q 64 126 74 136" fill="none" stroke="#fde047" stroke-width="2.4"/>
    <circle cx="120" cy="120" r="5" fill="#86efac"/><path d="M 110 134 Q 120 124 130 134" fill="none" stroke="#86efac" stroke-width="2.4"/>
    <circle cx="176" cy="122" r="5" fill="#38bdf8"/><path d="M 166 136 Q 176 126 186 136" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
    <line x1="36" y1="142" x2="204" y2="142" stroke="#94a3b8" stroke-width="2"/>
</svg>`;

// S3-7A. Og det store spejl blev et symbol i byen
const OVERLAY_S3_MIRROR_SYMBOL = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <rect x="54" y="113" width="44" height="30" rx="3" fill="rgba(56,189,248,0.28)" stroke="#d97706" stroke-width="3"/>
    <line x1="110" y1="128" x2="146" y2="128" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
    <polygon points="144,122 156,128 144,134" fill="#fde047"/>
    <polygon points="182,113 186,123 197,124 189,131 191,142 182,136 173,142 175,131 167,124 178,123" fill="#fde047"/>
</svg>`;

// S3-7B. På visdom, fred og mod (pære + skjold + stjerne)
const OVERLAY_S3_WISDOM_PEACE_COURAGE = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <circle cx="56" cy="126" r="10" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="2.2"/>
    <line x1="52" y1="140" x2="60" y2="140" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M 120 113 L 136 119 L 136 129 C 136 136 128 140 120 142 C 112 140 104 136 104 129 L 104 119 Z" fill="rgba(134,239,172,0.22)" stroke="#86efac" stroke-width="2.2"/>
    <polygon points="184,114 188,123 198,124 190,130 192,140 184,135 176,140 178,130 170,124 180,123" fill="#38bdf8"/>
</svg>`;

// S3-8A. Den dag i dag kan man i det gamle Warszawa se basiliskens skilt (→ •)
const OVERLAY_S3_SIGN_TODAY = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <line x1="28" y1="128" x2="118" y2="128" stroke="#94a3b8" stroke-width="2.6"/>
    <circle cx="42" cy="128" r="5" fill="#94a3b8"/>
    <circle cx="118" cy="128" r="7.5" fill="#fde047" stroke="#0b1326" stroke-width="2"/>
    <circle cx="118" cy="128" r="12" fill="none" stroke="#38bdf8" stroke-width="2"/>
    <line x1="158" y1="114" x2="206" y2="114" stroke="#cbd5e1" stroke-width="2.4"/>
    <rect x="166" y="118" width="32" height="22" rx="3" fill="rgba(217,119,6,0.32)" stroke="#fbbf24" stroke-width="2.2"/>
</svg>`;

// S3-8B. Som minder om denne gamle legende (åben bog + erindringsbue ←)
const OVERLAY_S3_REMINDS_OLD_LEGEND = `
<svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
    <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.84)"/>
    <path d="M 62 118 Q 92 114 102 120 L 102 140 Q 92 135 62 138 Z" fill="rgba(253,224,71,0.18)" stroke="#fde047" stroke-width="2"/>
    <path d="M 142 118 Q 112 114 102 120 L 102 140 Q 112 135 142 138 Z" fill="rgba(253,224,71,0.18)" stroke="#fde047" stroke-width="2"/>
    <path d="M 196 130 Q 178 112 158 126" fill="none" stroke="#7ec4ce" stroke-width="2.6"/>
    <polygon points="162,120 152,129 166,130" fill="#7ec4ce"/>
</svg>`;

export const BAZYLISZEK_VISUAL_NODES = [
    // ========================================================================
    // DEL 1 (scene: 0) — 9 sætninger × 2 chunks = 18 noder
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'bz_s1_dawno_stara_warszawa',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'Dawno temu w starej Warszawie',
        matchTokens: ['dawno', 'temu', 'starej', 'warszawie'],
        leftTitle: 'Dawno temu w starej Warszawie (←)',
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
        leftTitle: 'Pod starym domem głęboka, ciemna piwnica (↓)',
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
        leftTitle: 'Nikt nie chciał wchodzić do piwnicy (✕)',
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
        leftTitle: 'Bardziej niebezpieczne niż ostry miecz (>)',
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
        leftTitle: 'Kiedy ktoś spojrzał w jego oczy (→)',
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
        leftTitle: 'Od razu zamieniał się w szary kamień (→)',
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
        leftTitle: 'Wielu ludzi zeszło po schodach na dół (↘)',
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
        leftTitle: 'Żaden z nich nie wrócił do domu (✕)',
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
        leftTitle: 'Jak pokonać potwora bez walki? (?)',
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
    // DEL 2 (scene: 1) — 9 sætninger × 2 chunks = 18 noder
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'bz_s2_spojrzal_na_lusterko',
        scene: 1,
        icon: ICON_MIRROR,
        chipLabel: 'Pewnego ranka Maciek spojrzał na swoje małe lusterko',
        matchTokens: ['pewnego', 'ranka', 'maciek', 'spojrzał', 'swoje', 'małe', 'lusterko'],
        leftTitle: 'Maciek spojrzał na małe lusterko (→)',
        leftImg: 'assets/bazyliszek_s2/maciek_pomysl.jpg',
        hybridOverlaySvg: OVERLAY_S2_LOOK_SMALL_MIRROR,
        vrimmelSpot: { x: 18, y: 66, radius: 15, label: 'Maciek i małe lusterko' }
    },
    {
        id: 'bz_s2_genialny_pomysl',
        scene: 1,
        icon: ICON_SPARK,
        chipLabel: 'i nagle wpadł na genialny pomysł',
        matchTokens: ['nagle', 'wpadł', 'genialny', 'pomysł'],
        leftTitle: 'Nagle wpadł na genialny pomysł! (!)',
        leftImg: 'assets/bazyliszek_s2/maciek_pomysl.jpg',
        hybridOverlaySvg: OVERLAY_S2_BRILLIANT_IDEA,
        vrimmelSpot: { x: 22, y: 54, radius: 14, label: 'Genialny pomysł Maćka' }
    },

    // --- SÆTNING 2 (Line 1) ---
    {
        id: 'bz_s2_zamienia_wszystko_patrzy',
        scene: 1,
        icon: ICON_STONE,
        chipLabel: 'Bazyliszek zamienia w kamień wszystko, na co patrzy',
        matchTokens: ['bazyliszek', 'zamienia', 'kamień', 'wszystko', 'co', 'patrzy'],
        leftTitle: 'Zamienia w kamień wszystko, na co patrzy (→)',
        leftImg: 'assets/bazyliszek_s2/maciek_pomysl.jpg',
        hybridOverlaySvg: OVERLAY_S2_GAZE_TO_STONE,
        vrimmelSpot: { x: 20, y: 60, radius: 14, label: 'Zamienia w kamień wszystko' }
    },
    {
        id: 'bz_s2_zobaczyc_samego_siebie',
        scene: 1,
        icon: ICON_MIRROR,
        chipLabel: 'więc musi zobaczyć samego siebie! powiedział głośno',
        matchTokens: ['więc', 'musi', 'zobaczyć', 'samego', 'siebie', 'powiedział', 'głośno'],
        leftTitle: 'Musi zobaczyć samego siebie! (⇄)',
        leftImg: 'assets/bazyliszek_s2/maciek_pomysl.jpg',
        hybridOverlaySvg: OVERLAY_S2_MUST_SEE_SELF,
        vrimmelSpot: { x: 24, y: 64, radius: 15, label: 'Zobaczyć samego siebie' }
    },

    // --- SÆTNING 3 (Line 2) ---
    {
        id: 'bz_s2_poszedl_do_szklarza',
        scene: 1,
        icon: ICON_HOME,
        chipLabel: 'Chłopiec poszedł do szklarza i poprosił',
        matchTokens: ['chłopiec', 'poszedł', 'szklarza', 'poprosił'],
        leftTitle: 'Chłopiec poszedł do szklarza (→)',
        leftImg: 'assets/bazyliszek_s2/szklarz_lustro.jpg',
        hybridOverlaySvg: OVERLAY_S2_WENT_TO_GLAZIER,
        vrimmelSpot: { x: 44, y: 68, radius: 15, label: 'Chłopiec u szklarza' }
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
        vrimmelSpot: { x: 48, y: 62, radius: 15, label: 'Wielkie lustro w drewnianej ramie' }
    },

    // --- SÆTNING 4 (Line 3) ---
    {
        id: 'bz_s2_dali_jasna_pochodnie',
        scene: 1,
        icon: ICON_FLAME,
        chipLabel: 'Mieszkańcy pomogli Maćkowi i dali mu też jasną pochodnię',
        matchTokens: ['mieszkańcy', 'pomogli', 'maćkowi', 'dali', 'mu', 'też', 'jasną', 'pochodnię'],
        leftTitle: 'Dali Maćkowi jasną pochodnię (→)',
        leftImg: 'assets/bazyliszek_s2/pochodnia_schody.jpg',
        hybridOverlaySvg: OVERLAY_S2_BRIGHT_TORCH,
        vrimmelSpot: { x: 54, y: 40, radius: 14, label: 'Jasna pochodnia' }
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
        vrimmelSpot: { x: 64, y: 48, radius: 15, label: 'W piwnicy zupełnie ciemno' }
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
        vrimmelSpot: { x: 60, y: 52, radius: 15, label: 'Lustro przed twarzą' }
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
        vrimmelSpot: { x: 58, y: 48, radius: 14, label: 'Chronić własne oczy' }
    },

    // --- SÆTNING 6 (Line 5) ---
    {
        id: 'bz_s2_powoli_ostroznie_zszedl',
        scene: 1,
        icon: ICON_STAIRS,
        chipLabel: 'Powoli i ostrożnie zszedł po starych, kamiennych schodach',
        matchTokens: ['powoli', 'ostrożnie', 'zszedł', 'po', 'starych', 'kamiennych', 'schodach'],
        leftTitle: 'Powoli zszedł po kamiennych schodach (↘)',
        leftImg: 'assets/bazyliszek_s2/pochodnia_schody.jpg',
        hybridOverlaySvg: OVERLAY_S2_SLOWLY_DOWN_STAIRS,
        vrimmelSpot: { x: 62, y: 58, radius: 15, label: 'Zszedł po kamiennych schodach' }
    },
    {
        id: 'bz_s2_prosto_do_ciemnej_piwnicy',
        scene: 1,
        icon: ICON_STAIRS,
        chipLabel: 'prosto do ciemnej piwnicy',
        matchTokens: ['prosto', 'ciemnej'],
        leftTitle: 'Prosto do ciemnej piwnicy (→)',
        leftImg: 'assets/bazyliszek_s2/piwnica_oczy.jpg',
        hybridOverlaySvg: OVERLAY_S2_STRAIGHT_INTO_CELLAR,
        vrimmelSpot: { x: 74, y: 56, radius: 15, label: 'Prosto do ciemnej piwnicy' }
    },

    // --- SÆTNING 7 (Line 6) ---
    {
        id: 'bz_s2_na_dole_gleboka_cisza',
        scene: 1,
        icon: ICON_SOUND,
        chipLabel: 'Na dole panowała głęboka cisza',
        matchTokens: ['dole', 'panowała', 'głęboka', 'cisza'],
        leftTitle: 'Na dole panowała głęboka cisza (↓)',
        leftImg: 'assets/bazyliszek_s2/piwnica_oczy.jpg',
        hybridOverlaySvg: OVERLAY_S2_DEEP_SILENCE_BELOW,
        vrimmelSpot: { x: 76, y: 66, radius: 15, label: 'Głęboka cisza na dole' }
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
        vrimmelSpot: { x: 84, y: 58, radius: 15, label: 'Dwa żółte oczy wśród posągów' }
    },

    // --- SÆTNING 8 (Line 7) ---
    {
        id: 'bz_s2_wyszedl_z_ciemnego_kata',
        scene: 1,
        icon: ICON_EYE,
        chipLabel: 'Głodny bazyliszek wyszedł z ciemnego kąta',
        matchTokens: ['głodny', 'wyszedł', 'ciemnego', 'kąta'],
        leftTitle: 'Głodny bazyliszek wyszedł z ciemnego kąta (→)',
        leftImg: 'assets/bazyliszek_s2/piwnica_oczy.jpg',
        hybridOverlaySvg: OVERLAY_S2_MONSTER_FROM_CORNER,
        vrimmelSpot: { x: 86, y: 64, radius: 15, label: 'Wyszedł z ciemnego kąta' }
    },
    {
        id: 'bz_s2_ze_zloscia_spojrzal',
        scene: 1,
        icon: ICON_EYE,
        chipLabel: 'i ze złością spojrzał prosto na chłopca',
        matchTokens: ['ze', 'złością', 'chłopca'],
        leftTitle: 'Ze złością spojrzał prosto na chłopca (→)',
        leftImg: 'assets/bazyliszek_s2/lustro_odbicie.jpg',
        hybridOverlaySvg: OVERLAY_S2_ANGRY_GAZE_AT_BOY,
        vrimmelSpot: { x: 80, y: 68, radius: 15, label: 'Spojrzał prosto na chłopca' }
    },

    // --- SÆTNING 9 (Line 8) ---
    {
        id: 'bz_s2_zamiast_macka_w_lustrze',
        scene: 1,
        icon: ICON_MIRROR,
        chipLabel: 'Ale zamiast Maćka potwór zobaczył w wielkim lustrze',
        matchTokens: ['ale', 'zamiast', 'maćka', 'potwór', 'wielkim', 'lustrze'],
        leftTitle: 'Zamiast Maćka zobaczył w wielkim lustrze (≠)',
        leftImg: 'assets/bazyliszek_s2/lustro_odbicie.jpg',
        hybridOverlaySvg: OVERLAY_S2_INSTEAD_OF_MACIEK,
        vrimmelSpot: { x: 76, y: 74, radius: 15, label: 'Odbicie w wielkim lustrze' }
    },
    {
        id: 'bz_s2_swoja_wlasna_twarz',
        scene: 1,
        icon: ICON_EYE,
        chipLabel: 'swoją własną, straszną twarz!',
        matchTokens: ['własną', 'straszną', 'twarz'],
        leftTitle: 'Swoją własną, straszną twarz! (!)',
        leftImg: 'assets/bazyliszek_s2/lustro_odbicie.jpg',
        hybridOverlaySvg: OVERLAY_S2_OWN_SCARY_FACE,
        vrimmelSpot: { x: 74, y: 76, radius: 15, label: 'Własna, straszna twarz' }
    },

    // ========================================================================
    // DEL 3 (scene: 2) — 9 sætninger × 2 chunks = 18 noder
    // ========================================================================

    // --- SÆTNING 1 (Line 0) ---
    {
        id: 'bz_s3_w_jednej_sekundzie_wrocilo',
        scene: 2,
        icon: ICON_MIRROR,
        chipLabel: 'W jednej sekundzie magiczne spojrzenie wróciło z lustra',
        matchTokens: ['jednej', 'sekundzie', 'magiczne', 'spojrzenie', 'wróciło', 'lustra'],
        leftTitle: 'Magiczne spojrzenie wróciło z lustra (←)',
        leftImg: 'assets/bazyliszek_s3/kamienny_bazyliszek.jpg',
        hybridOverlaySvg: OVERLAY_S3_INSTANT_REFLECTION,
        vrimmelSpot: { x: 24, y: 66, radius: 15, label: 'Spojrzenie wróciło z lustra' }
    },
    {
        id: 'bz_s3_prosto_w_oczy_bazyliszka',
        scene: 2,
        icon: ICON_EYE,
        chipLabel: 'prosto w oczy bazyliszka',
        matchTokens: ['prosto', 'oczy', 'bazyliszka'],
        leftTitle: 'Prosto w oczy bazyliszka (→)',
        leftImg: 'assets/bazyliszek_s3/kamienny_bazyliszek.jpg',
        hybridOverlaySvg: OVERLAY_S3_STRAIGHT_TO_MONSTER_EYES,
        vrimmelSpot: { x: 30, y: 62, radius: 15, label: 'Prosto w oczy bazyliszka' }
    },

    // --- SÆTNING 2 (Line 1) ---
    {
        id: 'bz_s3_potwor_glosno_syknal',
        scene: 2,
        icon: ICON_SOUND,
        chipLabel: 'Straszny potwór głośno syknął',
        matchTokens: ['straszny', 'potwór', 'głośno', 'syknął'],
        leftTitle: 'Straszny potwór głośno syknął (!)',
        leftImg: 'assets/bazyliszek_s3/kamienny_bazyliszek.jpg',
        hybridOverlaySvg: OVERLAY_S3_MONSTER_HISSED,
        vrimmelSpot: { x: 28, y: 58, radius: 15, label: 'Potwór głośno syknął' }
    },
    {
        id: 'bz_s3_zamienil_sie_w_kamien',
        scene: 2,
        icon: ICON_STONE,
        chipLabel: 'i na oczach Maćka zamienił się w ciężki, szary kamień',
        matchTokens: ['oczach', 'maćka', 'zamienił', 'ciężki', 'szary', 'kamień'],
        leftTitle: 'Zamienił się w ciężki, szary kamień (→)',
        leftImg: 'assets/bazyliszek_s3/kamienny_bazyliszek.jpg',
        hybridOverlaySvg: OVERLAY_S3_MONSTER_TO_HEAVY_STONE,
        vrimmelSpot: { x: 26, y: 74, radius: 16, label: 'Kamienny bazyliszek' }
    },

    // --- SÆTNING 3 (Line 2) ---
    {
        id: 'bz_s3_zniknela_zla_magia',
        scene: 2,
        icon: ICON_SPARK,
        chipLabel: 'Natychmiast zniknęła zła magia',
        matchTokens: ['natychmiast', 'zniknęła', 'zła', 'magia'],
        leftTitle: 'Natychmiast zniknęła zła magia (✕)',
        leftImg: 'assets/bazyliszek_s3/zywi_ludzie.jpg',
        hybridOverlaySvg: OVERLAY_S3_EVIL_MAGIC_VANISHED,
        vrimmelSpot: { x: 42, y: 60, radius: 15, label: 'Zniknęła zła magia' }
    },
    {
        id: 'bz_s3_posagi_zywymi_ludzmi',
        scene: 2,
        icon: ICON_SPARK,
        chipLabel: 'a wszystkie kamienne posągi w piwnicy znowu stały się żywymi ludźmi!',
        matchTokens: ['wszystkie', 'kamienne', 'posągi', 'piwnicy', 'znowu', 'stały', 'żywymi', 'ludźmi'],
        leftTitle: 'Kamienne posągi stały się żywymi ludźmi (→)',
        leftImg: 'assets/bazyliszek_s3/zywi_ludzie.jpg',
        hybridOverlaySvg: OVERLAY_S3_STATUES_ALIVE_AGAIN,
        vrimmelSpot: { x: 48, y: 68, radius: 16, label: 'Żywi ludzie w piwnicy' }
    },

    // --- SÆTNING 4 (Line 3) ---
    {
        id: 'bz_s3_podziekowali_mackowi',
        scene: 2,
        icon: ICON_SHIELD,
        chipLabel: 'Uratowani mieszkańcy podziękowali Maćkowi',
        matchTokens: ['uratowani', 'mieszkańcy', 'podziękowali', 'maćkowi'],
        leftTitle: 'Uratowani mieszkańcy podziękowali Maćkowi (→)',
        leftImg: 'assets/bazyliszek_s3/zywi_ludzie.jpg',
        hybridOverlaySvg: OVERLAY_S3_THANKED_MACIEK,
        vrimmelSpot: { x: 52, y: 64, radius: 15, label: 'Podziękowali Maćkowi' }
    },
    {
        id: 'bz_s3_wyszli_na_jasna_ulice',
        scene: 2,
        icon: ICON_HOME,
        chipLabel: 'i razem z nim szybko wyszli na jasną ulicę',
        matchTokens: ['razem', 'nim', 'szybko', 'wyszli', 'jasną', 'ulicę'],
        leftTitle: 'Szybko wyszli na jasną ulicę (↗)',
        leftImg: 'assets/bazyliszek_s3/zywi_ludzie.jpg',
        hybridOverlaySvg: OVERLAY_S3_OUT_TO_BRIGHT_STREET,
        vrimmelSpot: { x: 58, y: 50, radius: 15, label: 'Wyszli na jasną ulicę' }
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
        vrimmelSpot: { x: 68, y: 60, radius: 16, label: 'Święto na rynku w Warszawie' }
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
        vrimmelSpot: { x: 74, y: 66, radius: 15, label: 'Śpiewali i klaskali na rynku' }
    },

    // --- SÆTNING 6 (Line 5) ---
    {
        id: 'bz_s3_pokonac_rozumem',
        scene: 2,
        icon: ICON_SPARK,
        chipLabel: 'Ludzie zrozumieli, że strach można pokonać rozumem',
        matchTokens: ['ludzie', 'zrozumieli', 'że', 'strach', 'można', 'pokonać', 'rozumem'],
        leftTitle: 'Strach można pokonać rozumem (→)',
        leftImg: 'assets/bazyliszek_s3/swieto_rynek.jpg',
        hybridOverlaySvg: OVERLAY_S3_DEFEAT_FEAR_WITH_MIND,
        vrimmelSpot: { x: 66, y: 54, radius: 15, label: 'Pokonać strach rozumem' }
    },
    {
        id: 'bz_s3_nie_tylko_sila_mieczem',
        scene: 2,
        icon: ICON_SHIELD,
        chipLabel: 'a nie tylko siłą i mieczem',
        matchTokens: ['nie', 'tylko', 'siłą', 'mieczem'],
        leftTitle: 'Nie tylko siłą i mieczem (≠)',
        leftImg: 'assets/bazyliszek_s3/swieto_rynek.jpg',
        hybridOverlaySvg: OVERLAY_S3_NOT_ONLY_SWORD,
        vrimmelSpot: { x: 70, y: 56, radius: 14, label: 'Nie tylko siłą i mieczem' }
    },

    // --- SÆTNING 7 (Line 6) ---
    {
        id: 'bz_s3_od_tego_dnia_ulica',
        scene: 2,
        icon: ICON_HOME,
        chipLabel: 'Od tego dnia ulica Krzywe Koło znów była wesoła',
        matchTokens: ['od', 'tego', 'dnia', 'ulica', 'krzywe', 'koło', 'znów', 'była', 'wesoła'],
        leftTitle: 'Od tego dnia ulica znów była wesoła (→)',
        leftImg: 'assets/bazyliszek_s3/ulica_dzieci.jpg',
        hybridOverlaySvg: OVERLAY_S3_FROM_THAT_DAY_HAPPY,
        vrimmelSpot: { x: 80, y: 46, radius: 15, label: 'Wesoła ulica Krzywe Koło' }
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
        vrimmelSpot: { x: 82, y: 54, radius: 15, label: 'Bawiące się dzieci' }
    },

    // --- SÆTNING 8 (Line 7) ---
    {
        id: 'bz_s3_wielkie_lustro_symbolem',
        scene: 2,
        icon: ICON_MIRROR,
        chipLabel: 'A wielkie lustro stało się w mieście symbolem',
        matchTokens: ['wielkie', 'lustro', 'stało', 'mieście', 'symbolem'],
        leftTitle: 'Wielkie lustro stało się symbolem (→)',
        leftImg: 'assets/bazyliszek_s3/znak_bazyliszka.jpg',
        hybridOverlaySvg: OVERLAY_S3_MIRROR_SYMBOL,
        vrimmelSpot: { x: 88, y: 74, radius: 15, label: 'Wielkie lustro jako symbol' }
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
        vrimmelSpot: { x: 86, y: 78, radius: 15, label: 'Mądrość, spokój i odwaga' }
    },

    // --- SÆTNING 9 (Line 8) ---
    {
        id: 'bz_s3_do_dzis_znak_bazyliszka',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'Do dziś w starej Warszawie można zobaczyć znak bazyliszka',
        matchTokens: ['do', 'dziś', 'starej', 'warszawie', 'zobaczyć', 'znak'],
        leftTitle: 'Do dziś można zobaczyć znak bazyliszka (→ •)',
        leftImg: 'assets/bazyliszek_s3/znak_bazyliszka.jpg',
        hybridOverlaySvg: OVERLAY_S3_SIGN_TODAY,
        vrimmelSpot: { x: 92, y: 80, radius: 15, label: 'Znak bazyliszka do dziś' }
    },
    {
        id: 'bz_s3_przypomina_stara_legende',
        scene: 2,
        icon: ICON_BOOK,
        chipLabel: 'który przypomina tę starą legendę',
        matchTokens: ['który', 'przypomina', 'tę', 'starą', 'legendę'],
        leftTitle: 'Który przypomina tę starą legendę (←)',
        leftImg: 'assets/bazyliszek_s3/znak_bazyliszka.jpg',
        hybridOverlaySvg: OVERLAY_S3_REMINDS_OLD_LEGEND,
        vrimmelSpot: { x: 90, y: 84, radius: 14, label: 'Przypomina starą legendę' }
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
    const raw = token.text.toLowerCase().replace(/[»«.,!?;:—–()"„”]/g, '').trim();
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
