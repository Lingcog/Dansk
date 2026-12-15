/**
 * KlodsHansVisualSentence1Lab.js
 *
 * Visuel klik-ramme til Sætning 1 i H.C. Andersens "Klods-Hans" (Scene 1: På bondegården):
 * »Ude på landet var der en gammel gård, og i den var der en gammel far, som havde tre sønner, der var så kloge.«
 *
 * Design:
 * - Hybrid-princip: Konkrete indholdsord vises med separate eventyr-billeder;
 *   tid, reference, relation og grad får et ordløst diagram-lag oven på billedet.
 * - Ingen emojis, ingen oplæsning, ingen meta-forklaringer, ingen bund-opgaver.
 * - Kun stramme monokrome SVG-ikoner og rene kontrast-billeder.
 */

import { GRANTRAEET_VISUAL_NODES } from './GrantraeetVisualLab.js';
import { SMOK_WAWELSKI_VISUAL_NODES } from './SmokWawelskiVisualLab.js';
import { BAZYLISZEK_VISUAL_NODES } from './BazyliszekVisualLab.js';
import { LECH_CZECH_RUS_VISUAL_NODES } from './LechCzechRusVisualLab.js';

// ============================================================================
// MONOKROME SVG-IKONER (Stram, redaktionel stil — nul emojis)
// ============================================================================
const ICON_EYE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
const ICON_CLOSE = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
const ICON_NOT_EQUAL = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="5" y1="9" x2="19" y2="9"/><line x1="5" y1="15" x2="19" y2="15"/><line x1="17" y1="4" x2="7" y2="20"/></svg>`;
const ICON_DOT_SOLID = `<svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><circle cx="6" cy="6" r="5"/></svg>`;
const ICON_DOT_RING = `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="6" cy="6" r="4.5"/></svg>`;
const ICON_REF_LOOP = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`;
const ICON_CLOCK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 8.5 14"/></svg>`;
const ICON_LINK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="12" r="3"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="12" r="2.5"/><circle cx="19" cy="18" r="2.5"/><line x1="8" y1="11" x2="16.5" y2="6.5"/><line x1="8" y1="12" x2="16.5" y2="12"/><line x1="8" y1="13" x2="16.5" y2="17.5"/></svg>`;
const ICON_BARS = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="20" x2="6" y2="14"/><line x1="12" y1="20" x2="12" y2="9"/><line x1="18" y1="20" x2="18" y2="4"/></svg>`;
const ICON_HOME = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>`;
const ICON_LANDSCAPE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18c4-5 7-5 11-1 2.5-2.5 4.5-2.5 7 1"/><circle cx="17.5" cy="7.5" r="2.5"/></svg>`;
const ICON_PERSON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/></svg>`;
const ICON_CROWN = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18h18l-2-10-4.5 4L12 5l-2.5 7L5 8l-2 10Z"/></svg>`;
const ICON_SPEECH = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/></svg>`;
const ICON_CALENDAR = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/></svg>`;
const ICON_SEARCH = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>`;
const ICON_TROPHY = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v6a5 5 0 0 1-10 0V4Z"/></svg>`;

// ============================================================================
// VISUELLE KORT FOR SÆTNING 1
// ============================================================================
export const SENTENCE_1_VISUAL_NODES = [
    {
        id: 'ude_paa_landet',
        icon: ICON_LANDSCAPE,
        chipLabel: 'Ude på landet',
        matchTokens: ['ude', 'på', 'landet', 'land'],
        leftTitle: 'Ude på landet',
        leftImg: 'assets/klods_hans_s1/ude_landet.jpg',
        rightTitle: 'Inde i byen',
        rightImg: 'assets/klods_hans_s1/inde_byen.jpg',
        vrimmelSpot: { x: 22, y: 26, radius: 14, label: 'Ude på landet' }
    },
    {
        id: 'var_der',
        icon: ICON_CLOCK,
        chipLabel: 'var der',
        matchTokens: ['var', 'der', 'være'],
        leftTitle: 'var der (dengang)',
        leftImg: 'assets/klods_hans_s1/var_der_dengang.jpg',
        rightTitle: 'ingen (0)',
        rightImg: 'assets/klods_hans_s1/var_der_tom.jpg',
        vrimmelSpot: { x: 20, y: 32, radius: 14, label: 'var der' }
    },
    {
        id: 'gammel_gaard',
        icon: ICON_HOME,
        chipLabel: 'en gammel gård',
        matchTokens: ['gammel_1'],
        leftTitle: 'Gammel (gård)',
        leftImg: 'assets/klods_hans_s1/gammel_gaard.jpg',
        rightTitle: 'Ny (bygning)',
        rightImg: 'assets/klods_hans_s1/ny_gaard.jpg',
        vrimmelSpot: { x: 20, y: 32, radius: 14, label: 'Gammel gård' }
    },
    {
        id: 'gaard',
        icon: ICON_HOME,
        chipLabel: 'en gård',
        matchTokens: ['gård', 'en_1'],
        leftTitle: 'En gård',
        leftImg: 'assets/klods_hans_s1/en_gaard.jpg',
        rightTitle: 'Et slot',
        rightImg: 'assets/klods_hans_s1/et_slot.jpg',
        vrimmelSpot: { x: 20, y: 32, radius: 14, label: 'En gård' }
    },
    {
        id: 'i_den',
        icon: ICON_REF_LOOP,
        chipLabel: 'og i den',
        matchTokens: ['og', 'i', 'den'],
        leftTitle: 'i den (i gården)',
        leftImg: 'assets/klods_hans_s1/i_den.jpg',
        rightTitle: 'uden for den',
        rightImg: 'assets/klods_hans_s1/uden_for_den.jpg',
        vrimmelSpot: { x: 20, y: 32, radius: 15, label: 'den = gården' }
    },
    {
        id: 'gammel_far',
        icon: ICON_PERSON,
        chipLabel: 'en gammel far',
        matchTokens: ['gammel_2'],
        leftTitle: 'Gammel (person)',
        leftImg: 'assets/klods_hans_s1/gammel_far.jpg',
        rightTitle: 'Ung (person)',
        rightImg: 'assets/klods_hans_s1/ung_mand.jpg',
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Gammel far' }
    },
    {
        id: 'far_havde_soenner',
        icon: ICON_LINK,
        chipLabel: 'far, som havde tre sønner',
        matchTokens: ['far', 'som', 'havde', 'have', 'tre', 'sønner', 'søn'],
        leftTitle: 'Havde 3 sønner',
        leftImg: 'assets/klods_hans_s1/far_tre_soenner.jpg',
        rightTitle: 'Alene (0)',
        rightImg: 'assets/klods_hans_s1/far_alene.jpg',
        vrimmelSpot: {
            x: 88,
            y: 58,
            radius: 12,
            label: 'Far',
            multiTargets: [
                { x: 38, y: 44, label: '1. søn' },
                { x: 46, y: 44, label: '2. søn' },
                { x: 62, y: 54, label: '3. søn' }
            ]
        }
    },
    {
        id: 'der_var_saa_kloge',
        icon: ICON_BARS,
        chipLabel: 'der var så kloge',
        matchTokens: ['der_rel', 'så', 'kloge', 'klog'],
        leftTitle: 'Så kloge',
        leftImg: 'assets/klods_hans_s1/saa_kloge.jpg',
        rightTitle: 'Ikke klog',
        rightImg: 'assets/klods_hans_s1/ikke_klog.jpg',
        vrimmelSpot: {
            x: 38,
            y: 38,
            radius: 13,
            label: 'Så kloge',
            multiTargets: [
                { x: 52, y: 40, label: '2. søn' },
                { x: 70, y: 55, label: '3. søn' }
            ]
        }
    },
    {
        id: 'storebror',
        icon: ICON_LINK,
        chipLabel: 'storebror',
        matchTokens: ['storebror', 'storebroren'],
        leftTitle: 'Storebror (ældst)',
        leftDiagramType: 'family_top',
        rightTitle: 'Yngre brødre',
        rightDiagramType: 'family_not_top',
        vrimmelSpot: { x: 38, y: 46, radius: 13, label: 'Storebror' }
    },
    {
        id: 'mellembror',
        icon: ICON_LINK,
        chipLabel: 'mellembror',
        matchTokens: ['mellembror', 'mellembroren'],
        leftTitle: 'Mellembror (i midten)',
        leftDiagramType: 'family_middle',
        rightTitle: 'Ældst / yngst',
        rightDiagramType: 'family_not_middle',
        vrimmelSpot: { x: 52, y: 46, radius: 13, label: 'Mellembror' }
    },
    // --- SÆTNING 2 (Del 1): En dag fortalte den gamle far dem: »Kongen har sagt, at hans datter skal finde en mand. Den, som taler bedst, vinder hende.« ---
    {
        id: 'en_dag',
        icon: ICON_CALENDAR,
        chipLabel: 'En dag',
        matchTokens: ['dag', 'en'],
        leftTitle: 'En dag (én bestemt dag)',
        leftDiagramType: 's2_one_day',
        rightTitle: 'Alle dage',
        rightDiagramType: 's2_all_days'
    },
    {
        id: 'fortalte_dem',
        icon: ICON_SPEECH,
        chipLabel: 'fortalte dem',
        matchTokens: ['fortalte', 'fortælle', 'dem', 'de'],
        leftTitle: 'Fortalte dem',
        leftImg: 'assets/klods_hans_s1/far_tre_soenner.jpg',
        rightTitle: 'Tavs / alene',
        rightImg: 'assets/klods_hans_s1/far_alene.jpg',
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Far fortæller' }
    },
    {
        id: 'kongen',
        icon: ICON_CROWN,
        chipLabel: 'Kongen',
        matchTokens: ['kongen', 'konge'],
        leftTitle: 'Kongen',
        leftImg: 'assets/klods_hans_s1/kongen.jpg',
        rightTitle: 'En bonde',
        rightImg: 'assets/klods_hans_s1/gammel_far.jpg'
    },
    {
        id: 'har_sagt',
        icon: ICON_CLOCK,
        chipLabel: 'har sagt, at ...',
        matchTokens: ['har sagt', 'sige', 'sagt', 'har', 'at'],
        leftTitle: 'Har sagt (gælder stadig nu)',
        leftDiagramType: 's2_har_sagt',
        rightTitle: 'Tavs / ingen besked',
        rightDiagramType: 's2_ikke_sagt'
    },
    {
        id: 'hans_datter',
        icon: ICON_REF_LOOP,
        chipLabel: 'hans datter',
        matchTokens: ['hans', 'datter'],
        leftTitle: 'Hans datter (kongens)',
        leftImg: 'assets/klods_hans_s1/prinsessen.jpg',
        rightTitle: 'Sønner',
        rightImg: 'assets/klods_hans_s1/far_tre_soenner.jpg'
    },
    {
        id: 'skal_finde_mand',
        icon: ICON_SEARCH,
        chipLabel: 'skal finde en mand',
        matchTokens: ['skal', 'skulle', 'skal finde', 'finde', 'mand'],
        leftTitle: 'Skal finde en mand',
        leftDiagramType: 's2_finde_mand',
        rightTitle: 'Blive alene',
        rightDiagramType: 's2_blive_alene'
    },
    {
        id: 'taler_bedst',
        icon: ICON_BARS,
        chipLabel: 'Den, som taler bedst',
        matchTokens: ['den', 'som', 'taler', 'tale', 'bedst', 'god'],
        leftTitle: 'Taler bedst (nr. 1)',
        leftDiagramType: 's2_taler_bedst',
        rightTitle: 'Taler dårligst',
        rightDiagramType: 's2_taler_daarligst'
    },
    {
        id: 'vinder_hende',
        icon: ICON_TROPHY,
        chipLabel: 'vinder hende',
        matchTokens: ['vinder', 'vinde', 'hende', 'hun'],
        leftTitle: 'Vinder hende (datteren)',
        leftImg: 'assets/klods_hans_s1/prinsessen.jpg',
        rightTitle: 'Taber (0)',
        rightDiagramType: 's2_taber'
    },
    // --- SÆTNING 3 (Del 1, linje 2): Jeg tager til slottet, sagde storebror stolt. Jeg kan tale om store og komplicerede ting. Jeg er meget klog! ---
    {
        id: 'tager_til_slottet',
        icon: ICON_CROWN,
        chipLabel: 'tager til slottet',
        matchTokens: ['jeg', 'tager', 'tage', 'til', 'slottet', 'slot'],
        leftTitle: 'Tager til slottet',
        leftImg: 'assets/klods_hans_s1/et_slot.jpg',
        vrimmelSpot: { x: 59, y: 28, radius: 13, label: 'Slottet' }
    },
    {
        id: 'sagde_stolt',
        icon: ICON_SPEECH,
        chipLabel: 'sagde ... stolt',
        matchTokens: ['sagde', 'sige', 'stolt'],
        leftTitle: 'Sagde stolt',
        leftDiagramType: 's3_stolt',
        rightTitle: 'Genert / stille',
        rightDiagramType: 's3_genert',
        vrimmelSpot: { x: 38, y: 46, radius: 13, label: 'Storebror' }
    },
    {
        id: 'kan_tale',
        icon: ICON_SPEECH,
        chipLabel: 'kan tale om',
        matchTokens: ['kan tale', 'tale', 'kan', 'om'],
        leftTitle: 'Kan tale om (evne)',
        leftDiagramType: 's3_kan_tale',
        rightTitle: 'Tavs / kan ikke',
        rightDiagramType: 's2_ikke_sagt',
        vrimmelSpot: { x: 38, y: 46, radius: 13, label: 'Storebror taler' }
    },
    {
        id: 'store_komplicerede',
        icon: ICON_BARS,
        chipLabel: 'store og komplicerede',
        matchTokens: ['store', 'stor', 'og', 'komplicerede', 'kompliceret', 'ting'],
        leftTitle: 'Store & komplicerede',
        leftDiagramType: 's3_kompliceret',
        rightTitle: 'Lille & enkelt',
        rightDiagramType: 's3_enkelt'
    },
    {
        id: 'meget_klog',
        icon: ICON_BARS,
        chipLabel: 'meget klog',
        matchTokens: ['er', 'være', 'meget', 'klog'],
        leftTitle: 'Meget klog',
        leftImg: 'assets/klods_hans_s1/saa_kloge.jpg',
        rightTitle: 'Ikke klog',
        rightImg: 'assets/klods_hans_s1/ikke_klog.jpg',
        vrimmelSpot: { x: 38, y: 38, radius: 13, label: 'Meget klog' }
    },
    // --- SÆTNING 4 (Del 1, linje 3): Da trådte mellembror frem og smilede: Og jeg vil også gå! Jeg kender mange sange. Ja, jeg er altid glad og god til at synge! ---
    {
        id: 'traadte_frem',
        icon: ICON_PERSON,
        chipLabel: 'trådte frem',
        matchTokens: ['da', 'trådte', 'træde', 'frem'],
        leftTitle: 'Trådte frem',
        leftDiagramType: 's4_frem',
        rightTitle: 'Trådte tilbage',
        rightDiagramType: 's4_tilbage',
        vrimmelSpot: { x: 46, y: 44, radius: 13, label: 'Mellembror' }
    },
    {
        id: 'glad_smilede',
        icon: ICON_PERSON,
        chipLabel: 'smilede / glad',
        matchTokens: ['smilede', 'smile', 'glad'],
        leftTitle: 'Glad & smilende',
        leftDiagramType: 's4_glad',
        rightTitle: 'Ked af det',
        rightDiagramType: 's4_ked',
        vrimmelSpot: { x: 46, y: 44, radius: 13, label: 'Smiler' }
    },
    {
        id: 'vil_ogsaa_gaa',
        icon: ICON_LINK,
        chipLabel: 'vil også gå',
        matchTokens: ['og', 'jeg', 'vil', 'ville', 'også', 'ogsaa', 'gå'],
        leftTitle: 'Vil også gå (+1)',
        leftDiagramType: 's4_ogsaa',
        rightTitle: 'Kun én går',
        rightDiagramType: 's4_kun_en',
        vrimmelSpot: { x: 46, y: 44, radius: 13, label: 'Mellembror vil også' }
    },
    {
        id: 'mange_sange',
        icon: ICON_BARS,
        chipLabel: 'sange / at synge',
        matchTokens: ['kender', 'kende', 'mange', 'sange', 'sang', 'synge'],
        leftTitle: 'Synger sange',
        leftImg: 'assets/klods_hans_s1/synger_sange.jpg',
        rightTitle: 'Ingen sange (0)',
        rightDiagramType: 's4_ingen_sange',
        vrimmelSpot: { x: 46, y: 44, radius: 13, label: 'Synger' }
    },
    {
        id: 'altid',
        icon: ICON_CALENDAR,
        chipLabel: 'altid',
        matchTokens: ['altid'],
        leftTitle: 'Altid (100 %)',
        leftDiagramType: 's2_all_days',
        rightTitle: 'Aldrig (0 %)',
        rightDiagramType: 's4_aldrig'
    },
    {
        id: 'god_til',
        icon: ICON_TROPHY,
        chipLabel: 'god til at synge',
        matchTokens: ['er', 'være', 'god', 'til', 'at', 'synge'],
        leftTitle: 'God til (rammer plet)',
        leftDiagramType: 's4_god_til',
        rightTitle: 'Ikke god til',
        rightDiagramType: 's4_svaer'
    },
    // --- SÆTNING 5–6 (Del 1) ---
    {
        id: 'raabte',
        icon: ICON_SPEECH,
        chipLabel: 'råbte',
        matchTokens: ['råbte', 'råbe'],
        leftTitle: 'Råbte (højt!)',
        leftDiagramType: 's5_raabte',
        rightTitle: 'Hviskede (stille)',
        rightDiagramType: 's5_hviskede',
        vrimmelSpot: { x: 68, y: 48, radius: 13, label: 'Klods-Hans råber' }
    },
    {
        id: 'klods_hans_yngst',
        icon: ICON_PERSON,
        chipLabel: 'Klods-Hans (klodset)',
        matchTokens: ['klods-hans'],
        leftTitle: 'Klods-Hans (klodset)',
        leftImg: 'assets/klods_hans_s1/klodset.jpg',
        vrimmelSpot: { x: 62, y: 52, radius: 13, label: 'Klods-Hans' }
    },
    {
        id: 'hest_vs_ged',
        icon: ICON_REF_LOOP,
        chipLabel: 'ingen hest, men min ged',
        matchTokens: ['jeg', 'har', 'have', 'ingen', 'hest', 'men', 'tager', 'tage', 'min', 'ged'],
        leftTitle: 'Min ged (har)',
        leftImg: 'assets/klods_hans_s1/ged.jpg',
        rightTitle: 'Ingen hest (0)',
        rightImg: 'assets/klods_hans_s1/hest.jpg',
        vrimmelSpot: { x: 72, y: 66, radius: 14, label: 'Geden' }
    },
    // --- SÆTNING 6 (Del 1, linje 5): Faren rystede på hovedet og svarede: Tag du bare geden, Klods-Hans. ---
    {
        id: 'rystede_paa_hovedet',
        icon: ICON_PERSON,
        chipLabel: 'rystede på hovedet',
        matchTokens: ['rystede', 'ryste', 'på', 'hovedet', 'hoved'],
        leftTitle: 'Rystede på hovedet (nej / tvivl)',
        leftDiagramType: 's6_ryste_hoved',
        rightTitle: 'Nikkede (ja / enig)',
        rightDiagramType: 's6_nikke',
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Faren' }
    },
    {
        id: 'svarede',
        icon: ICON_SPEECH,
        chipLabel: 'svarede',
        matchTokens: ['svarede', 'svare', 'og'],
        leftTitle: 'Svarede (retur)',
        leftDiagramType: 's6_svarede',
        rightTitle: 'Tavs (intet svar)',
        rightDiagramType: 's2_ikke_sagt',
        vrimmelSpot: { x: 88, y: 58, radius: 13, label: 'Faren svarer' }
    },
    // --- NYE HUMOR-SÆTNINGER I DEL 1 (Linje 4–8) ---
    {
        id: 'tredje_bror',
        icon: ICON_LINK,
        chipLabel: 'den tredje bror',
        matchTokens: ['kom', 'komme', 'tredje', 'bror', 'brødre'],
        leftTitle: 'Den tredje bror (yngst)',
        leftDiagramType: 'family_bottom',
        rightTitle: 'De to ældste',
        rightDiagramType: 'family_not_bottom',
        vrimmelSpot: { x: 68, y: 48, radius: 13, label: 'Tredje bror' }
    },
    {
        id: 'ingen_regnede_med',
        icon: ICON_PERSON,
        chipLabel: 'ingen regnede ham med',
        matchTokens: ['ingen', 'regnede', 'regne'],
        leftTitle: 'Udenfor (ikke regnet med)',
        leftDiagramType: 's7_udenfor',
        rightTitle: 'Alle 3 med sammen',
        rightDiagramType: 's7_alle_med',
        vrimmelSpot: { x: 68, y: 48, radius: 13, label: 'Ikke regnet med' }
    },
    {
        id: 'lo_hoejt',
        icon: ICON_SPEECH,
        chipLabel: 'lo højt af ham',
        matchTokens: ['lo', 'le', 'højt', 'høj'],
        leftTitle: 'Lo højt (grinede)',
        leftDiagramType: 's7_lo',
        rightTitle: 'Alvorlig / tavs',
        rightDiagramType: 's3_genert',
        vrimmelSpot: { x: 42, y: 45, radius: 14, label: 'Brødrene ler' }
    },
    {
        id: 'red_af_sted',
        icon: ICON_LANDSCAPE,
        chipLabel: 'red af sted på fine heste',
        matchTokens: ['red', 'ride', 'af sted', 'fine', 'fin', 'heste', 'hest', 'giv', 'give'],
        leftTitle: 'Red af sted på heste',
        leftImg: 'assets/klods_hans_s1/hest.jpg',
        rightTitle: 'Blev stående (0)',
        rightDiagramType: 's5_giver_op',
        vrimmelSpot: { x: 44, y: 52, radius: 14, label: 'Fine heste' }
    },
    {
        id: 'blive_gift',
        icon: ICON_TROPHY,
        chipLabel: 'lyst til at blive gift',
        matchTokens: ['lyst', 'blive gift', 'gift', 'vil have'],
        leftTitle: 'Blive gift (par)',
        leftDiagramType: 's2_finde_mand',
        rightTitle: 'Blive alene',
        rightDiagramType: 's2_blive_alene'
    },
    {
        id: 'tager_alligevel',
        icon: ICON_BARS,
        chipLabel: 'hvis ... alligevel!',
        matchTokens: ['hvis', 'alligevel'],
        leftTitle: 'Alligevel (trods nej!)',
        leftDiagramType: 's5_proever',
        rightTitle: 'Stopper ved nej',
        rightDiagramType: 's6_forbud',
        vrimmelSpot: { x: 62, y: 52, radius: 13, label: 'Klods-Hans' }
    },
    {
        id: 'kan_baere',
        icon: ICON_PERSON,
        chipLabel: 'ged / geden',
        matchTokens: ['tager', 'tage', 'ged', 'geden'],
        leftTitle: 'En ged',
        leftImg: 'assets/klods_hans_s1/ged.jpg',
        vrimmelSpot: { x: 72, y: 66, radius: 14, label: 'Geden' }
    },
    {
        id: 'min_egen',
        icon: ICON_LINK,
        chipLabel: 'min egen',
        matchTokens: ['egen'],
        leftTitle: 'Min egen (ejer selv)',
        leftDiagramType: 's8_egen',
        rightTitle: 'En andens',
        rightDiagramType: 's8_andens',
        vrimmelSpot: { x: 72, y: 66, radius: 14, label: 'Min egen ged' }
    },
    {
        id: 'baere_mig',
        icon: ICON_BARS,
        chipLabel: 'kan godt bære mig',
        matchTokens: ['bære'],
        leftTitle: 'Kan bære (stærk nok)',
        leftDiagramType: 's8_baere',
        rightTitle: 'Kan ikke bære (for tung)',
        rightDiagramType: 's8_for_tung',
        vrimmelSpot: { x: 72, y: 64, radius: 14, label: 'Bærer ham' }
    },
    {
        id: 'sprang_op',
        icon: ICON_TROPHY,
        chipLabel: 'sprang op på geden',
        matchTokens: ['sprang', 'springe'],
        leftTitle: 'Sprang op (hurtigt hop)',
        leftDiagramType: 's8_sprang',
        rightTitle: 'Blev nede på jorden',
        rightDiagramType: 's8_blev_nede',
        vrimmelSpot: { x: 68, y: 50, radius: 14, label: 'Sprang op!' }
    },
    {
        id: 'her_kommer_jeg',
        icon: ICON_LANDSCAPE,
        chipLabel: 'Her kommer jeg!',
        matchTokens: ['kommer', 'komme'],
        leftTitle: 'Her kommer jeg! (frem)',
        leftDiagramType: 's8_kommer',
        rightTitle: 'Går væk / gemmer sig',
        rightDiagramType: 's8_gaar_vaek',
        vrimmelSpot: { x: 68, y: 48, radius: 14, label: 'Her kommer jeg!' }
    },
    {
        id: 'red_ud_ad_vejen',
        icon: ICON_LANDSCAPE,
        chipLabel: 'red ud ad vejen',
        matchTokens: ['red', 'ride', 'vejen', 'vej'],
        leftTitle: 'Red ud ad vejen',
        leftImg: 'assets/klods_hans_s1/klods_hans.jpg',
        rightTitle: 'Stod stille',
        rightDiagramType: 's5_giver_op',
        vrimmelSpot: { x: 70, y: 58, radius: 15, label: 'Ud ad vejen' }
    }
];

