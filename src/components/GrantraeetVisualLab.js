/**
 * GrantraeetVisualLab.js
 *
 * Visuelle forklaringskort (eventyr-billeder + ordløse SVG-diagrammer) til alle 3 dele af
 * H.C. Andersens "Grantræet" - 100 % billed-/diagram-dækning, nul ordopslag.
 */

const ICON_TREE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 5 11 9 11 4 18 20 18 15 11 19 11 12 2"/><line x1="12" y1="18" x2="12" y2="22"/></svg>`;
const ICON_SUN = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="4.2" y1="4.2" x2="6.3" y2="6.3"/><line x1="17.7" y1="17.7" x2="19.8" y2="19.8"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>`;
const ICON_STAR = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>`;
const ICON_SPEECH = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/></svg>`;
const ICON_CLOCK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 8.5 14"/></svg>`;
const ICON_LINK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="12" r="3"/><line x1="9" y1="12" x2="15" y2="12"/></svg>`;

export const GRANTRAEET_VISUAL_NODES = [
    // --- SCENE 1: UDE I SKOVEN (samlede hybrid-chunks: billede + diagram-overlay a la "far, som havde tre sønner") ---
    {
        id: 'gr_s1_ude_i_skoven',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'Ude i skoven',
        matchTokens: ['ude', 'skoven', 'skov'],
        leftTitle: 'Ude i skoven',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/solskin_skov.jpg',
        vrimmelSpot: { x: 17, y: 30, radius: 15, label: 'Ude i skoven' }
    },
    {
        id: 'gr_s1_stod_der_grantrae',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'stod der et lille, smukt grantræ',
        matchTokens: ['stod', 'stå', 'der', 'grantræ', 'grantræet', 'lille', 'smukt', 'sødt'],
        leftTitle: 'Stod der et lille grantræ',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/lille_trae.jpg',
        vrimmelSpot: { x: 17, y: 68, radius: 14, label: 'Stod der et lille grantræ' }
    },
    {
        id: 'gr_s1_havde_god_plads',
        scene: 0,
        icon: ICON_SUN,
        chipLabel: 'Det havde en god plads',
        matchTokens: ['havde', 'har', 'god', 'plads'],
        leftTitle: 'Det havde en god plads',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/solskin_skov.jpg',
        vrimmelSpot: { x: 17, y: 52, radius: 15, label: 'En god plads' }
    },
    {
        id: 'gr_s1_rundt_omkring_graner',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'rundt omkring voksede mange større graner',
        matchTokens: ['rundt', 'omkring', 'mange', 'større', 'graner', 'fyrretræer'],
        leftTitle: 'Rundt omkring voksede mange større graner',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/solskin_skov.jpg',
        vrimmelSpot: { x: 30, y: 40, radius: 15, label: 'Større graner rundt omkring' }
    },
    {
        id: 'gr_s1_travlt_blive_stort',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'havde så travlt med at blive stort',
        matchTokens: ['travlt', 'travl', 'blive', 'bliver', 'stort'],
        leftTitle: 'Havde så travlt med at blive stort',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_scene1.jpg',
        vrimmelSpot: { x: 50, y: 52, radius: 16, label: 'Travlt med at blive stort' }
    },
    {
        id: 'gr_s1_kom_boern_kurve',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'kom der børn ind med kurve fulde af bær',
        matchTokens: ['kom', 'komme', 'ind', 'børn', 'barn', 'kurve', 'kurv', 'fulde', 'fuld', 'bær'],
        leftTitle: 'Kom ind med kurve fulde af bær',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/boern_baer.jpg',
        vrimmelSpot: { x: 17, y: 72, radius: 15, label: 'Børn med kurve fulde af bær' }
    },
    {
        id: 'gr_s1_ligesom_gamle_traeer',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'stort ligesom de gamle træer',
        matchTokens: ['ligesom', 'gamle', 'træer'],
        leftTitle: 'Stort ligesom de gamle træer',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/stort_trae_oekser.jpg',
        vrimmelSpot: { x: 84, y: 45, radius: 15, label: 'Ligesom de gamle træer' }
    },
    {
        id: 'gr_s1_hare_sprang_over',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'sprang lige hen over det lille træ',
        matchTokens: ['ofte', 'hare', 'sprang', 'springe', 'lige', 'hen', 'over'],
        leftTitle: 'Sprang lige hen over træet',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/hare_sne.jpg',
        vrimmelSpot: { x: 49, y: 35, radius: 14, label: 'Haren sprang hen over' }
    },
    {
        id: 'gr_s1_hvert_aar_voksede',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'Hvert år voksede det lidt højere',
        matchTokens: ['hvert', 'hver', 'år', 'voksede', 'vokse', 'lidt', 'højere'],
        leftTitle: 'Hvert år voksede det lidt højere',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_scene1.jpg',
        vrimmelSpot: { x: 50, y: 72, radius: 16, label: 'Voksede lidt højere hvert år' }
    },
    {
        id: 'gr_s1_ungdom',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'ungdom / unge',
        matchTokens: ['ungdom', 'unge', 'ung'],
        leftTitle: 'Ungdom / ung',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/ungdom_trae.jpg',
        vrimmelSpot: { x: 50, y: 74, radius: 14, label: 'ungdom' }
    },
    {
        id: 'gr_s1_solstraaler',
        scene: 0,
        icon: ICON_SUN,
        chipLabel: 'solstrålerne',
        matchTokens: ['solstrålerne', 'solstråle'],
        leftTitle: 'Solstrålerne mellem træerne',
        leftImg: 'assets/grantraeet_s1/solstraaler_zoom.jpg',
        vrimmelSpot: { x: 15, y: 24, radius: 13, label: 'Solstrålerne' }
    },
    {
        id: 'gr_s1_satte',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'de satte sig ved træet',
        matchTokens: ['satte', 'sat', 'sætte'],
        leftTitle: 'De satte sig ved træet',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/boern_baer.jpg',
        vrimmelSpot: { x: 17, y: 72, radius: 14, label: 'De satte sig ved træet' }
    },
    {
        id: 'gr_s1_vinterskov',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'i skoven om vinteren',
        matchTokens: [],
        leftTitle: 'Ude i vinterskoven',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/vinterskov_zoom.jpg',
        vrimmelSpot: { x: 49, y: 26, radius: 15, label: 'Vinterskoven' }
    },
    {
        id: 'gr_s1_lille_trae_vinter',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'det lille træ om vinteren',
        matchTokens: [],
        leftTitle: 'Det lille grantræ i sneen',
        leftImg: 'assets/grantraeet_s1/lille_trae_vinter.jpg',
        vrimmelSpot: { x: 50, y: 41, radius: 13, label: 'Det lille træ i sneen' }
    },
    {
        id: 'gr_s1_slet_ikke_x',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'slet ikke',
        matchTokens: [],
        leftTitle: 'Slet ikke',
        leftDiagramType: 'gr_slet_ikke_x',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Slet ikke' }
    },
    {
        id: 'gr_s1_eller_valg',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'eller',
        matchTokens: ['eller'],
        leftTitle: 'Eller',
        leftDiagramType: 'gr_eller_valg',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Eller (valg)' }
    },
    {
        id: 'gr_s1_bare_stort_trae',
        scene: 0,
        icon: ICON_SPEECH,
        chipLabel: 'Åh, bare jeg var et stort træ',
        matchTokens: [],
        leftTitle: '»Åh, bare jeg var et stort træ«',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/stort_trae_oekser.jpg',
        vrimmelSpot: { x: 84, y: 45, radius: 15, label: 'Drøm om at være stor' }
    },
    {
        id: 'gr_s1_ud_over_hele_verden',
        scene: 0,
        icon: ICON_SUN,
        chipLabel: 'ud over hele verden',
        matchTokens: ['verden', 'hele'],
        leftTitle: 'Ud over hele verden',
        hideLeftTitle: true,
        leftDiagramType: 'gr_s1_ud_over_hele_verden_bubble',
        leftImg: 'assets/grantraeet_s1/hele_verden.jpg',
        vrimmelSpot: { x: 84, y: 18, radius: 15, label: 'Ud over hele verden' }
    },
    {
        id: 'gr_s1_bliver_faeldet',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'bliver fældet',
        matchTokens: ['fældet', 'fældede', 'fælde'],
        leftTitle: 'Bliver fældet',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/stort_trae_oekser.jpg',
        vrimmelSpot: { x: 84, y: 65, radius: 15, label: 'Bliver fældet' }
    },
    {
        id: 'gr_s1_ind_varm_stue',
        scene: 0,
        icon: ICON_STAR,
        chipLabel: 'ind i en varm stue',
        matchTokens: [],
        leftTitle: 'Ind i en varm stue',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s2/juletrae_stue.jpg',
        vrimmelSpot: { x: 50, y: 48, radius: 15, label: 'Ind i en varm stue' }
    },
    {
        id: 'gr_s1_graaspurve_trae',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'Grantræet & gråspurvene',
        matchTokens: [],
        leftTitle: 'Gråspurvene taler med grantræet',
        leftImg: 'assets/grantraeet_s1/ungdom_trae.jpg',
        vrimmelSpot: { x: 50, y: 74, radius: 14, label: 'Grantræet & gråspurvene' }
    },
    {
        id: 'gr_s1_en_dag',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'en dag',
        matchTokens: [],
        leftTitle: 'En dag',
        hideLeftTitle: true,
        leftDiagramType: 'gr_s1_en_dag_diag',
        vrimmelSpot: { x: 60, y: 64, radius: 12, label: 'En dag' }
    },
    {
        id: 'gr_s1_mere_ikke_set',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'mere har vi ikke set',
        matchTokens: [],
        leftTitle: 'Mere har vi ikke set',
        hideLeftTitle: true,
        leftDiagramType: 'gr_s1_mere_ikke_set_diag',
        vrimmelSpot: { x: 60, y: 64, radius: 12, label: 'Mere har vi ikke set' }
    },
    {
        id: 'gr_s1_lagde',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'lagde det på vognen',
        matchTokens: [],
        leftTitle: 'Lagde det på vognen',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/vogn_hest.jpg',
        vrimmelSpot: { x: 82, y: 48, radius: 14, label: 'Lagde det på vognen' }
    },
    {
        id: 'gr_s1_hvad_sker_der_saa',
        scene: 0,
        icon: ICON_SPEECH,
        chipLabel: 'Hvad sker der så?',
        matchTokens: [],
        leftTitle: 'Hvad sker der så?',
        leftDiagramType: 'gr_hvad_sker_der_saa',
        vrimmelSpot: { x: 61, y: 63, radius: 13, label: 'Hvad sker der så?' }
    },
    {
        id: 'gr_s1_ikke_negation',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'ikke',
        matchTokens: [],
        leftTitle: 'Ikke',
        leftDiagramType: 'gr_ikke_negation',
        vrimmelSpot: { x: 61, y: 63, radius: 12, label: 'Ikke (negation)' }
    },
    {
        id: 'gr_s1_vidunderligt',
        scene: 0,
        icon: ICON_SUN,
        chipLabel: 'Det var helt vidunderligt',
        matchTokens: ['vidunderligt'],
        leftTitle: 'Det var helt vidunderligt!',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s2/juletrae_stue.jpg',
        vrimmelSpot: { x: 50, y: 48, radius: 13, label: 'Vidunderligt!' }
    },
    {
        id: 'gr_s1_ikke_lide',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'slet ikke lide',
        matchTokens: ['slet', 'ikke', 'lide'],
        leftTitle: 'Slet ikke lide',
        leftDiagramType: 's4_ked',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Slet ikke lide' }
    },
    {
        id: 'gr_s1_hoere',
        scene: 0,
        icon: ICON_SPEECH,
        chipLabel: 'høre / lyttede',
        matchTokens: ['høre', 'lyttede', 'lytte'],
        leftTitle: 'Hører / lytter',
        leftDiagramType: 'gr_hoere_ear',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Høre / lytte' }
    },
    {
        id: 'gr_s1_lyttede_ikke',
        scene: 0,
        icon: ICON_SPEECH,
        chipLabel: 'lyttede ikke',
        matchTokens: [],
        leftTitle: 'Lyttede ikke',
        hideLeftTitle: true,
        leftDiagramType: 'gr_s1_lyttede_ikke_diag',
        vrimmelSpot: { x: 50, y: 74, radius: 12, label: 'lyttede ikke' }
    },
    {
        id: 'gr_s1_om',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'om',
        matchTokens: ['om'],
        leftTitle: 'Om vinteren / om sommeren',
        leftDiagramType: 'gr_om_season',
        vrimmelSpot: { x: 50, y: 50, radius: 13, label: 'Årstid' }
    },
    {
        id: 'gr_s1_saa',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'så',
        matchTokens: ['så'],
        leftTitle: 'Så!',
        leftDiagramType: 'gr_saa_degree',
        vrimmelSpot: { x: 50, y: 62, radius: 12, label: 'Stærk grad' }
    },
    {
        id: 'gr_s1_det_trae',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'det',
        matchTokens: ['det'],
        leftTitle: 'Det peger tilbage på grantræet',
        leftImg: 'assets/grantraeet_s1/lille_trae.jpg',
        vrimmelSpot: { x: 17, y: 68, radius: 13, label: 'Det = grantræet' }
    },
    {
        id: 'gr_s1_frisk_luft',
        scene: 0,
        icon: ICON_SUN,
        chipLabel: 'frisk luft',
        matchTokens: ['frisk', 'friske', 'luft', 'vinden', 'vind'],
        leftTitle: 'Frisk luft og let vind',
        leftDiagramType: 'gr_frisk_luft',
        vrimmelSpot: { x: 17, y: 30, radius: 14, label: 'Frisk luft' }
    },
    {
        id: 'gr_s1_men',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'men',
        matchTokens: ['men'],
        leftTitle: 'Men',
        leftDiagramType: 'gr_men_contrast',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Men' }
    },
    {
        id: 'gr_s1_taenkte',
        scene: 0,
        icon: ICON_SPEECH,
        chipLabel: 'tænkte',
        matchTokens: ['tænkte', 'tænke'],
        leftTitle: 'Tænkte slet ikke på sol, luft & plads',
        hideLeftTitle: true,
        leftDiagramType: 'gr_s1_taenkte_bubble',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Tænkte' }
    },
    {
        id: 'gr_s1_voksede_hoejere',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'voksede højere / større',
        matchTokens: ['voksede', 'vokse', 'højere', 'større', 'stort', 'stor', 'graner', 'fyrretræer', 'gamle'],
        leftTitle: 'Vokser højere og større',
        leftDiagramType: 'gr_grow_bars',
        vrimmelSpot: { x: 50, y: 62, radius: 14, label: 'Vokser hvert år' }
    },
    {
        id: 'gr_s1_skov_solskin',
        scene: 0,
        icon: ICON_SUN,
        chipLabel: 'solskin i skoven',
        matchTokens: ['solskin', 'sol', 'varme', 'varm', 'sommeren', 'sommer'],
        leftTitle: 'Solskin i skoven',
        hideLeftTitle: true,
        leftImg: 'assets/grantraeet_s1/solskin_skov.jpg',
        vrimmelSpot: { x: 17, y: 30, radius: 15, label: 'Solskin i skoven' }
    },
    {
        id: 'gr_s1_hare_sne',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'vinter, sne og hare',
        matchTokens: ['vinteren', 'vinter', 'sneen', 'sne', 'hvid', 'kold', 'hare', 'sprang', 'springe'],
        leftTitle: 'Vinter: haren springer i sneen',
        leftImg: 'assets/grantraeet_s1/hare_sne.jpg',
        vrimmelSpot: { x: 49, y: 35, radius: 13, label: 'Haren springer over' }
    },
    {
        id: 'gr_s1_graaspurve',
        scene: 0,
        icon: ICON_SPEECH,
        chipLabel: 'de små gråspurve',
        matchTokens: ['gråspurve', 'gråspurvene', 'gråspurv'],
        leftTitle: 'Gråspurvene kvidrer i grenen',
        leftImg: 'assets/grantraeet_s1/graaspurve.jpg',
        vrimmelSpot: { x: 60, y: 64, radius: 12, label: 'Gråspurvene' }
    },
    {
        id: 'gr_s1_varm_stue_pyntet',
        scene: 0,
        icon: ICON_STAR,
        chipLabel: 'pyntet i en varm stue',
        matchTokens: ['stue', 'pyntet', 'pynte', 'dejligste', 'dejlig', 'ting', 'vidunderligt', 'vidunderlig'],
        leftTitle: 'Pyntet i en varm stue',
        leftImg: 'assets/grantraeet_s2/juletrae_stue.jpg',
        vrimmelSpot: { x: 61, y: 44, radius: 12, label: 'Gråspurvenes fortælling' }
    },
    {
        id: 'gr_s1_faeldet_oekser',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'fældet med skarpe økser',
        matchTokens: ['decemberdag', 'mænd', 'mand', 'skarpe', 'skarp', 'økser', 'økse', 'fældede', 'fældet', 'fælde', 'lagde', 'lægge'],
        leftTitle: 'Fældet med skarpe økser',
        leftImg: 'assets/grantraeet_s1/stort_trae_oekser.jpg',
        vrimmelSpot: { x: 84, y: 68, radius: 15, label: 'Mænd med økser' }
    },
    {
        id: 'gr_s1_vogn',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'en stor vogn',
        matchTokens: ['vogn'],
        leftTitle: 'Hestevognen i skoven',
        leftImg: 'assets/grantraeet_s1/vogn_hest.jpg',
        vrimmelSpot: { x: 82, y: 48, radius: 14, label: 'Vognen' }
    },
    {
        id: 'gr_s1_retning_rum',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'ude / ud',
        matchTokens: ['ude', 'ud', 'ind', 'hen', 'ved', 'i', 'på', 'lige'],
        leftTitle: 'Ude / ud af rammen',
        leftDiagramType: 'gr_dir_out',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Sted og retning' }
    },
    {
        id: 'gr_s1_antal_mange',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'mange / fulde',
        matchTokens: ['mange', 'fulde', 'fuld', 'nogle', 'mere', 'lidt'],
        leftTitle: 'Mange / fuld',
        leftDiagramType: 'gr_many_dots',
        vrimmelSpot: { x: 17, y: 72, radius: 12, label: 'Antal' }
    },
    {
        id: 'gr_s1_tid_gentagelse',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'ofte / hvert år',
        matchTokens: ['ofte', 'hvert', 'hver', 'år', 'dag'],
        leftTitle: 'Ofte / hvert år',
        leftDiagramType: 's2_all_days',
        vrimmelSpot: { x: 50, y: 50, radius: 14, label: 'Tidens gang' }
    },
    {
        id: 'gr_s1_tale_lytte',
        scene: 0,
        icon: ICON_SPEECH,
        chipLabel: 'sagde / fortalte / spurgte',
        matchTokens: ['sagde', 'sige', 'fortalte', 'fortælle', 'spurgte', 'spørge', 'svarede', 'svare', 'sukkede', 'sukke'],
        leftTitle: 'Taler / siger',
        hideLeftTitle: true,
        leftDiagramType: 'gr_s1_sagde_lytte',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Taler' }
    },
    {
        id: 'gr_s1_foelelser',
        scene: 0,
        icon: ICON_SUN,
        chipLabel: 'glad / glæd dig',
        matchTokens: ['glæd', 'glæde', 'spændt'],
        leftTitle: 'Glad / glæder sig',
        leftDiagramType: 's4_glad',
        vrimmelSpot: { x: 50, y: 62, radius: 12, label: 'Følelser' }
    },
    {
        id: 'gr_s1_vredt',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'vred / vredt',
        matchTokens: ['vredt', 'vred'],
        leftTitle: 'Vred / vredt',
        hideLeftTitle: true,
        leftDiagramType: 'gr_s1_vred_smiley',
        vrimmelSpot: { x: 50, y: 62, radius: 12, label: 'Vredt' }
    },
    {
        id: 'gr_s1_tid_verber',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'handling i datid',
        matchTokens: ['lå', 'ligge', 'var', 'er', 'set', 'se', 'sker', 'ske', 'gjorde', 'gøre', 'ville', 'kunne', 'være'],
        leftTitle: 'Datid',
        leftDiagramType: 'gr_past_timeline_full',
        vrimmelSpot: { x: 50, y: 50, radius: 12, label: 'Datid' }
    },
    {
        id: 'gr_s1_personer_ref',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'peger på person',
        matchTokens: ['de', 'dem', 'sig', 'jeg', 'dig', 'din', 'vi', 'hvad'],
        leftTitle: 'Peger på person / ting',
        leftDiagramType: 's2_give_to',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Reference' }
    },
    // --- SCENE 2: JULEAFTEN I STUEN (sætning 1–8 finpudset, datidspile ←, fremtidspile →) ---
    {
        id: 'gr_s2_vaagnede',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'vågnede først igen inde i stuen',
        matchTokens: ['vågnede', 'vågne'],
        leftTitle: 'Vågnede først igen inde i stuen',
        leftImg: 'assets/grantraeet_s2/juletrae_stue.jpg',
        vrimmelSpot: { x: 50, y: 48, radius: 15, label: 'Vågnede i stuen' }
    },
    {
        id: 'gr_s2_igen',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'igen',
        matchTokens: ['igen'],
        leftTitle: 'Igen',
        leftDiagramType: 'gr_igen_repeat',
        vrimmelSpot: { x: 50, y: 48, radius: 13, label: 'Igen' }
    },
    {
        id: 'gr_s2_varm_stue',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'en stor, varm stue',
        matchTokens: ['grantræet', 'juletræet', 'træet', 'stor', 'varm', 'stue', 'stuen'],
        leftTitle: 'Varm juleaften-stue',
        leftImg: 'assets/grantraeet_s2/juletrae_stue.jpg',
        vrimmelSpot: { x: 50, y: 48, radius: 16, label: 'Den varme stue' }
    },
    {
        id: 'gr_s2_taepper',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'bløde tæpper',
        matchTokens: ['bløde', 'blød', 'tæpper', 'tæppe'],
        leftTitle: 'Bløde tæpper på gulvet',
        leftImg: 'assets/grantraeet_s2/taepper_fokus.jpg',
        vrimmelSpot: { x: 50, y: 88, radius: 14, label: 'Bløde tæpper' }
    },
    {
        id: 'gr_s2_malerier',
        scene: 1,
        icon: ICON_STAR,
        chipLabel: 'fine malerier på væggene',
        matchTokens: ['fine', 'fin', 'malerier', 'maleri', 'væggene', 'væg'],
        leftTitle: 'Fine malerier på væggene',
        leftImg: 'assets/grantraeet_s2/malerier_vaeg.jpg',
        vrimmelSpot: { x: 11, y: 28, radius: 13, label: 'Malerier på væggen' }
    },
    {
        id: 'gr_s2_pronoun_det_den',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'det',
        matchTokens: ['det', 'den'],
        leftTitle: 'et træ ← det',
        leftDiagramType: 'gr_pronoun_det_den',
        vrimmelSpot: { x: 50, y: 55, radius: 14, label: 'et træ ← det' }
    },
    {
        id: 'gr_s2_balje_sand',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'blev sat i en stor balje med sand',
        matchTokens: ['balje', 'sand'],
        leftTitle: 'Blev sat i en stor balje med sand',
        leftImg: 'assets/grantraeet_s2/balje_sand.jpg',
        vrimmelSpot: { x: 50, y: 82, radius: 14, label: 'Baljen med sand' }
    },
    {
        id: 'gr_s2_piger',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'to piger',
        matchTokens: ['to', 'piger', 'pige'],
        leftTitle: 'To piger i stuen',
        leftImg: 'assets/grantraeet_s2/piger_kurve.jpg',
        vrimmelSpot: { x: 20, y: 50, radius: 15, label: 'To piger' }
    },
    {
        id: 'gr_s2_kurve',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'store kurve',
        matchTokens: ['kurve', 'kurv', 'store'],
        leftTitle: 'Store flettede kurve med julepynt',
        leftImg: 'assets/grantraeet_s2/kurve_fokus.jpg',
        vrimmelSpot: { x: 18, y: 82, radius: 15, label: 'Store kurve' }
    },
    {
        id: 'gr_s2_kom_begyndte',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'kom to piger ind og begyndte',
        matchTokens: ['kom', 'komme', 'begyndte', 'begynde'],
        leftTitle: 'Kom ind og begyndte',
        leftImg: 'assets/grantraeet_s2/piger_kurve.jpg',
        vrimmelSpot: { x: 20, y: 58, radius: 14, label: 'Kom ind med kurve' }
    },
    {
        id: 'gr_s2_pynt_detalje',
        scene: 1,
        icon: ICON_STAR,
        chipLabel: 'papirhjerter, røde æbler og nødder',
        matchTokens: ['pynte', 'pyntet', 'grenene', 'gren', 'papirhjerter', 'papirhjerte', 'røde', 'rød', 'æbler', 'æble', 'forgyldte', 'forgyldt', 'nødder', 'nød', 'små', 'gaver'],
        leftTitle: 'Pyntede grene',
        leftImg: 'assets/grantraeet_s2/pynt_detalje.jpg',
        vrimmelSpot: { x: 50, y: 48, radius: 14, label: 'Pynt på grenene' }
    },
    {
        id: 'gr_s2_gave_zoom',
        scene: 1,
        icon: ICON_STAR,
        chipLabel: 'tog den ene gave efter den anden ned',
        matchTokens: ['gave'],
        leftTitle: 'Tog den ene gave efter den anden ned',
        leftImg: 'assets/grantraeet_s2/gave_zoom.jpg',
        vrimmelSpot: { x: 55, y: 64, radius: 10, label: 'En gave' }
    },
    {
        id: 'gr_s2_haengte_satte',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'hængte over hundrede lys og pynt op',
        matchTokens: ['hængte', 'hænge', 'satte', 'sat'],
        leftTitle: 'Hængte over hundrede små lys og pynt',
        leftImg: 'assets/grantraeet_s2/pynt_detalje.jpg',
        vrimmelSpot: { x: 50, y: 48, radius: 13, label: 'Hængte pynt på træet' }
    },
    {
        id: 'gr_s2_helt_oppe_toppen',
        scene: 1,
        icon: ICON_STAR,
        chipLabel: 'helt oppe i toppen satte de en stor guldstjerne',
        matchTokens: ['oppe', 'toppen', 'top'],
        leftTitle: 'Helt oppe i toppen satte de en stor guldstjerne',
        leftImg: 'assets/grantraeet_s2/toppen_stjerne.jpg',
        vrimmelSpot: { x: 50, y: 10, radius: 12, label: 'Helt oppe i toppen' }
    },
    {
        id: 'gr_s2_skal_future',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'skal',
        matchTokens: ['skal'],
        leftTitle: 'Skal',
        leftDiagramType: 'gr_skal_future',
        vrimmelSpot: { x: 50, y: 36, radius: 12, label: 'Skal (fremtid)' }
    },
    {
        id: 'gr_s2_det_kvist',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'det',
        matchTokens: [],
        leftTitle: '»det« henviser til den brændte kvist',
        leftImg: 'assets/grantraeet_s2/roeg_kvist.jpg',
        vrimmelSpot: { x: 35, y: 52, radius: 11, label: 'det = brændt kvist' }
    },
    {
        id: 'gr_s2_julesange_mund',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'julesange',
        matchTokens: ['julesange', 'julesang'],
        leftTitle: 'Julesange',
        leftDiagramType: 'gr_mund_toner',
        vrimmelSpot: { x: 78, y: 68, radius: 14, label: 'Julesange' }
    },
    {
        id: 'gr_s2_grantraeet_rent',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'Grantræet',
        matchTokens: [],
        leftTitle: 'Grantræet i stuen',
        leftImg: 'assets/grantraeet_s2/juletrae_stue.jpg',
        vrimmelSpot: { x: 50, y: 48, radius: 15, label: 'Grantræet' }
    },
    {
        id: 'gr_s2_guldstjerne',
        scene: 1,
        icon: ICON_STAR,
        chipLabel: 'guldstjerne & tændte lys',
        matchTokens: ['lys', 'lysene', 'tændte', 'tænde', 'guldstjerne', 'stjerne'],
        leftTitle: 'Guldstjerne og tændte lys',
        leftImg: 'assets/grantraeet_s2/stjerne_lys.jpg',
        vrimmelSpot: { x: 50, y: 12, radius: 12, label: 'Guldstjernen & lysene' }
    },
    {
        id: 'gr_s2_i_aften_vs',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'morgen',
        matchTokens: ['aften'],
        leftTitle: 'Morgen',
        leftDiagramType: 'gr_morgen_vs_aften_future',
        vrimmelSpot: { x: 35, y: 24, radius: 13, label: 'I aften' }
    },
    {
        id: 'gr_s2_straale',
        scene: 1,
        icon: ICON_SUN,
        chipLabel: 'stråle',
        matchTokens: ['stråle'],
        leftTitle: 'Stråle',
        leftDiagramType: 'gr_straale',
        vrimmelSpot: { x: 50, y: 36, radius: 14, label: 'Stråle' }
    },
    {
        id: 'gr_s2_de_piger',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'de → de to piger',
        matchTokens: [],
        leftTitle: '»de« henviser til de to piger',
        leftImg: 'assets/grantraeet_s2/piger_kurve.jpg',
        vrimmelSpot: { x: 20, y: 50, radius: 14, label: 'de = de to piger' }
    },
    {
        id: 'gr_s2_de_lys',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'de → de små lys',
        matchTokens: [],
        leftTitle: '»de« henviser til de små lys',
        leftImg: 'assets/grantraeet_s2/stjerne_lys.jpg',
        vrimmelSpot: { x: 50, y: 26, radius: 14, label: 'de = de små lys' }
    },
    {
        id: 'gr_s2_vidunderligt',
        scene: 1,
        icon: ICON_SUN,
        chipLabel: 'vidunderligt',
        matchTokens: ['vidunderligt', 'overvældet', 'følelser', 'følelse'],
        leftTitle: 'Vidunderligt!',
        leftDiagramType: 'gr_vidunderligt',
        vrimmelSpot: { x: 50, y: 48, radius: 13, label: 'Vidunderligt!' }
    },
    {
        id: 'gr_s2_ryste',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'rystede',
        matchTokens: ['rystede', 'ryste'],
        leftTitle: 'Rystede',
        leftDiagramType: 'gr_ryste',
        leftBelowDiagramType: 'gr_past_left_arrow',
        vrimmelSpot: { x: 50, y: 52, radius: 13, label: 'Rystede' }
    },
    {
        id: 'gr_s2_roeg_kvist',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'et af lysene brændte en kvist',
        matchTokens: ['brændte', 'brænde', 'kvist'],
        leftTitle: 'Et lys brændte en kvist',
        leftImg: 'assets/grantraeet_s2/roeg_kvist.jpg',
        vrimmelSpot: { x: 35, y: 52, radius: 11, label: 'Røg fra en kvist' }
    },
    {
        id: 'gr_s2_ondt',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'ondt',
        matchTokens: ['ondt', 'ond', 'av'],
        leftTitle: 'Ondt!',
        leftDiagramType: 'gr_ondt',
        vrimmelSpot: { x: 35, y: 52, radius: 11, label: 'Gjorde ondt' }
    },
    {
        id: 'gr_s2_pludselig',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'pludselig',
        matchTokens: ['pludselig'],
        leftTitle: 'Pludselig!',
        leftDiagramType: 'gr_pludselig',
        vrimmelSpot: { x: 85, y: 44, radius: 13, label: 'Pludselig' }
    },
    {
        id: 'gr_s2_doere',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'gik de store døre op',
        matchTokens: ['døre', 'dør', 'gik', 'gå'],
        leftTitle: 'Gik de store døre op',
        leftImg: 'assets/grantraeet_s2/aabne_doere.jpg',
        vrimmelSpot: { x: 85, y: 44, radius: 14, label: 'Gik de store døre op' }
    },
    {
        id: 'gr_s2_boern_dans',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'børnene dansede rundt om juletræet',
        matchTokens: ['flok', 'glade', 'glad', 'børn', 'børnene', 'løb', 'løbe', 'dansede', 'danse', 'tog', 'tage'],
        leftTitle: 'Børnene dansede rundt om juletræet',
        leftImg: 'assets/grantraeet_s2/boern_dans.jpg',
        vrimmelSpot: { x: 78, y: 68, radius: 16, label: 'Børnene danser' }
    },
    {
        id: 'gr_s2_sang',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'sang',
        matchTokens: ['sang', 'synge'],
        leftTitle: 'Synger sange',
        leftImg: 'assets/klods_hans_s1/synger_sange.jpg',
        vrimmelSpot: { x: 78, y: 68, radius: 15, label: 'Sang' }
    },
    {
        id: 'gr_s2_jublede',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'jublede højt',
        matchTokens: ['jublede', 'juble', 'højt'],
        leftTitle: 'Jublede højt!',
        leftImg: 'assets/grantraeet_s2/barn_jubler.jpg',
        vrimmelSpot: { x: 68, y: 68, radius: 12, label: 'Jublede højt' }
    },
    {
        id: 'gr_s2_stille_lyd',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'stille',
        matchTokens: ['stille'],
        leftTitle: 'Helt stille - ingen lyd',
        leftDiagramType: 'gr_stille_lyd_ring',
        vrimmelSpot: { x: 78, y: 68, radius: 13, label: 'Helt stille (lyd)' }
    },
    {
        id: 'gr_s2_stille_no_move',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'stille',
        matchTokens: [],
        leftTitle: 'Stod helt stille',
        leftDiagramType: 'gr_stille_no_move',
        vrimmelSpot: { x: 50, y: 55, radius: 14, label: 'Stod helt stille' }
    },
    {
        id: 'gr_s2_sagde',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'sagde',
        matchTokens: ['sagde', 'sige'],
        leftTitle: 'Sagde',
        leftDiagramType: 'gr_s1_sagde_lytte',
        vrimmelSpot: { x: 20, y: 58, radius: 12, label: 'Pigerne sagde' }
    },
    {
        id: 'gr_s2_taenkte',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'tænkte',
        matchTokens: ['tænkte', 'tænke'],
        leftTitle: 'Tænker',
        leftDiagramType: 'gr_taenkte_bubble',
        vrimmelSpot: { x: 50, y: 48, radius: 12, label: 'Tænkte stolt' }
    },
    {
        id: 'gr_s2_stolt',
        scene: 1,
        icon: ICON_STAR,
        chipLabel: 'stolt',
        matchTokens: ['stolt'],
        leftTitle: 'Stolt',
        leftDiagramType: 's3_stolt',
        vrimmelSpot: { x: 50, y: 48, radius: 13, label: 'Tænkte stolt' }
    },
    {
        id: 'gr_s2_i_morgen',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'I morgen',
        matchTokens: ['morgen'],
        leftTitle: 'I morgen',
        leftDiagramType: 'gr_i_morgen_future',
        vrimmelSpot: { x: 50, y: 24, radius: 13, label: 'I morgen' }
    },
    {
        id: 'gr_s2_finere',
        scene: 1,
        icon: ICON_STAR,
        chipLabel: 'finere',
        matchTokens: ['finere', 'endnu'],
        leftTitle: 'Fin → finere → finest',
        leftDiagramType: 'gr_finere_comp',
        vrimmelSpot: { x: 50, y: 48, radius: 12, label: 'Fin → finere → finest' }
    },
    {
        id: 'gr_s2_hundrede_lys',
        scene: 1,
        icon: ICON_STAR,
        chipLabel: '100 små lys',
        matchTokens: ['hundrede'],
        leftTitle: '100 lys',
        leftDiagramType: 'gr_s2_hundrede_lys',
        vrimmelSpot: { x: 50, y: 48, radius: 12, label: '100 lys' }
    },
    {
        id: 'gr_s2_rundt',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'rundt om juletræet',
        matchTokens: ['rundt', 'om'],
        leftTitle: 'Rundt om juletræet',
        leftDiagramType: 'gr_rundt_omkring',
        vrimmelSpot: { x: 50, y: 68, radius: 15, label: 'Dansede rundt om' }
    },
    {
        id: 'gr_s2_ind_inde',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'ind / inde',
        matchTokens: ['ind', 'inde', 'ned', 'i', 'fra', 'over'],
        leftTitle: 'Ind / inde i stuen',
        leftDiagramType: 'gr_dir_in',
        vrimmelSpot: { x: 50, y: 48, radius: 12, label: 'Inde i stuen' }
    },
    {
        id: 'gr_s2_antal_grad',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'alle / helt',
        matchTokens: ['alle', 'helt', 'lidt'],
        leftTitle: 'Mange / alle / helt',
        leftDiagramType: 'gr_many_dots',
        vrimmelSpot: { x: 50, y: 48, radius: 12, label: 'Mange lys' }
    },
    {
        id: 'gr_s2_tid_datid',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'datid / tid',
        matchTokens: ['stod', 'blev', 'bliver', 'var', 'gjorde', 'skal', 'øjeblik', 'først', 'før', 'efter', 'måske'],
        leftTitle: 'Datid',
        leftDiagramType: 'gr_past_timeline_full',
        vrimmelSpot: { x: 50, y: 48, radius: 12, label: 'Tid i scenen' }
    },
    // --- SCENE 3: PÅ LOFTET OG UDE I GÅRDEN (opdateret efter de 6 @andersen-principper) ---
    {
        id: 'gr_s3_naeste_morgen',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'Næste morgen',
        matchTokens: ['næste', 'morgen'],
        leftTitle: 'Næste morgen',
        leftDiagramType: 'gr_naeste_morgen',
        vrimmelSpot: { x: 25, y: 24, radius: 13, label: 'Næste morgen' }
    },
    {
        id: 'gr_s3_der_sted',
        scene: 2,
        icon: ICON_LINK,
        chipLabel: 'der',
        matchTokens: [],
        leftTitle: 'Der på loftet',
        leftDiagramType: 'gr_der_stage',
        vrimmelSpot: { x: 25, y: 42, radius: 13, label: 'Der på loftet' }
    },
    {
        id: 'gr_s3_aldrig_sollys',
        scene: 2,
        icon: ICON_SUN,
        chipLabel: 'aldrig kom sollys',
        matchTokens: ['aldrig', 'sollys'],
        leftTitle: 'Aldrig kom sollys',
        leftImg: 'assets/grantraeet_s1/solstraaler_zoom.jpg',
        vrimmelSpot: { x: 25, y: 30, radius: 14, label: 'Aldrig sollys' }
    },
    {
        id: 'gr_s3_tjenestefolk_tog',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'tjenestefolkene ind i stuen, tog træet',
        matchTokens: ['tjenestefolkene', 'tjenestefolk', 'stuen', 'tog'],
        leftTitle: 'Tjenestefolkene tog træet ud af stuen',
        leftImg: 'assets/grantraeet_s3/tjenestefolk_slaeber.jpg',
        vrimmelSpot: { x: 25, y: 42, radius: 15, label: 'Tjenestefolkene tog træet' }
    },
    {
        id: 'gr_s3_slaebte_op_loft',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'slæbte det op ad trappen til et mørkt loft',
        matchTokens: ['slæbte', 'slæbe', 'op', 'trappen', 'trappe', 'mørkt', 'mørke', 'mørk', 'loft', 'hjørne'],
        leftTitle: 'Slæbte det op til et mørkt loft',
        leftImg: 'assets/grantraeet_s3/moerkt_loft.jpg',
        vrimmelSpot: { x: 25, y: 42, radius: 16, label: 'Det mørke loft' }
    },
    {
        id: 'gr_s3_hvad_betyder',
        scene: 2,
        icon: ICON_SPEECH,
        chipLabel: '»Hvad betyder det her?« tænkte grantræet',
        matchTokens: ['betyder', 'betyde'],
        leftTitle: '»Hvad betyder det her?« tænkte grantræet',
        leftDiagramType: 'gr_trae_taenke_spm',
        vrimmelSpot: { x: 25, y: 42, radius: 14, label: 'Tænkte grantræet' }
    },
    {
        id: 'gr_s3_vinter',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'vinter',
        matchTokens: ['vinter'],
        leftTitle: 'Vinter',
        leftImg: 'assets/grantraeet_s1/vinterskov_zoom.jpg',
        vrimmelSpot: { x: 25, y: 42, radius: 14, label: 'Vinter' }
    },
    {
        id: 'gr_s3_planter_ude_igen',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'foråret planter de mig sikkert ude igen',
        matchTokens: ['planter', 'plante', 'sikkert', 'ude', 'igen'],
        leftTitle: 'Til foråret planter de mig ude igen',
        leftImg: 'assets/grantraeet_s1/solskin_skov.jpg',
        vrimmelSpot: { x: 25, y: 42, radius: 14, label: 'Planter ude igen' }
    },
    {
        id: 'gr_s3_paa_loftet',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'på loftet',
        matchTokens: ['loftet'],
        leftTitle: 'På loftet',
        leftImg: 'assets/grantraeet_s3/loft_uden_mus.jpg',
        vrimmelSpot: { x: 25, y: 42, radius: 15, label: 'På loftet' }
    },
    {
        id: 'gr_s3_hvem_er_du',
        scene: 2,
        icon: ICON_SPEECH,
        chipLabel: '»Hvem er du?«',
        matchTokens: ['hvem'],
        leftTitle: '»Hvem er du?«',
        leftDiagramType: 'gr_hvem_er_du',
        vrimmelSpot: { x: 28, y: 80, radius: 14, label: 'Hvem er du?' }
    },
    {
        id: 'gr_s3_hvor_fra',
        scene: 2,
        icon: ICON_LINK,
        chipLabel: '»Hvor kommer du fra?«',
        matchTokens: [],
        leftTitle: '»Hvor kommer du fra?«',
        leftDiagramType: 'gr_hvor_fra',
        vrimmelSpot: { x: 28, y: 80, radius: 14, label: 'Hvor kommer du fra?' }
    },
    {
        id: 'gr_s3_dagene_gik_ensomt',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'Dagene gik, indtil en lille mus kiggede frem',
        matchTokens: ['dagene', 'dag', 'gik', 'ensomt', 'ensom', 'indtil', 'lille', 'mus', 'kiggede', 'kigge', 'frem', 'spurgte'],
        leftTitle: 'Dagene gik, indtil en lille mus kiggede frem',
        leftImg: 'assets/grantraeet_s3/mus_loft.jpg',
        vrimmelSpot: { x: 28, y: 80, radius: 15, label: 'Lille mus på loftet' }
    },
    {
        id: 'gr_s3_fortalte_mus',
        scene: 2,
        icon: ICON_SPEECH,
        chipLabel: 'Grantræet fortalte om skoven, solskinnet og juleaften',
        matchTokens: ['fortalte', 'glad', 'grønne', 'grøn', 'skov', 'solskinnet', 'solskin'],
        leftTitle: 'Grantræet fortalte om skov, solskin og juleaften',
        leftImg: 'assets/grantraeet_s3/mus_loft.jpg',
        vrimmelSpot: { x: 28, y: 80, radius: 15, label: 'Fortalte musene' }
    },
    {
        id: 'gr_s3_juleaften_stue',
        scene: 2,
        icon: ICON_STAR,
        chipLabel: 'smukke juleaften med lys og stjerne',
        matchTokens: ['smukke', 'smuk', 'juleaften', 'lys', 'stjerne'],
        leftTitle: 'Smukke juleaften med lys og stjerne',
        leftImg: 'assets/grantraeet_s2/juletrae_stue.jpg',
        vrimmelSpot: { x: 50, y: 48, radius: 15, label: 'Juleaften med lys og stjerne' }
    },
    {
        id: 'gr_s3_set_meget',
        scene: 2,
        icon: ICON_SPEECH,
        chipLabel: 'musene sagde: »Nej, hvor har du set meget!«',
        matchTokens: ['musene', 'sagde', 'set', 'meget'],
        leftTitle: '»Nej, hvor har du set meget!«',
        leftImg: 'assets/grantraeet_s3/mus_loft.jpg',
        vrimmelSpot: { x: 28, y: 80, radius: 15, label: 'Set meget!' }
    },
    {
        id: 'gr_s3_vaeret_lykkelig',
        scene: 2,
        icon: ICON_SUN,
        chipLabel: '»Hvor har du været lykkelig!«',
        matchTokens: ['været', 'lykkelig'],
        leftTitle: '»Hvor har du været lykkelig!«',
        leftImg: 'assets/grantraeet_s2/juletrae_stue.jpg',
        vrimmelSpot: { x: 50, y: 48, radius: 15, label: 'Været lykkelig!' }
    },
    {
        id: 'gr_s3_dejlige_tider',
        scene: 2,
        icon: ICON_SUN,
        chipLabel: '»Ja, det var faktisk dejlige tider.«',
        matchTokens: ['tænkte', 'faktisk', 'dejlige', 'dejlig', 'tider', 'tid'],
        leftTitle: '»Ja, det var faktisk dejlige tider.«',
        leftDiagramType: 'gr_dejlige_tider_boble',
        vrimmelSpot: { x: 50, y: 50, radius: 15, label: 'Dejlige tider' }
    },
    {
        id: 'gr_s3_foraar_endelig',
        scene: 2,
        icon: ICON_SUN,
        chipLabel: 'Da foråret endelig kom',
        matchTokens: ['foråret', 'forår', 'endelig'],
        leftTitle: 'Da foråret endelig kom',
        leftImg: 'assets/grantraeet_s3/foraar_natur_zoom.jpg',
        vrimmelSpot: { x: 74, y: 26, radius: 15, label: 'Foråret kom' }
    },
    {
        id: 'gr_s3_trak_ned_gaard',
        scene: 2,
        icon: ICON_SUN,
        chipLabel: 'trak det gamle grantræ ned',
        matchTokens: ['kom', 'åbnede', 'åbne', 'loftsdøren', 'loftsdør', 'mænd', 'trak', 'trække', 'ned'],
        leftTitle: 'Trak det gamle grantræ ned ad trapperne',
        leftImg: 'assets/grantraeet_s3/lys_gaard.jpg',
        vrimmelSpot: { x: 75, y: 65, radius: 16, label: 'Trak ned ad trapperne' }
    },
    {
        id: 'gr_s3_lyse_gaard',
        scene: 2,
        icon: ICON_SUN,
        chipLabel: 'lyse gård',
        matchTokens: ['lyse', 'gård'],
        leftTitle: 'Den lyse gård i forårssolen',
        leftImg: 'assets/grantraeet_s3/lys_gaard.jpg',
        vrimmelSpot: { x: 75, y: 65, radius: 16, label: 'Den lyse gård' }
    },
    {
        id: 'gr_s3_livet_igen_jubel',
        scene: 2,
        icon: ICON_SPEECH,
        chipLabel: '»Nu begynder livet igen!« jublede træet',
        matchTokens: ['begynder', 'begynde', 'livet', 'liv', 'jublede'],
        leftTitle: '»Nu begynder livet igen!« jublede træet',
        leftImg: 'assets/grantraeet_s2/barn_jubler.jpg',
        vrimmelSpot: { x: 75, y: 65, radius: 15, label: 'Livet begynder igen!' }
    },
    {
        id: 'gr_s3_saa_paa_sig_selv',
        scene: 2,
        icon: ICON_LINK,
        chipLabel: 'da det så på sig selv',
        matchTokens: ['selv', 'sig'],
        leftTitle: 'Da det så på sig selv',
        leftDiagramType: 'gr_saa_paa_sig_selv',
        vrimmelSpot: { x: 75, y: 65, radius: 14, label: 'Så på sig selv' }
    },
    {
        id: 'gr_s3_gule_visne_grene',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'alle grene var blevet gule og visne',
        matchTokens: ['så', 'grene', 'gren', 'blevet', 'gule', 'gul', 'visne', 'vissen', 'gamle', 'gammel', 'grimme', 'grim'],
        leftTitle: 'Var blevet gule og visne',
        leftImg: 'assets/grantraeet_s3/lys_gaard.jpg',
        vrimmelSpot: { x: 75, y: 65, radius: 15, label: 'Gule og visne grene' }
    },
    {
        id: 'gr_s3_drenge_danset_jul',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'små drenge, der havde danset rundt om træet til jul',
        matchTokens: ['små', 'drenge', 'dreng', 'danset', 'rundt', 'jul'],
        leftTitle: 'Drenge, der havde danset rundt om træet til jul',
        leftImg: 'assets/grantraeet_s2/boern_dans.jpg',
        vrimmelSpot: { x: 66, y: 54, radius: 15, label: 'Danset rundt om træet' }
    },
    {
        id: 'gr_s3_rev_stjerne_af',
        scene: 2,
        icon: ICON_STAR,
        chipLabel: 'rev guldstjernen af toppen og råbte',
        matchTokens: ['løb', 'hen', 'rev', 'rive', 'guldstjernen', 'guldstjerne', 'toppen', 'råbte', 'se', 'sidder', 'sidde', 'juletræ'],
        leftTitle: 'Rev guldstjernen af toppen og råbte!',
        leftImg: 'assets/grantraeet_s3/dreng_stjerne.jpg',
        vrimmelSpot: { x: 66, y: 54, radius: 13, label: 'Drengen & guldstjernen' }
    },
    {
        id: 'gr_s3_havde_bare_glaedet',
        scene: 2,
        icon: ICON_SPEECH,
        chipLabel: '»Havde jeg bare glædet mig, mens jeg kunne.«',
        matchTokens: ['glædet', 'glæde', 'kunne', 'bare'],
        leftTitle: '»Havde jeg bare glædet mig, mens jeg kunne.«',
        leftDiagramType: 'gr_trae_smiley_datid',
        vrimmelSpot: { x: 75, y: 65, radius: 15, label: 'Havde jeg bare glædet mig' }
    },
    {
        id: 'gr_s3_sukkede_stille',
        scene: 2,
        icon: ICON_SPEECH,
        chipLabel: 'Da sukkede grantræet stille',
        matchTokens: ['sukkede', 'stille', 'forårssolen'],
        leftTitle: 'Da sukkede grantræet stille',
        leftImg: 'assets/grantraeet_s3/lys_gaard.jpg',
        vrimmelSpot: { x: 75, y: 65, radius: 15, label: 'Sukkede stille' }
    },
    {
        id: 'gr_s3_forbi_suk',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'Forbi, forbi!',
        matchTokens: ['forbi'],
        leftTitle: 'Forbi, forbi!',
        leftImg: 'assets/grantraeet_s3/lys_gaard.jpg',
        vrimmelSpot: { x: 75, y: 65, radius: 15, label: 'Forbi, forbi!' }
    },
    {
        id: 'gr_s3_karl_oekse',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'huggede træet i små stykker',
        matchTokens: ['karlen', 'karl', 'huggede', 'hugge', 'stykker', 'stykke', 'træet', 'grantræet'],
        leftTitle: 'Karlen huggede træet i små stykker',
        leftImg: 'assets/grantraeet_s3/karl_oekse.jpg',
        vrimmelSpot: { x: 89, y: 48, radius: 13, label: 'Karlen med øksen' }
    },
    {
        id: 'gr_s3_men',
        scene: 2,
        icon: ICON_LINK,
        chipLabel: 'men',
        matchTokens: ['men'],
        leftTitle: 'Men',
        leftDiagramType: 'gr_men_contrast',
        vrimmelSpot: { x: 76, y: 60, radius: 13, label: 'Men' }
    }
];

const PURE_GLUE_WORDS = new Set(['og', 'at', 'i', 'med', 'af', 'på', 'til', 'ad']);

export function findGrantraeetVisualNode(sectionIndex, token, lineIndex = -1, tokenIndex = -1) {
    if (!token) return null;
    const rawText = (token.text || '').toLowerCase().trim();
    const rawKey = (token.key || '').toLowerCase().trim();
    if (!rawText && !rawKey) return null;
    // Rene binde- og småord har ingen forklaringsboks i læseteksten (fremhæves kun i "Opgaver til scenen")
    if (PURE_GLUE_WORDS.has(rawText)) return null;
    const sceneNodes = GRANTRAEET_VISUAL_NODES.filter(n => n.scene === sectionIndex);
    const byId = (id) => sceneNodes.find(n => n.id === id) || null;

    // Kontekstspecifikke regler for Grantræet Del 1 (sectionIndex === 0)
    if (sectionIndex === 0) {
        // Sætning 1 (lineIndex 0)
        if (lineIndex === 0 && (rawText === 'ude' || rawText === 'i' || rawText === 'skoven')) {
            return byId('gr_s1_ude_i_skoven');
        }
        if (lineIndex === 0 && (rawText === 'stod' || rawText === 'der' || rawText === 'lille' || rawText === 'smukt' || rawText === 'grantræ')) {
            return byId('gr_s1_stod_der_grantrae');
        }
        // Sætning 2 (lineIndex 1)
        if (lineIndex === 1 && (rawText === 'det' || rawText === 'havde' || rawText === 'god' || rawText === 'plads')) {
            return byId('gr_s1_havde_god_plads');
        }
        if (lineIndex === 1 && (rawText === 'rundt' || rawText === 'omkring' || rawText === 'voksede' || rawText === 'mange' || rawText === 'større' || rawText === 'graner' || rawText === 'fyrretræer')) {
            return byId('gr_s1_rundt_omkring_graner');
        }
        // Sætning 3 (lineIndex 2): slet ikke (kryds over alternativer, ingen vs) + eller (valg)
        if (lineIndex === 2 && (rawText === 'slet' || rawText === 'ikke')) {
            return byId('gr_s1_slet_ikke_x');
        }
        if (lineIndex === 2 && rawText === 'eller') {
            return byId('gr_s1_eller_valg');
        }
        if (lineIndex === 2 && (rawText === 'så' || rawText === 'travlt' || rawText === 'blive' || rawText === 'stort')) {
            return byId('gr_s1_travlt_blive_stort');
        }
        // Sætning 4 (lineIndex 3): "kom der børn ind med kurve fulde af bær", "de satte sig ved træet", fjern boks til "hvor"
        if (lineIndex === 3 && rawText === 'hvor') return null;
        if (lineIndex === 3 && (rawText === 'de' || rawText === 'satte' || rawText === 'sig' || rawText === 'ved' || rawText === 'træet')) {
            return byId('gr_s1_satte');
        }
        if (lineIndex === 3 && (rawText === 'kom' || rawText === 'der' || rawText === 'børn' || rawText === 'ind' || rawText === 'kurve' || rawText === 'fulde' || rawText === 'bær')) {
            return byId('gr_s1_kom_boern_kurve');
        }
        // Sætning 5 (lineIndex 4): stort ligesom de gamle træer (gradvis vækst)
        if (lineIndex === 4 && (rawText === 'stort' || rawText === 'ligesom' || rawText === 'gamle' || rawText === 'træer')) {
            return byId('gr_s1_ligesom_gamle_traeer');
        }
        // Sætning 6 (lineIndex 5): vinterskov, fjern "kom" og "lille" i "lille hare", lille træ om vinteren, hare over
        if (lineIndex === 5 && rawText === 'kom') return null;
        if (lineIndex === 5 && rawText === 'lille' && tokenIndex < 16) return null;
        if (lineIndex === 5 && rawText === 'skoven') return byId('gr_s1_vinterskov');
        if (lineIndex === 5 && (rawText === 'lille' || rawText === 'træ' || rawText === 'træet')) {
            return byId('gr_s1_lille_trae_vinter');
        }
        if (lineIndex === 5 && (rawText === 'ofte' || rawText === 'hare' || rawText === 'sprang' || rawText === 'lige' || rawText === 'hen' || rawText === 'over')) {
            return byId('gr_s1_hare_sprang_over');
        }
        // Sætning 7 (lineIndex 6): "Åh, bare jeg var et stort træ" (tankeboble) + "ud over hele verden"
        if (lineIndex === 6 && (rawText === 'bare' || rawText === 'jeg' || rawText === 'var' || rawText === 'stort' || rawText === 'træ')) {
            return byId('gr_s1_bare_stort_trae');
        }
        if (lineIndex === 6 && (rawText === 'ud' || rawText === 'over' || rawText === 'hele' || rawText === 'verden')) {
            return byId('gr_s1_ud_over_hele_verden');
        }
        if (lineIndex === 6 && (rawText === 'hvert' || rawText === 'år' || rawText === 'voksede' || rawText === 'lidt' || rawText === 'højere')) {
            return byId('gr_s1_hvert_aar_voksede');
        }
        // Sætning 8 (lineIndex 7): saml "lyttede ikke" i én boks med kryds over lytte-diagrammet
        if (lineIndex === 7 && (rawText === 'lyttede' || rawText === 'ikke')) {
            return byId('gr_s1_lyttede_ikke');
        }
        // Sætning 9 (lineIndex 8): "En dag", fjern "små", "nogle træer bliver fældet", "sat ind i en varm stue", Grantræet, Hvad sker der så?, "mere har vi ikke set", "Det var helt vidunderligt"
        if (lineIndex === 8) {
            if ((rawText === 'en' && tokenIndex === 0) || rawText === 'dag') return byId('gr_s1_en_dag');
            if (rawText === 'små') return null;
            if (rawText === 'nogle' || rawText === 'træer' || rawText === 'bliver' || rawText === 'fældet') return byId('gr_s1_bliver_faeldet');
            if (rawText === 'sat' || rawText === 'ind' || rawText === 'i' || rawText === 'varm' || rawText === 'stue') return byId('gr_s1_ind_varm_stue');
            if (rawText === 'grantræet') return byId('gr_s1_graaspurve_trae');
            if (rawText === 'hvad' || rawText === 'sker' || rawText === 'der' || rawText === 'så') return byId('gr_s1_hvad_sker_der_saa');
            if (rawText === 'mere' || rawText === 'har' || rawText === 'vi' || rawText === 'ikke' || rawText === 'set') return byId('gr_s1_mere_ikke_set');
            if (rawText === 'det' || rawText === 'var' || rawText === 'helt' || rawText === 'vidunderligt') return byId('gr_s1_vidunderligt');
        }
        // Sætning 10 (lineIndex 9): "unge grantræ" -> gr_s1_ungdom, fjern "stor", "lagde" -> gr_s1_lagde
        if (lineIndex === 9) {
            if (rawText === 'unge' || rawText === 'grantræ') return byId('gr_s1_ungdom');
            if (rawText === 'stor') return null;
            if (rawText === 'lagde') return byId('gr_s1_lagde');
        }
    }

    // Kontekstspecifikke regler for Grantræet Del 2 (sectionIndex === 1)
    if (sectionIndex === 1) {
        // Sætning 2 (lineIndex 1): fjern boks til "sat"
        if (lineIndex === 1 && rawText === 'sat') return null;
        // Sætning 3 (lineIndex 2): fjern separat boks til "store"
        if (lineIndex === 2 && rawText === 'store') return null;
        // Sætning 4 (lineIndex 3): fjern boks til "på" og "træet"; saml hele "helt oppe i toppen satte de en stor guldstjerne"
        if (lineIndex === 3) {
            if (rawText === 'på' || rawText === 'træet') return null;
            if (tokenIndex >= 32 && ['helt', 'oppe', 'i', 'toppen', 'satte', 'de', 'stor', 'guldstjerne'].includes(rawText)) {
                return byId('gr_s2_helt_oppe_toppen');
            }
        }
        // Sætning 5 (lineIndex 4): "skal" = fremtid, to forskellige "de", og "det" (gjorde ondt) -> brændt kvist
        if (lineIndex === 4) {
            if (rawText === 'skal') return byId('gr_s2_skal_future');
            if (rawText === 'de') {
                return tokenIndex >= 0 && tokenIndex <= 15 ? byId('gr_s2_de_piger') : byId('gr_s2_de_lys');
            }
            if (rawText === 'det' && tokenIndex >= 65) {
                return byId('gr_s2_det_kvist');
            }
        }
        // Sætning 6 (lineIndex 5): fjern separate bokse til "store" og "op" (samlet udtryk på gik/døre)
        if (lineIndex === 5) {
            if (rawText === 'store' || rawText === 'op') return null;
            if (rawText === 'stille') return byId('gr_s2_stille_lyd');
        }
        // Sætning 7 (lineIndex 6): "julesange" -> mund + toner
        if (lineIndex === 6 && rawText === 'julesange') {
            return byId('gr_s2_julesange_mund');
        }
        // Sætning 8 (lineIndex 7): "Grantræet" uden vs-billede, "stille" = ikke-bevægelse, "morgen" = fremtid, "endnu finere" -> gr_s2_finere
        if (lineIndex === 7) {
            if (rawText === 'grantræet') return byId('gr_s2_grantraeet_rent');
            if (rawText === 'stille') return byId('gr_s2_stille_no_move');
            if (rawText === 'morgen') return byId('gr_s2_i_morgen');
            if (rawText === 'finere' || rawText === 'endnu') return byId('gr_s2_finere');
        }
        if (rawText === 'finere') return byId('gr_s2_finere');
    }

    // Kontekstspecifikke regler for Grantræet Del 3 (sectionIndex === 2)
    if (sectionIndex === 2) {
        // Sætning 1 (lineIndex 0): næste morgen, "kom tjenestefolkene ind i stuen, tog træet", der kun i opgave (null i tekst), aldrig kom sollys
        if (lineIndex === 0) {
            if (rawText === 'næste' || rawText === 'morgen') return byId('gr_s3_naeste_morgen');
            if (tokenIndex >= 4 && tokenIndex <= 16) return byId('gr_s3_tjenestefolk_tog');
            if (rawText === 'der') return null;
            if (tokenIndex >= 42 && (rawText === 'aldrig' || rawText === 'kom' || rawText === 'sollys')) {
                return byId('gr_s3_aldrig_sollys');
            }
        }
        // Sætning 2 (lineIndex 1): "Hvad betyder det her? tænkte grantræet", fjern "nok", "vinter", og "foråret planter de mig sikkert ude igen" -> gr_s3_planter_ude_igen
        if (lineIndex === 1) {
            if (tokenIndex <= 11) return byId('gr_s3_hvad_betyder');
            if (rawText === 'nok') return null;
            if (rawText === 'vinter') return byId('gr_s3_vinter');
            if (tokenIndex >= 31 && tokenIndex <= 43) return byId('gr_s3_planter_ude_igen');
        }
        // Sætning 3 (lineIndex 2): "på loftet" (uden mus), "Hvem er du?", "hvor kommer du fra?"
        if (lineIndex === 2) {
            if (rawText === 'på' || rawText === 'loftet') return byId('gr_s3_paa_loftet');
            if (tokenIndex >= 32 && tokenIndex <= 36) return byId('gr_s3_hvem_er_du');
            if (tokenIndex >= 40 && tokenIndex <= 46) return byId('gr_s3_hvor_fra');
        }
        // Sætning 4 (lineIndex 3): "Grantræet fortalte..." + "smukke juleaften med lys og stjerne" (rent billede uden tekst) + 3 overraskelses-chunks
        if (lineIndex === 3) {
            if (tokenIndex >= 24 && tokenIndex <= 34) return byId('gr_s3_juleaften_stue');
            if (tokenIndex <= 22) return byId('gr_s3_fortalte_mus');
            if (tokenIndex >= 38 && tokenIndex <= 52) return byId('gr_s3_set_meget');
            if (tokenIndex >= 54 && tokenIndex <= 62) return byId('gr_s3_vaeret_lykkelig');
            if (tokenIndex >= 66) return byId('gr_s3_dejlige_tider');
        }
        // Sætning 5 (lineIndex 4): "Da foråret endelig kom" + "trak det gamle grantræ ned" + "lyse gård"
        if (lineIndex === 4) {
            if (tokenIndex <= 6) return byId('gr_s3_foraar_endelig');
            if (tokenIndex >= 18 && tokenIndex <= 26) return byId('gr_s3_trak_ned_gaard');
            if (rawText === 'lyse' || rawText === 'gård') return byId('gr_s3_lyse_gaard');
        }
        // Sætning 6 (lineIndex 5): "Nu begynder livet igen! jublede træet" + "da det så på sig selv"
        if (lineIndex === 5) {
            if (tokenIndex <= 11) return byId('gr_s3_livet_igen_jubel');
            if (tokenIndex >= 15 && tokenIndex <= 23) return byId('gr_s3_saa_paa_sig_selv');
        }
        // Sætning 7 (lineIndex 6): "små drenge, der havde danset rundt om træet til jul"
        if (lineIndex === 6 && tokenIndex >= 2 && tokenIndex <= 24) {
            return byId('gr_s3_drenge_danset_jul');
        }
        // Sætning 8 (lineIndex 7): "Da sukkede grantræet stille" + "Forbi, forbi!" + "Havde jeg bare glædet mig, mens jeg kunne."
        if (lineIndex === 7) {
            if (tokenIndex <= 10) return byId('gr_s3_sukkede_stille');
            if (tokenIndex >= 12 && tokenIndex <= 14) return byId('gr_s3_forbi_suk');
            if (tokenIndex >= 16 && tokenIndex <= 30) return byId('gr_s3_havde_bare_glaedet');
        }
    }

    return sceneNodes.find(node =>
        node.matchTokens.includes(rawText) || (rawKey && node.matchTokens.includes(rawKey))
    ) || null;
}
