/**
 * wordDeepLink.js
 * Universel URL- og målordsfokus-motor for hele appen (især word_learning og alle underflader):
 *
 * 1. Alle målordspræsentationer får automatisk deres egen delbare URL:
 *      #/[lang]/[viewTarget]/ord/[slug]
 *    fx: #/da/adverbier_tid/ord/aldrig
 *        #/en/adjektiver_fysik/ord/varm
 *        #/da/verber_byrum/ord/cykle
 *        #/da/byrummet_vrimmel/ord/cykel
 *        #/da/konjunktioner_helsaetning/ord/men
 *
 * 2. Når man åbner en sådan URL direkte - eller klikker "Gå til træning" i Ordsøgning
 *    (SpotlightSearch) - klikker motoren automatisk på det præcise pegefelt, åbner
 *    målordspræsentationen, fremhæver pegefeltet + kortet og scroller direkte dertil.
 */

const PIN_SELECTOR = '.hotspot-pin, .adj-hotspot, .vrimmel-hotspot, .jt-pin';
const CARD_SELECTOR = '.inspector-card, .hotspot-detail-card, .jt-detail-card';

let stylesInjected = false;
let isInstalled = false;
let suppressUrlSync = false;

function ensureDeepLinkStyles() {
    if (stylesInjected) return;
    stylesInjected = true;
    const style = document.createElement('style');
    style.id = 'word-deeplink-global-styles';
    style.textContent = `
        .word-deeplink-spotlight {
            box-shadow: 0 0 0 4px rgba(250, 204, 21, 0.95), 0 0 26px 8px rgba(56, 189, 248, 0.85) !important;
            z-index: 60 !important;
            animation: wordDeepLinkPulse 1.1s ease-in-out 3 !important;
        }
        @keyframes wordDeepLinkPulse {
            0%, 100% { filter: brightness(1); }
            50% { filter: brightness(1.35); }
        }
        .word-deeplink-card-flash {
            box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.95), 0 12px 34px rgba(56, 189, 248, 0.28) !important;
            transition: box-shadow 0.4s ease;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Normaliserer et dansk målord til sammenligning:
 * fjerner artikler/infinitivsmærke ("en ", "et ", "at "), parenteser, pile og emojis.
 */
export function normalizeDanishWord(raw) {
    if (!raw) return '';
    let s = String(raw);
    try { s = decodeURIComponent(s); } catch (e) {}
    s = s
        .replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '')
        .replace(/➔.*$/u, '')
        .replace(/→.*$/u, '')
        .replace(/\(.*?\)/g, '')
        .replace(/[»«"'?!.,:;]/g, '')
        .trim()
        .toLowerCase();
    s = s.replace(/^(at|en|et)\s+/i, '').trim();
    s = s.replace(/\s+/g, ' ');
    return s;
}

/**
 * ASCII-foldning af danske bogstaver (æ→ae, ø→oe, å→aa) til matching mod id'er som "saa_snart", "foer".
 */
function foldDanishAscii(str) {
    return normalizeDanishWord(str)
        .replace(/æ/g, 'ae')
        .replace(/ø/g, 'oe')
        .replace(/å/g, 'aa')
        .replace(/[\s\-]+/g, '_');
}

/**
 * Udtrækker det danske målord fra et pegefelt-DOM-element.
 */
export function extractWordFromPin(el) {
    if (!el) return '';
    if (el.dataset && el.dataset.word) {
        const w = normalizeDanishWord(el.dataset.word);
        if (w) return w;
    }
    const labelEl = el.querySelector('.pin-text, .hotspot-label');
    if (labelEl && labelEl.textContent) {
        const w = normalizeDanishWord(labelEl.textContent);
        if (w) return w;
    }
    if (el.title) {
        const w = normalizeDanishWord(el.title);
        if (w) return w;
    }
    if (el.dataset && el.dataset.id && !/^\d+$/.test(el.dataset.id)) {
        const w = normalizeDanishWord(el.dataset.id.replace(/_/g, ' '));
        if (w) return w;
    }
    const txt = normalizeDanishWord(el.textContent);
    if (txt && !/^[\d●•?]+$/.test(txt) && txt.length <= 40) {
        return txt;
    }
    return '';
}

/**
 * Udtrækker målord fra extraData / subPath.
 */
export function extractTargetWordFromExtra(extraData = {}) {
    if (!extraData) return '';
    const direct = extraData.focusWord || extraData.targetVerb || extraData.targetWord || extraData.word;
    if (direct) return normalizeDanishWord(direct);

    if (extraData.subPath) {
        let sp = String(extraData.subPath);
        try { sp = decodeURIComponent(sp); } catch (e) {}
        if (sp.startsWith('ord/')) {
            return normalizeDanishWord(sp.slice(4));
        }
        // Understøt også direkte #/da/adverbier_tid/aldrig hvis subPath ikke er et fane-/del-navn
        const lower = sp.toLowerCase();
        const isReservedSubPath =
            lower.startsWith('tab_') ||
            lower.startsWith('part') ||
            lower.startsWith('del') ||
            lower.startsWith('scene') ||
            lower.includes('/') ||
            lower.includes('_') ||
            lower.length <= 1 ||
            /^\d+$/.test(lower);
        if (!isReservedSubPath && lower.length > 0 && lower.length <= 40) {
            return normalizeDanishWord(sp);
        }
    }
    return '';
}

/**
 * Finder det bedst matchende pegefelt i containeren for et givet målord.
 */
function findMatchingPin(root, targetWord) {
    const normTarget = normalizeDanishWord(targetWord);
    const asciiTarget = foldDanishAscii(targetWord);
    if (!normTarget) return null;

    const candidates = Array.from(root.querySelectorAll(PIN_SELECTOR));
    let bestEl = null;
    let bestScore = 0;

    for (const el of candidates) {
        const extracted = extractWordFromPin(el);
        const dataId = el.dataset?.id ? foldDanishAscii(el.dataset.id) : '';
        const dataWord = el.dataset?.word ? normalizeDanishWord(el.dataset.word) : '';
        const rawTitle = el.title ? normalizeDanishWord(el.title) : '';

        let score = 0;
        if (dataWord && dataWord === normTarget) score = 100;
        else if (extracted && extracted === normTarget) score = 95;
        else if (rawTitle && rawTitle === normTarget) score = 90;
        else if (dataId && dataId === asciiTarget) score = 88;
        else if (extracted && foldDanishAscii(extracted) === asciiTarget) score = 85;
        else if (rawTitle && rawTitle.split(/\s+/)[0] === normTarget) score = 75;
        else if (extracted && extracted.includes(normTarget) && normTarget.length >= 3) score = 60;
        else if (rawTitle && rawTitle.includes(normTarget) && normTarget.length >= 3) score = 55;

        if (score > bestScore) {
            bestScore = score;
            bestEl = el;
        }
    }

    return bestScore >= 55 ? bestEl : null;
}

/**
 * Opdaterer browserens hash-URL rent til #/[lang]/[viewTarget]/ord/[slug]
 */
function updateWordUrl(lang, viewTarget, word) {
    if (!lang || !viewTarget || !word) return;
    const slug = normalizeDanishWord(word);
    if (!slug) return;
    const nextHash = `#/${lang}/${viewTarget}/ord/${encodeURIComponent(slug)}`;
    if (window.location.hash !== nextHash) {
        history.replaceState(null, '', nextHash);
    }
}

