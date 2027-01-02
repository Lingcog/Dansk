import { baseUrl } from '../utils/config.js';
import { ORD_SANSNING_FELTER, ORD_PARTIKEL_VAERKSTED, ORD_ORDBOG_VAERKSTED } from '../utils/ord_sansning_data.js';
import { speakSansningDanish } from '../components/SansningIntegration.js';
import { renderOrdNaestenEnsWorkshop } from '../components/OrdNaestenEnsWorkshop.js';

const ORD_DONE_STORAGE_KEY = 'ord_sansning_done_v1';

function loadDoneFields() {
    try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(ORD_DONE_STORAGE_KEY) : null;
        return new Set(raw ? JSON.parse(raw) : []);
    } catch {
        return new Set();
    }
}

function saveDoneField(fieldId) {
    try {
        const set = loadDoneFields();
        set.add(fieldId);
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(ORD_DONE_STORAGE_KEY, JSON.stringify([...set]));
        }
    } catch { /* ignore */ }
}

function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

/**
 * OrdSansningView - Søsterflade til "Grammatik og min sansning af verden":
 * "Ord og min sansning af verden" (#/da/ord_sansning)
 * Designsystem: @sansning (Nordisk skifer & petrol, monokrome SVG'er, skjult "? Hvorfor?")
 */
