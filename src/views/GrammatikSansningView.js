/**
 * GrammatikSansningView.js
 *
 * "Grammatik og min sansning af verden" (Dansk · 5 kognitive hovedflader · 27 stationer).
 * - Forside: 5 nordiske akvarelkort i kølig nordisk skifer (#0f151d / #151a21 / #1a212b) og petrol (#2b6e78 / #7ec4ce).
 * - Underflader: Samlet, rolig skabelon efter PolskGrammatikSansningView-standarden:
 *   • Flade-skifter (1–5) + visuel sti-stepper med flueben
 *   • Mode-knapper + rent, tekstfattigt billedskema-SVG med live fejl-spejling
 *   • 1 skarp eksempelsætning + skjult "? Hvorfor?" (maks. 2 linjer)
 *   • 4–5 entydige hverdagsopgaver pr. station (ingen bordeaux-tema, ingen tung "Træn i dybden"-labyrint, nul emojis)
 */

import { baseUrl } from '../utils/config.js';
import { getTranslation, getLang } from '../utils/i18n.js';
import {
    DANSK_SANSNING_REALMS,
    findDanishSansningTarget
} from '../data/dansk_sansning_data.js';
import { IPAA_OVERFOERT_DOMAINS } from '../data/ipaa_overfoert_data.js';
import { renderDanskSansningSvg } from '../components/DanskSansningDiagrams.js';
import { renderBestemthedStories, renderBestemthedBuilderPuzzle } from '../components/BestemthedFlowWorkshop.js';

const COMPLETED_KEY = 'dansk_sansning_completed_v2';

