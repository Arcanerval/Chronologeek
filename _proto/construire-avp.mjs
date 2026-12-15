/* Construit `data-avp-en.js`, les donnees de la triple timeline Alien /
   Predator / Alien VS. Predator, depuis le document de Niko « AVP.txt ».
   Les textes affiches en sont decoupes mot pour mot : accroche, reperes de
   lecture, titres, dates, notes et raisons d'exclusion. Ce fichier ne
   s'edite pas a la main, on corrige le script et on le rejoue.

   Dix-huitieme univers du site (proto du 13 decembre 2026), source anglaise.

   Trois parcours, les trois listes du document :
   - `erasAlien`    Alien seul, fait de `{ref}` : le parcours de base de la
                    page (Niko, 13 decembre 2026), bascule Alien / AVP / Predator ;
   - `eras`         Alien VS. Predator, la liste complete, la seule qui porte
                    les entrees (hash `#avp`) ;
   - `erasPredator` Predator seul, fait de `{ref}`.
   Le document ne donne d'ordre que dans chaque liste : un `{ref}` garde
   l'ordre de sa liste, meme quand il differe de la liste AVP (Black, White &
   Blood d'Alien ferme la liste Alien, il est au milieu de la liste AVP).

   Ce que le document ne donne pas, et qui est donc pose ici, a valider a
   l'ecran :
   - les bornes des eres (noms et images de Niko) ; une ere vide dans un
     parcours n'y paraît pas, et son encre garde son rang (`rg`) ;
   - les niveaux : films et serie `must`, Killer of Killers et Alien:
     Isolation `important`, le reste `bonus` ;
   - le titre en casse de titre (le document met les grandes oeuvres en
     capitales) ;
   - la franchise de chaque oeuvre (pastille ALIEN / PREDATOR / AVP, montree
     dans le parcours AVP seulement).

   Corrections de graphie (regle du site, dites a Niko) : « brought » ->
   « bought », « a Alien » -> « an Alien », « i talked » -> « I talked »,
   « WHATS » -> « What's », « AVS Universe » -> « AVP Universe ».

   Les vignettes sont celles de Niko (table `IMG`). Les fiches de la carte
   ouverte viennent de TMDB et de RAWG, relevees dans `avp-cache.json`. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DESC, LIENS } from './avp-desc.mjs';

const ICI = path.dirname(fileURLToPath(import.meta.url));

/* ── Le lexique commun, repris de God of War ──────────────────────────── */
const src = fs.readFileSync(path.join(ICI, 'data-godofwar-en.js'), 'utf8');
const bac = { console };
bac.window = bac;
new Function('window', src)(bac);
const T = JSON.parse(JSON.stringify(bac.CG.t));
T.nav.avp = 'Alien / Predator';
T.legal3 = T.legal3.replace(' and God of War', ', God of War and Alien / Predator');

