/* Construit `data-pokemon-en.js`, les donnees des trois timelines Pokemon,
   depuis le document de Niko « Pokemon.txt » (deuxieme version, 21 decembre
   2026, avec les episodes des series web). Les textes affiches en sont
   decoupes mot pour mot : accroche, reperes de lecture, titres, dates,
   notes, FAQ et raisons d'exclusion. Ce fichier ne s'edite pas a la main,
   on corrige le script et on le rejoue.

   Dix-neuvieme univers du site, source anglaise. La page est batie sur
   celle de Zelda (zones et colonnes paralleles, onglets sous 1440 px).
   Cinq parcours, dans l'ordre voulu par Niko :
   - `eras`          les trois timelines cote a cote, une colonne chacune,
                     qu'on bascule aux onglets comme les trois timelines de
                     Zelda (Niko, 21/12/2026 : « pas melanger comme Alien ») :
                     le parcours de base (sans hash). Une oeuvre presente dans
                     deux timelines y parait deux fois, avec la meme coche ;
   - `erasClassic`   Classic Timeline (`#classic`) ;
   - `erasModern`    Modern Timeline (`#modern`) ;
   - `erasRemake`    Remake Timeline (`#remake`) ;
   - `erasRelease`   l'ordre de sortie (`#release`).
   Les quatre derniers sont faits de `{ref}` : une oeuvre cochee l'est
   partout ou elle parait.

   Les noms du document sont tantot anglais, tantot francais (« Pick Louka
   or Aurore », « Vestigion forest », « Red Leviator ») : la page anglaise
   prend les noms anglais des jeux, releves sur Bulbapedia, et
   `traductions-pokemon.mjs` les noms francais de Poképédia.
   « Play Soren » (Guardian Signs) ne correspond a aucun personnage du jeu :
   remplace par Ben, son heros, a confirmer par Niko.

   Corrections de graphie (regle du site, dites a Niko) : « Planitum » ->
   « Platinum », « timelinek » -> « timeline », « i will » -> « I will »,
   « pick white » -> « pick White », l'espace avant « ? » et « ! » retiree
   (typographie anglaise du site).

   Ce que le document ne donne pas, pose ici et a valider a l'ecran : les
   trois eres du monde et les quatre de l'ordre de sortie (noms a moi), les
   DLC en essentiel, les badges, la couleur, les synopsis des series web,
   du court et du DLC de Z-A.

   Les vignettes : celles de Niko des qu'elles sont dans images/ (table
   `IMG`), RAWG ou la miniature YouTube en attendant. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LIENS } from './pokemon-liens.mjs';
import { SERIES, EPISODES } from './pokemon-episodes.mjs';

const ICI = path.dirname(fileURLToPath(import.meta.url));

/* ── Le lexique commun, repris d'Alien / Predator ─────────────────────── */
const src = fs.readFileSync(path.join(ICI, 'data-avp-en.js'), 'utf8');
const bac = { console };
bac.window = bac;
new Function('window', src)(bac);
const T = JSON.parse(JSON.stringify(bac.CG.t));
T.nav.pokemon = 'Pokémon';
T.legal3 = T.legal3.replace(' and Alien / Predator', ', Alien / Predator and Pokémon');

const ech = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                  .replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
/* L'apostrophe droite du document devient typographique, comme partout. */
const ap = s => s.replace(/'/g, '’');
const guil = s => ap(s).replace(/"([^"]*)"/g, '“$1”');

/* ── Les entrees, dans l'ordre du monde ─────────────────────────────────
   cle | type | date | titre | niveau | joueur | pendant | precision
   « joueur » est la ligne « Play … » du document, noms anglais ;
   « pendant » le jeu de la ligne « During … », qui fait de l'entree un
   PARALLELE ; « precision » les episodes ou les vagues d'un DLC. La note
   affichee les recolle par « · », comme ailleurs sur le site.
   Niveaux, regle de Niko (21/12/2026) : les jeux principaux essentiels,
   les series web importantes, les spin-offs optionnels. Les DLC suivent
   leur jeu principal, le court suit son spin-off (a moi, a valider). */
