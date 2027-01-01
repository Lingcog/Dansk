/**
 * DanskSansningDiagrams.js
 *
 * Rene, tekstfattige kognitive billedskemaer (image schemas) i nordisk skiferstil
 * (inspireret af OrdSansningView.js + PolskSansningDiagrams.js) til alle 27 stationer
 * i "Grammatik og min sansning af verden".
 *
 * - Fast viewBox: 0 0 460 148
 * - Palet: skifer (#0f151d / #17202b), petrol (#2b6e78 / #7ec4ce), amber (#fbbf24),
 *   sky (#38bdf8), grøn (#4ade80), koral (#f87171), lilla (#c4b5fd)
 * - Nul emojis — kun ren geometri + 1-2 danske ankerord.
 */

const C = {
    bg: '#0f151d',
    card: '#17202b',
    cardDim: '#131b25',
    border: '#263344',
    petrol: '#2b6e78',
    petrolLight: '#7ec4ce',
    amber: '#fbbf24',
    green: '#4ade80',
    red: '#f87171',
    sky: '#38bdf8',
    purple: '#c4b5fd',
    text: '#f1f5f9',
    sub: '#94a3b8'
};

const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

function wrap(body, label = 'Kognitivt grammatikdiagram') {
    return `<svg viewBox="0 0 460 148" width="100%" height="148" role="img" aria-label="${label}" style="display:block;width:100%;height:auto;font-family:${FONT};">
  <rect x="0.5" y="0.5" width="459" height="147" rx="12" fill="${C.bg}" stroke="${C.border}" stroke-width="1"/>
  ${body}
</svg>`;
}

function twoPanels(left, right, activeKey) {
    const lOn = activeKey === left.key;
    const rOn = activeKey === right.key;
    return `
  <g opacity="${lOn ? '1' : '0.32'}">
    <rect x="16" y="16" width="206" height="116" rx="11" fill="${lOn ? C.card : C.cardDim}" stroke="${lOn ? left.color : C.border}" stroke-width="${lOn ? '2.2' : '1.2'}"/>
    ${lOn ? `<rect x="34" y="16" width="170" height="3.5" rx="1.75" fill="${left.color}"/>` : ''}
    ${left.art}
    <text x="119" y="118" text-anchor="middle" fill="${lOn ? C.text : C.sub}" font-size="13" font-weight="800">${left.label}</text>
  </g>
  <g opacity="${rOn ? '1' : '0.32'}">
    <rect x="238" y="16" width="206" height="116" rx="11" fill="${rOn ? C.card : C.cardDim}" stroke="${rOn ? right.color : C.border}" stroke-width="${rOn ? '2.2' : '1.2'}"/>
    ${rOn ? `<rect x="256" y="16" width="170" height="3.5" rx="1.75" fill="${right.color}"/>` : ''}
    ${right.art}
    <text x="341" y="118" text-anchor="middle" fill="${rOn ? C.text : C.sub}" font-size="13" font-weight="800">${right.label}</text>
  </g>`;
}

