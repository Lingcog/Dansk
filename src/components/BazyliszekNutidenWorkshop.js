/**
 * BazyliszekNutidenWorkshop.js
 *
 * Underflade efter Del 3 i "Bazyliszek": "Fra eventyr til nutiden"
 * - 9 polske hverdags-personer (3 fra Del 1, 3 fra Del 2, 3 fra Del 3)
 * - 4 stilladserede værkstedstrin pr. person (Skift kulissen, Byg sætningen, 5 Mini-dialoger, Din egen sætning)
 * - Nordisk minimalisme, petrol (#2b6e78) accent, 0 Unicode-emojis, 0 lyd/TTS
 */

import {
    BAZYLISZEK_NUTIDEN_BACKPACK,
    BAZYLISZEK_NUTIDEN_TRACKS
} from '../data/bazyliszek_nutiden_data.js';

const PROGRESS_STORAGE_KEY = 'bz_nutiden_progress_v1';
const SUPPORT_STORAGE_KEY = 'bz_nutiden_support_v1';

const GROUP_LABEL_FALLBACKS = {
    verber: 'Verber',
    adjektiver: 'Adjektiver',
    adverbier: 'Adverbier',
    sammenhaeng: 'Sammenhængsord'
};

const ICONS = {
    home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>`,
    work: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
    train: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16"/><path d="M8 18l-2 3"/><path d="M16 18l2 3"/><circle cx="8.5" cy="14.5" r="1"/><circle cx="15.5" cy="14.5" r="1"/></svg>`,
    bag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="4.2" y1="4.2" x2="6.3" y2="6.3"/><line x1="17.7" y1="17.7" x2="19.8" y2="19.8"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>`,
    book: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    shield: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    compass: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    mirror: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="10" rx="6" ry="8"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>`,
    coffee: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
    heart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    wrench: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    backpack: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M8 14h8"/></svg>`,
    check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    back: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    swap: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`
};

function loadProgress() {
    try {
        return JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || '{}');
    } catch {
        return {};
    }
}

function saveProgress(data) {
    try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(data));
    } catch {
        // Ignore storage errors
    }
}

function fmtMd(str) {
    return (str || '')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

function deterministicShuffle(options, correctIdx, seed) {
    return options
        .map((text, idx) => ({
            text,
            isCorrect: idx === correctIdx,
            key: hashString(`${seed}:${idx}:${text}`)
        }))
        .sort((a, b) => a.key - b.key);
}

function getTrackSourceDel(track) {
    return track.sourceDel || track.del || track.fromDel || 1;
}

function getTrackIcon(track) {
    if (track.icon && String(track.icon).trim().startsWith('<svg')) return track.icon;
    return ICONS[track.iconKey] || ICONS.home;
}

function normalizePersonalChips(rawChips, rawDaMap) {
    const items = [];
    const daMap = {};
    const daMapLower = {};
    const sourceMap = (rawDaMap && typeof rawDaMap === 'object' && !Array.isArray(rawDaMap)) ? rawDaMap : {};

    (Array.isArray(rawChips) ? rawChips : []).forEach((item, idx) => {
        if (item && typeof item === 'object') {
            const pl = String(item.pl ?? item.text ?? '').trim();
            const da = String(item.da ?? sourceMap[pl] ?? '').trim();
            if (pl) {
                items.push({ pl, da });
                if (da) {
                    daMap[pl] = da;
                    daMapLower[pl.toLowerCase()] = da;
                }
            }
        } else {
            const pl = String(item ?? '').trim();
            const da = Array.isArray(rawDaMap)
                ? String(rawDaMap[idx] ?? '').trim()
                : String(sourceMap[pl] ?? '').trim();
            if (pl) {
                items.push({ pl, da });
                if (da) {
                    daMap[pl] = da;
                    daMapLower[pl.toLowerCase()] = da;
                }
            }
        }
    });

    Object.entries(sourceMap).forEach(([k, v]) => {
        if (k && v) {
            daMap[k] = String(v);
            daMapLower[k.trim().toLowerCase()] = String(v);
        }
    });

    return {
        items,
        lookupDa(val) {
            const trimmed = String(val || '').trim();
            return daMap[trimmed] || daMapLower[trimmed.toLowerCase()] || '';
        }
    };
}

function injectBazyliszekNutidenStyles() {
    if (document.getElementById('bz-nutiden-styles')) return;
    const style = document.createElement('style');
    style.id = 'bz-nutiden-styles';
    style.textContent = `
        .bz-nt-wrap {
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
            color: #e2e8f0;
        }
        .bz-nt-hero {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.35rem 1.5rem;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 1rem;
            flex-wrap: wrap;
        }
        .bz-nt-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            font-size: 0.76rem;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: #7ec4ce;
            background: rgba(43, 110, 120, 0.22);
            border: 1px solid rgba(126, 196, 206, 0.35);
            padding: 0.25rem 0.65rem;
            border-radius: 999px;
            margin-bottom: 0.55rem;
        }
        .bz-nt-title {
            margin: 0 0 0.35rem 0;
            font-size: 1.45rem;
            font-weight: 700;
            color: #f1f5f9;
        }
        .bz-nt-sub {
            margin: 0;
            font-size: 0.94rem;
            color: #94a3b8;
            max-width: 660px;
            line-height: 1.5;
        }
        .bz-nt-support-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #cbd5e1;
            padding: 0.45rem 0.85rem;
            border-radius: 999px;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.18s ease;
        }
        .bz-nt-support-btn.active {
            border-color: #3d8b96;
            background: rgba(43, 110, 120, 0.24);
            color: #f1f5f9;
        }
        .bz-nt-tag {
            font-size: 0.7rem;
            font-weight: 800;
            padding: 0.12rem 0.4rem;
            border-radius: 5px;
            background: rgba(126, 196, 206, 0.2);
            color: #7ec4ce;
        }

        /* Ord-rygsæk */
        .bz-nt-backpack {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1rem 1.25rem;
        }
        .bz-nt-backpack-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
            flex-wrap: wrap;
            margin-bottom: 0.8rem;
        }
        .bz-nt-backpack-title {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.92rem;
            font-weight: 700;
            color: #e2e8f0;
        }
        .bz-nt-backpack-count {
            font-size: 0.8rem;
            color: #7ec4ce;
            font-weight: 600;
        }
        .bz-nt-backpack-groups {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 0.75rem;
        }
        .bz-nt-bp-group {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.1);
            border-radius: 10px;
            padding: 0.65rem 0.8rem;
        }
        .bz-nt-bp-label {
            font-size: 0.72rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            font-weight: 700;
            margin-bottom: 0.45rem;
        }
        .bz-nt-bp-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 0.35rem;
        }
        .bz-nt-bp-chip {
            font-size: 0.78rem;
            padding: 0.2rem 0.5rem;
            border-radius: 6px;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.12);
            color: #94a3b8;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
        }
        .bz-nt-bp-chip.is-mastered {
            background: rgba(43, 110, 120, 0.28);
            border-color: #4c9ba6;
            color: #f1f5f9;
        }
        .bz-nt-bp-chip-da {
            font-size: 0.71rem;
            color: #7ec4ce;
            opacity: 0.88;
        }

        /* Del filter bar & card badges */
        .bz-nt-filter-bar {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            align-items: center;
        }
        .bz-nt-filter-pill {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #94a3b8;
            padding: 0.4rem 0.85rem;
            border-radius: 999px;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.16s ease;
        }
        .bz-nt-filter-pill:hover {
            border-color: #7ec4ce;
            color: #f1f5f9;
        }
        .bz-nt-filter-pill.active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #f8fafc;
        }
        .bz-nt-del-badge {
            font-size: 0.7rem;
            font-weight: 700;
            padding: 0.15rem 0.5rem;
            border-radius: 999px;
            background: rgba(126, 196, 206, 0.14);
            border: 1px solid rgba(126, 196, 206, 0.3);
            color: #7ec4ce;
            letter-spacing: 0.02em;
        }
        .bz-nt-card-thumb {
            border-radius: 9px;
            overflow: hidden;
            border: 1px solid rgba(203, 213, 225, 0.12);
            aspect-ratio: 16 / 9;
            margin-top: 0.1rem;
            background: #101419;
        }
        .bz-nt-card-thumb img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

        /* 9-card grid */
        .bz-nt-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(265px, 1fr));
            gap: 1rem;
        }
        .bz-nt-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.2rem;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            cursor: pointer;
            transition: border-color 0.18s ease, transform 0.18s ease;
            text-align: left;
        }
        .bz-nt-card:hover {
            border-color: #4c9ba6;
            transform: translateY(-2px);
        }
        .bz-nt-card.is-complete {
            border-color: rgba(126, 196, 206, 0.45);
        }
        .bz-nt-card-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.5rem;
        }
        .bz-nt-card-icon {
            width: 36px;
            height: 36px;
            border-radius: 10px;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.14);
            color: #7ec4ce;
            display: inline-flex;
            align-items: center;
            justify-content: center;
        }
        .bz-nt-card-progress {
            font-size: 0.76rem;
            font-weight: 700;
            padding: 0.2rem 0.55rem;
            border-radius: 999px;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.13);
        }
        .bz-nt-card-progress.is-done {
            background: rgba(43, 110, 120, 0.28);
            border-color: #4c9ba6;
            color: #7ec4ce;
        }
        .bz-nt-card-person {
            font-size: 0.78rem;
            font-weight: 700;
            color: #7ec4ce;
            letter-spacing: 0.03em;
            text-transform: uppercase;
        }
        .bz-nt-card-title {
            font-size: 1.08rem;
            font-weight: 700;
            color: #f1f5f9;
            margin: 0.1rem 0 0 0;
        }
        .bz-nt-card-sub {
            font-size: 0.84rem;
            color: #94a3b8;
        }
        .bz-nt-card-words {
            display: flex;
            flex-wrap: wrap;
            gap: 0.3rem;
            margin-top: 0.15rem;
        }
        .bz-nt-word-pill {
            font-size: 0.74rem;
            padding: 0.16rem 0.45rem;
            border-radius: 5px;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.11);
            color: #cbd5e1;
        }
        .bz-nt-card-cta {
            margin-top: auto;
            padding-top: 0.55rem;
            border-top: 1px solid rgba(203, 213, 225, 0.09);
            font-size: 0.84rem;
            font-weight: 600;
            color: #7ec4ce;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        /* Track detail view */
        .bz-nt-track-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
            flex-wrap: wrap;
        }
        .bz-nt-back-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #e2e8f0;
            padding: 0.45rem 0.9rem;
            border-radius: 9px;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
        }
        .bz-nt-back-btn:hover { border-color: #7ec4ce; }
        .bz-nt-intro-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-left: 3px solid #2b6e78;
            border-radius: 12px;
            padding: 1.15rem 1.35rem;
        }
        .bz-nt-intro-card.has-img {
            display: grid;
            grid-template-columns: minmax(0, 1.15fr) minmax(240px, 0.85fr);
            gap: 1.15rem;
            align-items: center;
        }
        @media (max-width: 720px) {
            .bz-nt-intro-card.has-img {
                grid-template-columns: 1fr;
            }
        }
        .bz-nt-intro-img-wrap {
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid rgba(203, 213, 225, 0.16);
            background: #101419;
            aspect-ratio: 16 / 9;
        }
        .bz-nt-intro-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        .bz-nt-intro-pl {
            font-size: 1.05rem;
            line-height: 1.65;
            color: #f1f5f9;
            margin: 0 0 0.5rem 0;
        }
        .bz-nt-intro-da {
            font-size: 0.86rem;
            color: #94a3b8;
            margin: 0;
            line-height: 1.5;
        }
        .bz-nt-step-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
        }
        .bz-nt-step-tab {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.15);
            color: #94a3b8;
            padding: 0.5rem 0.9rem;
            border-radius: 9px;
            font-size: 0.84rem;
            font-weight: 600;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
        }
        .bz-nt-step-tab.active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }
        .bz-nt-step-tab.is-done:not(.active) {
            border-color: #3d8b96;
            color: #7ec4ce;
        }
        .bz-nt-stage {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.3rem 1.4rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        .bz-nt-mirror-box {
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
        }
        .bz-nt-mirror-row {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 10px;
            padding: 0.85rem 1rem;
        }
        .bz-nt-mirror-row.is-everyday {
            border-color: rgba(126, 196, 206, 0.4);
            background: rgba(43, 110, 120, 0.12);
        }
        .bz-nt-mirror-lbl {
            font-size: 0.72rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            font-weight: 700;
            color: #94a3b8;
            margin-bottom: 0.3rem;
        }
        .bz-nt-mirror-row.is-everyday .bz-nt-mirror-lbl { color: #7ec4ce; }
        .bz-nt-mirror-txt {
            font-size: 1.02rem;
            color: #f1f5f9;
            line-height: 1.5;
        }
        .bz-nt-prompt {
            font-size: 0.94rem;
            color: #cbd5e1;
            line-height: 1.5;
            margin: 0;
        }
        .bz-nt-opts {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
            gap: 0.6rem;
        }
        .bz-nt-opt-btn {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #f1f5f9;
            padding: 0.75rem 1rem;
            border-radius: 10px;
            font-size: 0.94rem;
            font-weight: 600;
            cursor: pointer;
            text-align: left;
            transition: all 0.16s ease;
        }
        .bz-nt-opt-btn:hover:not(:disabled) {
            border-color: #7ec4ce;
            background: #202937;
        }
        .bz-nt-opt-btn.is-correct {
            border-color: #4ade80;
            background: rgba(34, 197, 94, 0.16);
            color: #dcfce7;
        }
        .bz-nt-opt-btn.is-wrong {
            border-color: #f87171;
            background: rgba(239, 68, 68, 0.15);
            color: #fecaca;
        }
        .bz-nt-feedback {
            border-radius: 10px;
            padding: 0.85rem 1rem;
            font-size: 0.92rem;
            line-height: 1.55;
        }
        .bz-nt-feedback.ok {
            background: rgba(34, 197, 94, 0.12);
            border: 1px solid rgba(74, 222, 128, 0.35);
            color: #dcfce7;
        }
        .bz-nt-feedback.err {
            background: rgba(239, 68, 68, 0.12);
            border: 1px solid rgba(248, 113, 113, 0.35);
            color: #fecaca;
        }
        .bz-nt-feedback-da {
            margin-top: 0.45rem;
            padding-top: 0.45rem;
            border-top: 1px solid rgba(255, 255, 255, 0.12);
            color: #e2e8f0;
            font-size: 0.88rem;
        }

        /* Builder with role slots */
        .bz-nt-builder-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
            flex-wrap: wrap;
        }
        .bz-nt-meaning-btn {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #94a3b8;
            padding: 0.32rem 0.72rem;
            border-radius: 999px;
            font-size: 0.78rem;
            font-weight: 600;
            cursor: pointer;
        }
        .bz-nt-meaning-btn:hover {
            border-color: #7ec4ce;
            color: #f1f5f9;
        }
        .bz-nt-meaning-box {
            background: rgba(43, 110, 120, 0.14);
            border: 1px solid rgba(126, 196, 206, 0.32);
            border-radius: 9px;
            padding: 0.6rem 0.85rem;
            font-size: 0.88rem;
            color: #e2e8f0;
        }
        .bz-nt-slots-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 0.55rem;
        }
        .bz-nt-slot {
            min-height: 66px;
            background: #101419;
            border: 1.5px dashed rgba(203, 213, 225, 0.22);
            border-radius: 10px;
            padding: 0.45rem 0.6rem;
            display: flex;
            flex-direction: column;
            gap: 0.35rem;
            transition: border-color 0.16s ease, background 0.16s ease;
        }
        .bz-nt-slot[data-role="sub"] { border-color: rgba(74, 222, 128, 0.42); }
        .bz-nt-slot[data-role="vrb"] { border-color: rgba(248, 113, 113, 0.45); }
        .bz-nt-slot[data-role="adv"] { border-color: rgba(56, 189, 248, 0.45); }
        .bz-nt-slot[data-role="konj"] { border-color: rgba(192, 132, 252, 0.45); }
        .bz-nt-slot.is-slot-ok {
            border-style: solid;
            border-color: #4ade80 !important;
            background: rgba(34, 197, 94, 0.12);
        }
        .bz-nt-slot.is-slot-err {
            border-style: solid;
            border-color: #f87171 !important;
            background: rgba(239, 68, 68, 0.10);
        }
        .bz-nt-slot-lbl {
            font-size: 0.7rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: #94a3b8;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .bz-nt-slot[data-role="sub"] .bz-nt-slot-lbl { color: #86efac; }
        .bz-nt-slot[data-role="vrb"] .bz-nt-slot-lbl { color: #fca5a5; }
        .bz-nt-slot[data-role="adv"] .bz-nt-slot-lbl { color: #7dd3fc; }
        .bz-nt-slot[data-role="konj"] .bz-nt-slot-lbl { color: #d8b4fe; }
        .bz-nt-pool {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .bz-nt-tile {
            background: #1a212b;
            border: 1.5px solid rgba(203, 213, 225, 0.22);
            color: #f1f5f9;
            padding: 0.45rem 0.85rem;
            border-radius: 8px;
            font-size: 0.92rem;
            font-weight: 600;
            cursor: pointer;
            text-align: left;
        }
        .bz-nt-tile[data-role="sub"] { border-left: 3.5px solid #4ade80; }
        .bz-nt-tile[data-role="vrb"] { border-left: 3.5px solid #f87171; }
        .bz-nt-tile[data-role="adv"] { border-left: 3.5px solid #38bdf8; }
        .bz-nt-tile[data-role="konj"] { border-left: 3.5px solid #c084fc; }
        .bz-nt-tile.is-placed {
            background: rgba(43, 110, 120, 0.26);
            border-color: #7ec4ce;
            width: 100%;
        }
        .bz-nt-tile.is-used {
            opacity: 0.30;
            cursor: default;
        }
        .bz-nt-primary-btn {
            background: #2b6e78;
            border: 1px solid #4c9ba6;
            color: #f8fafc;
            padding: 0.55rem 1.1rem;
            border-radius: 9px;
            font-size: 0.88rem;
            font-weight: 700;
            cursor: pointer;
            align-self: flex-start;
        }
        .bz-nt-primary-btn:hover { background: #35838f; }

        /* Dialogue stepper & box */
        .bz-nt-dialog-stepper {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            align-items: center;
        }
        .bz-nt-dialog-pill {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.15);
            color: #94a3b8;
            padding: 0.3rem 0.65rem;
            border-radius: 999px;
            font-size: 0.78rem;
            font-weight: 600;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
        }
        .bz-nt-dialog-pill.active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #f8fafc;
        }
        .bz-nt-dialog-pill.is-done:not(.active) {
            border-color: #3d8b96;
            color: #7ec4ce;
        }
        .bz-nt-dialog-box {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 10px;
            padding: 0.95rem 1.1rem;
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
        }
        .bz-nt-dialog-line {
            font-size: 0.98rem;
            line-height: 1.5;
        }
        .bz-nt-dialog-speaker {
            font-weight: 700;
            color: #7ec4ce;
            margin-right: 0.45rem;
        }

        /* Personal sentence */
        .bz-nt-personal-sentence {
            background: #101419;
            border: 1px solid rgba(126, 196, 206, 0.3);
            border-radius: 10px;
            padding: 1rem 1.1rem;
            font-size: 1.02rem;
            line-height: 2;
            color: #f1f5f9;
        }
        .bz-nt-personal-input {
            background: #1a212b;
            border: 1px solid rgba(126, 196, 206, 0.45);
            color: #f8fafc;
            border-radius: 7px;
            padding: 0.25rem 0.6rem;
            font-size: 0.96rem;
            min-width: 170px;
            margin: 0 0.2rem;
        }
        .bz-nt-chip-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            align-items: center;
        }
        .bz-nt-chip-lbl {
            font-size: 0.78rem;
            color: #94a3b8;
            margin-right: 0.2rem;
        }
        .bz-nt-starter-chip {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #cbd5e1;
            padding: 0.3rem 0.65rem;
            border-radius: 999px;
            font-size: 0.82rem;
            cursor: pointer;
        }
        .bz-nt-starter-chip:hover {
            border-color: #7ec4ce;
            color: #f1f5f9;
        }
    `;
    document.head.appendChild(style);
}

export function renderBazyliszekNutidenWorkshop(container) {
    injectBazyliszekNutidenStyles();

    let progress = loadProgress();
    let activeTrackId = null;
    let activeStepIdx = 0;
    let activeDelFilter = 0; // 0 = alle, 1 = Del 1, 2 = Del 2, 3 = Del 3
    let showSupportDa = localStorage.getItem(SUPPORT_STORAGE_KEY) !== 'pl-only';

    const wrap = document.createElement('div');
    wrap.className = 'bz-nt-wrap';
    container.appendChild(wrap);

    function getTrackDoneSteps(trackId) {
        const entry = progress[trackId] || {};
        return ['mirror', 'builder', 'dialog', 'personal'].filter(k => Boolean(entry[k])).length;
    }

    function markStepDone(trackId, stepKey, val = true) {
        if (!progress[trackId]) progress[trackId] = {};
        progress[trackId][stepKey] = val;
        saveProgress(progress);
    }

    function renderSupportToggleHtml() {
        return `
            <button type="button" class="bz-nt-support-btn ${showSupportDa ? 'active' : ''}" id="bz-nt-support-toggle">
                <span class="bz-nt-tag">DA</span>
                <span>${showSupportDa ? 'Støtte: Til' : 'Kun polsk'}</span>
            </button>
        `;
    }

    function bindSupportToggle(rootEl) {
        const btn = rootEl.querySelector('#bz-nt-support-toggle');
        if (btn) {
            btn.onclick = () => {
                showSupportDa = !showSupportDa;
                localStorage.setItem(SUPPORT_STORAGE_KEY, showSupportDa ? 'on' : 'pl-only');
                render();
            };
        }
    }

    function renderOverview() {
        const totalMastered = BAZYLISZEK_NUTIDEN_BACKPACK.reduce((sum, g) => (
            sum + (g.words || []).filter(w => getTrackDoneSteps(w.trackId) >= 2).length
        ), 0);
        const totalWords = BAZYLISZEK_NUTIDEN_BACKPACK.reduce((sum, g) => sum + (g.words || []).length, 0);

        const countDel = del => BAZYLISZEK_NUTIDEN_TRACKS.filter(t => getTrackSourceDel(t) === del).length;

        wrap.innerHTML = `
            <div class="bz-nt-hero">
                <div>
                    <div class="bz-nt-badge">${ICONS.swap}<span>Fra eventyr til nutiden · ${BAZYLISZEK_NUTIDEN_TRACKS.length} personer</span></div>
                    <h2 class="bz-nt-title">Brug de polske ord fra Bazyliszek i nutiden</h2>
                    <p class="bz-nt-sub">
                        Mørke kældre, spejle og legender fra Warszawa er skiftet ud med arbejde, bolig, transport, studie og hverdag - men verberne, adjektiverne, adverbierne og sammenhængsordene fra <em>Bazyliszek</em> er præcis de samme.
                    </p>
                </div>
                ${renderSupportToggleHtml()}
            </div>

            <div class="bz-nt-backpack">
                <div class="bz-nt-backpack-head">
                    <span class="bz-nt-backpack-title">${ICONS.backpack}<span>Din ord-rygsæk fra Bazyliszek</span></span>
                    <span class="bz-nt-backpack-count">${totalMastered} / ${totalWords} mestret i nutiden</span>
                </div>
                <div class="bz-nt-backpack-groups">
                    ${BAZYLISZEK_NUTIDEN_BACKPACK.map(g => {
                        const groupLabel = g.label || GROUP_LABEL_FALLBACKS[g.key] || g.key || '';
                        return `
                            <div class="bz-nt-bp-group">
                                <div class="bz-nt-bp-label" style="color:${g.color || '#7ec4ce'};">${groupLabel}</div>
                                <div class="bz-nt-bp-chips">
                                    ${(g.words || []).map(w => {
                                        const mastered = getTrackDoneSteps(w.trackId) >= 2;
                                        return `
                                            <span class="bz-nt-bp-chip ${mastered ? 'is-mastered' : ''}">
                                                ${mastered ? ICONS.check : ''}
                                                <span>${w.pl}</span>
                                                ${showSupportDa && w.da ? `<span class="bz-nt-bp-chip-da">(${w.da})</span>` : ''}
                                            </span>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>

            <div class="bz-nt-filter-bar" id="bz-nt-filter-bar">
                <button type="button" class="bz-nt-filter-pill ${activeDelFilter === 0 ? 'active' : ''}" data-del="0">Alle (${BAZYLISZEK_NUTIDEN_TRACKS.length})</button>
                <button type="button" class="bz-nt-filter-pill ${activeDelFilter === 1 ? 'active' : ''}" data-del="1">Fra Del 1 (${countDel(1)})</button>
                <button type="button" class="bz-nt-filter-pill ${activeDelFilter === 2 ? 'active' : ''}" data-del="2">Fra Del 2 (${countDel(2)})</button>
                <button type="button" class="bz-nt-filter-pill ${activeDelFilter === 3 ? 'active' : ''}" data-del="3">Fra Del 3 (${countDel(3)})</button>
            </div>

            <div class="bz-nt-grid" id="bz-nt-grid"></div>
        `;

        bindSupportToggle(wrap);
        wrap.querySelectorAll('.bz-nt-filter-pill').forEach(btn => {
            btn.onclick = () => {
                activeDelFilter = parseInt(btn.dataset.del, 10);
                render();
            };
        });

        const grid = wrap.querySelector('#bz-nt-grid');
        const visibleTracks = activeDelFilter === 0
            ? BAZYLISZEK_NUTIDEN_TRACKS
            : BAZYLISZEK_NUTIDEN_TRACKS.filter(t => getTrackSourceDel(t) === activeDelFilter);

        visibleTracks.forEach(track => {
            const done = getTrackDoneSteps(track.id);
            const isComplete = done === 4;
            const sourceDel = getTrackSourceDel(track);
            const card = document.createElement('button');
            card.type = 'button';
            card.className = `bz-nt-card ${isComplete ? 'is-complete' : ''}`;
            card.innerHTML = `
                <div class="bz-nt-card-top">
                    <div style="display:flex; align-items:center; gap:0.5rem;">
                        <span class="bz-nt-card-icon">${getTrackIcon(track)}</span>
                        <span class="bz-nt-del-badge">Fra Del ${sourceDel}</span>
                    </div>
                    <span class="bz-nt-card-progress ${isComplete ? 'is-done' : ''}">${isComplete ? '4/4 Mestret' : `${done} / 4 trin`}</span>
                </div>
                <div>
                    <div class="bz-nt-card-person">${track.person}</div>
                    <div class="bz-nt-card-title">${track.titlePl}</div>
                    ${showSupportDa && track.titleDa ? `<div class="bz-nt-card-sub">${track.titleDa}</div>` : ''}
                </div>
                ${track.introImage ? `<div class="bz-nt-card-thumb"><img src="${track.introImage}" alt="${escapeHtml(track.person)} - ${escapeHtml(track.titlePl)}" loading="lazy" /></div>` : ''}
                <div class="bz-nt-card-words">
                    ${(track.transferWords || []).map(w => `<span class="bz-nt-word-pill">${w}</span>`).join('')}
                </div>
                <div class="bz-nt-card-cta">
                    <span>${done > 0 ? 'Fortsæt værksted' : 'Start værksted'}</span>
                    <span>→</span>
                </div>
            `;
            card.onclick = () => {
                activeTrackId = track.id;
                activeStepIdx = 0;
                render();
            };
            grid.appendChild(card);
        });
    }

    function renderTrackDetail(track) {
        const entry = progress[track.id] || {};
        const sourceDel = getTrackSourceDel(track);
        const dialogCount = Array.isArray(track.dialogs) ? track.dialogs.length : 1;
        const stepDefs = [
            { key: 'mirror', label: '1. Skift kulissen' },
            { key: 'builder', label: '2. Byg sætningen' },
            { key: 'dialog', label: `3. Mini-dialog (${dialogCount})` },
            { key: 'personal', label: '4. Din egen sætning' }
        ];

        wrap.innerHTML = `
            <div class="bz-nt-track-bar">
                <button type="button" class="bz-nt-back-btn" id="bz-nt-back">${ICONS.back}<span>Alle ${BAZYLISZEK_NUTIDEN_TRACKS.length} personer</span></button>
                ${renderSupportToggleHtml()}
            </div>

            <div class="bz-nt-intro-card ${track.introImage ? 'has-img' : ''}">
                <div>
                    <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.35rem;">
                        <span class="bz-nt-del-badge">Fra Del ${sourceDel}</span>
                        <span class="bz-nt-card-person">${track.person} · ${track.titlePl}${showSupportDa && track.titleDa ? ` (${track.titleDa})` : ''}</span>
                    </div>
                    <p class="bz-nt-intro-pl">${track.storyIntroPl}</p>
                    ${showSupportDa && track.storyIntroDa ? `<p class="bz-nt-intro-da"><span class="bz-nt-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(track.storyIntroDa)}</p>` : ''}
                </div>
                ${track.introImage ? `
                    <div class="bz-nt-intro-img-wrap">
                        <img src="${track.introImage}" alt="${escapeHtml(track.person)} - ${escapeHtml(track.titlePl)}" class="bz-nt-intro-img" />
                    </div>
                ` : ''}
            </div>

            <div class="bz-nt-step-tabs">
                ${stepDefs.map((s, idx) => `
                    <button type="button" class="bz-nt-step-tab ${idx === activeStepIdx ? 'active' : ''} ${entry[s.key] ? 'is-done' : ''}" data-step="${idx}">
                        ${entry[s.key] ? ICONS.check : ''}
                        <span>${s.label}</span>
                    </button>
                `).join('')}
            </div>

            <div class="bz-nt-stage" id="bz-nt-stage"></div>
        `;

        bindSupportToggle(wrap);
        wrap.querySelector('#bz-nt-back').onclick = () => {
            activeTrackId = null;
            render();
        };
        wrap.querySelectorAll('.bz-nt-step-tab').forEach(btn => {
            btn.onclick = () => {
                activeStepIdx = parseInt(btn.dataset.step, 10);
                render();
            };
        });

        const stage = wrap.querySelector('#bz-nt-stage');
        if (activeStepIdx === 0) renderMirrorStep(stage, track);
        else if (activeStepIdx === 1) renderBuilderStep(stage, track);
        else if (activeStepIdx === 2) renderDialogStep(stage, track);
        else renderPersonalStep(stage, track);
    }

    function renderMirrorStep(stage, track) {
        const m = track.mirror;
        const shuffled = deterministicShuffle(m.options || [], m.correct, `mirror:${track.id}`);

        stage.innerHTML = `
            <div class="bz-nt-mirror-box">
                <div class="bz-nt-mirror-row">
                    <div class="bz-nt-mirror-lbl">Fra eventyret (Bazyliszek)</div>
                    <div class="bz-nt-mirror-txt">${fmtMd(m.fairyQuote)}</div>
                </div>
                <div class="bz-nt-mirror-row is-everyday">
                    <div class="bz-nt-mirror-lbl">I nutiden (${track.person})</div>
                    <div class="bz-nt-mirror-txt">${fmtMd(m.everydayTemplate)}</div>
                </div>
            </div>
            <p class="bz-nt-prompt">${showSupportDa ? fmtMd(m.promptDa || m.promptPl) : fmtMd(m.promptPl || m.promptDa)}</p>
            <div class="bz-nt-opts" id="bz-nt-mirror-opts"></div>
            <div id="bz-nt-mirror-fb"></div>
        `;

        const optsEl = stage.querySelector('#bz-nt-mirror-opts');
        const fbEl = stage.querySelector('#bz-nt-mirror-fb');

        shuffled.forEach(opt => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'bz-nt-opt-btn';
            btn.textContent = opt.text;
            btn.onclick = () => {
                optsEl.querySelectorAll('button').forEach(b => { b.disabled = true; });
                if (opt.isCorrect) {
                    btn.classList.add('is-correct');
                    markStepDone(track.id, 'mirror', true);
                    fbEl.innerHTML = `
                        <div class="bz-nt-feedback ok">
                            <div>${fmtMd(m.feedbackPl)}</div>
                            ${showSupportDa && m.feedbackDa ? `<div class="bz-nt-feedback-da"><span class="bz-nt-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(m.feedbackDa)}</div>` : ''}
                        </div>
                        <button type="button" class="bz-nt-primary-btn" style="margin-top:0.75rem;" id="bz-nt-next-step">Næste trin: Byg sætningen →</button>
                    `;
                    fbEl.querySelector('#bz-nt-next-step').onclick = () => {
                        activeStepIdx = 1;
                        render();
                    };
                } else {
                    btn.classList.add('is-wrong');
                    optsEl.querySelectorAll('button').forEach(b => {
                        if (b.textContent === m.options[m.correct]) b.classList.add('is-correct');
                    });
                    fbEl.innerHTML = `
                        <div class="bz-nt-feedback err">
                            <div>${fmtMd(m.feedbackPl)}</div>
                            ${showSupportDa && m.feedbackDa ? `<div class="bz-nt-feedback-da"><span class="bz-nt-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(m.feedbackDa)}</div>` : ''}
                        </div>
                    `;
                }
            };
            optsEl.appendChild(btn);
        });
    }

    function renderBuilderStep(stage, track) {
        const b = track.builder;
        const chunks = b.chunks || [];
        const poolOrder = b.shuffleOrder || chunks.map((_, i) => i);
        let placed = new Array(chunks.length).fill(null);
        let checkedState = null;
        let showMeaning = false;

        function getSlotLabel(ch) {
            return ch.slotLabel || ch.slotLabelDa || '';
        }

        function drawBuilder() {
            stage.innerHTML = `
                <div class="bz-nt-builder-head">
                    <p class="bz-nt-prompt">${showSupportDa ? fmtMd(b.instructionDa || b.instructionPl) : fmtMd(b.instructionPl || b.instructionDa)}</p>
                    ${showSupportDa && b.meaningDa ? `
                        <button type="button" class="bz-nt-meaning-btn" id="bz-nt-toggle-meaning">
                            ${showMeaning ? 'Skjul betydning (DA)' : 'Vis betydning (DA)'}
                        </button>
                    ` : ''}
                </div>
                ${showSupportDa && showMeaning && b.meaningDa ? `
                    <div class="bz-nt-meaning-box">
                        <span class="bz-nt-tag" style="margin-right:0.45rem;">DA</span>
                        <span>${b.meaningDa}</span>
                    </div>
                ` : ''}
                <div class="bz-nt-slots-grid" id="bz-nt-slots"></div>
                <div class="bz-nt-pool" id="bz-nt-pool"></div>
                <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
                    <button type="button" class="bz-nt-primary-btn" id="bz-nt-check-builder">Tjek sætning</button>
                    <button type="button" class="bz-nt-back-btn" id="bz-nt-reset-builder">Nulstil</button>
                </div>
                <div id="bz-nt-builder-fb"></div>
            `;

            const meaningBtn = stage.querySelector('#bz-nt-toggle-meaning');
            if (meaningBtn) {
                meaningBtn.onclick = () => {
                    showMeaning = !showMeaning;
                    drawBuilder();
                };
            }

            const slotsEl = stage.querySelector('#bz-nt-slots');
            const poolEl = stage.querySelector('#bz-nt-pool');
            const fbEl = stage.querySelector('#bz-nt-builder-fb');

            chunks.forEach((slotDef, slotIdx) => {
                const placedChunkIdx = placed[slotIdx];
                const slotStatus = checkedState ? (checkedState[slotIdx] ? 'is-slot-ok' : 'is-slot-err') : '';
                const slotBox = document.createElement('div');
                slotBox.className = `bz-nt-slot ${slotStatus}`;
                slotBox.dataset.role = slotDef.role || 'sub';
                slotBox.innerHTML = `
                    <div class="bz-nt-slot-lbl">
                        <span>${getSlotLabel(slotDef)}</span>
                        ${checkedState && checkedState[slotIdx] ? ICONS.check : ''}
                    </div>
                `;
                if (placedChunkIdx !== null) {
                    const ch = chunks[placedChunkIdx];
                    const tile = document.createElement('button');
                    tile.type = 'button';
                    tile.className = 'bz-nt-tile is-placed';
                    tile.dataset.role = ch.role || 'sub';
                    tile.textContent = ch.text;
                    tile.onclick = () => {
                        if (checkedState && checkedState[slotIdx]) return;
                        placed[slotIdx] = null;
                        checkedState = null;
                        drawBuilder();
                    };
                    slotBox.appendChild(tile);
                }
                slotsEl.appendChild(slotBox);
            });

            poolOrder.forEach(chunkIdx => {
                const ch = chunks[chunkIdx];
                if (!ch) return;
                const isUsed = placed.includes(chunkIdx);
                const tile = document.createElement('button');
                tile.type = 'button';
                tile.className = `bz-nt-tile ${isUsed ? 'is-used' : ''}`;
                tile.dataset.role = ch.role || 'sub';
                tile.textContent = ch.text;
                tile.disabled = isUsed;
                tile.onclick = () => {
                    const nextEmpty = placed.indexOf(null);
                    if (nextEmpty !== -1) {
                        placed[nextEmpty] = chunkIdx;
                        checkedState = null;
                        drawBuilder();
                    }
                };
                poolEl.appendChild(tile);
            });

            stage.querySelector('#bz-nt-reset-builder').onclick = () => {
                placed = new Array(chunks.length).fill(null);
                checkedState = null;
                drawBuilder();
            };

            stage.querySelector('#bz-nt-check-builder').onclick = () => {
                if (placed.includes(null)) {
                    fbEl.innerHTML = `<div class="bz-nt-feedback err">Udfyld alle ${chunks.length} pladser først - klik på klodserne nedenfor.</div>`;
                    return;
                }
                checkedState = placed.map((cIdx, sIdx) => cIdx === sIdx);
                const allOk = checkedState.every(Boolean);
                drawBuilder();
                const freshFb = stage.querySelector('#bz-nt-builder-fb');
                if (allOk) {
                    markStepDone(track.id, 'builder', true);
                    freshFb.innerHTML = `
                        <div class="bz-nt-feedback ok">
                            <div>${fmtMd(b.feedbackPl)}</div>
                            ${showSupportDa && b.feedbackDa ? `<div class="bz-nt-feedback-da"><span class="bz-nt-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(b.feedbackDa)}</div>` : ''}
                        </div>
                        <button type="button" class="bz-nt-primary-btn" style="margin-top:0.75rem;" id="bz-nt-next-dialog">Næste trin: Mini-dialog (${(track.dialogs || []).length || 5}) →</button>
                    `;
                    freshFb.querySelector('#bz-nt-next-dialog').onclick = () => {
                        activeStepIdx = 2;
                        render();
                    };
                } else {
                    const firstErrIdx = checkedState.indexOf(false);
                    const okCount = checkedState.filter(Boolean).length;
                    const errSlotLabel = getSlotLabel(chunks[firstErrIdx]);
                    freshFb.innerHTML = `
                        <div class="bz-nt-feedback err">
                            <div>
                                ${okCount > 0 ? `<strong>${okCount} af ${chunks.length}</strong> pladser er allerede rigtige (låst i grønt). ` : ''}
                                Kig på <strong>${errSlotLabel}</strong> - klik på en rød brik for at flytte den (bemærk farvekanten).
                            </div>
                        </div>
                    `;
                }
            };
        }

        drawBuilder();
    }

    function renderDialogStep(stage, track) {
        const dialogList = Array.isArray(track.dialogs) && track.dialogs.length > 0 ? track.dialogs : [track.dialog];
        let activeDialogIdx = 0;
        const doneMap = (progress[track.id] && typeof progress[track.id].dialogDone === 'object')
            ? { ...progress[track.id].dialogDone }
            : {};

        function drawDialog() {
            const d = dialogList[activeDialogIdx] || dialogList[0];
            const shuffled = deterministicShuffle(
                d.options || [],
                d.correct,
                `dialog:${track.id}:${activeDialogIdx}`
            );
            let showQuestionDa = false;
            let answered = false;
            const firstSpeaker = (d.lines && d.lines[0] && d.lines[0].speaker) ? d.lines[0].speaker : '';

            function drawCurrent() {
                const doneCount = Object.values(doneMap).filter(Boolean).length;
                stage.innerHTML = `
                    <div class="bz-nt-dialog-stepper">
                        ${dialogList.map((_, idx) => `
                            <button type="button" class="bz-nt-dialog-pill ${idx === activeDialogIdx ? 'active' : ''} ${doneMap[idx] ? 'is-done' : ''}" data-didx="${idx}">
                                ${doneMap[idx] ? ICONS.check : ''}
                                <span>Dialog ${idx + 1}</span>
                            </button>
                        `).join('')}
                        <span style="margin-left:auto; font-size:0.78rem; color:#94a3b8;">${doneCount} / ${dialogList.length} løst</span>
                    </div>
                    <div class="bz-nt-builder-head">
                        <p class="bz-nt-prompt">${showSupportDa ? fmtMd(d.contextDa || d.contextPl) : fmtMd(d.contextPl || d.contextDa)}</p>
                        ${showSupportDa && d.questionDa ? `
                            <button type="button" class="bz-nt-meaning-btn" id="bz-nt-toggle-qda">
                                ${showQuestionDa ? 'Skjul spørgsmål (DA)' : 'Vis spørgsmål (DA)'}
                            </button>
                        ` : ''}
                    </div>
                    <div class="bz-nt-dialog-box">
                        ${(d.lines || []).map(l => `
                            <div class="bz-nt-dialog-line">
                                <span class="bz-nt-dialog-speaker">${l.speaker}:</span>
                                <span>${l.text}</span>
                            </div>
                        `).join('')}
                        ${showSupportDa && showQuestionDa && d.questionDa ? `
                            <div class="bz-nt-meaning-box" style="margin-top:0.35rem;">
                                <span class="bz-nt-tag" style="margin-right:0.45rem;">DA</span>
                                <span>${firstSpeaker ? `${firstSpeaker}: ` : ''}»${d.questionDa}«</span>
                            </div>
                        ` : ''}
                    </div>
                    ${showSupportDa && d.keyHintDa ? `
                        <div class="bz-nt-meaning-box" style="background:rgba(15,23,42,0.55); border-color:rgba(203,213,225,0.16); color:#cbd5e1;">
                            <span class="bz-nt-tag" style="margin-right:0.45rem;">Nøgle</span>
                            <span>${fmtMd(d.keyHintDa)}</span>
                        </div>
                    ` : ''}
                    <p class="bz-nt-prompt">${showSupportDa ? fmtMd(d.promptDa || d.promptPl) : fmtMd(d.promptPl || d.promptDa)}</p>
                    <div class="bz-nt-opts" id="bz-nt-dialog-opts"></div>
                    <div id="bz-nt-dialog-fb"></div>
                `;

                stage.querySelectorAll('.bz-nt-dialog-pill').forEach(pBtn => {
                    pBtn.onclick = () => {
                        activeDialogIdx = parseInt(pBtn.dataset.didx, 10);
                        drawDialog();
                    };
                });

                const qBtn = stage.querySelector('#bz-nt-toggle-qda');
                if (qBtn) {
                    qBtn.onclick = () => {
                        showQuestionDa = !showQuestionDa;
                        drawCurrent();
                    };
                }

                const optsEl = stage.querySelector('#bz-nt-dialog-opts');
                const fbEl = stage.querySelector('#bz-nt-dialog-fb');

                shuffled.forEach(opt => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'bz-nt-opt-btn';
                    btn.textContent = opt.text;
                    btn.disabled = answered;
                    btn.onclick = () => {
                        answered = true;
                        optsEl.querySelectorAll('button').forEach(b => { b.disabled = true; });
                        const questionLineHtml = d.questionDa
                            ? `<div style="margin-bottom:0.35rem; color:#cbd5e1;"><span class="bz-nt-tag" style="margin-right:0.4rem;">DA</span>${firstSpeaker ? `${firstSpeaker}: ` : ''}»${d.questionDa}«</div>`
                            : '';
                        const feedbackDaHtml = d.feedbackDa
                            ? `<div><span class="bz-nt-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(d.feedbackDa)}</div>`
                            : '';

                        if (opt.isCorrect) {
                            btn.classList.add('is-correct');
                            doneMap[activeDialogIdx] = true;
                            markStepDone(track.id, 'dialogDone', doneMap);
                            markStepDone(track.id, 'dialog', true);
                            const hasMore = activeDialogIdx < dialogList.length - 1;
                            fbEl.innerHTML = `
                                <div class="bz-nt-feedback ok">
                                    <div>${fmtMd(d.feedbackPl)}</div>
                                    ${showSupportDa && (questionLineHtml || feedbackDaHtml) ? `
                                        <div class="bz-nt-feedback-da">
                                            ${questionLineHtml}
                                            ${feedbackDaHtml}
                                        </div>
                                    ` : ''}
                                </div>
                                <button type="button" class="bz-nt-primary-btn" style="margin-top:0.75rem;" id="bz-nt-next-dlg">
                                    ${hasMore ? `Næste dialog (${activeDialogIdx + 2} af ${dialogList.length}) →` : 'Næste trin: Din egen sætning →'}
                                </button>
                            `;
                            fbEl.querySelector('#bz-nt-next-dlg').onclick = () => {
                                if (hasMore) {
                                    activeDialogIdx++;
                                    drawDialog();
                                } else {
                                    activeStepIdx = 3;
                                    render();
                                }
                            };
                        } else {
                            btn.classList.add('is-wrong');
                            optsEl.querySelectorAll('button').forEach(b => {
                                if (b.textContent === d.options[d.correct]) b.classList.add('is-correct');
                            });
                            fbEl.innerHTML = `
                                <div class="bz-nt-feedback err">
                                    <div>${fmtMd(d.feedbackPl)}</div>
                                    ${showSupportDa && (questionLineHtml || feedbackDaHtml) ? `
                                        <div class="bz-nt-feedback-da">
                                            ${questionLineHtml}
                                            ${feedbackDaHtml}
                                        </div>
                                    ` : ''}
                                </div>
                            `;
                        }
                    };
                    optsEl.appendChild(btn);
                });
            }

            drawCurrent();
        }

        drawDialog();
    }

    function renderPersonalStep(stage, track) {
        const p = track.personal;
        const saved = (progress[track.id] && typeof progress[track.id].personal === 'object')
            ? progress[track.id].personal
            : { v1: '', v2: '' };

        const slot1 = normalizePersonalChips(p.chips1 || p.slot1Options, p.chips1Da || p.slot1Da);
        const slot2 = normalizePersonalChips(p.chips2 || p.slot2Options, p.chips2Da || p.slot2Da);
        const helpDa = p.helpDa || p.hintDa || '';
        const comboPrefixDa = p.comboPrefixDa ?? p.prefixDa ?? '';
        const comboMiddleDa = p.comboMiddleDa ?? p.middleDa ?? '';
        const comboSuffixDa = p.comboSuffixDa ?? p.suffixDa ?? '.';

        stage.innerHTML = `
            <p class="bz-nt-prompt">${showSupportDa ? fmtMd(p.promptDa || p.promptPl) : fmtMd(p.promptPl || p.promptDa)}</p>
            <div class="bz-nt-personal-sentence">
                <span>${p.prefix || ''}</span>
                <input type="text" class="bz-nt-personal-input" id="bz-nt-in1" value="${escapeHtml(saved.v1 || '')}" placeholder="..." />
                <span>${p.middle || ''}</span>
                <input type="text" class="bz-nt-personal-input" id="bz-nt-in2" value="${escapeHtml(saved.v2 || '')}" placeholder="..." />
                <span>${p.suffix ?? '.'}</span>
            </div>
            <div class="bz-nt-chip-row">
                <span class="bz-nt-chip-lbl">Felt 1:</span>
                ${slot1.items.map(c => `<button type="button" class="bz-nt-starter-chip" data-target="1">${escapeHtml(c.pl)}</button>`).join('')}
            </div>
            <div class="bz-nt-chip-row">
                <span class="bz-nt-chip-lbl">Felt 2:</span>
                ${slot2.items.map(c => `<button type="button" class="bz-nt-starter-chip" data-target="2">${escapeHtml(c.pl)}</button>`).join('')}
            </div>
            ${showSupportDa && helpDa ? `<p class="bz-nt-intro-da"><span class="bz-nt-tag" style="margin-right:0.4rem;">DA</span>${fmtMd(helpDa)}</p>` : ''}
            <button type="button" class="bz-nt-primary-btn" id="bz-nt-save-personal">Gem min sætning</button>
            <div id="bz-nt-personal-fb"></div>
        `;

        const in1 = stage.querySelector('#bz-nt-in1');
        const in2 = stage.querySelector('#bz-nt-in2');
        const fbEl = stage.querySelector('#bz-nt-personal-fb');

        stage.querySelectorAll('.bz-nt-starter-chip').forEach(btn => {
            btn.onclick = () => {
                if (btn.dataset.target === '1') in1.value = btn.textContent;
                else in2.value = btn.textContent;
            };
        });

        stage.querySelector('#bz-nt-save-personal').onclick = () => {
            const v1 = in1.value.trim();
            const v2 = in2.value.trim();
            if (!v1 || !v2) {
                fbEl.innerHTML = `<div class="bz-nt-feedback err">Udfyld begge felter (eller klik på et forslag ovenfor).</div>`;
                return;
            }
            markStepDone(track.id, 'personal', { v1, v2 });

            const slot1Da = slot1.lookupDa(v1);
            const slot2Da = slot2.lookupDa(v2);
            let supportLineHtml = '';
            if (showSupportDa) {
                if (comboPrefixDa && slot1Da && slot2Da) {
                    const fullDa = `${comboPrefixDa}${slot1Da}${comboMiddleDa}${slot2Da}${comboSuffixDa}`;
                    supportLineHtml = `
                        <div class="bz-nt-feedback-da">
                            <span class="bz-nt-tag" style="margin-right:0.45rem;">DA</span>
                            <span>${escapeHtml(fullDa)}</span>
                        </div>
                    `;
                } else if (helpDa) {
                    supportLineHtml = `
                        <div class="bz-nt-feedback-da">
                            <span class="bz-nt-tag" style="margin-right:0.45rem;">DA</span>
                            <span>${fmtMd(helpDa)}</span>
                        </div>
                    `;
                }
            }

            const fullPl = `${p.prefix || ''}${v1}${p.middle || ''}${v2}${p.suffix ?? '.'}`;
            fbEl.innerHTML = `
                <div class="bz-nt-feedback ok">
                    <div>Gemt! Din polske hverdagssætning: <strong>${escapeHtml(fullPl)}</strong></div>
                    ${supportLineHtml}
                </div>
                <button type="button" class="bz-nt-primary-btn" style="margin-top:0.75rem;" id="bz-nt-back-overview">Tilbage til alle ${BAZYLISZEK_NUTIDEN_TRACKS.length} personer →</button>
            `;
            fbEl.querySelector('#bz-nt-back-overview').onclick = () => {
                activeTrackId = null;
                render();
            };
        };
    }

    function render() {
        if (!activeTrackId) {
            renderOverview();
        } else {
            const track = BAZYLISZEK_NUTIDEN_TRACKS.find(t => t.id === activeTrackId);
            if (track) renderTrackDetail(track);
            else renderOverview();
        }
    }

    render();
}
