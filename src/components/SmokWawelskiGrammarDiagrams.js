/**
 * SmokWawelskiGrammarDiagrams.js
 *
 * Interaktive polske grammatikdiagrammer (SVG) til "Smok Wawelski" i Opgaver til scenen.
 * Matcher designet, fokus-ringen (.hc-diagram-focus-ring) og hjælpe-spejlet fra @andersen.
 */

const PL_NOUN_INFO = {
    mask: {
        label: 'Maskulinum (hankøn)',
        descPl: 'Rzeczowniki rodzaju męskiego kończą się zwykle na spółgłoskę (zamek, król, smok, ogień).',
        descDa: 'Polske hankønsord ender som regel på en konsonant (zamek, król, smok, ogień, ogon, ryk).'
    },
    fem: {
        label: 'Femininum (hunkøn)',
        descPl: 'Rzeczowniki rodzaju żeńskiego kończą się w mianowniku na -a (rzeka, jaskinia, owca).',
        descDa: 'Polske hunkønsord ender i grundformen næsten altid på -a (rzeka, jaskinia, owca).'
    },
    neut: {
        label: 'Neutrum (intetkøn)',
        descPl: 'Rzeczowniki rodzaju nijakiego kończą się na -o lub -e (miasto, pole, wzgórze).',
        descDa: 'Polske intetkønsord ender på -o eller -e (miasto, pole, wzgórze).'
    },
    kasus: {
        label: 'Flertal & kasus',
        descPl: 'Końcówka rzeczownika zmienia się w liczbie mnogiej i po przyimkach (w zamku, nad rzeką, wielkiego smoka, białe owce).',
        descDa: 'Polsk bruger kasus: endelsen ændrer sig i flertal og efter forholdsord/verber (w zamku, nad rzeką, z jaskini, smoka, owce).'
    }
};

const PL_VERB_INFO = {
    datid: {
        label: 'Datid (-ł / -ła / -ło / -li)',
        descPl: 'Czas przeszły pokazuje rodzaj i liczbę: -ł (zamek stał, smok ryczał), -ła (jaskinia była), -ło (miasto było), -li (ludzie żyli).',
        descDa: 'Polsk datid viser både køn og tal i endelsen: -ł (hankøn: stał, mieszkał), -ła (hunkøn: była), -ło (intetkøn: było), -li (flertal: żyli, biegli).'
    },
    nutid: {
        label: 'Nutid (nu)',
        descPl: 'Czas teraźniejszy w mowie niezależnej: jest (być), śpi (spać).',
        descDa: 'Nutid bruges i direkte tale om det, der sker lige nu: jest (er) og śpi (sover).'
    },
    fremtid: {
        label: 'Fremtid (→)',
        descPl: 'Czas przyszły prosty (czasowniki dokonane): pokona, uratuje.',
        descDa: 'Fremtid udtrykkes med perfektive verber uden hjælpeverbum: pokona (vil besejre) og uratuje (vil redde).'
    }
};

const PL_ADJ_INFO = {
    masc: {
        label: 'Hankøn (-y / -i)',
        descPl: 'Przymiotnik rodzaju męskiego kończy się na -y lub -i (mądry król, wysoki zamek, wielki smok, głodny).',
        descDa: 'Når adjektivet beskriver et hankønsord, ender det på -y eller -i (mądry król, wysoki zamek, wielki smok).'
    },
    fem: {
        label: 'Hunkøn (-a)',
        descPl: 'Przymiotnik rodzaju żeńskiego kończy się na -a (głęboka, ciemna jaskinia).',
        descDa: 'Når adjektivet beskriver et hunkønsord, ender det på -a (głęboka, ciemna jaskinia).'
    },
    neut_pl: {
        label: 'Intetkøn & flertal (-e)',
        descPl: 'Przymiotnik rodzaju nijakiego i liczby mnogiej (niemęskoosobowej) kończy się na -e (spokojne miasto, białe owce, ostre zęby, ciężkie drzwi).',
        descDa: 'Ved intetkøn og flertal ender adjektivet på -e (spokojne miasto, białe owce, ostre zęby, ciężkie drzwi).'
    },
    grad: {
        label: 'Grad & kasus',
        descPl: 'Stopień najwyższy (najbardziej straszny) i końcówki przypadków (w pięknym zamku, wielkiego smoka).',
        descDa: 'Superlativ dannes med najbardziej (najbardziej straszny), og adjektivet bøjes i kasus sammen med substantivet (w pięknym zamku, wielkiego smoka).'
    }
};

