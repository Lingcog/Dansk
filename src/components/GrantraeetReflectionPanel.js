/**
 * GrantraeetReflectionPanel.js
 * Afslutningsflade i 3. del af Grantræet: "Spørgsmål du kan tænke over".
 * 4 refleksionsspørgsmål forankret i træets handlinger og tanker, stilladseret
 * med 4 farvekodede brik-bokse + tomme skrivefelter (egne linjer) + støttesprog
 * i mindre skrift under den danske tekst — uden oplæsning.
 */

import { getLang } from '../utils/i18n.js';
import { getGrantraeetUi, getGrantraeetReflection } from '../utils/grantraeet_translations.js';

const REFLECTION_QUESTIONS = [
    {
        num: 1,
        theme: 'Ambition vs. nærvær · Del 1',
        themeEn: 'Ambition vs. presence · Part 1',
        q: 'Grantræet tænker ikke på solen og luften, fordi det hele tiden vil være større og videre. Kender du det selv — eller er det faktisk også godt at ville noget mere?',
        qEn: 'The tree ignores **solen** and **luften** because it always wants more. Do you recognize this yourself — or is it actually good to want something more?',
        slots: [
            {
                label: '1 · Din vinkel',
                labelEn: 'Your angle',
                color: '1',
                chips: [
                    { da: 'Jeg kan godt genkende træet, fordi', en: 'I can relate to the tree, because' },
                    { da: 'Jeg er faktisk lidt uenig med eventyret, for', en: 'I actually disagree a bit with the fairy tale, because' },
                    { da: 'I min hverdag sker det tit, at', en: 'In my everyday life it often happens that' },
                    { da: 'På den ene side forstår jeg træet, men', en: 'On the one hand I understand the tree, but' },
                    { da: 'For mig handler det ikke kun om at vente, for', en: 'For me it is not only about waiting, because' }
                ]
            },
            {
                label: '2 · Hvad der sker',
                labelEn: 'What happens',
                color: '2',
                chips: [
                    { da: 'jeg tænker mere på næste mål end på i dag', en: 'I think more about the next goal than about today' },
                    { da: 'man bliver nødt til at planlægge fremtiden', en: 'you have to plan for the future' },
                    { da: 'jeg glemmer at lægge mærke til de små ting', en: 'I forget to notice the small things' },
                    { da: 'drømme giver energi til at lære nyt', en: 'dreams give energy to learn new things' },
                    { da: 'jeg ofte har travlt med det næste skridt', en: 'I am often busy with the next step' }
                ]
            },
            {
                label: '3 · Nuance / konsekvens',
                labelEn: 'Nuance / consequence',
                color: '3',
                chips: [
                    { da: 'og så går tiden uden at man mærker den', en: 'and then time passes without you noticing it' },
                    { da: 'men uden mål står man også bare stille', en: 'but without goals you also just stand still' },
                    { da: 'selvom hverdagen egentlig er god nok', en: 'even though everyday life is actually good enough' },
                    { da: 'så det handler nok mest om en balance', en: 'so it is probably mostly about balance' },
                    { da: 'og man bliver sjældent helt tilfreds', en: 'and you rarely become completely satisfied' }
                ]
            },
            {
                label: '4 · Afrunding',
                labelEn: 'Closing thought',
                color: '4',
                chips: [
                    { da: '— især når man har travlt.', en: '— especially when you are busy.' },
                    { da: 'selvom det er lettere sagt end gjort.', en: 'even though it is easier said than done.' },
                    { da: 'i et samfund hvor man altid skal videre.', en: 'in a society where you always have to move on.' },
                    { da: 'og det kan være svært at stoppe op.', en: 'and it can be hard to pause.' },
                    { da: '(ingen ekstra)', en: '(no extra)' }
                ]
            }
        ],
        defaults: [0, 0, 3, 1]
    },
    {
        num: 2,
        theme: 'Pynt, status & andres blik · Del 2 → 3',
        themeEn: 'Status & how others see us · Part 2 → 3',
        q: 'Juleaften beundrer alle træet med lys og guldstjerne — men om foråret kalder den samme dreng det »det grimme, gamle juletræ«. Hvor meget lader vi andre bestemme, hvad vi er værd?',
        qEn: 'On Christmas Eve everyone admires **træet** — yet in spring the same boy calls it »det grimme, gamle juletræ«. How much do we let others decide what we are worth?',
        slots: [
            {
                label: '1 · Din vinkel',
                labelEn: 'Your angle',
                color: '1',
                chips: [
                    { da: 'Jeg tror, at de fleste mennesker', en: 'I think that most people' },
                    { da: 'Det er svært at være ligeglad, når', en: 'It is hard not to care when' },
                    { da: 'I dag ser man det tydeligt, fordi', en: 'Today you see this clearly, because' },
                    { da: 'For mig er det vigtigt at huske, at', en: 'For me it is important to remember that' },
                    { da: 'Ærligt talt kan jeg også selv mærke, at', en: 'Honestly I can also feel myself that' }
                ]
            },
            {
                label: '2 · Hvad der sker',
                labelEn: 'What happens',
                color: '2',
                chips: [
                    { da: 'lader sig påvirke meget af ros og kritik', en: 'are strongly affected by praise and criticism' },
                    { da: 'andre dømmer os efter udseende, tøj eller status', en: 'others judge us by appearance, clothes, or status' },
                    { da: 'popularitet og opmærksomhed forsvinder lige så hurtigt igen', en: 'popularity and attention disappear just as fast' },
                    { da: 'vi ofte sammenligner os med andre på sociale medier', en: 'we often compare ourselves with others on social media' },
                    { da: 'man bliver målt på, hvad man kan præstere lige nu', en: 'you are measured by what you can perform right now' }
                ]
            },
            {
                label: '3 · Nuance / konsekvens',
                labelEn: 'Nuance / consequence',
                color: '3',
                chips: [
                    { da: 'og så glemmer man, hvem man selv er', en: 'and then you forget who you really are' },
                    { da: 'men vi har også brug for at blive set af andre', en: 'but we also need to be seen by others' },
                    { da: 'selvom ydre pynt hurtigt mister sin værdi', en: 'even though outward shine quickly loses its value' },
                    { da: 'så selvværd ikke kun kan bygge på andres mening', en: 'so self-worth cannot rest only on others’ opinions' },
                    { da: 'og det skaber et stort pres i hverdagen', en: 'and it creates a lot of pressure in everyday life' }
                ]
            },
            {
                label: '4 · Afrunding',
                labelEn: 'Closing thought',
                color: '4',
                chips: [
                    { da: 'hvis man ikke passer på.', en: 'if you are not careful.' },
                    { da: 'især når man er ny et sted.', en: 'especially when you are new somewhere.' },
                    { da: 'men det tager tid at lære.', en: 'but it takes time to learn.' },
                    { da: 'ligesom med træet i gården.', en: 'just like with **træet** in the courtyard.' },
                    { da: '(ingen ekstra)', en: '(no extra)' }
                ]
            }
        ],
        defaults: [0, 0, 1, 0]
    },
    {
        num: 3,
        theme: 'Først når det er forbi · Del 3',
        themeEn: 'Only once it is over · Part 3',
        q: 'Først da træet fortæller musene om skoven og julen, tænker det: »Ja, det var faktisk dejlige tider.« Hvorfor opdager man tit først værdien af en periode, når den er forbi?',
        qEn: 'Only when telling **musene** about the past does it think: »Ja, det var faktisk dejlige tider.« Why do we often only see the value of a period once it is over?',
        slots: [
            {
                label: '1 · Din vinkel',
                labelEn: 'Your angle',
                color: '1',
                chips: [
                    { da: 'Jeg tror, det sker, fordi', en: 'I think it happens because' },
                    { da: 'Når man står midt i en periode,', en: 'When you are in the middle of a period,' },
                    { da: 'Det er meget menneskeligt, at', en: 'It is very human that' },
                    { da: 'I mit eget liv har jeg oplevet, at', en: 'In my own life I have experienced that' },
                    { da: 'Først når noget ændrer sig,', en: 'Only when something changes,' }
                ]
            },
            {
                label: '2 · Grund / mekanisme',
                labelEn: 'Reason / mechanism',
                color: '2',
                chips: [
                    { da: 'man tager hverdagen og trygheden for givet', en: 'you take everyday life and safety for granted' },
                    { da: 'man mest lægger mærke til det, der mangler', en: 'you mostly notice what is missing' },
                    { da: 'man har for travlt til rigtig at mærke det', en: 'you are too busy to really feel it' },
                    { da: 'man først har noget at sammenligne med bagefter', en: 'you only have something to compare it with afterwards' },
                    { da: 'man først ser helheden, når man fortæller om den', en: 'you only see the whole picture when you tell the story' }
                ]
            },
            {
                label: '3 · Nuance / perspektiv',
                labelEn: 'Nuance / perspective',
                color: '3',
                chips: [
                    { da: 'og bagefter husker man ofte de gode ting tydeligere', en: 'and afterwards you often remember the good parts more clearly' },
                    { da: 'selvom tiden måske også var svær, mens den stod på', en: 'even though that time may also have been hard while it lasted' },
                    { da: 'så savnet gør fortiden klarere', en: 'so missing it makes the past clearer' },
                    { da: 'og det kan faktisk hjælpe os med at se vores nutid bedre', en: 'and it can actually help us see our present more clearly' },
                    { da: 'men man kan heller ikke gå og tænke på det hele tiden', en: 'but you cannot go around thinking about it all the time either' }
                ]
            },
            {
                label: '4 · Afrunding',
                labelEn: 'Closing thought',
                color: '4',
                chips: [
                    { da: 'når man ser tilbage.', en: 'when looking back.' },
                    { da: 'når et nyt kapitel begynder.', en: 'when a new chapter begins.' },
                    { da: 'og det kender næsten alle.', en: 'and almost everyone knows that feeling.' },
                    { da: 'ligesom træet på loftet.', en: 'just like **træet** in the attic.' },
                    { da: '(ingen ekstra)', en: '(no extra)' }
                ]
            }
        ],
        defaults: [0, 0, 1, 0]
    },
    {
        num: 4,
        theme: 'Ingen lykkelig slutning · Del 3',
        themeEn: 'No happy ending · Part 3',
        q: 'Til sidst hugger karlen træet i små stykker, og træet sukker: »Forbi, forbi!« Hvorfor lader H.C. Andersen eventyret ende så hårdt — virker det bedre end en lykkelig slutning?',
        qEn: 'In the end **karlen** chops **træet** into pieces, and it sighs: »Forbi, forbi!« Why does H.C. Andersen end the story so harshly — does it work better than a happy ending?',
        slots: [
            {
                label: '1 · Din holdning',
                labelEn: 'Your view',
                color: '1',
                chips: [
                    { da: 'Jeg synes, den hårde slutning virker stærkt, fordi', en: 'I think the harsh ending works strongly, because' },
                    { da: 'Jeg brød mig egentlig ikke om slutningen, men', en: 'I did not really like the ending, but' },
                    { da: 'En lykkelig slutning ville ikke passe her, for', en: 'A happy ending would not fit here, because' },
                    { da: 'H.C. Andersen gør slutningen så kold, fordi', en: 'H.C. Andersen makes the ending so cold, because' },
                    { da: 'For mig er slutningen ikke kun trist, for', en: 'For me the ending is not only sad, because' }
                ]
            },
            {
                label: '2 · Begrundelse',
                labelEn: 'Reason',
                color: '2',
                chips: [
                    { da: 'man husker historien meget bedre bagefter', en: 'you remember the story much better afterwards' },
                    { da: 'livet ikke altid ender pænt og retfærdigt', en: 'life does not always end neatly and fairly' },
                    { da: 'den viser, at spildt tid ikke kommer tilbage', en: 'it shows that wasted time does not come back' },
                    { da: 'den tvinger læseren til selv at tænke videre', en: 'it forces the reader to keep thinking' },
                    { da: 'den bryder med det typiske, søde eventyr', en: 'it breaks with the typical, sweet fairy tale' }
                ]
            },
            {
                label: '3 · Hvad man tager med',
                labelEn: 'Takeaway',
                color: '3',
                chips: [
                    { da: 'og derfor bliver eventyret ved med at føles aktuelt', en: 'and therefore the story keeps feeling relevant' },
                    { da: 'selvom jeg godt kunne have ønsket træet en ny chance', en: 'even though I could have wished the tree a new chance' },
                    { da: 'så man tager alvoren med sig ud af teksten', en: 'so you carry the seriousness out of the text' },
                    { da: 'og det gør hele historien mere ærlig', en: 'and it makes the whole story more honest' },
                    { da: 'men det efterlader også en kold fornemmelse', en: 'but it also leaves a cold feeling' }
                ]
            },
            {
                label: '4 · Afrunding',
                labelEn: 'Closing thought',
                color: '4',
                chips: [
                    { da: 'i stedet for en nem morale.', en: 'instead of an easy moral.' },
                    { da: 'også for voksne læsere i dag.', en: 'also for adult readers today.' },
                    { da: 'som man faktisk ikke glemmer.', en: 'that you actually do not forget.' },
                    { da: 'og det er måske netop pointen.', en: 'and that may be the exact point.' },
                    { da: '(ingen ekstra)', en: '(no extra)' }
                ]
            }
        ],
        defaults: [0, 3, 3, 0]
    }
];

