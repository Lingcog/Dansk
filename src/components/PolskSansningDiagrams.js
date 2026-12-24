/**
 * PolskSansningDiagrams.js
 * Crisp, tactile, Nordic-slate interactive SVG diagrams (viewBox="0 0 460 148")
 * for all 32 stations of "Grammatik og min sansning af verden - Polsk".
 *
 * Design rules:
 * - Nordic slate palette (#0f151d bg, #17202b cards, petrol #2b6e78/#7ec4ce,
 *   amber #fbbf24, green #4ade80, red #f87171, sky #38bdf8, purple #c4b5fd).
 * - Zero Unicode emojis: crisp SVG geometry + short Polish/Danish anchors only.
 * - Every svgType visibly transforms when modeKey changes.
 */

const C = {
    bg: '#0f151d',
    card: '#17202b',
    cardDim: '#131b25',
    border: '#263344',
    borderMuted: '#1e293b',
    petrol: '#2b6e78',
    petrolLight: '#7ec4ce',
    amber: '#fbbf24',
    green: '#4ade80',
    red: '#f87171',
    sky: '#38bdf8',
    purple: '#c4b5fd',
    text: '#f1f5f9',
    sub: '#94a3b8',
    muted: '#64748b'
};

const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

function wrapSvg(body, label = 'Grammatisk diagram') {
    return `<svg viewBox="0 0 460 148" width="100%" height="148" role="img" aria-label="${label}" style="display:block;width:100%;height:auto;font-family:${FONT};">
  <rect x="0.5" y="0.5" width="459" height="147" rx="12" fill="${C.bg}" stroke="${C.border}" stroke-width="1"/>
  ${body}
</svg>`;
}

function headerBar(tag, accentColor, rightNote = '') {
    return `
  <rect x="14" y="10" width="5" height="14" rx="2.5" fill="${accentColor}"/>
  <text x="25" y="21" fill="${accentColor}" font-size="10.5" font-weight="800" letter-spacing="0.6">${tag}</text>
  ${rightNote ? `<text x="444" y="21" text-anchor="end" fill="${C.sub}" font-size="10" font-weight="600">${rightNote}</text>` : ''}`;
}