const ech = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                  .replace(/"/g, '&quot;').replace(/'/g, '&#x27;');

/* ── Les entrees ─────────────────────────────────────────────────────────
   cle | type | date | titre | niveau | franchise (A, P, X = AVP) | reperes | note
   Reperes : f = flashback, p = parallele, n = canonicite non confirmee. */
const LIGNES = `
prey|film|1719|Prey|must|P
predator|film|1987|Predator|must|P
eotd-aftermath|roman|1987|Predator: Eyes of the Demon – Aftermath|bonus|P
predator2|film|1997|Predator 2|must|P
iib-drugwar|roman|~2000|Predator: If It Bleeds – Drug War|bonus|P
stalking|roman|1997-~2020|Predator: Stalking Shadows|bonus|P|np|During the events of The Predator
avp|film|2004|Alien vs. Predator|must|X
avpr|film|2004|Alien vs. Predator: Requiem|must|X
turnabout|roman|2008|Predator: Turnabout|bonus|P
predators|film|2010|Predators|must|P
preserve-game|comic|~2010|Predators: Preserve the Game (Surviving Life)|bonus|P|n
up-kyodai|roman|~2010|Aliens vs. Predators: Ultimate Prey – Kyodai|bonus|X
iib-tin|roman|~2015|Predator: If It Bleeds – Tin Warrior|bonus|P
iib-rematch|roman|~2017|Predator: If It Bleeds – Rematch|bonus|P
hunters|roman|~2018|The Predator: Hunters and Hunted|bonus|P
thepredator|film|2018|The Predator|must|P
ted|video|2023|TED Conference, 2023|bonus|A
huntinggrounds|jeu|2025|Predator: Hunting Grounds|bonus|P|n
bloodshed|comic|~2030|Predator: Bloodshed|bonus|P
dayhunter|comic|2056|Predator: Day of the Hunter|bonus|P
thepreserve|comic|2062|Predator: The Preserve|bonus|P
lasthunt|comic|2068|Predator: The Last Hunt|bonus|P
happybday|video|2078|Happy Birthday, David|bonus|A
prometheus|film|2093|Prometheus|must|A
crossing|video|2094|The Crossing|bonus|A
meetwalter|video|2103|Meet Walter|bonus|A
covorigins|roman|2103|Alien: Covenant – Origins|bonus|A
lastsupper|video|2104|The Last Supper|bonus|A
covenant|film|2104|Alien: Covenant|must|A
advent|short|2104|Advent|bonus|A
davidslab|short|~2117|David’s Lab: Last Signs of Life|bonus|A
harvest|short|~2119|Alien: Harvest|bonus|A
earth|serie|2120|Alien: Earth|must|A||Season 1
alien|film|2122|Alien|must|A
ore|short|~2122|Alien: Ore|bonus|A
containment|short|~2125|Alien: Containment|bonus|A
specimen|short|~2125|Alien: Specimen|bonus|A
alone|short|~2125|Alien: Alone|bonus|A
isocomic|comic|2137|Alien: Isolation|bonus|A
isolation|jeu|2137|Alien: Isolation|important|A||You can watch Alien: Isolation – The Digital Series if you prefer
blackout|jeu|2137|Alien: Blackout|bonus|A
defiance|comic|2137|Aliens: Defiance|bonus|A
extravehicular|comic|2138|FCBD 2016 Aliens: Defiance – Extravehicular|bonus|A
prototype|roman|~2139|Alien: Prototype|bonus|A
resistance|comic|2140|Aliens: Resistance|bonus|A
rescue|comic|~2140|Aliens: Rescue|bonus|A
romuluscomic|comic|2142|Alien: Romulus|bonus|A
romulus|film|2142|Alien: Romulus|must|A
rogueinc|jeu|2142|Alien: Rogue Incursion|bonus|A
paradiso|comic|~2153|Alien: Paradiso|bonus|A
annual2023|comic|2156|Alien Annual (2023)|bonus|A
outofshadows|roman|2159|Alien: Out of the Shadows|bonus|A
echo|roman|2172|Alien: Echo|bonus|A
riverofpain|roman|2179|Alien: River of Pain|bonus|A
aliens|film|2179|Aliens|must|A
nightshift|short|2179|Alien: Night Shift|bonus|A|p|During Aliens
coldforge|roman|2179|Alien: The Cold Forge|bonus|A
alien3|film|2179|Alien³|must|A
bishop|roman|2180|Aliens: Bishop|bonus|A
charybdis|roman|2184|Aliens: Into Charybdis|bonus|A
dusttodust|comic|~2185|Aliens: Dust to Dust|bonus|A
cult|roman|~2185|Alien: Cult|bonus|A
colonywar|roman|2186|Alien: Colony War|bonus|A
infernosfall|roman|2187|Alien: Inferno’s Fall|bonus|A
enemy|roman|2187|Alien: Enemy of My Enemy|bonus|A
seventhcircle|roman|~2187|Alien: Seventh Circle|bonus|A
riftwar|roman|~2190|Aliens vs. Predator: Rift War|bonus|X
annual2022|comic|2193|Alien Annual (2022)|bonus|A
thaw|comic|2195|Alien: Thaw|bonus|A
darkdescent|jeu|2198|Aliens: Dark Descent|bonus|A
perfectorg|roman|~2199|Alien: Perfect Organisms|bonus|A
thicker|comic|~2200|Alien vs. Predator: Thicker Than Blood|bonus|X
bloodlines|comic|2200|Alien: Bloodlines|bonus|A
vasquez|roman|2201|Aliens: Vasquez|bonus|A
revival|comic|2202|Alien: Revival|bonus|A
infiltrator|roman|2202|Alien: Infiltrator|bonus|A
fireteam|jeu|2202|Aliens: Fireteam Elite|bonus|A
fireteam2|jeu|2207|Aliens: Fireteam Elite 2|bonus|A
descendant|comic|2208|Alien: Descendant|bonus|A
avpgame|jeu|~2209|Aliens vs. Predator|bonus|X
aftermath|comic|2214|Alien: Aftermath|bonus|A
icarus|comic|2217|Alien: Icarus|bonus|A
kingmaker|comic|~2218|Alien: Kingmaker (Comics Giveaway Day 2026)|bonus|A
kingkiller|comic|~2218|Alien: King Killer|bonus|A
fieldreport|comic|2179|Aliens: Field Report|bonus|A|f
fs-aliens|comic|2179-2219|Aliens: Fire and Stone|bonus|A
fs-prometheus|comic|2219|Prometheus: Fire and Stone|bonus|A
fs-avp|comic|2219|Alien vs. Predator: Fire and Stone|bonus|X
fs-predator|comic|2219|Predator: Fire and Stone|bonus|P
fs-omega|comic|2219|Prometheus: Fire and Stone – Omega|bonus|A
ld-predator|comic|~2220|Predator: Life and Death|bonus|P
ld-prometheus|comic|~2220|Prometheus: Life and Death|bonus|A
ld-aliens|comic|~2220|Aliens: Life and Death|bonus|A
ld-avp|comic|~2220|Alien vs. Predator: Life and Death|bonus|X
ld-final|comic|~2220|Prometheus: Life and Death – Final Conflict|bonus|A
deadorbit|comic|2295|Aliens: Dead Orbit|bonus|A
resurrection|film|2381|Alien Resurrection|must|A
uncivilwar|roman|2381|Alien: Uncivil War|bonus|A
badlandscomic|comic|~2400|Predator: Badlands|bonus|P
badlands|film|~2400|Predator: Badlands|must|P
killerofkillers|filmanim|841-???|Predator: Killer of Killers|important|P|f
pbwb|comic|~1850-???|Predator: Black, White & Blood|bonus|P|fp|Before and during all the saga
abwb|comic|~2189-???|Alien: Black, White & Blood|bonus|A|fp|During all the saga
seaofsorrows|roman|2497|Alien: Sea of Sorrows|bonus|A
phalanx|roman|~2514|Aliens: Phalanx|bonus|A
up-anothermother|roman|~2534|Aliens vs. Predators: Ultimate Prey – Another Mother|bonus|X
iib-devildogs|roman|~2680|Predator: If It Bleeds – Devil Dogs|bonus|P
eotd-titans|roman|~2692|Predator: Eyes of the Demon – The Titans|bonus|P
incursion|roman|2692|Predator: Incursion (The Rage War 1)|bonus|P
invasion|roman|2692|Alien: Invasion (The Rage War 2)|bonus|A
armageddon|roman|2692|Alien vs. Predator: Armageddon (The Rage War 3)|bonus|X
iib|roman|???|Predator: If It Bleeds|bonus|P|fp|Before and during all the saga · All other stories
eotd|roman|???|Predator: Eyes of the Demon|bonus|P|fp|Before and during all the saga · All other stories
ultimateprey|roman|???|Aliens vs. Predators: Ultimate Prey|bonus|X||Before and during all the saga · All other stories
`.trim().split('\n');

const E = {};
const ORDRE = [];
for (const l of LIGNES) {
  const [k, type, date, title, level, fr, rep = '', note = ''] = l.split('|');
  if (E[k]) throw new Error('cle en double : ' + k);
  const e = { id: 'avp-' + k, type, level, title, date, fr };
  const tags = [];
  if (rep.includes('f')) tags.push('flashback');
  if (rep.includes('p')) tags.push('parallel');
  if (rep.includes('n')) tags.push('nc');
  if (tags.length) e.tags = tags;
  if (note) e.note = note;
  E[k] = e;
  ORDRE.push(k);
}

/* ── Les synopsis et les liens YouTube (avp-desc.mjs), demandes par Niko
   le 15 decembre 2026 : tout l'ecrit et toutes les videos en ont un. */
for (const [k, [en]] of Object.entries(DESC)) {
  if (!E[k]) throw new Error('synopsis sans entree : ' + k);
  E[k].desc = en;
}
for (const [k, href] of Object.entries(LIENS)) {
  if (!E[k]) throw new Error('lien sans entree : ' + k);
  E[k].link = { href, label: 'Watch on YouTube' };
}
{
  const sans = ORDRE.filter(k => (['roman', 'comic', 'video'].includes(E[k].type) || E[k].tmdb === '0') && !E[k].desc);
  if (sans.length) throw new Error('ecrit ou video sans synopsis : ' + sans.join(', '));
}

/* ── Le badge VO (francais seulement) ─────────────────────────────────
   L'ecrit sans edition francaise a la BnF (releve le 13 decembre 2026 :
   Vestron pour Dark Horse, Panini pour Marvel, Huginn & Muninn pour trois
   romans), et l'ecran jamais double : les videos virales et les courts du
   40e anniversaire. Les jeux n'en portent pas. */
const AVEC_VF = new Set(['outofshadows', 'seaofsorrows', 'riverofpain', 'defiance', 'resistance', 'rescue',
  'thicker', 'dusttodust', 'deadorbit', 'fs-aliens', 'fs-prometheus', 'fs-avp', 'fs-predator',
  'ld-predator', 'ld-prometheus', 'ld-aliens', 'ld-avp', 'ld-final', 'bloodlines', 'revival', 'thaw',
  'icarus', 'descendant', 'abwb', 'paradiso', 'dayhunter', 'thepreserve', 'lasthunt']);
for (const k of ORDRE) {
  const t = E[k].type;
  if ((t === 'roman' || t === 'comic') && !AVEC_VF.has(k)) E[k].lang = 'vo';
  if (t === 'video' || t === 'short') E[k].lang = 'vo';
}

/* ── Les six eres, nommees et illustrees par Niko le 13 decembre 2026.
   Les bornes sont celles de la liste AVP : The Frontier est fondue dans
   Colonial Marines, l'ancienne Far Reaches et les anthologies dans The
   Distant Future. The Far Reaches n'existe qu'en Predator seul, ou elle
   prend tout ce qui suit la Terre (pas de fin). */
const ART = n => { const f = ['webp', 'jpg', 'png', 'avif'].map(x => n + '.' + x)
  .find(x => fs.existsSync(path.join(path.dirname(ICI), 'images', x))); return f ? '/images/' + f : undefined; };
const ERES = [
  { title: 'Earth, the Hunting Ground', phase: 'ERA 1', fin: 'thepredator', art: ART('predatorhuntingera') },
  { title: 'The Age of Weyland', phase: 'ERA 2', fin: 'davidslab', art: ART('weylandera') },
  { title: 'The Perfect Organism', phase: 'ERA 3', fin: 'rogueinc', art: ART('perfectorganismera') },
  { title: 'Colonial Marines', phase: 'ERA 4', fin: 'ld-final', art: ART('colonialmarinesera') },
  { title: 'The Distant Future', phase: 'ERA 5', fin: 'ultimateprey', art: ART('aliendistantfutureera') },
  { title: 'The Far Reaches', phase: 'ERA 6', fin: null, art: ART('predatorfarreachesera') }
];
const ERE_DE = {};
{
  let i = 0;
  for (const k of ORDRE) { ERE_DE[k] = i; if (k === ERES[i].fin) i++; }
  if (i !== ERES.filter(e => e.fin).length) throw new Error('bornes d\'eres incoherentes');
}

/* ── Alien seul et Predator seul : les listes du document, dans leur ordre.
   L'ere d'une entree est la sienne dans la liste AVP, sauf ce que
   `ERE_FORCEE` deplace. */
const ALIEN = `ted happybday prometheus crossing meetwalter covorigins
  lastsupper covenant advent davidslab harvest earth alien ore
  containment specimen alone isocomic isolation blackout defiance extravehicular prototype
  resistance rescue romuluscomic romulus rogueinc paradiso annual2023 outofshadows echo
  riverofpain aliens nightshift coldforge alien3 bishop charybdis dusttodust cult colonywar
  infernosfall enemy seventhcircle annual2022 thaw darkdescent perfectorg bloodlines vasquez
  revival infiltrator fireteam fireteam2 descendant aftermath icarus kingmaker kingkiller
  deadorbit resurrection uncivilwar seaofsorrows phalanx abwb`.split(/\s+/);
const PREDATOR = `prey predator eotd-aftermath predator2 iib-drugwar stalking turnabout predators
  preserve-game iib-tin iib-rematch hunters thepredator huntinggrounds bloodshed dayhunter
  thepreserve lasthunt badlandscomic badlands killerofkillers pbwb iib eotd`.split(/\s+/);
/* Predator seul n'a pas d'ere Weyland (Niko) : ce qu'elle porte reste sur Terre. */
const ERE_FORCEE = { predator: { huntinggrounds: 0, bloodshed: 0, dayhunter: 0, thepreserve: 0, lasthunt: 0,
  badlandscomic: 5, badlands: 5, killerofkillers: 5, pbwb: 5, iib: 5, eotd: 5 } };

/* Une note qui change dans un parcours : celle de la liste Predator. */
const NOTE_PREDATOR = {
  iib: 'Before and during all the saga · All other stories except Devil Dogs (canon to the AVP Universe only)',
  eotd: 'Before and during all the saga · All other stories except The Titans (canon to the AVP Universe only)'
};

/* ── Vignettes et fiches : TMDB pour l'ecran, RAWG pour les jeux ──────────
   Relevees une fois, gardees dans `avp-cache.json`. */
const RECH = {
  prey: ['movie', 'Prey', 2022], predator: ['movie', 'Predator', 1987],
  predator2: ['movie', 'Predator 2', 1990], avp: ['movie', 'AVP: Alien vs. Predator', 2004],
  avpr: ['movie', 'Aliens vs Predator: Requiem', 2007], predators: ['movie', 'Predators', 2010],
  thepredator: ['movie', 'The Predator', 2018], prometheus: ['movie', 'Prometheus', 2012],
  covenant: ['movie', 'Alien: Covenant', 2017], alien: ['movie', 'Alien', 1979],
  aliens: ['movie', 'Aliens', 1986], alien3: ['movie', 'Alien³', 1992],
  romulus: ['movie', 'Alien: Romulus', 2024], resurrection: ['movie', 'Alien Resurrection', 1997],
  badlands: ['movie', 'Predator: Badlands', 2025], killerofkillers: ['movie', 'Predator: Killer of Killers', 2025],
  earth: ['tv', 'Alien: Earth', 2025],
  harvest: ['movie', 'Alien: Harvest', 2019], ore: ['movie', 'Alien: Ore', 2019],
  containment: ['movie', 'Alien: Containment', 2019], specimen: ['movie', 'Alien: Specimen', 2019],
  alone: ['movie', 'Alien: Alone', 2019], nightshift: ['movie', 'Alien: Night Shift', 2019],
  isolation: ['game', 'Alien: Isolation'], blackout: ['game', 'Alien: Blackout'],
  darkdescent: ['game', 'Aliens: Dark Descent'], fireteam: ['game', 'Aliens: Fireteam Elite'],
  fireteam2: ['game', 'Aliens: Fireteam Elite 2'], rogueinc: ['game', 'Alien: Rogue Incursion'],
  avpgame: ['game', 'Aliens vs. Predator'], huntinggrounds: ['game', 'Predator: Hunting Grounds']
};
const CACHE_F = path.join(ICI, 'avp-cache.json');
const CACHE = fs.existsSync(CACHE_F) ? JSON.parse(fs.readFileSync(CACHE_F, 'utf8')) : {};
const net = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/³/g, '3').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim();
const SANS = [];
for (const [k, [media, q, an]] of Object.entries(RECH)) {
  if (!CACHE[k]) {
    try {
      if (media === 'game') {
        const r = await (await fetch('https://api.rawg.io/api/games?key=' + bac.CG.rawgKey +
          '&search=' + encodeURIComponent(q) + '&page_size=8')).json();
        const g = (r.results || []).find(x => net(x.name) === net(q));
        CACHE[k] = g ? { id: String(g.id), img: g.background_image } : { aucun: true };
      } else {
        const r = await (await fetch('https://api.themoviedb.org/3/search/' + media + '?api_key=' +
          bac.CG.tmdbKey + '&language=en-US&query=' + encodeURIComponent(q) +
          (media === 'movie' ? '&primary_release_year=' : '&first_air_date_year=') + an)).json();
        const m = (r.results || [])[0];
        CACHE[k] = m ? { id: String(m.id), titre: m.title || m.name, img: m.backdrop_path || m.poster_path } : { aucun: true };
      }
    } catch (err) { console.log('  reseau : ' + k + ' (' + err.message + ')'); continue; }
  }
  const c = CACHE[k];
  if (!c || c.aucun) { SANS.push(k); continue; }
  E[k].media = media;
  E[k].tmdb = c.id;
  if (c.img) E[k].img = media === 'game' ? c.img : 'https://image.tmdb.org/t/p/w780' + c.img;
}
fs.writeFileSync(CACHE_F, JSON.stringify(CACHE, null, 1) + '\n', 'utf8');
for (const k of ORDRE) if (!E[k].media) { E[k].media = 'tv'; E[k].tmdb = '0'; }