export function findSentence2NodeByToken(token) {
    if (!token) return null;
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();

    if (rawText === 'gamle' || rawText === 'far' || rawKey === 'gammel' || rawKey === 'far') {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'gammel_far') || null;
    }

    const s2Ids = ['en_dag', 'fortalte_dem', 'kongen', 'har_sagt', 'hans_datter', 'skal_finde_mand', 'taler_bedst', 'vinder_hende'];
    for (const id of s2Ids) {
        const node = SENTENCE_1_VISUAL_NODES.find(n => n.id === id);
        if (node && (node.matchTokens.includes(rawText) || node.matchTokens.includes(rawKey))) {
            return node;
        }
    }
    return null;
}

export function findDel1VisualNodeByToken(lineIndex, token) {
    if (!token) return null;
    if (lineIndex === 1) return findSentence2NodeByToken(token);
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();

    const lineNodeMap = {
        2: ['storebror', 'tager_til_slottet', 'sagde_stolt', 'kan_tale', 'store_komplicerede', 'meget_klog'],
        3: ['mellembror', 'traadte_frem', 'glad_smilede', 'vil_ogsaa_gaa', 'mange_sange', 'altid', 'god_til'],
        4: ['tredje_bror', 'ingen_regnede_med', 'der_var_saa_kloge', 'klods_hans_yngst'],
        5: ['storebror', 'mellembror', 'klods_hans_yngst', 'vil_ogsaa_gaa', 'raabte', 'lo_hoejt', 'red_af_sted'],
        6: ['gammel_far', 'red_af_sted', 'raabte', 'blive_gift', 'tager_alligevel'],
        7: ['gammel_far', 'rystede_paa_hovedet', 'svarede', 'hest_vs_ged', 'kan_tale', 'der_var_saa_kloge', 'tredje_bror'],
        8: ['min_egen', 'baere_mig', 'sprang_op', 'raabte', 'her_kommer_jeg', 'red_ud_ad_vejen', 'mange_sange', 'kan_baere']
    };
    const ids = lineNodeMap[lineIndex];
    if (!ids) return null;

    if ((lineIndex === 6 || lineIndex === 7) && (rawText === 'faren' || rawText === 'far' || rawKey === 'far')) {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'gammel_far') || null;
    }
    if (lineIndex === 4 && (rawText === 'ikke' || rawText === 'klog' || rawKey === 'klog')) {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'der_var_saa_kloge') || null;
    }
    if (lineIndex === 4 && (rawText === 'kaldte' || rawKey === 'kalde')) {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'klods_hans_yngst') || null;
    }
    if (lineIndex === 7 && (rawText === 'får' || rawText === 'ingen' || rawText === 'hest' || rawKey === 'hest')) {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'hest_vs_ged') || null;
    }
    if (lineIndex === 7 && (rawText === 'kan' || rawText === 'ikke' || rawText === 'tale' || rawKey === 'tale')) {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'kan_tale') || null;
    }
    if (lineIndex === 8 && (rawText === 'sang' || rawKey === 'synge')) {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'mange_sange') || null;
    }

    for (const id of ids) {
        const node = SENTENCE_1_VISUAL_NODES.find(n => n.id === id);
        if (node && (node.matchTokens.includes(rawText) || node.matchTokens.includes(rawKey))) {
            return node;
        }
    }
    return null;
}

export function findVisualNodeForBrotherToken(token) {
    if (!token) return null;
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();
    if (rawText === 'storebror' || rawKey === 'storebror') {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'storebror') || null;
    }
    if (rawText === 'mellembror' || rawKey === 'mellembror') {
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'mellembror') || null;
    }
    return null;
}

// ============================================================================
// VISUELLE KORT FOR SCENE 2 (På landevejen til slottet — 100 % visuel/diagram-dækning, nul ordopslag)
// ============================================================================
export const SCENE_2_VISUAL_NODES = [
    {
        id: 's2_doed_krage',
        icon: ICON_SEARCH,
        chipLabel: 'en død krage',
        matchTokens: ['død', 'krage'],
        leftTitle: 'En død krage (fund 1)',
        leftImg: 'assets/klods_hans_s2/krage.jpg',
        rightTitle: 'Fin gave fra slottet',
        rightImg: 'assets/klods_hans_s1/et_slot.jpg',
        vrimmelSpot: { x: 81, y: 20, radius: 13, label: 'En død krage' }
    },
    {
        id: 's2_gammel_traesko',
        icon: ICON_SEARCH,
        chipLabel: 'en gammel træsko',
        matchTokens: ['træsko', 'gammel'],
        leftTitle: 'En gammel træsko (fund 2)',
        leftImg: 'assets/klods_hans_s2/traesko.jpg',
        rightTitle: 'Nyt og fint',
        rightImg: 'assets/klods_hans_s1/et_slot.jpg',
        vrimmelSpot: { x: 19, y: 88, radius: 13, label: 'En gammel træsko' }
    },
    {
        id: 's2_mudder_groeften',
        icon: ICON_SEARCH,
        chipLabel: 'mudder fra grøften',
        matchTokens: ['mudder', 'grøften', 'grøft'],
        leftTitle: 'Mudder fra grøften (fund 3)',
        leftImg: 'assets/klods_hans_s2/mudder.jpg',
        rightTitle: 'Et fint slot',
        rightImg: 'assets/klods_hans_s1/et_slot.jpg',
        vrimmelSpot: { x: 23, y: 82, radius: 14, label: 'Mudder fra grøften' }
    },
    {
        id: 's2_fineste_slags',
        icon: ICON_CROWN,
        chipLabel: 'den fineste slags',
        matchTokens: ['fineste', 'fin', 'slags'],
        leftTitle: 'Den fineste slags (stolt!)',
        leftImg: 'assets/klods_hans_s2/fineste_slags.jpg',
        rightTitle: 'Almindeligt mudder i grøften',
        rightImg: 'assets/klods_hans_s2/mudder.jpg',
        vrimmelSpot: { x: 23, y: 82, radius: 14, label: 'Den fineste slags!' }
    },
    {
        id: 's2_fyldte_lommen',
        icon: ICON_SEARCH,
        chipLabel: 'fyldte han lommen',
        matchTokens: ['fyldte', 'fylde', 'lommen', 'lomme'],
        leftTitle: 'Fyldte lommen (helt fuld)',
        leftImg: 'assets/klods_hans_s2/fyldt_lomme.jpg',
        rightTitle: 'Tom lomme (intet i)',
        rightImg: 'assets/klods_hans_s2/tom_lomme.jpg',
        vrimmelSpot: { x: 74, y: 54, radius: 14, label: 'Fyldte lommen' }
    },
    {
        id: 's2_to_broedre',
        icon: ICON_PERSON,
        chipLabel: 'De to brødre',
        matchTokens: ['de', 'to', 'brødre', 'brødrene', 'bror', 'deres'],
        leftTitle: 'De to brødre (foran)',
        leftImg: 'assets/klods_hans_s2/broedre_foran.jpg',
        rightTitle: 'Klods-Hans alene (bagefter)',
        rightImg: 'assets/klods_hans_s2/klods_hans_ged.jpg',
        vrimmelSpot: { x: 38, y: 50, radius: 15, label: 'De to brødre' }
    },
    {
        id: 's2_foran_heste',
        icon: ICON_LANDSCAPE,
        chipLabel: 'red foran på heste',
        matchTokens: ['red', 'ride', 'foran', 'på', 'heste', 'hest'],
        leftTitle: 'Foran på heste',
        leftImg: 'assets/klods_hans_s2/broedre_foran.jpg',
        rightTitle: 'Bagefter på ged',
        rightImg: 'assets/klods_hans_s2/klods_hans_ged.jpg',
        vrimmelSpot: { x: 38, y: 55, radius: 15, label: 'Foran på heste' }
    },
    {
        id: 's2_talte_ikke',
        icon: ICON_SPEECH,
        chipLabel: 'talte ikke',
        matchTokens: ['talte', 'tale', 'ikke'],
        leftTitle: 'Talte ikke (helt stille)',
        leftDiagramType: 's2_ikke_sagt',
        rightTitle: 'Taler højt',
        rightDiagramType: 's3_kan_tale',
        vrimmelSpot: { x: 42, y: 48, radius: 14, label: 'Stille på vejen' }
    },
    {
        id: 's2_for_aarsag',
        icon: ICON_LINK,
        chipLabel: 'for / og / så (sammenhæng)',
        matchTokens: ['for', 'og', 'så'],
        leftTitle: 'Årsag & sammenhæng (A → B)',
        leftDiagramType: 's2_cause_for',
        rightTitle: 'Uden sammenhæng',
        rightDiagramType: 's2_no_link',
        vrimmelSpot: { x: 42, y: 48, radius: 14, label: 'Sammenhæng' }
    },
    {
        id: 's2_taenkte_kloge',
        icon: ICON_BARS,
        chipLabel: 'tænkte over alt det kloge',
        matchTokens: ['tænkte', 'tænke', 'over', 'kloge', 'klog', 'sige'],
        leftTitle: 'Tænker over kloge ord',
        leftImg: 'assets/klods_hans_s1/saa_kloge.jpg',
        rightTitle: 'Tænker ikke over fine ord',
        rightImg: 'assets/klods_hans_s1/ikke_klog.jpg',
        vrimmelSpot: { x: 42, y: 48, radius: 14, label: 'Tænker over kloge ord' }
    },
    {
        id: 's2_vil_skal',
        icon: ICON_CLOCK,
        chipLabel: 'vil / skal (plan fremad)',
        matchTokens: ['vil', 'ville', 'skal', 'skulle', 'have', 'blive', 'gør', 'gøre'],
        leftTitle: 'Vil / skal (plan fremad)',
        leftDiagramType: 's6_tilladelse',
        rightTitle: 'Vil ikke / stop',
        rightDiagramType: 's6_forbud',
        vrimmelSpot: { x: 50, y: 24, radius: 14, label: 'Plan mod slottet' }
    },
    {
        id: 's2_her_kommer_jeg',
        icon: ICON_LANDSCAPE,
        chipLabel: 'Her kommer jeg!',
        matchTokens: ['her', 'kommer', 'komme', 'jeg', 'er', 'være'],
        leftTitle: 'Her kommer jeg! (hen imod)',
        leftDiagramType: 's8_kommer',
        rightTitle: 'Går væk',
        rightDiagramType: 's8_gaar_vaek',
        vrimmelSpot: { x: 74, y: 44, radius: 14, label: 'Her kommer jeg!' }
    },
    {
        id: 's2_raabte',
        icon: ICON_SPEECH,
        chipLabel: 'råbte / sagde / spurgte',
        matchTokens: ['råbte', 'råbe', 'spurgte', 'spørge', 'sagde', 'svarede', 'svare'],
        leftTitle: 'Råbte højt',
        leftDiagramType: 's5_raabte',
        rightTitle: 'Hviskede stille',
        rightDiagramType: 's5_hviskede',
        vrimmelSpot: { x: 74, y: 44, radius: 14, label: 'Råber på vejen' }
    },
    {
        id: 's2_se_fundet',
        icon: ICON_SEARCH,
        chipLabel: 'har fundet / viste',
        matchTokens: ['se', 'har', 'havde', 'fundet', 'finde', 'viste', 'vise'],
        leftTitle: 'Har fundet og viser frem',
        leftImg: 'assets/klods_hans_s2/krage.jpg',
        rightTitle: 'Tom hånd (intet fundet)',
        rightImg: 'assets/klods_hans_s1/var_der_tom.jpg',
        vrimmelSpot: { x: 81, y: 20, radius: 14, label: 'Se, hvad jeg har fundet!' }
    },
    {
        id: 's2_landevejen',
        icon: ICON_LANDSCAPE,
        chipLabel: 'på landevejen (videre frem)',
        matchTokens: ['landevejen', 'landevej', 'vej', 'videre', 'fremme', 'længere', 'lidt'],
        leftTitle: 'Videre frem ad landevejen',
        leftImg: 'assets/klods_hans_s2/landevej.jpg',
        rightTitle: 'Inde i byen',
        rightImg: 'assets/klods_hans_s1/inde_byen.jpg',
        vrimmelSpot: { x: 50, y: 50, radius: 16, label: 'Landevejen' }
    },
    {
        id: 's2_give_prinsessen',
        icon: ICON_CROWN,
        chipLabel: 'give til prinsessen',
        matchTokens: ['give', 'kongedatteren', 'kongedatter', 'prinsessen', 'prinsesse'],
        leftTitle: 'Give til prinsessen',
        leftImg: 'assets/klods_hans_s1/prinsessen.jpg',
        rightTitle: 'Klods-Hans på landevejen',
        rightImg: 'assets/klods_hans_s1/klods_hans.jpg',
        vrimmelSpot: { x: 50, y: 22, radius: 14, label: 'Slottet & prinsessen' }
    },
    {
        id: 's2_han_dem_du',
        icon: ICON_PERSON,
        chipLabel: 'han / hun / du / dem',
        matchTokens: ['han', 'dem', 'du', 'hun', 'sig', 'hvad', 'hvor'],
        leftTitle: 'Taler sammen (han → dem)',
        leftDiagramType: 's6_svarede',
        rightTitle: 'Helt alene',
        rightDiagramType: 's7_udenfor',
        vrimmelSpot: { x: 55, y: 48, radius: 15, label: 'Samtale på vejen' }
    },
    {
        id: 's2_den_det',
        icon: ICON_REF_LOOP,
        chipLabel: 'den / det / til / fra / med',
        matchTokens: ['den', 'det', 'med', 'fra', 'til'],
        leftTitle: 'Peger på tingen (A → B)',
        leftDiagramType: 's2_give_to',
        rightTitle: 'Væk fra målet',
        rightDiagramType: 's8_gaar_vaek',
        vrimmelSpot: { x: 81, y: 20, radius: 14, label: 'Peger på fundet' }
    },
    {
        id: 's2_lo_hoejt',
        icon: ICON_SPEECH,
        chipLabel: 'lo højt',
        matchTokens: ['lo', 'le', 'højt', 'bare', 'jo'],
        leftTitle: 'Lo højt',
        leftDiagramType: 's7_lo',
        rightTitle: 'Alvorlig / ked af det',
        rightDiagramType: 's4_ked',
        vrimmelSpot: { x: 38, y: 50, radius: 14, label: 'Brødrene ler højt' }
    },
    {
        id: 's2_glad_fantastisk',
        icon: ICON_BARS,
        chipLabel: 'glad / helt fantastisk',
        matchTokens: ['glad', 'fantastisk', 'helt'],
        leftTitle: 'Glad & begejstret',
        leftDiagramType: 's4_glad',
        rightTitle: 'Ked af det',
        rightDiagramType: 's4_ked',
        vrimmelSpot: { x: 74, y: 44, radius: 14, label: 'Glad & munter' }
    },
    {
        id: 's2_igen_nu',
        icon: ICON_CLOCK,
        chipLabel: 'nu / igen / også',
        matchTokens: ['igen', 'nu', 'også'],
        leftTitle: 'Igen / også (+1 mere)',
        leftDiagramType: 's4_ogsaa',
        rightTitle: 'Kun én gang',
        rightDiagramType: 's4_kun_en',
        vrimmelSpot: { x: 74, y: 44, radius: 14, label: 'Igen!' }
    },
    {
        id: 's2_vendte_om',
        icon: ICON_REF_LOOP,
        chipLabel: 'vendte sig om',
        matchTokens: ['vendte', 'vende', 'om'],
        leftTitle: 'Vendte sig om (kigger tilbage)',
        leftDiagramType: 's2_turn_around',
        rightTitle: 'Kigger lige frem',
        rightDiagramType: 's4_frem',
        vrimmelSpot: { x: 38, y: 50, radius: 14, label: 'Vendte sig om' }
    }
];

export function findDel2VisualNodeByToken(token) {
    if (!token) return null;
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();
    if (!rawText && !rawKey) return null;
    return SCENE_2_VISUAL_NODES.find(node =>
        node.matchTokens.includes(rawText) || (rawKey && node.matchTokens.includes(rawKey))
    ) || null;
}

