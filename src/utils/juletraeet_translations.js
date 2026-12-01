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
            tab_sang: '2. Sangens 5 vers',
            tab_detektiv: '3. Ord-detektiv (Billedjagt)',
            tab_saetning: '4. Sætningsbygger & Puslespil (V2)',
            tab_samtale: '5. Samtale & Puslesætninger: Din december'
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
                desc: 'Stjernen i toppen virker levende — som om den selv gled ned fra vinterhimlen gennem vinduet.'
            },
            lys: {
                title: 'Tændte lys & duften af sommerdag',
                desc: 'Varme stearinlys og sveden gran giver duft af harpiks — som en varm sommerdag i skoven.'
            },
            hjerter: {
                title: 'Flettede julehjerter',
                desc: 'Håndlavede papirhjerter. »Fingernem« betyder dygtig og præcis med hænderne.'
            },
            spind: {
                title: 'Glimrende edderkoppespind',
                desc: 'Sølvtrådene mellem grenene ligner dugvåde edderkoppespind ude i skoven.'
            },
            spurv: {
                title: 'En lille spurv i kurven',
                desc: 'Træet føles så levende, at man næsten tror, skovens fugle er flyttet med ind i kurven.'
            },
            kraemmerhus: {
                title: 'Kræmmerhus & kogleri',
                desc: '»Skavank« = lille bule. »Grangiv’lig kogleri« = ordspil på gran + helt sikkert og kogler + trylleri.'
            },
            flag_kugler: {
                title: 'Kurve, kugler, fugle & flag',
                desc: 'Hele træet er pyntet op og ned, for og bag, med Dannebrog, glaskugler og små fugle.'
            },
            saks_bord: {
                title: 'Saks, papir & nødder',
                desc: 'Hjemmelavet december-pynt klippet i hånden med saks og glanspapir.'
            },
            familie: {
                title: 'Familien klar til dans',
                desc: 'Det stille øjeblik lige før familien tager hinanden i hånden og begynder sangen.'
            },
            skovbund: {
                title: 'Kogler & gaver under træet',
                desc: 'Gaver, kogler og grangrene på gulvet viser, at skoven er flyttet med ind i stuen.'
            },
            eg_og_boeg: {
                title: 'Vinterskoven: Eg og bøg',
                desc: 'Grantræet er »på besøg« som gæst med en hilsen fra løvskovens eg og bøg udenfor.'
            },
            solen: {
                title: 'Solen fra sit skjul',
                desc: 'Efter vintersolhverv (21. dec.) har mørket vendt — dagene bliver langsomt lysere igen.'
            }
        },
        verseNums: ['1. vers', '2. vers', '3. vers', '4. vers', '5. vers'],
        verseNotes: [
            '»vær’t« = kort for været · »gled vist ned« = som om himlen rækker ind i stuen.',
            'fingernem = dygtig med fingrene · hank = håndtag · skavank = lille skade/bule.',
            'Duften af varm gran og lys (»brunt og brændt«) vækker mindet om en sommerdag i skoven.',
            'Ordspil: sølvtråde → edderkoppespind · kurv → fuglerede · grangiv’lig kogleri = gran + kogler + trylleri.',
            'Vintersolhverv (21. dec.) er lige passeret — derfor »lysner det dag for dag«.'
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
            tab_sang: '2. The 5 Verses',
            tab_detektiv: '3. Word Detective (Picture Hunt)',
            tab_saetning: '4. Sentence Builder & Word Order (V2)',
            tab_samtale: '5. Conversation & Answer Builder: December'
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
                desc: 'The top star feels alive — as if it glided straight down from the winter sky through the window.'
            },
            lys: {
                title: 'Lit Candles & Summer Scent',
                desc: 'Warm candles and singed spruce bring the scent of resin — like a warm summer day in the forest.'
            },
            hjerter: {
                title: 'Woven Paper Hearts',
                desc: 'Handmade paper hearts. “Fingernem” means nimble and skilled with your fingers.'
            },
            spind: {
                title: 'Glimmering Spiderwebs',
                desc: 'Fine silver threads between the branches look like dewy forest spiderwebs in the light.'
            },
            spurv: {
                title: 'A Little Sparrow in the Basket',
                desc: 'The tree feels so alive you almost expect forest birds to have nested inside the basket.'
            },
            kraemmerhus: {
                title: 'Paper Cone & “Kogleri”',
                desc: '“Skavank” = small dent. “Grangiv’lig kogleri” puns on spruce (gran) + certainly and cones (kogler) + magic.'
            },
            flag_kugler: {
                title: 'Baskets, Baubles, Birds & Flags',
                desc: 'The whole tree is covered top to bottom, front and back, with Danish flags, baubles, and birds.'
            },
            saks_bord: {
                title: 'Scissors, Paper & Nuts',
                desc: 'Handmade December ornaments cut by hand with scissors and glossy paper.'
            },
            familie: {
                title: 'Family Ready to Begin',
                desc: 'The quiet moment right before the family joins hands to sing and dance.'
            },
            skovbund: {
                title: 'Cones & Gifts Under the Tree',
                desc: 'Gifts, pine cones, and spruce twigs on the floor show the forest has moved indoors.'
            },
            eg_og_boeg: {
                title: 'Winter Forest: Oak & Beech',
                desc: 'The spruce is “visiting” as a guest with greetings from the oak and beech trees outside.'
            },
            solen: {
                title: 'The Sun from Its Hiding Place',
                desc: 'After the winter solstice (21 Dec), darkness has turned — the days grow brighter day by day.'
            }
        },
        verseNums: ['Verse 1', 'Verse 2', 'Verse 3', 'Verse 4', 'Verse 5'],
        verseNotes: [
            '“vær’t” = short for været (been) · “gled vist ned” = as if the sky reaches indoors.',
            'fingernem = nimble-fingered · hank = handle · skavank = small dent/flaw.',
            'The scent of warm spruce and candles (“brunt og brændt”) recalls a summer day in the woods.',
            'Wordplay: tinsel → spiderwebs · basket → sparrow nest · grangiv’lig kogleri = spruce + cones + magic.',
            'Winter solstice (21 Dec) has just passed — so “it grows brighter day by day”.'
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

