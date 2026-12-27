/**
 * KlodsHansA1VisualNodes.js
 *
 * 1:1 visuelle forklaringsbokse til Klods-Hans · Del 1 (A1) efter @andersen-principperne:
 * - Ingen tekstbånd/pille-rammer om ord — hvert ord hæfter sig direkte på sit eget symbol.
 * - Ingen overskrift over billedet/diagrammet, ingen vs.-kolonner, ingen parenteser.
 * - Kun bevægelsespil ved ægte bevægelse; stort rødt kryds (✕) ved negation.
 * - 100 % 1:1 med ordlyden i A1-teksten (src/data/klods_hans_a1_del1.js).
 */

const FONT = 'system-ui, -apple-system, sans-serif';

function wrapSvgDiagram(inner, bg = '#0b1326') {
    return `
        <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
            <rect width="240" height="150" rx="9" fill="${bg}"/>
            ${inner}
        </svg>
    `;
}

function wrapHybridOverlay(inner) {
    return `
        <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
            ${inner}
        </svg>
    `;
}

export const KLODS_HANS_A1_DEL1_VISUAL_NODES = [
    // --- LINJE 0: Der er en gammel gård på landet. Her bor en far med tre sønner. ---
    {
        id: 'kh_a1_gammel_gaard',
        leftTitle: 'en gammel gård',
        leftImg: 'assets/klods_hans_s1/gammel_gaard.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <!-- Ur-symbol for gammel -->
            <circle cx="64" cy="116" r="12" fill="none" stroke="#fcd34d" stroke-width="2"/>
            <line x1="64" y1="116" x2="64" y2="109" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
            <line x1="64" y1="116" x2="70" y2="119" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
            <path d="M 48 112 A 16 16 0 0 1 56 102" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round"/>
            <polygon points="45,110 49,116 52,110" fill="#94a3b8"/>
            <text x="64" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">gammel</text>
            <!-- Gård-symbol -->
            <polygon points="172,102 150,115 194,115" fill="#4ade80" opacity="0.9"/>
            <rect x="155" y="115" width="34" height="16" rx="2" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="1.6"/>
            <rect x="168" y="121" width="8" height="10" fill="#fde047" opacity="0.85"/>
            <text x="172" y="143" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="10.5" font-weight="800">en gård</text>
        `),
        vrimmelSpot: { x: 20, y: 32, radius: 14, label: 'En gammel gård' }
    },
    {
        id: 'kh_a1_paa_landet',
        leftTitle: 'på landet',
        leftImg: 'assets/klods_hans_s1/ude_landet.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <!-- Diskret by-silhuet til venstre (kontrast-anker uden pil) -->
            <rect x="24" y="112" width="12" height="19" rx="1" fill="rgba(148,163,184,0.2)" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 2"/>
            <rect x="38" y="105" width="14" height="26" rx="1" fill="rgba(148,163,184,0.2)" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 2"/>
            <rect x="54" y="115" width="10" height="16" rx="1" fill="rgba(148,163,184,0.2)" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 2"/>
            <text x="44" y="143" text-anchor="middle" fill="#94a3b8" font-family="${FONT}" font-size="9.5" font-weight="800">i byen</text>
            <!-- Grønne træer & marker til højre (ingen bevægelsespil) -->
            <path d="M 110 131 Q 158 118 214 131" fill="rgba(34,197,94,0.25)" stroke="#4ade80" stroke-width="1.6"/>
            <polygon points="134,104 125,127 143,127" fill="#4ade80"/>
            <polygon points="156,101 146,127 166,127" fill="#22c55e" stroke="#fde047" stroke-width="1.2"/>
            <polygon points="190,108 176,118 204,118" fill="#fcd34d"/>
            <rect x="180" y="118" width="20" height="11" fill="rgba(252,211,77,0.3)" stroke="#fcd34d" stroke-width="1.3"/>
            <text x="164" y="143" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="10.5" font-weight="800">på landet</text>
        `),
        vrimmelSpot: { x: 22, y: 26, radius: 14, label: 'På landet' }
    },
    {
        id: 'kh_a1_her_bor',
        leftTitle: 'Her bor',
        leftImg: 'assets/klods_hans_s1/en_gaard.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <!-- Venstre symbol: lokations-pin direkte ned på stedet = HER -->
            <path d="M 60 100 C 52 100 48 106 48 112 C 48 120 60 130 60 130 C 60 130 72 120 72 112 C 72 106 68 100 60 100 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.4"/>
            <circle cx="60" cy="111" r="4" fill="#0b1326"/>
            <ellipse cx="60" cy="131" rx="14" ry="3" fill="none" stroke="#7dd3fc" stroke-width="1.4" stroke-dasharray="3 2"/>
            <text x="60" y="145" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="10.5" font-weight="800">her</text>
            <!-- Højre symbol: varmt hus med person INDE i huset = BOR (fast hjem, ingen pil) -->
            <polygon points="168,100 144,114 192,114" fill="#4ade80"/>
            <rect x="149" y="114" width="38" height="19" rx="2" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="1.6"/>
            <!-- Person inde i huset -->
            <circle cx="168" cy="120" r="3.8" fill="#fde047"/>
            <path d="M 161 132 C 161 126 175 126 175 132" fill="#fde047"/>
            <text x="168" y="145" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="10.5" font-weight="800">bor</text>
        `),
        vrimmelSpot: { x: 20, y: 32, radius: 14, label: 'Her bor' }
    },
    {
        id: 'kh_a1_far_tre_soenner',
        leftTitle: 'en far med tre sønner',
        leftImg: 'assets/klods_hans_s1/far_tre_soenner.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <!-- Stor figur: en far -->
            <circle cx="56" cy="109" r="6" fill="#38bdf8"/>
            <path d="M 45 131 C 45 120 67 120 67 131" fill="#38bdf8"/>
            <text x="56" y="144" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="10" font-weight="800">en far</text>
            <!-- 3 mindre figurer: tre sønner -->
            <circle cx="136" cy="113" r="4.5" fill="#4ade80"/>
            <path d="M 129 131 C 129 123 143 123 143 131" fill="#4ade80"/>
            <circle cx="164" cy="113" r="4.5" fill="#4ade80"/>
            <path d="M 157 131 C 157 123 171 123 171 131" fill="#4ade80"/>
            <circle cx="192" cy="113" r="4.5" fill="#fde047"/>
            <path d="M 185 131 C 185 123 199 123 199 131" fill="#fde047"/>
            <text x="164" y="144" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="10" font-weight="800">tre sønner</text>
        `),
        vrimmelSpot: {
            x: 88, y: 58, radius: 12, label: 'Far',
            multiTargets: [
                { x: 38, y: 44, label: '1. søn' },
                { x: 46, y: 44, label: '2. søn' },
                { x: 62, y: 54, label: '3. søn' }
            ]
        }
    },

    // --- LINJE 1: En dag siger faren: »Prinsessen vil have en mand. Han skal tale godt.« ---
    {
        id: 'kh_a1_en_dag',
        leftTitle: 'En dag',
        customSvg: wrapSvgDiagram(`
            <!-- 5 grå dage -->
            <g fill="rgba(71,85,105,0.45)" stroke="#64748b" stroke-width="1.8">
                <rect x="18" y="42" width="24" height="44" rx="5"/>
                <rect x="50" y="42" width="24" height="44" rx="5"/>
                <rect x="82" y="42" width="24" height="44" rx="5"/>
                <rect x="162" y="42" width="24" height="44" rx="5"/>
                <rect x="194" y="42" width="24" height="44" rx="5"/>
            </g>
            <!-- 1 fremhævet gul dag -->
            <rect x="118" y="30" width="32" height="60" rx="6" fill="#fde047" stroke="#38bdf8" stroke-width="2.4"/>
            <circle cx="134" cy="17" r="5" fill="#fde047"/>
            <text x="62" y="112" text-anchor="middle" fill="#94a3b8" font-family="${FONT}" font-size="10.5" font-weight="800">mange dage</text>
            <text x="134" y="112" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="12" font-weight="900">én dag</text>
        `)
    },
    {
        id: 'kh_a1_siger',
        leftTitle: 'siger',
        leftImg: 'assets/klods_hans_s1/far_tre_soenner.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <circle cx="48" cy="113" r="6" fill="#fde047"/>
            <path d="M 38 131 C 38 122 58 122 58 131" fill="#fde047"/>
            <text x="48" y="144" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="10.5" font-weight="800">siger</text>
            <!-- Lydbølger -->
            <path d="M 74 109 Q 84 118 74 127" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M 85 103 Q 99 118 85 133" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
            <!-- 3 lyttere -->
            <circle cx="144" cy="118" r="5" fill="#4ade80"/>
            <circle cx="164" cy="118" r="5" fill="#4ade80"/>
            <circle cx="184" cy="118" r="5" fill="#4ade80"/>
            <text x="164" y="144" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="10.5" font-weight="800">lytter</text>
        `),
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Faren siger' }
    },
    {
        id: 'kh_a1_faren',
        leftTitle: 'faren',
        leftImg: 'assets/klods_hans_s1/gammel_far.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="104" width="240" height="46" fill="rgba(6, 15, 28, 0.82)"/>
            <circle cx="94" cy="121" r="6" fill="#38bdf8"/>
            <path d="M 84 138 C 84 129 104 129 104 138" fill="#38bdf8"/>
            <text x="136" y="132" text-anchor="middle" fill="#f8fafc" font-family="${FONT}" font-size="12.5" font-weight="800">faren</text>
        `),
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Faren' }
    },
    {
        id: 'kh_a1_prinsessen',
        leftTitle: 'Prinsessen',
        leftImg: 'assets/klods_hans_s1/prinsessen.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.84)"/>
            <!-- Krone-symbol + Prinsessen -->
            <polygon points="62,132 58,113 70,122 78,110 86,122 98,113 94,132" fill="#fde047" stroke="#f59e0b" stroke-width="1.4"/>
            <text x="150" y="130" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="12.5" font-weight="800">Prinsessen</text>
        `)
    },
    {
        id: 'kh_a1_vil_have_mand',
        leftTitle: 'vil have en mand',
        customSvg: wrapSvgDiagram(`
            <!-- Prinsesse (krone + figur) -->
            <polygon points="44,44 41,34 48,39 52,32 56,39 63,34 60,44" fill="#fde047"/>
            <circle cx="52" cy="56" r="10" fill="#f472b6"/>
            <path d="M 36 92 C 36 74 68 74 68 92" fill="#f472b6"/>
            <text x="52" y="114" text-anchor="middle" fill="#fbcfe8" font-family="${FONT}" font-size="10.5" font-weight="800">Prinsessen</text>
            <!-- Fremad-pil for vil have -->
            <line x1="82" y1="68" x2="146" y2="68" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
            <polygon points="142,61 156,68 142,75" fill="#fde047"/>
            <text x="116" y="54" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="11" font-weight="800">vil have</text>
            <!-- En mand -->
            <circle cx="186" cy="56" r="10" fill="#38bdf8"/>
            <path d="M 170 92 C 170 74 202 74 202 92" fill="#38bdf8"/>
            <text x="186" y="114" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="10.5" font-weight="800">en mand</text>
        `)
    },
    {
        id: 'kh_a1_tale_godt',
        leftTitle: 'tale godt',
        customSvg: wrapSvgDiagram(`
            <!-- Talende hoved + lydbølger -->
            <circle cx="58" cy="64" r="15" fill="#38bdf8"/>
            <path d="M 38 102 C 38 84 78 84 78 102" fill="#38bdf8"/>
            <path d="M 86 52 Q 98 64 86 76" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>
            <path d="M 98 44 Q 114 64 98 84" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>
            <text x="74" y="124" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="11.5" font-weight="800">tale</text>
            <!-- Stort grønt flueben + stjerne for godt -->
            <circle cx="174" cy="66" r="24" fill="rgba(34,197,94,0.2)" stroke="#4ade80" stroke-width="2.6"/>
            <polyline points="162,67 171,76 188,57" fill="none" stroke="#4ade80" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="174" y="124" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="11.5" font-weight="800">godt</text>
        `),
        vrimmelSpot: { x: 38, y: 46, radius: 13, label: 'Tale godt' }
    },

    // --- LINJE 2: »Jeg tager til slottet!« siger storebror. »Jeg kender mange ord. Jeg kan tale godt. Jeg er meget klog!« ---
    {
        id: 'kh_a1_til_slottet',
        leftTitle: 'tager til slottet',
        leftImg: 'assets/klods_hans_s1/et_slot.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <!-- Figur + bevægelsespil -->
            <circle cx="34" cy="112" r="5.5" fill="#38bdf8"/>
            <path d="M 26 130 C 26 121 42 121 42 130" fill="#38bdf8"/>
            <text x="34" y="144" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="10" font-weight="800">tager</text>
            <line x1="56" y1="120" x2="128" y2="120" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
            <polygon points="124,114 137,120 124,126" fill="#fde047"/>
            <!-- Slot-tårne -->
            <rect x="154" y="114" width="44" height="17" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="1.5"/>
            <polygon points="154,114 161,102 168,114" fill="#fde047"/>
            <polygon points="184,114 191,102 198,114" fill="#fde047"/>
            <text x="176" y="144" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">til slottet</text>
        `),
        vrimmelSpot: { x: 59, y: 28, radius: 13, label: 'Slottet' }
    },
    {
        id: 'kh_a1_storebror',
        leftTitle: 'storebror',
        customSvg: wrapSvgDiagram(`
            <!-- 3 brødre efter højde: nr. 1 lyser -->
            <circle cx="56" cy="36" r="11" fill="#fde047"/>
            <rect x="42" y="50" width="28" height="48" rx="8" fill="#fde047"/>
            <text x="56" y="122" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="11.5" font-weight="900">storebror</text>

            <circle cx="128" cy="50" r="9" fill="#475569"/>
            <rect x="117" y="62" width="22" height="36" rx="7" fill="#475569"/>
            <text x="128" y="122" text-anchor="middle" fill="#64748b" font-family="${FONT}" font-size="10" font-weight="700">2.</text>

            <circle cx="188" cy="64" r="8" fill="#475569"/>
            <rect x="179" y="75" width="18" height="23" rx="6" fill="#475569"/>
            <text x="188" y="122" text-anchor="middle" fill="#64748b" font-family="${FONT}" font-size="10" font-weight="700">3.</text>
        `),
        vrimmelSpot: { x: 38, y: 46, radius: 13, label: 'Storebror' }
    },
    {
        id: 'kh_a1_mange_flere',
        leftTitle: 'mange · flere · flest',
        customSvg: wrapSvgDiagram(`
            <!-- 3 stigende prik-grupper: mange -> flere -> flest -->
            <!-- mange (4 prikker) -->
            <g fill="#94a3b8">
                <circle cx="34" cy="76" r="5"/><circle cx="48" cy="76" r="5"/>
                <circle cx="34" cy="90" r="5"/><circle cx="48" cy="90" r="5"/>
            </g>
            <text x="41" y="118" text-anchor="middle" fill="#cbd5e1" font-family="${FONT}" font-size="11" font-weight="800">mange</text>

            <!-- flere (7 prikker) -->
            <g fill="#38bdf8">
                <circle cx="104" cy="60" r="5"/><circle cx="118" cy="60" r="5"/>
                <circle cx="104" cy="75" r="5"/><circle cx="118" cy="75" r="5"/><circle cx="132" cy="75" r="5"/>
                <circle cx="111" cy="90" r="5"/><circle cx="125" cy="90" r="5"/>
            </g>
            <text x="118" y="118" text-anchor="middle" fill="#7dd3fc" font-family="${FONT}" font-size="11" font-weight="800">flere</text>

            <!-- flest (12 prikker) -->
            <g fill="#fde047">
                <circle cx="176" cy="45" r="5"/><circle cx="190" cy="45" r="5"/><circle cx="204" cy="45" r="5"/>
                <circle cx="176" cy="60" r="5"/><circle cx="190" cy="60" r="5"/><circle cx="204" cy="60" r="5"/>
                <circle cx="176" cy="75" r="5"/><circle cx="190" cy="75" r="5"/><circle cx="204" cy="75" r="5"/>
                <circle cx="176" cy="90" r="5"/><circle cx="190" cy="90" r="5"/><circle cx="204" cy="90" r="5"/>
            </g>
            <text x="190" y="118" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="11.5" font-weight="900">flest</text>
        `)
    },
    {
        id: 'kh_a1_meget_klog',
        leftTitle: 'meget klog',
        leftImg: 'assets/klods_hans_s1/saa_kloge.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <!-- 3 stigende søjler for grad: lidt -> klog -> meget klog -->
            <rect x="44" y="121" width="24" height="12" rx="3" fill="rgba(148,163,184,0.4)" stroke="#94a3b8" stroke-width="1.2"/>
            <rect x="82" y="112" width="24" height="21" rx="3" fill="rgba(56,189,248,0.45)" stroke="#38bdf8" stroke-width="1.4"/>
            <text x="94" y="144" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="10" font-weight="800">klog</text>
            <rect x="128" y="101" width="76" height="32" rx="5" fill="rgba(253,224,71,0.28)" stroke="#fde047" stroke-width="1.8"/>
            <text x="166" y="122" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="11.5" font-weight="900">meget klog</text>
        `),
        vrimmelSpot: { x: 38, y: 38, radius: 13, label: 'Meget klog' }
    },

    // --- LINJE 3: Mellembror siger: »Jeg tager også til slottet. Jeg kender flere sange. Jeg synger godt!« ---
    {
        id: 'kh_a1_mellembror',
        leftTitle: 'mellembror',
        customSvg: wrapSvgDiagram(`
            <circle cx="56" cy="36" r="10" fill="#475569"/>
            <rect x="44" y="49" width="24" height="49" rx="7" fill="#475569"/>
            <text x="56" y="122" text-anchor="middle" fill="#64748b" font-family="${FONT}" font-size="10" font-weight="700">1.</text>

            <circle cx="122" cy="48" r="10.5" fill="#fde047"/>
            <rect x="109" y="61" width="26" height="37" rx="7" fill="#fde047"/>
            <text x="122" y="122" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="11.5" font-weight="900">mellembror</text>

            <circle cx="188" cy="64" r="8" fill="#475569"/>
            <rect x="179" y="75" width="18" height="23" rx="6" fill="#475569"/>
            <text x="188" y="122" text-anchor="middle" fill="#64748b" font-family="${FONT}" font-size="10" font-weight="700">3.</text>
        `),
        vrimmelSpot: { x: 52, y: 46, radius: 13, label: 'Mellembror' }
    },
    {
        id: 'kh_a1_ogsaa',
        leftTitle: 'også',
        customSvg: wrapSvgDiagram(`
            <!-- Første person -->
            <circle cx="58" cy="56" r="10" fill="#64748b"/>
            <path d="M 44 92 C 44 74 72 74 72 92" fill="#64748b"/>
            <!-- Plus-tegn -->
            <line x1="100" y1="70" x2="120" y2="70" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="110" y1="60" x2="110" y2="80" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
            <!-- Ekstra person der kommer med -->
            <circle cx="164" cy="56" r="11" fill="#fde047"/>
            <path d="M 148 92 C 148 73 180 73 180 92" fill="#fde047"/>
            <text x="164" y="118" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="12" font-weight="900">også med</text>
        `),
        vrimmelSpot: { x: 46, y: 44, radius: 13, label: 'Også med' }
    },
    {
        id: 'kh_a1_sange_synger',
        leftTitle: 'sange · synger',
        leftImg: 'assets/klods_hans_s1/synger_sange.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <!-- Lydbølger: synger -->
            <circle cx="48" cy="116" r="6" fill="#fde047"/>
            <path d="M 62 108 Q 70 116 62 124" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M 70 103 Q 81 116 70 129" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
            <text x="60" y="143" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="10.5" font-weight="800">synger</text>
            <!-- Noder: sange -->
            <text x="148" y="124" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="18" font-weight="800">♪</text>
            <text x="172" y="119" text-anchor="middle" fill="#4ade80" font-family="${FONT}" font-size="20" font-weight="800">♫</text>
            <text x="196" y="125" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="16" font-weight="800">♪</text>
            <text x="172" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">sange</text>
        `),
        vrimmelSpot: { x: 46, y: 44, radius: 13, label: 'Synger sange' }
    },

    // --- LINJE 4: Så kommer den tredje bror. Han er ikke så klog, men han er glad. Han hedder Klods-Hans. ---
    {
        id: 'kh_a1_tredje_bror',
        leftTitle: 'den tredje bror',
        customSvg: wrapSvgDiagram(`
            <circle cx="52" cy="36" r="10" fill="#475569"/>
            <rect x="40" y="49" width="24" height="49" rx="7" fill="#475569"/>
            <text x="52" y="122" text-anchor="middle" fill="#64748b" font-family="${FONT}" font-size="10" font-weight="700">1.</text>

            <circle cx="114" cy="50" r="9" fill="#475569"/>
            <rect x="103" y="62" width="22" height="36" rx="7" fill="#475569"/>
            <text x="114" y="122" text-anchor="middle" fill="#64748b" font-family="${FONT}" font-size="10" font-weight="700">2.</text>

            <circle cx="178" cy="60" r="9.5" fill="#fde047"/>
            <rect x="167" y="72" width="22" height="26" rx="7" fill="#fde047"/>
            <text x="178" y="122" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="11.5" font-weight="900">tredje bror</text>
        `),
        vrimmelSpot: { x: 68, y: 48, radius: 13, label: 'Den tredje bror' }
    },
    {
        id: 'kh_a1_ikke_klog',
        leftTitle: 'ikke så klog',
        leftImg: 'assets/klods_hans_s1/saa_kloge.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <line x1="66" y1="16" x2="174" y2="96" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
            <line x1="174" y1="16" x2="66" y2="96" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
            <rect x="0" y="108" width="240" height="42" fill="rgba(6, 15, 28, 0.86)"/>
            <text x="120" y="134" text-anchor="middle" fill="#fca5a5" font-family="${FONT}" font-size="12.5" font-weight="900">ikke så klog</text>
        `),
        vrimmelSpot: { x: 62, y: 52, radius: 13, label: 'Ikke så klog' }
    },
    {
        id: 'kh_a1_glad',
        leftTitle: 'glad',
        customSvg: wrapSvgDiagram(`
            <circle cx="120" cy="66" r="34" fill="rgba(253,224,71,0.18)" stroke="#fde047" stroke-width="3"/>
            <circle cx="107" cy="58" r="4" fill="#fde047"/>
            <circle cx="133" cy="58" r="4" fill="#fde047"/>
            <path d="M 103 74 Q 120 90 137 74" fill="none" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
            <text x="120" y="126" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="13" font-weight="900">glad</text>
        `),
        vrimmelSpot: { x: 62, y: 52, radius: 13, label: 'Glad' }
    },
    {
        id: 'kh_a1_klods_hans',
        leftTitle: 'Klods-Hans',
        leftImg: 'assets/klods_hans_s1/klodset.jpg',
        // Billedet taler for sig selv — helt rent uden tekstbånd
        hybridOverlaySvg: '',
        vrimmelSpot: { x: 62, y: 52, radius: 13, label: 'Klods-Hans' }
    },

    // --- LINJE 5: »Jeg vil også med!« råber Klods-Hans. Brødrene griner af ham. De har to fine heste, og de rider væk. ---
    {
        id: 'kh_a1_raaber',
        leftTitle: 'råber',
        customSvg: wrapSvgDiagram(`
            <circle cx="56" cy="68" r="16" fill="#fde047"/>
            <path d="M 36 106 C 36 88 76 88 76 106" fill="#fde047"/>
            <!-- Store talebølger -->
            <path d="M 88 52 Q 102 68 88 84" fill="none" stroke="#f97316" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M 106 40 Q 126 68 106 96" fill="none" stroke="#f97316" stroke-width="3.8" stroke-linecap="round"/>
            <path d="M 126 28 Q 152 68 126 108" fill="none" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <text x="182" y="74" text-anchor="middle" fill="#fdba74" font-family="${FONT}" font-size="14" font-weight="900">råber!</text>
        `),
        vrimmelSpot: { x: 68, y: 48, radius: 13, label: 'Klods-Hans råber' }
    },
    {
        id: 'kh_a1_griner',
        leftTitle: 'griner af ham',
        customSvg: wrapSvgDiagram(`
            <!-- To grinende ansigter -->
            <circle cx="66" cy="58" r="20" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.5"/>
            <path d="M 57 53 Q 61 49 65 53" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M 69 53 Q 73 49 77 53" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M 56 63 Q 66 75 76 63 Z" fill="#38bdf8"/>

            <circle cx="116" cy="58" r="20" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.5"/>
            <path d="M 107 53 Q 111 49 115 53" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M 119 53 Q 123 49 127 53" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M 106 63 Q 116 75 126 63 Z" fill="#38bdf8"/>
            <text x="91" y="102" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="11.5" font-weight="900">griner</text>

            <!-- Pil mod ham -->
            <line x1="142" y1="64" x2="170" y2="64" stroke="#94a3b8" stroke-width="2.4" stroke-dasharray="4 3"/>
            <circle cx="192" cy="60" r="10" fill="#fde047"/>
            <path d="M 180 86 C 180 73 204 73 204 86" fill="#fde047"/>
            <text x="192" y="102" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="11" font-weight="800">af ham</text>
        `),
        vrimmelSpot: { x: 42, y: 45, radius: 14, label: 'Brødrene griner' }
    },
    {
        id: 'kh_a1_rider_vaek',
        leftTitle: 'to fine heste · rider væk',
        leftImg: 'assets/klods_hans_s1/hest.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <!-- 2 prikker for to heste -->
            <circle cx="48" cy="117" r="6" fill="#4ade80"/>
            <circle cx="66" cy="117" r="6" fill="#4ade80"/>
            <text x="57" y="143" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="10.5" font-weight="800">to heste</text>
            <!-- Bevægelsespil for rider væk -->
            <line x1="112" y1="117" x2="196" y2="117" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
            <polygon points="192,111 206,117 192,123" fill="#fde047"/>
            <text x="160" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">rider væk</text>
        `),
        vrimmelSpot: { x: 44, y: 52, radius: 14, label: 'To fine heste' }
    },

    // --- LINJE 6: Klods-Hans har kun den gamle ged, men han er glad. Han spørger: »Far, må jeg få en hest? Jeg vil også giftes!« ---
    {
        id: 'kh_a1_den_gamle_ged',
        leftTitle: 'den gamle ged',
        leftImg: 'assets/klods_hans_s1/ged.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <circle cx="64" cy="116" r="11" fill="none" stroke="#fcd34d" stroke-width="2"/>
            <line x1="64" y1="116" x2="64" y2="110" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
            <line x1="64" y1="116" x2="70" y2="119" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
            <text x="64" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">gamle</text>
            <circle cx="168" cy="117" r="9" fill="#4ade80" opacity="0.9"/>
            <text x="168" y="143" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="10.5" font-weight="800">ged</text>
        `),
        vrimmelSpot: { x: 72, y: 66, radius: 14, label: 'Den gamle ged' }
    },
    {
        id: 'kh_a1_maa_faa',
        leftTitle: 'må jeg få',
        customSvg: wrapSvgDiagram(`
            <!-- Spørgende figur -->
            <circle cx="58" cy="62" r="13" fill="#fde047"/>
            <path d="M 40 98 C 40 80 76 80 76 98" fill="#fde047"/>
            <text x="58" y="122" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">spørger</text>
            <!-- Spørgsmålstegn -->
            <circle cx="154" cy="64" r="28" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.5"/>
            <text x="154" y="76" text-anchor="middle" fill="#7dd3fc" font-family="${FONT}" font-size="34" font-weight="900">?</text>
            <text x="154" y="122" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="11.5" font-weight="900">må jeg få?</text>
        `),
        vrimmelSpot: { x: 62, y: 52, radius: 13, label: 'Må jeg få?' }
    },
    {
        id: 'kh_a1_giftes',
        leftTitle: 'giftes',
        customSvg: wrapSvgDiagram(`
            <!-- To personer + hjerte imellem -->
            <circle cx="72" cy="58" r="12" fill="#38bdf8"/>
            <path d="M 54 96 C 54 78 90 78 90 96" fill="#38bdf8"/>
            <circle cx="168" cy="58" r="12" fill="#f472b6"/>
            <path d="M 150 96 C 150 78 186 78 186 96" fill="#f472b6"/>
            <!-- Hjerte -->
            <path d="M 120 76 C 120 76 102 64 102 53 C 102 46 108 42 114 45 C 117 47 120 51 120 51 C 120 51 123 47 126 45 C 132 42 138 46 138 53 C 138 64 120 76 120 76 Z" fill="#f87171"/>
            <text x="120" y="124" text-anchor="middle" fill="#fecaca" font-family="${FONT}" font-size="13" font-weight="900">giftes</text>
        `)
    },

    // --- LINJE 7: »Nej!« svarer faren. »Du får ingen hest. Du kan ikke tale godt.« ---
    {
        id: 'kh_a1_nej',
        leftTitle: 'Nej!',
        customSvg: wrapSvgDiagram(`
            <circle cx="120" cy="64" r="32" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="3.5"/>
            <line x1="100" y1="44" x2="140" y2="84" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
            <line x1="140" y1="44" x2="100" y2="84" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
            <text x="120" y="124" text-anchor="middle" fill="#fca5a5" font-family="${FONT}" font-size="14" font-weight="900">nej</text>
        `),
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Nej!' }
    },
    {
        id: 'kh_a1_svarer',
        leftTitle: 'svarer',
        customSvg: wrapSvgDiagram(`
            <!-- Søn til venstre, far til højre, retur-pil fra far til søn -->
            <circle cx="52" cy="62" r="11" fill="#fde047"/>
            <path d="M 38 96 C 38 80 66 80 66 96" fill="#fde047"/>
            <circle cx="188" cy="62" r="12" fill="#38bdf8"/>
            <path d="M 172 96 C 172 78 204 78 204 96" fill="#38bdf8"/>
            <!-- Retur-pil -->
            <path d="M 164 62 Q 120 38 78 62" fill="none" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
            <polygon points="84,54 71,65 86,67" fill="#4ade80"/>
            <text x="120" y="90" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="12" font-weight="900">svarer</text>
        `),
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Faren svarer' }
    },
    {
        id: 'kh_a1_ingen_hest',
        leftTitle: 'ingen hest',
        leftImg: 'assets/klods_hans_s1/hest.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <line x1="66" y1="16" x2="174" y2="96" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
            <line x1="174" y1="16" x2="66" y2="96" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
            <rect x="0" y="108" width="240" height="42" fill="rgba(6, 15, 28, 0.86)"/>
            <text x="120" y="134" text-anchor="middle" fill="#fca5a5" font-family="${FONT}" font-size="12.5" font-weight="900">ingen hest</text>
        `),
        vrimmelSpot: { x: 24, y: 58, radius: 14, label: 'Ingen hest' }
    },
    {
        id: 'kh_a1_kan_ikke_tale',
        leftTitle: 'kan ikke tale',
        customSvg: wrapSvgDiagram(`
            <!-- Talende hoved + lydbølger med rødt kryds hen over -->
            <circle cx="72" cy="64" r="15" fill="#94a3b8"/>
            <path d="M 52 100 C 52 82 92 82 92 100" fill="#94a3b8"/>
            <path d="M 104 50 Q 118 64 104 78" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
            <path d="M 120 40 Q 138 64 120 88" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
            <!-- Stort rødt kryds over lydbølgerne -->
            <line x1="94" y1="34" x2="152" y2="92" stroke="#ef4444" stroke-width="6.5" stroke-linecap="round"/>
            <line x1="152" y1="34" x2="94" y2="92" stroke="#ef4444" stroke-width="6.5" stroke-linecap="round"/>
            <text x="120" y="126" text-anchor="middle" fill="#fca5a5" font-family="${FONT}" font-size="12.5" font-weight="900">kan ikke tale</text>
        `),
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Kan ikke tale' }
    },

    // --- LINJE 8: »Så tager jeg min ged!« siger Klods-Hans. »Den her ged kan bære mig!« Han hopper op på geden og synger. »Her kommer jeg!« råber han. ---
    {
        id: 'kh_a1_den_her_ged',
        leftTitle: 'den her ged',
        leftImg: 'assets/klods_hans_s1/ged.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <!-- Pege-pil direkte på geden -->
            <line x1="50" y1="118" x2="112" y2="118" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
            <polygon points="108,112 122,118 108,124" fill="#fde047"/>
            <circle cx="144" cy="118" r="9" fill="#4ade80" stroke="#fde047" stroke-width="1.6"/>
            <text x="120" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="11" font-weight="900">den her ged</text>
        `),
        vrimmelSpot: { x: 72, y: 66, radius: 14, label: 'Den her ged' }
    },
    {
        id: 'kh_a1_baere_mig',
        leftTitle: 'kan bære mig',
        customSvg: wrapSvgDiagram(`
            <!-- Figur siddende trygt oppe på stærk ryg/støtte -->
            <circle cx="120" cy="36" r="10" fill="#fde047"/>
            <path d="M 106 64 C 106 50 134 50 134 64" fill="#fde047"/>
            <!-- Stærk platform / gederyg med opadgående kraftpile -->
            <rect x="66" y="66" width="108" height="16" rx="7" fill="#4ade80"/>
            <line x1="90" y1="98" x2="90" y2="85" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>
            <polygon points="84,88 90,79 96,88" fill="#86efac"/>
            <line x1="150" y1="98" x2="150" y2="85" stroke="#86efac" stroke-width="3" stroke-linecap="round"/>
            <polygon points="144,88 150,79 156,88" fill="#86efac"/>
            <text x="120" y="126" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="12.5" font-weight="900">kan bære mig</text>
        `),
        vrimmelSpot: { x: 72, y: 64, radius: 14, label: 'Kan bære mig' }
    },
    {
        id: 'kh_a1_hopper_op',
        leftTitle: 'hopper op',
        customSvg: wrapSvgDiagram(`
            <!-- Jordlinje til venstre -->
            <line x1="24" y1="98" x2="96" y2="98" stroke="#64748b" stroke-width="2.5"/>
            <circle cx="48" cy="84" r="7" fill="#94a3b8"/>
            <!-- Bue-pil op på geden -->
            <path d="M 56 76 Q 112 18 160 56" fill="none" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
            <polygon points="154,48 166,60 150,60" fill="#fde047"/>
            <!-- Gederyg til højre -->
            <rect x="148" y="66" width="62" height="18" rx="8" fill="#4ade80"/>
            <text x="120" y="126" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="12.5" font-weight="900">hopper op</text>
        `),
        vrimmelSpot: { x: 68, y: 50, radius: 14, label: 'Hopper op!' }
    },
    {
        id: 'kh_a1_her_kommer_jeg',
        leftTitle: 'Her kommer jeg!',
        customSvg: wrapSvgDiagram(`
            <!-- Fartstreger + figur på vej frem mod højre -->
            <line x1="28" y1="54" x2="64" y2="54" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="20" y1="68" x2="60" y2="68" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="34" y1="82" x2="64" y2="82" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="102" cy="52" r="11" fill="#fde047"/>
            <path d="M 88 88 C 88 70 116 70 116 88" fill="#fde047"/>
            <line x1="128" y1="68" x2="196" y2="68" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
            <polygon points="192,61 206,68 192,75" fill="#fde047"/>
            <text x="120" y="124" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="12.5" font-weight="900">Her kommer jeg!</text>
        `),
        vrimmelSpot: { x: 68, y: 48, radius: 14, label: 'Her kommer jeg!' }
    }
];

export function findKlodsHansA1Del1VisualNode(lineIndex, token) {
    if (!token) return null;
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();
    const byId = (id) => KLODS_HANS_A1_DEL1_VISUAL_NODES.find(n => n.id === id) || null;

    switch (lineIndex) {
        case 0:
            if (['gammel', 'gård'].includes(rawText) || ['gammel', 'gård'].includes(rawKey)) return byId('kh_a1_gammel_gaard');
            if (['landet', 'land'].includes(rawText) || rawKey === 'land') return byId('kh_a1_paa_landet');
            if (['her', 'bor', 'bo'].includes(rawText) || ['her', 'bo'].includes(rawKey)) return byId('kh_a1_her_bor');
            if (['far', 'sønner', 'søn'].includes(rawText) || ['far', 'søn'].includes(rawKey)) return byId('kh_a1_far_tre_soenner');
            return null;
        case 1:
            if (rawText === 'en dag' || rawKey === 'en dag') return byId('kh_a1_en_dag');
            if (rawText === 'siger' || rawKey === 'sige') return byId('kh_a1_siger');
            if (rawText === 'faren' || rawKey === 'far') return byId('kh_a1_faren');
            if (rawText === 'prinsessen' || rawKey === 'datter') return byId('kh_a1_prinsessen');
            if (['vil', 'have', 'mand'].includes(rawText) || ['vil', 'have', 'mand'].includes(rawKey)) return byId('kh_a1_vil_have_mand');
            if (['skal', 'tale', 'godt'].includes(rawText) || ['skal', 'tale', 'godt'].includes(rawKey)) return byId('kh_a1_tale_godt');
            return null;
        case 2:
            if (['tager', 'slottet'].includes(rawText) || ['tage', 'slot'].includes(rawKey)) return byId('kh_a1_til_slottet');
            if (rawText === 'storebror' || rawKey === 'storebror') return byId('kh_a1_storebror');
            if (['mange', 'ord'].includes(rawText) || ['mange', 'ord'].includes(rawKey)) return byId('kh_a1_mange_flere');
            if (['kan', 'tale', 'godt'].includes(rawText) || ['kunne', 'tale', 'godt'].includes(rawKey)) return byId('kh_a1_tale_godt');
            if (['meget', 'klog'].includes(rawText) || ['meget', 'klog'].includes(rawKey)) return byId('kh_a1_meget_klog');
            return null;
        case 3:
            if (rawText === 'mellembror' || rawKey === 'mellembror') return byId('kh_a1_mellembror');
            if (rawText === 'også' || rawKey === 'også') return byId('kh_a1_ogsaa');
            if (['tager', 'slottet'].includes(rawText) || ['tage', 'slot'].includes(rawKey)) return byId('kh_a1_til_slottet');
            if (rawText === 'flere' || rawKey === 'mange') return byId('kh_a1_mange_flere');
            if (['sange', 'synger'].includes(rawText) || ['sang', 'synge'].includes(rawKey)) return byId('kh_a1_sange_synger');
            if (rawText === 'godt' || rawKey === 'godt') return byId('kh_a1_tale_godt');
            return null;
        case 4:
            if (['tredje', 'bror'].includes(rawText) || ['tredje', 'bror'].includes(rawKey)) return byId('kh_a1_tredje_bror');
            if (['ikke', 'klog'].includes(rawText) || ['ikke', 'klog'].includes(rawKey)) return byId('kh_a1_ikke_klog');
            if (rawText === 'glad' || rawKey === 'glad') return byId('kh_a1_glad');
            if (rawText === 'klods-hans' || rawKey === 'klods-hans') return byId('kh_a1_klods_hans');
            return null;
        case 5:
            if (['vil', 'også', 'med'].includes(rawText) || ['vil', 'også'].includes(rawKey)) return byId('kh_a1_ogsaa');
            if (rawText === 'råber' || rawKey === 'råbe') return byId('kh_a1_raaber');
            if (rawText === 'klods-hans' || rawKey === 'klods-hans') return byId('kh_a1_klods_hans');
            if (['griner', 'ham'].includes(rawText) || ['grine', 'ham'].includes(rawKey)) return byId('kh_a1_griner');
            if (['fine', 'heste', 'rider', 'væk'].includes(rawText) || ['fin', 'hest', 'ride', 'væk'].includes(rawKey)) return byId('kh_a1_rider_vaek');
            return null;
        case 6:
            if (rawText === 'klods-hans' || rawKey === 'klods-hans') return byId('kh_a1_klods_hans');
            if (['gamle', 'ged'].includes(rawText) || ['gammel', 'ged'].includes(rawKey)) return byId('kh_a1_den_gamle_ged');
            if (rawText === 'glad' || rawKey === 'glad') return byId('kh_a1_glad');
            if (rawText === 'far' || rawKey === 'far') return byId('kh_a1_faren');
            if (['spørger', 'må', 'få'].includes(rawText) || ['spørge', 'må', 'få'].includes(rawKey)) return byId('kh_a1_maa_faa');
            if (rawText === 'hest' || rawKey === 'hest') return byId('kh_a1_rider_vaek');
            if (rawText === 'giftes' || rawKey === 'giftes') return byId('kh_a1_giftes');
            return null;
        case 7:
            if (rawText === 'nej' || rawKey === 'nej') return byId('kh_a1_nej');
            if (rawText === 'svarer' || rawKey === 'svare') return byId('kh_a1_svarer');
            if (rawText === 'faren' || rawKey === 'far') return byId('kh_a1_faren');
            if (['får', 'ingen', 'hest'].includes(rawText) || ['ingen', 'hest'].includes(rawKey)) return byId('kh_a1_ingen_hest');
            if (['kan', 'ikke', 'tale'].includes(rawText) || ['kunne', 'ikke', 'tale'].includes(rawKey)) return byId('kh_a1_kan_ikke_tale');
            return null;
        case 8:
            if (['min', 'ged', 'geden', 'den her'].includes(rawText) || ['min', 'ged', 'den her'].includes(rawKey)) return byId('kh_a1_den_her_ged');
            if (rawText === 'klods-hans' || rawKey === 'klods-hans') return byId('kh_a1_klods_hans');
            if (['bære', 'mig'].includes(rawText) || ['bære', 'mig'].includes(rawKey)) return byId('kh_a1_baere_mig');
            if (['hopper', 'op'].includes(rawText) || ['hoppe', 'op'].includes(rawKey)) return byId('kh_a1_hopper_op');
            if (rawText === 'synger' || rawKey === 'synge') return byId('kh_a1_sange_synger');
            if (['her', 'kommer'].includes(rawText) || ['her', 'komme'].includes(rawKey)) return byId('kh_a1_her_kommer_jeg');
            if (rawText === 'råber' || rawKey === 'råbe') return byId('kh_a1_raaber');
            return null;
        default:
            return null;
    }
}


// ============================================================================
// DEL 2 (A1) — PÅ LANDEVEJEN (1:1 symbol-forklaringsbokse, ingen tekstbånd)
// ============================================================================
export const KLODS_HANS_A1_DEL2_VISUAL_NODES = [
    {
        id: 'kh_a1_s2_broedre_foran',
        leftTitle: 'rider foran på fine heste',
        leftImg: 'assets/klods_hans_s2/broedre_foran.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <circle cx="42" cy="118" r="5" fill="#64748b"/>
            <line x1="58" y1="118" x2="126" y2="118" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
            <polygon points="122,112 135,118 122,124" fill="#fde047"/>
            <circle cx="158" cy="118" r="6" fill="#fde047"/>
            <circle cx="176" cy="118" r="6" fill="#fde047"/>
            <text x="167" y="143" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="10.5" font-weight="900">rider foran</text>
        `),
        vrimmelSpot: { x: 38, y: 50, radius: 15, label: 'Rider foran' }
    },
    {
        id: 'kh_a1_s2_taler_ikke',
        leftTitle: 'taler ikke',
        customSvg: wrapSvgDiagram(`
            <circle cx="72" cy="64" r="15" fill="#94a3b8"/>
            <path d="M 52 100 C 52 82 92 82 92 100" fill="#94a3b8"/>
            <path d="M 104 50 Q 118 64 104 78" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
            <path d="M 120 40 Q 138 64 120 88" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
            <line x1="94" y1="34" x2="152" y2="92" stroke="#ef4444" stroke-width="6.5" stroke-linecap="round"/>
            <line x1="152" y1="34" x2="94" y2="92" stroke="#ef4444" stroke-width="6.5" stroke-linecap="round"/>
            <text x="120" y="126" text-anchor="middle" fill="#fca5a5" font-family="${FONT}" font-size="12.5" font-weight="900">taler ikke</text>
        `),
        vrimmelSpot: { x: 42, y: 48, radius: 13, label: 'Taler ikke' }
    },
    {
        id: 'kh_a1_s2_taenker_kloge_ord',
        leftTitle: 'tænker på kloge ord',
        customSvg: wrapSvgDiagram(`
            <circle cx="62" cy="76" r="14" fill="#38bdf8"/>
            <path d="M 44 112 C 44 94 80 94 80 112" fill="#38bdf8"/>
            <circle cx="88" cy="58" r="3.5" fill="#94a3b8"/>
            <circle cx="98" cy="48" r="5" fill="#cbd5e1"/>
            <rect x="110" y="22" width="96" height="50" rx="16" fill="rgba(56,189,248,0.16)" stroke="#7dd3fc" stroke-width="2.2"/>
            <line x1="128" y1="39" x2="188" y2="39" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
            <line x1="128" y1="53" x2="174" y2="53" stroke="#bae6fd" stroke-width="3" stroke-linecap="round"/>
            <text x="62" y="132" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="10.5" font-weight="800">tænker</text>
            <text x="158" y="92" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="11" font-weight="800">kloge ord</text>
        `),
        vrimmelSpot: { x: 42, y: 48, radius: 13, label: 'Tænker på kloge ord' }
    },
    {
        id: 'kh_a1_s2_rider_bagved',
        leftTitle: 'rider bagved på sin ged',
        leftImg: 'assets/klods_hans_s2/klods_hans_ged.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <circle cx="58" cy="118" r="7" fill="#fde047" stroke="#38bdf8" stroke-width="1.6"/>
            <text x="58" y="143" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="10.5" font-weight="900">bagved</text>
            <line x1="78" y1="118" x2="146" y2="118" stroke="#94a3b8" stroke-width="2.6" stroke-dasharray="4 3"/>
            <circle cx="168" cy="118" r="5" fill="#64748b"/>
            <circle cx="184" cy="118" r="5" fill="#64748b"/>
            <text x="176" y="143" text-anchor="middle" fill="#94a3b8" font-family="${FONT}" font-size="9.5" font-weight="800">foran</text>
        `),
        vrimmelSpot: { x: 74, y: 58, radius: 14, label: 'Rider bagved' }
    },
    {
        id: 'kh_a1_s2_kigger_vejen',
        leftTitle: 'kigger ud over vejen',
        leftImg: 'assets/klods_hans_s2/landevej.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <path d="M 32 117 Q 58 103 84 117 Q 58 131 32 117 Z" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2"/>
            <circle cx="58" cy="117" r="5.5" fill="#38bdf8"/>
            <text x="58" y="143" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="10.5" font-weight="800">kigger</text>
            <line x1="102" y1="117" x2="196" y2="117" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
            <polygon points="192,111 205,117 192,123" fill="#fde047"/>
            <text x="154" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">ud over vejen</text>
        `),
        vrimmelSpot: { x: 50, y: 50, radius: 15, label: 'Landevejen' }
    },
    {
        id: 'kh_a1_s2_pludselig',
        leftTitle: 'Pludselig',
        customSvg: wrapSvgDiagram(`
            <!-- Lyn-symbol = pludselig -->
            <polygon points="132,18 96,70 120,70 106,110 150,56 124,56" fill="#fde047" stroke="#f59e0b" stroke-width="2" stroke-linejoin="round"/>
            <text x="120" y="134" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="13" font-weight="900">pludselig!</text>
        `)
    },
    {
        id: 'kh_a1_s2_se',
        leftTitle: 'Se!',
        customSvg: wrapSvgDiagram(`
            <path d="M 48 66 Q 108 26 168 66 Q 108 106 48 66 Z" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="3"/>
            <circle cx="108" cy="66" r="16" fill="#38bdf8"/>
            <circle cx="108" cy="66" r="7" fill="#0b1326"/>
            <line x1="180" y1="54" x2="206" y2="44" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
            <line x1="184" y1="66" x2="212" y2="66" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
            <line x1="180" y1="78" x2="206" y2="88" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
            <text x="120" y="126" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="14" font-weight="900">Se!</text>
        `)
    },
    {
        id: 'kh_a1_s2_doed_krage',
        leftTitle: 'en død krage',
        leftImg: 'assets/klods_hans_s2/krage.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <line x1="56" y1="108" x2="72" y2="124" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
            <line x1="72" y1="108" x2="56" y2="124" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
            <text x="64" y="143" text-anchor="middle" fill="#fca5a5" font-family="${FONT}" font-size="10.5" font-weight="800">død</text>
            <path d="M 146 120 Q 160 108 174 118 Q 186 108 198 120" fill="none" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round"/>
            <text x="172" y="143" text-anchor="middle" fill="#f8fafc" font-family="${FONT}" font-size="10.5" font-weight="800">krage</text>
        `),
        vrimmelSpot: { x: 81, y: 20, radius: 13, label: 'En død krage' }
    },
    {
        id: 'kh_a1_s2_vender_sig_om',
        leftTitle: 'vender sig om',
        customSvg: wrapSvgDiagram(`
            <!-- Dreje-bue pil tilbage -->
            <path d="M 164 46 A 36 28 0 1 0 164 90" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
            <polygon points="154,82 172,92 156,99" fill="#38bdf8"/>
            <circle cx="120" cy="68" r="12" fill="#fde047"/>
            <text x="120" y="128" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="12.5" font-weight="900">vender sig om</text>
        `),
        vrimmelSpot: { x: 38, y: 50, radius: 14, label: 'Vender sig om' }
    },
    {
        id: 'kh_a1_s2_give_til_prinsessen',
        leftTitle: 'give til prinsessen',
        leftImg: 'assets/klods_hans_s1/prinsessen.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <rect x="30" y="108" width="22" height="18" rx="3" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="1.8"/>
            <line x1="41" y1="108" x2="41" y2="126" stroke="#fde047" stroke-width="1.8"/>
            <line x1="66" y1="117" x2="126" y2="117" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
            <polygon points="122,111 135,117 122,123" fill="#fde047"/>
            <text x="92" y="143" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="10.5" font-weight="800">give til</text>
            <polygon points="158,125 154,108 164,116 172,105 180,116 190,108 186,125" fill="#fde047"/>
            <text x="172" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">prinsessen</text>
        `)
    },
    {
        id: 'kh_a1_s2_lidt_senere',
        leftTitle: 'Lidt senere',
        customSvg: wrapSvgDiagram(`
            <line x1="30" y1="74" x2="210" y2="74" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="66" cy="74" r="8" fill="#94a3b8"/>
            <path d="M 74 62 Q 120 26 164 62" fill="none" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
            <polygon points="158,54 170,65 154,65" fill="#fde047"/>
            <circle cx="174" cy="74" r="9" fill="#fde047" stroke="#38bdf8" stroke-width="2"/>
            <text x="120" y="116" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="12.5" font-weight="900">lidt senere</text>
        `)
    },
    {
        id: 'kh_a1_s2_gammel_traesko',
        leftTitle: 'en gammel træsko',
        leftImg: 'assets/klods_hans_s2/traesko.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <circle cx="64" cy="116" r="11" fill="none" stroke="#fcd34d" stroke-width="2"/>
            <line x1="64" y1="116" x2="64" y2="110" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
            <line x1="64" y1="116" x2="70" y2="119" stroke="#fcd34d" stroke-width="2" stroke-linecap="round"/>
            <text x="64" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">gammel</text>
            <path d="M 146 124 L 188 124 C 194 124 196 116 186 114 L 166 112 L 154 106 L 146 112 Z" fill="rgba(251,146,60,0.4)" stroke="#fb923c" stroke-width="1.8"/>
            <text x="170" y="143" text-anchor="middle" fill="#fdba74" font-family="${FONT}" font-size="10.5" font-weight="800">træsko</text>
        `),
        vrimmelSpot: { x: 19, y: 88, radius: 13, label: 'En gammel træsko' }
    },
    {
        id: 'kh_a1_s2_fantastisk',
        leftTitle: 'fantastisk',
        customSvg: wrapSvgDiagram(`
            <polygon points="120,22 131,52 164,52 137,70 147,100 120,82 93,100 103,70 76,52 109,52" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
            <text x="120" y="128" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="13.5" font-weight="900">fantastisk!</text>
        `)
    },
    {
        id: 'kh_a1_s2_ryster_hovedet',
        leftTitle: 'ryster på hovedet',
        customSvg: wrapSvgDiagram(`
            <!-- Hoved + venstre/højre ryste-pile -->
            <line x1="74" y1="62" x2="40" y2="62" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
            <polygon points="44,56 32,62 44,68" fill="#f87171"/>
            <circle cx="120" cy="62" r="24" fill="rgba(248,113,113,0.16)" stroke="#f87171" stroke-width="2.6"/>
            <line x1="166" y1="62" x2="200" y2="62" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
            <polygon points="196,56 208,62 196,68" fill="#f87171"/>
            <text x="120" y="124" text-anchor="middle" fill="#fca5a5" font-family="${FONT}" font-size="12" font-weight="900">ryster på hovedet</text>
        `)
    },
    {
        id: 'kh_a1_s2_rider_videre',
        leftTitle: 'rider videre',
        leftImg: 'assets/klods_hans_s2/landevej.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <line x1="36" y1="118" x2="192" y2="118" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
            <polygon points="188,111 204,118 188,125" fill="#4ade80"/>
            <text x="120" y="143" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="11" font-weight="900">rider videre</text>
        `),
        vrimmelSpot: { x: 50, y: 50, radius: 15, label: 'Rider videre' }
    },
    {
        id: 'kh_a1_s2_mudder_groeften',
        leftTitle: 'mudder i grøften',
        leftImg: 'assets/klods_hans_s2/mudder.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <path d="M 46 124 Q 68 106 90 124 Z" fill="#a16207" stroke="#eab308" stroke-width="1.5"/>
            <text x="68" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">mudder</text>
            <path d="M 140 108 L 154 126 L 184 126 L 198 108" fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round"/>
            <text x="169" y="143" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="10.5" font-weight="800">i grøften</text>
        `),
        vrimmelSpot: { x: 23, y: 82, radius: 13, label: 'Mudder i grøften' }
    },
    {
        id: 'kh_a1_s2_fylder_lomme',
        leftTitle: 'fylder sin lomme',
        leftImg: 'assets/klods_hans_s2/fyldt_lomme.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <line x1="120" y1="98" x2="120" y2="118" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
            <polygon points="114,114 120,124 126,114" fill="#fde047"/>
            <path d="M 96 114 L 96 126 Q 96 132 104 132 L 136 132 Q 144 132 144 126 L 144 114" fill="none" stroke="#4ade80" stroke-width="2.4"/>
            <text x="62" y="128" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="10.5" font-weight="800">fylder</text>
            <text x="184" y="128" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="10.5" font-weight="800">sin lomme</text>
        `),
        vrimmelSpot: { x: 74, y: 54, radius: 13, label: 'Fylder sin lomme' }
    },
    {
        id: 'kh_a1_s2_fineste_slags',
        leftTitle: 'den fineste slags',
        leftImg: 'assets/klods_hans_s2/fineste_slags.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <rect x="34" y="120" width="38" height="12" rx="3" fill="rgba(148,163,184,0.45)"/>
            <text x="53" y="144" text-anchor="middle" fill="#cbd5e1" font-family="${FONT}" font-size="9.5" font-weight="800">fin</text>
            <rect x="98" y="112" width="44" height="20" rx="3" fill="rgba(56,189,248,0.45)"/>
            <text x="120" y="144" text-anchor="middle" fill="#7dd3fc" font-family="${FONT}" font-size="9.5" font-weight="800">finere</text>
            <rect x="164" y="102" width="48" height="30" rx="4" fill="rgba(253,224,71,0.45)" stroke="#fde047" stroke-width="1.6"/>
            <text x="188" y="144" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="10.5" font-weight="900">finest</text>
        `)
    }
];

// ============================================================================
// DEL 3 (A1) — I RIDDERSALEN (1:1 symbol-forklaringsbokse, ingen tekstbånd)
// ============================================================================
export const KLODS_HANS_A1_DEL3_VISUAL_NODES = [
    {
        id: 'kh_a1_s3_riddersalen',
        leftTitle: 'Inde i riddersalen',
        leftImg: 'assets/klods_hans_s3/riddersalen.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <!-- Hus-ramme med prik INDE i (ingen bevægelsespil) -->
            <rect x="34" y="104" width="44" height="26" rx="5" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/>
            <circle cx="56" cy="117" r="5" fill="#fde047"/>
            <text x="56" y="143" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="10.5" font-weight="800">inde</text>
            <text x="158" y="128" text-anchor="middle" fill="#f8fafc" font-family="${FONT}" font-size="11.5" font-weight="800">i riddersalen</text>
        `)
    },
    {
        id: 'kh_a1_s3_kongen_trone',
        leftTitle: 'kongen på sin trone',
        leftImg: 'assets/klods_hans_s3/kongen_trone.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <polygon points="56,125 52,108 62,116 70,105 78,116 88,108 84,125" fill="#fde047"/>
            <text x="70" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">kongen</text>
            <path d="M 152 104 L 152 126 L 188 126 L 188 114 L 164 114" fill="none" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round"/>
            <text x="170" y="143" text-anchor="middle" fill="#fdba74" font-family="${FONT}" font-size="10.5" font-weight="800">på sin trone</text>
        `),
        vrimmelSpot: { x: 86, y: 53, radius: 13, label: 'Kongen på tronen' }
    },
    {
        id: 'kh_a1_s3_vis_hvad_i_kan',
        leftTitle: 'Vis, hvad I kan!',
        customSvg: wrapSvgDiagram(`
            <!-- Øje + åben fremvisning -->
            <path d="M 48 64 Q 108 26 168 64 Q 108 102 48 64 Z" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="3"/>
            <circle cx="108" cy="64" r="14" fill="#fde047"/>
            <text x="120" y="126" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="13" font-weight="900">Vis, hvad I kan!</text>
        `)
    },
    {
        id: 'kh_a1_s3_sveder_varmt',
        leftTitle: 'sveder · varmt',
        leftImg: 'assets/klods_hans_s3/broedre_sveder.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <path d="M 52 104 Q 44 118 52 124 Q 60 118 52 104 Z" fill="#38bdf8"/>
            <path d="M 70 109 Q 64 120 70 125 Q 76 120 70 109 Z" fill="#7dd3fc"/>
            <text x="61" y="143" text-anchor="middle" fill="#bae6fd" font-family="${FONT}" font-size="10.5" font-weight="800">sveder</text>
            <path d="M 168 102 C 158 114 160 127 168 127 C 176 127 178 114 168 102 Z" fill="#f97316"/>
            <path d="M 168 112 C 164 118 165 125 168 125 C 171 125 172 118 168 112 Z" fill="#fde047"/>
            <text x="168" y="143" text-anchor="middle" fill="#fdba74" font-family="${FONT}" font-size="10.5" font-weight="800">varmt</text>
        `),
        vrimmelSpot: { x: 23, y: 56, radius: 13, label: 'Sveder · varmt' }
    },
    {
        id: 'kh_a1_s3_alt_for_varmt',
        leftTitle: 'alt for varmt',
        leftImg: 'assets/klods_hans_s3/varm_ovn.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <path d="M 58 102 C 48 114 50 127 58 127 C 66 127 68 114 58 102 Z" fill="#ef4444"/>
            <path d="M 80 100 C 70 113 72 127 80 127 C 88 127 90 113 80 100 Z" fill="#f97316"/>
            <path d="M 102 103 C 92 115 94 127 102 127 C 110 127 112 115 102 103 Z" fill="#fde047"/>
            <text x="170" y="128" text-anchor="middle" fill="#fca5a5" font-family="${FONT}" font-size="12" font-weight="900">alt for varmt!</text>
        `),
        vrimmelSpot: { x: 74, y: 55, radius: 13, label: 'Alt for varmt' }
    },
    {
        id: 'kh_a1_s3_kan_ikke_huske',
        leftTitle: 'kan ikke huske · glemmer alt',
        customSvg: wrapSvgDiagram(`
            <circle cx="62" cy="76" r="14" fill="#94a3b8"/>
            <path d="M 44 112 C 44 94 80 94 80 112" fill="#94a3b8"/>
            <rect x="104" y="24" width="96" height="52" rx="16" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="2"/>
            <line x1="122" y1="42" x2="182" y2="42" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
            <line x1="122" y1="56" x2="168" y2="56" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
            <line x1="116" y1="22" x2="188" y2="78" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
            <line x1="188" y1="22" x2="116" y2="78" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
            <text x="120" y="128" text-anchor="middle" fill="#fca5a5" font-family="${FONT}" font-size="12" font-weight="900">kan ikke huske</text>
        `),
        vrimmelSpot: { x: 13, y: 53, radius: 13, label: 'Kan ikke huske' }
    },
    {
        id: 'kh_a1_s3_kommer_ind',
        leftTitle: 'kommer ind',
        leftImg: 'assets/klods_hans_s3/klods_hans_ged_sal.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <line x1="30" y1="118" x2="112" y2="118" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
            <polygon points="108,112 122,118 108,124" fill="#fde047"/>
            <rect x="126" y="102" width="76" height="30" rx="5" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="1.8"/>
            <text x="164" y="121" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="11" font-weight="800">ind</text>
            <text x="72" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">kommer</text>
        `),
        vrimmelSpot: { x: 61, y: 71, radius: 14, label: 'Kommer ind' }
    },
    {
        id: 'kh_a1_s3_lyser_op',
        leftTitle: 'lyser op og smiler',
        leftImg: 'assets/klods_hans_s3/prinsessen_ler.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <!-- Solstråler = lyser op -->
            <circle cx="62" cy="116" r="9" fill="#fde047"/>
            <line x1="62" y1="101" x2="62" y2="104" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="47" y1="116" x2="50" y2="116" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="74" y1="116" x2="77" y2="116" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
            <text x="62" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">lyser op</text>
            <!-- Smil -->
            <circle cx="168" cy="116" r="11" fill="rgba(74,222,128,0.2)" stroke="#4ade80" stroke-width="2"/>
            <path d="M 162 118 Q 168 124 174 118" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/>
            <text x="168" y="143" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="10.5" font-weight="800">smiler</text>
        `),
        vrimmelSpot: { x: 78, y: 52, radius: 14, label: 'Prinsessen lyser op' }
    },
    {
        id: 'kh_a1_s3_stege_god_mad',
        leftTitle: 'stege · god mad',
        leftImg: 'assets/klods_hans_s3/krage_traesko.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <path d="M 62 104 C 54 114 56 125 62 125 C 68 125 70 114 62 104 Z" fill="#f97316"/>
            <text x="62" y="143" text-anchor="middle" fill="#fdba74" font-family="${FONT}" font-size="10.5" font-weight="800">stege</text>
            <circle cx="168" cy="116" r="12" fill="rgba(74,222,128,0.2)" stroke="#4ade80" stroke-width="2"/>
            <polyline points="162,116 167,121 175,111" fill="none" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="168" y="143" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="10.5" font-weight="800">god mad</text>
        `),
        vrimmelSpot: { x: 44, y: 53, radius: 13, label: 'Stege i træskoen' }
    },
    {
        id: 'kh_a1_s3_uden_at_toeve',
        leftTitle: 'uden at tøve',
        customSvg: wrapSvgDiagram(`
            <!-- Hurtig lige pil uden pause -->
            <line x1="32" y1="68" x2="194" y2="68" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
            <polygon points="188,59 206,68 188,77" fill="#fde047"/>
            <text x="120" y="122" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="13" font-weight="900">uden at tøve</text>
        `)
    },
    {
        id: 'kh_a1_s3_sovsen_mudderet',
        leftTitle: 'sovsen · mudderet',
        leftImg: 'assets/klods_hans_s3/sovs_mudder.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <path d="M 48 124 Q 68 106 88 124 Z" fill="#a16207" stroke="#eab308" stroke-width="1.5"/>
            <text x="68" y="143" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="10.5" font-weight="800">mudderet</text>
            <text x="120" y="124" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="16" font-weight="900">=</text>
            <path d="M 152 114 Q 172 130 192 114 Z" fill="rgba(251,146,60,0.45)" stroke="#fb923c" stroke-width="1.8"/>
            <text x="172" y="143" text-anchor="middle" fill="#fdba74" font-family="${FONT}" font-size="10.5" font-weight="800">sovsen</text>
        `),
        vrimmelSpot: { x: 55, y: 58, radius: 13, label: 'Sovsen (mudderet)' }
    },
    {
        id: 'kh_a1_s3_anderledes',
        leftTitle: 'virkelig anderledes',
        customSvg: wrapSvgDiagram(`
            <!-- 3 grå firkanter + 1 gul stjerne der skiller sig ud -->
            <rect x="28" y="54" width="28" height="28" rx="5" fill="#475569"/>
            <rect x="70" y="54" width="28" height="28" rx="5" fill="#475569"/>
            <rect x="112" y="54" width="28" height="28" rx="5" fill="#475569"/>
            <polygon points="184,38 191,58 212,58 195,70 201,90 184,78 167,90 173,70 156,58 177,58" fill="#fde047"/>
            <text x="184" y="122" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="12.5" font-weight="900">anderledes</text>
        `)
    },
    {
        id: 'kh_a1_s3_rejser_sig',
        leftTitle: 'rejser sig',
        leftImg: 'assets/klods_hans_s3/kongen_trone.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <line x1="76" y1="132" x2="76" y2="108" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
            <polygon points="69,112 76,100 83,112" fill="#fde047"/>
            <text x="150" y="128" text-anchor="middle" fill="#fde68a" font-family="${FONT}" font-size="12" font-weight="900">rejser sig</text>
        `),
        vrimmelSpot: { x: 86, y: 53, radius: 13, label: 'Kongen rejser sig' }
    },
    {
        id: 'kh_a1_s3_vaelger_hjerte',
        leftTitle: 'vælger dig · vinder hendes hjerte',
        customSvg: wrapSvgDiagram(`
            <!-- Grøn cirkel med flueben = vælger + hjerte = vinder hendes hjerte -->
            <circle cx="64" cy="64" r="22" fill="rgba(74,222,128,0.2)" stroke="#4ade80" stroke-width="3"/>
            <polyline points="54,64 62,72 76,55" fill="none" stroke="#4ade80" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="64" y="116" text-anchor="middle" fill="#86efac" font-family="${FONT}" font-size="11.5" font-weight="900">vælger dig</text>
            <path d="M 176 86 C 176 86 148 68 148 52 C 148 41 157 35 166 40 C 171 43 176 49 176 49 C 176 49 181 43 186 40 C 195 35 204 41 204 52 C 204 68 176 86 176 86 Z" fill="#f472b6"/>
            <text x="176" y="116" text-anchor="middle" fill="#fbcfe8" font-family="${FONT}" font-size="11" font-weight="900">hendes hjerte</text>
        `)
    },
    {
        id: 'kh_a1_s3_hele_salen_jubler',
        leftTitle: 'Hele salen jubler · Hurra!',
        leftImg: 'assets/klods_hans_s3/hele_salen_jubler.jpg',
        hybridOverlaySvg: wrapHybridOverlay(`
            <rect x="0" y="96" width="240" height="54" fill="rgba(6, 15, 28, 0.86)"/>
            <circle cx="44" cy="116" r="5" fill="#fde047"/>
            <circle cx="62" cy="116" r="5" fill="#4ade80"/>
            <circle cx="80" cy="116" r="5" fill="#38bdf8"/>
            <circle cx="98" cy="116" r="5" fill="#f472b6"/>
            <text x="71" y="143" text-anchor="middle" fill="#e2e8f0" font-family="${FONT}" font-size="10.5" font-weight="800">hele salen</text>
            <text x="172" y="130" text-anchor="middle" fill="#fde047" font-family="${FONT}" font-size="15" font-weight="900">Hurra!</text>
        `)
    }
];