/* ── Les vignettes de Niko, deposees dans images/ le 13 decembre 2026 ──
   Le nom est cherche sous toutes ses extensions ; le WebP x4 se pose a la
   publication. Les fiches TMDB/RAWG restent pour la carte ouverte. */
const IMG = {
  prey: 'prey', predator: 'predator1987', 'eotd-aftermath': 'eyesofthedemon', predator2: 'predator2',
  'iib-drugwar': 'ifitbleeds', stalking: 'stalkingshadows', avp: 'alienvspredator', avpr: 'avprequiem',
  turnabout: 'predatorturnabout', predators: 'predators', 'up-kyodai': 'avpultimateprey',
  'preserve-game': 'predatorspreservethegame', 'iib-tin': 'ifitbleeds', 'iib-rematch': 'ifitbleeds',
  hunters: 'huntersandhunted', thepredator: 'thepredator', ted: 'ted2023',
  huntinggrounds: 'huntinggrounds', bloodshed: 'predatorbloodshed', dayhunter: 'predatordayofthehunter',
  thepreserve: 'predatorthepreserve', lasthunt: 'predatorthelasthunt', happybday: 'happybirthdaydavid',
  prometheus: 'prometheus', crossing: 'covenantthecrossing', covorigins: 'aliencovenantorigins',
  meetwalter: 'covenantmeetwalter',
  lastsupper: 'covenantlastsupper', covenant: 'aliencovenant', advent: 'covenantadvent',
  davidslab: 'covenantdavidslab', harvest: 'alienharvest', earth: 'alienearth', alien: 'alienmovie',
  ore: 'alienore', containment: 'aliencontainment', specimen: 'alienspecimen', alone: 'alienalone',
  isocomic: 'alienisolationcomic', isolation: 'alienisolation', blackout: 'alienblackout',
  defiance: 'aliensdefiance', extravehicular: 'aliensdefianceextravehicular', prototype: 'alienprototype',
  resistance: 'aliensresistance', rescue: 'aliensrescue', romuluscomic: 'alienromuluscomic',
  romulus: 'alienromulus', rogueinc: 'alienrogueincursion', paradiso: 'alienparadiso',
  annual2023: 'alienannual2023', outofshadows: 'alienoutoftheshadows', echo: 'alienecho',
  riverofpain: 'alienriverofpain', aliens: 'aliensmovie', nightshift: 'aliennightshift',
  coldforge: 'alienthecoldforge', alien3: 'alien3', bishop: 'aliensbishop', charybdis: 'aliensintocharybdis',
  dusttodust: 'aliensdusttodust', cult: 'aliencult', colonywar: 'aliencolonywar',
  infernosfall: 'alieninfernosfall', enemy: 'alienenemyofmyenemy', seventhcircle: 'alienseventhcircle',
  riftwar: 'avpriftwar', annual2022: 'alienannual2022', thaw: 'alienthaw', darkdescent: 'aliensdarkdescent',
  perfectorg: 'alienperfectorganisms', thicker: 'avpthickerthanblood', bloodlines: 'alienbloodlines',
  vasquez: 'aliensvasquez', revival: 'alienrevival', infiltrator: 'aliensinfiltrator',
  fireteam: 'aliensfireteamelite', fireteam2: 'aliensfireteamelite2', descendant: 'aliendescendant',
  avpgame: 'avpgame', aftermath: 'aliensaftermath', icarus: 'alienicarus', kingmaker: 'alienkingmaker',
  kingkiller: 'alienkingkiller', fieldreport: 'aliensfieldreport', 'fs-aliens': 'aliensfireandstone',
  'fs-prometheus': 'prometheusfireandstone', 'fs-avp': 'avpfireandstone', 'fs-predator': 'predatorfireandstone',
  'fs-omega': 'prometheusfireandstoneomega', 'ld-predator': 'predatorlifeanddeath',
  'ld-prometheus': 'prometheuslifeanddeath', 'ld-aliens': 'alienslifeanddeath', 'ld-avp': 'avplifeanddeath',
  'ld-final': 'prometheuslifeanddeathfinalconflict', deadorbit: 'aliensdeadorbit',
  resurrection: 'alienresurrection', uncivilwar: 'alienuncivilwar', badlandscomic: 'predatorbadlandscomic',
  badlands: 'predatorbadlands', killerofkillers: 'predatorkillerofkillers', pbwb: 'predatorblackwhiteblood',
  abwb: 'alienblackwhiteblood', seaofsorrows: 'alienseaofsorrows', phalanx: 'aliensphalanx',
  'up-anothermother': 'avpultimateprey', 'iib-devildogs': 'ifitbleeds', 'eotd-titans': 'eyesofthedemon',
  incursion: 'predatorincursion', invasion: 'alieninvasion', armageddon: 'avparmageddon',
  iib: 'ifitbleeds', eotd: 'eyesofthedemon', ultimateprey: 'avpultimateprey'
};
const IMAGES = fs.readdirSync(path.join(path.dirname(ICI), 'images'));
const MANQUE = [];
for (const k of ORDRE) {
  delete E[k].img;
  const base = IMG[k];
  const f = base && ['webp', 'jpg', 'jpeg', 'png', 'avif'].map(x => base + '.' + x).find(n => IMAGES.includes(n));
  if (f) E[k].img = '/images/' + f; else MANQUE.push(k);
}

