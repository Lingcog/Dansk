/**
 * juletraeet_translations.js
 * Komplet 18-sprogs oversættelse for "Juletræet med sin pynt" (SangJuletraeetPyntView.js)
 * Sprog: da, en, de, es, pt, tr, ar, fa, ku, ur, ps, ru, uk, zh, vi, sq, th, ne
 */

import { juletraeetG1 } from './juletraeet_i18n_g1.js';
import { juletraeetG2 } from './juletraeet_i18n_g2.js';
import { juletraeetG3 } from './juletraeet_i18n_g3.js';
import { juletraeetG4 } from './juletraeet_i18n_g4.js';

export const RTL_LANGS = new Set(['ar', 'fa', 'ku', 'ur', 'ps']);

export const juletraeetBase = {
    da: {
        backBtn: '← Tilbage til Danske sange',
        switcherLabel: 'Danske sange:',
        heroBadge: 'Dansk julesang & naturmagi',
        heroDesc: 'Lær ordene og stemningen fra en af Danmarks mest elskede julesange gennem et interaktivt vrimlebillede, udtalerytme, billedjagt, sætningsbygger og samtale.',
        creditTitle: 'Tekst: Mogens Lorentzen (1939) · Melodi: Egil Harder (1940)',
        creditSub: 'En af Danmarks mest sungne julesange, som familier synger, mens de danser hånd i hånd om juletræet juleaften den 24. december — hvor skoven udenfor og magien indenfor mødes.',
        tabs: {
            tab_vrimmel: '1. Vrimlebillede & Julepynt (12 pegefelter)',
            tab_sang: '2. Sangens 5 vers, nøgleudtryk & udtalerytme',
            tab_detektiv: '3. Ord-detektiv (Billedjagt på juleaften)',
            tab_saetning: '4. Sætningsbygger & Puslespil (Jul & V2)',
            tab_tradition: '5. Ordspil, naturmagi & Parring',
            tab_samtale: '6. Samtale & Svarbygger: Din december og fest'
        },
        filters: {
            alle: 'Alle (12)',
            pynt: 'Pynt & Håndværk (5)',
            magi: 'Skovens magi indenfor (4)',
            natur: 'Naturen udenfor & Lyset (3)'
        },
        cats: {
            pynt: 'Pynt & Håndværk',
            magi: 'Skovens magi indenfor',
            natur: 'Naturen udenfor & Lyset',
            forventning: 'Forventning & Natur'
        },
        ui: {
            hidePins: 'Skjul pegefelter',
            showPins: 'Vis pegefelter',
            listenNormal: 'Lyt (normal)',
            listenSlow: 'Lyt (langsom)',
            listen: 'Lyt',
            slow: 'Langsom',
            example: 'Eksempel',
            vocab: 'Ordforråd',
            huntBadge: 'Billedjagt',
            points: 'Point',
            huntDone: 'Flot klaret! Du fandt {score} ud af {total} detaljer på billedet.',
            huntRestart: 'Prøv billedjagten igen',
            tip: 'Tip',
            correct: 'Rigtigt!',
            tryAgainPin: 'Ikke helt — prøv et andet pegefelt på billedet!',
            puzzlePlaceholder: 'Klik på brikkerne nedenfor for at bygge sætningen...',
            reset: 'Nulstil',
            puzzleWrong: 'Ikke helt — tjek om verbet står på plads 2!',
            matchPrompt: 'Par udtrykket fra sangen til venstre med forklaringen til højre',
            matchAllFound: 'Alle 6 par fundet!',
            chatPlaceholder: 'Klik på en dansk sætning ovenfor for at samle dit svar...',
            clear: 'Ryd',
            menuBadge: 'Dansk julesang · Natur & traditioner',
            menuBtn: 'Udforsk sangen'
        },
        items: {
            stjerne: {
                title: 'Den store stjerne fra himlen',
                desc: 'Allerede i 1. vers mødes det ydre og det indre: stjernen på toppen er ikke bare pynt — det ser ud, som om den selv gled ned fra vinterhimlen gennem vinduet og satte sig i toppen af træet.'
            },
            lys: {
                title: 'Tændte lys & duften af sommerdag',
                desc: 'Når de levende lys brænder og varmer en enkelt grankvist, dufter hele stuen af varm harpiks og skov — præcis som en varm sommerdag ude i skoven, hvor grantræet voksede.'
            },
            hjerter: {
                title: 'Flettede julehjerter (klippet med saks)',
                desc: 'De røde og hvide julehjerter er håndlavet papirpynt. At være »fingernem« betyder at være dygtig og præcis med sine fingre, når man klipper og fletter.'
            },
            spind: {
                title: 'Glimrende edderkoppespind (sølvtråde)',
                desc: 'I 4. vers bliver stuen helt til en levende skov: juletræets tynde, glimtende sølvtråde ligner dugvåde edderkoppespind, der glimrer mellem grenene i sollyset.'
            },
            spurv: {
                title: 'En lille spurv i julekurven',
                desc: 'Træet føles så levende og naturligt, at man næsten forventer, at skovens fugle er flyttet med indenfor — og at en rigtig lille spurv har bygget rede i julekurven!'
            },
            kraemmerhus: {
                title: 'Kræmmerhus med krøllet hank & kogleri',
                desc: 'Et dobbelt ordspil! Papirkræmmerhuset har en sart, krøllet hank, der let får en bule (skavank). Når det er fyldt med nødder og hænger på granen, er det »grangiv’lig kogleri« — både trylleri (kogleri) og ægte skovkogler!'
            },
            flag_kugler: {
                title: 'Kurve, kugler, fugle og danske flag',
                desc: 'Hele træet er dækket fra top til tå, både foran og bagpå, med danske flag, blanke glaskugler og små fugle på klemme.'
            },
            saks_bord: {
                title: 'Saks, glanspapir & nødder på bordet',
                desc: 'På det lille bord ligger saksen, papir og nødder fra december-hyggen — her kan man se, at pynten ikke bare er købt, men lavet med hænderne.'
            },
            familie: {
                title: 'Familien klar til at begynde',
                desc: 'Sangen starter i det stille, magiske sekund lige før dansen begynder. Træet står pyntet og grønt og venter på, at familien tager hinanden i hænderne.'
            },
            skovbund: {
                title: 'Skovens hilsen under træet (kogler & gaver)',
                desc: 'Under træet ligger både julegaver og små kogler og grangrene fra skoven — som et tegn på, at naturen er flyttet helt ind på stuegulvet.'
            },
            eg_og_boeg: {
                title: 'Vinterskoven udenfor: Eg og bøg',
                desc: 'I 5. vers er juletræet »på besøg« i vores stue som en venlig budbringer fra den danske løvskov uden for vinduet — med en hilsen fra sine naboer, eg og bøg.'
            },
            solen: {
                title: 'Solen fra sit skjul — det lysner dag for dag',
                desc: 'Vintersolhverv ligger den 21. december — kun tre dage før juleaften! Derfor bringer træet årets smukkeste naturbesked: mørket har vendt, dagene bliver lysere, og solen gemmer sig kun lidt endnu.'
            }
        },
        verseNums: ['1. vers', '2. vers', '3. vers', '4. vers', '5. vers'],
        verseNotes: [
            'Sprog & billedsprog: »vær’t« er sangens korte form af »været« (for rytmens skyld). »gled vist ned« gør stjernen levende — som om himlen udenfor rækker helt ind i stuen.',
            'Nøgleord: fingernem (dygtig med fingrene) · en hank (bærehåndtag) · en skavank (en lille skade eller bule). Læg mærke til de korte, glade oplistninger: kurve, kugler, fugle, flag!',
            'Sansning & magi: Duften af varm gran og stearinlys (»brunt og brændt«) får decemberstuen til at føles som en varm sommerdag ude i skoven.',
            'Ordspil & naturmagi: Sølvtråde bliver til »edderkoppespind«, en kurv bliver til fuglerede for en »spurv«, og »grangiv’lig kogleri« leger med ordene gran + grangivelig (helt sikkert) og kogler + kogleri (trylleri)!',
            'Naturen udenfor: Grantræet er kun »på besøg« og bringer en hilsen fra skovens løvtræer (eg og bøg). Fordi vintersolhverv (21. dec.) lige er passeret, »lysner det dag for dag«!'
        ],
        hunt: [
            { q: 'Find den store stjerne, som »gled ned fra selve himlen« (1. vers)!', hint: 'Kig helt oppe i toppen af træet.' },
            { q: 'Find saksen og papiret til hjerter »af den fingernemme slags« (2. vers)!', hint: 'Kig på det lille træbord til venstre.' },
            { q: 'Find de tændte lys, hvor »her lugter brunt og brændt« (3. vers)!', hint: 'Kig på de øverste grene med levende stearinlys.' },
            { q: 'Find det glimrende »edderkoppespind« mellem grenene (4. vers)!', hint: 'Kig på de fine sølvtråde til højre på træet.' },
            { q: 'Find den lille »spurv«, der måske bor i en lille kurv (4. vers)!', hint: 'Kig i en lille flettet kurv på træets højre side.' },
            { q: 'Find kræmmerhuset med krøllet hank og nødder — »grangiv’lig kogleri« (2. & 4. vers)!', hint: 'Kig midt på træet ved nødder og kogler.' },
            { q: 'Find skoven med »eg og bøg«, som juletræet hilser fra (5. vers)!', hint: 'Kig ud gennem det store vindue til højre.' },
            { q: 'Find »solen fra sit skjul«, som minder os om, at det lysner dag for dag (5. vers)!', hint: 'Kig ved horisonten uden for vinduet.' }
        ],
        puzzles: [
            { title: '1. Vers 1 · V2-ordstilling (Sted forrest)', hint: 'Start med »Fra himlen« — husk at verbet »gled« står på plads 2!' },
            { title: '2. Vers 3 · Ledsætning forrest (V2 i hovedsætningen)', hint: 'Start med »Når alle lys er tændt,« — så kommer verbet »er« først!' },
            { title: '3. Vers 4 · Sted forrest (skovens magi indenfor)', hint: 'Start med »I den lille kurv« (V2):' },
            { title: '4. Vers 5 · Naturens besked udefra', hint: 'Byg sætningen om juletræets hilsen fra skoven:' }
        ],
        matchRights: [
            'At være dygtig og præcis med sine hænder, når man klipper og fletter',
            'En lille skade, bule eller fejl på en sart papirhank',
            'Duften af varme stearinlys og gran, der minder om en sommerdag i skoven',
            'Juletræets sølvtråde, der forvandler sig til skovens spindelvæv i lyset',
            'Ordspil: »gran« + »helt sikkert« og »kogler« + »trylleri«',
            'Efter vintersolhverv (21. dec.) bliver dagene langsomt længere igen'
        ],
        chat: [
            { q: '1. Hvordan fejrer man december eller vinteren der, hvor du kommer fra?', sub: 'Klik på en eller flere danske hjælpesætninger for at bygge dit mundtlige svar:' },
            { q: '2. Hvad synes du om den danske tradition med juletræ og dans?', sub: 'Vælg sætninger og lyt til udtalen:' },
            { q: '3. Hvad spiser eller drikker du helst, når det er koldt og mørkt udenfor?', sub: 'Byg dit svar og øv dig i at sige det højt:' }
        ]
    },
    en: {
        backBtn: '← Back to Danish Songs',
        switcherLabel: 'Danish Songs:',
        heroBadge: 'Danish Christmas Song & Nature Magic',
        heroDesc: 'Learn the words and poetry of one of Denmark’s most beloved Christmas songs through an interactive Wimmelbuch scene, pronunciation rhythm, word hunting, sentence building, and conversation.',
        creditTitle: 'Lyrics: Mogens Lorentzen (1939) · Melody: Egil Harder (1940)',
        creditSub: 'One of Denmark’s most sung Christmas songs, performed while holding hands and dancing around the tree on Christmas Eve (24 December) — where the winter forest outside meets the magic inside.',
        tabs: {
            tab_vrimmel: '1. Wimmelbuch & Ornaments (12 spots)',
            tab_sang: '2. All 5 Verses, Key Expressions & Rhythm',
            tab_detektiv: '3. Word Detective (Picture Hunt)',
            tab_saetning: '4. Sentence Builder & Word Order (V2)',
            tab_tradition: '5. Wordplay, Nature Magic & Matching',
            tab_samtale: '6. Conversation & Answer Builder: December'
        },
        filters: {
            alle: 'All (12)',
            pynt: 'Ornaments & Crafts (5)',
            magi: 'Forest Magic Indoors (4)',
            natur: 'Nature Outside & Light (3)'
        },
        cats: {
            pynt: 'Ornaments & Crafts',
            magi: 'Forest Magic Indoors',
            natur: 'Nature Outside & Light',
            forventning: 'Anticipation & Nature'
        },
        ui: {
            hidePins: 'Hide hotspots',
            showPins: 'Show hotspots',
            listenNormal: 'Listen (normal)',
            listenSlow: 'Listen (slow)',
            listen: 'Listen',
            slow: 'Slow',
            example: 'Example',
            vocab: 'Vocabulary',
            huntBadge: 'Picture Hunt',
            points: 'Score',
            huntDone: 'Great job! You found {score} out of {total} details in the picture.',
            huntRestart: 'Play picture hunt again',
            tip: 'Hint',
            correct: 'Correct!',
            tryAgainPin: 'Not quite — try another hotspot in the picture!',
            puzzlePlaceholder: 'Click the pieces below to build the Danish sentence...',
            reset: 'Reset',
            puzzleWrong: 'Not quite — check if the verb is in position 2 (V2)!',
            matchPrompt: 'Match the Danish song phrase on the left with its explanation on the right',
            matchAllFound: 'All 6 pairs matched!',
            chatPlaceholder: 'Click a Danish sentence above to build your spoken answer...',
            clear: 'Clear',
            menuBadge: 'Danish Christmas Song · Nature & Traditions',
            menuBtn: 'Explore song scene'
        },
        items: {
            stjerne: {
                title: 'The Great Star from the Sky',
                desc: 'Already in verse 1, outside and inside merge: the star at the top is not just an ornament — it looks as if it glided straight down from the winter sky through the window.'
            },
            lys: {
                title: 'Lit Candles & the Scent of a Summer Day',
                desc: 'When the real candles burn and slightly warm a spruce needle, the whole room smells of warm resin and woods — just like a warm summer day out in the forest where the tree grew.'
            },
            hjerter: {
                title: 'Woven Paper Hearts (Cut with Scissors)',
                desc: 'Red-and-white woven paper hearts are classic handmade Danish decorations. Being “fingernem” means being nimble and skilled with your fingers when cutting and weaving.'
            },
            spind: {
                title: 'Glimmering Spiderwebs (Silver Tinsel)',
                desc: 'In verse 4, the living room turns into a living forest: the fine, shimmering silver threads on the tree look like dewy spiderwebs catching the sunlight between the branches.'
            },
            spurv: {
                title: 'A Little Sparrow in the Basket',
                desc: 'The tree feels so alive and natural that you almost expect forest birds to have moved indoors — and a real little sparrow to have nested in the small woven basket!'
            },
            kraemmerhus: {
                title: 'Paper Cone with Curly Handle & “Kogleri”',
                desc: 'A double pun! The paper cone has a delicate curly handle that easily gets a dent (“skavank”). Filled with nuts on the spruce, it is “grangiv’lig kogleri” — playing on spruce (“gran”) + certainly, and pine cones (“kogler”) + magic (“kogleri”)!'
            },
            flag_kugler: {
                title: 'Baskets, Baubles, Birds & Danish Flags',
                desc: 'The entire tree is covered from top to bottom, front and back, with tiny Danish flags (Dannebrog), shiny glass baubles, and clip-on birds.'
            },
            saks_bord: {
                title: 'Scissors, Glossy Paper & Nuts on the Table',
                desc: 'On the wooden side table lie scissors, glossy paper, and nuts from December crafting — showing that the ornaments are handmade with care.'
            },
            familie: {
                title: 'The Family Ready to Begin',
                desc: 'The song begins in the quiet, magical second right before the dance starts. The tree stands green and decorated, waiting for the family to join hands.'
            },
            skovbund: {
                title: 'Forest Floor Under the Tree (Cones & Gifts)',
                desc: 'Beneath the tree lie wrapped Christmas gifts alongside pine cones and spruce twigs — a poetic sign that nature has moved right onto the living room floor.'
            },
            eg_og_boeg: {
                title: 'The Winter Forest Outside: Oak & Beech',
                desc: 'In verse 5, the Christmas tree is “visiting” our living room as a friendly messenger from the Danish deciduous forest outside — bringing greetings from its neighbors, oak and beech.'
            },
            solen: {
                title: 'The Sun from Its Hiding Place — Brighter Day by Day',
                desc: 'The winter solstice is on 21 December — just three days before Christmas Eve! So the tree brings nature’s brightest message: darkness has turned, the days are growing lighter, and the sun is already peeking back.'
            }
        },
        verseNums: ['Verse 1', 'Verse 2', 'Verse 3', 'Verse 4', 'Verse 5'],
        verseNotes: [
            'Language & imagery: “vær’t” is a poetic contraction of “været” (been) for rhythm. “gled vist ned” brings the star to life — as if the sky outside reaches right into the room.',
            'Key words: fingernem (nimble-fingered) · en hank (handle) · en skavank (a small dent/flaw). Notice the joyful rhythmic list: baskets, baubles, birds, flags!',
            'Senses & magic: The scent of warm spruce and candles (“brunt og brændt”) makes the December room feel like a warm summer day out in the forest.',
            'Wordplay & forest magic: Silver tinsel becomes “spiderwebs”, a basket becomes a nest for a “sparrow”, and “grangiv’lig kogleri” plays on gran (spruce) + grangivelig (certainly) and kogler (pine cones) + kogleri (magic)!',
            'Nature outside: The spruce is only “visiting” and brings greetings from oak and beech trees. Because the winter solstice (21 Dec) has just passed, “it grows brighter day by day”!'
        ],
        hunt: [
            { q: 'Find the great star that “glided down from the sky itself” (Verse 1)!', hint: 'Look at the very top of the tree.' },
            { q: 'Find the scissors and paper for hearts “of the nimble-fingered kind” (Verse 2)!', hint: 'Look on the small wooden table on the left.' },
            { q: 'Find the lit candles where “it smells brown and slightly singed” (Verse 3)!', hint: 'Look at the upper branches with real candles.' },
            { q: 'Find the glimmering “spiderwebs” between the branches (Verse 4)!', hint: 'Look at the fine silver threads on the right side of the tree.' },
            { q: 'Find the little “sparrow” that might live in a small basket (Verse 4)!', hint: 'Look inside a small woven basket on the right side of the tree.' },
            { q: 'Find the paper cone with a curly handle and nuts — “grangiv’lig kogleri” (Verses 2 & 4)!', hint: 'Look in the middle of the tree near the nuts and pine cones.' },
            { q: 'Find the forest with “oak and beech” sending greetings (Verse 5)!', hint: 'Look out through the large window on the right.' },
            { q: 'Find “the sun from its hiding place” reminding us it grows brighter day by day (Verse 5)!', hint: 'Look at the horizon outside the window.' }
        ],
        puzzles: [
            { title: '1. Verse 1 · V2 Word Order (Place first)', hint: 'Start with “Fra himlen” — remember the verb “gled” must be in position 2!' },
            { title: '2. Verse 3 · Subordinate clause first (V2 in main clause)', hint: 'Start with “Når alle lys er tændt,” — then the verb “er” comes right after!' },
            { title: '3. Verse 4 · Place first (Forest magic indoors)', hint: 'Start with “I den lille kurv” (V2):' },
            { title: '4. Verse 5 · Nature’s message from outside', hint: 'Build the sentence about the Christmas tree’s greeting from the forest:' }
        ],
        matchRights: [
            'Being skilled and precise with your fingers when cutting and weaving',
            'A small dent, flaw, or bend on a delicate paper handle',
            'The scent of warm candles and spruce reminiscent of a summer day in the woods',
            'The tree’s silver threads transforming into shimmering forest spiderwebs',
            'Wordplay: “spruce” (gran) + “certainly” and “pine cones” (kogler) + “magic”',
            'After the winter solstice (21 Dec), the days slowly grow longer again'
        ],
        chat: [
            { q: '1. How do people celebrate December or winter where you come from?', sub: 'Click one or more Danish sentence starters to build your spoken answer:' },
            { q: '2. What do you think of the Danish tradition of a Christmas tree and dancing?', sub: 'Choose sentences and listen to the pronunciation:' },
            { q: '3. What do you like to eat or drink when it is cold and dark outside?', sub: 'Build your answer and practice saying it aloud:' }
        ]
    }
};

export const juletraeetTranslations = {
    ...juletraeetBase,
    ...juletraeetG1,
    ...juletraeetG2,
    ...juletraeetG3,
    ...juletraeetG4
};

export function getJuletraeetT(lang) {
    return juletraeetTranslations[lang] || juletraeetTranslations.en || juletraeetTranslations.da;
}