export function renderDanskSansningSvg(svgType, modeKey) {
    switch (svgType) {
        // 1.1 Stof (uden artikel) vs. Enhed (en/et)
        case 'mass_unit':
            return wrap(twoPanels(
                {
                    key: 'mass', label: 'kaffe (stof)', color: C.sky,
                    art: `<path d="M 52 56 Q 74 44 96 56 T 140 56 T 186 56" fill="none" stroke="${C.sky}" stroke-width="3" stroke-linecap="round"/>
                          <path d="M 52 72 Q 74 60 96 72 T 140 72 T 186 72" fill="none" stroke="${C.sky}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
                          <path d="M 52 88 Q 74 76 96 88 T 140 88 T 186 88" fill="none" stroke="${C.sky}" stroke-width="2" stroke-linecap="round" opacity="0.45"/>`
                },
                {
                    key: 'unit', label: 'en kop (1 ting)', color: C.amber,
                    art: `<rect x="314" y="42" width="46" height="48" rx="8" fill="rgba(251,191,36,0.14)" stroke="${C.amber}" stroke-width="2.4"/>
                          <path d="M 360 52 C 376 52 376 76 360 76" fill="none" stroke="${C.amber}" stroke-width="2.4"/>
                          <line x1="306" y1="94" x2="374" y2="94" stroke="${C.amber}" stroke-width="2" opacity="0.6"/>`
                }
            , modeKey || 'mass'), 'Stof eller tællelig ting');

        // 1.2 Meget (stof) vs. Mange (antal)
        case 'amount':
            return wrap(twoPanels(
                {
                    key: 'meget', label: 'meget (masse)', color: C.sky,
                    art: `<rect x="78" y="38" width="82" height="54" rx="8" fill="rgba(56,189,248,0.1)" stroke="${C.border}" stroke-width="1.6"/>
                          <rect x="82" y="54" width="74" height="34" rx="5" fill="rgba(56,189,248,0.38)" stroke="${C.sky}" stroke-width="2"/>
                          <path d="M 84 54 Q 102 48 119 54 T 154 54" fill="none" stroke="${C.sky}" stroke-width="2"/>`
                },
                {
                    key: 'mange', label: 'mange (antal)', color: C.amber,
                    art: `<circle cx="296" cy="54" r="10" fill="rgba(251,191,36,0.2)" stroke="${C.amber}" stroke-width="2"/>
                          <circle cx="326" cy="54" r="10" fill="rgba(251,191,36,0.2)" stroke="${C.amber}" stroke-width="2"/>
                          <circle cx="356" cy="54" r="10" fill="rgba(251,191,36,0.2)" stroke="${C.amber}" stroke-width="2"/>
                          <circle cx="386" cy="54" r="10" fill="rgba(251,191,36,0.2)" stroke="${C.amber}" stroke-width="2"/>
                          <circle cx="311" cy="80" r="10" fill="rgba(251,191,36,0.2)" stroke="${C.amber}" stroke-width="2"/>
                          <circle cx="341" cy="80" r="10" fill="rgba(251,191,36,0.2)" stroke="${C.amber}" stroke-width="2"/>
                          <circle cx="371" cy="80" r="10" fill="rgba(251,191,36,0.2)" stroke="${C.amber}" stroke-width="2"/>`
                }
            , modeKey || 'meget'), 'Meget eller mange');

        // 1.3 Nyt (en kop) vs. Kendt (koppen)
        case 'new_known':
            return wrap(twoPanels(
                {
                    key: 'new', label: 'en kop (ny)', color: C.sky,
                    art: `<circle cx="76" cy="64" r="13" fill="none" stroke="${C.sub}" stroke-width="1.6" stroke-dasharray="3 3"/>
                          <circle cx="119" cy="64" r="13" fill="rgba(56,189,248,0.18)" stroke="${C.sky}" stroke-width="2.2"/>
                          <circle cx="162" cy="64" r="13" fill="none" stroke="${C.sub}" stroke-width="1.6" stroke-dasharray="3 3"/>`
                },
                {
                    key: 'known', label: 'koppen (kendt)', color: C.amber,
                    art: `<polygon points="341,26 306,86 376,86" fill="rgba(251,191,36,0.12)"/>
                          <circle cx="341" cy="68" r="16" fill="rgba(251,191,36,0.28)" stroke="${C.amber}" stroke-width="2.5"/>
                          <circle cx="341" cy="68" r="5" fill="${C.amber}"/>`
                }
            , modeKey || 'new'), 'Nyt eller kendt');

        // 1.4 Huset vs. Det røde hus
        case 'adj_frame':
            return wrap(twoPanels(
                {
                    key: 'bare', label: 'huset', color: C.sky,
                    art: `<polygon points="119,38 86,62 152,62" fill="none" stroke="${C.sky}" stroke-width="2.2"/>
                          <rect x="94" y="62" width="50" height="32" rx="3" fill="rgba(56,189,248,0.16)" stroke="${C.sky}" stroke-width="2.2"/>`
                },
                {
                    key: 'adj', label: 'det røde hus', color: C.red,
                    art: `<rect x="266" y="42" width="44" height="44" rx="8" fill="rgba(251,191,36,0.15)" stroke="${C.amber}" stroke-width="2"/>
                          <text x="288" y="69" text-anchor="middle" fill="${C.amber}" font-size="12" font-weight="800">det</text>
                          <polygon points="366,38 334,62 398,62" fill="rgba(248,113,113,0.22)" stroke="${C.red}" stroke-width="2.2"/>
                          <rect x="342" y="62" width="48" height="32" rx="3" fill="rgba(248,113,113,0.28)" stroke="${C.red}" stroke-width="2.2"/>`
                }
            , modeKey || 'bare'), 'Huset eller det røde hus');

        // 1.5 Handling (at træne) vs. Ting (træning)
        case 'action_thing':
            return wrap(twoPanels(
                {
                    key: 'verb', label: 'at træne (handling)', color: C.green,
                    art: `<path d="M 56 66 L 166 66" stroke="${C.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="154,54 170,66 154,78" fill="none" stroke="${C.green}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="78" cy="66" r="5" fill="${C.green}"/>`
                },
                {
                    key: 'noun', label: 'en træning (ting)', color: C.amber,
                    art: `<rect x="292" y="44" width="98" height="46" rx="10" fill="rgba(251,191,36,0.16)" stroke="${C.amber}" stroke-width="2.4"/>
                          <circle cx="341" cy="67" r="10" fill="${C.amber}" opacity="0.85"/>`
                }
            , modeKey || 'verb'), 'Handling eller ting');

        // 1.6 Ét ord (sammensat) vs. To ord (beskrivelse + ting)
        case 'compound_word':
            return wrap(twoPanels(
                {
                    key: 'one', label: 'ét ord (1 ting · 1 tryk)', color: C.amber,
                    art: `<rect x="54" y="44" width="130" height="46" rx="10" fill="rgba(251,191,36,0.18)" stroke="${C.amber}" stroke-width="2.5"/>
                          <circle cx="96" cy="67" r="9" fill="${C.amber}"/>
                          <circle cx="142" cy="67" r="6" fill="${C.amber}" opacity="0.65"/>
                          <line x1="105" y1="67" x2="136" y2="67" stroke="${C.amber}" stroke-width="2.4"/>`
                },
                {
                    key: 'two', label: 'to ord (2 tryk)', color: C.sky,
                    art: `<rect x="268" y="44" width="60" height="46" rx="9" fill="rgba(56,189,248,0.16)" stroke="${C.sky}" stroke-width="2.2"/>
                          <rect x="354" y="44" width="60" height="46" rx="9" fill="rgba(56,189,248,0.16)" stroke="${C.sky}" stroke-width="2.2"/>
                          <circle cx="298" cy="67" r="7" fill="${C.sky}"/>
                          <circle cx="384" cy="67" r="7" fill="${C.sky}"/>`
                }
            , modeKey || 'one'), 'Ét eller to ord');

        // 1.7 Nogen (åben søgning) vs. Nogle (et par stykker)
        case 'nogen_nogle':
            return wrap(twoPanels(
                {
                    key: 'nogen', label: 'nogen (åben søgning)', color: C.sky,
                    art: `<circle cx="119" cy="64" r="22" fill="rgba(56,189,248,0.1)" stroke="${C.sky}" stroke-width="2.2" stroke-dasharray="5 4"/>
                          <text x="119" y="72" text-anchor="middle" fill="${C.sky}" font-size="20" font-weight="800">?</text>`
                },
                {
                    key: 'nogle', label: 'nogle (et par stykker)', color: C.green,
                    art: `<circle cx="308" cy="66" r="10" fill="rgba(74,222,128,0.28)" stroke="${C.green}" stroke-width="2.2"/>
                          <circle cx="341" cy="54" r="10" fill="rgba(74,222,128,0.28)" stroke="${C.green}" stroke-width="2.2"/>
                          <circle cx="374" cy="66" r="10" fill="rgba(74,222,128,0.28)" stroke="${C.green}" stroke-width="2.2"/>`
                }
            , modeKey || 'nogen'), 'Nogen eller nogle');

        // 2.8 Ad (gennem/langs) vs. Af (væk fra/materiale)
        case 'ad_af':
            return wrap(twoPanels(
                {
                    key: 'ad', label: 'ad (gennem / langs)', color: C.green,
                    art: `<line x1="119" y1="34" x2="119" y2="50" stroke="${C.sub}" stroke-width="3" stroke-linecap="round"/>
                          <line x1="119" y1="80" x2="119" y2="96" stroke="${C.sub}" stroke-width="3" stroke-linecap="round"/>
                          <path d="M 56 65 L 176 65" stroke="${C.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="164,54 179,65 164,76" fill="none" stroke="${C.green}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
                },
                {
                    key: 'af', label: 'af (væk fra / kilde)', color: C.amber,
                    art: `<rect x="274" y="44" width="38" height="44" rx="7" fill="rgba(251,191,36,0.22)" stroke="${C.amber}" stroke-width="2.2"/>
                          <path d="M 318 66 L 392 66" stroke="${C.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="380,55 395,66 380,77" fill="none" stroke="${C.amber}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
                }
            , modeKey || 'ad'), 'Ad eller af');

        // 3.8 Da (én gang i fortiden) vs. Når (vane / fremtid)
        case 'da_naar':
            return wrap(twoPanels(
                {
                    key: 'da', label: 'da (1 gang i fortiden)', color: C.amber,
                    art: `<line x1="48" y1="70" x2="190" y2="70" stroke="${C.border}" stroke-width="2.2"/>
                          <circle cx="96" cy="70" r="12" fill="rgba(251,191,36,0.3)" stroke="${C.amber}" stroke-width="2.5"/>
                          <line x1="154" y1="50" x2="154" y2="90" stroke="${C.sub}" stroke-width="2" stroke-dasharray="3 3"/>`
                },
                {
                    key: 'naar', label: 'når (vane / fremtid)', color: C.sky,
                    art: `<path d="M 268 70 Q 288 46 308 70 T 348 70 T 388 70 T 414 70" fill="none" stroke="${C.sky}" stroke-width="3" stroke-linecap="round"/>
                          <circle cx="288" cy="58" r="4" fill="${C.sky}"/>
                          <circle cx="328" cy="58" r="4" fill="${C.sky}"/>
                          <circle cx="368" cy="58" r="4" fill="${C.sky}"/>`
                }
            , modeKey || 'da'), 'Da eller når');

        // 2.9 Nutids-r (forankret handling -r vs. ren idé uden -r)
        case 'nutids_r':
            return wrap(twoPanels(
                {
                    key: 'nutid', label: 'kører (-r = motor tændt)', color: C.green,
                    art: `<circle cx="119" cy="64" r="20" fill="rgba(74,222,128,0.2)" stroke="${C.green}" stroke-width="2.5"/>
                          <polygon points="113,54 131,64 113,74" fill="${C.green}"/>
                          <text x="156" y="70" fill="${C.green}" font-size="18" font-weight="900">-r</text>`
                },
                {
                    key: 'inf', label: 'at / vil køre (ren idé)', color: C.sky,
                    art: `<circle cx="341" cy="64" r="20" fill="rgba(56,189,248,0.1)" stroke="${C.sky}" stroke-width="2.2" stroke-dasharray="5 4"/>
                          <circle cx="341" cy="64" r="6" fill="${C.sky}" opacity="0.75"/>`
                }
            , modeKey || 'nutid'), 'Nutids-r eller navneform');

        // 3.9 Før (rækkefølge) vs. Inden (deadline-ramme)
        case 'foer_inden':
            return wrap(twoPanels(
                {
                    key: 'foer', label: 'før (rækkefølge A → B)', color: C.sky,
                    art: `<line x1="48" y1="66" x2="190" y2="66" stroke="${C.border}" stroke-width="2.2"/>
                          <circle cx="88" cy="66" r="11" fill="rgba(56,189,248,0.3)" stroke="${C.sky}" stroke-width="2.4"/>
                          <text x="88" y="70" text-anchor="middle" fill="${C.text}" font-size="11" font-weight="800">A</text>
                          <circle cx="152" cy="66" r="11" fill="${C.card}" stroke="${C.sub}" stroke-width="2"/>
                          <text x="152" y="70" text-anchor="middle" fill="${C.sub}" font-size="11" font-weight="800">B</text>`
                },
                {
                    key: 'inden', label: 'inden (deadline-ramme)', color: C.amber,
                    art: `<rect x="272" y="42" width="114" height="48" rx="8" fill="rgba(251,191,36,0.12)" stroke="${C.amber}" stroke-width="1.8" stroke-dasharray="4 3"/>
                          <line x1="386" y1="34" x2="386" y2="96" stroke="${C.red}" stroke-width="3.2" stroke-linecap="round"/>
                          <path d="M 288 66 L 368 66" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="358,57 371,66 358,75" fill="none" stroke="${C.amber}" stroke-width="2.6" stroke-linecap="round"/>`
                }
            , modeKey || 'foer'), 'Før eller inden');

        // 2.1 Er (tilstand) vs. Bliver (skift)
        case 'state_change':
            return wrap(twoPanels(
                {
                    key: 'er', label: 'er (tilstand)', color: C.sky,
                    art: `<line x1="48" y1="68" x2="190" y2="68" stroke="${C.sky}" stroke-width="3" stroke-linecap="round"/>
                          <circle cx="119" cy="68" r="11" fill="rgba(56,189,248,0.28)" stroke="${C.sky}" stroke-width="2.4"/>`
                },
                {
                    key: 'bliver', label: 'bliver (skift)', color: C.amber,
                    art: `<circle cx="286" cy="82" r="9" fill="rgba(56,189,248,0.2)" stroke="${C.sky}" stroke-width="2"/>
                          <path d="M 300 78 Q 338 72 374 48" fill="none" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="362,46 376,47 371,60" fill="none" stroke="${C.amber}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="390" cy="44" r="11" fill="rgba(251,191,36,0.3)" stroke="${C.amber}" stroke-width="2.4"/>`
                }
            , modeKey || 'er'), 'Er eller bliver');

        // 2.2 Ligger (i ro) vs. Lægger (handling)
        case 'rest_place':
            return wrap(twoPanels(
                {
                    key: 'ligger', label: 'ligger (i ro)', color: C.sky,
                    art: `<line x1="54" y1="84" x2="184" y2="84" stroke="${C.sub}" stroke-width="2.5" stroke-linecap="round"/>
                          <rect x="88" y="66" width="62" height="14" rx="4" fill="rgba(56,189,248,0.28)" stroke="${C.sky}" stroke-width="2.2"/>`
                },
                {
                    key: 'laegger', label: 'lægger (bevægelse)', color: C.amber,
                    art: `<line x1="276" y1="84" x2="406" y2="84" stroke="${C.sub}" stroke-width="2.5" stroke-linecap="round"/>
                          <rect x="310" y="34" width="54" height="12" rx="4" fill="rgba(251,191,36,0.22)" stroke="${C.amber}" stroke-width="2" stroke-dasharray="3 2"/>
                          <path d="M 337 50 L 337 74" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="328,66 337,77 346,66" fill="none" stroke="${C.amber}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`
                }
            , modeKey || 'ligger'), 'Ligger eller lægger');

        // 2.3 Sidder og … (i gang) vs. Sætter sig (start)
        case 'ongoing_start':
            return wrap(twoPanels(
                {
                    key: 'ongoing', label: 'sidder og … (i gang)', color: C.sky,
                    art: `<path d="M 52 66 Q 70 54 88 66 T 124 66 T 160 66 T 188 66" fill="none" stroke="${C.sky}" stroke-width="3.2" stroke-linecap="round"/>
                          <circle cx="119" cy="66" r="6" fill="${C.sky}"/>`
                },
                {
                    key: 'start', label: 'sætter sig (start)', color: C.amber,
                    art: `<circle cx="294" cy="46" r="8" fill="none" stroke="${C.amber}" stroke-width="2" stroke-dasharray="3 2"/>
                          <path d="M 304 52 Q 332 54 344 76" fill="none" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="334,74 345,79 348,66" fill="none" stroke="${C.amber}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                          <line x1="330" y1="86" x2="386" y2="86" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>`
                }
            , modeKey || 'ongoing'), 'I gang eller start');

        // 2.4 Hjemme (på stedet) vs. Hjem (bevægelse)
        case 'threshold':
            return wrap(twoPanels(
                {
                    key: 'static', label: 'hjemme (-e = ro)', color: C.sky,
                    art: `<rect x="74" y="40" width="90" height="52" rx="8" fill="rgba(56,189,248,0.12)" stroke="${C.sky}" stroke-width="2.2"/>
                          <circle cx="119" cy="66" r="10" fill="${C.sky}"/>`
                },
                {
                    key: 'motion', label: 'hjem (bevægelse)', color: C.amber,
                    art: `<line x1="340" y1="36" x2="340" y2="94" stroke="${C.amber}" stroke-width="2.6" stroke-dasharray="5 4"/>
                          <path d="M 284 65 L 382 65" stroke="${C.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="370,54 385,65 370,76" fill="none" stroke="${C.amber}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
                }
            , modeKey || 'static'), 'Hjemme eller hjem');

        // 2.5 Partikelverber & tryk
        case 'particle_stress':
            return wrap(twoPanels(
                {
                    key: 'op', label: "lukke 'op / skrue 'op", color: C.green,
                    art: `<line x1="119" y1="86" x2="119" y2="44" stroke="${C.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="105,56 119,40 133,56" fill="none" stroke="${C.green}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="119" cy="40" r="14" fill="none" stroke="${C.green}" stroke-width="1.4" opacity="0.45"/>`
                },
                {
                    key: 'ned', label: "skrue 'ned / stå 'af", color: C.amber,
                    art: `<line x1="341" y1="42" x2="341" y2="84" stroke="${C.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="327,72 341,88 355,72" fill="none" stroke="${C.amber}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="341" cy="88" r="14" fill="none" stroke="${C.amber}" stroke-width="1.4" opacity="0.45"/>`
                }
            , modeKey || 'op'), 'Partikelverber og tryk');

        // 2.6 Har vs. Er i førnutid
        case 'har_er':
            return wrap(twoPanels(
                {
                    key: 'har', label: 'har (handling)', color: C.sky,
                    art: `<rect x="74" y="42" width="90" height="48" rx="10" fill="rgba(56,189,248,0.16)" stroke="${C.sky}" stroke-width="2.2"/>
                          <polyline points="104,66 115,77 137,54" fill="none" stroke="${C.sky}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
                },
                {
                    key: 'er', label: 'er (bevægelse / skift)', color: C.amber,
                    art: `<circle cx="288" cy="66" r="7" fill="none" stroke="${C.sub}" stroke-width="2"/>
                          <path d="M 298 66 L 372 66" stroke="${C.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="362,56 376,66 362,76" fill="none" stroke="${C.amber}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                          <circle cx="392" cy="66" r="10" fill="${C.amber}"/>`
                }
            , modeKey || 'har'), 'Har eller er i førnutid');

        // 2.7 Præfikser: afstand (arbejde på) vs. direkte træffer (be-)
        case 'prefix_direct':
            return wrap(twoPanels(
                {
                    key: 'prep', label: 'arbejde på (afstand)', color: C.sky,
                    art: `<line x1="56" y1="66" x2="112" y2="66" stroke="${C.sky}" stroke-width="2.6" stroke-dasharray="4 4"/>
                          <polyline points="104,58 114,66 104,74" fill="none" stroke="${C.sky}" stroke-width="2.4" stroke-linecap="round"/>
                          <rect x="132" y="48" width="44" height="36" rx="7" fill="none" stroke="${C.sky}" stroke-width="2"/>`
                },
                {
                    key: 'be', label: 'bearbejde (direkte)', color: C.amber,
                    art: `<line x1="274" y1="66" x2="342" y2="66" stroke="${C.amber}" stroke-width="3.4" stroke-linecap="round"/>
                          <polyline points="332,56 346,66 332,76" fill="none" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>
                          <rect x="348" y="46" width="48" height="40" rx="8" fill="rgba(251,191,36,0.28)" stroke="${C.amber}" stroke-width="2.4"/>`
                }
            , modeKey || 'prep'), 'Afstand eller direkte træffer');

        // 3.1 I (inden i) vs. På (oven på)
        case 'in_on':
            return wrap(twoPanels(
                {
                    key: 'i', label: 'i (inden i)', color: C.sky,
                    art: `<rect x="82" y="40" width="74" height="52" rx="9" fill="rgba(56,189,248,0.12)" stroke="${C.sky}" stroke-width="2.4"/>
                          <circle cx="119" cy="66" r="11" fill="${C.sky}"/>`
                },
                {
                    key: 'paa', label: 'på (oven på)', color: C.amber,
                    art: `<line x1="282" y1="78" x2="400" y2="78" stroke="${C.amber}" stroke-width="3.2" stroke-linecap="round"/>
                          <circle cx="341" cy="62" r="12" fill="${C.amber}"/>`
                }
            , modeKey || 'i'), 'I eller på');

        // 3.2 Fokus & kontakt (præpositionsverber)
        case 'focus_contact':
            return wrap(twoPanels(
                {
                    key: 'direct', label: 'direkte greb', color: C.sky,
                    art: `<circle cx="119" cy="66" r="24" fill="rgba(56,189,248,0.22)" stroke="${C.sky}" stroke-width="2.4"/>
                          <circle cx="119" cy="66" r="7" fill="${C.sky}"/>`
                },
                {
                    key: 'focus', label: 'rettet fokus (på / til)', color: C.amber,
                    art: `<circle cx="288" cy="66" r="8" fill="${C.amber}"/>
                          <polygon points="298,66 376,42 376,90" fill="rgba(251,191,36,0.16)"/>
                          <line x1="298" y1="66" x2="372" y2="66" stroke="${C.amber}" stroke-width="2.6" stroke-dasharray="4 3"/>
                          <circle cx="386" cy="66" r="11" fill="none" stroke="${C.amber}" stroke-width="2.4"/>`
                }
            , modeKey || 'direct'), 'Direkte greb eller rettet fokus');

        // 3.3 Denne (tæt på) vs. Den (længere væk)
        case 'near_far':
            return wrap(twoPanels(
                {
                    key: 'denne', label: 'denne (tæt på)', color: C.green,
                    art: `<circle cx="88" cy="66" r="9" fill="${C.sub}"/>
                          <line x1="100" y1="66" x2="128" y2="66" stroke="${C.green}" stroke-width="3"/>
                          <circle cx="144" cy="66" r="13" fill="rgba(74,222,128,0.28)" stroke="${C.green}" stroke-width="2.4"/>`
                },
                {
                    key: 'den', label: 'den (længere væk)', color: C.amber,
                    art: `<circle cx="272" cy="66" r="8" fill="${C.sub}"/>
                          <line x1="286" y1="66" x2="380" y2="66" stroke="${C.amber}" stroke-width="2.2" stroke-dasharray="5 4"/>
                          <circle cx="396" cy="66" r="10" fill="rgba(251,191,36,0.28)" stroke="${C.amber}" stroke-width="2.2"/>`
                }
            , modeKey || 'denne'), 'Denne eller den');

        // 3.4 Der (Pilen: konkret punkt/sted) vs. Det (Paraplyen: hele tilstanden/vejret)
        case 'der_det':
            return wrap(twoPanels(
                {
                    key: 'der', label: 'der (Pilen · punkt på sted)', color: C.sky,
                    art: `<line x1="62" y1="86" x2="176" y2="86" stroke="${C.border}" stroke-width="2.2" stroke-linecap="round"/>
                          <line x1="119" y1="32" x2="119" y2="56" stroke="${C.sky}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="110,49 119,59 128,49" fill="none" stroke="${C.sky}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                          <rect x="103" y="64" width="32" height="20" rx="5" fill="rgba(56,189,248,0.26)" stroke="${C.sky}" stroke-width="2.2"/>`
                },
                {
                    key: 'det', label: 'det (Paraplyen · tilstand)', color: C.amber,
                    art: `<path d="M 296 64 Q 341 28 386 64 Z" fill="rgba(251,191,36,0.22)" stroke="${C.amber}" stroke-width="2.4" stroke-linejoin="round"/>
                          <line x1="341" y1="38" x2="341" y2="46" stroke="${C.amber}" stroke-width="2.2" stroke-linecap="round"/>
                          <path d="M 341 64 L 341 83 Q 341 89 334 89 Q 329 89 329 84" fill="none" stroke="${C.amber}" stroke-width="2.4" stroke-linecap="round"/>`
                }
            , modeKey || 'der'), 'Der eller det');

        // 3.5 Sin (egen) vs. Hans (en andens)
        case 'sin_hans':
            return wrap(twoPanels(
                {
                    key: 'sin', label: 'sin (egen)', color: C.green,
                    art: `<circle cx="94" cy="66" r="12" fill="rgba(74,222,128,0.25)" stroke="${C.green}" stroke-width="2.4"/>
                          <path d="M 106 54 C 154 34 154 98 106 78" fill="none" stroke="${C.green}" stroke-width="2.8"/>
                          <polyline points="114,72 104,78 112,86" fill="none" stroke="${C.green}" stroke-width="2.4" stroke-linecap="round"/>`
                },
                {
                    key: 'hans', label: 'hans (en andens)', color: C.amber,
                    art: `<circle cx="288" cy="66" r="11" fill="rgba(56,189,248,0.2)" stroke="${C.sky}" stroke-width="2"/>
                          <line x1="304" y1="66" x2="372" y2="66" stroke="${C.amber}" stroke-width="2.8"/>
                          <polyline points="362,57 375,66 362,75" fill="none" stroke="${C.amber}" stroke-width="2.6" stroke-linecap="round"/>
                          <circle cx="392" cy="66" r="12" fill="rgba(251,191,36,0.28)" stroke="${C.amber}" stroke-width="2.4"/>`
                }
            , modeKey || 'sin'), 'Sin eller hans');

        // 3.5 Nutid / førnutid (bro) vs. Datid (lukket punkt)
        case 'tense_bridge':
            return wrap(twoPanels(
                {
                    key: 'bro', label: 'førnutid (bro til nu)', color: C.green,
                    art: `<line x1="48" y1="78" x2="190" y2="78" stroke="${C.border}" stroke-width="2"/>
                          <circle cx="72" cy="78" r="7" fill="${C.green}"/>
                          <path d="M 78 74 Q 124 34 166 74" fill="none" stroke="${C.green}" stroke-width="3"/>
                          <circle cx="170" cy="78" r="9" fill="${C.green}"/>`
                },
                {
                    key: 'punkt', label: 'datid (lukket punkt)', color: C.amber,
                    art: `<line x1="270" y1="78" x2="412" y2="78" stroke="${C.border}" stroke-width="2"/>
                          <circle cx="308" cy="78" r="11" fill="rgba(251,191,36,0.3)" stroke="${C.amber}" stroke-width="2.4"/>
                          <line x1="344" y1="52" x2="344" y2="92" stroke="${C.red}" stroke-width="2.4" stroke-dasharray="4 3"/>
                          <circle cx="388" cy="78" r="7" fill="none" stroke="${C.sub}" stroke-width="2"/>`
                }
            , modeKey || 'bro'), 'Førnutid eller datid');

        // 3.6 Høflige spørgsmål (nutid vs. datid)
        case 'politeness':
            return wrap(twoPanels(
                {
                    key: 'direkte', label: 'kan du … (direkte)', color: C.sky,
                    art: `<line x1="60" y1="66" x2="174" y2="66" stroke="${C.sky}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="162,55 177,66 162,77" fill="none" stroke="${C.sky}" stroke-width="3" stroke-linecap="round"/>`
                },
                {
                    key: 'hoeflig', label: 'kunne du … (blød bue)', color: C.purple,
                    art: `<path d="M 278 76 Q 341 32 400 72" fill="none" stroke="${C.purple}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="388,73 402,73 396,60" fill="none" stroke="${C.purple}" stroke-width="2.8" stroke-linecap="round"/>`
                }
            , modeKey || 'direkte'), 'Direkte eller ekstra høflig');

        // 3.7 Virkelighed (nutid) vs. Drøm / ønske (datid)
        case 'real_dream':
            return wrap(twoPanels(
                {
                    key: 'real', label: 'hvis jeg har (plan)', color: C.green,
                    art: `<line x1="54" y1="80" x2="184" y2="80" stroke="${C.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <circle cx="119" cy="64" r="12" fill="rgba(74,222,128,0.28)" stroke="${C.green}" stroke-width="2.4"/>`
                },
                {
                    key: 'dream', label: 'hvis jeg havde (drøm)', color: C.purple,
                    art: `<line x1="276" y1="88" x2="406" y2="88" stroke="${C.border}" stroke-width="2" stroke-dasharray="4 4"/>
                          <path d="M 304 64 C 304 50 322 44 334 50 C 344 40 368 44 370 58 C 382 60 382 74 368 74 L 310 74 C 298 74 296 64 304 64 Z" fill="rgba(196,181,253,0.18)" stroke="${C.purple}" stroke-width="2.2"/>`
                }
            , modeKey || 'real'), 'Virkelighed eller drøm');

        // 4.1 Synes (sansning/mening) vs. Tror (gæt)
        case 'taste_guess':
            return wrap(twoPanels(
                {
                    key: 'synes', label: 'synes (oplevet mening)', color: C.green,
                    art: `<circle cx="119" cy="64" r="18" fill="rgba(74,222,128,0.2)" stroke="${C.green}" stroke-width="2.4"/>
                          <path d="M 109 64 Q 119 75 129 64" fill="none" stroke="${C.green}" stroke-width="2.6" stroke-linecap="round"/>`
                },
                {
                    key: 'tror', label: 'tror (gæt i hovedet)', color: C.amber,
                    art: `<circle cx="341" cy="64" r="20" fill="rgba(251,191,36,0.12)" stroke="${C.amber}" stroke-width="2.2" stroke-dasharray="5 4"/>
                          <text x="341" y="72" text-anchor="middle" fill="${C.amber}" font-size="22" font-weight="800">?</text>`
                }
            , modeKey || 'synes'), 'Synes eller tror');

        // 4.2 Modalverber (skal · vil · må · kan)
        case 'modal_force': {
            const m = modeKey || 'skal';
            const cols = [
                { k: 'skal', lbl: 'skal', sub: 'pligt', x: 16, col: C.red, art: `<line x1="36" y1="64" x2="88" y2="64" stroke="${C.red}" stroke-width="3"/><polyline points="78,55 90,64 78,73" fill="none" stroke="${C.red}" stroke-width="2.6"/>` },
                { k: 'vil', lbl: 'vil', sub: 'ønske', x: 126, col: C.amber, art: `<circle cx="177" cy="64" r="12" fill="rgba(251,191,36,0.25)" stroke="${C.amber}" stroke-width="2.4"/><circle cx="177" cy="64" r="4" fill="${C.amber}"/>` },
                { k: 'maa', lbl: 'må', sub: 'lov', x: 236, col: C.green, art: `<rect x="262" y="48" width="50" height="32" rx="6" fill="none" stroke="${C.green}" stroke-width="2.2" stroke-dasharray="6 3"/><polyline points="278,64 285,71 299,57" fill="none" stroke="${C.green}" stroke-width="2.6"/>` },
                { k: 'kan', lbl: 'kan', sub: 'evne', x: 346, col: C.sky, art: `<polygon points="397,46 384,66 396,66 392,84 410,61 398,61" fill="rgba(56,189,248,0.3)" stroke="${C.sky}" stroke-width="2"/>` }
            ];
            return wrap(cols.map((c) => {
                const on = c.k === m;
                return `<g opacity="${on ? '1' : '0.32'}">
                    <rect x="${c.x}" y="16" width="98" height="116" rx="10" fill="${on ? C.card : C.cardDim}" stroke="${on ? c.col : C.border}" stroke-width="${on ? '2.2' : '1.2'}"/>
                    ${on ? `<rect x="${c.x + 12}" y="16" width="74" height="3.5" rx="1.75" fill="${c.col}"/>` : ''}
                    ${c.art}
                    <text x="${c.x + 49}" y="106" text-anchor="middle" fill="${on ? C.text : C.sub}" font-size="13" font-weight="800">${c.lbl}</text>
                    <text x="${c.x + 49}" y="122" text-anchor="middle" fill="${C.sub}" font-size="10">${c.sub}</text>
                </g>`;
            }).join(''), 'Skal, vil, må og kan');
        }

        // 4.3 Sikkerhedsskala (sikkert · formentlig · måske)
        case 'certainty_scale': {
            const m = modeKey || 'sikkert';
            const pos = m === 'sikkert' ? 88 : (m === 'formentlig' ? 230 : 372);
            const col = m === 'sikkert' ? C.green : (m === 'formentlig' ? C.amber : C.sky);
            return wrap(`
                <line x1="64" y1="68" x2="396" y2="68" stroke="${C.border}" stroke-width="6" stroke-linecap="round"/>
                <line x1="64" y1="68" x2="${pos}" y2="68" stroke="${col}" stroke-width="6" stroke-linecap="round"/>
                <circle cx="88" cy="68" r="${m === 'sikkert' ? 14 : 8}" fill="${m === 'sikkert' ? C.green : C.card}" stroke="${C.green}" stroke-width="2.4"/>
                <circle cx="230" cy="68" r="${m === 'formentlig' ? 14 : 8}" fill="${m === 'formentlig' ? C.amber : C.card}" stroke="${C.amber}" stroke-width="2.4"/>
                <circle cx="372" cy="68" r="${m === 'maaske' ? 14 : 8}" fill="${m === 'maaske' ? C.sky : C.card}" stroke="${C.sky}" stroke-width="2.4"/>
                <text x="88" y="108" text-anchor="middle" fill="${m === 'sikkert' ? C.text : C.sub}" font-size="12.5" font-weight="800">sikkert (fast)</text>
                <text x="230" y="108" text-anchor="middle" fill="${m === 'formentlig' ? C.text : C.sub}" font-size="12.5" font-weight="800">formentlig</text>
                <text x="372" y="108" text-anchor="middle" fill="${m === 'maaske' ? C.text : C.sub}" font-size="12.5" font-weight="800">måske (åben)</text>
            `, 'Sikkerhedsskala');
        }

        // 4.4 Småord (jo · nok · vel · vist)
        case 'particles': {
            const m = modeKey || 'jo';
            const cols = [
                { k: 'jo', lbl: 'jo', sub: 'ved vi', x: 16, col: C.green },
                { k: 'nok', lbl: 'nok', sub: 'ro på', x: 126, col: C.amber },
                { k: 'vel', lbl: 'vel', sub: 'enig?', x: 236, col: C.sky },
                { k: 'vist', lbl: 'vist', sub: 'usikkert', x: 346, col: C.purple }
            ];
            return wrap(cols.map((c) => {
                const on = c.k === m;
                return `<g opacity="${on ? '1' : '0.32'}">
                    <rect x="${c.x}" y="20" width="98" height="108" rx="10" fill="${on ? C.card : C.cardDim}" stroke="${on ? c.col : C.border}" stroke-width="${on ? '2.2' : '1.2'}"/>
                    ${on ? `<rect x="${c.x + 12}" y="20" width="74" height="3.5" rx="1.75" fill="${c.col}"/>` : ''}
                    <circle cx="${c.x + 49}" cy="58" r="14" fill="none" stroke="${c.col}" stroke-width="2.2"/>
                    <text x="${c.x + 49}" y="63" text-anchor="middle" fill="${c.col}" font-size="13" font-weight="800">${c.lbl}</text>
                    <text x="${c.x + 49}" y="106" text-anchor="middle" fill="${on ? C.text : C.sub}" font-size="11.5" font-weight="700">${c.sub}</text>
                </g>`;
            }).join(''), 'Småord: jo, nok, vel og vist');
        }

        // 5.1 V2 (Verbet på plads 2)
        case 'v2_anchor': {
            const inv = modeKey === 'inv';
            const s1 = inv ? 'I dag' : 'Jeg';
            const s3 = inv ? 'jeg' : 'i dag';
            return wrap(`
                <rect x="20" y="34" width="122" height="72" rx="10" fill="${C.card}" stroke="${C.petrolLight}" stroke-width="2"/>
                <text x="81" y="56" text-anchor="middle" fill="${C.petrolLight}" font-size="10" font-weight="800">PLADS 1</text>
                <text x="81" y="84" text-anchor="middle" fill="${C.text}" font-size="16" font-weight="800">${s1}</text>

                <rect x="160" y="26" width="140" height="88" rx="10" fill="rgba(248,113,113,0.14)" stroke="${C.red}" stroke-width="2.4"/>
                <text x="230" y="48" text-anchor="middle" fill="${C.red}" font-size="10" font-weight="800">PLADS 2 · ANKER</text>
                <text x="230" y="82" text-anchor="middle" fill="${C.text}" font-size="18" font-weight="900">cykler</text>

                <rect x="318" y="34" width="122" height="72" rx="10" fill="${C.card}" stroke="${inv ? C.green : C.border}" stroke-width="${inv ? '2' : '1.4'}"/>
                <text x="379" y="56" text-anchor="middle" fill="${inv ? C.green : C.sub}" font-size="10" font-weight="800">PLADS 3</text>
                <text x="379" y="84" text-anchor="middle" fill="${C.text}" font-size="16" font-weight="800">${s3}</text>
            `, 'Verbet på plads 2');
        }

        // 5.2 Derfor (fremad) vs. Fordi (bagud)
        case 'cause_effect':
            return wrap(twoPanels(
                {
                    key: 'derfor', label: 'derfor → følge', color: C.green,
                    art: `<rect x="40" y="52" width="46" height="28" rx="6" fill="rgba(56,189,248,0.18)" stroke="${C.sky}" stroke-width="1.8"/>
                          <line x1="94" y1="66" x2="144" y2="66" stroke="${C.green}" stroke-width="3"/>
                          <polyline points="134,57 146,66 134,75" fill="none" stroke="${C.green}" stroke-width="2.8"/>
                          <rect x="152" y="52" width="46" height="28" rx="6" fill="rgba(74,222,128,0.24)" stroke="${C.green}" stroke-width="2.2"/>`
                },
                {
                    key: 'fordi', label: 'fordi ← grund', color: C.amber,
                    art: `<rect x="262" y="52" width="46" height="28" rx="6" fill="rgba(251,191,36,0.24)" stroke="${C.amber}" stroke-width="2.2"/>
                          <line x1="366" y1="66" x2="316" y2="66" stroke="${C.amber}" stroke-width="3"/>
                          <polyline points="326,57 314,66 326,75" fill="none" stroke="${C.amber}" stroke-width="2.8"/>
                          <rect x="374" y="52" width="46" height="28" rx="6" fill="rgba(56,189,248,0.18)" stroke="${C.sky}" stroke-width="1.8"/>`
                }
            , modeKey || 'derfor'), 'Derfor eller fordi');

        // 5.3 Men (mur) vs. Selvom … alligevel (gennembrud)
        case 'wall_breakthrough':
            return wrap(twoPanels(
                {
                    key: 'men', label: 'men (muren)', color: C.red,
                    art: `<line x1="52" y1="66" x2="122" y2="66" stroke="${C.sky}" stroke-width="3"/>
                          <polyline points="112,58 124,66 112,74" fill="none" stroke="${C.sky}" stroke-width="2.6"/>
                          <rect x="134" y="38" width="14" height="56" rx="3" fill="${C.red}"/>`
                },
                {
                    key: 'selvom', label: 'selvom … alligevel', color: C.green,
                    art: `<rect x="334" y="48" width="12" height="44" rx="3" fill="${C.red}" opacity="0.5"/>
                          <path d="M 278 72 Q 340 24 398 70" fill="none" stroke="${C.green}" stroke-width="3.2" stroke-linecap="round"/>
                          <polyline points="386,70 400,72 395,58" fill="none" stroke="${C.green}" stroke-width="2.8" stroke-linecap="round"/>`
                }
            , modeKey || 'men'), 'Men eller selvom og alligevel');

        // 5.4 Hvis (betingelse) vs. Eller (valg)
        case 'branch_choice':
        default:
            return wrap(twoPanels(
                {
                    key: 'hvis', label: 'hvis … så …', color: C.amber,
                    art: `<polygon points="88,46 112,66 88,86 64,66" fill="rgba(251,191,36,0.2)" stroke="${C.amber}" stroke-width="2.2"/>
                          <line x1="114" y1="66" x2="172" y2="66" stroke="${C.amber}" stroke-width="3"/>
                          <polyline points="162,57 174,66 162,75" fill="none" stroke="${C.amber}" stroke-width="2.8"/>`
                },
                {
                    key: 'eller', label: 'eller (skillevej)', color: C.sky,
                    art: `<line x1="274" y1="66" x2="322" y2="66" stroke="${C.sky}" stroke-width="3"/>
                          <path d="M 322 66 L 388 44" stroke="${C.sky}" stroke-width="2.8" stroke-linecap="round"/>
                          <path d="M 322 66 L 388 88" stroke="${C.amber}" stroke-width="2.8" stroke-linecap="round"/>
                          <circle cx="394" cy="42" r="5" fill="${C.sky}"/>
                          <circle cx="394" cy="90" r="5" fill="${C.amber}"/>`
                }
            , modeKey || 'hvis'), 'Hvis eller eller');
    }
}
