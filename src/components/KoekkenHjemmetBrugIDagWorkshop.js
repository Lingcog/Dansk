/**
 * KoekkenHjemmetBrugIDagWorkshop.js
 *
 * Prototype til "Lær nye ord · Hjemmet & Køkkenet":
 * "Brug dem i dag — En almindelig lørdag i 3 sproglige omgivelser"
 *
 * Pædagogik (underbevidste strømninger uden grammatik-jargon):
 * - 6 nøgleord fra Hjemmet & Køkkenet (kaffe, kop, glas, mad, bord, sko) i en "Ord-rygsæk"
 * - Samme lille lørdagshistorie gennem 3 forskellige sociale rum:
 *   1. Hjemme i køkkenet (uformelt, familie)
 *   2. På den lokale café (høfligt, fremmed)
 *   3. Venner til aftensmad (socialt, varmt)
 * - Fast hverdagsramme ("Må jeg få...", "Vil du have...", "Undskyld,...") gentages naturligt
 * - Gradvis frigivelse af støtte pr. omgivelse:
 *   Trin A: Klik ét ord ind (øjeblikkelig succes) -> varm reaktion
 *   Trin B: Klik 3 korte brikker i rækkefølge -> varm reaktion
 *   Trin C: Lyt & sig højt (mikrofon eller blid selv-tjek)
 * - Afslutning: "Din egen sande sætning" + "Det kan du sige nu"-lommekort med lyd
 */

const STORAGE_KEY = 'khjem_brug_i_dag_v1';

const BACKPACK_WORDS = [
    { id: 'kaffe', da: 'kaffe', en: 'coffee', envIdx: 0 },
    { id: 'kop', da: 'kop', en: 'cup', envIdx: 0 },
    { id: 'sko', da: 'sko', en: 'shoes', envIdx: 0 },
    { id: 'glas', da: 'glas', en: 'glass', envIdx: 1 },
    { id: 'bord', da: 'bord', en: 'table', envIdx: 1 },
    { id: 'fisk', da: 'fisk', en: 'fish', envIdx: 2 },
    { id: 'mad', da: 'mad', en: 'food', envIdx: 2 }
];