const LIGNES = `
hisuiansnow|web|~1860-1870|Pokémon: Hisuian Snow|important
arceus|jeu|~1871|Pokémon Legends: Arceus|must
firered|jeu|1996|Pokémon: Fire Red|must|Play Red
gen2|web|1996|Pokémon: Generations – Episode 2|important||Pokémon: Fire Red
gen3|web|1996|Pokémon: Generations – Episode 3|important||Pokémon: Fire Red
emerald|jeu|1996|Pokémon: Emerald|must|Play May|Pokémon: Fire Red
omegaruby|jeu|1996|Pokémon: Omega Ruby|must|Pick Brendan
gen7|web|1996|Pokémon: Generations – Episode 7|important||Pokémon: Omega Ruby
gen9|web|1996|Pokémon: Generations – Episode 9|important||Pokémon: Omega Ruby
colosseum|jeu|~1997|Pokémon: Colosseum|bonus
ranger|jeu|~1998|Pokémon Ranger|bonus|Play Lunick or Solana (Solana is in the anime)
soulsilver|jeu|1999|Pokémon: SoulSilver|must|Play Ethan
gen6|web|1999|Pokémon: Generations – Episode 6|important||Pokémon: SoulSilver
gen4|web|1999|Pokémon: Generations – Episode 4|important||Pokémon: SoulSilver
gen5|web|1999|Pokémon: Generations – Episode 5|important||Pokémon: SoulSilver
letsgo|jeu|~1999|Pokémon: Let's Go Pikachu|must|Play Elaine
evo8|web|~1999|Pokémon: Evolutions – Episode 8|important||Pokémon: Let's Go Pikachu
evo7|web|~1999|Pokémon: Evolutions – Episode 7|important
almia|jeu|~2000|Pokémon Ranger: Shadows of Almia|bonus|Play Kellyn or Kate
platinum|jeu|~2000|Pokémon: Platinum|must|Play Lucas or Dawn
gen10|web|2000|Pokémon: Generations – Episode 10|important||Pokémon: Platinum
gen11|web|2000|Pokémon: Generations – Episode 11|important||Pokémon: Platinum
gen12|web|2000|Pokémon: Generations – Episode 12|important||Pokémon: Platinum
evo5|web|2000|Pokémon: Evolutions – Episode 5|important||Pokémon: Platinum
bdiamond|jeu|~2000|Pokémon: Brilliant Diamond|must|Play Lucas or Dawn
gsspecial|short|~2001|Pokémon Ranger: Guardian Signs (Animated Special)|bonus
guardian|jeu|~2001|Pokémon Ranger: Guardian Signs|bonus|Play Ben
xd|jeu|~2002|Pokémon XD: Gale of Darkness|bonus
white|jeu|~2010|Pokémon: White|must|Play Hilbert
evo4|web|~2010|Pokémon: Evolutions – Episode 4|important||Pokémon: White
black|jeu|~2010|Pokémon: Black|must|Play Hilda
white2|jeu|~2012|Pokémon: White 2|must|Play Nate or Rosa
gen14|web|~2012|Pokémon: Generations – Episode 14|important||Pokémon: White 2
black2|jeu|~2012|Pokémon: Black 2|must|Play Nate or Rosa
y|jeu|~2012|Pokémon: Y|must|Play Calem or Serena
gen16|web|~2012|Pokémon: Generations – Episode 16|important||Pokémon: Y
gen17|web|~2012|Pokémon: Generations – Episode 17|important||Pokémon: Y
ultrasun|jeu|~2014|Pokémon: Ultra Sun|must|Play Elio or Selene
evo2|web|~2014|Pokémon: Evolutions – Episode 2|important
twilight|web|~2015|Pokémon: Twilight Wings|important|||Episodes 1-5 · Episode 7
sword|jeu|~2015|Pokémon: Sword|must|Play Victor
evo1|web|~2015|Pokémon: Evolutions – Episode 1|important||Pokémon: Sword
sworddlc|dlc|~2015|Pokémon: Sword - Expansion Pass|must|||Wave 1 – The Isle of Armor · Wave 2 – The Crown Tundra
za|jeu|~2017|Pokémon Legends: Z-A|must|Play Paxton or Harmony
zadlc|dlc|~2017|Pokémon Legends: Z-A - Mega Dimension|must|||Wave 2 – Additional story content
scarlet|jeu|~2018|Pokémon: Scarlet|must|Play Florian or Juliana
paldean|web|~2018|Pokémon: Paldean Winds|important||Pokémon: Scarlet|Episodes 1-4
scarletdlc|dlc|~2018|Pokémon: Scarlet - The Hidden Treasure of Area Zero|must|||Wave 2 – Part 1: The Teal Mask · Wave 3 – Part 2: The Indigo Disk
`.trim().split('\n');

const E = {};
const ORDRE = [];
/* ce qui reste de la note dans l'ordre de sortie, ou le « pendant » tombe */
const NOTE_SORTIE = {};
for (const l of LIGNES) {
  const [k, type, date, title, level, joueur = '', pendant = '', precision = ''] = l.split('|');
  if (E[k]) throw new Error('cle en double : ' + k);
  /* Un episode s'ecrit comme les series du reste du site (Niko, 21/12/2026) :
     le titre est celui de la serie, les episodes vont dans `subitems`. */
  const ep = / – (Episode \d+)$/.exec(title);
  const e = { id: 'pkm-' + k, type, level, title: ap(ep ? title.slice(0, ep.index) : title), date };
  /* les vagues d'un DLC aussi : une par ligne, les unes sous les autres (Niko) */
  const sous = (ep ? [ep[1]] : (type === 'web' || type === 'dlc') && precision ? precision.split(' · ') : [])
    /* « Season 1 Episode 2 », comme les Short Treks : c'est ce que lisent
       series.mjs et la fiche pour les résumés d'épisodes TMDB (22/12/2026) */
    .map(s => type === 'web' && /^Episodes? /.test(s) ? 'Season 1 ' + s : s);
  if (sous.length) e.subitems = sous;
  const prec = type === 'web' || type === 'dlc' ? '' : precision;
  if (pendant) e.tags = ['parallel'];
  const note = [prec, joueur, pendant && 'During ' + pendant].filter(Boolean).join(' · ');
  if (note) e.note = ap(note);
  NOTE_SORTIE[k] = ap([prec, joueur].filter(Boolean).join(' · '));
  E[k] = e;
  ORDRE.push(k);
}

