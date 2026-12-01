import { renderOrdstillingAltIntroView } from './views/OrdstillingAltIntroView.js';
import { renderIdiomMadErMedicin, renderIdiomHjerterumHusrum, renderIdiomUglerIMosen, renderIdiomArmeneNed } from './views/TestPDFViews.js';
import './style.css';
import { baseUrl } from './utils/config.js';
export { baseUrl };
import { initGlobalLanguageSwitcher } from './components/GlobalLanguageSwitcher.js';
import { initDesignSystemToggle } from './components/DesignSystemToggle.js';
import { initSpotlightSearch } from './components/SpotlightSearch.js';
import { renderLanguageView } from './views/LanguageView.js';
import { renderMainView } from './views/MainView.js';
import { renderNotesView } from './views/NotesView.js';
import { renderDagensOpgaveView } from './views/DagensOpgaveView.js';
import { renderWordLearningView } from './views/WordLearningView.js';
import { renderTop100SubstantiverMenuView } from './views/Top100SubstantiverMenuView.js';
import { renderTop100VerberMenuView } from './views/Top100VerberMenuView.js';
import { renderTop100AdjektiverMenuView } from './views/Top100AdjektiverMenuView.js';
import { renderTop100AdverbierMenuView } from './views/Top100AdverbierMenuView.js';
import { renderAdverbierStedView } from './views/AdverbierStedView.js';
import { renderAdverbierTidView } from './views/AdverbierTidView.js';
import { renderAdverbierMaadeView } from './views/AdverbierMaadeView.js';
import { renderAdverbierGradView } from './views/AdverbierGradView.js';
import { renderAdverbierSmaaordView } from './views/AdverbierSmaaordView.js';
import { renderAdverbierHoldningView } from './views/AdverbierHoldningView.js';
import { renderAdverbierKonnektionView } from './views/AdverbierKonnektionView.js';
import { renderTopKonjunktionerMenuView } from './views/TopKonjunktionerMenuView.js';
import { renderKonjunktionerView } from './views/KonjunktionerView.js';
import { renderKonjunktionerAtView } from './views/KonjunktionerAtView.js';
import { renderKonjunktionerDaNaarView } from './views/KonjunktionerDaNaarView.js';
import { renderKonjunktionerSelvomAlligevelView } from './views/KonjunktionerSelvomAlligevelView.js';
import { renderKonjunktionerFordiDerforView } from './views/KonjunktionerFordiDerforView.js';
import { renderKonjunktionerSaaDuelView } from './views/KonjunktionerSaaDuelView.js';
import { renderKonjunktionerTekstflowView } from './views/KonjunktionerTekstflowView.js';
import { renderAdjektiverFysikView } from './views/AdjektiverFysikView.js';
import { renderAdjektiverTidView } from './views/AdjektiverTidView.js';
import { renderAdjektiverKvalitetView } from './views/AdjektiverKvalitetView.js';
import { renderAdjektiverFolelserView } from './views/AdjektiverFolelserView.js';
import { renderAdjektiverTilstandeView } from './views/AdjektiverTilstandeView.js';
import { renderVerberByrumView } from './views/VerberByrumView.js';
import { renderVerberHjemView } from './views/VerberHjemView.js';
import { renderVerberStationView } from './views/VerberStationView.js';
import { renderVerberKlasseView } from './views/VerberKlasseView.js';
import { renderVerberParkView } from './views/VerberParkView.js';
import { renderByrummetView } from './views/ByrummetView.js';
import { renderKoekkenHjemmetView } from './views/KoekkenHjemmetView.js';
import { renderKlasseKontorView } from './views/KlasseKontorView.js';
import { renderNaturFritidView } from './views/NaturFritidView.js';
import { renderStationIndkoebView } from './views/StationIndkoebView.js';
import {
  renderMitHverdagslivMenuView,
  renderMitHverdagslivArbejdeView,
  renderMitHverdagslivFritidView,
  renderMitHverdagslivAarstiderView,
  renderArbejdeBilvaerkstedView,
  renderArbejdeKoekkenView,
  renderMinBoligView,
  renderMinSprogskoleView
} from './views/MitHverdagslivMenuView.js';
import { renderSamtaleTraeningView } from './views/SamtaleTraeningView.js';
import { renderSamtalehjaelpView } from './views/SamtalehjaelpView.js';
import { renderSamtaleBoligMenuView } from './views/SamtaleBoligMenuView.js';
import { renderSamtaleArbejdeMenuView } from './views/SamtaleArbejdeMenuView.js';
import { renderSamtaleSprogskoleMenuView } from './views/SamtaleSprogskoleMenuView.js';
import { renderAiConversationSprogskoleView } from './views/AiConversationSprogskoleView.js';
import { renderHverdagssamtaleView } from './views/HverdagssamtaleView.js';
import { renderAiConversationView } from './views/AiConversationView.js';
import { renderAiConversationArbejdeView } from './views/AiConversationArbejdeView.js';
import { renderSkrivehjaelpView } from './views/SkrivehjaelpView.js';
import { renderDu1Modul3View } from './views/Du1Modul3View.js';
import { renderDu1MinHverdagView } from './views/Du1MinHverdagView.js';
import { renderTransportSprogskoleView } from './views/TransportSprogskoleView.js';
import { renderMadlavningView } from './views/MadlavningView.js';
import { renderRengoeringView } from './views/RengoeringView.js';
import { renderDu2Mod1View } from './views/Du2Mod1View.js';
import { renderSmaaHistorierView } from './views/SmaaHistorierView.js';
import { renderDu2Mod5View } from './views/Du2Mod5View.js';
import { renderEmailLaanView } from './views/EmailLaanView.js';
import { renderOpdragelseView } from './views/OpdragelseView.js';
import { renderKlageView } from './views/KlageView.js';
import { renderTraenTidsudtrykView } from './views/TraenTidsudtrykView.js';
import { renderLavSporgsmalView } from './views/LavSporgsmalView.js';
import { renderOrdstillingView } from './views/OrdstillingView.js';
import { renderOrdstillingIntroView } from './views/OrdstillingIntroView.js';
import { renderOrdstillingSaetningsdeleView } from './views/OrdstillingSaetningsdeleView.js';