const NOTES_STORAGE_KEY = 'hc_gr_reflection_notes_v1';

function loadSavedNotes() {
    try {
        const raw = localStorage.getItem(NOTES_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch {
        return {};
    }
}

function saveNotes(notesObj) {
    try {
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notesObj));
    } catch {
        // Ignorér storage-fejl i privat browsing
    }
}

function fmtMiniMd(str) {
    return (str || '')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function injectReflectionStyles() {
    if (document.getElementById('hc-gr-reflection-styles')) return;
    const style = document.createElement('style');
    style.id = 'hc-gr-reflection-styles';
    style.textContent = `
        .hc-refl-wrap {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.13);
            border-radius: 14px;
            padding: 1.35rem 1.4rem;
            color: #e2e8f0;
        }
        .hc-refl-header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.75rem;
            padding-bottom: 0.9rem;
            margin-bottom: 1rem;
            border-bottom: 1px solid rgba(203, 213, 225, 0.12);
        }
        .hc-refl-title {
            margin: 0 0 0.25rem;
            font-size: 1.12rem;
            font-weight: 800;
            color: #f8fafc;
        }
        .hc-refl-sub {
            margin: 0;
            font-size: 0.85rem;
            color: #94a3b8;
            line-height: 1.45;
        }
        .hc-refl-support {
            display: flex;
            align-items: baseline;
            gap: 0.4rem;
            margin-top: 0.3rem;
            font-size: 0.78rem;
            line-height: 1.4;
            color: #94a3b8;
            font-weight: 400;
        }
        .hc-refl-chip-en {
            display: block;
            margin-top: 0.18rem;
            font-size: 0.72rem;
            line-height: 1.32;
            color: #94a3b8;
            font-weight: 400;
        }
        .hc-refl-slot-en {
            display: inline-block;
            margin-left: 0.4rem;
            font-size: 0.68rem;
            font-weight: 500;
            text-transform: none;
            letter-spacing: 0;
            color: #94a3b8;
        }
        .hc-refl-wrap[data-support-mode="da-only"] .hc-refl-support,
        .hc-refl-wrap[data-support-mode="da-only"] .hc-refl-chip-en,
        .hc-refl-wrap[data-support-mode="da-only"] .hc-refl-slot-en {
            display: none !important;
        }
        .hc-refl-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;
            margin-bottom: 1rem;
        }
        .hc-refl-tab-btn {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #94a3b8;
            border-radius: 999px;
            padding: 0.34rem 0.8rem;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
        }
        .hc-refl-tab-btn:hover {
            border-color: rgba(126, 196, 206, 0.45);
            color: #e2e8f0;
        }
        .hc-refl-tab-btn.active {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .hc-refl-qcard {
            background: #101419;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 12px;
            padding: 1.15rem 1.2rem;
        }
        .hc-refl-theme {
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
            margin-bottom: 0.4rem;
        }
        .hc-refl-q-da {
            font-size: 1.02rem;
            font-weight: 700;
            color: #f8fafc;
            line-height: 1.5;
            margin: 0;
        }
        .hc-refl-preview {
            margin: 1rem 0 1.05rem;
            background: #151a21;
            border: 1px solid rgba(76, 155, 166, 0.35);
            border-left: 3px solid #4c9ba6;
            border-radius: 10px;
            padding: 0.9rem 1.05rem;
        }
        .hc-refl-preview-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.35rem;
        }
        .hc-refl-preview-label {
            font-size: 0.7rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            color: #7ec4ce;
        }
        .hc-refl-copy-btn {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.2);
            color: #cbd5e1;
            border-radius: 6px;
            padding: 0.2rem 0.55rem;
            font-size: 0.72rem;
            font-weight: 600;
            cursor: pointer;
            transition: border-color 0.15s ease, color 0.15s ease;
        }
        .hc-refl-copy-btn:hover {
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .hc-refl-preview-text {
            font-size: 0.98rem;
            line-height: 1.65;
            color: #f1f5f9;
        }
        .hc-refl-seg-1 { color: #93c5fd; }
        .hc-refl-seg-2 { color: #fdba74; }
        .hc-refl-seg-3 { color: #5eead4; }
        .hc-refl-seg-4 { color: #d8b4fe; }

        .hc-refl-slots {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.8rem;
        }
        @media (max-width: 720px) {
            .hc-refl-slots {
                grid-template-columns: 1fr;
            }
        }
        .hc-refl-slot {
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.12);
            border-radius: 10px;
            padding: 0.75rem 0.8rem;
        }
        .hc-refl-slot[data-color="1"] { border-top: 2px solid #60a5fa; }
        .hc-refl-slot[data-color="2"] { border-top: 2px solid #fb923c; }
        .hc-refl-slot[data-color="3"] { border-top: 2px solid #2dd4bf; }
        .hc-refl-slot[data-color="4"] { border-top: 2px solid #c084fc; }

        .hc-refl-slot-title {
            font-size: 0.74rem;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: #94a3b8;
            margin-bottom: 0.55rem;
        }
        .hc-refl-slot[data-color="1"] .hc-refl-slot-title { color: #93c5fd; }
        .hc-refl-slot[data-color="2"] .hc-refl-slot-title { color: #fdba74; }
        .hc-refl-slot[data-color="3"] .hc-refl-slot-title { color: #5eead4; }
        .hc-refl-slot[data-color="4"] .hc-refl-slot-title { color: #d8b4fe; }

        .hc-refl-chips {
            display: flex;
            flex-direction: column;
            gap: 0.38rem;
        }
        .hc-refl-chip {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.16);
            color: #cbd5e1;
            border-radius: 8px;
            padding: 0.42rem 0.65rem;
            font-size: 0.84rem;
            line-height: 1.35;
            text-align: left;
            cursor: pointer;
            transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
        }
        .hc-refl-chip:hover {
            border-color: rgba(203, 213, 225, 0.38);
            color: #ffffff;
        }
        .hc-refl-slot[data-color="1"] .hc-refl-chip.is-selected {
            background: rgba(96, 165, 250, 0.16);
            border-color: #60a5fa;
            color: #eff6ff;
            font-weight: 600;
        }
        .hc-refl-slot[data-color="2"] .hc-refl-chip.is-selected {
            background: rgba(251, 146, 60, 0.16);
            border-color: #fb923c;
            color: #fff7ed;
            font-weight: 600;
        }
        .hc-refl-slot[data-color="3"] .hc-refl-chip.is-selected {
            background: rgba(45, 212, 191, 0.16);
            border-color: #2dd4bf;
            color: #f0fdfa;
            font-weight: 600;
        }
        .hc-refl-slot[data-color="4"] .hc-refl-chip.is-selected {
            background: rgba(192, 132, 252, 0.16);
            border-color: #c084fc;
            color: #faf5ff;
            font-weight: 600;
        }

        /* Tomme skrivefelter / egne linjer */
        .hc-refl-write-box {
            margin-top: 1.1rem;
            background: #151a21;
            border: 1px solid rgba(203, 213, 225, 0.14);
            border-radius: 10px;
            padding: 0.9rem 1rem;
        }
        .hc-refl-write-head {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-bottom: 0.55rem;
        }
        .hc-refl-write-label {
            font-size: 0.84rem;
            font-weight: 700;
            color: #f1f5f9;
        }
        .hc-refl-saved-hint {
            font-size: 0.72rem;
            color: #64748b;
        }
        .hc-refl-textarea {
            width: 100%;
            min-height: 112px;
            resize: vertical;
            box-sizing: border-box;
            background-color: #101419;
            background-image: repeating-linear-gradient(
                to bottom,
                transparent 0px,
                transparent 31px,
                rgba(203, 213, 225, 0.12) 31px,
                rgba(203, 213, 225, 0.12) 32px
            );
            background-attachment: local;
            border: 1px solid rgba(203, 213, 225, 0.18);
            border-radius: 8px;
            padding: 0.45rem 0.75rem;
            color: #f1f5f9;
            font-family: inherit;
            font-size: 0.92rem;
            line-height: 32px;
            outline: none;
            transition: border-color 0.15s ease;
        }
        .hc-refl-textarea:focus {
            border-color: #4c9ba6;
        }
        .hc-refl-textarea::placeholder {
            color: #64748b;
        }

        .hc-refl-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-top: 1rem;
            padding-top: 0.85rem;
            border-top: 1px solid rgba(203, 213, 225, 0.1);
        }
        .hc-refl-nav-btn {
            background: #1a212b;
            border: 1px solid rgba(203, 213, 225, 0.18);
            color: #cbd5e1;
            border-radius: 8px;
            padding: 0.42rem 0.85rem;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: border-color 0.15s ease, color 0.15s ease;
        }
        .hc-refl-nav-btn:hover:not(:disabled) {
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .hc-refl-nav-btn:disabled {
            opacity: 0.4;
            cursor: default;
        }
        .hc-refl-nav-btn.is-next {
            background: #2b6e78;
            border-color: #4c9ba6;
            color: #ffffff;
        }
        .hc-refl-nav-btn.is-next:hover:not(:disabled) {
            background: #35838f;
        }
    `;
    document.head.appendChild(style);
}

export function renderGrantraeetReflectionPanel(container, { isEn = false } = {}) {
    injectReflectionStyles();
    container.innerHTML = '';

    let activeIdx = 0;
    const selections = REFLECTION_QUESTIONS.map(q => [...q.defaults]);
    const savedNotes = loadSavedNotes();
    let showSupportLang = localStorage.getItem('hc_task_support_lang_v1') !== 'da-only';

    const wrap = document.createElement('div');
    wrap.className = 'hc-refl-wrap';
    wrap.dataset.supportMode = showSupportLang ? 'on' : 'da-only';
    container.appendChild(wrap);

    function getPlainAnswer(q, picked) {
        const parts = picked.map((chipIdx, slotIdx) => {
            const chip = q.slots[slotIdx].chips[chipIdx];
            const text = chip ? chip.da : '';
            if (!text || text === '(ingen ekstra)') return null;
            return text.trim();
        }).filter(Boolean);

        if (parts.length > 0 && !/[.!?]$/.test(parts[parts.length - 1])) {
            parts[parts.length - 1] += '.';
        }
        return parts.join(' ');
    }

    function buildAnswerHtml(q, picked) {
        const parts = picked.map((chipIdx, slotIdx) => {
            const chip = q.slots[slotIdx].chips[chipIdx];
            const text = chip ? chip.da : '';
            if (!text || text === '(ingen ekstra)') return null;
            return { color: q.slots[slotIdx].color, text: text.trim() };
        }).filter(Boolean);

        if (parts.length > 0) {
            const last = parts[parts.length - 1];
            if (!/[.!?]$/.test(last.text)) {
                last.text += '.';
            }
        }

        return parts
            .map(p => `<span class="hc-refl-seg-${p.color}">${p.text}</span>`)
            .join(' ');
    }

    function render() {
        const appLang = getLang();
        const grUi = getGrantraeetUi(appLang);
        const q = REFLECTION_QUESTIONS[activeIdx];
        const locRefl = getGrantraeetReflection(q.num, appLang);
        const qSupport = (locRefl && locRefl.q) ? locRefl.q : q.qEn;
        const picked = selections[activeIdx];
        const noteKey = `q${q.num}`;
        const currentNote = savedNotes[noteKey] || '';

        wrap.dataset.supportMode = showSupportLang ? 'on' : 'da-only';
        wrap.innerHTML = `
            <div class="hc-refl-header">
                <div>
                    <h3 class="hc-refl-title">Spørgsmål du kan tænke over</h3>
                    <p class="hc-refl-sub">Brug træets handlinger og tanker som afsæt for dine egne refleksioner. Klik på brikkerne i de 4 bokse — eller skriv dit eget svar på linjerne nedenfor.</p>
                    <div class="hc-refl-support" dir="${grUi.dir}">
                        <span class="hc-support-lang-tag">${grUi.tag}</span>
                        <span>${grUi.reflIntro}</span>
                    </div>
                </div>
                <button type="button" class="hc-support-toggle-btn ${showSupportLang ? 'active' : ''}" dir="${grUi.dir}" title="${grUi.supportTitle}">
                    <span class="hc-support-lang-tag">${grUi.tag}</span>
                    <span>${showSupportLang ? grUi.supportOn : grUi.daOnly}</span>
                </button>
            </div>

            <div class="hc-refl-tabs" role="tablist" aria-label="Refleksionsspørgsmål">
                ${REFLECTION_QUESTIONS.map((item, idx) => `
                    <button type="button" role="tab" aria-selected="${idx === activeIdx}" class="hc-refl-tab-btn ${idx === activeIdx ? 'active' : ''}" data-qidx="${idx}">
                        Spørgsmål ${item.num}
                    </button>
                `).join('')}
            </div>

            <div class="hc-refl-qcard">
                <div class="hc-refl-theme">${q.theme}</div>
                <p class="hc-refl-q-da">${q.q}</p>
                ${qSupport ? `<div class="hc-refl-support" dir="${grUi.dir}"><span class="hc-support-lang-tag">${grUi.tag}</span><span>${fmtMiniMd(qSupport)}</span></div>` : ''}

                <div class="hc-refl-preview">
                    <div class="hc-refl-preview-head">
                        <span class="hc-refl-preview-label">Sammensat forslag (4 brikker)</span>
                        <button type="button" class="hc-refl-copy-btn">Indsæt på linjerne ↓</button>
                    </div>
                    <div class="hc-refl-preview-text">${buildAnswerHtml(q, picked)}</div>
                </div>

                <div class="hc-refl-slots">
                    ${q.slots.map((slot, slotIdx) => {
                        const slotLabelSup = (locRefl && Array.isArray(locRefl.labels) && locRefl.labels[slotIdx]) ? locRefl.labels[slotIdx] : slot.labelEn;
                        const locChips = (locRefl && Array.isArray(locRefl.chips) && Array.isArray(locRefl.chips[slotIdx])) ? locRefl.chips[slotIdx] : null;
                        return `
                        <div class="hc-refl-slot" data-color="${slot.color}">
                            <div class="hc-refl-slot-title">
                                ${slot.label}
                                ${slotLabelSup ? `<span class="hc-refl-slot-en" dir="${grUi.dir}">${slotLabelSup}</span>` : ''}
                            </div>
                            <div class="hc-refl-chips">
                                ${slot.chips.map((chip, chipIdx) => {
                                    const chipSup = (locChips && locChips[chipIdx]) ? locChips[chipIdx] : chip.en;
                                    return `
                                    <button type="button" class="hc-refl-chip ${picked[slotIdx] === chipIdx ? 'is-selected' : ''}" data-slot="${slotIdx}" data-chip="${chipIdx}">
                                        <span>${chip.da}</span>
                                        ${chipSup ? `<span class="hc-refl-chip-en" dir="${grUi.dir}">${fmtMiniMd(chipSup)}</span>` : ''}
                                    </button>
                                `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                    }).join('')}
                </div>

                <div class="hc-refl-write-box">
                    <div class="hc-refl-write-head">
                        <div>
                            <div class="hc-refl-write-label">Dine egne linjer — skriv dit svar her:</div>
                            <div class="hc-refl-support" dir="${grUi.dir}" style="margin-top: 0.18rem;">
                                <span class="hc-support-lang-tag">${grUi.tag}</span>
                                <span>${grUi.reflWritePrompt}</span>
                            </div>
                        </div>
                        <span class="hc-refl-saved-hint">${currentNote.trim() ? 'Gemt lokalt' : ''}</span>
                    </div>
                    <textarea class="hc-refl-textarea" rows="4" placeholder="Skriv dine egne tanker her på dansk …">${currentNote.replace(/</g, '&lt;')}</textarea>
                </div>

                <div class="hc-refl-footer">
                    <button type="button" class="hc-refl-nav-btn" data-nav="prev" ${activeIdx === 0 ? 'disabled' : ''}>← Forrige</button>
                    <span style="font-size: 0.8rem; color: #64748b;">Spørgsmål ${activeIdx + 1} af ${REFLECTION_QUESTIONS.length}</span>
                    <button type="button" class="hc-refl-nav-btn is-next" data-nav="next" ${activeIdx === REFLECTION_QUESTIONS.length - 1 ? 'disabled' : ''}>Næste →</button>
                </div>
            </div>
        `;

        const supportBtn = wrap.querySelector('.hc-support-toggle-btn');
        if (supportBtn) {
            supportBtn.onclick = () => {
                showSupportLang = !showSupportLang;
                localStorage.setItem('hc_task_support_lang_v1', showSupportLang ? 'on' : 'da-only');
                window.dispatchEvent(new CustomEvent('hc-support-mode-changed', { detail: { showSupportLang } }));
                render();
            };
        }

        wrap.querySelectorAll('.hc-refl-tab-btn').forEach(btn => {
            btn.onclick = () => {
                activeIdx = Number(btn.dataset.qidx);
                render();
            };
        });

        wrap.querySelectorAll('.hc-refl-chip').forEach(btn => {
            btn.onclick = () => {
                const sIdx = Number(btn.dataset.slot);
                const cIdx = Number(btn.dataset.chip);
                selections[activeIdx][sIdx] = cIdx;
                render();
            };
        });

        const textarea = wrap.querySelector('.hc-refl-textarea');
        const savedHint = wrap.querySelector('.hc-refl-saved-hint');
        if (textarea) {
            textarea.oninput = () => {
                savedNotes[noteKey] = textarea.value;
                saveNotes(savedNotes);
                if (savedHint) savedHint.textContent = textarea.value.trim() ? 'Gemt lokalt' : '';
            };
        }

        const copyBtn = wrap.querySelector('.hc-refl-copy-btn');
        if (copyBtn && textarea) {
            copyBtn.onclick = () => {
                const built = getPlainAnswer(q, picked);
                textarea.value = textarea.value.trim()
                    ? `${textarea.value.trim()}\n${built}`
                    : built;
                savedNotes[noteKey] = textarea.value;
                saveNotes(savedNotes);
                if (savedHint) savedHint.textContent = 'Gemt lokalt';
                textarea.focus();
            };
        }

        const prevBtn = wrap.querySelector('[data-nav="prev"]');
        const nextBtn = wrap.querySelector('[data-nav="next"]');
        if (prevBtn) prevBtn.onclick = () => { if (activeIdx > 0) { activeIdx--; render(); } };
        if (nextBtn) nextBtn.onclick = () => { if (activeIdx < REFLECTION_QUESTIONS.length - 1) { activeIdx++; render(); } };
    }

    window.addEventListener('hc-support-mode-changed', (e) => {
        if (!wrap.isConnected) return;
        const next = Boolean(e?.detail?.showSupportLang);
        if (next !== showSupportLang) {
            showSupportLang = next;
            render();
        }
    });

    render();
}