/* ── Les FAQ du document (« FAQ Spoilers: ») ─────────────────────────────
   Une seule question, « pourquoi cette version », repliee : le document
   previent qu'elles divulgachent. Deux lignes de FAQ se suivent par une
   espace. Les noms francais du document passent a l'anglais des jeux :
   Rosalia = Ecruteak, Red Leviator = Red Gyarados, Vestigion forest =
   Eterna Forest, Mont Abrupt = Stark Mountain, Zone de Combat = Battle
   Frontier, Nenucrique = Lilycove, Jungko = Sceptile. */
const FAQ = {
  firered: 'Same story but Red\'s version-exclusive Pokémon lines up with Blue\'s later Johto Gym team, Red is the canon protagonist, you\'ll meet him again.',
  gen2: 'Set just after Red defeated Giovanni.',
  gen3: 'Set just before Red arrives at the League.',
  emerald: 'Anabel (head of Emerald\'s Battle Tower, who wasn\'t in Ruby or Sapphire) reappears as an International Police agent in later games, proving her Emerald arc happened in that timeline.',
  omegaruby: 'Team Magma and Groudon fit the "expanding landmass for human civilization" theme more logically than flooding the planet, and ORAS\'s Zinnia/Delta Episode ties slightly more smoothly into the meteorite/land-shaping lore.',
  gen7: 'Set while you infiltrate Team Magma\'s base in Lilycove, imply you chose Sceptile.',
  gen9: 'Set at the very end of the Delta episode.',
  ranger: 'You can have a Manaphy egg in this game and transfer it to Platinum!',
  soulsilver: 'SoulSilver puts Lugia as the main legendary, tying Johto\'s mythos directly back to Gen 1, whereas Ho-Oh is a more standalone Johto legend.',
  gen6: 'Set before you arrive at Ecruteak.',
  gen4: 'Set between 6th and 7th badge, imply you didn\'t catch the Red Gyarados.',
  gen5: 'Set before you meet Silver at the League.',
  letsgo: 'Both games are remakes of 1998\'s Pokémon Yellow but follow new characters and Red/Blue have already completed their adventure. ' +
    'In Pokémon Evolutions Episode 8 ("The Discovery"), Elaine appears as the Kanto Champion and she is shown using a Pikachu alongside Green and Trace, subtly favoring the Pikachu version in that adaptation, and making Elaine the main character. Even if the show is a retelling of events in a different universe, it tells Nintendo wants to make Elaine and Pikachu the core characters so I\'ll follow them.',
  evo8: 'Set during the post-game.',
  evo7: 'Set during Johto\'s adventures.',
  platinum: 'Looker (introduced in Platinum, absent from Diamond and Pearl) becomes a recurring series regular across Unova, Kalos, and Alola, and Cynthia references Giratina\'s Distortion World events from Platinum in Black/White.',
  gen10: 'Set while you are in the Eterna Forest.',
  gen11: 'Set at the end of the game during the climax.',
  gen12: 'Set during the post-game at Stark Mountain.',
  evo5: 'Set during the post-game at the Battle Frontier.',
  bdiamond: 'Dialga (Time) pairs cleanly with the overarching timeline theme of Sinnoh\'s creation mythos, though both versions have identical Team Galactic plots.',
  white: 'Evolutions and Generations pick White as the main version, I will pick Black in another timeline (Note: White must pair with White 2 so N\'s dragon stays consistent).',
  evo4: 'Set during most of the game.',
  black: 'Black gives the hero Reshiram (Truth) and N Zekrom (Ideals), which many fans feel fits N\'s idealistic worldview better—plus Opelucid City is futuristic in Black, contrasting nicely with White\'s traditional aesthetic. (Note: Black must pair with Black 2 so N\'s dragon stays consistent).',
  gen14: 'Set during the main game (7th badge).',
  y: 'Yveltal (Destruction) gives Lysandre\'s plan to wipe out all life with the Ultimate Weapon much stronger thematic weight than Xerneas (Life) powering a doomsday laser.',
  gen16: 'Set during the climax of the game.',
  gen17: 'Set during the post-game.',
  ultrasun: 'Sun runs on real-world daytime, matching the main story\'s intended pacing, and Solgaleo visually ties into Alola\'s sun-altar symbolism and Ultra Necrozma\'s light theme. ' +
    'Ultra Sun retells Sun\'s story with more Pokémon, a better challenge and adds Episode RR (Team Rainbow Rocket), where Giovanni leads alternate-universe versions of other characters.',
  evo2: 'Set during Alola\'s Adventures.',
  twilight: 'Before the events of Pokémon: Sword.',
  sword: 'Zacian\'s hero-warrior motif fits the Galar legend of the "Hero of Many Battles" cleanly, and Bea (Fighting-type Gym Leader) has a more prominent anime/spin-off presence than Allister.',
  evo1: 'Set just before the final fight.',
  za: 'Lysandre is alive, his team caught Xerneas AND Yveltal in the past, so maybe it\'s a sequel to a canceled Z game because it merges the 2 stories so it fits better here where the events of X/Y played differently, and it has links to Legends Arceus.',
  scarlet: 'Scarlet wins decisively on lore: the prehistoric Paradox Pokémon, Koraidon\'s primal backstory, and Professor Sada\'s obsession with the past fit the "ancient civilization / Area Zero expedition book" mystery far better than Violet\'s futuristic robots.',
  paldean: 'Set during the treasure hunt.'
};
for (const [k, v] of Object.entries(FAQ)) {
  if (!E[k]) throw new Error('FAQ sans entree : ' + k);
  E[k].faq = { pourquoi: guil(v) };
}