/* ── L'accroche, decoupee du document ──────────────────────────────────── */
const ic = {
  cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/>' +
       '<path d="M8 2v4M16 2v4M3 10h18"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  flash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/>' +
         '<path d="M3 4v5h5M12 8v5l3 2"/></svg>',
  canon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/></svg>',
  trois: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="5"/><circle cx="16" cy="9" r="5"/>' +
         '<circle cx="12" cy="16" r="5"/></svg>'
};

/* Ce qui est ecarte : chaque ligne du document coupee a son deux-points. */
const ECARTES = [
  ['Blade Runner, Soldier, Firefly...', 'Not canon.'],
  ['Mike Tanaka’s X account', 'Official in-universe crew member of the Sebastopol in Alien Isolation posting tweets about the events of the game, you can read it <a href="https://x.com/MikeTanaka2095" target="_blank" rel="noopener">here</a> after completing the game.', true],
  ['Novelizations', 'Their own canonicity, watch the movies.'],
  ['Alien The Roleplaying Game', 'Canon tabletop RPG with nice lore but hard to fit in a timeline.'],
  ['The Bantam Books and DH Press Aliens novels', 'Myth and legends, probably not canon.'],
  ['Aliens Bughunt', 'Myth and legends, probably not canon.'],
  ['Tabletop games', 'Myth and legends, probably not canon.'],
  ['All the comics not in the timeline', 'Myth and legends, probably not canon.'],
  ['All the novels not in the timeline', 'Myth and legends, probably not canon.'],
  ['All the video games not in the timeline', 'Myth and legends, probably not canon.'],
  ['Viral marketing websites and videos', 'Not interesting in a timeline.'],
  ['Crossovers with other sagas', 'Obviously not canon.'],
  ['Crucified and Moments of Extraction Predator shorts', 'Weird stuff adding nothing.']
];
/* Les sources du document vivent dans `SOURCES` d'`e-app.js` (cle `avp`),
   au bas du depliant des filtres, comme sur toutes les timelines. */

