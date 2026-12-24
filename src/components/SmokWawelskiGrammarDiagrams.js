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
        descDa: 'Modsætning: ale (men - stærk kontrast) og a (mens/og - let kontrast eller skift i fokus).'
    },
    aarsag: {
        label: 'Årsag & følge',
        descPl: 'Przyczyna i skutek: bo (przyczyna), więc (skutek / rezultat).',
        descDa: 'Årsag og følge: bo (for/fordi - årsag) og więc (så/derfor - følge/resultat).'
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

const LECH_NOUN_INFO = {
    mask: {
        label: 'Hankøn & C1-stilistik',
        descPl: 'W rodzaju męskoosobowym wybór między mianownikiem (trzej bracia wędrowali) a dopełniaczem (trzech braci wędrowało) zmienia rejestr na bardziej podniosły i spersonalizowany.',
        descDa: 'Ved mandlige personer skifter valget mellem nominativ (trzej bracia wędrowali) og genitiv (trzech braci wędrowało) stilniveauet til mere ophøjet og personliggjort. Levende hankøn bruger også genitiv-akkusativ.'
    },
    fem: {
        label: 'Hunkøn i kasus',
        descPl: 'Rzeczowniki żeńskie zmieniają końcówkę w zależności od roli: przez puszczę (ruch - biernik), w puszczy (miejsce - miejscownik), z puszczy (źródło - dopełniacz).',
        descDa: 'Hunkønsord skifter endelse efter funktion: przez puszczę (bevægelse gennem - akkusativ), w puszczy (fast sted - lokativ), z puszczy (ud af - genitiv).'
    },
    neut: {
        label: 'Intetkøn & rolleskift (narzędnik)',
        descPl: 'Po czasownikach zmiany stanu lub roli (stać się, zostać, uczynić) rzeczownik stoi w narzędniku: stała się ciasnym miejscem, uczyniła bibliotekę miejscem spotkań.',
        descDa: 'Efter verber for tilstands- eller rolleskift (stać się, zostać, uczynić) står prædikativet i instrumentalis (narzędnik): stała się ciasnym miejscem, została architektką.'
    },
    kasus: {
        label: 'Retning, sted & nægtelse',
        descPl: 'Biernik wyraża ruch i kierunek (na północ, przez puszcze), miejscownik statyczne położenie (na północy, w biurze), a zdanie przeczące wymaga dopełniacza (nie ma mieszkania, nie wyżywić rodzin).',
        descDa: 'Akkusativ udtrykker bevægelse/retning (na północ, przez puszcze), lokativ fast ophold (na północy, w biurze), og nægtelse skifter objektet til genitiv (nie ma mieszkania, nie wyżywić wszystkich rodzin).'
    }
};

const LECH_VERB_INFO = {
    datid: {
        label: 'Datid · Aspekt & før-tid',
        descPl: 'Aspekt niedokonany (ustawał, wędrowali) maluje tło lub proces; dokonany (dotarła, założył) oznacza ukończony rezultat lub przełom. Imiesłów na -wszy/-łszy (ukończywszy) wskazuje czynność wcześniejszą.',
        descDa: 'Imperfektiv (NDK: ustawał, wędrowali) tegner baggrund eller proces; perfektiv (DK: dotarła, założył) markerer afsluttet resultat eller indbrud. Før-tids-gerundium på -wszy (ukończywszy) viser en handling, der skete før hovedverbet.'
    },
    nutid: {
        label: 'Nutid · Samtidighed & -się',
        descPl: 'Czas teraźniejszy i forma bezosobowa z »się« (przechowuje się) wyrażają ogólne zasady lub trwające tradycje. Imiesłów na -ąc (spacerując) łączy dwie równoczesne czynności tego samego podmiotu.',
        descDa: 'Nutid og upersonlig »się«-form (przechowuje się = man opbevarer) udtrykker almen gyldighed eller levende traditioner. Samtids-gerundium på -ąc (spacerując) kobler to samtidige handlinger med samme subjekt.'
    },
    fremtid: {
        label: 'Fremtid & irrealis (gdyby)',
        descPl: 'Czas przyszły prosty (dokonany: dotrze) zapowiada konkretny rezultat, a złożony (będzie pracował) - proces. Tryb przypuszczający (gdyby została, rozwinęłaby) buduje sytuację kontrafaktyczną (irrealis).',
        descDa: 'Perfektiv fremtid (dotrze) lover et afsluttet resultat, mens sammensat fremtid (będzie pracował) fokuserer på forløbet. Konditionalis (gdyby została, rozwinęłaby) skaber en uvirkelig/kontrafaktisk betingelse (irrealis).'
    }
};

const LECH_ADJ_INFO = {
    masc: {
        label: 'Klassificerende vs. vurderende',
        descPl: 'Przymiotnik przed rzeczownikiem ocenia lub opisuje cechę (nowoczesny budynek, pyszna kolacja); po rzeczowniku klasyfikuje typ lub kategorię (budynek mieszkalny, park narodowy).',
        descDa: 'Adjektiv FØR substantivet vurderer eller beskriver en kvalitet (nowoczesny budynek); EFTER substantivet klassificerer det en fast type/kategori (budynek mieszkalny, język polski).'
    },
    fem: {
        label: 'Kasus-kongruens (hunkøn)',
        descPl: 'Przymiotnik zawsze przejmuje rodzaj, liczbę i przypadek rzeczownika: w starej kamienicy (miejscownik), długą drogę (biernik), ze swoją rodziną (narzędnik).',
        descDa: 'Adjektivet følger altid substantivets køn, tal og kasus: w starej kamienicy (lokativ), długą drogę (akkusativ), ze swoją rodziną (instrumentalis).'
    },
    neut_pl: {
        label: 'Fokus-ord & participier',
        descPl: 'Słowo »sam« przed rzeczownikiem wzmacnia punkt (na sam szczyt = på selve toppen), a przy czasowniku oznacza brak innych osób (mieszka sam = bor alene). Imiesłowy na -ący (aktywny) vs -ny/-ty (bierny).',
        descDa: 'Ordet »sam« foran et substantiv fremhæver yderpunktet (na sam szczyt = helt op til selve toppen), men ved verbet betyder det »alene« (mieszka sam). Participier: -ący (aktiv) ⟷ -ny/-ty (passiv).'
    },
    grad: {
        label: 'Grad, grænse & superlativ',
        descPl: '»Bardzo« oznacza wysoki stopień (akceptowalny), natomiast »zbyt« przekracza granicę (za bardzo - prowadzi do skutku). Stopień wyższy (-szy / bardziej) i najwyższy (naj-).',
        descDa: '»Bardzo« angiver en høj grad (neutral/positiv), mens »zbyt« overskrider en grænse (for meget - udløser ofte en konsekvens). Komparativ (-szy / bardziej) og superlativ (naj-).'
    }
};

const LECH_ADV_INFO = {
    sted: {
        label: 'Retning vs. position',
        descPl: 'Polszczyzna ostro rozróżnia kierunek ruchu (dokąd, na dół, ku północy, stąd) od statycznego miejsca (gdzie, na dole, na północy, tutaj).',
        descDa: 'Polsk skelner skarpt mellem bevægelsesretning (dokąd, na dół, ku północy, stąd) og statisk placering (gdzie, na dole, na północy, tutaj).'
    },
    tid: {
        label: 'Tempo, udsættelse & tidslinje',
        descPl: '»Wkrótce« zostawia krótki odstęp czasu, »natychmiast« wyklucza zwłokę, a »nagle« wprowadza nagły zwrot. »Do dziś« rysuje nieprzerwaną linię z przeszłości do teraźniejszości.',
        descDa: '»Wkrótce« (snart) giver et kort tidsrum efter forrige tilstand, »natychmiast« (straks) udelukker enhver forsinkelse, og »nagle« (pludselig) markerer et brud. »Do dziś« trækker en ubrudt linje fra fortid til nu.'
    },
    grad_maade: {
        label: 'Grad, grænse & måde',
        descPl: '»Zbyt« sygnalizuje przekroczenie miary (zbyt męczące), a »bardzo« jedynie wysoką intensywność. Przysłówki sposobu (uważnie, spokojnie, gwałtownie) precyzują przebieg akcji.',
        descDa: '»Zbyt« signalerer overskridelse af en grænse (for udmattende), mens »bardzo« blot er høj intensitet. Mådesadverbier (uważnie, spokojnie, gwałtownie) præciserer hvordan handlingen udføres.'
    },
    smaaord: {
        label: 'Fase-skift & partikler',
        descPl: '»Już« (zmiana już zaszła), »jeszcze nie« (oczekiwanie), »wciąż« (stan trwa mimo upływu czasu), »dopiero« (później niż oczekiwano lub dopiero początek). »Jednak« i »nawet« zmieniają nastawienie.',
        descDa: '»Już« (allerede / ikke længere - skiftet er sket), »jeszcze nie« (endnu ikke - forventet), »wciąż« (stadig - varer ved), »dopiero« (først - senere end ventet). »Jednak« og »nawet« skifter fokus/forventning.'
    }
};

const LECH_CONN_INFO = {
    tid: {
        label: 'Tidsgrænse & samtidighed',
        descPl: '»Zanim« ustawia czynność przed granicą czasową (før), »gdy / kiedy« łączy momenty lub tło z wydarzeniem, a »dopóki« wyznacza czas trwania warunku.',
        descDa: '»Zanim« placerer handlingen før en tidsgrænse (inden), »gdy« kobler tidspunkter eller baggrund + indbrud, og »dopóki« angiver hvor længe en tilstand gælder.'
    },
    modsaetning: {
        label: 'Indrømmelse & kontrast',
        descPl: '»Mimo że« i »chociaż« wprowadzają przyzwolenie (skutek następuje wbrew przeszkodzie), a »podczas gdy« / »natomiast« przeciwstawiają dwie równoległe sytuacje.',
        descDa: '»Mimo że« og »chociaż« udtrykker indrømmelse (handlingen sker på trods af en forhindring), mens »podczas gdy« og »natomiast« stiller to parallelle forhold op imod hinanden.'
    },
    aarsag: {
        label: 'Præmis, årsag & hensigt',
        descPl: '»Skoro« opiera wniosek na fakcie już znanym obu stronom; »ponieważ« wprowadza nową przyczynę. »Dlatego« wskazuje skutek, a »aby / żeby« - cel działania.',
        descDa: '»Skoro« (nu hvor / eftersom) bygger en konklusion på et allerede kendt faktum, mens »ponieważ« introducerer en ny årsag. »Dlatego« peger på følgen, og »aby / żeby« på hensigten.'
    },
    tilfoejelse: {
        label: 'Tilføjelse & irrealis (jakby)',
        descPl: '»Oraz« łączy elementy w stylu oficjalnym, »ani ... ani« wyklucza obie opcje, a »jakby« (+ czas przeszły) tworzy porównanie hipotetyczne (som om).',
        descDa: '»Oraz« binder led sammen i formel stil, »ani ... ani« udelukker begge dele, og »jakby« (+ datid) skaber en hypotetisk sammenligning (som om hun kendte svaret).'
    }
};

function renderLechGrammarDiagram({
    wrap,
    catKey,
    focus,
    activeFilter,
    collectMatches
}) {
    const active = activeFilter || '';
    const focusRing = (key, x, y, w, h) => (focus === key
        ? `<rect class="hc-diagram-focus-ring" x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="12" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5,3"/>`
        : '');

    if (catKey === 'substantiver') {
        const info = LECH_NOUN_INFO[active] || (focus && LECH_NOUN_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-noun-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske substantiver · Kasus-funktion &amp; stilistik</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en funktion for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 116" role="img" aria-label="Polske substantiver: kasus-funktion og stilistik">
                ${focusRing('mask', 10, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'mask' ? 'is-active' : ''}" data-filter="mask" style="cursor:pointer;">
                    <rect x="10" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'mask' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'mask' ? '2.2' : '1.4'}"/>
                    <text x="84" y="30" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">Hankøn &amp; stilistik</text>
                    <text x="84" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">trzej bracia</text>
                    <text x="84" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">⟷ trzech braci</text>
                    <text x="84" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">nom. vs. gen. (person)</text>
                </g>
                ${focusRing('fem', 168, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'fem' ? 'is-active' : ''}" data-filter="fem" style="cursor:pointer;">
                    <rect x="168" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'fem' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'fem' ? '2.2' : '1.4'}"/>
                    <text x="242" y="30" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">Hunkøn i kasus</text>
                    <text x="242" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">przez puszczę (B)</text>
                    <text x="242" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">w puszczy (Msc)</text>
                    <text x="242" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">bevægelse vs. sted</text>
                </g>
                ${focusRing('neut', 326, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'neut' ? 'is-active' : ''}" data-filter="neut" style="cursor:pointer;">
                    <rect x="326" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'neut' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'neut' ? '2.2' : '1.4'}"/>
                    <text x="400" y="30" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">Rolleskift (N)</text>
                    <text x="400" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">stać się miejscem</text>
                    <text x="400" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">zostać architektką</text>
                    <text x="400" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">instrumentalis (-em/-ą)</text>
                </g>
                ${focusRing('kasus', 484, 10, 146, 94)}
                <g class="hc-diag-box ${active === 'kasus' ? 'is-active' : ''}" data-filter="kasus" style="cursor:pointer;">
                    <rect x="484" y="10" width="146" height="94" rx="9" fill="#17202b" stroke="${active === 'kasus' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'kasus' ? '2.2' : '1.4'}"/>
                    <text x="557" y="30" text-anchor="middle" fill="#7ec4ce" font-size="11" font-weight="700">Retning &amp; nægtelse</text>
                    <text x="557" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">na północ ⟷ północy</text>
                    <text x="557" y="69" text-anchor="middle" fill="#fca5a5" font-size="10">nie + genitiv (D)</text>
                    <text x="557" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">B (mål) · Msc (sted)</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    } else if (catKey === 'verber') {
        const info = LECH_VERB_INFO[active] || (focus && LECH_VERB_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-verb-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske verber · Aspekt, irrealis &amp; gerundium</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en funktion for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 116" role="img" aria-label="Polske verber: aspekt, irrealis og gerundium">
                <line x1="36" y1="58" x2="604" y2="58" stroke="#334155" stroke-width="2" stroke-dasharray="4,4"/>
                ${focusRing('datid', 12, 10, 212, 94)}
                <g class="hc-diag-box ${active === 'datid' ? 'is-active' : ''}" data-filter="datid" style="cursor:pointer;">
                    <rect x="12" y="10" width="212" height="94" rx="9" fill="#17202b" stroke="${active === 'datid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'datid' ? '2.2' : '1.4'}"/>
                    <text x="118" y="30" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="700">← Datid · Aspekt &amp; før-tid</text>
                    <text x="118" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">NDK (proces) ⟷ DK (resultat)</text>
                    <text x="118" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">gdy ustawał, dotarła</text>
                    <text x="118" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">før-tid: ukończywszy (-wszy)</text>
                </g>
                ${focusRing('nutid', 238, 10, 178, 94)}
                <g class="hc-diag-box ${active === 'nutid' ? 'is-active' : ''}" data-filter="nutid" style="cursor:pointer;">
                    <rect x="238" y="10" width="178" height="94" rx="9" fill="#17202b" stroke="${active === 'nutid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'nutid' ? '2.2' : '1.4'}"/>
                    <text x="327" y="30" text-anchor="middle" fill="#fde047" font-size="11" font-weight="700">• Nutid · Samtidighed</text>
                    <text x="327" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">przechowuje się</text>
                    <text x="327" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">spacerując (-ąc)</text>
                    <text x="327" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">upersonlig -się · samtidigt</text>
                </g>
                ${focusRing('fremtid', 430, 10, 198, 94)}
                <g class="hc-diag-box ${active === 'fremtid' ? 'is-active' : ''}" data-filter="fremtid" style="cursor:pointer;">
                    <rect x="430" y="10" width="198" height="94" rx="9" fill="#17202b" stroke="${active === 'fremtid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'fremtid' ? '2.2' : '1.4'}"/>
                    <text x="529" y="30" text-anchor="middle" fill="#7ec4ce" font-size="11" font-weight="700">Fremtid &amp; irrealis →</text>
                    <text x="529" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">gdyby została, ...-łaby</text>
                    <text x="529" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">dotrze (DK) ⟷ będzie (NDK)</text>
                    <text x="529" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">kontrafaktisk betingelse</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    } else if (catKey === 'adjektiver') {
        const info = LECH_ADJ_INFO[active] || (focus && LECH_ADJ_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-adj-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske adjektiver · Stilling, fokus &amp; grænse</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en funktion for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 116" role="img" aria-label="Polske adjektiver: stilling, fokus og grænse">
                ${focusRing('masc', 10, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'masc' ? 'is-active' : ''}" data-filter="masc" style="cursor:pointer;">
                    <rect x="10" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'masc' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'masc' ? '2.2' : '1.4'}"/>
                    <text x="84" y="30" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">Stilling &amp; type</text>
                    <text x="84" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">nowoczesny dom</text>
                    <text x="84" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">budynek mieszkalny</text>
                    <text x="84" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">foran: kvalitet · bag: type</text>
                </g>
                ${focusRing('fem', 168, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'fem' ? 'is-active' : ''}" data-filter="fem" style="cursor:pointer;">
                    <rect x="168" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'fem' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'fem' ? '2.2' : '1.4'}"/>
                    <text x="242" y="30" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">Kasus-kongruens</text>
                    <text x="242" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">w starej kamienicy</text>
                    <text x="242" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">długą drogę (B)</text>
                    <text x="242" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">følger køn, tal &amp; kasus</text>
                </g>
                ${focusRing('neut_pl', 326, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'neut_pl' ? 'is-active' : ''}" data-filter="neut_pl" style="cursor:pointer;">
                    <rect x="326" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'neut_pl' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'neut_pl' ? '2.2' : '1.4'}"/>
                    <text x="400" y="30" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">Fokus &amp; participier</text>
                    <text x="400" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">sam szczyt ⟷ sam</text>
                    <text x="400" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">-ący (aktiv) · -ny (passiv)</text>
                    <text x="400" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">selve toppen vs. alene</text>
                </g>
                ${focusRing('grad', 484, 10, 146, 94)}
                <g class="hc-diag-box ${active === 'grad' ? 'is-active' : ''}" data-filter="grad" style="cursor:pointer;">
                    <rect x="484" y="10" width="146" height="94" rx="9" fill="#17202b" stroke="${active === 'grad' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'grad' ? '2.2' : '1.4'}"/>
                    <text x="557" y="30" text-anchor="middle" fill="#7ec4ce" font-size="11" font-weight="700">Grad &amp; grænse</text>
                    <text x="557" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">bardzo ⟷ zbyt</text>
                    <text x="557" y="69" text-anchor="middle" fill="#fca5a5" font-size="10">høj grad vs. over grænsen</text>
                    <text x="557" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">-szy · bardziej · naj-</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    } else if (catKey === 'adverbier') {
        const info = LECH_ADV_INFO[active] || (focus && LECH_ADV_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-adv-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske adverbier · Tempo, fase &amp; nuance</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en funktion for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 116" role="img" aria-label="Polske adverbier: tempo, fase og nuance">
                ${focusRing('sted', 10, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'sted' ? 'is-active' : ''}" data-filter="sted" style="cursor:pointer;">
                    <rect x="10" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'sted' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'sted' ? '2.2' : '1.4'}"/>
                    <text x="84" y="30" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Retning vs. sted</text>
                    <text x="84" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">dokąd ⟷ gdzie</text>
                    <text x="84" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">na dół ⟷ na dole</text>
                    <text x="84" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">bevægelse vs. position</text>
                </g>
                ${focusRing('tid', 168, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'tid' ? 'is-active' : ''}" data-filter="tid" style="cursor:pointer;">
                    <rect x="168" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'tid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'tid' ? '2.2' : '1.4'}"/>
                    <text x="242" y="30" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Tempo &amp; tidslinje</text>
                    <text x="242" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.6" font-weight="600">wkrótce ⟷ natychmiast</text>
                    <text x="242" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">nagle · do dziś → NU</text>
                    <text x="242" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">kort tidsrum vs. 0 ventetid</text>
                </g>
                ${focusRing('grad_maade', 326, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'grad_maade' ? 'is-active' : ''}" data-filter="grad_maade" style="cursor:pointer;">
                    <rect x="326" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'grad_maade' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'grad_maade' ? '2.2' : '1.4'}"/>
                    <text x="400" y="30" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Grad &amp; måde</text>
                    <text x="400" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">zbyt ⟷ bardzo</text>
                    <text x="400" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">uważnie · gwałtownie</text>
                    <text x="400" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">over grænsen vs. høj grad</text>
                </g>
                ${focusRing('smaaord', 484, 10, 146, 94)}
                <g class="hc-diag-box ${active === 'smaaord' ? 'is-active' : ''}" data-filter="smaaord" style="cursor:pointer;">
                    <rect x="484" y="10" width="146" height="94" rx="9" fill="#17202b" stroke="${active === 'smaaord' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'smaaord' ? '2.2' : '1.4'}"/>
                    <text x="557" y="30" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Fase-skift &amp; partikler</text>
                    <text x="557" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">już · jeszcze · wciąż</text>
                    <text x="557" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">dopiero · jednak · nawet</text>
                    <text x="557" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">forventning &amp; tidsskift</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    } else if (catKey === 'sammenhaeng') {
        const info = LECH_CONN_INFO[active] || (focus && LECH_CONN_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-conn-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske sammenhængsord · Præmis, indrømmelse &amp; irrealis</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en funktion for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 116" role="img" aria-label="Polske sammenhængsord: præmis, indrømmelse og irrealis">
                ${focusRing('tid', 10, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'tid' ? 'is-active' : ''}" data-filter="tid" style="cursor:pointer;">
                    <rect x="10" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'tid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'tid' ? '2.2' : '1.4'}"/>
                    <text x="84" y="30" text-anchor="middle" fill="#c4b5fd" font-size="11" font-weight="700">Tidsgrænse</text>
                    <text x="84" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">zanim (før) ⟷ gdy</text>
                    <text x="84" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">dopóki (så længe)</text>
                    <text x="84" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">rækkefølge &amp; varighed</text>
                </g>
                ${focusRing('modsaetning', 168, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'modsaetning' ? 'is-active' : ''}" data-filter="modsaetning" style="cursor:pointer;">
                    <rect x="168" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'modsaetning' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'modsaetning' ? '2.2' : '1.4'}"/>
                    <text x="242" y="30" text-anchor="middle" fill="#c4b5fd" font-size="11" font-weight="700">Indrømmelse</text>
                    <text x="242" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">mimo że · chociaż</text>
                    <text x="242" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">podczas gdy · natomiast</text>
                    <text x="242" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">på trods af forventning</text>
                </g>
                ${focusRing('aarsag', 326, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'aarsag' ? 'is-active' : ''}" data-filter="aarsag" style="cursor:pointer;">
                    <rect x="326" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'aarsag' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'aarsag' ? '2.2' : '1.4'}"/>
                    <text x="400" y="30" text-anchor="middle" fill="#c4b5fd" font-size="11" font-weight="700">Præmis &amp; hensigt</text>
                    <text x="400" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.6" font-weight="600">skoro ⟷ ponieważ</text>
                    <text x="400" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">dlatego · aby (formål)</text>
                    <text x="400" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">kendt præmis vs. ny årsag</text>
                </g>
                ${focusRing('tilfoejelse', 484, 10, 146, 94)}
                <g class="hc-diag-box ${active === 'tilfoejelse' ? 'is-active' : ''}" data-filter="tilfoejelse" style="cursor:pointer;">
                    <rect x="484" y="10" width="146" height="94" rx="9" fill="#17202b" stroke="${active === 'tilfoejelse' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'tilfoejelse' ? '2.2' : '1.4'}"/>
                    <text x="557" y="30" text-anchor="middle" fill="#c4b5fd" font-size="11" font-weight="700">Irrealis &amp; kobling</text>
                    <text x="557" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">jakby (+ datid)</text>
                    <text x="557" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">oraz · ani ... ani</text>
                    <text x="557" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">som om · formel kobling</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    }
}

const BAZ_NOUN_INFO = {
    mask: {
        label: 'Hankøn (person vs. ting)',
        descPl: 'Rzeczowniki rodzaju męskiego kończą się na spółgłoskę (potwór, cień, kamień). Rzeczowniki żywotne mają biernik równy dopełniaczowi (zobaczyć potwora).',
        descDa: 'Hankønsord ender på konsonant (potwór, cień, kamień). Levende væsner får genitiv-endelse i akkusativ (zobaczyć potwora), mens ting beholder grundformen.'
    },
    fem: {
        label: 'Hunkøn i lokativ (-e / -i / -y)',
        descPl: 'Rzeczowniki żeńskie (-a: piwnica, ulica, Warszawa) zmieniają końcówkę w miejscowniku: w piwnicy, na ulicy, w Warszawie.',
        descDa: 'Hunkønsord på -a (piwnica, ulica, Warszawa) skifter endelse i lokativ efter w/na: w piwnicy, na ulicy, w Warszawie.'
    },
    neut: {
        label: 'Intetkøn (-o / -e)',
        descPl: 'Rzeczowniki nijakie kończą się na -o lub -e (lustro, spojrzenie, miasto). W miejscowniku: w lustrze; w narzędniku: spojrzeniem.',
        descDa: 'Intetkønsord ender på -o eller -e (lustro, spojrzenie, miasto). I lokativ: w lustrze; i instrumentalis: spojrzeniem.'
    },
    kasus: {
        label: 'Sted, retning & nægtelse',
        descPl: 'Miejsce wymaga miejscownika (w piwnicy, w biurze), kierunek ruchu - dopełniacza z »do« (do piwnicy, do biura), a zdanie przeczące zmienia biernik w dopełniacz (nie zaznamy spokoju).',
        descDa: 'Fast sted bruger lokativ (w piwnicy, w biurze), bevægelse mod et sted bruger »do« + genitiv (do piwnicy, do biura), og nægtelse skifter objektet til genitiv (nie zaznamy spokoju).'
    }
};

const BAZ_VERB_INFO = {
    datid: {
        label: 'Datid · Aspekt & køn',
        descPl: 'Aspekt niedokonany opisuje proces lub powtarzalność (spojrzenie zamieniało, chodziła), a dokonany - pojedynczy fakt lub zwrot (zszedł, pokonał). Końcówki pokazują køn i tal: -ł/-ła/-ło, -li (męskoos.) / -ły.',
        descDa: 'Imperfektiv (NDK) beskriver forløb eller gentagelse (zamieniało, chodziła), mens perfektiv (DK) markerer en afsluttet hændelse (zszedł, pokonał). Flertal skelner mellem -li (med mænd) og -ły (uden mænd).'
    },
    nutid: {
        label: 'Nutid · Tilstand & direkte tale',
        descPl: 'Czas teraźniejszy wyraża stan trwający teraz lub powtarzający się: siedzi, boi się, patrzy.',
        descDa: 'Nutid udtrykker det, der står på lige nu eller gælder generelt: siedzi (sidder), boi się (er bange), patrzy (kigger).'
    },
    fremtid: {
        label: 'Fremtid · Resultat vs. forløb',
        descPl: 'Czas przyszły dokonany (napisze, pokona) zapowiada ukończony rezultat; niedokonany złożony (będzie pisał) koncentruje się na samym procesie w przyszłości.',
        descDa: 'Perfektiv fremtid (napisze, pokona) fokuserer på det afsluttede resultat, mens sammensat imperfektiv fremtid (będzie pisał) fokuserer på selve aktiviteten/forløbet.'
    }
};

const BAZ_ADJ_INFO = {
    masc: {
        label: 'Hankøn (-y / -i)',
        descPl: 'Przymiotnik rodzaju męskiego kończy się na -y lub -i (mądry, odważny, zimny) i odmienia się przez przypadki razem z rzeczownikiem (wielkiego, ciemnym).',
        descDa: 'Hankønsadjektiver ender på -y eller -i (mądry, odważny, zimny) og bøjes i kasus sammen med substantivet (wielkiego, ciemnym).'
    },
    fem: {
        label: 'Hunkøn (-a → -ej)',
        descPl: 'W mianowniku przymiotnik żeński ma -a (głęboka, mroczna piwnica), a w miejscowniku i dopełniaczu - -ej (w zimnej piwnicy).',
        descDa: 'I grundformen har hunkønsadjektiver -a (głęboka, mroczna piwnica), men i lokativ og genitiv får de -ej (w zimnej piwnicy).'
    },
    neut_pl: {
        label: 'Intetkøn, flertal & participier (-ący)',
        descPl: 'Intetkøn i flertal (niemęskoos.) mają -e (ciemne ulice, błyszczące oczy). Imiesłowy na -ący/-ące (przerażające, interesującą) działają jak aktywne przymiotniki.',
        descDa: 'Intetkøn og ikke-hankøn flertal ender på -e (ciemne ulice, błyszczące oczy). Participier på -ący/-ące (przerażające, interesującą) fungerer som aktive tillægsord.'
    },
    grad: {
        label: 'Simpel vs. sammensat gradbøjning',
        descPl: 'Krótkie przymiotniki stopniują się końcówką -szy / naj- (najostrzejszy), a długie lub wielosylabowe - opisowo przez bardziej / najbardziej (bardziej niebezpieczne).',
        descDa: 'Korte adjektiver gradbøjes med endelse -szy / naj- (najostrzejszy), mens lange/flerstavede adjektiver gradbøjes med bardziej / najbardziej (bardziej niebezpieczne).'
    }
};

const BAZ_ADV_INFO = {
    sted: {
        label: 'Retning vs. statisk sted',
        descPl: 'Kierunek ruchu: na dół, do środka, dokąd; statyczne położenie: na dole, w środku, gdzie.',
        descDa: 'Polsk skelner præcist mellem bevægelsesretning (na dół, do środka, dokąd) og statisk sted (na dole, w środku, gdzie).'
    },
    tid: {
        label: 'Tid & tidsafstand (temu)',
        descPl: 'Wyrażenia czasu wskazują dystans w przeszłości (dawno temu, trzy lata temu), nagłość (nagle) lub moment przełomu (wreszcie).',
        descDa: 'Tidsadverbier angiver afstand i fortiden (dawno temu, trzy lata temu = for tre år siden), pludselighed (nagle) eller forløsning (wreszcie).'
    },
    grad_maade: {
        label: 'Grad & måde (-o / -e)',
        descPl: 'Przysłówki sposobu tworzone od przymiotników kończą się na -o lub -e (cicho, ostrożnie, uważnie) i opisują, jak przebiega czynność.',
        descDa: 'Mådesadverbier dannes af adjektiver med -o eller -e (cicho, ostrożnie, uważnie) og viser hvordan handlingen udføres.'
    },
    smaaord: {
        label: 'Partikler & fokus (nawet)',
        descPl: 'Partykuły zmieniają siłę lub oczekiwanie: »nawet« (selv / ikke engang) wzmacnia skrajny przykład, a »jednak« wprowadza zwrot.',
        descDa: 'Partikler skifter fokus og forventning: »nawet« (selv / ikke engang) forstærker det yderste eksempel, mens »jednak« markerer et skift.'
    }
};

const BAZ_CONN_INFO = {
    tid: {
        label: 'Tid & varighed (dopóki)',
        descPl: '»Dopóki« bez przeczenia znaczy »så længe« (dopóki pada deszcz), a z przeczeniem »dopóki nie« - »indtil«. »Kiedy« i »zanim« porządkują zdarzenia.',
        descDa: '»Dopóki« uden nægtelse betyder »så længe« (dopóki pada deszcz), mens »dopóki nie« betyder »indtil«. »Kiedy« og »zanim« placerer handlinger i tid.'
    },
    modsaetning: {
        label: 'Indrømmelse & kontrast',
        descPl: '»Chociaż« i »mimo że« wprowadzają przyzwolenie (handlingen sker på trods af forhindringen), a »ale« - zwykły kontrast.',
        descDa: '»Chociaż« og »mimo że« udtrykker indrømmelse (selvom - resultatet sker trods modstand), mens »ale« er almindelig kontrast.'
    },
    aarsag: {
        label: 'Årsag, følge & formål',
        descPl: '»Ponieważ / bo« wskazują przyczynę (← hvorfor?), »więc / dlatego« - skutek (→ følge), a »żeby / aby« - cel działania (for at).',
        descDa: '»Ponieważ / bo« angiver årsag (← hvorfor?), »więc / dlatego« angiver følge (→ resultat), og »żeby / aby« angiver formål (for at).'
    },
    tilfoejelse: {
        label: 'Tilføjelse & kobling',
        descPl: '»I« oraz »oraz« łączą równorzędne elementy, a »ani ... ani« wyklucza obie możliwości.',
        descDa: '»I« og »oraz« forbinder ligestillede led, mens »ani ... ani« (hverken ... eller) udelukker begge muligheder.'
    }
};

function renderBazyliszekGrammarDiagram({
    wrap,
    catKey,
    focus,
    activeFilter,
    collectMatches
}) {
    const active = activeFilter || '';
    const focusRing = (key, x, y, w, h) => (focus === key
        ? `<rect class="hc-diagram-focus-ring" x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="12" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5,3"/>`
        : '');

    if (catKey === 'substantiver') {
        const info = BAZ_NOUN_INFO[active] || (focus && BAZ_NOUN_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-noun-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske substantiver · Køn, sted vs. retning &amp; nægtelse</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en boks for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 116" role="img" aria-label="Polske substantiver i Bazyliszek">
                ${focusRing('mask', 10, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'mask' ? 'is-active' : ''}" data-filter="mask" style="cursor:pointer;">
                    <rect x="10" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'mask' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'mask' ? '2.2' : '1.4'}"/>
                    <text x="84" y="30" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">Hankøn (konsonant)</text>
                    <text x="84" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">potwór · kamień</text>
                    <text x="84" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">potwora (levende B)</text>
                    <text x="84" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">levende vs. ting</text>
                </g>
                ${focusRing('fem', 168, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'fem' ? 'is-active' : ''}" data-filter="fem" style="cursor:pointer;">
                    <rect x="168" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'fem' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'fem' ? '2.2' : '1.4'}"/>
                    <text x="242" y="30" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">Hunkøn (-a → lok.)</text>
                    <text x="242" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">piwnica → w piwnicy</text>
                    <text x="242" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">ulica → na ulicy</text>
                    <text x="242" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">w Warszawie · kawiarni</text>
                </g>
                ${focusRing('neut', 326, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'neut' ? 'is-active' : ''}" data-filter="neut" style="cursor:pointer;">
                    <rect x="326" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'neut' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'neut' ? '2.2' : '1.4'}"/>
                    <text x="400" y="30" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">Intetkøn (-o / -e)</text>
                    <text x="400" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">lustro · spojrzenie</text>
                    <text x="400" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">w lustrze · spojrzeniem</text>
                    <text x="400" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">lokativ &amp; instrumentalis</text>
                </g>
                ${focusRing('kasus', 484, 10, 146, 94)}
                <g class="hc-diag-box ${active === 'kasus' ? 'is-active' : ''}" data-filter="kasus" style="cursor:pointer;">
                    <rect x="484" y="10" width="146" height="94" rx="9" fill="#17202b" stroke="${active === 'kasus' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'kasus' ? '2.2' : '1.4'}"/>
                    <text x="557" y="30" text-anchor="middle" fill="#7ec4ce" font-size="11" font-weight="700">Sted, retning &amp; nie</text>
                    <text x="557" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.6" font-weight="600">w piwnicy ⟷ do piwnicy</text>
                    <text x="557" y="69" text-anchor="middle" fill="#fca5a5" font-size="10">nie + genitiv (spokoju)</text>
                    <text x="557" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">Msc (sted) · D (do / nie)</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    } else if (catKey === 'verber') {
        const info = BAZ_VERB_INFO[active] || (focus && BAZ_VERB_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-verb-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske verber · Aspekt i datid &amp; fremtid</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en tid for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 116" role="img" aria-label="Polske verber i Bazyliszek">
                <line x1="36" y1="58" x2="604" y2="58" stroke="#334155" stroke-width="2" stroke-dasharray="4,4"/>
                ${focusRing('datid', 12, 10, 212, 94)}
                <g class="hc-diag-box ${active === 'datid' ? 'is-active' : ''}" data-filter="datid" style="cursor:pointer;">
                    <rect x="12" y="10" width="212" height="94" rx="9" fill="#17202b" stroke="${active === 'datid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'datid' ? '2.2' : '1.4'}"/>
                    <text x="118" y="30" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="700">← Datid · Aspekt &amp; -li/-ły</text>
                    <text x="118" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">zamieniało (NDK) ⟷ zszedł (DK)</text>
                    <text x="118" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">-ła (ulica) · -ły (kamienice)</text>
                    <text x="118" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">gentagelse vs. enkel hændelse</text>
                </g>
                ${focusRing('nutid', 238, 10, 178, 94)}
                <g class="hc-diag-box ${active === 'nutid' ? 'is-active' : ''}" data-filter="nutid" style="cursor:pointer;">
                    <rect x="238" y="10" width="178" height="94" rx="9" fill="#17202b" stroke="${active === 'nutid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'nutid' ? '2.2' : '1.4'}"/>
                    <text x="327" y="30" text-anchor="middle" fill="#fde047" font-size="11" font-weight="700">• Nutid (nu / tilstand)</text>
                    <text x="327" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">siedzi · boi się · patrzy</text>
                    <text x="327" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">direkte tale &amp; fakta</text>
                    <text x="327" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">det der foregår nu</text>
                </g>
                ${focusRing('fremtid', 430, 10, 198, 94)}
                <g class="hc-diag-box ${active === 'fremtid' ? 'is-active' : ''}" data-filter="fremtid" style="cursor:pointer;">
                    <rect x="430" y="10" width="198" height="94" rx="9" fill="#17202b" stroke="${active === 'fremtid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'fremtid' ? '2.2' : '1.4'}"/>
                    <text x="529" y="30" text-anchor="middle" fill="#7ec4ce" font-size="11" font-weight="700">Fremtid · DK vs. NDK →</text>
                    <text x="529" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">napisze (DK) ⟷ będzie pisał</text>
                    <text x="529" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">resultat vs. igangværende proces</text>
                    <text x="529" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">perfektiv vs. sammensat</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    } else if (catKey === 'adjektiver') {
        const info = BAZ_ADJ_INFO[active] || (focus && BAZ_ADJ_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-adj-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske adjektiver · Kasus, participier &amp; gradbøjning</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en form for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 116" role="img" aria-label="Polske adjektiver i Bazyliszek">
                ${focusRing('masc', 10, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'masc' ? 'is-active' : ''}" data-filter="masc" style="cursor:pointer;">
                    <rect x="10" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'masc' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'masc' ? '2.2' : '1.4'}"/>
                    <text x="84" y="30" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">Hankøn (-y / -i)</text>
                    <text x="84" y="52" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">odważny · zimny</text>
                    <text x="84" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">wielkiego · ciemnym</text>
                    <text x="84" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">bøjes i kasus</text>
                </g>
                ${focusRing('fem', 168, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'fem' ? 'is-active' : ''}" data-filter="fem" style="cursor:pointer;">
                    <rect x="168" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'fem' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'fem' ? '2.2' : '1.4'}"/>
                    <text x="242" y="30" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">Hunkøn (-a → -ej)</text>
                    <text x="242" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">mroczna piwnica</text>
                    <text x="242" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">w zimnej piwnicy</text>
                    <text x="242" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">lokativ / genitiv: -ej</text>
                </g>
                ${focusRing('neut_pl', 326, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'neut_pl' ? 'is-active' : ''}" data-filter="neut_pl" style="cursor:pointer;">
                    <rect x="326" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'neut_pl' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'neut_pl' ? '2.2' : '1.4'}"/>
                    <text x="400" y="30" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">Flt. &amp; participier</text>
                    <text x="400" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.6" font-weight="600">przerażające · błyszczące</text>
                    <text x="400" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">-ący / -ące (aktiv)</text>
                    <text x="400" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">intetkøn &amp; flertal (-e)</text>
                </g>
                ${focusRing('grad', 484, 10, 146, 94)}
                <g class="hc-diag-box ${active === 'grad' ? 'is-active' : ''}" data-filter="grad" style="cursor:pointer;">
                    <rect x="484" y="10" width="146" height="94" rx="9" fill="#17202b" stroke="${active === 'grad' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'grad' ? '2.2' : '1.4'}"/>
                    <text x="557" y="30" text-anchor="middle" fill="#7ec4ce" font-size="11" font-weight="700">Gradbøjning</text>
                    <text x="557" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.6" font-weight="600">najostrzejszy (simpel)</text>
                    <text x="557" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">bardziej niebezpieczne</text>
                    <text x="557" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">kort (-szy) vs. lang (bardziej)</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    } else if (catKey === 'adverbier') {
        const info = BAZ_ADV_INFO[active] || (focus && BAZ_ADV_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-adv-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske adverbier · Retning vs. sted, tid &amp; partikler</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en rolle for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 116" role="img" aria-label="Polske adverbier i Bazyliszek">
                ${focusRing('sted', 10, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'sted' ? 'is-active' : ''}" data-filter="sted" style="cursor:pointer;">
                    <rect x="10" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'sted' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'sted' ? '2.2' : '1.4'}"/>
                    <text x="84" y="30" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Retning vs. sted</text>
                    <text x="84" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">na dół ⟷ na dole</text>
                    <text x="84" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">do środka ⟷ w środku</text>
                    <text x="84" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">dokąd (retning) ⟷ gdzie</text>
                </g>
                ${focusRing('tid', 168, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'tid' ? 'is-active' : ''}" data-filter="tid" style="cursor:pointer;">
                    <rect x="168" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'tid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'tid' ? '2.2' : '1.4'}"/>
                    <text x="242" y="30" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Tid &amp; tidsafstand</text>
                    <text x="242" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">dawno / trzy lata temu</text>
                    <text x="242" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">nagle · wreszcie</text>
                    <text x="242" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">temu = for ... siden</text>
                </g>
                ${focusRing('grad_maade', 326, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'grad_maade' ? 'is-active' : ''}" data-filter="grad_maade" style="cursor:pointer;">
                    <rect x="326" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'grad_maade' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'grad_maade' ? '2.2' : '1.4'}"/>
                    <text x="400" y="30" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Grad &amp; måde</text>
                    <text x="400" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">cicho · ostrożnie</text>
                    <text x="400" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">uważnie · spokojnie</text>
                    <text x="400" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">adjektiv → -o / -e</text>
                </g>
                ${focusRing('smaaord', 484, 10, 146, 94)}
                <g class="hc-diag-box ${active === 'smaaord' ? 'is-active' : ''}" data-filter="smaaord" style="cursor:pointer;">
                    <rect x="484" y="10" width="146" height="94" rx="9" fill="#17202b" stroke="${active === 'smaaord' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'smaaord' ? '2.2' : '1.4'}"/>
                    <text x="557" y="30" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Partikler &amp; fokus</text>
                    <text x="557" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">nawet · jednak</text>
                    <text x="557" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">wcale · już · jeszcze</text>
                    <text x="557" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">forstærkelse &amp; nuance</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    } else if (catKey === 'sammenhaeng') {
        const info = BAZ_CONN_INFO[active] || (focus && BAZ_CONN_INFO[focus]) || null;
        const matched = active ? collectMatches('pl-conn-cat', active) : [];
        wrap.innerHTML = `
            <div class="hc-verb-diagram-head">
                <span class="hc-verb-diagram-title">Polske sammenhængsord · Varighed, indrømmelse &amp; formål</span>
                <span class="hc-verb-diagram-hint">${active ? 'Klik igen for at vise alle' : 'Klik på en funktion for at fremhæve i teksten'}</span>
            </div>
            <svg class="hc-verb-diagram-svg" viewBox="0 0 640 116" role="img" aria-label="Polske sammenhængsord i Bazyliszek">
                ${focusRing('tid', 10, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'tid' ? 'is-active' : ''}" data-filter="tid" style="cursor:pointer;">
                    <rect x="10" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'tid' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'tid' ? '2.2' : '1.4'}"/>
                    <text x="84" y="30" text-anchor="middle" fill="#c4b5fd" font-size="11" font-weight="700">Tid &amp; varighed</text>
                    <text x="84" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">dopóki (så længe)</text>
                    <text x="84" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">dopóki nie (indtil)</text>
                    <text x="84" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">kiedy · zanim</text>
                </g>
                ${focusRing('modsaetning', 168, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'modsaetning' ? 'is-active' : ''}" data-filter="modsaetning" style="cursor:pointer;">
                    <rect x="168" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'modsaetning' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'modsaetning' ? '2.2' : '1.4'}"/>
                    <text x="242" y="30" text-anchor="middle" fill="#c4b5fd" font-size="11" font-weight="700">Indrømmelse</text>
                    <text x="242" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">chociaż · mimo że</text>
                    <text x="242" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">ale · a (kontrast)</text>
                    <text x="242" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">selvom (trods modstand)</text>
                </g>
                ${focusRing('aarsag', 326, 10, 148, 94)}
                <g class="hc-diag-box ${active === 'aarsag' ? 'is-active' : ''}" data-filter="aarsag" style="cursor:pointer;">
                    <rect x="326" y="10" width="148" height="94" rx="9" fill="#17202b" stroke="${active === 'aarsag' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'aarsag' ? '2.2' : '1.4'}"/>
                    <text x="400" y="30" text-anchor="middle" fill="#c4b5fd" font-size="11" font-weight="700">Årsag &amp; formål</text>
                    <text x="400" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.6" font-weight="600">ponieważ · bo ←</text>
                    <text x="400" y="69" text-anchor="middle" fill="#fbbf24" font-size="10">więc → · żeby (for at)</text>
                    <text x="400" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">årsag · følge · hensigt</text>
                </g>
                ${focusRing('tilfoejelse', 484, 10, 146, 94)}
                <g class="hc-diag-box ${active === 'tilfoejelse' ? 'is-active' : ''}" data-filter="tilfoejelse" style="cursor:pointer;">
                    <rect x="484" y="10" width="146" height="94" rx="9" fill="#17202b" stroke="${active === 'tilfoejelse' ? '#7ec4ce' : '#334155'}" stroke-width="${active === 'tilfoejelse' ? '2.2' : '1.4'}"/>
                    <text x="557" y="30" text-anchor="middle" fill="#c4b5fd" font-size="11" font-weight="700">Tilføjelse</text>
                    <text x="557" y="52" text-anchor="middle" fill="#e2e8f0" font-size="10.8" font-weight="600">i · oraz</text>
                    <text x="557" y="69" text-anchor="middle" fill="#7ec4ce" font-size="10">ani ... ani</text>
                    <text x="557" y="90" text-anchor="middle" fill="#94a3b8" font-size="9.5">binder led sammen</text>
                </g>
            </svg>
            ${buildExplainBox(info, matched)}
        `;
    }
}

export function renderPolishGrammarDiagram({
    storyId,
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

    if (storyId === 'lech_czech_rus') {
        renderLechGrammarDiagram({ wrap, catKey, focus, activeFilter, collectMatches });
        wrap.querySelectorAll('.hc-diag-box').forEach(box => {
            box.onclick = () => {
                const val = box.dataset.filter;
                if (onSelectFilter) onSelectFilter(activeFilter === val ? null : val);
            };
        });
        return wrap;
    }

    if (storyId === 'bazyliszek') {
        renderBazyliszekGrammarDiagram({ wrap, catKey, focus, activeFilter, collectMatches });
        wrap.querySelectorAll('.hc-diag-box').forEach(box => {
            box.onclick = () => {
                const val = box.dataset.filter;
                if (onSelectFilter) onSelectFilter(activeFilter === val ? null : val);
            };
        });
        return wrap;
    }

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