/* ── Ce que RAWG n'a pas : les series web, le court, le DLC de Z-A ────────
   Ecrit par moi, sans spoil. Les episodes n'ont que leur FAQ. */
const DESC = {
  hisuiansnow: 'A three-episode animated web series set in the Hisui region, long before it became the Sinnoh region of the games.',
  twilight: 'An animated web series of short episodes set in the Galar region, each one following the people around its trainers and Gym Leaders.',
  paldean: 'A four-episode animated web series set in the Paldea region, following three students of the academy.',
  gsspecial: 'A short animated special based on the game, following Ben, a Pokémon Ranger of the Oblivia region.',
  zadlc: 'The expansion of Pokémon Legends: Z-A, which continues the story in Lumiose City.'
};
for (const [k, v] of Object.entries(DESC)) E[k].desc = v;

/* Les liens de visionnage du document, la version anglaise ici ; la
   francaise est posee par `traduire-pokemon.mjs`. */
for (const [k, [en]] of Object.entries(LIENS)) {
  if (!E[k]) throw new Error('lien sans entree : ' + k);
  E[k].link = { href: en, label: /youtube\.com/.test(en) ? 'Watch on YouTube' : 'Watch on Pokeflix' };
}

/* ── Les trois eres du monde, posees par moi (a valider) ────────────────── */
const ART = n => { const f = ['webp'].map(x => n + '.' + x)
  .find(x => fs.existsSync(path.join(path.dirname(ICI), 'images', x))); return f ? '/images/' + f : undefined; };
const ERES = [
  { title: 'The Hisui Era', fin: 'arceus', art: ART('pokemonhisuiera') },
  { title: 'From Kanto to Sinnoh', fin: 'xd', art: ART('pokemonkantoera') },
  { title: 'From Unova to Paldea', fin: null, art: ART('pokemonunovaera') }
];
const ERE_DE = {};
{
  let i = 0;
  for (const k of ORDRE) { ERE_DE[k] = i; if (k === ERES[i].fin) i++; }
  if (i !== ERES.filter(e => e.fin).length) throw new Error('bornes d\'eres incoherentes');
}

/* ── Les trois listes du document, dans leur ordre ──────────────────────── */
const CLASSIC = `firered gen2 gen3 emerald colosseum ranger soulsilver gen6 gen4 gen5 almia platinum
  gen10 gen11 gen12 evo5 gsspecial guardian xd white evo4 white2 gen14`.split(/\s+/);
const MODERN = `firered gen2 gen3 emerald soulsilver gen6 gen4 gen5 platinum gen10 gen11 gen12 evo5
  white evo4 white2 gen14 y gen16 gen17 ultrasun twilight sword evo1 sworddlc scarlet paldean scarletdlc`.split(/\s+/);
const REMAKE = `hisuiansnow arceus omegaruby gen7 gen9 letsgo evo8 evo7 bdiamond black black2 evo2
  twilight sword evo1 sworddlc za zadlc scarlet paldean scarletdlc`.split(/\s+/);

/* Sur la page des trois timelines, chaque oeuvre dit dans lesquelles elle
   parait (`tl`, une pastille par timeline). */
for (const k of ORDRE) {
  E[k].tl = [['classic', CLASSIC], ['modern', MODERN], ['remake', REMAKE]]
    .filter(([, l]) => l.includes(k)).map(([n]) => n);
}

/* ── Vignettes et fiches RAWG, relevees une fois (pokemon-cache.json) ─────
   L'identifiant est choisi a la main : RAWG range les versions par paire
   (« Pokémon Black, White »), la recherche par nom n'y suffit pas. */
const RAWG = {
  arceus: 564761, firered: 53473, emerald: 52372, omegaruby: 23973, colosseum: 56174, ranger: 23863,
  soulsilver: 26316, letsgo: 58606, almia: 25697, platinum: 25856, bdiamond: 564763, guardian: 24358,
  xd: 56175, white: 330615, black: 330615, white2: 331454, black2: 331454, y: 27312, ultrasun: 27939,
  sword: 282825, sworddlc: 931736, za: 1000197, scarlet: 747505, scarletdlc: 974250
};
const CACHE_F = path.join(ICI, 'pokemon-cache.json');
const CACHE = fs.existsSync(CACHE_F) ? JSON.parse(fs.readFileSync(CACHE_F, 'utf8')) : {};
for (const [k, id] of Object.entries(RAWG)) {
  if (!CACHE[k] || CACHE[k].id !== String(id)) {
    try {
      const g = await (await fetch('https://api.rawg.io/api/games/' + id + '?key=' + bac.CG.rawgKey)).json();
      CACHE[k] = { id: String(id), nom: g.name, img: g.background_image };
    } catch (err) { console.log('  reseau : ' + k + ' (' + err.message + ')'); continue; }
  }
  E[k].media = 'game';
  E[k].tmdb = CACHE[k].id;
  if (CACHE[k].img) E[k].img = CACHE[k].img;
}
fs.writeFileSync(CACHE_F, JSON.stringify(CACHE, null, 1) + '\n', 'utf8');
for (const k of ORDRE) if (!E[k].media) { E[k].media = 'tv'; E[k].tmdb = '0'; }
/* Les séries web chez TMDB, et le résumé de chaque épisode (pokemon-episodes.mjs) */
for (const k of ORDRE) {
  const s = SERIES[k.replace(/^(gen|evo)\d+$/, '$1')];
  if (s && E[k].type === 'web') E[k].tmdb = String(s);
  if (EPISODES[k]) E[k].desc = EPISODES[k].en;
}
/* Un episode sans image : la miniature de sa video YouTube. */
for (const k of ORDRE) {
  const v = !E[k].img && E[k].link && /[?&]v=([\w-]+)/.exec(E[k].link.href);
  if (v) E[k].img = 'https://i.ytimg.com/vi/' + v[1] + '/hqdefault.jpg';
}

