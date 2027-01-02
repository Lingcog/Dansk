/**
 * wordLearningProgress.js
 * Centralt fremskridtssystem for de 6 hovedflader under Ordindlæring (word_learning).
 * Registrerer hver enkelt korrekt løst træningsopgave (ekskl. vrimlebillede-udforskning)
 * i localStorage, så cirklen ("ostestykket") på forsiden fyldes gradvist fra 0° til 360°.
 */

const STORAGE_KEY = 'lingcog_wl_tasks_v1';

export const WORD_LEARNING_TOTALS = {
  substantiv: 220,
  adjektiv: 160,
  verbum: 220,
  adverbium: 175,
  konjunktion: 140,
  mit_hverdagsliv: 100
};

const VIEW_CLASS_TO_MODULE = [
  ['byrum-vrimmel-view', 'substantiv'],
  ['koekken-vrimmel-view', 'substantiv'],
  ['klasse-vrimmel-view', 'substantiv'],
  ['natur-vrimmel-view', 'substantiv'],
  ['station-vrimmel-view', 'substantiv'],
  ['adjektiver-fysik-view', 'adjektiv'],
  ['adj-comparison-view', 'adjektiv'],
  ['verber-vrimmel-view', 'verbum'],
  ['adverbier-sted-view', 'adverbium'],
  ['adverbier-tid-view', 'adverbium'],
  ['adverbier-maade-view', 'adverbium'],
  ['adverbier-grad-view', 'adverbium'],
  ['adverbier-smaaord-view', 'adverbium'],
  ['adverbier-holdning-view', 'adverbium'],
  ['adverbier-konnektion-view', 'adverbium'],
  ['konjunktioner-view', 'konjunktion'],
  ['konjunktioner-at-view', 'konjunktion'],
  ['da-naar-view', 'konjunktion'],
  ['fordi-derfor-view', 'konjunktion'],
  ['saa-duel-view', 'konjunktion'],
  ['selvom-alligevel-view', 'konjunktion'],
  ['tekstflow-view', 'konjunktion'],
  ['bilvaerksted-view', 'mit_hverdagsliv'],
  ['koekken-view', 'mit_hverdagsliv'],
  ['mit-hverdagsliv-subview', 'mit_hverdagsliv']
];

const CORRECT_CLASSES = [
  'correct',
  'selected-correct',
  'found',
  'matched',
  'is-correct',
  'correct-choice',
  'answered-correct',
  'quiz-correct'
];

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function recordWordLearningTask(moduleKey, taskId) {
  if (!moduleKey || !WORD_LEARNING_TOTALS[moduleKey] || !taskId) return false;
  const cleanId = String(taskId).replace(/\s+/g, ' ').trim().slice(0, 140);
  if (!cleanId) return false;

  const store = loadStore();
  const list = Array.isArray(store[moduleKey]) ? store[moduleKey] : [];
  if (list.includes(cleanId)) return false;

  list.push(cleanId);
  store[moduleKey] = list;
  saveStore(store);
  return true;
}

export function getWordLearningProgress(moduleKey) {
  const total = WORD_LEARNING_TOTALS[moduleKey] || 100;
  const store = loadStore();
  const list = Array.isArray(store[moduleKey]) ? store[moduleKey] : [];
  const completed = Math.min(total, list.length);
  const ratio = total > 0 ? Math.min(1, completed / total) : 0;
  return { completed, total, ratio };
}

function detectModuleFromNode(node) {
  if (!node || !(node instanceof Element)) return null;
  const view = node.closest('.view-container');
  if (!view) return null;
  for (const [cls, modKey] of VIEW_CLASS_TO_MODULE) {
    if (view.classList.contains(cls)) return { modKey, viewCls: cls };
  }
  return null;
}

function isInsideVrimmelExploration(el) {
  return Boolean(
    el.closest('.vrimmel-stage, .vrimmel-stage-container, .vrimmel-canvas-wrapper, .contrast-split-stage, .hotspot-detail-card, .adj-detail-card, .vrimmel-inspector, .vrimmel-inspector-card, .inspector-card')
  );
}