const NOTES =
  '<p class="intro-lead">If you’re here it’s either because you watched some of the movies and want to ' +
  'discover the 3 expanded universes or because you want to discover one or all full 3 universes of Alien, ' +
  'Predator and Alien VS. Predator. The Alien VS. Predator Timeline is a really huge list with several little ' +
  'continuity issues caused by the different retcons and prequels released through the years, but you can ' +
  'still put it all together for now. This guide is spoiler free like the others.</p>' +
  '<div class="intro-tags">' +
  '<span class="itag pc-avp">' + ic.check + 'This guide works for first-time watch as well as rewatches. ' +
  'You’re on the Alien VS. Predator Timeline: you can switch to Alien or Predator only higher up.</span>' +
  '<span class="itag pc-first">' + ic.check + 'This guide works for first-time watch as well as rewatches. ' +
  'You’re on the Alien Timeline: you can switch to Predator or Alien VS. Predator higher up.</span>' +
  '<span class="itag pc-predator">' + ic.check + 'This guide works for first-time watch as well as rewatches. ' +
  'You’re on the Predator Timeline: you can switch to Alien or Alien VS. Predator higher up.</span>' +
  /* La phrase de l'ordre de sortie n'est pas dans le document : ecrite ici. */
  '<span class="itag pc-release">' + ic.check + 'You’re following the release order: every work of the three ' +
  'universes in the order it came out, from Alien in 1979 to today. You can switch to Alien, Alien VS. Predator ' +
  'or Predator higher up.</span></div>' +
  '<div class="keys-title">How to read this</div><div class="keys">' +
  '<div class="key"><div class="key-h">' + ic.trois + 'The 3 timelines</div>' +
  '<p>Xenomorphs don’t exist in the Predator Universe, Predators don’t exist in the Alien Universe, but both ' +
  'exist in the Alien VS. Predator Universe, these are 3 separate entities. If a Predator shows up in an Alien ' +
  'project, that project is in the AVP Universe only. But some elements and references work across the ' +
  'universes, like the Weyland-Yutani Corporation existing in the Predator’s one. Easter-eggs are not an ' +
  'indicator of canon because if we follow this, Blade Runner and even Firefly are in the same universe ' +
  'because of Weyland-Yutani mentions. If you see Alien references in Predator or the other way around, it’s ' +
  'because they also share a universe together. You can also see references to AVP in some Predator movies, ' +
  'so the headcanon stuff I talked about in Canonicity is relevant.</p></div>' +
  '<div class="key"><div class="key-h">' + ic.cal + 'Calendar</div>' +
  '<p>The saga happens in “our” world so we’ll count in years like we do.</p></div>' +
  '<div class="key"><div class="key-h">' + ic.flash + 'Flashbacks &amp; parallels</div>' +
  '<p>Some events work better as a FLASHBACK for understanding, and are marked as such.</p>' +
  '<p>Others happen at the same time as a media before them and since you can’t watch both of them at the ' +
  'same time they are marked PARALLEL and are detailed further so you understand better the timeline.</p></div>' +
  '<div class="key"><div class="key-h">' + ic.canon + 'Canonicity</div>' +
  '<p>Contrary to what they did with Star Wars, when Disney bought Fox and by extension the Alien and Predator ' +
  'franchises, they did not erase the extended universe, but the books, games and comics were never ' +
  'considered primary canon like Star Wars so new authors often did like they never existed. So until ' +
  'something gets retconned by new material, we will consider them as a part of the main universe. ' +
  'Everything labeled as myths and legends in the What’s Left Out section may have happened but should not ' +
  'be considered fully canon, just tales or hearsays. We use different sources like the official ' +
  'in-universe document known as “Weyland-Yutani Report” depicting many events of the saga. With the ' +
  'release of Prometheus in 2012 and Isolation in 2014, many things changed within Fox: comics and novels ' +
  'were organized under much closer studio oversight, so you’ll find mainly works released after 2014 here. ' +
  'Some people say that AVP Universe doesn’t exist and that Predator’s one contains all the stories from ' +
  'Alien and AVP, define your own headcanon until Disney officially talks about it.</p></div></div>' +
  '<details class="cuts"><summary>What’s left out and why?<span class="n">' +
  ECARTES.length + ' entries</span>' +
  '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
  '</summary><div class="cuts-body"><dl class="cuts-list">' +
  ECARTES.map(([t, d, html]) => '<div class="cut"><dt>' + ech(t) + '</dt>' +
    '<dd>' + (html ? d : ech(d)) + '</dd></div>').join('') +
  '</dl></div></details>';