/* ── Les vignettes de Niko : le nom attendu dans images/, toutes extensions.
   Un episode prend son image a lui (`pokemongenerations7`), sinon celle de
   sa serie (`pokemongenerations`). Tant qu'il manque, l'image d'attente
   reste. */
const IMG = {
  hisuiansnow: 'pokemonhisuiansnow', arceus: 'pokemonlegendsarceus', firered: 'pokemonfirered',
  emerald: 'pokemonemerald', omegaruby: 'pokemonomegaruby', colosseum: 'pokemoncolosseum',
  ranger: 'pokemonranger', soulsilver: 'pokemonsoulsilver', letsgo: 'pokemonletsgopikachu',
  almia: 'pokemonranger2', platinum: 'pokemonplatinum', bdiamond: 'pokemonbrilliantdiamond',
  gsspecial: 'pokemonrangeranimatedspecial', guardian: 'pokemonranger3', xd: 'pokemonxd',
  white: 'pokemonwhite', black: 'pokemonblack', white2: 'pokemonwhite2', black2: 'pokemonblack2',
  y: 'pokemony', ultrasun: 'pokemonultrasun', sword: 'pokemonsword', twilight: 'pokemontwilightwings',
  sworddlc: 'pokemonsworddlc', za: 'pokemonlegendsza', zadlc: 'pokemonlegendszamegadimension',
  scarlet: 'pokemonscarlet', paldean: 'pokemonpaldeanwinds', scarletdlc: 'pokemonscarletdlc'
};
for (const k of ORDRE) {
  const m = /^(gen|evo)(\d+)$/.exec(k);
  if (m) IMG[k] = [(m[1] === 'gen' ? 'pokemongenerations' : 'pokemonevolutions') + m[2],
    m[1] === 'gen' ? 'pokemongenerations' : 'pokemonevolutions'];
}
const IMAGES = fs.readdirSync(path.join(path.dirname(ICI), 'images'));
const MANQUE = new Set();
for (const k of ORDRE) {
  const bases = [].concat(IMG[k]);
  const f = bases.flatMap(b => ['webp'].map(x => b + '.' + x)).find(n => IMAGES.includes(n));
  if (f) E[k].img = '/images/' + f; else MANQUE.add(bases[bases.length - 1]);
}

/* ── L'accroche, decoupee du document ──────────────────────────────────── */
const ic = {
  cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/>' +
       '<path d="M8 2v4M16 2v4M3 10h18"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  trois: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="5"/><circle cx="16" cy="9" r="5"/>' +
         '<circle cx="12" cy="16" r="5"/></svg>'
};

/* Ce qui est ecarte : chaque ligne du document coupee a son deux-points. */
const ECARTES = [
  ['Pokémon anime and movies, webseries not in the timeline', 'Different universes.'],
  ['Manga series', 'Different universes.'],
  ['Most mobile games, puzzle, pinball, cards, rumble', 'No story and/or different universes.'],
  ['Masters EX', 'Exists in its own timeline where Hoopa travels in time to bring every character together.'],
  ['Mystery Dungeon & Pokopia', 'Different universes or maybe in a distant future, too hard to fit here.'],
  ['Pokémon Stadium, Battle Revolution, Ranch, Champions', 'No story.'],
  ['Red/Blue/Yellow & Gold/Silver/Crystal', 'Different universe with only these games, too old for many people, not worth including.'],
  ['Pokémon Snap & New Pokémon Snap', 'Probably canon to the Anime/movies universes but not the games.'],
  ['Detective Pikachu movie & games, Pokkén Tournament, Unite', 'Different universes.']
];
/* Les sources du document vivent dans `SOURCES` d'`e-app.js` (cle `pokemon`). */

/* L'accroche de chaque parcours : la premiere phrase est du document, la
   seconde (ou l'on est, ou changer) ecrite ici, comme chez Alien / Predator. */
const DEB = 'This guide works for first plays or replays. ';
const ITAGS = {
  first: 'You’re on the three timelines side by side: you can follow one of them alone or the release order higher up.',
  classic: 'You’re on the Classic Timeline: you can switch to another timeline or the release order higher up.',
  modern: 'You’re on the Modern Timeline: you can switch to another timeline or the release order higher up.',
  remake: 'You’re on the Remake Timeline: you can switch to another timeline or the release order higher up.',
  release: 'You’re following the release order: every game and episode of the three timelines, in the order they came out.'
};

