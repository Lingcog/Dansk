/**
 * ipaa_overfoert_data.js
 *
 * Gendannet fuldt overblik over abstrakt og overført brug af "i" og "på"
 * (hentet direkte fra SansningIPaaView.js) — åbnes ved klik på knappen
 * "I og på i overført betydning" i Station 3.1 i GrammatikSansningView.js.
 */

export const IPAA_OVERFOERT_DOMAINS = [
    {
        id: 'arbejde',
        tabLabel: '1. Arbejde & firma',
        title: 'Arbejdspladser: Organisation (i) vs. arbejdssted & funktion (på)',
        why: 'Når du peger på <strong>organisationen</strong> som helhed og fællesskabet indefra, bruger dansk <strong>i</strong> (<em>i et firma, i en virksomhed, i en afdeling</em>). Når du peger på selve <strong>arbejdsstedet eller funktionen</strong>, bruges <strong>på</strong> (<em>på arbejde, på kontoret, på fabrikken, på værkstedet, på lageret</em>).',
        iLabel: 'I · Selve organisationen',
        iChips: ['i et firma', 'i en virksomhed', 'i en afdeling'],
        paaLabel: 'PÅ · Arbejdssted & funktion',
        paaChips: ['på arbejde', 'på kontoret', 'på fabrikken', 'på værkstedet', 'på lageret'],
        svg: `
            <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                <rect x="12" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#38bdf8" stroke-width="2"/>
                <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.2" font-weight="800">I · ORGANISATIONEN (RAMME)</text>
                <rect x="34" y="46" width="162" height="68" rx="10" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="5 3"/>
                <text x="115" y="72" text-anchor="middle" fill="#f8fafc" font-size="11.2" font-weight="800">i et firma · i en virksomhed</text>
                <text x="115" y="96" text-anchor="middle" fill="#7dd3fc" font-size="10.2" font-weight="700">i en afdeling</text>

                <rect x="242" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#fbbf24" stroke-width="2"/>
                <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.2" font-weight="800">PÅ · ARBEJDSSTED &amp; FUNKTION</text>
                <line x1="262" y1="98" x2="428" y2="98" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                <rect x="274" y="54" width="64" height="36" rx="6" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.5"/>
                <text x="306" y="76" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="800">på arbejde</text>
                <rect x="348" y="54" width="70" height="36" rx="6" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.5"/>
                <text x="383" y="76" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="800">på kontoret</text>
                <text x="345" y="116" text-anchor="middle" fill="#fde68a" font-size="9.6" font-weight="700">på fabrikken · på værkstedet · på lageret</text>
            </svg>
        `,
        tasks: [
            { prompt: 'Hun arbejder ___ et stort firma i Aarhus.', options: ['i', 'på'], correct: 0, ok: 'Rigtigt — organisationen som helhed (firma, virksomhed, afdeling) bruger **i**.', no: 'Selve organisationen (firma, virksomhed, afdeling) tager **i**.' },
            { prompt: 'Han sidder ___ kontoret hele formiddagen.', options: ['i', 'på'], correct: 1, ok: 'Rigtigt — kontoret, lageret og værkstedet er arbejdssteder/funktioner → **på kontoret**.', no: 'Arbejdssted og funktion tager **på** → **på kontoret**.' }
        ]
    },
    {
        id: 'hjem',
        tabLabel: '2. Hjemmets rum',
        title: 'Hjemmets rum: Opholdsrum (i) vs. funktionsrum (på)',
        why: 'I en almindelig lejlighed bruger dansk <strong>i</strong> om de store fælles- og opholdsrum (<em>i stuen, i køkkenet, i entreen, i kælderen</em>), men <strong>på</strong> om funktionsrum, enkelte værelser, altan og etager (<em>på badeværelset, på toilettet, på værelset, på kontoret, på loftet, på altanen, på 2. sal</em>).',
        iLabel: 'I · Fællesrum & opholdsrum',
        iChips: ['i stuen', 'i køkkenet', 'i entreen', 'i kælderen'],
        paaLabel: 'PÅ · Funktionsrum, værelser & etager',
        paaChips: ['på badeværelset', 'på toilettet', 'på værelset', 'på kontoret', 'på loftet', 'på altanen', 'på 2. sal'],
        svg: `
            <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                <rect x="12" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#38bdf8" stroke-width="2"/>
                <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.2" font-weight="800">I · FÆLLES- &amp; OPHOLDSRUM</text>
                <rect x="28" y="44" width="84" height="34" rx="6" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.4"/>
                <text x="70" y="65" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">i stuen</text>
                <rect x="120" y="44" width="84" height="34" rx="6" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.4"/>
                <text x="162" y="65" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">i køkkenet</text>
                <rect x="28" y="84" width="84" height="32" rx="6" fill="rgba(56,189,248,0.09)" stroke="#38bdf8" stroke-width="1.2"/>
                <text x="70" y="104" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">i entreen</text>
                <rect x="120" y="84" width="84" height="32" rx="6" fill="rgba(56,189,248,0.09)" stroke="#38bdf8" stroke-width="1.2"/>
                <text x="162" y="104" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">i kælderen</text>

                <rect x="242" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#fbbf24" stroke-width="2"/>
                <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.2" font-weight="800">PÅ · FUNKTIONSRUM &amp; ETAGER</text>
                <rect x="256" y="44" width="88" height="34" rx="6" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="1.4"/>
                <text x="300" y="65" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="700">på badeværelset</text>
                <rect x="350" y="44" width="86" height="34" rx="6" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="1.4"/>
                <text x="393" y="65" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="700">på værelset</text>
                <rect x="256" y="84" width="88" height="32" rx="6" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="1.2"/>
                <text x="300" y="104" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">på loftet / altanen</text>
                <rect x="350" y="84" width="86" height="32" rx="6" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="1.2"/>
                <text x="393" y="104" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">på 2. sal</text>
            </svg>
        `,
        tasks: [
            { prompt: 'Mads børster tænder ___ badeværelset.', options: ['i', 'på'], correct: 1, ok: 'Rigtigt — badeværelse og toilet er funktionsrum → **på badeværelset**.', no: 'Badeværelset er et funktionsrum i boligen → brug **på**.' },
            { prompt: 'Vi spiser aftensmad ___ køkkenet.', options: ['i', 'på'], correct: 0, ok: 'Rigtigt — køkkenet og stuen er fælles opholdsrum → **i køkkenet**.', no: 'Køkkenet er et fælles opholdsrum → brug **i**.' }
        ]
    },
    {
        id: 'uddannelse',
        tabLabel: '3. Uddannelse',
        title: 'Uddannelse: Daglig ramme (i) vs. konkret institution (på)',
        why: 'Når du taler om barnets faste, generelle hverdagsramme uden et bestemt navn, bruger dansk <strong>i</strong> (<em>i vuggestue, i børnehave, i skole</em>). Så snart du peger på en <strong>navngiven adresse</strong> eller et <strong>videregående trin</strong>, skifter fokus til institutionen på samfundets kort med <strong>på</strong> (<em>på Vesterbroskole, på efterskole, på gymnasiet, på universitetet</em>).',
        iLabel: 'I · Generel hverdagsramme',
        iChips: ['i vuggestue', 'i børnehave', 'i skole'],
        paaLabel: 'PÅ · Konkret navn eller højere trin',
        paaChips: ['på Vesterbroskole', 'på efterskole', 'på gymnasiet', 'på universitetet'],
        svg: `
            <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                <rect x="12" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#38bdf8" stroke-width="2"/>
                <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.2" font-weight="800">I · DAGLIG RAMME (UDEN NAVN)</text>
                <rect x="34" y="46" width="162" height="68" rx="10" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.6"/>
                <text x="115" y="72" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="800">i skole</text>
                <text x="115" y="96" text-anchor="middle" fill="#7dd3fc" font-size="10.2" font-weight="700">i vuggestue · i børnehave</text>

                <rect x="242" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#fbbf24" stroke-width="2"/>
                <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.2" font-weight="800">PÅ · NAVN / HØJERE TRIN</text>
                <polygon points="345,45 278,66 412,66" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
                <rect x="286" y="66" width="118" height="44" rx="4" fill="#17202b" stroke="#fbbf24" stroke-width="1.5"/>
                <text x="345" y="84" text-anchor="middle" fill="#fef3c7" font-size="10.2" font-weight="800">på Vesterbroskole</text>
                <text x="345" y="100" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="700">på gymnasiet · på universitetet</text>
            </svg>
        `,
        tasks: [
            { prompt: 'Min søn begynder ___ skole til august.', options: ['i', 'på'], correct: 0, ok: 'Rigtigt — den generelle hverdagsramme uden navn bruger **i skole**.', no: 'Uden et konkret skolenavn bruges den generelle ramme: **i skole**.' },
            { prompt: 'Min storesøster går ___ Vesterbroskole.', options: ['i', 'på'], correct: 1, ok: 'Rigtigt — en konkret navngiven skole tager **på**.', no: 'Når skolens navn nævnes, skifter dansk til **på**.' }
        ]
    },
    {
        id: 'byens_bygninger',
        tabLabel: '4. Byens bygninger',
        title: 'Byens bygninger: Oplevelsesrum (i) vs. offentlig service (på)',
        why: 'Indkøbs- og oplevelsesrum har vægge, hylder, vand eller mørke, der omslutter dig — derfor bruges <strong>i</strong> (<em>i supermarkedet, i Netto, i bageriet, i biografen, i teatret, i svømmehallen, i fitnesscenteret</em>). Når du opsøger en <strong>offentlig institution eller samfundsydelse</strong>, bruges <strong>på</strong> (<em>på biblioteket, på hospitalet, på rådhuset, på politistationen, på apoteket, på posthuset</em>).',
        iLabel: 'I · Indkøbs- & oplevelsesrum',
        iChips: ['i supermarkedet', 'i Netto', 'i bageriet', 'i biografen', 'i teatret', 'i svømmehallen', 'i fitnesscenteret'],
        paaLabel: 'PÅ · Offentlige institutioner & service',
        paaChips: ['på biblioteket', 'på hospitalet', 'på rådhuset', 'på politistationen', 'på apoteket', 'på posthuset'],
        svg: `
            <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                <rect x="12" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#38bdf8" stroke-width="2"/>
                <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">I · INDKØB &amp; OPLEVELSESRUM</text>
                <path d="M40 46 L40 108 L190 108 L190 46" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
                <text x="115" y="72" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="800">i supermarkedet · i biografen</text>
                <text x="115" y="94" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="700">i svømmehallen · i Netto</text>

                <rect x="242" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#fbbf24" stroke-width="2"/>
                <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="800">PÅ · OFFENTLIG SERVICE</text>
                <polygon points="345,45 274,64 416,64" fill="rgba(251,191,36,0.15)" stroke="#fbbf24" stroke-width="1.6"/>
                <line x1="286" y1="64" x2="286" y2="104" stroke="#fbbf24" stroke-width="2.2"/>
                <line x1="345" y1="64" x2="345" y2="104" stroke="#fbbf24" stroke-width="2.2"/>
                <line x1="404" y1="64" x2="404" y2="104" stroke="#fbbf24" stroke-width="2.2"/>
                <line x1="270" y1="104" x2="420" y2="104" stroke="#fbbf24" stroke-width="2.5"/>
                <text x="345" y="120" text-anchor="middle" fill="#fef3c7" font-size="9.6" font-weight="800">på biblioteket · på hospitalet · på apoteket</text>
            </svg>
        `,
        tasks: [
            { prompt: 'Jeg skal hente medicin ___ apoteket.', options: ['i', 'på'], correct: 1, ok: 'Rigtigt — apoteket, biblioteket og hospitalet er offentlig service → **på apoteket**.', no: 'Offentlige institutioner og service bruger **på** → **på apoteket**.' },
            { prompt: 'Vi skal ___ svømmehallen i eftermiddag.', options: ['i', 'på'], correct: 0, ok: 'Rigtigt — svømmehallen, biografen og supermarkedet er omsluttende rum → **i svømmehallen**.', no: 'Indkøbs- og oplevelsesrum bruger **i**.' }
        ]
    },
    {
        id: 'mad_ophold',
        tabLabel: '5. Mad & ophold',
        title: 'Mad og ophold: Dit eget rum (i) vs. serveringsfladen (på)',
        why: 'Hjemme sidder du i <strong>dit eget lukkede rum</strong> omkring dig (<em>i køkkenet, i stuen</em>). Når du tager ud til et <strong>spisested eller hotel</strong>, opsøger du en ydelse og sidder ved et dækket bord — en serveringsflade — derfor bruges <strong>på</strong> (<em>på restaurant, på café, på pizzeria, på kro, på bodega, på hotel</em>).',
        iLabel: 'I · Hjemmets opholdsrum',
        iChips: ['i køkkenet', 'i stuen'],
        paaLabel: 'PÅ · Spisesteder & hoteller',
        paaChips: ['på restaurant', 'på café', 'på pizzeria', 'på kro', 'på bodega', 'på hotel'],
        svg: `
            <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                <rect x="12" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#38bdf8" stroke-width="2"/>
                <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.2" font-weight="800">I · DIT EGET OPHOLDSRUM</text>
                <rect x="44" y="48" width="142" height="64" rx="10" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2"/>
                <text x="115" y="76" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="800">i køkkenet · i stuen</text>
                <text x="115" y="96" text-anchor="middle" fill="#7dd3fc" font-size="9.8" font-weight="700">lukket rum hjemme</text>

                <rect x="242" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#fbbf24" stroke-width="2"/>
                <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.2" font-weight="800">PÅ · SERVERINGSFLADEN</text>
                <line x1="274" y1="84" x2="416" y2="84" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>
                <line x1="296" y1="84" x2="296" y2="108" stroke="#94a3b8" stroke-width="2.2"/>
                <line x1="394" y1="84" x2="394" y2="108" stroke="#94a3b8" stroke-width="2.2"/>
                <ellipse cx="345" cy="76" rx="22" ry="6" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="1.6"/>
                <text x="345" y="60" text-anchor="middle" fill="#fef3c7" font-size="10.2" font-weight="800">på restaurant · på café</text>
                <text x="345" y="120" text-anchor="middle" fill="#fde68a" font-size="9.6" font-weight="700">på pizzeria · på kro · på hotel</text>
            </svg>
        `,
        tasks: [
            { prompt: 'Skal vi mødes ___ en café i centrum?', options: ['i', 'på'], correct: 1, ok: 'Rigtigt — alle spisesteder og caféer bruger **på** (serveringsflade).', no: 'Spisesteder, caféer og hoteller bruger altid **på**.' },
            { prompt: 'I aften spiser vi hjemme ___ stuen.', options: ['i', 'på'], correct: 0, ok: 'Rigtigt — hjemmets opholdsrum bruger **i**.', no: 'Dit eget opholdsrum hjemme (stuen, køkkenet) bruger **i**.' }
        ]
    },
    {
        id: 'geografi',
        tabLabel: '6. By & verden',
        title: 'By & verden: Lande/byer/ø-lande (i) vs. gader/bydele/øer (på)',
        why: '<strong>Lande, byer og store ø-lande</strong> tager <strong>i</strong> (<em>i Danmark, i København, i Jylland, i England, i Japan, i Australien</em>). <strong>Gader, veje, pladser, brokvarterer og mindre øer</strong> tager <strong>på</strong> (<em>på Strøget, på Rådhuspladsen, på Vesterbro, på Frederiksberg, på Fyn, på Sjælland, på Bornholm, på Amager</em>).',
        iLabel: 'I · Lande, byer & store ø-lande',
        iChips: ['i Danmark', 'i København', 'i Aarhus', 'i Jylland', 'i England', 'i Japan', 'i Australien'],
        paaLabel: 'PÅ · Gader, pladser, brokvarterer & øer',
        paaChips: ['på Strøget', 'på Rådhuspladsen', 'på Vesterbro', 'på Frederiksberg', 'på Fyn', 'på Sjælland', 'på Bornholm', 'på Amager'],
        svg: `
            <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                <rect x="12" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#38bdf8" stroke-width="2"/>
                <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.2" font-weight="800">I · LANDE, BYER &amp; Ø-LANDE</text>
                <circle cx="115" cy="76" r="34" fill="rgba(56,189,248,0.13)" stroke="#38bdf8" stroke-width="2"/>
                <text x="115" y="72" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="800">i Danmark · i Aarhus</text>
                <text x="115" y="88" text-anchor="middle" fill="#7dd3fc" font-size="9.8" font-weight="700">i England · i Japan</text>

                <rect x="242" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#fbbf24" stroke-width="2"/>
                <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.2" font-weight="800">PÅ · GADER, BYDELE &amp; ØER</text>
                <line x1="262" y1="68" x2="428" y2="68" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="6 4"/>
                <text x="345" y="60" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="800">på Strøget · på Vesterbro</text>
                <ellipse cx="345" cy="99" rx="70" ry="16" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="1.6"/>
                <text x="345" y="103" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="800">på Fyn · på Sjælland</text>
            </svg>
        `,
        tasks: [
            { prompt: 'Min ven bor ___ Vesterbro, tæt på hovedbanegården.', options: ['i', 'på'], correct: 1, ok: 'Rigtigt — brokvarterer og Frederiksberg tager **på** (på Vesterbro).', no: 'Gader, pladser og brokvarterer tager **på** → **på Vesterbro**.' },
            { prompt: 'De har boet tre år ___ Japan.', options: ['i', 'på'], correct: 0, ok: 'Rigtigt — store ø-lande (England, Japan, Australien) tager **i**.', no: 'Store ø-lande som Japan, England og Australien tager **i**.' }
        ]
    },
    {
        id: 'transport',
        tabLabel: '7. Transport',
        title: 'Transportmidler: Lukket kabine (i) vs. oven på / åbent dæk (på)',
        why: 'Her passer grundmetaforen næsten 100 %: Sidder du inde i en <strong>lukket kabine</strong>, bruger dansk <strong>i</strong> (<em>i bilen, i bussen, i toget, i flyet</em>). Sidder du <strong>oven på</strong> eller går rundt på et <strong>åbent dæk</strong>, bruges <strong>på</strong> (<em>på cyklen, på motorcyklen, på skibet, på færgen</em>).',
        iLabel: 'I · Lukket kabine',
        iChips: ['i bilen', 'i bussen', 'i toget', 'i flyet'],
        paaLabel: 'PÅ · Oven på / åbent dæk',
        paaChips: ['på cyklen', 'på motorcyklen', 'på skibet', 'på færgen'],
        svg: `
            <svg viewBox="0 0 460 140" width="100%" style="max-width:520px; display:block; margin:0 auto;">
                <rect x="12" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#38bdf8" stroke-width="2"/>
                <text x="115" y="33" text-anchor="middle" fill="#7dd3fc" font-size="11.2" font-weight="800">I · LUKKET KABINE</text>
                <rect x="46" y="48" width="138" height="44" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2"/>
                <text x="115" y="75" text-anchor="middle" fill="#f8fafc" font-size="10.8" font-weight="800">i bilen · i bussen · i toget</text>
                <text x="115" y="110" text-anchor="middle" fill="#7dd3fc" font-size="9.8" font-weight="700">i flyet</text>

                <rect x="242" y="12" width="206" height="116" rx="12" fill="#0f151d" stroke="#fbbf24" stroke-width="2"/>
                <text x="345" y="33" text-anchor="middle" fill="#fde68a" font-size="11.2" font-weight="800">PÅ · OVEN PÅ / ÅBENT DÆK</text>
                <line x1="274" y1="86" x2="416" y2="86" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                <circle cx="345" cy="68" r="11" fill="rgba(251,191,36,0.24)" stroke="#fbbf24" stroke-width="2"/>
                <text x="345" y="108" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="800">på cyklen · på færgen · på skibet</text>
            </svg>
        `,
        tasks: [
            { prompt: 'Hun sidder ___ toget på vej til København.', options: ['i', 'på'], correct: 0, ok: 'Rigtigt — toget er en lukket kabine → **i toget**.', no: 'Lukkede kabiner (bil, bus, tog, fly) tager **i**.' },
            { prompt: 'Vi stod ude på dækket ___ færgen til Bornholm.', options: ['i', 'på'], correct: 1, ok: 'Rigtigt — skibe, færger og cykler bruger **på**.', no: 'Åbent dæk eller sadel (færge, skib, cykel) tager **på**.' }
        ]
    }
];