export function renderOrdSansningView(container, navigateFn, extraData = {}) {
    container.innerHTML = '';

    const root = document.createElement('div');
    root.className = 'ord-sansning-view';
    root.style.maxWidth = '1040px';
    root.style.margin = '0 auto';
    root.style.padding = '1rem 1rem 3.5rem';
    root.style.color = '#f1f5f9';

    const style = document.createElement('style');
    style.textContent = `
        .os-nav-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 0.75rem 1rem;
            margin-bottom: 1.1rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.6rem;
        }
        .os-nav-group {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.45rem;
        }
        .os-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #94a3b8;
            border-radius: 999px;
            padding: 0.42rem 0.85rem;
            font-size: 0.83rem;
            font-weight: 700;
            cursor: pointer;
            text-decoration: none;
            transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .os-pill:hover {
            background: rgba(255, 255, 255, 0.07);
            border-color: rgba(203, 213, 225, 0.36);
            color: #f1f5f9;
        }
        .os-pill.active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }
        .os-pill.primary {
            background: #2b6e78;
            border-color: #3d8b96;
            color: #ffffff;
        }
        .os-pill.primary:hover {
            background: #35838f;
            border-color: #4c9ba6;
        }
        .os-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 16px;
            padding: 1.25rem 1.35rem;
            margin-bottom: 1.15rem;
        }
        .os-hero-badge {
            display: inline-block;
            background: rgba(43, 110, 120, 0.2);
            border: 1px solid rgba(76, 155, 166, 0.45);
            color: #7ec4ce;
            font-size: 0.74rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            padding: 0.25rem 0.68rem;
            border-radius: 999px;
            margin-bottom: 0.55rem;
        }
        .os-h1 {
            margin: 0 0 0.35rem;
            font-size: 1.55rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .os-sub {
            margin: 0;
            font-size: 0.94rem;
            color: #94a3b8;
            line-height: 1.5;
        }
        .os-steps-nav {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 1.15rem;
        }
        .os-grid-10 {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 0.85rem;
        }
        .os-field-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1rem 1.1rem;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 0.65rem;
            text-align: left;
            transition: border-color 0.15s ease, background 0.15s ease;
        }
        .os-field-card:hover {
            border-color: rgba(94, 234, 212, 0.45);
            background: #18202a;
        }
        .os-field-card.done {
            border-color: rgba(74, 222, 128, 0.38);
        }
        .os-field-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.4rem;
        }
        .os-field-num {
            font-size: 0.74rem;
            font-weight: 800;
            color: #7ec4ce;
            text-transform: uppercase;
            letter-spacing: 0.04em;
        }
        .os-field-trin {
            font-size: 0.72rem;
            font-weight: 700;
            color: #94a3b8;
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 999px;
            padding: 0.15rem 0.52rem;
        }
        .os-field-card.done .os-field-trin {
            color: #86efac;
            border-color: rgba(74, 222, 128, 0.35);
        }
        .os-field-title {
            margin: 0;
            font-size: 1.08rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .os-field-words {
            font-size: 0.84rem;
            color: #cbd5e1;
            line-height: 1.4;
        }
        .os-stage {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 1rem 1.1rem;
            margin-bottom: 0.95rem;
        }
        .os-word-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 0.9rem;
        }
        .os-word-btn {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.18);
            color: #cbd5e1;
            border-radius: 10px;
            padding: 0.5rem 0.9rem;
            font-size: 0.94rem;
            font-weight: 800;
            cursor: pointer;
        }
        .os-word-btn:hover { border-color: rgba(203, 213, 225, 0.42); color: #f8fafc; }
        .os-word-btn.active {
            background: rgba(43, 110, 120, 0.28);
            border-color: #5eead4;
            color: #ffffff;
        }
        .os-meters-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 0.7rem;
            margin-bottom: 0.85rem;
        }
        .os-meter-box {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 12px;
            padding: 0.75rem 0.85rem;
        }
        .os-meter-label {
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #94a3b8;
            margin-bottom: 0.45rem;
        }
        .os-bar-row {
            display: flex;
            gap: 0.3rem;
            align-items: flex-end;
            height: 46px;
            margin: 0.35rem 0;
        }
        .os-bar-seg {
            flex: 1;
            border-radius: 5px;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            transition: background 0.2s ease, border-color 0.2s ease;
        }
        .os-bar-seg.lit {
            background: rgba(251, 191, 36, 0.3);
            border-color: #fbbf24;
        }
        .os-sent-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.6rem;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 11px;
            padding: 0.68rem 0.9rem;
        }
        .os-ordbog-box {
            margin-top: 0.8rem;
            background: rgba(43, 110, 120, 0.12);
            border: 1px solid rgba(76, 155, 166, 0.38);
            border-left: 3px solid #5eead4;
            border-radius: 12px;
            padding: 0.9rem 1rem;
        }
        .os-ordbog-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 0.6rem;
            margin-bottom: 0.7rem;
        }
        .os-ordbog-cell {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 9px;
            padding: 0.6rem 0.75rem;
            font-size: 0.85rem;
            color: #e2e8f0;
            line-height: 1.4;
        }
        .os-ordbog-kicker {
            font-size: 0.7rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #7ec4ce;
            margin-bottom: 0.25rem;
        }
        .os-q-box {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            border-radius: 14px;
            padding: 1rem 1.1rem;
        }
        .os-q-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.77rem;
            font-weight: 800;
            color: #94a3b8;
            margin-bottom: 0.45rem;
        }
        .os-q-prompt {
            font-size: 1.02rem;
            font-weight: 700;
            color: #f8fafc;
            margin-bottom: 0.75rem;
            line-height: 1.45;
        }
        .os-opts {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .os-opt-btn {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.22);
            color: #f8fafc;
            border-radius: 10px;
            padding: 0.55rem 0.95rem;
            font-size: 0.92rem;
            font-weight: 800;
            cursor: pointer;
        }
        .os-opt-btn:hover:not(:disabled) { border-color: rgba(203, 213, 225, 0.48); }
        .os-opt-btn.ok { background: rgba(22, 163, 74, 0.22); border-color: #4ade80; color: #bbf7d0; }
        .os-opt-btn.no { background: rgba(220, 38, 38, 0.2); border-color: #f87171; color: #fecaca; }
        .os-scale-slots {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 0.5rem;
            margin-bottom: 0.85rem;
        }
        @media (max-width: 640px) {
            .os-scale-slots { grid-template-columns: 1fr; }
        }
        .os-scale-slot {
            background: #151a21;
            border: 1.5px dashed rgba(203, 213, 225, 0.24);
            border-radius: 11px;
            padding: 0.65rem 0.55rem;
            text-align: center;
            min-height: 66px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 0.25rem;
            cursor: pointer;
        }
        .os-scale-slot.filled {
            border-style: solid;
            border-color: #5eead4;
            background: rgba(43, 110, 120, 0.16);
        }
        .os-scale-slot.ok { border-color: #4ade80; background: rgba(22, 163, 74, 0.16); }
        .os-scale-slot.no { border-color: #f87171; background: rgba(220, 38, 38, 0.15); }
        .os-search-input {
            width: 100%;
            box-sizing: border-box;
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #f8fafc;
            border-radius: 10px;
            padding: 0.62rem 0.9rem;
            font-size: 0.92rem;
            margin-bottom: 0.9rem;
        }
        /* Panorama-vrimlebillede + 5-zoners rullemenu */
        .os-vrimmel-card {
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 14px;
            padding: 0.85rem;
            margin-bottom: 0.95rem;
        }
        .os-vrimmel-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.7rem;
        }
        .os-vrimmel-frame {
            position: relative;
            width: 100%;
            border-radius: 11px;
            overflow: hidden;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
        }
        .os-vrimmel-frame img {
            width: 100%;
            height: auto;
            display: block;
        }
        .os-vrimmel-zone {
            position: absolute;
            top: 0;
            bottom: 0;
            border: 2px solid transparent;
            background: rgba(15, 20, 27, 0.08);
            cursor: pointer;
            transition: background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: center;
            padding: 0.45rem 0.25rem;
        }
        .os-vrimmel-zone:hover {
            background: rgba(251, 191, 36, 0.08);
            border-color: rgba(251, 191, 36, 0.55);
        }
        .os-vrimmel-zone.active {
            background: rgba(251, 191, 36, 0.12);
            border-color: #fbbf24;
            box-shadow: inset 0 0 0 1px rgba(251, 191, 36, 0.5);
        }
        .os-vrimmel-zone.ok {
            border-color: #4ade80;
            background: rgba(22, 163, 74, 0.14);
        }
        .os-vrimmel-zone.no {
            border-color: #f87171;
            background: rgba(220, 38, 38, 0.14);
        }
        .os-vz-badge {
            background: rgba(15, 20, 27, 0.86);
            border: 1px solid rgba(203, 213, 225, 0.28);
            color: #f8fafc;
            font-size: 0.72rem;
            font-weight: 800;
            padding: 0.18rem 0.5rem;
            border-radius: 999px;
            backdrop-filter: blur(4px);
        }
        .os-vrimmel-zone.active .os-vz-badge {
            background: #fbbf24;
            border-color: #fbbf24;
            color: #0f172a;
        }
        .os-vrimmel-dropdowns {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 0.5rem;
            margin-top: 0.75rem;
        }
        @media (max-width: 720px) {
            .os-vrimmel-dropdowns { grid-template-columns: 1fr; }
        }
        .os-vd-cell {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.15);
            border-radius: 10px;
            padding: 0.55rem 0.6rem;
            display: flex;
            flex-direction: column;
            gap: 0.32rem;
        }
        .os-vd-cell.ok { border-color: #4ade80; }
        .os-vd-cell.no { border-color: #f87171; }
        .os-vd-select {
            width: 100%;
            background: #0f141b;
            border: 1px solid rgba(203, 213, 225, 0.24);
            color: #f8fafc;
            border-radius: 8px;
            padding: 0.42rem 0.5rem;
            font-size: 0.86rem;
            font-weight: 700;
            cursor: pointer;
        }
    `;
    root.appendChild(style);

    const audioSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
    const bookSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;
    const checkSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
    const extSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

    // State
    let activeStep = 'trin1'; // 'trin1' | 'trin2' | 'trin3' | 'trin4'
    let trin4PairId = null;
    let activeFieldId = null; // null = 10-card grid, or 'felt_1'..'felt_10'
    let fieldSubTab = 'udforsk'; // 'udforsk' | 'brikker' | 'skala' | 'sporjagt'
    let activeWordIdx = 0;
    let showWhy = false;
    let showOrdbog = false;

    // Vrimlebillede + rullemenu-tilstand i 1. Udforsk
    let vrimmelMode = 'udforsk'; // 'udforsk' | 'gaet'
    let vrimmelPure = false;
    let vrimmelHelpPower = false; // DU1-stillads: vis kraft-tal (1/5..5/5)
    let vrimmelGuesses = ['', '', '', '', ''];
    let vrimmelChecked = false;

    // 2. Sæt brikken på state
    let brickOrder = [0, 1, 2, 3, 4];
    let brickOptOrders = [];
    let brickIdx = 0;
    let brickChoice = null;
    let brickScore = 0;
    let brickDone = false;

    // 3. Sæt på skala state
    let scalePool = [];
    let scaleSlots = [null, null, null, null, null];
    let scaleChecked = false;
    let scaleDone = false;

    // Sporjagt state
    let huntOrder = [0, 1, 2, 3, 4];
    let huntOptOrders = [];
    let huntIdx = 0;
    let huntChoice = null;
    let huntScore = 0;
    let huntDone = false;

    // Partikelværksted state (Trin 2)
    const PV_MASTERY_KEY = 'ord_sansning_pv_mastery_v1';
    function loadPvMastery() {
        try {
            const raw = localStorage.getItem(PV_MASTERY_KEY);
            const parsed = raw ? JSON.parse(raw) : {};
            return (parsed && typeof parsed === 'object') ? parsed : {};
        } catch { return {}; }
    }
    function savePvMastery(verbId, roundId) {
        try {
            const m = loadPvMastery();
            const arr = Array.isArray(m[verbId]) ? m[verbId] : [];
            if (!arr.includes(roundId)) arr.push(roundId);
            m[verbId] = arr;
            localStorage.setItem(PV_MASTERY_KEY, JSON.stringify(m));
        } catch { /* ignore */ }
    }
    function renderMasteryDotsHtml(verbId, rounds) {
        if (!Array.isArray(rounds) || !rounds.length) return '';
        const done = (loadPvMastery()[verbId] || []);
        return `<span style="display:inline-flex; align-items:center; gap:4px; margin-left:0.42rem; vertical-align:middle;" title="${done.length} af ${rounds.length} runder fuldført" aria-label="${done.length} af ${rounds.length} runder fuldført">${rounds.map(r => {
            const isDone = done.includes(r.id);
            return `<span style="display:inline-block; width:9px; height:9px; border-radius:999px; transition:all 0.2s ease; background:${isDone ? '#4ade80' : 'rgba(15,20,27,0.75)'}; border:1.5px solid ${isDone ? '#bbf7d0' : 'rgba(203,213,225,0.48)'}; ${isDone ? 'box-shadow:0 0 8px rgba(74,222,128,0.9);' : ''}"></span>`;
        }).join('')}</span>`;
    }

    let pvSubTab = 'udforsk'; // 'udforsk' | 'ord_traen' | 'traen'
    let pvVerbIdx = 0;
    let pvPartId = 'op';
    let pvShowWhy = false;
    let pvReturnFieldId = null;
    let pvTraenIdx = 0, pvTraenChoice = null, pvTraenScore = 0, pvTraenDone = false;

    // Per-verb 3-round micro-trainer state (Fysisk → Udvidet → Overført)
    let pvRoundIdx = 0;
    let pvRoundOrder = [];
    let pvRoundOptOrders = [];
    let pvRoundQIdx = 0;
    let pvRoundChoice = null;
    let pvRoundScore = 0;
    let pvRoundDone = false;

    function initPvRound(vObj, rIdx = 0) {
        const rounds = (vObj && Array.isArray(vObj.traening)) ? vObj.traening : [];
        pvRoundIdx = Math.max(0, Math.min(rIdx, Math.max(0, rounds.length - 1)));
        const round = rounds[pvRoundIdx];
        if (!round || !Array.isArray(round.opgaver)) {
            pvRoundOrder = [];
            pvRoundOptOrders = [];
            pvRoundQIdx = 0;
            pvRoundChoice = null;
            pvRoundScore = 0;
            pvRoundDone = false;
            return;
        }
        const idxs = Array.from({ length: round.opgaver.length }, (_, i) => i);
        pvRoundOrder = shuffleArray(idxs);
        pvRoundOptOrders = pvRoundOrder.map(qi => shuffleArray(round.opgaver[qi].valg));
        pvRoundQIdx = 0;
        pvRoundChoice = null;
        pvRoundScore = 0;
        pvRoundDone = false;
    }

    // Ordbogs-værksted state (Trin 3)
    let portalSubTab = 'udforsk'; // 'udforsk' | 'baneA' | 'baneB' | 'baneC'
    let portalShowWhy = false;
    let portalShowVideo = false;
    let portalVideoSubDa = true;
    let portalQuery = '';
    let portalOpenLemma = null;
    let portalActiveBranch = 'metafor'; // 'metafor' | 'metonymi' | 'meronymi'

    let baWordIdx = 0;
    const baCompletedWords = new Set();
    let baIdx = 0, baChoice = null, baScore = 0, baDone = false;
    let bbIdx = 0, bbChoice = null, bbScore = 0, bbDone = false;
    let bcIdx = 0, bcChoice = null, bcScore = 0, bcDone = false;

    function initFieldShuffles(field) {
        if (!field) return;
        const n = field.ord.length;
        const idxs = Array.from({ length: n }, (_, i) => i);
        // Shuffle brick question order (ensure it doesn't stay strictly 0,1,2,3,4)
        brickOrder = shuffleArray(idxs);
        if (brickOrder.every((v, i) => v === i) && n > 1) {
            [brickOrder[0], brickOrder[1]] = [brickOrder[1], brickOrder[0]];
        }
        brickOptOrders = brickOrder.map(targetIdx => {
            const others = shuffleArray(idxs.filter(i => i !== targetIdx)).slice(0, 2);
            return shuffleArray([targetIdx, ...others]);
        });

        // Shuffle scale word pool (ensure it doesn't match skalaOrder)
        scalePool = shuffleArray(field.ord.map(o => o.lemma));
        if (field.skalaOrder && scalePool.every((l, i) => l === field.skalaOrder[i]) && scalePool.length > 1) {
            [scalePool[0], scalePool[scalePool.length - 1]] = [scalePool[scalePool.length - 1], scalePool[0]];
        }

        // Shuffle Sporjagt question order and option order per question
        const hIdxs = Array.from({ length: field.sporjagt.length }, (_, i) => i);
        huntOrder = shuffleArray(hIdxs);
        huntOptOrders = huntOrder.map(qIdx => {
            const q = field.sporjagt[qIdx];
            const targetLemma = q.lemma || q.svar;
            const opts = field.ord.map(w => (w.lemma === targetLemma ? q.svar : w.lemma));
            return shuffleArray(opts);
        });
    }

    function resetFieldWorkshop(field) {
        fieldSubTab = 'udforsk';
        activeWordIdx = 0;
        showWhy = false;
        showOrdbog = false;
        vrimmelMode = 'udforsk';
        vrimmelPure = false;
        vrimmelHelpPower = false;
        vrimmelGuesses = ['', '', '', '', ''];
        vrimmelChecked = false;
        brickIdx = 0;
        brickChoice = null;
        brickScore = 0;
        brickDone = false;
        scaleSlots = [null, null, null, null, null];
        scaleChecked = false;
        scaleDone = false;
        huntIdx = 0;
        huntChoice = null;
        huntScore = 0;
        huntDone = false;
        initFieldShuffles(field);
    }

    function renderDirectionSvg(retning, customLabel = '') {
        const arrowMap = {
            ind: `<line x1="18" y1="24" x2="62" y2="24" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/><polyline points="54,17 63,24 54,31" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="78" cy="24" r="9" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/>`,
            ud: `<circle cx="24" cy="24" r="9" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2"/><line x1="36" y1="24" x2="82" y2="24" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/><polyline points="74,17 83,24 74,31" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
            ro: `<circle cx="52" cy="24" r="14" fill="rgba(94,234,212,0.12)" stroke="#5eead4" stroke-width="2" stroke-dasharray="4 3"/><circle cx="52" cy="24" r="4" fill="#5eead4"/>`,
            frem: `<line x1="16" y1="24" x2="84" y2="24" stroke="#5eead4" stroke-width="2.6" stroke-linecap="round"/><polyline points="75,17 85,24 75,31" fill="none" stroke="#5eead4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
            op: `<line x1="52" y1="40" x2="52" y2="10" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/><polyline points="44,18 52,9 60,18" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
            ned: `<line x1="52" y1="8" x2="52" y2="38" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/><polyline points="44,30 52,39 60,30" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
            vaek: `<circle cx="28" cy="24" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><line x1="40" y1="24" x2="78" y2="14" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="4 3"/><polyline points="71,10 80,13 74,20" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
        };
        const labelMap = { ind: 'Ind mod dig', ud: 'Ud fra kilden', ro: 'Ro på stedet', frem: 'Fremad i rummet', op: 'Opad', ned: 'Nedad', vaek: 'Slip / væk' };
        return `
            <svg viewBox="0 0 104 48" width="104" height="48" style="display:block;">${arrowMap[retning] || arrowMap.ro}</svg>
            <div style="font-size:0.8rem; color:#cbd5e1; font-weight:700; margin-top:0.2rem;">${customLabel || labelMap[retning] || 'På stedet'}</div>
        `;
    }

    function renderLensSvg(linse) {
        const svgMap = {
            bred: `<circle cx="18" cy="24" r="6" fill="#38bdf8"/><polygon points="26,24 90,6 90,42" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.5"/>`,
            smal: `<circle cx="18" cy="24" r="6" fill="#fbbf24"/><polygon points="26,24 90,15 90,33" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="1.5"/>`,
            punkt: `<circle cx="18" cy="24" r="6" fill="#fbbf24"/><line x1="26" y1="24" x2="82" y2="24" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4 3"/><circle cx="86" cy="24" r="5" fill="#fbbf24"/>`,
            lukket: `<rect x="26" y="10" width="52" height="28" rx="8" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="2"/>`,
            neutral_lugt: `<circle cx="18" cy="24" r="6.5" fill="rgba(148,163,184,0.22)" stroke="#94a3b8" stroke-width="2"/><line x1="30" y1="15" x2="68" y2="15" stroke="#94a3b8" stroke-width="2.1" stroke-linecap="round"/><line x1="30" y1="24" x2="72" y2="24" stroke="#cbd5e1" stroke-width="2.1" stroke-linecap="round"/><line x1="30" y1="33" x2="68" y2="33" stroke="#94a3b8" stroke-width="2.1" stroke-linecap="round"/><circle cx="86" cy="24" r="8" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="1.8"/><line x1="82" y1="24" x2="90" y2="24" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>`,
            behagelig_lugt: `<circle cx="18" cy="24" r="6.5" fill="rgba(94,234,212,0.22)" stroke="#5eead4" stroke-width="2"/><path d="M30 16 Q42 10 52 16 T72 15" fill="none" stroke="#5eead4" stroke-width="2.1" stroke-linecap="round"/><path d="M30 25 Q42 19 52 25 T72 24" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round"/><path d="M30 34 Q42 28 52 34 T72 33" fill="none" stroke="#5eead4" stroke-width="2.1" stroke-linecap="round"/><circle cx="87" cy="24" r="9" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="1.8"/><line x1="87" y1="19" x2="87" y2="29" stroke="#4ade80" stroke-width="2" stroke-linecap="round"/><line x1="82" y1="24" x2="92" y2="24" stroke="#4ade80" stroke-width="2" stroke-linecap="round"/>`,
            ubehagelig_lugt: `<circle cx="18" cy="24" r="6.5" fill="rgba(248,113,113,0.22)" stroke="#f87171" stroke-width="2"/><polyline points="30,15 39,10 47,18 56,10 65,18 72,13" fill="none" stroke="#f87171" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><polyline points="30,24 39,19 47,27 56,19 65,27 72,22" fill="none" stroke="#f87171" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="30,33 39,28 47,36 56,28 65,36 72,31" fill="none" stroke="#fb923c" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="87" cy="24" r="9" fill="rgba(248,113,113,0.16)" stroke="#f87171" stroke-width="1.8"/><line x1="82" y1="24" x2="92" y2="24" stroke="#f87171" stroke-width="2.2" stroke-linecap="round"/>`,
            svag_anelse: `<path d="M18 28 Q34 18 48 26 T76 22" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 4" stroke-linecap="round"/><circle cx="84" cy="22" r="5" fill="rgba(56,189,248,0.18)" stroke="#7dd3fc" stroke-width="1.6" stroke-dasharray="2 2"/>`
        };
        const labelMap = {
            bred: 'Bredt overblik',
            smal: 'Smal fokusstråle',
            punkt: 'Skarpt punkt',
            lukket: 'Afgrænset ramme',
            neutral_lugt: 'Neutral karakter (bestemt lugt)',
            behagelig_lugt: 'Behagelig (+)',
            ubehagelig_lugt: 'Ubehagelig (−)',
            svag_anelse: 'Svag antydning'
        };
        return `
            <svg viewBox="0 0 104 48" width="104" height="48" style="display:block;">${svgMap[linse] || svgMap.bred}</svg>
            <div style="font-size:0.8rem; color:#cbd5e1; font-weight:700; margin-top:0.2rem;">${labelMap[linse] || 'Bredt'}</div>
        `;
    }

    function renderPartikelSvg(verbLemma, partId) {
        const vectors = {
            op: `<path d="M235 92 L235 42 L274 42" fill="none" stroke="#5eead4" stroke-width="2.3" stroke-linecap="round"/><line x1="266" y1="86" x2="266" y2="48" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/><polyline points="258,56 266,46 274,56" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
            ned: `<line x1="224" y1="88" x2="324" y2="88" stroke="#5eead4" stroke-width="2.3" stroke-linecap="round"/><line x1="274" y1="36" x2="274" y2="76" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/><polyline points="266,68 274,78 282,68" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
            af: `<rect x="220" y="42" width="40" height="32" rx="6" fill="#1e293b" stroke="#7dd3fc" stroke-width="2"/><circle cx="308" cy="76" r="12" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.2"/><line x1="266" y1="56" x2="294" y2="70" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/><polyline points="284,72 296,71 290,61" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
            på: `<line x1="226" y1="82" x2="322" y2="82" stroke="#7dd3fc" stroke-width="2.6" stroke-linecap="round"/><circle cx="274" cy="64" r="13" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2.2"/><line x1="234" y1="42" x2="264" y2="56" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="5 3"/>`,
            ud: `<rect x="220" y="40" width="44" height="44" rx="6" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2"/><line x1="248" y1="62" x2="314" y2="44" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/><polyline points="304,40 316,43 309,53" fill="none" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`
        };
        return `
            <svg viewBox="0 0 360 120" width="100%" style="max-width:440px; display:block; margin:0 auto;">
                <rect width="360" height="120" rx="12" fill="#151a21" stroke="#334155" stroke-width="1.4"/>
                <rect x="24" y="38" width="78" height="44" rx="10" fill="#1a212b" stroke="#475569" stroke-width="1.5"/>
                <text x="63" y="65" text-anchor="middle" fill="#94a3b8" font-size="13.5" font-weight="700">₀${verbLemma}</text>
                <rect x="108" y="38" width="76" height="44" rx="10" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.2"/>
                <text x="146" y="65" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">'${partId.toUpperCase()}</text>
                ${vectors[partId] || vectors.op}
            </svg>
        `;
    }

    function renderOrdbogGrenHtml(wordObj) {
        const ob = wordObj.ordbog;
        return `
            <div class="os-ordbog-box">
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.65rem;">
                    <span style="font-size:0.78rem; font-weight:800; color:#7ec4ce; text-transform:uppercase; letter-spacing:0.05em;">
                        Ordbogs-grenen · ${wordObj.lemma}
                    </span>
                    <a href="${ob.ddoUrl}" target="_blank" rel="noopener noreferrer" class="os-pill primary" style="padding:0.28rem 0.72rem; font-size:0.78rem;">
                        <span>Slå op i Den Danske Ordbog</span> ${extSvg}
                    </a>
                </div>
                <div class="os-ordbog-grid">
                    <div class="os-ordbog-cell">
                        <div class="os-ordbog-kicker">1. Fra krop til tanke (Metafor)</div>
                        <div>${ob.metafor}</div>
                    </div>
                    <div class="os-ordbog-cell">
                        <div class="os-ordbog-kicker">2. Naboer i samme scene (Metonymi)</div>
                        <div>${ob.metonymi}</div>
                    </div>
                    <div class="os-ordbog-cell">
                        <div class="os-ordbog-kicker">3. Del og helhed (Meronymi)</div>
                        <div>${ob.meronymi}</div>
                    </div>
                </div>
                <div style="font-size:0.83rem; color:#cbd5e1; line-height:1.45;">
                    <strong style="color:#fde68a;">Opdagelsesopgave i DDO:</strong> ${ob.ddoTask}
                </div>
            </div>
        `;
    }

    function renderSporjagtHtml(field) {
        if (huntDone) {
            return `
                <div class="os-q-box" style="border-color:rgba(74,222,128,0.4);">
                    <div class="os-q-meta">
                        <span style="color:#86efac; text-transform:uppercase;">Sporjagt gennemført</span>
                        <span>${huntScore} / ${field.sporjagt.length} rigtige</span>
                    </div>
                    <p style="margin:0 0 0.85rem; font-size:0.94rem; color:#e2e8f0;">
                        Du har nu gennemført <strong>Felt ${field.num}: ${field.titel}</strong>.
                    </p>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                        <button type="button" class="os-pill" id="os-hunt-retry">Prøv igen ↻</button>
                        <button type="button" class="os-pill primary" id="os-back-grid">Tilbage til de 12 sansefelter →</button>
                    </div>
                </div>
            `;
        }
        const qIdx = (huntOrder[huntIdx] !== undefined) ? huntOrder[huntIdx] : huntIdx;
        const q = field.sporjagt[qIdx];
        const targetLemma = q.lemma || q.svar;
        const opts = (huntOptOrders[huntIdx] && huntOptOrders[huntIdx].length)
            ? huntOptOrders[huntIdx]
            : field.ord.map(w => (w.lemma === targetLemma ? q.svar : w.lemma));
        const isCorrect = huntChoice === q.svar;
        const completedSentence = q.saetning.replace('____', q.svar);

        return `
            <div class="os-q-box">
                <div class="os-q-meta">
                    <span style="color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">Sporjagt · Vælg det rigtige ord</span>
                    <span>${huntIdx + 1} / ${field.sporjagt.length}</span>
                </div>
                <div class="os-q-prompt">${q.saetning}</div>
                <div class="os-opts">
                    ${opts.map(opt => {
                        let cls = 'os-opt-btn';
                        if (huntChoice !== null) {
                            if (opt === q.svar) cls += ' ok';
                            else if (opt === huntChoice) cls += ' no';
                        }
                        return `<button type="button" class="${cls}" data-hunt-opt="${opt}" ${huntChoice !== null ? 'disabled' : ''}>${opt}</button>`;
                    }).join('')}
                </div>
                ${huntChoice !== null ? `
                    <div style="margin-top:0.75rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; font-size:0.88rem; color:${isCorrect ? '#86efac' : '#fde68a'};">
                        <span>${isCorrect ? '✓ ' : ''}${q.feedback}</span>
                        <div style="display:flex; gap:0.45rem; align-items:center;">
                            <button type="button" class="os-pill" id="os-hunt-speak" data-speak="${completedSentence}">${audioSvg} <span>Lyt</span></button>
                            <button type="button" class="os-pill primary" id="os-hunt-next">
                                ${huntIdx < field.sporjagt.length - 1 ? 'Næste →' : 'Afslut felt →'}
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    function renderMiniProfileTileHtml(opt, targetWord) {
        let border = 'rgba(203,213,225,0.22)';
        let bg = '#151a21';
        if (brickChoice !== null) {
            if (opt.lemma === targetWord.lemma) { border = '#4ade80'; bg = 'rgba(22,163,74,0.18)'; }
            else if (opt.lemma === brickChoice) { border = '#f87171'; bg = 'rgba(220,38,38,0.16)'; }
        }
        return `
            <button type="button" data-brick-opt="${opt.lemma}" ${brickChoice !== null ? 'disabled' : ''}
                style="background:${bg}; border:1.5px solid ${border}; border-radius:13px; padding:0.75rem 0.8rem; cursor:pointer; text-align:left; display:flex; flex-direction:column; gap:0.5rem;">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:0.35rem;">
                    <span style="font-size:0.86rem; font-weight:800; color:#f8fafc;">${opt.ikonLabel}</span>
                    <span style="font-size:0.72rem; font-weight:800; color:#fbbf24;">${opt.kraft}/5</span>
                </div>
                <!-- Statisk mini-udgave af de 3 målere fra Udforsk -->
                <div style="display:grid; grid-template-columns:1fr 0.9fr 1fr; gap:0.4rem; align-items:end; background:#0f141b; border-radius:9px; padding:0.45rem 0.5rem;">
                    <div style="transform:scale(0.82); transform-origin:left center;">
                        ${renderDirectionSvg(opt.retning).split('<div')[0]}
                    </div>
                    <div style="display:flex; gap:2px; align-items:flex-end; height:32px; padding-bottom:4px;">
                        ${[1, 2, 3, 4, 5].map(n => `<div style="flex:1; height:${8 + n * 4}px; border-radius:3px; background:${n <= opt.kraft ? 'rgba(251,191,36,0.5)' : '#1a212b'}; border:1px solid ${n <= opt.kraft ? '#fbbf24' : 'rgba(203,213,225,0.14)'};"></div>`).join('')}
                    </div>
                    <div style="transform:scale(0.82); transform-origin:right center;">
                        ${renderLensSvg(opt.linse).split('<div')[0]}
                    </div>
                </div>
            </button>
        `;
    }

    function renderVrimmelSvgFallbackDataUri(field) {
        const zones = field.vrimmelZones || [];
        const panels = zones.map((z, i) => {
            const x = i * 200;
            const wObj = field.ord.find(o => o.lemma === z.lemma) || { kraft: i + 1, retning: 'ro', linse: 'bred' };
            const barH = 18 + wObj.kraft * 12;
            const accent = i < 2 ? '#38bdf8' : (i === 2 ? '#5eead4' : '#fbbf24');
            return `
                <g>
                    <rect x="${x + 8}" y="12" width="184" height="316" rx="14" fill="#151a21" stroke="rgba(203,213,225,0.16)" stroke-width="1.5"/>
                    <circle cx="${x + 100}" cy="128" r="${22 + wObj.kraft * 4}" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="2.2"/>
                    <rect x="${x + 84}" y="${250 - barH}" width="32" height="${barH}" rx="6" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="1.8"/>
                    <text x="${x + 100}" y="286" text-anchor="middle" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="13" font-weight="700">${z.cue.slice(0, 26)}</text>
                </g>
            `;
        }).join('');
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 340"><rect width="1000" height="340" fill="#0f141b"/>${panels}</svg>`;
        return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    }

    function renderVrimmelPanoramaHtml(field) {
        if (!field.vrimmelImg || !field.vrimmelZones) return '';
        const activeLemma = (field.ord[activeWordIdx] || field.ord[0]).lemma;
        const shuffledOptions = [...field.ord].map(o => o.lemma).sort((a, b) => a.localeCompare(b, 'da'));
        const allPicked = vrimmelGuesses.every(Boolean);
        const correctCount = field.vrimmelZones.reduce((acc, z, i) => acc + (vrimmelGuesses[i] === z.lemma ? 1 : 0), 0);
        const fallbackUri = renderVrimmelSvgFallbackDataUri(field);

        return `
            <div class="os-vrimmel-card">
                <div class="os-vrimmel-toolbar">
                    <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                        <button type="button" class="os-pill ${vrimmelMode === 'udforsk' ? 'active' : ''}" data-vr-mode="udforsk" style="padding:0.32rem 0.75rem; font-size:0.8rem;">
                            Udforsk billedet
                        </button>
                        <button type="button" class="os-pill ${vrimmelMode === 'gaet' ? 'active' : ''}" data-vr-mode="gaet" style="padding:0.32rem 0.75rem; font-size:0.8rem;">
                            Gæt på billedet (Rullemenu)
                        </button>
                    </div>
                    <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                        ${vrimmelMode === 'gaet' ? `
                            <button type="button" class="os-pill ${vrimmelHelpPower ? 'active' : ''}" id="os-vr-help" style="padding:0.3rem 0.7rem; font-size:0.78rem;">
                                ${vrimmelHelpPower ? 'Skjul kraft-hjælp' : 'DU1-hjælp: Vis kraft'}
                            </button>
                        ` : `
                            <button type="button" class="os-pill" id="os-vr-pure" style="padding:0.3rem 0.7rem; font-size:0.78rem;">
                                ${vrimmelPure ? 'Vis felter' : 'Rent billede'}
                            </button>
                        `}
                    </div>
                </div>

                <div class="os-vrimmel-frame">
                    <img src="${baseUrl}${field.vrimmelImg}" alt="${field.vrimmelAlt || field.titel}" onerror="this.onerror=null; this.src='${fallbackUri}';" />
                    ${!vrimmelPure ? field.vrimmelZones.map((z, idx) => {
                        const wordObj = field.ord.find(o => o.lemma === z.lemma);
                        const isActive = vrimmelMode === 'udforsk' && z.lemma === activeLemma;
                        let stateCls = isActive ? 'active' : '';
                        if (vrimmelMode === 'gaet' && vrimmelChecked) {
                            stateCls = vrimmelGuesses[idx] === z.lemma ? 'ok' : 'no';
                        }
                        const badgeText = vrimmelMode === 'udforsk'
                            ? `${idx + 1}. ${z.lemma}`
                            : (vrimmelHelpPower && wordObj ? `${idx + 1} · ${wordObj.kraft}/5` : `${idx + 1}`);
                        return `
                            <button type="button" class="os-vrimmel-zone ${stateCls}" data-vr-zone="${idx}"
                                style="left:${z.leftPct}%; width:${z.widthPct}%;" title="${vrimmelMode === 'udforsk' ? z.lemma : `Felt ${idx + 1}`}">
                                <span class="os-vz-badge">${badgeText}</span>
                                <span></span>
                            </button>
                        `;
                    }).join('') : ''}
                </div>

                ${vrimmelMode === 'gaet' ? `
                    <div class="os-vrimmel-dropdowns">
                        ${field.vrimmelZones.map((z, idx) => {
                            const wordObj = field.ord.find(o => o.lemma === z.lemma);
                            const isOk = vrimmelChecked && vrimmelGuesses[idx] === z.lemma;
                            const isNo = vrimmelChecked && vrimmelGuesses[idx] !== z.lemma;
                            return `
                                <div class="os-vd-cell ${isOk ? 'ok' : ''} ${isNo ? 'no' : ''}">
                                    <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.74rem; font-weight:800; color:#94a3b8;">
                                        <span>Felt ${idx + 1}</span>
                                        ${vrimmelHelpPower && wordObj ? `<span style="color:#fbbf24;">Kraft ${wordObj.kraft}/5</span>` : ''}
                                    </div>
                                    <select class="os-vd-select" data-vr-select="${idx}" aria-label="Vælg verbum til felt ${idx + 1}">
                                        <option value="">Vælg ord…</option>
                                        ${shuffledOptions.map(opt => `<option value="${opt}" ${vrimmelGuesses[idx] === opt ? 'selected' : ''}>${opt}</option>`).join('')}
                                    </select>
                                    ${vrimmelChecked ? `
                                        <div style="font-size:0.74rem; color:${isOk ? '#86efac' : '#fde68a'}; line-height:1.3;">
                                            ${isOk ? `✓ ${z.cue}` : `Rigtigt: <strong>${z.lemma}</strong>`}
                                        </div>
                                    ` : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <div style="margin-top:0.75rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem;">
                        <span style="font-size:0.85rem; color:${vrimmelChecked ? (correctCount === 5 ? '#86efac' : '#fde68a') : '#94a3b8'};">
                            ${!vrimmelChecked
                                ? 'Vælg et ord i hver af de 5 rullemenuer - brug ordene du kender som holdepunkter.'
                                : `${correctCount} / 5 rigtige${correctCount === 5 ? ' - hele billedet sidder i skabet!' : ' - ret de røde felter eller tjek i Udforsk.'}`}
                        </span>
                        <div style="display:flex; gap:0.45rem;">
                            ${vrimmelChecked ? `<button type="button" class="os-pill" id="os-vr-reset">Prøv igen ↻</button>` : ''}
                            <button type="button" class="os-pill primary" id="os-vr-check" ${!allPicked ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
                                Tjek svar
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    function renderFieldWorkshopHtml(field) {
        const w = field.ord[activeWordIdx] || field.ord[0];
        let tabBodyHtml = '';

        if (fieldSubTab === 'udforsk') {
            tabBodyHtml = `
                ${renderVrimmelPanoramaHtml(field)}

                <div class="os-word-tabs">
                    ${field.ord.map((item, idx) => `
                        <button type="button" class="os-word-btn ${idx === activeWordIdx ? 'active' : ''}" data-word-idx="${idx}">
                            ${item.lemma}
                        </button>
                    `).join('')}
                </div>

                <div class="os-stage">
                    <div class="os-meters-grid">
                        <div class="os-meter-box">
                            <div class="os-meter-label">Retning &amp; rum</div>
                            ${renderDirectionSvg(w.retning, w.retningLabel)}
                        </div>
                        <div class="os-meter-box">
                            <div class="os-meter-label">Kraft-barometer (${w.kraft} / 5)</div>
                            <div class="os-bar-row">
                                ${[1, 2, 3, 4, 5].map(n => `<div class="os-bar-seg ${n <= w.kraft ? 'lit' : ''}" style="height:${14 + n * 6}px;"></div>`).join('')}
                            </div>
                            <div style="font-size:0.8rem; color:#cbd5e1; font-weight:700;">${w.ikonLabel}</div>
                        </div>
                        <div class="os-meter-box">
                            <div class="os-meter-label">${field.meter3Label || 'Linse &amp; perspektiv'}</div>
                            ${renderLensSvg(w.linse)}
                        </div>
                    </div>

                    <div class="os-sent-bar">
                        <div style="font-size:1rem; font-weight:700; color:#f8fafc;">${w.anker}</div>
                        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                            <button type="button" class="os-pill" id="os-speak-word">${audioSvg} <span>Lyt</span></button>
                            <button type="button" class="os-pill" id="os-toggle-ordbog" style="border-color:rgba(94,234,212,0.45); color:#99f6e4;">
                                ${bookSvg} <span>${showOrdbog ? 'Skjul Ordbogs-grenen' : 'Udfold ordet (Ordbogs-grenen)'}</span>
                            </button>
                            ${(() => {
                                const pvMatch = ORD_PARTIKEL_VAERKSTED.verber.find(v => v.id === w.lemma);
                                if (!pvMatch) return '';
                                const pLabels = Object.keys(pvMatch.kombis).join(' / ');
                                return `
                                    <button type="button" class="os-pill primary" id="os-bridge-to-partikel" data-bridge-verb="${w.lemma}">
                                        Byg videre med »${w.lemma}« (+ ${pLabels}) →
                                    </button>
                                `;
                            })()}
                        </div>
                    </div>
                    ${showOrdbog ? renderOrdbogGrenHtml(w) : ''}
                </div>

                <div style="display:flex; justify-content:flex-end;">
                    <button type="button" class="os-pill primary" data-field-sub="brikker">Videre til: 2. Sæt brikken på →</button>
                </div>
            `;
        } else if (fieldSubTab === 'brikker') {
            if (brickDone) {
                tabBodyHtml = `
                    <div class="os-q-box" style="border-color:rgba(74,222,128,0.4);">
                        <div class="os-q-meta">
                            <span style="color:#86efac; text-transform:uppercase;">2. Sæt brikken på · Gennemført</span>
                            <span>${brickScore} / ${field.ord.length} rigtige</span>
                        </div>
                        <p style="margin:0 0 0.85rem; color:#e2e8f0; font-size:0.94rem;">Du genkender nu de visuelle mønstre for alle 5 ord i <strong>${field.titel}</strong>.</p>
                        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                            <button type="button" class="os-pill" id="os-brick-reset">Øv brikker igen ↻</button>
                            <button type="button" class="os-pill primary" data-field-sub="skala">Videre til: 3. Sæt på skala →</button>
                        </div>
                    </div>
                `;
            } else {
                const targetWordIdx = (brickOrder[brickIdx] !== undefined) ? brickOrder[brickIdx] : brickIdx;
                const targetWord = field.ord[targetWordIdx];
                const optIdxs = (brickOptOrders[brickIdx] && brickOptOrders[brickIdx].length)
                    ? brickOptOrders[brickIdx]
                    : [targetWordIdx, (targetWordIdx + 1) % field.ord.length, (targetWordIdx + 3) % field.ord.length];
                const brickOpts = optIdxs.map(i => field.ord[i]);

                tabBodyHtml = `
                    <div class="os-stage">
                        <div class="os-q-meta">
                            <span style="color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">2. Sæt den rigtige brik på sætningen</span>
                            <span>${brickIdx + 1} / ${field.ord.length}</span>
                        </div>
                        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; margin-bottom:0.85rem;">
                            <div class="os-q-prompt" style="margin:0;">${targetWord.anker}</div>
                            <button type="button" class="os-pill" id="os-brick-speak" data-speak="${targetWord.anker}">${audioSvg} <span>Lyt</span></button>
                        </div>
                        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:0.65rem;">
                            ${brickOpts.map(opt => renderMiniProfileTileHtml(opt, targetWord)).join('')}
                        </div>
                        ${brickChoice !== null ? `
                            <div style="margin-top:0.8rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; font-size:0.88rem; color:${brickChoice === targetWord.lemma ? '#86efac' : '#fde68a'};">
                                <span>${brickChoice === targetWord.lemma ? '✓ Rigtigt! ' : ''}<strong>${targetWord.lemma}</strong> → ${targetWord.ikonLabel} (kraft ${targetWord.kraft}/5).</span>
                                <button type="button" class="os-pill primary" id="os-brick-next">
                                    ${brickIdx < field.ord.length - 1 ? 'Næste sætning →' : 'Se resultat →'}
                                </button>
                            </div>
                        ` : ''}
                    </div>
                `;
            }
        } else if (fieldSubTab === 'skala') {
            const placedSet = new Set(scaleSlots.filter(Boolean));
            const basePool = (scalePool && scalePool.length === field.ord.length) ? scalePool : field.ord.map(o => o.lemma);
            const availableWords = basePool.filter(l => !placedSet.has(l));
            const allFilled = scaleSlots.every(Boolean);
            const allCorrect = allFilled && scaleSlots.every((l, i) => l === field.skalaOrder[i]);

            tabBodyHtml = `
                <div class="os-stage">
                    <div class="os-q-meta">
                        <span style="color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">3. Sæt de 5 ord på skalaen</span>
                        <span>${field.skalaLabel}</span>
                    </div>

                    <div class="os-scale-slots">
                        ${scaleSlots.map((lemma, i) => {
                            let cls = 'os-scale-slot';
                            if (lemma) cls += ' filled';
                            if (scaleChecked && lemma) {
                                cls += (lemma === field.skalaOrder[i]) ? ' ok' : ' no';
                            }
                            return `
                                <button type="button" class="${cls}" data-slot-remove="${i}" title="${lemma ? 'Klik for at fjerne' : 'Tom plads'}">
                                    <span style="font-size:0.7rem; font-weight:800; color:#94a3b8;">Trin ${i + 1}</span>
                                    <span style="font-size:0.95rem; font-weight:800; color:#f8fafc;">${lemma || '-'}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>

                    ${availableWords.length > 0 ? `
                        <div style="display:flex; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.8rem;">
                            ${availableWords.map(l => `
                                <button type="button" class="os-word-btn" data-scale-pick="${l}">+ ${l}</button>
                            `).join('')}
                        </div>
                    ` : ''}

                    <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem;">
                        <span style="font-size:0.86rem; color:${scaleChecked ? (allCorrect ? '#86efac' : '#fde68a') : '#94a3b8'};">
                            ${!scaleChecked
                                ? 'Klik på ordene fra lavest (1) til højest (5). Klik på et felt for at flytte ordet tilbage.'
                                : (allCorrect
                                    ? '✓ Skalaen sidder lige i skabet! Klar til sporjagten.'
                                    : 'De røde felter står forkert - klik på dem for at bytte plads, eller se løsningen.')}
                        </span>
                        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                            ${allFilled && !allCorrect ? `<button type="button" class="os-pill primary" id="os-scale-check">Tjek skala</button>` : ''}
                            ${scaleChecked && !allCorrect ? `<button type="button" class="os-pill" id="os-scale-solve">Vis rigtig rækkefølge</button>` : ''}
                            ${allCorrect ? `<button type="button" class="os-pill primary" data-field-sub="sporjagt">Videre til: 4. Sporjagt →</button>` : ''}
                        </div>
                    </div>
                </div>
            `;
        } else {
            tabBodyHtml = renderSporjagtHtml(field);
        }

        return `
            <div class="os-card">
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.85rem;">
                    <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap;">
                        <button type="button" class="os-pill" id="os-back-grid-top">← Alle 12 felter</button>
                        <span class="os-hero-badge" style="margin:0;">Felt ${field.num} · 5 ord</span>
                    </div>
                    <button type="button" class="os-pill" id="os-toggle-why" style="border-color:rgba(251,191,36,0.45); color:#fde68a;">
                        ${showWhy ? 'Skjul regel' : '? Hvorfor?'}
                    </button>
                </div>

                <h2 style="margin:0 0 0.25rem; font-size:1.35rem; font-weight:800; color:#f8fafc;">${field.num}. ${field.titel}</h2>
                <p class="os-sub" style="margin-bottom:0.9rem;">${field.undertitel}</p>

                ${showWhy ? `
                    <div style="margin-bottom:0.9rem; padding:0.7rem 0.9rem; border-left:3px solid #fbbf24; background:#0f141b; border-radius:8px; font-size:0.88rem; color:#cbd5e1; line-height:1.5;">
                        ${field.hvorfor}
                    </div>
                ` : ''}

                <!-- Ren 4-trins fane-linje øverst i hvert felt -->
                <div class="os-steps-nav" style="margin-bottom:0.95rem;" role="tablist">
                    <button type="button" class="os-pill ${fieldSubTab === 'udforsk' ? 'active' : ''}" data-field-sub="udforsk">1. Udforsk</button>
                    <button type="button" class="os-pill ${fieldSubTab === 'brikker' ? 'active' : ''}" data-field-sub="brikker">${brickDone ? `${checkSvg} ` : ''}2. Sæt brikken på</button>
                    <button type="button" class="os-pill ${fieldSubTab === 'skala' ? 'active' : ''}" data-field-sub="skala">${scaleDone ? `${checkSvg} ` : ''}3. Sæt på skala</button>
                    <button type="button" class="os-pill ${fieldSubTab === 'sporjagt' ? 'active' : ''}" data-field-sub="sporjagt">${huntDone ? `${checkSvg} ` : ''}4. Sporjagt</button>
                </div>

                ${tabBodyHtml}
            </div>
        `;
    }

    function renderTrin2Html() {
        const vObj = ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx];
        const availableParts = ORD_PARTIKEL_VAERKSTED.partikler.filter(p => Boolean(vObj.kombis[p.id]));
        if (!vObj.kombis[pvPartId] && availableParts.length > 0) {
            pvPartId = availableParts[0].id;
        }
        const pObj = availableParts.find(p => p.id === pvPartId) || availableParts[0];
        const kombi = vObj.kombis[pvPartId];
        const returnFieldId = pvReturnFieldId || vObj.fromFieldId || null;
        const returnField = returnFieldId ? ORD_SANSNING_FELTER.find(f => f.id === returnFieldId) : null;

        const rounds = Array.isArray(vObj.traening) ? vObj.traening : [];
        const hasRounds = rounds.length > 0;
        const doneRounds = loadPvMastery()[vObj.id] || [];

        let ordTraenHtml = '';
        if (pvSubTab === 'ord_traen') {
            if (!hasRounds) {
                ordTraenHtml = `
                    <div class="os-q-box">
                        <div class="os-q-meta">
                            <span style="color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">Træn »${vObj.lemma}«</span>
                            <span>Pilot klar på »gå«</span>
                        </div>
                        <p style="margin:0 0 0.85rem; color:#cbd5e1; font-size:0.93rem; line-height:1.5;">
                            De 3 mikro-runder (<strong>Fysisk → Udvidet → Overført</strong>) er foreløbigt bygget som pilot på <strong>gå</strong> (3 × 4 opgaver). Du kan teste rytmen på <em>gå</em> eller gå direkte til blandet træning på tværs af alle 11 ord.
                        </p>
                        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                            <button type="button" class="os-pill primary" id="os-pv-jump-gaa">Prøv piloten på »gå« (3 × 4) →</button>
                            <button type="button" class="os-pill" data-pv-sub="traen">Blandet træning (alle 11 ord) →</button>
                        </div>
                    </div>
                `;
            } else {
                const activeRound = rounds[pvRoundIdx] || rounds[0];
                if (!pvRoundOrder.length || pvRoundOrder.length !== activeRound.opgaver.length) {
                    initPvRound(vObj, pvRoundIdx);
                }
                const roundStepperHtml = `
                    <div style="display:flex; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.85rem;">
                        ${rounds.map((r, rIdx) => {
                            const isActiveR = rIdx === pvRoundIdx;
                            const isDoneR = doneRounds.includes(r.id);
                            return `
                                <button type="button" class="os-pill ${isActiveR ? 'active' : ''}" data-pv-round="${rIdx}"
                                    style="${isDoneR && !isActiveR ? 'border-color:rgba(74,222,128,0.45); color:#86efac;' : ''}">
                                    ${isDoneR ? '✓ ' : ''}${r.kort} (${r.opgaver.length})
                                </button>
                            `;
                        }).join('')}
                    </div>
                `;

                if (pvRoundDone) {
                    const nextRIdx = pvRoundIdx + 1;
                    const nextRound = rounds[nextRIdx] || null;
                    const doneCountNow = (loadPvMastery()[vObj.id] || []).length;
                    ordTraenHtml = `
                        ${roundStepperHtml}
                        <div class="os-q-box" style="border-color:rgba(74,222,128,0.45);">
                            <div class="os-q-meta">
                                <span style="color:#86efac; text-transform:uppercase;">${activeRound.titel} · Gennemført</span>
                                <span>${pvRoundScore} / ${activeRound.opgaver.length} rigtige</span>
                            </div>
                            <div style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.75rem;">
                                ${rounds.map((r, i) => {
                                    const lit = (loadPvMastery()[vObj.id] || []).includes(r.id);
                                    return `<div style="flex:1; height:8px; border-radius:999px; background:${lit ? r.farve : '#1a212b'}; border:1px solid ${lit ? r.farve : 'rgba(203,213,225,0.16)'};"></div>`;
                                }).join('')}
                                <span style="font-size:0.78rem; font-weight:800; color:#cbd5e1; white-space:nowrap;">${doneCountNow} / ${rounds.length} trin</span>
                            </div>
                            <p style="margin:0 0 0.9rem; color:#e2e8f0; font-size:0.94rem;">
                                ${nextRound
                                    ? `Du har nu styr på <strong>${activeRound.kort.toLowerCase()}</strong> med <em>${vObj.lemma}</em>. Klar til næste trin på trappen?`
                                    : `Hele trappen for <strong>${vObj.lemma}</strong> er gennemført - fra fysisk retning til overført betydning!`}
                            </p>
                            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                                <button type="button" class="os-pill" id="os-pv-round-retry">Tag runden igen ↻</button>
                                ${nextRound
                                    ? `<button type="button" class="os-pill primary" id="os-pv-round-next-stage">Næste runde: ${nextRound.kort} (${nextRound.opgaver.length}) →</button>`
                                    : `<button type="button" class="os-pill primary" data-pv-sub="traen">Klar til blandet træning (alle 11 ord) →</button>`}
                            </div>
                        </div>
                    `;
                } else {
                    const qIdx = (pvRoundOrder[pvRoundQIdx] !== undefined) ? pvRoundOrder[pvRoundQIdx] : pvRoundQIdx;
                    const q = activeRound.opgaver[qIdx];
                    const opts = (pvRoundOptOrders[pvRoundQIdx] && pvRoundOptOrders[pvRoundQIdx].length)
                        ? pvRoundOptOrders[pvRoundQIdx]
                        : q.valg;
                    const isOk = pvRoundChoice === q.svar;
                    const doneSent = q.saetning.replace('____', q.svar);

                    ordTraenHtml = `
                        ${roundStepperHtml}
                        <div class="os-q-box">
                            <div class="os-q-meta">
                                <span style="color:${activeRound.farve}; text-transform:uppercase; letter-spacing:0.05em;">${activeRound.titel} · »${vObj.lemma}«</span>
                                <span>${pvRoundQIdx + 1} / ${activeRound.opgaver.length}</span>
                            </div>
                            ${q.anker ? `
                                <div style="background:#151a21; border:1px solid rgba(56,189,248,0.28); border-left:3px solid ${activeRound.farve}; border-radius:9px; padding:0.5rem 0.8rem; margin-bottom:0.75rem; font-size:0.84rem; color:#bae6fd;">
                                    ${q.anker}
                                </div>
                            ` : ''}
                            <div class="os-q-prompt">${q.saetning}</div>
                            <div class="os-opts">
                                ${opts.map(opt => {
                                    let cls = 'os-opt-btn';
                                    if (pvRoundChoice !== null) {
                                        if (opt === q.svar) cls += ' ok';
                                        else if (opt === pvRoundChoice) cls += ' no';
                                    }
                                    return `<button type="button" class="${cls}" data-pv-round-opt="${opt}" ${pvRoundChoice !== null ? 'disabled' : ''}>${opt}</button>`;
                                }).join('')}
                            </div>
                            ${pvRoundChoice !== null ? `
                                <div style="margin-top:0.75rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; font-size:0.88rem; color:${isOk ? '#86efac' : '#fde68a'};">
                                    <span>${isOk ? '✓ ' : ''}${q.feedback}</span>
                                    <div style="display:flex; gap:0.45rem; align-items:center;">
                                        <button type="button" class="os-pill" id="os-pv-round-speak" data-speak="${doneSent}">${audioSvg} <span>Lyt</span></button>
                                        <button type="button" class="os-pill primary" id="os-pv-round-next">
                                            ${pvRoundQIdx < activeRound.opgaver.length - 1 ? 'Næste →' : 'Afslut runde →'}
                                        </button>
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    `;
                }
            }
        }

        let traenHtml = '';
        if (pvSubTab === 'traen') {
            const list = ORD_PARTIKEL_VAERKSTED.kontekstOpgaver || [];
            if (pvTraenDone) {
                traenHtml = `
                    <div class="os-q-box" style="border-color:rgba(74,222,128,0.4);">
                        <div class="os-q-meta">
                            <span style="color:#86efac; text-transform:uppercase;">Blandet træning gennemført</span>
                            <span>${pvTraenScore} / ${list.length} rigtige</span>
                        </div>
                        <p style="margin:0 0 0.85rem; color:#e2e8f0; font-size:0.94rem;">Godt gået! Du har nu koblet fysiske retninger til overførte udtryk på tværs af alle 11 kerneverber.</p>
                        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                            <button type="button" class="os-pill" id="os-pv-traen-retry">Prøv igen ↻</button>
                            ${returnField ? `<button type="button" class="os-pill primary" id="os-pv-return-end">← Tilbage til Felt ${returnField.num}</button>` : ''}
                        </div>
                    </div>
                `;
            } else {
                const q = list[pvTraenIdx];
                const isOk = pvTraenChoice === q.svar;
                const doneSent = q.saetning.replace('____', q.svar);
                traenHtml = `
                    <div class="os-q-box">
                        <div class="os-q-meta">
                            <span style="color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">Blandet træning · Alle 11 kerneverber</span>
                            <span>${pvTraenIdx + 1} / ${list.length}</span>
                        </div>
                        ${q.anker ? `
                            <div style="background:#151a21; border:1px solid rgba(56,189,248,0.3); border-left:3px solid #38bdf8; border-radius:9px; padding:0.5rem 0.8rem; margin-bottom:0.75rem; font-size:0.84rem; color:#bae6fd;">
                                ${q.anker}
                            </div>
                        ` : ''}
                        <div class="os-q-prompt">${q.saetning}</div>
                        <div class="os-opts">
                            ${q.valg.map(opt => {
                                let cls = 'os-opt-btn';
                                if (pvTraenChoice !== null) {
                                    if (opt === q.svar) cls += ' ok';
                                    else if (opt === pvTraenChoice) cls += ' no';
                                }
                                return `<button type="button" class="${cls}" data-pv-traen-opt="${opt}" ${pvTraenChoice !== null ? 'disabled' : ''}>${opt}</button>`;
                            }).join('')}
                        </div>
                        ${pvTraenChoice !== null ? `
                            <div style="margin-top:0.75rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; font-size:0.88rem; color:${isOk ? '#86efac' : '#fde68a'};">
                                <span>${isOk ? '✓ ' : ''}${q.feedback}</span>
                                <div style="display:flex; gap:0.45rem; align-items:center;">
                                    <button type="button" class="os-pill" id="os-pv-traen-speak" data-speak="${doneSent}">${audioSvg} <span>Lyt</span></button>
                                    <button type="button" class="os-pill primary" id="os-pv-traen-next">
                                        ${pvTraenIdx < list.length - 1 ? 'Næste →' : 'Se resultat →'}
                                    </button>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                `;
            }
        }

        const stepColors = ['#38bdf8', '#5eead4', '#fbbf24'];

        return `
            <div class="os-card">
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; margin-bottom:0.8rem;">
                    <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                        ${returnField ? `<button type="button" class="os-pill" id="os-pv-return">← Tilbage til Felt ${returnField.num}: ${returnField.titel}</button>` : ''}
                        <span class="os-hero-badge" style="margin:0;">Trin 2 · Betydnings-trappen</span>
                    </div>
                    <button type="button" class="os-pill" id="os-pv-why" style="border-color:rgba(251,191,36,0.45); color:#fde68a;">
                        ${pvShowWhy ? 'Skjul regel' : '? Hvorfor?'}
                    </button>
                </div>

                <h2 style="margin:0 0 0.2rem; font-size:1.3rem; font-weight:800; color:#f8fafc;">Præpositions- og partikelværksted</h2>
                <p class="os-sub" style="margin-bottom:0.85rem;">Se hvordan den fysiske retning i rummet (1) vokser til hverdagsbrug (2) og overført betydning (3) - med trykket på partiklen.</p>

                ${pvShowWhy ? `
                    <div style="margin-bottom:0.9rem; padding:0.7rem 0.9rem; border-left:3px solid #fbbf24; background:#0f141b; border-radius:8px; font-size:0.88rem; color:#cbd5e1; line-height:1.5;">
                        Når en rumlig partikel (<em>op, ned, af, på, ud</em>) smelter sammen med et grundverbum på dansk, danner de én samlet handling - og <strong>partiklen overtager trykket</strong> (fx <em>gå 'op, løbe 'ud, stå 'af, tage 'på</em>). Den fysiske retning bliver broen til den overførte betydning.
                    </div>
                ` : ''}

                <div class="os-steps-nav" style="margin-bottom:0.95rem;" role="tablist">
                    <button type="button" class="os-pill ${pvSubTab === 'udforsk' ? 'active' : ''}" data-pv-sub="udforsk">1. Betydnings-trappen</button>
                    <button type="button" class="os-pill ${pvSubTab === 'ord_traen' ? 'active' : ''}" data-pv-sub="ord_traen">
                        2. Træn »${vObj.lemma}«${hasRounds ? renderMasteryDotsHtml(vObj.id, rounds) : ''}
                    </button>
                    <button type="button" class="os-pill ${pvSubTab === 'traen' ? 'active' : ''}" data-pv-sub="traen">3. Blandet træning (${(ORD_PARTIKEL_VAERKSTED.kontekstOpgaver || []).length})</button>
                </div>

                ${pvSubTab === 'udforsk' ? `
                    <div style="font-size:0.75rem; font-weight:800; color:#94a3b8; text-transform:uppercase; margin-bottom:0.45rem;">1. Vælg grundverbum</div>
                    <div class="os-word-tabs">
                        ${ORD_PARTIKEL_VAERKSTED.verber.map((v, idx) => `
                            <button type="button" class="os-word-btn ${idx === pvVerbIdx ? 'active' : ''}" data-pv-verb="${idx}">
                                ${v.lemma}${Array.isArray(v.traening) ? renderMasteryDotsHtml(v.id, v.traening) : ''}
                            </button>
                        `).join('')}
                    </div>

                    <div style="font-size:0.75rem; font-weight:800; color:#94a3b8; text-transform:uppercase; margin-bottom:0.45rem;">2. Sæt en retning på</div>
                    <div class="os-word-tabs">
                        ${availableParts.map(p => `
                            <button type="button" class="os-word-btn ${p.id === pvPartId ? 'active' : ''}" data-pv-part="${p.id}">
                                ${p.label}
                            </button>
                        `).join('')}
                    </div>

                    <div class="os-stage">
                        ${renderPartikelSvg(vObj.lemma, pvPartId)}
                        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin:0.8rem 0 0.7rem;">
                            <div style="font-size:1.15rem; font-weight:900; color:#fde68a;">${kombi.udtryk}</div>
                            <div style="font-size:0.82rem; color:#7ec4ce; font-weight:700;">${pObj.label} · ${pObj.rolle}</div>
                        </div>

                        <!-- 3-trins Betydnings-trappe: 1. Fysisk → 2. Udvidet → 3. Overført -->
                        <div style="display:flex; flex-direction:column; gap:0.55rem;">
                            ${kombi.trappe.map((step, sIdx) => `
                                <div style="background:#151a21; border:1px solid rgba(203,213,225,0.14); border-left:3px solid ${stepColors[sIdx] || '#fbbf24'}; border-radius:11px; padding:0.7rem 0.9rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem;">
                                    <div>
                                        <div style="font-size:0.72rem; font-weight:800; text-transform:uppercase; letter-spacing:0.05em; color:${stepColors[sIdx] || '#fbbf24'}; margin-bottom:0.2rem;">
                                            ${step.trin} <span style="color:#94a3b8; text-transform:none; letter-spacing:0; font-weight:600;">· ${step.cue}</span>
                                        </div>
                                        <div style="font-size:0.98rem; font-weight:700; color:#f8fafc;">${step.tekst}</div>
                                    </div>
                                    <button type="button" class="os-pill" data-pv-step-speak="${step.speak}">${audioSvg} <span>Lyt</span></button>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div style="display:flex; justify-content:flex-end; gap:0.5rem; flex-wrap:wrap;">
                        ${hasRounds
                            ? `<button type="button" class="os-pill primary" data-pv-sub="ord_traen">Træn »${vObj.lemma}« (3 korte runder) →</button>`
                            : `<button type="button" class="os-pill primary" data-pv-sub="traen">Blandet træning (alle 11 ord) →</button>`}
                    </div>
                ` : (pvSubTab === 'ord_traen' ? ordTraenHtml : traenHtml)}
            </div>
        `;
    }

    function renderBranchSvg(kind) {
        if (kind === 'metafor') {
            return `<svg viewBox="0 0 88 42" width="88" height="42" style="display:block; margin:0 auto;"><circle cx="18" cy="28" r="7" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2"/><path d="M25 22 Q44 4 63 20" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/><polyline points="56,19 64,21 62,13" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="70" cy="26" r="8" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="3 2"/></svg>`;
        }
        if (kind === 'metonymi') {
            return `<svg viewBox="0 0 88 42" width="88" height="42" style="display:block; margin:0 auto;"><rect x="10" y="7" width="68" height="28" rx="14" fill="rgba(94,234,212,0.08)" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="32" cy="21" r="9" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/><circle cx="56" cy="21" r="9" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2"/></svg>`;
        }
        return `<svg viewBox="0 0 88 42" width="88" height="42" style="display:block; margin:0 auto;"><circle cx="44" cy="21" r="16" fill="rgba(94,234,212,0.1)" stroke="#5eead4" stroke-width="1.8"/><circle cx="35" cy="21" r="3.2" fill="#38bdf8"/><circle cx="44" cy="21" r="3.2" fill="#fbbf24"/><circle cx="53" cy="21" r="3.2" fill="#5eead4"/></svg>`;
    }

    function renderTrin3Html() {
        const allWords = ORD_SANSNING_FELTER.flatMap(f => f.ord.map(o => ({ ...o, fieldTitle: `${f.num}. ${f.titel}` })));
        const q = portalQuery.trim().toLowerCase();
        const filtered = q
            ? allWords.filter(w => w.lemma.toLowerCase().includes(q) || w.fieldTitle.toLowerCase().includes(q) || w.ordbog.metafor.toLowerCase().includes(q))
            : allWords;

        const branchDefs = [
            { id: 'metafor', title: 'Krop → Tanke', sub: 'Fysisk → overført' },
            { id: 'metonymi', title: 'Nabo i scenen', sub: 'Del af situationen' },
            { id: 'meronymi', title: 'Del → Helhed', sub: 'Trin i handlingen' }
        ];

        let subBody = '';
        if (portalSubTab === 'udforsk') {
            const selected = filtered.find(w => w.lemma === portalOpenLemma) || filtered[0];
            const activeBranchText = selected ? selected.ordbog[portalActiveBranch] : '';
            const activeBranchDef = branchDefs.find(b => b.id === portalActiveBranch) || branchDefs[0];

            subBody = `
                <input type="text" class="os-search-input" id="os-portal-search" value="${portalQuery.replace(/"/g, '&quot;')}" placeholder="Søg blandt de 50 verber eller sansefelter (fx gribe, tygge, synet)..." />

                <div style="display:flex; flex-wrap:wrap; gap:0.42rem; margin-bottom:0.9rem;">
                    ${filtered.map(w => `
                        <button type="button" class="os-word-btn ${(selected && selected.lemma === w.lemma) ? 'active' : ''}" data-portal-lemma="${w.lemma}" style="padding:0.38rem 0.72rem; font-size:0.84rem;">
                            ${w.lemma}
                        </button>
                    `).join('')}
                </div>

                ${selected ? `
                    <div class="os-stage">
                        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; margin-bottom:0.85rem;">
                            <div>
                                <span class="os-field-num">${selected.fieldTitle}</span>
                                <h3 style="margin:0.15rem 0 0; font-size:1.3rem; color:#f8fafc;">${selected.lemma}</h3>
                            </div>
                            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                                <button type="button" class="os-pill" data-portal-speak="${selected.anker}">${audioSvg} <span>Lyt: »${selected.anker}«</span></button>
                                <a href="${selected.ordbog.ddoUrl}" target="_blank" rel="noopener noreferrer" class="os-pill primary">
                                    <span>Den Danske Ordbog</span> ${extSvg}
                                </a>
                            </div>
                        </div>

                        <!-- 3 klikbare visuelle grene (én aktiv ad gangen for lav kognitiv belastning) -->
                        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:0.55rem; margin-bottom:0.85rem;">
                            ${branchDefs.map(b => `
                                <button type="button" class="os-field-card ${portalActiveBranch === b.id ? 'done' : ''}" data-portal-branch="${b.id}" style="padding:0.72rem 0.85rem; gap:0.35rem; ${portalActiveBranch === b.id ? 'border-color:#5eead4; background:rgba(43,110,120,0.2);' : ''}">
                                    ${renderBranchSvg(b.id)}
                                    <div style="text-align:center;">
                                        <div style="font-size:0.88rem; font-weight:800; color:#f8fafc;">${b.title}</div>
                                        <div style="font-size:0.74rem; color:#94a3b8;">${b.sub}</div>
                                    </div>
                                </button>
                            `).join('')}
                        </div>

                        <div class="os-ordbog-box" style="margin-top:0;">
                            <div class="os-ordbog-kicker">${activeBranchDef.title} · ${selected.lemma}</div>
                            <div style="font-size:1rem; font-weight:700; color:#f8fafc; margin-bottom:0.55rem;">${activeBranchText}</div>
                            <div style="font-size:0.83rem; color:#cbd5e1; line-height:1.45;">
                                <strong style="color:#fde68a;">Opdagelsesopgave i DDO:</strong> ${selected.ordbog.ddoTask}
                            </div>
                        </div>
                    </div>
                ` : `<div style="color:#94a3b8; font-size:0.9rem;">Ingen ord matchede søgningen.</div>`}
            `;
        } else if (portalSubTab === 'baneA') {
            const renderKraftIconSvg = (icon, color) => {
                switch (icon) {
                    case 'grip':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><circle cx="14" cy="14" r="5" fill="${color}33" stroke="${color}" stroke-width="2"/><path d="M5 14a9 9 0 0 1 9-9M23 14a9 9 0 0 1-9 9" stroke="${color}" stroke-width="2" stroke-linecap="round"/><path d="M9 5L14 5L14 9M19 23L14 23L14 19" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
                    case 'stop':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><line x1="4" y1="14" x2="17" y2="14" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/><polygon points="14,10 19,14 14,18" fill="${color}"/><line x1="21" y1="6" x2="21" y2="22" stroke="#f87171" stroke-width="3" stroke-linecap="round"/></svg>`;
                    case 'load':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><line x1="5" y1="18" x2="23" y2="18" stroke="${color}" stroke-width="3" stroke-linecap="round"/><line x1="14" y1="5" x2="14" y2="14" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/><polygon points="10.5,12 14,16 17.5,12" fill="${color}"/><line x1="8" y1="18" x2="8" y2="23" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/><line x1="20" y1="18" x2="20" y2="23" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/></svg>`;
                    case 'keep':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><rect x="5" y="7" width="18" height="14" rx="4" fill="${color}26" stroke="${color}" stroke-width="2"/><circle cx="14" cy="14" r="3.5" fill="${color}"/></svg>`;
                    case 'step':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M4 18h14" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/><polygon points="16,13.5 23,18 16,22.5" fill="${color}"/><circle cx="9" cy="10" r="3.2" fill="${color}44" stroke="${color}" stroke-width="1.8"/></svg>`;
                    case 'flow':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M4 11c3-3 6 3 9 0s6 3 11 0" stroke="${color}" stroke-width="2.3" stroke-linecap="round"/><path d="M4 18c3-3 6 3 9 0s6 3 11 0" stroke="${color}" stroke-width="2.3" stroke-linecap="round" opacity="0.7"/></svg>`;
                    case 'line':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><circle cx="6" cy="18" r="3" fill="${color}"/><circle cx="22" cy="10" r="3" fill="${color}"/><path d="M8.5 16.8L19.5 11.2" stroke="${color}" stroke-width="2.4" stroke-dasharray="3 2"/></svg>`;
                    case 'shift':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><circle cx="8" cy="14" r="4" fill="none" stroke="#94a3b8" stroke-width="2"/><path d="M13 14h6" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/><circle cx="21" cy="14" r="4" fill="${color}44" stroke="${color}" stroke-width="2"/></svg>`;
                    case 'pillar':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><line x1="5" y1="22" x2="23" y2="22" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/><rect x="11" y="7" width="6" height="15" rx="2" fill="${color}33" stroke="${color}" stroke-width="2"/></svg>`;
                    case 'text':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><rect x="5" y="5" width="18" height="18" rx="3" fill="${color}1f" stroke="${color}" stroke-width="2"/><line x1="9" y1="11" x2="19" y2="11" stroke="${color}" stroke-width="2" stroke-linecap="round"/><line x1="9" y1="16" x2="16" y2="16" stroke="${color}" stroke-width="2" stroke-linecap="round"/></svg>`;
                    case 'rise':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><line x1="14" y1="22" x2="14" y2="8" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/><polygon points="9.5,11 14,5 18.5,11" fill="${color}"/></svg>`;
                    case 'pick':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><circle cx="7" cy="14" r="2.6" fill="#64748b"/><circle cx="14" cy="14" r="4.2" fill="${color}44" stroke="${color}" stroke-width="2.2"/><circle cx="21" cy="14" r="2.6" fill="#64748b"/></svg>`;
                    case 'eye':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M4 14s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z" fill="${color}22" stroke="${color}" stroke-width="2"/><circle cx="14" cy="14" r="3" fill="${color}"/></svg>`;
                    case 'bulb':
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><circle cx="14" cy="12" r="5.5" fill="${color}28" stroke="${color}" stroke-width="2"/><line x1="11" y1="20" x2="17" y2="20" stroke="${color}" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="23" x2="16" y2="23" stroke="${color}" stroke-width="2" stroke-linecap="round"/></svg>`;
                    default:
                        return `<svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true"><circle cx="14" cy="14" r="6" fill="${color}33" stroke="${color}" stroke-width="2"/></svg>`;
                }
            };

            const kraftOrd = ORD_ORDBOG_VAERKSTED.kraftOrd;
            const curWord = kraftOrd[baWordIdx] || kraftOrd[0];
            const opgList = curWord.opgaver;
            const nextWordIdx = (baWordIdx + 1) % kraftOrd.length;
            const nextWord = kraftOrd[nextWordIdx];

            subBody = `
                <div class="os-stage" style="border-color:rgba(94,234,212,0.28);">
                    <!-- Ord-vælger (8 kerneverber fra DDO) -->
                    <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.85rem;">
                        <div>
                            <div style="font-size:0.72rem; font-weight:800; text-transform:uppercase; letter-spacing:0.05em; color:#5eead4;">Vælg et kerneverbum (${baCompletedWords.size} / ${kraftOrd.length} gennemført)</div>
                            <div style="font-size:0.88rem; color:#cbd5e1;">Mærk de 4 fysiske kræfter bag ordets betydninger i Den Danske Ordbog.</div>
                        </div>
                    </div>
                    <div style="display:flex; flex-wrap:wrap; gap:0.42rem; margin-bottom:1rem;">
                        ${kraftOrd.map((w, idx) => {
                            const isAct = idx === baWordIdx;
                            const isDone = baCompletedWords.has(w.id);
                            return `
                                <button type="button" class="os-pill ${isAct ? 'active' : ''}" data-ba-word="${idx}" style="display:inline-flex; align-items:center; gap:0.4rem;">
                                    <span>${w.ord}</span>
                                    <span style="width:7px; height:7px; border-radius:50%; background:${isDone ? '#4ade80' : (isAct ? 'rgba(15,23,42,0.25)' : 'rgba(148,163,184,0.3)')}; display:inline-block;"></span>
                                </button>
                            `;
                        }).join('')}
                    </div>

                    <!-- 1. Udforsk: De 4 kræfter for det valgte ord -->
                    <div style="background:#151a21; border:1px solid rgba(94,234,212,0.22); border-radius:12px; padding:1rem; margin-bottom:0.95rem;">
                        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.65rem;">
                            <div>
                                <div style="font-size:0.74rem; font-weight:800; text-transform:uppercase; letter-spacing:0.05em; color:#5eead4;">1. Udforsk · De 4 kræfter i »${curWord.ord}« (${curWord.ddoRange})</div>
                                <div style="font-size:0.86rem; color:#cbd5e1; margin-top:0.15rem;">Grundbillede: <strong>»${curWord.anker}«</strong></div>
                            </div>
                            <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
                                <button type="button" class="os-pill" data-portal-speak="${curWord.anker}" style="padding:0.28rem 0.65rem; font-size:0.78rem;">${audioSvg} <span>Lyt</span></button>
                                <a href="${curWord.ddoUrl}" target="_blank" rel="noopener noreferrer" class="os-pill" style="text-decoration:none; padding:0.28rem 0.7rem; font-size:0.78rem; border-color:rgba(125,211,252,0.4); color:#7dd3fc;">Åbn »${curWord.ord}« i DDO ↗</a>
                            </div>
                        </div>
                        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(215px, 1fr)); gap:0.6rem;">
                            ${curWord.kraefter.map(k => `
                                <div style="background:#0f141b; border:1px solid rgba(203,213,225,0.14); border-left:3px solid ${k.color}; border-radius:10px; padding:0.7rem 0.8rem;">
                                    <div style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.3rem;">
                                        ${renderKraftIconSvg(k.icon, k.color)}
                                        <div>
                                            <div style="font-size:0.86rem; font-weight:800; color:#f8fafc;">${k.title}</div>
                                            <div style="font-size:0.7rem; font-weight:700; color:${k.color};">${k.ddo}</div>
                                        </div>
                                    </div>
                                    <div style="font-size:0.78rem; color:#94a3b8; line-height:1.4;">${k.ex}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- 2. Øvelse: 4 opgaver for det valgte ord -->
                    ${baDone ? `
                        <div class="os-q-box" style="margin-bottom:0; border-color:rgba(74,222,128,0.4);">
                            <div class="os-q-meta">
                                <span style="color:#86efac; text-transform:uppercase;">»${curWord.ord}« gennemført</span>
                                <span>${baScore} / ${opgList.length} rigtige</span>
                            </div>
                            <p style="margin:0 0 0.85rem; color:#e2e8f0; font-size:0.93rem;">Du mærkede den kropslige kraft bag alle fire betydninger af <strong>»${curWord.ord}«</strong> i DDO.</p>
                            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                                <button type="button" class="os-pill" id="os-ba-retry">Prøv »${curWord.ord}« igen ↻</button>
                                <button type="button" class="os-pill primary" id="os-ba-next-word">Næste ord: »${nextWord.ord}« →</button>
                                <button type="button" class="os-pill" data-portal-sub="baneB">Videre til: Byg broen →</button>
                            </div>
                        </div>
                    ` : (() => {
                        const q = opgList[baIdx];
                        const isOk = baChoice === q.svar;
                        return `
                            <div class="os-q-box" style="margin-bottom:0;">
                                <div class="os-q-meta">
                                    <span style="color:#5eead4; text-transform:uppercase; letter-spacing:0.05em;">2. Øvelse · Hvilken kraft i »${curWord.ord}« kan du mærke?</span>
                                    <span>${baIdx + 1} / ${opgList.length} · ${q.ddo}</span>
                                </div>
                                <div class="os-q-prompt" style="font-size:1.06rem;">${q.citat}</div>
                                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:0.55rem;">
                                    ${curWord.kraefter.map(k => {
                                        let border = 'rgba(203,213,225,0.22)';
                                        let bg = '#151a21';
                                        if (baChoice !== null) {
                                            if (k.id === q.svar) { border = '#4ade80'; bg = 'rgba(22,163,74,0.2)'; }
                                            else if (k.id === baChoice) { border = '#f87171'; bg = 'rgba(220,38,38,0.16)'; }
                                        }
                                        return `
                                            <button type="button" data-ba-opt="${k.id}" ${baChoice !== null ? 'disabled' : ''}
                                                style="background:${bg}; border:1.5px solid ${border}; border-radius:11px; padding:0.7rem 0.75rem; cursor:pointer; text-align:left; display:flex; align-items:center; gap:0.55rem;">
                                                <span style="flex-shrink:0;">${renderKraftIconSvg(k.icon, k.color)}</span>
                                                <span>
                                                    <span style="display:block; font-size:0.86rem; font-weight:800; color:#f8fafc;">${k.title}</span>
                                                    <span style="display:block; font-size:0.72rem; color:#94a3b8;">${k.ddo}</span>
                                                </span>
                                            </button>
                                        `;
                                    }).join('')}
                                </div>
                                ${baChoice !== null ? `
                                    <div style="margin-top:0.8rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; font-size:0.88rem; color:${isOk ? '#86efac' : '#fde68a'};">
                                        <span>${isOk ? '✓ Præcis! ' : ''}${q.feedback}</span>
                                        <button type="button" class="os-pill primary" id="os-ba-next">${baIdx < opgList.length - 1 ? 'Næste →' : 'Se resultat →'}</button>
                                    </div>
                                ` : ''}
                            </div>
                        `;
                    })()}
                </div>
            `;
        } else if (portalSubTab === 'baneB') {
            const list = ORD_ORDBOG_VAERKSTED.baneB;
            if (bbDone) {
                subBody = `
                    <div class="os-q-box" style="border-color:rgba(74,222,128,0.4);">
                        <div class="os-q-meta"><span style="color:#86efac; text-transform:uppercase;">Bro-banen gennemført</span><span>${bbScore} / ${list.length} rigtige</span></div>
                        <p style="margin:0 0 0.85rem; color:#e2e8f0; font-size:0.94rem;">Godt gået! Du kan nu koble fysiske handlinger til overførte udtryk på dansk.</p>
                        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                            <button type="button" class="os-pill" id="os-bb-retry">Prøv igen ↻</button>
                            <button type="button" class="os-pill primary" data-portal-sub="baneC">Videre til: Ordbogs-detektiv →</button>
                        </div>
                    </div>
                `;
            } else {
                const item = list[bbIdx];
                const isOk = bbChoice === item.correct;
                const filledSentence = bbChoice !== null
                    ? item.saetning.replace('____', `<strong style="color:#4ade80; text-decoration:underline; text-underline-offset:3px;">${item.valg[item.correct].ord}</strong>`)
                    : item.saetning.replace('____', `<span style="display:inline-block; min-width:4.5rem; border-bottom:2px solid #38bdf8; color:#7dd3fc; text-align:center; font-weight:800;">____</span>`);
                subBody = `
                    <div class="os-q-box">
                        <div class="os-q-meta">
                            <span style="color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">Byg broen · ${item.felt}</span>
                            <span>${bbIdx + 1} / ${list.length}</span>
                        </div>
                        <div style="background:#151a21; border:1px solid rgba(56,189,248,0.35); border-left:3px solid #38bdf8; border-radius:10px; padding:0.85rem 1rem; margin-bottom:0.85rem;">
                            <div style="font-size:0.72rem; font-weight:800; color:#7dd3fc; text-transform:uppercase; margin-bottom:0.25rem;">Overført hverdagssætning</div>
                            <div style="font-size:1.06rem; color:#f8fafc; font-weight:700; line-height:1.5;">${filledSentence}</div>
                        </div>
                        <div style="font-size:0.84rem; color:#94a3b8; margin-bottom:0.55rem;">Hvilket kropsverbum passer ind i hullet - ud fra den fysiske kraft?</div>
                        <div style="display:flex; flex-direction:column; gap:0.5rem;">
                            ${item.valg.map((v, idx) => {
                                let cls = 'os-opt-btn';
                                if (bbChoice !== null) {
                                    if (idx === item.correct) cls += ' ok';
                                    else if (idx === bbChoice) cls += ' no';
                                }
                                return `
                                    <button type="button" class="${cls}" style="text-align:left; display:flex; align-items:baseline; justify-content:space-between; flex-wrap:wrap; gap:0.45rem;" data-bb-opt="${idx}" ${bbChoice !== null ? 'disabled' : ''}>
                                        <span style="font-size:0.98rem; font-weight:800; color:#f8fafc;">${v.ord}</span>
                                        <span style="font-size:0.82rem; color:#94a3b8; font-weight:500;">${v.kraft}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                        ${bbChoice !== null ? `
                            <div style="margin-top:0.8rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; font-size:0.88rem; color:${isOk ? '#86efac' : '#fde68a'};">
                                <span>${isOk ? '✓ Præcis! ' : ''}${item.feedback}</span>
                                <div style="display:flex; gap:0.45rem; align-items:center;">
                                    <button type="button" class="os-pill" id="os-bb-speak" data-speak="${item.speak}">${audioSvg} <span>Lyt</span></button>
                                    <button type="button" class="os-pill primary" id="os-bb-next">${bbIdx < list.length - 1 ? 'Næste →' : 'Se resultat →'}</button>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                `;
            }
        } else if (portalSubTab === 'baneC') {
            // Bane C: Ordbogs-detektiv (DDO)
            const list = ORD_ORDBOG_VAERKSTED.baneC;
            if (bcDone) {
                subBody = `
                    <div class="os-q-box" style="border-color:rgba(74,222,128,0.4);">
                        <div class="os-q-meta"><span style="color:#86efac; text-transform:uppercase;">Alle DDO-missioner klaret</span><span>${bcScore} / ${list.length} rigtige</span></div>
                        <p style="margin:0 0 0.85rem; color:#e2e8f0; font-size:0.94rem;">Du er nu fortrolig med at finde både grundbetydning, overført brug og faste vendinger i Den Danske Ordbog.</p>
                        <button type="button" class="os-pill" id="os-bc-retry">Prøv missionerne igen ↻</button>
                    </div>
                `;
            } else {
                const item = list[bcIdx];
                const isOk = bcChoice === item.correct;
                subBody = `
                    <div class="os-q-box">
                        <div class="os-q-meta">
                            <span style="color:#fbbf24; text-transform:uppercase; letter-spacing:0.05em;">Ordbogs-detektiv · DDO-mission</span>
                            <span>${bcIdx + 1} / ${list.length}</span>
                        </div>
                        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.8rem;">
                            <div class="os-q-prompt" style="margin:0; flex:1; min-width:220px;">${item.mission}</div>
                            <a href="${item.ddoUrl}" target="_blank" rel="noopener noreferrer" class="os-pill primary">
                                <span>Åbn »${item.ord}« i DDO</span> ${extSvg}
                            </a>
                        </div>
                        <div style="display:flex; flex-direction:column; gap:0.5rem;">
                            ${item.valg.map((v, idx) => {
                                let cls = 'os-opt-btn';
                                if (bcChoice !== null) {
                                    if (idx === item.correct) cls += ' ok';
                                    else if (idx === bcChoice) cls += ' no';
                                }
                                return `<button type="button" class="${cls}" style="text-align:left; font-weight:700;" data-bc-opt="${idx}" ${bcChoice !== null ? 'disabled' : ''}>${v}</button>`;
                            }).join('')}
                        </div>
                        ${bcChoice !== null ? `
                            <div style="margin-top:0.8rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; font-size:0.88rem; color:${isOk ? '#86efac' : '#fde68a'};">
                                <span>${isOk ? '✓ ' : ''}${item.feedback}</span>
                                <button type="button" class="os-pill primary" id="os-bc-next">${bcIdx < list.length - 1 ? 'Næste mission →' : 'Se resultat →'}</button>
                            </div>
                        ` : ''}
                    </div>
                `;
            }
        }

        const playSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;

        return `
            <div class="os-card">
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.55rem; margin-bottom:0.75rem;">
                    <div>
                        <h2 style="margin:0 0 0.2rem; font-size:1.3rem; font-weight:800; color:#f8fafc;">Ordbogs-grenen · Betydnings-værksted</h2>
                        <p class="os-sub">Træn øjet i at se, hvordan konkrete kropsord vokser til nye betydninger og faste vendinger.</p>
                    </div>
                    <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                        <a href="${baseUrl}ord_sansning_vejledning.html" target="_blank" rel="noopener noreferrer" class="os-pill" style="text-decoration:none; border-color:rgba(126,196,206,0.5); color:#bae6fd;">
                            <span>Brugervejledning ↗</span>
                        </a>
                        <button type="button" class="os-pill ${portalShowVideo ? 'active' : ''}" id="os-portal-video-toggle" style="border-color:rgba(94,234,212,0.48); color:#99f6e4;">
                            ${playSvg} <span>${portalShowVideo ? 'Skjul introvideo' : 'Se 1½-min. introduktion'}</span>
                        </button>
                        <button type="button" class="os-pill" id="os-portal-why" style="border-color:rgba(251,191,36,0.45); color:#fde68a;">
                            ${portalShowWhy ? 'Skjul regel' : '? Hvorfor?'}
                        </button>
                    </div>
                </div>

                ${portalShowVideo ? `
                    <div style="margin-bottom:0.95rem; background:#0f141b; border:1px solid rgba(94,234,212,0.3); border-radius:14px; padding:0.95rem; display:grid; grid-template-columns:minmax(200px, 260px) 1fr; gap:1rem; align-items:start;">
                        <div>
                            <video id="os-trin3-video" controls playsinline preload="metadata"
                                src="${baseUrl}assets/ord_sansning_trin3_intro.mp4?v=2"
                                style="width:100%; max-height:420px; border-radius:11px; background:#000; display:block; border:1px solid rgba(203,213,225,0.16);"></video>
                        </div>
                        <div style="display:flex; flex-direction:column; gap:0.75rem;">
                            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.45rem;">
                                <span style="font-size:0.74rem; font-weight:800; text-transform:uppercase; letter-spacing:0.05em; color:#5eead4;">Sådan vokser danske ord fra kroppen (1:27)</span>
                                <button type="button" class="os-pill ${portalVideoSubDa ? 'active' : ''}" id="os-portal-video-sub" style="padding:0.25rem 0.65rem; font-size:0.76rem;">
                                    Dansk undertekst: ${portalVideoSubDa ? 'Til' : 'Fra'}
                                </button>
                            </div>
                            ${portalVideoSubDa ? `
                                <div id="os-trin3-sub-da" style="min-height:3.6rem; background:#151a21; border:1px solid rgba(56,189,248,0.3); border-left:3px solid #38bdf8; border-radius:10px; padding:0.65rem 0.85rem; font-size:0.93rem; font-weight:700; color:#f8fafc; line-height:1.45;">
                                    Tryk play på videoen - den danske undertekst følger automatisk med her.
                                </div>
                            ` : ''}
                            <div style="display:flex; flex-direction:column; gap:0.4rem; font-size:0.84rem; color:#cbd5e1; line-height:1.45;">
                                <div style="background:#151a21; border-radius:9px; padding:0.45rem 0.75rem; border-left:3px solid #38bdf8;">
                                    <strong style="color:#7dd3fc;">1. Fastholde:</strong> Grebet om koppen bliver til <em>holde fest</em> og <em>holde et løfte</em>.
                                </div>
                                <div style="background:#151a21; border-radius:9px; padding:0.45rem 0.75rem; border-left:3px solid #fbbf24;">
                                    <strong style="color:#fde68a;">2. Stoppe bevægelse:</strong> Som tøjler, der bremser hesten → <em>bussen holder</em> og <em>holde mund</em>.
                                </div>
                                <div style="background:#151a21; border-radius:9px; padding:0.45rem 0.75rem; border-left:3px solid #4ade80;">
                                    <strong style="color:#86efac;">3. Tåle pres:</strong> Et stærkt greb giver ikke efter → <em>isen holder</em> og <em>aftalen holder</em>.
                                </div>
                                <div style="background:#151a21; border-radius:9px; padding:0.45rem 0.75rem; border-left:3px solid #c084fc;">
                                    <strong style="color:#d8b4fe;">4. Have hos sig:</strong> Det du passer på i din husholdning → <em>holde husdyr</em> og <em>holde avis</em>.
                                </div>
                            </div>
                        </div>
                    </div>
                ` : ''}

                ${portalShowWhy ? `
                    <div style="margin-bottom:0.9rem; padding:0.7rem 0.9rem; border-left:3px solid #fbbf24; background:#0f141b; border-radius:8px; font-size:0.88rem; color:#cbd5e1; line-height:1.5;">
                        ${ORD_ORDBOG_VAERKSTED.hvorfor}
                    </div>
                ` : ''}

                <div class="os-steps-nav" style="margin-bottom:0.95rem;" role="tablist">
                    <button type="button" class="os-pill ${portalSubTab === 'udforsk' ? 'active' : ''}" data-portal-sub="udforsk">1. Udforsk alle 60 ord</button>
                    <button type="button" class="os-pill ${portalSubTab === 'baneA' ? 'active' : ''}" data-portal-sub="baneA">2. Mærk kraften i ordet (8 ord)</button>
                    <button type="button" class="os-pill ${portalSubTab === 'baneB' ? 'active' : ''}" data-portal-sub="baneB">3. Byg broen (8)</button>
                    <button type="button" class="os-pill ${portalSubTab === 'baneC' ? 'active' : ''}" data-portal-sub="baneC">4. Ordbogs-detektiv (5)</button>
                </div>

                ${subBody}
            </div>
        `;
    }

    function getHashLangPrefix() {
        if (typeof window === 'undefined') return 'da';
        const m = window.location.hash.match(/^#\/?([a-z]{2})\//i);
        return m ? m[1] : 'da';
    }

    function syncOrdSansningHash() {
        if (typeof window === 'undefined' || !window.history || !window.history.replaceState) return;
        const lang = getHashLangPrefix();
        let suffix = '';
        if (activeStep === 'trin1') {
            if (activeFieldId) {
                suffix = `/${activeFieldId}`;
                if (fieldSubTab === 'udforsk' && vrimmelMode === 'gaet') {
                    suffix += '/gaet';
                } else if (fieldSubTab && fieldSubTab !== 'udforsk') {
                    suffix += `/${fieldSubTab}`;
                }
            }
        } else if (activeStep === 'trin2') {
            if (pvSubTab === 'traen') {
                suffix = '/partikel/traen';
            } else if (pvSubTab === 'ord_traen') {
                const vObj = ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx];
                const rounds = (vObj && Array.isArray(vObj.traening)) ? vObj.traening : [];
                const rObj = rounds[pvRoundIdx];
                suffix = `/partikel/${encodeURIComponent(vObj ? vObj.id : 'gå')}/traen${rObj ? `/${encodeURIComponent(rObj.id)}` : ''}`;
            } else {
                const vObj = ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx];
                suffix = `/partikel/${encodeURIComponent(vObj ? vObj.id : 'gå')}/${encodeURIComponent(pvPartId)}`;
            }
        } else if (activeStep === 'trin3') {
            suffix = `/ordbog/${portalSubTab}`;
            if (portalSubTab === 'udforsk' && portalOpenLemma) {
                suffix += `/${encodeURIComponent(portalOpenLemma)}`;
            }
        } else if (activeStep === 'trin4') {
            suffix = '/trin4';
        }
        const targetHash = `#/${lang}/ord_sansning${suffix}`;
        if (window.location.hash !== targetHash) {
            window.history.replaceState(null, '', targetHash);
        }
    }

    function applyInitialSubPath() {
        let rawSub = extraData && extraData.subPath ? String(extraData.subPath) : '';
        if (!rawSub && typeof window !== 'undefined') {
            const m = window.location.hash.match(/ord_sansning\/([^?]+)/i);
            if (m) rawSub = m[1];
        }
        if (!rawSub) return;
        const parts = rawSub.split('/').filter(Boolean).map(p => decodeURIComponent(p));
        const p0 = (parts[0] || '').toLowerCase();
        const p1 = parts[1] || '';
        const p2 = parts[2] || '';
        const p3 = parts[3] || '';

        if (p0 === 'partikel' || p0 === 'trin2') {
            activeStep = 'trin2';
            if (p1.toLowerCase() === 'traen' || p1.toLowerCase() === 'du3') {
                pvSubTab = 'traen';
                return;
            }
            if (p1) {
                const vIdx = ORD_PARTIKEL_VAERKSTED.verber.findIndex(v => v.id.toLowerCase() === p1.toLowerCase());
                if (vIdx >= 0) pvVerbIdx = vIdx;
            }
            if (p2.toLowerCase() === 'traen') {
                pvSubTab = 'ord_traen';
                const vObj = ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx];
                const rounds = (vObj && Array.isArray(vObj.traening)) ? vObj.traening : [];
                let rIdx = 0;
                if (p3 && rounds.length) {
                    const foundR = rounds.findIndex(r => r.id.toLowerCase() === p3.toLowerCase());
                    if (foundR >= 0) rIdx = foundR;
                }
                initPvRound(vObj, rIdx);
                return;
            }
            pvSubTab = 'udforsk';
            if (p2) {
                const pExists = ORD_PARTIKEL_VAERKSTED.partikler.some(p => p.id.toLowerCase() === p2.toLowerCase());
                if (pExists) pvPartId = p2.toLowerCase();
            }
            return;
        }
        if (p0 === 'ordbog' || p0 === 'trin3') {
            activeStep = 'trin3';
            const subLower = p1.toLowerCase();
            if (subLower === 'banea' || subLower === 'forsoeg' || subLower === 'kraft') {
                portalSubTab = 'baneA';
                if (p2) {
                    const foundW = ORD_ORDBOG_VAERKSTED.kraftOrd.findIndex(w => w.id === p2.toLowerCase() || w.ord.toLowerCase() === p2.toLowerCase());
                    if (foundW >= 0) { baWordIdx = foundW; baIdx = 0; baChoice = null; baScore = 0; baDone = false; }
                }
            }
            else if (subLower === 'baneb') portalSubTab = 'baneB';
            else if (subLower === 'banec') portalSubTab = 'baneC';
            else portalSubTab = 'udforsk';
            if (portalSubTab === 'udforsk' && p2) {
                portalOpenLemma = p2;
            }
            return;
        }
        if (p0 === 'trin4' || p0 === 'naesten_ens') {
            activeStep = 'trin4';
            if (p1) trin4PairId = p1;
            return;
        }
        // Match felt_1 .. felt_12 (or bare number 1..12)
        const fieldMatch = p0.match(/^(?:felt_)?(\d{1,2})$/);
        if (fieldMatch) {
            const fId = `felt_${fieldMatch[1]}`;
            const found = ORD_SANSNING_FELTER.find(f => f.id === fId);
            if (found) {
                activeStep = 'trin1';
                activeFieldId = found.id;
                resetFieldWorkshop(found);
                const tabLower = p1.toLowerCase();
                if (tabLower === 'gaet') {
                    fieldSubTab = 'udforsk';
                    vrimmelMode = 'gaet';
                } else if (['udforsk', 'brikker', 'skala', 'sporjagt'].includes(tabLower)) {
                    fieldSubTab = tabLower;
                }
            }
        }
    }

    function render() {
        syncOrdSansningHash();
        const doneSet = loadDoneFields();
        const activeField = activeFieldId ? ORD_SANSNING_FELTER.find(f => f.id === activeFieldId) : null;

        root.innerHTML = '';
        root.appendChild(style);

        const wrap = document.createElement('div');
        wrap.innerHTML = `
            <!-- Top-navigation side om side med Grammatik og min sansning af verden -->
            <div class="os-nav-card">
                <div class="os-nav-group">
                    <button type="button" class="os-pill" id="os-nav-back">← Dagens opgave</button>
                    <button type="button" class="os-pill" id="os-nav-grammatik">Grammatik og min sansning</button>
                    <button type="button" class="os-pill active">Ord og min sansning</button>
                </div>
                <span style="font-size:0.78rem; font-weight:700; color:#94a3b8;">${doneSet.size} / ${ORD_SANSNING_FELTER.length} felter gennemført</span>
            </div>

            <!-- Hero -->
            <div class="os-card" style="padding-bottom:1.1rem;">
                <span class="os-hero-badge">Søsterflade · 60 kropslige kerneverber</span>
                <h1 class="os-h1">Ord og min sansning af verden <span style="display:inline-block;font-size:0.74rem;font-weight:700;letter-spacing:0.02em;padding:0.18rem 0.6rem;border-radius:999px;margin-left:0.45rem;vertical-align:middle;background:rgba(43,110,120,0.22);border:1px solid rgba(126,196,206,0.45);color:#7ec4ce;">Beta-version</span></h1>
                <p class="os-sub">Hvorfor kan man både »holde en kop«, »holde fest« og »tygge på en idé«? Opdag den kropslige kraft bag 60 danske kerneverber - og se hvordan ét fysisk greb åbner hele ordbogen.</p>
            </div>

            <!-- Firetrins-sti -->
            <div class="os-steps-nav" role="tablist">
                <button type="button" class="os-pill ${activeStep === 'trin1' ? 'active' : ''}" data-step="trin1">Trin 1 · De 12 sansefelter (60 ord)</button>
                <button type="button" class="os-pill ${activeStep === 'trin2' ? 'active' : ''}" data-step="trin2">Trin 2 · Præpositions- &amp; partikelværksted</button>
                <button type="button" class="os-pill ${activeStep === 'trin3' ? 'active' : ''}" data-step="trin3">Trin 3 · Ordbogs-grenen (DDO)</button>
                <button type="button" class="os-pill ${activeStep === 'trin4' ? 'active' : ''}" data-step="trin4">Trin 4 · Næsten ens ord</button>
            </div>

            ${activeStep === 'trin1' ? (
                activeField ? renderFieldWorkshopHtml(activeField) : `
                    <div class="os-grid-10">
                        ${ORD_SANSNING_FELTER.map(f => {
                            const isDone = doneSet.has(f.id);
                            return `
                                <button type="button" class="os-field-card ${isDone ? 'done' : ''}" data-open-field="${f.id}">
                                    <div>
                                        <div class="os-field-top">
                                            <span class="os-field-num">Felt ${f.num}</span>
                                            <span class="os-field-trin">${isDone ? `${checkSvg} Gennemført` : '4 trin · 5 ord'}</span>
                                        </div>
                                        <h3 class="os-field-title" style="margin-top:0.35rem;">${f.titel}</h3>
                                        <p class="os-sub" style="font-size:0.82rem; margin-top:0.15rem;">${f.undertitel}</p>
                                    </div>
                                    <div class="os-field-words">${f.ord.map(o => o.lemma).join(' · ')}</div>
                                </button>
                            `;
                        }).join('')}
                    </div>
                `
            ) : ''}

            ${activeStep === 'trin2' ? renderTrin2Html() : ''}
            ${activeStep === 'trin3' ? renderTrin3Html() : ''}
            ${activeStep === 'trin4' ? '<div id="os-trin4-host"></div>' : ''}
        `;
        root.appendChild(wrap);

        const t4Host = wrap.querySelector('#os-trin4-host');
        if (t4Host) renderOrdNaestenEnsWorkshop(t4Host, trin4PairId);

        // Wire global nav
        const backBtn = wrap.querySelector('#os-nav-back');
        if (backBtn) backBtn.onclick = () => navigateFn('dagens_opgave');
        const gramBtn = wrap.querySelector('#os-nav-grammatik');
        if (gramBtn) gramBtn.onclick = () => navigateFn('grammatik_sansning');

        // Wire 3 steps
        wrap.querySelectorAll('[data-step]').forEach(btn => {
            btn.onclick = () => {
                activeStep = btn.getAttribute('data-step');
                if (activeStep !== 'trin1') activeFieldId = null;
                render();
            };
        });

        // Wire 10 field cards
        wrap.querySelectorAll('[data-open-field]').forEach(btn => {
            btn.onclick = () => {
                activeFieldId = btn.getAttribute('data-open-field');
                const targetField = ORD_SANSNING_FELTER.find(f => f.id === activeFieldId);
                resetFieldWorkshop(targetField);
                render();
            };
        });

        // Wire field workshop
        const backGridTop = wrap.querySelector('#os-back-grid-top');
        if (backGridTop) backGridTop.onclick = () => { activeFieldId = null; render(); };
        const backGridEnd = wrap.querySelector('#os-back-grid');
        if (backGridEnd) backGridEnd.onclick = () => { activeFieldId = null; render(); };
        const toggleWhy = wrap.querySelector('#os-toggle-why');
        if (toggleWhy) toggleWhy.onclick = () => { showWhy = !showWhy; render(); };

        // Trin 1 word selector
        wrap.querySelectorAll('[data-word-idx]').forEach(btn => {
            btn.onclick = () => {
                activeWordIdx = parseInt(btn.getAttribute('data-word-idx'), 10);
                render();
            };
        });
        const speakWordBtn = wrap.querySelector('#os-speak-word');
        if (speakWordBtn && activeField) {
            speakWordBtn.onclick = () => speakSansningDanish(activeField.ord[activeWordIdx].anker);
        }
        const toggleOrdbog = wrap.querySelector('#os-toggle-ordbog');
        if (toggleOrdbog) toggleOrdbog.onclick = () => { showOrdbog = !showOrdbog; render(); };

        const bridgeToPartikel = wrap.querySelector('#os-bridge-to-partikel');
        if (bridgeToPartikel) {
            bridgeToPartikel.onclick = () => {
                const targetVerb = bridgeToPartikel.getAttribute('data-bridge-verb');
                const vIdx = ORD_PARTIKEL_VAERKSTED.verber.findIndex(v => v.id === targetVerb);
                pvReturnFieldId = activeFieldId || 'felt_8';
                activeStep = 'trin2';
                pvSubTab = 'udforsk';
                if (vIdx >= 0) pvVerbIdx = vIdx;
                pvPartId = 'op';
                render();
            };
        }

        // Ordbog selector in Trin 2 & 3
        wrap.querySelectorAll('[data-word-ordbog]').forEach(btn => {
            btn.onclick = () => {
                const idx = parseInt(btn.getAttribute('data-word-ordbog'), 10);
                if (activeWordIdx === idx && showOrdbog) {
                    showOrdbog = false;
                } else {
                    activeWordIdx = idx;
                    showOrdbog = true;
                }
                render();
            };
        });

        // Wire 4-step field sub-tabs
        wrap.querySelectorAll('[data-field-sub]').forEach(btn => {
            btn.onclick = () => { fieldSubTab = btn.getAttribute('data-field-sub'); render(); };
        });

        // Wire panorama vrimlebillede + rullemenu
        wrap.querySelectorAll('[data-vr-mode]').forEach(btn => {
            btn.onclick = () => {
                vrimmelMode = btn.getAttribute('data-vr-mode');
                vrimmelPure = false;
                render();
            };
        });
        const vrPureBtn = wrap.querySelector('#os-vr-pure');
        if (vrPureBtn) vrPureBtn.onclick = () => { vrimmelPure = !vrimmelPure; render(); };
        const vrHelpBtn = wrap.querySelector('#os-vr-help');
        if (vrHelpBtn) vrHelpBtn.onclick = () => { vrimmelHelpPower = !vrimmelHelpPower; render(); };
        wrap.querySelectorAll('[data-vr-zone]').forEach(btn => {
            btn.onclick = () => {
                if (!activeField || !activeField.vrimmelZones) return;
                const zIdx = parseInt(btn.getAttribute('data-vr-zone'), 10);
                if (vrimmelMode === 'udforsk') {
                    const targetLemma = activeField.vrimmelZones[zIdx].lemma;
                    const foundIdx = activeField.ord.findIndex(o => o.lemma === targetLemma);
                    if (foundIdx >= 0) {
                        activeWordIdx = foundIdx;
                        render();
                        speakSansningDanish(activeField.ord[foundIdx].anker);
                    }
                } else {
                    const sel = wrap.querySelector(`[data-vr-select="${zIdx}"]`);
                    if (sel) sel.focus();
                }
            };
        });
        wrap.querySelectorAll('[data-vr-select]').forEach(sel => {
            sel.onchange = (e) => {
                const idx = parseInt(sel.getAttribute('data-vr-select'), 10);
                vrimmelGuesses[idx] = e.target.value;
                vrimmelChecked = false;
                render();
            };
        });
        const vrCheckBtn = wrap.querySelector('#os-vr-check');
        if (vrCheckBtn) vrCheckBtn.onclick = () => { vrimmelChecked = true; render(); };
        const vrResetBtn = wrap.querySelector('#os-vr-reset');
        if (vrResetBtn) vrResetBtn.onclick = () => { vrimmelGuesses = ['', '', '', '', '']; vrimmelChecked = false; render(); };

        // 2. Sæt brikken på wiring
        const brickSpeak = wrap.querySelector('#os-brick-speak');
        if (brickSpeak) brickSpeak.onclick = () => speakSansningDanish(brickSpeak.getAttribute('data-speak'));
        wrap.querySelectorAll('[data-brick-opt]').forEach(btn => {
            btn.onclick = () => {
                if (brickChoice !== null || !activeField) return;
                brickChoice = btn.getAttribute('data-brick-opt');
                const targetWordIdx = (brickOrder[brickIdx] !== undefined) ? brickOrder[brickIdx] : brickIdx;
                if (brickChoice === activeField.ord[targetWordIdx].lemma) brickScore++;
                render();
            };
        });
        const brickNext = wrap.querySelector('#os-brick-next');
        if (brickNext && activeField) {
            brickNext.onclick = () => {
                if (brickIdx < activeField.ord.length - 1) {
                    brickIdx++;
                    brickChoice = null;
                } else {
                    brickDone = true;
                }
                render();
            };
        }
        const brickReset = wrap.querySelector('#os-brick-reset');
        if (brickReset) brickReset.onclick = () => { brickIdx = 0; brickChoice = null; brickScore = 0; brickDone = false; initFieldShuffles(activeField); render(); };

        // 3. Sæt på skala wiring
        wrap.querySelectorAll('[data-scale-pick]').forEach(btn => {
            btn.onclick = () => {
                const lemma = btn.getAttribute('data-scale-pick');
                const emptyIdx = scaleSlots.indexOf(null);
                if (emptyIdx >= 0) {
                    scaleSlots[emptyIdx] = lemma;
                    scaleChecked = false;
                    render();
                }
            };
        });
        wrap.querySelectorAll('[data-slot-remove]').forEach(btn => {
            btn.onclick = () => {
                const idx = parseInt(btn.getAttribute('data-slot-remove'), 10);
                if (scaleSlots[idx]) {
                    scaleSlots[idx] = null;
                    scaleChecked = false;
                    render();
                }
            };
        });
        const scaleCheck = wrap.querySelector('#os-scale-check');
        if (scaleCheck && activeField) {
            scaleCheck.onclick = () => {
                scaleChecked = true;
                if (scaleSlots.every((l, i) => l === activeField.skalaOrder[i])) {
                    scaleDone = true;
                }
                render();
            };
        }
        const scaleSolve = wrap.querySelector('#os-scale-solve');
        if (scaleSolve && activeField) {
            scaleSolve.onclick = () => {
                scaleSlots = [...activeField.skalaOrder];
                scaleChecked = true;
                scaleDone = true;
                render();
            };
        }

        // Sporjagt wiring
        wrap.querySelectorAll('[data-hunt-opt]').forEach(btn => {
            btn.onclick = () => {
                if (huntChoice !== null || !activeField) return;
                huntChoice = btn.getAttribute('data-hunt-opt');
                const qIdx = (huntOrder[huntIdx] !== undefined) ? huntOrder[huntIdx] : huntIdx;
                if (huntChoice === activeField.sporjagt[qIdx].svar) huntScore++;
                render();
            };
        });
        const huntSpeak = wrap.querySelector('#os-hunt-speak');
        if (huntSpeak) huntSpeak.onclick = () => speakSansningDanish(huntSpeak.getAttribute('data-speak'));
        const huntNext = wrap.querySelector('#os-hunt-next');
        if (huntNext && activeField) {
            huntNext.onclick = () => {
                if (huntIdx < activeField.sporjagt.length - 1) {
                    huntIdx++;
                    huntChoice = null;
                } else {
                    huntDone = true;
                    saveDoneField(activeField.id);
                }
                render();
            };
        }
        const huntRetry = wrap.querySelector('#os-hunt-retry');
        if (huntRetry) huntRetry.onclick = () => { huntIdx = 0; huntChoice = null; huntScore = 0; huntDone = false; initFieldShuffles(activeField); render(); };

        // Trin 2 Partikelværksted wiring
        const pvWhyBtn = wrap.querySelector('#os-pv-why');
        if (pvWhyBtn) pvWhyBtn.onclick = () => { pvShowWhy = !pvShowWhy; render(); };
        const pvReturn = wrap.querySelector('#os-pv-return');
        const pvReturnEnd = wrap.querySelector('#os-pv-return-end');
        const goReturnField = () => {
            const vObj = ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx];
            const targetId = pvReturnFieldId || (vObj && vObj.fromFieldId) || 'felt_8';
            const fObj = ORD_SANSNING_FELTER.find(f => f.id === targetId);
            activeStep = 'trin1';
            activeFieldId = targetId;
            if (fObj) resetFieldWorkshop(fObj);
            render();
        };
        if (pvReturn) pvReturn.onclick = goReturnField;
        if (pvReturnEnd) pvReturnEnd.onclick = goReturnField;
        wrap.querySelectorAll('[data-pv-sub]').forEach(btn => {
            btn.onclick = () => {
                const nextSub = btn.getAttribute('data-pv-sub');
                pvSubTab = nextSub;
                if (nextSub === 'ord_traen') {
                    const vObj = ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx];
                    initPvRound(vObj, 0);
                }
                render();
            };
        });
        const pvJumpGaa = wrap.querySelector('#os-pv-jump-gaa');
        if (pvJumpGaa) {
            pvJumpGaa.onclick = () => {
                pvVerbIdx = 0;
                pvSubTab = 'ord_traen';
                initPvRound(ORD_PARTIKEL_VAERKSTED.verber[0], 0);
                render();
            };
        }
        wrap.querySelectorAll('[data-pv-round]').forEach(btn => {
            btn.onclick = () => {
                const rIdx = parseInt(btn.getAttribute('data-pv-round'), 10);
                initPvRound(ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx], rIdx);
                render();
            };
        });
        wrap.querySelectorAll('[data-pv-round-opt]').forEach(btn => {
            btn.onclick = () => {
                if (pvRoundChoice !== null) return;
                const vObj = ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx];
                const activeRound = vObj && vObj.traening && vObj.traening[pvRoundIdx];
                if (!activeRound) return;
                const qIdx = (pvRoundOrder[pvRoundQIdx] !== undefined) ? pvRoundOrder[pvRoundQIdx] : pvRoundQIdx;
                pvRoundChoice = btn.getAttribute('data-pv-round-opt');
                if (pvRoundChoice === activeRound.opgaver[qIdx].svar) pvRoundScore++;
                if (pvRoundQIdx === activeRound.opgaver.length - 1) {
                    savePvMastery(vObj.id, activeRound.id);
                }
                render();
            };
        });
        const pvRoundSpeak = wrap.querySelector('#os-pv-round-speak');
        if (pvRoundSpeak) pvRoundSpeak.onclick = () => speakSansningDanish(pvRoundSpeak.getAttribute('data-speak'));
        const pvRoundNext = wrap.querySelector('#os-pv-round-next');
        if (pvRoundNext) {
            pvRoundNext.onclick = () => {
                const vObj = ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx];
                const activeRound = vObj && vObj.traening && vObj.traening[pvRoundIdx];
                if (!activeRound) return;
                if (pvRoundQIdx < activeRound.opgaver.length - 1) {
                    pvRoundQIdx++;
                    pvRoundChoice = null;
                } else {
                    pvRoundDone = true;
                    savePvMastery(vObj.id, activeRound.id);
                }
                render();
            };
        }
        const pvRoundRetry = wrap.querySelector('#os-pv-round-retry');
        if (pvRoundRetry) {
            pvRoundRetry.onclick = () => {
                initPvRound(ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx], pvRoundIdx);
                render();
            };
        }
        const pvRoundNextStage = wrap.querySelector('#os-pv-round-next-stage');
        if (pvRoundNextStage) {
            pvRoundNextStage.onclick = () => {
                initPvRound(ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx], pvRoundIdx + 1);
                render();
            };
        }
        wrap.querySelectorAll('[data-pv-traen-opt]').forEach(btn => {
            btn.onclick = () => {
                if (pvTraenChoice !== null) return;
                pvTraenChoice = btn.getAttribute('data-pv-traen-opt');
                if (pvTraenChoice === ORD_PARTIKEL_VAERKSTED.kontekstOpgaver[pvTraenIdx].svar) pvTraenScore++;
                render();
            };
        });
        const pvTraenSpeak = wrap.querySelector('#os-pv-traen-speak');
        if (pvTraenSpeak) pvTraenSpeak.onclick = () => speakSansningDanish(pvTraenSpeak.getAttribute('data-speak'));
        const pvTraenNext = wrap.querySelector('#os-pv-traen-next');
        if (pvTraenNext) pvTraenNext.onclick = () => {
            if (pvTraenIdx < ORD_PARTIKEL_VAERKSTED.kontekstOpgaver.length - 1) { pvTraenIdx++; pvTraenChoice = null; } else { pvTraenDone = true; }
            render();
        };
        const pvTraenRetry = wrap.querySelector('#os-pv-traen-retry');
        if (pvTraenRetry) pvTraenRetry.onclick = () => { pvTraenIdx = 0; pvTraenChoice = null; pvTraenScore = 0; pvTraenDone = false; render(); };
        wrap.querySelectorAll('[data-pv-verb]').forEach(btn => {
            btn.onclick = () => {
                pvVerbIdx = parseInt(btn.getAttribute('data-pv-verb'), 10);
                initPvRound(ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx], 0);
                render();
            };
        });
        wrap.querySelectorAll('[data-pv-part]').forEach(btn => {
            btn.onclick = () => {
                pvPartId = btn.getAttribute('data-pv-part');
                render();
                const kombi = ORD_PARTIKEL_VAERKSTED.verber[pvVerbIdx].kombis[pvPartId];
                if (kombi && kombi.trappe && kombi.trappe[0]) speakSansningDanish(kombi.trappe[0].speak);
            };
        });
        wrap.querySelectorAll('[data-pv-step-speak]').forEach(btn => {
            btn.onclick = () => speakSansningDanish(btn.getAttribute('data-pv-step-speak'));
        });

        // Trin 3 Ordbogs-værksted wiring
        const portalVideoToggle = wrap.querySelector('#os-portal-video-toggle');
        if (portalVideoToggle) portalVideoToggle.onclick = () => { portalShowVideo = !portalShowVideo; render(); };
        const portalVideoSubBtn = wrap.querySelector('#os-portal-video-sub');
        if (portalVideoSubBtn) portalVideoSubBtn.onclick = () => { portalVideoSubDa = !portalVideoSubDa; render(); };
        const trin3VideoEl = wrap.querySelector('#os-trin3-video');
        const trin3SubEl = wrap.querySelector('#os-trin3-sub-da');
        if (trin3VideoEl && trin3SubEl) {
            const daCues = [
                [0, 4.5, 'På dansk giver et udsagnsord som »holde« helt mening, når man holder en kop.'],
                [4.5, 11.6, 'Så viser ordbogen 10 helt forskellige betydninger: bussen holder, isen holder, vi holder fest -'],
                [11.6, 18.2, 'det virker umuligt at lære udenad. Men alle 10 betydninger vokser ud af fire enkle fysiske kræfter,'],
                [18.2, 25.2, 'der starter i ét håndgreb. Kraft 1 er at holde ting sammen - grebet om koppen bliver til'],
                [25.2, 31.6, 'at holde en fest sammen i tid (»holde fest«) eller holde et løfte intakt (»holde et løfte«).'],
                [31.6, 37.6, 'Kraft 2 stopper bevægelse. Hvordan stopper et greb en bus? Tænk på at trække hårdt tilbage i'],
                [37.6, 43.8, 'en hests tøjler. Den bremse-kraft giver os »bussen holder« og »holde mund« - at stoppe med at tale.'],
                [43.8, 49.4, 'Kraft 3 modstår pres oppefra. Et stærkt greb giver ikke efter - og det skaber direkte'],
                [49.4, 56.2, '»isen holder« og »aftalen holder«. Kraft 4 holder ting tæt i din varetægt.'],
                [56.2, 61.0, 'Det du passer på, hører til din husholdning - som »holde husdyr« og »holde avis«.'],
                [61.0, 67.8, 'Den samme kropslige logik åbner andre danske verber: at tygge brød bliver til at tænke langsomt over en idé -'],
                [67.8, 73.2, '»tygge på en idé«. At gribe en bold bliver til at fange en mulighed - »gribe chancen«.'],
                [73.2, 78.6, 'Ordbogsartikler er ikke tilfældige lister. De er levende, fysiske historier forankret i din egen krop.'],
                [78.6, 88.0, 'Når du først mærker den fysiske kraft, hænger ordet fast. Dyk ned i Trin 3 og mærk det selv!']
            ];
            trin3VideoEl.ontimeupdate = () => {
                const t = trin3VideoEl.currentTime;
                const match = daCues.find(([s, e]) => t >= s && t < e);
                if (match) trin3SubEl.textContent = match[2];
            };
        }
        const portalWhyBtn = wrap.querySelector('#os-portal-why');
        if (portalWhyBtn) portalWhyBtn.onclick = () => { portalShowWhy = !portalShowWhy; render(); };
        wrap.querySelectorAll('[data-portal-sub]').forEach(btn => {
            btn.onclick = () => { portalSubTab = btn.getAttribute('data-portal-sub'); render(); };
        });
        wrap.querySelectorAll('[data-portal-branch]').forEach(btn => {
            btn.onclick = () => { portalActiveBranch = btn.getAttribute('data-portal-branch'); render(); };
        });
        const searchInput = wrap.querySelector('#os-portal-search');
        if (searchInput) {
            searchInput.oninput = (e) => {
                portalQuery = e.target.value;
                render();
                const restored = root.querySelector('#os-portal-search');
                if (restored) {
                    restored.focus();
                    restored.setSelectionRange(restored.value.length, restored.value.length);
                }
            };
        }
        wrap.querySelectorAll('[data-portal-lemma]').forEach(btn => {
            btn.onclick = () => { portalOpenLemma = btn.getAttribute('data-portal-lemma'); render(); };
        });
        wrap.querySelectorAll('[data-portal-speak]').forEach(btn => {
            btn.onclick = () => speakSansningDanish(btn.getAttribute('data-portal-speak'));
        });

        // Bane A (Spor C: Mærk kraften i ordet) wiring
        wrap.querySelectorAll('[data-ba-word]').forEach(btn => {
            btn.onclick = () => {
                const idx = parseInt(btn.getAttribute('data-ba-word'), 10);
                if (!Number.isNaN(idx) && idx !== baWordIdx) {
                    baWordIdx = idx;
                    baIdx = 0; baChoice = null; baScore = 0; baDone = false;
                    render();
                }
            };
        });
        wrap.querySelectorAll('[data-ba-opt]').forEach(btn => {
            btn.onclick = () => {
                if (baChoice !== null) return;
                const curWord = ORD_ORDBOG_VAERKSTED.kraftOrd[baWordIdx] || ORD_ORDBOG_VAERKSTED.kraftOrd[0];
                baChoice = btn.getAttribute('data-ba-opt');
                if (baChoice === curWord.opgaver[baIdx].svar) baScore++;
                render();
            };
        });
        const baNext = wrap.querySelector('#os-ba-next');
        if (baNext) baNext.onclick = () => {
            const curWord = ORD_ORDBOG_VAERKSTED.kraftOrd[baWordIdx] || ORD_ORDBOG_VAERKSTED.kraftOrd[0];
            if (baIdx < curWord.opgaver.length - 1) { baIdx++; baChoice = null; }
            else { baDone = true; baCompletedWords.add(curWord.id); }
            render();
        };
        const baRetry = wrap.querySelector('#os-ba-retry');
        if (baRetry) baRetry.onclick = () => { baIdx = 0; baChoice = null; baScore = 0; baDone = false; render(); };
        const baNextWord = wrap.querySelector('#os-ba-next-word');
        if (baNextWord) baNextWord.onclick = () => {
            baWordIdx = (baWordIdx + 1) % ORD_ORDBOG_VAERKSTED.kraftOrd.length;
            baIdx = 0; baChoice = null; baScore = 0; baDone = false;
            render();
        };

        // Bane B wiring
        wrap.querySelectorAll('[data-bb-opt]').forEach(btn => {
            btn.onclick = () => {
                if (bbChoice !== null) return;
                bbChoice = parseInt(btn.getAttribute('data-bb-opt'), 10);
                if (bbChoice === ORD_ORDBOG_VAERKSTED.baneB[bbIdx].correct) bbScore++;
                render();
            };
        });
        const bbSpeak = wrap.querySelector('#os-bb-speak');
        if (bbSpeak) bbSpeak.onclick = () => speakSansningDanish(bbSpeak.getAttribute('data-speak'));
        const bbNext = wrap.querySelector('#os-bb-next');
        if (bbNext) bbNext.onclick = () => {
            if (bbIdx < ORD_ORDBOG_VAERKSTED.baneB.length - 1) { bbIdx++; bbChoice = null; } else { bbDone = true; }
            render();
        };
        const bbRetry = wrap.querySelector('#os-bb-retry');
        if (bbRetry) bbRetry.onclick = () => { bbIdx = 0; bbChoice = null; bbScore = 0; bbDone = false; render(); };

        // Bane C wiring
        wrap.querySelectorAll('[data-bc-opt]').forEach(btn => {
            btn.onclick = () => {
                if (bcChoice !== null) return;
                bcChoice = parseInt(btn.getAttribute('data-bc-opt'), 10);
                if (bcChoice === ORD_ORDBOG_VAERKSTED.baneC[bcIdx].correct) bcScore++;
                render();
            };
        });
        const bcNext = wrap.querySelector('#os-bc-next');
        if (bcNext) bcNext.onclick = () => {
            if (bcIdx < ORD_ORDBOG_VAERKSTED.baneC.length - 1) { bcIdx++; bcChoice = null; } else { bcDone = true; }
            render();
        };
        const bcRetry = wrap.querySelector('#os-bc-retry');
        if (bcRetry) bcRetry.onclick = () => { bcIdx = 0; bcChoice = null; bcScore = 0; bcDone = false; render(); };
    }

    applyInitialSubPath();
    render();
    container.appendChild(root);
}
