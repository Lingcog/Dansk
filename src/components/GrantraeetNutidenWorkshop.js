/**
 * GrantraeetNutidenWorkshop.js
 *
 * Underflade efter Del 3 i H.C. Andersens "Grantræet": "Fra eventyr til nutiden"
 * - 6 danske hverdags-personer (Sofie, Jonas, Nadia, Kasper, Maja, Henrik)
 * - 4 stilladserede værkstedstrin pr. person
 * - Fuld 18-sprogs støtte + RTL (ar, fa, ur, ps)
 * - Uden lyd og uden Unicode-emojis
 */

import { getLang } from '../utils/i18n.js';
import {
    GRANTRAEET_NUTIDEN_UI_DA,
    GRANTRAEET_NUTIDEN_UI_EN,
    GRANTRAEET_NUTIDEN_BACKPACK,
    GRANTRAEET_NUTIDEN_TRACKS
} from '../data/grantraeet_nutiden_data.js';
import { grantraeetNutidenG1 } from '../utils/grantraeet_nutiden_i18n_g1.js';
import { grantraeetNutidenG2 } from '../utils/grantraeet_nutiden_i18n_g2.js';
import { grantraeetNutidenG3 } from '../utils/grantraeet_nutiden_i18n_g3.js';
import { grantraeetNutidenG4 } from '../utils/grantraeet_nutiden_i18n_g4.js';

const STORAGE_KEY = 'gr_nutiden_workshop_v1';
const RTL_LANGS = new Set(['ar', 'fa', 'ur', 'ps']);

const I18N_BUNDLES = {
    ...grantraeetNutidenG1,
    ...grantraeetNutidenG2,
    ...grantraeetNutidenG3,
    ...grantraeetNutidenG4
};

