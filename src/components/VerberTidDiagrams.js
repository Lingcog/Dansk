/**
 * VerberTidDiagrams.js
 * Rene, tekstfattige nordiske SVG-billedskemaer til "Er / var / har været? (Verber)".
 * Understøtter live tilstandsskift og fejl-spejling på tværs af alle 5 trin.
 */

const C = {
  bg: '#0f151d',
  card: '#151a21',
  line: 'rgba(203, 213, 225, 0.28)',
  muted: '#94a3b8',
  text: '#f8fafc',
  petrol: '#4c9ba6',
  petrolLight: '#7ec4ce',
  petrolDark: '#2b6e78',
  verbRed: '#c94a57',
  verbRedBg: 'rgba(143, 36, 50, 0.35)',
  err: '#f87171',
  errBg: 'rgba(239, 68, 68, 0.16)',
  ok: '#4ade80'
};

/**
 * Trin 1: De 4 tider på én linje (+ høflig datid)
 * active: 'nutid' | 'datid' | 'foernutid' | 'foerdatid' | 'hoeflig'
 */
export function renderTidslinje4Svg(active = 'nutid', errorNote = '') {
  const isN = active === 'nutid';
  const isD = active === 'datid';
  const isFN = active === 'foernutid';
  const isFD = active === 'foerdatid';
  const isH = active === 'hoeflig';

  return `
    <svg viewBox="0 0 640 205" width="100%" style="display:block; max-height:220px;" role="img" aria-label="Tidslinje med de 4 tider">
      <defs>
        <marker id="vtArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="${C.line}"/>
        </marker>
        <marker id="vtArrowPetrol" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="${C.petrolLight}"/>
        </marker>
      </defs>

      <!-- Hovedtidslinje -->
      <line x1="36" y1="138" x2="604" y2="138" stroke="${C.line}" stroke-width="2.5" marker-end="url(#vtArrow)" />
      <text x="40" y="164" fill="${C.muted}" font-size="11" font-weight="700">FORTID</text>
      <text x="546" y="164" fill="${C.muted}" font-size="11" font-weight="700">FREMTID</text>

      <!-- NU-søjle (referencepunkt) -->
      <line x1="450" y1="32" x2="450" y2="152" stroke="${isN ? C.petrolLight : 'rgba(203,213,225,0.22)'}" stroke-width="${isN ? 3 : 1.5}" stroke-dasharray="${isN ? 'none' : '4 4'}" />
      <circle cx="450" cy="138" r="${isN ? 11 : 7}" fill="${isN ? C.petrolDark : C.bg}" stroke="${isN ? C.petrolLight : C.muted}" stroke-width="2.5" />
      <text x="450" y="24" text-anchor="middle" fill="${isN ? C.petrolLight : C.muted}" font-size="12" font-weight="800">NU</text>
      ${isN ? `
        <rect x="394" y="42" width="112" height="28" rx="8" fill="${C.petrolDark}" stroke="${C.petrolLight}" stroke-width="1.5" />
        <text x="450" y="60" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">kører</text>
      ` : ''}

      <!-- 2. DATID: Lukket punkt i fortiden -->
      <g opacity="${isD ? 1 : 0.35}">
        <circle cx="245" cy="138" r="${isD ? 11 : 7}" fill="${isD ? C.verbRed : C.bg}" stroke="${isD ? '#fff' : C.muted}" stroke-width="2.5" />
        <line x1="318" y1="112" x2="318" y2="154" stroke="${isD ? C.verbRed : C.muted}" stroke-width="2" stroke-dasharray="3 3" />
        <rect x="195" y="78" width="100" height="28" rx="8" fill="${isD ? C.verbRedBg : C.card}" stroke="${isD ? C.verbRed : C.line}" stroke-width="1.5" />
        <text x="245" y="96" text-anchor="middle" fill="${isD ? '#fff' : C.muted}" font-size="12" font-weight="800">kørte</text>
        <text x="245" y="164" text-anchor="middle" fill="${isD ? '#fecaca' : C.muted}" font-size="10.5" font-weight="700">Afsluttet punkt</text>
      </g>

      <!-- 3. FØRNUTID: Bro fra fortid ind i NU -->
      <g opacity="${isFN ? 1 : 0.3}">
        <path d="M 270 132 Q 360 66 440 130" fill="none" stroke="${isFN ? C.petrolLight : C.muted}" stroke-width="${isFN ? 3.5 : 2}" marker-end="url(#vtArrowPetrol)" />
        <rect x="305" y="48" width="110" height="28" rx="8" fill="${isFN ? C.petrolDark : C.card}" stroke="${isFN ? C.petrolLight : C.line}" stroke-width="1.5" />
        <text x="360" y="66" text-anchor="middle" fill="${isFN ? '#fff' : C.muted}" font-size="12" font-weight="800">har kørt</text>
      </g>

      <!-- 4. FØRDATID: Før et andet punkt i fortiden -->
      <g opacity="${isFD ? 1 : 0.3}">
        <circle cx="105" cy="138" r="${isFD ? 10 : 6}" fill="${isFD ? C.petrolDark : C.bg}" stroke="${isFD ? C.petrolLight : C.muted}" stroke-width="2" />
        <path d="M 115 132 Q 175 88 234 131" fill="none" stroke="${isFD ? C.petrolLight : C.muted}" stroke-width="${isFD ? 3 : 1.8}" stroke-dasharray="6 4" marker-end="url(#vtArrowPetrol)" />
        <rect x="64" y="54" width="118" height="28" rx="8" fill="${isFD ? C.petrolDark : C.card}" stroke="${isFD ? C.petrolLight : C.line}" stroke-width="1.5" />
        <text x="123" y="72" text-anchor="middle" fill="${isFD ? '#fff' : C.muted}" font-size="12" font-weight="800">havde kørt</text>
        <text x="105" y="164" text-anchor="middle" fill="${isFD ? C.petrolLight : C.muted}" font-size="10.5" font-weight="700">Før-før</text>
      </g>

      <!-- HØFLIG DATID: Blød social afstand ved NU -->
      ${isH ? `
        <path d="M 450 132 Q 495 72 548 110" fill="none" stroke="${C.petrolLight}" stroke-width="2.5" stroke-dasharray="5 4" />
        <rect x="468" y="44" width="150" height="30" rx="9" fill="${C.petrolDark}" stroke="${C.petrolLight}" stroke-width="1.5" />
        <text x="543" y="63" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">Jeg ville lige spørge...</text>
        <text x="543" y="92" text-anchor="middle" fill="${C.petrolLight}" font-size="10.5" font-weight="700">Blød høflig afstand nu</text>
      ` : ''}

      ${errorNote ? `
        <rect x="40" y="175" width="560" height="24" rx="7" fill="${C.errBg}" stroke="${C.err}" stroke-width="1" />
        <text x="320" y="191" text-anchor="middle" fill="${C.err}" font-size="11" font-weight="700">${errorNote}</text>
      ` : ''}
    </svg>
  `;
}

