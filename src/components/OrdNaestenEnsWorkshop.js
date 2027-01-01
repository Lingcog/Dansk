/**
 * OrdNaestenEnsWorkshop.js
 *
 * Trin 4 i "Ord og min sansning af verden": "Trin 4 · Næsten ens ord"
 * - 6 klassiske ordpar med kognitivt billedskema FØR forklaring (alle 4 lag):
 *   1. skifte vs. ændre (A → B vs. A → A')
 *   2. kende vs. vide (personlig kontakt vs. fakta i hovedet)
 *   3. låne vs. leje (tillid uden betaling vs. betaling for tidsrum)
 *   4. vinde vs. tjene (konkurrence/held vs. arbejde/indsats)
 *   5. finde vs. opdage (ramme et mål man ledte efter vs. uventet slør løftes)
 *   6. spørge vs. bede om (søge information vs. ønske en handling/ting)
 * - Nordisk skiferstil (#0f151d / #151a21 / #1a212b), petrol (#2b6e78 / #7ec4ce), amber (#fbbf24), nul emojis.
 */

const STORAGE_KEY = 'ord_naesten_ens_done_v1';

const SVG_CHECK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const SVG_CROSS = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
const SVG_HELP = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
const SVG_ARROW = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;

const C = {
    bg: '#0f151d',
    card: '#17202b',
    cardDim: '#131b25',
    border: '#263344',
    sky: '#38bdf8',
    amber: '#fbbf24',
    green: '#4ade80',
    red: '#f87171',
    purple: '#c4b5fd',
    text: '#f1f5f9',
    sub: '#94a3b8'
};
const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

function wrapSvg(body, label) {
    return `<svg viewBox="0 0 460 152" width="100%" height="152" role="img" aria-label="${label}" style="display:block;width:100%;height:auto;font-family:${FONT};">
  <rect x="0.5" y="0.5" width="459" height="151" rx="12" fill="${C.bg}" stroke="${C.border}" stroke-width="1"/>
  ${body}
</svg>`;
}

function twoPanels(left, right, activeKey) {
    const lOn = activeKey === left.key;
    const rOn = activeKey === right.key;
    return `
  <g opacity="${lOn ? '1' : '0.3'}">
    <rect x="16" y="16" width="206" height="120" rx="11" fill="${lOn ? C.card : C.cardDim}" stroke="${lOn ? left.color : C.border}" stroke-width="${lOn ? '2.2' : '1.2'}"/>
    ${lOn ? `<rect x="34" y="16" width="170" height="3.5" rx="1.75" fill="${left.color}"/>` : ''}
    ${left.art}
    <text x="119" y="114" text-anchor="middle" fill="${lOn ? C.text : C.sub}" font-size="13.5" font-weight="800">${left.label}</text>
    <text x="119" y="129" text-anchor="middle" fill="${C.sub}" font-size="10">${left.sub}</text>
  </g>
  <g opacity="${rOn ? '1' : '0.3'}">
    <rect x="238" y="16" width="206" height="120" rx="11" fill="${rOn ? C.card : C.cardDim}" stroke="${rOn ? right.color : C.border}" stroke-width="${rOn ? '2.2' : '1.2'}"/>
    ${rOn ? `<rect x="256" y="16" width="170" height="3.5" rx="1.75" fill="${right.color}"/>` : ''}
    ${right.art}
    <text x="341" y="114" text-anchor="middle" fill="${rOn ? C.text : C.sub}" font-size="13.5" font-weight="800">${right.label}</text>
    <text x="341" y="129" text-anchor="middle" fill="${C.sub}" font-size="10">${right.sub}</text>
  </g>`;
}

function threePanels(left, mid, right, activeKey) {
    const panels = [
        { ...left, x: 14, cx: 82 },
        { ...mid, x: 162, cx: 230 },
        { ...right, x: 310, cx: 378 }
    ];
    return panels.map((p) => {
        const on = activeKey === p.key;
        return `
  <g opacity="${on ? '1' : '0.32'}">
    <rect x="${p.x}" y="16" width="136" height="120" rx="11" fill="${on ? C.card : C.cardDim}" stroke="${on ? p.color : C.border}" stroke-width="${on ? '2.2' : '1.2'}"/>
    ${on ? `<rect x="${p.x + 14}" y="16" width="108" height="3.5" rx="1.75" fill="${p.color}"/>` : ''}
    ${p.art}
    <text x="${p.cx}" y="113" text-anchor="middle" fill="${on ? C.text : C.sub}" font-size="13" font-weight="800">${p.label}</text>
    <text x="${p.cx}" y="128" text-anchor="middle" fill="${C.sub}" font-size="9.4">${p.sub}</text>
  </g>`;
    }).join('');
}

