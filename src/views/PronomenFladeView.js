import { baseUrl } from '../utils/config.js';
import { getTranslation, getLang } from '../utils/i18n.js';
import { dsSvgIcons } from '../utils/designSystemIcons.js';
import {
    TXT, RULE_NAMES, PRON_TABLE, OWNER_TABLE, HOTSPOTS, LYS_SCENES, OEJEN_SCENES, EJER_SCENES,
    BOOM_SCENES, DETEKTIV, BUILDER_SCENES, BUILDER_FORMS, KONTEKST, HISTORIER, plain
} from '../utils/pronomen_flade_data.js';
import { PRON_TRANS } from '../utils/pronomen_flade_trans.js';

/**
 * PronomenFladeView - "Han / ham / hans (Pronominer)"
 *
 * Seks faner: 1. Familiemiddagen (vrimlebillede), 2. Aha-værkstedet (fire regler),
 * 3. Detektiven (enkeltsætninger), 4. Sætningsbyggeren, 5. Kontekst-testen (samtaler)
 * og 6. Historierne (længere tekster). Farvetema: skovgrøn (samme som substantiver).
 *
 * Ruter: #/<sprog>/pronomen/p/<fane>[/<underfane>]
 */

const TAB_IDS = ['vrimmel', 'vaerksted', 'detektiv', 'builder', 'kontekst', 'historier'];

function resolveInitial(extra) {
    const parts = String(extra.subPath || '').split('/');
    const key = extra.viewMode || (parts[0] === 'p' ? parts[1] : '');
    let tab = 'vrimmel';
    let sub = 0;
    if (TAB_IDS.includes(key)) {
        tab = key;
        const n = parseInt(parts[2], 10);
        if (key === 'vaerksted' && n >= 0 && n <= 3) sub = n;
    } else if (key === 'subjekt' || key === 'objekt') {
        tab = 'vaerksted'; sub = 0;
    } else if (key === 'possessiv') {
        tab = 'vaerksted'; sub = 2;
    } else if (key === 'refleksiv') {
        tab = 'vaerksted'; sub = 3;
    }
    return { tab, sub };
}