/**
 * Trin 2: Punktet (datid) vs. Broen (førnutid)
 * mode: 'punkt' | 'bro'
 */
export function renderPunktBroSvg(mode = 'punkt', errorNote = '') {
  const isPunkt = mode === 'punkt';
  const isBro = mode === 'bro';

  return `
    <svg viewBox="0 0 640 198" width="100%" style="display:block; max-height:215px;" role="img" aria-label="Punktet mod broen">
      <!-- Tidslinje -->
      <line x1="40" y1="132" x2="600" y2="132" stroke="${C.line}" stroke-width="2.5" />
      <circle cx="485" cy="132" r="9" fill="${isBro ? C.petrolDark : C.bg}" stroke="${isBro ? C.petrolLight : C.muted}" stroke-width="2.5" />
      <text x="485" y="158" text-anchor="middle" fill="${isBro ? C.petrolLight : C.muted}" font-size="12" font-weight="800">NU</text>

      <!-- PUNKTET (Datid) -->
      <g opacity="${isPunkt ? 1 : 0.28}">
        <circle cx="175" cy="132" r="14" fill="${C.verbRed}" stroke="#fff" stroke-width="2.5" />
        <!-- Mur mellem fortid og nu -->
        <line x1="330" y1="68" x2="330" y2="150" stroke="${C.verbRed}" stroke-width="3" stroke-dasharray="6 4" />
        <rect x="85" y="42" width="180" height="44" rx="10" fill="${C.verbRedBg}" stroke="${C.verbRed}" stroke-width="1.5" />
        <text x="175" y="61" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">PUNKTET · Datid</text>
        <text x="175" y="77" text-anchor="middle" fill="#fecaca" font-size="10.5" font-weight="600">i går · i 2022 · lukket tid</text>
      </g>

      <!-- BROEN (Førnutid) -->
      <g opacity="${isBro ? 1 : 0.28}">
        <circle cx="215" cy="132" r="7" fill="${C.petrolDark}" stroke="${C.petrolLight}" stroke-width="2" />
        <path d="M 222 128 Q 350 48 475 126" fill="none" stroke="${C.petrolLight}" stroke-width="4" />
        <line x1="295" y1="132" x2="295" y2="96" stroke="${C.petrol}" stroke-width="2" />
        <line x1="350" y1="132" x2="350" y2="88" stroke="${C.petrol}" stroke-width="2" />
        <line x1="405" y1="132" x2="405" y2="96" stroke="${C.petrol}" stroke-width="2" />
        <rect x="260" y="24" width="210" height="44" rx="10" fill="${C.petrolDark}" stroke="${C.petrolLight}" stroke-width="1.5" />
        <text x="365" y="43" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">BROEN · Førnutid (har/er)</text>
        <text x="365" y="59" text-anchor="middle" fill="#e2f5f7" font-size="10.5" font-weight="600">i dag · i 3 år · stadig gyldigt nu</text>
      </g>

      ${errorNote ? `
        <rect x="40" y="168" width="560" height="24" rx="7" fill="${C.errBg}" stroke="${C.err}" stroke-width="1" />
        <text x="320" y="184" text-anchor="middle" fill="${C.err}" font-size="11" font-weight="700">${errorNote}</text>
      ` : ''}
    </svg>
  `;
}