function renderPairSvg(pairId, modeKey) {
    switch (pairId) {
        case 'skifte_aendre':
            return wrapSvg(twoPanels(
                {
                    key: 'skifte', label: 'skifte (A → B)', sub: 'ny ting på samme plads', color: C.amber,
                    art: `<rect x="86" y="54" width="66" height="42" rx="9" fill="none" stroke="${C.border}" stroke-width="2" stroke-dasharray="5 3"/>
                          <circle cx="62" cy="46" r="11" fill="rgba(56,189,248,0.22)" stroke="${C.sky}" stroke-width="2"/>
                          <text x="62" y="50" text-anchor="middle" fill="${C.sky}" font-size="11" font-weight="800">A</text>
                          <path d="M 102 68 Q 84 44 74 44" fill="none" stroke="${C.sky}" stroke-width="2" stroke-dasharray="3 3"/>
                          <circle cx="119" cy="75" r="14" fill="rgba(251,191,36,0.28)" stroke="${C.amber}" stroke-width="2.5"/>
                          <text x="119" y="80" text-anchor="middle" fill="${C.text}" font-size="13" font-weight="900">B</text>
                          <path d="M 166 44 Q 146 44 134 62" fill="none" stroke="${C.amber}" stroke-width="2.4" stroke-linecap="round"/>
                          <polyline points="131,54 133,64 142,60" fill="none" stroke="${C.amber}" stroke-width="2.2" stroke-linecap="round"/>`
                },
                {
                    key: 'aendre', label: "ændre (A → A')", sub: 'samme ting omformes', color: C.sky,
                    art: `<rect x="284" y="48" width="114" height="48" rx="10" fill="rgba(56,189,248,0.08)" stroke="${C.border}" stroke-width="1.6"/>
                          <circle cx="314" cy="72" r="12" fill="rgba(56,189,248,0.18)" stroke="${C.sky}" stroke-width="2" stroke-dasharray="3 2"/>
                          <text x="314" y="76" text-anchor="middle" fill="${C.sky}" font-size="11" font-weight="800">A</text>
                          <line x1="330" y1="72" x2="348" y2="72" stroke="${C.sky}" stroke-width="2.6"/>
                          <polyline points="342,66 350,72 342,78" fill="none" stroke="${C.sky}" stroke-width="2.4"/>
                          <ellipse cx="372" cy="72" rx="18" ry="11" fill="rgba(56,189,248,0.3)" stroke="${C.sky}" stroke-width="2.5"/>
                          <text x="372" y="76" text-anchor="middle" fill="${C.text}" font-size="12" font-weight="900">A'</text>`
                }
            , modeKey || 'skifte'), 'Skifte eller ændre');

        case 'kende_vide':
            return wrapSvg(twoPanels(
                {
                    key: 'kende', label: 'kende', sub: 'personlig kontakt / ansigt', color: C.green,
                    art: `<circle cx="94" cy="64" r="13" fill="rgba(74,222,128,0.22)" stroke="${C.green}" stroke-width="2.2"/>
                          <circle cx="144" cy="64" r="13" fill="rgba(74,222,128,0.22)" stroke="${C.green}" stroke-width="2.2"/>
                          <path d="M 107 64 L 131 64" stroke="${C.green}" stroke-width="3" stroke-linecap="round"/>
                          <circle cx="119" cy="64" r="4" fill="${C.green}"/>`
                },
                {
                    key: 'vide', label: 'vide', sub: 'fakta lagret i hovedet', color: C.sky,
                    art: `<rect x="298" y="42" width="86" height="46" rx="10" fill="rgba(56,189,248,0.14)" stroke="${C.sky}" stroke-width="2.2"/>
                          <line x1="314" y1="58" x2="368" y2="58" stroke="${C.sky}" stroke-width="2.4" stroke-linecap="round"/>
                          <line x1="314" y1="72" x2="352" y2="72" stroke="${C.sky}" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>`
                }
            , modeKey || 'kende'), 'Kende eller vide');

        case 'laane_leje':
            return wrapSvg(twoPanels(
                {
                    key: 'laane', label: 'låne', sub: 'tillid · uden betaling', color: C.green,
                    art: `<circle cx="76" cy="66" r="11" fill="rgba(74,222,128,0.2)" stroke="${C.green}" stroke-width="2"/>
                          <circle cx="162" cy="66" r="11" fill="rgba(74,222,128,0.2)" stroke="${C.green}" stroke-width="2"/>
                          <path d="M 90 56 Q 119 36 148 56" fill="none" stroke="${C.green}" stroke-width="2.6"/>
                          <polyline points="140,56 150,57 146,48" fill="none" stroke="${C.green}" stroke-width="2.2"/>
                          <path d="M 148 76 Q 119 96 90 76" fill="none" stroke="${C.green}" stroke-width="2.2" stroke-dasharray="4 3"/>`
                },
                {
                    key: 'leje', label: 'leje', sub: 'betaling for et tidsrum', color: C.amber,
                    art: `<rect x="284" y="46" width="52" height="38" rx="7" fill="rgba(251,191,36,0.16)" stroke="${C.amber}" stroke-width="2.2"/>
                          <line x1="342" y1="65" x2="362" y2="65" stroke="${C.amber}" stroke-width="2.4"/>
                          <circle cx="384" cy="65" r="16" fill="rgba(251,191,36,0.24)" stroke="${C.amber}" stroke-width="2.2"/>
                          <text x="384" y="70" text-anchor="middle" fill="${C.amber}" font-size="11" font-weight="900">kr.</text>`
                }
            , modeKey || 'laane'), 'Låne eller leje');

        case 'vinde_tjene':
            return wrapSvg(twoPanels(
                {
                    key: 'vinde', label: 'vinde', sub: 'konkurrence / held', color: C.amber,
                    art: `<polygon points="119,38 127,57 148,59 132,72 137,92 119,81 101,92 106,72 90,59 111,57" fill="rgba(251,191,36,0.26)" stroke="${C.amber}" stroke-width="2.2"/>`
                },
                {
                    key: 'tjene', label: 'tjene', sub: 'arbejde → løn', color: C.green,
                    art: `<rect x="276" y="50" width="44" height="32" rx="6" fill="rgba(56,189,248,0.16)" stroke="${C.sky}" stroke-width="2"/>
                          <line x1="326" y1="66" x2="358" y2="66" stroke="${C.green}" stroke-width="3"/>
                          <polyline points="348,57 360,66 348,75" fill="none" stroke="${C.green}" stroke-width="2.6"/>
                          <circle cx="384" cy="66" r="15" fill="rgba(74,222,128,0.24)" stroke="${C.green}" stroke-width="2.2"/>
                          <text x="384" y="71" text-anchor="middle" fill="${C.green}" font-size="11" font-weight="900">kr.</text>`
                }
            , modeKey || 'vinde'), 'Vinde eller tjene');

        case 'finde_opdage':
            return wrapSvg(twoPanels(
                {
                    key: 'finde', label: 'finde', sub: 'ramme et mål man ledte efter', color: C.sky,
                    art: `<line x1="56" y1="66" x2="124" y2="66" stroke="${C.sky}" stroke-width="2.8" stroke-dasharray="4 3"/>
                          <circle cx="144" cy="66" r="18" fill="rgba(56,189,248,0.16)" stroke="${C.sky}" stroke-width="2.2"/>
                          <circle cx="144" cy="66" r="6" fill="${C.sky}"/>`
                },
                {
                    key: 'opdage', label: 'opdage', sub: 'uventet slør løftes', color: C.purple,
                    art: `<path d="M 294 84 Q 341 36 388 84" fill="rgba(196,181,253,0.14)" stroke="${C.purple}" stroke-width="2.4"/>
                          <circle cx="341" cy="70" r="9" fill="${C.purple}"/>
                          <line x1="341" y1="36" x2="341" y2="48" stroke="${C.amber}" stroke-width="2.2" stroke-linecap="round"/>
                          <line x1="312" y1="44" x2="320" y2="52" stroke="${C.amber}" stroke-width="2.2" stroke-linecap="round"/>
                          <line x1="370" y1="44" x2="362" y2="52" stroke="${C.amber}" stroke-width="2.2" stroke-linecap="round"/>`
                }
            , modeKey || 'finde'), 'Finde eller opdage');

        case 'tror_synes_mener':
            return wrapSvg(threePanels(
                {
                    key: 'tror', label: 'tror', sub: 'gæt om fakta / fremtid', color: C.sky,
                    art: `<circle cx="82" cy="64" r="22" fill="rgba(56,189,248,0.12)" stroke="${C.sky}" stroke-width="2" stroke-dasharray="4 3"/>
                          <text x="82" y="72" text-anchor="middle" fill="${C.sky}" font-size="22" font-weight="900">?</text>`
                },
                {
                    key: 'synes', label: 'synes', sub: 'egen smag & oplevelse', color: C.red,
                    art: `<path d="M 198 51 Q 230 43 262 51" fill="none" stroke="${C.red}" stroke-width="2.4" stroke-linecap="round"/>
                          <path d="M 212 49 L 212 69 C 212 83 220 90 230 90 C 240 90 248 83 248 69 L 248 49 Z" fill="rgba(248,113,113,0.34)" stroke="${C.red}" stroke-width="2.2" stroke-linejoin="round"/>
                          <line x1="230" y1="50" x2="230" y2="75" stroke="${C.red}" stroke-width="2" stroke-linecap="round" opacity="0.9"/>`
                },
                {
                    key: 'mener', label: 'mener', sub: 'holdning & argument', color: C.purple,
                    art: `<line x1="378" y1="42" x2="378" y2="86" stroke="${C.purple}" stroke-width="2.4" stroke-linecap="round"/>
                          <line x1="348" y1="46" x2="408" y2="62" stroke="${C.purple}" stroke-width="2.4" stroke-linecap="round"/>
                          <line x1="348" y1="46" x2="348" y2="53" stroke="${C.purple}" stroke-width="1.6"/>
                          <circle cx="348" cy="59" r="6.5" fill="rgba(196,181,253,0.14)" stroke="${C.purple}" stroke-width="1.8"/>
                          <line x1="408" y1="62" x2="408" y2="66" stroke="${C.purple}" stroke-width="1.6"/>
                          <circle cx="408" cy="75" r="9.5" fill="rgba(196,181,253,0.42)" stroke="${C.purple}" stroke-width="2.2"/>
                          <line x1="364" y1="86" x2="392" y2="86" stroke="${C.purple}" stroke-width="2.4" stroke-linecap="round"/>`
                }
            , modeKey || 'tror'), 'Tror, synes eller mener');

        case 'spoerge_bede':
        default:
            return wrapSvg(twoPanels(
                {
                    key: 'spoerge', label: 'spørge', sub: 'søge information / svar', color: C.sky,
                    art: `<rect x="82" y="40" width="74" height="48" rx="12" fill="rgba(56,189,248,0.16)" stroke="${C.sky}" stroke-width="2.2"/>
                          <text x="119" y="72" text-anchor="middle" fill="${C.sky}" font-size="24" font-weight="900">?</text>`
                },
                {
                    key: 'bede', label: 'bede om', sub: 'ønske en ting eller handling', color: C.amber,
                    art: `<circle cx="304" cy="64" r="10" fill="rgba(251,191,36,0.25)" stroke="${C.amber}" stroke-width="2.2"/>
                          <path d="M 320 64 L 372 64" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>
                          <polyline points="362,55 375,64 362,73" fill="none" stroke="${C.amber}" stroke-width="2.6"/>
                          <rect x="380" y="52" width="24" height="24" rx="5" fill="rgba(251,191,36,0.28)" stroke="${C.amber}" stroke-width="2"/>`
                }
            , modeKey || 'spoerge'), 'Spørge eller bede om');
    }
}

