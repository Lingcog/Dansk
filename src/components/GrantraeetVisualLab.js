/**
 * GrantraeetVisualLab.js
 *
 * Visuelle forklaringskort (eventyr-billeder + ordløse SVG-diagrammer) til alle 3 dele af
 * H.C. Andersens "Grantræet" — 100 % billed-/diagram-dækning, nul ordopslag.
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
        leftTitle: 'Ude i skoven (ude ⟷ inde)',
        leftImg: 'assets/grantraeet_s1/solskin_skov.jpg',
        vrimmelSpot: { x: 17, y: 30, radius: 15, label: 'Ude i skoven' }
    },
    {
        id: 'gr_s1_stod_der_grantrae',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'stod der et lille, smukt grantræ',
        matchTokens: ['stod', 'stå', 'der', 'grantræ', 'grantræet', 'lille', 'smukt', 'sødt'],
        leftTitle: 'Stod der et lille grantræ (der + datid ←)',
        leftImg: 'assets/grantraeet_s1/lille_trae.jpg',
        vrimmelSpot: { x: 17, y: 68, radius: 14, label: 'Stod der et lille grantræ' }
    },
    {
        id: 'gr_s1_havde_god_plads',
        scene: 0,
        icon: ICON_SUN,
        chipLabel: 'Det havde en god plads',
        matchTokens: ['havde', 'har', 'god', 'plads'],
        leftTitle: 'Det havde en god plads (sol, luft & plads)',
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
        leftImg: 'assets/grantraeet_s1/solskin_skov.jpg',
        vrimmelSpot: { x: 30, y: 40, radius: 15, label: 'Større graner rundt omkring' }
    },
    {
        id: 'gr_s1_travlt_blive_stort',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'havde så travlt med at blive stort',
        matchTokens: ['travlt', 'travl', 'blive', 'bliver', 'stort'],
        leftTitle: 'Havde så travlt med at blive stort (vækst)',
        leftImg: 'assets/grantraeet_scene1.jpg',
        vrimmelSpot: { x: 50, y: 52, radius: 16, label: 'Travlt med at blive stort' }
    },
    {
        id: 'gr_s1_kom_boern_kurve',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'kom der børn ind med kurve fulde af bær',
        matchTokens: ['kom', 'komme', 'ind', 'børn', 'barn', 'kurve', 'kurv', 'fulde', 'fuld', 'bær'],
        leftTitle: 'Kom ind med kurve fulde af bær (ind + fyldt + datid ←)',
        leftImg: 'assets/grantraeet_s1/boern_baer.jpg',
        vrimmelSpot: { x: 17, y: 72, radius: 15, label: 'Børn med kurve fulde af bær' }
    },
    {
        id: 'gr_s1_ligesom_gamle_traeer',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'stort ligesom de gamle træer',
        matchTokens: ['ligesom', 'gamle', 'træer'],
        leftTitle: 'Stort ligesom de gamle træer (=)',
        leftImg: 'assets/grantraeet_s1/stort_trae_oekser.jpg',
        vrimmelSpot: { x: 84, y: 45, radius: 15, label: 'Ligesom de gamle træer' }
    },
    {
        id: 'gr_s1_hare_sprang_over',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'sprang lige hen over det lille træ',
        matchTokens: ['ofte', 'hare', 'sprang', 'springe', 'lige', 'hen', 'over'],
        leftTitle: 'Sprang lige hen over træet (ofte + over ↷)',
        leftImg: 'assets/grantraeet_s1/hare_sne.jpg',
        vrimmelSpot: { x: 49, y: 35, radius: 14, label: 'Haren sprang hen over' }
    },
    {
        id: 'gr_s1_hvert_aar_voksede',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'Hvert år voksede det lidt højere',
        matchTokens: ['hvert', 'hver', 'år', 'voksede', 'vokse', 'lidt', 'højere'],
        leftTitle: 'Hvert år voksede det lidt højere (↻ + trappe)',
        leftImg: 'assets/grantraeet_scene1.jpg',
        vrimmelSpot: { x: 50, y: 72, radius: 16, label: 'Voksede lidt højere hvert år' }
    },
    {
        id: 'gr_s1_ungdom',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'ungdom / unge ⟷ alderdom',
        matchTokens: ['ungdom', 'unge', 'ung'],
        leftTitle: 'Ungdom / ung (friskt, ungt træ)',
        leftImg: 'assets/grantraeet_s1/lille_trae.jpg',
        rightTitle: 'Alderdom (gammelt, vissent træ)',
        rightImg: 'assets/grantraeet_s3/lys_gaard.jpg',
        vrimmelSpot: { x: 17, y: 68, radius: 13, label: 'Din ungdom' }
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
        icon: ICON_CLOCK,
        chipLabel: 'satte sig (datid)',
        matchTokens: ['satte', 'sat', 'sætte'],
        leftTitle: 'Satte sig ved træet (datid ←)',
        leftImg: 'assets/grantraeet_s1/boern_baer.jpg',
        leftBelowDiagramType: 'gr_past_left_arrow',
        vrimmelSpot: { x: 17, y: 72, radius: 14, label: 'Satte sig ved træet' }
    },
    {
        id: 'gr_s1_vinterskov',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'i skoven om vinteren',
        matchTokens: [],
        leftTitle: 'Ude i vinterskoven (ude ⟷ inde)',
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
        chipLabel: 'slet ikke (kryds over alternativer)',
        matchTokens: [],
        leftTitle: 'Slet ikke (✕ over alle alternativer)',
        leftDiagramType: 'gr_slet_ikke_x',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Slet ikke' }
    },
    {
        id: 'gr_s1_eller_valg',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'eller (valg mellem to ting)',
        matchTokens: ['eller'],
        leftTitle: 'Eller (valg mellem A og B)',
        leftDiagramType: 'gr_eller_valg',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Eller (valg)' }
    },
    {
        id: 'gr_s1_bare_stort_trae',
        scene: 0,
        icon: ICON_SPEECH,
        chipLabel: 'Åh, bare jeg var et stort træ',
        matchTokens: [],
        leftTitle: '»Åh, bare jeg var et stort træ« (tankeboble)',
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
        leftImg: 'assets/grantraeet_s1/hele_verden.jpg',
        vrimmelSpot: { x: 84, y: 18, radius: 15, label: 'Ud over hele verden' }
    },
    {
        id: 'gr_s1_bliver_faeldet',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'bliver fældet',
        matchTokens: ['fældet', 'fældede', 'fælde'],
        leftTitle: 'Bliver fældet (passiv handling)',
        leftImg: 'assets/grantraeet_s1/stort_trae_oekser.jpg',
        vrimmelSpot: { x: 84, y: 65, radius: 15, label: 'Bliver fældet' }
    },
    {
        id: 'gr_s1_ind_varm_stue',
        scene: 0,
        icon: ICON_STAR,
        chipLabel: 'ind i en varm stue',
        matchTokens: [],
        leftTitle: 'Ind i en varm stue (→ [🏠])',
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
        leftImg: 'assets/grantraeet_s1/hare_sne.jpg',
        vrimmelSpot: { x: 61, y: 63, radius: 14, label: 'Gråspurvene & grantræet' }
    },
    {
        id: 'gr_s1_hvad_sker_der_saa',
        scene: 0,
        icon: ICON_SPEECH,
        chipLabel: 'Hvad sker der så?',
        matchTokens: [],
        leftTitle: 'Hvad sker der så? (→ → → ?)',
        leftDiagramType: 'gr_hvad_sker_der_saa',
        vrimmelSpot: { x: 61, y: 63, radius: 13, label: 'Hvad sker der så?' }
    },
    {
        id: 'gr_s1_ikke_negation',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'ikke (negation ✕)',
        matchTokens: [],
        leftTitle: 'Ikke (negation ✕)',
        leftDiagramType: 'gr_ikke_negation',
        vrimmelSpot: { x: 61, y: 63, radius: 12, label: 'Ikke (negation)' }
    },
    {
        id: 'gr_s1_vidunderligt',
        scene: 0,
        icon: ICON_SUN,
        chipLabel: 'vidunderligt',
        matchTokens: ['vidunderligt'],
        leftTitle: 'Vidunderligt! (maksimal glæde)',
        leftDiagramType: 'gr_vidunderligt',
        vrimmelSpot: { x: 50, y: 48, radius: 13, label: 'Vidunderligt!' }
    },
    {
        id: 'gr_s1_ikke_lide',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'slet ikke lide',
        matchTokens: ['slet', 'ikke', 'lide'],
        leftTitle: 'Slet ikke lide (✕)',
        leftDiagramType: 's4_ked',
        rightTitle: 'Godt lide (✓)',
        rightDiagramType: 's4_glad',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Slet ikke lide' }
    },
    {
        id: 'gr_s1_hoere',
        scene: 0,
        icon: ICON_SPEECH,
        chipLabel: 'høre / lyttede',
        matchTokens: ['høre', 'lyttede', 'lytte'],
        leftTitle: 'Hører / lytter (øre + lyd)',
        leftDiagramType: 'gr_hoere_ear',
        rightTitle: 'Hører ikke / lukker ørerne',
        rightDiagramType: 'gr_hoere_mute',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Høre / lytte' }
    },
    {
        id: 'gr_s1_om',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'om (årstid / tidsrum)',
        matchTokens: ['om'],
        leftTitle: 'Om vinteren / om sommeren (årstid)',
        leftDiagramType: 'gr_om_season',
        vrimmelSpot: { x: 50, y: 50, radius: 13, label: 'Årstid' }
    },
    {
        id: 'gr_s1_saa',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'så (stærk grad)',
        matchTokens: ['så'],
        leftTitle: 'Så! (meget stærk grad)',
        leftDiagramType: 'gr_saa_degree',
        rightTitle: 'Lidt',
        rightDiagramType: 'gr_one_dot',
        vrimmelSpot: { x: 50, y: 62, radius: 12, label: 'Stærk grad' }
    },
    {
        id: 'gr_s1_det_trae',
        scene: 0,
        icon: ICON_TREE,
        chipLabel: 'det (= grantræet)',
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
        chipLabel: 'men (modsætning)',
        matchTokens: ['men'],
        leftTitle: 'Men (skifter retning / modsætning)',
        leftDiagramType: 'gr_men_contrast',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Men' }
    },
    {
        id: 'gr_s1_taenkte',
        scene: 0,
        icon: ICON_SPEECH,
        chipLabel: 'tænkte',
        matchTokens: ['tænkte', 'tænke'],
        leftTitle: 'Tænker (inde i hovedet)',
        leftDiagramType: 'gr_taenkte_bubble',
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
        rightTitle: 'Forbliver lille',
        rightDiagramType: 'gr_stay_small',
        vrimmelSpot: { x: 50, y: 62, radius: 14, label: 'Vokser hvert år' }
    },
    {
        id: 'gr_s1_skov_solskin',
        scene: 0,
        icon: ICON_SUN,
        chipLabel: 'varm sol og sommer',
        matchTokens: ['solskin', 'sol', 'varme', 'varm', 'sommeren', 'sommer'],
        leftTitle: 'Varm sol & sommer',
        leftImg: 'assets/grantraeet_s1/solskin_skov.jpg',
        rightTitle: 'Kold sne & vinter',
        rightImg: 'assets/grantraeet_s1/hare_sne.jpg',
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
        rightTitle: 'Sommer uden sne',
        rightImg: 'assets/grantraeet_s1/lille_trae.jpg',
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
        vrimmelSpot: { x: 61, y: 44, radius: 11, label: 'Gråspurvene' }
    },
    {
        id: 'gr_s1_varm_stue_pyntet',
        scene: 0,
        icon: ICON_STAR,
        chipLabel: 'pyntet i en varm stue',
        matchTokens: ['stue', 'pyntet', 'pynte', 'dejligste', 'dejlig', 'ting', 'vidunderligt', 'vidunderlig'],
        leftTitle: 'Pyntet i en varm stue',
        leftImg: 'assets/grantraeet_s2/juletrae_stue.jpg',
        rightTitle: 'Ude i den kolde skov',
        rightImg: 'assets/grantraeet_s1/hare_sne.jpg',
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
        rightTitle: 'Står stadig i skoven',
        rightImg: 'assets/grantraeet_s1/lille_trae.jpg',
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
        chipLabel: 'ude / ud ⟷ ind / i',
        matchTokens: ['ude', 'ud', 'ind', 'hen', 'ved', 'i', 'på', 'lige'],
        leftTitle: 'Ude / ud af rammen',
        leftDiagramType: 'gr_dir_out',
        rightTitle: 'Ind / inde i rammen',
        rightDiagramType: 'gr_dir_in',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Sted og retning' }
    },
    {
        id: 'gr_s1_antal_mange',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'mange / fulde ⟷ én / lidt',
        matchTokens: ['mange', 'fulde', 'fuld', 'nogle', 'mere', 'lidt'],
        leftTitle: 'Mange / fuld',
        leftDiagramType: 'gr_many_dots',
        rightTitle: 'Kun én / lidt',
        rightDiagramType: 'gr_one_dot',
        vrimmelSpot: { x: 17, y: 72, radius: 12, label: 'Antal' }
    },
    {
        id: 'gr_s1_tid_gentagelse',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'ofte / hvert år ⟷ én dag',
        matchTokens: ['ofte', 'hvert', 'hver', 'år', 'dag'],
        leftTitle: 'Ofte / hvert år (gentagelse)',
        leftDiagramType: 's2_all_days',
        rightTitle: 'Én enkelt dag',
        rightDiagramType: 's2_one_day',
        vrimmelSpot: { x: 50, y: 50, radius: 14, label: 'Tidens gang' }
    },
    {
        id: 'gr_s1_tale_lytte',
        scene: 0,
        icon: ICON_SPEECH,
        chipLabel: 'sagde / fortalte / spurgte',
        matchTokens: ['sagde', 'sige', 'fortalte', 'fortælle', 'spurgte', 'spørge', 'svarede', 'svare', 'sukkede', 'sukke'],
        leftTitle: 'Taler / siger (talebølger)',
        leftDiagramType: 's3_kan_tale',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Taler' }
    },
    {
        id: 'gr_s1_foelelser',
        scene: 0,
        icon: ICON_SUN,
        chipLabel: 'glæd dig ⟷ vred',
        matchTokens: ['vredt', 'vred', 'glæd', 'glæde', 'spændt'],
        leftTitle: 'Glad / glæder sig',
        leftDiagramType: 's4_glad',
        rightTitle: 'Vred / utilfreds',
        rightDiagramType: 's4_ked',
        vrimmelSpot: { x: 50, y: 62, radius: 12, label: 'Følelser' }
    },
    {
        id: 'gr_s1_tid_verber',
        scene: 0,
        icon: ICON_CLOCK,
        chipLabel: 'handling i datid (←)',
        matchTokens: ['lå', 'ligge', 'var', 'er', 'set', 'se', 'sker', 'ske', 'gjorde', 'gøre', 'ville', 'kunne', 'være'],
        leftTitle: 'Datid (tilbage i fortiden ←)',
        leftDiagramType: 'gr_past_timeline_full',
        vrimmelSpot: { x: 50, y: 50, radius: 12, label: 'Datid' }
    },
    {
        id: 'gr_s1_personer_ref',
        scene: 0,
        icon: ICON_LINK,
        chipLabel: 'peger på person',
        matchTokens: ['de', 'dem', 'sig', 'jeg', 'dig', 'din', 'vi', 'hvad', 'hvor'],
        leftTitle: 'Peger på person / ting',
        leftDiagramType: 's2_give_to',
        rightTitle: 'Alene (uden reference)',
        rightDiagramType: 's7_udenfor',
        vrimmelSpot: { x: 17, y: 68, radius: 12, label: 'Reference' }
    },
    // --- SCENE 2: JULEAFTEN I STUEN (sætning 1–8 finpudset, datidspile ←, fremtidspile →) ---
    {
        id: 'gr_s2_vaagnede',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'vågnede først igen inde i stuen',
        matchTokens: ['vågnede', 'vågne'],
        leftTitle: 'Vågnede først igen inde i stuen (igen + datid ←)',
        leftImg: 'assets/grantraeet_s2/juletrae_stue.jpg',
        vrimmelSpot: { x: 50, y: 48, radius: 15, label: 'Vågnede i stuen' }
    },
    {
        id: 'gr_s2_igen',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'igen (en gang til)',
        matchTokens: ['igen'],
        leftTitle: 'Igen (1 → 2 · gentagelse)',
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
        rightTitle: 'Kold vinterskov',
        rightImg: 'assets/grantraeet_s1/hare_sne.jpg',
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
        chipLabel: 'det / den (peger tilbage)',
        matchTokens: ['det', 'den'],
        leftTitle: 'Påpegende pronomen: et træ ← det · en gave ← den',
        leftDiagramType: 'gr_pronoun_det_den',
        vrimmelSpot: { x: 50, y: 55, radius: 14, label: 'det / den' }
    },
    {
        id: 'gr_s2_balje_sand',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'blev sat i en stor balje med sand',
        matchTokens: ['balje', 'sand'],
        leftTitle: 'Blev sat i en stor balje med sand (datid ←)',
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
        leftTitle: 'Kom ind og begyndte (ind + datid ←)',
        leftImg: 'assets/grantraeet_s2/piger_kurve.jpg',
        vrimmelSpot: { x: 20, y: 58, radius: 14, label: 'Kom ind med kurve' }
    },
    {
        id: 'gr_s2_pynt_detalje',
        scene: 1,
        icon: ICON_STAR,
        chipLabel: 'papirhjerter, røde æbler og nødder',
        matchTokens: ['pynte', 'pyntet', 'grenene', 'gren', 'papirhjerter', 'papirhjerte', 'røde', 'rød', 'æbler', 'æble', 'forgyldte', 'forgyldt', 'nødder', 'nød', 'små', 'gaver'],
        leftTitle: 'Pyntede grene (hjerter, æbler, nødder)',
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
        leftTitle: 'Hængte over hundrede små lys og pynt (datid ←)',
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
        chipLabel: 'skal (fremtid →)',
        matchTokens: ['skal'],
        leftTitle: 'Skal (fremtid →)',
        leftDiagramType: 'gr_skal_future',
        vrimmelSpot: { x: 50, y: 36, radius: 12, label: 'Skal (fremtid)' }
    },
    {
        id: 'gr_s2_det_kvist',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'det (= den brændte kvist)',
        matchTokens: [],
        leftTitle: '»det« henviser til den brændte kvist',
        leftImg: 'assets/grantraeet_s2/roeg_kvist.jpg',
        vrimmelSpot: { x: 35, y: 52, radius: 11, label: 'det = brændt kvist' }
    },
    {
        id: 'gr_s2_julesange_mund',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'julesange (mund + toner)',
        matchTokens: ['julesange', 'julesang'],
        leftTitle: 'Julesange (toner fra munden)',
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
        chipLabel: 'morgen ⟷ i aften (fremtid →)',
        matchTokens: ['aften'],
        leftTitle: 'Morgen ⟷ I aften (fremtid →)',
        leftDiagramType: 'gr_morgen_vs_aften_future',
        vrimmelSpot: { x: 35, y: 24, radius: 13, label: 'I aften' }
    },
    {
        id: 'gr_s2_straale',
        scene: 1,
        icon: ICON_SUN,
        chipLabel: 'stråle',
        matchTokens: ['stråle'],
        leftTitle: 'Stråle (lyser kraftigt ud)',
        leftDiagramType: 'gr_straale',
        vrimmelSpot: { x: 50, y: 36, radius: 14, label: 'Stråle' }
    },
    {
        id: 'gr_s2_de_piger',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'de (1) → de to piger',
        matchTokens: [],
        leftTitle: '»de« (1) henviser til de to piger',
        leftImg: 'assets/grantraeet_s2/piger_kurve.jpg',
        vrimmelSpot: { x: 20, y: 50, radius: 14, label: 'de = de to piger' }
    },
    {
        id: 'gr_s2_de_lys',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'de (2) → de små lys',
        matchTokens: [],
        leftTitle: '»de« (2) henviser til de små lys',
        leftImg: 'assets/grantraeet_s2/stjerne_lys.jpg',
        vrimmelSpot: { x: 50, y: 26, radius: 14, label: 'de = de små lys' }
    },
    {
        id: 'gr_s2_vidunderligt',
        scene: 1,
        icon: ICON_SUN,
        chipLabel: 'vidunderligt (højeste glæde)',
        matchTokens: ['vidunderligt', 'overvældet', 'følelser', 'følelse'],
        leftTitle: 'Vidunderligt! (maksimal glæde)',
        leftDiagramType: 'gr_vidunderligt',
        vrimmelSpot: { x: 50, y: 48, radius: 13, label: 'Vidunderligt!' }
    },
    {
        id: 'gr_s2_ryste',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'rystede (datid)',
        matchTokens: ['rystede', 'ryste'],
        leftTitle: 'Rystede (bevægede sig frem og tilbage · datid ←)',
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
        leftTitle: 'Et lys brændte en kvist (datid ←)',
        leftImg: 'assets/grantraeet_s2/roeg_kvist.jpg',
        vrimmelSpot: { x: 35, y: 52, radius: 11, label: 'Røg fra en kvist' }
    },
    {
        id: 'gr_s2_ondt',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'ondt (smerte · av!)',
        matchTokens: ['ondt', 'ond', 'av'],
        leftTitle: 'Ondt! (smerte / svier)',
        leftDiagramType: 'gr_ondt',
        vrimmelSpot: { x: 35, y: 52, radius: 11, label: 'Gjorde ondt' }
    },
    {
        id: 'gr_s2_pludselig',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'pludselig (lige med ét)',
        matchTokens: ['pludselig'],
        leftTitle: 'Pludselig! (stille → med ét ⚡)',
        leftDiagramType: 'gr_pludselig',
        vrimmelSpot: { x: 85, y: 44, radius: 13, label: 'Pludselig' }
    },
    {
        id: 'gr_s2_doere',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'gik de store døre op',
        matchTokens: ['døre', 'dør', 'gik', 'gå'],
        leftTitle: 'Gik de store døre op (datid ←)',
        leftImg: 'assets/grantraeet_s2/aabne_doere.jpg',
        vrimmelSpot: { x: 85, y: 44, radius: 14, label: 'Gik de store døre op' }
    },
    {
        id: 'gr_s2_boern_dans',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'børnene dansede rundt om juletræet',
        matchTokens: ['flok', 'glade', 'glad', 'børn', 'børnene', 'løb', 'løbe', 'dansede', 'danse', 'tog', 'tage'],
        leftTitle: 'Børnene dansede rundt om juletræet (↻ + datid ←)',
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
        rightTitle: 'Ingen sange (0)',
        rightDiagramType: 's4_ingen_sange',
        vrimmelSpot: { x: 78, y: 68, radius: 15, label: 'Sang' }
    },
    {
        id: 'gr_s2_jublede',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'jublede højt',
        matchTokens: ['jublede', 'juble', 'højt'],
        leftTitle: 'Jublede højt! (meget kraftigere end tale)',
        leftImg: 'assets/grantraeet_s2/barn_jubler.jpg',
        vrimmelSpot: { x: 68, y: 68, radius: 12, label: 'Jublede højt' }
    },
    {
        id: 'gr_s2_stille_lyd',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'stille (ingen lyd ○)',
        matchTokens: ['stille'],
        leftTitle: 'Helt stille — ingen lyd (fremhævet med ring)',
        leftDiagramType: 'gr_stille_lyd_ring',
        vrimmelSpot: { x: 78, y: 68, radius: 13, label: 'Helt stille (lyd)' }
    },
    {
        id: 'gr_s2_stille_no_move',
        scene: 1,
        icon: ICON_TREE,
        chipLabel: 'stille (ingen bevægelse)',
        matchTokens: [],
        leftTitle: 'Stod helt stille (ingen bevægelse)',
        leftDiagramType: 'gr_stille_no_move',
        vrimmelSpot: { x: 50, y: 55, radius: 14, label: 'Stod helt stille' }
    },
    {
        id: 'gr_s2_sagde',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'sagde (talebølger)',
        matchTokens: ['sagde', 'sige'],
        leftTitle: 'Sagde (talebølger)',
        leftDiagramType: 's3_kan_tale',
        rightTitle: 'Helt stille',
        rightDiagramType: 's2_ikke_sagt',
        vrimmelSpot: { x: 20, y: 58, radius: 12, label: 'Pigerne sagde' }
    },
    {
        id: 'gr_s2_taenkte',
        scene: 1,
        icon: ICON_SPEECH,
        chipLabel: 'tænkte',
        matchTokens: ['tænkte', 'tænke'],
        leftTitle: 'Tænker (inde i hovedet)',
        leftDiagramType: 'gr_taenkte_bubble',
        vrimmelSpot: { x: 50, y: 48, radius: 12, label: 'Tænkte stolt' }
    },
    {
        id: 'gr_s2_stolt',
        scene: 1,
        icon: ICON_STAR,
        chipLabel: 'stolt',
        matchTokens: ['stolt'],
        leftTitle: 'Stolt (løfter hovedet)',
        leftDiagramType: 's3_stolt',
        rightTitle: 'Genert / stille',
        rightDiagramType: 's3_genert',
        vrimmelSpot: { x: 50, y: 48, radius: 13, label: 'Tænkte stolt' }
    },
    {
        id: 'gr_s2_i_morgen',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'I morgen (fremtid →)',
        matchTokens: ['morgen'],
        leftTitle: 'I morgen (fremtid →)',
        leftDiagramType: 'gr_i_morgen_future',
        vrimmelSpot: { x: 50, y: 24, radius: 13, label: 'I morgen' }
    },
    {
        id: 'gr_s2_finere',
        scene: 1,
        icon: ICON_STAR,
        chipLabel: 'finere / endnu finere',
        matchTokens: ['finere', 'endnu'],
        leftTitle: 'Fin → finere → endnu finere',
        leftDiagramType: 'gr_finere_comp',
        vrimmelSpot: { x: 50, y: 48, radius: 12, label: 'Endnu finere' }
    },
    {
        id: 'gr_s2_rundt',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'rundt om juletræet',
        matchTokens: ['rundt', 'om'],
        leftTitle: 'Rundt om juletræet (cirkel)',
        leftDiagramType: 'gr_rundt_omkring',
        vrimmelSpot: { x: 50, y: 68, radius: 15, label: 'Dansede rundt om' }
    },
    {
        id: 'gr_s2_ind_inde',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'ind / inde ⟷ ud / ude',
        matchTokens: ['ind', 'inde', 'ned', 'i', 'fra', 'over'],
        leftTitle: 'Ind / inde i stuen',
        leftDiagramType: 'gr_dir_in',
        rightTitle: 'Ud / ude i skoven',
        rightDiagramType: 'gr_dir_out',
        vrimmelSpot: { x: 50, y: 48, radius: 12, label: 'Inde i stuen' }
    },
    {
        id: 'gr_s2_antal_grad',
        scene: 1,
        icon: ICON_LINK,
        chipLabel: 'hundrede / alle / helt',
        matchTokens: ['hundrede', 'alle', 'helt', 'lidt'],
        leftTitle: 'Mange / alle / helt (100 %)',
        leftDiagramType: 'gr_many_dots',
        rightTitle: 'Kun én / lidt',
        rightDiagramType: 'gr_one_dot',
        vrimmelSpot: { x: 50, y: 48, radius: 12, label: 'Mange lys' }
    },
    {
        id: 'gr_s2_tid_datid',
        scene: 1,
        icon: ICON_CLOCK,
        chipLabel: 'datid (←) / tid',
        matchTokens: ['stod', 'blev', 'bliver', 'var', 'gjorde', 'skal', 'øjeblik', 'først', 'før', 'efter', 'måske'],
        leftTitle: 'Datid (tilbage i fortiden ←)',
        leftDiagramType: 'gr_past_timeline_full',
        vrimmelSpot: { x: 50, y: 48, radius: 12, label: 'Tid i scenen' }
    },
    // --- SCENE 3: PÅ LOFTET OG UDE I GÅRDEN (finpudset sætning 1–8 med hybrid-overlays) ---
    {
        id: 'gr_s3_naeste_morgen',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'Næste morgen',
        matchTokens: ['næste', 'morgen'],
        leftTitle: 'Næste morgen (nat ──→ solopgang)',
        leftDiagramType: 'gr_naeste_morgen',
        vrimmelSpot: { x: 25, y: 24, radius: 13, label: 'Næste morgen' }
    },
    {
        id: 'gr_s3_der_sted',
        scene: 2,
        icon: ICON_LINK,
        chipLabel: 'der (henviser til sted)',
        matchTokens: [],
        leftTitle: 'Der (henviser til stedet — loftet)',
        leftDiagramType: 'gr_der_stage',
        vrimmelSpot: { x: 25, y: 42, radius: 13, label: 'Der på loftet' }
    },
    {
        id: 'gr_s3_aldrig_sollys',
        scene: 2,
        icon: ICON_SUN,
        chipLabel: 'aldrig kom sollys',
        matchTokens: ['aldrig', 'sollys'],
        leftTitle: 'Aldrig kom sollys (✕ over sollyset)',
        leftImg: 'assets/grantraeet_s1/solstraaler_zoom.jpg',
        vrimmelSpot: { x: 25, y: 30, radius: 14, label: 'Aldrig sollys' }
    },
    {
        id: 'gr_s3_tjenestefolk_tog',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'tjenestefolkene ind i stuen, tog træet',
        matchTokens: ['tjenestefolkene', 'tjenestefolk', 'stuen', 'tog'],
        leftTitle: 'Tjenestefolkene tog træet ud af stuen (datid ←)',
        leftImg: 'assets/grantraeet_s3/tjenestefolk_slaeber.jpg',
        vrimmelSpot: { x: 25, y: 42, radius: 15, label: 'Tjenestefolkene tog træet' }
    },
    {
        id: 'gr_s3_slaebte_op_loft',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'slæbte det op ad trappen til et mørkt loft',
        matchTokens: ['slæbte', 'slæbe', 'op', 'trappen', 'trappe', 'mørkt', 'mørke', 'mørk', 'loft', 'hjørne'],
        leftTitle: 'Slæbte det op til et mørkt loft (datid ←)',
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
        vrimmelSpot: { x: 25, y: 42, radius: 14, label: 'Tænkte grantræet (?)' }
    },
    {
        id: 'gr_s3_vinter',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'vinter',
        matchTokens: ['vinter'],
        leftTitle: 'Vinter (sne i skoven)',
        leftImg: 'assets/grantraeet_s1/vinterskov_zoom.jpg',
        vrimmelSpot: { x: 25, y: 42, radius: 14, label: 'Vinter' }
    },
    {
        id: 'gr_s3_planter_ude_igen',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'til foråret planter de mig sikkert ude igen',
        matchTokens: ['planter', 'plante', 'sikkert', 'ude', 'igen', 'nok'],
        leftTitle: 'Til foråret planter de mig ude igen (fremtid → + ↻)',
        leftImg: 'assets/grantraeet_s1/solskin_skov.jpg',
        vrimmelSpot: { x: 25, y: 42, radius: 14, label: 'Planter ude igen' }
    },
    {
        id: 'gr_s3_paa_loftet',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'på loftet',
        matchTokens: ['loftet'],
        leftTitle: 'På loftet (træet i mørke)',
        leftImg: 'assets/grantraeet_s3/loft_uden_mus.jpg',
        vrimmelSpot: { x: 25, y: 42, radius: 15, label: 'På loftet' }
    },
    {
        id: 'gr_s3_hvem_er_du',
        scene: 2,
        icon: ICON_SPEECH,
        chipLabel: '»Hvem er du?«',
        matchTokens: ['hvem'],
        leftTitle: '»Hvem er du?« (ukendt figur ?)',
        leftDiagramType: 'gr_hvem_er_du',
        vrimmelSpot: { x: 28, y: 80, radius: 14, label: 'Hvem er du?' }
    },
    {
        id: 'gr_s3_hvor_fra',
        scene: 2,
        icon: ICON_LINK,
        chipLabel: '»Hvor kommer du fra?«',
        matchTokens: [],
        leftTitle: '»Hvor kommer du fra?« (? ──→ her)',
        leftDiagramType: 'gr_hvor_fra',
        vrimmelSpot: { x: 28, y: 80, radius: 14, label: 'Hvor kommer du fra?' }
    },
    {
        id: 'gr_s3_dagene_gik_ensomt',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'Dagene gik, indtil en lille mus kiggede frem',
        matchTokens: ['dagene', 'dag', 'gik', 'ensomt', 'ensom', 'indtil', 'lille', 'mus', 'kiggede', 'kigge', 'frem', 'spurgte'],
        leftTitle: 'Dagene gik, indtil en lille mus kiggede frem (• • • → ?)',
        leftImg: 'assets/grantraeet_s3/mus_loft.jpg',
        vrimmelSpot: { x: 28, y: 80, radius: 15, label: 'Lille mus på loftet' }
    },
    {
        id: 'gr_s3_fortalte_mus',
        scene: 2,
        icon: ICON_SPEECH,
        chipLabel: 'Grantræet fortalte om skoven, solskinnet og juleaften',
        matchTokens: ['fortalte', 'glad', 'grønne', 'grøn', 'skov', 'solskinnet', 'solskin', 'smukke', 'smuk', 'juleaften', 'lys', 'stjerne'],
        leftTitle: 'Grantræet fortalte om skov, solskin og juleaften',
        leftImg: 'assets/grantraeet_s3/mus_loft.jpg',
        vrimmelSpot: { x: 28, y: 80, radius: 15, label: 'Fortalte musene' }
    },
    {
        id: 'gr_s3_set_meget',
        scene: 2,
        icon: ICON_SPEECH,
        chipLabel: 'musene sagde: »Nej, hvor har du set meget!«',
        matchTokens: ['musene', 'sagde', 'set', 'meget'],
        leftTitle: '»Nej, hvor har du set meget!« (👁 → 🌲 ☀ ★ !)',
        leftImg: 'assets/grantraeet_s3/mus_loft.jpg',
        vrimmelSpot: { x: 28, y: 80, radius: 15, label: 'Set meget!' }
    },
    {
        id: 'gr_s3_vaeret_lykkelig',
        scene: 2,
        icon: ICON_SUN,
        chipLabel: '»Hvor har du været lykkelig!«',
        matchTokens: ['været', 'lykkelig'],
        leftTitle: '»Hvor har du været lykkelig!« (☺ + datid ←)',
        leftImg: 'assets/grantraeet_s2/juletrae_stue.jpg',
        vrimmelSpot: { x: 50, y: 48, radius: 15, label: 'Været lykkelig!' }
    },
    {
        id: 'gr_s3_dejlige_tider',
        scene: 2,
        icon: ICON_SUN,
        chipLabel: '»Ja, det var faktisk dejlige tider.«',
        matchTokens: ['tænkte', 'faktisk', 'dejlige', 'dejlig', 'tider', 'tid'],
        leftTitle: '»Ja, det var faktisk dejlige tider.« (træets liv + datid ← ☺)',
        leftDiagramType: 'gr_dejlige_tider_boble',
        vrimmelSpot: { x: 50, y: 50, radius: 15, label: 'Dejlige tider' }
    },
    {
        id: 'gr_s3_foraar_endelig',
        scene: 2,
        icon: ICON_SUN,
        chipLabel: 'Da foråret endelig kom',
        matchTokens: ['foråret', 'forår', 'endelig'],
        leftTitle: 'Da foråret endelig kom (gradvist • · ◉ → ☀)',
        leftImg: 'assets/grantraeet_s3/foraar_natur_zoom.jpg',
        vrimmelSpot: { x: 74, y: 26, radius: 15, label: 'Foråret kom' }
    },
    {
        id: 'gr_s3_trak_ned_gaard',
        scene: 2,
        icon: ICON_SUN,
        chipLabel: 'trak det gamle grantræ ned',
        matchTokens: ['kom', 'åbnede', 'åbne', 'loftsdøren', 'loftsdør', 'mænd', 'trak', 'trække', 'ned'],
        leftTitle: 'Trak det gamle grantræ ned ad trapperne (↘ + datid ←)',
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
        leftTitle: '»Nu begynder livet igen!« jublede træet (vækst + jubel!)',
        leftImg: 'assets/grantraeet_s2/barn_jubler.jpg',
        vrimmelSpot: { x: 75, y: 65, radius: 15, label: 'Livet begynder igen!' }
    },
    {
        id: 'gr_s3_saa_paa_sig_selv',
        scene: 2,
        icon: ICON_LINK,
        chipLabel: 'da det så på sig selv',
        matchTokens: ['selv', 'sig'],
        leftTitle: 'Da det så på sig selv (blik tilbage på sig selv ↺ · datid ←)',
        leftDiagramType: 'gr_saa_paa_sig_selv',
        vrimmelSpot: { x: 75, y: 65, radius: 14, label: 'Så på sig selv' }
    },
    {
        id: 'gr_s3_gule_visne_grene',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'alle grene var blevet gule og visne',
        matchTokens: ['så', 'grene', 'gren', 'blevet', 'gule', 'gul', 'visne', 'vissen', 'gamle', 'gammel', 'grimme', 'grim'],
        leftTitle: 'Var blevet gule og visne (grøn ──→ gul/vissen)',
        leftImg: 'assets/grantraeet_s3/lys_gaard.jpg',
        vrimmelSpot: { x: 75, y: 65, radius: 15, label: 'Gule og visne grene' }
    },
    {
        id: 'gr_s3_drenge_danset_jul',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'små drenge, der havde danset rundt om træet til jul',
        matchTokens: ['små', 'drenge', 'dreng', 'danset', 'rundt', 'jul'],
        leftTitle: 'Drenge, der havde danset rundt om træet til jul (↻ + datid ←)',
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
        leftTitle: '»Havde jeg bare glædet mig, mens jeg kunne.« (☺ + datid ←)',
        leftDiagramType: 'gr_trae_smiley_datid',
        vrimmelSpot: { x: 75, y: 65, radius: 15, label: 'Havde jeg bare glædet mig' }
    },
    {
        id: 'gr_s3_sukkede_stille',
        scene: 2,
        icon: ICON_SPEECH,
        chipLabel: 'Da sukkede grantræet stille',
        matchTokens: ['sukkede', 'stille', 'forårssolen'],
        leftTitle: 'Da sukkede grantræet stille (⤵ + datid ←)',
        leftImg: 'assets/grantraeet_s3/lys_gaard.jpg',
        vrimmelSpot: { x: 75, y: 65, radius: 15, label: 'Sukkede stille' }
    },
    {
        id: 'gr_s3_forbi_suk',
        scene: 2,
        icon: ICON_CLOCK,
        chipLabel: 'Forbi, forbi!',
        matchTokens: ['forbi'],
        leftTitle: 'Forbi, forbi! (tidslinje stopper |)',
        leftImg: 'assets/grantraeet_s3/lys_gaard.jpg',
        vrimmelSpot: { x: 75, y: 65, radius: 15, label: 'Forbi, forbi!' }
    },
    {
        id: 'gr_s3_karl_oekse',
        scene: 2,
        icon: ICON_TREE,
        chipLabel: 'huggede træet i små stykker',
        matchTokens: ['karlen', 'karl', 'huggede', 'hugge', 'stykker', 'stykke', 'træet', 'grantræet'],
        leftTitle: 'Karlen huggede træet i små stykker (datid ←)',
        leftImg: 'assets/grantraeet_s3/karl_oekse.jpg',
        vrimmelSpot: { x: 89, y: 48, radius: 13, label: 'Karlen med øksen' }
    },
    {
        id: 'gr_s3_men',
        scene: 2,
        icon: ICON_LINK,
        chipLabel: 'men (modsætning)',
        matchTokens: ['men'],
        leftTitle: 'Men (skifter retning / modsætning ⇄)',
        leftDiagramType: 'gr_men_contrast',
        vrimmelSpot: { x: 76, y: 60, radius: 13, label: 'Men (modsætning)' }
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
        // Sætning 4 (lineIndex 3): fjern boks til "træet"
        if (lineIndex === 3 && rawText === 'træet') return null;
        if (lineIndex === 3 && (rawText === 'kom' || rawText === 'der' || rawText === 'børn' || rawText === 'ind' || rawText === 'kurve' || rawText === 'fulde' || rawText === 'bær')) {
            return byId('gr_s1_kom_boern_kurve');
        }
        // Sætning 5 (lineIndex 4): stort ligesom de gamle træer (gradvis vækst)
        if (lineIndex === 4 && (rawText === 'stort' || rawText === 'ligesom' || rawText === 'gamle' || rawText === 'træer')) {
            return byId('gr_s1_ligesom_gamle_traeer');
        }
        // Sætning 6 (lineIndex 5): vinterskov, fjern "kom", lille træ om vinteren, hare over
        if (lineIndex === 5 && rawText === 'kom') return null;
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
        // Sætning 9 (lineIndex 8): bliver fældet, ind i en varm stue, Grantræet (hare+gråspurve), Hvad sker der så?, ikke (negation), vidunderligt
        if (lineIndex === 8) {
            if (rawText === 'bliver' || rawText === 'fældet') return byId('gr_s1_bliver_faeldet');
            if (rawText === 'ind' || rawText === 'i' || rawText === 'varm' || rawText === 'stue') return byId('gr_s1_ind_varm_stue');
            if (rawText === 'grantræet') return byId('gr_s1_graaspurve_trae');
            if (rawText === 'hvad' || rawText === 'sker' || rawText === 'der' || rawText === 'så') return byId('gr_s1_hvad_sker_der_saa');
            if (rawText === 'ikke') return byId('gr_s1_ikke_negation');
            if (rawText === 'vidunderligt') return byId('gr_s1_vidunderligt');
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
        // Sætning 8 (lineIndex 7): "Grantræet" uden vs-billede, "stille" = ikke-bevægelse, "morgen" = fremtid
        if (lineIndex === 7) {
            if (rawText === 'grantræet') return byId('gr_s2_grantraeet_rent');
            if (rawText === 'stille') return byId('gr_s2_stille_no_move');
            if (rawText === 'morgen') return byId('gr_s2_i_morgen');
        }
    }

    // Kontekstspecifikke regler for Grantræet Del 3 (sectionIndex === 2)
    if (sectionIndex === 2) {
        // Sætning 1 (lineIndex 0): næste morgen, tjenestefolkene tog træet, der kun i opgave (null i tekst), aldrig kom sollys
        if (lineIndex === 0) {
            if (rawText === 'næste' || rawText === 'morgen') return byId('gr_s3_naeste_morgen');
            if (tokenIndex >= 6 && tokenIndex <= 16) return byId('gr_s3_tjenestefolk_tog');
            if (rawText === 'der') return null;
            if (tokenIndex >= 42 && (rawText === 'aldrig' || rawText === 'kom' || rawText === 'sollys')) {
                return byId('gr_s3_aldrig_sollys');
            }
        }
        // Sætning 2 (lineIndex 1): "Hvad betyder det her? tænkte grantræet" + vinter-billede
        if (lineIndex === 1) {
            if (tokenIndex <= 11) return byId('gr_s3_hvad_betyder');
            if (rawText === 'vinter') return byId('gr_s3_vinter');
            if (tokenIndex >= 29) return byId('gr_s3_vinter');
        }
        // Sætning 3 (lineIndex 2): "på loftet" (uden mus), "Hvem er du?", "hvor kommer du fra?"
        if (lineIndex === 2) {
            if (rawText === 'på' || rawText === 'loftet') return byId('gr_s3_paa_loftet');
            if (tokenIndex >= 32 && tokenIndex <= 36) return byId('gr_s3_hvem_er_du');
            if (tokenIndex >= 40 && tokenIndex <= 46) return byId('gr_s3_hvor_fra');
        }
        // Sætning 4 (lineIndex 3): hele "Grantræet fortalte..." + 3 overraskelses-chunks
        if (lineIndex === 3) {
            if (tokenIndex <= 34) return byId('gr_s3_fortalte_mus');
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