/**
 * Installerer global click-listener så ALLE målordspræsentationer under appen
 * automatisk får deres egen unikke, delbare URL når man klikker på et pegefelt.
 */
export function installGlobalWordDeepLinks(getStateFn) {
    if (isInstalled) return;
    isInstalled = true;
    ensureDeepLinkStyles();

    document.addEventListener('click', (e) => {
        if (suppressUrlSync) return;
        const target = e.target;
        if (!target || typeof target.closest !== 'function') return;

        // Ignorér klik inde i SpotlightSearch-modalen
        if (target.closest('.spotlight-overlay')) return;

        const pin = target.closest(PIN_SELECTOR);
        if (!pin) return;

        // Ignorér billedjagt-pins i "Ord-detektiv" (data-hunt-id)
        if (pin.dataset && pin.dataset.huntId) return;

        const word = extractWordFromPin(pin);
        if (!word) return;

        const state = typeof getStateFn === 'function' ? getStateFn() : {};
        if (state.lang && state.currentView) {
            updateWordUrl(state.lang, state.currentView, word);
        }
    }, true);
}

/**
 * Kaldes lige efter et view er renderet i main.js.
 * Hvis der er et målord i URL'en eller extraData ("Gå til træning"),
 * åbnes målordspræsentationen automatisk, pegefeltet fremhæves og siden scroller dertil.
 */
export function applyWordDeepLinkFocus(appDiv, viewTarget, extraData = {}, lang = 'da') {
    if (!appDiv || !viewTarget) return;
    const targetWord = extractTargetWordFromExtra(extraData);
    if (!targetWord) return;

    ensureDeepLinkStyles();

    const attemptFocus = (retriesLeft = 4) => {
        const pin = findMatchingPin(appDiv, targetWord);
        if (!pin) {
            if (retriesLeft > 0) {
                setTimeout(() => attemptFocus(retriesLeft - 1), 120);
            }
            return;
        }

        // Klik på pegefeltet så viewets egen målordspræsentation åbner/opdateres
        suppressUrlSync = true;
        try {
            pin.click();
        } finally {
            setTimeout(() => { suppressUrlSync = false; }, 150);
        }

        // Sørg for ren, delbar URL i adresselinjen
        updateWordUrl(lang, viewTarget, targetWord);

        // Efter evt. re-render af vrimlebillede-fanen (fx AdverbierTidView),
        // fremhæv det aktive pegefelt + målordspræsentationskortet og scroll præcis dertil
        setTimeout(() => {
            const activePin =
                appDiv.querySelector('.hotspot-pin.active, .adj-hotspot.active, .vrimmel-hotspot.active, .jt-pin.active')
                || findMatchingPin(appDiv, targetWord);

            if (activePin) {
                activePin.classList.add('word-deeplink-spotlight');
                setTimeout(() => activePin.classList.remove('word-deeplink-spotlight'), 4000);
            }

            const card = appDiv.querySelector(CARD_SELECTOR);
            if (card) {
                card.classList.add('word-deeplink-card-flash');
                setTimeout(() => card.classList.remove('word-deeplink-card-flash'), 3200);
            }

            // Scroll direkte til målordspræsentationskortet så brugeren straks ser ordet præsenteret
            const scrollTarget = card || activePin;
            if (scrollTarget && typeof scrollTarget.scrollIntoView === 'function') {
                scrollTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 90);
    };

    // Start efter første paint så alle synkrone + microtask renders er klar
    setTimeout(() => attemptFocus(4), 60);
}