function renderCustomDiagram(variant) {
    // 1. Familietræ (storebror / mellembror)
    if (variant.startsWith('family_')) {
        return renderFamilyTreeDiagram(variant);
    }

    // 2. Sætning 2 ordløse universelle diagrammer
    switch (variant) {
        case 'gr_past_timeline_full':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="26" y1="78" x2="234" y2="78" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
                <line x1="194" y1="36" x2="194" y2="112" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
                <text x="194" y="28" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="800">NU</text>
                <path d="M 184 78 L 84 78" stroke="#f87171" stroke-width="4" stroke-linecap="round"/>
                <polygon points="92,69 72,78 92,87" fill="#f87171"/>
                <circle cx="62" cy="78" r="13" fill="#ef4444" stroke="#fca5a5" stroke-width="2.5"/>
                <text x="62" y="116" text-anchor="middle" fill="#fca5a5" font-size="10" font-weight="800">DATID</text>
            </svg>`;
        case 'gr_hoere_ear':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Indkommende lydbølger mod øret -->
                <path d="M 62 56 A 26 26 0 0 1 62 94" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
                <path d="M 80 46 A 38 38 0 0 1 80 104" fill="none" stroke="#7dd3fc" stroke-width="2.8" stroke-linecap="round"/>
                <path d="M 98 38 A 48 48 0 0 1 98 112" fill="none" stroke="#bae6fd" stroke-width="3" stroke-linecap="round"/>
                <!-- Pil ind mod øret -->
                <path d="M 112 75 L 132 75" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
                <polygon points="128,69 138,75 128,81" fill="#7ec4ce"/>
                <!-- Minimalistisk øre -->
                <path d="M 150 58 C 150 38, 190 38, 190 64 C 190 80, 174 84, 174 96 C 174 106, 162 112, 154 106" fill="none" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M 162 62 C 162 52, 178 52, 178 65 C 178 74, 166 76, 166 86" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
            </svg>`;
        case 'gr_hoere_mute':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <path d="M 118 58 C 118 38, 158 38, 158 64 C 158 80, 142 84, 142 96 C 142 106, 130 112, 122 106" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
                <line x1="94" y1="108" x2="174" y2="40" stroke="#f87171" stroke-width="3.5" stroke-linecap="round"/>
            </svg>`;
        case 'gr_om_season':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="48" fill="rgba(56,189,248,0.08)" stroke="#475569" stroke-width="2"/>
                <line x1="130" y1="27" x2="130" y2="123" stroke="#334155" stroke-width="1.5"/>
                <line x1="82" y1="75" x2="178" y2="75" stroke="#334155" stroke-width="1.5"/>
                <!-- Op-lyst årstids-kvadrant -->
                <path d="M 130 75 L 130 27 A 48 48 0 0 1 178 75 Z" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/>
                <!-- Sol-prik (sommer) og sne-prik (vinter) -->
                <circle cx="152" cy="54" r="8" fill="#fbbf24"/>
                <circle cx="108" cy="96" r="7" fill="#bae6fd"/>
                <circle cx="108" cy="54" r="5" fill="#4ade80" opacity="0.6"/>
                <circle cx="152" cy="96" r="5" fill="#fb923c" opacity="0.6"/>
            </svg>`;
        case 'gr_over_arc':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="32" y1="120" x2="228" y2="120" stroke="#334155" stroke-width="2"/>
                <!-- Grantræ i midten -->
                <polygon points="130,66 112,96 122,96 106,120 154,120 138,96 148,96" fill="rgba(74,222,128,0.34)" stroke="#4ade80" stroke-width="2"/>
                <!-- Bue-pil HEN OVER toppen -->
                <path d="M 52 96 Q 130 14 202 90" fill="none" stroke="#7dd3fc" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="194,94 210,96 204,81" fill="#7dd3fc"/>
            </svg>`;
        case 'gr_saa_degree':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <rect x="64" y="92" width="26" height="30" rx="5" fill="rgba(148,163,184,0.22)" stroke="#64748b" stroke-width="2"/>
                <rect x="116" y="64" width="26" height="58" rx="5" fill="rgba(251,191,36,0.26)" stroke="#fbbf24" stroke-width="2"/>
                <rect x="168" y="28" width="26" height="94" rx="5" fill="rgba(248,113,113,0.42)" stroke="#f87171" stroke-width="2.5"/>
                <circle cx="181" cy="18" r="5" fill="#fca5a5"/>
            </svg>`;
        case 'gr_past_left_arrow':
            return `<svg viewBox="0 0 260 66" class="kh-pure-diagram" style="margin-top:0.45rem; aspect-ratio:auto; height:64px;" aria-hidden="true">
                <rect x="0" y="0" width="260" height="66" rx="8" fill="#10151c" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>
                <line x1="24" y1="36" x2="236" y2="36" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="196" y1="14" x2="196" y2="54" stroke="#64748b" stroke-width="2" stroke-dasharray="3 3"/>
                <text x="196" y="11" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-weight="800">NU</text>
                <path d="M 188 36 L 82 36" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="88,29 72,36 88,43" fill="#f87171"/>
                <circle cx="62" cy="36" r="9" fill="#ef4444" stroke="#fca5a5" stroke-width="2"/>
                <text x="62" y="59" text-anchor="middle" fill="#fca5a5" font-size="8.5" font-weight="800">DATID</text>
            </svg>`;
        case 'gr_igen_repeat':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="76" cy="84" r="18" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" stroke-width="2.2"/>
                <text x="76" y="89" text-anchor="middle" fill="#cbd5e1" font-size="13" font-weight="800">1</text>
                <circle cx="184" cy="84" r="22" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="3"/>
                <text x="184" y="90" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">2</text>
                <path d="M 88 60 Q 130 16, 174 56" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="165,58 180,62 175,46" fill="#38bdf8"/>
                <path d="M 170 108 Q 130 138, 92 108" fill="none" stroke="#7dd3fc" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round"/>
                <polygon points="98,104 86,105 93,115" fill="#7dd3fc"/>
            </svg>`;
        case 'gr_pronoun_det_den':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Række 1: et træ <- det -->
                <rect x="20" y="22" width="84" height="42" rx="10" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="2"/>
                <polygon points="40,32 30,52 50,52" fill="#4ade80"/>
                <text x="74" y="47" text-anchor="middle" fill="#bbf7d0" font-size="12" font-weight="800">et træ</text>
                <path d="M 164 43 L 114 43" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>
                <polygon points="118,37 106,43 118,49" fill="#7dd3fc"/>
                <rect x="168" y="22" width="72" height="42" rx="10" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.5"/>
                <text x="204" y="48" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">det</text>
                <!-- Række 2: en stjerne <- den -->
                <rect x="20" y="84" width="84" height="42" rx="10" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2"/>
                <polygon points="39,94 42,102 50,102 44,107 46,115 39,110 32,115 34,107 28,102 36,102" fill="#fbbf24"/>
                <text x="76" y="109" text-anchor="middle" fill="#fef08a" font-size="11.5" font-weight="800">en gave</text>
                <path d="M 164 105 L 114 105" stroke="#c084fc" stroke-width="3" stroke-linecap="round"/>
                <polygon points="118,99 106,105 118,111" fill="#c084fc"/>
                <rect x="168" y="84" width="72" height="42" rx="10" fill="rgba(168,85,247,0.28)" stroke="#c084fc" stroke-width="2.5"/>
                <text x="204" y="110" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">den</text>
            </svg>`;
        case 'gr_helt_oppe_toppen':
            return `<svg viewBox="0 0 260 92" class="kh-pure-diagram" style="margin-top:0.45rem; aspect-ratio:auto; height:88px;" aria-hidden="true">
                <rect x="0" y="0" width="260" height="92" rx="8" fill="#10151c" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>
                <polygon points="108,24 88,52 98,52 78,78 138,78 118,52 128,52" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
                <polygon points="108,6 111,14 119,14 113,19 115,27 108,22 101,27 103,19 97,14 105,14" fill="#fbbf24" stroke="#fef08a" stroke-width="1.2"/>
                <circle cx="108" cy="17" r="13" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 2"/>
                <path d="M 176 74 L 176 22" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="169,26 176,13 183,26" fill="#38bdf8"/>
                <path d="M 168 18 L 128 18" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="3 3"/>
            </svg>`;
        case 'gr_morgen_vs_aften_future':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Venstre: Morgen (NU) -->
                <rect x="14" y="18" width="96" height="114" rx="10" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="2"/>
                <line x1="26" y1="84" x2="98" y2="84" stroke="#fbbf24" stroke-width="2"/>
                <path d="M 42 84 A 20 20 0 0 1 82 84 Z" fill="#fbbf24"/>
                <line x1="62" y1="48" x2="62" y2="56" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
                <line x1="40" y1="58" x2="46" y2="63" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
                <line x1="84" y1="58" x2="78" y2="63" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
                <text x="62" y="114" text-anchor="middle" fill="#fef08a" font-size="10.5" font-weight="800">MORGEN</text>
                <!-- Fremtidspil -> -->
                <path d="M 114 75 L 140 75" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="136,68 148,75 136,82" fill="#38bdf8"/>
                <!-- Højre: Aften (FREMTID) -->
                <rect x="150" y="18" width="96" height="114" rx="10" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.5"/>
                <path d="M 204 48 A 18 18 0 1 0 218 74 A 14 14 0 1 1 204 48 Z" fill="#fde047"/>
                <circle cx="174" cy="46" r="2.2" fill="#e0f2fe"/>
                <circle cx="226" cy="44" r="2.5" fill="#e0f2fe"/>
                <circle cx="182" cy="78" r="2" fill="#e0f2fe"/>
                <text x="198" y="114" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="800">I AFTEN →</text>
            </svg>`;
        case 'gr_straale':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="46" fill="rgba(251,191,36,0.14)"/>
                <circle cx="130" cy="75" r="26" fill="rgba(251,191,36,0.32)"/>
                <polygon points="130,44 138,65 160,65 142,78 149,100 130,87 111,100 118,78 100,65 122,65" fill="#fbbf24" stroke="#fef08a" stroke-width="2"/>
                <g stroke="#fde047" stroke-width="3" stroke-linecap="round">
                    <line x1="130" y1="12" x2="130" y2="30"/>
                    <line x1="130" y1="120" x2="130" y2="138"/>
                    <line x1="62" y1="75" x2="84" y2="75"/>
                    <line x1="176" y1="75" x2="198" y2="75"/>
                    <line x1="82" y1="30" x2="96" y2="44"/>
                    <line x1="164" y1="106" x2="178" y2="120"/>
                    <line x1="178" y1="30" x2="164" y2="44"/>
                    <line x1="96" y1="106" x2="82" y2="120"/>
                </g>
            </svg>`;
        case 'gr_de_ref_piger':
            return `<svg viewBox="0 0 260 66" class="kh-pure-diagram" style="margin-top:0.45rem; aspect-ratio:auto; height:64px;" aria-hidden="true">
                <rect x="0" y="0" width="260" height="66" rx="8" fill="#10151c" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>
                <circle cx="52" cy="24" r="8" fill="none" stroke="#4ade80" stroke-width="2.2"/>
                <path d="M 40 50 C 40 38, 64 38, 64 50" fill="none" stroke="#4ade80" stroke-width="2.2"/>
                <circle cx="82" cy="24" r="8" fill="none" stroke="#4ade80" stroke-width="2.2"/>
                <path d="M 70 50 C 70 38, 94 38, 94 50" fill="none" stroke="#4ade80" stroke-width="2.2"/>
                <path d="M 164 33 L 112 33" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="118,26 104,33 118,40" fill="#38bdf8"/>
                <rect x="172" y="14" width="68" height="38" rx="9" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.5"/>
                <text x="206" y="38" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="900">de (1)</text>
            </svg>`;
        case 'gr_de_ref_lys':
            return `<svg viewBox="0 0 260 66" class="kh-pure-diagram" style="margin-top:0.45rem; aspect-ratio:auto; height:64px;" aria-hidden="true">
                <rect x="0" y="0" width="260" height="66" rx="8" fill="#10151c" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>
                <rect x="20" y="14" width="68" height="38" rx="9" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="2.5"/>
                <text x="54" y="38" text-anchor="middle" fill="#fef08a" font-size="13.5" font-weight="900">de (2)</text>
                <path d="M 96 33 L 148 33" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="142,26 156,33 142,40" fill="#fbbf24"/>
                <rect x="172" y="28" width="8" height="24" rx="2" fill="#e2e8f0"/>
                <ellipse cx="176" cy="20" rx="4" ry="7" fill="#fbbf24"/>
                <rect x="196" y="28" width="8" height="24" rx="2" fill="#e2e8f0"/>
                <ellipse cx="200" cy="20" rx="4" ry="7" fill="#fbbf24"/>
                <rect x="220" y="28" width="8" height="24" rx="2" fill="#e2e8f0"/>
                <ellipse cx="224" cy="20" rx="4" ry="7" fill="#fbbf24"/>
            </svg>`;
        case 'gr_vidunderligt':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Trin 1: Neutral -->
                <circle cx="52" cy="96" r="18" fill="rgba(148,163,184,0.15)" stroke="#64748b" stroke-width="2"/>
                <circle cx="46" cy="92" r="2" fill="#94a3b8"/><circle cx="58" cy="92" r="2" fill="#94a3b8"/>
                <line x1="46" y1="103" x2="58" y2="103" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
                <!-- Trin 2: Glad -->
                <circle cx="122" cy="82" r="22" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="2.2"/>
                <circle cx="115" cy="77" r="2.5" fill="#86efac"/><circle cx="129" cy="77" r="2.5" fill="#86efac"/>
                <path d="M 113 88 Q 122 97, 131 88" fill="none" stroke="#86efac" stroke-width="2.4" stroke-linecap="round"/>
                <!-- Trin 3: Vidunderligt! (maksimal glæde + stjerner) -->
                <circle cx="198" cy="66" r="30" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="3"/>
                <circle cx="188" cy="58" r="3.2" fill="#fef08a"/><circle cx="208" cy="58" r="3.2" fill="#fef08a"/>
                <path d="M 184 72 Q 198 88, 212 72 Z" fill="#fde047"/>
                <polygon points="198,14 201,22 209,22 203,26 205,34 198,29 191,34 193,26 187,22 195,22" fill="#fbbf24"/>
                <polygon points="236,36 238,42 244,42 239,45 241,51 236,47 231,51 233,45 228,42 234,42" fill="#7dd3fc"/>
                <path d="M 74 96 L 94 86 M 148 78 L 162 72" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
            </svg>`;
        case 'gr_ryste':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <polygon points="130,28 106,68 118,68 96,106 164,106 142,68 154,68" fill="rgba(74,222,128,0.3)" stroke="#4ade80" stroke-width="2.4"/>
                <line x1="130" y1="106" x2="130" y2="124" stroke="#86efac" stroke-width="4" stroke-linecap="round"/>
                <!-- Ryste-buer venstre -->
                <path d="M 86 48 Q 74 72, 84 96" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                <path d="M 70 42 Q 56 72, 68 102" fill="none" stroke="#7dd3fc" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round"/>
                <!-- Ryste-buer højre -->
                <path d="M 174 48 Q 186 72, 176 96" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                <path d="M 190 42 Q 204 72, 192 102" fill="none" stroke="#7dd3fc" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round"/>
                <!-- Dobbeltpil frem og tilbage -->
                <path d="M 96 136 L 164 136" stroke="#fbbf24" stroke-width="2.5"/>
                <polygon points="100,131 90,136 100,141" fill="#fbbf24"/>
                <polygon points="160,131 170,136 160,141" fill="#fbbf24"/>
            </svg>`;
        case 'gr_ondt':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Brændende gnist / smerte-stjerne -->
                <polygon points="94,32 104,58 130,52 110,72 132,92 104,88 94,116 84,88 56,92 78,72 58,52 84,58" fill="rgba(239,68,68,0.35)" stroke="#ef4444" stroke-width="2.6"/>
                <circle cx="94" cy="74" r="10" fill="#fbbf24"/>
                <!-- Smerte-ansigt (Av!) -->
                <circle cx="188" cy="76" r="30" fill="rgba(239,68,68,0.16)" stroke="#f87171" stroke-width="2.5"/>
                <path d="M 174 66 L 182 72 L 174 78" fill="none" stroke="#fca5a5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 202 66 L 194 72 L 202 78" fill="none" stroke="#fca5a5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 176 92 Q 188 82, 200 92" fill="none" stroke="#fca5a5" stroke-width="2.8" stroke-linecap="round"/>
            </svg>`;
        case 'gr_pludselig':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Rolig linje -->
                <line x1="22" y1="88" x2="146" y2="88" stroke="#64748b" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>
                <circle cx="48" cy="88" r="5" fill="#94a3b8"/>
                <circle cx="96" cy="88" r="5" fill="#94a3b8"/>
                <!-- Skarpt lyn / pludseligt udbrud -->
                <polygon points="178,22 152,78 176,78 164,128 212,64 186,64" fill="#fbbf24" stroke="#fef08a" stroke-width="2.2" stroke-linejoin="round"/>
                <circle cx="222" cy="40" r="5" fill="#f87171"/>
                <line x1="222" y1="54" x2="222" y2="90" stroke="#f87171" stroke-width="4.5" stroke-linecap="round"/>
                <circle cx="222" cy="104" r="3.5" fill="#f87171"/>
            </svg>`;
        case 'gr_stille_lyd_ring':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Venstre (nedtonet): Larm / tale -->
                <g opacity="0.38">
                    <polygon points="34,66 48,66 62,52 62,98 48,84 34,84" fill="#94a3b8"/>
                    <path d="M 72 62 Q 82 75, 72 88" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
                    <path d="M 82 52 Q 96 75, 82 98" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
                </g>
                <!-- Højre (FREMHÆVET MED TYDELIG RING): Helt stille / 0 lyd -->
                <circle cx="178" cy="75" r="46" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="4"/>
                <polygon points="150,66 164,66 178,52 178,98 164,84 150,84" fill="#7dd3fc"/>
                <line x1="190" y1="62" x2="210" y2="88" stroke="#f87171" stroke-width="4" stroke-linecap="round"/>
                <line x1="210" y1="62" x2="190" y2="88" stroke="#f87171" stroke-width="4" stroke-linecap="round"/>
            </svg>`;
        case 'gr_jublede_loud':
            return `<svg viewBox="0 0 260 88" class="kh-pure-diagram" style="margin-top:0.45rem; aspect-ratio:auto; height:84px;" aria-hidden="true">
                <rect x="0" y="0" width="260" height="88" rx="8" fill="#10151c" stroke="rgba(203,213,225,0.12)" stroke-width="1"/>
                <!-- Almindelig tale (lille, nedtonet) -->
                <g opacity="0.42">
                    <circle cx="34" cy="44" r="10" fill="none" stroke="#94a3b8" stroke-width="2"/>
                    <path d="M 52 38 Q 58 44, 52 50" fill="none" stroke="#94a3b8" stroke-width="2"/>
                </g>
                <text x="86" y="49" text-anchor="middle" fill="#64748b" font-size="14" font-weight="900">&lt;&lt;</text>
                <!-- JUBEL! (meget kraftigere bølger + !) -->
                <circle cx="128" cy="44" r="14" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="3"/>
                <path d="M 150 32 Q 160 44, 150 56" fill="none" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M 164 24 Q 178 44, 164 64" fill="none" stroke="#f97316" stroke-width="3.8" stroke-linecap="round"/>
                <path d="M 178 16 Q 196 44, 178 72" fill="none" stroke="#ef4444" stroke-width="4.4" stroke-linecap="round"/>
                <path d="M 194 10 Q 216 44, 194 78" fill="none" stroke="#f87171" stroke-width="4.8" stroke-linecap="round"/>
                <line x1="230" y1="18" x2="230" y2="54" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
                <circle cx="230" cy="68" r="4" fill="#fde047"/>
            </svg>`;
        case 'gr_stille_no_move':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Grantræ i fuldstændig ro -->
                <polygon points="130,22 106,62 118,62 96,100 164,100 142,62 154,62" fill="rgba(74,222,128,0.3)" stroke="#4ade80" stroke-width="2.4"/>
                <line x1="130" y1="100" x2="130" y2="114" stroke="#86efac" stroke-width="4"/>
                <line x1="74" y1="114" x2="186" y2="114" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
                <!-- Overstreget bevægelsespil = INGEN BEVÆGELSE -->
                <path d="M 88 132 L 172 132" stroke="#94a3b8" stroke-width="2.4"/>
                <polygon points="94,127 82,132 94,137" fill="#94a3b8"/>
                <polygon points="166,127 178,132 166,137" fill="#94a3b8"/>
                <line x1="112" y1="120" x2="148" y2="144" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
                <line x1="148" y1="120" x2="112" y2="144" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
            </svg>`;
        case 'gr_i_morgen_future':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="24" y1="88" x2="236" y2="88" stroke="#334155" stroke-width="2.5"/>
                <!-- I DAG -->
                <circle cx="58" cy="88" r="10" fill="#64748b" stroke="#cbd5e1" stroke-width="2"/>
                <text x="58" y="120" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-weight="800">I DAG</text>
                <!-- Fremtidspil -> -->
                <path d="M 76 88 L 164 88" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
                <polygon points="158,79 176,88 158,97" fill="#38bdf8"/>
                <!-- I MORGEN (solopgang + fremtid) -->
                <circle cx="204" cy="64" r="18" fill="rgba(251,191,36,0.32)" stroke="#fbbf24" stroke-width="2.5"/>
                <circle cx="204" cy="88" r="11" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2.5"/>
                <text x="204" y="120" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="900">I MORGEN →</text>
            </svg>`;
        case 'gr_finere_comp':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- 1: Fin -->
                <rect x="24" y="76" width="56" height="48" rx="8" fill="rgba(148,163,184,0.16)" stroke="#64748b" stroke-width="2"/>
                <polygon points="52,86 55,94 63,94 57,99 59,107 52,102 45,107 47,99 41,94 49,94" fill="#cbd5e1"/>
                <text x="52" y="140" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="800">fin</text>
                <!-- Pil -->
                <path d="M 86 96 L 98 86" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
                <!-- 2: Finere -->
                <rect x="102" y="54" width="56" height="70" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.5"/>
                <polygon points="120,76 123,84 131,84 125,89 127,97 120,92 113,97 115,89 109,84 117,84" fill="#7dd3fc"/>
                <polygon points="142,64 145,72 153,72 147,77 149,85 142,80 135,85 137,77 131,72 139,72" fill="#7dd3fc"/>
                <text x="130" y="140" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="900">finere</text>
                <!-- Pil -->
                <path d="M 164 76 L 176 62" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
                <!-- 3: Endnu finere! -->
                <rect x="180" y="26" width="60" height="98" rx="8" fill="rgba(251,191,36,0.24)" stroke="#fbbf24" stroke-width="3"/>
                <polygon points="210,36 213,44 221,44 215,49 217,57 210,52 203,57 205,49 199,44 207,44" fill="#fbbf24"/>
                <polygon points="198,66 201,74 209,74 203,79 205,87 198,82 191,87 193,79 187,74 195,74" fill="#fde047"/>
                <polygon points="222,66 225,74 233,74 227,79 229,87 222,82 215,87 217,79 211,74 219,74" fill="#fde047"/>
                <text x="210" y="140" text-anchor="middle" fill="#fef08a" font-size="9.5" font-weight="900">endnu finere</text>
            </svg>`;
        case 'gr_slet_ikke_x':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- 3 alternativer med tydeligt kryds over alle -->
                <circle cx="62" cy="75" r="24" fill="rgba(148,163,184,0.12)" stroke="#64748b" stroke-width="2"/>
                <line x1="46" y1="59" x2="78" y2="91" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
                <line x1="78" y1="59" x2="46" y2="91" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>

                <circle cx="130" cy="75" r="24" fill="rgba(148,163,184,0.12)" stroke="#64748b" stroke-width="2"/>
                <line x1="114" y1="59" x2="146" y2="91" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
                <line x1="146" y1="59" x2="114" y2="91" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>

                <circle cx="198" cy="75" r="24" fill="rgba(148,163,184,0.12)" stroke="#64748b" stroke-width="2"/>
                <line x1="182" y1="59" x2="214" y2="91" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
                <line x1="214" y1="59" x2="182" y2="91" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
            </svg>`;
        case 'gr_eller_valg':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Valg mellem 2 ting (gaffel-pil + ?) -->
                <circle cx="44" cy="75" r="14" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.5"/>
                <text x="44" y="81" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="900">?</text>
                <path d="M 60 72 Q 108 42, 162 42" fill="none" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="156,35 170,42 156,49" fill="#fbbf24"/>
                <path d="M 60 78 Q 108 108, 162 108" fill="none" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="156,101 170,108 156,115" fill="#4ade80"/>
                <!-- Mulighed A (sol) -->
                <circle cx="204" cy="42" r="20" fill="rgba(251,191,36,0.25)" stroke="#fbbf24" stroke-width="2.5"/>
                <circle cx="204" cy="42" r="8" fill="#fde047"/>
                <!-- Mulighed B (luft / blad) -->
                <rect x="184" y="88" width="40" height="40" rx="10" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2.5"/>
                <circle cx="204" cy="108" r="8" fill="#86efac"/>
            </svg>`;
        case 'gr_hvad_sker_der_saa':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- 3 små pile i rækkefølge + stort spørgsmålstegn -->
                <path d="M 24 75 L 54 75" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="48,68 62,75 48,82" fill="#94a3b8"/>
                <path d="M 74 75 L 104 75" stroke="#7dd3fc" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="98,68 112,75 98,82" fill="#7dd3fc"/>
                <path d="M 124 75 L 154 75" stroke="#38bdf8" stroke-width="3.8" stroke-linecap="round"/>
                <polygon points="148,68 162,75 148,82" fill="#38bdf8"/>
                <!-- Stort spørgsmålstegn -->
                <circle cx="206" cy="75" r="32" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="3"/>
                <text x="206" y="89" text-anchor="middle" fill="#fde047" font-size="40" font-weight="900">?</text>
            </svg>`;
        case 'gr_ikke_negation':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="44" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="5"/>
                <line x1="99" y1="44" x2="161" y2="106" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
                <line x1="161" y1="44" x2="99" y2="106" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
            </svg>`;
        case 'gr_skal_future':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="24" y1="82" x2="236" y2="82" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
                <!-- NU -->
                <line x1="64" y1="54" x2="64" y2="106" stroke="#64748b" stroke-width="2" stroke-dasharray="3 3"/>
                <circle cx="64" cy="82" r="9" fill="#64748b" stroke="#cbd5e1" stroke-width="2"/>
                <text x="64" y="46" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="800">NU</text>
                <!-- Fremtidspil -> -->
                <path d="M 78 82 L 180 82" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
                <polygon points="174,73 192,82 174,91" fill="#38bdf8"/>
                <circle cx="204" cy="82" r="11" fill="#0284c7" stroke="#7dd3fc" stroke-width="2.5"/>
                <text x="204" y="116" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="900">FREMTID →</text>
            </svg>`;
        case 'gr_mund_toner':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Profil-ansigt med åben syngende mund -->
                <path d="M 48 34 C 76 34, 88 52, 86 70 L 96 78 L 84 84 C 86 96, 80 108, 66 114 L 48 118" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="72" cy="58" r="3" fill="#e2e8f0"/>
                <!-- Åben mund -->
                <ellipse cx="86" cy="88" rx="9" ry="7" fill="rgba(248,113,113,0.45)" stroke="#fca5a5" stroke-width="2.2"/>
                <!-- Musiknoder der svæver ud af munden -->
                <path d="M 110 88 Q 130 78, 146 66" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="4 3"/>
                <!-- Node 1 -->
                <ellipse cx="132" cy="76" rx="7" ry="5" transform="rotate(-18 132 76)" fill="#fbbf24"/>
                <line x1="138" y1="74" x2="138" y2="44" stroke="#fbbf24" stroke-width="2.8"/>
                <path d="M 138 44 Q 150 48, 148 58" fill="none" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
                <!-- Dobbelt-node 2 -->
                <ellipse cx="170" cy="64" rx="7" ry="5" transform="rotate(-18 170 64)" fill="#38bdf8"/>
                <line x1="176" y1="62" x2="176" y2="34" stroke="#38bdf8" stroke-width="2.8"/>
                <ellipse cx="198" cy="56" rx="7" ry="5" transform="rotate(-18 198 56)" fill="#38bdf8"/>
                <line x1="204" y1="54" x2="204" y2="28" stroke="#38bdf8" stroke-width="2.8"/>
                <line x1="176" y1="34" x2="204" y2="28" stroke="#38bdf8" stroke-width="4"/>
                <!-- Node 3 -->
                <ellipse cx="220" cy="92" rx="7" ry="5" transform="rotate(-18 220 92)" fill="#4ade80"/>
                <line x1="226" y1="90" x2="226" y2="62" stroke="#4ade80" stroke-width="2.8"/>
                <path d="M 226 62 Q 238 66, 236 76" fill="none" stroke="#4ade80" stroke-width="2.8" stroke-linecap="round"/>
            </svg>`;
        case 'gr_naeste_morgen':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Aften/nat (måne) til venstre -->
                <rect x="16" y="24" width="88" height="102" rx="10" fill="rgba(30,41,59,0.7)" stroke="#475569" stroke-width="2"/>
                <path d="M 64 52 A 16 16 0 1 0 76 76 A 12 12 0 1 1 64 52 Z" fill="#94a3b8"/>
                <circle cx="40" cy="52" r="2" fill="#cbd5e1"/><circle cx="82" cy="48" r="2" fill="#cbd5e1"/>
                <!-- Pil til næste morgen -->
                <line x1="110" y1="75" x2="140" y2="75" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="136,68 148,75 136,82" fill="#38bdf8"/>
                <!-- Næste morgen (solopgang) til højre -->
                <rect x="154" y="24" width="90" height="102" rx="10" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2.5"/>
                <line x1="168" y1="88" x2="230" y2="88" stroke="#fbbf24" stroke-width="2.2"/>
                <path d="M 181 88 A 18 18 0 0 1 217 88 Z" fill="#fbbf24"/>
                <line x1="199" y1="52" x2="199" y2="62" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
                <line x1="176" y1="62" x2="183" y2="68" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
                <line x1="222" y1="62" x2="215" y2="68" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
            </svg>`;
        case 'gr_trae_taenke_spm':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Grantræ til venstre -->
                <polygon points="62,56 42,96 52,96 34,128 90,128 72,96 82,96" fill="rgba(74,222,128,0.34)" stroke="#4ade80" stroke-width="2.2"/>
                <line x1="62" y1="128" x2="62" y2="140" stroke="#86efac" stroke-width="3.5"/>
                <!-- Tankeboble med stort spørgsmålstegn -->
                <circle cx="98" cy="86" r="4" fill="#cbd5e1"/>
                <circle cx="112" cy="74" r="6" fill="#e2e8f0"/>
                <rect x="128" y="24" width="106" height="78" rx="34" fill="rgba(56,189,248,0.16)" stroke="#7dd3fc" stroke-width="2.8"/>
                <text x="181" y="79" text-anchor="middle" fill="#fde047" font-size="46" font-weight="900">?</text>
            </svg>`;
        case 'gr_hvem_er_du':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Spørger (lille prik) peger på ukendt person/væsen med ? -->
                <circle cx="48" cy="96" r="12" fill="rgba(148,163,184,0.3)" stroke="#cbd5e1" stroke-width="2.2"/>
                <line x1="68" y1="88" x2="124" y2="76" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                <polygon points="118,70 132,74 121,84" fill="#38bdf8"/>
                <!-- Ukendt figur med stort ? -->
                <circle cx="182" cy="54" r="24" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2.6"/>
                <path d="M 146 124 C 146 92, 218 92, 218 124" fill="rgba(251,191,36,0.14)" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round"/>
                <text x="182" y="64" text-anchor="middle" fill="#fde047" font-size="28" font-weight="900">?</text>
            </svg>`;
        case 'gr_hvor_fra':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Ukendt oprindelsessted (?) -->
                <rect x="22" y="40" width="70" height="70" rx="14" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2.6" stroke-dasharray="5 3"/>
                <text x="57" y="88" text-anchor="middle" fill="#fde047" font-size="36" font-weight="900">?</text>
                <!-- Pil FRA (?) HEN TIL (HER) -->
                <line x1="100" y1="75" x2="164" y2="75" stroke="#38bdf8" stroke-width="3.8" stroke-linecap="round"/>
                <polygon points="158,66 174,75 158,84" fill="#38bdf8"/>
                <!-- Her (nuværende sted) -->
                <circle cx="206" cy="75" r="24" fill="rgba(74,222,128,0.22)" stroke="#4ade80" stroke-width="2.6"/>
                <circle cx="206" cy="75" r="8" fill="#4ade80"/>
            </svg>`;
        case 'gr_trae_smiley_datid':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Grantræ til venstre -->
                <polygon points="56,36 38,72 48,72 30,104 82,104 64,72 74,72" fill="rgba(202,138,4,0.4)" stroke="#eab308" stroke-width="2.2"/>
                <!-- Tankeboble med glad smiley -->
                <circle cx="92" cy="64" r="3.5" fill="#cbd5e1"/>
                <circle cx="106" cy="54" r="5" fill="#e2e8f0"/>
                <rect x="122" y="14" width="114" height="74" rx="34" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2.6"/>
                <circle cx="179" cy="51" r="24" fill="rgba(251,191,36,0.3)" stroke="#fde047" stroke-width="2.4"/>
                <circle cx="170" cy="45" r="2.8" fill="#fef08a"/><circle cx="188" cy="45" r="2.8" fill="#fef08a"/>
                <path d="M 168 57 Q 179 68, 190 57" fill="none" stroke="#fef08a" stroke-width="2.8" stroke-linecap="round"/>
                <!-- Datidspil <- nederst -->
                <line x1="226" y1="126" x2="72" y2="126" stroke="#f87171" stroke-width="3.4" stroke-linecap="round"/>
                <polygon points="78,119 62,126 78,133" fill="#f87171"/>
                <circle cx="52" cy="126" r="8" fill="#ef4444" stroke="#fca5a5" stroke-width="2"/>
            </svg>`;
        case 'gr_dejlige_tider_boble':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <defs>
                    <clipPath id="grDejligeClip">
                        <rect x="106" y="12" width="138" height="82" rx="22"/>
                    </clipPath>
                </defs>
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Grantræet til venstre -->
                <polygon points="44,36 28,70 36,70 22,102 66,102 52,70 60,70" fill="rgba(202,138,4,0.42)" stroke="#eab308" stroke-width="2"/>
                <!-- Tankeboble med illustration af træets liv indeni -->
                <circle cx="76" cy="64" r="3.5" fill="#cbd5e1"/>
                <circle cx="90" cy="54" r="5" fill="#e2e8f0"/>
                <image href="assets/grantraeet_scene1.jpg" x="106" y="12" width="138" height="82" preserveAspectRatio="xMidYMid slice" clip-path="url(#grDejligeClip)"/>
                <rect x="106" y="12" width="138" height="82" rx="22" fill="none" stroke="#7dd3fc" stroke-width="2.6"/>
                <!-- Datidspil <- nedenunder med glad smiley for enden -->
                <line x1="230" y1="124" x2="88" y2="124" stroke="#f87171" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="94,117 78,124 94,131" fill="#f87171"/>
                <circle cx="54" cy="124" r="18" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" stroke-width="2.4"/>
                <circle cx="48" cy="120" r="2.2" fill="#fef08a"/><circle cx="60" cy="120" r="2.2" fill="#fef08a"/>
                <path d="M 46 128 Q 54 136, 62 128" fill="none" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round"/>
            </svg>`;
        case 'gr_saa_paa_sig_selv':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <!-- Grantræet i midten (gule/visne grene) -->
                <polygon points="104,26 84,64 94,64 74,104 134,104 114,64 124,64" fill="rgba(202,138,4,0.38)" stroke="#eab308" stroke-width="2.4"/>
                <!-- Øje på træet -->
                <path d="M 92 54 Q 104 44, 116 54 Q 104 64, 92 54 Z" fill="#0f172a" stroke="#7dd3fc" stroke-width="2"/>
                <circle cx="104" cy="54" r="3.5" fill="#38bdf8"/>
                <!-- Refleksiv blik-pil der buer ud og peger direkte tilbage på sig selv -->
                <path d="M 122 52 C 194 26, 206 106, 136 92" fill="none" stroke="#38bdf8" stroke-width="3.6" stroke-linecap="round"/>
                <polygon points="142,84 126,90 139,99" fill="#38bdf8"/>
                <!-- Datidspil <- nederst -->
                <line x1="226" y1="128" x2="72" y2="128" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                <polygon points="78,122 64,128 78,134" fill="#f87171"/>
                <circle cx="54" cy="128" r="7" fill="#ef4444" stroke="#fca5a5" stroke-width="1.8"/>
            </svg>`;
        case 'gr_der_stage':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <rect x="26" y="22" width="208" height="106" rx="12" fill="rgba(126,196,206,0.08)" stroke="#7ec4ce" stroke-width="2" stroke-dasharray="5 4"/>
                <!-- Ting 1: Grantræ -->
                <polygon points="74,46 56,82 66,82 50,108 98,108 82,82 92,82" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
                <line x1="74" y1="108" x2="74" y2="118" stroke="#86efac" stroke-width="3"/>
                <!-- Ting 2: Sol / objekt -->
                <circle cx="136" cy="54" r="13" fill="rgba(251,191,36,0.26)" stroke="#fbbf24" stroke-width="2"/>
                <rect x="122" y="84" width="28" height="24" rx="4" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/>
                <!-- Person -->
                <circle cx="192" cy="64" r="11" fill="none" stroke="#e2e8f0" stroke-width="2.2"/>
                <path d="M 176 106 C 176 88, 208 88, 208 106" fill="none" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round"/>
            </svg>`;
        case 'gr_havde_own':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="48" fill="rgba(74,222,128,0.1)" stroke="#4ade80" stroke-width="2" stroke-dasharray="4 4"/>
                <polygon points="130,42 110,92 150,92" fill="rgba(74,222,128,0.38)" stroke="#86efac" stroke-width="2"/>
                <circle cx="96" cy="54" r="8" fill="#fbbf24"/>
                <circle cx="166" cy="58" r="7" fill="#38bdf8"/>
                <circle cx="162" cy="96" r="7" fill="#7ec4ce"/>
            </svg>`;
        case 'gr_frisk_luft':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <path d="M 38 52 Q 86 36, 134 52 T 218 46" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>
                <path d="M 48 78 Q 102 64, 152 78 T 226 74" fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M 34 104 Q 88 92, 140 104 T 212 98" fill="none" stroke="#7ec4ce" stroke-width="2.6" stroke-linecap="round"/>
                <ellipse cx="196" cy="48" rx="9" ry="4.5" transform="rotate(-18 196 48)" fill="#4ade80"/>
                <ellipse cx="168" cy="100" rx="8" ry="4" transform="rotate(14 168 100)" fill="#86efac"/>
            </svg>`;
        case 'gr_rundt_omkring':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="46" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4"/>
                <circle cx="130" cy="75" r="11" fill="#4ade80" stroke="#bbf7d0" stroke-width="2"/>
                <circle cx="130" cy="29" r="7" fill="#7ec4ce"/><circle cx="170" cy="52" r="7" fill="#7ec4ce"/>
                <circle cx="170" cy="98" r="7" fill="#7ec4ce"/><circle cx="130" cy="121" r="7" fill="#7ec4ce"/>
                <circle cx="90" cy="98" r="7" fill="#7ec4ce"/><circle cx="90" cy="52" r="7" fill="#7ec4ce"/>
            </svg>`;
        case 'gr_men_contrast':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="130" y1="32" x2="130" y2="118" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4 4"/>
                <path d="M 116 62 L 56 62" stroke="#7ec4ce" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="62,54 46,62 62,70" fill="#7ec4ce"/>
                <path d="M 144 88 L 204 88" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="198,80 214,88 198,96" fill="#fbbf24"/>
            </svg>`;
        case 'gr_travlt':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="42" y1="60" x2="78" y2="60" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
                <line x1="30" y1="76" x2="74" y2="76" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                <line x1="48" y1="92" x2="78" y2="92" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
                <circle cx="144" cy="75" r="34" fill="rgba(248,113,113,0.14)" stroke="#f87171" stroke-width="3"/>
                <path d="M 144 52 L 144 75 L 164 82" fill="none" stroke="#fecaca" stroke-width="3" stroke-linecap="round"/>
                <path d="M 192 60 L 210 75 L 192 90" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
        case 'gr_rolig':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="34" fill="rgba(74,222,128,0.1)" stroke="#4ade80" stroke-width="2.5"/>
                <path d="M 130 56 L 130 75 L 144 75" fill="none" stroke="#86efac" stroke-width="2.8" stroke-linecap="round"/>
            </svg>`;
        case 'gr_blive_change':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="64" cy="75" r="14" fill="rgba(148,163,184,0.22)" stroke="#94a3b8" stroke-width="2.2"/>
                <path d="M 88 75 L 142 75" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
                <polygon points="136,68 150,75 136,82" fill="#7ec4ce"/>
                <circle cx="190" cy="75" r="28" fill="rgba(74,222,128,0.26)" stroke="#4ade80" stroke-width="2.8"/>
            </svg>`;
        case 'gr_taenkte_bubble':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="76" cy="96" r="18" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>
                <path d="M 52 134 C 52 116, 100 116, 100 134" fill="none" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/>
                <circle cx="108" cy="78" r="5" fill="#7ec4ce"/>
                <circle cx="124" cy="64" r="7.5" fill="#7ec4ce"/>
                <ellipse cx="172" cy="48" rx="44" ry="26" fill="rgba(126,196,206,0.18)" stroke="#7ec4ce" stroke-width="2.4"/>
                <polygon points="172,33 160,57 184,57" fill="#4ade80"/>
            </svg>`;
        case 'gr_grow_bars':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="36" y1="122" x2="224" y2="122" stroke="#334155" stroke-width="2"/>
                <polygon points="72,92 56,122 88,122" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
                <polygon points="130,64 108,122 152,122" fill="rgba(74,222,128,0.42)" stroke="#4ade80" stroke-width="2"/>
                <polygon points="194,28 164,122 224,122" fill="rgba(74,222,128,0.62)" stroke="#86efac" stroke-width="2.4"/>
                <path d="M 64 76 L 170 28" stroke="#7ec4ce" stroke-width="2.5" stroke-linecap="round"/>
                <polygon points="164,23 177,25 169,35" fill="#7ec4ce"/>
            </svg>`;
        case 'gr_stay_small':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <line x1="36" y1="122" x2="224" y2="122" stroke="#334155" stroke-width="2"/>
                <polygon points="72,92 56,122 88,122" fill="rgba(148,163,184,0.2)" stroke="#64748b" stroke-width="2"/>
                <polygon points="130,92 114,122 146,122" fill="rgba(148,163,184,0.2)" stroke="#64748b" stroke-width="2"/>
                <polygon points="188,92 172,122 204,122" fill="rgba(148,163,184,0.2)" stroke="#64748b" stroke-width="2"/>
                <line x1="56" y1="84" x2="204" y2="84" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 4"/>
            </svg>`;
        case 'gr_neg_no':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="38" fill="rgba(248,113,113,0.14)" stroke="#f87171" stroke-width="3"/>
                <line x1="112" y1="57" x2="148" y2="93" stroke="#fca5a5" stroke-width="4" stroke-linecap="round"/>
                <line x1="148" y1="57" x2="112" y2="93" stroke="#fca5a5" stroke-width="4" stroke-linecap="round"/>
            </svg>`;
        case 'gr_pos_yes':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="38" fill="rgba(74,222,128,0.14)" stroke="#4ade80" stroke-width="3"/>
                <polyline points="110,76 124,90 152,60" fill="none" stroke="#86efac" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
        case 'gr_dir_out':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <rect x="46" y="42" width="90" height="66" rx="10" fill="rgba(56,189,248,0.08)" stroke="#64748b" stroke-width="2.2"/>
                <circle cx="196" cy="75" r="14" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.5"/>
                <path d="M 104 75 L 174 75" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>
                <polygon points="168,68 180,75 168,82" fill="#7dd3fc"/>
            </svg>`;
        case 'gr_dir_in':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <rect x="124" y="42" width="90" height="66" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.4"/>
                <circle cx="169" cy="75" r="14" fill="rgba(56,189,248,0.35)" stroke="#bae6fd" stroke-width="2.5"/>
                <path d="M 48 75 L 146 75" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>
                <polygon points="140,68 152,75 140,82" fill="#7dd3fc"/>
            </svg>`;
        case 'gr_many_dots':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="84" cy="52" r="11" fill="#7ec4ce"/><circle cx="116" cy="48" r="11" fill="#7ec4ce"/><circle cx="148" cy="52" r="11" fill="#7ec4ce"/><circle cx="178" cy="56" r="11" fill="#7ec4ce"/>
                <circle cx="96" cy="82" r="11" fill="#bae6fd"/><circle cx="130" cy="78" r="11" fill="#bae6fd"/><circle cx="164" cy="84" r="11" fill="#bae6fd"/>
                <circle cx="112" cy="108" r="11" fill="#7ec4ce"/><circle cx="148" cy="108" r="11" fill="#7ec4ce"/>
            </svg>`;
        case 'gr_one_dot':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="130" cy="75" r="15" fill="none" stroke="#64748b" stroke-width="2.5"/>
                <circle cx="130" cy="75" r="7" fill="#94a3b8"/>
            </svg>`;
        case 's2_cause_for':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="72" cy="75" r="24" fill="rgba(126,196,206,0.16)" stroke="#7ec4ce" stroke-width="2.5"/>
                <circle cx="72" cy="75" r="7" fill="#7ec4ce"/>
                <path d="M 102 75 L 154 75" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
                <polygon points="150,68 164,75 150,82" fill="#7ec4ce"/>
                <circle cx="192" cy="75" r="24" fill="rgba(126,196,206,0.22)" stroke="#e2e8f0" stroke-width="2.5"/>
                <circle cx="192" cy="75" r="9" fill="#e2e8f0"/>
            </svg>`;
        case 's2_no_link':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="72" cy="75" r="22" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
                <line x1="120" y1="62" x2="140" y2="88" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="140" y1="62" x2="120" y2="88" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="192" cy="75" r="22" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
            </svg>`;
        case 's2_turn_around':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <path d="M 88 92 A 42 42 0 1 1 170 92" fill="none" stroke="#7ec4ce" stroke-width="3.5" stroke-linecap="round"/>
                <polygon points="80,82 88,98 100,85" fill="#7ec4ce"/>
                <circle cx="130" cy="78" r="10" fill="#e2e8f0"/>
            </svg>`;
        case 's2_give_to':
            return `<svg viewBox="0 0 260 150" class="kh-pure-diagram" aria-hidden="true">
                <rect x="0" y="0" width="260" height="150" fill="#141a22"/>
                <circle cx="62" cy="64" r="13" fill="none" stroke="#94a3b8" stroke-width="2.2"/>
                <path d="M 44 102 C 44 86, 80 86, 80 102" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M 92 75 Q 130 46 168 75" fill="none" stroke="#7ec4ce" stroke-width="3" stroke-linecap="round"/>
                <polygon points="163,67 175,78 159,80" fill="#7ec4ce"/>
                <rect x="118" y="42" width="20" height="20" rx="4" fill="rgba(126,196,206,0.28)" stroke="#7ec4ce" stroke-width="2"/>
                <circle cx="198" cy="64" r="13" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
                <path d="M 180 102 C 180 86, 216 86, 216 102" fill="none" stroke="#e2e8f0" stroke-width="2.4" stroke-linecap="round"/>
            </svg>`;
        case 's2_one_day':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <g fill="rgba(51,65,85,0.45)" stroke="#475569" stroke-width="2">
                        <rect x="20" y="54" width="26" height="42" rx="5"/>
                        <rect x="54" y="54" width="26" height="42" rx="5"/>
                        <rect x="88" y="54" width="26" height="42" rx="5"/>
                        <rect x="156" y="54" width="26" height="42" rx="5"/>
                        <rect x="190" y="54" width="26" height="42" rx="5"/>
                    </g>
                    <rect x="122" y="42" width="26" height="66" rx="6" fill="#fde047" stroke="#38bdf8" stroke-width="2.5"/>
                    <circle cx="135" cy="24" r="6" fill="#fde047"/>
                </svg>
            `;
        case 's2_all_days':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <g fill="rgba(251,146,60,0.45)" stroke="#fb923c" stroke-width="2">
                        <rect x="20" y="54" width="26" height="42" rx="5"/>
                        <rect x="54" y="54" width="26" height="42" rx="5"/>
                        <rect x="88" y="54" width="26" height="42" rx="5"/>
                        <rect x="122" y="54" width="26" height="42" rx="5"/>
                        <rect x="156" y="54" width="26" height="42" rx="5"/>
                        <rect x="190" y="54" width="26" height="42" rx="5"/>
                    </g>
                </svg>
            `;
        case 's2_har_sagt':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <!-- Konge-krone ved fortidspunkt + lydbølger -->
                    <polygon points="48,54 53,42 64,50 75,42 80,54" fill="#fde047"/>
                    <path d="M 92 40 Q 104 52 92 64" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 102 33 Q 118 52 102 71" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
                    <!-- Perfektum-tidslinje: før → gælder stadig NU -->
                    <line x1="22" y1="112" x2="216" y2="112" stroke="#475569" stroke-width="3"/>
                    <line x1="64" y1="112" x2="180" y2="112" stroke="#fde047" stroke-width="4"/>
                    <polygon points="178,105 192,112 178,119" fill="#fde047"/>
                    <circle cx="64" cy="112" r="8" fill="#fde047"/>
                    <line x1="192" y1="92" x2="192" y2="132" stroke="#38bdf8" stroke-width="3"/>
                    <circle cx="192" cy="112" r="7" fill="#38bdf8"/>
                </svg>
            `;
        case 's2_ikke_sagt':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="120" cy="64" r="24" fill="none" stroke="#fb923c" stroke-width="3" stroke-dasharray="5,4"/>
                    <line x1="102" y1="82" x2="138" y2="46" stroke="#fb923c" stroke-width="3.5"/>
                    <line x1="22" y1="116" x2="216" y2="116" stroke="#475569" stroke-width="2.5" stroke-dasharray="5,5"/>
                </svg>
            `;
        case 's2_finde_mand':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <!-- Prinsesse-node til venstre + fremtidspil mod mål (par) -->
                    <circle cx="52" cy="75" r="18" fill="rgba(244,114,182,0.25)" stroke="#f472b6" stroke-width="3"/>
                    <line x1="76" y1="75" x2="142" y2="75" stroke="#fde047" stroke-width="3.5" stroke-dasharray="6,4"/>
                    <polygon points="140,68 154,75 140,82" fill="#fde047"/>
                    <!-- Mål: Par (to sammenkoblede cirkler) -->
                    <circle cx="176" cy="75" r="16" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="3"/>
                    <circle cx="198" cy="75" r="16" fill="rgba(253,224,71,0.25)" stroke="#fde047" stroke-width="3"/>
                </svg>
            `;
        case 's2_blive_alene':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="80" cy="75" r="18" fill="rgba(148,163,184,0.2)" stroke="#94a3b8" stroke-width="2.5"/>
                    <circle cx="164" cy="75" r="20" fill="none" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="5,4"/>
                    <line x1="148" y1="91" x2="180" y2="59" stroke="#fb923c" stroke-width="3"/>
                </svg>
            `;
        case 's2_taler_bedst':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <!-- 3 stigende søjler (god → bedre → BEDST) -->
                    <rect x="36" y="96" width="32" height="34" rx="4" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>
                    <rect x="82" y="72" width="32" height="58" rx="4" fill="#0369a1" stroke="#38bdf8" stroke-width="2"/>
                    <rect x="128" y="42" width="36" height="88" rx="5" fill="#ca8a04" stroke="#fde047" stroke-width="3"/>
                    <!-- Krone over den højeste søjle -->
                    <polygon points="134,34 138,22 146,30 154,22 158,34" fill="#fde047"/>
                    <!-- Talebølger ud fra nr. 1 -->
                    <path d="M 176 58 Q 190 74 176 90" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 188 48 Q 208 74 188 100" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
                </svg>
            `;
        case 's2_taler_daarligst':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <rect x="44" y="108" width="34" height="22" rx="4" fill="rgba(251,146,60,0.45)" stroke="#fb923c" stroke-width="2"/>
                    <rect x="92" y="42" width="34" height="88" rx="5" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="4,4"/>
                    <line x1="158" y1="62" x2="188" y2="92" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                    <line x1="188" y1="62" x2="158" y2="92" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                </svg>
            `;
        case 's2_taber':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="120" cy="75" r="32" fill="none" stroke="#fb923c" stroke-width="3" stroke-dasharray="6,4"/>
                    <line x1="100" y1="55" x2="140" y2="95" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                    <line x1="140" y1="55" x2="100" y2="95" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                </svg>
            `;
        // --- SÆTNING 3 (Linje 2) ---
        case 's3_stolt':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="105" cy="54" r="16" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="3"/>
                    <path d="M 80 124 Q 105 84 130 124" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="3"/>
                    <polygon points="92,32 97,20 105,28 113,20 118,32" fill="#fde047"/>
                    <line x1="142" y1="74" x2="142" y2="34" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="135,38 142,24 149,38" fill="#fde047"/>
                    <path d="M 164 46 Q 178 62 164 78" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 176 38 Q 196 62 176 86" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
                </svg>
            `;
        case 's3_genert':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="115" cy="82" r="14" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" stroke-width="2.5"/>
                    <path d="M 96 126 Q 115 104 134 126" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
                    <line x1="154" y1="54" x2="154" y2="94" stroke="#fb923c" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="147,90 154,104 161,90" fill="#fb923c"/>
                </svg>
            `;
        case 's3_kan_tale':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="58" cy="76" r="18" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="3"/>
                    <path d="M 88 58 Q 102 76 88 94" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 100 46 Q 120 76 100 106" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
                    <circle cx="154" cy="52" r="13" fill="rgba(253,224,71,0.2)" stroke="#fde047" stroke-width="2.5"/>
                    <circle cx="188" cy="82" r="16" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.5"/>
                    <circle cx="150" cy="104" r="11" fill="rgba(43,110,120,0.4)" stroke="#7ec4ce" stroke-width="2.5"/>
                </svg>
            `;
        case 's3_kompliceret':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <g stroke="#38bdf8" stroke-width="2.2" opacity="0.85">
                        <line x1="56" y1="42" x2="120" y2="34"/><line x1="120" y1="34" x2="184" y2="50"/>
                        <line x1="56" y1="42" x2="88" y2="88"/><line x1="120" y1="34" x2="152" y2="84"/>
                        <line x1="184" y1="50" x2="152" y2="84"/><line x1="88" y1="88" x2="152" y2="84"/>
                        <line x1="88" y1="88" x2="62" y2="120"/><line x1="152" y1="84" x2="182" y2="118"/>
                        <line x1="62" y1="120" x2="124" y2="116"/><line x1="124" y1="116" x2="182" y2="118"/>
                        <line x1="56" y1="42" x2="152" y2="84"/><line x1="120" y1="34" x2="88" y2="88"/>
                    </g>
                    <g fill="#fde047" stroke="#0b1326" stroke-width="2">
                        <circle cx="56" cy="42" r="9"/><circle cx="120" cy="34" r="11"/><circle cx="184" cy="50" r="9"/>
                        <circle cx="88" cy="88" r="10"/><circle cx="152" cy="84" r="11"/>
                        <circle cx="62" cy="120" r="8"/><circle cx="124" cy="116" r="9"/><circle cx="182" cy="118" r="8"/>
                    </g>
                </svg>
            `;
        case 's3_enkelt':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <line x1="70" y1="75" x2="170" y2="75" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="70" cy="75" r="9" fill="#fb923c"/>
                    <circle cx="170" cy="75" r="9" fill="#fb923c"/>
                </svg>
            `;
        // --- SÆTNING 4 (Linje 3) ---
        case 's4_frem':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="52" cy="54" r="11" fill="rgba(148,163,184,0.22)" stroke="#64748b" stroke-width="2"/>
                    <circle cx="52" cy="96" r="11" fill="rgba(148,163,184,0.22)" stroke="#64748b" stroke-width="2"/>
                    <line x1="78" y1="75" x2="152" y2="75" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="150,67 166,75 150,83" fill="#fde047"/>
                    <circle cx="186" cy="75" r="16" fill="#fde047" stroke="#38bdf8" stroke-width="3"/>
                </svg>
            `;
        case 's4_tilbage':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="58" cy="75" r="15" fill="rgba(251,146,60,0.3)" stroke="#fb923c" stroke-width="2.5"/>
                    <line x1="164" y1="75" x2="90" y2="75" stroke="#fb923c" stroke-width="3.5" stroke-dasharray="5,4"/>
                    <polygon points="92,67 76,75 92,83" fill="#fb923c"/>
                    <circle cx="182" cy="75" r="13" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4,4"/>
                </svg>
            `;
        case 's4_glad':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="120" cy="75" r="42" fill="rgba(253,224,71,0.14)" stroke="#fde047" stroke-width="3.5"/>
                    <circle cx="104" cy="64" r="4.5" fill="#fde047"/>
                    <circle cx="136" cy="64" r="4.5" fill="#fde047"/>
                    <path d="M 98 84 Q 120 106 142 84" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
                </svg>
            `;
        case 's4_ked':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="120" cy="75" r="42" fill="rgba(148,163,184,0.1)" stroke="#94a3b8" stroke-width="3"/>
                    <circle cx="104" cy="64" r="4" fill="#94a3b8"/>
                    <circle cx="136" cy="64" r="4" fill="#94a3b8"/>
                    <path d="M 98 98 Q 120 78 142 98" fill="none" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                </svg>
            `;
        case 's4_ogsaa':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="56" cy="52" r="14" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="2.5"/>
                    <line x1="76" y1="52" x2="170" y2="66" stroke="#38bdf8" stroke-width="3"/>
                    <circle cx="56" cy="100" r="14" fill="#fde047" stroke="#38bdf8" stroke-width="2.5"/>
                    <line x1="76" y1="100" x2="170" y2="82" stroke="#fde047" stroke-width="3.5"/>
                    <polygon points="168,75 184,78 169,88" fill="#fde047"/>
                    <circle cx="196" cy="75" r="14" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="2.5"/>
                </svg>
            `;
        case 's4_kun_en':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="56" cy="52" r="14" fill="rgba(148,163,184,0.25)" stroke="#94a3b8" stroke-width="2.5"/>
                    <line x1="76" y1="52" x2="174" y2="52" stroke="#94a3b8" stroke-width="3"/>
                    <polygon points="172,46 186,52 172,58" fill="#94a3b8"/>
                    <circle cx="56" cy="104" r="14" fill="none" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="4,3"/>
                    <line x1="82" y1="94" x2="104" y2="114" stroke="#fb923c" stroke-width="3"/>
                    <line x1="104" y1="94" x2="82" y2="114" stroke="#fb923c" stroke-width="3"/>
                </svg>
            `;
        case 's4_mange_sange':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <g stroke="#fde047" stroke-width="3" fill="#fde047">
                        <circle cx="52" cy="96" r="7"/><line x1="59" y1="96" x2="59" y2="52"/>
                        <circle cx="88" cy="88" r="7"/><line x1="95" y1="88" x2="95" y2="44"/>
                        <line x1="59" y1="52" x2="95" y2="44" stroke-width="4.5"/>
                    </g>
                    <g stroke="#38bdf8" stroke-width="3" fill="#38bdf8">
                        <circle cx="136" cy="76" r="7"/><line x1="143" y1="76" x2="143" y2="34"/>
                        <circle cx="176" cy="68" r="7"/><line x1="183" y1="68" x2="183" y2="26"/>
                        <line x1="143" y1="34" x2="183" y2="26" stroke-width="4.5"/>
                    </g>
                    <g stroke="#7ec4ce" stroke-width="2.5" fill="#7ec4ce">
                        <circle cx="146" cy="118" r="6"/><line x1="152" y1="118" x2="152" y2="84"/>
                        <circle cx="192" cy="110" r="6"/><line x1="198" y1="110" x2="198" y2="76"/>
                        <line x1="152" y1="84" x2="198" y2="76" stroke-width="3.5"/>
                    </g>
                </svg>
            `;
        case 's4_ingen_sange':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="114" cy="92" r="9" fill="none" stroke="#64748b" stroke-width="2.5"/>
                    <line x1="123" y1="92" x2="123" y2="48" stroke="#64748b" stroke-width="2.5"/>
                    <line x1="88" y1="108" x2="152" y2="42" stroke="#fb923c" stroke-width="4" stroke-linecap="round"/>
                </svg>
            `;
        case 's4_aldrig':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <g fill="rgba(51,65,85,0.3)" stroke="#475569" stroke-width="2" stroke-dasharray="4,3">
                        <rect x="20" y="54" width="26" height="42" rx="5"/>
                        <rect x="54" y="54" width="26" height="42" rx="5"/>
                        <rect x="88" y="54" width="26" height="42" rx="5"/>
                        <rect x="122" y="54" width="26" height="42" rx="5"/>
                        <rect x="156" y="54" width="26" height="42" rx="5"/>
                        <rect x="190" y="54" width="26" height="42" rx="5"/>
                    </g>
                    <line x1="30" y1="108" x2="210" y2="42" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                </svg>
            `;
        case 's4_god_til':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="146" cy="75" r="42" fill="none" stroke="#38bdf8" stroke-width="3" opacity="0.5"/>
                    <circle cx="146" cy="75" r="25" fill="none" stroke="#38bdf8" stroke-width="3"/>
                    <circle cx="146" cy="75" r="10" fill="#fde047"/>
                    <line x1="36" y1="75" x2="132" y2="75" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="128,67 144,75 128,83" fill="#fde047"/>
                </svg>
            `;
        case 's4_svaer':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="152" cy="75" r="38" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5,4"/>
                    <circle cx="152" cy="75" r="12" fill="none" stroke="#64748b" stroke-width="2"/>
                    <path d="M 34 86 Q 82 96 108 118" fill="none" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="102,122 118,124 110,110" fill="#fb923c"/>
                </svg>
            `;
        // --- SÆTNING 5 (Linje 4) ---
        case 's5_proever':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="48" cy="102" r="14" fill="#fde047" stroke="#38bdf8" stroke-width="2.5"/>
                    <rect x="108" y="82" width="14" height="44" rx="4" fill="#475569"/>
                    <path d="M 64 96 Q 115 24 176 62" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="172,54 188,67 170,70" fill="#fde047"/>
                    <circle cx="196" cy="74" r="13" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="3"/>
                </svg>
            `;
        case 's5_giver_op':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="62" cy="102" r="14" fill="rgba(148,163,184,0.25)" stroke="#94a3b8" stroke-width="2.5"/>
                    <rect x="114" y="42" width="14" height="84" rx="4" fill="#fb923c" opacity="0.65"/>
                    <line x1="78" y1="102" x2="104" y2="102" stroke="#fb923c" stroke-width="3" stroke-dasharray="4,4"/>
                </svg>
            `;
        case 's5_raabte':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="62" cy="75" r="20" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="3.5"/>
                    <path d="M 96 54 Q 114 75 96 96" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <path d="M 116 38 Q 144 75 116 112" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
                    <path d="M 140 24 Q 178 75 140 126" fill="none" stroke="#7ec4ce" stroke-width="3.5" stroke-linecap="round"/>
                </svg>
            `;
        case 's5_hviskede':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="88" cy="75" r="16" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" stroke-width="2.5"/>
                    <path d="M 116 68 Q 124 75 116 82" fill="none" stroke="#fb923c" stroke-width="2" stroke-dasharray="3,3"/>
                </svg>
            `;
        // --- SÆTNING 6 (Linje 5) ---
        case 's6_ryste_hoved':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="120" cy="75" r="28" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="3"/>
                    <line x1="78" y1="75" x2="36" y2="75" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="40,67 24,75 40,83" fill="#fde047"/>
                    <line x1="162" y1="75" x2="204" y2="75" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                    <polygon points="200,67 216,75 200,83" fill="#fde047"/>
                </svg>
            `;
        case 's6_nikke':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="120" cy="75" r="26" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" stroke-width="2.5"/>
                    <line x1="120" y1="40" x2="120" y2="18" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="113,22 120,10 127,22" fill="#fb923c"/>
                    <line x1="120" y1="110" x2="120" y2="132" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="113,128 120,140 127,128" fill="#fb923c"/>
                </svg>
            `;
        case 's6_svarede':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <rect x="26" y="34" width="76" height="40" rx="10" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.5"/>
                    <rect x="138" y="76" width="76" height="40" rx="10" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="3"/>
                    <path d="M 108 54 Q 134 54 146 72" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4,3"/>
                    <path d="M 132 96 Q 94 96 74 82" fill="none" stroke="#fde047" stroke-width="3.5"/>
                    <polygon points="79,77 65,77 73,88" fill="#fde047"/>
                </svg>
            `;
        case 's6_tilladelse':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <line x1="120" y1="26" x2="120" y2="50" stroke="#7ec4ce" stroke-width="5" stroke-linecap="round"/>
                    <line x1="120" y1="100" x2="120" y2="124" stroke="#7ec4ce" stroke-width="5" stroke-linecap="round"/>
                    <line x1="46" y1="75" x2="180" y2="75" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
                    <polygon points="176,66 196,75 176,84" fill="#fde047"/>
                </svg>
            `;
        case 's6_forbud':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <line x1="128" y1="24" x2="128" y2="126" stroke="#fb923c" stroke-width="6" stroke-linecap="round"/>
                    <circle cx="76" cy="75" r="22" fill="none" stroke="#fb923c" stroke-width="3.5"/>
                    <line x1="60" y1="91" x2="92" y2="59" stroke="#fb923c" stroke-width="3.5"/>
                </svg>
            `;
        case 's7_udenfor':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="88" cy="75" r="46" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2.5"/>
                    <circle cx="72" cy="64" r="12" fill="#38bdf8"/>
                    <circle cx="104" cy="86" r="12" fill="#38bdf8"/>
                    <line x1="142" y1="75" x2="176" y2="75" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="4,4"/>
                    <circle cx="196" cy="75" r="14" fill="rgba(253,224,71,0.22)" stroke="#fde047" stroke-width="3"/>
                </svg>
            `;
        case 's7_alle_med':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="120" cy="75" r="50" fill="rgba(148,163,184,0.12)" stroke="#94a3b8" stroke-width="2.5"/>
                    <circle cx="98" cy="64" r="11" fill="#fb923c"/>
                    <circle cx="142" cy="64" r="11" fill="#fb923c"/>
                    <circle cx="120" cy="96" r="11" fill="#fb923c"/>
                </svg>
            `;
        case 's7_lo':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="96" cy="75" r="36" fill="rgba(253,224,71,0.15)" stroke="#fde047" stroke-width="3"/>
                    <path d="M 80 65 Q 86 58 92 65" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 100 65 Q 106 58 112 65" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 78 80 Q 96 102 114 80 Z" fill="#38bdf8"/>
                    <path d="M 146 52 Q 162 75 146 98" fill="none" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                    <path d="M 164 40 Q 186 75 164 110" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                </svg>
            `;
        // --- SÆTNING 9 (Linje 8): egen, bære, sprang, kommer ---
        case 's8_egen':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <rect x="40" y="34" width="160" height="82" rx="41" fill="rgba(56,189,248,0.12)" stroke="#fde047" stroke-width="3"/>
                    <circle cx="88" cy="75" r="18" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="3"/>
                    <line x1="108" y1="75" x2="134" y2="75" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                    <circle cx="152" cy="75" r="16" fill="#fde047" stroke="#0b1326" stroke-width="2"/>
                </svg>
            `;
        case 's8_andens':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="54" cy="75" r="15" fill="rgba(148,163,184,0.2)" stroke="#94a3b8" stroke-width="2.5"/>
                    <line x1="76" y1="75" x2="106" y2="75" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="4,3"/>
                    <rect x="116" y="38" width="98" height="74" rx="37" fill="rgba(251,146,60,0.12)" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="5,4"/>
                    <circle cx="146" cy="75" r="13" fill="#fb923c"/>
                    <circle cx="186" cy="75" r="13" fill="rgba(148,163,184,0.3)" stroke="#94a3b8" stroke-width="2"/>
                </svg>
            `;
        case 's8_baere':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <circle cx="120" cy="48" r="18" fill="#fde047" stroke="#38bdf8" stroke-width="2.5"/>
                    <rect x="64" y="74" width="112" height="16" rx="8" fill="#2b6e78" stroke="#7ec4ce" stroke-width="2.5"/>
                    <line x1="92" y1="126" x2="92" y2="98" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="85,102 92,90 99,102" fill="#38bdf8"/>
                    <line x1="148" y1="126" x2="148" y2="98" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="141,102 148,90 155,102" fill="#38bdf8"/>
                </svg>
            `;
        case 's8_for_tung':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="120" cy="54" r="18" fill="rgba(251,146,60,0.3)" stroke="#fb923c" stroke-width="2.5"/>
                    <path d="M 56 82 Q 120 116 184 82" fill="none" stroke="#fb923c" stroke-width="4" stroke-dasharray="6,4" stroke-linecap="round"/>
                    <line x1="120" y1="96" x2="120" y2="128" stroke="#fb923c" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="113,124 120,136 127,124" fill="#fb923c"/>
                </svg>
            `;
        case 's8_sprang':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <!-- Jordlinje til venstre + høj ryg/sadel til højre -->
                    <line x1="22" y1="122" x2="108" y2="122" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
                    <rect x="132" y="84" width="84" height="22" rx="11" fill="#2b6e78" stroke="#7ec4ce" stroke-width="2.5"/>
                    <!-- Start-position (stiplet) -->
                    <circle cx="48" cy="104" r="12" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4,3"/>
                    <!-- Høj dynamisk spring-bue op på ryggen -->
                    <path d="M 54 92 Q 96 14 162 56" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
                    <polygon points="154,58 170,63 163,47" fill="#fde047"/>
                    <!-- Landings-position øverst -->
                    <circle cx="174" cy="66" r="14" fill="#fde047" stroke="#38bdf8" stroke-width="3"/>
                </svg>
            `;
        case 's8_blev_nede':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <line x1="22" y1="122" x2="218" y2="122" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="72" cy="104" r="14" fill="rgba(148,163,184,0.25)" stroke="#94a3b8" stroke-width="2.5"/>
                    <rect x="136" y="84" width="76" height="22" rx="11" fill="none" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="5,4"/>
                </svg>
            `;
        case 's8_kommer':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#0b1326"/>
                    <line x1="28" y1="62" x2="66" y2="62" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
                    <line x1="20" y1="75" x2="62" y2="75" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                    <line x1="28" y1="88" x2="66" y2="88" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
                    <circle cx="96" cy="75" r="18" fill="#fde047" stroke="#38bdf8" stroke-width="3"/>
                    <line x1="122" y1="75" x2="188" y2="75" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
                    <polygon points="184,66 204,75 184,84" fill="#fde047"/>
                </svg>
            `;
        case 's8_gaar_vaek':
            return `
                <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
                    <rect width="240" height="150" rx="9" fill="#18121e"/>
                    <circle cx="152" cy="75" r="16" fill="rgba(148,163,184,0.22)" stroke="#94a3b8" stroke-width="2.5"/>
                    <line x1="126" y1="75" x2="54" y2="75" stroke="#fb923c" stroke-width="3.5" stroke-dasharray="5,4" stroke-linecap="round"/>
                    <polygon points="58,67 42,75 58,83" fill="#fb923c"/>
                </svg>
            `;
        default:
            return '';
    }
}

function renderFamilyTreeDiagram(variant) {
    // 1 forældre-node til venstre → 3 sønne-prikker lodret til højre (øverst = storebror, midt = mellembror, nederst = yngste)
    const nodes = [
        { y: 34, key: 'top' },
        { y: 75, key: 'middle' },
        { y: 116, key: 'bottom' }
    ];

    const isLit = (key) => {
        if (variant === 'family_top') return key === 'top';
        if (variant === 'family_middle') return key === 'middle';
        if (variant === 'family_bottom') return key === 'bottom';
        if (variant === 'family_not_top') return key !== 'top';
        if (variant === 'family_not_middle') return key !== 'middle';
        if (variant === 'family_not_bottom') return key !== 'bottom';
        return false;
    };

    const isPrimary = variant === 'family_top' || variant === 'family_middle';
    const bg = isPrimary ? '#0b1326' : '#18121e';
    const activeFill = isPrimary ? '#fde047' : '#fb923c';
    const activeGlow = isPrimary ? 'rgba(253, 224, 71, 0.28)' : 'rgba(251, 146, 60, 0.22)';
    const activeStroke = isPrimary ? '#38bdf8' : '#fdba74';

    const branches = nodes.map(n => {
        const lit = isLit(n.key);
        return `<line x1="74" y1="75" x2="156" y2="${n.y}" stroke="${lit ? activeFill : '#334155'}" stroke-width="${lit ? 3.5 : 2}" stroke-dasharray="${lit ? '' : '4,4'}"/>`;
    }).join('');

    const dots = nodes.map(n => {
        const lit = isLit(n.key);
        if (lit) {
            return `
                <circle cx="176" cy="${n.y}" r="22" fill="${activeGlow}"/>
                <circle cx="176" cy="${n.y}" r="14" fill="${activeFill}" stroke="${activeStroke}" stroke-width="2.5"/>
            `;
        }
        return `
            <circle cx="176" cy="${n.y}" r="11" fill="rgba(51,65,85,0.45)" stroke="#475569" stroke-width="2"/>
        `;
    }).join('');

    return `
        <svg viewBox="0 0 240 150" width="100%" style="display:block; aspect-ratio:16/10; border-radius:9px;" aria-hidden="true">
            <rect width="240" height="150" rx="9" fill="${bg}"/>
            <!-- Forældre-node (far) -->
            <circle cx="52" cy="75" r="22" fill="rgba(56,189,248,0.16)" stroke="#94a3b8" stroke-width="2.5"/>
            <circle cx="52" cy="69" r="6.5" fill="#cbd5e1"/>
            <path d="M 41 86 Q 52 77 63 86" fill="none" stroke="#cbd5e1" stroke-width="2.8" stroke-linecap="round"/>
            ${branches}
            ${dots}
        </svg>
    `;
}

export function findSentence1NodeByToken(token, tokenIndex = 0) {
    if (!token) return SENTENCE_1_VISUAL_NODES[0];
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();

    if (rawText === 'gammel' || rawKey === 'gammel') {
        return tokenIndex <= 9
            ? SENTENCE_1_VISUAL_NODES.find(n => n.id === 'gammel_gaard')
            : SENTENCE_1_VISUAL_NODES.find(n => n.id === 'gammel_far');
    }

    if (rawText === 'der' || rawKey === 'der') {
        if (token.type === 'pro' || tokenIndex >= 20) {
            return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'der_var_saa_kloge');
        }
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'var_der');
    }

    if (rawText === 'var' || rawKey === 'være') {
        if (tokenIndex >= 20) {
            return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'der_var_saa_kloge');
        }
        return SENTENCE_1_VISUAL_NODES.find(n => n.id === 'var_der');
    }

    for (const node of SENTENCE_1_VISUAL_NODES) {
        if (node.matchTokens.includes(rawText) || node.matchTokens.includes(rawKey)) {
            return node;
        }
    }
    return SENTENCE_1_VISUAL_NODES[0];
}

// ============================================================================
// ORDLØSE DIAGRAM-LAG TIL GRAMMATISKE / RELATIONELLE ORD
// ============================================================================
const HYBRID_DIAGRAM_IDS = new Set([
    'var_der', 'i_den', 'far_havde_soenner', 'der_var_saa_kloge',
    'fortalte_dem', 'hans_datter', 'vinder_hende',
    'tager_til_slottet', 'hest_vs_ged',
    // Grantræet Del 1 hybrid-chunks (billede + grammatisk overlay)
    'gr_s1_ude_i_skoven', 'gr_s1_vinterskov', 'gr_s1_stod_der_grantrae', 'gr_s1_havde_god_plads',
    'gr_s1_rundt_omkring_graner', 'gr_s1_travlt_blive_stort', 'gr_s1_kom_boern_kurve',
    'gr_s1_ligesom_gamle_traeer', 'gr_s1_hare_sprang_over', 'gr_s1_hvert_aar_voksede',
    'gr_s1_bare_stort_trae', 'gr_s1_bliver_faeldet', 'gr_s1_ind_varm_stue',
    // Grantræet Del 2 hybrid-chunks (billede + grammatisk overlay)
    'gr_s2_vaagnede', 'gr_s2_balje_sand', 'gr_s2_kom_begyndte',
    'gr_s2_haengte_satte', 'gr_s2_helt_oppe_toppen', 'gr_s2_de_piger',
    'gr_s2_de_lys', 'gr_s2_roeg_kvist', 'gr_s2_det_kvist', 'gr_s2_doere',
    'gr_s2_jublede', 'gr_s2_boern_dans', 'gr_s2_gave_zoom',
    // Grantræet Del 3 hybrid-chunks (billede + grammatisk overlay)
    'gr_s3_tjenestefolk_tog', 'gr_s3_slaebte_op_loft', 'gr_s3_aldrig_sollys', 'gr_s3_planter_ude_igen',
    'gr_s3_dagene_gik_ensomt', 'gr_s3_fortalte_mus', 'gr_s3_set_meget', 'gr_s3_vaeret_lykkelig',
    'gr_s3_foraar_endelig', 'gr_s3_trak_ned_gaard', 'gr_s3_gule_visne_grene', 'gr_s3_livet_igen_jubel',
    'gr_s3_drenge_danset_jul', 'gr_s3_rev_stjerne_af', 'gr_s3_sukkede_stille', 'gr_s3_forbi_suk', 'gr_s3_karl_oekse'
]);

function renderHybridOverlaySvg(nodeId, side) {
    if (!HYBRID_DIAGRAM_IDS.has(nodeId)) return '';
    const isLeft = side === 'left';

    switch (nodeId) {
        case 'var_der':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.78)"/>
                        <line x1="20" y1="128" x2="214" y2="128" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
                        <polygon points="212,122 224,128 212,134" fill="#94a3b8"/>
                        <line x1="180" y1="114" x2="180" y2="142" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3,3"/>
                        <path d="M 174 120 Q 124 96 76 120" fill="none" stroke="#fde047" stroke-width="3"/>
                        <polygon points="80,113 69,122 83,123" fill="#fde047"/>
                        <circle cx="68" cy="128" r="8" fill="#fde047" stroke="#0b1326" stroke-width="2"/>
                        <circle cx="68" cy="128" r="14" fill="none" stroke="#38bdf8" stroke-width="2"/>
                    </svg>
                `
                : `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <circle cx="120" cy="60" r="24" fill="rgba(15,23,42,0.52)" stroke="#fb923c" stroke-width="3" stroke-dasharray="6,4"/>
                        <line x1="102" y1="78" x2="138" y2="42" stroke="#fb923c" stroke-width="3.5"/>
                        <rect x="0" y="106" width="240" height="44" fill="rgba(24, 18, 30, 0.78)"/>
                        <line x1="20" y1="128" x2="214" y2="128" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
                        <polygon points="212,122 224,128 212,134" fill="#94a3b8"/>
                        <circle cx="68" cy="128" r="6" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="3,2"/>
                        <line x1="180" y1="112" x2="180" y2="144" stroke="#fb923c" stroke-width="2.5"/>
                        <circle cx="180" cy="128" r="8" fill="#fb923c"/>
                    </svg>
                `;

        case 'i_den':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="28" y="22" width="124" height="104" rx="10" fill="rgba(56,189,248,0.10)" stroke="#38bdf8" stroke-width="3"/>
                        <circle cx="206" cy="110" r="16" fill="rgba(244,114,182,0.88)" stroke="#ffffff" stroke-width="2.5"/>
                        <circle cx="206" cy="110" r="5" fill="#ffffff"/>
                        <path d="M 202 90 Q 176 22 118 68" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
                        <polygon points="126,71 108,76 117,59" fill="#fde047"/>
                    </svg>
                `
                : `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="14" y="22" width="102" height="104" rx="10" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6,4"/>
                        <line x1="122" y1="78" x2="176" y2="78" stroke="#fb923c" stroke-width="4.5" stroke-linecap="round"/>
                        <polygon points="172,70 188,78 172,86" fill="#fb923c"/>
                        <circle cx="206" cy="78" r="14" fill="rgba(251,146,60,0.85)" stroke="#ffffff" stroke-width="2.5"/>
                    </svg>
                `;

        case 'far_havde_soenner':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.78)"/>
                        <circle cx="48" cy="126" r="13" fill="#0284c7" stroke="#fde047" stroke-width="2.5"/>
                        <line x1="62" y1="120" x2="132" y2="112" stroke="#4ade80" stroke-width="3"/>
                        <line x1="62" y1="126" x2="132" y2="126" stroke="#4ade80" stroke-width="3"/>
                        <line x1="62" y1="132" x2="132" y2="140" stroke="#4ade80" stroke-width="3"/>
                        <circle cx="144" cy="112" r="6" fill="#4ade80"/>
                        <circle cx="144" cy="126" r="6" fill="#4ade80"/>
                        <circle cx="144" cy="140" r="6" fill="#4ade80"/>
                        <circle cx="186" cy="126" r="5" fill="#fde047"/>
                        <circle cx="202" cy="126" r="5" fill="#fde047"/>
                        <circle cx="218" cy="126" r="5" fill="#fde047"/>
                    </svg>
                `
                : `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="102" width="240" height="48" fill="rgba(24, 18, 30, 0.78)"/>
                        <circle cx="56" cy="126" r="13" fill="#334155" stroke="#94a3b8" stroke-width="2.5"/>
                        <line x1="74" y1="126" x2="148" y2="126" stroke="#fb923c" stroke-width="3" stroke-dasharray="6,5"/>
                        <circle cx="176" cy="126" r="15" fill="none" stroke="#fb923c" stroke-width="3" stroke-dasharray="5,3"/>
                        <line x1="164" y1="138" x2="188" y2="114" stroke="#fb923c" stroke-width="3"/>
                    </svg>
                `;

        case 'gr_s1_ude_i_skoven':
        case 'gr_s1_vinterskov':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Hus/ramme (inde) til venstre -->
                    <rect x="26" y="112" width="38" height="28" rx="4" fill="rgba(148,163,184,0.16)" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
                    <!-- Pil UD -->
                    <line x1="72" y1="126" x2="132" y2="126" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="128,119 142,126 128,133" fill="#38bdf8"/>
                    <!-- Træer UDE til højre -->
                    <polygon points="168,111 157,138 179,138" fill="#4ade80"/>
                    <polygon points="196,108 183,138 209,138" fill="#22c55e" stroke="#fde047" stroke-width="1.5"/>
                </svg>
            ` : '';

        case 'gr_s1_stod_der_grantrae':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Scene-ramme (der) med grantræ -->
                    <rect x="18" y="109" width="76" height="34" rx="7" fill="rgba(126,196,206,0.14)" stroke="#7ec4ce" stroke-width="2" stroke-dasharray="4 3"/>
                    <polygon points="44,114 34,136 54,136" fill="#4ade80"/>
                    <circle cx="74" cy="126" r="7" fill="#fde047"/>
                    <!-- Datidspil <- -->
                    <line x1="212" y1="126" x2="122" y2="126" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="128,119 114,126 128,133" fill="#f87171"/>
                    <circle cx="110" cy="126" r="7" fill="#ef4444" stroke="#fca5a5" stroke-width="1.8"/>
                    <line x1="212" y1="112" x2="212" y2="140" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                </svg>
            ` : '';

        case 'gr_s1_havde_god_plads':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Grantræet (det) -->
                    <circle cx="46" cy="126" r="13" fill="#15803d" stroke="#fde047" stroke-width="2.5"/>
                    <polygon points="46,117 39,132 53,132" fill="#86efac"/>
                    <!-- 3 forbindelseslinjer (havde: sol, luft, plads) -->
                    <line x1="60" y1="120" x2="132" y2="112" stroke="#4ade80" stroke-width="2.8"/>
                    <line x1="60" y1="126" x2="132" y2="126" stroke="#4ade80" stroke-width="2.8"/>
                    <line x1="60" y1="132" x2="132" y2="140" stroke="#4ade80" stroke-width="2.8"/>
                    <!-- 3 goder -->
                    <circle cx="146" cy="112" r="6" fill="#fbbf24"/>
                    <path d="M 140 126 Q 148 122, 156 126" fill="none" stroke="#7dd3fc" stroke-width="2.5" stroke-linecap="round"/>
                    <rect x="140" y="135" width="14" height="10" rx="2" fill="rgba(74,222,128,0.45)" stroke="#4ade80" stroke-width="1.5"/>
                    <!-- 3 gule prikker (samme signatur som far, som havde 3 sønner) -->
                    <circle cx="186" cy="126" r="4.5" fill="#fde047"/>
                    <circle cx="202" cy="126" r="4.5" fill="#fde047"/>
                    <circle cx="218" cy="126" r="4.5" fill="#fde047"/>
                </svg>
            ` : '';

        case 'gr_s1_rundt_omkring_graner':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Lille træ i centrum omgivet af større træer -->
                    <circle cx="74" cy="126" r="20" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3"/>
                    <polygon points="74,119 69,131 79,131" fill="#fde047"/>
                    <circle cx="52" cy="126" r="5" fill="#4ade80"/>
                    <circle cx="96" cy="126" r="5" fill="#4ade80"/>
                    <circle cx="62" cy="109" r="5" fill="#4ade80"/>
                    <circle cx="86" cy="109" r="5" fill="#4ade80"/>
                    <circle cx="62" cy="143" r="5" fill="#4ade80"/>
                    <circle cx="86" cy="143" r="5" fill="#4ade80"/>
                    <!-- Størrelseskontrast til højre -->
                    <polygon points="148,125 142,138 154,138" fill="#fde047"/>
                    <polygon points="174,113 164,138 184,138" fill="#4ade80"/>
                    <polygon points="204,108 192,138 216,138" fill="#22c55e"/>
                </svg>
            ` : '';

        case 'gr_s1_travlt_blive_stort':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Hurtige fremad-pile (travlt) -->
                    <path d="M 24 126 L 68 126" stroke="#f97316" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="62,119 74,126 62,133" fill="#f97316"/>
                    <polygon points="78,119 90,126 78,133" fill="#fbbf24"/>
                    <!-- 3 stigende vækst-søjler (blive stort) -->
                    <rect x="114" y="128" width="20" height="14" rx="3" fill="rgba(148,163,184,0.45)" stroke="#94a3b8" stroke-width="1.5"/>
                    <rect x="148" y="119" width="22" height="23" rx="3" fill="rgba(56,189,248,0.5)" stroke="#38bdf8" stroke-width="1.8"/>
                    <rect x="184" y="108" width="26" height="34" rx="4" fill="rgba(74,222,128,0.6)" stroke="#4ade80" stroke-width="2.2"/>
                </svg>
            ` : '';

        case 'gr_s1_kom_boern_kurve':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Ind-pil ind i skov -->
                    <line x1="18" y1="126" x2="62" y2="126" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="58,119 70,126 58,133" fill="#38bdf8"/>
                    <rect x="74" y="111" width="32" height="30" rx="5" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="2"/>
                    <!-- Fyldt kurv (6 bær) -->
                    <circle cx="134" cy="120" r="4.5" fill="#f87171"/>
                    <circle cx="146" cy="120" r="4.5" fill="#f87171"/>
                    <circle cx="158" cy="120" r="4.5" fill="#f87171"/>
                    <circle cx="134" cy="133" r="4.5" fill="#fbbf24"/>
                    <circle cx="146" cy="133" r="4.5" fill="#fbbf24"/>
                    <circle cx="158" cy="133" r="4.5" fill="#fbbf24"/>
                    <!-- Datidspil <- -->
                    <line x1="222" y1="126" x2="188" y2="126" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="193,120 181,126 193,132" fill="#f87171"/>
                </svg>
            ` : '';

        case 'gr_s1_ligesom_gamle_traeer':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Gradvis vækst op til samme størrelse som det store gamle træ -->
                    <polygon points="32,126 24,142 40,142" fill="rgba(56,189,248,0.45)" stroke="#7dd3fc" stroke-width="1.5"/>
                    <path d="M 44 134 L 58 128" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
                    <polygon points="72,118 61,142 83,142" fill="rgba(56,189,248,0.65)" stroke="#7dd3fc" stroke-width="1.8"/>
                    <path d="M 88 128 L 102 122" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
                    <polygon points="122,108 108,142 136,142" fill="rgba(56,189,248,0.85)" stroke="#7dd3fc" stroke-width="2"/>
                    <!-- Lighedstegn = gammelt stort træ -->
                    <line x1="146" y1="122" x2="168" y2="122" stroke="#fde047" stroke-width="3.6" stroke-linecap="round"/>
                    <line x1="146" y1="132" x2="168" y2="132" stroke="#fde047" stroke-width="3.6" stroke-linecap="round"/>
                    <polygon points="198,108 184,142 212,142" fill="rgba(74,222,128,0.65)" stroke="#4ade80" stroke-width="2"/>
                </svg>
            ` : '';

        case 'gr_s1_bare_stort_trae':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Lille træ der drømmer (tankeboble) om at være et stort træ -->
                    <polygon points="44,124 35,142 53,142" fill="#4ade80"/>
                    <circle cx="66" cy="134" r="3" fill="#cbd5e1"/>
                    <circle cx="78" cy="128" r="4.5" fill="#e2e8f0"/>
                    <rect x="92" y="107" width="128" height="38" rx="18" fill="rgba(56,189,248,0.18)" stroke="#7dd3fc" stroke-width="2.2"/>
                    <polygon points="156,111 142,140 170,140" fill="rgba(251,191,36,0.72)" stroke="#fde047" stroke-width="2"/>
                    <circle cx="192" cy="120" r="3.5" fill="#fde047"/>
                </svg>
            ` : '';

        case 'gr_s1_bliver_faeldet':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Passiv handling: udefra -> træ fældes (stamme vælter) -->
                    <line x1="24" y1="126" x2="80" y2="126" stroke="#f87171" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="74,119 88,126 74,133" fill="#f87171"/>
                    <polygon points="116,110 104,140 128,140" fill="rgba(74,222,128,0.35)" stroke="#4ade80" stroke-width="1.8" stroke-dasharray="3 2"/>
                    <path d="M 134 118 Q 160 112, 174 134" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="167,133 179,140 179,126" fill="#fbbf24"/>
                    <rect x="184" y="130" width="38" height="10" rx="3" fill="rgba(74,222,128,0.65)" stroke="#4ade80" stroke-width="1.8"/>
                </svg>
            ` : '';

        case 'gr_s1_ind_varm_stue':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Pil IND i varm stue (husramme med varm glød) -->
                    <polygon points="36,112 26,138 46,138" fill="#4ade80"/>
                    <line x1="56" y1="126" x2="118" y2="126" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="112,119 126,126 112,133" fill="#38bdf8"/>
                    <rect x="134" y="109" width="76" height="34" rx="7" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2.4"/>
                    <polygon points="172,114 162,137 182,137" fill="#4ade80" stroke="#fde047" stroke-width="1.5"/>
                </svg>
            ` : '';

        case 'gr_s1_hare_sprang_over':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Gentagelsesprikker (ofte) -->
                    <circle cx="24" cy="126" r="4" fill="#fde047"/>
                    <circle cx="38" cy="126" r="4" fill="#fde047"/>
                    <circle cx="52" cy="126" r="4" fill="#fde047"/>
                    <!-- Bue-pil HEN OVER det lille træ -->
                    <polygon points="136,122 126,142 146,142" fill="#4ade80"/>
                    <path d="M 80 138 Q 136 96, 192 134" fill="none" stroke="#7dd3fc" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="184,137 199,138 193,124" fill="#7dd3fc"/>
                </svg>
            ` : '';

        case 'gr_s1_hvert_aar_voksede':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Årshjul / gentagelses-cirkel (hvert år) -->
                    <path d="M 48 112 A 14 14 0 1 1 36 130" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="44,107 54,113 44,118" fill="#38bdf8"/>
                    <!-- 4 jævnt stigende vækst-trin (voksede lidt højere) -->
                    <rect x="96" y="132" width="20" height="10" rx="2.5" fill="rgba(74,222,128,0.35)" stroke="#4ade80" stroke-width="1.5"/>
                    <rect x="126" y="125" width="20" height="17" rx="2.5" fill="rgba(74,222,128,0.5)" stroke="#4ade80" stroke-width="1.5"/>
                    <rect x="156" y="117" width="20" height="25" rx="2.5" fill="rgba(74,222,128,0.68)" stroke="#4ade80" stroke-width="1.8"/>
                    <rect x="186" y="108" width="22" height="34" rx="3" fill="rgba(251,191,36,0.72)" stroke="#fde047" stroke-width="2"/>
                </svg>
            ` : '';

        // --- GRANTRÆET DEL 2 HYBRID-OVERLAYS ---
        case 'gr_s2_vaagnede':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Gentagelse (igen: 1 -> 2) -->
                    <circle cx="34" cy="126" r="9" fill="rgba(148,163,184,0.25)" stroke="#94a3b8" stroke-width="1.8"/>
                    <path d="M 44 118 Q 62 106, 80 118" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
                    <polygon points="75,119 85,121 81,111" fill="#38bdf8"/>
                    <circle cx="88" cy="126" r="11" fill="rgba(56,189,248,0.35)" stroke="#7dd3fc" stroke-width="2.2"/>
                    <!-- Datidspil <- -->
                    <line x1="216" y1="126" x2="136" y2="126" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="142,119 128,126 142,133" fill="#f87171"/>
                    <circle cx="122" cy="126" r="7" fill="#ef4444" stroke="#fca5a5" stroke-width="1.8"/>
                    <line x1="216" y1="112" x2="216" y2="140" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>
                </svg>
            ` : '';

        case 'gr_s2_balje_sand':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Træ sat ned i balje -->
                    <polygon points="54,108 44,124 64,124" fill="#4ade80"/>
                    <path d="M 54 125 L 54 134" stroke="#38bdf8" stroke-width="2.6"/>
                    <path d="M 36 130 L 42 144 L 66 144 L 72 130 Z" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" stroke-width="2"/>
                    <!-- Datidspil <- -->
                    <line x1="214" y1="126" x2="122" y2="126" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="128,119 114,126 128,133" fill="#f87171"/>
                    <circle cx="108" cy="126" r="7" fill="#ef4444" stroke="#fca5a5" stroke-width="1.8"/>
                </svg>
            ` : '';

        case 'gr_s2_kom_begyndte':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- 2 piger + ind-pil -> [stue] -->
                    <circle cx="28" cy="120" r="6" fill="#4ade80"/><circle cx="44" cy="120" r="6" fill="#4ade80"/>
                    <line x1="56" y1="126" x2="104" y2="126" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="98,119 112,126 98,133" fill="#38bdf8"/>
                    <rect x="116" y="112" width="32" height="28" rx="5" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="2"/>
                    <!-- Datidspil <- -->
                    <line x1="222" y1="126" x2="176" y2="126" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="182,120 170,126 182,132" fill="#f87171"/>
                </svg>
            ` : '';

        case 'gr_s2_haengte_satte':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Mange pynteprikker (over hundrede) -->
                    <circle cx="28" cy="118" r="4.5" fill="#f87171"/><circle cx="44" cy="118" r="4.5" fill="#fbbf24"/><circle cx="60" cy="118" r="4.5" fill="#4ade80"/>
                    <circle cx="28" cy="134" r="4.5" fill="#fbbf24"/><circle cx="44" cy="134" r="4.5" fill="#7dd3fc"/><circle cx="60" cy="134" r="4.5" fill="#f87171"/>
                    <line x1="74" y1="126" x2="112" y2="126" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="108,120 120,126 108,132" fill="#fde047"/>
                    <polygon points="136,110 124,140 148,140" fill="rgba(74,222,128,0.45)" stroke="#4ade80" stroke-width="2"/>
                    <!-- Datidspil <- -->
                    <line x1="222" y1="126" x2="176" y2="126" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="182,120 170,126 182,132" fill="#f87171"/>
                </svg>
            ` : '';

        case 'gr_s2_helt_oppe_toppen':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Lille træ fra bund til spids med ring omkring toppen -->
                    <polygon points="74,116 60,144 88,144" fill="rgba(74,222,128,0.38)" stroke="#4ade80" stroke-width="1.8"/>
                    <circle cx="74" cy="112" r="8" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="3 2"/>
                    <circle cx="74" cy="112" r="3.5" fill="#fde047"/>
                    <!-- Op-pil helt op til toppen -->
                    <line x1="156" y1="142" x2="156" y2="116" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
                    <polygon points="149,120 156,107 163,120" fill="#38bdf8"/>
                    <line x1="146" y1="112" x2="90" y2="112" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="4 3"/>
                </svg>
            ` : '';

        case 'gr_s2_de_piger':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <circle cx="42" cy="119" r="7" fill="none" stroke="#4ade80" stroke-width="2.2"/>
                    <path d="M 32 140 C 32 130, 52 130, 52 140" fill="none" stroke="#4ade80" stroke-width="2.2"/>
                    <circle cx="70" cy="119" r="7" fill="none" stroke="#4ade80" stroke-width="2.2"/>
                    <path d="M 60 140 C 60 130, 80 130, 80 140" fill="none" stroke="#4ade80" stroke-width="2.2"/>
                    <line x1="150" y1="126" x2="98" y2="126" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="104,119 90,126 104,133" fill="#38bdf8"/>
                    <rect x="158" y="110" width="62" height="32" rx="8" fill="rgba(56,189,248,0.32)" stroke="#38bdf8" stroke-width="2.2"/>
                    <text x="189" y="131" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="900">de (1)</text>
                </svg>
            ` : '';

        case 'gr_s2_de_lys':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <rect x="18" y="110" width="62" height="32" rx="8" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" stroke-width="2.2"/>
                    <text x="49" y="131" text-anchor="middle" fill="#fef08a" font-size="12.5" font-weight="900">de (2)</text>
                    <line x1="88" y1="126" x2="140" y2="126" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="134,119 148,126 134,133" fill="#fbbf24"/>
                    <rect x="164" y="122" width="7" height="19" rx="1.5" fill="#e2e8f0"/><ellipse cx="167.5" cy="115" rx="3.5" ry="5.5" fill="#fbbf24"/>
                    <rect x="186" y="122" width="7" height="19" rx="1.5" fill="#e2e8f0"/><ellipse cx="189.5" cy="115" rx="3.5" ry="5.5" fill="#fbbf24"/>
                    <rect x="208" y="122" width="7" height="19" rx="1.5" fill="#e2e8f0"/><ellipse cx="211.5" cy="115" rx="3.5" ry="5.5" fill="#fbbf24"/>
                </svg>
            ` : '';

        case 'gr_s2_roeg_kvist':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Gnist på kvist -->
                    <polygon points="56,108 62,120 74,118 65,127 74,138 62,135 56,145 50,135 38,138 47,127 38,118 50,120" fill="rgba(239,68,68,0.45)" stroke="#ef4444" stroke-width="2"/>
                    <circle cx="56" cy="127" r="4.5" fill="#fde047"/>
                    <!-- Datidspil <- -->
                    <line x1="214" y1="126" x2="118" y2="126" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="124,119 110,126 124,133" fill="#f87171"/>
                    <circle cx="104" cy="126" r="7" fill="#ef4444" stroke="#fca5a5" stroke-width="1.8"/>
                </svg>
            ` : '';

        case 'gr_s2_det_kvist':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Gnist på kvist <- det -->
                    <polygon points="56,108 62,120 74,118 65,127 74,138 62,135 56,145 50,135 38,138 47,127 38,118 50,120" fill="rgba(239,68,68,0.45)" stroke="#ef4444" stroke-width="2"/>
                    <circle cx="56" cy="127" r="4.5" fill="#fde047"/>
                    <line x1="150" y1="126" x2="90" y2="126" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="96,119 82,126 96,133" fill="#38bdf8"/>
                    <rect x="158" y="110" width="60" height="32" rx="8" fill="rgba(56,189,248,0.32)" stroke="#38bdf8" stroke-width="2.2"/>
                    <text x="188" y="131" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="900">det</text>
                </svg>
            ` : '';

        case 'gr_s2_doere':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Dobbeltdøre der går op til begge sider -->
                    <rect x="48" y="110" width="24" height="32" rx="3" fill="rgba(56,189,248,0.22)" stroke="#7dd3fc" stroke-width="2"/>
                    <rect x="76" y="110" width="24" height="32" rx="3" fill="rgba(56,189,248,0.22)" stroke="#7dd3fc" stroke-width="2"/>
                    <path d="M 44 126 L 22 126" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="27,120 16,126 27,132" fill="#fde047"/>
                    <path d="M 104 126 L 126 126" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="121,120 132,126 121,132" fill="#fde047"/>
                    <!-- Datidspil <- -->
                    <line x1="222" y1="126" x2="168" y2="126" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="174,120 162,126 174,132" fill="#f87171"/>
                </svg>
            ` : '';

        case 'gr_s2_jublede':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Lille tale << KRAFTIG JUBEL! -->
                    <g opacity="0.42">
                        <circle cx="24" cy="126" r="7" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
                        <path d="M 36 121 Q 41 126, 36 131" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
                    </g>
                    <text x="64" y="131" text-anchor="middle" fill="#64748b" font-size="13" font-weight="900">&lt;&lt;</text>
                    <circle cx="96" cy="126" r="10" fill="rgba(251,191,36,0.3)" stroke="#fbbf24" stroke-width="2.5"/>
                    <path d="M 114 117 Q 123 126, 114 135" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 128 112 Q 140 126, 128 140" fill="none" stroke="#f97316" stroke-width="3.6" stroke-linecap="round"/>
                    <path d="M 144 107 Q 158 126, 144 145" fill="none" stroke="#ef4444" stroke-width="4.2" stroke-linecap="round"/>
                    <path d="M 162 104 Q 178 126, 162 148" fill="none" stroke="#f87171" stroke-width="4.6" stroke-linecap="round"/>
                    <line x1="204" y1="108" x2="204" y2="132" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
                    <circle cx="204" cy="141" r="3.5" fill="#fde047"/>
                </svg>
            ` : '';

        case 'gr_s2_boern_dans':
        case 'gr_s3_drenge_danset_jul':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Dans rundt om træet (cirkel-pil) -->
                    <ellipse cx="64" cy="127" rx="34" ry="15" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-dasharray="5 3"/>
                    <polygon points="64,113 55,134 73,134" fill="#4ade80"/>
                    <polygon points="94,121 102,128 92,132" fill="#38bdf8"/>
                    <!-- Datidspil <- -->
                    <line x1="218" y1="126" x2="140" y2="126" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="146,119 132,126 146,133" fill="#f87171"/>
                    <circle cx="126" cy="126" r="7" fill="#ef4444" stroke="#fca5a5" stroke-width="1.8"/>
                </svg>
            ` : '';

        case 'gr_s2_gave_zoom':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Den ene gave efter den anden (1 -> 2 -> 3 + ned-pil) -->
                    <rect x="24" y="116" width="22" height="22" rx="3" fill="rgba(248,113,113,0.35)" stroke="#f87171" stroke-width="2"/>
                    <line x1="52" y1="127" x2="66" y2="127" stroke="#fde047" stroke-width="2.5"/>
                    <rect x="72" y="116" width="22" height="22" rx="3" fill="rgba(251,191,36,0.35)" stroke="#fbbf24" stroke-width="2"/>
                    <line x1="100" y1="127" x2="114" y2="127" stroke="#fde047" stroke-width="2.5"/>
                    <rect x="120" y="116" width="22" height="22" rx="3" fill="rgba(74,222,128,0.35)" stroke="#4ade80" stroke-width="2"/>
                    <!-- Ned-pil fra grenene -->
                    <line x1="186" y1="109" x2="186" y2="134" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="179,130 186,143 193,130" fill="#38bdf8"/>
                </svg>
            ` : '';

        // --- GRANTRÆET DEL 3 HYBRID-OVERLAYS ---
        case 'gr_s3_tjenestefolk_tog':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Stue -> ud-pil med træ -->
                    <rect x="18" y="110" width="38" height="30" rx="5" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2"/>
                    <line x1="62" y1="126" x2="112" y2="126" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="106,119 120,126 106,133" fill="#38bdf8"/>
                    <polygon points="140,111 129,138 151,138" fill="#4ade80"/>
                    <!-- Datidspil <- -->
                    <line x1="222" y1="126" x2="176" y2="126" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="182,120 170,126 182,132" fill="#f87171"/>
                </svg>
            ` : '';

        case 'gr_s3_foraar_endelig':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Gradvis ankomst trin for trin indtil det endelig er der -->
                    <circle cx="26" cy="126" r="4" fill="#64748b"/>
                    <line x1="36" y1="126" x2="54" y2="126" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2"/>
                    <circle cx="66" cy="126" r="6" fill="#94a3b8"/>
                    <line x1="78" y1="126" x2="98" y2="126" stroke="#7dd3fc" stroke-width="2.4" stroke-dasharray="3 2"/>
                    <circle cx="112" cy="126" r="8.5" fill="#38bdf8"/>
                    <line x1="126" y1="126" x2="156" y2="126" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="150,119 164,126 150,133" fill="#fbbf24"/>
                    <!-- Endelig her! (forårssol) -->
                    <circle cx="194" cy="126" r="14" fill="rgba(251,191,36,0.38)" stroke="#fde047" stroke-width="2.6"/>
                    <circle cx="194" cy="126" r="6" fill="#fde047"/>
                </svg>
            ` : '';

        case 'gr_s3_sukkede_stille':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Stille suk-bue nedad fra træet -->
                    <polygon points="48,110 36,140 60,140" fill="rgba(202,138,4,0.5)" stroke="#eab308" stroke-width="2"/>
                    <path d="M 68 118 Q 102 114, 118 136" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-dasharray="4 3" stroke-linecap="round"/>
                    <polygon points="111,135 122,142 123,129" fill="#7dd3fc"/>
                    <!-- Datidspil <- -->
                    <line x1="220" y1="126" x2="152" y2="126" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="158,120 146,126 158,132" fill="#f87171"/>
                </svg>
            ` : '';

        case 'gr_s3_slaebte_op_loft':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Trappe op til mørkt loft -->
                    <polyline points="20,140 36,140 36,130 52,130 52,120 68,120 68,110 86,110" fill="none" stroke="#94a3b8" stroke-width="2.4"/>
                    <path d="M 24 132 L 74 108" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
                    <polygon points="68,106 80,106 73,115" fill="#38bdf8"/>
                    <!-- Aldrig sollys (overstreget sol) -->
                    <circle cx="128" cy="126" r="11" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2"/>
                    <line x1="114" y1="138" x2="142" y2="114" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>
                    <!-- Datidspil <- -->
                    <line x1="222" y1="126" x2="174" y2="126" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="180,120 168,126 180,132" fill="#f87171"/>
                </svg>
            ` : '';

        case 'gr_s3_planter_ude_igen':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Fremtidspil -> forår + plante ude igen -->
                    <line x1="24" y1="126" x2="88" y2="126" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="82,119 96,126 82,133" fill="#38bdf8"/>
                    <polygon points="124,109 112,138 136,138" fill="#4ade80" stroke="#86efac" stroke-width="1.5"/>
                    <line x1="106" y1="138" x2="142" y2="138" stroke="#fbbf24" stroke-width="2.5"/>
                    <!-- Gentagelsesloop (igen) -->
                    <path d="M 186 112 A 14 14 0 1 1 174 130" fill="none" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="182,107 192,113 182,118" fill="#fde047"/>
                </svg>
            ` : '';

        case 'gr_s3_dagene_gik_ensomt':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Dage der går (• • • ->) indtil lille mus (?) -->
                    <circle cx="28" cy="126" r="4.5" fill="#64748b"/>
                    <circle cx="50" cy="126" r="4.5" fill="#94a3b8"/>
                    <circle cx="72" cy="126" r="4.5" fill="#cbd5e1"/>
                    <line x1="84" y1="126" x2="132" y2="126" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="126,120 138,126 126,132" fill="#38bdf8"/>
                    <!-- Lille mus + spørgsmålstegn -->
                    <ellipse cx="164" cy="130" rx="12" ry="8" fill="rgba(148,163,184,0.45)" stroke="#e2e8f0" stroke-width="2"/>
                    <circle cx="155" cy="122" r="4" fill="#cbd5e1"/>
                    <text x="202" y="133" text-anchor="middle" fill="#fde047" font-size="22" font-weight="900">?</text>
                </svg>
            ` : '';

        case 'gr_s3_fortalte_mus':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.80)"/>
                    <!-- Træet fortæller -> 3 linjer (skov, solskin, stjerne) -->
                    <circle cx="44" cy="126" r="13" fill="#15803d" stroke="#fde047" stroke-width="2.2"/>
                    <polygon points="44,117 37,132 51,132" fill="#86efac"/>
                    <line x1="58" y1="120" x2="132" y2="112" stroke="#7dd3fc" stroke-width="2.6"/>
                    <line x1="58" y1="126" x2="132" y2="126" stroke="#7dd3fc" stroke-width="2.6"/>
                    <line x1="58" y1="132" x2="132" y2="140" stroke="#7dd3fc" stroke-width="2.6"/>
                    <polygon points="148,106 142,118 154,118" fill="#4ade80"/>
                    <circle cx="148" cy="126" r="5.5" fill="#fbbf24"/>
                    <polygon points="148,134 150,139 155,139 151,142 152,147 148,144 144,147 145,142 141,139 146,139" fill="#fde047"/>
                    <!-- 3 gule prikker (minder) -->
                    <circle cx="186" cy="126" r="4.5" fill="#fde047"/>
                    <circle cx="202" cy="126" r="4.5" fill="#fde047"/>
                    <circle cx="218" cy="126" r="4.5" fill="#fde047"/>
                </svg>
            ` : '';

        case 'gr_s3_aldrig_sollys':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="0" width="240" height="150" fill="rgba(6, 15, 28, 0.25)"/>
                    <line x1="28" y1="18" x2="212" y2="132" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
                    <line x1="212" y1="18" x2="28" y2="132" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
                </svg>
            ` : '';

        case 'gr_s3_set_meget':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Stort åbent øje -> ser mange oplevelser (skov, sol, stjerne) + ! -->
                    <path d="M 18 126 Q 44 106, 70 126 Q 44 146, 18 126 Z" fill="rgba(56,189,248,0.22)" stroke="#7dd3fc" stroke-width="2.4"/>
                    <circle cx="44" cy="126" r="7" fill="#38bdf8"/>
                    <line x1="78" y1="126" x2="108" y2="126" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="103,120 114,126 103,132" fill="#fde047"/>
                    <polygon points="130,113 122,137 138,137" fill="#4ade80"/>
                    <circle cx="158" cy="126" r="8" fill="#fbbf24"/>
                    <polygon points="186,114 189,122 197,122 191,127 193,135 186,130 179,135 181,127 175,122 183,122" fill="#fde047"/>
                    <line x1="216" y1="110" x2="216" y2="130" stroke="#f87171" stroke-width="4" stroke-linecap="round"/>
                    <circle cx="216" cy="139" r="3" fill="#f87171"/>
                </svg>
            ` : '';

        case 'gr_s3_vaeret_lykkelig':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Strålende glad smiley + stjerne + datidspil <- -->
                    <circle cx="54" cy="126" r="17" fill="rgba(251,191,36,0.32)" stroke="#fbbf24" stroke-width="2.5"/>
                    <circle cx="48" cy="122" r="2.2" fill="#fef08a"/><circle cx="60" cy="122" r="2.2" fill="#fef08a"/>
                    <path d="M 46 130 Q 54 139, 62 130 Z" fill="#fde047"/>
                    <polygon points="94,114 96,120 102,120 97,124 99,130 94,126 89,130 91,124 86,120 92,120" fill="#7dd3fc"/>
                    <line x1="220" y1="126" x2="134" y2="126" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="140,119 126,126 140,133" fill="#f87171"/>
                    <circle cx="120" cy="126" r="6.5" fill="#ef4444" stroke="#fca5a5" stroke-width="1.8"/>
                </svg>
            ` : '';

        case 'gr_s3_dejlige_tider':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Tankeboble med sol + smil + flueben + datid <- -->
                    <rect x="18" y="108" width="106" height="36" rx="16" fill="rgba(74,222,128,0.16)" stroke="#4ade80" stroke-width="2"/>
                    <circle cx="44" cy="126" r="8" fill="#fbbf24"/>
                    <path d="M 68 126 L 76 134 L 94 116" fill="none" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <polygon points="108,118 110,123 115,123 111,126 112,131 108,128 104,131 105,126 101,123 106,123" fill="#fde047"/>
                    <line x1="220" y1="126" x2="146" y2="126" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="152,119 138,126 152,133" fill="#f87171"/>
                </svg>
            ` : '';

        case 'gr_s3_trak_ned_gaard':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Trappe NEDAD med grantræ der slæbes ned -->
                    <polyline points="20,110 40,110 40,120 60,120 60,130 80,130 80,140 104,140" fill="none" stroke="#94a3b8" stroke-width="2.4"/>
                    <path d="M 38 106 L 94 134" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="87,138 101,137 93,125" fill="#38bdf8"/>
                    <polygon points="128,118 118,142 138,142" fill="rgba(202,138,4,0.65)" stroke="#eab308" stroke-width="1.8"/>
                    <!-- Datidspil <- -->
                    <line x1="222" y1="126" x2="168" y2="126" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="174,120 162,126 174,132" fill="#f87171"/>
                </svg>
            ` : '';

        case 'gr_s3_livet_igen_jubel':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Gradvis vækst (livet begynder igen) -->
                    <rect x="18" y="132" width="16" height="10" rx="2" fill="rgba(74,222,128,0.4)" stroke="#4ade80" stroke-width="1.5"/>
                    <rect x="40" y="122" width="18" height="20" rx="2" fill="rgba(74,222,128,0.65)" stroke="#4ade80" stroke-width="1.8"/>
                    <rect x="64" y="110" width="20" height="32" rx="3" fill="rgba(251,191,36,0.75)" stroke="#fde047" stroke-width="2"/>
                    <!-- Loop (igen) -->
                    <path d="M 116 112 A 13 13 0 1 1 104 128" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
                    <polygon points="112,107 122,113 112,118" fill="#38bdf8"/>
                    <!-- Kraftige jubel-bølger + ! -->
                    <path d="M 150 116 Q 160 126, 150 136" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
                    <path d="M 164 110 Q 178 126, 164 142" fill="none" stroke="#f97316" stroke-width="3.6" stroke-linecap="round"/>
                    <path d="M 180 106 Q 196 126, 180 146" fill="none" stroke="#ef4444" stroke-width="4.2" stroke-linecap="round"/>
                    <line x1="214" y1="108" x2="214" y2="130" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
                    <circle cx="214" cy="140" r="3.5" fill="#fde047"/>
                </svg>
            ` : '';

        case 'gr_s3_gule_visne_grene':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Tilstandsforandring: grønt træ -> gult, vissent træ -->
                    <polygon points="56,108 42,140 70,140" fill="rgba(74,222,128,0.55)" stroke="#4ade80" stroke-width="2"/>
                    <line x1="84" y1="126" x2="148" y2="126" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="142,119 156,126 142,133" fill="#fbbf24"/>
                    <polygon points="186,108 172,140 200,140" fill="rgba(202,138,4,0.55)" stroke="#eab308" stroke-width="2" stroke-dasharray="4 2"/>
                </svg>
            ` : '';

        case 'gr_s3_rev_stjerne_af':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Stjerne revet af toppen -->
                    <polygon points="48,112 36,142 60,142" fill="rgba(202,138,4,0.45)" stroke="#eab308" stroke-width="2"/>
                    <line x1="64" y1="118" x2="114" y2="118" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                    <polygon points="108,112 120,118 108,124" fill="#f87171"/>
                    <polygon points="138,108 141,116 149,116 143,121 145,129 138,124 131,129 133,121 127,116 135,116" fill="#fbbf24"/>
                    <!-- Råbe-bølger -->
                    <path d="M 176 116 Q 186 126, 176 136" fill="none" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
                    <path d="M 188 110 Q 202 126, 188 142" fill="none" stroke="#f97316" stroke-width="3.4" stroke-linecap="round"/>
                    <path d="M 202 106 Q 218 126, 202 146" fill="none" stroke="#ef4444" stroke-width="3.8" stroke-linecap="round"/>
                </svg>
            ` : '';

        case 'gr_s3_forbi_suk':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Tidslinje der slutter brat (Forbi!) -->
                    <line x1="24" y1="126" x2="136" y2="126" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="136" cy="126" r="6" fill="#ef4444"/>
                    <line x1="150" y1="108" x2="150" y2="144" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
                    <!-- Nedadgående suk-bue -->
                    <path d="M 174 114 Q 198 114, 206 136" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="199,134 209,143 212,130" fill="#7dd3fc"/>
                </svg>
            ` : '';

        case 'gr_s3_karl_oekse':
            return isLeft ? `
                <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="0" y="102" width="240" height="48" fill="rgba(6, 15, 28, 0.82)"/>
                    <!-- Hel stamme -> hugget i små stykker -->
                    <rect x="20" y="120" width="46" height="12" rx="3" fill="rgba(202,138,4,0.55)" stroke="#eab308" stroke-width="2"/>
                    <line x1="74" y1="126" x2="106" y2="126" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="100,120 112,126 100,132" fill="#f87171"/>
                    <rect x="118" y="120" width="12" height="12" rx="2" fill="#eab308"/>
                    <rect x="135" y="120" width="12" height="12" rx="2" fill="#eab308"/>
                    <rect x="152" y="120" width="12" height="12" rx="2" fill="#eab308"/>
                    <!-- Datidspil <- -->
                    <line x1="224" y1="126" x2="184" y2="126" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
                    <polygon points="190,120 178,126 190,132" fill="#f87171"/>
                </svg>
            ` : '';

        case 'der_var_saa_kloge':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="10" y="72" width="84" height="68" rx="10" fill="rgba(6, 11, 25, 0.82)" stroke="#fde047" stroke-width="2"/>
                        <rect x="20" y="112" width="14" height="20" rx="3" fill="#1e3a5f" stroke="#38bdf8" stroke-width="1.5"/>
                        <rect x="42" y="96" width="14" height="36" rx="3" fill="#0369a1" stroke="#38bdf8" stroke-width="1.5"/>
                        <rect x="64" y="80" width="18" height="52" rx="4" fill="#ca8a04" stroke="#fde047" stroke-width="2"/>
                        <path d="M 73 72 L 75 76 L 79 78 L 75 80 L 73 84 L 71 80 L 67 78 L 71 76 Z" fill="#fde047"/>
                    </svg>
                `
                : `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="10" y="72" width="84" height="68" rx="10" fill="rgba(24, 18, 30, 0.82)" stroke="#fb923c" stroke-width="2"/>
                        <rect x="22" y="120" width="18" height="12" rx="3" fill="rgba(251,146,60,0.45)" stroke="#fb923c" stroke-width="1.5"/>
                        <rect x="52" y="80" width="20" height="52" rx="4" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4,3"/>
                        <line x1="56" y1="98" x2="68" y2="110" stroke="#fb923c" stroke-width="2.5" stroke-linecap="round"/>
                        <line x1="68" y1="98" x2="56" y2="110" stroke="#fb923c" stroke-width="2.5" stroke-linecap="round"/>
                    </svg>
                `;
        case 'fortalte_dem':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="106" width="240" height="44" fill="rgba(6, 11, 25, 0.78)"/>
                        <circle cx="48" cy="128" r="11" fill="#fde047"/>
                        <path d="M 68 118 Q 78 128 68 138" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
                        <path d="M 78 113 Q 92 128 78 143" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
                        <line x1="98" y1="128" x2="152" y2="128" stroke="#fde047" stroke-width="3"/>
                        <polygon points="150,122 162,128 150,134" fill="#fde047"/>
                        <circle cx="180" cy="128" r="6" fill="#4ade80"/>
                        <circle cx="198" cy="128" r="6" fill="#4ade80"/>
                        <circle cx="216" cy="128" r="6" fill="#4ade80"/>
                    </svg>
                `
                : `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="106" width="240" height="44" fill="rgba(24, 18, 30, 0.78)"/>
                        <circle cx="120" cy="128" r="14" fill="none" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="4,3"/>
                        <line x1="109" y1="139" x2="131" y2="117" stroke="#fb923c" stroke-width="3"/>
                    </svg>
                `;
        case 'hans_datter':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="104" width="240" height="46" fill="rgba(6, 11, 25, 0.8)"/>
                        <polygon points="34,132 39,120 48,128 57,120 62,132" fill="#fde047"/>
                        <line x1="72" y1="128" x2="154" y2="128" stroke="#f472b6" stroke-width="3"/>
                        <polygon points="152,122 164,128 152,134" fill="#f472b6"/>
                        <circle cx="184" cy="128" r="12" fill="rgba(244,114,182,0.3)" stroke="#f472b6" stroke-width="2.5"/>
                        <circle cx="184" cy="128" r="5" fill="#f472b6"/>
                    </svg>
                `
                : '';
        case 'vinder_hende':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="10" y="10" width="66" height="42" rx="10" fill="rgba(6, 11, 25, 0.82)" stroke="#fde047" stroke-width="2"/>
                        <polygon points="26,38 31,24 43,32 55,24 60,38" fill="#fde047"/>
                        <path d="M 80 32 Q 112 32 126 56" fill="none" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
                        <polygon points="119,56 130,64 131,50" fill="#fde047"/>
                    </svg>
                `
                : '';
        case 'tager_til_slottet':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="0" y="108" width="240" height="42" fill="rgba(6, 11, 25, 0.72)"/>
                        <circle cx="34" cy="129" r="7" fill="#38bdf8"/>
                        <line x1="48" y1="129" x2="188" y2="129" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
                        <polygon points="184,121 202,129 184,137" fill="#fde047"/>
                        <circle cx="212" cy="129" r="8" fill="#fde047"/>
                    </svg>
                `
                : '';
        case 'hest_vs_ged':
            return isLeft
                ? `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect x="6" y="6" width="228" height="138" rx="8" fill="none" stroke="#38bdf8" stroke-width="3"/>
                    </svg>
                `
                : `
                    <svg class="kh-s1-hybrid-overlay" viewBox="0 0 240 150" preserveAspectRatio="none" aria-hidden="true">
                        <rect width="240" height="150" fill="rgba(16, 20, 25, 0.42)"/>
                        <circle cx="120" cy="75" r="36" fill="rgba(16, 20, 25, 0.65)" stroke="#fb923c" stroke-width="4"/>
                        <line x1="94" y1="49" x2="146" y2="101" stroke="#fb923c" stroke-width="4.5" stroke-linecap="round"/>
                        <line x1="146" y1="49" x2="94" y2="101" stroke="#fb923c" stroke-width="4.5" stroke-linecap="round"/>
                    </svg>
                `;
        default:
            return '';
    }
}