/* ── Les trois parcours ────────────────────────────────────────────────── */
const dansEres = (cles, parcours) => {
  const par = ERES.map(() => []);
  for (const k of cles) {
    if (!E[k]) throw new Error(parcours + ' : cle inconnue ' + k);
    const i = (ERE_FORCEE[parcours] || {})[k] ?? ERE_DE[k];
    par[i].push(k);
  }
  return par;
};
const AVP_ERES = dansEres(ORDRE, 'avp');
const entete = i => ({ title: ERES[i].title, phase: ERES[i].phase, art: ERES[i].art, rg: i });

const refDe = (k, parcours) => {
  const x = { ref: E[k].id };
  if (parcours === 'predator' && NOTE_PREDATOR[k]) x.note = NOTE_PREDATOR[k];
  return x;
};
const autre = (cles, parcours) => dansEres(cles, parcours)
  .map((ks, i) => ks.length ? { ...entete(i), entries: ks.map(k => refDe(k, parcours)) } : null)
  .filter(Boolean);

/* ── L'ordre de sortie, le quatrieme parcours (`#release`) ───────────────
   Demande par Niko le 13 decembre 2026. Les eres sont des periodes de
   production, posees par moi, a valider a l'ecran. Les dates viennent de
   Xenopedia (avp.fandom.com, API MediaWiki) ; la sortie americaine quand
   les deux pays different, la premiere edition pour un livre. Une serie de
   comics porte sa periode (premier et dernier numero, au mois pres chez Dark
   Horse), un numero Marvel la date du #1. Ce qui a paru dans un meme livre
   reste une seule sortie : les trois anthologies recollent leurs nouvelles
   (`covers`). */
