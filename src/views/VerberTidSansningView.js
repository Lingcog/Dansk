/**
 * VerberTidSansningView.js
 * Samlet, nordisk og billedskema-drevet flade: "Er / var / har været? (Verber)"
 * Samler det bedste fra Punktet og broen, Verbernes tider og Træn tidsudtryk i 5 stramme trin:
 *  - Trin 1: De 4 tider på én linje (+ høflig datid)
 *  - Trin 2: Punktet eller broen? (Datid vs. førnutid + hurtig sortering)
 *  - Trin 3: Tidsudtryk der styrer tiden (i vs. på, nutid som fremtid + hurtig sortering)
 *  - Trin 4: har eller er? (Handling på stedet vs. flytning/skift A -> B)
 *  - Trin 5: Kroppen i nuet (sidder og..., står og..., ligger og..., går og...)
 */
import { getLang, getTranslation } from '../utils/i18n.js';
import {
  renderTidslinje4Svg,
  renderPunktBroSvg,
  renderTidsudtrykSvg,
  renderHarErSvg,
  renderKroppenSvg
} from '../components/VerberTidDiagrams.js';

const DONE_KEY = 'lingcog_verber_tid_done_v1';

function loadDoneSet() {
  try {
    const raw = localStorage.getItem(DONE_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveDoneSet(set) {
  try {
    localStorage.setItem(DONE_KEY, JSON.stringify([...set]));
  } catch {}
}

const STEPS = [
  {
    id: 'trin1',
    num: 1,
    shortTitle: '1. De 4 tider',
    title: 'De 4 tider på én linje',
    subtitle: 'Se hvordan én og samme handling flytter sig på tidslinjen — fra nuet tilbage i fortiden.',
    defaultMode: 'nutid',
    modes: [
      { id: 'nutid', label: 'Nu (kører)', example: 'Bussen <strong>kører</strong> lige nu gennem byen.' },
      { id: 'datid', label: 'Før (kørte)', example: 'I går <strong>kørte</strong> bussen forbi klokken otte.' },
      { id: 'foernutid', label: 'Bro til nu (har kørt)', example: 'Han <strong>har kørt</strong> bus i fem år (og gør det stadig).' },
      { id: 'foerdatid', label: 'Før-før (havde kørt)', example: 'Da vi kom, <strong>havde</strong> bussen allerede <strong>kørt</strong>.' },
      { id: 'hoeflig', label: 'Høflig afstand (ville)', example: 'Undskyld, jeg <strong>ville</strong> lige spørge om noget.' }
    ],
    why: 'På dansk vælger man tid ud fra, <strong>hvor man står med kameraet</strong>: <em>Nutid</em> er her og nu eller en fast vane. <em>Datid</em> er et afsluttet punkt før nu (eller en blød, høflig afstand lige nu). <em>Førnutid</em> bygger en bro fra fortiden ind i nuet. <em>Førdatid</em> viser, hvad der skete før et andet punkt i fortiden.',
    renderSvg: renderTidslinje4Svg,
    tasks: [
      {
        prompt: 'Hver morgen ___ jeg en kop kaffe, før jeg tager på arbejde.',
        options: ['drikker', 'drak', 'har drukket'],
        answer: 'drikker',
        mode: 'nutid',
        errorHint: '"Hver morgen" er en fast vane i nuet → vælg nutid (drikker).'
      },
      {
        prompt: 'I går aftes ___ vi en rigtig god film i biografen.',
        options: ['ser', 'så', 'har set'],
        answer: 'så',
        mode: 'datid',
        errorHint: '"I går aftes" er et afsluttet punkt i fortiden → vælg datid (så).'
      },
      {
        prompt: 'Jeg ___ aldrig ___ i Japan, men jeg vil meget gerne derhen.',
        options: ['var', 'er', 'har ... været'],
        answer: 'har ... været',
        mode: 'foernutid',
        errorHint: '"Aldrig" ser på hele dit liv helt frem til nu → broen (har været).'
      },
      {
        prompt: 'Da jeg nåede frem til stationen, ___ toget allerede ___.',
        options: ['kører', 'kørte', 'var ... kørt'],
        answer: 'var ... kørt',
        mode: 'foerdatid',
        errorHint: 'Toget kørte FØR du nåede frem i fortiden → før-før (var kørt).'
      },
      {
        prompt: 'Undskyld, jeg ___ bare lige høre, om butikken har åbent i morgen.',
        options: ['vil', 'ville', 'har villet'],
        answer: 'ville',
        mode: 'hoeflig',
        errorHint: 'Høflig datid (ville) skaber venlig afstand, når man spørger om en tjeneste.'
      },
      {
        prompt: 'Hun ___ i København siden 2021, og hun elsker byen.',
        options: ['boede', 'bor', 'har boet'],
        answer: 'har boet',
        mode: 'foernutid',
        errorHint: '"Siden 2021" forbinder fortid med nuet → broen (har boet).'
      },
      {
        prompt: 'Lige nu ___ det udenfor, så tag en paraply med.',
        options: ['regner', 'regnede', 'havde regnet'],
        answer: 'regner',
        mode: 'nutid',
        errorHint: '"Lige nu" sker her og nu i nutiden → vælg nutid (regner).'
      },
      {
        prompt: 'Sidste sommer ___ vi tre uger i Norge med telt.',
        options: ['er', 'var', 'har været'],
        answer: 'var',
        mode: 'datid',
        errorHint: '"Sidste sommer" er en afsluttet periode i fortiden → vælg datid (var).'
      },
      {
        prompt: 'Før gæsterne kom, ___ han allerede ___ al maden.',
        options: ['laver', 'lavede', 'havde ... lavet'],
        answer: 'havde ... lavet',
        mode: 'foerdatid',
        errorHint: 'Maden blev lavet FØR gæsterne kom i fortiden → før-før (havde lavet).'
      },
      {
        prompt: 'Jeg ___ lige ___ en ny cykel — kom ud og se den!',
        options: ['købte', 'køber', 'har ... købt'],
        answer: 'har ... købt',
        mode: 'foernutid',
        errorHint: '"Lige" + fokus på cyklen lige nu → broen (har købt).'
      },
      {
        prompt: 'Undskyld, ___ du måske et øjeblik til at hjælpe mig?',
        options: ['har', 'havde', 'har haft'],
        answer: 'havde',
        mode: 'hoeflig',
        errorHint: 'Høflig datid (havde) gør et spørgsmål blødere og mere forsigtigt.'
      },
      {
        prompt: 'Vand ___ ved 100 grader.',
        options: ['koger', 'kogte', 'har kogt'],
        answer: 'koger',
        mode: 'nutid',
        errorHint: 'En generel sandhed, der altid gælder → vælg nutid (koger).'
      },
      {
        prompt: 'I morges ___ jeg bussen, fordi jeg sov over mig.',
        options: ['misser', 'missede', 'har misset'],
        answer: 'missede',
        mode: 'datid',
        errorHint: '"I morges" er et lukket tidspunkt tidligere på dagen → vælg datid (missede).'
      },
      {
        prompt: 'Da hun åbnede døren, ___ katten allerede ___ ud i haven.',
        options: ['løber', 'løb', 'var ... løbet'],
        answer: 'var ... løbet',
        mode: 'foerdatid',
        errorHint: 'Katten løb ud FØR hun åbnede døren → før-før (var løbet).'
      },
      {
        prompt: 'Vi ___ allerede ___ opgaven, så nu kan vi holde pause.',
        options: ['lavede', 'laver', 'har ... lavet'],
        answer: 'har ... lavet',
        mode: 'foernutid',
        errorHint: 'Resultatet gælder lige nu ("nu kan vi holde pause") → broen (har lavet).'
      }
    ]
  },
  {
    id: 'trin2',
    num: 2,
    shortTitle: '2. Punktet & broen',
    title: 'Punktet eller broen? (Datid vs. førnutid)',
    subtitle: 'Den vigtigste forskel på dansk: Er tiden lukket som et punkt — eller når den ind i nuet som en bro?',
    defaultMode: 'punkt',
    modes: [
      { id: 'punkt', label: 'Punktet (datid)', example: 'Jeg <strong>boede</strong> i Aarhus i 2020. <em>(Jeg bor der ikke mere.)</em>' },
      { id: 'bro', label: 'Broen (førnutid)', example: 'Jeg <strong>har boet</strong> i Aarhus i 4 år. <em>(Jeg bor der stadig nu.)</em>' }
    ],
    why: 'Stiller sætningen et <strong>lukket tidspunkt</strong> i fortiden (<em>i går, i 2020, sidste uge, da jeg var barn</em>), skal du altid bruge <strong>datid</strong>. Er fokus derimod på <strong>resultatet eller erfaringen lige nu</strong> (<em>i dag, nogensinde, lige, i 3 år, allerede</em>), bygger du <strong>broen</strong> med <em>har/er + kort tillægsform</em>.',
    renderSvg: renderPunktBroSvg,
    tasks: [
      {
        prompt: 'I går ___ jeg min gamle ven på gaden.',
        options: ['mødte', 'har mødt'],
        answer: 'mødte',
        mode: 'punkt',
        errorHint: '"I går" er et afsluttet punkt bag muren → datid (mødte).'
      },
      {
        prompt: 'Jeg ___ lige ___ min nøgle — kan du hjælpe mig med at lede?',
        options: ['mistede', 'har ... mistet'],
        answer: 'har ... mistet',
        mode: 'bro',
        errorHint: 'Resultatet gælder lige nu (nøglen er væk nu) → broen (har mistet).'
      },
      {
        prompt: 'I 2019 ___ vi en fantastisk sommer i Italien.',
        options: ['havde', 'har haft'],
        answer: 'havde',
        mode: 'punkt',
        errorHint: '"I 2019" er et lukket årstal i fortiden → punktet (havde).'
      },
      {
        prompt: '___ du nogensinde ___ smørrebrød med sild?',
        options: ['Spiste', 'Har ... spist'],
        answer: 'Har ... spist',
        mode: 'bro',
        errorHint: '"Nogensinde" rækker helt frem til i dag → broen (Har spist).'
      },
      {
        prompt: 'Da jeg var barn, ___ jeg fodbold hver lørdag.',
        options: ['spillede', 'har spillet'],
        answer: 'spillede',
        mode: 'punkt',
        errorHint: '"Da jeg var barn" er en afsluttet periode → punktet (spillede).'
      },
      {
        prompt: 'Jeg ___ allerede ___ tre kopper kaffe i dag.',
        options: ['drak', 'har ... drukket'],
        answer: 'har ... drukket',
        mode: 'bro',
        errorHint: '"I dag" er ikke slut endnu — vi står midt i dagen → broen (har drukket).'
      },
      {
        prompt: 'Sidste weekend ___ hele familien i skoven.',
        options: ['gik', 'har gået'],
        answer: 'gik',
        mode: 'punkt',
        errorHint: '"Sidste weekend" er forbi og lukket → punktet (gik).'
      },
      {
        prompt: 'Vi ___ her i byen i seks måneder nu.',
        options: ['boede', 'har boet'],
        answer: 'har boet',
        mode: 'bro',
        errorHint: '"I seks måneder nu" trækker en direkte bro til nutiden → har boet.'
      },
      {
        prompt: 'I morges ___ bussen ti minutter for sent.',
        options: ['kom', 'er kommet'],
        answer: 'kom',
        mode: 'punkt',
        errorHint: '"I morges" peger på et afsluttet tidspunkt tidligere på dagen → datid (kom).'
      },
      {
        prompt: 'Se! Det ___ endelig ___ med at regne, så vi kan gå ud nu.',
        options: ['stoppede', 'er ... stoppet'],
        answer: 'er ... stoppet',
        mode: 'bro',
        errorHint: 'Fokus er på tilstanden lige nu ("vi kan gå ud nu") → broen (er stoppet).'
      },
      {
        prompt: 'For to år siden ___ jeg på et lille kontor i Roskilde.',
        options: ['arbejdede', 'har arbejdet'],
        answer: 'arbejdede',
        mode: 'punkt',
        errorHint: '"For to år siden" placerer handlingen på et lukket punkt i fortiden → datid (arbejdede).'
      },
      {
        prompt: 'Jeg ___ endnu ikke ___ den nye serie, men alle taler om den.',
        options: ['så', 'har ... set'],
        answer: 'har ... set',
        mode: 'bro',
        errorHint: '"Endnu ikke" ser fra fortiden helt frem til nu → broen (har set).'
      },
      {
        prompt: 'I fredags ___ vi pandekager til aftensmad.',
        options: ['lavede', 'har lavet'],
        answer: 'lavede',
        mode: 'punkt',
        errorHint: '"I fredags" er en afsluttet dag i fortiden → punktet (lavede).'
      },
      {
        prompt: 'Hun ___ sin telefon i bussen — hun kan ikke finde den nu.',
        options: ['glemte', 'har glemt'],
        answer: 'har glemt',
        mode: 'bro',
        errorHint: 'Konsekvensen mærkes lige nu (telefonen er væk nu) → broen (har glemt).'
      },
      {
        prompt: 'Under ferien i sommer ___ vi i havet hver eneste dag.',
        options: ['badede', 'har badet'],
        answer: 'badede',
        mode: 'punkt',
        errorHint: '"Under ferien i sommer" er en lukket periode i fortiden → punktet (badede).'
      }
    ],
    sortLab: {
      title: 'Hurtig sortering: Punktet (datid) eller Broen (førnutid)?',
      bins: [
        { id: 'punkt', label: 'Punktet (datid)' },
        { id: 'bro', label: 'Broen (førnutid)' }
      ],
      items: [
        { text: 'i går', target: 'punkt' },
        { text: 'i 2021', target: 'punkt' },
        { text: 'nogensinde', target: 'bro' },
        { text: 'sidste uge', target: 'punkt' },
        { text: 'i dag (indtil nu)', target: 'bro' },
        { text: 'da jeg var ung', target: 'punkt' },
        { text: 'siden januar', target: 'bro' },
        { text: 'allerede', target: 'bro' }
      ]
    }
  },
  {
    id: 'trin3',
    num: 3,
    shortTitle: '3. Tidsudtryk',
    title: 'Tidsudtryk der styrer tiden',
    subtitle: 'Tidsmarkøren viser vejen: bagud med i + -s, fremad med på — og nutid som fremtid.',
    defaultMode: 'bagud',
    modes: [
      { id: 'bagud', label: 'Bagud (i mandags)', example: '<strong>I mandags</strong> besøgte jeg min søster. <em>(i + ugedag + s → datid)</em>' },
      { id: 'fremad', label: 'Fremad (på mandag)', example: '<strong>På mandag</strong> starter jeg på nyt arbejde. <em>(på + ugedag → fremtid)</em>' },
      { id: 'nutid_fremtid', label: 'Nutid som fremtid', example: 'Jeg <strong>rejser</strong> til Berlin <strong>i morgen</strong>. <em>(nutidsverbum + fremtidsmarkør)</em>' }
    ],
    why: 'På dansk spejler ugedagene sig omkring <strong>nu</strong>: kigger du <strong>bagud</strong>, siger du <em>i + -s</em> (<em>i mandags, i fredags</em>) og bruger datid. Kigger du <strong>fremad</strong>, siger du <em>på</em> (<em>på mandag, på fredag</em>). Og når der står en klar fremtidsmarkør (<em>i morgen, næste uge, om lidt</em>), behøver dansk ofte ikke "vil/skal" — verbet står bare i <strong>nutid</strong>.',
    renderSvg: renderTidsudtrykSvg,
    tasks: [
      {
        prompt: '___ var vi til koncert i byen, og det var fantastisk.',
        options: ['I lørdags', 'På lørdag'],
        answer: 'I lørdags',
        mode: 'bagud',
        errorHint: '"Var" er datid (fortid) → bagud hedder altid i + -s (I lørdags).'
      },
      {
        prompt: 'Vi ses ___ klokken ti foran stationen!',
        options: ['i onsdags', 'på onsdag'],
        answer: 'på onsdag',
        mode: 'fremad',
        errorHint: 'En aftale frem i tiden bruger altid på + ugedag uden -s (på onsdag).'
      },
      {
        prompt: 'I morgen ___ jeg et nyt kursus på sprogskolen.',
        options: ['starter', 'startede', 'har startet'],
        answer: 'starter',
        mode: 'nutid_fremtid',
        errorHint: '"I morgen" peger fremad — på dansk bruges nutid (starter) ved faste planer.'
      },
      {
        prompt: '___ regnede det hele eftermiddagen.',
        options: ['I tirsdags', 'På tirsdag'],
        answer: 'I tirsdags',
        mode: 'bagud',
        errorHint: '"Regnede" er fortid → bagud i ugen hedder i tirsdags.'
      },
      {
        prompt: 'Om lidt ___ toget fra spor 4.',
        options: ['kører', 'kørte', 'har kørt'],
        answer: 'kører',
        mode: 'nutid_fremtid',
        errorHint: '"Om lidt" peger lige ind i fremtiden → nutidsformen (kører).'
      },
      {
        prompt: 'Jeg har ferie ___, så jeg rejser sydpå.',
        options: ['i næste uge', 'i sidste uge'],
        answer: 'i næste uge',
        mode: 'fremad',
        errorHint: '"Rejser" som fremtidsplan passer til "i næste uge", ikke fortid.'
      },
      {
        prompt: '___ købte hun nye vinterstøvler.',
        options: ['I fredags', 'På fredag'],
        answer: 'I fredags',
        mode: 'bagud',
        errorHint: '"Købte" er afsluttet i fortiden → i fredags.'
      },
      {
        prompt: 'Næste sommer ___ familien et hus ved havet.',
        options: ['lejer', 'lejede', 'har lejet'],
        answer: 'lejer',
        mode: 'nutid_fremtid',
        errorHint: 'Planlagt fremtid med klar tidsmarkør ("Næste sommer") → nutid (lejer).'
      },
      {
        prompt: '___ holdt vi fødselsdag for min mor, og alle kom.',
        options: ['I søndags', 'På søndag'],
        answer: 'I søndags',
        mode: 'bagud',
        errorHint: '"Holdt" og "kom" er datid → bagud i ugen hedder altid i + -s (I søndags).'
      },
      {
        prompt: '___ får vi besøg af mine forældre fra Jylland.',
        options: ['I torsdags', 'På torsdag'],
        answer: 'På torsdag',
        mode: 'fremad',
        errorHint: '"Får besøg" peger fremad mod en kommende dag → på + ugedag uden -s (På torsdag).'
      },
      {
        prompt: 'I aften ___ jeg middag til hele familien.',
        options: ['laver', 'lavede', 'har lavet'],
        answer: 'laver',
        mode: 'nutid_fremtid',
        errorHint: '"I aften" er en nær fremtidsplan → dansk bruger nutid (laver).'
      },
      {
        prompt: '___ var der helt stille i gaden, fordi det sneede.',
        options: ['I mandags', 'På mandag'],
        answer: 'I mandags',
        mode: 'bagud',
        errorHint: '"Var" og "sneede" er fortid → bagud hedder i mandags.'
      },
      {
        prompt: 'Kan vi mødes ___ efter arbejde?',
        options: ['i tirsdags', 'på tirsdag'],
        answer: 'på tirsdag',
        mode: 'fremad',
        errorHint: 'En plan for fremtiden bruger altid på + ugedag (på tirsdag).'
      },
      {
        prompt: 'Om en uge ___ vi nøglerne til vores nye lejlighed.',
        options: ['får', 'fik', 'har fået'],
        answer: 'får',
        mode: 'nutid_fremtid',
        errorHint: '"Om en uge" peger fremad — fast fremtidsbegivenhed står i nutid (får).'
      },
      {
        prompt: '___ mødte jeg min gamle lærer i supermarkedet.',
        options: ['I onsdags', 'På onsdag'],
        answer: 'I onsdags',
        mode: 'bagud',
        errorHint: '"Mødte" er datid → bagud i ugen er i onsdags.'
      }
    ],
    sortLab: {
      title: 'Hurtig sortering: Fortid, Nu eller Fremtid?',
      bins: [
        { id: 'past', label: 'Fortid (datid)' },
        { id: 'now', label: 'Lige nu (nutid)' },
        { id: 'future', label: 'Fremtid (plan)' }
      ],
      items: [
        { text: 'i mandags', target: 'past' },
        { text: 'på fredag', target: 'future' },
        { text: 'lige nu', target: 'now' },
        { text: 'i forgårs', target: 'past' },
        { text: 'i morgen', target: 'future' },
        { text: 'i dette øjeblik', target: 'now' },
        { text: 'sidste måned', target: 'past' },
        { text: 'om lidt', target: 'future' }
      ]
    }
  },
  {
    id: 'trin4',
    num: 4,
    shortTitle: '4. har eller er?',
    title: 'har eller er? (På stedet vs. fra A til B)',
    subtitle: 'De fleste verber bruger har — men når noget flytter sig eller skifter tilstand, bruger dansk er.',
    defaultMode: 'har',
    modes: [
      { id: 'har', label: 'har (på stedet)', example: 'Jeg <strong>har spist</strong> morgenmad og <strong>har læst</strong> avisen.' },
      { id: 'er', label: 'er (flytning / skift)', example: 'Gæsterne <strong>er kommet</strong>, og kaffen <strong>er blevet</strong> kold.' }
    ],
    why: 'Tænk i <strong>bevægelse og forandring</strong>: <em>har</em> bruges ved handlinger, der foregår på stedet eller har et objekt (<em>har spist, har arbejdet, har købt</em>). <em>er</em> bruges, når subjektet <strong>flytter sig fra A til B</strong> (<em>er gået, er kommet, er rejst, er flyttet</em>) eller <strong>skifter tilstand</strong> (<em>er blevet, er vokset, er stoppet, er faldet</em>).',
    renderSvg: renderHarErSvg,
    tasks: [
      {
        prompt: 'Min søster ___ lige ___ hjem fra Spanien.',
        options: ['har ... kommet', 'er ... kommet'],
        answer: 'er ... kommet',
        mode: 'er',
        errorHint: '"At komme" er en flytning fra A (Spanien) til B (hjem) → brug er.'
      },
      {
        prompt: 'Vi ___ allerede ___ aftensmad i køkkenet.',
        options: ['har ... spist', 'er ... spist'],
        answer: 'har ... spist',
        mode: 'har',
        errorHint: '"At spise" er en handling på stedet med et objekt → brug har.'
      },
      {
        prompt: 'Vejret ___ pludselig ___ meget varmere i dag.',
        options: ['har ... blevet', 'er ... blevet'],
        answer: 'er ... blevet',
        mode: 'er',
        errorHint: '"At blive" er et tilstandsskift (fra kold til varm) → brug altid er.'
      },
      {
        prompt: 'Han ___ til en ny lejlighed i Odense.',
        options: ['har flyttet', 'er flyttet'],
        answer: 'er flyttet',
        mode: 'er',
        errorHint: 'Her flytter personen selv fra ét sted til et nyt (A → B) → er flyttet.'
      },
      {
        prompt: 'Jeg ___ på den samme bog hele weekenden.',
        options: ['har læst', 'er læst'],
        answer: 'har læst',
        mode: 'har',
        errorHint: '"At læse" er en aktivitet på stedet uden stedskift → har læst.'
      },
      {
        prompt: 'Børnene ___ ud i haven for at lege.',
        options: ['har gået', 'er gået'],
        answer: 'er gået',
        mode: 'er',
        errorHint: 'De krydser en grænse (fra inde → ud i haven) → er gået.'
      },
      {
        prompt: 'Jeg ___ mange timer på kontoret i denne uge.',
        options: ['har arbejdet', 'er arbejdet'],
        answer: 'har arbejdet',
        mode: 'har',
        errorHint: '"At arbejde" er en aktivitet på stedet uden flytning A → B → har arbejdet.'
      },
      {
        prompt: 'Min nabo ___ til Italien på ferie i to uger.',
        options: ['har rejst', 'er rejst'],
        answer: 'er rejst',
        mode: 'er',
        errorHint: '"At rejse til Italien" er en flytning fra A til B → er rejst.'
      },
      {
        prompt: 'Kaffen ___ helt ___ kold, mens vi snakkede.',
        options: ['har ... blevet', 'er ... blevet'],
        answer: 'er ... blevet',
        mode: 'er',
        errorHint: '"At blive kold" er et tilstandsskift → brug altid er.'
      },
      {
        prompt: 'De ___ et nyt spisebord til stuen.',
        options: ['har købt', 'er købt'],
        answer: 'har købt',
        mode: 'har',
        errorHint: '"At købe" har et objekt (et nyt spisebord) → brug har.'
      },
      {
        prompt: 'Babyen ___ endelig ___ efter en lang lur.',
        options: ['har ... vågnet', 'er ... vågnet'],
        answer: 'er ... vågnet',
        mode: 'er',
        errorHint: '"At vågne" er et tilstandsskift (fra søvn til vågen) → er vågnet.'
      },
      {
        prompt: 'Han ___ 20 kilometer i skoven i morges.',
        options: ['har løbet', 'er løbet'],
        answer: 'har løbet',
        mode: 'har',
        errorHint: 'Fokus er på selve aktiviteten/distancen (ikke et nyt mål A → B) → har løbet.'
      },
      {
        prompt: 'Bladene ___ ned fra træerne efter stormen.',
        options: ['har faldet', 'er faldet'],
        answer: 'er faldet',
        mode: 'er',
        errorHint: '"At falde ned" er en bevægelse fra oppe til nede (A → B) → er faldet.'
      },
      {
        prompt: 'Vi ___ en god film sammen i stuen.',
        options: ['har set', 'er set'],
        answer: 'har set',
        mode: 'har',
        errorHint: '"At se en film" er en handling på stedet med et objekt → har set.'
      },
      {
        prompt: 'Vores søn ___ fem centimeter det sidste år.',
        options: ['har vokset', 'er vokset'],
        answer: 'er vokset',
        mode: 'er',
        errorHint: '"At vokse" er en forandring/tilstandsændring → brug er (er vokset).'
      }
    ]
  },
  {
    id: 'trin5',
    num: 5,
    shortTitle: '5. Kroppen i nuet',
    title: 'Kroppen i nuet (sidder og · står og · ligger og · går og)',
    subtitle: 'Dansk har ingen -ing-form som på engelsk — i stedet fortæller vi, hvordan kroppen befinder sig lige nu.',
    defaultMode: 'sidder',
    modes: [
      { id: 'sidder', label: 'sidder og...', example: 'Hun <strong>sidder og læser</strong> en bog i sofaen.' },
      { id: 'staar', label: 'står og...', example: 'De <strong>står og venter</strong> på bussen i regnen.' },
      { id: 'ligger', label: 'ligger og...', example: 'Hunden <strong>ligger og sover</strong> på gulvtæppet.' },
      { id: 'gaar', label: 'går og...', example: 'Han <strong>går og tænker</strong> over det nye job.' }
    ],
    why: 'Når noget sker <strong>lige nu og varer ved</strong>, sætter dansk et kropsverbum foran handlingen: <em>sidder og…</em> (ved bord/sofa), <em>står og…</em> (oprejst ved komfur/busstoppested), <em>ligger og…</em> (vandret i seng/græs) og <em>går og…</em> (i bevægelse eller noget der fylder tankerne i en periode). Begge verber bøjes i samme tid!',
    renderSvg: renderKroppenSvg,
    tasks: [
      {
        prompt: 'Manden er i køkkenet ved komfuret. Han ___ og laver suppe.',
        options: ['sidder', 'står', 'ligger'],
        answer: 'står',
        mode: 'staar',
        errorHint: 'Ved et komfur er kroppen oprejst → står og laver suppe.'
      },
      {
        prompt: 'Barnet er under dynen i sengen. Det ___ og sover.',
        options: ['sidder', 'står', 'ligger'],
        answer: 'ligger',
        mode: 'ligger',
        errorHint: 'I sengen er kroppen vandret → ligger og sover.'
      },
      {
        prompt: 'Vi er ved spisebordet med kaffe. Vi ___ og snakker.',
        options: ['sidder', 'ligger', 'går'],
        answer: 'sidder',
        mode: 'sidder',
        errorHint: 'Ved et bord sidder man ned → sidder og snakker.'
      },
      {
        prompt: 'Hun har tænkt på det hele ugen. Hun ___ og overvejer at skifte arbejde.',
        options: ['ligger', 'står', 'går'],
        answer: 'går',
        mode: 'gaar',
        errorHint: 'En tanke man bærer med sig over tid i hverdagen → går og overvejer.'
      },
      {
        prompt: 'To naboer mødes på fortovet. De ___ og taler om vejret.',
        options: ['står', 'ligger', 'sidder'],
        answer: 'står',
        mode: 'staar',
        errorHint: 'På fortovet står man oprejst → står og taler.'
      },
      {
        prompt: 'Husk samme tid i begge verber: I går ___ jeg og læste hele aftenen.',
        options: ['sidder', 'sad', 'har siddet'],
        answer: 'sad',
        mode: 'sidder',
        errorHint: '"I går" + "læste" er datid → kropsverbet skal også stå i datid (sad).'
      },
      {
        prompt: 'Han er på stranden på et håndklæde i solen. Han ___ og lytter til musik.',
        options: ['står', 'ligger', 'går'],
        answer: 'ligger',
        mode: 'ligger',
        errorHint: 'På et håndklæde i solen er kroppen vandret → ligger og lytter.'
      },
      {
        prompt: 'De er ved busstoppestedet med paraplyer. De ___ og venter på bussen.',
        options: ['sidder', 'står', 'ligger'],
        answer: 'står',
        mode: 'staar',
        errorHint: 'Ved busstoppestedet står man oprejst → står og venter.'
      },
      {
        prompt: 'Hun har haft en god idé i hovedet i flere dage. Hun ___ og drømmer om sin egen café.',
        options: ['går', 'ligger', 'står'],
        answer: 'går',
        mode: 'gaar',
        errorHint: 'En tanke eller drøm man bærer med sig over tid → går og drømmer.'
      },
      {
        prompt: 'Drengen er ved sit skrivebord med sin computer. Han ___ og skriver en mail.',
        options: ['sidder', 'står', 'ligger'],
        answer: 'sidder',
        mode: 'sidder',
        errorHint: 'Ved et skrivebord sidder kroppen ned → sidder og skriver.'
      },
      {
        prompt: 'Husk samme tid i begge verber: I morges ___ de og ventede på toget i ti minutter.',
        options: ['står', 'stod', 'har stået'],
        answer: 'stod',
        mode: 'staar',
        errorHint: '"I morges" + "ventede" er datid → begge verber står i datid (stod og ventede).'
      },
      {
        prompt: 'Katten er strakt ud på det varme gulvtæppe. Den ___ og spinder.',
        options: ['står', 'sidder', 'ligger'],
        answer: 'ligger',
        mode: 'ligger',
        errorHint: 'Strakt ud på gulvtæppet er kroppen vandret → ligger og spinder.'
      },
      {
        prompt: 'Vi har en mærkelig fornemmelse for tiden. Vi ___ og spekulerer på, hvad der skete.',
        options: ['går', 'ligger', 'står'],
        answer: 'går',
        mode: 'gaar',
        errorHint: 'Noget der optager tankerne gennem hverdagen → går og spekulerer.'
      },
      {
        prompt: 'Kvinden er i en lang kø i supermarkedet. Hun ___ og kigger på sin telefon.',
        options: ['ligger', 'står', 'sidder'],
        answer: 'står',
        mode: 'staar',
        errorHint: 'I en kø i supermarkedet er kroppen oprejst → står og kigger.'
      },
      {
        prompt: 'Husk samme tid i begge verber: I søndags ___ hun i sofaen og så en hel sæson.',
        options: ['ligger', 'lå', 'har ligget'],
        answer: 'lå',
        mode: 'ligger',
        errorHint: '"I søndags" + "så" er datid → kropsverbet skal også stå i datid (lå og så).'
      }
    ]
  }
];

export function renderVerberTidSansningView(container, navigateFn, extraData = {}) {
  container.innerHTML = '';
  if (document.body) document.body.removeAttribute('data-verb-nuance');
  if (document.documentElement) document.documentElement.removeAttribute('data-verb-nuance');

  const doneSet = loadDoneSet();

  // Find initial step from extraData or URL hash
  let initialStepId = 'trin1';
  const subPath = (extraData?.subPath || extraData?.step || '').toLowerCase();
  if (STEPS.some(s => s.id === subPath)) {
    initialStepId = subPath;
  } else {
    try {
      const segs = window.location.hash.replace(/^#\/?/, '').split('?')[0].split('/');
      const idx = segs.indexOf('verber_tid');
      if (idx !== -1 && segs[idx + 1] && STEPS.some(s => s.id === segs[idx + 1])) {
        initialStepId = segs[idx + 1];
      }
    } catch {}
  }

  let activeStepId = initialStepId;

  const viewContainer = document.createElement('div');
  viewContainer.className = 'view-container verber-tid-sansning-view';

  const style = document.createElement('style');
  style.textContent = `
    #app:has(.verber-tid-sansning-view) { max-width: 1040px; }
    .verber-tid-sansning-view {
      max-width: 980px;
      margin: 0 auto;
      padding: 1rem 1rem 4rem;
      color: #f8fafc;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    .vts-topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
      flex-wrap: wrap;
    }
    .vts-back-btn {
      background: #1a212b;
      border: 1px solid rgba(203, 213, 225, 0.16);
      color: #e2e8f0;
      padding: 0.48rem 0.95rem;
      border-radius: 9px;
      font-size: 0.86rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .vts-back-btn:hover {
      background: #232d3b;
      border-color: #4c9ba6;
      color: #ffffff;
    }
    .vts-hero {
      background: #151a21;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-left: 6px solid #8f2432;
      border-radius: 14px;
      padding: 1.2rem 1.4rem;
      margin-bottom: 1rem;
    }
    .vts-hero h1 {
      margin: 0 0 0.3rem;
      font-size: clamp(1.35rem, 2.3vw, 1.75rem);
      font-weight: 800;
      color: #ffffff;
      letter-spacing: -0.02em;
    }
    .vts-hero p {
      margin: 0;
      color: #cbd5e1;
      font-size: 0.94rem;
      line-height: 1.48;
      max-width: 720px;
    }
    .vts-stepper {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      background: #151a21;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-radius: 12px;
      padding: 0.42rem;
      margin-bottom: 1.15rem;
    }
    .vts-step-btn {
      flex: 1 1 150px;
      background: transparent;
      border: 1px solid transparent;
      color: #94a3b8;
      padding: 0.52rem 0.78rem;
      border-radius: 9px;
      font-size: 0.84rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      transition: all 0.16s ease;
    }
    .vts-step-btn:hover {
      background: #1a212b;
      color: #f8fafc;
    }
    .vts-step-btn.active {
      background: #2b6e78;
      border-color: #3d8b96;
      color: #ffffff;
    }
    .vts-step-check {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: rgba(34, 197, 94, 0.22);
      color: #4ade80;
      font-size: 0.7rem;
      font-weight: 900;
    }

    .vts-card {
      background: #151a21;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-left: 6px solid #8f2432;
      border-radius: 14px;
      padding: 1.25rem 1.35rem;
      margin-bottom: 1.1rem;
    }
    .vts-card-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 0.8rem;
      flex-wrap: wrap;
      margin-bottom: 0.85rem;
    }
    .vts-card-head h2 {
      margin: 0 0 0.25rem;
      font-size: 1.22rem;
      font-weight: 800;
      color: #ffffff;
    }
    .vts-card-head p {
      margin: 0;
      font-size: 0.9rem;
      color: #cbd5e1;
      line-height: 1.45;
    }

    .vts-diagram-box {
      background: #0f151d;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-radius: 12px;
      padding: 0.85rem 0.9rem;
      margin-bottom: 0.9rem;
    }
    .vts-mode-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-bottom: 0.85rem;
    }
    .vts-mode-btn {
      background: #0f151d;
      border: 1px solid rgba(203, 213, 225, 0.16);
      color: #cbd5e1;
      padding: 0.42rem 0.85rem;
      border-radius: 999px;
      font-size: 0.82rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .vts-mode-btn:hover {
      background: #232d3b;
      border-color: #4c9ba6;
      color: #ffffff;
    }
    .vts-mode-btn.active {
      background: #2b6e78;
      border-color: #7ec4ce;
      color: #ffffff;
    }

    .vts-example-line {
      background: #0f151d;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-left: 3px solid #4c9ba6;
      border-radius: 9px;
      padding: 0.72rem 0.95rem;
      font-size: 1rem;
      color: #f8fafc;
      line-height: 1.5;
      margin-bottom: 0.75rem;
    }
    .vts-example-line em {
      color: #94a3b8;
      font-size: 0.88rem;
      margin-left: 0.35rem;
    }

    .vts-why-btn {
      background: transparent;
      border: 1px solid rgba(203, 213, 225, 0.2);
      color: #94a3b8;
      padding: 0.32rem 0.75rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .vts-why-btn:hover,
    .vts-why-btn.open {
      background: #1f535b;
      border-color: #4c9ba6;
      color: #e2f5f7;
    }
    .vts-why-drawer {
      margin-top: 0.7rem;
      background: #0f151d;
      border: 1px solid rgba(76, 155, 166, 0.35);
      border-radius: 10px;
      padding: 0.85rem 1rem;
      color: #cbd5e1;
      font-size: 0.9rem;
      line-height: 1.55;
    }

    /* Task box */
    .vts-task-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.6rem;
      margin-bottom: 0.85rem;
      flex-wrap: wrap;
    }
    .vts-task-pill {
      background: rgba(143, 36, 50, 0.25);
      border: 1px solid rgba(176, 46, 63, 0.65);
      color: #f5d0d5;
      padding: 0.26rem 0.75rem;
      border-radius: 999px;
      font-size: 0.76rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .vts-score-pill {
      background: #1f535b;
      border: 1px solid #4c9ba6;
      color: #e2f5f7;
      padding: 0.26rem 0.75rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 700;
    }
    .vts-prompt {
      background: #0f151d;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-radius: 10px;
      padding: 1rem 1.15rem;
      font-size: 1.12rem;
      font-weight: 600;
      color: #ffffff;
      line-height: 1.5;
      margin-bottom: 0.95rem;
    }
    .vts-opts {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 0.65rem;
    }
    .vts-opt-btn {
      background: #0f151d;
      border: 1px solid rgba(203, 213, 225, 0.18);
      color: #f8fafc;
      padding: 0.82rem 1rem;
      border-radius: 10px;
      font-size: 0.98rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .vts-opt-btn:hover:not(:disabled) {
      background: #232d3b;
      border-color: #4c9ba6;
    }
    .vts-opt-btn.correct {
      background: rgba(34, 197, 94, 0.20) !important;
      border: 1.5px solid #22c55e !important;
      color: #4ade80 !important;
    }
    .vts-opt-btn.wrong {
      background: rgba(239, 68, 68, 0.20) !important;
      border: 1.5px solid #ef4444 !important;
      color: #f87171 !important;
    }
    .vts-feedback {
      margin-top: 0.9rem;
      padding: 0.8rem 1rem;
      border-radius: 10px;
      font-size: 0.92rem;
      line-height: 1.48;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.8rem;
      flex-wrap: wrap;
    }
    .vts-feedback.ok {
      background: rgba(34, 197, 94, 0.12);
      border: 1px solid rgba(34, 197, 94, 0.45);
      color: #bbf7d0;
    }
    .vts-feedback.err {
      background: rgba(239, 68, 68, 0.12);
      border: 1px solid rgba(239, 68, 68, 0.45);
      color: #fecaca;
    }
    .vts-next-btn {
      background: #2b6e78;
      border: 1px solid #3d8b96;
      color: #ffffff;
      padding: 0.55rem 1.15rem;
      border-radius: 9px;
      font-size: 0.88rem;
      font-weight: 700;
      cursor: pointer;
    }
    .vts-next-btn:hover {
      background: #35838f;
    }

    /* Quick sort lab */
    .vts-sort-card {
      background: #0f151d;
      border: 1px solid rgba(203, 213, 225, 0.14);
      border-radius: 12px;
      padding: 1rem 1.1rem;
      margin-top: 0.95rem;
    }
    .vts-sort-word {
      display: inline-block;
      background: #1a212b;
      border: 1px solid #4c9ba6;
      color: #ffffff;
      padding: 0.55rem 1.2rem;
      border-radius: 10px;
      font-size: 1.12rem;
      font-weight: 800;
      margin: 0.6rem 0 0.85rem;
    }
    .vts-sort-bins {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 0.6rem;
    }
  `;
  viewContainer.appendChild(style);

  // Top bar
  const topBar = document.createElement('div');
  topBar.className = 'vts-topbar';
  const returnTarget = extraData.from || 'dagens_opgave';
  topBar.innerHTML = `
    <button type="button" class="vts-back-btn" id="vts-back">← ${getTranslation('back') || 'Tilbage'}</button>
    <button type="button" class="vts-back-btn" id="vts-top100">Top 100 Verber →</button>
  `;
  topBar.querySelector('#vts-back').onclick = () => navigateFn(returnTarget);
  topBar.querySelector('#vts-top100').onclick = () => navigateFn('top100_verber');
  viewContainer.appendChild(topBar);

  // Hero
  const hero = document.createElement('div');
  hero.className = 'vts-hero';
  hero.innerHTML = `
    <h1>Er / var / har været? (Verber)</h1>
    <p>Forstå de danske verbumstider gennem visuelle billedskemaer — fra tidslinjen og punktet/broen til tidsudtryk, har/er og kroppen i nuet.</p>
  `;
  viewContainer.appendChild(hero);

  // Stepper
  const stepper = document.createElement('div');
  stepper.className = 'vts-stepper';
  viewContainer.appendChild(stepper);

  // Body container
  const bodySlot = document.createElement('div');
  viewContainer.appendChild(bodySlot);

  function syncUrl(stepId) {
    const lang = getLang() || 'da';
    const targetHash = `#/${lang}/verber_tid/${stepId}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, '', targetHash);
    }
  }

  function renderStepper() {
    stepper.innerHTML = '';
    STEPS.forEach((step) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `vts-step-btn ${step.id === activeStepId ? 'active' : ''}`;
      const isDone = doneSet.has(step.id);
      btn.innerHTML = `
        <span>${step.shortTitle}</span>
        ${isDone ? '<span class="vts-step-check" aria-label="Gennemført">✓</span>' : ''}
      `;
      btn.onclick = () => {
        activeStepId = step.id;
        syncUrl(step.id);
        renderStepper();
        renderActiveStep();
      };
      stepper.appendChild(btn);
    });
  }

  function renderActiveStep() {
    const step = STEPS.find(s => s.id === activeStepId) || STEPS[0];
    bodySlot.innerHTML = '';

    let currentMode = step.defaultMode;
    let diagramError = '';
    let whyOpen = false;
    let taskIdx = 0;
    let score = 0;
    let answered = false;

    // 1. Diagram & Concept Card
    const conceptCard = document.createElement('div');
    conceptCard.className = 'vts-card';

    function renderConcept() {
      const activeModeObj = step.modes.find(m => m.id === currentMode) || step.modes[0];
      conceptCard.innerHTML = `
        <div class="vts-card-head">
          <div>
            <h2>${step.title}</h2>
            <p>${step.subtitle}</p>
          </div>
          <button type="button" class="vts-why-btn ${whyOpen ? 'open' : ''}" id="vts-why-toggle">? Hvorfor?</button>
        </div>
        <div class="vts-mode-row">
          ${step.modes.map(m => `
            <button type="button" class="vts-mode-btn ${m.id === currentMode ? 'active' : ''}" data-mode="${m.id}">
              ${m.label}
            </button>
          `).join('')}
        </div>
        <div class="vts-diagram-box" id="vts-svg-wrap">
          ${step.renderSvg(currentMode, diagramError)}
        </div>
        <div class="vts-example-line">${activeModeObj.example}</div>
        ${whyOpen ? `<div class="vts-why-drawer">${step.why}</div>` : ''}
      `;

      conceptCard.querySelector('#vts-why-toggle').onclick = () => {
        whyOpen = !whyOpen;
        renderConcept();
      };
      conceptCard.querySelectorAll('.vts-mode-btn').forEach(btn => {
        btn.onclick = () => {
          currentMode = btn.dataset.mode;
          diagramError = '';
          renderConcept();
        };
      });
    }

    renderConcept();
    bodySlot.appendChild(conceptCard);

    // 2. Tasks Card
    const taskCard = document.createElement('div');
    taskCard.className = 'vts-card';

    function renderTask() {
      if (taskIdx >= step.tasks.length) {
        doneSet.add(step.id);
        saveDoneSet(doneSet);
        renderStepper();

        const nextStep = STEPS[STEPS.findIndex(s => s.id === step.id) + 1];
        taskCard.innerHTML = `
          <div style="text-align:center; padding: 0.75rem 0;">
            <div class="vts-task-pill" style="display:inline-block; margin-bottom:0.65rem;">Trin ${step.num} gennemført</div>
            <h2 style="margin:0 0 0.4rem; color:#ffffff; font-size:1.35rem;">Godt klaret — ${score} af ${step.tasks.length} rigtige</h2>
            <p style="margin:0 0 1.2rem; color:#cbd5e1; font-size:0.95rem;">
              ${nextStep ? `Klar til næste billede: ${nextStep.title}?` : 'Du har gennemført alle 5 trin i Verber og tid.'}
            </p>
            <div style="display:flex; justify-content:center; gap:0.65rem; flex-wrap:wrap;">
              <button type="button" class="vts-back-btn" id="vts-retry">Prøv igen</button>
              ${nextStep ? `<button type="button" class="vts-next-btn" id="vts-go-next">Næste: ${nextStep.shortTitle} →</button>` : ''}
            </div>
          </div>
        `;
        taskCard.querySelector('#vts-retry').onclick = () => {
          taskIdx = 0;
          score = 0;
          answered = false;
          diagramError = '';
          renderConcept();
          renderTask();
        };
        const goNext = taskCard.querySelector('#vts-go-next');
        if (goNext && nextStep) {
          goNext.onclick = () => {
            activeStepId = nextStep.id;
            syncUrl(nextStep.id);
            renderStepper();
            renderActiveStep();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          };
        }
        return;
      }

      const t = step.tasks[taskIdx];
      answered = false;

      taskCard.innerHTML = `
        <div class="vts-task-head">
          <span class="vts-task-pill">Opgave ${taskIdx + 1} af ${step.tasks.length}</span>
          <span class="vts-score-pill">Score: ${score}</span>
        </div>
        <div class="vts-prompt">${t.prompt}</div>
        <div class="vts-opts">
          ${t.options.map(opt => `<button type="button" class="vts-opt-btn" data-opt="${opt}">${opt}</button>`).join('')}
        </div>
        <div id="vts-fb-slot"></div>
      `;

      const fbSlot = taskCard.querySelector('#vts-fb-slot');
      const optBtns = taskCard.querySelectorAll('.vts-opt-btn');

      optBtns.forEach(btn => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const chosen = btn.dataset.opt;
          const isCorrect = chosen === t.answer;

          optBtns.forEach(b => {
            b.disabled = true;
            if (b.dataset.opt === t.answer) b.classList.add('correct');
          });

          // Live diagram-spejling
          currentMode = t.mode;
          if (isCorrect) {
            score++;
            diagramError = '';
            renderConcept();
            fbSlot.innerHTML = `
              <div class="vts-feedback ok">
                <span><strong>Rigtigt!</strong> ${t.errorHint}</span>
                <button type="button" class="vts-next-btn" id="vts-next-q">${taskIdx + 1 < step.tasks.length ? 'Næste opgave →' : 'Se resultat →'}</button>
              </div>
            `;
          } else {
            btn.classList.add('wrong');
            diagramError = `Fejl-spejling: ${t.errorHint}`;
            renderConcept();
            fbSlot.innerHTML = `
              <div class="vts-feedback err">
                <span><strong>Ikke helt:</strong> ${t.errorHint}</span>
                <button type="button" class="vts-next-btn" id="vts-next-q">${taskIdx + 1 < step.tasks.length ? 'Næste opgave →' : 'Se resultat →'}</button>
              </div>
            `;
          }

          fbSlot.querySelector('#vts-next-q').onclick = () => {
            taskIdx++;
            diagramError = '';
            renderConcept();
            renderTask();
          };
        };
      });
    }

    renderTask();
    bodySlot.appendChild(taskCard);

    // 3. Optional Quick Sort Lab (Trin 2 & Trin 3)
    if (step.sortLab) {
      const sortWrap = document.createElement('div');
      sortWrap.className = 'vts-card';
      let sortIdx = 0;
      let sortScore = 0;
      let sortFeedback = '';

      function renderSort() {
        const items = step.sortLab.items;
        if (sortIdx >= items.length) {
          sortWrap.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
              <div>
                <h2 style="margin:0 0 0.2rem; font-size:1.05rem; color:#ffffff;">${step.sortLab.title}</h2>
                <p style="margin:0; color:#4ade80; font-size:0.9rem; font-weight:700;">Færdig — ${sortScore} af ${items.length} rigtige i første forsøg.</p>
              </div>
              <button type="button" class="vts-back-btn" id="vts-sort-reset">Sortér igen</button>
            </div>
          `;
          sortWrap.querySelector('#vts-sort-reset').onclick = () => {
            sortIdx = 0;
            sortScore = 0;
            sortFeedback = '';
            renderSort();
          };
          return;
        }

        const cur = items[sortIdx];
        sortWrap.innerHTML = `
          <div class="vts-task-head" style="margin-bottom:0.4rem;">
            <span class="vts-task-pill">${step.sortLab.title}</span>
            <span class="vts-score-pill">${sortIdx + 1} / ${items.length}</span>
          </div>
          <div class="vts-sort-card" style="text-align:center;">
            <div style="color:#94a3b8; font-size:0.84rem;">Hvor hører dette tidsudtryk hjemme?</div>
            <div class="vts-sort-word">${cur.text}</div>
            <div class="vts-sort-bins">
              ${step.sortLab.bins.map(b => `<button type="button" class="vts-opt-btn" data-bin="${b.id}">${b.label}</button>`).join('')}
            </div>
            ${sortFeedback ? `<div style="margin-top:0.7rem; font-size:0.86rem; color:${sortFeedback.startsWith('Rigtigt') ? '#4ade80' : '#f87171'}; font-weight:700;">${sortFeedback}</div>` : ''}
          </div>
        `;

        sortWrap.querySelectorAll('[data-bin]').forEach(btn => {
          btn.onclick = () => {
            const picked = btn.dataset.bin;
            if (picked === cur.target) {
              btn.classList.add('correct');
              sortScore++;
              sortFeedback = `Rigtigt: "${cur.text}" hører til her.`;
              setTimeout(() => {
                sortIdx++;
                sortFeedback = '';
                renderSort();
              }, 420);
            } else {
              btn.classList.add('wrong');
              sortFeedback = `Prøv igen: Tænk på hvor "${cur.text}" ligger i forhold til NU.`;
              setTimeout(() => renderSort(), 650);
            }
          };
        });
      }

      renderSort();
      bodySlot.appendChild(sortWrap);
    }
  }

  syncUrl(activeStepId);
  renderStepper();
  renderActiveStep();
  container.appendChild(viewContainer);
}