import { renderGrammatikView } from './views/GrammatikView.js';
import { renderUdtaleView } from './views/UdtaleView.js';
import { renderUdtaleMenuView } from './views/UdtaleMenuView.js';
import { renderLegMedUdtaleView } from './views/LegMedUdtaleView.js';
import { renderInteractiveStoryView } from './views/InteractiveStoryView.js';
import { renderJobSamtaleStoryView } from './views/JobSamtaleStoryView.js';
import { renderJobWorkshopStoryView } from './views/JobWorkshopStoryView.js';
import { renderLaegeSamtaleStoryView } from './views/LaegeSamtaleStoryView.js';
import { renderLaegeWorkshopStoryView } from './views/LaegeWorkshopStoryView.js';
import { renderChefSamtaleStoryView } from './views/ChefSamtaleStoryView.js';
import { renderChefWorkshopStoryView } from './views/ChefWorkshopStoryView.js';
import { renderPraesenterWorkshopStoryView } from './views/PraesenterWorkshopStoryView.js';
import { renderDialogerUdtaleMenuView } from './views/DialogerUdtaleMenuView.js';
import { renderDialogerSygdomJobView } from './views/DialogerSygdomJobView.js';
import { renderBranchingStoryView } from './views/BranchingStoryView.js';
import { renderHistorierMenuView } from './views/HistorierMenuView.js';
import { renderSangeMenuView } from './views/SangeMenuView.js';
import { renderSangEnebaerbuskView } from './views/SangEnebaerbuskView.js';
import { renderSangGodmorgenLilleLandView } from './views/SangGodmorgenLilleLandView.js';
import { renderSangJuletraeetPyntView } from './views/SangJuletraeetPyntView.js';
import { renderHistorierSygdomJobView } from './views/HistorierSygdomJobView.js';
import { renderHCAndersenView } from './views/HCAndersenView.js';
import { installGlobalVrimmelStandard } from './utils/vrimmelPegefeltStandard.js';
import { installGlobalWordDeepLinks, applyWordDeepLinkFocus, extractTargetWordFromExtra } from './utils/wordDeepLink.js';
import { renderSporgsmalInteractiveView } from './views/SporgsmalInteractiveView.js';
import { renderPronomenView } from './views/PronomenView.js';
import { renderPronomenFladeView } from './views/PronomenFladeView.js';
import { renderGroundingView } from './views/GroundingView.js';
import { VerbumLearningView } from './views/VerbumLearningView.js';
import { renderBestemthedView } from './views/BestemthedView.js';
import { renderArtiklerView } from './views/ArtiklerView.js';
import { renderModalForceView } from './views/ModalForceView.js';
import { renderAdjectiveBridgeView } from './views/AdjectiveBridgeView.js';
import { renderAdverbBridgeView } from './views/AdverbBridgeView.js';
import { renderConjunctionBridgeView } from './views/ConjunctionBridgeView.js';
import { renderAdjectiveComparisonView } from './views/AdjectiveComparisonView.js';
import { renderVerbumMenuView } from './views/VerbumMenuView.js';
import { renderTrorSynesMenerView } from './views/TrorSynesMenerView.js';
import { renderPunktetOgBroenView } from './views/PunktetOgBroenView.js';
import { renderVerberGrammatikHubView } from './views/VerberGrammatikHubView.js';
import { renderVerberTider4View } from './views/VerberTider4View.js';
import { renderVerberHarErView } from './views/VerberHarErView.js';
import { renderVerberKraftHvileView } from './views/VerberKraftHvileView.js';
import { renderVerberLiggerLaeserView } from './views/VerberLiggerLaeserView.js';
import { renderGrammatikSansningView } from './views/GrammatikSansningView.js';
import { renderSansningFlade1SubstansView } from './views/SansningFlade1SubstansView.js';
import { renderSansningStofEnhedView } from './views/SansningStofEnhedView.js';
import { renderSansningBestemthedView } from './views/SansningBestemthedView.js';
import { renderSansningAdjektivBestemthedView } from './views/SansningAdjektivBestemthedView.js';
import { renderSansningAktivitetTilTingView } from './views/SansningAktivitetTilTingView.js';
import { renderSansningFlade1DynamikView } from './views/SansningFlade1DynamikView.js';
import { renderSansningFlade2RumTidView } from './views/SansningFlade2RumTidView.js';
import { renderSansningIPaaView } from './views/SansningIPaaView.js';
import { renderSansningDenneDenView } from './views/SansningDenneDenView.js';
import { renderSansningSinHansView } from './views/SansningSinHansView.js';
import { renderSansningSocialDeiksisView } from './views/SansningSocialDeiksisView.js';
import { renderSansningHypoteseDatidView } from './views/SansningHypoteseDatidView.js';
import { renderSansningVaereBliveView } from './views/SansningVaereBliveView.js';
import { renderSansningFormMasseView } from './views/SansningFormMasseView.js';
import { renderSansningAspektMaadeView } from './views/SansningAspektMaadeView.js';
import { renderSansningVerberTiderView } from './views/SansningVerberTiderView.js';
import { renderSansningHarErView } from './views/SansningHarErView.js';
import { renderSansningKraftHvileView } from './views/SansningKraftHvileView.js';
import { renderSansningRummetTaersklenView } from './views/SansningRummetTaersklenView.js';
import { renderSansningSindetView } from './views/SansningSindetView.js';
import { renderSansningFlade3ModalitetView } from './views/SansningFlade3ModalitetView.js';
import { renderSansningFundamentView } from './views/SansningFundamentView.js';
import { renderSansningEvidensView } from './views/SansningEvidensView.js';
import { renderSansningModalverberView } from './views/SansningModalverberView.js';
import { renderSansningFlade4FlowView } from './views/SansningFlade4FlowView.js';
import { renderSansningFremdriftView } from './views/SansningFremdriftView.js';
import { renderSansningModstandView } from './views/SansningModstandView.js';
import { renderSansningSkillevejeView } from './views/SansningSkillevejeView.js';
import { renderSansningInversionView } from './views/SansningInversionView.js';
import { renderMitSprogSammenlignetView } from './views/MitSprogSammenlignetView.js';
import { renderVanskeligeLydeKinesiskView } from './views/VanskeligeLydeKinesiskView.js';
import { renderVanskeligeLydeArabiskView } from './views/VanskeligeLydeArabiskView.js';
import { renderVanskeligeLydeUkrainskView } from './views/VanskeligeLydeUkrainskView.js';
import { renderVanskeligeLydeVietnamesiskView } from './views/VanskeligeLydeVietnamesiskView.js';
import { renderVanskeligeLydeUrduView } from './views/VanskeligeLydeUrduView.js';
import { renderVanskeligeLydeFarsiView } from './views/VanskeligeLydeFarsiView.js';
import { renderVanskeligeLydePortugisiskView } from './views/VanskeligeLydePortugisiskView.js';
import { renderVanskeligeLydeSpanskView } from './views/VanskeligeLydeSpanskView.js';
import { renderVanskeligeLydeEngelskView } from './views/VanskeligeLydeEngelskView.js';
import { renderSamtaleSmaaordView } from './views/SamtaleSmaaordView.js';
import { renderSamtaleSmaalydeView } from './views/SamtaleSmaalydeView.js';
import { renderSamtaleHoeflighedView } from './views/SamtaleHoeflighedView.js';
import { initAdverbChoiceExerciseView } from './views/AdverbChoiceExerciseView.js';
import { initAdverbDialogExerciseView } from './views/AdverbDialogExerciseView.js';
import { initConjunctionChoiceExerciseView } from './views/ConjunctionChoiceExerciseView.js';
import { renderDanskKulturView } from './views/DanskKulturView.js';
import { renderTalemaaderView } from './views/TalemaaderView.js';
import { renderTraenSporgsmalMenuView } from './views/TraenSporgsmalMenuView.js';
import { renderTraenSporgsmalTrackView } from './views/TraenSporgsmalTrackView.js';
import { renderHvBetydningView } from './views/HvBetydningView.js';
import { renderSporgsmalOrdstillingView } from './views/SporgsmalOrdstillingView.js';
import { renderLaesetraeningView } from './views/LaesetraeningView.js';
import { renderLegMedVokalerView } from './views/LegMedVokalerView.js';
import { renderDetDanskeStoedView } from './views/DetDanskeStoedView.js';
import { appState, getLang, getTranslation, setLanguage, translations } from './utils/i18n.js';