// ============================================================================
// RENDER-FUNKTION: KUN DEN VALGTE KASSE DUKKER OP VED KLIK PÅ ET ORD
// ============================================================================
export function createSentence1VisualLab(vrimmelStageEl) {
    if (!document.getElementById('kh-s1-visual-styles')) {
        const st = document.createElement('style');
        st.id = 'kh-s1-visual-styles';
        st.textContent = `
            .kh-s1-hint-pill {
                margin-top: 0.55rem;
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: rgba(21, 26, 33, 0.72);
                border: 1px dashed rgba(203, 213, 225, 0.24);
                color: #94a3b8;
                padding: 0.3rem 0.75rem;
                border-radius: 999px;
                font-size: 0.78rem;
                font-weight: 600;
            }
            .kh-s1-lab-wrap {
                margin-top: 0.75rem;
                background: #12171e;
                border: 1.5px solid rgba(76, 155, 166, 0.55);
                border-radius: 14px;
                padding: 0.85rem 1rem;
                box-shadow: 0 10px 24px rgba(0, 0, 0, 0.36);
                color: #f1f5f9;
            }
            .kh-s1-top-bar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 0.5rem;
                margin-bottom: 0.65rem;
            }
            .kh-s1-active-pill {
                background: #1a212b;
                border: 1px solid rgba(76, 155, 166, 0.55);
                color: #f1f5f9;
                padding: 0.3rem 0.8rem;
                border-radius: 999px;
                font-size: 0.86rem;
                font-weight: 700;
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
            }
            .kh-s1-close-btn {
                background: transparent;
                border: 1px solid rgba(203, 213, 225, 0.18);
                color: #94a3b8;
                padding: 0.28rem 0.65rem;
                border-radius: 8px;
                font-size: 0.78rem;
                font-weight: 600;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 0.35rem;
                transition: all 0.16s ease;
            }
            .kh-s1-close-btn:hover {
                color: #f1f5f9;
                border-color: rgba(203, 213, 225, 0.45);
                background: rgba(255, 255, 255, 0.05);
            }
            .kh-s1-dichotomy-grid {
                display: grid;
                grid-template-columns: 1fr auto 1fr;
                gap: 0.65rem;
                align-items: stretch;
            }
            @media (max-width: 680px) {
                .kh-s1-dichotomy-grid {
                    grid-template-columns: 1fr;
                }
            }
            .kh-s1-pic-card {
                background: #1a212b;
                border-radius: 11px;
                padding: 0.55rem;
                border: 1px solid rgba(76, 155, 166, 0.42);
                display: flex;
                flex-direction: column;
                gap: 0.4rem;
            }
            .kh-s1-pic-card.antonym {
                border-color: rgba(203, 213, 225, 0.16);
            }
            .kh-s1-card-title {
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
                font-size: 0.82rem;
                font-weight: 700;
                color: #7ec4ce;
            }
            .kh-s1-pic-card.antonym .kh-s1-card-title {
                color: #94a3b8;
            }
            .kh-s1-hybrid-stage {
                position: relative;
                width: 100%;
                border-radius: 8px;
                overflow: hidden;
            }
            .kh-s1-illus-img {
                width: 100%;
                aspect-ratio: 16 / 10;
                object-fit: cover;
                border-radius: 8px;
                border: 1px solid rgba(203, 213, 225, 0.14);
                display: block;
            }
            .kh-s1-hybrid-overlay {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
            }
            .kh-s1-vs-pillar {
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .kh-s1-vs-badge {
                background: #151a21;
                border: 1.5px solid rgba(76, 155, 166, 0.6);
                color: #7ec4ce;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 34px;
                height: 34px;
                border-radius: 999px;
            }
            .kh-vrimmel-spotlight-ring {
                position: absolute;
                transform: translate(-50%, -50%);
                border: 2.5px solid #7ec4ce;
                background: rgba(76, 155, 166, 0.16);
                border-radius: 999px;
                box-shadow: 0 0 0 4px rgba(16, 20, 25, 0.45), 0 0 22px rgba(76, 155, 166, 0.75);
                pointer-events: none;
                z-index: 18;
                display: flex;
                align-items: flex-end;
                justify-content: center;
                animation: khPulseSpot 1.6s infinite ease-in-out;
            }
            .kh-vrimmel-spotlight-lbl {
                transform: translateY(115%);
                background: rgba(16, 20, 25, 0.94);
                border: 1px solid rgba(126, 196, 206, 0.7);
                color: #e2e8f0;
                font-size: 0.73rem;
                font-weight: 700;
                padding: 0.18rem 0.55rem;
                border-radius: 999px;
                white-space: nowrap;
            }
            @keyframes khPulseSpot {
                0%, 100% { transform: translate(-50%, -50%) scale(1); }
                50% { transform: translate(-50%, -50%) scale(1.07); }
            }
        `;
        document.head.appendChild(st);
    }

    const host = document.createElement('div');
    let activeNodeId = null;
    let showIdleHint = true;

    function clearVrimmelOverlay() {
        if (!vrimmelStageEl) return;
        vrimmelStageEl.querySelectorAll('.kh-vrimmel-spotlight-ring').forEach(el => el.remove());
    }

    function updateVrimmelOverlay(node) {
        clearVrimmelOverlay();
        if (!vrimmelStageEl || !node || !node.vrimmelSpot) return;

        const spots = [node.vrimmelSpot, ...(node.vrimmelSpot.multiTargets || [])];
        spots.forEach(sp => {
            const ring = document.createElement('div');
            ring.className = 'kh-vrimmel-spotlight-ring';
            const size = (sp.radius || 12) * 5.2;
            ring.style.left = `${sp.x}%`;
            ring.style.top = `${sp.y}%`;
            ring.style.width = `${size}px`;
            ring.style.height = `${size}px`;
            ring.innerHTML = `<span class="kh-vrimmel-spotlight-lbl">${sp.label}</span>`;
            vrimmelStageEl.appendChild(ring);
        });
    }

    function render() {
        if (!activeNodeId) {
            clearVrimmelOverlay();
            host.innerHTML = showIdleHint
                ? `<div class="kh-s1-hint-pill">${ICON_EYE}<span>Klik på et ord i sætningen</span></div>`
                : '';
            return;
        }

        const node = SENTENCE_1_VISUAL_NODES.find(n => n.id === activeNodeId)
            || SCENE_2_VISUAL_NODES.find(n => n.id === activeNodeId)
            || GRANTRAEET_VISUAL_NODES.find(n => n.id === activeNodeId)
            || SMOK_WAWELSKI_VISUAL_NODES.find(n => n.id === activeNodeId)
            || BAZYLISZEK_VISUAL_NODES.find(n => n.id === activeNodeId)
            || LECH_CZECH_RUS_VISUAL_NODES.find(n => n.id === activeNodeId)
            || SENTENCE_1_VISUAL_NODES[0];
        updateVrimmelOverlay(node);

        const leftMedia = node.leftDiagramType
            ? renderCustomDiagram(node.leftDiagramType)
            : `
                <div class="kh-s1-hybrid-stage">
                    <img src="${node.leftImg}" alt="${node.leftTitle}" class="kh-s1-illus-img" />
                    ${node.hybridOverlaySvg || renderHybridOverlaySvg(node.id, 'left')}
                </div>
                ${node.leftBelowDiagramType ? renderCustomDiagram(node.leftBelowDiagramType) : ''}
            `;

        const hasRight = Boolean(node.rightDiagramType || node.rightImg);
        const rightMedia = !hasRight ? '' : (node.rightDiagramType
            ? renderCustomDiagram(node.rightDiagramType)
            : `
                <div class="kh-s1-hybrid-stage">
                    <img src="${node.rightImg}" alt="${node.rightTitle}" class="kh-s1-illus-img" />
                    ${renderHybridOverlaySvg(node.id, 'right')}
                </div>
            `);

        host.innerHTML = `
            <div class="kh-s1-lab-wrap mode-hybrid">
                <div class="kh-s1-top-bar">
                    <span class="kh-s1-active-pill">
                        ${node.icon}
                        <span>${node.chipLabel}</span>
                    </span>
                    <button type="button" class="kh-s1-close-btn" id="kh-s1-close-btn">
                        ${ICON_CLOSE}
                        <span>Luk</span>
                    </button>
                </div>

                <div class="kh-s1-dichotomy-grid" ${!hasRight ? 'style="grid-template-columns: minmax(0, 340px); justify-content: center;"' : ''}>
                    <div class="kh-s1-pic-card" id="kh-s1-left-pic">
                        <div class="kh-s1-card-title">${ICON_DOT_SOLID}<span>${node.leftTitle}</span></div>
                        ${leftMedia}
                    </div>
                    ${hasRight ? `
                        <div class="kh-s1-vs-pillar">
                            <span class="kh-s1-vs-badge" aria-label="Modsat">${ICON_NOT_EQUAL}</span>
                        </div>

                        <div class="kh-s1-pic-card antonym" id="kh-s1-right-pic">
                            <div class="kh-s1-card-title">${ICON_DOT_RING}<span>${node.rightTitle}</span></div>
                            ${rightMedia}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;

        const closeBtn = host.querySelector('#kh-s1-close-btn');
        if (closeBtn) {
            closeBtn.onclick = () => {
                activeNodeId = null;
                render();
            };
        }
    }

    host.selectToken = (token, tokenIdx = 0) => {
        const brotherMatch = findVisualNodeForBrotherToken(token);
        const matched = brotherMatch || findSentence1NodeByToken(token, tokenIdx);
        if (matched) {
            activeNodeId = matched.id;
            render();
        }
    };

    host.selectNodeById = (nodeId) => {
        if (!nodeId) return;
        activeNodeId = nodeId;
        render();
    };

    host.close = (hideHint = false) => {
        activeNodeId = null;
        showIdleHint = !hideHint;
        render();
    };

    render();
    return host;
}
