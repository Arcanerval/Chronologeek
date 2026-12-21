/* Construit `data-godofwar-en.js`, les donnees de la timeline God of War,
   depuis le document de Niko « God of War.txt ». Les textes affiches en sont
   decoupes mot pour mot : accroche, reperes de lecture, titres, dates et
   raisons d'exclusion. Rien n'y est reformule — ce fichier ne s'edite pas a
   la main, on corrige le script et on le rejoue.

   Seizieme univers du site (proto du 3 decembre 2026), source anglaise : le
   francais en descendra par `traduire-godofwar.mjs`.

   Deux parcours du document : « First Play » (la decouverte, `eras`, avec
   ses quatre flashbacks) et « Playing Again » (`erasReplay`, l'ordre
   chronologique, fait de `{ref}`). L'ordre de sortie (`erasRelease`) est
   pose ici, comme partout sauf DC.

   Ce que le document ne donne pas, et qui est donc pose ici :

   - Les deux eres : Greek Era et North Era, les noms des images de Niko ; il
     a voulu une seule ere pour la saga nordique (3 decembre 2026). Les memes
     deux eres servent les deux parcours, par rang.
   - Betrayal dans « First Play » : absent de la liste, oublie par Niko, place
     apres Ghost of Sparta (meme annee).
   - Pas de FAQ : retirees par Niko le 3 decembre 2026.
   - Les synopsis des videos, des comics et du livre, ecrits ici, courts et
     sans divulgacher. Les jeux prennent celui de RAWG.
   - Les badges.

   Les niveaux sont ceux du document : E = `must`, I = `important`, sans
   marque = `bonus`. Sons of Sparta passe en `bonus` (Niko, 3 decembre
   2026).

   Badge VO sur le comic DC/Wildstorm, Fallen God et Lore and Legends : aucune
   edition francaise a la BnF (6 decembre 2026). Le comic Dark Horse en a une
   (Mana Books, 2019). Les deux videos ne sont pas doublees.

   Pas de table RT : des jeux, des comics, un livre et deux videos. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = path.dirname(fileURLToPath(import.meta.url));
const RACINE = path.dirname(ICI);

/* ── Le lexique commun, repris de Borderlands ─────────────────────────── */
const src = fs.readFileSync(path.join(ICI, 'data-borderlands-en.js'), 'utf8');
const bac = { console };
bac.window = bac;
new Function('window', src)(bac);
const T = JSON.parse(JSON.stringify(bac.CG.t));

T.nav.godofwar = 'God of War';
T.markWatched = 'Mark “{t}” as done';
T.legal3 = 'Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, ' +
  'Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, ' +
  'Borderlands, The Legend of Zelda, God of War, Alien / Predator and Pokémon are trademarks of their respective owners; Chronologeek is an independent fan project.';

/* ── L'accroche, decoupee du document ──────────────────────────────────── */
const ic = {
  cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/>' +
       '<path d="M8 2v4M16 2v4M3 10h18"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  flash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/>' +
         '<path d="M3 4v5h5M12 8v5l3 2"/></svg>',
  pad: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="4"/>' +
       '<path d="M7 11v3M5.5 12.5h3M15.5 12h.01M18 13.5h.01"/></svg>'
};

/* Ce qui est ecarte : chaque ligne du document coupee a son deux-points. */
const ECARTES = [
  ['Novelizations', 'Read them as a bonus if you want.'],
  ['B is for Boy book', 'Retelling of the 2018 game for children.'],
  ['Mimir\'s Vision', 'An AR companion map app bringing a bit more lore to the 2018 game, not really worth your time.'],
  ['The Lost Pages of Norse Myth', 'Audio stories released ahead of the 2018 game, retold in Lore and Legends.']
];

