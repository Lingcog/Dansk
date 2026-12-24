/**
 * KlodsHansNutidenWorkshop.js
 *
 * Underflade efter Del 3 i H.C. Andersens "Klods-Hans": "Fra eventyr til nutiden"
 * - 3 realistiske hverdags-personer fra Del 1 (A1): Amira, Yusuf, Sara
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

export function renderKlodsHansNutidenWorkshop(container) {
    return renderNutidenWorkshop(container, {
        storageKey: 'kh_nutiden_workshop_v1',
        uiDa: KLODS_HANS_NUTIDEN_UI_DA,
        uiEn: KLODS_HANS_NUTIDEN_UI_EN,
        backpack: KLODS_HANS_NUTIDEN_BACKPACK,
        tracks: KLODS_HANS_NUTIDEN_TRACKS,
        useGrantraeetBundles: false,
        showPartFilter: false
    });
}
