/**
 * KlodsHansNutidenWorkshop.js
 *
 * Underflade efter Del 3 i H.C. Andersens "Klods-Hans": "Fra eventyr til nutiden"
 * - Understøtter både A1 · Let og A2 · Mellem med separate fremskridt i localStorage
 * - 9 realistiske hverdags-personer (3 fra Del 1, 3 fra Del 2, 3 fra Del 3) + 45 hverdagsdialoger pr. niveau
 * - 4 stilladserede værkstedstrin pr. person (Skift kulissen, Byg sætningen, 5 mini-dialoger, Din egen sætning)
 * - Genbruger det nordiske værksteds-layout fra GrantraeetNutidenWorkshop
 */

import { renderNutidenWorkshop } from './GrantraeetNutidenWorkshop.js';
import {
    KLODS_HANS_NUTIDEN_UI_DA,
    KLODS_HANS_NUTIDEN_UI_EN,
    KLODS_HANS_NUTIDEN_BACKPACK,
    KLODS_HANS_NUTIDEN_TRACKS
} from '../data/klods_hans_nutiden_data.js';
import {
    KLODS_HANS_NUTIDEN_A2_UI_DA,
    KLODS_HANS_NUTIDEN_A2_UI_EN,
    KLODS_HANS_NUTIDEN_A2_BACKPACK,
    KLODS_HANS_NUTIDEN_A2_TRACKS
} from '../data/klods_hans_nutiden_a2_data.js';

export function renderKlodsHansNutidenWorkshop(container, level = 'a1') {
    const isA2 = level === 'a2';
    return renderNutidenWorkshop(container, {
        storageKey: isA2 ? 'kh_nutiden_a2_workshop_v1' : 'kh_nutiden_workshop_v1',
        uiDa: isA2 ? KLODS_HANS_NUTIDEN_A2_UI_DA : KLODS_HANS_NUTIDEN_UI_DA,
        uiEn: isA2 ? KLODS_HANS_NUTIDEN_A2_UI_EN : KLODS_HANS_NUTIDEN_UI_EN,
        backpack: isA2 ? KLODS_HANS_NUTIDEN_A2_BACKPACK : KLODS_HANS_NUTIDEN_BACKPACK,
        tracks: isA2 ? KLODS_HANS_NUTIDEN_A2_TRACKS : KLODS_HANS_NUTIDEN_TRACKS,
        useGrantraeetBundles: false,
        showPartFilter: true
    });
}