const SORTIE = [
  { title: 'THE ORIGINAL FILMS · 1979-1997', phase: 'ERA 1', rg: 2, art: ART('perfectorganismera'), ids: [
    ['alien', '1979-05-25'], ['aliens', '1986-07-18'], ['predator', '1987-06-12'],
    ['predator2', '1990-11-21'], ['alien3', '1992-05-22'], ['resurrection', '1997-11-26']] },
  { title: 'THE CROSSOVER YEARS · 2004-2010', phase: 'ERA 2', rg: 0, art: ART('predatorhuntingera'), ids: [
    ['avp', '2004-08-13'], ['avpr', '2007-12-25'], ['turnabout', '2008-03-11'],
    ['avpgame', '2010-02-16'], ['predators', '2010-07-09'], ['preserve-game', '2010-07']] },
  { title: 'THE PROMETHEUS YEARS · 2012-2018', phase: 'ERA 3', rg: 1, art: ART('weylandera'), ids: [
    ['ted', '2012-02-28'], ['happybday', '2012-04-17'], ['prometheus', '2012-06-08'],
    ['outofshadows', '2014-01-28'], ['isocomic', '2014-07'], ['seaofsorrows', '2014-07-25'],
    ['fieldreport', '2014-09'], ['fs-aliens', '2014-09/2014-12'], ['fs-prometheus', '2014-09/2014-12'],
    ['isolation', '2014-10-07'], ['fs-avp', '2014-10/2015-01'], ['fs-predator', '2014-10/2015-01'],
    ['riverofpain', '2014-11-25'], ['fs-omega', '2015-02'], ['incursion', '2015-10-20'],
    ['ld-predator', '2016-03/2016-06'], ['defiance', '2016-04/2017-06'], ['invasion', '2016-04-26'],
    ['extravehicular', '2016-05'], ['ld-prometheus', '2016-06/2016-09'], ['ld-aliens', '2016-09/2016-12'],
    ['armageddon', '2016-09-28'], ['ld-avp', '2016-12/2017-03'], ['lastsupper', '2017-02-22'],
    ['crossing', '2017-02-22'], ['meetwalter', '2017-03-10'], ['deadorbit', '2017-04/2017-12'],
    ['ld-final', '2017-04-26'], ['covenant', '2017-05-19'],
    ['advent', '2017-08-15'], ['covorigins', '2017-09-26'],
    ['iib', '2017-10-17', ['iib-drugwar', 'iib-tin', 'iib-rematch', 'iib-devildogs']],
    ['dusttodust', '2018-04/2019-01'], ['coldforge', '2018-04-24'], ['hunters', '2018-07-31'],
    ['thepredator', '2018-09-14']] },
  { title: 'THE 40TH ANNIVERSARY YEARS · 2019-2020', phase: 'ERA 4', rg: 3, art: ART('colonialmarinesera'), ids: [
    ['resistance', '2019-01/2019-04'], ['blackout', '2019-01-24'], ['containment', '2019-03-29'],
    ['specimen', '2019-04-05'], ['echo', '2019-04-09'], ['nightshift', '2019-04-12'],
    ['ore', '2019-04-19'], ['harvest', '2019-04-26'], ['alone', '2019-04-26'],
    ['rescue', '2019-07/2019-10'], ['davidslab', '2019-08-15'], ['prototype', '2019-10-29'],
    ['thicker', '2019-12/2020-11'], ['phalanx', '2020-02-25'], ['huntinggrounds', '2020-04-24'],
    ['stalking', '2020-05-26']] },
  { title: 'THE MARVEL YEARS · 2021-2026', phase: 'ERA 5', rg: 4, art: ART('aliendistantfutureera'), ids: [
    ['charybdis', '2021-02-23'], ['bloodlines', '2021-03/2021-08'], ['infiltrator', '2021-04-20'],
    ['aftermath', '2021-07-14'], ['fireteam', '2021-08-24'], ['revival', '2021-09/2022-06'],
    ['ultimateprey', '2022-03-01', ['up-kyodai', 'up-anothermother']], ['colonywar', '2022-04-19'],
    ['annual2022', '2022-07-20'], ['infernosfall', '2022-07-26'], ['prey', '2022-08-05'],
    ['eotd', '2022-08-09', ['eotd-aftermath', 'eotd-titans']], ['dayhunter', '2022-08-10'],
    ['riftwar', '2022-08-16'], ['icarus', '2022-09-07'], ['vasquez', '2022-10-25'],
    ['thepreserve', '2023-03-08'], ['enemy', '2023-03-14'], ['thaw', '2023-04-26'],
    ['darkdescent', '2023-06-20'], ['annual2023', '2023-10-04'], ['descendant', '2023-11-15'],
    ['bishop', '2023-12-05'], ['lasthunt', '2024-02-21'], ['abwb', '2024-02-21'],
    ['uncivilwar', '2024-07-30'], ['romulus', '2024-08-16'], ['romuluscomic', '2024-10-23'],
    ['paradiso', '2024-12-11'], ['rogueinc', '2024-12-19'], ['seventhcircle', '2025-01-07'],
    ['killerofkillers', '2025-06-06'], ['pbwb', '2025-07-09'], ['earth', '2025-08-12'],
    ['perfectorg', '2025-10-28'], ['badlands', '2025-11-07'], ['badlandscomic', '2025-11-12'],
    ['cult', '2025-11-25'], ['bloodshed', '2026-02-25'], ['kingkiller', '2026-04-01/2026-08-19'],
    ['kingmaker', '2026-05-05'], ['fireteam2', '2026-08-25']] }
];
/* Dans l'ordre de sortie, le flashback et le parallele tombent (ils disent
   ou placer une oeuvre dans le monde), et avec eux la note qui les detaille ;
   la canonicite non confirmee reste. */
const NOTE_PLACE = new Set(['stalking', 'nightshift', 'pbwb', 'abwb', 'iib', 'eotd', 'ultimateprey']);
const refSortie = (k, rel, couvre) => {
  const x = couvre ? { id: 'avp-rl-' + k, covers: [E[k].id, ...couvre.map(c => E[c].id)] } : { ref: E[k].id };
  x.rel = rel;
  const drop = [];
  const tags = (E[k].tags || []).filter(t => t === 'nc');
  if (E[k].tags && tags.length !== E[k].tags.length) { if (tags.length) x.tags = tags; else drop.push('tags'); }
  if (NOTE_PLACE.has(k)) drop.push('note');
  if (drop.length) x.drop = drop;
  return x;
};
{
  const vus = SORTIE.flatMap(er => er.ids.flatMap(([k, , c]) => [k, ...(c || [])]));
  const manque = ORDRE.filter(k => !vus.includes(k));
  const double = vus.filter((k, i) => vus.indexOf(k) !== i);
  if (manque.length || double.length) throw new Error('ordre de sortie : manque ' + manque.join(',') + ' / double ' + double.join(','));
  const plat = SORTIE.flatMap(er => er.ids.map(([k, d]) => [k, d.split('/')[0]]));
  for (let i = 1; i < plat.length; i++) {
    const [a, b] = [plat[i - 1][1], plat[i][1]];
    if (b < a && !a.startsWith(b)) throw new Error('ordre de sortie : ' + plat[i][0] + ' (' + b + ') avant ' + plat[i - 1][0] + ' (' + a + ')');
  }
}

