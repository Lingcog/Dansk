import './style.css';
import { baseUrl } from './utils/config.js';
export { baseUrl };
import { initGlobalLanguageSwitcher } from './components/GlobalLanguageSwitcher.js';
import { initDesignSystemToggle } from './components/DesignSystemToggle.js';
import { initDailyUserCounter } from './components/DailyUserCounter.js';
import { initSpotlightSearch } from './components/SpotlightSearch.js';
import { renderLanguageView } from './views/LanguageView.js';
import { renderMainView } from './views/MainView.js';
import { installGlobalVrimmelStandard } from './utils/vrimmelPegefeltStandard.js';
import { installGlobalWordDeepLinks, applyWordDeepLinkFocus, extractTargetWordFromExtra } from './utils/wordDeepLink.js';
import { appState, getLang, getTranslation, setLanguage, translations } from './utils/i18n.js';

// Lazy-loading helper with sequence guard (prevents race conditions on fast clicks)
let navSeq = 0;

function lazyRender(appDiv, token, loader, exportName, invokeFn, deepLinkCtx) {
  appDiv.innerHTML = '<div style="max-width:720px;margin:3rem auto;text-align:center;color:#94a3b8;font-weight:600;">Indlæser...</div>';
  loader()
    .then((mod) => {
      if (token !== navSeq) return;
      appDiv.innerHTML = '';
      const fn = mod[exportName];
      if (typeof fn !== 'function') {
        throw new Error(`Missing export ${exportName}`);
      }
      invokeFn(fn);
      if (deepLinkCtx) {
        applyWordDeepLinkFocus(appDiv, deepLinkCtx.view, deepLinkCtx.extraData, deepLinkCtx.lang);
      }
    })
    .catch((err) => {
      if (token !== navSeq) return;
      console.error(`Failed to load view (${exportName}):`, err);
      appDiv.innerHTML = '<div style="max-width:520px;margin:3rem auto;text-align:center;color:#f87171;font-weight:600;">Kunne ikke indlæse siden. Prøv at genindlæse.</div>';
    });
}