// Router
export function navigate(viewTarget, extraData = {}, skipHashUpdate = false) {
  const appDiv = document.querySelector('#app');
  appDiv.innerHTML = ''; // Clear current view

  const lang = appState.lang || getLang();

  if (!skipHashUpdate) {
    let hash = `#/${lang}/${viewTarget}`;
    // handle nested paths from extraData.subPath if present
    if (extraData.subPath) {
      hash += `/${extraData.subPath}`;
    }
    // handle other params
    const otherParams = { ...extraData };
    delete otherParams.subPath;
    if (extraData.subPath && String(extraData.subPath).startsWith('ord/')) {
      delete otherParams.targetWord;
      delete otherParams.focusWord;
      delete otherParams.targetVerb;
    }
    if (Object.keys(otherParams).length > 0) {
      const params = new URLSearchParams(otherParams);
      hash += '?' + params.toString();
    }
    history.pushState(null, '', hash);
  }

  // Hvis subPath er et målord (fx "ord/aldrig"), fjern det fra subPath før viewet renderes,
  // så views der bruger subPath som fane-navn (fx AdverbierTidView) altid åbner på Fane 1!
  const deepLinkWord = extractTargetWordFromExtra(extraData);
  if (deepLinkWord && extraData.subPath && (String(extraData.subPath).startsWith('ord/') || !String(extraData.subPath).startsWith('tab_'))) {
    extraData = { ...extraData, focusWord: deepLinkWord };
    delete extraData.subPath;
  }

  // Define components that need extraData or segments
  if (viewTarget === 'language') {
    appState.currentView = 'language';
    renderLanguageView(appDiv, navigate);
  } else if (viewTarget === 'main') {
    appState.currentView = 'main';
    renderMainView(appDiv, navigate);
  } else if (viewTarget === 'notes') {
    appState.currentView = 'notes';
    renderNotesView(appDiv, navigate);
  } else if (viewTarget === 'dagens_opgave') {
    appState.currentView = 'dagens_opgave';
    renderDagensOpgaveView(appDiv, navigate);
  } else if (viewTarget === 'word_learning') {
    appState.currentView = 'word_learning';
    renderWordLearningView(appDiv, navigate);
  } else if (viewTarget === 'top100_substantiver') {
    appState.currentView = 'top100_substantiver';
    renderTop100SubstantiverMenuView(appDiv, navigate);
  } else if (viewTarget === 'top100_verber') {
    appState.currentView = 'top100_verber';
    renderTop100VerberMenuView(appDiv, navigate);
  } else if (viewTarget === 'top100_adjektiver') {
    appState.currentView = 'top100_adjektiver';
    renderTop100AdjektiverMenuView(appDiv, navigate);
  } else if (viewTarget === 'top100_adverbier') {
    appState.currentView = 'top100_adverbier';
    renderTop100AdverbierMenuView(appDiv, navigate);
  } else if (viewTarget === 'adverbier_sted') {
    appState.currentView = 'adverbier_sted';
    renderAdverbierStedView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adverbier_tid') {
    appState.currentView = 'adverbier_tid';
    renderAdverbierTidView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adverbier_maade') {
    appState.currentView = 'adverbier_maade';
    renderAdverbierMaadeView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adverbier_grad') {
    appState.currentView = 'adverbier_grad';
    renderAdverbierGradView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adverbier_smaaord') {
    appState.currentView = 'adverbier_smaaord';
    renderAdverbierSmaaordView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adverbier_holdning') {
    appState.currentView = 'adverbier_holdning';
    renderAdverbierHoldningView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adverbier_konnektion') {
    appState.currentView = 'adverbier_konnektion';
    renderAdverbierKonnektionView(appDiv, navigate, extraData);
  } else if (viewTarget === 'top_konjunktioner') {
    appState.currentView = 'top_konjunktioner';
    renderTopKonjunktionerMenuView(appDiv, navigate, extraData);
  } else if (viewTarget === 'konjunktioner_all' || viewTarget === 'konjunktioner_helsaetning') {
    appState.currentView = viewTarget;
    renderKonjunktionerView(appDiv, navigate, { ...extraData, routeName: viewTarget, felt: extraData.felt || (extraData.filter === 'ledsaetning_logik' ? 2 : extraData.filter === 'ledsaetning_tid' ? 3 : 1), filter: extraData.filter || 'helsaetning' });
  } else if (viewTarget === 'konjunktioner_logik') {
    appState.currentView = 'konjunktioner_logik';
    renderKonjunktionerView(appDiv, navigate, { ...extraData, routeName: 'konjunktioner_logik', felt: 2, filter: 'ledsaetning_logik' });
  } else if (viewTarget === 'konjunktioner_tid') {
    appState.currentView = 'konjunktioner_tid';
    renderKonjunktionerView(appDiv, navigate, { ...extraData, routeName: 'konjunktioner_tid', felt: 3, filter: 'ledsaetning_tid' });
  } else if (viewTarget === 'konjunktioner_at') {
    appState.currentView = 'konjunktioner_at';
    renderKonjunktionerAtView(appDiv, navigate, extraData);
  } else if (viewTarget === 'konjunktioner_da_naar') {
    appState.currentView = 'konjunktioner_da_naar';
    renderKonjunktionerDaNaarView(appDiv, navigate, extraData);
  } else if (viewTarget === 'konjunktioner_selvom_alligevel') {
    appState.currentView = 'konjunktioner_selvom_alligevel';
    renderKonjunktionerSelvomAlligevelView(appDiv, navigate, extraData);
  } else if (viewTarget === 'konjunktioner_fordi_derfor') {
    appState.currentView = 'konjunktioner_fordi_derfor';
    renderKonjunktionerFordiDerforView(appDiv, navigate, extraData);
  } else if (viewTarget === 'konjunktioner_saa_duel') {
    appState.currentView = 'konjunktioner_saa_duel';
    renderKonjunktionerSaaDuelView(appDiv, navigate, extraData);
  } else if (viewTarget === 'konjunktioner_tekstflow') {
    appState.currentView = 'konjunktioner_tekstflow';
    renderKonjunktionerTekstflowView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adjektiver_fysik') {
    appState.currentView = 'adjektiver_fysik';
    renderAdjektiverFysikView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adjektiver_tid') {
    appState.currentView = 'adjektiver_tid';
    renderAdjektiverTidView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adjektiver_kvalitet') {
    appState.currentView = 'adjektiver_kvalitet';
    renderAdjektiverKvalitetView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adjektiver_folelser') {
    appState.currentView = 'adjektiver_folelser';
    renderAdjektiverFolelserView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adjektiver_tilstande') {
    appState.currentView = 'adjektiver_tilstande';
    renderAdjektiverTilstandeView(appDiv, navigate, extraData);
  } else if (viewTarget === 'verber_byrum') {
    appState.currentView = 'verber_byrum';
    renderVerberByrumView(appDiv, navigate, extraData);
  } else if (viewTarget === 'verber_hjem') {
    appState.currentView = 'verber_hjem';
    renderVerberHjemView(appDiv, navigate, extraData);
  } else if (viewTarget === 'verber_klasse') {
    appState.currentView = 'verber_klasse';
    renderVerberKlasseView(appDiv, navigate, extraData);
  } else if (viewTarget === 'verber_park') {
    appState.currentView = 'verber_park';
    renderVerberParkView(appDiv, navigate, extraData);
  } else if (viewTarget === 'verber_station') {
    appState.currentView = 'verber_station';
    renderVerberStationView(appDiv, navigate, extraData);
  } else if (viewTarget === 'byrummet_vrimmel') {
    appState.currentView = 'byrummet_vrimmel';
    renderByrummetView(appDiv, navigate, extraData);
  } else if (viewTarget === 'koekken_hjemmet') {
    appState.currentView = 'koekken_hjemmet';
    renderKoekkenHjemmetView(appDiv, navigate, extraData);
  } else if (viewTarget === 'klasse_kontor') {
    appState.currentView = 'klasse_kontor';
    renderKlasseKontorView(appDiv, navigate, extraData);
  } else if (viewTarget === 'natur_fritid') {
    appState.currentView = 'natur_fritid';
    renderNaturFritidView(appDiv, navigate, extraData);
  } else if (viewTarget === 'station_indkoeb') {
    appState.currentView = 'station_indkoeb';
    renderStationIndkoebView(appDiv, navigate, extraData);
  } else if (viewTarget === 'mit_hverdagsliv') {
    appState.currentView = 'mit_hverdagsliv';
    renderMitHverdagslivMenuView(appDiv, navigate, extraData);
  } else if (viewTarget === 'mit_hverdagsliv_arbejde') {
    appState.currentView = 'mit_hverdagsliv_arbejde';
    renderMitHverdagslivArbejdeView(appDiv, navigate, extraData);
  } else if (viewTarget === 'mit_hverdagsliv_arbejde_bilvaerksted') {
    appState.currentView = 'mit_hverdagsliv_arbejde_bilvaerksted';
    renderArbejdeBilvaerkstedView(appDiv, navigate, extraData);
  } else if (viewTarget === 'mit_hverdagsliv_arbejde_koekken') {
    appState.currentView = 'mit_hverdagsliv_arbejde_koekken';
    renderArbejdeKoekkenView(appDiv, navigate, extraData);
  } else if (viewTarget === 'mit_hverdagsliv_fritid') {
    appState.currentView = 'mit_hverdagsliv_fritid';
    renderMitHverdagslivFritidView(appDiv, navigate, extraData);
  } else if (viewTarget === 'mit_hverdagsliv_aarstider') {
    appState.currentView = 'mit_hverdagsliv_aarstider';
    renderMitHverdagslivAarstiderView(appDiv, navigate, extraData);
  } else if (viewTarget === 'mit_hverdagsliv_bolig' || viewTarget === 'min_bolig') {
    appState.currentView = 'mit_hverdagsliv_bolig';
    renderMinBoligView(appDiv, navigate, extraData);
  } else if (viewTarget === 'mit_hverdagsliv_sprogskole' || viewTarget === 'min_sprogskole') {
    appState.currentView = 'mit_hverdagsliv_sprogskole';
    renderMinSprogskoleView(appDiv, navigate, extraData);
  } else if (viewTarget === 'dansk_kultur') {
    appState.currentView = 'dansk_kultur';
    renderDanskKulturView(appDiv, navigate);
  } else if (viewTarget === 'talemaader') {
    appState.currentView = 'talemaader';
    renderTalemaaderView(appDiv, navigate, extraData);
  } else if (viewTarget === 'samtale_traening') {
    appState.currentView = 'samtale_traening';
    renderSamtaleTraeningView(appDiv, navigate);
  } else if (viewTarget === 'samtale_hjaelp') {
    appState.currentView = 'samtale_hjaelp';
    renderSamtalehjaelpView(appDiv, navigate);
  } else if (viewTarget === 'samtale_smaalyde') {
    appState.currentView = 'samtale_smaalyde';
    renderSamtaleSmaalydeView(appDiv, navigate, extraData);
  } else if (viewTarget === 'samtale_smaaord') {
    appState.currentView = 'samtale_smaaord';
    renderSamtaleSmaaordView(appDiv, navigate, extraData);
  } else if (viewTarget === 'samtale_hoeflighed') {
    appState.currentView = 'samtale_hoeflighed';
    renderSamtaleHoeflighedView(appDiv, navigate, extraData);
  } else if (viewTarget === 'samtale_hverdag') {
    appState.currentView = 'samtale_hverdag';
    renderHverdagssamtaleView(appDiv, navigate, extraData);
  } else if (viewTarget === 'samtale_bolig_menu') {
    appState.currentView = 'samtale_bolig_menu';
    renderSamtaleBoligMenuView(appDiv, navigate);
  } else if (viewTarget === 'samtale_ai') {
    appState.currentView = 'samtale_ai';
    renderAiConversationView(appDiv, navigate, extraData);
  } else if (viewTarget === 'samtale_arbejde_menu') {
    appState.currentView = 'samtale_arbejde_menu';
    renderSamtaleArbejdeMenuView(appDiv, navigate);
  } else if (viewTarget === 'samtale_sprogskole_menu') {
    appState.currentView = 'samtale_sprogskole_menu';
    renderSamtaleSprogskoleMenuView(appDiv, navigate);
  } else if (viewTarget === 'samtale_ai_sprogskole') {
    appState.currentView = 'samtale_ai_sprogskole';
    renderAiConversationSprogskoleView(appDiv, navigate, extraData);
  } else if (viewTarget === 'samtale_ai_arbejde') {
    appState.currentView = 'samtale_ai_arbejde';
    renderAiConversationArbejdeView(appDiv, navigate, extraData);
  } else if (viewTarget === 'skrive_hjaelp') {
    appState.currentView = 'skrive_hjaelp';
    renderSkrivehjaelpView(appDiv, navigate);
  } else if (viewTarget === 'du1_modul3') {
    appState.currentView = 'du1_modul3';
    renderDu1Modul3View(appDiv, navigate);
  } else if (viewTarget === 'du2_modul1') {
    appState.currentView = 'du2_modul1';
    renderDu2Mod1View(appDiv, navigate);
  } else if (viewTarget === 'smaa_historier') {
    appState.currentView = 'smaa_historier';
    renderSmaaHistorierView(appDiv, navigate);
  } else if (viewTarget === 'du2_modul5') {
    appState.currentView = 'du2_modul5';
    renderDu2Mod5View(appDiv, navigate);
  } else if (viewTarget === 'email_laan') {
    appState.currentView = 'email_laan';
    renderEmailLaanView(appDiv, navigate);
  } else if (viewTarget === 'opdragelse') {
    appState.currentView = 'opdragelse';
    renderOpdragelseView(appDiv, navigate);
  } else if (viewTarget === 'en_klage') {
    appState.currentView = 'en_klage';
    renderKlageView(appDiv, navigate);
  } else if (viewTarget === 'du1_min_hverdag') {
    appState.currentView = 'du1_min_hverdag';
    renderDu1MinHverdagView(appDiv, navigate);
  } else if (viewTarget === 'transport_sprogskole') {
    appState.currentView = 'transport_sprogskole';
    renderTransportSprogskoleView(appDiv, navigate);
  } else if (viewTarget === 'du1_madlavning') {
    appState.currentView = 'du1_madlavning';
    renderMadlavningView(appDiv, navigate);
  } else if (viewTarget === 'du1_rengoering') {
    appState.currentView = 'du1_rengoering';
    renderRengoeringView(appDiv, navigate);
  } else if (viewTarget === 'traen_tidsudtryk') {
    appState.currentView = 'traen_tidsudtryk';
    renderTraenTidsudtrykView(appDiv, navigate, extraData);
  } else if (viewTarget === 'lav_sporgsmal') {
    appState.currentView = 'lav_sporgsmal';
    renderLavSporgsmalView(appDiv, navigate);
  } else if (viewTarget === 'sporgsmal_interactive') {
    appState.currentView = 'sporgsmal_interactive';
    renderSporgsmalInteractiveView(appDiv, navigate, extraData);
  } else if (viewTarget === 'ordstilling') {
    appState.currentView = 'ordstilling';
    renderOrdstillingView(appDiv, navigate, extraData);
} else if (viewTarget === 'ordstilling_alt_intro') {
    appState.currentView = 'ordstilling_alt_intro';
    // extraData could hold the type, or we could pass subPath
    const type = extraData.subPath || 'tid';
    renderOrdstillingAltIntroView(appDiv, navigate, type);
  } else if (viewTarget === 'ordstilling_intro') {
    appState.currentView = 'ordstilling_intro';
    renderOrdstillingIntroView(appDiv, navigate, extraData);
  } else if (viewTarget === 'ordstilling_saetningsdele') {
    appState.currentView = 'ordstilling_saetningsdele';
    renderOrdstillingSaetningsdeleView(appDiv, navigate, extraData);
  } else if (viewTarget === 'traen_grammatik') {
    appState.currentView = 'traen_grammatik';
    renderGrammatikView(appDiv, navigate, extraData);
  } else if (viewTarget === 'traen_udtale' || viewTarget === 'udtale_menu') {
    appState.currentView = 'traen_udtale';
    renderUdtaleMenuView(appDiv, navigate);
  } else if (viewTarget === 'traen_bogstaver') {
    appState.currentView = 'traen_bogstaver';
    renderUdtaleView(appDiv, navigate, extraData);
  } else if (
    viewTarget === 'laesetraening' ||
    viewTarget === 'laese' ||
    viewTarget === 'lyd_for_lyd' ||
    viewTarget === 'tael_lyde' ||
    viewTarget === 'tael-lyde' ||
    viewTarget === 'tæl_lyde' ||
    viewTarget === 'tæl-lyde' ||
    viewTarget === 'byg_et_ord' ||
    viewTarget === 'byg-et-ord' ||
    viewTarget === 'hoer_forskel' ||
    viewTarget === 'hoer-forskel' ||
    viewTarget === 'hør_forskel' ||
    viewTarget === 'hør-forskel'
  ) {
    appState.currentView = 'laesetraening';
    if (viewTarget !== 'laesetraening' && viewTarget !== 'laese') {
      const modeSlug = viewTarget.replace(/-/g, '_');
      extraData.subPath = extraData.subPath ? `${modeSlug}/${extraData.subPath}` : modeSlug;
    }
    renderLaesetraeningView(appDiv, navigate, extraData);
  } else if (viewTarget === 'leg_med_vokaler') {
    appState.currentView = 'leg_med_vokaler';
    renderLegMedVokalerView(appDiv, navigate, extraData);
  } else if (viewTarget === 'leg_med_udtale') {
    appState.currentView = 'leg_med_udtale';
    renderLegMedUdtaleView(appDiv, navigate);
  } else if (viewTarget === 'det_danske_stoed') {
    appState.currentView = 'det_danske_stoed';
    renderDetDanskeStoedView(appDiv, navigate);
  } else if (viewTarget === 'historier_menu') {
    appState.currentView = 'historier_menu';
    renderHistorierMenuView(appDiv, navigate);
  } else if (viewTarget === 'sange' || viewTarget === 'sang_menu' || viewTarget === 'danske_sange') {
    appState.currentView = 'sange';
    renderSangeMenuView(appDiv, navigate);
  } else if (viewTarget === 'sang_enebaerbusk') {
    appState.currentView = 'sang_enebaerbusk';
    renderSangEnebaerbuskView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sang_godmorgen_lille_land' || viewTarget === 'sang_godmorgen') {
    appState.currentView = 'sang_godmorgen_lille_land';
    renderSangGodmorgenLilleLandView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sang_juletraeet_pynt' || viewTarget === 'sang_juletraeet') {
    appState.currentView = 'sang_juletraeet_pynt';
    renderSangJuletraeetPyntView(appDiv, navigate, extraData);
  } else if (viewTarget === 'hc_andersen_eventyr' || viewTarget === 'hc_andersen_menu' || viewTarget === 'hc_andersen') {
    appState.currentView = 'hc_andersen_eventyr';
    renderHCAndersenView(appDiv, navigate, extraData);
  } else if (viewTarget === 'historier_sygdom_job') {
    appState.currentView = 'historier_sygdom_job';
    renderHistorierSygdomJobView(appDiv, navigate);
  } else if (viewTarget === 'interactive_story') {
    appState.currentView = 'interactive_story';
    renderInteractiveStoryView(appDiv, navigate);
  } else if (viewTarget === 'job_story') {
    appState.currentView = 'job_story';
    renderJobSamtaleStoryView(appDiv, navigate);
  } else if (viewTarget === 'laege_story') {
    appState.currentView = 'laege_story';
    renderLaegeSamtaleStoryView(appDiv, navigate);
  } else if (viewTarget === 'chef_story') {
    appState.currentView = 'chef_story';
    renderChefSamtaleStoryView(appDiv, navigate);
  } else if (viewTarget === 'dialoger_udtale') {
    appState.currentView = 'dialoger_udtale';
    renderDialogerUdtaleMenuView(appDiv, navigate);
  } else if (viewTarget === 'dialog_praesenter') {
    appState.currentView = 'dialog_praesenter';
    renderPraesenterWorkshopStoryView(appDiv, navigate);
  } else if (viewTarget === 'dialoger_sygdom_job') {
    appState.currentView = 'dialoger_sygdom_job';
    renderDialogerSygdomJobView(appDiv, navigate);
  } else if (viewTarget === 'dialog_laege') {
    appState.currentView = 'dialog_laege';
    renderLaegeWorkshopStoryView(appDiv, navigate);
  } else if (viewTarget === 'dialog_chef') {
    appState.currentView = 'dialog_chef';
    renderChefWorkshopStoryView(appDiv, navigate);
  } else if (viewTarget === 'dialog_job' || viewTarget === 'workshop_story' || viewTarget === 'workshop') {
    appState.currentView = 'dialog_job';
    renderJobWorkshopStoryView(appDiv, navigate);
  } else if (viewTarget === 'branching_story') {
    appState.currentView = 'branching_story';
    renderBranchingStoryView(appDiv, navigate, extraData);
  } else if (viewTarget === 'pronomen') {
    appState.currentView = 'pronomen';
    const pSub = String(extraData.subPath || '');
    if (pSub === 'p' || pSub.startsWith('p/')) {
      renderPronomenFladeView(appDiv, navigate, extraData);
    } else {
      renderPronomenView(appDiv, navigate, extraData);
    }
  } else if (viewTarget === 'verbum') {
    appState.currentView = 'top100_verber';
    renderTop100VerberMenuView(appDiv, navigate);
  } else if (viewTarget === 'pronominer_subjekt') {
    appState.currentView = 'pronominer_subjekt';
    renderPronomenFladeView(appDiv, navigate, { viewMode: 'subjekt', ...extraData });
  } else if (viewTarget === 'pronominer_objekt') {
    appState.currentView = 'pronominer_objekt';
    renderPronomenFladeView(appDiv, navigate, { viewMode: 'objekt', ...extraData });
  } else if (viewTarget === 'pronominer_possessiv') {
    appState.currentView = 'pronominer_possessiv';
    renderPronomenFladeView(appDiv, navigate, { viewMode: 'possessiv', ...extraData });
  } else if (viewTarget === 'pronominer_refleksiv') {
    appState.currentView = 'pronominer_refleksiv';
    renderPronomenFladeView(appDiv, navigate, { viewMode: 'refleksiv', ...extraData });
  } else if (viewTarget === 'der_er_det_er') {
    appState.currentView = 'der_er_det_er';
    renderPronomenView(appDiv, navigate, { viewMode: 'der_er_det_er', ...extraData });
  } else if (viewTarget === 'adverbier') {
    appState.currentView = 'adverbier';
    renderPronomenView(appDiv, navigate, { viewMode: 'adverbier', ...extraData });
  } else if (viewTarget === 'adverbier_dialog') {
    appState.currentView = 'adverbier_dialog';
    renderPronomenView(appDiv, navigate, { viewMode: 'adverbier_dialog', ...extraData });
  } else if (viewTarget === 'konjunktioner') {
    appState.currentView = 'konjunktioner';
    renderPronomenView(appDiv, navigate, { viewMode: 'konjunktioner', ...extraData });
  } else if (viewTarget === 'verbum_learning') {
    appState.currentView = 'verbum_learning';
    const categoryId = extraData.subPath || extraData.categoryId;
    if (categoryId === 'datid_regelm' || categoryId === 'datid') {
      navigate('top100_verber', {}, true);
      return;
    }
    if (categoryId === 'tider' || categoryId === 'punktet_og_broen') {
      navigate('punktet_og_broen', {}, true);
      return;
    }
    const view = new VerbumLearningView(navigate, categoryId, extraData?.backView);
    appDiv.appendChild(view.render());
  } else if (viewTarget === 'verbum_menu') {
    appState.currentView = 'top100_verber';
    renderTop100VerberMenuView(appDiv, navigate);
  } else if (viewTarget === 'tror_synes_mener') {
    appState.currentView = 'tror_synes_mener';
    renderTrorSynesMenerView(appDiv, navigate, extraData);
  } else if (viewTarget === 'punktet_og_broen') {
    appState.currentView = 'punktet_og_broen';
    renderPunktetOgBroenView(appDiv, navigate, extraData);
  } else if (
    viewTarget === 'grammatik_sansning' ||
    viewTarget === 'sansning' ||
    viewTarget === 'tilstand_forvandling'
  ) {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'grammatik_sansning';
    const sub = extraData && extraData.subPath ? extraData.subPath.toLowerCase() : '';
    if (sub === 'vaere_blive' || sub === 'station1') {
      renderSansningVaereBliveView(appDiv, navigate, extraData);
    } else if (sub === 'flade1' || sub === 'substans') {
      renderSansningFlade1SubstansView(appDiv, navigate, extraData);
    } else if (sub === 'flade2' || sub === 'dynamik') {
      renderSansningFlade1DynamikView(appDiv, navigate, extraData);
    } else if (sub === 'flade3' || sub === 'rum_tid') {
      renderSansningFlade2RumTidView(appDiv, navigate, extraData);
    } else if (sub === 'flade4' || sub === 'modalitet') {
      renderSansningFlade3ModalitetView(appDiv, navigate, extraData);
    } else if (sub === 'flade5' || sub === 'tekstflow' || sub === 'flow') {
      renderSansningFlade4FlowView(appDiv, navigate, extraData);
    } else if (sub === 'stof_enhed' || sub === 'station1_2') {
      renderSansningStofEnhedView(appDiv, navigate, extraData);
    } else if (sub === 'bestemthed' || sub === 'station1_3') {
      renderSansningBestemthedView(appDiv, navigate, extraData);
    } else if (sub === 'adjektiv_bestemthed' || sub === 'station1_4') {
      renderSansningAdjektivBestemthedView(appDiv, navigate, extraData);
    } else if (sub === 'aktivitet_til_ting' || sub === 'station1_5') {
      renderSansningAktivitetTilTingView(appDiv, navigate, extraData);
    } else if (sub === 'i_paa' || sub === 'station2_1') {
      renderSansningIPaaView(appDiv, navigate, extraData);
    } else if (sub === 'denne_den' || sub === 'station2_2') {
      renderSansningDenneDenView(appDiv, navigate, extraData);
    } else if (sub === 'sin_hans' || sub === 'station2_5') {
      renderSansningSinHansView(appDiv, navigate, extraData);
    } else if (sub === 'social_deiksis' || sub === 'station2_6') {
      renderSansningSocialDeiksisView(appDiv, navigate, extraData);
    } else if (sub === 'hypotese_datid' || sub === 'station3_6') {
      renderSansningHypoteseDatidView(appDiv, navigate, extraData);
    } else if (sub === 'form_masse' || sub === 'masse' || sub === 'station1_1') {
      renderSansningFormMasseView(appDiv, navigate, extraData);
    } else if (sub === 'aspekt_maade' || sub === 'aspekt' || sub === 'station1_5') {
      renderSansningAspektMaadeView(appDiv, navigate, extraData);
    } else if (sub === 'verbernes_tider' || sub === 'tider' || sub === 'station2') {
      renderSansningVerberTiderView(appDiv, navigate, extraData);
    } else if (sub === 'har_er' || sub === 'station3') {
      renderSansningHarErView(appDiv, navigate, extraData);
    } else if (sub === 'kraft_hvile' || sub === 'station4') {
      renderSansningKraftHvileView(appDiv, navigate, extraData);
    } else if (sub === 'rummet_taersklen' || sub === 'taersklen' || sub === 'station5') {
      renderSansningRummetTaersklenView(appDiv, navigate, extraData);
    } else if (sub === 'sindets_sansning' || sub === 'sindet' || sub === 'station6') {
      renderSansningSindetView(appDiv, navigate, extraData);
    } else if (sub === 'fundament' || sub === 'station3_1') {
      renderSansningFundamentView(appDiv, navigate, extraData);
    } else if (sub === 'evidens' || sub === 'station3_2') {
      renderSansningEvidensView(appDiv, navigate, extraData);
    } else if (sub === 'modalverber' || sub === 'station3_4') {
      renderSansningModalverberView(appDiv, navigate, extraData);
    } else if (sub === 'fremdrift' || sub === 'station4_1') {
      renderSansningFremdriftView(appDiv, navigate, extraData);
    } else if (sub === 'modstand' || sub === 'station4_2') {
      renderSansningModstandView(appDiv, navigate, extraData);
    } else if (sub === 'skilleveje' || sub === 'station4_3') {
      renderSansningSkillevejeView(appDiv, navigate, extraData);
    } else if (sub === 'inversion' || sub === 'station4_4') {
      renderSansningInversionView(appDiv, navigate, extraData);
    } else {
      renderGrammatikSansningView(appDiv, navigate, extraData);
    }
  } else if (viewTarget === 'sansning_flade1' || viewTarget === 'flade1_substans' || viewTarget === 'sansning_substans') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_flade1';
    renderSansningFlade1SubstansView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_flade2' || viewTarget === 'flade1_dynamik' || viewTarget === 'flade2_dynamik') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_flade2';
    renderSansningFlade1DynamikView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_flade3' || viewTarget === 'flade2_rum_tid' || viewTarget === 'flade3_rum_tid') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_flade3';
    renderSansningFlade2RumTidView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_flade4' || viewTarget === 'flade3_modalitet' || viewTarget === 'flade4_modalitet') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_flade4';
    renderSansningFlade3ModalitetView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_flade5' || viewTarget === 'flade4_flow' || viewTarget === 'flade5_flow') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_flade5';
    renderSansningFlade4FlowView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_stof_enhed' || viewTarget === 'stof_enhed') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_stof_enhed';
    renderSansningStofEnhedView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_bestemthed' || viewTarget === 'bestemthed') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_bestemthed';
    renderSansningBestemthedView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_adjektiv_bestemthed' || viewTarget === 'adjektiv_bestemthed') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_adjektiv_bestemthed';
    renderSansningAdjektivBestemthedView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_aktivitet_til_ting' || viewTarget === 'aktivitet_til_ting') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_aktivitet_til_ting';
    renderSansningAktivitetTilTingView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_i_paa' || viewTarget === 'i_paa') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_i_paa';
    renderSansningIPaaView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_denne_den' || viewTarget === 'denne_den') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_denne_den';
    renderSansningDenneDenView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_sin_hans' || viewTarget === 'sin_hans') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_sin_hans';
    renderSansningSinHansView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_social_deiksis' || viewTarget === 'social_deiksis') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_social_deiksis';
    renderSansningSocialDeiksisView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_hypotese_datid' || viewTarget === 'hypotese_datid') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_hypotese_datid';
    renderSansningHypoteseDatidView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_form_masse' || viewTarget === 'form_masse') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_form_masse';
    renderSansningFormMasseView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_aspekt_maade' || viewTarget === 'aspekt_maade') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_aspekt_maade';
    renderSansningAspektMaadeView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_vaere_blive' || viewTarget === 'vaere_blive') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_vaere_blive';
    renderSansningVaereBliveView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_verber_tider' || viewTarget === 'sansning_tider') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_verber_tider';
    renderSansningVerberTiderView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_har_er') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_har_er';
    renderSansningHarErView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_kraft_hvile') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_kraft_hvile';
    renderSansningKraftHvileView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_rummet_taersklen' || viewTarget === 'rummet_taersklen') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_rummet_taersklen';
    renderSansningRummetTaersklenView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_sindet' || viewTarget === 'sindets_sansning') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_sindet';
    renderSansningSindetView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_fundament' || viewTarget === 'fundamentets_fasthed') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_fundament';
    renderSansningFundamentView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_evidens' || viewTarget === 'evidensens_kilde') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_evidens';
    renderSansningEvidensView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_modalverber' || viewTarget === 'modalverbernes_pres') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_modalverber';
    renderSansningModalverberView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_fremdrift' || viewTarget === 'uhindret_fremdrift') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_fremdrift';
    renderSansningFremdriftView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_modstand' || viewTarget === 'kraft_mod_modstand') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_modstand';
    renderSansningModstandView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_skilleveje' || viewTarget === 'valg_skilleveje') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_skilleveje';
    renderSansningSkillevejeView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sansning_inversion' || viewTarget === 'saetningsdansen') {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = 'sansning_inversion';
    renderSansningInversionView(appDiv, navigate, extraData);
  } else if (
    viewTarget === 'verber_grammatik' ||
    viewTarget === 'verber_tider_4' ||
    viewTarget === 'verber_har_er' ||
    viewTarget === 'verber_kraft_hvile' ||
    viewTarget === 'verber_ligger_og_laeser'
  ) {
    const isLocalhost = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    );
    if (!isLocalhost) {
      navigate('dagens_opgave', {}, true);
      return;
    }
    appState.currentView = viewTarget;
    if (viewTarget === 'verber_grammatik') renderVerberGrammatikHubView(appDiv, navigate, extraData);
    else if (viewTarget === 'verber_tider_4') renderVerberTider4View(appDiv, navigate, extraData);
    else if (viewTarget === 'verber_har_er') renderVerberHarErView(appDiv, navigate, extraData);
    else if (viewTarget === 'verber_kraft_hvile') renderVerberKraftHvileView(appDiv, navigate, extraData);
    else if (viewTarget === 'verber_ligger_og_laeser') renderVerberLiggerLaeserView(appDiv, navigate, extraData);
  } else if (viewTarget === 'mit_sprog_sammenlignet') {
    appState.currentView = 'mit_sprog_sammenlignet';
    renderMitSprogSammenlignetView(appDiv, navigate, extraData);
  } else if (viewTarget === 'vanskelige_lyde_kinesisk' || viewTarget === 'kinesiske_lyde') {
    appState.currentView = 'vanskelige_lyde_kinesisk';
    renderVanskeligeLydeKinesiskView(appDiv, navigate, extraData);
  } else if (viewTarget === 'vanskelige_lyde_arabisk' || viewTarget === 'arabiske_lyde') {
    appState.currentView = 'vanskelige_lyde_arabisk';
    renderVanskeligeLydeArabiskView(appDiv, navigate, extraData);
  } else if (viewTarget === 'vanskelige_lyde_ukrainsk' || viewTarget === 'ukrainske_lyde') {
    appState.currentView = 'vanskelige_lyde_ukrainsk';
    renderVanskeligeLydeUkrainskView(appDiv, navigate, extraData);
  } else if (viewTarget === 'vanskelige_lyde_vietnamesisk' || viewTarget === 'vietnamesiske_lyde') {
    appState.currentView = 'vanskelige_lyde_vietnamesisk';
    renderVanskeligeLydeVietnamesiskView(appDiv, navigate, extraData);
  } else if (viewTarget === 'vanskelige_lyde_urdu' || viewTarget === 'urdu_lyde') {
    appState.currentView = 'vanskelige_lyde_urdu';
    renderVanskeligeLydeUrduView(appDiv, navigate, extraData);
  } else if (viewTarget === 'vanskelige_lyde_farsi' || viewTarget === 'persiske_lyde') {
    appState.currentView = 'vanskelige_lyde_farsi';
    renderVanskeligeLydeFarsiView(appDiv, navigate, extraData);
  } else if (viewTarget === 'vanskelige_lyde_portugisisk' || viewTarget === 'portugisiske_lyde') {
    appState.currentView = 'vanskelige_lyde_portugisisk';
    renderVanskeligeLydePortugisiskView(appDiv, navigate, extraData);
  } else if (viewTarget === 'vanskelige_lyde_spansk' || viewTarget === 'spanske_lyde') {
    appState.currentView = 'vanskelige_lyde_spansk';
    renderVanskeligeLydeSpanskView(appDiv, navigate, extraData);
  } else if (viewTarget === 'vanskelige_lyde_engelsk' || viewTarget === 'engelske_lyde') {
    appState.currentView = 'vanskelige_lyde_engelsk';
    renderVanskeligeLydeEngelskView(appDiv, navigate, extraData);
  } else if (viewTarget === 'grounding') {
    appState.currentView = 'grounding';
    renderGroundingView(appDiv, navigate);
  } else if (viewTarget === 'bestemthed') {
    appState.currentView = 'bestemthed';
    renderBestemthedView(appDiv, navigate, extraData);
  } else if (viewTarget === 'artikler') {
    appState.currentView = 'artikler';
    renderArtiklerView(appDiv, navigate);
  } else if (viewTarget === 'modal_force') {
    appState.currentView = 'modal_force';
    renderModalForceView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adjective_bridge') {
    appState.currentView = 'adjective_bridge';
    renderAdjectiveBridgeView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adverb_bridge') {
    appState.currentView = 'adverb_bridge';
    renderAdverbBridgeView(appDiv, navigate, extraData);
  } else if (viewTarget === 'conjunction_bridge') {
    appState.currentView = 'conjunction_bridge';
    renderConjunctionBridgeView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adjective_comparison') {
    appState.currentView = 'adjective_comparison';
    renderAdjectiveComparisonView(appDiv, navigate, extraData);
  } else if (viewTarget === 'conjunction_choice') {
    appState.currentView = 'conjunction_choice';
    initConjunctionChoiceExerciseView(appDiv, navigate, extraData);
  } else if (viewTarget === 'adverb_choice') {
    appState.currentView = 'adverb_choice';
    initAdverbChoiceExerciseView(appDiv, navigate, extraData);
  } else if (viewTarget === 'traen_sporgsmal_menu') {
    appState.currentView = 'traen_sporgsmal_menu';
    renderTraenSporgsmalMenuView(appDiv, navigate);
  } else if (viewTarget === 'traen_sporgsmal_track') {
    appState.currentView = 'traen_sporgsmal_track';
    renderTraenSporgsmalTrackView(appDiv, navigate, extraData);
  } else if (viewTarget === 'sporgsmal_hv_betydning') {
    appState.currentView = 'traen_sporgsmal_track';
    renderTraenSporgsmalTrackView(appDiv, navigate, { trackId: 'anna', initialTab: 1 });
  } else if (viewTarget === 'sporgsmal_ordstilling') {
    appState.currentView = 'traen_sporgsmal_track';
    renderTraenSporgsmalTrackView(appDiv, navigate, { trackId: 'anna', initialTab: 3 });
  } else if (viewTarget === 'idiom_hjerterum') {
    appState.currentView = 'idiom_hjerterum';
    renderIdiomHjerterumHusrum(appDiv, navigate);
  } else if (viewTarget === 'idiom_ugler_i_mosen') {
    appState.currentView = 'idiom_ugler_i_mosen';
    renderIdiomUglerIMosen(appDiv, navigate);
  } else if (viewTarget === 'idiom_armene_ned') {
    appState.currentView = 'idiom_armene_ned';
    renderIdiomArmeneNed(appDiv, navigate);
  } else if (viewTarget === 'idiom_mader_medicin') {
    appState.currentView = 'idiom_mader_medicin';
    renderIdiomMadErMedicin(appDiv, navigate);
  } else {
    // Fallback: If an unknown target is requested, avoid a blank page and navigate to main
    console.warn(`Ukendt viewTarget: ${viewTarget}, omdirigerer til hovedmenuen ('main')`);
    appState.currentView = 'main';
    renderMainView(appDiv, navigate);
  }

  // Universel målords-fokus & URL deep-link på tværs af hele appen (fx #/da/adverbier_tid/ord/aldrig)
  applyWordDeepLinkFocus(appDiv, appState.currentView, extraData, lang);
}