const PAIRS = [
    {
        id: 'skifte_aendre',
        shortLabel: '1. skifte / ændre',
        title: 'Skifte (ny ting: A → B) eller ændre (samme ting: A → A’)?',
        modes: [
            { key: 'skifte', label: 'skifte (A → B)' },
            { key: 'aendre', label: "ændre (A → A')" }
        ],
        contrasts: [
            {
                noun: 'tøj',
                left: 'Jeg **skifter** tøj efter arbejde. *(trøje A af → trøje B på)*',
                right: 'Skrædderen **ændrer** mit tøj. *(samme jakke syes ind)*'
            },
            {
                noun: 'mening',
                left: 'Han **skiftede** mening fra ja til nej. *(helt nyt standpunkt)*',
                right: 'Hun **ændrede** lidt på sin mening. *(justerede den)*'
            },
            {
                noun: 'kurs',
                left: 'Skibet **skifter** kurs mod nord. *(markant ny retning)*',
                right: 'Skibet **ændrer** kurs et par grader. *(lille korrektion)*'
            }
        ],
        whyTitle: 'Lidt-testen (tommelfingerregel)',
        whyText: 'Prøv at sætte ordet **lidt** ind: Man kan godt **ændre lidt** på planen (A → A’), men man kan **ikke** *skifte lidt tøj* eller *skifte lidt job* (A → B).',
        tasks: [
            { prompt: 'Pæren i lampen er sprunget. Jeg må ___ pære.', options: ['skifte', 'ændre'], optionModes: ['skifte', 'aendre'], correct: 0, feedback: 'Rigtigt! En sprunget pære erstattes af en ny (A → B) → **skifte**.' },
            { prompt: 'Vi har ___ mødetidspunktet med 15 minutter.', options: ['skiftet', 'ændret'], optionModes: ['skifte', 'aendre'], correct: 1, feedback: 'Præcis! Samme møde, men justeret lidt (A → A’) → **ændret**.' },
            { prompt: 'Min bror vil ___ job til sommer.', options: ['skifte', 'ændre'], optionModes: ['skifte', 'aendre'], correct: 0, feedback: 'Flot! Fra job A til et helt nyt job B → **skifte** job.' },
            { prompt: 'Kan du ___ lidt på teksten, så den bliver kortere?', options: ['skifte', 'ændre'], optionModes: ['skifte', 'aendre'], correct: 1, feedback: 'Ja! «Lidt-testen» virker — samme tekst omformes → **ændre**.' },
            { prompt: 'Vi skal ___ tog i Fredericia.', options: ['skifte', 'ændre'], optionModes: ['skifte', 'aendre'], correct: 0, feedback: 'Rigtigt! Ud af tog A og ind i tog B → **skifte** tog.' }
        ]
    },
    {
        id: 'kende_vide',
        shortLabel: '2. kende / vide',
        title: 'Kende (personlig kontakt) eller vide (fakta i hovedet)?',
        modes: [
            { key: 'kende', label: 'kende (kontakt)' },
            { key: 'vide', label: 'vide (fakta)' }
        ],
        contrasts: [
            {
                noun: 'en person',
                left: 'Jeg **kender** min nabo rigtig godt. *(vi har mødt hinanden)*',
                right: 'Jeg **ved**, hvad min nabo hedder. *(et konkret faktum)*'
            },
            {
                noun: 'en by',
                left: 'Hun **kender** Aarhus fra sin studietid. *(har oplevet byen)*',
                right: 'Hun **ved**, hvor Aarhus ligger på kortet. *(ren viden)*'
            },
            {
                noun: 'vejen',
                left: 'Jeg **kender** en god genvej gennem parken. *(er fortrolig med den)*',
                right: 'Jeg **ved** ikke, hvornår bussen kommer. *(mangler information)*'
            }
        ],
        whyTitle: 'At-testen (tommelfingerregel)',
        whyText: 'Brug **vide** foran *at*, *hvad*, *hvor*, *hvornår* og *om* (fakta). Brug **kende** foran mennesker, steder og ting, du har mødt eller oplevet.',
        tasks: [
            { prompt: '___ du, hvad klokken er?', options: ['Kender', 'Ved'], optionModes: ['kende', 'vide'], correct: 1, feedback: 'Rigtigt! Foran *hvad* (fakta) bruger dansk **Ved**.' },
            { prompt: 'Jeg ___ en rigtig god café nede ved havnen.', options: ['kender', 'ved'], optionModes: ['kende', 'vide'], correct: 0, feedback: 'Præcis! Et sted du har oplevet → **kender**.' },
            { prompt: 'Hun ___ ikke, om toget er forsinket.', options: ['kender', 'ved'], optionModes: ['kende', 'vide'], correct: 1, feedback: 'Flot! Foran *om* (information) → **ved**.' },
            { prompt: '___ du min storebror Peter?', options: ['Kender', 'Ved'], optionModes: ['kende', 'vide'], correct: 0, feedback: 'Ja! Personer man har mødt → **Kender**.' },
            { prompt: 'Jeg ___ godt, at det regner i dag.', options: ['kender', 'ved'], optionModes: ['kende', 'vide'], correct: 1, feedback: 'Rigtigt! Foran *at* bruger man altid **ved**.' }
        ]
    },
    {
        id: 'laane_leje',
        shortLabel: '3. låne / leje',
        title: 'Låne (uden betaling) eller leje (mod betaling)?',
        modes: [
            { key: 'laane', label: 'låne (gratis)' },
            { key: 'leje', label: 'leje (betaling)' }
        ],
        contrasts: [
            {
                noun: 'en cykel',
                left: 'Må jeg **låne** din cykel i ti minutter? *(gratis af en ven)*',
                right: 'Vi **lejer** to cykler ved stationen. *(betaler pr. dag)*'
            },
            {
                noun: 'et hus',
                left: 'Vi **låner** min søsters sommerhus. *(gratis i familien)*',
                right: 'Vi **lejer** et sommerhus ved kysten. *(betaler husleje)*'
            },
            {
                noun: 'en bog',
                left: 'Jeg **låner** bøger på biblioteket. *(gratis udlån)*',
                right: 'De **lejer** en lille lejlighed i byen. *(fast månedlig leje)*'
            }
        ],
        whyTitle: 'Penge-testen',
        whyText: 'Betaler du for at bruge tingen i en periode? Så **lejer** du den. Får du den gratis på tillid (og giver den tilbage)? Så **låner** du den.',
        tasks: [
            { prompt: 'Undskyld, må jeg ___ din kuglepen et øjeblik?', options: ['låne', 'leje'], optionModes: ['laane', 'leje'], correct: 0, feedback: 'Rigtigt! Gratis på tillid → **låne**.' },
            { prompt: 'Vi ___ en bil i lufthavnen i fem dage for 1.500 kr.', options: ['låner', 'lejer'], optionModes: ['laane', 'leje'], correct: 1, feedback: 'Præcis! Du betaler for brugsretten → **lejer**.' },
            { prompt: 'Jeg går ned på biblioteket for at ___ en dansk bog.', options: ['låne', 'leje'], optionModes: ['laane', 'leje'], correct: 0, feedback: 'Flot! På biblioteket er det gratis → **låne**.' },
            { prompt: 'De ___ en toværelses lejlighed på Vesterbro.', options: ['låner', 'lejer'], optionModes: ['laane', 'leje'], correct: 1, feedback: 'Ja! Man betaler husleje → **lejer**.' },
            { prompt: 'Kan jeg ___ 50 kroner til i morgen?', options: ['låne', 'leje'], optionModes: ['laane', 'leje'], correct: 0, feedback: 'Rigtigt! Penge man giver tilbage uden lejeaftale → **låne**.' }
        ]
    },
    {
        id: 'vinde_tjene',
        shortLabel: '4. vinde / tjene',
        title: 'Vinde (konkurrence / held) eller tjene (arbejde → løn)?',
        modes: [
            { key: 'vinde', label: 'vinde (kamp / held)' },
            { key: 'tjene', label: 'tjene (arbejde)' }
        ],
        contrasts: [
            {
                noun: 'penge',
                left: 'Han **vandt** 500 kroner i lotto. *(held / lodtrækning)*',
                right: 'Han **tjener** 25.000 kroner om måneden. *(løn for arbejde)*'
            },
            {
                noun: 'tid',
                left: 'Vi **vandt** kampen 2–1! *(sejr i konkurrence)*',
                right: 'Hun **tjener** ekstra penge i weekenden. *(arbejdsindsats)*'
            }
        ],
        whyTitle: 'Arbejds-testen',
        whyText: 'Kommer pengene fra en **arbejdsindsats** (løn)? Brug **tjene**. Kommer de fra **konkurrence, spil eller held**? Brug **vinde**.',
        tasks: [
            { prompt: 'Hvor meget ___ du på dit nye arbejde?', options: ['vinder', 'tjener'], optionModes: ['vinde', 'tjene'], correct: 1, feedback: 'Rigtigt! Løn for arbejde → **tjener**.' },
            { prompt: 'Vores fodboldhold ___ næsten altid på hjemmebane.', options: ['vinder', 'tjener'], optionModes: ['vinde', 'tjene'], correct: 0, feedback: 'Præcis! Sejr i en kamp → **vinder**.' },
            { prompt: 'Hun ___ førstepræmien i quizzen!', options: ['vandt', 'tjente'], optionModes: ['vinde', 'tjene'], correct: 0, feedback: 'Flot! Præmie i konkurrence → **vandt**.' },
            { prompt: 'Han arbejder over for at ___ lidt ekstra til ferien.', options: ['vinde', 'tjene'], optionModes: ['vinde', 'tjene'], correct: 1, feedback: 'Ja! Indsats → løn = **tjene**.' },
            { prompt: 'Hvis jeg ___ i lotto, ville jeg rejse verden rundt.', options: ['vandt', 'tjente'], optionModes: ['vinde', 'tjene'], correct: 0, feedback: 'Rigtigt! Lotto er held/spil → **vandt**.' }
        ]
    },
    {
        id: 'finde_opdage',
        shortLabel: '5. finde / opdage',
        title: 'Finde (ramme et mål) eller opdage (uventet slør løftes)?',
        modes: [
            { key: 'finde', label: 'finde (mål)' },
            { key: 'opdage', label: 'opdage (uventet)' }
        ],
        contrasts: [
            {
                noun: 'en fejl',
                left: 'Jeg leder efter mine nøgler — nu **fandt** jeg dem! *(du ledte efter dem)*',
                right: 'Pludselig **opdagede** jeg, at jeg havde glemt min pung. *(uventet indsigt)*'
            },
            {
                noun: 'et sted',
                left: 'Vi **fandt** endelig en parkeringsplads. *(mål vi søgte)*',
                right: 'Vi **opdagede** en lille skjult café i baggården. *(overraskelse)*'
            }
        ],
        whyTitle: 'Overraskelses-testen',
        whyText: 'Brug **finde**, når du rammer noget konkret (ofte noget du ledte efter). Brug **opdage**, når en skjult sandhed eller overraskelse pludselig går op for dig.',
        tasks: [
            { prompt: 'Efter ti minutter ___ jeg endelig mine nøgler under sofaen.', options: ['fandt', 'opdagede'], optionModes: ['finde', 'opdage'], correct: 0, feedback: 'Rigtigt! Du ledte efter nøglerne og ramte målet → **fandt**.' },
            { prompt: 'Da jeg kom hjem, ___ jeg, at vinduet havde stået åbent hele dagen.', options: ['fandt', 'opdagede'], optionModes: ['finde', 'opdage'], correct: 1, feedback: 'Præcis! En uventet erkendelse → **opdagede**.' },
            { prompt: 'Kan du hjælpe mig med at ___ en god lejlighed?', options: ['finde', 'opdage'], optionModes: ['finde', 'opdage'], correct: 0, feedback: 'Flot! Et konkret mål man søger efter → **finde**.' },
            { prompt: 'Hun ___ hurtigt, at hendes nye nabo kom fra samme by.', options: ['fandt', 'opdagede'], optionModes: ['finde', 'opdage'], correct: 1, feedback: 'Ja! En overraskende oplysning → **opdagede**.' },
            { prompt: 'Hvor ___ jeg friske tomater her i supermarkedet?', options: ['finder', 'opdager'], optionModes: ['finde', 'opdage'], correct: 0, feedback: 'Rigtigt! Du leder efter varer → **finder**.' }
        ]
    },
    {
        id: 'spoerge_bede',
        shortLabel: '6. spørge / bede om',
        title: 'Spørge (søge svar) eller bede om (ønske en ting / handling)?',
        modes: [
            { key: 'spoerge', label: 'spørge (svar ?)' },
            { key: 'bede', label: 'bede om (ting / hjælp)' }
        ],
        contrasts: [
            {
                noun: 'på café',
                left: 'Jeg **spørger** tjeneren, hvad suppen koster. *(vil have et svar)*',
                right: 'Jeg **beder om** et glas vand. *(vil have en ting)*'
            },
            {
                noun: 'på arbejde',
                left: 'Hun **spørger** chefen, hvornår mødet starter. *(søger info)*',
                right: 'Hun **beder** kollegaen **om** hjælp. *(ønsker en handling)*'
            }
        ],
        whyTitle: 'Svar vs. ting-testen',
        whyText: 'Vil du have **information** (et svar)? Brug **spørge**. Vil du have en **ting eller en tjeneste**? Brug **bede (om)**.',
        tasks: [
            { prompt: 'Må jeg ___ et glas vand, tak?', options: ['spørge om', 'bede om'], optionModes: ['spoerge', 'bede'], correct: 1, feedback: 'Rigtigt! Du ønsker en ting (et glas vand) → **bede om**.' },
            { prompt: 'Jeg ___ læreren, hvornår prøven begynder.', options: ['spørger', 'beder'], optionModes: ['spoerge', 'bede'], correct: 0, feedback: 'Præcis! Du søger information (et svar) → **spørger**.' },
            { prompt: 'Han ___ sin nabo om hjælp til at bære bordet.', options: ['spurgte', 'bad'], optionModes: ['spoerge', 'bede'], correct: 1, feedback: 'Flot! Du ønsker en konkret handling/hjælp → **bad** om hjælp.' },
            { prompt: 'Hun ___ om vej til stationen.', options: ['spurgte', 'bad'], optionModes: ['spoerge', 'bede'], correct: 0, feedback: 'Ja! Du søger information om vejen → **spurgte** om vej.' },
            { prompt: 'Vi ___ tjeneren om regningen.', options: ['spørger', 'beder'], optionModes: ['spoerge', 'bede'], correct: 1, feedback: 'Rigtigt! Du ønsker at få regningen bragt → **beder** om regningen.' }
        ]
    },
    {
        id: 'tror_synes_mener',
        shortLabel: '7. tror / synes / mener',
        title: 'Tror (gæt om fakta), synes (oplevelse) eller mener (holdning)?',
        modes: [
            { key: 'tror', label: 'tror (gæt om fakta)' },
            { key: 'synes', label: 'synes (egen oplevelse)' },
            { key: 'mener', label: 'mener (holdning / bør)' }
        ],
        contrasts: [
            {
                noun: 'kaffe',
                left: 'Jeg **tror**, kaffen er meget varm – pas på. *(gæt om fakta, du kan tjekke)*',
                mid: 'Jeg **synes**, kaffen smager dejligt! *(personlig smag, mens du drikker)*',
                right: 'Jeg **mener**, alle caféer bør servere økologisk kaffe. *(holdning / princip)*'
            },
            {
                noun: 'ny kollega',
                left: 'Jeg **tror**, Peter bor i Odense. *(antagelse om fakta, ikke 100 % sikker)*',
                mid: 'Jeg **synes**, Peter virker rigtig flink. *(personligt indtryk)*',
                right: 'Jeg **mener**, vi bør give ham en god oplæring. *(fagligt/principielt forslag)*'
            },
            {
                noun: 'vinter',
                left: 'Jeg **tror**, det begynder at sne i eftermiddag. *(gæt om fremtiden/vejret)*',
                mid: 'Jeg **synes**, den danske vinter er for mørk. *(personlig oplevelse)*',
                right: 'Klimaforskere **mener**, at vintrene bliver vådere. *(faglig vurdering)*'
            }
        ],
        whyTitle: 'Gæt-, oplevelses- og debat-testen',
        whyBullets: [
            '**tror** (gæt om fakta eller fremtid): Kan i princippet tjekkes bagefter (*kommer bussen? regner det i morgen?*). Bruges også **før** du har oplevet noget: *Jeg har ikke set filmen, men jeg **tror**, den er god.*',
            '**synes** (egen smag, følelse og oplevelse): Bruges **mens eller efter** du har smagt, prøvet eller set noget (*Jeg har prøvet jakken, og jeg **synes**, den er for kort*). Brug aldrig *synes* om vejret i morgen eller om ren fakta.',
            '**mener** (holdning, princip, politik og faglig vurdering): Bruges i debat og ofte sammen med **bør / skal** (*Regeringen **mener**, vi bør...*, *Lægen **mener**, at patienten skal hvile sig*).',
            '**Bonus (ved):** Hvis du er **100 % sikker** på et faktum (*København er hovedstaden*), bruger dansk **ved** (se også *2. kende / vide*).'
        ],
        tasks: [
            {
                prompt: 'Hvad ___ du om denne kage? Den smager lidt stærkt af kanel.',
                options: ['tror', 'synes', 'mener'],
                optionModes: ['tror', 'synes', 'mener'],
                correct: 1,
                feedback: 'Rigtigt! Du smager på kagen nu — det er en personlig sanseoplevelse → **synes**.'
            },
            {
                prompt: 'Jeg ___, at bussen kører kl. 14.15, men lad os lige tjekke Rejseplanen.',
                options: ['tror', 'synes', 'mener'],
                optionModes: ['tror', 'synes', 'mener'],
                correct: 0,
                feedback: 'Præcis! Afgangstiden er et faktum, som du gætter på (ikke 100 % sikker) → **tror**.'
            },
            {
                prompt: 'Regeringen ___, at vi bør investere flere penge i den grønne omstilling.',
                options: ['tror', 'synes', 'mener'],
                optionModes: ['tror', 'synes', 'mener'],
                correct: 2,
                feedback: 'Ja! En politisk holdning om hvad samfundet *bør* gøre → **mener**.'
            },
            {
                prompt: 'Jeg har aldrig set den nye James Bond-film, men jeg ___, den er spændende.',
                options: ['tror', 'synes', 'mener'],
                optionModes: ['tror', 'synes', 'mener'],
                correct: 0,
                feedback: 'Flot! Du har **ikke** set filmen endnu, så du gætter/forventer → **tror** (før oplevelsen).'
            },
            {
                prompt: 'Nu har jeg prøvet jakken på, og jeg ___, ærmerne er lidt for korte.',
                options: ['tror', 'synes', 'mener'],
                optionModes: ['tror', 'synes', 'mener'],
                correct: 1,
                feedback: 'Rigtigt! Du har prøvet jakken på og vurderer din egen oplevelse → **synes**.'
            },
            {
                prompt: 'Lægen ___, at patienten har brug for to ugers ro og sygemelding.',
                options: ['tror', 'synes', 'mener'],
                optionModes: ['tror', 'synes', 'mener'],
                correct: 2,
                feedback: 'Præcis! En professionel og fagligt begrundet vurdering → **mener**.'
            },
            {
                prompt: 'Hvor gammel er Mette? – Jeg ___, hun fylder 35 i næste måned.',
                options: ['tror', 'synes', 'mener'],
                optionModes: ['tror', 'synes', 'mener'],
                correct: 0,
                feedback: 'Ja! Hendes alder er et faktum, som du gætter på uden at være 100 % sikker → **tror**.'
            },
            {
                prompt: 'Hvad ___ I, at vi som familie bør prioritere i vores budget?',
                options: ['tror', 'synes', 'mener'],
                optionModes: ['tror', 'synes', 'mener'],
                correct: 2,
                feedback: 'Rigtigt! Her spørger du til gennemtænkte prioriteringer og principper (*bør*) → **mener**.'
            },
            {
                prompt: 'Vi kom hjem fra Bornholm i går. Jeg ___, det var den hyggeligste ferie længe.',
                options: ['tror', 'synes', 'mener'],
                optionModes: ['tror', 'synes', 'mener'],
                correct: 1,
                feedback: 'Flot! Du har selv oplevet ferien og deler din personlige følelse → **synes**.'
            },
            {
                prompt: 'Se på de mørke skyer – jeg ___, det begynder at regne om ti minutter.',
                options: ['tror', 'synes', 'mener'],
                optionModes: ['tror', 'synes', 'mener'],
                correct: 0,
                feedback: 'Præcis! Vejret i fremtiden er et gæt om fakta, aldrig en smagsoplevelse → **tror**.'
            }
        ],
        traps: [
            {
                sentence: '»Jeg synes, det bliver solskin på lørdag.«',
                isRight: false,
                mode: 'tror',
                correction: 'Rettelse: »Jeg **tror**, det bliver solskin på lørdag.«',
                expl: 'Vejret i fremtiden er et gæt om fakta, ikke en personlig smag. Brug **tror**.'
            },
            {
                sentence: '»Jeg synes, filmen var fantastisk, da jeg så den i biografen.«',
                isRight: true,
                mode: 'synes',
                correction: 'Helt rigtigt på dansk!',
                expl: 'Du har selv oplevet filmen og deler din personlige smag → **synes** passer perfekt.'
            },
            {
                sentence: '»Jeg tror, kagen smager for sødt.« *(sagt mens du spiser den)*',
                isRight: false,
                mode: 'synes',
                correction: 'Rettelse: »Jeg **synes**, kagen smager for sødt.«',
                expl: 'Når du sidder og spiser kagen, gætter du ikke — du sanser og vurderer smagen selv → **synes**.'
            },
            {
                sentence: '»Lægen mener, at daglig motion nedsætter risikoen for sygdom.«',
                isRight: true,
                mode: 'mener',
                correction: 'Helt rigtigt på dansk!',
                expl: 'En faglig, velbegrundet vurdering fra en ekspert bruger **mener**.'
            },
            {
                sentence: '»Jeg har ikke læst bogen endnu, men jeg synes, den er spændende.«',
                isRight: false,
                mode: 'tror',
                correction: 'Rettelse: »Jeg har ikke læst bogen endnu, men jeg **tror**, den er spændende.«',
                expl: 'Før du har læst bogen, kan du kun gætte/forvente → **tror** (først *efter* læsningen bruger du *synes*).'
            },
            {
                sentence: '»Hvad mener du om Danmarks nye klimaaftale?«',
                isRight: true,
                mode: 'mener',
                correction: 'Helt rigtigt på dansk!',
                expl: 'Når vi taler om politik, debat og principper, spørger vi med **mener**.'
            }
        ]
    }
];