/**
 * Trin 3: Tidsudtryk der styrer tiden (i + -s bagud, på fremad, nutid som fremtid)
 * mode: 'bagud' | 'fremad' | 'nutid_fremtid'
 */
export function renderTidsudtrykSvg(mode = 'bagud', errorNote = '') {
  const isBack = mode === 'bagud';
  const isFwd = mode === 'fremad';
  const isNF = mode === 'nutid_fremtid';

  return `
    <svg viewBox="0 0 640 198" width="100%" style="display:block; max-height:215px;" role="img" aria-label="Ugespejl og fremtidspil">
      <defs>
        <marker id="vtArrL" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="${C.verbRed}"/>
        </marker>
        <marker id="vtArrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="${C.petrolLight}"/>
        </marker>
      </defs>

      <!-- Midterlinje NU -->
      <line x1="320" y1="24" x2="320" y2="152" stroke="${C.line}" stroke-width="2" stroke-dasharray="4 4" />
      <circle cx="320" cy="122" r="10" fill="${C.card}" stroke="#fff" stroke-width="2.5" />
      <text x="320" y="150" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">NU (i dag)</text>

      <!-- BAGUD: i + -s (datid) -->
      <g opacity="${isBack ? 1 : 0.28}">
        <path d="M 304 122 L 130 122" stroke="${C.verbRed}" stroke-width="3.5" marker-end="url(#vtArrL)" />
        <rect x="44" y="42" width="212" height="52" rx="11" fill="${C.verbRedBg}" stroke="${C.verbRed}" stroke-width="1.5" />
        <text x="150" y="64" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">i mandags (-s)</text>
        <text x="150" y="82" text-anchor="middle" fill="#fecaca" font-size="11" font-weight="600">Fortid → kræver DATID</text>
      </g>

      <!-- FREMAD: på + ugedag (nutid/fremtid) -->
      <g opacity="${isFwd ? 1 : 0.28}">
        <path d="M 336 122 L 510 122" stroke="${C.petrolLight}" stroke-width="3.5" marker-end="url(#vtArrR)" />
        <rect x="384" y="42" width="212" height="52" rx="11" fill="${C.petrolDark}" stroke="${C.petrolLight}" stroke-width="1.5" />
        <text x="490" y="64" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">på mandag</text>
        <text x="490" y="82" text-anchor="middle" fill="#e2f5f7" font-size="11" font-weight="600">Fremtid → NUTID (rejser / mødes)</text>
      </g>

      <!-- NUTID SOM FREMTID -->
      ${isNF ? `
        <rect x="148" y="34" width="344" height="58" rx="12" fill="${C.petrolDark}" stroke="${C.petrolLight}" stroke-width="1.8" />
        <text x="320" y="58" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">Jeg rejser (nutid)  +  i morgen (fremtid)</text>
        <text x="320" y="78" text-anchor="middle" fill="#e2f5f7" font-size="11" font-weight="600">Tidsmarkøren bærer fremtiden — verbet bliver i nutid</text>
        <path d="M 336 122 L 510 122" stroke="${C.petrolLight}" stroke-width="3.5" marker-end="url(#vtArrR)" />
      ` : ''}

      ${errorNote ? `
        <rect x="40" y="168" width="560" height="24" rx="7" fill="${C.errBg}" stroke="${C.err}" stroke-width="1" />
        <text x="320" y="184" text-anchor="middle" fill="${C.err}" font-size="11" font-weight="700">${errorNote}</text>
      ` : ''}
    </svg>
  `;
}