const P = s => '<p>' + ech(ap(s)).replace(/&#x27;/g, '’') + '</p>';
const NOTES =
  '<p class="intro-lead">' + ap('If you\'re here it\'s probably because you want to discover the unofficial timeline ' +
  'of the Pokémon games. Nintendo never released an official one so this is based on fan theories by exploring ' +
  'everything surrounding the games, like recurring characters, references to events or gameplay systems. This ' +
  'timeline only contains the main games, the webseries (only the episodes that follow the games and characters I ' +
  'chose to pick) and the RPGs spin-offs with a human protagonist. I didn\'t include the Retro timeline because it ' +
  'only features Yellow and Crystal. This guide contains spoilers that are indicated.') + '</p>' +
  '<div class="intro-tags">' +
  Object.entries(ITAGS).map(([m, t]) => '<span class="itag pc-' + m + '">' + ic.check + DEB + t + '</span>').join('') +
  '</div>' +
  '<div class="keys-title">How to read this</div><div class="keys">' +
  '<div class="key"><div class="key-h">' + ic.trois + 'Timelines</div>' +
  P('Pokémon is a multiverse with various universes, dimensions and timeline branches. Since pretty much every ' +
    'generation has 2 or 3 games that change the story or the environment a little bit, each one of them coexist ' +
    'simultaneously in different timelines where the events happen with some differences, where the protagonist is ' +
    'a girl or a boy, where you capture or choose this Pokémon or not (2 main characters and 3 starter choices at ' +
    'the beginning makes already 6 timelines)... Since I can\'t fit all these games and timelines next to each ' +
    'other in the same chronology, I will deliberately choose only one version and character of each generation ' +
    'and try to pick the most logical ones if it\'s possible and write why in the games FAQ so be careful it ' +
    'contains spoilers.') +
  P('The third game of the first 4 generations is often considered the "main" story because the games that come ' +
    'after treat characters and events as established history.').replace(/&quot;main&quot;/, '“main”') +
  P('By collecting all the clues we can consider the existence of at least 3 universes worth including in the ' +
    'timeline, one where the mega evolution never existed so we can add the spin-offs, one with mega evolution ' +
    'existing and mostly contained in Kalos, and one with mega evolution existing since a long time and pretty much ' +
    'everywhere. Some games can happen in more than one timeline, some games are absent from a timeline but their ' +
    'story can still happen with some differences, we will probably have more remakes in the future that will fill ' +
    'in the gaps.') +
  '</div>' +
  '<div class="key"><div class="key-h">' + ic.cal + 'Calendar</div>' +
  P('We don\'t know how the calendar works in the Pokémon world, if we count in years like us does it mean Jesus ' +
    'Christ is canon in Pokémon? Did they have a Roman Empire to use the Gregorian Calendar?') +
  P('Gen 1 had the same calendar as us. The Pewter Museum even specifically mentioned 1969 as the year where the ' +
    'moon landing happened. But then again in Gen 1 the Pokémon world was explicitly supposed to be our world just ' +
    'with Pokémon. The real life references became a lot more vague with future gens.') +
  P('The specific years of events are not mentioned in the games themselves, but An Illustrated Book of POCKET ' +
    'MONSTERS implies that Pokémon Red and Green take place in 1995 or 1996, the latter being the year in which they ' +
    'were released; this year is also referenced in Pokémon Sun, Moon, Ultra Sun, and Ultra Moon on a well known ' +
    'character\'s shirt, which features a symbol resembling the number "96". Pokémon Gold and Silver are known to ' +
    'occur three years later, also aligning with their release in 1999. We also see different Nintendo consoles in ' +
    'the character\'s bedroom, more or less modern technologies but these are not hints and just reflect the state ' +
    'of the real world while they developed the games. For the sake of understanding, we will use real world dates, ' +
    'don\'t think too much about it like I did.').replace(/&quot;96&quot;/, '“96”') +
  '</div></div>' +
  '<details class="cuts"><summary>What’s left out and why?<span class="n">' +
  ECARTES.length + ' entries</span>' +
  '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
  '</summary><div class="cuts-body"><dl class="cuts-list">' +
  ECARTES.map(([t, d]) => '<div class="cut"><dt>' + ech(t) + '</dt><dd>' + ech(d) + '</dd></div>').join('') +
  '</dl></div></details>';

/* ── Les trois timelines ───────────────────────────────────────────────────
   Une ere vide dans un parcours n'y parait pas ; les eres restantes sont
   renumerotees (la Classic Timeline commence a « ERA 1 » avec Kanto). */
const enEres = cles => {
  const par = ERES.map(() => []);
  for (const k of cles) {
    if (!E[k]) throw new Error('cle inconnue ' + k);
    par[ERE_DE[k]].push(k);
  }
  return par;
};
/* Une timeline seule : une zone par ere, une colonne chacune. */
const parcours = (cles, branche) =>
  enEres(cles).map((ks, i) => ks.length ? {
    title: ERES[i].title, zone: ERES[i].title, branch: branche, art: ERES[i].art,
    entries: ks.map(k => ({ ref: E[k].id }))
  } : null).filter(Boolean).map(er => { if (!er.art) delete er.art; return er; });
/* La page de base : une colonne par timeline, ses eres en sous-stations
   (separateurs, comme les eres d'une branche de Zelda). L'oeuvre est
   recopiee entiere dans chaque colonne ou elle parait : c'est la reserve
   ou les autres parcours puisent leurs references. */
const colonne = (cles, branche, titre) => ({
  title: titre, zone: 'Three Timelines', branch: branche, ...(branche === 'classic' ? { first: true } : {}),
  entries: enEres(cles).flatMap((ks, i) => ks.length ? [
    Object.fromEntries(Object.entries({ id: 'pkm-' + branche + '-era' + (i + 1), type: 'separator',
      title: ERES[i].title, art: ERES[i].art }).filter(([, v]) => v !== undefined)),
    ...ks.map(k => E[k])
  ] : [])
});

/* ── L'ordre de sortie, le cinquieme parcours (`#release`) ───────────────
   Premiere sortie mondiale (le Japon le plus souvent) ; Bulbapedia pour
   les episodes, la periode du premier au dernier pour une serie web ou un
   DLC en vagues. Les eres sont les consoles portables de l'epoque, posees
   par moi, a valider. */
const SORTIE = [
  { title: 'THE GAME BOY ADVANCE YEARS · 2003-2005', phase: 'ERA 1', ids: [
    ['colosseum', '2003-11-21'], ['firered', '2004-01-29'], ['emerald', '2004-09-16'], ['xd', '2005-08-04']] },
  { title: 'THE DS YEARS · 2006-2012', phase: 'ERA 2', ids: [
    ['ranger', '2006-03-23'], ['almia', '2008-03-20'], ['platinum', '2008-09-13'], ['soulsilver', '2009-09-12'],
    ['gsspecial', '2010-02-28'], ['guardian', '2010-03-06'], ['white', '2010-09-18'], ['black', '2010-09-18'],
    ['white2', '2012-06-23'], ['black2', '2012-06-23']] },
  { title: 'THE 3DS YEARS · 2013-2017', phase: 'ERA 3', ids: [
    ['y', '2013-10-12'], ['omegaruby', '2014-11-21'], ['gen2', '2016-09-16'], ['gen3', '2016-09-23'],
    ['gen4', '2016-09-30'], ['gen5', '2016-10-07'], ['gen6', '2016-10-07'], ['gen7', '2016-10-14'],
    ['gen9', '2016-10-28'], ['gen10', '2016-10-28'], ['gen11', '2016-11-04'], ['gen12', '2016-11-11'],
    ['gen14', '2016-11-23'], ['gen16', '2016-12-09'], ['gen17', '2016-12-16'], ['ultrasun', '2017-11-17']] },
  { title: 'THE SWITCH YEARS · 2018-2025', phase: 'ERA 4', ids: [
    ['letsgo', '2018-11-16'], ['sword', '2019-11-15'], ['twilight', '2020-01-15/2020-08-06'],
    ['sworddlc', '2020-06-17/2020-10-22'], ['evo1', '2021-09-09'], ['evo2', '2021-09-23'], ['evo4', '2021-10-21'],
    ['bdiamond', '2021-11-19'], ['evo5', '2021-12-02'], ['evo7', '2021-12-16'], ['evo8', '2021-12-23'],
    ['arceus', '2022-01-28'], ['hisuiansnow', '2022-05-18/2022-06-22'], ['scarlet', '2022-11-18'],
    ['paldean', '2023-09-06/2023-12-13'], ['scarletdlc', '2023-09-13/2023-12-14'], ['za', '2025-10-16'],
    ['zadlc', '2025-12-10']] }
];
/* Dans l'ordre de sortie, le parallele tombe (il dit ou placer une oeuvre
   dans le monde), et avec lui le « During … » de la note. */
const refSortie = (k, rel) => {
  const x = { ref: E[k].id, rel };
  const drop = [];
  if (E[k].tags) drop.push('tags');
  if (E[k].note && NOTE_SORTIE[k] !== E[k].note) {
    if (NOTE_SORTIE[k]) x.note = NOTE_SORTIE[k]; else drop.push('note');
  }
  if (drop.length) x.drop = drop;
  return x;
};
{
  const vus = SORTIE.flatMap(er => er.ids.map(([k]) => k));
  const manque = ORDRE.filter(k => !vus.includes(k));
  const double = vus.filter((k, i) => vus.indexOf(k) !== i);
  if (manque.length || double.length) throw new Error('ordre de sortie : manque ' + manque.join(',') + ' / double ' + double.join(','));
  const plat = SORTIE.flatMap(er => er.ids.map(([k, d]) => [k, d.split('/')[0]]));
  for (let i = 1; i < plat.length; i++) {
    if (plat[i][1] < plat[i - 1][1]) throw new Error('ordre de sortie : ' + plat[i][0] + ' avant ' + plat[i - 1][0]);
  }
}

/* ── Badges ──────────────────────────────────────────────────────────── */
const ids = l => l.map(k => E[k].id);
const BADGES = [
  { id: 'pkm_classic', universe: 'pkm', icon: '🎮', color: '#ff5350', trigger: 'oeuvre',
    ids: ids(CLASSIC), label: 'Classic Trainer', desc: 'Classic Timeline completed' },
  { id: 'pkm_modern', universe: 'pkm', icon: '⚡', color: '#3d7dca', trigger: 'oeuvre',
    ids: ids(MODERN), label: 'Modern Champion', desc: 'Modern Timeline completed' },
  { id: 'pkm_remake', universe: 'pkm', icon: '🔁', color: '#c9a0ff', trigger: 'oeuvre',
    ids: ids(REMAKE), label: 'Remake Master', desc: 'Remake Timeline completed' },
  { id: 'pkm_100', universe: 'pkm', icon: '🏆', color: '#ffcb05', trigger: '100pct', ids: [],
    label: 'Pokémon Master', desc: 'Pokémon 100% completed' }
];

/* ── Sortie ──────────────────────────────────────────────────────────── */
const CG = {
  t: T,
  universe: 'pkm',
  badgeLabels: { jeu: ['bj', 'VIDEO GAME'], dlc: ['bd', 'DLC'], web: ['bw', 'WEB SERIES'], short: ['bh', 'SHORT'] },
  markLabels: { parallel: 'PARALLEL' },
  /* les trois lignes du reseau, a la maniere des timelines de Zelda */
  branches: {
    classic: { label: 'Classic Timeline', c: '#ff5350', cols: ['classic'] },
    modern: { label: 'Modern Timeline', c: '#3d7dca', cols: ['modern'] },
    remake: { label: 'Remake Timeline', c: '#c9a0ff', cols: ['remake'] },
    main: { label: 'Pokémon', c: '#ffcb05', cols: ['main'] }
  },
  /* les pastilles de timeline de la page des trois timelines */
  tlLabels: { classic: 'CLASSIC', modern: 'MODERN', remake: 'REMAKE' },
  faqCats: [{ key: 'pourquoi', q: 'Why this version? (Spoilers)' }],
  badges: BADGES,
  resetMsg: 'Reset your Pokémon progress?',
  tmdbLang: 'en-US',
  tmdbKey: bac.CG.tmdbKey,
  rawgKey: bac.CG.rawgKey,
  img: 'https://image.tmdb.org/t/p/'
};

const DATA = {
  id: 'pokemon',
  title: 'Pokémon',
  subtitle: 'Three timelines',
  description: 'Video games · DLC · Web series',
  /* le bleu du logo Pokémon, a valider */
  color: '#ffcb05',
  glow: 'rgba(61,125,202,.35)',
  banner: '/images/pokemontimeline.webp',
  notes: NOTES,
  /* l'image des trois timelines : celle du haut de la page (Niko) */
  artSplit: ART('pokemontimeline'),
  eras: [colonne(CLASSIC, 'classic', 'Classic Timeline'), colonne(MODERN, 'modern', 'Modern Timeline'),
    colonne(REMAKE, 'remake', 'Remake Timeline')],
  erasClassic: parcours(CLASSIC, 'classic'),
  erasModern: parcours(MODERN, 'modern'),
  erasRemake: parcours(REMAKE, 'remake'),
  erasRelease: SORTIE.map(({ ids, phase, ...er }) => ({ ...er, zone: er.title, branch: 'main',
    entries: ids.map(([k, rel]) => refSortie(k, rel)) }))
};

/* ── Controles ───────────────────────────────────────────────────────── */
for (const [nom, l] of [['Classic', CLASSIC], ['Modern', MODERN], ['Remake', REMAKE]]) {
  if (new Set(l).size !== l.length) throw new Error(nom + ' : entree en double');
}
{
  const vus = new Set([...CLASSIC, ...MODERN, ...REMAKE]);
  const orphelins = ORDRE.filter(k => !vus.has(k));
  if (orphelins.length) throw new Error('dans aucune timeline : ' + orphelins.join(', '));
}
for (const e of Object.values(E)) {
  if (!CG.badgeLabels[e.type]) throw new Error('Type inconnu : ' + e.type + ' (' + e.id + ')');
}

if (!DATA.artSplit) delete DATA.artSplit;
const ENTETE = fs.readFileSync(fileURLToPath(import.meta.url), 'utf8')
  .split('*/')[0].replace(/^\/\* Construit `data-pokemon-en\.js`, les/, '/* Donnees des');
const sortie = ENTETE + '*/\n' +
  'window.CG=' + JSON.stringify(CG) + ';\n' +
  'window.POKEMON=' + JSON.stringify(DATA) + ';\n';
fs.writeFileSync(path.join(ICI, 'data-pokemon-en.js'), sortie, 'utf8');

console.log('data-pokemon-en.js ecrit : %d oeuvres, Classic %d, Modern %d, Remake %d, sortie %d, %d Ko',
  ORDRE.length, CLASSIC.length, MODERN.length, REMAKE.length,
  DATA.erasRelease.reduce((n, e) => n + e.entries.length, 0), Math.round(sortie.length / 1024));
console.log('  niveaux : %s', ['must', 'important', 'bonus']
  .map(l => l + ' ' + ORDRE.filter(k => E[k].level === l).length).join(' · '));
console.log('  eres : Classic %s · Modern %s · Remake %s',
  DATA.erasClassic.map(e => e.entries.length).join('/'),
  DATA.erasModern.map(e => e.entries.length).join('/'),
  DATA.erasRemake.map(e => e.entries.length).join('/'));
if (MANQUE.size) console.log('  images attendues (%d) : %s', MANQUE.size, [...MANQUE].join(', '));