const ENVIRONMENTS = [
    {
        id: 'hjemme',
        num: 1,
        sourceStoryIdx: 1, // Historie 2: Godmorgen i huset
        sourceStoryTitle: 'Historie 2 · Godmorgen i huset',
        sourceStoryQuote: 'Barnet vågner i sengen. Barnet tager sko på. Barnet sidder på en stol. Familien spiser mad.',
        badgeDa: 'Omgivelse 1 · Hjemme (uformelt)',
        badgeEn: 'Setting 1 · At home (informal)',
        titleDa: 'Morgen i huset — lige inden I går',
        titleEn: 'Morning at home — right before leaving',
        storyDa: 'Familien har spist mad ved bordet. Barnet sidder på sin stol og har allerede taget sko på. Din partner laver kaffe — men du kan stadig ikke finde dine egne sko.',
        storyEn: 'The family has eaten at the table. The child is sitting on a chair and has already put shoes on. Your partner makes coffee — but you still cannot find your own shoes.',
        highlights: ['mad', 'bordet', 'stol', 'sko', 'kaffe'],
        stepA: {
            partner: 'Partner',
            partnerLine: 'Godmorgen! Skal du have kaffe, inden vi skal af sted?',
            partnerLineEn: 'Good morning! Do you want coffee before we leave?',
            templateBefore: 'Ja tak! Bare en lille ',
            templateAfter: ' kaffe.',
            options: ['kop', 'sko', 'bord'],
            correct: 'kop',
            fullSentence: 'Ja tak! Bare en lille kop kaffe.',
            reply: 'Værsgo — jeg stiller den her på bordet.'
        },
        stepB: {
            partner: 'Partner',
            partnerLine: 'Barnet har allerede taget sko på. Er du snart klar?',
            partnerLineEn: 'The child has already put shoes on. Are you almost ready?',
            promptDa: 'Spørg om din partner har set dine sko:',
            promptEn: 'Ask if your partner has seen your shoes:',
            chunks: ['Ja,', 'har du set', 'mine sko?'],
            shuffle: [1, 2, 0],
            fullSentence: 'Ja, har du set mine sko?',
            reply: 'Ja, de står ude i gangen ved døren!'
        },
        stepC: {
            promptDa: 'Bed om et glas vand, inden du går:',
            promptEn: 'Ask for a glass of water before you leave:',
            sentence: 'Kan jeg også lige få et glas vand?',
            sentenceEn: 'Could I also just get a glass of water?',
            reply: 'Selvfølgelig — værsgo!'
        },
        unlockedWords: ['kaffe', 'kop', 'sko']
    },
    {
        id: 'cafe',
        num: 2,
        sourceStoryIdx: 0, // Historie 1: Kaffen vælter
        sourceStoryTitle: 'Historie 1 · Kaffen vælter',
        sourceStoryQuote: 'En kop kaffe står på bordet. Der sker et uheld. Der er et problem. Kvinden bruger en klud.',
        badgeDa: 'Omgivelse 2 · På café (høfligt)',
        badgeEn: 'Setting 2 · At a café (polite)',
        titleDa: 'På café — og kaffen vælter!',
        titleEn: 'At a café — and the coffee spills!',
        storyDa: 'Senere på formiddagen sætter du dig ved et bord på en café. Du bestiller en kop kaffe og et glas vand — men pludselig sker der et lille uheld: kaffen vælter ud over bordet!',
        storyEn: 'Later in the morning you sit down at a table at a café. You order a cup of coffee and a glass of water — but suddenly a small accident happens: the coffee spills across the table!',
        highlights: ['bord', 'kop', 'kaffe', 'glas', 'bordet'],
        stepA: {
            partner: 'Ekspedient',
            partnerLine: 'Hej! Hvad kan jeg hjælpe dig med?',
            partnerLineEn: 'Hi! What can I help you with?',
            templateBefore: 'Hej! Jeg vil gerne bede om en kop kaffe og et ',
            templateAfter: ' vand.',
            options: ['glas', 'sko', 'bord'],
            correct: 'glas',
            fullSentence: 'Hej! Jeg vil gerne bede om en kop kaffe og et glas vand.',
            reply: 'Helt sikkert — værsgo! Sæt dig bare ned.'
        },
        stepB: {
            partner: 'Ekspedient',
            partnerLine: 'Åh nej, væltede kaffen ud over bordet?',
            partnerLineEn: 'Oh no, did the coffee spill over the table?',
            promptDa: 'Sig undskyld og spørg efter en klud (ligesom i Historie 1):',
            promptEn: 'Apologize and ask for a cloth (just like in Story 1):',
            chunks: ['Undskyld!', 'Har du en klud', 'til bordet?'],
            shuffle: [2, 0, 1],
            fullSentence: 'Undskyld! Har du en klud til bordet?',
            reply: 'Intet problem! Jeg tørrer det lige op — du får en ny kop kaffe.'
        },
        stepC: {
            promptDa: 'Spørg en anden gæst, om nabobordet er ledigt:',
            promptEn: 'Ask another guest if the table next to them is free:',
            sentence: 'Undskyld, er bordet her ledigt?',
            sentenceEn: 'Excuse me, is this table free?',
            reply: 'Ja da, sæt dig bare!'
        },
        unlockedWords: ['glas', 'bord']
    },
    {
        id: 'venner',
        num: 3,
        sourceStoryIdx: 2, // Historie 3: Aftensmad sammen
        sourceStoryTitle: 'Historie 3 · Aftensmad sammen',
        sourceStoryQuote: 'Moren laver mad. Familien spiser fisk. De drikker et glas vand. Faren taler ved bordet.',
        badgeDa: 'Omgivelse 3 · Aftensmad (socialt)',
        badgeEn: 'Setting 3 · Dinner together (social)',
        titleDa: 'Aftensmad sammen ved bordet',
        titleEn: 'Dinner together at the table',
        storyDa: 'Om aftenen kommer din veninde Sofie forbi til aftensmad. Du har lavet fisk, og maden står klar på bordet med et glas vand til alle. Bagefter tager I en kop kaffe.',
        storyEn: 'In the evening your friend Sofie comes over for dinner. You made fish, and the food is ready on the table with a glass of water for everyone. Afterwards you have a cup of coffee.',
        highlights: ['fisk', 'maden', 'bordet', 'glas', 'kop', 'kaffe'],
        stepA: {
            partner: 'Sofie',
            partnerLine: 'Hej! Ej, hvor her dufter godt! Hvad skal vi have?',
            partnerLineEn: 'Hi! Wow, it smells so good in here! What are we having?',
            templateBefore: 'Vi skal have ',
            templateAfter: ' — sæt dig bare ved bordet.',
            options: ['fisk', 'sko', 'klud'],
            correct: 'fisk',
            fullSentence: 'Vi skal have fisk — sæt dig bare ved bordet.',
            reply: 'Uhm, det lyder virkelig lækkert!'
        },
        stepB: {
            partner: 'Sofie',
            partnerLine: 'Det her smager virkelig godt!',
            partnerLineEn: 'This tastes really good!',
            promptDa: 'Spørg om hun vil have et glas vand til maden:',
            promptEn: 'Ask if she wants a glass of water with the food:',
            chunks: ['Tak!', 'Vil du have', 'et glas vand til maden?'],
            shuffle: [1, 2, 0],
            fullSentence: 'Tak! Vil du have et glas vand til maden?',
            reply: 'Ja tak, meget gerne!'
        },
        stepC: {
            promptDa: 'Efter maden — spørg Sofie, om I skal tage en kop kaffe:',
            promptEn: 'After dinner — ask Sofie if you should have a cup of coffee:',
            sentence: 'Skal vi tage en kop kaffe nu?',
            sentenceEn: 'Shall we have a cup of coffee now?',
            reply: 'Ja, det lyder mega hyggeligt!'
        },
        unlockedWords: ['fisk', 'mad']
    }
];