// Router
export function navigate(viewTarget, extraData = {}, skipHashUpdate = false) {
  const token = ++navSeq;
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

  // Hvis subPath er et eksplicit målord (fx "ord/aldrig"), fjern det fra subPath før viewet renderes,
  // så views der bruger subPath som under-rute (fx pronomen/p, artikler_menu, der_er_det_er) ikke mister deres subPath!
  const deepLinkWord = extractTargetWordFromExtra(extraData);
  if (deepLinkWord && extraData.subPath && String(extraData.subPath).startsWith('ord/')) {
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
    lazyRender(appDiv, token, () => import('./views/NotesView.js'), 'renderNotesView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'dagens_opgave') {
    appState.currentView = 'dagens_opgave';
    lazyRender(appDiv, token, () => import('./views/DagensOpgaveView.js'), 'renderDagensOpgaveView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'word_learning') {
    appState.currentView = 'word_learning';
    lazyRender(appDiv, token, () => import('./views/WordLearningView.js'), 'renderWordLearningView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'top100_substantiver') {
    appState.currentView = 'top100_substantiver';
    lazyRender(appDiv, token, () => import('./views/Top100SubstantiverMenuView.js'), 'renderTop100SubstantiverMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'top100_verber') {
    appState.currentView = 'top100_verber';
    lazyRender(appDiv, token, () => import('./views/Top100VerberMenuView.js'), 'renderTop100VerberMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'top100_adjektiver') {
    appState.currentView = 'top100_adjektiver';
    lazyRender(appDiv, token, () => import('./views/Top100AdjektiverMenuView.js'), 'renderTop100AdjektiverMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'top100_adverbier') {
    appState.currentView = 'top100_adverbier';
    lazyRender(appDiv, token, () => import('./views/Top100AdverbierMenuView.js'), 'renderTop100AdverbierMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adverbier_sted') {
    appState.currentView = 'adverbier_sted';
    lazyRender(appDiv, token, () => import('./views/AdverbierStedView.js'), 'renderAdverbierStedView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adverbier_tid') {
    appState.currentView = 'adverbier_tid';
    lazyRender(appDiv, token, () => import('./views/AdverbierTidView.js'), 'renderAdverbierTidView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adverbier_maade') {
    appState.currentView = 'adverbier_maade';
    lazyRender(appDiv, token, () => import('./views/AdverbierMaadeView.js'), 'renderAdverbierMaadeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adverbier_grad') {
    appState.currentView = 'adverbier_grad';
    lazyRender(appDiv, token, () => import('./views/AdverbierGradView.js'), 'renderAdverbierGradView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adverbier_smaaord') {
    appState.currentView = 'adverbier_smaaord';
    lazyRender(appDiv, token, () => import('./views/AdverbierSmaaordView.js'), 'renderAdverbierSmaaordView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adverbier_holdning') {
    appState.currentView = 'adverbier_holdning';
    lazyRender(appDiv, token, () => import('./views/AdverbierHoldningView.js'), 'renderAdverbierHoldningView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adverbier_konnektion') {
    appState.currentView = 'adverbier_konnektion';
    lazyRender(appDiv, token, () => import('./views/AdverbierKonnektionView.js'), 'renderAdverbierKonnektionView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'top_konjunktioner') {
    appState.currentView = 'top_konjunktioner';
    lazyRender(appDiv, token, () => import('./views/TopKonjunktionerMenuView.js'), 'renderTopKonjunktionerMenuView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'konjunktioner_all' || viewTarget === 'konjunktioner_helsaetning') {
    appState.currentView = viewTarget;
    lazyRender(appDiv, token, () => import('./views/KonjunktionerView.js'), 'renderKonjunktionerView', (fn) => fn(appDiv, navigate, { ...extraData, routeName: viewTarget, felt: extraData.felt || (extraData.filter === 'ledsaetning_logik' ? 2 : extraData.filter === 'ledsaetning_tid' ? 3 : 1), filter: extraData.filter || 'helsaetning' }), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'konjunktioner_logik') {
    appState.currentView = 'konjunktioner_logik';
    lazyRender(appDiv, token, () => import('./views/KonjunktionerView.js'), 'renderKonjunktionerView', (fn) => fn(appDiv, navigate, { ...extraData, routeName: 'konjunktioner_logik', felt: 2, filter: 'ledsaetning_logik' }), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'konjunktioner_tid') {
    appState.currentView = 'konjunktioner_tid';
    lazyRender(appDiv, token, () => import('./views/KonjunktionerView.js'), 'renderKonjunktionerView', (fn) => fn(appDiv, navigate, { ...extraData, routeName: 'konjunktioner_tid', felt: 3, filter: 'ledsaetning_tid' }), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'konjunktioner_at') {
    appState.currentView = 'konjunktioner_at';
    lazyRender(appDiv, token, () => import('./views/KonjunktionerAtView.js'), 'renderKonjunktionerAtView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'konjunktioner_da_naar') {
    appState.currentView = 'konjunktioner_da_naar';
    lazyRender(appDiv, token, () => import('./views/KonjunktionerDaNaarView.js'), 'renderKonjunktionerDaNaarView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'konjunktioner_selvom_alligevel') {
    appState.currentView = 'konjunktioner_selvom_alligevel';
    lazyRender(appDiv, token, () => import('./views/KonjunktionerSelvomAlligevelView.js'), 'renderKonjunktionerSelvomAlligevelView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'konjunktioner_fordi_derfor') {
    appState.currentView = 'konjunktioner_fordi_derfor';
    lazyRender(appDiv, token, () => import('./views/KonjunktionerFordiDerforView.js'), 'renderKonjunktionerFordiDerforView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'konjunktioner_saa_duel') {
    appState.currentView = 'konjunktioner_saa_duel';
    lazyRender(appDiv, token, () => import('./views/KonjunktionerSaaDuelView.js'), 'renderKonjunktionerSaaDuelView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'konjunktioner_tekstflow') {
    appState.currentView = 'konjunktioner_tekstflow';
    lazyRender(appDiv, token, () => import('./views/KonjunktionerTekstflowView.js'), 'renderKonjunktionerTekstflowView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adjektiver_fysik') {
    appState.currentView = 'adjektiver_fysik';
    lazyRender(appDiv, token, () => import('./views/AdjektiverFysikView.js'), 'renderAdjektiverFysikView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adjektiver_tid') {
    appState.currentView = 'adjektiver_tid';
    lazyRender(appDiv, token, () => import('./views/AdjektiverTidView.js'), 'renderAdjektiverTidView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adjektiver_kvalitet') {
    appState.currentView = 'adjektiver_kvalitet';
    lazyRender(appDiv, token, () => import('./views/AdjektiverKvalitetView.js'), 'renderAdjektiverKvalitetView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adjektiver_folelser') {
    appState.currentView = 'adjektiver_folelser';
    lazyRender(appDiv, token, () => import('./views/AdjektiverFolelserView.js'), 'renderAdjektiverFolelserView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adjektiver_tilstande') {
    appState.currentView = 'adjektiver_tilstande';
    lazyRender(appDiv, token, () => import('./views/AdjektiverTilstandeView.js'), 'renderAdjektiverTilstandeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'verber_byrum') {
    appState.currentView = 'verber_byrum';
    lazyRender(appDiv, token, () => import('./views/VerberByrumView.js'), 'renderVerberByrumView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'verber_hjem') {
    appState.currentView = 'verber_hjem';
    lazyRender(appDiv, token, () => import('./views/VerberHjemView.js'), 'renderVerberHjemView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'verber_klasse') {
    appState.currentView = 'verber_klasse';
    lazyRender(appDiv, token, () => import('./views/VerberKlasseView.js'), 'renderVerberKlasseView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'verber_park') {
    appState.currentView = 'verber_park';
    lazyRender(appDiv, token, () => import('./views/VerberParkView.js'), 'renderVerberParkView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'verber_station') {
    appState.currentView = 'verber_station';
    lazyRender(appDiv, token, () => import('./views/VerberStationView.js'), 'renderVerberStationView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'byrummet_vrimmel') {
    appState.currentView = 'byrummet_vrimmel';
    lazyRender(appDiv, token, () => import('./views/ByrummetView.js'), 'renderByrummetView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'koekken_hjemmet') {
    appState.currentView = 'koekken_hjemmet';
    lazyRender(appDiv, token, () => import('./views/KoekkenHjemmetView.js'), 'renderKoekkenHjemmetView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'klasse_kontor') {
    appState.currentView = 'klasse_kontor';
    lazyRender(appDiv, token, () => import('./views/KlasseKontorView.js'), 'renderKlasseKontorView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'natur_fritid') {
    appState.currentView = 'natur_fritid';
    lazyRender(appDiv, token, () => import('./views/NaturFritidView.js'), 'renderNaturFritidView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'station_indkoeb') {
    appState.currentView = 'station_indkoeb';
    lazyRender(appDiv, token, () => import('./views/StationIndkoebView.js'), 'renderStationIndkoebView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'mit_hverdagsliv') {
    appState.currentView = 'mit_hverdagsliv';
    lazyRender(appDiv, token, () => import('./views/MitHverdagslivMenuView.js'), 'renderMitHverdagslivMenuView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'mit_hverdagsliv_arbejde') {
    appState.currentView = 'mit_hverdagsliv_arbejde';
    lazyRender(appDiv, token, () => import('./views/MitHverdagslivMenuView.js'), 'renderMitHverdagslivArbejdeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'mit_hverdagsliv_arbejde_bilvaerksted') {
    appState.currentView = 'mit_hverdagsliv_arbejde_bilvaerksted';
    lazyRender(appDiv, token, () => import('./views/MitHverdagslivMenuView.js'), 'renderArbejdeBilvaerkstedView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'mit_hverdagsliv_arbejde_koekken') {
    appState.currentView = 'mit_hverdagsliv_arbejde_koekken';
    lazyRender(appDiv, token, () => import('./views/MitHverdagslivMenuView.js'), 'renderArbejdeKoekkenView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'mit_hverdagsliv_fritid') {
    appState.currentView = 'mit_hverdagsliv_fritid';
    lazyRender(appDiv, token, () => import('./views/MitHverdagslivMenuView.js'), 'renderMitHverdagslivFritidView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'mit_hverdagsliv_aarstider') {
    appState.currentView = 'mit_hverdagsliv_aarstider';
    lazyRender(appDiv, token, () => import('./views/MitHverdagslivMenuView.js'), 'renderMitHverdagslivAarstiderView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'mit_hverdagsliv_bolig' || viewTarget === 'min_bolig') {
    appState.currentView = 'mit_hverdagsliv_bolig';
    lazyRender(appDiv, token, () => import('./views/MitHverdagslivMenuView.js'), 'renderMinBoligView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'mit_hverdagsliv_sprogskole' || viewTarget === 'min_sprogskole') {
    appState.currentView = 'mit_hverdagsliv_sprogskole';
    lazyRender(appDiv, token, () => import('./views/MitHverdagslivMenuView.js'), 'renderMinSprogskoleView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'dansk_kultur') {
    appState.currentView = 'dansk_kultur';
    lazyRender(appDiv, token, () => import('./views/DanskKulturView.js'), 'renderDanskKulturView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'talemaader') {
    appState.currentView = 'talemaader';
    lazyRender(appDiv, token, () => import('./views/TalemaaderView.js'), 'renderTalemaaderView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'samtale_traening') {
    appState.currentView = 'samtale_traening';
    lazyRender(appDiv, token, () => import('./views/SamtaleTraeningView.js'), 'renderSamtaleTraeningView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'samtale_hjaelp') {
    appState.currentView = 'samtale_hjaelp';
    lazyRender(appDiv, token, () => import('./views/SamtalehjaelpView.js'), 'renderSamtalehjaelpView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'samtale_smaalyde') {
    appState.currentView = 'samtale_smaalyde';
    lazyRender(appDiv, token, () => import('./views/SamtaleSmaalydeView.js'), 'renderSamtaleSmaalydeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'samtale_smaaord') {
    appState.currentView = 'samtale_smaaord';
    lazyRender(appDiv, token, () => import('./views/SamtaleSmaaordView.js'), 'renderSamtaleSmaaordView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'samtale_hoeflighed') {
    appState.currentView = 'samtale_hoeflighed';
    lazyRender(appDiv, token, () => import('./views/SamtaleHoeflighedView.js'), 'renderSamtaleHoeflighedView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'samtale_hverdag') {
    appState.currentView = 'samtale_hverdag';
    lazyRender(appDiv, token, () => import('./views/HverdagssamtaleView.js'), 'renderHverdagssamtaleView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'samtale_bolig_menu') {
    appState.currentView = 'samtale_bolig_menu';
    lazyRender(appDiv, token, () => import('./views/SamtaleBoligMenuView.js'), 'renderSamtaleBoligMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'samtale_ai') {
    appState.currentView = 'samtale_ai';
    lazyRender(appDiv, token, () => import('./views/AiConversationView.js'), 'renderAiConversationView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'samtale_arbejde_menu') {
    appState.currentView = 'samtale_arbejde_menu';
    lazyRender(appDiv, token, () => import('./views/SamtaleArbejdeMenuView.js'), 'renderSamtaleArbejdeMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'samtale_sprogskole_menu') {
    appState.currentView = 'samtale_sprogskole_menu';
    lazyRender(appDiv, token, () => import('./views/SamtaleSprogskoleMenuView.js'), 'renderSamtaleSprogskoleMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'samtale_ai_sprogskole') {
    appState.currentView = 'samtale_ai_sprogskole';
    lazyRender(appDiv, token, () => import('./views/AiConversationSprogskoleView.js'), 'renderAiConversationSprogskoleView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'samtale_ai_arbejde') {
    appState.currentView = 'samtale_ai_arbejde';
    lazyRender(appDiv, token, () => import('./views/AiConversationArbejdeView.js'), 'renderAiConversationArbejdeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'skrive_hjaelp') {
    appState.currentView = 'skrive_hjaelp';
    lazyRender(appDiv, token, () => import('./views/SkrivehjaelpView.js'), 'renderSkrivehjaelpView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'du1_modul3') {
    appState.currentView = 'du1_modul3';
    lazyRender(appDiv, token, () => import('./views/Du1Modul3View.js'), 'renderDu1Modul3View', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'du2_modul1') {
    appState.currentView = 'du2_modul1';
    lazyRender(appDiv, token, () => import('./views/Du2Mod1View.js'), 'renderDu2Mod1View', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'smaa_historier') {
    appState.currentView = 'smaa_historier';
    lazyRender(appDiv, token, () => import('./views/SmaaHistorierView.js'), 'renderSmaaHistorierView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'du2_modul5') {
    appState.currentView = 'du2_modul5';
    lazyRender(appDiv, token, () => import('./views/Du2Mod5View.js'), 'renderDu2Mod5View', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'email_laan') {
    appState.currentView = 'email_laan';
    lazyRender(appDiv, token, () => import('./views/EmailLaanView.js'), 'renderEmailLaanView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'opdragelse') {
    appState.currentView = 'opdragelse';
    lazyRender(appDiv, token, () => import('./views/OpdragelseView.js'), 'renderOpdragelseView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'en_klage') {
    appState.currentView = 'en_klage';
    lazyRender(appDiv, token, () => import('./views/KlageView.js'), 'renderKlageView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'du1_min_hverdag') {
    appState.currentView = 'du1_min_hverdag';
    lazyRender(appDiv, token, () => import('./views/Du1MinHverdagView.js'), 'renderDu1MinHverdagView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'transport_sprogskole') {
    appState.currentView = 'transport_sprogskole';
    lazyRender(appDiv, token, () => import('./views/TransportSprogskoleView.js'), 'renderTransportSprogskoleView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'du1_madlavning') {
    appState.currentView = 'du1_madlavning';
    lazyRender(appDiv, token, () => import('./views/MadlavningView.js'), 'renderMadlavningView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'du1_rengoering') {
    appState.currentView = 'du1_rengoering';
    lazyRender(appDiv, token, () => import('./views/RengoeringView.js'), 'renderRengoeringView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'traen_tidsudtryk') {
    appState.currentView = 'traen_tidsudtryk';
    lazyRender(appDiv, token, () => import('./views/TraenTidsudtrykView.js'), 'renderTraenTidsudtrykView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'lav_sporgsmal') {
    appState.currentView = 'lav_sporgsmal';
    lazyRender(appDiv, token, () => import('./views/LavSporgsmalView.js'), 'renderLavSporgsmalView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sporgsmal_interactive') {
    appState.currentView = 'sporgsmal_interactive';
    lazyRender(appDiv, token, () => import('./views/SporgsmalInteractiveView.js'), 'renderSporgsmalInteractiveView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'ordstilling') {
    appState.currentView = 'ordstilling';
    lazyRender(appDiv, token, () => import('./views/OrdstillingView.js'), 'renderOrdstillingView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
} else if (viewTarget === 'ordstilling_alt_intro') {
    appState.currentView = 'ordstilling_alt_intro';
    // extraData could hold the type, or we could pass subPath
    const type = extraData.subPath || 'tid';
    lazyRender(appDiv, token, () => import('./views/OrdstillingAltIntroView.js'), 'renderOrdstillingAltIntroView', (fn) => fn(appDiv, navigate, type), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'ordstilling_intro') {
    appState.currentView = 'ordstilling_intro';
    lazyRender(appDiv, token, () => import('./views/OrdstillingIntroView.js'), 'renderOrdstillingIntroView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'ordstilling_saetningsdele') {
    appState.currentView = 'ordstilling_saetningsdele';
    lazyRender(appDiv, token, () => import('./views/OrdstillingSaetningsdeleView.js'), 'renderOrdstillingSaetningsdeleView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'traen_grammatik') {
    appState.currentView = 'traen_grammatik';
    lazyRender(appDiv, token, () => import('./views/GrammatikView.js'), 'renderGrammatikView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'traen_udtale' || viewTarget === 'udtale_menu') {
    appState.currentView = 'traen_udtale';
    lazyRender(appDiv, token, () => import('./views/UdtaleMenuView.js'), 'renderUdtaleMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'traen_bogstaver') {
    appState.currentView = 'traen_bogstaver';
    lazyRender(appDiv, token, () => import('./views/UdtaleView.js'), 'renderUdtaleView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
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
    lazyRender(appDiv, token, () => import('./views/LaesetraeningView.js'), 'renderLaesetraeningView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'leg_med_vokaler') {
    appState.currentView = 'leg_med_vokaler';
    lazyRender(appDiv, token, () => import('./views/LegMedVokalerView.js'), 'renderLegMedVokalerView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'leg_med_udtale') {
    appState.currentView = 'leg_med_udtale';
    lazyRender(appDiv, token, () => import('./views/LegMedUdtaleView.js'), 'renderLegMedUdtaleView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'det_danske_stoed') {
    appState.currentView = 'det_danske_stoed';
    lazyRender(appDiv, token, () => import('./views/DetDanskeStoedView.js'), 'renderDetDanskeStoedView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'historier_menu') {
    appState.currentView = 'historier_menu';
    lazyRender(appDiv, token, () => import('./views/HistorierMenuView.js'), 'renderHistorierMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sange' || viewTarget === 'sang_menu' || viewTarget === 'danske_sange') {
    appState.currentView = 'sange';
    lazyRender(appDiv, token, () => import('./views/SangeMenuView.js'), 'renderSangeMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sang_enebaerbusk') {
    appState.currentView = 'sang_enebaerbusk';
    lazyRender(appDiv, token, () => import('./views/SangEnebaerbuskView.js'), 'renderSangEnebaerbuskView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sang_godmorgen_lille_land' || viewTarget === 'sang_godmorgen') {
    appState.currentView = 'sang_godmorgen_lille_land';
    lazyRender(appDiv, token, () => import('./views/SangGodmorgenLilleLandView.js'), 'renderSangGodmorgenLilleLandView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sang_juletraeet_pynt' || viewTarget === 'sang_juletraeet') {
    appState.currentView = 'sang_juletraeet_pynt';
    lazyRender(appDiv, token, () => import('./views/SangJuletraeetPyntView.js'), 'renderSangJuletraeetPyntView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'hc_andersen_eventyr' || viewTarget === 'hc_andersen_menu' || viewTarget === 'hc_andersen') {
    appState.currentView = 'hc_andersen_eventyr';
    lazyRender(appDiv, token, () => import('./views/HCAndersenView.js'), 'renderHCAndersenView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'historier_sygdom_job') {
    appState.currentView = 'historier_sygdom_job';
    lazyRender(appDiv, token, () => import('./views/HistorierSygdomJobView.js'), 'renderHistorierSygdomJobView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'interactive_story') {
    appState.currentView = 'interactive_story';
    lazyRender(appDiv, token, () => import('./views/InteractiveStoryView.js'), 'renderInteractiveStoryView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'job_story') {
    appState.currentView = 'job_story';
    lazyRender(appDiv, token, () => import('./views/JobSamtaleStoryView.js'), 'renderJobSamtaleStoryView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'laege_story') {
    appState.currentView = 'laege_story';
    lazyRender(appDiv, token, () => import('./views/LaegeSamtaleStoryView.js'), 'renderLaegeSamtaleStoryView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'chef_story') {
    appState.currentView = 'chef_story';
    lazyRender(appDiv, token, () => import('./views/ChefSamtaleStoryView.js'), 'renderChefSamtaleStoryView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'dialoger_udtale') {
    appState.currentView = 'dialoger_udtale';
    lazyRender(appDiv, token, () => import('./views/DialogerUdtaleMenuView.js'), 'renderDialogerUdtaleMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'dialog_praesenter') {
    appState.currentView = 'dialog_praesenter';
    lazyRender(appDiv, token, () => import('./views/PraesenterWorkshopStoryView.js'), 'renderPraesenterWorkshopStoryView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'dialoger_sygdom_job') {
    appState.currentView = 'dialoger_sygdom_job';
    lazyRender(appDiv, token, () => import('./views/DialogerSygdomJobView.js'), 'renderDialogerSygdomJobView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'dialog_laege') {
    appState.currentView = 'dialog_laege';
    lazyRender(appDiv, token, () => import('./views/LaegeWorkshopStoryView.js'), 'renderLaegeWorkshopStoryView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'dialog_chef') {
    appState.currentView = 'dialog_chef';
    lazyRender(appDiv, token, () => import('./views/ChefWorkshopStoryView.js'), 'renderChefWorkshopStoryView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'dialog_job' || viewTarget === 'workshop_story' || viewTarget === 'workshop') {
    appState.currentView = 'dialog_job';
    lazyRender(appDiv, token, () => import('./views/JobWorkshopStoryView.js'), 'renderJobWorkshopStoryView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'branching_story') {
    appState.currentView = 'branching_story';
    lazyRender(appDiv, token, () => import('./views/BranchingStoryView.js'), 'renderBranchingStoryView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'pronomen') {
    appState.currentView = 'pronomen';
    const pSub = String(extraData.subPath || '');
    if (pSub === 'p' || pSub.startsWith('p/')) {
      lazyRender(appDiv, token, () => import('./views/PronomenFladeView.js'), 'renderPronomenFladeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else {
      lazyRender(appDiv, token, () => import('./views/PronomenView.js'), 'renderPronomenView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    }
  } else if (viewTarget === 'verbum') {
    appState.currentView = 'top100_verber';
    lazyRender(appDiv, token, () => import('./views/Top100VerberMenuView.js'), 'renderTop100VerberMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'pronominer_subjekt') {
    appState.currentView = 'pronominer_subjekt';
    lazyRender(appDiv, token, () => import('./views/PronomenFladeView.js'), 'renderPronomenFladeView', (fn) => fn(appDiv, navigate, { viewMode: 'subjekt', ...extraData }), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'pronominer_objekt') {
    appState.currentView = 'pronominer_objekt';
    lazyRender(appDiv, token, () => import('./views/PronomenFladeView.js'), 'renderPronomenFladeView', (fn) => fn(appDiv, navigate, { viewMode: 'objekt', ...extraData }), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'pronominer_possessiv') {
    appState.currentView = 'pronominer_possessiv';
    lazyRender(appDiv, token, () => import('./views/PronomenFladeView.js'), 'renderPronomenFladeView', (fn) => fn(appDiv, navigate, { viewMode: 'possessiv', ...extraData }), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'pronominer_refleksiv') {
    appState.currentView = 'pronominer_refleksiv';
    lazyRender(appDiv, token, () => import('./views/PronomenFladeView.js'), 'renderPronomenFladeView', (fn) => fn(appDiv, navigate, { viewMode: 'refleksiv', ...extraData }), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'der_er_det_er') {
    appState.currentView = 'der_er_det_er';
    lazyRender(appDiv, token, () => import('./views/PronomenView.js'), 'renderPronomenView', (fn) => fn(appDiv, navigate, { viewMode: 'der_er_det_er', ...extraData }), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adverbier') {
    appState.currentView = 'adverbier';
    lazyRender(appDiv, token, () => import('./views/PronomenView.js'), 'renderPronomenView', (fn) => fn(appDiv, navigate, { viewMode: 'adverbier', ...extraData }), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adverbier_dialog') {
    appState.currentView = 'adverbier_dialog';
    lazyRender(appDiv, token, () => import('./views/PronomenView.js'), 'renderPronomenView', (fn) => fn(appDiv, navigate, { viewMode: 'adverbier_dialog', ...extraData }), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'konjunktioner') {
    appState.currentView = 'konjunktioner';
    lazyRender(appDiv, token, () => import('./views/PronomenView.js'), 'renderPronomenView', (fn) => fn(appDiv, navigate, { viewMode: 'konjunktioner', ...extraData }), { view: appState.currentView, extraData, lang });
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
    lazyRender(appDiv, token, () => import('./views/VerbumLearningView.js'), 'VerbumLearningView', (Cls) => {
      const view = new Cls(navigate, categoryId, extraData?.backView);
      appDiv.appendChild(view.render());
    }, { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'verbum_menu') {
    appState.currentView = 'top100_verber';
    lazyRender(appDiv, token, () => import('./views/Top100VerberMenuView.js'), 'renderTop100VerberMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'tror_synes_mener') {
    appState.currentView = 'tror_synes_mener';
    lazyRender(appDiv, token, () => import('./views/TrorSynesMenerView.js'), 'renderTrorSynesMenerView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'punktet_og_broen') {
    appState.currentView = 'punktet_og_broen';
    lazyRender(appDiv, token, () => import('./views/PunktetOgBroenView.js'), 'renderPunktetOgBroenView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (
    (viewTarget === 'grammatik_sansning' ||
      viewTarget === 'ord_sansning' ||
      viewTarget === 'sansning' ||
      viewTarget === 'tilstand_forvandling' ||
      viewTarget.startsWith('sansning_') ||
      [
        'flade1_substans', 'flade1_dynamik', 'flade2_dynamik', 'flade2_rum_tid', 'flade3_rum_tid',
        'flade3_modalitet', 'flade4_modalitet', 'flade4_flow', 'flade5_flow',
        'stof_enhed', 'bestemthed', 'adjektiv_bestemthed', 'aktivitet_til_ting',
        'i_paa', 'praepositionsverber', 'denne_den', 'sin_hans', 'social_deiksis', 'hypotese_datid',
        'form_masse', 'aspekt_maade', 'vaere_blive', 'rummet_taersklen', 'partikelverber', 'sansning_praefikser', 'praefikser',
        'sindets_sansning', 'fundamentets_fasthed', 'evidensens_kilde', 'modalverbernes_pres',
        'uhindret_fremdrift', 'kraft_mod_modstand', 'valg_skilleveje', 'saetningsdansen'
      ].includes(viewTarget)) &&
    !(typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname === '0.0.0.0' ||
      window.location.hostname.endsWith('.local')
    ))
  ) {
    navigate('dagens_opgave', {}, true);
    return;
  } else if (viewTarget === 'ord_sansning') {
    appState.currentView = 'ord_sansning';
    lazyRender(appDiv, token, () => import('./views/OrdSansningView.js'), 'renderOrdSansningView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'polsk_hub') {
    appState.currentView = 'polsk_hub';
    lazyRender(appDiv, token, () => import('./views/PolskHubView.js'), 'renderPolskHubView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'polsk_grammatik_sansning') {
    appState.currentView = 'polsk_grammatik_sansning';
    lazyRender(appDiv, token, () => import('./views/PolskGrammatikSansningView.js'), 'renderPolskGrammatikSansningView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'polsk_ord_sansning') {
    appState.currentView = 'polsk_ord_sansning';
    lazyRender(appDiv, token, () => import('./views/PolskOrdSansningView.js'), 'renderPolskOrdSansningView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'polsk_ordstilling') {
    appState.currentView = 'polsk_ordstilling';
    lazyRender(appDiv, token, () => import('./views/PolskOrdstillingView.js'), 'renderPolskOrdstillingView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (
    viewTarget === 'grammatik_sansning' ||
    viewTarget === 'sansning' ||
    viewTarget === 'tilstand_forvandling'
  ) {
    appState.currentView = 'grammatik_sansning';
    const sub = extraData && extraData.subPath ? extraData.subPath.toLowerCase() : '';
    if (sub === 'vaere_blive' || sub === 'station1') {
      lazyRender(appDiv, token, () => import('./views/SansningVaereBliveView.js'), 'renderSansningVaereBliveView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'flade1' || sub === 'substans') {
      lazyRender(appDiv, token, () => import('./views/SansningFlade1SubstansView.js'), 'renderSansningFlade1SubstansView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'flade2' || sub === 'dynamik') {
      lazyRender(appDiv, token, () => import('./views/SansningFlade1DynamikView.js'), 'renderSansningFlade1DynamikView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'flade3' || sub === 'rum_tid') {
      lazyRender(appDiv, token, () => import('./views/SansningFlade2RumTidView.js'), 'renderSansningFlade2RumTidView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'flade4' || sub === 'modalitet') {
      lazyRender(appDiv, token, () => import('./views/SansningFlade3ModalitetView.js'), 'renderSansningFlade3ModalitetView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'flade5' || sub === 'tekstflow' || sub === 'flow') {
      lazyRender(appDiv, token, () => import('./views/SansningFlade4FlowView.js'), 'renderSansningFlade4FlowView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'stof_enhed' || sub === 'station1_2') {
      lazyRender(appDiv, token, () => import('./views/SansningStofEnhedView.js'), 'renderSansningStofEnhedView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'bestemthed' || sub === 'station1_3') {
      lazyRender(appDiv, token, () => import('./views/SansningBestemthedView.js'), 'renderSansningBestemthedView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'adjektiv_bestemthed' || sub === 'station1_4') {
      lazyRender(appDiv, token, () => import('./views/SansningAdjektivBestemthedView.js'), 'renderSansningAdjektivBestemthedView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'aktivitet_til_ting' || sub === 'station1_5') {
      lazyRender(appDiv, token, () => import('./views/SansningAktivitetTilTingView.js'), 'renderSansningAktivitetTilTingView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'i_paa' || sub === 'station2_1') {
      lazyRender(appDiv, token, () => import('./views/SansningIPaaView.js'), 'renderSansningIPaaView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'praepositionsverber' || sub === 'station3_2') {
      lazyRender(appDiv, token, () => import('./views/SansningPraepositionsverberView.js'), 'renderSansningPraepositionsverberView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'denne_den' || sub === 'station2_2') {
      lazyRender(appDiv, token, () => import('./views/SansningDenneDenView.js'), 'renderSansningDenneDenView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'sin_hans' || sub === 'station2_5') {
      lazyRender(appDiv, token, () => import('./views/SansningSinHansView.js'), 'renderSansningSinHansView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'social_deiksis' || sub === 'station2_6') {
      lazyRender(appDiv, token, () => import('./views/SansningSocialDeiksisView.js'), 'renderSansningSocialDeiksisView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'hypotese_datid' || sub === 'station3_6') {
      lazyRender(appDiv, token, () => import('./views/SansningHypoteseDatidView.js'), 'renderSansningHypoteseDatidView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'form_masse' || sub === 'masse' || sub === 'station1_1') {
      lazyRender(appDiv, token, () => import('./views/SansningFormMasseView.js'), 'renderSansningFormMasseView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'aspekt_maade' || sub === 'aspekt' || sub === 'station1_5') {
      lazyRender(appDiv, token, () => import('./views/SansningAspektMaadeView.js'), 'renderSansningAspektMaadeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'verbernes_tider' || sub === 'tider' || sub === 'station2') {
      lazyRender(appDiv, token, () => import('./views/SansningVerberTiderView.js'), 'renderSansningVerberTiderView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'har_er' || sub === 'station3') {
      lazyRender(appDiv, token, () => import('./views/SansningHarErView.js'), 'renderSansningHarErView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'kraft_hvile' || sub === 'station4') {
      lazyRender(appDiv, token, () => import('./views/SansningKraftHvileView.js'), 'renderSansningKraftHvileView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'rummet_taersklen' || sub === 'taersklen' || sub === 'station5') {
      lazyRender(appDiv, token, () => import('./views/SansningRummetTaersklenView.js'), 'renderSansningRummetTaersklenView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'partikelverber' || sub === 'station2_5') {
      lazyRender(appDiv, token, () => import('./views/SansningPartikelverberView.js'), 'renderSansningPartikelverberView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'praefikser' || sub === 'station2_7') {
      lazyRender(appDiv, token, () => import('./views/SansningPraefikserView.js'), 'renderSansningPraefikserView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'sindets_sansning' || sub === 'sindet' || sub === 'station6') {
      lazyRender(appDiv, token, () => import('./views/SansningSindetView.js'), 'renderSansningSindetView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'fundament' || sub === 'station3_1') {
      lazyRender(appDiv, token, () => import('./views/SansningFundamentView.js'), 'renderSansningFundamentView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'evidens' || sub === 'station3_2') {
      lazyRender(appDiv, token, () => import('./views/SansningEvidensView.js'), 'renderSansningEvidensView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'modalverber' || sub === 'station3_4') {
      lazyRender(appDiv, token, () => import('./views/SansningModalverberView.js'), 'renderSansningModalverberView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'fremdrift' || sub === 'station4_1') {
      lazyRender(appDiv, token, () => import('./views/SansningFremdriftView.js'), 'renderSansningFremdriftView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'modstand' || sub === 'station4_2') {
      lazyRender(appDiv, token, () => import('./views/SansningModstandView.js'), 'renderSansningModstandView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'skilleveje' || sub === 'station4_3') {
      lazyRender(appDiv, token, () => import('./views/SansningSkillevejeView.js'), 'renderSansningSkillevejeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else if (sub === 'inversion' || sub === 'station4_4') {
      lazyRender(appDiv, token, () => import('./views/SansningInversionView.js'), 'renderSansningInversionView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    } else {
      lazyRender(appDiv, token, () => import('./views/GrammatikSansningView.js'), 'renderGrammatikSansningView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    }
  } else if (viewTarget === 'sansning_flade1' || viewTarget === 'flade1_substans' || viewTarget === 'sansning_substans') {
    appState.currentView = 'sansning_flade1';
    lazyRender(appDiv, token, () => import('./views/SansningFlade1SubstansView.js'), 'renderSansningFlade1SubstansView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_flade2' || viewTarget === 'flade1_dynamik' || viewTarget === 'flade2_dynamik') {
    appState.currentView = 'sansning_flade2';
    lazyRender(appDiv, token, () => import('./views/SansningFlade1DynamikView.js'), 'renderSansningFlade1DynamikView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_flade3' || viewTarget === 'flade2_rum_tid' || viewTarget === 'flade3_rum_tid') {
    appState.currentView = 'sansning_flade3';
    lazyRender(appDiv, token, () => import('./views/SansningFlade2RumTidView.js'), 'renderSansningFlade2RumTidView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_flade4' || viewTarget === 'flade3_modalitet' || viewTarget === 'flade4_modalitet') {
    appState.currentView = 'sansning_flade4';
    lazyRender(appDiv, token, () => import('./views/SansningFlade3ModalitetView.js'), 'renderSansningFlade3ModalitetView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_flade5' || viewTarget === 'flade4_flow' || viewTarget === 'flade5_flow') {
    appState.currentView = 'sansning_flade5';
    lazyRender(appDiv, token, () => import('./views/SansningFlade4FlowView.js'), 'renderSansningFlade4FlowView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_stof_enhed' || viewTarget === 'stof_enhed') {
    appState.currentView = 'sansning_stof_enhed';
    lazyRender(appDiv, token, () => import('./views/SansningStofEnhedView.js'), 'renderSansningStofEnhedView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_bestemthed' || viewTarget === 'bestemthed') {
    appState.currentView = 'sansning_bestemthed';
    lazyRender(appDiv, token, () => import('./views/SansningBestemthedView.js'), 'renderSansningBestemthedView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_adjektiv_bestemthed' || viewTarget === 'adjektiv_bestemthed') {
    appState.currentView = 'sansning_adjektiv_bestemthed';
    lazyRender(appDiv, token, () => import('./views/SansningAdjektivBestemthedView.js'), 'renderSansningAdjektivBestemthedView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_aktivitet_til_ting' || viewTarget === 'aktivitet_til_ting') {
    appState.currentView = 'sansning_aktivitet_til_ting';
    lazyRender(appDiv, token, () => import('./views/SansningAktivitetTilTingView.js'), 'renderSansningAktivitetTilTingView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_i_paa' || viewTarget === 'i_paa') {
    appState.currentView = 'sansning_i_paa';
    lazyRender(appDiv, token, () => import('./views/SansningIPaaView.js'), 'renderSansningIPaaView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_praepositionsverber' || viewTarget === 'praepositionsverber') {
    appState.currentView = 'sansning_praepositionsverber';
    lazyRender(appDiv, token, () => import('./views/SansningPraepositionsverberView.js'), 'renderSansningPraepositionsverberView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_denne_den' || viewTarget === 'denne_den') {
    appState.currentView = 'sansning_denne_den';
    lazyRender(appDiv, token, () => import('./views/SansningDenneDenView.js'), 'renderSansningDenneDenView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_sin_hans' || viewTarget === 'sin_hans') {
    appState.currentView = 'sansning_sin_hans';
    lazyRender(appDiv, token, () => import('./views/SansningSinHansView.js'), 'renderSansningSinHansView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_social_deiksis' || viewTarget === 'social_deiksis') {
    appState.currentView = 'sansning_social_deiksis';
    lazyRender(appDiv, token, () => import('./views/SansningSocialDeiksisView.js'), 'renderSansningSocialDeiksisView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_hypotese_datid' || viewTarget === 'hypotese_datid') {
    appState.currentView = 'sansning_hypotese_datid';
    lazyRender(appDiv, token, () => import('./views/SansningHypoteseDatidView.js'), 'renderSansningHypoteseDatidView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_form_masse' || viewTarget === 'form_masse') {
    appState.currentView = 'sansning_form_masse';
    lazyRender(appDiv, token, () => import('./views/SansningFormMasseView.js'), 'renderSansningFormMasseView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_aspekt_maade' || viewTarget === 'aspekt_maade') {
    appState.currentView = 'sansning_aspekt_maade';
    lazyRender(appDiv, token, () => import('./views/SansningAspektMaadeView.js'), 'renderSansningAspektMaadeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_vaere_blive' || viewTarget === 'vaere_blive') {
    appState.currentView = 'sansning_vaere_blive';
    lazyRender(appDiv, token, () => import('./views/SansningVaereBliveView.js'), 'renderSansningVaereBliveView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_verber_tider' || viewTarget === 'sansning_tider') {
    appState.currentView = 'sansning_verber_tider';
    lazyRender(appDiv, token, () => import('./views/SansningVerberTiderView.js'), 'renderSansningVerberTiderView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_har_er') {
    appState.currentView = 'sansning_har_er';
    lazyRender(appDiv, token, () => import('./views/SansningHarErView.js'), 'renderSansningHarErView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_praefikser' || viewTarget === 'praefikser') {
    appState.currentView = 'sansning_praefikser';
    lazyRender(appDiv, token, () => import('./views/SansningPraefikserView.js'), 'renderSansningPraefikserView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_kraft_hvile') {
    appState.currentView = 'sansning_kraft_hvile';
    lazyRender(appDiv, token, () => import('./views/SansningKraftHvileView.js'), 'renderSansningKraftHvileView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_rummet_taersklen' || viewTarget === 'rummet_taersklen') {
    appState.currentView = 'sansning_rummet_taersklen';
    lazyRender(appDiv, token, () => import('./views/SansningRummetTaersklenView.js'), 'renderSansningRummetTaersklenView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_partikelverber' || viewTarget === 'partikelverber') {
    appState.currentView = 'sansning_partikelverber';
    lazyRender(appDiv, token, () => import('./views/SansningPartikelverberView.js'), 'renderSansningPartikelverberView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_sindet' || viewTarget === 'sindets_sansning') {
    appState.currentView = 'sansning_sindet';
    lazyRender(appDiv, token, () => import('./views/SansningSindetView.js'), 'renderSansningSindetView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_fundament' || viewTarget === 'fundamentets_fasthed') {
    appState.currentView = 'sansning_fundament';
    lazyRender(appDiv, token, () => import('./views/SansningFundamentView.js'), 'renderSansningFundamentView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_evidens' || viewTarget === 'evidensens_kilde') {
    appState.currentView = 'sansning_evidens';
    lazyRender(appDiv, token, () => import('./views/SansningEvidensView.js'), 'renderSansningEvidensView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_modalverber' || viewTarget === 'modalverbernes_pres') {
    appState.currentView = 'sansning_modalverber';
    lazyRender(appDiv, token, () => import('./views/SansningModalverberView.js'), 'renderSansningModalverberView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_fremdrift' || viewTarget === 'uhindret_fremdrift') {
    appState.currentView = 'sansning_fremdrift';
    lazyRender(appDiv, token, () => import('./views/SansningFremdriftView.js'), 'renderSansningFremdriftView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_modstand' || viewTarget === 'kraft_mod_modstand') {
    appState.currentView = 'sansning_modstand';
    lazyRender(appDiv, token, () => import('./views/SansningModstandView.js'), 'renderSansningModstandView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_skilleveje' || viewTarget === 'valg_skilleveje') {
    appState.currentView = 'sansning_skilleveje';
    lazyRender(appDiv, token, () => import('./views/SansningSkillevejeView.js'), 'renderSansningSkillevejeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sansning_inversion' || viewTarget === 'saetningsdansen') {
    appState.currentView = 'sansning_inversion';
    lazyRender(appDiv, token, () => import('./views/SansningInversionView.js'), 'renderSansningInversionView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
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
    if (viewTarget === 'verber_grammatik') lazyRender(appDiv, token, () => import('./views/VerberGrammatikHubView.js'), 'renderVerberGrammatikHubView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    else if (viewTarget === 'verber_tider_4') lazyRender(appDiv, token, () => import('./views/VerberTider4View.js'), 'renderVerberTider4View', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    else if (viewTarget === 'verber_har_er') lazyRender(appDiv, token, () => import('./views/VerberHarErView.js'), 'renderVerberHarErView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    else if (viewTarget === 'verber_kraft_hvile') lazyRender(appDiv, token, () => import('./views/VerberKraftHvileView.js'), 'renderVerberKraftHvileView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
    else if (viewTarget === 'verber_ligger_og_laeser') lazyRender(appDiv, token, () => import('./views/VerberLiggerLaeserView.js'), 'renderVerberLiggerLaeserView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'mit_sprog_sammenlignet') {
    appState.currentView = 'mit_sprog_sammenlignet';
    lazyRender(appDiv, token, () => import('./views/MitSprogSammenlignetView.js'), 'renderMitSprogSammenlignetView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'vanskelige_lyde_kinesisk' || viewTarget === 'kinesiske_lyde') {
    appState.currentView = 'vanskelige_lyde_kinesisk';
    lazyRender(appDiv, token, () => import('./views/VanskeligeLydeKinesiskView.js'), 'renderVanskeligeLydeKinesiskView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'vanskelige_lyde_arabisk' || viewTarget === 'arabiske_lyde') {
    appState.currentView = 'vanskelige_lyde_arabisk';
    lazyRender(appDiv, token, () => import('./views/VanskeligeLydeArabiskView.js'), 'renderVanskeligeLydeArabiskView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'vanskelige_lyde_ukrainsk' || viewTarget === 'ukrainske_lyde') {
    appState.currentView = 'vanskelige_lyde_ukrainsk';
    lazyRender(appDiv, token, () => import('./views/VanskeligeLydeUkrainskView.js'), 'renderVanskeligeLydeUkrainskView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'vanskelige_lyde_vietnamesisk' || viewTarget === 'vietnamesiske_lyde') {
    appState.currentView = 'vanskelige_lyde_vietnamesisk';
    lazyRender(appDiv, token, () => import('./views/VanskeligeLydeVietnamesiskView.js'), 'renderVanskeligeLydeVietnamesiskView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'vanskelige_lyde_urdu' || viewTarget === 'urdu_lyde') {
    appState.currentView = 'vanskelige_lyde_urdu';
    lazyRender(appDiv, token, () => import('./views/VanskeligeLydeUrduView.js'), 'renderVanskeligeLydeUrduView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'vanskelige_lyde_farsi' || viewTarget === 'persiske_lyde') {
    appState.currentView = 'vanskelige_lyde_farsi';
    lazyRender(appDiv, token, () => import('./views/VanskeligeLydeFarsiView.js'), 'renderVanskeligeLydeFarsiView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'vanskelige_lyde_portugisisk' || viewTarget === 'portugisiske_lyde') {
    appState.currentView = 'vanskelige_lyde_portugisisk';
    lazyRender(appDiv, token, () => import('./views/VanskeligeLydePortugisiskView.js'), 'renderVanskeligeLydePortugisiskView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'vanskelige_lyde_spansk' || viewTarget === 'spanske_lyde') {
    appState.currentView = 'vanskelige_lyde_spansk';
    lazyRender(appDiv, token, () => import('./views/VanskeligeLydeSpanskView.js'), 'renderVanskeligeLydeSpanskView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'vanskelige_lyde_engelsk' || viewTarget === 'engelske_lyde') {
    appState.currentView = 'vanskelige_lyde_engelsk';
    lazyRender(appDiv, token, () => import('./views/VanskeligeLydeEngelskView.js'), 'renderVanskeligeLydeEngelskView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'grounding') {
    appState.currentView = 'grounding';
    lazyRender(appDiv, token, () => import('./views/GroundingView.js'), 'renderGroundingView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'bestemthed') {
    appState.currentView = 'bestemthed';
    lazyRender(appDiv, token, () => import('./views/BestemthedView.js'), 'renderBestemthedView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'artikler') {
    appState.currentView = 'artikler';
    lazyRender(appDiv, token, () => import('./views/ArtiklerView.js'), 'renderArtiklerView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'modal_force') {
    appState.currentView = 'modal_force';
    lazyRender(appDiv, token, () => import('./views/ModalForceView.js'), 'renderModalForceView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adjective_bridge') {
    appState.currentView = 'adjective_bridge';
    lazyRender(appDiv, token, () => import('./views/AdjectiveBridgeView.js'), 'renderAdjectiveBridgeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adverb_bridge') {
    appState.currentView = 'adverb_bridge';
    lazyRender(appDiv, token, () => import('./views/AdverbBridgeView.js'), 'renderAdverbBridgeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'conjunction_bridge') {
    appState.currentView = 'conjunction_bridge';
    lazyRender(appDiv, token, () => import('./views/ConjunctionBridgeView.js'), 'renderConjunctionBridgeView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adjective_comparison') {
    appState.currentView = 'adjective_comparison';
    lazyRender(appDiv, token, () => import('./views/AdjectiveComparisonView.js'), 'renderAdjectiveComparisonView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'conjunction_choice') {
    appState.currentView = 'conjunction_choice';
    lazyRender(appDiv, token, () => import('./views/ConjunctionChoiceExerciseView.js'), 'initConjunctionChoiceExerciseView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'adverb_choice') {
    appState.currentView = 'adverb_choice';
    lazyRender(appDiv, token, () => import('./views/AdverbChoiceExerciseView.js'), 'initAdverbChoiceExerciseView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'traen_sporgsmal_menu') {
    appState.currentView = 'traen_sporgsmal_menu';
    lazyRender(appDiv, token, () => import('./views/TraenSporgsmalMenuView.js'), 'renderTraenSporgsmalMenuView', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'traen_sporgsmal_track') {
    appState.currentView = 'traen_sporgsmal_track';
    lazyRender(appDiv, token, () => import('./views/TraenSporgsmalTrackView.js'), 'renderTraenSporgsmalTrackView', (fn) => fn(appDiv, navigate, extraData), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sporgsmal_hv_betydning') {
    appState.currentView = 'traen_sporgsmal_track';
    lazyRender(appDiv, token, () => import('./views/TraenSporgsmalTrackView.js'), 'renderTraenSporgsmalTrackView', (fn) => fn(appDiv, navigate, { trackId: 'anna', initialTab: 1 }), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'sporgsmal_ordstilling') {
    appState.currentView = 'traen_sporgsmal_track';
    lazyRender(appDiv, token, () => import('./views/TraenSporgsmalTrackView.js'), 'renderTraenSporgsmalTrackView', (fn) => fn(appDiv, navigate, { trackId: 'anna', initialTab: 3 }), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'idiom_hjerterum') {
    appState.currentView = 'idiom_hjerterum';
    lazyRender(appDiv, token, () => import('./views/TestPDFViews.js'), 'renderIdiomHjerterumHusrum', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'idiom_ugler_i_mosen') {
    appState.currentView = 'idiom_ugler_i_mosen';
    lazyRender(appDiv, token, () => import('./views/TestPDFViews.js'), 'renderIdiomUglerIMosen', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'idiom_armene_ned') {
    appState.currentView = 'idiom_armene_ned';
    lazyRender(appDiv, token, () => import('./views/TestPDFViews.js'), 'renderIdiomArmeneNed', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
  } else if (viewTarget === 'idiom_mader_medicin') {
    appState.currentView = 'idiom_mader_medicin';
    lazyRender(appDiv, token, () => import('./views/TestPDFViews.js'), 'renderIdiomMadErMedicin', (fn) => fn(appDiv, navigate), { view: appState.currentView, extraData, lang });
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
  initDailyUserCounter();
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