function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function cap(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

export function renderPronomenFladeView(container, navigateFn, extraData = {}) {
    container.innerHTML = '';
    const lang = getLang();
    const initial = resolveInitial(extraData);

    // ------------------------------------------------------------------
    // Hjælpere: oversættelser, markup, tale
    // ------------------------------------------------------------------
    function tr(key) {
        if (!lang || lang === 'da') return '';
        return (PRON_TRANS[lang] && PRON_TRANS[lang][key]) || '';
    }
    function trBlock(key) {
        const t = tr(key);
        return t ? `<div class="pr-trans">${t}</div>` : '';
    }
    function tb(k) {
        return `${TXT[k]}${trBlock('txt.' + k)}`;
    }
    function mk(str) {
        return String(str).replace(/\[\[([SOPR]):([^\]]+)\]\]/g,
            (m, r, w) => `<span class="pr-role pr-role-${r}" data-role="${r}">${w}</span>`);
    }
    function speak(text) {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'da-DK';
        u.rate = 0.9;
        window.speechSynthesis.speak(u);
    }
    function icon(name, size = 16) {
        const fn = dsSvgIcons[name];
        return fn ? `<span class="pr-ico" aria-hidden="true">${fn(size)}</span>` : '';
    }
    function img(src, alt, cls = '') {
        return `<img class="pr-img ${cls}" src="${baseUrl}${src}" alt="${alt}">`;
    }
    function legendHTML(roles = ['S', 'O', 'P', 'R']) {
        return `<div class="pr-legend">${roles.map(r =>
            `<span class="pr-role pr-role-${r}" data-role="${r}">${TXT['legend_' + r]}</span>`).join('')}</div>`;
    }
    function tableHTML(headers, rows) {
        return `<div class="pr-table-wrap"><table class="pr-table">
            <thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="pr-td-first"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>`;
    }
    function hintHTML(rule) {
        return `<strong>${TXT[RULE_NAMES[rule]]}</strong>: ${tb('hint_' + rule)}`;
    }

    /** Bygger tekst med rullemenuer til {{svar|fejl#regel}}-huller. */
    function buildBlanks(text, onChange) {
        const frag = document.createDocumentFragment();
        const blanks = [];
        const re = /\{\{([^}]+)\}\}/g;
        let last = 0;
        let m;
        while ((m = re.exec(text))) {
            if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
            const [body, rule] = m[1].split('#');
            const opts = body.split('|');
            const sel = document.createElement('select');
            sel.className = 'pr-select';
            const d = document.createElement('option');
            d.value = '';
            d.textContent = '...';
            sel.appendChild(d);
            shuffle(opts).forEach(o => {
                const op = document.createElement('option');
                op.value = o;
                op.textContent = o;
                sel.appendChild(op);
            });
            const b = { sel, ans: opts[0], rule, state: 'idle' };
            blanks.push(b);
            sel.onchange = () => {
                b.state = sel.value === '' ? 'idle' : (sel.value === b.ans ? 'ok' : 'bad');
                sel.classList.toggle('ok', b.state === 'ok');
                sel.classList.toggle('bad', b.state === 'bad');
                if (onChange) onChange(b, blanks);
            };
            frag.appendChild(sel);
            last = re.lastIndex;
        }
        if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
        return { frag, blanks };
    }

    // ------------------------------------------------------------------
    // Skelet: topbar, hero, faner
    // ------------------------------------------------------------------
    const viewContainer = document.createElement('div');
    viewContainer.className = 'view-container pronomen-flade';

    const topBar = document.createElement('div');
    topBar.className = 'top-bar';
    const backBtn = document.createElement('button');
    backBtn.className = 'back-btn';
    backBtn.innerHTML = `← ${getTranslation('back')}`;
    backBtn.onclick = () => navigateFn('dagens_opgave');
    topBar.appendChild(backBtn);
    viewContainer.appendChild(topBar);

    const style = document.createElement('style');
    style.textContent = `
        .pronomen-flade {
            --pr-bg: #0f151d;
            --pr-surface: #151a21;
            --pr-surface-hover: #232d3b;
            --pr-surface-input: #1a212b;
            --pr-border: rgba(203, 213, 225, 0.14);
            --pr-border-light: rgba(203, 213, 225, 0.22);
            --pr-primary: #2b6e78;
            --pr-green: #4ade80;
            --pr-green-line: rgba(74, 222, 128, 0.52);
            --pr-green-soft: rgba(74, 222, 128, 0.12);
            --pr-text: #f8fafc;
            --pr-muted: #cbd5e1;
            --pr-subtle: #94a3b8;
            max-width: 1040px;
            margin: 0 auto;
            padding: 1.25rem 1.25rem 4rem;
            color: var(--pr-text);
            font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .pronomen-flade .pr-ico { display: inline-flex; vertical-align: -0.15em; }
        .pronomen-flade .pr-ico svg { stroke: currentColor; }
        .pr-hero {
            text-align: left;
            background: var(--pr-surface);
            border: 1px solid var(--pr-border);
            border-left: 6px solid var(--pr-green-line);
            border-radius: 14px;
            padding: 1.25rem 1.4rem;
            margin-bottom: 1.25rem;
        }
        .pr-hero h1 {
            font-size: 1.65rem; font-weight: 800; margin: 0 0 0.45rem;
            letter-spacing: -0.02em;
            color: #f8fafc !important; background: none !important;
            -webkit-background-clip: unset !important; -webkit-text-fill-color: #f8fafc !important;
        }
        .pr-hero p { color: var(--pr-muted); font-size: 0.96rem; max-width: 740px; margin: 0; line-height: 1.58; }
        .pr-tabs { display: flex; flex-wrap: wrap; gap: 0.45rem; justify-content: flex-start; margin-bottom: 1.25rem; }
        .pr-tab, .pr-subtab, .pr-filter {
            display: inline-flex; align-items: center; gap: 0.42rem;
            background: var(--pr-surface-input); border: 1px solid var(--pr-border);
            color: var(--pr-muted); padding: 0.48rem 0.92rem; border-radius: 9px;
            font-weight: 700; font-size: 0.85rem; cursor: pointer; transition: all 0.16s ease;
        }
        .pr-tab:hover, .pr-subtab:hover, .pr-filter:hover {
            background: var(--pr-surface-hover); border-color: rgba(126, 196, 206, 0.42); color: #f8fafc;
        }
        .pr-tab.active, .pr-subtab.active, .pr-filter.active {
            background: var(--pr-primary); border-color: #3d8b96; color: #f8fafc;
        }
        .pr-card {
            background: var(--pr-surface);
            border: 1px solid var(--pr-border);
            border-left: 6px solid var(--pr-green-line);
            border-radius: 14px; padding: 1.35rem 1.45rem;
            margin-bottom: 1.15rem;
        }
        .pr-card h2, .pr-card h3 { color: #f8fafc; margin: 0 0 0.6rem; font-weight: 800; letter-spacing: -0.015em; }
        .pr-card h2 { font-size: 1.28rem; }
        .pr-card h3 { font-size: 1.04rem; }
        .pr-card p { color: var(--pr-muted); line-height: 1.58; margin: 0 0 0.45rem; font-size: 0.94rem; }
        .pr-instr { color: var(--pr-subtle); font-size: 0.92rem; margin-bottom: 0.9rem; }
        .pr-trans { font-size: 0.88rem; color: var(--pr-subtle); font-style: italic; margin-top: 0.25rem; line-height: 1.45; font-weight: 500; }
        .pr-role { font-weight: 800; padding: 0 0.25em; border-radius: 5px; white-space: nowrap; }
        .pr-role::after { content: attr(data-role); font-size: 0.55em; vertical-align: super; margin-left: 0.15em; opacity: 0.85; }
        .pr-role-S { color: #4ade80; background: rgba(74, 222, 128, 0.13); border-bottom: 2px solid #4ade80; }
        .pr-role-O { color: #7dd3fc; background: rgba(56, 189, 248, 0.13); border-bottom: 2px solid #38bdf8; }
        .pr-role-P { color: #fbbf24; background: rgba(251, 191, 36, 0.13); border-bottom: 2px solid #fbbf24; }
        .pr-role-R { color: #c4b5fd; background: rgba(196, 181, 253, 0.13); border-bottom: 2px solid #c4b5fd; }
        .pr-legend { display: flex; flex-wrap: wrap; gap: 0.55rem; margin: 0.75rem 0 0.85rem; }
        .pr-img { max-width: 100%; border-radius: 10px; border: 1px solid var(--pr-border); }
        .pr-img-row { display: flex; flex-wrap: wrap; gap: 0.9rem; justify-content: center; margin: 0.9rem 0; }
        .pr-img-row .pr-img { max-height: 260px; width: auto; }
        .pr-svg-box {
            max-width: 520px; margin: 0.85rem auto;
            background: #0f151d; border: 1px solid var(--pr-border);
            border-radius: 12px; overflow: hidden;
        }
        .pr-table-wrap { overflow-x: auto; margin: 0.75rem 0; }
        .pr-table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }
        .pr-table th { text-align: left; color: var(--pr-subtle); padding: 0.5rem 0.7rem; border-bottom: 1px solid var(--pr-border-light); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; }
        .pr-table td { padding: 0.48rem 0.7rem; border-bottom: 1px solid var(--pr-border); color: #f1f5f9; }
        .pr-td-first { font-weight: 700; color: var(--pr-muted) !important; }
        .pr-sentence-big { font-size: 1.32rem; font-weight: 700; line-height: 1.5; color: #f8fafc; margin: 0.55rem 0; }
        .pr-btn {
            background: var(--pr-primary); color: #f8fafc; border: 1px solid #3d8b96; padding: 0.52rem 1rem;
            border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 0.86rem;
            display: inline-flex; align-items: center; gap: 0.4rem; transition: all 0.16s ease;
        }
        .pr-btn:hover { background: #35838f; }
        .pr-btn.ghost { background: var(--pr-surface-input); color: var(--pr-muted); border: 1px solid var(--pr-border); }
        .pr-btn.ghost:hover { background: var(--pr-surface-hover); border-color: rgba(126, 196, 206, 0.42); color: #f8fafc; }
        .pr-btn:disabled { opacity: 0.42; cursor: default; }
        .pr-actions { display: flex; flex-wrap: wrap; gap: 0.55rem; margin-top: 0.9rem; }
        .pr-select {
            background: var(--pr-surface-input); color: #f8fafc; border: 1px solid var(--pr-border-light);
            border-radius: 8px; padding: 0.25rem 0.5rem; font-size: 0.98rem; font-weight: 700; margin: 0 0.15rem;
        }
        .pr-select.ok { border-color: #4ade80; background: rgba(74, 222, 128, 0.18); color: #dcfce7; }
        .pr-select.bad { border-color: #f87171; background: rgba(248, 113, 113, 0.18); color: #fee2e2; }
        .pr-feedback { margin-top: 0.75rem; padding: 0.65rem 0.9rem; border-radius: 9px; font-size: 0.9rem; line-height: 1.5; }
        .pr-feedback.good { background: rgba(74, 222, 128, 0.12); border-left: 3px solid #4ade80; color: #dcfce7; }
        .pr-feedback.wrong { background: rgba(248, 113, 113, 0.12); border-left: 3px solid #f87171; color: #fee2e2; }
        .pr-progress { color: var(--pr-subtle); font-weight: 700; font-size: 0.82rem; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 0.5rem; }

        /* Vrimlebillede (Fane 1) med diskret grøn kantlinje */
        .pr-stage-controls { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; }
        .pr-filters { display: flex; flex-wrap: wrap; gap: 0.38rem; }
        .pr-stage {
            position: relative; width: 100%; border-radius: 12px; overflow: hidden;
            border: 2px solid rgba(74, 222, 128, 0.45);
            box-shadow: inset 0 0 0 1px rgba(74, 222, 128, 0.14);
        }
        .pr-stage img { display: block; width: 100%; height: auto; }
        .pr-pin {
            position: absolute; transform: translate(-50%, -50%);
            min-width: 28px; height: 28px; border-radius: 999px; padding: 0 0.45rem;
            background: #151a21; color: #f8fafc; border: 1.5px solid #4ade80;
            font-weight: 800; font-size: 0.8rem; display: flex; align-items: center; justify-content: center;
            gap: 0.3rem; cursor: pointer; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.55); transition: transform 0.15s ease; white-space: nowrap;
        }
        .pr-pin:hover { transform: translate(-50%, -50%) scale(1.1); background: #232d3b; }
        .pr-pin.active { background: #4ade80; color: #0f151d; border-color: #f8fafc; box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.35); }
        .pr-pin-label { font-size: 0.75rem; }
        .pr-inspector {
            margin-top: 0.9rem; background: #0f151d;
            border: 1px solid var(--pr-border);
            border-left: 6px solid var(--pr-green-line);
            border-radius: 12px; padding: 1.15rem 1.25rem;
        }
        .pr-inspector h3 { margin-bottom: 0.3rem; }
        .pr-badge {
            display: inline-block; background: var(--pr-green-soft);
            border: 1px solid rgba(74, 222, 128, 0.32); color: #86efac;
            padding: 0.18rem 0.65rem; border-radius: 999px; font-size: 0.76rem; font-weight: 700; margin-bottom: 0.55rem;
        }
        .pr-explain { border-left: 3px solid #3d8b96; padding-left: 0.8rem; margin-top: 0.75rem; color: var(--pr-muted); line-height: 1.55; font-size: 0.92rem; }

        /* Aha-værksted */
        .pr-subtabs { display: flex; flex-wrap: wrap; gap: 0.42rem; margin-bottom: 0.9rem; }
        .pr-persons { display: flex; gap: 0.85rem; flex-wrap: wrap; margin: 0.75rem 0; }
        .pr-person {
            flex: 1; min-width: 150px; text-align: center; padding: 0.85rem 1rem; border-radius: 11px; cursor: pointer;
            background: #0f151d; border: 1.5px solid var(--pr-border); color: var(--pr-muted);
            font-weight: 800; font-size: 1.02rem; transition: all 0.2s ease;
        }
        .pr-person.light { background: rgba(74, 222, 128, 0.12); border-color: #4ade80; color: #f8fafc; }
        .pr-person small { display: block; font-weight: 600; font-size: 0.78rem; margin-top: 0.2rem; color: var(--pr-subtle); }
        .pr-person.light small { color: #86efac; }
        .pr-toggle-row { display: flex; flex-wrap: wrap; gap: 0.45rem; margin: 0.75rem 0; }
        .pr-example-pick { display: flex; flex-wrap: wrap; gap: 0.38rem; margin: 0.55rem 0; }
        .pr-rule-list { margin: 0.35rem 0 0.75rem; padding-left: 0; list-style: none; }
        .pr-rule-list li { margin-bottom: 0.5rem; color: #e2e8f0; line-height: 1.55; font-size: 0.95rem; }
        .pr-question { font-size: 1.12rem; font-weight: 800; color: #7ec4ce; margin: 0.4rem 0; }

        /* Sætningsbygger, kontekst, historier */
        .pr-context-line { font-size: 1.04rem; color: #f1f5f9; margin: 0.4rem 0 0.9rem; font-weight: 600; }
        .pr-build-line { font-size: 1.18rem; font-weight: 700; color: #f8fafc; line-height: 2.1; }
        .pr-dialog-line { margin: 0.45rem 0; font-size: 1rem; line-height: 1.95; color: #f1f5f9; }
        .pr-speaker { display: inline-block; min-width: 5.5rem; font-weight: 700; color: #7ec4ce; margin-right: 0.4rem; }
        .pr-place { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #7ec4ce; margin-bottom: 0.35rem; }
        .pr-story-p { font-size: 1rem; line-height: 2; color: #f1f5f9; margin-bottom: 0.85rem; }
        .pr-solved { border-color: rgba(74, 222, 128, 0.55); }
        @media (max-width: 640px) {
            .pr-hero h1 { font-size: 1.4rem; }
            .pr-pin-label { display: none; }
        }
    `;
    viewContainer.appendChild(style);

    const hero = document.createElement('div');
    hero.className = 'pr-hero';
    hero.innerHTML = `<h1>${TXT.hero_title}</h1><p>${TXT.hero_desc}</p>${trBlock('txt.hero_desc')}`;
    viewContainer.appendChild(hero);

    const tabsDef = [
        { id: 'vrimmel', label: TXT.tab_vrimmel, icon: 'image' },
        { id: 'vaerksted', label: TXT.tab_vaerksted, icon: 'lightbulb' },
        { id: 'detektiv', label: TXT.tab_detektiv, icon: 'search' },
        { id: 'builder', label: TXT.tab_builder, icon: 'bricks' },
        { id: 'kontekst', label: TXT.tab_kontekst, icon: 'target' },
        { id: 'historier', label: TXT.tab_historier, icon: 'bookOpen' },
    ];
    const nav = document.createElement('div');
    nav.className = 'pr-tabs';
    tabsDef.forEach(t => {
        const b = document.createElement('button');
        b.className = 'pr-tab';
        b.id = `pr-tab-${t.id}`;
        b.innerHTML = `${icon(t.icon)} <span>${t.label}</span>`;
        b.onclick = () => switchTab(t.id);
        nav.appendChild(b);
    });
    viewContainer.appendChild(nav);

    const content = document.createElement('div');
    content.className = 'pr-content';
    viewContainer.appendChild(content);

    let currentTab = initial.tab;
    let vSub = initial.sub;

    function switchTab(tabId, push = true) {
        currentTab = tabId;
        if (push) history.pushState(null, '', `#/${lang}/pronomen/p/${tabId}`);
        nav.querySelectorAll('.pr-tab').forEach(b => b.classList.toggle('active', b.id === `pr-tab-${tabId}`));
        content.innerHTML = '';
        if (tabId === 'vrimmel') renderVrimmel(content);
        else if (tabId === 'vaerksted') renderVaerksted(content);
        else if (tabId === 'detektiv') renderDetektiv(content);
        else if (tabId === 'builder') renderBuilder(content);
        else if (tabId === 'kontekst') renderKontekst(content);
        else if (tabId === 'historier') renderHistorier(content);
    }

    // ==================================================================
    // FANE 1: Familiemiddagen (vrimlebillede)
    // ==================================================================
    let vFilter = 'alle';
    let vMarks = true;
    let vSelected = HOTSPOTS[0];

    function renderVrimmel(parent) {
        parent.innerHTML = '';
        const card = document.createElement('div');
        card.className = 'pr-card';

        const controls = document.createElement('div');
        controls.className = 'pr-stage-controls';
        const filters = document.createElement('div');
        filters.className = 'pr-filters';
        ['alle', 'subjekt', 'objekt', 'possessiv', 'refleksiv', 'oejenkontakt'].forEach(f => {
            const b = document.createElement('button');
            b.className = `pr-filter ${vFilter === f ? 'active' : ''}`;
            b.textContent = TXT['filter_' + f];
            b.onclick = () => { vFilter = f; renderVrimmel(parent); };
            filters.appendChild(b);
        });
        const marksBtn = document.createElement('button');
        marksBtn.className = 'pr-filter';
        marksBtn.textContent = vMarks ? TXT.hide_marks : TXT.show_marks;
        marksBtn.onclick = () => { vMarks = !vMarks; renderVrimmel(parent); };
        controls.appendChild(filters);
        controls.appendChild(marksBtn);
        card.appendChild(controls);

        const intro = document.createElement('p');
        intro.className = 'pr-instr';
        intro.innerHTML = `${TXT.vrimmel_intro}${trBlock('txt.vrimmel_intro')}`;
        card.appendChild(intro);

        const stage = document.createElement('div');
        stage.className = 'pr-stage';
        stage.innerHTML = img('assets/pronominer_familiemiddag_vrimmel.jpg', TXT.tab_vrimmel);
        const visible = HOTSPOTS.filter(h => vFilter === 'alle' || h.cat === vFilter);
        if (!visible.includes(vSelected)) vSelected = visible[0] || HOTSPOTS[0];

        visible.forEach((h, i) => {
            const pin = document.createElement('button');
            pin.className = `pr-pin ${vSelected.id === h.id ? 'active' : ''}`;
            pin.dataset.id = h.id;
            pin.style.left = `${h.x}%`;
            pin.style.top = `${h.y}%`;
            pin.innerHTML = `<span>${i + 1}</span>${vMarks ? `<span class="pr-pin-label">${h.label}</span>` : ''}`;
            pin.onclick = e => { e.stopPropagation(); showInspector(h, true); speak(plain(h.sentence)); };
            stage.appendChild(pin);
        });
        card.appendChild(stage);
        card.insertAdjacentHTML('beforeend', legendHTML());

        const inspector = document.createElement('div');
        inspector.className = 'pr-inspector';
        card.appendChild(inspector);
        parent.appendChild(card);

        function showInspector(h, scroll) {
            vSelected = h;
            stage.querySelectorAll('.pr-pin').forEach(p => p.classList.toggle('active', p.dataset.id === h.id));
            const idx = visible.findIndex(x => x.id === h.id);
            inspector.innerHTML = `
                <span class="pr-badge">${TXT['filter_' + h.cat]}</span>
                <h3>${h.label}${tr(`hs.${h.id}.label`) ? ` <span class="pr-trans" style="display:inline">(${tr(`hs.${h.id}.label`)})</span>` : ''}</h3>
                <p>${h.scene}</p>${trBlock(`hs.${h.id}.scene`)}
                <div class="pr-sentence-big">${mk(h.sentence)}</div>
                ${trBlock(`hs.${h.id}.sentence`)}
                <div class="pr-explain">${h.explain}${trBlock(`hs.${h.id}.explain`)}</div>
                <div class="pr-actions">
                    <button class="pr-btn ghost" id="pr-prev">← ${TXT.prev}</button>
                    <button class="pr-btn ghost" id="pr-listen">${icon('volume')} ${TXT.listen}</button>
                    <button class="pr-btn" id="pr-next">${TXT.next} →</button>
                </div>`;
            inspector.querySelector('#pr-listen').onclick = () => speak(plain(h.sentence));
            inspector.querySelector('#pr-prev').onclick = () => {
                const p = visible[(idx - 1 + visible.length) % visible.length];
                showInspector(p, true); speak(plain(p.sentence));
            };
            inspector.querySelector('#pr-next').onclick = () => {
                const n = visible[(idx + 1) % visible.length];
                showInspector(n, true); speak(plain(n.sentence));
            };
            if (scroll) inspector.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        showInspector(vSelected, false);
    }

    // ==================================================================
    // FANE 2: Aha-værkstedet
    // ==================================================================
    function renderVaerksted(parent) {
        parent.innerHTML = '';
        const subs = [TXT.sub_lys, TXT.sub_oejen, TXT.sub_ejer, TXT.sub_boom];
        const bar = document.createElement('div');
        bar.className = 'pr-subtabs';
        subs.forEach((label, i) => {
            const b = document.createElement('button');
            b.className = `pr-subtab ${vSub === i ? 'active' : ''}`;
            b.textContent = `${String.fromCharCode(97 + i)}) ${label}`;
            b.onclick = () => {
                vSub = i;
                history.pushState(null, '', `#/${lang}/pronomen/p/vaerksted/${i}`);
                renderVaerksted(parent);
            };
            bar.appendChild(b);
        });
        parent.appendChild(bar);
        const slot = document.createElement('div');
        parent.appendChild(slot);
        [renderLys, renderOejen, renderEjer, renderBoom][vSub](slot);
    }

    function ahaSvg(type, flag) {
        const font = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
        const wrap = (inner, label) => `<div class="pr-svg-box"><svg viewBox="0 0 460 116" width="100%" height="116" role="img" aria-label="${label}" style="display:block;width:100%;height:auto;font-family:${font};"><rect x="0.5" y="0.5" width="459" height="115" rx="11" fill="#0f151d" stroke="#263344" stroke-width="1"/>${inner}</svg></div>`;
        if (type === 'lys') {
            const aOn = flag === 'a';
            return wrap(`
                <circle cx="115" cy="58" r="24" fill="${aOn ? 'rgba(74,222,128,0.22)' : 'rgba(56,189,248,0.14)'}" stroke="${aOn ? '#4ade80' : '#38bdf8'}" stroke-width="${aOn ? '2.5' : '1.8'}"/>
                <text x="115" y="55" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="800">Anders</text>
                <text x="115" y="70" text-anchor="middle" fill="${aOn ? '#86efac' : '#7dd3fc'}" font-size="10" font-weight="700">${aOn ? 'S (han)' : 'O (ham)'}</text>
                <line x1="${aOn ? '146' : '314'}" y1="58" x2="${aOn ? '308' : '152'}" y2="58" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
                <polyline points="${aOn ? '299,50 311,58 299,66' : '161,50 149,58 161,66'}" fill="none" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="345" cy="58" r="24" fill="${!aOn ? 'rgba(74,222,128,0.22)' : 'rgba(56,189,248,0.14)'}" stroke="${!aOn ? '#4ade80' : '#38bdf8'}" stroke-width="${!aOn ? '2.5' : '1.8'}"/>
                <text x="345" y="55" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="800">Maria</text>
                <text x="345" y="70" text-anchor="middle" fill="${!aOn ? '#86efac' : '#7dd3fc'}" font-size="10" font-weight="700">${!aOn ? 'S (hun)' : 'O (hende)'}</text>
            `, 'Subjekt og objekt i lyskeglen');
        }
        if (type === 'oejen') {
            return wrap(`
                <circle cx="110" cy="58" r="20" fill="rgba(74,222,128,0.2)" stroke="#4ade80" stroke-width="2.2"/>
                <text x="110" y="62" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">jeg / vi</text>
                ${flag
                    ? `<line x1="136" y1="58" x2="218" y2="58" stroke="#4ade80" stroke-width="2.8"/>
                       <polyline points="210,51 220,58 210,65" fill="none" stroke="#4ade80" stroke-width="2.4"/>
                       <polyline points="144,51 134,58 144,65" fill="none" stroke="#4ade80" stroke-width="2.4"/>
                       <circle cx="246" cy="58" r="20" fill="rgba(74,222,128,0.24)" stroke="#4ade80" stroke-width="2.4"/>
                       <text x="246" y="62" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="800">du / I</text>
                       <circle cx="372" cy="58" r="16" fill="#151a21" stroke="#263344" stroke-width="1.5" opacity="0.35"/>`
                    : `<line x1="136" y1="58" x2="342" y2="58" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="5 4"/>
                       <polyline points="334,51 344,58 334,65" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
                       <circle cx="372" cy="58" r="22" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.4"/>
                       <text x="372" y="62" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="800">han/hun/de</text>`}
            `, 'Øjenkontakt eller omtale');
        }
        if (type === 'ejer') {
            return wrap(`
                <circle cx="110" cy="64" r="20" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2.4"/>
                <text x="110" y="68" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="800">S</text>
                <rect x="204" y="48" width="52" height="32" rx="8" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.2"/>
                <text x="230" y="68" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="800">${flag ? 'sin/sit' : 'hans'}</text>
                ${flag
                    ? `<path d="M 218 48 Q 165 14 122 44" fill="none" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round"/>
                       <polyline points="124,35 120,45 131,45" fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round"/>`
                    : `<path d="M 256 64 L 326 64" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
                       <polyline points="318,57 328,64 318,71" fill="none" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>
                       <circle cx="354" cy="64" r="19" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2.2"/>
                       <text x="354" y="68" text-anchor="middle" fill="#fde68a" font-size="10.5" font-weight="800">anden</text>`}
            `, 'Sin eller hans');
        }
        // boom (sig vs ham/hende)
        return wrap(`
            <circle cx="136" cy="64" r="22" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2.4"/>
            <text x="136" y="68" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="800">S</text>
            ${flag
                ? `<path d="M 156 50 C 218 16 218 106 158 76" fill="none" stroke="#c4b5fd" stroke-width="2.8" stroke-linecap="round"/>
                   <polyline points="166,73 156,76 162,84" fill="none" stroke="#c4b5fd" stroke-width="2.5" stroke-linecap="round"/>
                   <text x="234" y="66" fill="#c4b5fd" font-size="12" font-weight="800">sig (R)</text>`
                : `<line x1="164" y1="64" x2="314" y2="64" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
                   <polyline points="306,56 318,64 306,72" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
                   <circle cx="346" cy="64" r="22" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.2"/>
                   <text x="346" y="68" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">ham (O)</text>`}
        `, 'Refleksiv boomerang eller objekt');
    }

    // a) Lyskeglen
    function renderLys(slot) {
        const card = document.createElement('div');
        card.className = 'pr-card';
        card.innerHTML = `
            <h2>${TXT.lys_title}</h2>${trBlock('txt.lys_title')}
            <ul class="pr-rule-list">
                <li>${TXT.lys_rule_1}${trBlock('txt.lys_rule_1')}</li>
                <li>${TXT.lys_rule_2}${trBlock('txt.lys_rule_2')}</li>
                <li>${TXT.lys_rule_3}${trBlock('txt.lys_rule_3')}</li>
            </ul>
            <div class="pr-img-row">
                ${img('pronominer_spotlight.png', 'Subjekt, objekt og possessiv i lyskeglen')}
                ${img('pronominer_objekt.png', 'Han gav ham et glas vand')}
            </div>`;
        slot.appendChild(card);

        const tryCard = document.createElement('div');
        tryCard.className = 'pr-card';
        tryCard.innerHTML = `<h3>${TXT.lys_try}</h3>${trBlock('txt.lys_try')}`;
        let light = 'a';
        let sceneIdx = 0;
        const scenesPick = document.createElement('div');
        scenesPick.className = 'pr-example-pick';
        LYS_SCENES.forEach((s, i) => {
            const b = document.createElement('button');
            b.className = 'pr-filter';
            b.textContent = s.label;
            b.onclick = () => { sceneIdx = i; draw(); };
            scenesPick.appendChild(b);
        });
        const persons = document.createElement('div');
        persons.className = 'pr-persons';
        const pa = document.createElement('div');
        pa.className = 'pr-person';
        pa.innerHTML = `Anders<small>${TXT.legend_S}</small>`;
        const pb = document.createElement('div');
        pb.className = 'pr-person';
        pb.innerHTML = `Maria<small>${TXT.legend_O}</small>`;
        persons.appendChild(pa);
        persons.appendChild(pb);
        const out = document.createElement('div');
        function draw() {
            scenesPick.querySelectorAll('button').forEach((b, i) => b.classList.toggle('active', i === sceneIdx));
            pa.classList.toggle('light', light === 'a');
            pb.classList.toggle('light', light === 'b');
            pa.querySelector('small').textContent = light === 'a' ? TXT.legend_S : TXT.legend_O;
            pb.querySelector('small').textContent = light === 'b' ? TXT.legend_S : TXT.legend_O;
            const s = LYS_SCENES[sceneIdx];
            const key = light === 'a' ? 'a' : 'b';
            out.innerHTML = `${ahaSvg('lys', light)}<div class="pr-sentence-big">${mk(s[key])}</div>${trBlock(`lys.${s.id}.${key}`)}`;
        }
        pa.onclick = () => { light = 'a'; draw(); speak(plain(LYS_SCENES[sceneIdx].a)); };
        pb.onclick = () => { light = 'b'; draw(); speak(plain(LYS_SCENES[sceneIdx].b)); };
        tryCard.appendChild(scenesPick);
        tryCard.appendChild(persons);
        tryCard.appendChild(out);
        tryCard.insertAdjacentHTML('beforeend', legendHTML(['S', 'O']));
        slot.appendChild(tryCard);
        draw();

        const tableCard = document.createElement('div');
        tableCard.className = 'pr-card';
        tableCard.innerHTML = `<h3>${TXT.lys_table_title}</h3>${trBlock('txt.lys_table_title')}${tableHTML(
            [TXT.table_person, TXT.table_subj, TXT.table_obj],
            PRON_TABLE.map(r => [r.person,
                `<span class="pr-role pr-role-S" data-role="S">${r.subj}</span>`,
                `<span class="pr-role pr-role-O" data-role="O">${r.obj}</span>`])
        )}`;
        slot.appendChild(tableCard);
    }

    // b) Øjenkontakt
    function renderOejen(slot) {
        const card = document.createElement('div');
        card.className = 'pr-card';
        card.innerHTML = `
            <h2>${TXT.oejen_title}</h2>${trBlock('txt.oejen_title')}
            <div class="pr-question">${TXT.oejen_rule_question}</div>${trBlock('txt.oejen_rule_question')}
            <ul class="pr-rule-list">
                <li>${TXT.oejen_rule_yes}${trBlock('txt.oejen_rule_yes')}</li>
                <li>${TXT.oejen_rule_no}${trBlock('txt.oejen_rule_no')}</li>
            </ul>
            <div class="pr-img-row">${img('pronominer_guide.png', 'Jeg, du, han/hun, vi, I og de')}</div>`;
        slot.appendChild(card);

        const tryCard = document.createElement('div');
        tryCard.className = 'pr-card';
        tryCard.innerHTML = `<h3>${TXT.oejen_try}</h3>${trBlock('txt.oejen_try')}`;
        let near = true;
        const toggles = document.createElement('div');
        toggles.className = 'pr-toggle-row';
        const bNear = document.createElement('button');
        bNear.textContent = TXT.oejen_near;
        const bFar = document.createElement('button');
        bFar.textContent = TXT.oejen_far;
        toggles.appendChild(bNear);
        toggles.appendChild(bFar);
        const out = document.createElement('div');
        function draw() {
            bNear.className = `pr-subtab ${near ? 'active' : ''}`;
            bFar.className = `pr-subtab ${!near ? 'active' : ''}`;
            out.innerHTML = ahaSvg('oejen', near) + OEJEN_SCENES.map(s => {
                const key = near ? 'near' : 'far';
                return `<div class="pr-sentence-big">${mk(s[key])}</div>${trBlock(`oejen.${s.id}.${key}`)}`;
            }).join('');
        }
        bNear.onclick = () => { near = true; draw(); };
        bFar.onclick = () => { near = false; draw(); };
        tryCard.appendChild(toggles);
        tryCard.appendChild(out);
        slot.appendChild(tryCard);
        draw();
    }

    // c) Ejer-nøglen
    function renderEjer(slot) {
        const card = document.createElement('div');
        card.className = 'pr-card';
        card.innerHTML = `
            <h2>${TXT.ejer_title}</h2>${trBlock('txt.ejer_title')}
            <h3>${TXT.ejer_step1}</h3>${trBlock('txt.ejer_step1')}
            <p>${TXT.ejer_step1_text}</p>${trBlock('txt.ejer_step1_text')}
            ${tableHTML([TXT.ejer_col_owner, TXT.ejer_col_word], OWNER_TABLE.map(r => [r.owner, r.word]))}
            <h3 style="margin-top:1.2rem">${TXT.ejer_step2}</h3>${trBlock('txt.ejer_step2')}
            <p>${TXT.ejer_step2_text}</p>${trBlock('txt.ejer_step2_text')}
            ${tableHTML(['', TXT.ejer_en, TXT.ejer_et, TXT.ejer_flere], [
                ['jeg', 'min bil', 'mit hus', 'mine børn'],
                ['du', 'din bil', 'dit hus', 'dine børn'],
                ['han / hun', 'sin bil', 'sit hus', 'sine børn'],
            ])}
            <div class="pr-img-row">
                ${img('pronominer_possessiv.png', 'Hendes hund, vores træ')}
                ${img('ejefald_guide_voksne.jpg', 'Min, hendes og vores')}
            </div>`;
        slot.appendChild(card);

        const step3 = document.createElement('div');
        step3.className = 'pr-card';
        step3.innerHTML = `
            <h3>${TXT.ejer_step3}</h3>${trBlock('txt.ejer_step3')}
            <p>${TXT.ejer_step3_text}</p>${trBlock('txt.ejer_step3_text')}
            <p><strong>${TXT.ejer_never_sin}</strong></p>${trBlock('txt.ejer_never_sin')}
            <div class="pr-img-row">${img('assets/pronominer_sin_hans.jpg', 'Peter vasker sin bil / Peter vasker hans bil')}</div>
            <h3>${TXT.ejer_try}</h3>${trBlock('txt.ejer_try')}`;
        let self = true;
        let idx = 0;
        const pick = document.createElement('div');
        pick.className = 'pr-example-pick';
        const toggles = document.createElement('div');
        toggles.className = 'pr-toggle-row';
        const bSelf = document.createElement('button');
        const bOther = document.createElement('button');
        toggles.appendChild(bSelf);
        toggles.appendChild(bOther);
        const out = document.createElement('div');
        EJER_SCENES.forEach((s, i) => {
            const b = document.createElement('button');
            b.className = 'pr-filter';
            b.textContent = i + 1;
            b.onclick = () => { idx = i; draw(); };
            pick.appendChild(b);
        });
        function draw() {
            const s = EJER_SCENES[idx];
            pick.querySelectorAll('button').forEach((b, i) => b.classList.toggle('active', i === idx));
            bSelf.className = `pr-subtab ${self ? 'active' : ''}`;
            bOther.className = `pr-subtab ${!self ? 'active' : ''}`;
            bSelf.textContent = s.selfLabel;
            bOther.textContent = s.otherLabel;
            const key = self ? 'self' : 'other';
            out.innerHTML = `${ahaSvg('ejer', self)}<div class="pr-sentence-big">${mk(s[key])}</div>
                ${trBlock(`ejer.${s.id}.${key}`)}
                ${trBlock(`ejer.${s.id}.${key}Label`)}`;
        }
        bSelf.onclick = () => { self = true; draw(); speak(plain(EJER_SCENES[idx].self)); };
        bOther.onclick = () => { self = false; draw(); speak(plain(EJER_SCENES[idx].other)); };
        step3.appendChild(pick);
        step3.appendChild(toggles);
        step3.appendChild(out);
        step3.insertAdjacentHTML('beforeend', legendHTML(['P']));
        slot.appendChild(step3);
        draw();
    }

    // d) Boomerangen
    function renderBoom(slot) {
        const card = document.createElement('div');
        card.className = 'pr-card';
        card.innerHTML = `
            <h2>${TXT.boom_title}</h2>${trBlock('txt.boom_title')}
            <ul class="pr-rule-list">
                <li>${TXT.boom_rule_1}${trBlock('txt.boom_rule_1')}</li>
                <li>${TXT.boom_rule_2}${trBlock('txt.boom_rule_2')}</li>
                <li>${TXT.boom_rule_3}${trBlock('txt.boom_rule_3')}</li>
            </ul>
            <div class="pr-img-row">
                ${img('assets/pronominer_sig_ham.jpg', 'Peter barberer sig / Peter barberer ham')}
                ${img('refleksiv_guide.jpg', 'Jeg skynder mig til toget')}
            </div>
            ${tableHTML([TXT.table_person, TXT.table_obj, TXT.table_refl],
                PRON_TABLE.map(r => [r.person, r.obj, `<span class="pr-role pr-role-R" data-role="R">${r.refl}</span>`]))}
            <p style="margin-top:1rem"><strong>${TXT.boom_fixed}</strong> ${TXT.boom_fixed_list}</p>${trBlock('txt.boom_fixed')}${trBlock('txt.boom_fixed_list')}`;
        slot.appendChild(card);

        const tryCard = document.createElement('div');
        tryCard.className = 'pr-card';
        tryCard.innerHTML = `<h3>${TXT.boom_try}</h3>${trBlock('txt.boom_try')}`;
        let self = true;
        const toggles = document.createElement('div');
        toggles.className = 'pr-toggle-row';
        const bSelf = document.createElement('button');
        bSelf.textContent = TXT.boom_self;
        const bOther = document.createElement('button');
        bOther.textContent = TXT.boom_other;
        toggles.appendChild(bSelf);
        toggles.appendChild(bOther);
        const out = document.createElement('div');
        function draw() {
            bSelf.className = `pr-subtab ${self ? 'active' : ''}`;
            bOther.className = `pr-subtab ${!self ? 'active' : ''}`;
            const key = self ? 'self' : 'other';
            out.innerHTML = ahaSvg('boom', self) + BOOM_SCENES.map(s =>
                `<div class="pr-sentence-big">${mk(s[key])}</div>${trBlock(`boom.${s.id}.${key}`)}`).join('');
        }
        bSelf.onclick = () => { self = true; draw(); };
        bOther.onclick = () => { self = false; draw(); };
        tryCard.appendChild(toggles);
        tryCard.appendChild(out);
        tryCard.insertAdjacentHTML('beforeend', legendHTML(['R', 'O']));
        slot.appendChild(tryCard);
        draw();
    }

    // ==================================================================
    // FANE 3: Detektiven
    // ==================================================================
    let detIdx = 0;
    let detScore = 0;

    function renderDetektiv(parent) {
        parent.innerHTML = '';
        const card = document.createElement('div');
        card.className = 'pr-card';
        parent.appendChild(card);

        if (detIdx >= DETEKTIV.length) {
            card.innerHTML = `<h2>${TXT.det_done}</h2>
                <p class="pr-sentence-big">${detScore} / ${DETEKTIV.length} ${TXT.det_score}</p>
                <div class="pr-actions"><button class="pr-btn" id="pr-det-restart">${icon('refresh')} ${TXT.det_restart}</button></div>`;
            card.querySelector('#pr-det-restart').onclick = () => { detIdx = 0; detScore = 0; renderDetektiv(parent); };
            return;
        }

        const d = DETEKTIV[detIdx];
        card.innerHTML = `
            <div class="pr-progress">${TXT.det_riddle} ${detIdx + 1} / ${DETEKTIV.length}</div>
            <p class="pr-instr">${TXT.det_intro}${trBlock('txt.det_intro')}</p>
            <p style="color:#fff;font-weight:700;font-size:1.1rem">${d.situation}</p>${trBlock(`det.${d.id}.situation`)}
            <div class="pr-sentence-big" id="pr-det-sentence"></div>
            <div id="pr-det-fb"></div>
            <div class="pr-actions" id="pr-det-actions"></div>`;
        const sentenceEl = card.querySelector('#pr-det-sentence');
        const fb = card.querySelector('#pr-det-fb');
        const actions = card.querySelector('#pr-det-actions');
        let mistakes = 0;
        const { frag } = buildBlanks(d.text, (b) => {
            if (b.state === 'ok') {
                if (mistakes === 0) detScore++;
                fb.innerHTML = `<div class="pr-feedback good">${TXT.det_correct}${trBlock(`det.${d.id}.text`)}</div>`;
                b.sel.disabled = true;
                speak(plain(d.text));
                actions.innerHTML = `<button class="pr-btn" id="pr-det-next">${TXT.det_next} →</button>`;
                actions.querySelector('#pr-det-next').onclick = () => { detIdx++; renderDetektiv(parent); };
            } else if (b.state === 'bad') {
                mistakes++;
                fb.innerHTML = `<div class="pr-feedback wrong">${hintHTML(b.rule)}</div>`;
            } else {
                fb.innerHTML = '';
            }
        });
        sentenceEl.appendChild(frag);
    }

    // ==================================================================
    // FANE 4: Sætningsbyggeren
    // ==================================================================
    let bldIdx = 0;

    function renderBuilder(parent) {
        parent.innerHTML = '';
        const card = document.createElement('div');
        card.className = 'pr-card';
        parent.appendChild(card);

        if (bldIdx >= BUILDER_SCENES.length) {
            card.innerHTML = `<h2>${TXT.builder_done}</h2>${trBlock('txt.builder_done')}
                <div class="pr-actions"><button class="pr-btn" id="pr-bld-restart">${icon('refresh')} ${TXT.builder_restart}</button></div>`;
            card.querySelector('#pr-bld-restart').onclick = () => { bldIdx = 0; renderBuilder(parent); };
            return;
        }

        const s = BUILDER_SCENES[bldIdx];
        const fa = BUILDER_FORMS[s.a.t];
        const fb2 = BUILDER_FORMS[s.b.t];
        const options = shuffle(Array.from(new Set([fa.s, fa.o, fb2.s, fb2.o])));

        card.innerHTML = `
            <div class="pr-progress">${bldIdx + 1} / ${BUILDER_SCENES.length}</div>
            <p class="pr-instr">${TXT.builder_intro}${trBlock('txt.builder_intro')}</p>
            <div class="pr-context-line">${mk(`[[S:${s.a.name}]]`)} ${s.verb} ${mk(`[[O:${s.b.name}]]`)} ${s.rest}.</div>
            <div class="pr-build-line" id="pr-bld-line"></div>
            <div id="pr-bld-fb"></div>
            <div class="pr-actions" id="pr-bld-actions"></div>`;

        function makeSelect(label) {
            const sel = document.createElement('select');
            sel.className = 'pr-select';
            sel.setAttribute('aria-label', label);
            const d = document.createElement('option');
            d.value = '';
            d.textContent = `${label}...`;
            sel.appendChild(d);
            options.forEach(o => {
                const op = document.createElement('option');
                op.value = o;
                op.textContent = o;
                sel.appendChild(op);
            });
            return sel;
        }
        const selS = makeSelect(TXT.builder_slot_subject);
        const selO = makeSelect(TXT.builder_slot_object);
        const line = card.querySelector('#pr-bld-line');
        line.appendChild(selS);
        line.appendChild(document.createTextNode(` ${s.verb} `));
        line.appendChild(selO);
        line.appendChild(document.createTextNode(` ${s.rest}.`));

        const fbEl = card.querySelector('#pr-bld-fb');
        const actions = card.querySelector('#pr-bld-actions');
        const checkBtn = document.createElement('button');
        checkBtn.className = 'pr-btn';
        checkBtn.textContent = TXT.builder_check;
        actions.appendChild(checkBtn);

        checkBtn.onclick = () => {
            if (!selS.value || !selO.value) return;
            const okS = selS.value === fa.s;
            const okO = selO.value === fb2.o;
            selS.classList.toggle('ok', okS); selS.classList.toggle('bad', !okS);
            selO.classList.toggle('ok', okO); selO.classList.toggle('bad', !okO);
            if (okS && okO) {
                selS.disabled = true; selO.disabled = true;
                const full = `${cap(fa.s)} ${s.verb} ${fb2.o} ${s.rest}.`;
                speak(full);
                fbEl.innerHTML = `<div class="pr-feedback good">${TXT.builder_correct}</div>`;
                actions.innerHTML = `
                    <button class="pr-btn ghost" id="pr-bld-swap">${icon('compare')} ${TXT.builder_light_move}</button>
                    <button class="pr-btn" id="pr-bld-next">${TXT.builder_next} →</button>`;
                actions.querySelector('#pr-bld-swap').onclick = () => {
                    const sw = `[[S:${cap(fb2.s)}]] ${s.verb} [[O:${fa.o}]] ${s.rest}.`;
                    fbEl.innerHTML = `<div class="pr-feedback good">${TXT.builder_swapped}${trBlock('txt.builder_swapped')}
                        <div class="pr-sentence-big">${mk(sw)}</div></div>`;
                    speak(plain(sw));
                };
                actions.querySelector('#pr-bld-next').onclick = () => { bldIdx++; renderBuilder(parent); };
            } else {
                fbEl.innerHTML = `<div class="pr-feedback wrong">${TXT.builder_wrong}${trBlock('txt.builder_wrong')}</div>`;
            }
        };
    }

    // ==================================================================
    // FANE 5: Kontekst-testen
    // ==================================================================
    function renderKontekst(parent) {
        parent.innerHTML = '';
        const head = document.createElement('div');
        head.className = 'pr-card';
        head.innerHTML = `<p class="pr-instr" style="margin:0">${TXT.ctx_intro}${trBlock('txt.ctx_intro')}</p>
            <div class="pr-progress" id="pr-ctx-score" style="margin:0.6rem 0 0"></div>`;
        parent.appendChild(head);
        const scoreEl = head.querySelector('#pr-ctx-score');
        let solved = 0;
        function updateScore() { scoreEl.textContent = `${solved} / ${KONTEKST.length}`; }
        updateScore();

        KONTEKST.forEach(k => {
            const card = document.createElement('div');
            card.className = 'pr-card';
            card.innerHTML = `<div class="pr-place">${k.place}</div>${trBlock(`ctx.${k.id}.place`)}`;
            const allBlanks = [];
            const fbEl = document.createElement('div');
            let done = false;
            k.lines.forEach((l, i) => {
                const row = document.createElement('div');
                row.className = 'pr-dialog-line';
                const sp = document.createElement('span');
                sp.className = 'pr-speaker';
                sp.textContent = l.sp + ':';
                row.appendChild(sp);
                const { frag, blanks } = buildBlanks(l.text, (b) => {
                    if (b.state === 'bad') {
                        fbEl.innerHTML = `<div class="pr-feedback wrong">${hintHTML(b.rule)}</div>`;
                    } else {
                        fbEl.innerHTML = '';
                    }
                    if (!done && allBlanks.every(x => x.state === 'ok')) {
                        done = true;
                        solved++;
                        updateScore();
                        card.classList.add('pr-solved');
                        const lines = k.lines.map((ll, j) => trBlock(`ctx.${k.id}.l${j}`)).join('');
                        fbEl.innerHTML = `<div class="pr-feedback good">${TXT.det_correct}${lines}</div>`;
                    }
                });
                allBlanks.push(...blanks);
                row.appendChild(frag);
                card.appendChild(row);
            });
            card.appendChild(fbEl);
            parent.appendChild(card);
        });
    }

    // ==================================================================
    // FANE 6: Historierne
    // ==================================================================
    let storyId = 'A';

    function renderHistorier(parent) {
        parent.innerHTML = '';
        const picker = document.createElement('div');
        picker.className = 'pr-subtabs';
        HISTORIER.forEach(s => {
            const b = document.createElement('button');
            b.className = `pr-subtab ${storyId === s.id ? 'active' : ''}`;
            b.textContent = `${TXT['story_level_' + s.id]}: ${s.title}`;
            b.onclick = () => { storyId = s.id; renderHistorier(parent); };
            picker.appendChild(b);
        });
        parent.appendChild(picker);

        const story = HISTORIER.find(s => s.id === storyId);
        const card = document.createElement('div');
        card.className = 'pr-card';
        card.innerHTML = `<h2>${story.title}</h2>${trBlock(`story.${story.id}.title`)}
            <p class="pr-instr">${TXT.story_intro}${trBlock('txt.story_intro')}</p>`;
        const all = [];
        const transSlots = [];
        story.paragraphs.forEach((p, i) => {
            const para = document.createElement('div');
            para.className = 'pr-story-p';
            const { frag, blanks } = buildBlanks(p);
            all.push(...blanks);
            para.appendChild(frag);
            card.appendChild(para);
            const slot = document.createElement('div');
            transSlots.push({ slot, key: `story.${story.id}.p${i}` });
            card.appendChild(slot);
        });
        const result = document.createElement('div');
        const actions = document.createElement('div');
        actions.className = 'pr-actions';
        const check = document.createElement('button');
        check.className = 'pr-btn';
        check.textContent = TXT.story_check;
        const retry = document.createElement('button');
        retry.className = 'pr-btn ghost';
        retry.innerHTML = `${icon('refresh')} ${TXT.story_retry}`;
        retry.onclick = () => renderHistorier(parent);
        actions.appendChild(check);
        actions.appendChild(retry);
        card.appendChild(actions);
        card.appendChild(result);
        parent.appendChild(card);

        check.onclick = () => {
            let ok = 0;
            const wrongRules = new Set();
            all.forEach(b => {
                const good = b.sel.value === b.ans;
                b.state = good ? 'ok' : 'bad';
                b.sel.classList.toggle('ok', good);
                b.sel.classList.toggle('bad', !good);
                if (good) ok++; else wrongRules.add(b.rule);
            });
            const hints = Array.from(wrongRules).map(r => `<li>${hintHTML(r)}</li>`).join('');
            result.innerHTML = `<div class="pr-feedback ${wrongRules.size ? 'wrong' : 'good'}">
                <strong>${ok} / ${all.length} ${TXT.story_result}</strong>
                ${hints ? `<ul class="pr-rule-list" style="margin-top:0.6rem">${hints}</ul>` : ''}</div>`;
            transSlots.forEach(t => { t.slot.innerHTML = trBlock(t.key); });
        };
    }

    // ------------------------------------------------------------------
    container.appendChild(viewContainer);
    switchTab(initial.tab, false);
}
