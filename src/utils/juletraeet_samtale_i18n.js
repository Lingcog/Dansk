/**
 * juletraeet_samtale_i18n.js
 * 18-language aggregator for "Juletræet med sin pynt" – Samtalebyggeren.
 */
import { juletraeetSamtaleEn } from './juletraeet_samtale_i18n_en.js';
import { juletraeetSamtaleG1 } from './juletraeet_samtale_i18n_g1.js';
import { juletraeetSamtaleG2 } from './juletraeet_samtale_i18n_g2.js';
import { juletraeetSamtaleG3 } from './juletraeet_samtale_i18n_g3.js';
import { juletraeetSamtaleG4 } from './juletraeet_samtale_i18n_g4.js';

const ALL = {
    en: juletraeetSamtaleEn,
    ...juletraeetSamtaleG1,
    ...juletraeetSamtaleG2,
    ...juletraeetSamtaleG3,
    ...juletraeetSamtaleG4
};

export function getJuletraeetSamtaleT(lang) {
    if (!lang || lang === 'da') return null;
    return ALL[lang] || ALL.en;
}