function getDoneSet() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return new Set(raw ? JSON.parse(raw) : []);
    } catch {
        return new Set();
    }
}

function markDone(id) {
    const s = getDoneSet();
    s.add(id);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...s])); } catch { /* ignore */ }
}

function fmtMd(str) {
    return (str || '')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function ensureStyles() {
    if (document.getElementById('ord-naesten-ens-styles')) return;
    const style = document.createElement('style');
    style.id = 'ord-naesten-ens-styles';
    style.textContent = `
        .one-wrap { display:flex; flex-direction:column; gap:1rem; }
        .one-pair-nav { display:flex; flex-wrap:wrap; gap:0.4rem; }
        .one-pair-btn {
            display:inline-flex; align-items:center; gap:0.3rem;
            background:#1a212b; color:#94a3b8; border:1px solid rgba(203,213,225,0.14);
            border-radius:999px; padding:0.38rem 0.82rem; font-size:0.82rem; font-weight:700;
            cursor:pointer; transition:all 0.15s;
        }
        .one-pair-btn:hover { color:#f8fafc; border-color:rgba(126,196,206,0.45); }
        .one-pair-btn.is-active { background:#2b6e78; border-color:#3d8b96; color:#f8fafc; }
        .one-pair-btn.is-done:not(.is-active) { border-color:rgba(74,222,128,0.45); color:#86efac; }
        .one-card {
            background:#151a21; border:1px solid rgba(203,213,225,0.13);
            border-radius:14px; padding:1.35rem 1.45rem;
        }
        .one-kicker { font-size:0.74rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#7ec4ce; margin-bottom:0.3rem; }
        .one-title { margin:0 0 0.85rem; font-size:1.28rem; font-weight:800; color:#f8fafc; line-height:1.28; }
        .one-row { display:flex; flex-wrap:wrap; gap:0.45rem; align-items:center; }
        .one-mode-btn {
            background:#1a212b; color:#cbd5e1; border:1px solid rgba(203,213,225,0.16);
            border-radius:8px; padding:0.46rem 0.92rem; font-size:0.86rem; font-weight:700;
            cursor:pointer; transition:all 0.15s;
        }
        .one-mode-btn.is-active { background:#e2e8f0; color:#0f172a; border-color:#e2e8f0; }
        .one-svg-stage { max-width:540px; margin:0.9rem auto; }
        .one-contrast-box {
            background:#0f151d; border:1px solid rgba(203,213,225,0.12);
            border-radius:11px; padding:0.95rem 1.05rem; margin-top:0.4rem;
        }
        .one-contrast-grid {
            display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0.7rem; margin-top:0.65rem;
        }
        .one-contrast-grid.is-three { grid-template-columns:repeat(3,minmax(0,1fr)); }
        @media (max-width:760px) { .one-contrast-grid, .one-contrast-grid.is-three { grid-template-columns:1fr; } }
        .one-contrast-col {
            background:#151a21; border:1px solid rgba(203,213,225,0.12);
            border-radius:9px; padding:0.75rem 0.9rem; font-size:0.92rem; color:#f1f5f9; line-height:1.5;
        }
        .one-contrast-col.is-left { border-left:3px solid #fbbf24; }
        .one-contrast-col.is-mid { border-left:3px solid #c4b5fd; }
        .one-contrast-col.is-right { border-left:3px solid #38bdf8; }
        .one-contrast-grid.is-three .one-contrast-col.is-left { border-left-color:#38bdf8; }
        .one-contrast-grid.is-three .one-contrast-col.is-mid { border-left-color:#f87171; }
        .one-contrast-grid.is-three .one-contrast-col.is-right { border-left-color:#c4b5fd; }
        .one-contrast-col strong { color:#fbbf24; }
        .one-contrast-col.is-right strong { color:#7dd3fc; }
        .one-contrast-grid.is-three .one-contrast-col.is-left strong { color:#7dd3fc; }
        .one-contrast-grid.is-three .one-contrast-col.is-mid strong { color:#f87171; }
        .one-contrast-grid.is-three .one-contrast-col.is-right strong { color:#c4b5fd; }
        .one-contrast-col em { color:#94a3b8; font-style:normal; font-size:0.84rem; display:block; margin-top:0.2rem; }
        .one-why-box {
            background:rgba(43,110,120,0.15); border-left:3px solid #3d8b96;
            border-radius:8px; padding:0.75rem 0.95rem; font-size:0.9rem; color:#cbd5e1;
            line-height:1.55; margin-top:0.65rem;
        }
        .one-why-list { margin:0; padding-left:1.15rem; display:flex; flex-direction:column; gap:0.42rem; }
        .one-why-list li strong { color:#f8fafc; }
        .one-subtab-row { display:flex; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.85rem; }
        .one-subtab-btn {
            background:#1a212b; color:#94a3b8; border:1px solid rgba(203,213,225,0.15);
            border-radius:8px; padding:0.38rem 0.82rem; font-size:0.81rem; font-weight:700; cursor:pointer;
        }
        .one-subtab-btn.is-active { background:#2b6e78; border-color:#3d8b96; color:#f8fafc; }
        .one-trap-list { display:flex; flex-direction:column; gap:0.7rem; }
        .one-trap-card {
            background:#0f151d; border:1px solid rgba(203,213,225,0.12);
            border-radius:10px; padding:0.85rem 1rem;
        }
        .one-trap-sent { font-size:0.98rem; font-weight:600; color:#f8fafc; margin-bottom:0.55rem; line-height:1.45; }
        .one-trap-sent em { color:#94a3b8; font-weight:400; font-size:0.86rem; }
        .one-trap-btn {
            display:inline-flex; align-items:center; gap:0.35rem;
            background:#1a212b; color:#e2e8f0; border:1px solid rgba(203,213,225,0.18);
            border-radius:8px; padding:0.42rem 0.82rem; font-size:0.83rem; font-weight:700; cursor:pointer;
        }
        .one-trap-btn:hover { border-color:#7ec4ce; background:#222c3a; }
        .one-trap-btn.is-ok { background:rgba(74,222,128,0.18); border-color:#4ade80; color:#dcfce7; }
        .one-trap-btn.is-bad { background:rgba(248,113,113,0.18); border-color:#f87171; color:#fee2e2; }
        .one-quiz { margin-top:1.15rem; padding-top:1.05rem; border-top:1px solid rgba(203,213,225,0.11); }
        .one-opt-btn {
            background:#1a212b; color:#f1f5f9; border:1px solid rgba(203,213,225,0.18);
            border-radius:9px; padding:0.55rem 1.05rem; font-size:0.92rem; font-weight:700;
            cursor:pointer; transition:all 0.15s;
        }
        .one-opt-btn:hover { border-color:#7ec4ce; background:#222c3a; }
        .one-opt-btn.is-correct { background:rgba(74,222,128,0.18); border-color:#4ade80; color:#dcfce7; }
        .one-opt-btn.is-wrong { background:rgba(248,113,113,0.18); border-color:#f87171; color:#fee2e2; }
        .one-fb { margin-top:0.75rem; padding:0.65rem 0.9rem; border-radius:9px; font-size:0.89rem; line-height:1.5; }
        .one-fb.ok { background:rgba(74,222,128,0.12); border-left:3px solid #4ade80; color:#dcfce7; }
        .one-fb.bad { background:rgba(248,113,113,0.12); border-left:3px solid #f87171; color:#fee2e2; }
        .one-primary-btn {
            display:inline-flex; align-items:center; gap:0.4rem;
            background:#2b6e78; color:#f8fafc; border:1px solid #3d8b96;
            border-radius:8px; padding:0.5rem 0.95rem; font-size:0.85rem; font-weight:700; cursor:pointer;
        }
        .one-primary-btn:hover { background:#35838f; }
        .one-ghost-btn {
            display:inline-flex; align-items:center; gap:0.38rem;
            background:#1a212b; color:#cbd5e1; border:1px solid rgba(203,213,225,0.16);
            border-radius:8px; padding:0.45rem 0.85rem; font-size:0.83rem; font-weight:600; cursor:pointer;
        }
        .one-ghost-btn:hover { border-color:rgba(126,196,206,0.45); color:#f8fafc; }
    `;
    document.head.appendChild(style);
}

export function renderOrdNaestenEnsWorkshop(container, initialPairId = null) {
    ensureStyles();
    const startIdx = initialPairId ? Math.max(0, PAIRS.findIndex(p => p.id === initialPairId)) : 0;
    let pairIdx = startIdx;
    let modeKey = PAIRS[pairIdx].modes[0].key;
    let contrastIdx = 0;
    let showWhy = false;
    let qIdx = 0;
    let pickedIdx = null;
    let pairDone = false;
    let practiceTab = 'quiz'; // 'quiz' | 'traps'
    let trapVotes = {};

    function selectPair(idx) {
        pairIdx = idx;
        modeKey = PAIRS[idx].modes[0].key;
        contrastIdx = 0;
        showWhy = false;
        qIdx = 0;
        pickedIdx = null;
        pairDone = false;
        practiceTab = 'quiz';
        trapVotes = {};
        render();
    }

    function render() {
        container.innerHTML = '';
        const done = getDoneSet();
        const pair = PAIRS[pairIdx];
        const curContrast = pair.contrasts[contrastIdx] || pair.contrasts[0];

        const wrap = document.createElement('div');
        wrap.className = 'one-wrap';

        // Ordpar-vælger (1–6)
        const nav = document.createElement('div');
        nav.className = 'one-pair-nav';
        PAIRS.forEach((p, idx) => {
            const isDone = done.has(p.id);
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `one-pair-btn ${idx === pairIdx ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`;
            b.innerHTML = `${isDone ? SVG_CHECK : ''}<span>${p.shortLabel}</span>`;
            b.onclick = () => selectPair(idx);
            nav.appendChild(b);
        });
        wrap.appendChild(nav);

        // Hovedkort med alle 4 lag
        const card = document.createElement('div');
        card.className = 'one-card';
        card.innerHTML = `
            <div class="one-kicker">Trin 4 · Næsten ens ord · Par ${pairIdx + 1} af ${PAIRS.length}</div>
            <h2 class="one-title">${pair.title}</h2>
        `;

        // LAG 1: Mode-knapper + interaktivt billedskema-SVG
        const modeRow = document.createElement('div');
        modeRow.className = 'one-row';
        pair.modes.forEach((m) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `one-mode-btn ${m.key === modeKey ? 'is-active' : ''}`;
            b.textContent = m.label;
            b.onclick = () => { modeKey = m.key; render(); };
            modeRow.appendChild(b);
        });
        card.appendChild(modeRow);

        const svgStage = document.createElement('div');
        svgStage.className = 'one-svg-stage';
        svgStage.innerHTML = renderPairSvg(pair.id, modeKey);
        card.appendChild(svgStage);

        // LAG 2: Samme ord — to (eller tre) billeder
        const isThreeWay = Boolean(curContrast && curContrast.mid);
        const cBox = document.createElement('div');
        cBox.className = 'one-contrast-box';
        cBox.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
                <span class="one-kicker" style="margin:0;">${isThreeWay ? 'Samme sammenhæng — tre billeder' : 'Samme sammenhæng — to billeder'}</span>
                <div class="one-row">
                    ${pair.contrasts.map((c, idx) => `
                        <button type="button" class="one-ghost-btn" data-cidx="${idx}" style="${idx === contrastIdx ? 'border-color:#7ec4ce;color:#f8fafc;background:#232d3b;' : 'padding:0.28rem 0.65rem;font-size:0.78rem;'}">${c.noun}</button>
                    `).join('')}
                </div>
            </div>
            <div class="one-contrast-grid ${isThreeWay ? 'is-three' : ''}">
                <div class="one-contrast-col is-left">${fmtMd(curContrast.left)}</div>
                ${isThreeWay ? `<div class="one-contrast-col is-mid">${fmtMd(curContrast.mid)}</div>` : ''}
                <div class="one-contrast-col is-right">${fmtMd(curContrast.right)}</div>
            </div>
        `;
        cBox.querySelectorAll('[data-cidx]').forEach((b) => {
            b.onclick = () => { contrastIdx = Number(b.dataset.cidx); render(); };
        });
        card.appendChild(cBox);

        // LAG 3: Tommelfingerregel bag ? Hvorfor?
        const whyBar = document.createElement('div');
        whyBar.style.marginTop = '0.8rem';
        const whyBtn = document.createElement('button');
        whyBtn.type = 'button';
        whyBtn.className = 'one-ghost-btn';
        whyBtn.innerHTML = `${SVG_HELP}<span>${showWhy ? 'Skjul tommelfingerregel' : `Hvorfor? (${pair.whyTitle})`}</span>`;
        whyBtn.onclick = () => { showWhy = !showWhy; render(); };
        whyBar.appendChild(whyBtn);
        card.appendChild(whyBar);

        if (showWhy) {
            const wBox = document.createElement('div');
            wBox.className = 'one-why-box';
            if (Array.isArray(pair.whyBullets) && pair.whyBullets.length) {
                wBox.innerHTML = `<ul class="one-why-list">${pair.whyBullets.map((b) => `<li>${fmtMd(b)}</li>`).join('')}</ul>`;
            } else {
                wBox.innerHTML = fmtMd(pair.whyText);
            }
            card.appendChild(wBox);
        }

        // LAG 4: Prøv selv (+ evt. Spot fejlen) med fejl-spejling i SVG
        const quiz = document.createElement('div');
        quiz.className = 'one-quiz';

        if (Array.isArray(pair.traps) && pair.traps.length) {
            const subTabs = document.createElement('div');
            subTabs.className = 'one-subtab-row';
            const btnQuiz = document.createElement('button');
            btnQuiz.type = 'button';
            btnQuiz.className = `one-subtab-btn ${practiceTab === 'quiz' ? 'is-active' : ''}`;
            btnQuiz.textContent = `Prøv selv (${pair.tasks.length} opgaver)`;
            btnQuiz.onclick = () => { practiceTab = 'quiz'; render(); };
            const btnTraps = document.createElement('button');
            btnTraps.type = 'button';
            btnTraps.className = `one-subtab-btn ${practiceTab === 'traps' ? 'is-active' : ''}`;
            btnTraps.textContent = `Spot fejlen (${pair.traps.length} sætninger)`;
            btnTraps.onclick = () => { practiceTab = 'traps'; render(); };
            subTabs.appendChild(btnQuiz);
            subTabs.appendChild(btnTraps);
            quiz.appendChild(subTabs);
        }

        if (practiceTab === 'traps' && Array.isArray(pair.traps)) {
            const tHead = document.createElement('div');
            tHead.style.marginBottom = '0.7rem';
            tHead.innerHTML = `<span class="one-kicker" style="margin:0;">Spot fejlen — rigtigt eller forkert på dansk?</span>`;
            quiz.appendChild(tHead);

            const tList = document.createElement('div');
            tList.className = 'one-trap-list';
            pair.traps.forEach((tr, tIdx) => {
                const vote = trapVotes[tIdx];
                const voted = vote !== undefined;
                const ok = voted && vote === tr.isRight;
                const item = document.createElement('div');
                item.className = 'one-trap-card';
                item.innerHTML = `<div class="one-trap-sent">${fmtMd(tr.sentence)}</div>`;

                const bRow = document.createElement('div');
                bRow.className = 'one-row';

                const bRight = document.createElement('button');
                bRight.type = 'button';
                bRight.className = `one-trap-btn ${voted && tr.isRight ? 'is-ok' : (voted && vote === true && !tr.isRight ? 'is-bad' : '')}`;
                bRight.innerHTML = `${SVG_CHECK}<span>Rigtig på dansk</span>`;
                bRight.disabled = voted;
                bRight.onclick = () => {
                    trapVotes[tIdx] = true;
                    if (tr.mode) modeKey = tr.mode;
                    render();
                };

                const bWrong = document.createElement('button');
                bWrong.type = 'button';
                bWrong.className = `one-trap-btn ${voted && !tr.isRight ? 'is-ok' : (voted && vote === false && tr.isRight ? 'is-bad' : '')}`;
                bWrong.innerHTML = `${SVG_CROSS}<span>Forkert på dansk</span>`;
                bWrong.disabled = voted;
                bWrong.onclick = () => {
                    trapVotes[tIdx] = false;
                    if (tr.mode) modeKey = tr.mode;
                    render();
                };

                bRow.appendChild(bRight);
                bRow.appendChild(bWrong);
                item.appendChild(bRow);

                if (voted) {
                    const fb = document.createElement('div');
                    fb.className = `one-fb ${ok ? 'ok' : 'bad'}`;
                    fb.innerHTML = `<strong>${ok ? 'Rigtigt spottet!' : 'Ikke helt — tjek diagrammet ovenfor:'}</strong> ${fmtMd(tr.correction)}<div style="margin-top:0.25rem;">${fmtMd(tr.expl)}</div>`;
                    item.appendChild(fb);
                }
                tList.appendChild(item);
            });
            quiz.appendChild(tList);
        } else if (pairDone) {
            const nextIdx = pairIdx + 1 < PAIRS.length ? pairIdx + 1 : null;
            const doneWrap = document.createElement('div');
            doneWrap.innerHTML = `
                <div style="background:rgba(43,110,120,0.18);border:1px solid rgba(126,196,206,0.4);border-radius:11px;padding:0.95rem 1.1rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
                    <div>
                        <div class="one-kicker" style="color:#4ade80;margin:0;">Klaret</div>
                        <strong style="color:#f8fafc;font-size:0.96rem;">Du har nu styr på forskellen på ${pair.modes.map(m => m.label.split(' ')[0]).join(' / ')}.</strong>
                    </div>
                    <div class="one-row" id="one-done-acts"></div>
                </div>
            `;
            const acts = doneWrap.querySelector('#one-done-acts');
            const retry = document.createElement('button');
            retry.type = 'button';
            retry.className = 'one-ghost-btn';
            retry.textContent = 'Prøv igen';
            retry.onclick = () => { qIdx = 0; pickedIdx = null; pairDone = false; render(); };
            acts.appendChild(retry);
            if (Array.isArray(pair.traps) && pair.traps.length) {
                const goTraps = document.createElement('button');
                goTraps.type = 'button';
                goTraps.className = 'one-primary-btn';
                goTraps.innerHTML = `<span>Prøv Spot fejlen (${pair.traps.length})</span>${SVG_ARROW}`;
                goTraps.onclick = () => { practiceTab = 'traps'; render(); };
                acts.appendChild(goTraps);
            } else if (nextIdx !== null) {
                const nxt = document.createElement('button');
                nxt.type = 'button';
                nxt.className = 'one-primary-btn';
                nxt.innerHTML = `<span>Næste: ${PAIRS[nextIdx].shortLabel}</span>${SVG_ARROW}`;
                nxt.onclick = () => selectPair(nextIdx);
                acts.appendChild(nxt);
            }
            quiz.appendChild(doneWrap);
        } else {
            const task = pair.tasks[qIdx];
            const isAns = pickedIdx !== null;
            const isOk = pickedIdx === task.correct;

            const qHead = document.createElement('div');
            qHead.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.55rem;">
                    <span class="one-kicker" style="margin:0;">Prøv selv</span>
                    <span style="font-size:0.8rem;font-weight:700;color:#94a3b8;">Opgave ${qIdx + 1} / ${pair.tasks.length}</span>
                </div>
                <p style="margin:0 0 0.8rem;font-size:1.03rem;font-weight:600;color:#f8fafc;line-height:1.5;">${fmtMd(task.prompt)}</p>
            `;
            quiz.appendChild(qHead);
            const row = document.createElement('div');
            row.className = 'one-row';
            task.options.forEach((opt, oIdx) => {
                const b = document.createElement('button');
                b.type = 'button';
                let cls = 'one-opt-btn';
                if (isAns) {
                    if (oIdx === task.correct) cls += ' is-correct';
                    else if (oIdx === pickedIdx) cls += ' is-wrong';
                }
                b.className = cls;
                b.textContent = opt;
                b.onclick = () => {
                    pickedIdx = oIdx;
                    if (task.optionModes && task.optionModes[oIdx]) {
                        modeKey = task.optionModes[oIdx];
                    }
                    render();
                };
                row.appendChild(b);
            });
            quiz.appendChild(row);

            if (isAns) {
                const fb = document.createElement('div');
                fb.className = `one-fb ${isOk ? 'ok' : 'bad'}`;
                fb.innerHTML = isOk
                    ? fmtMd(task.feedback)
                    : `Se diagrammet ovenfor — prøv det andet ord! (${fmtMd(task.feedback)})`;
                quiz.appendChild(fb);

                if (isOk) {
                    const nWrap = document.createElement('div');
                    nWrap.style.marginTop = '0.7rem';
                    const nBtn = document.createElement('button');
                    nBtn.type = 'button';
                    nBtn.className = 'one-primary-btn';
                    const isLast = qIdx + 1 >= pair.tasks.length;
                    nBtn.innerHTML = `<span>${isLast ? 'Afslut ordpar' : 'Næste opgave'}</span>${SVG_ARROW}`;
                    nBtn.onclick = () => {
                        if (isLast) {
                            markDone(pair.id);
                            pairDone = true;
                        } else {
                            qIdx += 1;
                            pickedIdx = null;
                        }
                        render();
                    };
                    nWrap.appendChild(nBtn);
                    quiz.appendChild(nWrap);
                }
            }
        }

        card.appendChild(quiz);
        wrap.appendChild(card);
        container.appendChild(wrap);
    }

    render();
}