const POCKET_SENTENCES = [
    { da: 'Jeg vil gerne bede om en kop kaffe og et glas vand.', en: 'I would like a cup of coffee and a glass of water.' },
    { da: 'Undskyld! Har du en klud til bordet?', en: 'Sorry! Do you have a cloth for the table?' },
    { da: 'Vil du have et glas vand til maden?', en: 'Would you like a glass of water with the food?' },
    { da: 'Skal vi tage en kop kaffe nu?', en: 'Shall we have a cup of coffee now?' }
];

function speakDanish(text) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'da-DK';
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
}

function highlightText(text, words) {
    let out = text;
    words.forEach((w) => {
        const re = new RegExp(`\\b(${w})\\b`, 'g');
        out = out.replace(re, '<mark class="bid-hl">$1</mark>');
    });
    return out;
}

function loadProgress() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    return { doneEnvs: [], ownSentence: '' };
}

function saveProgress(prog) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
    } catch { /* ignore */ }
}

export function renderKoekkenHjemmetBrugIDagWorkshop(container, options = {}) {
    const { onOpenStory } = options;
    container.innerHTML = '';

    if (!document.getElementById('bid-workshop-styles')) {
        const style = document.createElement('style');
        style.id = 'bid-workshop-styles';
        style.textContent = `
            .bid-root {
                max-width: 820px;
                margin: 0 auto;
                background: #151a21;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 18px;
                padding: 1.6rem 1.7rem 2rem;
                color: #e2e8f0;
                font-family: 'Outfit', system-ui, -apple-system, sans-serif;
            }
            .bid-top-row {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                flex-wrap: wrap;
                gap: 0.8rem;
                margin-bottom: 1.1rem;
            }
            .bid-kicker {
                font-size: 0.74rem;
                font-weight: 700;
                letter-spacing: 0.06em;
                text-transform: uppercase;
                color: #7ec4ce;
                margin-bottom: 0.25rem;
            }
            .bid-title {
                margin: 0;
                font-size: 1.45rem;
                font-weight: 700;
                color: #f8fafc;
            }
            .bid-subtitle {
                margin: 0.35rem 0 0;
                font-size: 0.92rem;
                color: #94a3b8;
                line-height: 1.5;
            }
            .bid-support-btn {
                background: #0f1318;
                color: #cbd5e1;
                border: 1px solid rgba(203, 213, 225, 0.18);
                border-radius: 999px;
                padding: 0.42rem 0.9rem;
                font-size: 0.8rem;
                font-weight: 600;
                cursor: pointer;
            }
            .bid-support-btn.on {
                border-color: #2b6e78;
                color: #7ec4ce;
            }
            .bid-backpack {
                background: #0f1318;
                border: 1px solid rgba(203, 213, 225, 0.12);
                border-radius: 14px;
                padding: 0.85rem 1.05rem;
                margin-bottom: 1.25rem;
            }
            .bid-backpack-head {
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-size: 0.8rem;
                color: #94a3b8;
                margin-bottom: 0.55rem;
            }
            .bid-backpack-pills {
                display: flex;
                flex-wrap: wrap;
                gap: 0.45rem;
            }
            .bid-bp-word {
                display: inline-flex;
                align-items: center;
                gap: 0.35rem;
                padding: 0.32rem 0.72rem;
                border-radius: 999px;
                font-size: 0.84rem;
                font-weight: 600;
                background: rgba(148, 163, 184, 0.08);
                border: 1px solid rgba(148, 163, 184, 0.2);
                color: #94a3b8;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            .bid-bp-word.unlocked {
                background: rgba(43, 110, 120, 0.28);
                border-color: #4aa3b0;
                color: #f8fafc;
            }
            .bid-env-nav {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 0.5rem;
                margin-bottom: 1.35rem;
            }
            @media (max-width: 640px) {
                .bid-env-nav { grid-template-columns: repeat(2, 1fr); }
            }
            .bid-env-tab {
                background: #0f1318;
                border: 1px solid rgba(203, 213, 225, 0.14);
                border-radius: 12px;
                padding: 0.65rem 0.75rem;
                text-align: left;
                cursor: pointer;
                color: #94a3b8;
                transition: all 0.18s ease;
            }
            .bid-env-tab.active {
                background: #1c2632;
                border-color: #4aa3b0;
                color: #f8fafc;
            }
            .bid-env-tab.done .bid-env-tab-num {
                color: #5eead4;
            }
            .bid-env-tab-num {
                display: block;
                font-size: 0.7rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.04em;
                color: #7ec4ce;
                margin-bottom: 0.15rem;
            }
            .bid-env-tab-lbl {
                font-size: 0.85rem;
                font-weight: 600;
            }
            .bid-story-card {
                background: #1b222c;
                border: 1px solid rgba(203, 213, 225, 0.12);
                border-left: 3px solid #2b6e78;
                border-radius: 14px;
                padding: 1.1rem 1.25rem;
                margin-bottom: 1.2rem;
            }
            .bid-story-head {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 0.75rem;
                margin-bottom: 0.5rem;
            }
            .bid-story-text {
                margin: 0;
                font-size: 1.05rem;
                line-height: 1.7;
                color: #f1f5f9;
            }
            .bid-story-en {
                margin: 0.5rem 0 0;
                font-size: 0.88rem;
                color: #94a3b8;
                font-style: italic;
            }
            .bid-hl {
                background: rgba(126, 196, 206, 0.2);
                color: #e0f7fa;
                padding: 0.05rem 0.32rem;
                border-radius: 6px;
                font-weight: 600;
            }
            .bid-audio-btn {
                background: rgba(43, 110, 120, 0.3);
                border: 1px solid rgba(126, 196, 206, 0.4);
                color: #e2e8f0;
                border-radius: 999px;
                padding: 0.35rem 0.8rem;
                font-size: 0.8rem;
                font-weight: 600;
                cursor: pointer;
                flex-shrink: 0;
            }
            .bid-audio-btn:hover {
                background: rgba(43, 110, 120, 0.55);
            }
            .bid-step-card {
                background: #10151c;
                border: 1px solid rgba(203, 213, 225, 0.12);
                border-radius: 14px;
                padding: 1.1rem 1.2rem;
                margin-bottom: 0.95rem;
            }
            .bid-step-card.locked {
                opacity: 0.42;
                pointer-events: none;
            }
            .bid-step-tag {
                font-size: 0.72rem;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: #7ec4ce;
                margin-bottom: 0.55rem;
            }
            .bid-chat-line {
                background: #1c2430;
                border-radius: 12px;
                padding: 0.7rem 0.95rem;
                margin-bottom: 0.75rem;
                font-size: 0.98rem;
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 0.6rem;
            }
            .bid-chat-reply {
                background: rgba(45, 212, 191, 0.1);
                border: 1px solid rgba(45, 212, 191, 0.32);
                color: #ccfbf1;
                border-radius: 12px;
                padding: 0.7rem 0.95rem;
                margin-top: 0.75rem;
                font-size: 0.95rem;
            }
            .bid-template-row {
                font-size: 1.05rem;
                color: #f8fafc;
                margin-bottom: 0.75rem;
                line-height: 1.6;
            }
            .bid-blank {
                display: inline-block;
                min-width: 72px;
                padding: 0.1rem 0.55rem;
                border-bottom: 2px dashed #7ec4ce;
                color: #7ec4ce;
                font-weight: 700;
                text-align: center;
            }
            .bid-blank.filled {
                border-bottom-style: solid;
                border-color: #2dd4bf;
                color: #5eead4;
            }
            .bid-options {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
            }
            .bid-opt-btn {
                background: #1b2430;
                color: #f1f5f9;
                border: 1px solid rgba(203, 213, 225, 0.22);
                border-radius: 10px;
                padding: 0.5rem 0.95rem;
                font-size: 0.94rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.15s ease;
            }
            .bid-opt-btn:hover {
                border-color: #7ec4ce;
                background: #233040;
            }
            .bid-opt-btn.correct {
                background: rgba(45, 212, 191, 0.22);
                border-color: #2dd4bf;
                color: #ccfbf1;
            }
            .bid-opt-btn.wrong {
                background: rgba(248, 113, 113, 0.18);
                border-color: #f87171;
                color: #fecaca;
            }
            .bid-slots {
                display: flex;
                flex-wrap: wrap;
                gap: 0.45rem;
                min-height: 44px;
                padding: 0.55rem;
                border: 1px dashed rgba(126, 196, 206, 0.35);
                border-radius: 10px;
                margin-bottom: 0.65rem;
                background: rgba(15, 23, 42, 0.55);
            }
            .bid-say-box {
                background: #1b222c;
                border-radius: 12px;
                padding: 0.95rem 1.1rem;
                text-align: center;
                margin-bottom: 0.75rem;
            }
            .bid-say-sentence {
                font-size: 1.2rem;
                font-weight: 700;
                color: #f8fafc;
                margin-bottom: 0.25rem;
            }
            .bid-primary-btn {
                background: #2b6e78;
                color: #f8fafc;
                border: none;
                border-radius: 10px;
                padding: 0.6rem 1.15rem;
                font-size: 0.92rem;
                font-weight: 700;
                cursor: pointer;
            }
            .bid-primary-btn:hover {
                background: #368490;
            }
            .bid-secondary-btn {
                background: transparent;
                color: #cbd5e1;
                border: 1px solid rgba(203, 213, 225, 0.25);
                border-radius: 10px;
                padding: 0.55rem 1rem;
                font-size: 0.88rem;
                font-weight: 600;
                cursor: pointer;
            }
            .bid-pocket-list {
                display: grid;
                gap: 0.55rem;
                margin-top: 0.8rem;
            }
            .bid-pocket-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 0.75rem;
                background: #1b222c;
                border: 1px solid rgba(126, 196, 206, 0.22);
                border-radius: 12px;
                padding: 0.7rem 0.95rem;
            }
            .bid-own-preview {
                background: rgba(45, 212, 191, 0.12);
                border: 1px solid rgba(45, 212, 191, 0.35);
                border-radius: 12px;
                padding: 0.85rem 1rem;
                margin-top: 0.85rem;
                font-size: 1.04rem;
                color: #f8fafc;
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 0.75rem;
            }
        `;
        document.head.appendChild(style);
    }

    const state = {
        activeIdx: 0, // 0, 1, 2 = environments, 3 = Din egen sætning + lommekort
        showEn: false,
        progress: loadProgress(),
        envStepState: {} // per env id: { aDone, bDone, cDone, bSelected: [] }
    };

    function getEnvState(envId) {
        if (!state.envStepState[envId]) {
            const alreadyDone = state.progress.doneEnvs.includes(envId);
            state.envStepState[envId] = {
                aDone: alreadyDone,
                bDone: alreadyDone,
                cDone: alreadyDone,
                bSelected: []
            };
        }
        return state.envStepState[envId];
    }

    function markEnvComplete(envId) {
        if (!state.progress.doneEnvs.includes(envId)) {
            state.progress.doneEnvs.push(envId);
            saveProgress(state.progress);
        }
    }

    function getUnlockedWordSet() {
        const unlocked = new Set();
        ENVIRONMENTS.forEach((env) => {
            if (state.progress.doneEnvs.includes(env.id)) {
                env.unlockedWords.forEach((w) => unlocked.add(w));
            }
        });
        return unlocked;
    }

    function render() {
        container.innerHTML = '';
        const root = document.createElement('div');
        root.className = 'bid-root';

        const unlocked = getUnlockedWordSet();

        // Top header
        const topRow = document.createElement('div');
        topRow.className = 'bid-top-row';
        topRow.innerHTML = `
            <div>
                <div class="bid-kicker">Brug dem i dag · Fra «En kort historie» til rigtig samtale</div>
                <h2 class="bid-title">7 nøgleord i 3 sproglige omgivelser</h2>
                <p class="bid-subtitle">Hver omgivelse bygger direkte videre på de enkle historier fra <strong>En kort historie</strong> — nu i levende, hverdagsklare dialoger.</p>
            </div>
        `;
        const supBtn = document.createElement('button');
        supBtn.type = 'button';
        supBtn.className = `bid-support-btn ${state.showEn ? 'on' : ''}`;
        supBtn.textContent = state.showEn ? 'Støtte (EN): Til' : 'Kun dansk';
        supBtn.onclick = () => {
            state.showEn = !state.showEn;
            render();
        };
        topRow.appendChild(supBtn);
        root.appendChild(topRow);

        // Ord-rygsæk
        const bp = document.createElement('div');
        bp.className = 'bid-backpack';
        bp.innerHTML = `
            <div class="bid-backpack-head">
                <span><strong>Din ord-rygsæk</strong> fra Hjemmet & Køkkenet (klik for lyd)</span>
                <span>${unlocked.size} / ${BACKPACK_WORDS.length} brugt i dag</span>
            </div>
        `;
        const pillsWrap = document.createElement('div');
        pillsWrap.className = 'bid-backpack-pills';
        BACKPACK_WORDS.forEach((w) => {
            const pBtn = document.createElement('button');
            pBtn.type = 'button';
            pBtn.className = `bid-bp-word ${unlocked.has(w.id) ? 'unlocked' : ''}`;
            pBtn.innerHTML = `${unlocked.has(w.id) ? '✓ ' : ''}${w.da}${state.showEn ? ` <span style="opacity:.7;font-weight:400;">(${w.en})</span>` : ''}`;
            pBtn.onclick = () => speakDanish(w.da);
            pillsWrap.appendChild(pBtn);
        });
        bp.appendChild(pillsWrap);
        root.appendChild(bp);

        // 4-trins navigation (3 omgivelser + Lommekort)
        const nav = document.createElement('div');
        nav.className = 'bid-env-nav';
        const navItems = [
            { idx: 0, num: '1 · Hjemme', lbl: 'I køkkenet', done: state.progress.doneEnvs.includes('hjemme') },
            { idx: 1, num: '2 · På café', lbl: 'Bestil & spørg', done: state.progress.doneEnvs.includes('cafe') },
            { idx: 2, num: '3 · Venner', lbl: 'Aftensmad', done: state.progress.doneEnvs.includes('venner') },
            { idx: 3, num: '4 · Dit dansk', lbl: 'Lommekort', done: Boolean(state.progress.ownSentence) }
        ];
        navItems.forEach((item) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `bid-env-tab ${state.activeIdx === item.idx ? 'active' : ''} ${item.done ? 'done' : ''}`;
            b.innerHTML = `<span class="bid-env-tab-num">${item.done ? '✓ ' : ''}${item.num}</span><span class="bid-env-tab-lbl">${item.lbl}</span>`;
            b.onclick = () => {
                state.activeIdx = item.idx;
                render();
            };
            nav.appendChild(b);
        });
        root.appendChild(nav);

        if (state.activeIdx < 3) {
            renderEnvironment(root, ENVIRONMENTS[state.activeIdx]);
        } else {
            renderSummaryAndOwnSentence(root);
        }

        container.appendChild(root);
    }

    function renderEnvironment(root, env) {
        const es = getEnvState(env.id);

        // Bro til "En kort historie"
        const bridgeBar = document.createElement('div');
        bridgeBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;background:#0f1318;border:1px solid rgba(126,196,206,0.22);border-radius:12px;padding:0.65rem 0.95rem;margin-bottom:0.85rem;';
        bridgeBar.innerHTML = `
            <div style="font-size:0.82rem;color:#94a3b8;line-height:1.45;">
                <span style="color:#7ec4ce;font-weight:700;">Fra «En kort historie» (${env.sourceStoryTitle}):</span><br/>
                <span style="color:#cbd5e1;font-style:italic;">»${env.sourceStoryQuote}«</span>
            </div>
        `;
        if (typeof onOpenStory === 'function') {
            const backStoryBtn = document.createElement('button');
            backStoryBtn.type = 'button';
            backStoryBtn.className = 'bid-secondary-btn';
            backStoryBtn.style.cssText = 'padding:0.35rem 0.75rem;font-size:0.78rem;white-space:nowrap;';
            backStoryBtn.textContent = '← Læs i «En kort historie»';
            backStoryBtn.onclick = () => onOpenStory(env.sourceStoryIdx);
            bridgeBar.appendChild(backStoryBtn);
        }
        root.appendChild(bridgeBar);

        // Lille historie-kort
        const storyCard = document.createElement('div');
        storyCard.className = 'bid-story-card';
        storyCard.innerHTML = `
            <div class="bid-story-head">
                <div>
                    <div class="bid-kicker" style="margin:0;">${state.showEn ? env.badgeEn : env.badgeDa}</div>
                    <strong style="font-size:1.08rem;color:#f8fafc;">${env.titleDa}</strong>
                </div>
                <button type="button" class="bid-audio-btn" id="bid-story-audio">🔊 Hør historien</button>
            </div>
            <p class="bid-story-text">${highlightText(env.storyDa, env.highlights)}</p>
            ${state.showEn ? `<p class="bid-story-en">${env.storyEn}</p>` : ''}
        `;
        storyCard.querySelector('#bid-story-audio').onclick = () => speakDanish(env.storyDa);
        root.appendChild(storyCard);

        // --- TRIN A: Klik ét ord ind (90 % hjælp) ---
        const cardA = document.createElement('div');
        cardA.className = 'bid-step-card';
        cardA.innerHTML = `
            <div class="bid-step-tag">Trin 1 · Sæt ét ord ind</div>
            <div class="bid-chat-line">
                <div><strong>${env.stepA.partner}:</strong> »${env.stepA.partnerLine}«${state.showEn ? `<div style="font-size:0.82rem;color:#94a3b8;margin-top:2px;">${env.stepA.partnerLineEn}</div>` : ''}</div>
                <button type="button" class="bid-audio-btn" id="bid-a-listen">🔊</button>
            </div>
            <div class="bid-template-row">
                <strong>Dig:</strong> »${env.stepA.templateBefore}<span class="bid-blank ${es.aDone ? 'filled' : ''}" id="bid-a-blank">${es.aDone ? env.stepA.correct : '___'}</span>${env.stepA.templateAfter}«
            </div>
        `;
        cardA.querySelector('#bid-a-listen').onclick = () => speakDanish(env.stepA.partnerLine);

        const optsA = document.createElement('div');
        optsA.className = 'bid-options';
        env.stepA.options.forEach((opt) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `bid-opt-btn ${es.aDone && opt === env.stepA.correct ? 'correct' : ''}`;
            btn.textContent = opt;
            btn.disabled = es.aDone;
            btn.onclick = () => {
                if (opt === env.stepA.correct) {
                    es.aDone = true;
                    speakDanish(env.stepA.fullSentence);
                    render();
                } else {
                    btn.classList.add('wrong');
                    setTimeout(() => btn.classList.remove('wrong'), 550);
                }
            };
            optsA.appendChild(btn);
        });
        cardA.appendChild(optsA);

        if (es.aDone) {
            const rep = document.createElement('div');
            rep.className = 'bid-chat-reply';
            rep.innerHTML = `<strong>${env.stepA.partner}:</strong> »${env.stepA.reply}«`;
            cardA.appendChild(rep);
        }
        root.appendChild(cardA);

        // --- TRIN B: Klik 3 korte brikker på plads (50 % hjælp) ---
        const cardB = document.createElement('div');
        cardB.className = `bid-step-card ${es.aDone ? '' : 'locked'}`;
        cardB.innerHTML = `
            <div class="bid-step-tag">Trin 2 · Sæt 3 små dele sammen</div>
            <div class="bid-chat-line">
                <div><strong>${env.stepB.partner}:</strong> »${env.stepB.partnerLine}«${state.showEn ? `<div style="font-size:0.82rem;color:#94a3b8;margin-top:2px;">${env.stepB.partnerLineEn}</div>` : ''}</div>
                <button type="button" class="bid-audio-btn" id="bid-b-listen">🔊</button>
            </div>
            <div style="font-size:0.88rem;color:#94a3b8;margin-bottom:0.55rem;">${state.showEn ? env.stepB.promptEn : env.stepB.promptDa}</div>
        `;
        cardB.querySelector('#bid-b-listen').onclick = () => speakDanish(env.stepB.partnerLine);

        const slotsDiv = document.createElement('div');
        slotsDiv.className = 'bid-slots';
        const placed = es.bDone ? env.stepB.chunks : es.bSelected;
        if (placed.length === 0) {
            slotsDiv.innerHTML = `<span style="color:#64748b;font-size:0.85rem;align-self:center;">Klik på de 3 brikker herunder i rækkefølge...</span>`;
        } else {
            placed.forEach((chunkText, idx) => {
                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = `bid-opt-btn ${es.bDone ? 'correct' : ''}`;
                chip.textContent = chunkText;
                chip.disabled = es.bDone;
                chip.onclick = () => {
                    es.bSelected.splice(idx, 1);
                    render();
                };
                slotsDiv.appendChild(chip);
            });
        }
        cardB.appendChild(slotsDiv);

        if (!es.bDone) {
            const bankDiv = document.createElement('div');
            bankDiv.className = 'bid-options';
            const orderedChunks = env.stepB.shuffle.map((i) => env.stepB.chunks[i]);
            orderedChunks.forEach((chunkText) => {
                if (es.bSelected.includes(chunkText)) return;
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'bid-opt-btn';
                btn.textContent = chunkText;
                btn.onclick = () => {
                    es.bSelected.push(chunkText);
                    if (es.bSelected.length === env.stepB.chunks.length) {
                        const isRight = es.bSelected.every((c, idx) => c === env.stepB.chunks[idx]);
                        if (isRight) {
                            es.bDone = true;
                            speakDanish(env.stepB.fullSentence);
                        } else {
                            setTimeout(() => {
                                es.bSelected = [];
                                render();
                            }, 550);
                        }
                    }
                    render();
                };
                bankDiv.appendChild(btn);
            });
            cardB.appendChild(bankDiv);
        } else {
            const repB = document.createElement('div');
            repB.className = 'bid-chat-reply';
            repB.innerHTML = `<strong>${env.stepB.partner}:</strong> »${env.stepB.reply}«`;
            cardB.appendChild(repB);
        }
        root.appendChild(cardB);

        // --- TRIN C: Lyt og sig den højt (kropslig forankring) ---
        const cardC = document.createElement('div');
        cardC.className = `bid-step-card ${es.bDone ? '' : 'locked'}`;
        cardC.innerHTML = `
            <div class="bid-step-tag">Trin 3 · Sig den højt</div>
            <div style="font-size:0.88rem;color:#94a3b8;margin-bottom:0.65rem;">${state.showEn ? env.stepC.promptEn : env.stepC.promptDa}</div>
            <div class="bid-say-box">
                <div class="bid-say-sentence">»${env.stepC.sentence}«</div>
                ${state.showEn ? `<div style="font-size:0.85rem;color:#94a3b8;">${env.stepC.sentenceEn}</div>` : ''}
            </div>
        `;
        const actionsC = document.createElement('div');
        actionsC.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.55rem;justify-content:center;';

        const listenC = document.createElement('button');
        listenC.type = 'button';
        listenC.className = 'bid-secondary-btn';
        listenC.textContent = '🔊 Hør sætningen';
        listenC.onclick = () => speakDanish(env.stepC.sentence);
        actionsC.appendChild(listenC);

        const SpeechRec = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
        const micStatus = document.createElement('div');
        micStatus.style.cssText = 'text-align:center;font-size:0.85rem;color:#94a3b8;margin-top:0.6rem;min-height:1.2rem;';

        if (SpeechRec && !es.cDone) {
            const micBtn = document.createElement('button');
            micBtn.type = 'button';
            micBtn.className = 'bid-primary-btn';
            micBtn.textContent = '🎤 Prøv med mikrofon';
            micBtn.onclick = () => {
                try {
                    const rec = new SpeechRec();
                    rec.lang = 'da-DK';
                    micStatus.textContent = 'Lytter... sig sætningen nu';
                    rec.onresult = (e) => {
                        const spoken = e.results?.[0]?.[0]?.transcript || '';
                        micStatus.innerHTML = `Du sagde: <strong style="color:#5eead4;">»${spoken}«</strong>`;
                        es.cDone = true;
                        markEnvComplete(env.id);
                        setTimeout(() => render(), 900);
                    };
                    rec.onerror = () => {
                        micStatus.textContent = 'Mikrofonen hørte ikke noget — prøv igen eller klik "Jeg sagde den højt".';
                    };
                    rec.start();
                } catch {
                    micStatus.textContent = 'Brug knappen "Jeg sagde den højt".';
                }
            };
            actionsC.appendChild(micBtn);
        }

        if (!es.cDone) {
            const doneBtn = document.createElement('button');
            doneBtn.type = 'button';
            doneBtn.className = SpeechRec ? 'bid-secondary-btn' : 'bid-primary-btn';
            doneBtn.textContent = '✓ Jeg sagde den højt';
            doneBtn.onclick = () => {
                es.cDone = true;
                markEnvComplete(env.id);
                render();
            };
            actionsC.appendChild(doneBtn);
        }

        cardC.appendChild(actionsC);
        cardC.appendChild(micStatus);

        if (es.cDone) {
            const repC = document.createElement('div');
            repC.className = 'bid-chat-reply';
            repC.style.display = 'flex';
            repC.style.justifyContent = 'space-between';
            repC.style.alignItems = 'center';
            repC.style.flexWrap = 'wrap';
            repC.style.gap = '0.75rem';
            repC.innerHTML = `<span>✓ <strong>Reaktion:</strong> »${env.stepC.reply}«</span>`;
            const nextEnvBtn = document.createElement('button');
            nextEnvBtn.type = 'button';
            nextEnvBtn.className = 'bid-primary-btn';
            nextEnvBtn.textContent = state.activeIdx < 2 ? `Næste omgivelse (${state.activeIdx + 2}/3) →` : 'Se dit lommekort →';
            nextEnvBtn.onclick = () => {
                state.activeIdx++;
                render();
            };
            repC.appendChild(nextEnvBtn);
            cardC.appendChild(repC);
        }

        root.appendChild(cardC);
    }

    function renderSummaryAndOwnSentence(root) {
        // 1. Din egen sande sætning
        const ownCard = document.createElement('div');
        ownCard.className = 'bid-step-card';
        ownCard.innerHTML = `
            <div class="bid-step-tag">Din egen sande sætning</div>
            <p style="margin:0 0 0.85rem;color:#cbd5e1;font-size:0.96rem;">Klik på det, der passer på din egen hverdag:</p>
        `;

        const drinks = ['en kop kaffe', 'en kop te', 'et glas vand'];
        const places = ['bordet', 'vinduet', 'sofaen'];
        let chosenDrink = drinks[0];
        let chosenPlace = places[0];

        const row1 = document.createElement('div');
        row1.style.marginBottom = '0.7rem';
        row1.innerHTML = `<div style="font-size:0.82rem;color:#94a3b8;margin-bottom:0.35rem;">Hjemme hos mig drikker jeg tit...</div>`;
        const opts1 = document.createElement('div');
        opts1.className = 'bid-options';

        const row2 = document.createElement('div');
        row2.style.marginBottom = '0.7rem';
        row2.innerHTML = `<div style="font-size:0.82rem;color:#94a3b8;margin-bottom:0.35rem;">...ved:</div>`;
        const opts2 = document.createElement('div');
        opts2.className = 'bid-options';

        const preview = document.createElement('div');
        preview.className = 'bid-own-preview';

        function updateOwn() {
            const full = `Hjemme hos mig drikker jeg tit ${chosenDrink} ved ${chosenPlace}.`;
            state.progress.ownSentence = full;
            saveProgress(state.progress);

            opts1.innerHTML = '';
            drinks.forEach((d) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = `bid-opt-btn ${chosenDrink === d ? 'correct' : ''}`;
                b.textContent = d;
                b.onclick = () => { chosenDrink = d; updateOwn(); speakDanish(full); };
                opts1.appendChild(b);
            });

            opts2.innerHTML = '';
            places.forEach((p) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = `bid-opt-btn ${chosenPlace === p ? 'correct' : ''}`;
                b.textContent = p;
                b.onclick = () => { chosenPlace = p; updateOwn(); speakDanish(`Hjemme hos mig drikker jeg tit ${chosenDrink} ved ${p}.`); };
                opts2.appendChild(b);
            });

            preview.innerHTML = `<span>»<strong>${full}</strong>«</span>`;
            const hearBtn = document.createElement('button');
            hearBtn.type = 'button';
            hearBtn.className = 'bid-audio-btn';
            hearBtn.textContent = '🔊 Hør din sætning';
            hearBtn.onclick = () => speakDanish(full);
            preview.appendChild(hearBtn);
        }

        row1.appendChild(opts1);
        row2.appendChild(opts2);
        ownCard.appendChild(row1);
        ownCard.appendChild(row2);
        ownCard.appendChild(preview);
        updateOwn();
        root.appendChild(ownCard);

        // 2. Det kan du sige nu — Lommekort
        const pocketCard = document.createElement('div');
        pocketCard.className = 'bid-step-card';
        pocketCard.innerHTML = `
            <div class="bid-step-tag">Det kan du sige i dag · Lommekort</div>
            <p style="margin:0;color:#94a3b8;font-size:0.9rem;">4 helt basale hverdagssætninger, du har brugt på tværs af alle 3 omgivelser:</p>
        `;
        const list = document.createElement('div');
        list.className = 'bid-pocket-list';
        POCKET_SENTENCES.forEach((s) => {
            const item = document.createElement('div');
            item.className = 'bid-pocket-item';
            item.innerHTML = `
                <div>
                    <div style="font-weight:700;color:#f8fafc;font-size:0.98rem;">»${s.da}«</div>
                    ${state.showEn ? `<div style="font-size:0.82rem;color:#94a3b8;">${s.en}</div>` : ''}
                </div>
            `;
            const play = document.createElement('button');
            play.type = 'button';
            play.className = 'bid-audio-btn';
            play.textContent = '🔊';
            play.onclick = () => speakDanish(s.da);
            item.appendChild(play);
            list.appendChild(item);
        });
        pocketCard.appendChild(list);
        root.appendChild(pocketCard);
    }

    render();

    return {
        openEnvironment(envIdx) {
            if (envIdx >= 0 && envIdx <= 3) {
                state.activeIdx = envIdx;
                render();
            }
        }
    };
}