/**
 * Trin 4: har (handling på stedet) vs. er (flytning / skift A → B)
 * mode: 'har' | 'er'
 */
export function renderHarErSvg(mode = 'har', errorNote = '') {
  const isHar = mode === 'har';
  const isEr = mode === 'er';

  return `
    <svg viewBox="0 0 640 198" width="100%" style="display:block; max-height:215px;" role="img" aria-label="Har mod er">
      <defs>
        <marker id="vtArrEr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="${C.petrolLight}"/>
        </marker>
      </defs>

      <!-- VENSTRE: HAR (Handling på stedet) -->
      <g opacity="${isHar ? 1 : 0.28}">
        <rect x="42" y="28" width="256" height="126" rx="14" fill="${isHar ? C.verbRedBg : C.card}" stroke="${isHar ? C.verbRed : C.line}" stroke-width="1.8" />
        <text x="170" y="54" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">HAR · Handling på stedet</text>
        <!-- Cirkel-loop på stedet -->
        <circle cx="170" cy="100" r="24" fill="none" stroke="${C.verbRed}" stroke-width="3" stroke-dasharray="115 24" />
        <circle cx="170" cy="100" r="6" fill="#fff" />
        <text x="170" y="142" text-anchor="middle" fill="#fecaca" font-size="11" font-weight="600">har spist · har læst · har sovet</text>
      </g>

      <!-- HØJRE: ER (Bevægelse / skift A -> B) -->
      <g opacity="${isEr ? 1 : 0.28}">
        <rect x="342" y="28" width="256" height="126" rx="14" fill="${isEr ? C.petrolDark : C.card}" stroke="${isEr ? C.petrolLight : C.line}" stroke-width="1.8" />
        <text x="470" y="54" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">ER · Flytning / skift (A → B)</text>
        <circle cx="392" cy="100" r="11" fill="${C.bg}" stroke="${C.petrolLight}" stroke-width="2" />
        <text x="392" y="104" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">A</text>
        <line x1="470" y1="74" x2="470" y2="124" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-dasharray="4 4" />
        <path d="M 408 100 L 526 100" stroke="${C.petrolLight}" stroke-width="3.5" marker-end="url(#vtArrEr)" />
        <circle cx="548" cy="100" r="11" fill="${C.petrolLight}" />
        <text x="548" y="104" text-anchor="middle" fill="${C.bg}" font-size="10" font-weight="900">B</text>
        <text x="470" y="142" text-anchor="middle" fill="#e2f5f7" font-size="11" font-weight="600">er gået · er kommet · er blevet</text>
      </g>

      ${errorNote ? `
        <rect x="40" y="168" width="560" height="24" rx="7" fill="${C.errBg}" stroke="${C.err}" stroke-width="1" />
        <text x="320" y="184" text-anchor="middle" fill="${C.err}" font-size="11" font-weight="700">${errorNote}</text>
      ` : ''}
    </svg>
  `;
}