export const KLODS_HANS_A1_ALL_VISUAL_NODES = [
    ...KLODS_HANS_A1_DEL1_VISUAL_NODES,
    ...KLODS_HANS_A1_DEL2_VISUAL_NODES,
    ...KLODS_HANS_A1_DEL3_VISUAL_NODES
];

export function findKlodsHansA1VisualNode(sectionIndex, lineIndex, token) {
    if (sectionIndex === 0) return findKlodsHansA1Del1VisualNode(lineIndex, token);
    if (!token) return null;
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();
    const byId = (id) => KLODS_HANS_A1_ALL_VISUAL_NODES.find(n => n.id === id) || null;

    if (sectionIndex === 1) {
        switch (lineIndex) {
            case 0:
                if (['brødre', 'rider', 'foran', 'fine', 'heste'].includes(rawText) || ['bror', 'ride', 'foran', 'hest'].includes(rawKey)) return byId('kh_a1_s2_broedre_foran');
                if (['taler', 'ikke'].includes(rawText) || ['tale', 'ikke'].includes(rawKey)) return byId('kh_a1_s2_taler_ikke');
                if (['tænker', 'kloge', 'ord'].includes(rawText) || ['tænke', 'klog', 'ord'].includes(rawKey)) return byId('kh_a1_s2_taenker_kloge_ord');
                return null;
            case 1:
                if (rawText === 'klods-hans' || rawKey === 'klods-hans') return byId('kh_a1_klods_hans');
                if (['rider', 'bagved', 'ged'].includes(rawText) || ['ride', 'bagved', 'ged'].includes(rawKey)) return byId('kh_a1_s2_rider_bagved');
                if (rawText === 'glad' || rawKey === 'glad') return byId('kh_a1_glad');
                if (['kigger', 'vejen'].includes(rawText) || ['kigge', 'vej'].includes(rawKey)) return byId('kh_a1_s2_kigger_vejen');
                return null;
            case 2:
                if (rawText === 'pludselig' || rawKey === 'pludselig') return byId('kh_a1_s2_pludselig');
                if (['finder', 'død', 'krage'].includes(rawText) || ['finde', 'død', 'krage'].includes(rawKey)) return byId('kh_a1_s2_doed_krage');
                if (rawText === 'landevejen' || rawKey === 'landevej') return byId('kh_a1_s2_kigger_vejen');
                if (rawText === 'se' || rawKey === 'se') return byId('kh_a1_s2_se');
                if (rawText === 'råber' || rawKey === 'råbe') return byId('kh_a1_raaber');
                return null;
            case 3:
                if (['vender', 'om'].includes(rawText) || rawKey === 'vende') return byId('kh_a1_s2_vender_sig_om');
                if (['griner', 'højt'].includes(rawText) || rawKey === 'grine') return byId('kh_a1_griner');
                if (['død', 'krage'].includes(rawText) || ['død', 'krage'].includes(rawKey)) return byId('kh_a1_s2_doed_krage');
                if (rawText === 'spørger' || rawKey === 'spørge') return byId('kh_a1_maa_faa');
                return null;
            case 4:
                if (['give', 'prinsessen'].includes(rawText) || ['give', 'prinsesse'].includes(rawKey)) return byId('kh_a1_s2_give_til_prinsessen');
                if (rawText === 'svarer' || rawKey === 'svare') return byId('kh_a1_svarer');
                if (rawText === 'smiler' || rawKey === 'smile') return byId('kh_a1_glad');
                return null;
            case 5:
                if (['lidt', 'senere', 'lidt senere'].includes(rawText) || rawKey === 'senere') return byId('kh_a1_s2_lidt_senere');
                if (['finder', 'gammel', 'træsko', 'græsset'].includes(rawText) || ['gammel', 'træsko'].includes(rawKey)) return byId('kh_a1_s2_gammel_traesko');
                if (rawText === 'fantastisk' || rawKey === 'fantastisk') return byId('kh_a1_s2_fantastisk');
                if (rawText === 'råber' || rawKey === 'råbe') return byId('kh_a1_raaber');
                return null;
            case 6:
                if (['ryster', 'hovedet'].includes(rawText) || ['ryste', 'hoved'].includes(rawKey)) return byId('kh_a1_s2_ryster_hovedet');
                if (['rider', 'videre'].includes(rawText) || ['ride', 'videre'].includes(rawKey)) return byId('kh_a1_s2_rider_videre');
                if (['ikke', 'klog'].includes(rawText) || ['ikke', 'klog'].includes(rawKey)) return byId('kh_a1_ikke_klog');
                return null;
            case 7:
                if (['mudder', 'grøften'].includes(rawText) || ['mudder', 'grøft'].includes(rawKey)) return byId('kh_a1_s2_mudder_groeften');
                if (['fylder', 'lomme'].includes(rawText) || ['fylde', 'lomme'].includes(rawKey)) return byId('kh_a1_s2_fylder_lomme');
                if (['fineste', 'slags'].includes(rawText) || ['fin', 'slags'].includes(rawKey)) return byId('kh_a1_s2_fineste_slags');
                return null;
            case 8:
                if (rawText === 'klods-hans' || rawKey === 'klods-hans') return byId('kh_a1_klods_hans');
                if (rawText === 'glad' || rawKey === 'glad') return byId('kh_a1_glad');
                if (['rider', 'videre', 'slottet'].includes(rawText) || ['slot'].includes(rawKey)) return byId('kh_a1_til_slottet');
                if (['her', 'kommer'].includes(rawText) || rawKey === 'komme') return byId('kh_a1_her_kommer_jeg');
                if (['råber', 'højt'].includes(rawText) || rawKey === 'råbe') return byId('kh_a1_raaber');
                return null;
            default:
                return null;
        }
    }

    if (sectionIndex === 2) {
        switch (lineIndex) {
            case 0:
                if (['inde', 'riddersalen'].includes(rawText) || ['inde', 'riddersal'].includes(rawKey)) return byId('kh_a1_s3_riddersalen');
                if (['sidder', 'kongen', 'trone'].includes(rawText) || ['konge', 'trone'].includes(rawKey)) return byId('kh_a1_s3_kongen_trone');
                if (['vis', 'kan'].includes(rawText) || rawKey === 'vise') return byId('kh_a1_s3_vis_hvad_i_kan');
                return null;
            case 1:
                if (rawText === 'storebror' || rawKey === 'storebror') return byId('kh_a1_storebror');
                if (['sveder', 'stammer', 'varmt'].includes(rawText) || ['svede', 'stamme', 'varm'].includes(rawKey)) return byId('kh_a1_s3_sveder_varmt');
                if (['kan', 'ikke', 'huske'].includes(rawText) || ['ikke', 'huske'].includes(rawKey)) return byId('kh_a1_s3_kan_ikke_huske');
                return null;
            case 2:
                if (rawText === 'mellembror' || rawKey === 'mellembror') return byId('kh_a1_mellembror');
                if (rawText === 'sveder' || rawKey === 'svede') return byId('kh_a1_s3_sveder_varmt');
                if (['glemmer', 'alt'].includes(rawText) || rawKey === 'glemme') return byId('kh_a1_s3_kan_ikke_huske');
                if (['varmt', 'stønner'].includes(rawText) || ['varm', 'stønne'].includes(rawKey)) return byId('kh_a1_s3_alt_for_varmt');
                return null;
            case 3:
                if (['kommer', 'ind', 'ged'].includes(rawText) || ['komme', 'ind', 'ged'].includes(rawKey)) return byId('kh_a1_s3_kommer_ind');
                if (rawText === 'klods-hans' || rawKey === 'klods-hans') return byId('kh_a1_klods_hans');
                if (['død', 'krage'].includes(rawText) || ['død', 'krage'].includes(rawKey)) return byId('kh_a1_s2_doed_krage');
                if (rawText === 'træsko' || rawKey === 'træsko') return byId('kh_a1_s2_gammel_traesko');
                if (rawText === 'mudder' || rawKey === 'mudder') return byId('kh_a1_s2_mudder_groeften');
                return null;
            case 4:
                if (['prinsessen', 'lyser', 'op', 'smiler'].includes(rawText) || ['prinsesse', 'lyse', 'smile'].includes(rawKey)) return byId('kh_a1_s3_lyser_op');
                if (['kragen', 'bruge'].includes(rawText) || rawKey === 'krage') return byId('kh_a1_s2_doed_krage');
                if (rawText === 'spørger' || rawKey === 'spørge') return byId('kh_a1_maa_faa');
                return null;
            case 5:
                if (['stege', 'lave', 'god', 'mad'].includes(rawText) || ['stege', 'mad'].includes(rawKey)) return byId('kh_a1_s3_stege_god_mad');
                if (rawText === 'svarer' || rawKey === 'svare') return byId('kh_a1_svarer');
                return null;
            case 6:
                if (rawText === 'stege' || rawKey === 'stege') return byId('kh_a1_s3_stege_god_mad');
                if (rawText === 'spørger' || rawKey === 'spørge') return byId('kh_a1_maa_faa');
                if (rawText === 'prinsessen' || rawKey === 'prinsesse') return byId('kh_a1_prinsessen');
                return null;
            case 7:
                if (rawText === 'træskoen' || rawKey === 'træsko') return byId('kh_a1_s2_gammel_traesko');
                if (['selvfølgelig', 'uden', 'tøve'].includes(rawText) || ['selvfølgelig', 'tøve'].includes(rawKey)) return byId('kh_a1_s3_uden_at_toeve');
                return null;
            case 8:
                if (rawText === 'griner' || rawKey === 'grine') return byId('kh_a1_s3_lyser_op');
                if (rawText === 'spørger' || rawKey === 'spørge') return byId('kh_a1_maa_faa');
                if (rawText === 'sovsen' || rawKey === 'sovs') return byId('kh_a1_s3_sovsen_mudderet');
                return null;
            case 9:
                if (rawText === 'råber' || rawKey === 'råbe') return byId('kh_a1_raaber');
                if (['viser', 'mudderet', 'frem'].includes(rawText) || ['vise', 'mudder'].includes(rawKey)) return byId('kh_a1_s3_sovsen_mudderet');
                return null;
            case 10:
                if (['prinsessen', 'klapper', 'hænderne'].includes(rawText) || ['prinsesse', 'klappe'].includes(rawKey)) return byId('kh_a1_s3_lyser_op');
                if (['virkelig', 'anderledes'].includes(rawText) || rawKey === 'anderledes') return byId('kh_a1_s3_anderledes');
                return null;
            case 11:
                if (['kongen', 'rejser', 'tronen'].includes(rawText) || ['konge', 'rejse', 'trone'].includes(rawKey)) return byId('kh_a1_s3_rejser_sig');
                if (['vælger', 'vinder', 'hjerte'].includes(rawText) || ['vælge', 'vinde', 'hjerte'].includes(rawKey)) return byId('kh_a1_s3_vaelger_hjerte');
                return null;
            case 12:
                if (['hele', 'salen', 'jubler', 'kor', 'hurra'].includes(rawText) || ['sal', 'juble', 'hurra'].includes(rawKey)) return byId('kh_a1_s3_hele_salen_jubler');
                if (rawText === 'klods-hans' || rawKey === 'klods-hans') return byId('kh_a1_klods_hans');
                if (rawText === 'prinsessen' || rawKey === 'prinsesse') return byId('kh_a1_prinsessen');
                return null;
            default:
                return null;
        }
    }
    return null;
}