function hasWrongSiblingInGroup(el) {
  const group = el.parentElement;
  if (!group) return false;
  return Boolean(group.querySelector('.wrong, .selected-wrong, .wrong-shake, .incorrect'));
}

function buildTaskFingerprint(viewCls, el) {
  const hashPart = (window.location.hash || '').replace(/^#\/[a-z]{2}\//, '').slice(0, 50);
  const card = el.closest('.exercise-card, .mission-card, .task-card, .story-step-card, .story-container, .synonym-card, .category-card, .sentence-builder-card, .detektiv-card, .cloze-card, .sorting-game-box, .builder-card, .exercise-action-card');
  const promptEl = card?.querySelector('h2, h3, h4, .mission-badge, .mission-clue-box, .task-prompt-box, .time-sentence-box, .synonym-target-word, .detektiv-sentence-quote, .detektiv-sentence-box, .sb-question-box');
  const promptSnippet = (promptEl?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70);
  const elSnippet = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);
  return `${viewCls}|${hashPart}|${promptSnippet}|${elSnippet}`;
}

let trackerInitialized = false;

/**
 * Starter én letvægts MutationObserver på #app, der automatisk registrerer
 * løste træningsopgaver på tværs af alle 6 hovedflader i Ordindlæring.
 */
export function initWordLearningProgressTracker() {
  if (trackerInitialized || typeof document === 'undefined') return;
  const appRoot = document.getElementById('app') || document.body;
  if (!appRoot) return;
  trackerInitialized = true;

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'attributes' && m.attributeName === 'class') {
        const el = m.target;
        if (!(el instanceof Element)) continue;
        const info = detectModuleFromNode(el);
        if (!info) continue;
        if (isInsideVrimmelExploration(el)) continue;

        const oldClasses = (m.oldValue || '').split(/\s+/);
        const gainedCorrect = CORRECT_CLASSES.some(
          (c) => el.classList.contains(c) && !oldClasses.includes(c)
        );
        const gainedDonePill =
          el.classList.contains('sb-task-pill') &&
          el.classList.contains('done') &&
          !oldClasses.includes('done');

        if (gainedDonePill) {
          recordWordLearningTask(info.modKey, buildTaskFingerprint(info.viewCls, el));
          continue;
        }

        if (gainedCorrect) {
          // Undgå at tælle auto-fremhævning af det rigtige svar, når kursisten svarede forkert
          if (hasWrongSiblingInGroup(el)) continue;
          recordWordLearningTask(info.modKey, buildTaskFingerprint(info.viewCls, el));
        }
      } else if (m.type === 'childList') {
        const target = m.target;
        if (!(target instanceof Element)) continue;

        // Sorteringsopgaver (fx "3 / 20 placeret")
        if (target.classList.contains('sort-progress-badge')) {
          const info = detectModuleFromNode(target);
          if (!info) continue;
          const match = (target.textContent || '').match(/(\d+)/);
          const placed = match ? parseInt(match[1], 10) : 0;
          if (placed > 0) {
            recordWordLearningTask(info.modKey, `${info.viewCls}|sort|${placed}`);
          }
          continue;
        }

        // Nye elementer tilføjet direkte med .sb-task-pill.done ved re-render af puslespil
        for (const added of m.addedNodes) {
          if (!(added instanceof Element)) continue;
          const info = detectModuleFromNode(added);
          if (!info) continue;
          if (added.matches?.('.sb-task-pill.done')) {
            recordWordLearningTask(info.modKey, buildTaskFingerprint(info.viewCls, added));
          } else {
            added.querySelectorAll?.('.sb-task-pill.done').forEach((pill) => {
              recordWordLearningTask(info.modKey, buildTaskFingerprint(info.viewCls, pill));
            });
          }
        }
      }
    }
  });

  observer.observe(appRoot, {
    subtree: true,
    attributes: true,
    attributeFilter: ['class'],
    attributeOldValue: true,
    childList: true
  });
}
