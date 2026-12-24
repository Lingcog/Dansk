/**
 * PolskGrammatikSansningView.js
 *
 * "Grammatik og min sansning af verden - Polsk" (6 kognitive hovedflader · 32 interaktive stationer).
 * Følger @sansning-principperne: jargonfri kontraster, nordisk skifer & petrol, nul emojis,
 * interaktive SVG-diagrammer med fejl-spejling, skjult ? Hvorfor?, dansk støttesprog til/fra
 * samt dansk feedback med fokusord-gloser efter hvert svar.
 */

import { POLSK_SANSNING_REALMS_PART1 } from '../data/polsk_sansning_part1.js';
import { POLSK_SANSNING_REALMS_PART2 } from '../data/polsk_sansning_part2.js';
import { renderPolskSansningSvg } from '../components/PolskSansningDiagrams.js';

const ALL_REALMS = [...POLSK_SANSNING_REALMS_PART1, ...POLSK_SANSNING_REALMS_PART2];

const COMPLETED_KEY = 'polsk_sansning_completed_v1';
const SUPPORT_KEY = 'polsk_sansning_da_support_v1';

const SVG_BACK = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>`;
const SVG_CHECK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const SVG_HELP = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
const SVG_BOOK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;
const SVG_GLOBE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
const SVG_ARROW = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;

function getCompletedSet() {
    try {
        const raw = sessionStorage.getItem(COMPLETED_KEY);
        return new Set(raw ? JSON.parse(raw) : []);
    } catch {
        return new Set();
    }
}

function markCompleted(stationId) {
    const s = getCompletedSet();
    s.add(stationId);
    try {
        sessionStorage.setItem(COMPLETED_KEY, JSON.stringify([...s]));
    } catch {}
}

function getDanishSupport() {
    try {
        const v = localStorage.getItem(SUPPORT_KEY);
        return v === null ? true : v === 'true';
    } catch {
        return true;
    }
}

function setDanishSupport(val) {
    try {
        localStorage.setItem(SUPPORT_KEY, val ? 'true' : 'false');
    } catch {}
}

function fmtMd(str) {
    return (str || '')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function injectStyles() {
    if (document.getElementById('polsk-sansning-styles')) return;
    const style = document.createElement('style');
    style.id = 'polsk-sansning-styles';
    style.textContent = `
        .pls-wrap {
            max-width: 960px;
            margin: 0 auto;
            padding: 1.25rem 1rem 3.5rem;
            color: #e2e8f0;
            font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .pls-topbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            margin-bottom: 1.25rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.13);
        }
        .pls-btn-ghost {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 8px;
            padding: 0.48rem 0.85rem;
            font-size: 0.86rem;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.15s, border-color 0.15s;
        }
        .pls-btn-ghost:hover {
            background: #232d3b;
            border-color: rgba(203, 213, 225, 0.3);
        }
        .pls-support-toggle {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 999px;
            padding: 0.42rem 0.9rem;
            font-size: 0.83rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pls-support-toggle.is-on {
            background: rgba(43, 110, 120, 0.24);
            border-color: #3d8b96;
            color: #7ec4ce;
        }
        .pls-hero {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.35rem 1.5rem;
            margin-bottom: 1.25rem;
        }
        .pls-kicker {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            font-size: 0.76rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.45rem;
        }
        .pls-hero h1 {
            margin: 0 0 0.4rem;
            font-size: 1.55rem;
            font-weight: 800;
            color: #f8fafc;
            letter-spacing: -0.01em;
        }
        .pls-hero p {
            margin: 0;
            color: #94a3b8;
            font-size: 0.94rem;
            line-height: 1.55;
            max-width: 68ch;
        }
        .pls-realms-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 1rem;
        }
        .pls-realm-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 13px;
            padding: 1.15rem 1.2rem;
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
            transition: border-color 0.15s, transform 0.15s;
        }
        .pls-realm-card:hover {
            border-color: #3d8b96;
            transform: translateY(-1px);
        }
        .pls-realm-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
        }
        .pls-realm-num {
            font-size: 0.75rem;
            font-weight: 800;
            color: #fbbf24;
            background: rgba(251, 191, 36, 0.12);
            border: 1px solid rgba(251, 191, 36, 0.28);
            border-radius: 6px;
            padding: 0.16rem 0.5rem;
        }
        .pls-realm-progress {
            font-size: 0.76rem;
            font-weight: 700;
            color: #94a3b8;
        }
        .pls-realm-progress.is-done {
            color: #4ade80;
        }
        .pls-realm-title {
            margin: 0;
            font-size: 1.08rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pls-realm-sub {
            margin: 0;
            font-size: 0.85rem;
            color: #94a3b8;
        }
        .pls-realm-steps {
            display: flex;
            flex-wrap: wrap;
            gap: 0.32rem;
            margin-top: 0.15rem;
        }
        .pls-step-chip {
            font-size: 0.73rem;
            color: #cbd5e1;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 6px;
            padding: 0.18rem 0.48rem;
        }
        .pls-step-chip.is-done {
            border-color: rgba(74, 222, 128, 0.4);
            color: #86efac;
        }
        .pls-realm-foot {
            margin-top: auto;
            padding-top: 0.55rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            border-top: 1px solid rgba(203, 213, 225, 0.09);
        }
        .pls-story-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            background: transparent;
            border: none;
            color: #94a3b8;
            font-size: 0.77rem;
            font-weight: 600;
            cursor: pointer;
            padding: 0.2rem 0;
        }
        .pls-story-pill:hover {
            color: #7ec4ce;
        }
        .pls-btn-primary {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            background: #2b6e78;
            color: #f8fafc;
            border: 1px solid #3d8b96;
            border-radius: 8px;
            padding: 0.48rem 0.9rem;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s;
        }
        .pls-btn-primary:hover {
            background: #35838f;
        }

        /* Slim Realm Lab */
        .pls-realm-nav {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-bottom: 1rem;
        }
        .pls-realm-tab {
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 8px;
            padding: 0.38rem 0.72rem;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
        }
        .pls-realm-tab.is-active {
            background: #e2e8f0;
            color: #0f172a;
            border-color: #e2e8f0;
        }
        .pls-lab-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1.35rem;
        }
        .pls-visual-path {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.4rem;
            margin-bottom: 1.15rem;
            padding-bottom: 0.9rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.11);
        }
        .pls-path-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 999px;
            padding: 0.34rem 0.78rem;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
        }
        .pls-path-btn.is-active {
            background: rgba(43, 110, 120, 0.28);
            border-color: #4c9ba6;
            color: #f8fafc;
        }
        .pls-path-btn.is-done {
            border-color: rgba(74, 222, 128, 0.45);
            color: #86efac;
        }
        .pls-path-arrow {
            color: #475569;
            font-size: 0.85rem;
            user-select: none;
        }
        .pls-station-head {
            margin-bottom: 0.9rem;
        }
        .pls-station-badge {
            display: inline-block;
            font-size: 0.74rem;
            font-weight: 800;
            color: #fbbf24;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            margin-bottom: 0.25rem;
        }
        .pls-station-title {
            margin: 0;
            font-size: 1.25rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .pls-mode-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.95rem;
        }
        .pls-mode-btn {
            background: #1a212b;
            color: #cbd5e1;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 9px;
            padding: 0.5rem 0.95rem;
            font-size: 0.88rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pls-mode-btn.is-active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .pls-svg-stage {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.65rem;
            margin-bottom: 0.85rem;
            transition: box-shadow 0.25s, border-color 0.25s;
        }
        .pls-svg-stage svg {
            display: block;
            width: 100%;
            max-width: 520px;
            height: auto;
            margin: 0 auto;
        }
        .pls-svg-stage.pls-mirror-flash {
            border-color: #fbbf24;
            box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.22);
        }
        .pls-example-bar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.65rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-left: 3px solid #2b6e78;
            border-radius: 9px;
            padding: 0.72rem 0.95rem;
            margin-bottom: 0.75rem;
        }
        .pls-example-sentence {
            font-size: 1.02rem;
            color: #f8fafc;
            line-height: 1.45;
        }
        .pls-example-sentence strong {
            color: #7ec4ce;
        }
        .pls-why-box {
            background: rgba(16, 20, 25, 0.75);
            border: 1px solid rgba(126, 196, 206, 0.28);
            border-radius: 9px;
            padding: 0.75rem 0.95rem;
            margin-bottom: 1rem;
            font-size: 0.88rem;
            color: #cbd5e1;
            line-height: 1.5;
        }
        .pls-why-box strong {
            color: #fde68a;
        }

        /* Prøv selv */
        .pls-try-box {
            margin-top: 1.15rem;
            padding-top: 1.05rem;
            border-top: 1px solid rgba(203, 213, 225, 0.12);
        }
        .pls-try-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 0.65rem;
        }
        .pls-try-tag {
            font-size: 0.76rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #fbbf24;
        }
        .pls-try-count {
            font-size: 0.8rem;
            font-weight: 700;
            color: #94a3b8;
        }
        .pls-try-prompt {
            font-size: 0.93rem;
            color: #cbd5e1;
            margin: 0 0 0.5rem;
            line-height: 1.45;
        }
        .pls-try-sentence {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-left: 3px solid #fbbf24;
            border-radius: 8px;
            padding: 0.7rem 0.95rem;
            font-size: 1.02rem;
            font-weight: 600;
            color: #f8fafc;
            margin-bottom: 0.8rem;
        }
        .pls-options {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
            margin-bottom: 0.8rem;
        }
        .pls-opt-btn {
            background: #1a212b;
            color: #f1f5f9;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 9px;
            padding: 0.55rem 1rem;
            font-size: 0.94rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
        }
        .pls-opt-btn:hover:not(:disabled) {
            background: #243040;
            border-color: #7ec4ce;
        }
        .pls-opt-btn.is-correct {
            background: rgba(34, 197, 94, 0.2);
            border-color: #4ade80;
            color: #bbf7d0;
        }
        .pls-opt-btn.is-wrong {
            background: rgba(239, 68, 68, 0.18);
            border-color: #f87171;
            color: #fecaca;
        }
        .pls-feedback {
            border-radius: 9px;
            padding: 0.78rem 0.95rem;
            font-size: 0.89rem;
            line-height: 1.5;
            margin-bottom: 0.75rem;
        }
        .pls-feedback.is-ok {
            background: rgba(34, 197, 94, 0.12);
            border: 1px solid rgba(74, 222, 128, 0.35);
            color: #dcfce7;
        }
        .pls-feedback.is-err {
            background: rgba(239, 68, 68, 0.12);
            border: 1px solid rgba(248, 113, 113, 0.35);
            color: #fee2e2;
        }
        .pls-mirror-cue {
            margin-top: 0.35rem;
            font-size: 0.81rem;
            font-weight: 700;
            color: #fbbf24;
        }
        .pls-bridge-reveal {
            margin-top: 1.1rem;
            background: rgba(43, 110, 120, 0.16);
            border: 1px solid #3d8b96;
            border-radius: 11px;
            padding: 1rem 1.15rem;
        }
        .pls-bridge-reveal.is-ending {
            background: rgba(34, 197, 94, 0.11);
            border-color: rgba(74, 222, 128, 0.45);
        }
        .pls-bridge-lines p {
            margin: 0 0 0.35rem;
            font-size: 0.91rem;
            color: #e2e8f0;
            line-height: 1.48;
        }
        .pls-bridge-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-top: 0.8rem;
        }
    `;
    document.head.appendChild(style);
}

export function renderPolskGrammatikSansningView(container, navigateFn, extraData = {}) {
    injectStyles();

    let supportDa = getDanishSupport();
    let activeRealmIdx = null;
    let activeStationIdx = 0;

    // Parse optional deep-link subPath (e.g. flade-1..flade-6)
    const sub = (extraData && extraData.subPath ? String(extraData.subPath).toLowerCase() : '');
    const m = sub.match(/flade[-_]?([1-6])/);
    if (m) {
        activeRealmIdx = Number(m[1]) - 1;
    }

    let activeModeKey = null;
    let showWhy = false;
    let taskIdx = 0;
    let answeredState = null; // { selectedIdx, isCorrect }
    let stationDone = false;

    function openRealm(rIdx, sIdx = 0) {
        activeRealmIdx = rIdx;
        activeStationIdx = sIdx;
        const st = ALL_REALMS[rIdx].stations[sIdx];
        activeModeKey = st.modes[0].key;
        showWhy = false;
        taskIdx = 0;
        answeredState = null;
        stationDone = false;
        render();
    }

    function selectStation(sIdx) {
        activeStationIdx = sIdx;
        const st = ALL_REALMS[activeRealmIdx].stations[sIdx];
        activeModeKey = st.modes[0].key;
        showWhy = false;
        taskIdx = 0;
        answeredState = null;
        stationDone = false;
        render();
    }

    function render() {
        const completed = getCompletedSet();
        container.innerHTML = '';

        const wrap = document.createElement('div');
        wrap.className = 'pls-wrap';

        // Top bar
        const topbar = document.createElement('div');
        topbar.className = 'pls-topbar';

        const leftBtns = document.createElement('div');
        leftBtns.style.cssText = 'display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;';

        const backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'pls-btn-ghost';
        backBtn.innerHTML = activeRealmIdx === null
            ? `${SVG_BACK}<span>${supportDa ? 'Tilbage' : 'Powrót'}</span>`
            : `${SVG_BACK}<span>${supportDa ? 'Alle 6 polske flader' : 'Wszystkie 6 obszarów'}</span>`;
        backBtn.onclick = () => {
            if (activeRealmIdx === null) {
                navigateFn('polsk_hub');
            } else {
                activeRealmIdx = null;
                render();
            }
        };
        leftBtns.appendChild(backBtn);

        if (activeRealmIdx === null) {
            const ordBtn = document.createElement('button');
            ordBtn.type = 'button';
            ordBtn.className = 'pls-btn-ghost';
            ordBtn.innerHTML = `<span>${supportDa ? 'Ord og min sansning (polsk) →' : 'Słowa i zmysły (PL) →'}</span>`;
            ordBtn.onclick = () => navigateFn('polsk_ord_sansning');
            leftBtns.appendChild(ordBtn);

            const dkBtn = document.createElement('button');
            dkBtn.type = 'button';
            dkBtn.className = 'pls-btn-ghost';
            dkBtn.innerHTML = `<span>${supportDa ? 'Dansk udgave →' : 'Wersja duńska →'}</span>`;
            dkBtn.onclick = () => navigateFn('grammatik_sansning');
            leftBtns.appendChild(dkBtn);

            const guideLink = document.createElement('a');
            guideLink.className = 'pls-btn-ghost';
            guideLink.href = 'polsk_grammatik_vejledning.html';
            guideLink.target = '_blank';
            guideLink.rel = 'noopener';
            guideLink.style.textDecoration = 'none';
            guideLink.title = 'Åbn brugervejledningen i en ny fane';
            guideLink.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg><span>${supportDa ? 'Brugervejledning' : 'Instrukcja'}</span>`;
            leftBtns.appendChild(guideLink);
        }

        const supBtn = document.createElement('button');
        supBtn.type = 'button';
        supBtn.className = `pls-support-toggle ${supportDa ? 'is-on' : ''}`;
        supBtn.innerHTML = `${SVG_GLOBE}<span>${supportDa ? 'Dansk støtte: til' : 'Tylko po polsku'}</span>`;
        supBtn.onclick = () => {
            supportDa = !supportDa;
            setDanishSupport(supportDa);
            render();
        };

        topbar.appendChild(leftBtns);
        topbar.appendChild(supBtn);
        wrap.appendChild(topbar);

        if (activeRealmIdx === null) {
            renderOverview(wrap, completed);
        } else {
            renderRealmLab(wrap, completed);
        }

        container.appendChild(wrap);
    }

    function renderOverview(wrap, completed) {
        const totalStations = ALL_REALMS.reduce((acc, r) => acc + r.stations.length, 0);
        const doneCount = ALL_REALMS.reduce((acc, r) => acc + r.stations.filter(s => completed.has(s.id)).length, 0);

        const hero = document.createElement('div');
        hero.className = 'pls-hero';
        hero.innerHTML = `
            <div class="pls-kicker">POLSK · 6 HOVEDFLADER · ${doneCount} / ${totalStations} STATIONER</div>
            <h1>${supportDa ? 'Grammatik og min sansning af verden - polsk' : 'Gramatyka i moje zmysły - polski'}</h1>
            <p>${supportDa
                ? 'Mærk hvordan polsk grammatik giver mening i rum, bevægelse og roller - fra køn, magnet-pakker og kasus til aspekt (film vs. foto), lokativ og nuancer. Et kognitivt supplement til de tre polske eventyr.'
                : 'Poczuj sens polskiej gramatyki w przestrzeni, ruchu i rolach - od rodzaju i przypadków po aspekt, miejscownik i niuanse.'}</p>
        `;
        wrap.appendChild(hero);

        const grid = document.createElement('div');
        grid.className = 'pls-realms-grid';

        ALL_REALMS.forEach((realm, rIdx) => {
            const realmDone = realm.stations.filter(s => completed.has(s.id)).length;
            const card = document.createElement('div');
            card.className = 'pls-realm-card';
            card.innerHTML = `
                <div class="pls-realm-head">
                    <span class="pls-realm-num">${supportDa ? `Flade ${realm.num}` : `Obszar ${realm.num}`}</span>
                    <span class="pls-realm-progress ${realmDone === realm.stations.length ? 'is-done' : ''}">${realmDone} / ${realm.stations.length}</span>
                </div>
                <h2 class="pls-realm-title">${supportDa ? realm.titleDa : realm.titlePl}</h2>
                <p class="pls-realm-sub">${supportDa ? realm.subtitleDa : realm.titlePl}</p>
                <div class="pls-realm-steps">
                    ${realm.stations.map((s, i) => `
                        <span class="pls-step-chip ${completed.has(s.id) ? 'is-done' : ''}">${s.num} ${realm.pathLabels[i]}</span>
                    `).join('')}
                </div>
                <div class="pls-realm-foot">
                    <button type="button" class="pls-story-pill" data-open-story="${realm.storyRef.id}" data-story-step="${realm.storyRef.step}">
                        ${SVG_BOOK}<span>${realm.storyRef.label}</span>
                    </button>
                    <button type="button" class="pls-btn-primary" data-open-realm="${rIdx}">
                        <span>${supportDa ? 'Åbn bane' : 'Otwórz'}</span>${SVG_ARROW}
                    </button>
                </div>
            `;
            card.querySelector('[data-open-realm]').onclick = () => openRealm(rIdx, 0);
            card.querySelector('[data-open-story]').onclick = () => {
                navigateFn('hc_andersen_eventyr', { subPath: `${realm.storyRef.id}/${realm.storyRef.step}` });
            };
            grid.appendChild(card);
        });

        wrap.appendChild(grid);
    }

    function renderRealmLab(wrap, completed) {
        const realm = ALL_REALMS[activeRealmIdx];
        const station = realm.stations[activeStationIdx];
        if (!activeModeKey || !station.modes.some(m => m.key === activeModeKey)) {
            activeModeKey = station.modes[0].key;
        }
        const currentMode = station.modes.find(m => m.key === activeModeKey) || station.modes[0];

        // Quick realm switcher strip
        const realmNav = document.createElement('div');
        realmNav.className = 'pls-realm-nav';
        ALL_REALMS.forEach((r, idx) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `pls-realm-tab ${idx === activeRealmIdx ? 'is-active' : ''}`;
            b.textContent = `${r.num}. ${supportDa ? r.titleDa : r.titlePl}`;
            b.onclick = () => openRealm(idx, 0);
            realmNav.appendChild(b);
        });
        wrap.appendChild(realmNav);

        const card = document.createElement('div');
        card.className = 'pls-lab-card';

        // 1. Visual path stepper
        const pathBar = document.createElement('div');
        pathBar.className = 'pls-visual-path';
        realm.stations.forEach((st, idx) => {
            if (idx > 0) {
                const arr = document.createElement('span');
                arr.className = 'pls-path-arrow';
                arr.textContent = '→';
                pathBar.appendChild(arr);
            }
            const isDone = completed.has(st.id);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `pls-path-btn ${idx === activeStationIdx ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`;
            btn.innerHTML = `${isDone ? SVG_CHECK : ''}<span>${st.num} ${realm.pathLabels[idx]}</span>`;
            btn.onclick = () => selectStation(idx);
            pathBar.appendChild(btn);
        });
        card.appendChild(pathBar);

        // Station heading
        const head = document.createElement('div');
        head.className = 'pls-station-head';
        head.innerHTML = `
            <span class="pls-station-badge">Station ${station.num} · ${supportDa ? realm.titleDa : realm.titlePl}</span>
            <h2 class="pls-station-title">${supportDa ? station.titleDa : station.titlePl}</h2>
        `;
        card.appendChild(head);

        // 2. Mode toggle buttons
        const modeRow = document.createElement('div');
        modeRow.className = 'pls-mode-row';
        station.modes.forEach(m => {
            const mb = document.createElement('button');
            mb.type = 'button';
            mb.className = `pls-mode-btn ${m.key === activeModeKey ? 'is-active' : ''}`;
            mb.textContent = supportDa ? m.labelDa : m.labelPl;
            mb.onclick = () => {
                activeModeKey = m.key;
                render();
            };
            modeRow.appendChild(mb);
        });
        card.appendChild(modeRow);

        // 3. Interactive SVG diagram + example sentence + ? Hvorfor?
        const svgStage = document.createElement('div');
        svgStage.className = 'pls-svg-stage';
        svgStage.id = 'pls-svg-stage';
        svgStage.innerHTML = renderPolskSansningSvg(station.svgType, activeModeKey);
        card.appendChild(svgStage);

        const exBar = document.createElement('div');
        exBar.className = 'pls-example-bar';
        exBar.innerHTML = `
            <div class="pls-example-sentence">${fmtMd(currentMode.sentencePl)}</div>
            <button type="button" class="pls-btn-ghost" id="pls-why-btn">
                ${SVG_HELP}<span>${supportDa ? (showWhy ? 'Skjul forklaring' : 'Hvorfor?') : (showWhy ? 'Ukryj' : 'Dlaczego?')}</span>
            </button>
        `;
        exBar.querySelector('#pls-why-btn').onclick = () => {
            showWhy = !showWhy;
            render();
        };
        card.appendChild(exBar);

        if (showWhy) {
            const whyBox = document.createElement('div');
            whyBox.className = 'pls-why-box';
            whyBox.innerHTML = fmtMd(supportDa ? currentMode.whyDa : currentMode.whyPl);
            card.appendChild(whyBox);
        }

        // 4. Prøv selv (3 quick everyday tasks with error-mirroring & Danish feedback)
        const tasks = station.quickTasks || [];
        const curTask = tasks[taskIdx];
        const tryBox = document.createElement('div');
        tryBox.className = 'pls-try-box';

        if (!stationDone && curTask) {
            tryBox.innerHTML = `
                <div class="pls-try-head">
                    <span class="pls-try-tag">${supportDa ? 'Prøv selv' : 'Spróbuj sam'}</span>
                    <span class="pls-try-count">${taskIdx + 1} / ${tasks.length}</span>
                </div>
                <p class="pls-try-prompt">${fmtMd(supportDa ? curTask.promptDa : curTask.promptPl)}</p>
                <div class="pls-try-sentence">${fmtMd(curTask.sentencePl)}</div>
                <div class="pls-options" id="pls-options"></div>
                <div id="pls-fb-slot"></div>
            `;

            const optWrap = tryBox.querySelector('#pls-options');
            const fbSlot = tryBox.querySelector('#pls-fb-slot');

            curTask.options.forEach((optText, oIdx) => {
                const ob = document.createElement('button');
                ob.type = 'button';
                ob.className = 'pls-opt-btn';
                ob.textContent = optText;

                if (answeredState) {
                    ob.disabled = true;
                    if (oIdx === curTask.correct) ob.classList.add('is-correct');
                    else if (oIdx === answeredState.selectedIdx) ob.classList.add('is-wrong');
                }

                ob.onclick = () => {
                    if (answeredState) return;
                    const isCorrect = oIdx === curTask.correct;
                    answeredState = { selectedIdx: oIdx, isCorrect };

                    // Error-mirroring: switch SVG to targetMode & flash
                    if (!isCorrect && curTask.targetMode) {
                        activeModeKey = curTask.targetMode;
                    }
                    render();

                    if (!isCorrect && curTask.targetMode) {
                        const stageEl = document.getElementById('pls-svg-stage');
                        if (stageEl) {
                            stageEl.classList.add('pls-mirror-flash');
                            setTimeout(() => stageEl.classList.remove('pls-mirror-flash'), 1200);
                        }
                    }
                };
                optWrap.appendChild(ob);
            });

            if (answeredState) {
                const fb = document.createElement('div');
                fb.className = `pls-feedback ${answeredState.isCorrect ? 'is-ok' : 'is-err'}`;
                const fbText = supportDa ? curTask.feedbackDa : curTask.feedbackPl;
                fb.innerHTML = `
                    <div>${fmtMd(fbText)}</div>
                    ${!answeredState.isCorrect ? `<div class="pls-mirror-cue">↑ ${supportDa ? 'Se mønstret fremhævet i diagrammet ovenfor' : 'Zobacz wzór na diagramie powyżej'}</div>` : ''}
                `;
                fbSlot.appendChild(fb);

                const nextBtn = document.createElement('button');
                nextBtn.type = 'button';
                nextBtn.className = 'pls-btn-primary';
                const isLastTask = taskIdx >= tasks.length - 1;
                nextBtn.innerHTML = `<span>${isLastTask ? (supportDa ? 'Fuldfør station' : 'Zakończ stację') : (supportDa ? 'Næste opgave' : 'Następne zadanie')}</span>${SVG_ARROW}`;
                nextBtn.onclick = () => {
                    if (isLastTask) {
                        markCompleted(station.id);
                        stationDone = true;
                        answeredState = null;
                    } else {
                        taskIdx++;
                        answeredState = null;
                    }
                    render();
                };
                fbSlot.appendChild(nextBtn);
            }
        }

        card.appendChild(tryBox);

        // 5. Completion bridge / ending card
        if (stationDone || completed.has(station.id)) {
            const bridge = document.createElement('div');
            bridge.className = `pls-bridge-reveal ${station.isEnding ? 'is-ending' : ''}`;
            const hasNextInRealm = activeStationIdx < realm.stations.length - 1;
            const hasNextRealm = activeRealmIdx < ALL_REALMS.length - 1;

            bridge.innerHTML = `
                <div class="pls-bridge-lines">
                    ${(station.bridgeLines || []).map(l => `<p>${fmtMd(l)}</p>`).join('')}
                </div>
                <div class="pls-bridge-actions" id="pls-bridge-actions"></div>
            `;

            const acts = bridge.querySelector('#pls-bridge-actions');

            if (hasNextInRealm) {
                const nextSt = realm.stations[activeStationIdx + 1];
                const nb = document.createElement('button');
                nb.type = 'button';
                nb.className = 'pls-btn-primary';
                nb.innerHTML = `<span>${supportDa ? `Næste station: ${nextSt.num} ${nextSt.titleDa}` : `Następna stacja: ${nextSt.num}`}</span>${SVG_ARROW}`;
                nb.onclick = () => selectStation(activeStationIdx + 1);
                acts.appendChild(nb);
            } else if (hasNextRealm) {
                const nextR = ALL_REALMS[activeRealmIdx + 1];
                const nb = document.createElement('button');
                nb.type = 'button';
                nb.className = 'pls-btn-primary';
                nb.innerHTML = `<span>${supportDa ? `Videre til Flade ${nextR.num}: ${nextR.titleDa}` : `Dalej: Obszar ${nextR.num}`}</span>${SVG_ARROW}`;
                nb.onclick = () => openRealm(activeRealmIdx + 1, 0);
                acts.appendChild(nb);
            }

            if (stationDone) {
                const retryBtn = document.createElement('button');
                retryBtn.type = 'button';
                retryBtn.className = 'pls-btn-ghost';
                retryBtn.textContent = supportDa ? 'Prøv stationen igen' : 'Powtórz stację';
                retryBtn.onclick = () => {
                    taskIdx = 0;
                    answeredState = null;
                    stationDone = false;
                    render();
                };
                acts.appendChild(retryBtn);
            }

            const storyBtn = document.createElement('button');
            storyBtn.type = 'button';
            storyBtn.className = 'pls-btn-ghost';
            storyBtn.innerHTML = `${SVG_BOOK}<span>${supportDa ? `Se i eventyret: ${realm.storyRef.label}` : realm.storyRef.label}</span>`;
            storyBtn.onclick = () => {
                navigateFn('hc_andersen_eventyr', { subPath: `${realm.storyRef.id}/${realm.storyRef.step}` });
            };
            acts.appendChild(storyBtn);

            card.appendChild(bridge);
        }

        wrap.appendChild(card);
    }

    render();
}