/**
 * Trin 5: Kroppen i nuet (sidder og..., står og..., ligger og..., går og...)
 * posture: 'sidder' | 'staar' | 'ligger' | 'gaar'
 */
export function renderKroppenSvg(posture = 'sidder', errorNote = '') {
  const items = [
    { id: 'sidder', x: 90, label: 'sidder og...', sub: 'læser / spiser' },
    { id: 'staar', x: 245, label: 'står og...', sub: 'venter / laver mad' },
    { id: 'ligger', x: 400, label: 'ligger og...', sub: 'sover / hviler' },
    { id: 'gaar', x: 550, label: 'går og...', sub: 'tænker / rydder op' }
  ];

  const drawFigure = (id, x, active) => {
    const stroke = active ? '#ffffff' : '#64748b';
    const accent = active ? C.petrolLight : '#475569';
    if (id === 'sidder') {
      return `
        <line x1="${x - 24}" y1="116" x2="${x + 24}" y2="116" stroke="${accent}" stroke-width="2" />
        <line x1="${x - 16}" y1="92" x2="${x - 16}" y2="116" stroke="${accent}" stroke-width="2.5" />
        <line x1="${x - 16}" y1="98" x2="${x + 6}" y2="98" stroke="${accent}" stroke-width="2.5" />
        <circle cx="${x - 4}" cy="64" r="7.5" fill="none" stroke="${stroke}" stroke-width="2.3" />
        <path d="M ${x - 4} 72 L ${x - 4} 95 L ${x + 12} 95 L ${x + 12} 114" fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      `;
    }
    if (id === 'staar') {
      return `
        <line x1="${x - 24}" y1="116" x2="${x + 24}" y2="116" stroke="${accent}" stroke-width="2" />
        <circle cx="${x}" cy="56" r="7.5" fill="none" stroke="${stroke}" stroke-width="2.3" />
        <line x1="${x}" y1="64" x2="${x}" y2="94" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" />
        <line x1="${x}" y1="94" x2="${x - 7}" y2="115" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" />
        <line x1="${x}" y1="94" x2="${x + 7}" y2="115" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" />
      `;
    }
    if (id === 'ligger') {
      return `
        <line x1="${x - 34}" y1="112" x2="${x + 34}" y2="112" stroke="${accent}" stroke-width="2.5" />
        <circle cx="${x - 24}" cy="100" r="7" fill="none" stroke="${stroke}" stroke-width="2.3" />
        <line x1="${x - 16}" y1="104" x2="${x + 28}" y2="104" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" />
      `;
    }
    return `
      <line x1="${x - 24}" y1="116" x2="${x + 24}" y2="116" stroke="${accent}" stroke-width="2" />
      <circle cx="${x}" cy="58" r="7.5" fill="none" stroke="${stroke}" stroke-width="2.3" />
      <line x1="${x}" y1="66" x2="${x - 2}" y2="92" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" />
      <line x1="${x - 2}" y1="92" x2="${x - 14}" y2="114" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" />
      <line x1="${x - 2}" y1="92" x2="${x + 14}" y2="114" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" />
    `;
  };

  return `
    <svg viewBox="0 0 640 198" width="100%" style="display:block; max-height:215px;" role="img" aria-label="Kroppen i nuet">
      ${items.map(it => {
        const active = posture === it.id;
        return `
          <g opacity="${active ? 1 : 0.34}">
            <rect x="${it.x - 66}" y="24" width="132" height="132" rx="12" fill="${active ? C.petrolDark : C.card}" stroke="${active ? C.petrolLight : C.line}" stroke-width="${active ? 2 : 1}" />
            ${drawFigure(it.id, it.x, active)}
            <text x="${it.x}" y="136" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">${it.label}</text>
            <text x="${it.x}" y="150" text-anchor="middle" fill="${active ? '#e2f5f7' : C.muted}" font-size="9.5" font-weight="600">${it.sub}</text>
          </g>
        `;
      }).join('')}

      ${errorNote ? `
        <rect x="40" y="168" width="560" height="24" rx="7" fill="${C.errBg}" stroke="${C.err}" stroke-width="1" />
        <text x="320" y="184" text-anchor="middle" fill="${C.err}" font-size="11" font-weight="700">${errorNote}</text>
      ` : ''}
    </svg>
  `;
}