/* ── Badges ──────────────────────────────────────────────────────────── */
const parFr = f => ORDRE.filter(k => E[k].fr === f).map(k => E[k].id);
const BADGES = [
  { id: 'avp_alien', universe: 'avp', icon: '🥚', color: '#a8f20c', trigger: 'oeuvre',
    ids: ALIEN.map(k => E[k].id), label: 'Perfect Organism', desc: 'Alien Timeline completed' },
  { id: 'avp_predator', universe: 'avp', icon: '🎯', color: '#ff7a2f', trigger: 'oeuvre',
    ids: PREDATOR.map(k => E[k].id), label: 'Blooded', desc: 'Predator Timeline completed' },
  { id: 'avp_cross', universe: 'avp', icon: '⚔️', color: '#e8e8f0', trigger: 'oeuvre',
    ids: parFr('X'), label: 'Whoever Wins', desc: 'Every crossover done' },
  { id: 'avp_100', universe: 'avp', icon: '☠️', color: '#a8f20c', trigger: '100pct', ids: [],
    label: 'Ultimate Prey', desc: 'Alien VS. Predator 100% completed' }
];

/* ── Sortie ──────────────────────────────────────────────────────────── */
const CG = {
  t: T,
  universe: 'avp',
  badgeLabels: {
    film: ['bf', 'MOVIE'], filmanim: ['bfa', 'ANIMATED MOVIE'], serie: ['bs', 'TV SHOW'],
    short: ['bh', 'SHORT'], video: ['bv', 'VIDEO'], jeu: ['bj', 'VIDEO GAME'],
    roman: ['br', 'BOOK'], comic: ['bc', 'COMIC']
  },
  markLabels: { flashback: 'FLASHBACK', parallel: 'PARALLEL', nc: 'CANONICITY NOT CONFIRMED' },
  frLabels: { A: 'ALIEN', P: 'PREDATOR', X: 'AVP' },
  badges: BADGES,
  resetMsg: 'Reset your Alien / Predator progress?',
  tmdbLang: 'en-US',
  tmdbKey: bac.CG.tmdbKey,
  rawgKey: bac.CG.rawgKey,
  img: 'https://image.tmdb.org/t/p/'
};

const DATA = {
  id: 'avp',
  title: 'Alien / Predator',
  subtitle: 'Three canon timelines',
  description: 'Movies · TV show · Shorts · Videos · Games · Books · Comics',
  /* le vert fluo du sang : l'acide du Xenomorphe et le sang du Predator,
     la seule couleur que les deux creatures partagent. */
  color: '#a8f20c',
  glow: 'rgba(168,242,12,.35)',
  notes: NOTES,
  eras: AVP_ERES.map((ks, i) => ({ ...entete(i), entries: ks.map(k => E[k]) })).filter(er => er.entries.length),
  erasAlien: autre(ALIEN, 'alien'),
  erasPredator: autre(PREDATOR, 'predator'),
  erasRelease: SORTIE.map(({ ids, ...er }) => ({
    ...er, entries: ids.map(([k, rel, couvre]) => refSortie(k, rel, couvre))
  }))
};
for (const er of DATA.erasRelease) if (!er.art) delete er.art;
for (const er of DATA.eras) delete er.rg;

/* ── Controles ───────────────────────────────────────────────────────── */
for (const [nom, l] of [['Alien', ALIEN], ['Predator', PREDATOR]]) {
  if (new Set(l).size !== l.length) throw new Error(nom + ' : entree en double');
}
for (const e of Object.values(E)) {
  if (!CG.badgeLabels[e.type]) throw new Error('Type inconnu : ' + e.type + ' (' + e.id + ')');
}
const seuls = ORDRE.filter(k => !ALIEN.includes(k) && !PREDATOR.includes(k));

const ENTETE = fs.readFileSync(fileURLToPath(import.meta.url), 'utf8')
  .split('*/')[0].replace(/^\/\* Construit `data-avp-en\.js`, les/, '/* Donnees de la');
const sortie = ENTETE + '*/\n' +
  'window.CG=' + JSON.stringify(CG) + ';\n' +
  'window.AVP=' + JSON.stringify(DATA) + ';\n';
fs.writeFileSync(path.join(ICI, 'data-avp-en.js'), sortie, 'utf8');

console.log('data-avp-en.js ecrit : %d entrees AVP, %d Alien, %d Predator, %d Ko',
  ORDRE.length, ALIEN.length, PREDATOR.length, Math.round(sortie.length / 1024));
console.log('  AVP seulement (%d) : %s', seuls.length, seuls.join(', '));
console.log('  niveaux : %s', ['must', 'important', 'bonus']
  .map(l => l + ' ' + ORDRE.filter(k => E[k].level === l).length).join(' · '));
console.log('  eres : AVP %s · Alien %s · Predator %s',
  DATA.eras.map(e => e.entries.length).join('/'),
  DATA.erasAlien.map(e => e.entries.length).join('/'),
  DATA.erasPredator.map(e => e.entries.length).join('/'));
for (const k of Object.keys(RECH)) {
  const c = CACHE[k];
  if (c && c.titre && net(c.titre) !== net(RECH[k][1])) console.log('  a verifier : %s -> %s', k, c.titre);
}
if (MANQUE.length) console.log('  sans image (%d) : %s', MANQUE.length, MANQUE.join(', '));
if (SANS.length) console.log('  sans fiche (%d) : %s', SANS.length, SANS.join(', '));