const ICONS = {
    home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>`,
    work: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
    train: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16"/><path d="M8 18l-2 3"/><path d="M16 18l2 3"/><circle cx="8.5" cy="14.5" r="1"/><circle cx="15.5" cy="14.5" r="1"/></svg>`,
    bag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    tree: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 5 11 9 11 4 18 20 18 15 11 19 11 12 2"/><line x1="12" y1="18" x2="12" y2="22"/></svg>`,
    gift: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="4.2" y1="4.2" x2="6.3" y2="6.3"/><line x1="17.7" y1="17.7" x2="19.8" y2="19.8"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>`,
    backpack: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M8 14h8"/></svg>`,
    check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    back: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    swap: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`
};

function loadProgress(storageKey = STORAGE_KEY) {
    try {
        return JSON.parse(localStorage.getItem(storageKey) || '{}');
    } catch {
        return {};
    }
}

function saveProgress(data, storageKey = STORAGE_KEY) {
    try {
        localStorage.setItem(storageKey, JSON.stringify(data));
    } catch {
        // Ignore storage errors
    }
}

function fmtMd(str) {
    return (str || '')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function getSupportBundle(appLang, uiEnOverride = null, useGrantraeetBundles = true) {
    const code = String(appLang || 'da').toLowerCase();
    const supportCode = (code !== 'da' && I18N_BUNDLES[code]) ? code : 'en';
    const b = (useGrantraeetBundles && I18N_BUNDLES[supportCode]) ? I18N_BUNDLES[supportCode] : null;
    const isRtl = RTL_LANGS.has(code) || RTL_LANGS.has(supportCode);
    const baseUiEn = uiEnOverride || GRANTRAEET_NUTIDEN_UI_EN;
    const ui = b?.ui ? { ...baseUiEn, ...b.ui } : baseUiEn;
    return { code: supportCode, isRtl, dir: isRtl ? 'rtl' : 'ltr', ui, bundle: b };
}

function injectNutidenStyles() {
    if (document.getElementById('gr-nutiden-styles')) return;
    const style = document.createElement('style');
    style.id = 'gr-nutiden-styles';
    style.textContent = `
        .gr-nt-wrap {
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
            color: #e2e8f0;
        }
        .gr-nt-hero {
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
        .gr-nt-badge {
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
        .gr-nt-title {
            margin: 0 0 0.35rem 0;
            font-size: 1.45rem;
            font-weight: 700;
            color: #f1f5f9;
        }
        .gr-nt-sub {
            margin: 0;
            font-size: 0.94rem;
            color: #94a3b8;
            max-width: 640px;
            line-height: 1.5;
        }
        .gr-nt-support-btn {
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
        .gr-nt-support-btn.active {
            border-color: #3d8b96;
            background: rgba(43, 110, 120, 0.24);
            color: #f1f5f9;
        }
        .gr-nt-tag {
            font-size: 0.7rem;
            font-weight: 800;
            padding: 0.12rem 0.4rem;
            border-radius: 5px;
            background: rgba(126, 196, 206, 0.2);
            color: #7ec4ce;
        }

        /* Ord-rygsæk */
        .gr-nt-backpack {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1rem 1.25rem;
        }
        .gr-nt-backpack-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
            flex-wrap: wrap;
            margin-bottom: 0.8rem;
        }
        .gr-nt-backpack-title {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.92rem;
            font-weight: 700;
            color: #e2e8f0;
        }
        .gr-nt-backpack-count {
            font-size: 0.8rem;
            color: #7ec4ce;
            font-weight: 600;
        }
        .gr-nt-backpack-groups {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 0.75rem;
        }
        .gr-nt-bp-group {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.1);
            border-radius: 10px;
            padding: 0.65rem 0.8rem;
        }
        .gr-nt-bp-label {
            font-size: 0.72rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            font-weight: 700;
            margin-bottom: 0.45rem;
        }
        .gr-nt-bp-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 0.35rem;
        }
        .gr-nt-bp-chip {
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
        .gr-nt-bp-chip.is-mastered {
            background: rgba(43, 110, 120, 0.28);
            border-color: #4c9ba6;
            color: #f1f5f9;
        }
        .gr-nt-bp-chip-l1 {
            font-size: 0.71rem;
            color: #7ec4ce;
            opacity: 0.88;
        }

        /* Del filter bar & card badges */
        .gr-nt-filter-bar {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            align-items: center;
        }
        .gr-nt-filter-pill {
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
        .gr-nt-filter-pill:hover {
            border-color: #7ec4ce;
            color: #f1f5f9;
        }
        .gr-nt-filter-pill.active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #f8fafc;
        }
        .gr-nt-del-badge {
            font-size: 0.7rem;
            font-weight: 700;
            padding: 0.15rem 0.5rem;
            border-radius: 999px;
            background: rgba(126, 196, 206, 0.14);
            border: 1px solid rgba(126, 196, 206, 0.3);
            color: #7ec4ce;
            letter-spacing: 0.02em;
        }
        .gr-nt-card-thumb {
            border-radius: 9px;
            overflow: hidden;
            border: 1px solid rgba(203, 213, 225, 0.12);
            aspect-ratio: 16 / 9;
            margin-top: 0.1rem;
        }
        .gr-nt-card-thumb img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        .gr-nt-intro-card.has-img {
            display: grid;
            grid-template-columns: minmax(0, 1.15fr) minmax(240px, 0.85fr);
            gap: 1.15rem;
            align-items: center;
        }
        @media (max-width: 720px) {
            .gr-nt-intro-card.has-img {
                grid-template-columns: 1fr;
            }
        }
        .gr-nt-intro-img-wrap {
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid rgba(203, 213, 225, 0.16);
            background: #101419;
            aspect-ratio: 16 / 9;
        }
        .gr-nt-intro-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        .gr-nt-dialog-stepper {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            align-items: center;
        }
        .gr-nt-dialog-pill {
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
        .gr-nt-dialog-pill.active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #f8fafc;
        }
        .gr-nt-dialog-pill.is-done:not(.active) {
            border-color: #3d8b96;
            color: #7ec4ce;
        }

        /* 6-card grid */
        .gr-nt-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(265px, 1fr));
            gap: 1rem;
        }
        .gr-nt-card {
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
        .gr-nt-card:hover {
            border-color: #4c9ba6;
            transform: translateY(-2px);
        }
        .gr-nt-card.is-complete {
            border-color: rgba(126, 196, 206, 0.45);
        }
        .gr-nt-card-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.5rem;
        }
        .gr-nt-card-icon {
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
        .gr-nt-card-progress {
            font-size: 0.76rem;
            font-weight: 700;
            padding: 0.2rem 0.55rem;
            border-radius: 999px;
            background: #1a212b;
            color: #94a3b8;
            border: 1px solid rgba(203, 213, 225, 0.13);
        }
        .gr-nt-card-progress.is-done {
            background: rgba(43, 110, 120, 0.28);
            border-color: #4c9ba6;
            color: #7ec4ce;
        }
        .gr-nt-card-person {
            font-size: 0.78rem;
            font-weight: 700;
            color: #7ec4ce;
            letter-spacing: 0.03em;
            text-transform: uppercase;
        }
        .gr-nt-card-title {
            font-size: 1.08rem;
            font-weight: 700;
            color: #f1f5f9;
            margin: 0.1rem 0 0 0;
        }
        .gr-nt-card-sub {
            font-size: 0.84rem;
            color: #94a3b8;
        }
        .gr-nt-card-words {
            display: flex;
            flex-wrap: wrap;
            gap: 0.3rem;
            margin-top: 0.15rem;
        }
        .gr-nt-word-pill {
            font-size: 0.74rem;
            padding: 0.16rem 0.45rem;
            border-radius: 5px;
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.11);
            color: #cbd5e1;
        }
        .gr-nt-card-cta {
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
        .gr-nt-track-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
            flex-wrap: wrap;
        }
        .gr-nt-back-btn {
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
        .gr-nt-back-btn:hover { border-color: #7ec4ce; }
        .gr-nt-intro-card {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-left: 3px solid #2b6e78;
            border-radius: 12px;
            padding: 1.15rem 1.35rem;
        }
        .gr-nt-intro-da {
            font-size: 1.05rem;
            line-height: 1.65;
            color: #f1f5f9;
            margin: 0 0 0.5rem 0;
        }
        .gr-nt-intro-l1 {
            font-size: 0.86rem;
            color: #94a3b8;
            margin: 0;
            line-height: 1.5;
        }
        .gr-nt-step-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
        }
        .gr-nt-step-tab {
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
        .gr-nt-step-tab.active {
            background: #e2e8f0;
            border-color: #e2e8f0;
            color: #0f172a;
        }
        .gr-nt-step-tab.is-done:not(.active) {
            border-color: #3d8b96;
            color: #7ec4ce;
        }
        .gr-nt-stage {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.3rem 1.4rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        .gr-nt-mirror-box {
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
        }
        .gr-nt-mirror-row {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 10px;
            padding: 0.85rem 1rem;
        }
        .gr-nt-mirror-row.is-everyday {
            border-color: rgba(126, 196, 206, 0.4);
            background: rgba(43, 110, 120, 0.12);
        }
        .gr-nt-mirror-lbl {
            font-size: 0.72rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            font-weight: 700;
            color: #94a3b8;
            margin-bottom: 0.3rem;
        }
        .gr-nt-mirror-row.is-everyday .gr-nt-mirror-lbl { color: #7ec4ce; }
        .gr-nt-mirror-txt {
            font-size: 1.02rem;
            color: #f1f5f9;
            line-height: 1.5;
        }
        .gr-nt-prompt {
            font-size: 0.94rem;
            color: #cbd5e1;
            line-height: 1.5;
            margin: 0;
        }
        .gr-nt-opts {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
            gap: 0.6rem;
        }
        .gr-nt-opt-btn {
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
        .gr-nt-opt-btn:hover:not(:disabled) {
            border-color: #7ec4ce;
            background: #202937;
        }
        .gr-nt-opt-btn.is-correct {
            border-color: #4ade80;
            background: rgba(34, 197, 94, 0.16);
            color: #dcfce7;
        }
        .gr-nt-opt-btn.is-wrong {
            border-color: #f87171;
            background: rgba(239, 68, 68, 0.15);
            color: #fecaca;
        }
        .gr-nt-feedback {
            border-radius: 10px;
            padding: 0.85rem 1rem;
            font-size: 0.92rem;
            line-height: 1.55;
        }
        .gr-nt-feedback.ok {
            background: rgba(34, 197, 94, 0.12);
            border: 1px solid rgba(74, 222, 128, 0.35);
            color: #dcfce7;
        }
        .gr-nt-feedback.err {
            background: rgba(239, 68, 68, 0.12);
            border: 1px solid rgba(248, 113, 113, 0.35);
            color: #fecaca;
        }
        .gr-nt-feedback-l1 {
            margin-top: 0.45rem;
            padding-top: 0.45rem;
            border-top: 1px solid rgba(255, 255, 255, 0.12);
            color: #e2e8f0;
            font-size: 0.88rem;
        }

        /* Builder with role slots */
        .gr-nt-builder-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
            flex-wrap: wrap;
        }
        .gr-nt-meaning-btn {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #94a3b8;
            padding: 0.32rem 0.72rem;
            border-radius: 999px;
            font-size: 0.78rem;
            font-weight: 600;
            cursor: pointer;
        }
        .gr-nt-meaning-btn:hover {
            border-color: #7ec4ce;
            color: #f1f5f9;
        }
        .gr-nt-meaning-box {
            background: rgba(43, 110, 120, 0.14);
            border: 1px solid rgba(126, 196, 206, 0.32);
            border-radius: 9px;
            padding: 0.6rem 0.85rem;
            font-size: 0.88rem;
            color: #e2e8f0;
        }
        .gr-nt-slots-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 0.55rem;
        }
        .gr-nt-slot {
            min-height: 66px;
            background: #101419;
            border: 1.5px dashed rgba(203, 213, 225, 0.22);
            border-radius: 10px;
            padding: 0.45rem 0.6rem;
            display: flex;
            flex-direction: column;
            gap: 0.35rem;
        }
        .gr-nt-slot[data-role="sub"] { border-color: rgba(74, 222, 128, 0.42); }
        .gr-nt-slot[data-role="vrb"] { border-color: rgba(248, 113, 113, 0.45); }
        .gr-nt-slot[data-role="adv"] { border-color: rgba(56, 189, 248, 0.45); }
        .gr-nt-slot[data-role="konj"] { border-color: rgba(192, 132, 252, 0.45); }
        .gr-nt-slot.is-slot-ok {
            border-style: solid;
            border-color: #4ade80 !important;
            background: rgba(34, 197, 94, 0.12);
        }
        .gr-nt-slot.is-slot-err {
            border-style: solid;
            border-color: #f87171 !important;
            background: rgba(239, 68, 68, 0.10);
        }
        .gr-nt-slot-lbl {
            font-size: 0.7rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            color: #94a3b8;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .gr-nt-slot[data-role="sub"] .gr-nt-slot-lbl { color: #86efac; }
        .gr-nt-slot[data-role="vrb"] .gr-nt-slot-lbl { color: #fca5a5; }
        .gr-nt-slot[data-role="adv"] .gr-nt-slot-lbl { color: #7dd3fc; }
        .gr-nt-slot[data-role="konj"] .gr-nt-slot-lbl { color: #d8b4fe; }
        .gr-nt-pool {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .gr-nt-tile {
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
        .gr-nt-tile[data-role="sub"] { border-left: 3.5px solid #4ade80; }
        .gr-nt-tile[data-role="vrb"] { border-left: 3.5px solid #f87171; }
        .gr-nt-tile[data-role="adv"] { border-left: 3.5px solid #38bdf8; }
        .gr-nt-tile[data-role="konj"] { border-left: 3.5px solid #c084fc; }
        .gr-nt-tile.is-placed {
            background: rgba(43, 110, 120, 0.26);
            border-color: #7ec4ce;
            width: 100%;
        }
        .gr-nt-tile.is-used {
            opacity: 0.30;
            cursor: default;
        }
        .gr-nt-primary-btn {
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
        .gr-nt-primary-btn:hover { background: #35838f; }

        /* Dialogue & personal */
        .gr-nt-dialog-box {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 10px;
            padding: 0.95rem 1.1rem;
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
        }
        .gr-nt-dialog-line { font-size: 0.98rem; line-height: 1.5; }
        .gr-nt-dialog-speaker { font-weight: 700; color: #7ec4ce; margin-right: 0.45rem; }
        .gr-nt-personal-sentence {
            background: #101419;
            border: 1px solid rgba(126, 196, 206, 0.3);
            border-radius: 10px;
            padding: 1rem 1.1rem;
            font-size: 1.02rem;
            line-height: 2;
            color: #f1f5f9;
        }
        .gr-nt-personal-input {
            background: #1a212b;
            border: 1px solid rgba(126, 196, 206, 0.45);
            color: #f8fafc;
            border-radius: 7px;
            padding: 0.25rem 0.6rem;
            font-size: 0.96rem;
            min-width: 170px;
            margin: 0 0.2rem;
        }
        .gr-nt-chip-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            align-items: center;
        }
        .gr-nt-chip-lbl { font-size: 0.78rem; color: #94a3b8; margin-right: 0.2rem; }
        .gr-nt-starter-chip {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #cbd5e1;
            padding: 0.3rem 0.65rem;
            border-radius: 999px;
            font-size: 0.82rem;
            cursor: pointer;
        }
        .gr-nt-starter-chip:hover { border-color: #7ec4ce; color: #f1f5f9; }
    `;
    document.head.appendChild(style);
}

export function renderGrantraeetNutidenWorkshop(container) {
    return renderNutidenWorkshop(container, {
        storageKey: STORAGE_KEY,
        uiDa: GRANTRAEET_NUTIDEN_UI_DA,
        uiEn: GRANTRAEET_NUTIDEN_UI_EN,
        backpack: GRANTRAEET_NUTIDEN_BACKPACK,
        tracks: GRANTRAEET_NUTIDEN_TRACKS,
        useGrantraeetBundles: true,
        showPartFilter: true
    });
}

export function renderNutidenWorkshop(container, config = {}) {
    injectNutidenStyles();

    const activeStorageKey = config.storageKey || STORAGE_KEY;
    const UI_DA = config.uiDa || GRANTRAEET_NUTIDEN_UI_DA;
    const UI_EN = config.uiEn || GRANTRAEET_NUTIDEN_UI_EN;
    const BACKPACK = config.backpack || GRANTRAEET_NUTIDEN_BACKPACK;
    const TRACKS = config.tracks || GRANTRAEET_NUTIDEN_TRACKS;
    const useGrantraeetBundles = config.useGrantraeetBundles !== false;
    const showPartFilter = config.showPartFilter !== false;

    const appLang = getLang() || 'da';
    const sup = getSupportBundle(appLang, UI_EN, useGrantraeetBundles);
    let progress = loadProgress(activeStorageKey);
    let activeTrackId = null;
    let activeStepIdx = 0;
    let activeDelFilter = 0; // 0 = all, 1 = Del 1, 2 = Del 2, 3 = Del 3
    let showSupport = localStorage.getItem('hc_task_support_lang_v1') !== 'da-only';

    const wrap = document.createElement('div');
    wrap.className = 'gr-nt-wrap';
    container.appendChild(wrap);

    const ui = () => (showSupport ? sup.ui : UI_DA);
    const dir = () => (showSupport ? sup.dir : 'ltr');

    function getTrackL1(track) {
        const bTrack = sup.bundle?.tracks?.[track.id] || null;
        const baseDialogs = Array.isArray(track.dialogs) ? track.dialogs : [];
        const bDialogs = Array.isArray(bTrack?.dialogs) ? bTrack.dialogs : [];
        return {
            title: bTrack?.title || track.titleEn,
            storyIntro: bTrack?.storyIntro || track.storyIntroEn,
            mirror: {
                prompt: bTrack?.mirror?.prompt || track.mirror.promptEn,
                feedback: bTrack?.mirror?.feedback || track.mirror.feedbackEn
            },
            builder: {
                instruction: bTrack?.builder?.instruction || track.builder.instructionEn,
                meaning: bTrack?.builder?.meaning || track.builder.meaningEn,
                slotLabels: Array.isArray(bTrack?.builder?.slotLabels) && bTrack.builder.slotLabels.length === 4
                    ? bTrack.builder.slotLabels
                    : track.builder.chunks.map(c => c.slotLabelEn),
                feedback: bTrack?.builder?.feedback || track.builder.feedbackEn
            },
            dialogs: baseDialogs.map((d, idx) => {
                const bd = bDialogs[idx] || (idx === 0 ? bTrack?.dialog : null) || null;
                return {
                    context: bd?.context || d.contextEn,
                    question: bd?.question || d.questionEn,
                    keyHint: bd?.keyHint || d.keyHintEn,
                    prompt: bd?.prompt || d.promptEn,
                    feedback: bd?.feedback || d.feedbackEn
                };
            }),
            personal: {
                prompt: bTrack?.personal?.prompt || track.personal.promptEn,
                prefix: bTrack?.personal?.prefix ?? track.personal.prefixEn,
                middle: bTrack?.personal?.middle ?? track.personal.middleEn,
                suffix: bTrack?.personal?.suffix ?? track.personal.suffixEn,
                chips1: bTrack?.personal?.chips1 || track.personal.chips1En,
                chips2: bTrack?.personal?.chips2 || track.personal.chips2En,
                hint: bTrack?.personal?.hint || track.personal.hintEn
            }
        };
    }

    function getBackpackGloss(wordObj) {
        return sup.bundle?.backpack?.[wordObj.da] || wordObj.en;
    }

    function getTrackDoneSteps(trackId) {
        const entry = progress[trackId] || {};
        return ['mirror', 'builder', 'dialog', 'personal'].filter(k => Boolean(entry[k])).length;
    }

    function markStepDone(trackId, stepKey, val = true) {
        if (!progress[trackId]) progress[trackId] = {};
        progress[trackId][stepKey] = val;
        saveProgress(progress, activeStorageKey);
    }

    function renderSupportToggleHtml() {
        const u = ui();
        return `
            <button type="button" class="gr-nt-support-btn ${showSupport ? 'active' : ''}" id="gr-nt-support-toggle" dir="${sup.dir}">
                <span class="gr-nt-tag">${sup.ui.tag}</span>
                <span>${showSupport ? u.supportOn : UI_DA.daOnly}</span>
            </button>
        `;
    }

    function bindSupportToggle(rootEl) {
        const btn = rootEl.querySelector('#gr-nt-support-toggle');
        if (btn) {
            btn.onclick = () => {
                showSupport = !showSupport;
                localStorage.setItem('hc_task_support_lang_v1', showSupport ? 'on' : 'da-only');
                render();
            };
        }
    }

    function renderOverview() {
        const u = ui();
        const totalMastered = BACKPACK.reduce((sum, g) => (
            sum + g.words.filter(w => getTrackDoneSteps(w.trackId) >= 2).length
        ), 0);
        const totalWords = BACKPACK.reduce((sum, g) => sum + g.words.length, 0);

        wrap.innerHTML = `
            <div class="gr-nt-hero">
                <div dir="${dir()}">
                    <div class="gr-nt-badge">${ICONS.swap}<span>${u.badge}</span></div>
                    <h2 class="gr-nt-title">${u.title}</h2>
                    <p class="gr-nt-sub">${u.sub}</p>
                </div>
                ${renderSupportToggleHtml()}
            </div>

            <div class="gr-nt-backpack">
                <div class="gr-nt-backpack-head" dir="${dir()}">
                    <span class="gr-nt-backpack-title">${ICONS.backpack}<span>${u.backpackTitle}</span></span>
                    <span class="gr-nt-backpack-count">${totalMastered} / ${totalWords} ${u.backpackSuffix}</span>
                </div>
                <div class="gr-nt-backpack-groups">
                    ${BACKPACK.map(g => `
                        <div class="gr-nt-bp-group">
                            <div class="gr-nt-bp-label" style="color:${g.color};" dir="${dir()}">${u.groups[g.key] || g.key}</div>
                            <div class="gr-nt-bp-chips">
                                ${g.words.map(w => {
                                    const mastered = getTrackDoneSteps(w.trackId) >= 2;
                                    return `
                                        <span class="gr-nt-bp-chip ${mastered ? 'is-mastered' : ''}">
                                            ${mastered ? ICONS.check : ''}
                                            <span dir="ltr">${w.da}</span>
                                            ${showSupport ? `<span class="gr-nt-bp-chip-l1" dir="${sup.dir}">(${getBackpackGloss(w)})</span>` : ''}
                                        </span>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            ${showPartFilter ? `
            <div class="gr-nt-filter-bar" id="gr-nt-filter-bar" dir="${dir()}">
                <button type="button" class="gr-nt-filter-pill ${activeDelFilter === 0 ? 'active' : ''}" data-del="0">${u.filterAll || 'Alle (9)'}</button>
                <button type="button" class="gr-nt-filter-pill ${activeDelFilter === 1 ? 'active' : ''}" data-del="1">${u.fromDelPrefix || 'Fra Del'} 1 (3)</button>
                <button type="button" class="gr-nt-filter-pill ${activeDelFilter === 2 ? 'active' : ''}" data-del="2">${u.fromDelPrefix || 'Fra Del'} 2 (3)</button>
                <button type="button" class="gr-nt-filter-pill ${activeDelFilter === 3 ? 'active' : ''}" data-del="3">${u.fromDelPrefix || 'Fra Del'} 3 (3)</button>
            </div>
            ` : ''}

            <div class="gr-nt-grid" id="gr-nt-grid"></div>
        `;

        bindSupportToggle(wrap);
        wrap.querySelectorAll('.gr-nt-filter-pill').forEach(btn => {
            btn.onclick = () => {
                activeDelFilter = parseInt(btn.dataset.del, 10);
                render();
            };
        });
        const grid = wrap.querySelector('#gr-nt-grid');

        const visibleTracks = (!showPartFilter || activeDelFilter === 0)
            ? TRACKS
            : TRACKS.filter(t => t.sourceDel === activeDelFilter);

        visibleTracks.forEach(track => {
            const l1 = getTrackL1(track);
            const done = getTrackDoneSteps(track.id);
            const isComplete = done === 4;
            const card = document.createElement('button');
            card.type = 'button';
            card.className = `gr-nt-card ${isComplete ? 'is-complete' : ''}`;
            card.innerHTML = `
                <div class="gr-nt-card-top">
                    <div style="display:flex; align-items:center; gap:0.5rem;">
                        <span class="gr-nt-card-icon">${ICONS[track.iconKey] || ICONS.home}</span>
                        <span class="gr-nt-del-badge" dir="${dir()}">${u.fromDelPrefix || 'Fra Del'} ${track.sourceDel || 1}</span>
                    </div>
                    <span class="gr-nt-card-progress ${isComplete ? 'is-done' : ''}" dir="${dir()}">${isComplete ? u.mastered : `${done} / 4 ${u.stepsDone}`}</span>
                </div>
                <div>
                    <div class="gr-nt-card-person">${track.person}</div>
                    <div class="gr-nt-card-title" dir="ltr">${track.titleDa}</div>
                    ${showSupport ? `<div class="gr-nt-card-sub" dir="${sup.dir}">${l1.title}</div>` : ''}
                </div>
                ${track.introImage ? `<div class="gr-nt-card-thumb"><img src="${track.introImage}" alt="${track.person} - ${track.titleDa}" loading="lazy" /></div>` : ''}
                <div class="gr-nt-card-words" dir="ltr">
                    ${track.transferWords.map(w => `<span class="gr-nt-word-pill">${w}</span>`).join('')}
                </div>
                <div class="gr-nt-card-cta" dir="${dir()}">
                    <span>${done > 0 ? u.continueBtn : u.startBtn}</span>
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
        const u = ui();
        const l1 = getTrackL1(track);
        const entry = progress[track.id] || {};
        const stepKeys = ['mirror', 'builder', 'dialog', 'personal'];

        wrap.innerHTML = `
            <div class="gr-nt-track-bar">
                <button type="button" class="gr-nt-back-btn" id="gr-nt-back" dir="${dir()}">${ICONS.back}<span>${u.backAll}</span></button>
                ${renderSupportToggleHtml()}
            </div>

            <div class="gr-nt-intro-card ${track.introImage ? 'has-img' : ''}">
                <div>
                    <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.35rem;">
                        <span class="gr-nt-del-badge" dir="${dir()}">${u.fromDelPrefix || 'Fra Del'} ${track.sourceDel || 1}</span>
                        <span class="gr-nt-card-person" dir="ltr">${track.person} · ${track.titleDa}${showSupport ? ` (${l1.title})` : ''}</span>
                    </div>
                    <p class="gr-nt-intro-da" dir="ltr">${track.storyIntroDa}</p>
                    ${showSupport ? `<p class="gr-nt-intro-l1" dir="${sup.dir}"><span class="gr-nt-tag" style="margin-inline-end:0.4rem;">${sup.ui.tag}</span>${fmtMd(l1.storyIntro)}</p>` : ''}
                </div>
                ${track.introImage ? `
                    <div class="gr-nt-intro-img-wrap">
                        <img src="${track.introImage}" alt="${track.person} - ${track.titleDa}" class="gr-nt-intro-img" />
                    </div>
                ` : ''}
            </div>

            ${Array.isArray(track.everydayDialog) && track.everydayDialog.length > 0 ? `
                <div style="background:#101419;border:1px solid rgba(203,213,225,0.14);border-left:3px solid #d9a54c;border-radius:12px;padding:1rem 1.25rem;">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.55rem;">
                        <span style="font-size:0.74rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#d9a54c;">Brug det i dag · Kort hverdagsdialog (sig den højt)</span>
                        <span style="font-size:0.74rem;color:#94a3b8;">${track.everydayDialog.length} replikker · spørgsmål &amp; svar</span>
                    </div>
                    <div style="display:flex;flex-direction:column;gap:0.42rem;" dir="ltr">
                        ${track.everydayDialog.map((line) => `
                            <div style="display:flex;gap:0.55rem;align-items:baseline;font-size:0.95rem;line-height:1.5;">
                                <span style="min-width:74px;font-weight:700;color:#7ec4ce;font-size:0.84rem;">${line.speaker}:</span>
                                <span style="color:#f1f5f9;">${line.da}${showSupport && line.en ? ` <span style="color:#94a3b8;font-size:0.82rem;">(${line.en})</span>` : ''}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            <div class="gr-nt-step-tabs" dir="${dir()}">
                ${stepKeys.map((k, idx) => `
                    <button type="button" class="gr-nt-step-tab ${idx === activeStepIdx ? 'active' : ''} ${entry[k] ? 'is-done' : ''}" data-step="${idx}">
                        ${entry[k] ? ICONS.check : ''}
                        <span>${u.stepLabels[idx]}</span>
                    </button>
                `).join('')}
            </div>

            <div class="gr-nt-stage" id="gr-nt-stage"></div>
        `;

        bindSupportToggle(wrap);
        wrap.querySelector('#gr-nt-back').onclick = () => {
            activeTrackId = null;
            render();
        };
        wrap.querySelectorAll('.gr-nt-step-tab').forEach(btn => {
            btn.onclick = () => {
                activeStepIdx = parseInt(btn.dataset.step, 10);
                render();
            };
        });

        const stage = wrap.querySelector('#gr-nt-stage');
        if (activeStepIdx === 0) renderMirrorStep(stage, track, l1);
        else if (activeStepIdx === 1) renderBuilderStep(stage, track, l1);
        else if (activeStepIdx === 2) renderDialogStep(stage, track, l1);
        else renderPersonalStep(stage, track, l1);
    }

    function renderMirrorStep(stage, track, l1) {
        const u = ui();
        const m = track.mirror;
        const shuffled = m.options.map((text, idx) => ({ text, isCorrect: idx === m.correct }))
            .sort((a, b) => a.text.localeCompare(b.text));

        stage.innerHTML = `
            <div class="gr-nt-mirror-box">
                <div class="gr-nt-mirror-row">
                    <div class="gr-nt-mirror-lbl" dir="${dir()}">${u.fromFairy}</div>
                    <div class="gr-nt-mirror-txt" dir="ltr">${fmtMd(m.fairyQuote)}</div>
                </div>
                <div class="gr-nt-mirror-row is-everyday">
                    <div class="gr-nt-mirror-lbl" dir="${dir()}">${u.inToday} (${track.person})</div>
                    <div class="gr-nt-mirror-txt" dir="ltr">${fmtMd(m.everydayTemplate)}</div>
                </div>
            </div>
            <p class="gr-nt-prompt" dir="${dir()}">${showSupport ? fmtMd(l1.mirror.prompt) : fmtMd(m.promptDa)}</p>
            <div class="gr-nt-opts" id="gr-nt-mirror-opts" dir="ltr"></div>
            <div id="gr-nt-mirror-fb"></div>
        `;

        const optsEl = stage.querySelector('#gr-nt-mirror-opts');
        const fbEl = stage.querySelector('#gr-nt-mirror-fb');

        shuffled.forEach(opt => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'gr-nt-opt-btn';
            btn.textContent = opt.text;
            btn.onclick = () => {
                optsEl.querySelectorAll('button').forEach(b => b.disabled = true);
                if (opt.isCorrect) {
                    btn.classList.add('is-correct');
                    markStepDone(track.id, 'mirror', true);
                    fbEl.innerHTML = `
                        <div class="gr-nt-feedback ok">
                            <div dir="ltr">${fmtMd(m.feedbackDa)}</div>
                            ${showSupport ? `<div class="gr-nt-feedback-l1" dir="${sup.dir}"><span class="gr-nt-tag" style="margin-inline-end:0.4rem;">${sup.ui.tag}</span>${fmtMd(l1.mirror.feedback)}</div>` : ''}
                        </div>
                        <button type="button" class="gr-nt-primary-btn" style="margin-top:0.75rem;" id="gr-nt-next-step" dir="${dir()}">${u.nextBuilder}</button>
                    `;
                    fbEl.querySelector('#gr-nt-next-step').onclick = () => {
                        activeStepIdx = 1;
                        render();
                    };
                } else {
                    btn.classList.add('is-wrong');
                    optsEl.querySelectorAll('button').forEach(b => {
                        if (b.textContent === m.options[m.correct]) b.classList.add('is-correct');
                    });
                    fbEl.innerHTML = `
                        <div class="gr-nt-feedback err">
                            <div dir="ltr">${fmtMd(m.feedbackDa)}</div>
                            ${showSupport ? `<div class="gr-nt-feedback-l1" dir="${sup.dir}"><span class="gr-nt-tag" style="margin-inline-end:0.4rem;">${sup.ui.tag}</span>${fmtMd(l1.mirror.feedback)}</div>` : ''}
                        </div>
                    `;
                }
            };
            optsEl.appendChild(btn);
        });
    }

    function renderBuilderStep(stage, track, l1) {
        const u = ui();
        const b = track.builder;
        const chunks = b.chunks;
        const poolOrder = b.shuffleOrder || chunks.map((_, i) => i);
        let placed = new Array(chunks.length).fill(null);
        let checkedState = null;
        let showMeaning = false;

        function drawBuilder() {
            stage.innerHTML = `
                <div class="gr-nt-builder-head">
                    <p class="gr-nt-prompt" dir="${dir()}">${showSupport ? fmtMd(l1.builder.instruction) : fmtMd(b.instructionDa)}</p>
                    ${showSupport ? `
                        <button type="button" class="gr-nt-meaning-btn" id="gr-nt-toggle-meaning" dir="${sup.dir}">
                            ${showMeaning ? u.hideMeaning : u.showMeaning} (${sup.ui.tag})
                        </button>
                    ` : ''}
                </div>
                ${showSupport && showMeaning ? `
                    <div class="gr-nt-meaning-box" dir="${sup.dir}">
                        <span class="gr-nt-tag" style="margin-inline-end:0.45rem;">${sup.ui.tag}</span>
                        <span>${l1.builder.meaning}</span>
                    </div>
                ` : ''}
                <div class="gr-nt-slots-grid" id="gr-nt-slots" dir="ltr"></div>
                <div class="gr-nt-pool" id="gr-nt-pool" dir="ltr"></div>
                <div style="display:flex; gap:0.6rem; flex-wrap:wrap;" dir="${dir()}">
                    <button type="button" class="gr-nt-primary-btn" id="gr-nt-check-builder">${u.checkSentence}</button>
                    <button type="button" class="gr-nt-back-btn" id="gr-nt-reset-builder">${u.reset}</button>
                </div>
                <div id="gr-nt-builder-fb"></div>
            `;

            const mBtn = stage.querySelector('#gr-nt-toggle-meaning');
            if (mBtn) {
                mBtn.onclick = () => {
                    showMeaning = !showMeaning;
                    drawBuilder();
                };
            }

            const slotsEl = stage.querySelector('#gr-nt-slots');
            const poolEl = stage.querySelector('#gr-nt-pool');
            const fbEl = stage.querySelector('#gr-nt-builder-fb');

            chunks.forEach((slotDef, slotIdx) => {
                const placedChunkIdx = placed[slotIdx];
                const slotStatus = checkedState ? (checkedState[slotIdx] ? 'is-slot-ok' : 'is-slot-err') : '';
                const slotBox = document.createElement('div');
                slotBox.className = `gr-nt-slot ${slotStatus}`;
                slotBox.dataset.role = slotDef.role;
                const slotLbl = showSupport ? (l1.builder.slotLabels[slotIdx] || slotDef.slotLabelEn) : slotDef.slotLabelDa;
                slotBox.innerHTML = `
                    <div class="gr-nt-slot-lbl" dir="${dir()}">
                        <span>${slotLbl}</span>
                        ${checkedState && checkedState[slotIdx] ? ICONS.check : ''}
                    </div>
                `;
                if (placedChunkIdx !== null) {
                    const ch = chunks[placedChunkIdx];
                    const tile = document.createElement('button');
                    tile.type = 'button';
                    tile.className = 'gr-nt-tile is-placed';
                    tile.dataset.role = ch.role;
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
                const isUsed = placed.includes(chunkIdx);
                const tile = document.createElement('button');
                tile.type = 'button';
                tile.className = `gr-nt-tile ${isUsed ? 'is-used' : ''}`;
                tile.dataset.role = ch.role;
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

            stage.querySelector('#gr-nt-reset-builder').onclick = () => {
                placed = new Array(chunks.length).fill(null);
                checkedState = null;
                drawBuilder();
            };

            stage.querySelector('#gr-nt-check-builder').onclick = () => {
                if (placed.includes(null)) {
                    fbEl.innerHTML = `<div class="gr-nt-feedback err" dir="${dir()}">${u.fillAllSlots}</div>`;
                    return;
                }
                checkedState = placed.map((cIdx, sIdx) => cIdx === sIdx);
                const allOk = checkedState.every(Boolean);
                drawBuilder();
                const freshFb = stage.querySelector('#gr-nt-builder-fb');
                if (allOk) {
                    markStepDone(track.id, 'builder', true);
                    freshFb.innerHTML = `
                        <div class="gr-nt-feedback ok">
                            <div dir="ltr">${fmtMd(b.feedbackDa)}</div>
                            ${showSupport ? `<div class="gr-nt-feedback-l1" dir="${sup.dir}"><span class="gr-nt-tag" style="margin-inline-end:0.4rem;">${sup.ui.tag}</span>${fmtMd(l1.builder.feedback)}</div>` : ''}
                        </div>
                        <button type="button" class="gr-nt-primary-btn" style="margin-top:0.75rem;" id="gr-nt-next-dialog" dir="${dir()}">${u.nextDialog}</button>
                    `;
                    freshFb.querySelector('#gr-nt-next-dialog').onclick = () => {
                        activeStepIdx = 2;
                        render();
                    };
                } else {
                    const firstErrIdx = checkedState.indexOf(false);
                    const okCount = checkedState.filter(Boolean).length;
                    const errSlotLabel = showSupport ? (l1.builder.slotLabels[firstErrIdx] || chunks[firstErrIdx].slotLabelEn) : chunks[firstErrIdx].slotLabelDa;
                    freshFb.innerHTML = `
                        <div class="gr-nt-feedback err" dir="${dir()}">
                            <div>
                                ${okCount > 0 ? `<strong>${okCount} / ${chunks.length}</strong> ${u.slotsOkPrefix} ` : ''}
                                ${u.slotErrHint} <strong>${errSlotLabel}</strong> ${u.slotErrAction}
                            </div>
                        </div>
                    `;
                }
            };
        }

        drawBuilder();
    }

    function renderDialogStep(stage, track, l1) {
        const u = ui();
        const dialogList = Array.isArray(track.dialogs) && track.dialogs.length > 0 ? track.dialogs : [track.dialog];
        let activeDialogIdx = 0;
        const doneMap = (progress[track.id] && typeof progress[track.id].dialogDone === 'object')
            ? { ...progress[track.id].dialogDone }
            : {};

        function drawDialog() {
            const d = dialogList[activeDialogIdx] || dialogList[0];
            const dL1 = (l1.dialogs && l1.dialogs[activeDialogIdx]) || {
                context: d.contextEn,
                question: d.questionEn,
                keyHint: d.keyHintEn,
                prompt: d.promptEn,
                feedback: d.feedbackEn
            };
            const shuffled = d.options.map((text, idx) => ({ text, isCorrect: idx === d.correct }))
                .sort((a, b) => a.text.localeCompare(b.text));
            let showQuestionL1 = false;
            let answered = false;

            function drawCurrent() {
                const doneCount = Object.values(doneMap).filter(Boolean).length;
                stage.innerHTML = `
                    <div class="gr-nt-dialog-stepper" dir="${dir()}">
                        ${dialogList.map((_, idx) => `
                            <button type="button" class="gr-nt-dialog-pill ${idx === activeDialogIdx ? 'active' : ''} ${doneMap[idx] ? 'is-done' : ''}" data-didx="${idx}">
                                ${doneMap[idx] ? ICONS.check : ''}
                                <span>${u.dialogWord || 'Dialog'} ${idx + 1}</span>
                            </button>
                        `).join('')}
                        <span style="margin-inline-start:auto; font-size:0.78rem; color:#94a3b8;">${doneCount} / ${dialogList.length} ${u.solvedWord || 'løst'}</span>
                    </div>
                    <div class="gr-nt-builder-head">
                        <p class="gr-nt-prompt" dir="${dir()}">${showSupport ? fmtMd(dL1.context) : fmtMd(d.contextDa)}</p>
                        ${showSupport ? `
                            <button type="button" class="gr-nt-meaning-btn" id="gr-nt-toggle-ql1" dir="${sup.dir}">
                                ${showQuestionL1 ? u.hideQuestion : u.showQuestion} (${sup.ui.tag})
                            </button>
                        ` : ''}
                    </div>
                    <div class="gr-nt-dialog-box" dir="ltr">
                        ${d.lines.map(l => `
                            <div class="gr-nt-dialog-line">
                                <span class="gr-nt-dialog-speaker">${l.speaker}:</span>
                                <span>${l.text}</span>
                            </div>
                        `).join('')}
                        ${showSupport && showQuestionL1 ? `
                            <div class="gr-nt-meaning-box" style="margin-top:0.35rem;" dir="${sup.dir}">
                                <span class="gr-nt-tag" style="margin-inline-end:0.45rem;">${sup.ui.tag}</span>
                                <span>»${dL1.question}«</span>
                            </div>
                        ` : ''}
                    </div>
                    ${showSupport ? `
                        <div class="gr-nt-meaning-box" style="background:rgba(15,23,42,0.55); border-color:rgba(203,213,225,0.16); color:#cbd5e1;" dir="${sup.dir}">
                            <span class="gr-nt-tag" style="margin-inline-end:0.45rem;">${u.keyTag}</span>
                            <span>${fmtMd(dL1.keyHint)}</span>
                        </div>
                    ` : ''}
                    <p class="gr-nt-prompt" dir="${dir()}">${showSupport ? fmtMd(dL1.prompt) : fmtMd(d.promptDa)}</p>
                    <div class="gr-nt-opts" id="gr-nt-dialog-opts" dir="ltr"></div>
                    <div id="gr-nt-dialog-fb"></div>
                `;

                stage.querySelectorAll('.gr-nt-dialog-pill').forEach(pBtn => {
                    pBtn.onclick = () => {
                        activeDialogIdx = parseInt(pBtn.dataset.didx, 10);
                        drawDialog();
                    };
                });

                const qBtn = stage.querySelector('#gr-nt-toggle-ql1');
                if (qBtn) {
                    qBtn.onclick = () => {
                        showQuestionL1 = !showQuestionL1;
                        drawCurrent();
                    };
                }

                const optsEl = stage.querySelector('#gr-nt-dialog-opts');
                const fbEl = stage.querySelector('#gr-nt-dialog-fb');

                shuffled.forEach(opt => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'gr-nt-opt-btn';
                    btn.textContent = opt.text;
                    btn.disabled = answered;
                    btn.onclick = () => {
                        answered = true;
                        optsEl.querySelectorAll('button').forEach(b => b.disabled = true);
                        if (opt.isCorrect) {
                            btn.classList.add('is-correct');
                            doneMap[activeDialogIdx] = true;
                            markStepDone(track.id, 'dialogDone', doneMap);
                            markStepDone(track.id, 'dialog', true);
                            const hasMore = activeDialogIdx < dialogList.length - 1;
                            fbEl.innerHTML = `
                                <div class="gr-nt-feedback ok">
                                    <div dir="ltr">${fmtMd(d.feedbackDa)}</div>
                                    ${showSupport ? `
                                        <div class="gr-nt-feedback-l1" dir="${sup.dir}">
                                            ${dL1.question ? `<div style="margin-bottom:0.35rem; color:#cbd5e1;"><span class="gr-nt-tag" style="margin-inline-end:0.4rem;">${sup.ui.tag}</span>${d.lines[0].speaker}: »${dL1.question}«</div>` : ''}
                                            <div><span class="gr-nt-tag" style="margin-inline-end:0.4rem;">${sup.ui.tag}</span>${fmtMd(dL1.feedback)}</div>
                                        </div>
                                    ` : ''}
                                </div>
                                <button type="button" class="gr-nt-primary-btn" style="margin-top:0.75rem;" id="gr-nt-next-dlg" dir="${dir()}">
                                    ${hasMore ? `${u.nextDialogBtn || 'Næste dialog'} (${activeDialogIdx + 2} / ${dialogList.length}) →` : u.nextPersonal}
                                </button>
                            `;
                            fbEl.querySelector('#gr-nt-next-dlg').onclick = () => {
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
                                <div class="gr-nt-feedback err">
                                    <div dir="ltr">${fmtMd(d.feedbackDa)}</div>
                                    ${showSupport ? `
                                        <div class="gr-nt-feedback-l1" dir="${sup.dir}">
                                            ${dL1.question ? `<div style="margin-bottom:0.35rem; color:#cbd5e1;"><span class="gr-nt-tag" style="margin-inline-end:0.4rem;">${sup.ui.tag}</span>${d.lines[0].speaker}: »${dL1.question}«</div>` : ''}
                                            <div><span class="gr-nt-tag" style="margin-inline-end:0.4rem;">${sup.ui.tag}</span>${fmtMd(dL1.feedback)}</div>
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

    function renderPersonalStep(stage, track, l1) {
        const u = ui();
        const p = track.personal;
        const saved = (progress[track.id] && typeof progress[track.id].personal === 'object')
            ? progress[track.id].personal
            : { v1: '', v2: '' };

        stage.innerHTML = `
            <p class="gr-nt-prompt" dir="${dir()}">${showSupport ? fmtMd(l1.personal.prompt) : fmtMd(p.promptDa)}</p>
            <div class="gr-nt-personal-sentence" dir="ltr">
                <span>${p.prefix}</span>
                <input type="text" class="gr-nt-personal-input" id="gr-nt-in1" value="${saved.v1 || ''}" placeholder="..." />
                <span>${p.middle}</span>
                <input type="text" class="gr-nt-personal-input" id="gr-nt-in2" value="${saved.v2 || ''}" placeholder="..." />
                <span>${p.suffix}</span>
            </div>
            <div class="gr-nt-chip-row" dir="ltr">
                <span class="gr-nt-chip-lbl" dir="${dir()}">${u.field1}</span>
                ${p.chips1.map(c => `<button type="button" class="gr-nt-starter-chip" data-target="1">${c}</button>`).join('')}
            </div>
            <div class="gr-nt-chip-row" dir="ltr">
                <span class="gr-nt-chip-lbl" dir="${dir()}">${u.field2}</span>
                ${p.chips2.map(c => `<button type="button" class="gr-nt-starter-chip" data-target="2">${c}</button>`).join('')}
            </div>
            ${showSupport ? `<p class="gr-nt-intro-l1" dir="${sup.dir}"><span class="gr-nt-tag" style="margin-inline-end:0.4rem;">${sup.ui.tag}</span>${fmtMd(l1.personal.hint)}</p>` : ''}
            <button type="button" class="gr-nt-primary-btn" id="gr-nt-save-personal" dir="${dir()}">${u.saveSentence}</button>
            <div id="gr-nt-personal-fb"></div>
        `;

        const in1 = stage.querySelector('#gr-nt-in1');
        const in2 = stage.querySelector('#gr-nt-in2');
        const fbEl = stage.querySelector('#gr-nt-personal-fb');

        stage.querySelectorAll('.gr-nt-starter-chip').forEach(btn => {
            btn.onclick = () => {
                if (btn.dataset.target === '1') in1.value = btn.textContent;
                else in2.value = btn.textContent;
            };
        });

        stage.querySelector('#gr-nt-save-personal').onclick = () => {
            const v1 = in1.value.trim();
            const v2 = in2.value.trim();
            if (!v1 || !v2) {
                fbEl.innerHTML = `<div class="gr-nt-feedback err" dir="${dir()}">${u.fillBothFields}</div>`;
                return;
            }
            markStepDone(track.id, 'personal', { v1, v2 });
            const l1Part1 = (l1.personal.chips1 && l1.personal.chips1[v1]) || v1;
            const l1Part2 = (l1.personal.chips2 && l1.personal.chips2[v2]) || v2;
            const fullL1 = `${l1.personal.prefix}${l1Part1}${l1.personal.middle}${l1Part2}${l1.personal.suffix}`;
            fbEl.innerHTML = `
                <div class="gr-nt-feedback ok">
                    <div dir="ltr">${u.savedPrefix} <strong>${p.prefix}${v1}${p.middle}${v2}${p.suffix}</strong></div>
                    ${showSupport ? `
                        <div class="gr-nt-feedback-l1" dir="${sup.dir}">
                            <span class="gr-nt-tag" style="margin-inline-end:0.45rem;">${sup.ui.tag}</span>
                            <span>${fullL1}</span>
                        </div>
                    ` : ''}
                </div>
                <button type="button" class="gr-nt-primary-btn" style="margin-top:0.75rem;" id="gr-nt-back-overview" dir="${dir()}">${u.backOverview}</button>
            `;
            fbEl.querySelector('#gr-nt-back-overview').onclick = () => {
                activeTrackId = null;
                render();
            };
        };
    }

    function render() {
        if (!activeTrackId) {
            renderOverview();
        } else {
            const track = TRACKS.find(t => t.id === activeTrackId);
            if (track) renderTrackDetail(track);
            else renderOverview();
        }
    }

    render();
}