const SVG_BACK = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>`;
const SVG_CHECK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const SVG_HELP = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
const SVG_ARROW = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
const SVG_BOOK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;

function getCompletedSet() {
    try {
        const raw = localStorage.getItem(COMPLETED_KEY);
        return new Set(raw ? JSON.parse(raw) : []);
    } catch {
        return new Set();
    }
}

function markCompleted(stationId) {
    const s = getCompletedSet();
    s.add(stationId);
    try {
        localStorage.setItem(COMPLETED_KEY, JSON.stringify([...s]));
    } catch { /* ignore */ }
}

function fmtMd(str) {
    return (str || '')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function injectStyles() {
    if (document.getElementById('dansk-sansning-styles')) return;
    const style = document.createElement('style');
    style.id = 'dansk-sansning-styles';
    style.textContent = `
        .dks-wrap {
            max-width: 1040px;
            margin: 0 auto;
            padding: 1.25rem 1rem 4rem;
            color: #e2e8f0;
            font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .dks-topbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            margin-bottom: 1.25rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.13);
        }
        .dks-topbar-right {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }
        .dks-btn-ghost {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 8px;
            padding: 0.48rem 0.88rem;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s, color 0.15s;
        }
        .dks-btn-ghost:hover {
            background: #232d3b;
            border-color: rgba(126, 196, 206, 0.45);
            color: #f8fafc;
        }
        .dks-btn-primary {
            display: inline-flex;
            align-items: center;
            gap: 0.42rem;
            background: #2b6e78;
            color: #f8fafc;
            border: 1px solid #3d8b96;
            border-radius: 8px;
            padding: 0.5rem 0.95rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s;
        }
        .dks-btn-primary:hover { background: #35838f; }
        .dks-pill-meta {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: rgba(43, 110, 120, 0.2);
            border: 1px solid rgba(126, 196, 206, 0.35);
            color: #7ec4ce;
            border-radius: 999px;
            padding: 0.38rem 0.85rem;
            font-size: 0.8rem;
            font-weight: 700;
        }
        .dks-hero {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.35rem 1.5rem;
            margin-bottom: 1.35rem;
        }
        .dks-kicker {
            font-size: 0.74rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.35rem;
        }
        .dks-hero h1 {
            margin: 0 0 0.4rem;
            font-size: 1.6rem;
            font-weight: 800;
            color: #f8fafc;
            letter-spacing: -0.01em;
        }
        .dks-hero p {
            margin: 0;
            color: #94a3b8;
            font-size: 0.94rem;
            line-height: 1.55;
            max-width: 72ch;
        }

        /* 5-Akvarel Galleri (forside) */
        .dks-wc-gallery {
            display: grid;
            grid-template-columns: repeat(6, minmax(0, 1fr));
            gap: 1.2rem;
        }
        .dks-wc-card {
            grid-column: span 2;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            cursor: pointer;
            transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .dks-wc-card.is-wide { grid-column: span 3; }
        .dks-wc-card:hover {
            transform: translateY(-3px);
            border-color: #3d8b96;
            box-shadow: 0 14px 32px rgba(0, 0, 0, 0.4);
        }
        .dks-wc-media {
            position: relative;
            aspect-ratio: 16 / 9;
            overflow: hidden;
            background: #0f151d;
            border-bottom: 1px solid rgba(203, 213, 225, 0.1);
        }
        .dks-wc-media img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.4s ease;
        }
        .dks-wc-card:hover .dks-wc-media img { transform: scale(1.03); }
        .dks-wc-badge {
            position: absolute;
            top: 0.7rem;
            left: 0.7rem;
            background: rgba(15, 21, 29, 0.86);
            backdrop-filter: blur(6px);
            border: 1px solid rgba(126, 196, 206, 0.4);
            color: #7ec4ce;
            font-size: 0.71rem;
            font-weight: 800;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            padding: 0.24rem 0.62rem;
            border-radius: 999px;
        }
        .dks-wc-prog {
            position: absolute;
            top: 0.7rem;
            right: 0.7rem;
            background: rgba(15, 21, 29, 0.86);
            border: 1px solid rgba(203, 213, 225, 0.22);
            color: #cbd5e1;
            font-size: 0.72rem;
            font-weight: 700;
            padding: 0.22rem 0.56rem;
            border-radius: 999px;
        }
        .dks-wc-prog.is-done {
            border-color: rgba(74, 222, 128, 0.5);
            color: #4ade80;
        }
        .dks-wc-body {
            padding: 1.05rem 1.2rem 1.15rem;
            display: flex;
            flex-direction: column;
            flex: 1;
            gap: 0.5rem;
        }
        .dks-wc-title {
            margin: 0;
            font-size: 1.16rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .dks-wc-teaser {
            margin: 0;
            font-size: 0.88rem;
            color: #94a3b8;
            line-height: 1.5;
        }
        .dks-wc-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 0.35rem;
            margin-top: 0.2rem;
        }
        .dks-wc-chip {
            font-size: 0.74rem;
            font-weight: 600;
            color: #cbd5e1;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            padding: 0.18rem 0.54rem;
            border-radius: 6px;
        }
        .dks-wc-foot {
            margin-top: auto;
            padding-top: 0.7rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-top: 1px solid rgba(203, 213, 225, 0.08);
            font-size: 0.82rem;
            font-weight: 700;
            color: #7ec4ce;
        }
        .dks-wc-card:hover .dks-wc-foot { color: #f8fafc; }

        /* Lab / Station visning (PolskGrammatikSansningView-standard) */
        .dks-realm-nav {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-bottom: 1rem;
        }
        .dks-realm-tab {
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 8px;
            padding: 0.42rem 0.78rem;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s;
        }
        .dks-realm-tab:hover { border-color: rgba(126, 196, 206, 0.4); color: #e2e8f0; }
        .dks-realm-tab.is-active {
            background: #e2e8f0;
            color: #0f172a;
            border-color: #e2e8f0;
            font-weight: 700;
        }
        .dks-lab-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.35rem 1.45rem;
            max-width: 920px;
            margin: 0 auto;
        }
        .dks-visual-path {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.35rem;
            padding-bottom: 0.95rem;
            margin-bottom: 1rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.1);
        }
        .dks-path-arrow { color: #475569; font-size: 0.8rem; }
        .dks-path-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 999px;
            padding: 0.32rem 0.72rem;
            font-size: 0.78rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s;
        }
        .dks-path-btn:hover { color: #e2e8f0; border-color: rgba(126, 196, 206, 0.4); }
        .dks-path-btn.is-active {
            background: #2b6e78;
            border-color: #3d8b96;
            color: #f8fafc;
        }
        .dks-path-btn.is-done:not(.is-active) {
            border-color: rgba(74, 222, 128, 0.45);
            color: #86efac;
        }
        .dks-station-badge {
            display: inline-block;
            font-size: 0.74rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.25rem;
        }
        .dks-station-title {
            margin: 0 0 0.9rem;
            font-size: 1.32rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .dks-mode-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 0.9rem;
        }
        .dks-mode-btn {
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 8px;
            padding: 0.46rem 0.9rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .dks-mode-btn:hover { border-color: rgba(126, 196, 206, 0.45); }
        .dks-mode-btn.is-active {
            background: #e2e8f0;
            color: #0f172a;
            border-color: #e2e8f0;
        }
        .dks-svg-stage {
            max-width: 560px;
            margin: 0 auto 0.9rem;
        }
        .dks-example-bar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            background: #0f151d;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 10px;
            padding: 0.75rem 1rem;
            margin-bottom: 0.75rem;
        }
        .dks-example-sentence {
            font-size: 1.02rem;
            color: #f8fafc;
            line-height: 1.45;
        }
        .dks-example-sentence strong { color: #fbbf24; }
        .dks-why-box {
            background: rgba(43, 110, 120, 0.14);
            border-left: 3px solid #3d8b96;
            border-radius: 8px;
            padding: 0.75rem 0.95rem;
            font-size: 0.9rem;
            color: #cbd5e1;
            line-height: 1.55;
            margin-bottom: 1rem;
        }

        /* Prøv selv */
        .dks-quiz {
            margin-top: 1.15rem;
            padding-top: 1.1rem;
            border-top: 1px solid rgba(203, 213, 225, 0.11);
        }
        .dks-quiz-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 0.65rem;
        }
        .dks-quiz-kicker {
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #7ec4ce;
        }
        .dks-quiz-count {
            font-size: 0.8rem;
            font-weight: 700;
            color: #94a3b8;
        }
        .dks-quiz-prompt {
            font-size: 1.05rem;
            font-weight: 600;
            color: #f8fafc;
            margin: 0 0 0.85rem;
            line-height: 1.5;
        }
        .dks-opt-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
        }
        .dks-opt-btn {
            background: #1a212b;
            color: #f1f5f9;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 9px;
            padding: 0.58rem 1.05rem;
            font-size: 0.92rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .dks-opt-btn:hover:not(:disabled) {
            border-color: #7ec4ce;
            background: #222c3a;
        }
        .dks-opt-btn.is-correct {
            background: rgba(74, 222, 128, 0.18);
            border-color: #4ade80;
            color: #dcfce7;
        }
        .dks-opt-btn.is-wrong {
            background: rgba(248, 113, 113, 0.18);
            border-color: #f87171;
            color: #fee2e2;
        }
        .dks-fb {
            margin-top: 0.8rem;
            padding: 0.7rem 0.95rem;
            border-radius: 9px;
            font-size: 0.9rem;
            line-height: 1.5;
        }
        .dks-fb.ok {
            background: rgba(74, 222, 128, 0.12);
            border-left: 3px solid #4ade80;
            color: #dcfce7;
        }
        .dks-fb.bad {
            background: rgba(248, 113, 113, 0.12);
            border-left: 3px solid #f87171;
            color: #fee2e2;
        }
        .dks-done-box {
            background: rgba(43, 110, 120, 0.18);
            border: 1px solid rgba(126, 196, 206, 0.4);
            border-radius: 11px;
            padding: 1rem 1.15rem;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
        }
        @media (max-width: 960px) {
            .dks-wc-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .dks-wc-card, .dks-wc-card.is-wide { grid-column: span 1; }
        }
        @media (max-width: 640px) {
            .dks-wc-gallery { grid-template-columns: 1fr; }
            .dks-lab-card { padding: 1.05rem; }
        }
    `;
    document.head.appendChild(style);
}

export function renderGrammatikSansningView(container, navigateFn, extraData = {}) {
    injectStyles();
    container.innerHTML = '';

    let rawSubPath = extraData?.subPath || extraData?.target || '';
    if (!rawSubPath && typeof window !== 'undefined') {
        const m = window.location.hash.match(/grammatik_sansning\/([^?]+)/i);
        if (m) rawSubPath = decodeURIComponent(m[1]);
    }
    const initialTarget = findDanishSansningTarget(rawSubPath);
    let activeRealmIdx = initialTarget ? initialTarget.realmIdx : null;
    let activeStationIdx = initialTarget ? initialTarget.stationIdx : 0;
    let activeModeKey = null;
    let showWhy = false;
    let qIdx = 0;
    let pickedIdx = null;
    let stationDone = false;
    let showIpaaMeta = Boolean(initialTarget && initialTarget.openOverfoert);
    let ipaaMetaIdx = 0;
    let ipaaMetaAnswers = {};
    let bestemthedExtra = (initialTarget && initialTarget.bestemthedPanel) || null; // null | 'historier' | 'byg'
    let showDerDetBegge = Boolean(initialTarget && initialTarget.openDerDetBegge);
    let derDetBeggeChoice = {}; // { [idx]: 'der' | 'det' }

    const totalStations = DANSK_SANSNING_REALMS.reduce((sum, r) => sum + r.stations.length, 0);

    function syncGrammatikSansningHash() {
        if (typeof window === 'undefined') return;
        const lang = (typeof getLang === 'function' ? getLang() : null) || 'da';
        let suffix = '';
        if (activeRealmIdx !== null) {
            const realm = DANSK_SANSNING_REALMS[activeRealmIdx];
            const station = realm && realm.stations[activeStationIdx];
            suffix = `/flade${activeRealmIdx + 1}`;
            if (station && station.id) {
                suffix += `/${encodeURIComponent(station.id)}`;
                if (station.id === 'i_paa' && showIpaaMeta) {
                    suffix += '/overfoert';
                } else if (station.id === 'bestemthed' && bestemthedExtra) {
                    suffix += `/${bestemthedExtra}`;
                } else if (station.id === 'der_det' && showDerDetBegge) {
                    suffix += '/begge';
                }
            }
        }
        const targetHash = `#/${lang}/grammatik_sansning${suffix}`;
        if (window.location.hash !== targetHash) {
            window.history.replaceState(null, '', targetHash);
        }
    }

    function openRealm(rIdx, sIdx = 0) {
        activeRealmIdx = rIdx;
        activeStationIdx = sIdx;
        activeModeKey = null;
        showWhy = false;
        showIpaaMeta = false;
        bestemthedExtra = null;
        showDerDetBegge = false;
        qIdx = 0;
        pickedIdx = null;
        stationDone = false;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function selectStation(sIdx) {
        activeStationIdx = sIdx;
        activeModeKey = null;
        showWhy = false;
        showIpaaMeta = false;
        bestemthedExtra = null;
        showDerDetBegge = false;
        qIdx = 0;
        pickedIdx = null;
        stationDone = false;
        render();
    }

    function render() {
        syncGrammatikSansningHash();
        container.innerHTML = '';
        const completed = getCompletedSet();
        const wrap = document.createElement('div');
        wrap.className = 'dks-wrap';

        // Topbar (ren nordisk skifer — nul bordeaux)
        const topbar = document.createElement('div');
        topbar.className = 'dks-topbar';

        const leftBtn = document.createElement('button');
        leftBtn.type = 'button';
        leftBtn.className = 'dks-btn-ghost';
        if (activeRealmIdx === null) {
            leftBtn.innerHTML = `${SVG_BACK}<span>${getTranslation('back') || 'Tilbage'}</span>`;
            leftBtn.onclick = () => navigateFn('dagens_opgave');
        } else {
            leftBtn.innerHTML = `${SVG_BACK}<span>Alle 5 flader</span>`;
            leftBtn.onclick = () => {
                activeRealmIdx = null;
                render();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            };
        }
        topbar.appendChild(leftBtn);

        const right = document.createElement('div');
        right.className = 'dks-topbar-right';
        right.innerHTML = `<span class="dks-pill-meta">${completed.size} / ${totalStations} stationer</span>`;

        const ordBtn = document.createElement('button');
        ordBtn.type = 'button';
        ordBtn.className = 'dks-btn-ghost';
        ordBtn.innerHTML = `${SVG_BOOK}<span>Ord &amp; sansning</span>`;
        ordBtn.onclick = () => navigateFn('ord_sansning');
        right.appendChild(ordBtn);

        topbar.appendChild(right);
        wrap.appendChild(topbar);

        if (activeRealmIdx === null) {
            renderOverview(wrap, completed);
        } else {
            renderRealmLab(wrap, completed);
        }

        container.appendChild(wrap);
    }

    function renderOverview(wrap, completed) {
        const hero = document.createElement('section');
        hero.className = 'dks-hero';
        hero.innerHTML = `
            <div class="dks-kicker">Sansegrammatik · 5 kognitive flader · ${totalStations} stationer</div>
            <h1>Grammatik og min sansning af verden <span style="display:inline-block;font-size:0.74rem;font-weight:700;letter-spacing:0.02em;padding:0.18rem 0.6rem;border-radius:999px;margin-left:0.45rem;vertical-align:middle;background:rgba(43,110,120,0.22);border:1px solid rgba(126,196,206,0.45);color:#7ec4ce;">Beta-version</span></h1>
            <p>Glem tørre regler og udenadslære. Her mærker du dansk grammatik i kroppen — fra ro og bevægelse til nærhed, sikkerhed og sammenhæng — gennem levende akvareller, rene billedskemaer og korte hverdagsøvelser.</p>
        `;
        wrap.appendChild(hero);

        const gallery = document.createElement('div');
        gallery.className = 'dks-wc-gallery';

        DANSK_SANSNING_REALMS.forEach((realm, rIdx) => {
            const doneCount = realm.stations.filter((st) => completed.has(st.id)).length;
            const isAllDone = doneCount === realm.stations.length;
            const card = document.createElement('article');
            card.className = `dks-wc-card${rIdx < 2 ? ' is-wide' : ''}`;
            card.innerHTML = `
                <div class="dks-wc-media">
                    <img src="${baseUrl}${realm.image}" alt="${realm.badge} — ${realm.title}" loading="lazy" />
                    <span class="dks-wc-badge">${realm.badge}</span>
                    <span class="dks-wc-prog ${isAllDone ? 'is-done' : ''}">${doneCount} / ${realm.stations.length}</span>
                </div>
                <div class="dks-wc-body">
                    <h2 class="dks-wc-title">${realm.title}</h2>
                    <p class="dks-wc-teaser">${realm.teaser}</p>
                    <div class="dks-wc-chips">
                        ${realm.chips.map((c) => `<span class="dks-wc-chip">${c}</span>`).join('')}
                    </div>
                    <div class="dks-wc-foot">
                        <span>${realm.stations.length} stationer</span>
                        <span>Åbn bane →</span>
                    </div>
                </div>
            `;
            card.onclick = () => openRealm(rIdx, 0);
            gallery.appendChild(card);
        });

        wrap.appendChild(gallery);
    }

    function renderRealmLab(wrap, completed) {
        const realm = DANSK_SANSNING_REALMS[activeRealmIdx];
        const station = realm.stations[activeStationIdx];
        if (!activeModeKey || !station.modes.some((m) => m.key === activeModeKey)) {
            activeModeKey = station.modes[0].key;
        }
        const currentMode = station.modes.find((m) => m.key === activeModeKey) || station.modes[0];

        // 1. Hurtig flade-skifter (1–5)
        const realmNav = document.createElement('div');
        realmNav.className = 'dks-realm-nav';
        DANSK_SANSNING_REALMS.forEach((r, idx) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `dks-realm-tab ${idx === activeRealmIdx ? 'is-active' : ''}`;
            b.textContent = `${r.num}. ${r.title}`;
            b.onclick = () => openRealm(idx, 0);
            realmNav.appendChild(b);
        });
        wrap.appendChild(realmNav);

        const card = document.createElement('div');
        card.className = 'dks-lab-card';

        // 2. Visuel sti-stepper med flueben
        const pathBar = document.createElement('div');
        pathBar.className = 'dks-visual-path';
        realm.stations.forEach((st, idx) => {
            if (idx > 0) {
                const arr = document.createElement('span');
                arr.className = 'dks-path-arrow';
                arr.textContent = '→';
                pathBar.appendChild(arr);
            }
            const isDone = completed.has(st.id);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `dks-path-btn ${idx === activeStationIdx ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`;
            btn.innerHTML = `${isDone ? SVG_CHECK : ''}<span>${st.num} ${realm.pathLabels[idx] || st.num}</span>`;
            btn.onclick = () => selectStation(idx);
            pathBar.appendChild(btn);
        });
        card.appendChild(pathBar);

        // 3. Stationstitel
        const head = document.createElement('div');
        head.innerHTML = `
            <span class="dks-station-badge">Station ${station.num} · ${realm.badge}</span>
            <h2 class="dks-station-title">${station.title}</h2>
        `;
        card.appendChild(head);

        // 4. Mode-knapper
        const modeRow = document.createElement('div');
        modeRow.className = 'dks-mode-row';
        station.modes.forEach((m) => {
            const mb = document.createElement('button');
            mb.type = 'button';
            mb.className = `dks-mode-btn ${m.key === activeModeKey ? 'is-active' : ''}`;
            mb.textContent = m.label;
            mb.onclick = () => {
                activeModeKey = m.key;
                render();
            };
            modeRow.appendChild(mb);
        });
        card.appendChild(modeRow);

        // 5. Rent nordisk billedskema-SVG
        const svgStage = document.createElement('div');
        svgStage.className = 'dks-svg-stage';
        svgStage.innerHTML = renderDanskSansningSvg(station.svgType, activeModeKey);
        card.appendChild(svgStage);

        // 6. Én eksempelsætning + skjult ? Hvorfor?
        const exBar = document.createElement('div');
        exBar.className = 'dks-example-bar';
        exBar.innerHTML = `
            <div class="dks-example-sentence">${fmtMd(currentMode.sentence)}</div>
            <button type="button" class="dks-btn-ghost" id="dks-why-btn">
                ${SVG_HELP}<span>${showWhy ? 'Skjul forklaring' : 'Hvorfor?'}</span>
            </button>
        `;
        exBar.querySelector('#dks-why-btn').onclick = () => {
            showWhy = !showWhy;
            render();
        };
        card.appendChild(exBar);

        if (showWhy) {
            const whyBox = document.createElement('div');
            whyBox.className = 'dks-why-box';
            whyBox.innerHTML = fmtMd(currentMode.why);
            card.appendChild(whyBox);
        }

        // 6a. Station 1.3 (bestemthed): Knapper til "Korte historier" og "Prøv selv: Bygger & puslespil"
        if (station.id === 'bestemthed') {
            const bBar = document.createElement('div');
            bBar.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:0.85rem;';

            const btnHist = document.createElement('button');
            btnHist.type = 'button';
            btnHist.className = bestemthedExtra === 'historier' ? 'dks-btn-primary' : 'dks-btn-ghost';
            btnHist.innerHTML = `${SVG_BOOK}<span>${bestemthedExtra === 'historier' ? 'Skjul: Korte historier' : 'Korte historier · Tekstflow i praksis (5)'}</span>`;
            btnHist.onclick = () => {
                bestemthedExtra = bestemthedExtra === 'historier' ? null : 'historier';
                render();
            };

            const btnByg = document.createElement('button');
            btnByg.type = 'button';
            btnByg.className = bestemthedExtra === 'byg' ? 'dks-btn-primary' : 'dks-btn-ghost';
            btnByg.innerHTML = `${SVG_ARROW}<span>${bestemthedExtra === 'byg' ? 'Skjul: Bygger & puslespil' : 'Prøv selv · Bygger & puslespil'}</span>`;
            btnByg.onclick = () => {
                bestemthedExtra = bestemthedExtra === 'byg' ? null : 'byg';
                render();
            };

            bBar.appendChild(btnHist);
            bBar.appendChild(btnByg);
            card.appendChild(bBar);

            if (bestemthedExtra === 'historier') {
                const host = document.createElement('div');
                renderBestemthedStories(host);
                card.appendChild(host);
            } else if (bestemthedExtra === 'byg') {
                const host = document.createElement('div');
                renderBestemthedBuilderPuzzle(host);
                card.appendChild(host);
            }
        }

        // 6b. Station 3.1: Knap & panel til "I og på i overført betydning"
        if (station.id === 'i_paa') {
            const metaToggleWrap = document.createElement('div');
            metaToggleWrap.style.cssText = 'margin-bottom:0.85rem;';
            const metaBtn = document.createElement('button');
            metaBtn.type = 'button';
            metaBtn.className = showIpaaMeta ? 'dks-btn-primary' : 'dks-btn-ghost';
            metaBtn.innerHTML = `${SVG_BOOK}<span>${showIpaaMeta ? 'Skjul: I og på i overført betydning' : 'I og på i overført betydning'}</span>`;
            metaBtn.onclick = () => {
                showIpaaMeta = !showIpaaMeta;
                render();
            };
            metaToggleWrap.appendChild(metaBtn);
            card.appendChild(metaToggleWrap);

            if (showIpaaMeta) {
                const dom = IPAA_OVERFOERT_DOMAINS[ipaaMetaIdx] || IPAA_OVERFOERT_DOMAINS[0];
                const metaPanel = document.createElement('div');
                metaPanel.style.cssText = 'background:#0f151d;border:1px solid rgba(126,196,206,0.3);border-radius:12px;padding:1.1rem 1.2rem;margin-bottom:1rem;';
                metaPanel.innerHTML = `
                    <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#7ec4ce;margin-bottom:0.55rem;">I og på i overført &amp; abstrakt betydning (7 domæner)</div>
                    <div class="dks-mode-row" style="margin-bottom:0.85rem;">
                        ${IPAA_OVERFOERT_DOMAINS.map((d, i) => `
                            <button type="button" class="dks-path-btn ${i === ipaaMetaIdx ? 'is-active' : ''}" data-ipaa-dom="${i}">${d.tabLabel}</button>
                        `).join('')}
                    </div>
                    <h3 style="margin:0 0 0.45rem;font-size:1.05rem;font-weight:800;color:#f8fafc;">${dom.title}</h3>
                    <p style="margin:0 0 0.85rem;font-size:0.9rem;color:#cbd5e1;line-height:1.58;">${dom.why}</p>
                    <div style="margin-bottom:0.85rem;">${dom.svg}</div>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.75rem;margin-bottom:0.95rem;">
                        <div style="background:#151a21;border:1px solid rgba(56,189,248,0.28);border-radius:9px;padding:0.7rem 0.85rem;">
                            <div style="font-size:0.74rem;font-weight:800;color:#7dd3fc;margin-bottom:0.4rem;">${dom.iLabel}</div>
                            <div class="dks-wc-chips">${dom.iChips.map((c) => `<span class="dks-wc-chip">${c}</span>`).join('')}</div>
                        </div>
                        <div style="background:#151a21;border:1px solid rgba(251,191,36,0.28);border-radius:9px;padding:0.7rem 0.85rem;">
                            <div style="font-size:0.74rem;font-weight:800;color:#fde68a;margin-bottom:0.4rem;">${dom.paaLabel}</div>
                            <div class="dks-wc-chips">${dom.paaChips.map((c) => `<span class="dks-wc-chip">${c}</span>`).join('')}</div>
                        </div>
                    </div>
                    <div style="border-top:1px solid rgba(203,213,225,0.1);padding-top:0.8rem;">
                        <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#7ec4ce;margin-bottom:0.55rem;">Hurtigt tjek (${dom.tabLabel})</div>
                        ${dom.tasks.map((t, tIdx) => {
                            const key = `${dom.id}_${tIdx}`;
                            const ans = ipaaMetaAnswers[key];
                            const hasAns = ans !== undefined;
                            const isOk = ans === t.correct;
                            return `
                                <div style="margin-bottom:0.7rem;">
                                    <div style="font-size:0.92rem;font-weight:600;color:#f8fafc;margin-bottom:0.4rem;">${tIdx + 1}. ${t.prompt}</div>
                                    <div class="dks-opt-row">
                                        ${t.options.map((o, oIdx) => `
                                            <button type="button" class="dks-opt-btn ${hasAns ? (oIdx === t.correct ? 'is-correct' : (oIdx === ans ? 'is-wrong' : '')) : ''}" data-ipaa-q="${key}" data-ipaa-o="${oIdx}" style="padding:0.38rem 0.85rem;font-size:0.85rem;">${o}</button>
                                        `).join('')}
                                    </div>
                                    ${hasAns ? `<div class="dks-fb ${isOk ? 'ok' : 'bad'}" style="margin-top:0.45rem;padding:0.5rem 0.75rem;font-size:0.84rem;">${fmtMd(isOk ? t.ok : t.no)}</div>` : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                `;
                metaPanel.querySelectorAll('[data-ipaa-dom]').forEach((b) => {
                    b.onclick = () => {
                        ipaaMetaIdx = Number(b.dataset.ipaaDom);
                        render();
                    };
                });
                metaPanel.querySelectorAll('[data-ipaa-q]').forEach((b) => {
                    b.onclick = () => {
                        ipaaMetaAnswers[b.dataset.ipaaQ] = Number(b.dataset.ipaaO);
                        render();
                    };
                });
                card.appendChild(metaPanel);
            }
        }

        // 6c. Station 3.4 (der_det): Knap & panel til "Når begge kan bruges — flyt kameraet"
        if (station.id === 'der_det' && Array.isArray(station.bothCases)) {
            const bWrap = document.createElement('div');
            bWrap.style.cssText = 'margin-bottom:0.85rem;';
            const bBtn = document.createElement('button');
            bBtn.type = 'button';
            bBtn.className = showDerDetBegge ? 'dks-btn-primary' : 'dks-btn-ghost';
            bBtn.innerHTML = `${SVG_BOOK}<span>${showDerDetBegge ? 'Skjul: Når begge kan bruges' : `Når begge kan bruges — flyt kameraet (${station.bothCases.length})`}</span>`;
            bBtn.onclick = () => {
                showDerDetBegge = !showDerDetBegge;
                render();
            };
            bWrap.appendChild(bBtn);
            card.appendChild(bWrap);

            if (showDerDetBegge) {
                const panel = document.createElement('div');
                panel.style.cssText = 'background:#0f151d;border:1px solid rgba(126,196,206,0.3);border-radius:12px;padding:1.1rem 1.2rem;margin-bottom:1rem;';
                panel.innerHTML = `
                    <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#7ec4ce;margin-bottom:0.35rem;">Når både der og det virker — klik og se kameraet skifte</div>
                    <p style="margin:0 0 0.85rem;font-size:0.88rem;color:#94a3b8;line-height:1.5;">I disse 4 sætninger er begge ord rigtige på dansk, men de flytter fokus mellem <strong>stedet (Pilen: der)</strong> og <strong>hele tilstanden (Paraplyen: det)</strong>.</p>
                `;
                station.bothCases.forEach((bc, bIdx) => {
                    const picked = derDetBeggeChoice[bIdx] || null;
                    const item = document.createElement('div');
                    item.style.cssText = 'background:#151a21;border:1px solid rgba(203,213,225,0.12);border-radius:10px;padding:0.75rem 0.9rem;margin-bottom:0.55rem;';
                    const filledPrompt = picked
                        ? bc.prompt.replace('___', `<strong>${bc.prompt.startsWith('___') ? (picked === 'der' ? 'Der' : 'Det') : picked}</strong>`)
                        : bc.prompt;
                    item.innerHTML = `
                        <div style="font-size:0.95rem;font-weight:600;color:#f8fafc;margin-bottom:0.45rem;">${bIdx + 1}. ${filledPrompt}</div>
                        <div class="dks-opt-row">
                            <button type="button" class="dks-mode-btn ${picked === 'der' ? 'is-active' : ''}" data-dd-idx="${bIdx}" data-dd-val="der" style="padding:0.3rem 0.78rem;font-size:0.83rem;">der (Pilen)</button>
                            <button type="button" class="dks-mode-btn ${picked === 'det' ? 'is-active' : ''}" data-dd-idx="${bIdx}" data-dd-val="det" style="padding:0.3rem 0.78rem;font-size:0.83rem;">det (Paraplyen)</button>
                        </div>
                        ${picked ? `<div class="dks-fb ok" style="margin-top:0.45rem;padding:0.48rem 0.75rem;font-size:0.84rem;">${fmtMd(picked === 'der' ? bc.derExpl : bc.detExpl)}</div>` : ''}
                    `;
                    item.querySelectorAll('[data-dd-idx]').forEach((btn) => {
                        btn.onclick = () => {
                            const val = btn.dataset.ddVal;
                            derDetBeggeChoice[bIdx] = val;
                            activeModeKey = val;
                            render();
                        };
                    });
                    panel.appendChild(item);
                });
                card.appendChild(panel);
            }
        }

        // 7. Prøv selv (4–5 skarpe hverdagsopgaver med fejl-spejling i SVG)
        const quiz = document.createElement('div');
        quiz.className = 'dks-quiz';

        if (stationDone) {
            const hasNextInRealm = activeStationIdx + 1 < realm.stations.length;
            const hasNextRealm = activeRealmIdx + 1 < DANSK_SANSNING_REALMS.length;
            const doneBox = document.createElement('div');
            doneBox.className = 'dks-done-box';
            doneBox.innerHTML = `
                <div>
                    <div class="dks-quiz-kicker" style="color:#4ade80;">Station ${station.num} klaret</div>
                    <strong style="color:#f8fafc;font-size:0.98rem;">Godt gået — du har gennemført alle ${station.tasks.length} øvelser.</strong>
                </div>
            `;
            const actions = document.createElement('div');
            actions.style.cssText = 'display:flex;gap:0.5rem;flex-wrap:wrap;';

            const retryBtn = document.createElement('button');
            retryBtn.type = 'button';
            retryBtn.className = 'dks-btn-ghost';
            retryBtn.textContent = 'Prøv igen';
            retryBtn.onclick = () => {
                qIdx = 0;
                pickedIdx = null;
                stationDone = false;
                render();
            };
            actions.appendChild(retryBtn);

            if (hasNextInRealm) {
                const nextSt = realm.stations[activeStationIdx + 1];
                const nextBtn = document.createElement('button');
                nextBtn.type = 'button';
                nextBtn.className = 'dks-btn-primary';
                nextBtn.innerHTML = `<span>Næste: ${nextSt.num} ${realm.pathLabels[activeStationIdx + 1]}</span>${SVG_ARROW}`;
                nextBtn.onclick = () => selectStation(activeStationIdx + 1);
                actions.appendChild(nextBtn);
            } else if (hasNextRealm) {
                const nextR = DANSK_SANSNING_REALMS[activeRealmIdx + 1];
                const nextBtn = document.createElement('button');
                nextBtn.type = 'button';
                nextBtn.className = 'dks-btn-primary';
                nextBtn.innerHTML = `<span>Videre til Flade ${nextR.num}: ${nextR.title}</span>${SVG_ARROW}`;
                nextBtn.onclick = () => openRealm(activeRealmIdx + 1, 0);
                actions.appendChild(nextBtn);
            } else {
                const allBtn = document.createElement('button');
                allBtn.type = 'button';
                allBtn.className = 'dks-btn-primary';
                allBtn.innerHTML = `<span>Tilbage til alle 5 flader</span>${SVG_ARROW}`;
                allBtn.onclick = () => { activeRealmIdx = null; render(); };
                actions.appendChild(allBtn);
            }

            doneBox.appendChild(actions);
            quiz.appendChild(doneBox);
        } else {
            const task = station.tasks[qIdx];
            quiz.innerHTML = `
                <div class="dks-quiz-head">
                    <span class="dks-quiz-kicker">Prøv selv</span>
                    <span class="dks-quiz-count">Opgave ${qIdx + 1} / ${station.tasks.length}</span>
                </div>
                <p class="dks-quiz-prompt">${fmtMd(task.prompt)}</p>
            `;

            const optRow = document.createElement('div');
            optRow.className = 'dks-opt-row';
            const isAnswered = pickedIdx !== null;
            const isCorrect = pickedIdx === task.correct;

            task.options.forEach((opt, oIdx) => {
                const b = document.createElement('button');
                b.type = 'button';
                let cls = 'dks-opt-btn';
                if (isAnswered) {
                    if (oIdx === task.correct) cls += ' is-correct';
                    else if (oIdx === pickedIdx) cls += ' is-wrong';
                }
                b.className = cls;
                b.textContent = opt;
                b.onclick = () => {
                    pickedIdx = oIdx;
                    // Fejl-spejling: vis det valgte konceptualiserings-mode direkte i diagrammet
                    if (Array.isArray(task.optionModes) && task.optionModes[oIdx]) {
                        activeModeKey = task.optionModes[oIdx];
                    }
                    render();
                };
                optRow.appendChild(b);
            });
            quiz.appendChild(optRow);

            if (isAnswered) {
                const fb = document.createElement('div');
                fb.className = `dks-fb ${isCorrect ? 'ok' : 'bad'}`;
                fb.innerHTML = isCorrect
                    ? fmtMd(task.feedback)
                    : `Se diagrammet ovenfor — prøv igen eller se svaret: ${fmtMd(task.feedback)}`;
                quiz.appendChild(fb);

                if (isCorrect) {
                    const nextRow = document.createElement('div');
                    nextRow.style.marginTop = '0.75rem';
                    const nextQ = document.createElement('button');
                    nextQ.type = 'button';
                    nextQ.className = 'dks-btn-primary';
                    const isLast = qIdx + 1 >= station.tasks.length;
                    nextQ.innerHTML = `<span>${isLast ? 'Afslut station' : 'Næste opgave'}</span>${SVG_ARROW}`;
                    nextQ.onclick = () => {
                        if (isLast) {
                            markCompleted(station.id);
                            stationDone = true;
                        } else {
                            qIdx += 1;
                            pickedIdx = null;
                        }
                        render();
                    };
                    nextRow.appendChild(nextQ);
                    quiz.appendChild(nextRow);
                }
            }
        }

        card.appendChild(quiz);
        wrap.appendChild(card);
    }

    render();
}