const ech = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                  .replace(/"/g, '&quot;').replace(/'/g, '&#x27;');

/* Une seule correction de graphie, la regle anglaise du site : pas d'espace
   devant « ! » (« Minor spoilers ahead ! »). */
const NOTES =
  '<p class="intro-lead">If you’re here it’s either because you did some of the games and want to ' +
  'discover the lore of God of War or you’re absolutely sure to love this universe before even trying ' +
  'it. If you just want to discover the games in chronological order uncheck the rest, all other ' +
  'medias are bonus content. This guide is spoiler free like the others.</p>' +
  '<div class="intro-tags"><span class="itag pc-first">' + ic.check +
  'This guide works best for first plays but you can switch to the replay version higher up.</span>' +
  '<span class="itag pc-replay">' + ic.check +
  'This guide works best for replays but you can switch to the first play version higher up.</span>' +
  '<span class="itag pc-release">' + ic.check +
  'This guide follows the order the works came out, from 2005 to today, but you can switch back to a chronological version higher up.</span></div>' +
  '<div class="keys-title">How to read this</div><div class="keys">' +
  '<div class="key"><div class="key-h">' + ic.flash + 'Flashback</div>' +
  '<p>Some events work better as a FLASHBACK for understanding, and are marked as such.</p></div>' +
  '<div class="key"><div class="key-h">' + ic.cal + 'Calendar</div>' +
  /* Le calendrier se coupe en deux, demande par Niko le 6 decembre 2026 :
     ce qui ne divulgue rien reste a l'ecran, ses preuves passent sous un
     bandeau de spoil replie (le dessin de Zelda). Ses phrases a l ecran ;
     « Minor spoilers ahead! » tombe, le bandeau le dit. */
  '<p>There is no official God of War timeline, so I built one from the clues the games leave behind. ' +
  'The years count from the first game: Year 0 is God of War (2005).</p>' +
  '<p>Don’t look for real-world dates: only the clues inside the games and books hold.</p>' +
  '<details class="bn major cal-sp"><summary class="bn-h">' +
  '<svg class="bn-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.8 2.6 20.2h18.8z"/><path d="M12 9.6v4.2M12 16.9h.01"/></svg>' +
  '<span class="bn-k">Spoilers</span><span class="bn-d">How I got these dates</span>' +
  '<span class="bn-cta"><span class="lbl">Reveal</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>' +
  '</summary><div class="bn-body">' +
  /* reecrit par moi a la demande de Niko le 6 decembre 2026, « clair et
     concis » : ses preuves, dans l'ordre ou elles donnent les dates */
  '<p>Real history doesn’t help: the Greek saga packs Troy, Atlantis and both Persian Wars into a single ' +
  'lifetime. So every date comes from the games and books, counted from the first game.</p>' +
  '<p><b>Year 13, God of War III.</b> Daedalus’ notes in the game count 4,603 days since the first one, ' +
  'about 12 and a half years.</p>' +
  '<p><b>Year 152, God of War (2018).</b> Lore and Legends, written a year after the game, says Týr ' +
  'vanished 140 years earlier, Kratos arrived 115 years earlier and Atreus’ parents met 40 years ' +
  'earlier. Týr’s vault holds a Greek vase showing Kratos’ war on Olympus, so the game is at least ' +
  '139 years after God of War III: 13 + 139 = 152.</p>' +
  '<p><b>Year 150, the stops just before.</b> The Dark Horse comic and A Call From the Wilds come a year ' +
  'or two before God of War (2018).</p></div></details></div>' +
  '<div class="key"><div class="key-h">' + ic.pad + 'Games order</div>' +
  '<p>The games were released in an order that gradually reveals key points in Kratos’s story, with ' +
  'prequels and spin-offs set between two main games. For a first playthrough, I therefore recommend ' +
  'following the “First Play” order, unless you don’t mind a game spoiling what comes next, in which ' +
  'case the “Playing Again” order is more satisfying chronologically. Playing God of War (2005) first ' +
  'presents the character and main story if you don’t know anything about them, if you already played ' +
  '2018 and Ragnarök you could take the real chronological order. Also remember that the first game in ' +
  'chronological order is a side scroller and can be a bit weird in a franchise full of hack &amp; slash ' +
  'and action games.</p></div></div>' +
  '<details class="cuts"><summary>What’s left out and why?<span class="n">' +
  ECARTES.length + ' entries</span>' +
  '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
  '</summary><div class="cuts-body"><dl class="cuts-list">' +
  ECARTES.map(([t, d]) => '<div class="cut"><dt>' + ech(t) + '</dt>' +
    (d ? '<dd>' + ech(d) + '</dd>' : '') + '</div>').join('') +
  '</dl></div></details>';

/* ── Les vignettes : celles de Niko, deposees dans `images/` ─────────────
   Le nom est cherche sous toutes ses extensions : Niko depose en JPEG, en
   PNG ou en AVIF, et le WebP ×4 se pose a la publication. */
const IMAGES = fs.readdirSync(path.join(RACINE, 'images'));
const MANQUE = [];
const vignette = (base, id) => {
  for (const ext of ['webp', 'jpg', 'jpeg', 'png', 'avif']) {
    if (IMAGES.includes(base + '.' + ext)) return '/images/' + base + '.' + ext;
  }
  MANQUE.push(id + ' (' + base + ')');
  return undefined;
};

const YT = id => ({ href: 'https://www.youtube.com/watch?v=' + id, label: 'Watch on YouTube' });

/* ── Les dix-sept entrees ──────────────────────────────────────────────
   Pas de FAQ. */
const E = {
  sons: { id: 'gow-sons', type: 'jeu', level: 'bonus', media: 'game', rawg: 1021105,
    title: 'God of War: Sons of Sparta', date: 'Year ~-30', img: 'gowsonsofsparta',
    /* RAWG n'a que le synopsis espagnol : celui-ci est ecrit ici */
    desc: 'A 2D action game set in the hard years of Kratos’ Spartan training, alongside his brother Deimos, long before he ever became a god.' },
  rise: { id: 'gow-rise', type: 'video', level: 'bonus', lang: 'vo', link: YT('QgLJtw5JfjQ'),
    title: 'Rise of the Warrior', date: 'Year -10', img: 'gowriseofthewarrior',
    desc: 'A Facebook game released ahead of Ascension, in which a Spartan warrior of your own pledges himself to a god of Olympus. The video tells its story.' },
  ascension: { id: 'gow-ascension', type: 'jeu', level: 'important', media: 'game', rawg: 3882,
    title: 'God of War: Ascension', date: 'Year -10', img: 'gowascension' },
  chains: { id: 'gow-chains', type: 'jeu', level: 'important', media: 'game', rawg: 5574,
    title: 'God of War: Chains of Olympus', date: 'Year -5', img: 'gowchainsofolympus' },
  gow: { id: 'gow-gow', type: 'jeu', level: 'must', media: 'game', rawg: 29179,
    title: 'God of War', date: 'Year 0', img: 'gow2005' },
  dc: { id: 'gow-dc', type: 'comic', level: 'bonus', lang: 'vo',
    title: 'God of War (DC/Wildstorm comic series)', date: 'Year 0-1', img: 'gowdccomics',
    desc: 'A six-issue series by Marv Wolfman and Andrea Sorrentino, published by Wildstorm, in which Kratos sets out on a new quest across Greece.' },
  ghost: { id: 'gow-ghost', type: 'jeu', level: 'important', media: 'game', rawg: 4853,
    title: 'God of War: Ghost of Sparta', date: 'Year 12', img: 'gowghostofsparta' },
  betrayal: { id: 'gow-betrayal', type: 'jeu', level: 'bonus', media: 'game', rawg: 468988,
    title: 'God of War: Betrayal', date: 'Year 12', img: 'gowbetrayal',
    /* RAWG n'a ni synopsis ni plateforme : ecrit ici, avec ou le trouver (Niko) */
    desc: 'Kratos is accused of a murder he did not commit and sets out across Greece to find the real culprit. A 2D action game made for the mobile phones of 2007: it is not sold anymore, but it can still be found on the internet and played with a Java phone emulator.' },
  gow2: { id: 'gow-2', type: 'jeu', level: 'must', media: 'game', rawg: 39707,
    title: 'God of War II', date: 'Year 13', img: 'gow2' },
  gow3: { id: 'gow-3', type: 'jeu', level: 'must', media: 'game', rawg: 39039,
    title: 'God of War III', date: 'Year 13', img: 'gow3' },
  fallen: { id: 'gow-fallen', type: 'comic', level: 'bonus', lang: 'vo',
    title: 'God of War: Fallen God', date: 'Year 13+', img: 'gowfallengod',
    desc: 'A four-issue series by Chris Roberson and Tony Parker, published by Dark Horse, in which Kratos tries to leave the Greek world behind him.' },
  dh: { id: 'gow-darkhorse', type: 'comic', level: 'bonus',
    title: 'God of War (Dark Horse Comics)', date: 'Year 150+', img: 'gowdarkhorse',
    desc: 'A four-issue series by Chris Roberson and Tony Parker, published by Dark Horse, set in the Norse wilds where Kratos now lives.' },
  call: { id: 'gow-call', type: 'video', level: 'bonus', lang: 'vo', link: YT('b1RcIL_Sh2U'),
    title: 'God of War: A Call From the Wilds', date: 'Year 150+', img: 'gowcallfromthewilds',
    desc: 'A text adventure first released on Facebook Messenger, in which Atreus ventures alone into the wilds of Midgard for the first time. The video tells its story.' },
  y2018: { id: 'gow-2018', type: 'jeu', level: 'must', media: 'game', rawg: 58175,
    title: 'God of War (2018)', date: 'Year 152+', img: 'gow2018' },
  lore: { id: 'gow-lore', type: 'roman', level: 'bonus', lang: 'vo',
    title: 'God of War: Lore and Legends', date: 'Year 153+', img: 'gowloreandlegends',
    desc: 'Atreus’ journal: an illustrated book where he records the creatures, places and stories of the Norse realms, in his own words.' },
  ragnarok: { id: 'gow-ragnarok', type: 'jeu', level: 'must', media: 'game', rawg: 494384,
    title: 'God of War Ragnarök', date: 'Year 155+', img: 'gowragnarok' },
  valhalla: { id: 'gow-valhalla', type: 'dlc', level: 'must', media: 'game', rawg: 973384,
    title: 'God of War Ragnarök: Valhalla', date: 'Year 155+', img: 'gowvalhalla' }
};

for (const e of Object.values(E)) {
  if (e.rawg) { e.tmdb = String(e.rawg); delete e.rawg; }
  e.img = vignette(e.img, e.id);
  if (!e.img) delete e.img;
}

/* Les flashbacks de « First Play », ceux du document. */
const FB = ['rise', 'ascension', 'chains', 'sons'];
for (const k of FB) E[k].tags = ['flashback'];

/* Les images de station : noms a caler sur ceux de Niko. */
const ERES = [
  { title: 'Greek Era', phase: 'ERA 1', ink: 1, art: vignette('gowgreekera', 'ere 1') },
  { title: 'North Era', phase: 'ERA 2', ink: 2, art: vignette('gownorthera', 'ere 2') }
];

/* ── First Play : l'ordre du document, Betrayal ajoute apres Ghost of Sparta */
const PREMIER = [
  ['gow', 'dc', 'rise', 'ascension', 'chains', 'ghost', 'betrayal', 'gow2', 'gow3', 'sons', 'fallen'],
  ['dh', 'call', 'y2018', 'lore', 'ragnarok', 'valhalla']
];
/* ── Playing Again : la liste chronologique du document */
const REJEU = [
  ['sons', 'rise', 'ascension', 'chains', 'gow', 'dc', 'ghost', 'betrayal', 'gow2', 'gow3', 'fallen'],
  ['dh', 'call', 'y2018', 'lore', 'ragnarok', 'valhalla']
];

/* ── L'ordre de sortie, a verifier par `ordre-sortie.mjs` a la publication.
   Jeux : RAWG ; comics : Dark Horse et DC ; jeux Facebook : leur lancement.
   Les dates partielles disent ce qu'on ne sait pas encore. */
const SORTIE = [
  { title: 'THE PLAYSTATION 2 YEARS · 2005-2007', ink: 1, ids: [
    ['gow', '2005-03-22'], ['gow2', '2007-03-13'], ['betrayal', '2007-06-20']] },
  { title: 'THE HANDHELD & PS3 YEARS · 2008-2013', ink: 1, ids: [
    ['chains', '2008-03-04'], ['gow3', '2010-03-16'], ['dc', '2010-03/2011-01'],
    ['ghost', '2010-11-02'], ['rise', '2012'], ['ascension', '2013-03-12']] },
  { title: 'THE NORSE YEARS · 2018-2026', ink: 2, ids: [
    ['call', '2018-02'], ['y2018', '2018-04-20'], ['dh', '2018-11/2019-02'],
    ['lore', '2020-09'], ['fallen', '2021-03/2021-06'], ['ragnarok', '2022-11-09'],
    ['valhalla', '2023-12-12'], ['sons', '2026-02-12']] }
];

/* Le flashback tombe partout ailleurs qu'en decouverte. */
const refDe = (k, extra) => {
  const x = { ref: E[k].id, ...(extra || {}) };
  if (E[k].tags) x.drop = [...(x.drop || []), 'tags'];
  return x;
};

const BADGES = [
  { id: 'gow_greek', universe: 'gow', icon: '🔥', color: '#c8553d', trigger: 'oeuvre',
    ids: PREMIER[0].map(k => E[k].id), label: 'Ghost of Sparta', desc: 'Greek Era completed' },
  { id: 'gow_north', universe: 'gow', icon: '🪓', color: '#7fb2d9', trigger: 'oeuvre',
    ids: PREMIER[1].map(k => E[k].id), label: 'Hunter of Midgard', desc: 'North Era completed' },
  { id: 'gow_lore', universe: 'gow', icon: '📜', color: '#a99cf9', trigger: 'oeuvre',
    ids: Object.values(E).filter(e => e.type !== 'jeu' && e.type !== 'dlc').map(e => e.id),
    label: 'Lorekeeper', desc: 'Every comic, book and video done' },
  { id: 'gow_100', universe: 'gow', icon: '⚔️', color: '#ff9a1f', trigger: '100pct', ids: [],
    label: 'God of War', desc: 'God of War 100% completed' }
];

/* ── Sortie ──────────────────────────────────────────────────────────── */
const CG = {
  t: T,
  universe: 'gow',
  badgeLabels: {
    jeu: ['bj', 'VIDEO GAME'], dlc: ['bd', 'DLC'], video: ['bv', 'VIDEO'],
    roman: ['br', 'BOOK'], comic: ['bc', 'COMIC']
  },
  markLabels: { flashback: 'FLASHBACK' },
  badges: BADGES,
  resetMsg: 'Reset your God of War progress?',
  tmdbLang: 'en-US',
  tmdbKey: bac.CG.tmdbKey,
  rawgKey: bac.CG.rawgKey,
  img: 'https://image.tmdb.org/t/p/'
};

const DATA = {
  id: 'godofwar',
  title: 'God of War',
  subtitle: 'Complete canon timeline',
  description: 'Games · DLC · Comics · Book · Videos',
  /* l'orange des logos de la saga grecque, demande par Niko le 3 decembre
     2026. Pousse vers l'ambre : Dragon Age tient un orange brule (#e07b39)
     et Blade Runner un vermillon (#ff5f1f). */
  color: '#ff9a1f',
  glow: 'rgba(255,154,31,.35)',
  notes: NOTES,
  eras: ERES.map((er, i) => ({ ...er, entries: PREMIER[i].map(k => E[k]) })),
  erasReplay: REJEU.map(ks => ({ entries: ks.map(k => refDe(k)) })),
  erasRelease: SORTIE.map(({ ids, ...er }) => ({
    ...er, art: ERES[er.ink - 1].art,
    entries: ids.map(([k, rel]) => refDe(k, { rel }))
  }))
};
for (const er of DATA.erasRelease) if (!er.art) delete er.art;

/* ── Controles ───────────────────────────────────────────────────────── */
const tous = Object.values(E).map(e => e.id);
for (const [nom, liste] of [['First Play', PREMIER], ['Playing Again', REJEU],
  ['Release order', SORTIE.map(s => s.ids.map(x => x[0]))]]) {
  const ids = liste.flat().map(k => { if (!E[k]) throw new Error(nom + ' : cle inconnue ' + k); return E[k].id; });
  const oubli = tous.filter(id => !ids.includes(id));
  if (oubli.length) throw new Error(nom + ' : absentes ' + oubli.join(', '));
  if (new Set(ids).size !== ids.length) throw new Error(nom + ' : entree en double');
}
for (const e of Object.values(E)) {
  if (!CG.badgeLabels[e.type]) throw new Error('Type inconnu : ' + e.type + ' (' + e.id + ')');
}

const ENTETE = fs.readFileSync(fileURLToPath(import.meta.url), 'utf8')
  .split('*/')[0].replace(/^\/\* Construit `data-godofwar-en\.js`, les/, '/* Donnees de la');

const sortie = ENTETE + '*/\n' +
  'window.CG=' + JSON.stringify(CG) + ';\n' +
  'window.GODOFWAR=' + JSON.stringify(DATA) + ';\n';

fs.writeFileSync(path.join(ICI, 'data-godofwar-en.js'), sortie, 'utf8');
console.log('data-godofwar-en.js ecrit : %d entrees, %d eres, %d badges, %d Ko',
  tous.length, DATA.eras.length, BADGES.length, Math.round(sortie.length / 1024));
console.log('  niveaux : %s', ['must', 'important', 'bonus']
  .map(l => l + ' ' + Object.values(E).filter(e => e.level === l).length).join(' · '));
if (MANQUE.length) console.log('  sans image (%d) : %s', MANQUE.length, MANQUE.join(', '));