const PL_ADV_INFO = {
    sted: {
        label: 'Sted',
        descPl: 'Przysłówki miejsca: blisko (⟷ daleko), tam.',
        descDa: 'Stedsadverbier fortæller hvor: blisko (tæt på ⟷ daleko), tam (der / dertil).'
    },
    tid: {
        label: 'Tid',
        descPl: 'Przysłówki czasu: dawno, codziennie, rano, zawsze (⟷ nigdy).',
        descDa: 'Tidsadverbier fortæller hvornår/hvor ofte: dawno, codziennie, rano, zawsze (altid ⟷ nigdy).'
    },
    grad_maade: {
        label: 'Grad & måde',
        descPl: 'Jak i jak bardzo? bardzo, spokojnie, bezpiecznie, głośno, szybko.',
        descDa: 'Grads- og mådesadverbier viser hvordan eller hvor meget: bardzo, spokojnie, bezpiecznie, głośno, szybko.'
    },
    smaaord: {
        label: 'Småord',
        descPl: 'Krótkie słowa modyfikujące: nie, jednak.',
        descDa: 'Småord der negerer eller nuancerer sætningen: nie (ikke), jednak (dog).'
    }
};

const PL_CONN_INFO = {
    tid: {
        label: 'Tid',
        descPl: 'Spójnik czasu: kiedy (łączy dwa zdarzenia w czasie).',
        descDa: 'Tids-sammenhængsord: kiedy (når/da) binder to handlinger sammen i tid.'
    },
    modsaetning: {
        label: 'Modsætning',
        descPl: 'Kontrast: ale (wyraźny kontrast), a (łagodny kontrast / zmiana tematu).',
        descDa: 'Modsætning: ale (men — stærk kontrast) og a (mens/og — let kontrast eller skift i fokus).'
    },
    aarsag: {
        label: 'Årsag & følge',
        descPl: 'Przyczyna i skutek: bo (przyczyna), więc (skutek / rezultat).',
        descDa: 'Årsag og følge: bo (for/fordi — årsag) og więc (så/derfor — følge/resultat).'
    },
    tilfoejelse: {
        label: 'Tilføjelse',
        descPl: 'Dodawanie: i (łączy równorzędne słowa i zdania).',
        descDa: 'Tilføjelse: i (og) binder ligestillede ord og handlinger sammen.'
    }
};

function buildExplainBox(info, matchedWords) {
    if (!info) return '';
    return `
        <div class="hc-tense-explain">
            <span class="hc-model-b-da">${info.descPl}</span>
            <div class="hc-model-b-l1 hc-diagram-support" dir="ltr">
                <span class="hc-support-lang-tag">DA</span>
                <span>${info.descDa}</span>
            </div>
            ${matchedWords.length > 0 ? `<div class="hc-tense-found"><strong>I teksten ovenfor:</strong> ${matchedWords.join(', ')}</div>` : ''}
        </div>
    `;
}