export function renderPolskSansningSvg(svgType, modeKey) {
    switch (svgType) {
        // =====================================================================
        // 1. GENDER: masc | fem | neut
        // =====================================================================
        case 'gender': {
            const m = modeKey || 'masc';
            const items = [
                {
                    key: 'masc',
                    x: 16,
                    color: C.sky,
                    stem: 'zame',
                    end: 'k',
                    rule: 'konsonant',
                    dk: 'hankøn',
                    icon: `<rect x="65" y="47" width="32" height="16" rx="2" fill="none" stroke="${C.sky}" stroke-width="1.8"/>
                           <rect x="65" y="42" width="7" height="5" fill="${C.sky}"/>
                           <rect x="77.5" y="42" width="7" height="5" fill="${C.sky}"/>
                           <rect x="90" y="42" width="7" height="5" fill="${C.sky}"/>`
                },
                {
                    key: 'fem',
                    x: 164,
                    color: C.amber,
                    stem: 'jaskini',
                    end: 'a',
                    rule: 'ender på -a',
                    dk: 'hunkøn',
                    icon: `<path d="M 212 63 C 212 45, 246 45, 246 63" fill="none" stroke="${C.amber}" stroke-width="2"/>
                           <path d="M 221 63 C 221 53, 237 53, 237 63" fill="none" stroke="${C.amber}" stroke-width="1.5" opacity="0.65"/>`
                },
                {
                    key: 'neut',
                    x: 312,
                    color: C.purple,
                    stem: 'miast',
                    end: 'o',
                    rule: 'ender på -o / -e',
                    dk: 'intetkøn',
                    icon: `<circle cx="377" cy="54" r="10" fill="none" stroke="${C.purple}" stroke-width="1.8"/>
                           <circle cx="377" cy="54" r="3.5" fill="${C.purple}"/>`
                }
            ];
            const active = items.find((it) => it.key === m) || items[0];
            const cards = items
                .map((it) => {
                    const on = it.key === active.key;
                    const cx = it.x + 66;
                    return `
  <g opacity="${on ? '1' : '0.35'}">
    <rect x="${it.x}" y="34" width="132" height="100" rx="10" fill="${on ? C.card : C.cardDim}" stroke="${on ? it.color : C.border}" stroke-width="${on ? '2.2' : '1.2'}"/>
    ${on ? `<rect x="${it.x + 14}" y="34" width="104" height="3.5" rx="1.75" fill="${it.color}"/>` : ''}
    ${it.icon}
    <text x="${cx}" y="89" text-anchor="middle" font-size="16" font-weight="800" fill="${C.text}">${it.stem}<tspan fill="${it.color}">${it.end}</tspan></text>
    <rect x="${it.x + 18}" y="98" width="96" height="18" rx="9" fill="${on ? it.color : C.borderMuted}" fill-opacity="${on ? '0.18' : '0.6'}"/>
    <text x="${cx}" y="110.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="${on ? it.color : C.sub}">${it.rule}</text>
    <text x="${cx}" y="128" text-anchor="middle" font-size="9.5" font-weight="600" fill="${C.sub}">${it.dk}</text>
  </g>`;
                })
                .join('');
            return wrapSvg(
                `${headerBar('SUBSTANTIVETS KØN · ENDELSEN VISER VEJ', active.color, active.dk)}${cards}`,
                'Polsk grammatisk køn: hankøn, hunkøn, intetkøn'
            );
        }

        // =====================================================================
        // 2. MAGNET: nom | acc | loc
        // =====================================================================
        case 'magnet': {
            const m = modeKey || 'nom';
            const modes = {
                nom: {
                    color: C.sky,
                    title: 'NOMINATIV · MAGNETISK ENIGHED',
                    note: 'hvem handler?',
                    prep: '',
                    tiles: [
                        { role: 'pron', stem: 'te', end: 'n' },
                        { role: 'adj', stem: 'wielk', end: 'i' },
                        { role: 'sub', stem: 'smo', end: 'k' }
                    ]
                },
                acc: {
                    color: C.amber,
                    title: 'AKKUSATIV · ALLE TRE SKIFTER SAMMEN',
                    note: 'mål for handlingen',
                    prep: '',
                    tiles: [
                        { role: 'pron', stem: 't', end: 'ego' },
                        { role: 'adj', stem: 'wielk', end: 'iego' },
                        { role: 'sub', stem: 'smok', end: 'a' }
                    ]
                },
                loc: {
                    color: C.petrolLight,
                    title: 'LOKATIV · PRÆPOSITIONEN TRÆKKER KÆDEN',
                    note: 'hvor indeni?',
                    prep: 'w',
                    tiles: [
                        { role: 'pron', stem: 't', end: 'ej' },
                        { role: 'adj', stem: 'ciemn', end: 'ej' },
                        { role: 'sub', stem: 'piwnic', end: 'y' }
                    ]
                }
            };
            const cur = modes[m] || modes.nom;
            const startX = cur.prep ? 64 : 26;
            const tileW = cur.prep ? 116 : 126;
            const gap = cur.prep ? 14 : 15;

            const prepEl = cur.prep
                ? `<rect x="16" y="54" width="36" height="44" rx="8" fill="${C.petrol}" fill-opacity="0.35" stroke="${cur.color}" stroke-width="1.8"/>
                   <text x="34" y="81" text-anchor="middle" fill="${cur.color}" font-size="16" font-weight="800">${cur.prep}</text>`
                : '';

            const tilesSvg = cur.tiles
                .map((t, i) => {
                    const x = startX + i * (tileW + gap);
                    const cx = x + tileW / 2;
                    return `
  <rect x="${x}" y="48" width="${tileW}" height="56" rx="10" fill="${C.card}" stroke="${cur.color}" stroke-width="2"/>
  <text x="${cx}" y="63" text-anchor="middle" fill="${C.sub}" font-size="9" font-weight="700" letter-spacing="0.5">${t.role.toUpperCase()}</text>
  <text x="${cx}" y="87" text-anchor="middle" fill="${C.text}" font-size="15.5" font-weight="800">${t.stem}<tspan fill="${cur.color}">${t.end}</tspan></text>`;
                })
                .join('');

            const link1X = startX + tileW;
            const link2X = startX + tileW * 2 + gap;
            const linksSvg = `
  <path d="M ${link1X - 4} 106 Q ${link1X + gap / 2} 126 ${link1X + gap + 4} 106" fill="none" stroke="${cur.color}" stroke-width="2.2" stroke-dasharray="4,3"/>
  <path d="M ${link2X - 4} 106 Q ${link2X + gap / 2} 126 ${link2X + gap + 4} 106" fill="none" stroke="${cur.color}" stroke-width="2.2" stroke-dasharray="4,3"/>
  <circle cx="${link1X + gap / 2}" cy="116" r="3" fill="${cur.color}"/>
  <circle cx="${link2X + gap / 2}" cy="116" r="3" fill="${cur.color}"/>
  <text x="230" y="137" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Endelserne låser hinanden som magneter i samme kasus</text>`;

            return wrapSvg(
                `${headerBar(cur.title, cur.color, cur.note)}${prepEl}${tilesSvg}${linksSvg}`,
                'Magnetisk kongruens mellem pronomen, adjektiv og substantiv'
            );
        }

        // =====================================================================
        // 3. VIRILE: virile | nonvirile
        // =====================================================================
        case 'virile': {
            const isVirile = (modeKey || 'virile') === 'virile';
            const leftColor = C.sky;
            const rightColor = C.green;
            const headerColor = isVirile ? leftColor : rightColor;
            const headerText = isVirile
                ? 'MANDLIG PERSON-FLERTAL · -LI'
                : 'IKKE-MANDLIG FLERTAL · -ŁY';

            const personIcon = (cx, cy, stroke, highlight = false) => `
  <circle cx="${cx}" cy="${cy - 10}" r="6" fill="${highlight ? stroke : 'none'}" fill-opacity="${highlight ? '0.28' : '0'}" stroke="${stroke}" stroke-width="2"/>
  <path d="M ${cx - 9} ${cy + 10} C ${cx - 9} ${cy}, ${cx + 9} ${cy}, ${cx + 9} ${cy + 10}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`;

            const sheepIcon = (cx, cy, stroke) => `
  <rect x="${cx - 10}" y="${cy - 6}" width="20" height="12" rx="6" fill="none" stroke="${stroke}" stroke-width="1.8"/>
  <circle cx="${cx + 11}" cy="${cy - 3}" r="3.5" fill="${stroke}"/>
  <line x1="${cx - 5}" y1="${cy + 6}" x2="${cx - 5}" y2="${cy + 12}" stroke="${stroke}" stroke-width="1.6"/>
  <line x1="${cx + 5}" y1="${cy + 6}" x2="${cx + 5}" y2="${cy + 12}" stroke="${stroke}" stroke-width="1.6"/>`;

            return wrapSvg(
                `${headerBar(headerText, headerColor, isVirile ? 'mindst én mand' : 'dyr · ting · kvinder')}
  <g opacity="${isVirile ? '1' : '0.32'}">
    <rect x="16" y="34" width="206" height="100" rx="10" fill="${isVirile ? C.card : C.cardDim}" stroke="${isVirile ? leftColor : C.border}" stroke-width="${isVirile ? '2.2' : '1.2'}"/>
    ${personIcon(68, 63, leftColor, true)}
    ${personIcon(118, 63, leftColor, true)}
    ${personIcon(168, 63, leftColor, false)}
    <text x="119" y="96" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800">trzej bracia · sz<tspan fill="${leftColor}">li</tspan></text>
    <rect x="65" y="106" width="108" height="19" rx="9.5" fill="${leftColor}" fill-opacity="0.18"/>
    <text x="119" y="119" text-anchor="middle" fill="${leftColor}" font-size="10" font-weight="800">-li · gruppe med mand</text>
  </g>
  <g opacity="${!isVirile ? '1' : '0.32'}">
    <rect x="238" y="34" width="206" height="100" rx="10" fill="${!isVirile ? C.card : C.cardDim}" stroke="${!isVirile ? rightColor : C.border}" stroke-width="${!isVirile ? '2.2' : '1.2'}"/>
    ${sheepIcon(290, 62, rightColor)}
    ${sheepIcon(340, 62, rightColor)}
    ${sheepIcon(390, 62, rightColor)}
    <text x="341" y="96" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800">białe owce · sz<tspan fill="${rightColor}">ły</tspan></text>
    <rect x="287" y="106" width="108" height="19" rx="9.5" fill="${rightColor}" fill-opacity="0.18"/>
    <text x="341" y="119" text-anchor="middle" fill="${rightColor}" font-size="10" font-weight="800">-ły · dyr &amp; ting</text>
  </g>`,
                'Virile vs. ikke-virile flertal på polsk'
            );
        }

        // =====================================================================
        // 4. ADJ_POS: before | after
        // =====================================================================
        case 'adj_pos': {
            const isBefore = (modeKey || 'before') === 'before';
            const color = isBefore ? C.amber : C.petrolLight;
            return wrapSvg(
                `${headerBar(
                    isBefore ? 'ADJEKTIV FØR · VURDERING + TING' : 'ADJEKTIV EFTER · TING + TYPE',
                    color,
                    isBefore ? 'subjektivt blik' : 'fast kategori'
                )}
  ${
      isBefore
          ? `
  <rect x="34" y="48" width="192" height="54" rx="10" fill="${C.card}" stroke="${C.amber}" stroke-width="2.2"/>
  <text x="130" y="64" text-anchor="middle" fill="${C.amber}" font-size="9.5" font-weight="800" letter-spacing="0.5">VURDERING (FØR)</text>
  <text x="130" y="88" text-anchor="middle" fill="${C.text}" font-size="17" font-weight="800">nowoczesny</text>
  <text x="242" y="80" text-anchor="middle" fill="${C.amber}" font-size="18" font-weight="800">+</text>
  <rect x="258" y="48" width="168" height="54" rx="10" fill="${C.cardDim}" stroke="${C.border}" stroke-width="1.6"/>
  <text x="342" y="64" text-anchor="middle" fill="${C.sub}" font-size="9.5" font-weight="700" letter-spacing="0.5">TING</text>
  <text x="342" y="88" text-anchor="middle" fill="${C.text}" font-size="17" font-weight="800">dom</text>
  <text x="230" y="127" text-anchor="middle" fill="${C.sub}" font-size="10.5" font-weight="600">Egenskab du tilskriver tingen: "et moderne hus"</text>`
          : `
  <rect x="34" y="48" width="168" height="54" rx="10" fill="${C.cardDim}" stroke="${C.border}" stroke-width="1.6"/>
  <text x="118" y="64" text-anchor="middle" fill="${C.sub}" font-size="9.5" font-weight="700" letter-spacing="0.5">TING</text>
  <text x="118" y="88" text-anchor="middle" fill="${C.text}" font-size="17" font-weight="800">budynek</text>
  <text x="218" y="80" text-anchor="middle" fill="${C.petrolLight}" font-size="18" font-weight="800">+</text>
  <rect x="234" y="48" width="192" height="54" rx="10" fill="${C.card}" stroke="${C.petrolLight}" stroke-width="2.2"/>
  <text x="330" y="64" text-anchor="middle" fill="${C.petrolLight}" font-size="9.5" font-weight="800" letter-spacing="0.5">TYPE / KATEGORI (EFTER)</text>
  <text x="330" y="88" text-anchor="middle" fill="${C.text}" font-size="17" font-weight="800">mieszkalny</text>
  <text x="230" y="127" text-anchor="middle" fill="${C.sub}" font-size="10.5" font-weight="600">Fast funktion eller art: "en beboelsesbygning"</text>`
  }`,
                'Adjektivets placering før eller efter substantivet'
            );
        }

        // =====================================================================
        // 5. ACC: inanim | anim | fem_e
        // =====================================================================
        case 'acc': {
            const m = modeKey || 'inanim';
            const targets = [
                {
                    key: 'inanim',
                    y: 35,
                    color: C.petrolLight,
                    text: 'zamek → zamek',
                    tag: 'ting · uændret'
                },
                {
                    key: 'anim',
                    y: 71,
                    color: C.amber,
                    text: 'smok → smoka',
                    tag: 'levende! · +a'
                },
                {
                    key: 'fem_e',
                    y: 107,
                    color: C.purple,
                    text: 'owca → owcę',
                    tag: 'hunkøn · -ę'
                }
            ];
            const active = targets.find((t) => t.key === m) || targets[0];
            const targetY = active.y + 15;

            const rows = targets
                .map((t) => {
                    const on = t.key === active.key;
                    return `
  <g opacity="${on ? '1' : '0.32'}">
    <rect x="210" y="${t.y}" width="232" height="30" rx="8" fill="${on ? C.card : C.cardDim}" stroke="${on ? t.color : C.border}" stroke-width="${on ? '2' : '1.1'}"/>
    <text x="224" y="${t.y + 19}" fill="${C.text}" font-size="13" font-weight="800">${t.text}</text>
    <text x="432" y="${t.y + 18.5}" text-anchor="end" fill="${on ? t.color : C.sub}" font-size="9.5" font-weight="700">${t.tag}</text>
  </g>`;
                })
                .join('');

            return wrapSvg(
                `${headerBar('AKKUSATIV · HÅNDEN GRIBER OBJEKTET', active.color, active.tag)}
  <rect x="18" y="58" width="110" height="50" rx="10" fill="${C.card}" stroke="${active.color}" stroke-width="1.8"/>
  <text x="73" y="79" text-anchor="middle" fill="${C.sub}" font-size="9.5" font-weight="700">HANDLING</text>
  <text x="73" y="97" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800">widzę ...</text>
  <path d="M 128 83 C 164 83, 166 ${targetY}, 198 ${targetY}" fill="none" stroke="${active.color}" stroke-width="2.6" stroke-linecap="round"/>
  <polygon points="196,${targetY - 5.5} 207,${targetY} 196,${targetY + 5.5}" fill="${active.color}"/>
  ${rows}`,
                'Akkusativ for ulevende hankøn, levende hankøn og hunkøn'
            );
        }

        // =====================================================================
        // 6. GEN_NEG: has | missing
        // =====================================================================
        case 'gen_neg': {
            const isHas = (modeKey || 'has') === 'has';
            const color = isHas ? C.green : C.red;
            return wrapSvg(
                `${headerBar(
                    isHas ? 'POSITIV · TINGEN ER TIL STEDE' : 'NÆGTELSE · TOM PLADS → GENITIV',
                    color,
                    isHas ? 'akkusativ' : 'nie + genitiv'
                )}
  <g opacity="${isHas ? '1' : '0.3'}">
    <rect x="20" y="38" width="198" height="94" rx="10" fill="${isHas ? C.card : C.cardDim}" stroke="${C.green}" stroke-width="${isHas ? '2.2' : '1.2'}"/>
    <rect x="44" y="54" width="38" height="38" rx="8" fill="${C.green}" fill-opacity="0.22" stroke="${C.green}" stroke-width="2"/>
    <polyline points="54,73 61,80 73,65" fill="none" stroke="${C.green}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="96" y="71" fill="${C.text}" font-size="15.5" font-weight="800">mam czas</text>
    <text x="96" y="88" fill="${C.green}" font-size="10" font-weight="700">solid · til stede</text>
    <text x="119" y="116" text-anchor="middle" fill="${C.sub}" font-size="9.5">Grundform / akkusativ</text>
  </g>
  <g opacity="${!isHas ? '1' : '0.3'}">
    <rect x="242" y="38" width="198" height="94" rx="10" fill="${!isHas ? C.card : C.cardDim}" stroke="${C.red}" stroke-width="${!isHas ? '2.2' : '1.2'}" stroke-dasharray="6,4"/>
    <rect x="262" y="54" width="38" height="38" rx="8" fill="none" stroke="${C.red}" stroke-width="2" stroke-dasharray="4,3"/>
    <line x1="273" y1="65" x2="289" y2="81" stroke="${C.red}" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="289" y1="65" x2="273" y2="81" stroke="${C.red}" stroke-width="2.5" stroke-linecap="round"/>
    <text x="312" y="71" fill="${C.text}" font-size="14.5" font-weight="800">nie mam czas<tspan fill="${C.red}">u</tspan></text>
    <text x="312" y="88" fill="${C.red}" font-size="10" font-weight="700">mangler · fravær</text>
    <text x="341" y="116" text-anchor="middle" fill="${C.sub}" font-size="9.5">Nægtelse skifter til genitiv</text>
  </g>`,
                'Positiv tilstedeværelse vs. nægtelse med genitiv'
            );
        }

        // =====================================================================
        // 7. DATIVE: masc_owi | fem_e
        // =====================================================================
        case 'dative': {
            const isMasc = (modeKey || 'masc_owi') === 'masc_owi';
            const color = isMasc ? C.sky : C.amber;
            const stem = isMasc ? 'szewczyk' : 'siost';
            const end = isMasc ? 'owi' : 'rze';
            const base = isMasc ? 'szewczyk' : 'siostra';
            const rule = isMasc ? 'hankøn → -owi' : 'hunkøn → -e / -rze';

            return wrapSvg(
                `${headerBar('DATIV · GIVER → GAVE → MODTAGER', color, rule)}
  <rect x="20" y="54" width="96" height="58" rx="10" fill="${C.card}" stroke="${C.border}" stroke-width="1.6"/>
  <circle cx="68" cy="72" r="7" fill="none" stroke="${C.sub}" stroke-width="1.8"/>
  <path d="M 57 90 C 57 81, 79 81, 79 90" fill="none" stroke="${C.sub}" stroke-width="1.8"/>
  <text x="68" y="104" text-anchor="middle" fill="${C.sub}" font-size="9.5" font-weight="700">GIVER (daję)</text>

  <path d="M 122 68 Q 204 22 280 66" fill="none" stroke="${color}" stroke-width="2.5" stroke-dasharray="5,4"/>
  <polygon points="274,60 286,69 273,71" fill="${color}"/>
  <rect x="184" y="37" width="34" height="22" rx="5" fill="${C.card}" stroke="${color}" stroke-width="1.8"/>
  <line x1="201" y1="37" x2="201" y2="59" stroke="${color}" stroke-width="1.4"/>
  <line x1="184" y1="48" x2="218" y2="48" stroke="${color}" stroke-width="1.4"/>
  <text x="201" y="77" text-anchor="middle" fill="${color}" font-size="9.5" font-weight="700">til hvem?</text>

  <rect x="288" y="44" width="154" height="78" rx="10" fill="${C.card}" stroke="${color}" stroke-width="2.2"/>
  <text x="365" y="62" text-anchor="middle" fill="${C.sub}" font-size="9.5" font-weight="700">MODTAGER (${base})</text>
  <text x="365" y="88" text-anchor="middle" fill="${C.text}" font-size="16" font-weight="800">${stem}<tspan fill="${color}">${end}</tspan></text>
  <text x="365" y="110" text-anchor="middle" fill="${color}" font-size="10" font-weight="700">${rule}</text>`,
                'Dativ: modtager på hankøn (-owi) og hunkøn (-e)'
            );
        }

        // =====================================================================
        // 8. INSTR: tool | role
        // =====================================================================
        case 'instr': {
            const isTool = (modeKey || 'tool') === 'tool';
            const color = isTool ? C.amber : C.purple;
            return wrapSvg(
                `${headerBar(
                    isTool ? 'INSTRUMENTALIS · REDSKAB I HÅNDEN' : 'INSTRUMENTALIS · ROLLE & FORVANDLING',
                    color,
                    isTool ? 'med hvad?' : 'blive til hvem?'
                )}
  ${
      isTool
          ? `
  <rect x="24" y="42" width="166" height="84" rx="10" fill="${C.card}" stroke="${C.amber}" stroke-width="2"/>
  <line x1="56" y1="98" x2="146" y2="60" stroke="${C.amber}" stroke-width="4" stroke-linecap="round"/>
  <polygon points="144,54 162,53 151,67" fill="${C.amber}"/>
  <line x1="72" y1="80" x2="84" y2="104" stroke="${C.text}" stroke-width="3" stroke-linecap="round"/>
  <text x="107" y="116" text-anchor="middle" fill="${C.sub}" font-size="9.5" font-weight="700">HÅND + REDSKAB</text>

  <rect x="212" y="42" width="224" height="84" rx="10" fill="${C.card}" stroke="${C.border}" stroke-width="1.6"/>
  <text x="324" y="72" text-anchor="middle" fill="${C.text}" font-size="15.5" font-weight="800">miecz<tspan fill="${C.amber}">em</tspan> · długopis<tspan fill="${C.amber}">em</tspan></text>
  <rect x="246" y="86" width="156" height="22" rx="11" fill="${C.amber}" fill-opacity="0.16"/>
  <text x="324" y="100.5" text-anchor="middle" fill="${C.amber}" font-size="10" font-weight="800">med sværd · med kuglepen</text>`
          : `
  <rect x="24" y="46" width="108" height="76" rx="10" fill="${C.cardDim}" stroke="${C.border}" stroke-width="1.5"/>
  <circle cx="78" cy="70" r="9" fill="none" stroke="${C.sub}" stroke-width="2"/>
  <path d="M 62 98 C 62 84, 94 84, 94 98" fill="none" stroke="${C.sub}" stroke-width="2"/>
  <text x="78" y="113" text-anchor="middle" fill="${C.sub}" font-size="9.5" font-weight="700">PERSON</text>

  <line x1="142" y1="84" x2="196" y2="84" stroke="${C.purple}" stroke-width="3" stroke-linecap="round"/>
  <polygon points="194,77 208,84 194,91" fill="${C.purple}"/>
  <text x="174" y="72" text-anchor="middle" fill="${C.purple}" font-size="9.5" font-weight="800">bliver</text>

  <rect x="216" y="46" width="220" height="76" rx="10" fill="${C.card}" stroke="${C.purple}" stroke-width="2.2"/>
  <text x="326" y="75" text-anchor="middle" fill="${C.text}" font-size="15" font-weight="800">została architektk<tspan fill="${C.purple}">ą</tspan></text>
  <rect x="248" y="88" width="156" height="21" rx="10.5" fill="${C.purple}" fill-opacity="0.16"/>
  <text x="326" y="102" text-anchor="middle" fill="${C.purple}" font-size="10" font-weight="800">ny rolle / identitet (-ą)</text>`
  }`,
                'Instrumentalis for redskab eller rolle'
            );
        }

        // =====================================================================
        // 9. ASPECT_PAST: ndk | dk
        // =====================================================================
        case 'aspect_past': {
            const isNdk = (modeKey || 'ndk') === 'ndk';
            const color = isNdk ? C.sky : C.green;
            return wrapSvg(
                `${headerBar(
                    isNdk ? 'ASPEKT (NDK) · ÅBEN FILMSTRIMMEL' : 'ASPEKT (DK) · AFSLUTTET SNAPSHOT',
                    color,
                    isNdk ? 'proces i gang' : 'færdigt resultat'
                )}
  ${
      isNdk
          ? `
  <rect x="22" y="40" width="416" height="66" rx="8" fill="${C.card}" stroke="${C.sky}" stroke-width="2"/>
  <line x1="22" y1="50" x2="438" y2="50" stroke="${C.border}" stroke-width="1"/>
  <line x1="22" y1="96" x2="438" y2="96" stroke="${C.border}" stroke-width="1"/>
  ${[34, 68, 102, 136, 170, 204, 238, 272, 306, 340, 374, 408]
      .map(
          (x) =>
              `<rect x="${x}" y="43" width="12" height="4.5" rx="1.5" fill="${C.sky}" fill-opacity="0.45"/>
               <rect x="${x}" y="98.5" width="12" height="4.5" rx="1.5" fill="${C.sky}" fill-opacity="0.45"/>`
      )
      .join('')}
  <path d="M 38 73 Q 68 56, 98 73 T 158 73 T 218 73 T 278 73 T 338 73 T 398 73" fill="none" stroke="${C.sky}" stroke-width="3" stroke-linecap="round"/>
  <polygon points="396,67 408,73 396,79" fill="${C.sky}"/>
  <text x="230" y="128" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800">pił i pił <tspan fill="${C.sky}" font-size="11" font-weight="700">(NDK · drak og drak - ingen lukning)</tspan></text>`
          : `
  <rect x="130" y="38" width="200" height="72" rx="10" fill="${C.card}" stroke="${C.green}" stroke-width="2.2"/>
  <path d="M 144 52 L 144 46 L 152 46 M 316 52 L 316 46 L 308 46 M 144 96 L 144 102 L 152 102 M 316 96 L 316 102 L 308 102" fill="none" stroke="${C.green}" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="195" cy="74" r="15" fill="${C.green}" fill-opacity="0.18" stroke="${C.green}" stroke-width="2"/>
  <polyline points="188,74 193,79 203,68" fill="none" stroke="${C.green}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="224" y="79" fill="${C.text}" font-size="18" font-weight="800"><tspan fill="${C.green}">wy</tspan>pił</text>
  <text x="230" y="130" text-anchor="middle" fill="${C.sub}" font-size="11" font-weight="700">DK · drak op - afsluttet resultat i ét billede</text>`
  }`,
                'Datidsaspekt: imperfektiv filmstrimmel vs. perfektivt snapshot'
            );
        }

        // =====================================================================
        // 10. BG_EVENT: bg | event
        // =====================================================================
        case 'bg_event': {
            const isBg = (modeKey || 'bg') === 'bg';
            const color = isBg ? C.sky : C.amber;
            return wrapSvg(
                `${headerBar(
                    isBg ? 'BAGGRUND (NDK) · LANG LØBENDE LINJE' : 'HÆNDELSE (DK) · SKARPT NEDSLAG',
                    color,
                    isBg ? 'mens det stod på' : 'pludselig skete det'
                )}
  <line x1="24" y1="112" x2="436" y2="112" stroke="${C.border}" stroke-width="1.5"/>
  <g opacity="${isBg ? '1' : '0.32'}">
    <path d="M 28 84 Q 58 68, 88 84 T 148 84 T 208 84 T 268 84 T 328 84 T 388 84 T 432 84" fill="none" stroke="${C.sky}" stroke-width="${isBg ? '3.5' : '2'}" stroke-linecap="round"/>
    <rect x="30" y="42" width="166" height="24" rx="7" fill="${C.card}" stroke="${C.sky}" stroke-width="1.5"/>
    <text x="113" y="58" text-anchor="middle" fill="${C.text}" font-size="11.5" font-weight="800">gdy ustawał <tspan fill="${C.sky}">(NDK)</tspan></text>
  </g>
  <g opacity="${!isBg ? '1' : '0.32'}">
    <line x1="296" y1="42" x2="296" y2="112" stroke="${C.amber}" stroke-width="${!isBg ? '3' : '1.8'}" stroke-dasharray="4,3"/>
    <circle cx="296" cy="84" r="${!isBg ? '11' : '6'}" fill="${C.amber}" fill-opacity="0.22" stroke="${C.amber}" stroke-width="2.2"/>
    <circle cx="296" cy="84" r="4" fill="${C.amber}"/>
    <rect x="312" y="42" width="126" height="24" rx="7" fill="${C.card}" stroke="${C.amber}" stroke-width="1.5"/>
    <text x="375" y="58" text-anchor="middle" fill="${C.text}" font-size="11.5" font-weight="800">dotarła <tspan fill="${C.amber}">(DK)</tspan></text>
  </g>
  <text x="230" y="134" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">${
      isBg
          ? 'Baggrunden løber roligt i imperfektiv (NDK)'
          : 'Den pludselige begivenhed skærer ind i perfektiv (DK)'
  }</text>`,
                'Baggrundsforløb (NDK) krydset af pludselig hændelse (DK)'
            );
        }

        // =====================================================================
        // 11. ASPECT_FUT: ndk_fut | dk_fut
        // =====================================================================
        case 'aspect_fut': {
            const isNdk = (modeKey || 'ndk_fut') === 'ndk_fut';
            const color = isNdk ? C.sky : C.green;
            return wrapSvg(
                `${headerBar(
                    isNdk ? 'FREMTID (NDK) · IGANGVÆRENDE PROCES' : 'FREMTID (DK) · FÆRDIG MÅLSTREG',
                    color,
                    isNdk ? 'będzie + proces' : 'præfiks + nutidsform'
                )}
  <line x1="38" y1="98" x2="430" y2="98" stroke="${C.border}" stroke-width="2"/>
  <polygon points="428,93 438,98 428,103" fill="${C.muted}"/>
  <circle cx="52" cy="98" r="6" fill="${C.card}" stroke="${C.sub}" stroke-width="2"/>
  <text x="52" y="118" text-anchor="middle" fill="${C.sub}" font-size="9.5" font-weight="800">NU</text>
  ${
      isNdk
          ? `
  <path d="M 88 76 Q 118 58, 148 76 T 208 76 T 268 76 T 328 76 T 388 76" fill="none" stroke="${C.sky}" stroke-width="3.2" stroke-linecap="round"/>
  <rect x="148" y="36" width="164" height="28" rx="8" fill="${C.card}" stroke="${C.sky}" stroke-width="1.8"/>
  <text x="230" y="54.5" text-anchor="middle" fill="${C.text}" font-size="13.5" font-weight="800"><tspan fill="${C.sky}">będzie</tspan> pisał</text>
  <text x="245" y="128" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Vil være i gang med at skrive (åben proces i fremtiden)</text>`
          : `
  <path d="M 62 94 Q 200 44, 336 94" fill="none" stroke="${C.green}" stroke-width="2.6" stroke-dasharray="5,4"/>
  <line x1="342" y1="42" x2="342" y2="98" stroke="${C.green}" stroke-width="2.6"/>
  <polygon points="342,42 376,52 342,62" fill="${C.green}"/>
  <circle cx="342" cy="98" r="5" fill="${C.green}"/>
  <rect x="132" y="38" width="144" height="28" rx="8" fill="${C.card}" stroke="${C.green}" stroke-width="1.8"/>
  <text x="204" y="56.5" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800"><tspan fill="${C.green}">na</tspan>pisze</text>
  <text x="245" y="128" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Vil skrive færdig - skarpt resultat ved målstregen</text>`
  }`,
                'Fremtid i imperfektiv proces vs. perfektivt resultat'
            );
        }

        // =====================================================================
        // 12. MOTION_2WAY: oneway | habit
        // =====================================================================
        case 'motion_2way': {
            const isOne = (modeKey || 'oneway') === 'oneway';
            const color = isOne ? C.amber : C.petrolLight;
            return wrapSvg(
                `${headerBar(
                    isOne ? 'ÉNVES-BEVÆGELSE · LIGE NU (A → B)' : 'FREM OG TILBAGE · VANE (A ⇄ B)',
                    color,
                    isOne ? 'bestemt retning' : 'gentaget / flere retninger'
                )}
  <circle cx="64" cy="82" r="22" fill="${C.card}" stroke="${color}" stroke-width="2"/>
  <text x="64" y="87" text-anchor="middle" fill="${C.text}" font-size="15" font-weight="800">A</text>
  <circle cx="396" cy="82" r="22" fill="${C.card}" stroke="${color}" stroke-width="2"/>
  <text x="396" y="87" text-anchor="middle" fill="${C.text}" font-size="15" font-weight="800">B</text>
  ${
      isOne
          ? `
  <line x1="94" y1="82" x2="358" y2="82" stroke="${C.amber}" stroke-width="3.5" stroke-linecap="round"/>
  <polygon points="354,74 370,82 354,90" fill="${C.amber}"/>
  <rect x="176" y="42" width="108" height="28" rx="14" fill="${C.card}" stroke="${C.amber}" stroke-width="1.8"/>
  <text x="230" y="60.5" text-anchor="middle" fill="${C.amber}" font-size="14" font-weight="800">idzie</text>
  <text x="230" y="128" text-anchor="middle" fill="${C.sub}" font-size="10.5" font-weight="600">Lige nu på vej fra A til B i én bestemt retning</text>`
          : `
  <path d="M 92 70 Q 230 34, 362 70" fill="none" stroke="${C.petrolLight}" stroke-width="2.8" stroke-linecap="round"/>
  <polygon points="358,63 370,72 356,75" fill="${C.petrolLight}"/>
  <path d="M 368 94 Q 230 130, 98 94" fill="none" stroke="${C.petrolLight}" stroke-width="2.8" stroke-linecap="round"/>
  <polygon points="102,101 90,92 104,89" fill="${C.petrolLight}"/>
  <rect x="172" y="68" width="116" height="28" rx="14" fill="${C.card}" stroke="${C.petrolLight}" stroke-width="1.8"/>
  <text x="230" y="86.5" text-anchor="middle" fill="${C.petrolLight}" font-size="14" font-weight="800">chodzi</text>
  <text x="230" y="134" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Går ofte / frem og tilbage mellem A og B</text>`
  }`,
                'Bevægelsesverber: én retning (idzie) vs. vane frem og tilbage (chodzi)'
            );
        }

        // =====================================================================
        // 13. LOC_DIR: loc | dir
        // =====================================================================
        case 'loc_dir': {
            const isLoc = (modeKey || 'loc') === 'loc';
            const color = isLoc ? C.sky : C.amber;
            return wrapSvg(
                `${headerBar(
                    isLoc ? 'STED (HVOR?) · I RO INDENI RUMMET' : 'RETNING (HVORHEN?) · IND OVER GRÆNSEN',
                    color,
                    isLoc ? 'lokativ' : 'genitiv / akkusativ'
                )}
  <rect x="206" y="38" width="228" height="78" rx="12" fill="${C.card}" stroke="${color}" stroke-width="2.2"/>
  <text x="320" y="55" text-anchor="middle" fill="${C.sub}" font-size="9" font-weight="700" letter-spacing="0.6">RUM / OMRÅDE</text>
  ${
      isLoc
          ? `
  <circle cx="320" cy="84" r="18" fill="${C.sky}" fill-opacity="0.14" stroke="${C.sky}" stroke-width="1.4" stroke-dasharray="3,3"/>
  <circle cx="320" cy="84" r="7" fill="${C.sky}"/>
  <rect x="22" y="54" width="164" height="46" rx="10" fill="${C.cardDim}" stroke="${C.sky}" stroke-width="1.6"/>
  <text x="104" y="75" text-anchor="middle" fill="${C.text}" font-size="13" font-weight="800">w biurz<tspan fill="${C.sky}">e</tspan></text>
  <text x="104" y="92" text-anchor="middle" fill="${C.sky}" font-size="11" font-weight="700">na północ<tspan fill="${C.text}">y</tspan></text>
  <text x="230" y="135" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Prikken hviler stille indeni - ingen grænse krydses</text>`
          : `
  <line x1="170" y1="78" x2="292" y2="78" stroke="${C.amber}" stroke-width="3.2" stroke-linecap="round"/>
  <polygon points="290,71 304,78 290,85" fill="${C.amber}"/>
  <circle cx="318" cy="78" r="6" fill="${C.amber}" fill-opacity="0.3" stroke="${C.amber}" stroke-width="1.8"/>
  <rect x="22" y="54" width="144" height="46" rx="10" fill="${C.cardDim}" stroke="${C.amber}" stroke-width="1.6"/>
  <text x="94" y="75" text-anchor="middle" fill="${C.text}" font-size="13" font-weight="800"><tspan fill="${C.amber}">do</tspan> biura</text>
  <text x="94" y="92" text-anchor="middle" fill="${C.text}" font-size="11" font-weight="700"><tspan fill="${C.amber}">na</tspan> północ</text>
  <text x="230" y="135" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Pilen krydser væggen ind i rummet eller mod målet</text>`
  }`,
                'Sted (hvor?) i ro indeni vs. retning (hvorhen?) ind i rummet'
            );
        }

        // =====================================================================
        // 14. PLACE_PAIRS: static | toward
        // =====================================================================
        case 'place_pairs': {
            const isStatic = (modeKey || 'static') === 'static';
            const color = isStatic ? C.petrolLight : C.amber;
            return wrapSvg(
                `${headerBar(
                    isStatic ? 'STATISK STED · GDZIE? (HVOR?)' : 'RETNING IND/NED · DOKĄD? (HVORHEN?)',
                    color,
                    isStatic ? 'i ro' : 'bevægelse'
                )}
  <!-- Venstre boks: oppe / nede -->
  <rect x="20" y="38" width="136" height="92" rx="10" fill="${C.card}" stroke="${color}" stroke-width="1.8"/>
  <line x1="20" y1="82" x2="156" y2="82" stroke="${C.border}" stroke-width="1.5" stroke-dasharray="4,3"/>
  ${
      isStatic
          ? `<circle cx="88" cy="102" r="10" fill="${C.petrolLight}" fill-opacity="0.2" stroke="${C.petrolLight}" stroke-width="1.6"/>
             <circle cx="88" cy="102" r="4.5" fill="${C.petrolLight}"/>
             <text x="88" y="64" text-anchor="middle" fill="${C.text}" font-size="13" font-weight="800">na dol<tspan fill="${C.petrolLight}">e</tspan></text>`
          : `<line x1="88" y1="50" x2="88" y2="96" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>
             <polygon points="81,94 88,107 95,94" fill="${C.amber}"/>
             <text x="88" y="122" text-anchor="middle" fill="${C.text}" font-size="13" font-weight="800">na d<tspan fill="${C.amber}">ół</tspan></text>`
  }

  <!-- Midterboks: i midten / ind i midten -->
  <rect x="170" y="38" width="144" height="92" rx="10" fill="${C.card}" stroke="${color}" stroke-width="1.8"/>
  <rect x="206" y="54" width="72" height="44" rx="8" fill="${C.bg}" stroke="${C.border}" stroke-width="1.6"/>
  ${
      isStatic
          ? `<circle cx="242" cy="76" r="6" fill="${C.petrolLight}"/>
             <text x="242" y="118" text-anchor="middle" fill="${C.text}" font-size="12.5" font-weight="800">w środk<tspan fill="${C.petrolLight}">u</tspan></text>`
          : `<line x1="176" y1="76" x2="226" y2="76" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>
             <polygon points="224,70 236,76 224,82" fill="${C.amber}"/>
             <text x="242" y="118" text-anchor="middle" fill="${C.text}" font-size="12.5" font-weight="800"><tspan fill="${C.amber}">do</tspan> środka</text>`
  }

  <!-- Højre boks: spørgeord -->
  <rect x="328" y="38" width="114" height="92" rx="10" fill="${C.card}" stroke="${color}" stroke-width="2"/>
  <text x="385" y="68" text-anchor="middle" fill="${C.sub}" font-size="9.5" font-weight="700">SPØRGEORD</text>
  <text x="385" y="94" text-anchor="middle" fill="${color}" font-size="17" font-weight="800">${isStatic ? 'gdzie?' : 'dokąd?'}</text>
  <text x="385" y="114" text-anchor="middle" fill="${C.sub}" font-size="10">${isStatic ? 'hvor?' : 'hvorhen?'}</text>`,
                'Stedspar: na dole/na dół, w środku/do środka, gdzie/dokąd'
            );
        }

        // =====================================================================
        // 15. REFLEXIVE: own | other
        // =====================================================================
        case 'reflexive': {
            const isOwn = (modeKey || 'own') === 'own';
            const color = isOwn ? C.green : C.amber;
            return wrapSvg(
                `${headerBar(
                    isOwn ? 'REFLEKSIV · SWÓJ PEGER HJEM TIL SUBJEKTET' : 'ANDEN PERSON · JEGO / JEJ PEGER UD',
                    color,
                    isOwn ? 'sin egen' : 'en andens'
                )}
  <!-- Subjekt -->
  <rect x="20" y="64" width="96" height="58" rx="10" fill="${C.card}" stroke="${isOwn ? C.green : C.border}" stroke-width="${isOwn ? '2.2' : '1.5'}"/>
  <circle cx="68" cy="83" r="7" fill="${isOwn ? C.green : 'none'}" fill-opacity="0.25" stroke="${isOwn ? C.green : C.sub}" stroke-width="2"/>
  <text x="68" y="109" text-anchor="middle" fill="${C.text}" font-size="11.5" font-weight="800">SUBJEKT</text>

  <!-- Objekt -->
  <rect x="176" y="68" width="108" height="50" rx="10" fill="${C.card}" stroke="${color}" stroke-width="2"/>
  <text x="230" y="91" text-anchor="middle" fill="${color}" font-size="14" font-weight="800">${isOwn ? 'swój' : 'jego / jej'}</text>
  <text x="230" y="107" text-anchor="middle" fill="${C.sub}" font-size="9.5" font-weight="700">dom · czas</text>

  <!-- Anden person -->
  <rect x="344" y="64" width="96" height="58" rx="10" fill="${C.card}" stroke="${!isOwn ? C.amber : C.border}" stroke-width="${!isOwn ? '2.2' : '1.5'}" opacity="${!isOwn ? '1' : '0.35'}"/>
  <circle cx="392" cy="83" r="7" fill="${!isOwn ? C.amber : 'none'}" fill-opacity="0.25" stroke="${!isOwn ? C.amber : C.sub}" stroke-width="2"/>
  <text x="392" y="109" text-anchor="middle" fill="${C.text}" font-size="11" font-weight="800">EN ANDEN</text>

  ${
      isOwn
          ? `<path d="M 218 66 Q 146 24, 78 58" fill="none" stroke="${C.green}" stroke-width="2.8" stroke-linecap="round"/>
             <polygon points="84,61 70,62 78,51" fill="${C.green}"/>`
          : `<path d="M 284 93 L 332 93" fill="none" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>
             <polygon points="330,87 342,93 330,99" fill="${C.amber}"/>`
  }`,
                'Refleksivt pronomen swój vs. jego/jej'
            );
        }

        // =====================================================================
        // 16. PAST_SAM: point | alone
        // =====================================================================
        case 'past_sam': {
            const isPoint = (modeKey || 'point') === 'point';
            const color = isPoint ? C.amber : C.purple;
            return wrapSvg(
                `${headerBar(
                    isPoint ? 'SAM = SELVE PUNKTET · HELT TIL TOPPEN' : 'SAM = ALENE · UDEN ANDRE',
                    color,
                    isPoint ? 'før substantiv' : 'om personen'
                )}
  ${
      isPoint
          ? `
  <polygon points="40,124 146,44 252,124" fill="${C.card}" stroke="${C.border}" stroke-width="2"/>
  <polygon points="118,65 146,44 174,65" fill="${C.amber}" fill-opacity="0.22" stroke="${C.amber}" stroke-width="2"/>
  <circle cx="146" cy="44" r="6" fill="${C.amber}"/>
  <circle cx="146" cy="44" r="12" fill="none" stroke="${C.amber}" stroke-width="1.5" stroke-dasharray="3,3"/>
  <rect x="266" y="48" width="172" height="66" rx="10" fill="${C.card}" stroke="${C.amber}" stroke-width="2"/>
  <text x="352" y="75" text-anchor="middle" fill="${C.text}" font-size="14.5" font-weight="800">na <tspan fill="${C.amber}">sam</tspan> szczyt</text>
  <text x="352" y="96" text-anchor="middle" fill="${C.amber}" font-size="10.5" font-weight="700">helt op på selve toppen</text>`
          : `
  <g>
    <polygon points="58,64 136,38 214,64" fill="none" stroke="${C.purple}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="74" y="64" width="124" height="60" rx="4" fill="${C.card}" stroke="${C.purple}" stroke-width="2"/>
    <circle cx="136" cy="84" r="8" fill="${C.purple}" fill-opacity="0.25" stroke="${C.purple}" stroke-width="2"/>
    <path d="M 122 112 C 122 98, 150 98, 150 112" fill="none" stroke="${C.purple}" stroke-width="2" stroke-linecap="round"/>
  </g>
  <rect x="242" y="48" width="196" height="66" rx="10" fill="${C.card}" stroke="${C.purple}" stroke-width="2"/>
  <text x="340" y="75" text-anchor="middle" fill="${C.text}" font-size="15" font-weight="800">mieszka <tspan fill="${C.purple}">sam</tspan></text>
  <text x="340" y="96" text-anchor="middle" fill="${C.purple}" font-size="10.5" font-weight="700">bor alene (uden selskab)</text>`
  }`,
                'Ordet sam som selve punktet vs. alene'
            );
        }

        // =====================================================================
        // 17. IRREALIS: real | dream
        // =====================================================================
        case 'irrealis': {
            const isReal = (modeKey || 'real') === 'real';
            const color = isReal ? C.green : C.purple;
            return wrapSvg(
                `${headerBar(
                    isReal ? 'VIRKELIGHED · FAST JORD (JEŚLI)' : 'TÆNKT VERDEN · DRØMMESKY (GDYBY ... -ŁBY)',
                    color,
                    isReal ? 'åben betingelse' : 'irrealis / hypotese'
                )}
  ${
      isReal
          ? `
  <line x1="28" y1="108" x2="432" y2="108" stroke="${C.green}" stroke-width="3.5" stroke-linecap="round"/>
  <rect x="44" y="54" width="154" height="42" rx="9" fill="${C.card}" stroke="${C.green}" stroke-width="2"/>
  <text x="121" y="79" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800"><tspan fill="${C.green}">jeśli</tspan> ma czas</text>
  <line x1="208" y1="75" x2="252" y2="75" stroke="${C.green}" stroke-width="2.8"/>
  <polygon points="250,69 262,75 250,81" fill="${C.green}"/>
  <rect x="266" y="54" width="150" height="42" rx="9" fill="${C.card}" stroke="${C.green}" stroke-width="2"/>
  <text x="341" y="79" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800">przyjdzie</text>
  <text x="230" y="131" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Realistisk sti - det kan sagtens ske i virkeligheden</text>`
          : `
  <path d="M 88 96 C 60 96, 56 64, 84 58 C 92 38, 134 36, 150 50 C 174 34, 232 34, 256 50 C 284 36, 336 42, 344 60 C 374 62, 376 96, 344 96 Z" fill="${C.card}" stroke="${C.purple}" stroke-width="2.2" stroke-dasharray="6,4"/>
  <text x="216" y="73" text-anchor="middle" fill="${C.text}" font-size="14.5" font-weight="800"><tspan fill="${C.purple}">gdyby</tspan> miał czas, przyszedł<tspan fill="${C.purple}">by</tspan></text>
  <text x="216" y="90" text-anchor="middle" fill="${C.purple}" font-size="10" font-weight="700">hvis blot ... ville han komme</text>
  <line x1="60" y1="114" x2="400" y2="114" stroke="${C.border}" stroke-width="1.5" stroke-dasharray="3,4"/>
  <text x="230" y="133" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Svævende drømmesky - -by markerer den tænkte verden</text>`
  }`,
                'Real betingelse (jeśli) vs. irrealis (gdyby ... -łby)'
            );
        }

        // =====================================================================
        // 18. THRESHOLD: high | too_much
        // =====================================================================
        case 'threshold': {
            const isHigh = (modeKey || 'high') === 'high';
            const color = isHigh ? C.green : C.red;
            const fillW = isHigh ? 232 : 356;
            return wrapSvg(
                `${headerBar(
                    isHigh ? 'HØJ GRAD · INDEN FOR GRÆNSEN (BARDZO)' : 'OVER GRÆNSEN · FOR MEGET (ZBYT)',
                    color,
                    isHigh ? 'stadig okay' : 'grænse brudt!'
                )}
  <!-- Gauge track -->
  <rect x="34" y="62" width="392" height="30" rx="15" fill="${C.card}" stroke="${C.border}" stroke-width="1.8"/>
  <rect x="38" y="66" width="${fillW}" height="22" rx="11" fill="${color}" fill-opacity="${isHigh ? '0.82' : '0.85'}"/>

  <!-- Red limit line -->
  <line x1="302" y1="44" x2="302" y2="108" stroke="${C.red}" stroke-width="2.6" stroke-dasharray="4,3"/>
  <text x="302" y="39" text-anchor="middle" fill="${C.red}" font-size="9.5" font-weight="800">GRÆNSE</text>

  <text x="${isHigh ? 154 : 210}" y="81" text-anchor="middle" fill="${C.bg}" font-size="13" font-weight="900">${isHigh ? 'bardzo' : 'zbyt'}</text>
  <text x="230" y="128" text-anchor="middle" fill="${C.sub}" font-size="10.5" font-weight="600">${
      isHigh
          ? 'bardzo = meget (høj værdi, men stadig inden for grænsen)'
          : 'zbyt = for meget (bryder forbi den røde grænse!)'
  }</text>`,
                'Gradsmåler: bardzo (meget) vs. zbyt (for meget)'
            );
        }

        // =====================================================================
        // 19. PHASE: juz | jeszcze | dopiero
        // =====================================================================
        case 'phase': {
            const m = modeKey || 'juz';
            const cfg = {
                juz: {
                    color: C.green,
                    title: 'FASE · JUŻ (ALLEREDE KRYDSET)',
                    note: 'forbi punktet',
                    barW: 256,
                    dotX: 294,
                    label: 'już',
                    desc: 'Grænsen er allerede passeret tidligere end ventet'
                },
                jeszcze: {
                    color: C.sky,
                    title: 'FASE · JESZCZE NIE / WCIĄŻ (VENTER STADIG)',
                    note: 'før punktet',
                    barW: 112,
                    dotX: 150,
                    label: 'jeszcze nie · wciąż',
                    desc: 'Stadig på vej - grænsen er endnu ikke nået'
                },
                dopiero: {
                    color: C.amber,
                    title: 'FASE · DOPIERO (FØRST NU / LIGE BEGYNDT)',
                    note: 'sent / lige startet',
                    barW: 204,
                    dotX: 242,
                    label: 'dopiero',
                    desc: 'Først lige passeret - senere eller mindre end ventet'
                }
            };
            const cur = cfg[m] || cfg.juz;
            return wrapSvg(
                `${headerBar(cur.title, cur.color, cur.note)}
  <line x1="38" y1="82" x2="422" y2="82" stroke="${C.border}" stroke-width="6" stroke-linecap="round"/>
  <line x1="38" y1="82" x2="${38 + cur.barW}" y2="82" stroke="${cur.color}" stroke-width="6" stroke-linecap="round"/>

  <!-- Expected threshold -->
  <line x1="230" y1="48" x2="230" y2="108" stroke="${C.muted}" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="230" y="42" text-anchor="middle" fill="${C.sub}" font-size="9" font-weight="700">FORVENTET PUNKT</text>

  <!-- Active marker -->
  <circle cx="${cur.dotX}" cy="82" r="10" fill="${cur.color}" fill-opacity="0.25" stroke="${cur.color}" stroke-width="2.4"/>
  <circle cx="${cur.dotX}" cy="82" r="4" fill="${cur.color}"/>
  <rect x="${Math.max(24, Math.min(286, cur.dotX - 75))}" y="96" width="150" height="22" rx="11" fill="${C.card}" stroke="${cur.color}" stroke-width="1.6"/>
  <text x="${Math.max(99, Math.min(361, cur.dotX))}" y="110.5" text-anchor="middle" fill="${cur.color}" font-size="11.5" font-weight="800">${cur.label}</text>
  <text x="230" y="136" text-anchor="middle" fill="${C.sub}" font-size="9.5" font-weight="600">${cur.desc}</text>`,
                'Fasetidslinje for już, jeszcze og dopiero'
            );
        }

        // =====================================================================
        // 20. TEMPO: soon | instant | even
        // =====================================================================
        case 'tempo': {
            const m = modeKey || 'soon';
            if (m === 'instant') {
                return wrapSvg(
                    `${headerBar('TEMPO · NATYCHMIAST (NUL FORSINKELSE)', C.amber, 'med det samme')}
  <rect x="44" y="54" width="110" height="48" rx="10" fill="${C.card}" stroke="${C.border}" stroke-width="1.6"/>
  <text x="99" y="83" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800">NU</text>

  <polygon points="228,42 204,80 226,80 214,116 256,72 232,72" fill="${C.amber}"/>

  <rect x="306" y="54" width="110" height="48" rx="10" fill="${C.card}" stroke="${C.amber}" stroke-width="2.2"/>
  <text x="361" y="83" text-anchor="middle" fill="${C.amber}" font-size="13.5" font-weight="800">HANDLING</text>
  <text x="230" y="132" text-anchor="middle" fill="${C.sub}" font-size="10.5" font-weight="600">natychmiast = lynhurtigt, 0 sekunders pause</text>`,
                    'Tempo: natychmiast (nul forsinkelse)'
                );
            }
            if (m === 'even') {
                return wrapSvg(
                    `${headerBar('FOKUS · NAWET (SPOTLIGHT PÅ YDERPUNKTET)', C.purple, 'selv / endda')}
  <polygon points="354,34 304,112 404,112" fill="${C.purple}" fill-opacity="0.14"/>
  <circle cx="88" cy="86" r="12" fill="${C.card}" stroke="${C.border}" stroke-width="1.8"/>
  <circle cx="164" cy="86" r="12" fill="${C.card}" stroke="${C.border}" stroke-width="1.8"/>
  <circle cx="240" cy="86" r="12" fill="${C.card}" stroke="${C.border}" stroke-width="1.8"/>
  <circle cx="354" cy="86" r="16" fill="${C.purple}" fill-opacity="0.25" stroke="${C.purple}" stroke-width="2.5"/>
  <circle cx="354" cy="86" r="6" fill="${C.purple}"/>
  <text x="354" y="56" text-anchor="middle" fill="${C.purple}" font-size="13" font-weight="800">nawet</text>
  <text x="230" y="132" text-anchor="middle" fill="${C.sub}" font-size="10.5" font-weight="600">nawet = retter projektørlyset mod det mest uventede led</text>`,
                    'Fokuspartikel: nawet (selv / endda)'
                );
            }
            // default: soon
            return wrapSvg(
                `${headerBar('TEMPO · WKRÓTCE (KORT AFSTAND I TID)', C.petrolLight, 'snart')}
  <line x1="60" y1="80" x2="400" y2="80" stroke="${C.border}" stroke-width="2"/>
  <circle cx="110" cy="80" r="8" fill="${C.card}" stroke="${C.sub}" stroke-width="2"/>
  <text x="110" y="106" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="700">NU</text>

  <line x1="122" y1="80" x2="210" y2="80" stroke="${C.petrolLight}" stroke-width="3" stroke-dasharray="5,4"/>
  <polygon points="208,74 220,80 208,86" fill="${C.petrolLight}"/>
  <circle cx="232" cy="80" r="10" fill="${C.petrolLight}" fill-opacity="0.24" stroke="${C.petrolLight}" stroke-width="2.2"/>
  <circle cx="232" cy="80" r="4" fill="${C.petrolLight}"/>
  <rect x="176" y="38" width="112" height="26" rx="13" fill="${C.card}" stroke="${C.petrolLight}" stroke-width="1.8"/>
  <text x="232" y="55" text-anchor="middle" fill="${C.petrolLight}" font-size="13" font-weight="800">wkrótce</text>
  <text x="230" y="132" text-anchor="middle" fill="${C.sub}" font-size="10.5" font-weight="600">wkrótce = kun et kort hop frem på tidslinjen</text>`,
                'Tempo: wkrótce (snart)'
            );
        }

        // =====================================================================
        // 21. INFO_FLOW: neutral | focus_end
        // =====================================================================
        case 'info_flow': {
            const isNeutral = (modeKey || 'neutral') === 'neutral';
            const blocks = isNeutral
                ? [
                      { x: 20, w: 132, word: 'Smok', tag: 'NOM · kendt', color: C.petrolLight, focus: false },
                      { x: 168, w: 112, word: 'zjadł', tag: 'VERBUM', color: C.sub, focus: false },
                      { x: 296, w: 144, word: 'owcę', tag: 'AKK · NYT FOKUS', color: C.amber, focus: true }
                  ]
                : [
                      { x: 20, w: 132, word: 'Owcę', tag: 'AKK · kendt', color: C.petrolLight, focus: false },
                      { x: 168, w: 112, word: 'zjadł', tag: 'VERBUM', color: C.sub, focus: false },
                      { x: 296, w: 144, word: 'SMOK', tag: 'NOM · NYT FOKUS', color: C.amber, focus: true }
                  ];

            const blockSvg = blocks
                .map(
                    (b) => `
  <rect x="${b.x}" y="44" width="${b.w}" height="62" rx="10" fill="${b.focus ? C.card : C.cardDim}" stroke="${b.focus ? C.amber : b.color}" stroke-width="${b.focus ? '2.4' : '1.5'}"/>
  <text x="${b.x + b.w / 2}" y="61" text-anchor="middle" fill="${b.focus ? C.amber : b.color}" font-size="9" font-weight="800" letter-spacing="0.4">${b.tag}</text>
  <text x="${b.x + b.w / 2}" y="89" text-anchor="middle" fill="${C.text}" font-size="17" font-weight="800">${b.word}</text>`
                )
                .join('');

            return wrapSvg(
                `${headerBar(
                    isNeutral ? 'ORDSTILLING · KENDT (START) → NYT FOKUS (SLUT)' : 'FOKUSFLYT · KASUS HOLDER ROLLERNE FAST!',
                    C.amber,
                    isNeutral ? 'neutral rækkefølge' : 'nyt fokus sidst'
                )}
  ${blockSvg}
  <line x1="154" y1="75" x2="164" y2="75" stroke="${C.muted}" stroke-width="2"/>
  <line x1="282" y1="75" x2="292" y2="75" stroke="${C.amber}" stroke-width="2.2"/>
  <text x="230" y="130" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">${
      isNeutral
          ? 'Kendt udgangspunkt først - det nye fokus lander i slutningen'
          : 'Owcę (-ę) er stadig offeret - slutpladsen fremhæver HVEM der gjorde det'
  }</text>`,
                'Informationsflow i polsk ordstilling med kasus'
            );
        }

        // =====================================================================
        // 22. PREMISE: known | new_cause
        // =====================================================================
        case 'premise': {
            const isKnown = (modeKey || 'known') === 'known';
            const color = isKnown ? C.sky : C.amber;
            return wrapSvg(
                `${headerBar(
                    isKnown ? 'SKORO · FÆLLES KENDT FAKTUM → KONKLUSION' : 'PONIEWAŻ · RESULTAT ← NY SKJULT ÅRSAG',
                    color,
                    isKnown ? 'da vi jo ved...' : 'fordi (ny info)'
                )}
  ${
      isKnown
          ? `
  <circle cx="104" cy="82" r="34" fill="${C.card}" stroke="${C.sky}" stroke-width="2.2"/>
  <text x="104" y="79" text-anchor="middle" fill="${C.sky}" font-size="12" font-weight="800">skoro</text>
  <text x="104" y="94" text-anchor="middle" fill="${C.sub}" font-size="9" font-weight="700">kendt faktum</text>

  <line x1="146" y1="82" x2="226" y2="82" stroke="${C.sky}" stroke-width="3" stroke-linecap="round"/>
  <polygon points="224,75 238,82 224,89" fill="${C.sky}"/>

  <rect x="246" y="54" width="188" height="56" rx="10" fill="${C.card}" stroke="${C.sky}" stroke-width="1.8"/>
  <text x="340" y="78" text-anchor="middle" fill="${C.text}" font-size="13.5" font-weight="800">KONKLUSION</text>
  <text x="340" y="96" text-anchor="middle" fill="${C.sub}" font-size="10">naturlig følge</text>
  <text x="230" y="134" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Bygger på en præmis begge parter allerede kender</text>`
          : `
  <rect x="26" y="54" width="166" height="56" rx="10" fill="${C.cardDim}" stroke="${C.border}" stroke-width="1.6"/>
  <text x="109" y="78" text-anchor="middle" fill="${C.text}" font-size="13.5" font-weight="800">RESULTAT</text>
  <text x="109" y="96" text-anchor="middle" fill="${C.sub}" font-size="10">det synlige</text>

  <line x1="258" y1="82" x2="206" y2="82" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>
  <polygon points="208,75 194,82 208,89" fill="${C.amber}"/>

  <rect x="264" y="54" width="172" height="56" rx="10" fill="${C.card}" stroke="${C.amber}" stroke-width="2.2"/>
  <text x="350" y="78" text-anchor="middle" fill="${C.amber}" font-size="13.5" font-weight="800">ponieważ ...</text>
  <text x="350" y="96" text-anchor="middle" fill="${C.text}" font-size="10" font-weight="700">ny skjult årsag</text>
  <text x="230" y="134" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Afslører en ny forklaring som modtageren ikke kendte</text>`
  }`,
                'Præmis (skoro) vs. ny årsag (ponieważ)'
            );
        }

        // =====================================================================
        // 23. CONCESSION: contrast | despite
        // =====================================================================
        case 'concession': {
            const isContrast = (modeKey || 'contrast') === 'contrast';
            const color = isContrast ? C.sky : C.green;
            return wrapSvg(
                `${headerBar(
                    isContrast ? 'MODSÆTNING · ALE (TO MODSATTE RETNINGER)' : 'INDLØSNING · CHOCIAŻ / MIMO ŻE (GENNEM MUREN)',
                    color,
                    isContrast ? 'men' : 'selvom / på trods af'
                )}
  ${
      isContrast
          ? `
  <line x1="184" y1="78" x2="66" y2="78" stroke="${C.sky}" stroke-width="3.2" stroke-linecap="round"/>
  <polygon points="68,71 54,78 68,85" fill="${C.sky}"/>
  <line x1="276" y1="78" x2="394" y2="78" stroke="${C.amber}" stroke-width="3.2" stroke-linecap="round"/>
  <polygon points="392,71 406,78 392,85" fill="${C.amber}"/>
  <rect x="194" y="56" width="72" height="44" rx="10" fill="${C.card}" stroke="${C.sky}" stroke-width="2"/>
  <text x="230" y="83" text-anchor="middle" fill="${C.text}" font-size="16" font-weight="800">ale</text>
  <text x="230" y="130" text-anchor="middle" fill="${C.sub}" font-size="10.5" font-weight="600">To sider sættes direkte op mod hinanden</text>`
          : `
  <rect x="218" y="40" width="24" height="72" rx="4" fill="${C.red}" fill-opacity="0.22" stroke="${C.red}" stroke-width="2"/>
  <line x1="50" y1="76" x2="386" y2="76" stroke="${C.green}" stroke-width="3.6" stroke-linecap="round"/>
  <polygon points="384,68 402,76 384,84" fill="${C.green}"/>
  <rect x="64" y="42" width="136" height="24" rx="12" fill="${C.card}" stroke="${C.green}" stroke-width="1.6"/>
  <text x="132" y="58" text-anchor="middle" fill="${C.green}" font-size="11.5" font-weight="800">chociaż · mimo że</text>
  <text x="230" y="130" text-anchor="middle" fill="${C.sub}" font-size="10.5" font-weight="600">Forhindringen står der - men handlingen bryder igennem!</text>`
  }`,
                'Modsætning (ale) vs. indrømmelse gennem barriere (chociaż / mimo że)'
            );
        }

        // =====================================================================
        // 24. TIME_BOUND: before | while | until
        // =====================================================================
        case 'time_bound': {
            const m = modeKey || 'before';
            if (m === 'while') {
                return wrapSvg(
                    `${headerBar('TIDSGRÆNSE · DOPÓKI (PARALLELT FORLØB)', C.petrolLight, 'så længe')}
  <line x1="54" y1="64" x2="386" y2="64" stroke="${C.petrolLight}" stroke-width="4" stroke-linecap="round"/>
  <line x1="54" y1="94" x2="386" y2="94" stroke="${C.sky}" stroke-width="4" stroke-linecap="round"/>
  <rect x="172" y="68" width="116" height="22" rx="11" fill="${C.bg}" stroke="${C.petrolLight}" stroke-width="1.5"/>
  <text x="230" y="82.5" text-anchor="middle" fill="${C.petrolLight}" font-size="11.5" font-weight="800">dopóki</text>
  <text x="230" y="130" text-anchor="middle" fill="${C.sub}" font-size="10.5" font-weight="600">To tilstande løber side om side i samme tidsrum</text>`,
                    'Tidsgrænse: dopóki (så længe, parallelt forløb)'
                );
            }
            if (m === 'until') {
                return wrapSvg(
                    `${headerBar('TIDSGRÆNSE · DOPÓKI NIE (STOPPER VED MUREN)', C.amber, 'indtil')}
  <line x1="48" y1="80" x2="314" y2="80" stroke="${C.amber}" stroke-width="4.5" stroke-linecap="round"/>
  <rect x="318" y="42" width="16" height="72" rx="4" fill="${C.red}" fill-opacity="0.28" stroke="${C.red}" stroke-width="2"/>
  <rect x="108" y="46" width="144" height="24" rx="12" fill="${C.card}" stroke="${C.amber}" stroke-width="1.6"/>
  <text x="180" y="62" text-anchor="middle" fill="${C.amber}" font-size="12" font-weight="800">dopóki nie</text>
  <text x="326" y="128" text-anchor="middle" fill="${C.red}" font-size="9.5" font-weight="800">STOP</text>
  <text x="180" y="130" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Varer ved helt frem til muren stopper forløbet</text>`,
                    'Tidsgrænse: dopóki nie (indtil, stopper ved muren)'
                );
            }
            // default: before
            return wrapSvg(
                `${headerBar('TIDSGRÆNSE · ZANIM (HANDLING FØR MUREN)', C.sky, 'før / inden')}
  <rect x="52" y="62" width="170" height="34" rx="10" fill="${C.card}" stroke="${C.sky}" stroke-width="2.2"/>
  <text x="137" y="83" text-anchor="middle" fill="${C.text}" font-size="13.5" font-weight="800"><tspan fill="${C.sky}">zanim</tspan> ... (før)</text>
  <line x1="230" y1="79" x2="294" y2="79" stroke="${C.sky}" stroke-width="2" stroke-dasharray="4,3"/>
  <rect x="308" y="42" width="16" height="72" rx="4" fill="${C.border}" stroke="${C.sub}" stroke-width="1.8"/>
  <text x="316" y="128" text-anchor="middle" fill="${C.sub}" font-size="9.5" font-weight="700">GRÆNSE</text>
  <text x="168" y="130" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Handlingen når at ske inden grænsen indtræffer</text>`,
                'Tidsgrænse: zanim (før muren)'
            );
        }

        // =====================================================================
        // 25. COUNT_MASS: mass_gen | count_2_4 | count_5plus
        // =====================================================================
        case 'count_mass': {
            const m = modeKey || 'mass_gen';
            const items = [
                {
                    key: 'mass_gen',
                    x: 16,
                    color: C.sky,
                    title: 'MÆNGDE · DUŻO + GENITIV',
                    note: 'utællelig masse',
                    phrase: `dużo wod<tspan fill="${C.sky}">y</tspan>`,
                    pill: 'dużo + Genitiv',
                    sub: 'vand · stof · mængde',
                    icon: `<rect x="54" y="46" width="56" height="22" rx="6" fill="${C.sky}" fill-opacity="0.12" stroke="${C.sky}" stroke-width="1.6"/>
                           <path d="M 58 58 Q 67 52, 76 58 T 94 58 T 106 58" fill="none" stroke="${C.sky}" stroke-width="2" stroke-linecap="round"/>
                           <path d="M 60 63 Q 69 59, 78 63 T 96 63 T 104 63" fill="none" stroke="${C.sky}" stroke-width="1.4" opacity="0.6" stroke-linecap="round"/>`
                },
                {
                    key: 'count_2_4',
                    x: 164,
                    color: C.green,
                    title: 'TÆLLELIG · 2–4 (ENKELTE TING)',
                    note: 'flertal nominativ',
                    phrase: `trzy kaw<tspan fill="${C.green}">y</tspan>`,
                    pill: '2–4 · tællelig',
                    sub: '3 adskilte kopper',
                    icon: `<circle cx="206" cy="57" r="7.5" fill="${C.green}" fill-opacity="0.22" stroke="${C.green}" stroke-width="1.8"/>
                           <circle cx="230" cy="57" r="7.5" fill="${C.green}" fill-opacity="0.22" stroke="${C.green}" stroke-width="1.8"/>
                           <circle cx="254" cy="57" r="7.5" fill="${C.green}" fill-opacity="0.22" stroke="${C.green}" stroke-width="1.8"/>`
                },
                {
                    key: 'count_5plus',
                    x: 312,
                    color: C.amber,
                    title: '5+ · BLIVER TIL MASSE (GENITIV FLERTAL)',
                    note: 'fra 5 skifter kasus',
                    phrase: `pięć <tspan fill="${C.amber}">kaw</tspan>`,
                    pill: '5+ · Genitiv flertal',
                    sub: 'klynge / mængde',
                    icon: `<rect x="348" y="45" width="60" height="24" rx="12" fill="${C.amber}" fill-opacity="0.1" stroke="${C.amber}" stroke-width="1.4" stroke-dasharray="3,2"/>
                           <circle cx="364" cy="53" r="4" fill="${C.amber}"/>
                           <circle cx="375" cy="53" r="4" fill="${C.amber}" opacity="0.85"/>
                           <circle cx="386" cy="53" r="4" fill="${C.amber}"/>
                           <circle cx="369" cy="61" r="4" fill="${C.amber}" opacity="0.85"/>
                           <circle cx="381" cy="61" r="4" fill="${C.amber}"/>
                           <circle cx="392" cy="61" r="4" fill="${C.amber}" opacity="0.75"/>`
                }
            ];
            const active = items.find((it) => it.key === m) || items[0];
            const cards = items
                .map((it) => {
                    const on = it.key === active.key;
                    const cx = it.x + 66;
                    return `
  <g opacity="${on ? '1' : '0.32'}">
    <rect x="${it.x}" y="34" width="132" height="100" rx="10" fill="${on ? C.card : C.cardDim}" stroke="${on ? it.color : C.border}" stroke-width="${on ? '2.2' : '1.2'}"/>
    ${on ? `<rect x="${it.x + 14}" y="34" width="104" height="3.5" rx="1.75" fill="${it.color}"/>` : ''}
    ${it.icon}
    <text x="${cx}" y="90" text-anchor="middle" font-size="14.5" font-weight="800" fill="${C.text}">${it.phrase}</text>
    <rect x="${it.x + 12}" y="98" width="108" height="18" rx="9" fill="${on ? it.color : C.borderMuted}" fill-opacity="${on ? '0.18' : '0.6'}"/>
    <text x="${cx}" y="110.5" text-anchor="middle" font-size="9" font-weight="700" fill="${on ? it.color : C.sub}">${it.pill}</text>
    <text x="${cx}" y="128" text-anchor="middle" font-size="9" font-weight="600" fill="${C.sub}">${it.sub}</text>
  </g>`;
                })
                .join('');
            return wrapSvg(
                `${headerBar(active.title, active.color, active.note)}${cards}`,
                'Mængde og tællelighed på polsk: dużo + genitiv, 2–4 og 5+ i genitiv flertal'
            );
        }

        // =====================================================================
        // 26. PRO_DROP: hidden | contrast
        // =====================================================================
        case 'pro_drop': {
            const isHidden = (modeKey || 'hidden') === 'hidden';
            const color = isHidden ? C.petrolLight : C.amber;
            return wrapSvg(
                `${headerBar(
                    isHidden ? 'PRO-DROP · ENDELSEN BÆRER PERSONEN' : 'KONTRAST · EKSPLICIT "JA" I SPOTLIGHT',
                    color,
                    isHidden ? 'neutral tale' : 'betoning & modsætning'
                )}
  ${
      isHidden
          ? `
  <rect x="22" y="50" width="84" height="54" rx="10" fill="${C.cardDim}" stroke="${C.border}" stroke-width="1.6" stroke-dasharray="5,4"/>
  <text x="64" y="69" text-anchor="middle" fill="${C.muted}" font-size="9" font-weight="700" letter-spacing="0.5">SKJULT</text>
  <text x="64" y="90" text-anchor="middle" fill="${C.muted}" font-size="16" font-weight="800">(ja)</text>

  <path d="M 108 62 Q 168 28, 224 54" fill="none" stroke="${C.petrolLight}" stroke-width="2.2" stroke-dasharray="4,3"/>
  <polygon points="218,56 229,57 223,48" fill="${C.petrolLight}"/>

  <rect x="132" y="50" width="154" height="54" rx="10" fill="${C.card}" stroke="${C.petrolLight}" stroke-width="2.2"/>
  <text x="209" y="67" text-anchor="middle" fill="${C.petrolLight}" font-size="9" font-weight="800">ENDELSEN = JEG</text>
  <text x="209" y="91" text-anchor="middle" fill="${C.text}" font-size="18" font-weight="800">pij<tspan fill="${C.petrolLight}">ę</tspan></text>

  <rect x="302" y="50" width="134" height="54" rx="10" fill="${C.cardDim}" stroke="${C.border}" stroke-width="1.5"/>
  <text x="369" y="67" text-anchor="middle" fill="${C.sub}" font-size="9" font-weight="700">OBJEKT</text>
  <text x="369" y="91" text-anchor="middle" fill="${C.text}" font-size="17" font-weight="800">kawę</text>

  <text x="230" y="130" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Verbets endelse -ę bærer allerede personen - (ja) udelades</text>`
          : `
  <polygon points="74,30 20,114 128,114" fill="${C.amber}" fill-opacity="0.14"/>
  <rect x="24" y="50" width="100" height="54" rx="10" fill="${C.card}" stroke="${C.amber}" stroke-width="2.5"/>
  <text x="74" y="67" text-anchor="middle" fill="${C.amber}" font-size="9" font-weight="800" letter-spacing="0.5">SPOTLIGHT</text>
  <text x="74" y="92" text-anchor="middle" fill="${C.amber}" font-size="20" font-weight="900">JA</text>

  <rect x="140" y="50" width="124" height="54" rx="10" fill="${C.card}" stroke="${C.border}" stroke-width="1.6"/>
  <text x="202" y="67" text-anchor="middle" fill="${C.sub}" font-size="9" font-weight="700">VERBUM</text>
  <text x="202" y="91" text-anchor="middle" fill="${C.text}" font-size="17" font-weight="800">pij<tspan fill="${C.amber}">ę</tspan></text>

  <rect x="280" y="50" width="156" height="54" rx="10" fill="${C.cardDim}" stroke="${C.red}" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="358" y="67" text-anchor="middle" fill="${C.red}" font-size="9" font-weight="800">KONTRAST</text>
  <text x="358" y="91" text-anchor="middle" fill="${C.text}" font-size="16" font-weight="800">, <tspan fill="${C.red}">nie</tspan> ty</text>

  <text x="230" y="130" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">JA siges højt når personen fremhæves mod en anden</text>`
  }`,
                'Skjult pronomen i verbets endelse vs. eksplicit kontrast med JA'
            );
        }

        // =====================================================================
        // 27. SIE_3ROLES: self | mutual | impersonal
        // =====================================================================
        case 'sie_3roles': {
            const m = modeKey || 'self';
            const items = [
                {
                    key: 'self',
                    x: 16,
                    color: C.green,
                    title: 'SIĘ · TILBAGE TIL SIG SELV',
                    note: 'refleksiv',
                    phrase: `myję <tspan fill="${C.green}">się</tspan>`,
                    pill: 'sig selv',
                    sub: 'handling vender hjem',
                    icon: `<circle cx="72" cy="51" r="6" fill="${C.green}" fill-opacity="0.25" stroke="${C.green}" stroke-width="1.8"/>
                           <path d="M 62 67 C 62 59, 82 59, 82 67" fill="none" stroke="${C.green}" stroke-width="1.8" stroke-linecap="round"/>
                           <path d="M 85 50 C 107 43, 107 69, 88 63" fill="none" stroke="${C.green}" stroke-width="2" stroke-linecap="round"/>
                           <polygon points="90,58 82,62 89,67" fill="${C.green}"/>`
                },
                {
                    key: 'mutual',
                    x: 164,
                    color: C.sky,
                    title: 'SIĘ · HINANDEN (A ⇄ B)',
                    note: 'gensidig',
                    phrase: `spotykamy <tspan fill="${C.sky}">się</tspan>`,
                    pill: 'hinanden',
                    sub: 'to parter mødes',
                    icon: `<circle cx="196" cy="51" r="5.5" fill="${C.sky}" fill-opacity="0.22" stroke="${C.sky}" stroke-width="1.7"/>
                           <path d="M 188 67 C 188 59, 204 59, 204 67" fill="none" stroke="${C.sky}" stroke-width="1.7" stroke-linecap="round"/>
                           <circle cx="264" cy="51" r="5.5" fill="${C.sky}" fill-opacity="0.22" stroke="${C.sky}" stroke-width="1.7"/>
                           <path d="M 256 67 C 256 59, 272 59, 272 67" fill="none" stroke="${C.sky}" stroke-width="1.7" stroke-linecap="round"/>
                           <line x1="211" y1="53" x2="245" y2="53" stroke="${C.sky}" stroke-width="1.8"/>
                           <polygon points="243,49 250,53 243,57" fill="${C.sky}"/>
                           <line x1="249" y1="62" x2="215" y2="62" stroke="${C.sky}" stroke-width="1.8"/>
                           <polygon points="217,58 210,62 217,66" fill="${C.sky}"/>`
                },
                {
                    key: 'impersonal',
                    x: 312,
                    color: C.purple,
                    title: 'SIĘ · ANONYMT "MAN"',
                    note: 'upersonlig',
                    phrase: `tu <tspan fill="${C.purple}">się</tspan> mówi`,
                    pill: 'man / generelt',
                    sub: 'ingen bestemt person',
                    icon: `<circle cx="378" cy="56" r="13" fill="${C.purple}" fill-opacity="0.1" stroke="${C.purple}" stroke-width="2" stroke-dasharray="4,3"/>
                           <circle cx="378" cy="56" r="4" fill="none" stroke="${C.purple}" stroke-width="1.6"/>`
                }
            ];
            const active = items.find((it) => it.key === m) || items[0];
            const cards = items
                .map((it) => {
                    const on = it.key === active.key;
                    const cx = it.x + 66;
                    return `
  <g opacity="${on ? '1' : '0.32'}">
    <rect x="${it.x}" y="34" width="132" height="100" rx="10" fill="${on ? C.card : C.cardDim}" stroke="${on ? it.color : C.border}" stroke-width="${on ? '2.2' : '1.2'}"/>
    ${on ? `<rect x="${it.x + 14}" y="34" width="104" height="3.5" rx="1.75" fill="${it.color}"/>` : ''}
    ${it.icon}
    <text x="${cx}" y="90" text-anchor="middle" font-size="13.5" font-weight="800" fill="${C.text}">${it.phrase}</text>
    <rect x="${it.x + 16}" y="98" width="100" height="18" rx="9" fill="${on ? it.color : C.borderMuted}" fill-opacity="${on ? '0.18' : '0.6'}"/>
    <text x="${cx}" y="110.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="${on ? it.color : C.sub}">${it.pill}</text>
    <text x="${cx}" y="128" text-anchor="middle" font-size="9" font-weight="600" fill="${C.sub}">${it.sub}</text>
  </g>`;
                })
                .join('');
            return wrapSvg(
                `${headerBar(active.title, active.color, active.note)}${cards}`,
                'Tre roller for się: sig selv, hinanden og upersonligt man'
            );
        }

        // =====================================================================
        // 28. PASSIVE_STATE: state | event
        // =====================================================================
        case 'passive_state': {
            const isState = (modeKey || 'state') === 'state';
            const color = isState ? C.sky : C.amber;
            return wrapSvg(
                `${headerBar(
                    isState ? 'TILSTAND · SĄ ZAMKNIĘTE (ER LUKKEDE)' : 'HÆNDELSE · ZOSTAŁY ZAMKNIĘTE (BLEV LUKKET)',
                    color,
                    isState ? 'statisk billede' : 'selve skiftet'
                )}
  <g opacity="${isState ? '1' : '0.30'}">
    <rect x="18" y="36" width="206" height="98" rx="10" fill="${isState ? C.card : C.cardDim}" stroke="${isState ? C.sky : C.border}" stroke-width="${isState ? '2.2' : '1.2'}"/>
    <!-- Lukket dør i ro -->
    <rect x="34" y="48" width="40" height="58" rx="3" fill="${C.sky}" fill-opacity="0.16" stroke="${C.sky}" stroke-width="2"/>
    <rect x="40" y="54" width="28" height="20" rx="2" fill="none" stroke="${C.sky}" stroke-width="1.2" opacity="0.6"/>
    <circle cx="67" cy="80" r="2.6" fill="${C.sky}"/>
    <line x1="30" y1="106" x2="78" y2="106" stroke="${C.border}" stroke-width="2"/>

    <text x="148" y="66" text-anchor="middle" fill="${C.sky}" font-size="13" font-weight="800">są</text>
    <text x="148" y="84" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800">zamknięt<tspan fill="${C.sky}">e</tspan></text>
    <rect x="88" y="94" width="120" height="19" rx="9.5" fill="${C.sky}" fill-opacity="0.18"/>
    <text x="148" y="107" text-anchor="middle" fill="${C.sky}" font-size="9.5" font-weight="800">TILSTAND (być)</text>
    <text x="121" y="126" text-anchor="middle" fill="${C.sub}" font-size="9">Døren står lukket i ro</text>
  </g>

  <g opacity="${!isState ? '1' : '0.30'}">
    <rect x="236" y="36" width="206" height="98" rx="10" fill="${!isState ? C.card : C.cardDim}" stroke="${!isState ? C.amber : C.border}" stroke-width="${!isState ? '2.2' : '1.2'}"/>
    <!-- Dør der lukker med bevægelsespil -->
    <rect x="252" y="48" width="40" height="58" rx="3" fill="none" stroke="${C.border}" stroke-width="1.6" stroke-dasharray="3,2"/>
    <polygon points="252,48 282,55 282,99 252,106" fill="${C.amber}" fill-opacity="0.22" stroke="${C.amber}" stroke-width="2"/>
    <path d="M 304 60 Q 300 76, 286 78" fill="none" stroke="${C.amber}" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="289,73 280,78 289,83" fill="${C.amber}"/>
    <line x1="248" y1="106" x2="296" y2="106" stroke="${C.border}" stroke-width="2"/>

    <text x="369" y="66" text-anchor="middle" fill="${C.amber}" font-size="13" font-weight="800">zostały</text>
    <text x="369" y="84" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800">zamknięt<tspan fill="${C.amber}">e</tspan></text>
    <rect x="309" y="94" width="120" height="19" rx="9.5" fill="${C.amber}" fill-opacity="0.18"/>
    <text x="369" y="107" text-anchor="middle" fill="${C.amber}" font-size="9.5" font-weight="800">HÆNDELSE (zostać)</text>
    <text x="339" y="126" text-anchor="middle" fill="${C.sub}" font-size="9">Selve øjeblikket den blev lukket</text>
  </g>`,
                'Passiv tilstand (są zamknięte) vs. hændelse (zostały zamknięte)'
            );
        }

        // =====================================================================
        // 29. NEAR_FAR: near | far
        // =====================================================================
        case 'near_far': {
            const isNear = (modeKey || 'near') === 'near';
            const color = isNear ? C.green : C.amber;
            return wrapSvg(
                `${headerBar(
                    isNear ? 'NÆR · PEGER TÆT PÅ (TEN / TA / TO)' : 'FJERN · PEGER OVER AFSTAND (TAMTEN / TAMTA / TAMTO)',
                    color,
                    isNear ? 'lige her' : 'derovre'
                )}
  <!-- Grundlinje -->
  <line x1="28" y1="112" x2="432" y2="112" stroke="${C.border}" stroke-width="1.5"/>

  <!-- Taler (venstre) -->
  <circle cx="52" cy="66" r="8" fill="${C.card}" stroke="${color}" stroke-width="2"/>
  <path d="M 39 98 C 39 80, 65 80, 65 98" fill="${C.card}" stroke="${color}" stroke-width="2"/>
  <line x1="60" y1="84" x2="80" y2="78" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/>
  <text x="52" y="109" text-anchor="middle" fill="${C.sub}" font-size="8.5" font-weight="700">TALER</text>

  ${
      isNear
          ? `
  <!-- Kort pil til nær boks -->
  <line x1="84" y1="77" x2="118" y2="77" stroke="${C.green}" stroke-width="3" stroke-linecap="round"/>
  <polygon points="116,71 128,77 116,83" fill="${C.green}"/>

  <rect x="132" y="44" width="146" height="62" rx="10" fill="${C.card}" stroke="${C.green}" stroke-width="2.2"/>
  <text x="205" y="61" text-anchor="middle" fill="${C.green}" font-size="9.5" font-weight="800">NÆR (HER)</text>
  <text x="205" y="83" text-anchor="middle" fill="${C.text}" font-size="16" font-weight="800">ten / ta / to</text>
  <text x="205" y="99" text-anchor="middle" fill="${C.sub}" font-size="9.5">denne / dette</text>

  <g opacity="0.26">
    <rect x="306" y="50" width="130" height="52" rx="10" fill="${C.cardDim}" stroke="${C.border}" stroke-width="1.4" stroke-dasharray="4,3"/>
    <text x="371" y="80" text-anchor="middle" fill="${C.sub}" font-size="12.5" font-weight="700">tamten ...</text>
  </g>
  <text x="230" y="133" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Kort afstand - tingen er lige inden for rækkevidde</text>`
          : `
  <g opacity="0.26">
    <rect x="122" y="56" width="108" height="48" rx="10" fill="${C.cardDim}" stroke="${C.border}" stroke-width="1.4"/>
    <text x="176" y="84" text-anchor="middle" fill="${C.sub}" font-size="12.5" font-weight="700">ten / ta / to</text>
  </g>

  <!-- Lang bue over afstanden til fjern boks -->
  <path d="M 82 74 Q 186 24, 266 64" fill="none" stroke="${C.amber}" stroke-width="2.8" stroke-dasharray="6,4" stroke-linecap="round"/>
  <polygon points="260,68 274,69 266,57" fill="${C.amber}"/>

  <rect x="276" y="44" width="162" height="62" rx="10" fill="${C.card}" stroke="${C.amber}" stroke-width="2.2"/>
  <text x="357" y="61" text-anchor="middle" fill="${C.amber}" font-size="9.5" font-weight="800">FJERN (DEROVRE)</text>
  <text x="357" y="83" text-anchor="middle" fill="${C.text}" font-size="13.5" font-weight="800"><tspan fill="${C.amber}">tam</tspan>ten / <tspan fill="${C.amber}">tam</tspan>ta / <tspan fill="${C.amber}">tam</tspan>to</text>
  <text x="357" y="99" text-anchor="middle" fill="${C.sub}" font-size="9.5">den derovre</text>
  <text x="230" y="133" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Præfikset tam- ("der") forlænger pegefingeren over afstanden</text>`
  }`,
                'Påpegende pronominer: nær (ten/ta/to) vs. fjern (tamten/tamta/tamto)'
            );
        }

        // =====================================================================
        // 30. SOCIAL_PAN: ty | pan_pani
        // =====================================================================
        case 'social_pan': {
            const isTy = (modeKey || 'ty') === 'ty';
            const color = isTy ? C.green : C.purple;
            const person = (cx, cy, stroke) => `
  <circle cx="${cx}" cy="${cy - 8}" r="6.5" fill="${stroke}" fill-opacity="0.2" stroke="${stroke}" stroke-width="1.9"/>
  <path d="M ${cx - 10} ${cy + 12} C ${cx - 10} ${cy + 1}, ${cx + 10} ${cy + 1}, ${cx + 10} ${cy + 12}" fill="none" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round"/>`;

            return wrapSvg(
                `${headerBar(
                    isTy ? 'UFORMEL NÆRHED · TY (2. PERSON)' : 'HØFLIG AFSTAND · PAN / PANI (3. PERSON)',
                    color,
                    isTy ? 'venner & familie' : 'formel tiltale'
                )}
  ${
      isTy
          ? `
  <!-- Tæt fælles cirkel -->
  <rect x="28" y="42" width="154" height="72" rx="36" fill="${C.green}" fill-opacity="0.10" stroke="${C.green}" stroke-width="2"/>
  ${person(82, 77, C.green)}
  ${person(128, 77, C.green)}
  <text x="105" y="106" text-anchor="middle" fill="${C.green}" font-size="9" font-weight="800">TÆT CIRKEL</text>

  <rect x="206" y="42" width="232" height="72" rx="10" fill="${C.card}" stroke="${C.green}" stroke-width="2.2"/>
  <text x="322" y="61" text-anchor="middle" fill="${C.green}" font-size="9.5" font-weight="800" letter-spacing="0.5">TY · 2. PERSON</text>
  <text x="322" y="85" text-anchor="middle" fill="${C.text}" font-size="16.5" font-weight="800">Co pij<tspan fill="${C.green}">esz</tspan>?</text>
  <text x="322" y="103" text-anchor="middle" fill="${C.sub}" font-size="9.5">Direkte du-form uden afstand</text>
  <text x="230" y="134" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Uformel tiltale bruger 2. person ental (-sz)</text>`
          : `
  <!-- Adskilte cirkler med høflig afstand -->
  <circle cx="52" cy="76" r="24" fill="${C.card}" stroke="${C.purple}" stroke-width="1.8"/>
  ${person(52, 76, C.purple)}
  <line x1="82" y1="76" x2="144" y2="76" stroke="${C.purple}" stroke-width="1.8" stroke-dasharray="4,3"/>
  <polygon points="86,72 78,76 86,80" fill="${C.purple}"/>
  <polygon points="140,72 148,76 140,80" fill="${C.purple}"/>
  <text x="113" y="68" text-anchor="middle" fill="${C.purple}" font-size="8.5" font-weight="800">AFSTAND</text>
  <circle cx="174" cy="76" r="24" fill="${C.card}" stroke="${C.purple}" stroke-width="1.8"/>
  ${person(174, 76, C.purple)}

  <rect x="214" y="42" width="224" height="72" rx="10" fill="${C.card}" stroke="${C.purple}" stroke-width="2.2"/>
  <text x="326" y="61" text-anchor="middle" fill="${C.purple}" font-size="9.5" font-weight="800" letter-spacing="0.5">PAN / PANI · 3. PERSON</text>
  <text x="326" y="85" text-anchor="middle" fill="${C.text}" font-size="15.5" font-weight="800">Co Pani pij<tspan fill="${C.purple}">e</tspan>?</text>
  <text x="326" y="103" text-anchor="middle" fill="${C.sub}" font-size="9.5">Verbet bøjes som han/hun</text>
  <text x="230" y="134" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Høflig tiltale holder respektfuld afstand med 3. person</text>`
  }`,
                'Social tiltale: uformel ty (2. person) vs. høflig Pan/Pani (3. person)'
            );
        }

        // =====================================================================
        // 31. MODALS_PL: must_can | polite_req
        // =====================================================================
        case 'modals_pl': {
            const isDirect = (modeKey || 'must_can') === 'must_can';
            const color = isDirect ? C.amber : C.purple;
            const bars = [
                { y: 40, word: 'muszę', label: 'skal (pres)', w: 214, col: C.red },
                { y: 69, word: 'mogę', label: 'kan (evne)', w: 168, col: C.sky },
                { y: 98, word: 'chcę', label: 'vil (vilje)', w: 136, col: C.green }
            ];
            return wrapSvg(
                `${headerBar(
                    isDirect ? 'MODALVERBER · PRES, EVNE & VILJE' : 'HØFLIG BØN · BLØD KONJUNKTIV-BRO (-BY)',
                    color,
                    isDirect ? 'direkte kraft' : 'blødt & respektfuldt'
                )}
  ${
      isDirect
          ? `
  ${bars
      .map(
          (b) => `
  <text x="86" y="${b.y + 15}" text-anchor="end" fill="${C.text}" font-size="13.5" font-weight="800">${b.word}</text>
  <rect x="98" y="${b.y}" width="234" height="22" rx="11" fill="${C.card}" stroke="${C.border}" stroke-width="1.4"/>
  <rect x="101" y="${b.y + 3}" width="${b.w}" height="16" rx="8" fill="${b.col}" fill-opacity="0.82"/>
  <text x="344" y="${b.y + 14.5}" fill="${b.col}" font-size="10.5" font-weight="700">${b.label}</text>`
      )
      .join('')}
  <text x="230" y="136" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Direkte indre motorer + infinitiv: muszę / mogę / chcę</text>`
          : `
  <rect x="24" y="68" width="76" height="44" rx="10" fill="${C.card}" stroke="${C.border}" stroke-width="1.6"/>
  <text x="62" y="94" text-anchor="middle" fill="${C.text}" font-size="13" font-weight="800">JEG</text>

  <rect x="360" y="68" width="76" height="44" rx="10" fill="${C.card}" stroke="${C.purple}" stroke-width="1.8"/>
  <text x="398" y="94" text-anchor="middle" fill="${C.purple}" font-size="11.5" font-weight="800">PAN / PANI</text>

  <path d="M 102 78 Q 230 20, 354 78" fill="none" stroke="${C.purple}" stroke-width="3" stroke-dasharray="6,4" stroke-linecap="round"/>
  <polygon points="348,82 360,81 353,71" fill="${C.purple}"/>

  <rect x="128" y="48" width="204" height="32" rx="16" fill="${C.card}" stroke="${C.purple}" stroke-width="2"/>
  <text x="230" y="68.5" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800">Czy mógł<tspan fill="${C.purple}">by</tspan> Pan…?</text>

  <text x="230" y="132" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Endelsen -by bøjer kravet til en blød, høflig anmodning</text>`
  }`,
                'Polske modalverber (muszę, mogę, chcę) vs. høflig bøn (Czy mógłby Pan…?)'
            );
        }

        // =====================================================================
        // 32. NEG_REL: double_neg | ktory
        // =====================================================================
        case 'neg_rel': {
            const isNeg = (modeKey || 'double_neg') === 'double_neg';
            const color = isNeg ? C.red : C.amber;
            return wrapSvg(
                `${headerBar(
                    isNeg ? 'DOBBELT NÆGTELSE · LEDDENE FORSTÆRKER HINANDEN' : 'RELATIVBRO · KTÓRY MATCHER KØN & KASUS',
                    color,
                    isNeg ? 'nikt + nic + nie' : 'bro mellem sætninger'
                )}
  ${
      isNeg
          ? `
  <!-- Kæde af forbundne røde nægtelsespiller -->
  <line x1="134" y1="74" x2="170" y2="74" stroke="${C.red}" stroke-width="3"/>
  <circle cx="152" cy="74" r="9" fill="${C.bg}" stroke="${C.red}" stroke-width="1.8"/>
  <text x="152" y="78" text-anchor="middle" fill="${C.red}" font-size="12" font-weight="900">+</text>

  <line x1="286" y1="74" x2="322" y2="74" stroke="${C.red}" stroke-width="3"/>
  <circle cx="304" cy="74" r="9" fill="${C.bg}" stroke="${C.red}" stroke-width="1.8"/>
  <text x="304" y="78" text-anchor="middle" fill="${C.red}" font-size="12" font-weight="900">+</text>

  <rect x="22" y="50" width="114" height="48" rx="24" fill="${C.card}" stroke="${C.red}" stroke-width="2.2"/>
  <text x="79" y="73" text-anchor="middle" fill="${C.red}" font-size="16" font-weight="800">nikt</text>
  <text x="79" y="89" text-anchor="middle" fill="${C.sub}" font-size="9.5">ingen</text>

  <rect x="172" y="50" width="114" height="48" rx="24" fill="${C.card}" stroke="${C.red}" stroke-width="2.2"/>
  <text x="229" y="73" text-anchor="middle" fill="${C.red}" font-size="16" font-weight="800">nic</text>
  <text x="229" y="89" text-anchor="middle" fill="${C.sub}" font-size="9.5">intet</text>

  <rect x="322" y="50" width="116" height="48" rx="24" fill="${C.card}" stroke="${C.red}" stroke-width="2.2"/>
  <text x="380" y="73" text-anchor="middle" fill="${C.text}" font-size="15" font-weight="800"><tspan fill="${C.red}">nie</tspan> wie</text>
  <text x="380" y="89" text-anchor="middle" fill="${C.sub}" font-size="9.5">ved ikke</text>

  <path d="M 79 102 Q 230 120, 380 102" fill="none" stroke="${C.red}" stroke-width="1.8" stroke-dasharray="4,3"/>
  <text x="230" y="134" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">Nægtelser ophæver ikke hinanden - de forstærker samme nej</text>`
          : `
  <!-- Række 1: Hankøn (sky) -->
  <rect x="24" y="38" width="144" height="34" rx="8" fill="${C.card}" stroke="${C.sky}" stroke-width="2"/>
  <text x="96" y="59" text-anchor="middle" fill="${C.text}" font-size="13.5" font-weight="800">dom <tspan fill="${C.sky}" font-size="10">(hankøn)</tspan></text>

  <path d="M 172 55 Q 222 36, 268 55" fill="none" stroke="${C.sky}" stroke-width="2.5"/>
  <polygon points="264,50 274,56 263,59" fill="${C.sky}"/>

  <rect x="276" y="38" width="160" height="34" rx="8" fill="${C.card}" stroke="${C.sky}" stroke-width="2"/>
  <text x="356" y="59" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800">któr<tspan fill="${C.sky}">y</tspan> <tspan fill="${C.sub}" font-size="10">· NOM</tspan></text>

  <!-- Række 2: Hunkøn (amber) -->
  <rect x="24" y="82" width="144" height="34" rx="8" fill="${C.card}" stroke="${C.amber}" stroke-width="2"/>
  <text x="96" y="103" text-anchor="middle" fill="${C.text}" font-size="13.5" font-weight="800">kawa <tspan fill="${C.amber}" font-size="10">(hunkøn)</tspan></text>

  <path d="M 172 99 Q 222 80, 268 99" fill="none" stroke="${C.amber}" stroke-width="2.5"/>
  <polygon points="264,94 274,100 263,103" fill="${C.amber}"/>

  <rect x="276" y="82" width="160" height="34" rx="8" fill="${C.card}" stroke="${C.amber}" stroke-width="2"/>
  <text x="356" y="103" text-anchor="middle" fill="${C.text}" font-size="14" font-weight="800">któr<tspan fill="${C.amber}">ą</tspan> <tspan fill="${C.sub}" font-size="10">· AKK</tspan></text>

  <text x="230" y="135" text-anchor="middle" fill="${C.sub}" font-size="10" font-weight="600">który / którą arver substantivets køn og tager ledsætningens kasus</text>`
  }`,
                'Dobbelt nægtelse (nikt + nic + nie) vs. relativbro (który / którą)'
            );
        }

        // =====================================================================
        // FALLBACK
        // =====================================================================
        default: {
            const safeType = String(svgType || 'diagram').replace(/[<>&"]/g, '');
            return wrapSvg(
                `${headerBar('POLSK SANSNING · DIAGRAM', C.petrolLight, safeType)}
  <rect x="130" y="48" width="200" height="58" rx="10" fill="${C.card}" stroke="${C.petrolLight}" stroke-width="1.8"/>
  <circle cx="164" cy="77" r="10" fill="${C.petrolLight}" fill-opacity="0.22" stroke="${C.petrolLight}" stroke-width="2"/>
  <text x="242" y="74" text-anchor="middle" fill="${C.text}" font-size="13" font-weight="800">Visuel kontrast</text>
  <text x="242" y="92" text-anchor="middle" fill="${C.sub}" font-size="10">${safeType}</text>`,
                'Polsk grammatikdiagram'
            );
        }
    }
}

export default renderPolskSansningSvg;