// Handle routing from hash
function handleRouting() {
  const hash = window.location.hash.replace(/^#\//, '');
  const [pathPart, queryString] = hash.split('?');
  const segments = pathPart.split('/').filter(s => s !== '');

  const extraData = {};
  if (queryString) {
    const params = new URLSearchParams(queryString);
    for (const [key, value] of params.entries()) {
      extraData[key] = value;
    }
  }

  // Segment 0: Language
  // Segment 1: View Target
  // Segment 2+: Sub-paths
  const lang = segments[0];
  let viewTarget = segments[1];
  try {
    if (viewTarget) viewTarget = decodeURIComponent(viewTarget).toLowerCase().replace(/[\s\-]+/g, '_');
  } catch (e) {}
  const subPath = segments.slice(2).join('/');

  if (lang && translations[lang]) {
    setLanguage(lang);
    if (viewTarget) {
      if (subPath) extraData.subPath = subPath;
      navigate(viewTarget, extraData, true);
    } else {
      navigate('main', {}, false); // Redirect to #/da/main
    }
  } else {
    // Initial load: redirect to current lang or default
    const currentLang = localStorage.getItem('appLang') || 'da';
    window.location.hash = `#/${currentLang}/main`;
  }
}

// Boot up
function boot() {
  initGlobalLanguageSwitcher();
  initDesignSystemToggle();
  initSpotlightSearch(navigate);
  installGlobalVrimmelStandard();
  installGlobalWordDeepLinks(() => ({ lang: appState.lang || getLang(), currentView: appState.currentView }));
  window.addEventListener('hashchange', handleRouting);
  window.addEventListener('popstate', handleRouting);
  handleRouting();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}


if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(function(registrations) {
    for(let registration of registrations) {
      registration.unregister();
    }
  });
}
if ('caches' in window) {
  caches.keys().then(function(names) {
    for (let name of names)
      caches.delete(name);
  });
}

// Cache buster Thu Nov 19 14:45:00 CET 2026
console.log('App version: Thu Nov 19 14:45:00 CET 2026 - Høflighed på dansk + Samtaletræning');