export function renderPolishGrammarDiagram({
    catKey,
    activeQ,
    activeFilter,
    onSelectFilter,
    getParentCard
}) {
    const wrap = document.createElement('div');
    wrap.className = 'hc-verb-diagram';
    const focus = activeQ?.diagramFocus || '';
    const parentCard = getParentCard ? getParentCard() : null;

    const collectMatches = (attrName, val) => {
        if (!parentCard || !val) return [];
        const found = [];
        const seen = new Set();
        parentCard.querySelectorAll(`.hc-word-token[data-${attrName}="${val}"]`).forEach(el => {
            const txt = (el.textContent || '').trim();
            const low = txt.toLowerCase();
            if (txt && !seen.has(low)) {
                seen.add(low);
                found.push(txt);
            }
        });
        return found;
    };

    if (catKey === 'substantiver') {
        const active = activeFilter || '';
        const focusRing = (key, x, y, w, h) => (focus === key
            ? `<rect class="hc-diagram-focus-ring" x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="12" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5,3"/>`
            : '');
        const info = PL_NOUN_INFO[active] || (focus && PL_NOUN_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-noun-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske substantiver · Køn & kasus</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en boks for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 104" role="img" aria-label="Polske substantiver: køn og kasus">
                ${focusRing('mask', 10, 12, 148, 78)}
                <g class="hc-diag-box ${active === 'mask' ? 'is-active' : ''}" data-filter="mask" style="cursor:pointer;">
                    <rect x="10" y="12" width="148" height="78" rx="9" fill="#17202b" stroke="${active === 'mask' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'mask' ? '2.2' : '1.4'}"/>
                    <text x="84" y="34" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="700">Maskulinum</text>
                    <text x="84" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">zamek · smok</text>
                    <text x="84" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">konsonant (król)</text>
                </g>
                ${focusRing('fem', 168, 12, 148, 78)}
                <g class="hc-diag-box ${active === 'fem' ? 'is-active' : ''}" data-filter="fem" style="cursor:pointer;">
                    <rect x="168" y="12" width="148" height="78" rx="9" fill="#17202b" stroke="${active === 'fem' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'fem' ? '2.2' : '1.4'}"/>
                    <text x="242" y="34" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="700">Femininum (-a)</text>
                    <text x="242" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">jaskinia · rzeka</text>
                    <text x="242" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">ender på -a</text>
                </g>
                ${focusRing('neut', 326, 12, 148, 78)}
                <g class="hc-diag-box ${active === 'neut' ? 'is-active' : ''}" data-filter="neut" style="cursor:pointer;">
                    <rect x="326" y="12" width="148" height="78" rx="9" fill="#17202b" stroke="${active === 'neut' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'neut' ? '2.2' : '1.4'}"/>
                    <text x="400" y="34" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="700">Neutrum (-o/-e)</text>
                    <text x="400" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">miasto · pole</text>
                    <text x="400" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">ender på -o / -e</text>
                </g>
                ${focusRing('kasus', 484, 12, 146, 78)}
                <g class="hc-diag-box ${active === 'kasus' ? 'is-active' : ''}" data-filter="kasus" style="cursor:pointer;">
                    <rect x="484" y="12" width="146" height="78" rx="9" fill="#17202b" stroke="${active === 'kasus' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'kasus' ? '2.2' : '1.4'}"/>
                    <text x="557" y="34" text-anchor="middle" fill="#7ec4ce" font-size="11.5" font-weight="700">Flertal &amp; kasus</text>
                    <text x="557" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">w zamku · smoka</text>
                    <text x="557" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">owce · nad rzeką</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    } else if (catKey === 'verber') {
        const active = activeFilter || '';
        const focusRing = (key, x, y, w, h) => (focus === key
            ? `<rect class="hc-diagram-focus-ring" x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="12" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5,3"/>`
            : '');
        const info = PL_VERB_INFO[active] || (focus && PL_VERB_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-verb-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske verber · Tid & køn i datid</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en tid for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 104" role="img" aria-label="Polsk verbetidslinje">
                <line x1="36" y1="52" x2="604" y2="52" stroke="#334155" stroke-width="2" stroke-dasharray="4,4"/>
                ${focusRing('datid', 16, 12, 232, 78)}
                <g class="hc-diag-box ${active === 'datid' ? 'is-active' : ''}" data-filter="datid" style="cursor:pointer;">
                    <rect x="16" y="12" width="232" height="78" rx="9" fill="#17202b" stroke="${active === 'datid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'datid' ? '2.2' : '1.4'}"/>
                    <text x="132" y="34" text-anchor="middle" fill="#fca5a5" font-size="11.5" font-weight="700">← Datid (-ł / -ła / -ło / -li)</text>
                    <text x="132" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">stał · była · było · żyli</text>
                    <text x="132" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">køn &amp; tal i endelsen</text>
                </g>
                ${focusRing('nutid', 266, 12, 168, 78)}
                <g class="hc-diag-box ${active === 'nutid' ? 'is-active' : ''}" data-filter="nutid" style="cursor:pointer;">
                    <rect x="266" y="12" width="168" height="78" rx="9" fill="#17202b" stroke="${active === 'nutid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'nutid' ? '2.2' : '1.4'}"/>
                    <text x="350" y="34" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="700">• Nutid (nu)</text>
                    <text x="350" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">jest · śpi</text>
                    <text x="350" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">i direkte tale</text>
                </g>
                ${focusRing('fremtid', 452, 12, 172, 78)}
                <g class="hc-diag-box ${active === 'fremtid' ? 'is-active' : ''}" data-filter="fremtid" style="cursor:pointer;">
                    <rect x="452" y="12" width="172" height="78" rx="9" fill="#17202b" stroke="${active === 'fremtid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'fremtid' ? '2.2' : '1.4'}"/>
                    <text x="538" y="34" text-anchor="middle" fill="#7ec4ce" font-size="11.5" font-weight="700">Fremtid →</text>
                    <text x="538" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">pokona · uratuje</text>
                    <text x="538" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">perfektiv fremtid</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    } else if (catKey === 'adjektiver') {
        const active = activeFilter || '';
        const focusRing = (key, x, y, w, h) => (focus === key
            ? `<rect class="hc-diagram-focus-ring" x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="12" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5,3"/>`
            : '');
        const info = PL_ADJ_INFO[active] || (focus && PL_ADJ_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-adj-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske adjektiver · Køn, flertal & grad</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en form for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 104" role="img" aria-label="Polske adjektiver">
                ${focusRing('masc', 10, 12, 148, 78)}
                <g class="hc-diag-box ${active === 'masc' ? 'is-active' : ''}" data-filter="masc" style="cursor:pointer;">
                    <rect x="10" y="12" width="148" height="78" rx="9" fill="#17202b" stroke="${active === 'masc' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'masc' ? '2.2' : '1.4'}"/>
                    <text x="84" y="34" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="700">Hankøn (-y / -i)</text>
                    <text x="84" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">wysoki · mądry</text>
                    <text x="84" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">wielki · głodny</text>
                </g>
                ${focusRing('fem', 168, 12, 148, 78)}
                <g class="hc-diag-box ${active === 'fem' ? 'is-active' : ''}" data-filter="fem" style="cursor:pointer;">
                    <rect x="168" y="12" width="148" height="78" rx="9" fill="#17202b" stroke="${active === 'fem' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'fem' ? '2.2' : '1.4'}"/>
                    <text x="242" y="34" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="700">Hunkøn (-a)</text>
                    <text x="242" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">ciemna · głęboka</text>
                    <text x="242" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">matcher jaskinia</text>
                </g>
                ${focusRing('neut_pl', 326, 12, 148, 78)}
                <g class="hc-diag-box ${active === 'neut_pl' ? 'is-active' : ''}" data-filter="neut_pl" style="cursor:pointer;">
                    <rect x="326" y="12" width="148" height="78" rx="9" fill="#17202b" stroke="${active === 'neut_pl' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'neut_pl' ? '2.2' : '1.4'}"/>
                    <text x="400" y="34" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="700">Intetkøn / flt. (-e)</text>
                    <text x="400" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">spokojne · białe</text>
                    <text x="400" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">ostre · ciężkie</text>
                </g>
                ${focusRing('grad', 484, 12, 146, 78)}
                <g class="hc-diag-box ${active === 'grad' ? 'is-active' : ''}" data-filter="grad" style="cursor:pointer;">
                    <rect x="484" y="12" width="146" height="78" rx="9" fill="#17202b" stroke="${active === 'grad' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'grad' ? '2.2' : '1.4'}"/>
                    <text x="557" y="34" text-anchor="middle" fill="#7ec4ce" font-size="11.5" font-weight="700">Grad &amp; kasus</text>
                    <text x="557" y="54" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="600">wielkiego · pięknym</text>
                    <text x="557" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">najbardziej straszny</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    } else if (catKey === 'adverbier') {
        const active = activeFilter || '';
        const focusRing = (key, x, y, w, h) => (focus === key
            ? `<rect class="hc-diagram-focus-ring" x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="12" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5,3"/>`
            : '');
        const info = PL_ADV_INFO[active] || (focus && PL_ADV_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-adv-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske adverbier · 4 roller</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en rolle for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 104" role="img" aria-label="Polske adverbier">
                ${focusRing('sted', 10, 12, 148, 78)}
                <g class="hc-diag-box ${active === 'sted' ? 'is-active' : ''}" data-filter="sted" style="cursor:pointer;">
                    <rect x="10" y="12" width="148" height="78" rx="9" fill="#17202b" stroke="${active === 'sted' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'sted' ? '2.2' : '1.4'}"/>
                    <text x="84" y="34" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700">Sted</text>
                    <text x="84" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">blisko · tam</text>
                    <text x="84" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">blisko ⟷ daleko</text>
                </g>
                ${focusRing('tid', 168, 12, 148, 78)}
                <g class="hc-diag-box ${active === 'tid' ? 'is-active' : ''}" data-filter="tid" style="cursor:pointer;">
                    <rect x="168" y="12" width="148" height="78" rx="9" fill="#17202b" stroke="${active === 'tid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'tid' ? '2.2' : '1.4'}"/>
                    <text x="242" y="34" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700">Tid</text>
                    <text x="242" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">codziennie · zawsze</text>
                    <text x="242" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">zawsze ⟷ nigdy</text>
                </g>
                ${focusRing('grad_maade', 326, 12, 148, 78)}
                <g class="hc-diag-box ${active === 'grad_maade' ? 'is-active' : ''}" data-filter="grad_maade" style="cursor:pointer;">
                    <rect x="326" y="12" width="148" height="78" rx="9" fill="#17202b" stroke="${active === 'grad_maade' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'grad_maade' ? '2.2' : '1.4'}"/>
                    <text x="400" y="34" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700">Grad &amp; måde</text>
                    <text x="400" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">bardzo · głośno</text>
                    <text x="400" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">szybko · spokojnie</text>
                </g>
                ${focusRing('smaaord', 484, 12, 146, 78)}
                <g class="hc-diag-box ${active === 'smaaord' ? 'is-active' : ''}" data-filter="smaaord" style="cursor:pointer;">
                    <rect x="484" y="12" width="146" height="78" rx="9" fill="#17202b" stroke="${active === 'smaaord' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'smaaord' ? '2.2' : '1.4'}"/>
                    <text x="557" y="34" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700">Småord</text>
                    <text x="557" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">nie · jednak</text>
                    <text x="557" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">nægtelse / nuance</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    } else if (catKey === 'sammenhaeng') {
        const active = activeFilter || '';
        const focusRing = (key, x, y, w, h) => (focus === key
            ? `<rect class="hc-diagram-focus-ring" x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="12" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5,3"/>`
            : '');
        const info = PL_CONN_INFO[active] || (focus && PL_CONN_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-conn-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske sammenhængsord · 4 funktioner</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en funktion for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 104" role="img" aria-label="Polske sammenhængsord">
                ${focusRing('tid', 10, 12, 148, 78)}
                <g class="hc-diag-box ${active === 'tid' ? 'is-active' : ''}" data-filter="tid" style="cursor:pointer;">
                    <rect x="10" y="12" width="148" height="78" rx="9" fill="#17202b" stroke="${active === 'tid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'tid' ? '2.2' : '1.4'}"/>
                    <text x="84" y="34" text-anchor="middle" fill="#c4b5fd" font-size="11.5" font-weight="700">Tid</text>
                    <text x="84" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">kiedy</text>
                    <text x="84" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">når / da</text>
                </g>
                ${focusRing('modsaetning', 168, 12, 148, 78)}
                <g class="hc-diag-box ${active === 'modsaetning' ? 'is-active' : ''}" data-filter="modsaetning" style="cursor:pointer;">
                    <rect x="168" y="12" width="148" height="78" rx="9" fill="#17202b" stroke="${active === 'modsaetning' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'modsaetning' ? '2.2' : '1.4'}"/>
                    <text x="242" y="34" text-anchor="middle" fill="#c4b5fd" font-size="11.5" font-weight="700">Modsætning</text>
                    <text x="242" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">ale · a</text>
                    <text x="242" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">men / kontrast</text>
                </g>
                ${focusRing('aarsag', 326, 12, 148, 78)}
                <g class="hc-diag-box ${active === 'aarsag' ? 'is-active' : ''}" data-filter="aarsag" style="cursor:pointer;">
                    <rect x="326" y="12" width="148" height="78" rx="9" fill="#17202b" stroke="${active === 'aarsag' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'aarsag' ? '2.2' : '1.4'}"/>
                    <text x="400" y="34" text-anchor="middle" fill="#c4b5fd" font-size="11.5" font-weight="700">Årsag &amp; følge</text>
                    <text x="400" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">bo · więc</text>
                    <text x="400" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">årsag ← / → følge</text>
                </g>
                ${focusRing('tilfoejelse', 484, 12, 146, 78)}
                <g class="hc-diag-box ${active === 'tilfoejelse' ? 'is-active' : ''}" data-filter="tilfoejelse" style="cursor:pointer;">
                    <rect x="484" y="12" width="146" height="78" rx="9" fill="#17202b" stroke="${active === 'tilfoejelse' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'tilfoejelse' ? '2.2' : '1.4'}"/>
                    <text x="557" y="34" text-anchor="middle" fill="#c4b5fd" font-size="11.5" font-weight="700">Tilføjelse</text>
                    <text x="557" y="54" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="600">i</text>
                    <text x="557" y="74" text-anchor="middle" fill="#94a3b8" font-size="10">+ binder sammen</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    }

    wrap.querySelectorAll('.hc-diag-box').forEach(box => {
        box.onclick = () => {
            const val = box.dataset.filter;
            if (onSelectFilter) onSelectFilter(activeFilter === val ? null : val);
        };
    });

    return wrap;
}
