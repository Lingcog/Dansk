/**
 * BestemthedFlowWorkshop.js
 *
 * Nordisk skifer-udgave af de to bedste træningsdele fra BestemthedView:
 *  1. Korte historier: Tekstflow i praksis (5 historier med inline ubestemt/bestemt valg + lyd)
 *  2. Prøv selv: Trin-for-trin bygger & Puslespil (rækkefølge fra ukendt → kendt + lyd)
 *
 * Integreret direkte i Station 1.3 (bestemthed) i GrammatikSansningView.js — nul emojis.
 */

const SVG_VOL = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
const SVG_CHECK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const SVG_ARROW = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
const SVG_REFRESH = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`;

function speakDa(text) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'da-DK';
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
}

const STORIES = [
    {
        id: 'kat_have',
        shortTitle: '1. Katten i haven',
        title: 'Katten i haven',
        lines: [
            { pre: 'I morges kiggede Peter ud af vinduet og så ', options: ['en kat', 'katten'], correct: 'en kat', post: ' i haven.', rule: 'Første gang emnet nævnes → ukendt for lytteren → ubestemt form (en kat).' },
            { pre: '', options: ['En kat', 'Katten'], correct: 'Katten', post: ' listede forsigtigt rundt mellem buskene.', rule: 'Nævnt igen → nu kendt for os begge → bestemt form (Katten).' },
            { pre: 'Pludselig stoppede ', options: ['en kat', 'katten'], correct: 'katten', post: ' op og fik øje på en mus.', rule: 'Stadig den samme kendte kat → bestemt form (katten).' }
        ],
        fullSentence: 'I morges kiggede Peter ud af vinduet og så en kat i haven. Katten listede forsigtigt rundt mellem buskene. Pludselig stoppede katten op og fik øje på en mus.'
    },
    {
        id: 'ny_cykel',
        shortTitle: '2. Den nye cykel',
        title: 'Den nye cykel',
        lines: [
            { pre: 'Sofie har lige købt ', options: ['en cykel', 'cyklen'], correct: 'en cykel', post: ' for at cykle i skole.', rule: 'Nyt emne introduceres → ubestemt form (en cykel).' },
            { pre: '', options: ['En cykel', 'Cyklen'], correct: 'Cyklen', post: ' er lysegrøn og har syv gear.', rule: 'Genoptaget → kendt emne → bestemt form (Cyklen).' },
            { pre: 'Hver morgen låser hun ', options: ['en cykel', 'cyklen'], correct: 'cyklen', post: ' op med sin nøgle.', rule: 'Den samme kendte cykel → bestemt form (cyklen).' }
        ],
        fullSentence: 'Sofie har lige købt en cykel for at cykle i skole. Cyklen er lysegrøn og har syv gear. Hver morgen låser hun cyklen op med sin nøgle.'
    },
    {
        id: 'kaffe_cafe',
        shortTitle: '3. Koppen på caféen',
        title: 'En kop kaffe på caféen',
        lines: [
            { pre: 'Morten sætter sig ved bordet og bestiller ', options: ['en kop', 'koppen'], correct: 'en kop', post: ' kaffe.', rule: 'Første bestilling → ukendt kop → ubestemt form (en kop).' },
            { pre: '', options: ['En kop', 'Koppen'], correct: 'Koppen', post: ' er helt varm, og kaffen dufter dejligt.', rule: 'Omtales igen → kendt kop → bestemt form (Koppen).' },
            { pre: 'Han drikker ', options: ['en kaffe', 'kaffen'], correct: 'kaffen', post: ' langsomt, mens han læser avis.', rule: 'Den kendte kaffe foran ham → bestemt form (kaffen).' }
        ],
        fullSentence: 'Morten sætter sig ved bordet og bestiller en kop kaffe. Koppen er helt varm, og kaffen dufter dejligt. Han drikker kaffen langsomt, mens han læser avis.'
    },
    {
        id: 'hus_skov',
        shortTitle: '4. Huset ved skoven',
        title: 'Huset ved skoven',
        lines: [
            { pre: 'På vores gåtur kom vi forbi ', options: ['et hus', 'huset'], correct: 'et hus', post: ' ude i skoven.', rule: 'Nyt syn for første gang → ubestemt form (et hus).' },
            { pre: '', options: ['Et hus', 'Huset'], correct: 'Huset', post: ' havde en rød dør og hvide vinduer.', rule: 'Kendt hus → bestemt form (Huset).' },
            { pre: 'Rundt om ', options: ['et hus', 'huset'], correct: 'huset', post: ' voksede der vilde blomster.', rule: 'Stadig det samme kendte hus → bestemt form (huset).' }
        ],
        fullSentence: 'På vores gåtur kom vi forbi et hus ude i skoven. Huset havde en rød dør og hvide vinduer. Rundt om huset voksede der vilde blomster.'
    },
    {
        id: 'brev_postkasse',
        shortTitle: '5. Brevet i postkassen',
        title: 'Brevet i postkassen',
        lines: [
            { pre: 'I eftermiddags fandt Lars ', options: ['et brev', 'brevet'], correct: 'et brev', post: ' i postkassen.', rule: 'Nyt brev fundet → ubestemt form (et brev).' },
            { pre: 'Han åbnede forsigtigt ', options: ['et brev', 'brevet'], correct: 'brevet', post: ' med en lille kniv.', rule: 'Kendt brev → bestemt form (brevet).' },
            { pre: '', options: ['Et brev', 'Brevet'], correct: 'Brevet', post: ' indeholdt en fin hilsen fra hans ven.', rule: 'Kendt brev → bestemt form (Brevet).' }
        ],
        fullSentence: 'I eftermiddags fandt Lars et brev i postkassen. Han åbnede forsigtigt brevet med en lille kniv. Brevet indeholdt en fin hilsen fra hans ven.'
    }
];

const NOUN_PRESETS = [
    { ubestemt: 'en kat', bestemt: 'Katten', follow: 'er meget legesyg' },
    { ubestemt: 'en hund', bestemt: 'Hunden', follow: 'logrer med halen' },
    { ubestemt: 'en bil', bestemt: 'Bilen', follow: 'kører hurtigt' },
    { ubestemt: 'et hus', bestemt: 'Huset', follow: 'har en stor have' },
    { ubestemt: 'et æble', bestemt: 'Æblet', follow: 'smager rigtig sødt' },
    { ubestemt: 'en cykel', bestemt: 'Cyklen', follow: 'står låst foran døren' }
];

const INTROS = ['Jeg har set', 'Der holder', 'Vi købte', 'Han fandt'];

const PUZZLES = [
    {
        prompt: 'Saml tekstflowet: Katten i haven',
        scrambled: ['i haven.', 'Katten', 'en kat', 'Der sidder', 'er', 'meget sød.'],
        correct: ['Der sidder', 'en kat', 'i haven.', 'Katten', 'er', 'meget sød.']
    },
    {
        prompt: 'Saml tekstflowet: Den røde bil',
        scrambled: ['Bilen', 'en bil.', 'Vi så', 'er', 'helt rød.'],
        correct: ['Vi så', 'en bil.', 'Bilen', 'er', 'helt rød.']
    },
    {
        prompt: 'Saml tekstflowet: Det lækre æble',
        scrambled: ['Æblet', 'spiser', 'Han', 'et æble.', 'smager godt.'],
        correct: ['Han', 'spiser', 'et æble.', 'Æblet', 'smager godt.']
    },
    {
        prompt: 'Saml tekstflowet: Den hurtige cykel',
        scrambled: ['Cyklen', 'har lånt', 'Mette', 'kører hurtigt.', 'en cykel.'],
        correct: ['Mette', 'har lånt', 'en cykel.', 'Cyklen', 'kører hurtigt.']
    }
];

function ensureFlowStyles() {
    if (document.getElementById('dks-bflow-styles')) return;
    const s = document.createElement('style');
    s.id = 'dks-bflow-styles';
    s.textContent = `
        .bfw-box {
            background:#0f151d; border:1px solid rgba(126,196,206,0.3);
            border-radius:12px; padding:1.1rem 1.2rem; margin-bottom:1rem;
        }
        .bfw-kicker { font-size:0.74rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#7ec4ce; margin-bottom:0.55rem; }
        .bfw-row { display:flex; flex-wrap:wrap; gap:0.42rem; align-items:center; }
        .bfw-line {
            background:#151a21; border:1px solid rgba(203,213,225,0.12);
            border-radius:10px; padding:0.75rem 0.9rem; margin-bottom:0.55rem;
            font-size:0.97rem; color:#f1f5f9; line-height:1.75;
        }
        .bfw-inline-grp { display:inline-flex; gap:0.28rem; vertical-align:baseline; margin:0 0.2rem; }
        .bfw-inline-btn {
            background:#1a212b; color:#e2e8f0; border:1px solid rgba(203,213,225,0.22);
            border-radius:7px; padding:0.18rem 0.58rem; font-size:0.9rem; font-weight:700;
            cursor:pointer; transition:all 0.14s;
        }
        .bfw-inline-btn:hover { border-color:#7ec4ce; color:#ffffff; }
        .bfw-inline-btn.is-ok { background:rgba(74,222,128,0.2); border-color:#4ade80; color:#dcfce7; }
        .bfw-inline-btn.is-bad { background:rgba(248,113,113,0.2); border-color:#f87171; color:#fee2e2; }
        .bfw-rule { font-size:0.83rem; color:#94a3b8; margin-top:0.35rem; line-height:1.45; }
        .bfw-rule.is-ok { color:#86efac; }
        .bfw-rule.is-bad { color:#fca5a5; }
        .bfw-live-card {
            background:#151a21; border:1px solid rgba(126,196,206,0.25);
            border-radius:11px; padding:1rem 1.1rem; margin-top:0.85rem;
        }
        .bfw-live-sent { font-size:1.12rem; font-weight:700; color:#f8fafc; line-height:1.5; margin:0.35rem 0 0.7rem; }
        .bfw-amber { color:#fbbf24; }
        .bfw-green { color:#4ade80; }
        .bfw-tag {
            display:inline-block; padding:0.2rem 0.6rem; border-radius:999px;
            font-size:0.78rem; font-weight:700;
        }
        .bfw-tag.amber { background:rgba(251,191,36,0.14); border:1px solid rgba(251,191,36,0.35); color:#fde68a; }
        .bfw-tag.green { background:rgba(74,222,128,0.14); border:1px solid rgba(74,222,128,0.35); color:#86efac; }
        .bfw-slots {
            display:flex; flex-wrap:wrap; gap:0.42rem; min-height:46px;
            background:#151a21; border:1px dashed rgba(126,196,206,0.35);
            border-radius:10px; padding:0.65rem; margin:0.65rem 0;
        }
        .bfw-slot {
            min-width:44px; padding:0.38rem 0.72rem; border-radius:8px;
            font-size:0.88rem; font-weight:700; text-align:center;
            background:#1a212b; border:1px solid rgba(203,213,225,0.16); color:#64748b;
        }
        .bfw-slot.filled {
            background:#2b6e78; border-color:#3d8b96; color:#f8fafc; cursor:pointer;
        }
        .bfw-word {
            background:#1a212b; color:#f1f5f9; border:1px solid rgba(203,213,225,0.2);
            border-radius:8px; padding:0.42rem 0.82rem; font-size:0.88rem; font-weight:700; cursor:pointer;
        }
        .bfw-word:hover:not(:disabled) { border-color:#7ec4ce; background:#232d3b; }
        .bfw-word:disabled { opacity:0.32; cursor:default; }
    `;
    document.head.appendChild(s);
}

export function renderBestemthedStories(container) {
    ensureFlowStyles();
    let storyIdx = 0;
    const picks = {};

    function draw() {
        container.innerHTML = '';
        const st = STORIES[storyIdx];
        const box = document.createElement('div');
        box.className = 'bfw-box';
        box.innerHTML = `<div class="bfw-kicker">Korte historier · Tekstflow i praksis (${storyIdx + 1} / ${STORIES.length})</div>`;

        // Story selector pills
        const nav = document.createElement('div');
        nav.className = 'bfw-row';
        nav.style.marginBottom = '0.85rem';
        STORIES.forEach((item, idx) => {
            const allOk = item.lines.every((ln, lIdx) => picks[`${item.id}_${lIdx}`] === ln.correct);
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `dks-path-btn ${idx === storyIdx ? 'is-active' : ''} ${allOk ? 'is-done' : ''}`;
            b.innerHTML = `${allOk ? SVG_CHECK : ''}<span>${item.shortTitle}</span>`;
            b.onclick = () => { storyIdx = idx; draw(); };
            nav.appendChild(b);
        });
        box.appendChild(nav);

        // Story lines
        st.lines.forEach((ln, lIdx) => {
            const key = `${st.id}_${lIdx}`;
            const chosen = picks[key];
            const isOk = chosen === ln.correct;
            const lineEl = document.createElement('div');
            lineEl.className = 'bfw-line';
            lineEl.innerHTML = `
                <span>${ln.pre}</span><span class="bfw-inline-grp">${ln.options.map((opt) => {
                    let cls = 'bfw-inline-btn';
                    if (chosen) {
                        if (opt === chosen) cls += isOk ? ' is-ok' : ' is-bad';
                        else if (!isOk && opt === ln.correct) cls += ' is-ok';
                    }
                    return `<button type="button" class="${cls}" data-opt="${opt}">${opt}</button>`;
                }).join('')}</span><span>${ln.post}</span>
                ${chosen ? `<div class="bfw-rule ${isOk ? 'is-ok' : 'is-bad'}">${isOk ? 'Rigtigt: ' : 'Tjek reglen: '}${ln.rule}</div>` : ''}
            `;
            lineEl.querySelectorAll('[data-opt]').forEach((btn) => {
                btn.onclick = () => {
                    picks[key] = btn.dataset.opt;
                    draw();
                };
            });
            box.appendChild(lineEl);
        });

        // Bottom actions
        const acts = document.createElement('div');
        acts.className = 'bfw-row';
        acts.style.marginTop = '0.75rem';
        acts.style.justifyContent = 'space-between';

        const listenBtn = document.createElement('button');
        listenBtn.type = 'button';
        listenBtn.className = 'dks-btn-ghost';
        listenBtn.innerHTML = `${SVG_VOL}<span>Lyt til historien</span>`;
        listenBtn.onclick = () => speakDa(st.fullSentence);
        acts.appendChild(listenBtn);

        if (storyIdx + 1 < STORIES.length) {
            const nxt = document.createElement('button');
            nxt.type = 'button';
            nxt.className = 'dks-btn-primary';
            nxt.innerHTML = `<span>Næste historie</span>${SVG_ARROW}`;
            nxt.onclick = () => { storyIdx += 1; draw(); };
            acts.appendChild(nxt);
        }
        box.appendChild(acts);
        container.appendChild(box);
    }

    draw();
}

export function renderBestemthedBuilderPuzzle(container) {
    ensureFlowStyles();
    let mode = 'builder'; // 'builder' | 'puzzle'
    let intro = INTROS[0];
    let noun = NOUN_PRESETS[0];
    let puzIdx = 0;
    let slots = new Array(PUZZLES[0].correct.length).fill(null);
    const donePuzzles = new Set();

    function setPuzzle(idx) {
        puzIdx = idx;
        slots = new Array(PUZZLES[idx].correct.length).fill(null);
        draw();
    }

    function draw() {
        container.innerHTML = '';
        const box = document.createElement('div');
        box.className = 'bfw-box';
        box.innerHTML = `<div class="bfw-kicker">Prøv selv · Bygger &amp; puslespil</div>`;

        // Sub-tabs: Bygger | Puslespil
        const tabs = document.createElement('div');
        tabs.className = 'bfw-row';
        tabs.style.marginBottom = '0.9rem';

        const bTab = document.createElement('button');
        bTab.type = 'button';
        bTab.className = `dks-path-btn ${mode === 'builder' ? 'is-active' : ''}`;
        bTab.textContent = 'Trin-for-trin bygger';
        bTab.onclick = () => { mode = 'builder'; draw(); };

        const pTab = document.createElement('button');
        pTab.type = 'button';
        pTab.className = `dks-path-btn ${mode === 'puzzle' ? 'is-active' : ''}`;
        pTab.textContent = `Puslespil (${PUZZLES.length} opgaver)`;
        pTab.onclick = () => { mode = 'puzzle'; draw(); };

        tabs.appendChild(bTab);
        tabs.appendChild(pTab);
        box.appendChild(tabs);

        if (mode === 'builder') {
            const sec1 = document.createElement('div');
            sec1.style.marginBottom = '0.7rem';
            sec1.innerHTML = `<div style="font-size:0.84rem;font-weight:700;color:#cbd5e1;margin-bottom:0.4rem;">1. Vælg en start (1. gang → ubestemt):</div>`;
            const r1 = document.createElement('div');
            r1.className = 'bfw-row';
            INTROS.forEach((txt) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `dks-mode-btn ${txt === intro ? 'is-active' : ''}`;
                btn.style.padding = '0.35rem 0.78rem';
                btn.style.fontSize = '0.84rem';
                btn.textContent = txt;
                btn.onclick = () => { intro = txt; draw(); };
                r1.appendChild(btn);
            });
            sec1.appendChild(r1);
            box.appendChild(sec1);

            const sec2 = document.createElement('div');
            sec2.innerHTML = `<div style="font-size:0.84rem;font-weight:700;color:#cbd5e1;margin-bottom:0.4rem;">2. Vælg et emne:</div>`;
            const r2 = document.createElement('div');
            r2.className = 'bfw-row';
            NOUN_PRESETS.forEach((n) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `dks-mode-btn ${n.ubestemt === noun.ubestemt ? 'is-active' : ''}`;
                btn.style.padding = '0.35rem 0.78rem';
                btn.style.fontSize = '0.84rem';
                btn.textContent = n.ubestemt;
                btn.onclick = () => { noun = n; draw(); };
                r2.appendChild(btn);
            });
            sec2.appendChild(r2);
            box.appendChild(sec2);

            const live = document.createElement('div');
            live.className = 'bfw-live-card';
            live.innerHTML = `
                <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#94a3b8;">Dit tekstflow i praksis</div>
                <div class="bfw-live-sent">»${intro} <span class="bfw-amber">${noun.ubestemt}</span>. <span class="bfw-green">${noun.bestemt}</span> ${noun.follow}.«</div>
                <div class="bfw-row" style="margin-bottom:0.75rem;">
                    <span class="bfw-tag amber">1. gang: ${noun.ubestemt} (ukendt)</span>
                    <span style="color:#64748b;">→</span>
                    <span class="bfw-tag green">2. gang: ${noun.bestemt} (kendt)</span>
                </div>
            `;
            const listen = document.createElement('button');
            listen.type = 'button';
            listen.className = 'dks-btn-ghost';
            listen.innerHTML = `${SVG_VOL}<span>Hør sætningsparret</span>`;
            listen.onclick = () => speakDa(`${intro} ${noun.ubestemt}. ${noun.bestemt} ${noun.follow}.`);
            live.appendChild(listen);
            box.appendChild(live);
        } else {
            const task = PUZZLES[puzIdx];
            const pNav = document.createElement('div');
            pNav.className = 'bfw-row';
            pNav.style.marginBottom = '0.6rem';
            PUZZLES.forEach((_, idx) => {
                const isDone = donePuzzles.has(idx);
                const b = document.createElement('button');
                b.type = 'button';
                b.className = `dks-path-btn ${idx === puzIdx ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`;
                b.innerHTML = `${isDone ? SVG_CHECK : ''}<span>Opgave ${idx + 1}</span>`;
                b.onclick = () => setPuzzle(idx);
                pNav.appendChild(b);
            });
            box.appendChild(pNav);

            const title = document.createElement('div');
            title.style.cssText = 'font-size:0.95rem;font-weight:700;color:#f8fafc;margin-bottom:0.3rem;';
            title.textContent = task.prompt;
            box.appendChild(title);

            const slotsEl = document.createElement('div');
            slotsEl.className = 'bfw-slots';
            slots.forEach((word, sIdx) => {
                const el = document.createElement('button');
                el.type = 'button';
                el.className = `bfw-slot ${word ? 'filled' : ''}`;
                el.textContent = word || `${sIdx + 1}`;
                if (word) {
                    el.title = 'Klik for at fjerne';
                    el.onclick = () => { slots[sIdx] = null; draw(); };
                } else {
                    el.disabled = true;
                }
                slotsEl.appendChild(el);
            });
            box.appendChild(slotsEl);

            const bankEl = document.createElement('div');
            bankEl.className = 'bfw-row';
            task.scrambled.forEach((word) => {
                const placed = slots.includes(word);
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'bfw-word';
                btn.textContent = word;
                btn.disabled = placed;
                btn.onclick = () => {
                    const empty = slots.indexOf(null);
                    if (empty !== -1) {
                        slots[empty] = word;
                        draw();
                    }
                };
                bankEl.appendChild(btn);
            });
            box.appendChild(bankEl);

            if (!slots.includes(null)) {
                const ok = slots.every((w, i) => w === task.correct[i]);
                const sent = slots.join(' ');
                if (ok) donePuzzles.add(puzIdx);
                const fb = document.createElement('div');
                fb.className = `dks-fb ${ok ? 'ok' : 'bad'}`;
                fb.innerHTML = ok
                    ? `<strong>Rigtigt!</strong> »${sent}«`
                    : `<strong>Ikke helt endnu.</strong> Husk rækkefølgen: først ukendt (en/et) → derefter kendt (-en/-et).`;
                box.appendChild(fb);

                const actRow = document.createElement('div');
                actRow.className = 'bfw-row';
                actRow.style.marginTop = '0.65rem';
                if (ok) {
                    const lBtn = document.createElement('button');
                    lBtn.type = 'button';
                    lBtn.className = 'dks-btn-ghost';
                    lBtn.innerHTML = `${SVG_VOL}<span>Hør udtale</span>`;
                    lBtn.onclick = () => speakDa(sent);
                    actRow.appendChild(lBtn);

                    const nxt = document.createElement('button');
                    nxt.type = 'button';
                    nxt.className = 'dks-btn-primary';
                    nxt.innerHTML = `<span>${puzIdx + 1 < PUZZLES.length ? 'Næste opgave' : 'Start forfra'}</span>${SVG_ARROW}`;
                    nxt.onclick = () => setPuzzle((puzIdx + 1) % PUZZLES.length);
                    actRow.appendChild(nxt);
                } else {
                    const retry = document.createElement('button');
                    retry.type = 'button';
                    retry.className = 'dks-btn-ghost';
                    retry.innerHTML = `${SVG_REFRESH}<span>Prøv igen</span>`;
                    retry.onclick = () => setPuzzle(puzIdx);
                    actRow.appendChild(retry);
                }
                box.appendChild(actRow);
            }
        }

        container.appendChild(box);
    }

    draw();
}
