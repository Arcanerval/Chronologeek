/* Videos verticales 1080x1920 (TikTok, Reels, Shorts) produites depuis les donnees.
   node _proto/video.mjs <univers> [--lang en|fr] [--dur 0.62 | --total 60] [--only must|must+] [--types jeu,dlc] [--ere N] [--sans N,N] [--plus id,id] [--titre "..."] [--accroche "..."] [--muet] [--cadre 0%] [--couv img]

   --cadre cale la couverture de l'accroche (object-position horizontal) : la
   bannière DC montre l'Arrowverse à gauche et le DCEU à droite, et une vidéo
   Arrowverse se cadre à 0 %.

   --couv remplace cette couverture, chemin depuis la racine ou URL : le DCU
   n'est nulle part sur la bannière DC, et aucun cadrage ne le rattrape.

   --titre remplace le nom de l'univers a l'accroche, en tete de carte et a la fin :
   une video DC sans les origines ne montre plus le « Multiverse Guide » entier,
   elle montre « Arrowverse, DCEU & DCU ».

   --types ne garde que ces types de la donnee (`jeu,dlc` : les jeux d'Assassin's
   Creed sans les romans, comics et videos). C'est une selection, comme --only :
   le rang de la page reste, et l'accroche dit ce qu'on montre.

   --plus tire une entree hors du filtre et la met au rang des essentiels : Rogue One
   est "important" dans les donnees, et le site n'a pas a changer pour une video.

   Une oeuvre par carte, coupe nette : pas de defilement. C'est le choix de Niko
   du 6 septembre 2026 — une timeline qui glisse est vite penible a regarder, la
   coupe donne le rythme. Consequence technique : rien n'est anime, donc rien
   n'est capture image par image. On rend une PNG par carte et ffmpeg les tient
   chacune sa duree. Une video de 42 s coute 64 captures, pas 1 260.

   L'anglais est la langue par defaut : le compte vise l'international, et le
   site dit lui-meme qu'il existe en francais.

   Depuis le 29 septembre 2026, la DA est celle du plan de metro : l'accroche
   montre la ligne entiere en plan vertical, chaque ere ouvre sur sa plaque de
   station (PLAQUE, 1 s, comptee dans --total), chaque oeuvre est un arret avec
   son horaire en diodes, et la fin est le terminus. Code de ligne, encres
   d'ere (`--eraN`) et de type (`--t-*`) sont relus dans la page de l'univers. */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import net from 'node:net';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { parle } from './voix.mjs';

const ICI = path.dirname(fileURLToPath(import.meta.url));
const RACINE = path.resolve(ICI, '..');

const UNIVERS = {
  sw:             { code: 'SW',  page: 'e-starwars',        data: 'data',                encre: '#4d9fff', cover: 'starwars-banner' },
  mcu:            { code: 'MCU', page: 'e-marvel',          data: 'data-mcu',            encre: '#e23636', cover: 'mcu' },
  dc:             { code: 'DC',  page: 'e-dc',              data: 'data-dc',             encre: '#f5c842', cover: 'dcmultivers' },
  avatar:         { code: 'AV',  page: 'e-avatar',          data: 'data-avatar',         encre: '#7dd3fc', cover: 'avatar' },
  startrek:       { code: 'ST',  page: 'en-startrek',       data: 'data-startrek',       encre: '#b48cf2', cover: 'startrek' },
  twd:            { code: 'TWD', page: 'en-twd',            data: 'data-twd',            encre: '#a8bf4f', cover: 'twd' },
  dragonage:      { code: 'DA',  page: 'en-dragonage',      data: 'data-dragonage',      encre: '#e07b39', cover: 'dragonage' },
  assassinscreed: { code: 'AC',  page: 'en-assassinscreed', data: 'data-assassinscreed', encre: '#d4a02c', cover: 'acuniverse' },
  dcanimation:    { code: 'DCA', page: 'en-dcanimation',    data: 'data-dcanimation',    encre: '#2dd4bf', cover: 'dcanimation' },
  jurassic:       { code: 'JW',  page: 'en-jurassic',       data: 'data-jurassic',       encre: '#45c46b', cover: 'jurassicworld' },
  witcher:        { code: 'TW',  page: 'en-witcher',        data: 'data-witcher',        encre: '#b0bec5', cover: 'witcher' },
  residentevil:   { code: 'RE',  page: 'en-residentevil',   data: 'data-re',             encre: '#dc0000', cover: 'residentevil' },
  bladerunner:    { code: 'BR',  page: 'en-bladerunner',    data: 'data-bladerunner',    encre: '#ff5f1f', cover: 'bladerunnertimeline' },
  monsterverse:   { code: 'MV',  page: 'en-monsterverse',   data: 'data-monsterverse',   encre: '#d946ef', cover: 'monsterverse' },
  borderlands:    { code: 'BL',  page: 'en-borderlands',    data: 'data-borderlands',    encre: '#ffe600', cover: 'borderlands' },
  zelda:          { code: 'ZL',  page: 'en-zelda',          data: 'data-zelda',          encre: '#43b02a', cover: 'zelda' },
  godofwar:       { code: 'GOW', page: 'en-godofwar',       data: 'data-godofwar',       encre: '#ff9a1f', cover: 'gowtimeline' },
};

const TYPES = {
  film:['#64b5f6','FILM','FILM'], filmanim:['#90caf9','FILM ANIMÉ','ANIMATED FILM'],
  serie:['#81c784','SÉRIE','SERIES'], anime:['#ce93d8','SÉRIE ANIMÉE','ANIMATED SERIES'],
  jeu:['#ffb74d','JEU','GAME'], dlc:['#ffb74d','DLC','DLC'],
  special:['#ffa726','SPÉCIAL','SPECIAL'], video:['#f472b6','VIDÉO','VIDEO'],
  livre:['#c5a880','ROMAN','NOVEL'], comic:['#c5a880','COMIC','COMIC'],
  /* "roman" et "short" : les ecritures de Jurassic World et d'autres donnees ;
     sans elles la video anglaise affichait "ROMAN" en francais */
  roman:['#c5a880','ROMAN','NOVEL'], short:['#f472b6','COURT MÉTRAGE','SHORT FILM'],
  audio:['#80cbc4','AUDIO','AUDIO'],
};

const T = {
  en: { ordre:'IN ORDER', hookSub:'no spoilers', entries:'entries', eras:'eras', ere1:'era',
        essentiels:'THE ESSENTIALS', essentielsN:'essentials', importants:'THE IMPORTANTS', total:'in total',
        premiere:'FIRST WATCH ORDER', premiereJeu:'FIRST PLAYTHROUGH', essentiel:'Essential', important:'Important',
        outro1:'The full order', outro2:'free, no account',
        station:'Station', stop:'Stop', stops:'stops', stations:'stations', spoil:'spoilers',
        souvenirs:'Memories', terminus:'Terminus', fin:'End of the line', prochain:'Next departure',
        outro3:(u, n) => `${u} universes · ${n.toLocaleString('en-US')} entries · EN · FR · ES · PT`,
        cta:'chronologeek.app',
        /* la voix off : l'accroche et la fin seulement, une carte ne tient pas une phrase */
        dit:{ jeu: n => `${n}, in the order to play it the first time.`,
              vue: n => `${n}, in the order to watch it the first time.`,
              ordre: n => `${n}, in story order.`,
              sel: (n, s) => `${n}: ${s.toLowerCase()}.`,
              fin: 'The full timeline is on Chronologeek dot app.' } },
  fr: { ordre:"DANS L'ORDRE", hookSub:'sans spoil', entries:'œuvres', eras:'ères', ere1:'ère',
        essentiels:'LES ESSENTIELS', essentielsN:'essentiels', importants:'LES IMPORTANTS', total:'au total',
        premiere:'PREMIÈRE VISION', premiereJeu:'PREMIÈRE PARTIE', essentiel:'Essentiel', important:'Important',
        outro1:"L'ordre complet", outro2:'gratuit, sans compte',
        station:'Station', stop:'Arrêt', stops:'arrêts', stations:'stations', spoil:'spoiler',
        souvenirs:'Souvenirs', terminus:'Terminus', fin:'Fin de la ligne', prochain:'Prochain départ',
        outro3:(u, n) => `${u} univers · ${n.toLocaleString('fr-FR').replace(/\s/g, ' ')} œuvres · FR + EN`,
        cta:'chronologeek.app',
        dit:{ jeu: n => `${n}, dans l’ordre pour une première partie.`,
              vue: n => `${n}, dans l’ordre pour un premier visionnage.`,
              ordre: n => `${n}, dans l’ordre de l’histoire.`,
              sel: (n, s) => `${n} : ${s.toLowerCase()}.`,
              fin: 'La timeline complète est sur Chronologeek point app.' } },
};

/* Le decompte de fin se lit dans l'index de la recherche, que la publication
   produit depuis les memes donnees : ecrit en dur, il annoncait encore
   "9 universes · 1,463 entries" le jour ou Jurassic World en faisait dix. */
function decompte() {
  const idx = JSON.parse(fs.readFileSync(path.join(RACINE, 'search-en.json'), 'utf8'));
  return [Object.keys(UNIVERS).length, idx.e.length];
}

const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;')
  .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const decode = s => String(s ?? '').replace(/&#x27;/g,"'").replace(/&#39;/g,"'")
  .replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');

const visuel = src => {
  if (!src) return '';
  const s = String(src);
  if (/^https?:\/\//i.test(s)) return s;
  return 'file:///' + path.join(RACINE, s.replace(/^\//,'')).replace(/\\/g,'/');
};

function charge(fichier) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ICI, fichier + '.js'), 'utf8'), ctx);
  const D = [...Object.values(ctx.window), ...Object.values(ctx)]
    .find(v => v && typeof v === 'object' && Array.isArray(v.eras));
  if (!D) throw new Error(`aucun objet avec "eras" dans ${fichier}.js`);
  /* CG porte les libelles de type de la page (badgeLabels) : la video les
     reprend plutot que de tenir les siens */
  return { D, CG: ctx.window.CG || ctx.CG || null, RT: ctx.window.RT || {} };
}

function couverture(cle) {
  for (const n of [UNIVERS[cle].cover, cle]) {
    for (const ext of ['.webp','.png','.jpg']) {
      const p = path.join(RACINE, 'images', n + ext);
      if (fs.existsSync(p)) return 'file:///' + p.replace(/\\/g,'/');
    }
  }
  return '';
}

/* ---------- selection ---------- */

/* Le niveau intermediaire s'ecrit de deux facons : "important" chez huit
   univers, "imp" chez DC — c'est la valeur qui change, pas le champ, et
   CLAUDE.md le dit. N'accepter que la premiere laissait les 118 entrees de DC
   sans triangle, et `--only must+` rendait zero carte chez lui : rien ne
   cassait, DC n'ayant aucun essentiel pour le faire remarquer. */
const IMPORTANT = new Set(['important', 'imp']);

function suite(D, opts) {
  const out = [];
  let rang = 0;
  D.eras.forEach((ere, i) => {
    for (const e of (ere.entries || [])) {
      if (!e || !e.title || e.type === 'separator') continue;
      rang++;
      if (opts.ere != null && i !== opts.ere) continue;
      if (opts.sans && opts.sans.has(i)) continue;
      if (opts.types && !opts.types.has(e.type)) continue;
      if (opts.ids && !opts.ids.has(e.id)) continue;
      const niveau = e.level || e.imp || '';
      const force = opts.plus && opts.plus.has(e.id);
      if (!force && opts.only === 'must' && niveau !== 'must') continue;
      if (!force && opts.only === 'must+' && niveau !== 'must' && !IMPORTANT.has(niveau)) continue;
      /* une entree tiree par --plus est mise au rang des essentiels : sans ca elle
         sortirait sans etoile ni bordure au milieu de cartes qui les portent. */
      out.push({ ...e, rang, ereI: i, ere: ere.title || '', must: niveau === 'must' || !!force,
        imp: IMPORTANT.has(niveau) && !force,
        flashback: (e.tags || []).includes('flashback'),
        flashforward: (e.tags || []).includes('flashforward'),
        /* le repere EN PARALLELE du site, depuis le 30 novembre 2026 */
        parallel: (e.tags || []).includes('parallel') });
    }
  });
  return out;
}

/* ---------- rendu ---------- */

/* l'accroche et la fin tiennent plus longtemps : on y lit une adresse */
let ACCROCHE = 3.0, FIN = 3.4;
/* la voix part un peu apres l'image, et la fin garde de quoi lire l'adresse apres elle */
const VOIX_ENTREE = 0.2, VOIX_SOUFFLE = 0.5, FIN_APRES = 0.9;
/* la plaque de station se lit en un regard — un nom et un decompte — mais
   elle doit tenir plus qu'un arret : c'est elle qui dit qu'on change d'ere */
const PLAQUE = 1.0;
/* Le rythme (9/12/2026) : un essentiel reste plus longtemps, un bonus passe plus
   vite, pour la meme duree totale. Toutes les cartes a la meme duree sonnaient
   comme un metronome. Une entree sans niveau vaut 1. */
const POIDS = { must: 1.35, imp: 1, bonus: 0.7 };
const poidsCarte = c => c.must ? POIDS.must : c.imp ? POIDS.imp : c.level === 'bonus' ? POIDS.bonus : 1;
const PARALLELE = { en: 'PARALLEL', fr: 'EN PARALLÈLE' };

/* Les episodes d'une entree, en une ligne qui se lit en moins d'une seconde.
   Sans eux, six cartes "The Clone Wars" se suivent sans qu'on comprenne
   pourquoi la serie est coupee. `subitems` les liste un par un, dans l'ordre de
   visionnage et pas dans l'ordre de diffusion : "Season 2 Episode 17" peut
   preceder "Season 2 Episode 4". On resserre donc sans jamais trier — les
   episodes qui se suivent deviennent une plage, et la saison ne se repete pas
   tant qu'elle ne change pas : "S1 E11-12, 15, 19-21 · S2 E1-3, 17-19, 4-8".
   Ce qui n'est pas un episode seul ("Season 1", "Season 2 Episodes 1-6") passe
   tel quel, raccourci en S/E. Les " " de la donnee separent des arcs, pas des
   episodes : ils ne comptent pas. */
const EP_RE = /^(?:season|saison)\s+(\d+)\s+(?:episode|épisode)\s+(\d+)$/i;
function episodes(subitems, lang) {
  const items = (subitems || []).map(s => decode(s).trim()).filter(Boolean);
  if (!items.length) return null;
  const morceaux = [];   // [{s, plages:[[a,b]]}] ou {brut}
  let seuls = 0;
  for (const it of items) {
    const m = it.match(EP_RE);
    if (!m) {
      /* une parenthese qui enumere des titres ("Shorts 1-4 (The Machine in the
         Ghost, Art Attack, …)") ne se lit pas en une seconde : elle tombe. Celle
         qui nomme un arc ou un repere ("(Stealth Strike)", "(epilogue ~17 BBY)")
         reste. */
      morceaux.push({ brut: it
        .replace(/\s*\([^)]*,[^)]*\)/g, '')
        .replace(/\b(?:season|saison)\s+(\d+)\s+(?:episodes?|épisodes?)\s+/gi, 'S$1 E')
        .replace(/\b(?:season|saison)\s+(\d+)/gi, 'S$1')
        .replace(/(\d)-(?=\d)/g, '$1–') });
      continue;
    }
    seuls++;
    const s = +m[1], e = +m[2];
    const der = morceaux[morceaux.length - 1];
    if (der && der.s === s) {
      const p = der.plages[der.plages.length - 1];
      if (e === p[1] + 1) p[1] = e; else der.plages.push([e, e]);
    } else morceaux.push({ s, plages: [[e, e]] });
  }
  const txt = morceaux.map(m => m.brut ?? `S${m.s} E` +
    m.plages.map(([a, b]) => a === b ? a : `${a}–${b}`).join(', ')).join('  ·  ')
    /* la ligne ne se coupe qu'aux virgules et aux points : "S3 E5–" puis "7" a
       la ligne suivante se lisait comme deux plages. Espace insecable dans
       "S3 E5", gluon apres le tiret, que Chrome tient sinon pour une coupure. */
    .replace(/\b(S\d+) (E)/g, '$1 $2').replace(/–/g, '–⁠');
  /* le decompte n'a de sens que si chaque ligne est un episode : "Season 1"
     n'en dit pas le nombre */
  const n = seuls === items.length ? seuls : null;
  return { txt, n, tete: n ? `${n} ${lang === 'en' ? (n > 1 ? 'episodes' : 'episode') : (n > 1 ? 'épisodes' : 'épisode')}` : null };
}

/* La carte d'ouverture doit dire ce que la video montre, pas ce que la page
   contient : "62 entries" au-dessus de dix cartes est un mensonge, et c'est la
   premiere image que le spectateur voit. Une selection remplace donc "IN ORDER"
   par son nom et met le total de la page en seconde mesure. */
function ouverture(D, cartes, lang, total, sel) {
  const t = T[lang];
  /* un univers a deux parcours ne peut montrer que l'un des deux : la video suit
     `eras`, la decouverte, et le dit — "in order" seul laisserait croire a la
     chronologie du monde, qui est l'autre parcours. */
  /* par rang, pas par nom : TWD repasse trois fois par « Back to Virginia », et
     le nom seul annoncait 12 stations sur une ligne qui en aligne 14. */
  const eres = new Set(cartes.map(c => c.ereI)).size;
  if (!sel) return {
    ord: D.erasReplay ? t.premiereJeu : D.erasRewatch ? t.premiere : t.ordre,
    /* --sans retire des eres : la video complete ne montre alors plus toute la
       page, et l'accroche compte ce qui passe a l'ecran, pas ce que la page porte.
       Une branche seule n'en laisse qu'une, et "1 eras" se lit a l'accroche. */
    st: [[cartes.length, t.stops], [eres, eres === 1 ? t.station : t.stations], ['0', t.spoil]],
  };
  return {
    ord: sel.nom,
    st: sel.st || [[cartes.length, sel.unite], [total, t.total], ['0', t.spoil]],
  };
}

/* ---------- rendu : le plan de metro ---------- */

/* La DA des pages depuis le 28 septembre 2026 : une timeline est une ligne,
   une ere une station, une oeuvre un arret. La video reprend le meme
   dessin — plaque de station a l'image de l'ere, horaire en diodes, train
   dore — pour qu'on reconnaisse la page en y arrivant. Rien n'y bouge pour
   autant : c'est toujours une PNG par plan et une coupe nette. */

/* le train des pages (TRAIN de en-assassinscreed.html), sans son onde */
const TRAIN = '<svg class="train" viewBox="0 0 38 20" aria-hidden="true">' +
  '<rect class="body" x="1" y="1" width="36" height="18" rx="8"/>' +
  '<rect class="win" x="8" y="6" width="5" height="5" rx="1"/>' +
  '<rect class="win" x="16.5" y="6" width="5" height="5" rx="1"/>' +
  '<rect class="win" x="25" y="6" width="5" height="5" rx="1"/></svg>';

/* les deux signes de niveau des pages (LVICO), trait compris */
const ETOILE = '<svg class="lvi must" viewBox="0 0 24 24" aria-hidden="true">' +
  '<path d="m12 3.6 2.5 5.4 5.9.8-4.3 4.1 1.1 5.9-5.2-2.8-5.2 2.8 1.1-5.9L3.6 9.8l5.9-.8z"/></svg>';
const TRIANGLE = '<svg class="lvi imp" viewBox="0 0 24 24" aria-hidden="true">' +
  '<path d="M12 3.8 2.6 20.2h18.8z"/><path d="M12 9.6v4.2M12 16.9h.01"/></svg>';

/* le filet aux douze encres du pied de page et des barres du bas */
const DOUZE = ['#4d9fff','#e23636','#f5c842','#7dd3fc','#b48cf2','#a8bf4f',
               '#e07b39','#d4a02c','#2dd4bf','#45c46b','#b0bec5','#dc0000','#ff5f1f','#d946ef','#ffe600','#43b02a','#ff9a1f'];
const FILET = 'linear-gradient(90deg,' + DOUZE.map((c, i) =>
  `${c} ${(i * 100 / DOUZE.length).toFixed(2)}% ${((i + 1) * 100 / DOUZE.length).toFixed(2)}%`).join(',') + ')';

/* Les encres de la page : `--eraN` des plaques et `--t-<type>` des badges
   sont ecrites dans son CSS, et nulle part ailleurs. Les relire evite une
   troisieme copie de la charte qui divergerait au premier changement —
   Assassin's Creed est passe du rouge a l'or le 24 septembre. */
function encresPage(cle) {
  const f = path.join(ICI, UNIVERS[cle].page + '.html');
  const css = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  const eres = {}, types = {};
  for (const m of css.matchAll(/--era(\d+):\s*(#[0-9a-f]{3,8})/gi)) eres[m[1]] ??= m[2];
  for (const m of css.matchAll(/--t-([a-z]+):\s*(#[0-9a-f]{3,8})/gi)) types[m[1]] ??= m[2];
  return { eres, types };
}

/* Les stations de la video : les eres qui ont au moins une carte, dans
   l'ordre, avec leur rang dans la page et le nombre de cartes qu'elles
   portent. Une selection (--only, --ere) n'a donc que ses propres stations. */
function stations(D, cartes) {
  const out = [];
  cartes.forEach((c, i) => {
    const der = out[out.length - 1];
    if (der && der.i === c.ereI) { der.n++; return; }
    out.push({ i: c.ereI, ere: D.eras[c.ereI], debut: i, n: 1 });
  });
  return out;
}

/* L'echelle mixte des pages (ech() de en-startrek.html) : la moitie de la
   ligne a parts egales entre stations, l'autre au prorata des arrets. Au
   seul prorata, les trois arrets d'Altair tiennent dans les 3 % de gauche
   et sa station colle au depart. */
function echelle(st, total) {
  const S = st.length;
  return (k, j) => {
    const n = st[k].n;
    return 0.5 * (k + j / n) / S + 0.5 * (st[k].debut + j) / total;
  };
}

/* Le vehicule de l'univers sur le petit plan, a la place du train (9/12/2026) :
   la table VEHICULES de e-app.js, relue plutot que recopiee — un vehicule ajoute
   au site arrive seul dans les videos. Cle de la video -> route du site. */
const ROUTE_VEH = { sw: 'starwars', mcu: 'marvel', twd: 'walkingdead', jurassic: 'jurassicworld' };
function vehicule(cle) {
  const src = fs.readFileSync(path.join(RACINE, '_proto', 'e-app.js'), 'utf8');
  const route = ROUTE_VEH[cle] || cle;
  const m = src.match(new RegExp('\\b' + route + String.raw`:\s*v\('(\w+)',\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)`));
  if (!m) return null;
  const r = m[2] / m[3];
  /* tous a la meme surface, comme sur le site, avec des plafonds pour les formes extremes */
  let h = Math.sqrt(4200 / r), w = h * r;
  if (w > 132) { w = 132; h = w / r; }
  const hmax = r < .6 ? 92 : 66;
  if (h > hmax) { h = hmax; w = h * r; }
  return { img: 'file:///' + path.join(RACINE, 'images', 'vehicules', m[1] + '.webp').replace(/\\/g, '/'),
           w: Math.round(w), h: Math.round(h), dy: Number(m[4] || 0) };
}

/* Le vrai site sur l'ecran de fin (9/12/2026) : la page de l'univers, servie en
   local par serveur.py comme GitHub Pages la sert, ouverte a 390 px. Elle montre
   qu'on arrive sur un outil, pas sur une liste. Ce qui est capture est ce qui est
   publie : relancer publier.mjs avant si une source a change. Sans serveur ou
   sans page, l'ecran de fin reste celui d'avant. */
function portLibre() {
  return new Promise((ok, ko) => {
    const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => ok(p)); });
    s.on('error', ko);
  });
}
async function captureSite(nav, cle, lang, dossier) {
  const route = (lang === 'fr' ? '/fr/' : '/') + (ROUTE_VEH[cle] || cle);
  const port = await portLibre();
  const srv = spawn('py', [path.join(RACINE, '_proto', 'serveur.py'), String(port)], { cwd: RACINE, stdio: 'ignore' });
  const img = path.join(dossier, '_site.png');
  try {
    for (let i = 0; i < 50; i++) {
      const pret = await new Promise(ok => { const c = net.connect(port, '127.0.0.1', () => { c.end(); ok(true); }); c.on('error', () => ok(false)); });
      if (pret) break;
      await new Promise(r => setTimeout(r, 100));
    }
    const p = await nav.newPage({ viewport: { width: 390, height: 700 }, deviceScaleFactor: 2 });
    /* nos passages ne se comptent pas dans l'audience */
    await p.route(/goatcounter/, r => r.abort());
    const rep = await p.goto(`http://localhost:${port}${route}`, { waitUntil: 'load' });
    if (!rep || !rep.ok()) throw new Error(`${route} : ${rep ? rep.status() : 'pas de reponse'}`);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(700);
    /* la question du parcours et les barres du bas sont pour un visiteur, pas pour la capture */
    await p.evaluate(() => {
      document.querySelectorAll('dialog[open]').forEach(d => d.close());
      /* `.cgbar` est la barre d'installation et le rappel de sauvegarde ; jamais
         `.cg-bar`, que porte <html> : la page entiere partirait avec */
      document.querySelectorAll('body .cgbar').forEach(n => n.remove());
      window.scrollTo(0, 0);
    });
    await p.screenshot({ path: img });
    await p.close();
    return 'file:///' + img.replace(/\\/g, '/');
  } catch (e) {
    console.warn(`  ⚠ capture du site impossible (${e.message}) : l'ecran de fin reste sans telephone`);
    return null;
  } finally {
    srv.kill();
  }
}

function page(cle, D, CG, cartes, lang, total, sel, titre, cadre, couv, fin = {}, accroche = null) {
  const t = T[lang];
  const U = UNIVERS[cle];
  const encre = U.encre;
  const nom = titre || decode(D.title || cle);
  const ouv = ouverture(D, cartes, lang, total, sel);
  const { eres: inkEre, types: inkType } = encresPage(cle);
  const cover = couv ? (/^https?:/.test(couv)
    ? couv
    : 'file:///' + path.resolve(RACINE, couv).replace(/\\/g,'/')) : couverture(cle);
  /* Dragon Age se rejoue (#replay), il ne se revoit pas : la page le dit, la video aussi */
  const parcours = D.erasReplay ? t.premiereJeu : D.erasRewatch ? t.premiere : t.ordre;
  const VEH = vehicule(cle);
  const ST = stations(D, cartes);
  const X = echelle(ST, cartes.length);
  const encreEre = s => inkEre[s.ere.ink || s.i + 1] || encre;
  /* l'image d'une ere : son `art`, sinon la vignette de sa premiere oeuvre
     essentielle, comme la plaque de la page */
  const artEre = s => {
    if (s.ere.art) return visuel(s.ere.art);
    const e = (s.ere.entries || []).find(x => x.img && x.level === 'must') ||
              (s.ere.entries || []).find(x => x.img);
    return e ? visuel(e.img) : '';
  };
  const nomEre = s => decode(s.ere.title || '').split(/\s+[—–-]\s+/)[0];
  const rangEre = s => s.ere.phase
    ? `${decode(s.ere.phase)} / ${ST.length}`
    : `${t.station} ${ST.indexOf(s) + 1} / ${ST.length}`;
  const arrets = n => `${n} ${n > 1 ? t.stops : t.stop}`;

  const typeDe = e => {
    const [bt, fr, en] = TYPES[e.type] || ['#8f8fa8', String(e.type||'').toUpperCase(), String(e.type||'').toUpperCase()];
    const lib = CG && CG.badgeLabels && CG.badgeLabels[e.type] && CG.badgeLabels[e.type][1];
    return { k: inkType[e.type] || bt, lib: lib || (lang === 'en' ? en : fr) };
  };

  /* le plan en miniature, celui de la barre du bas des pages : une station
     par ere, le parcouru jusqu'au train, le terminus en carre. `pos` va de
     0 a 1 ; `cur` est le rang de la station ou l'on est. */
  const plan = (pos, cur, legende) => `<div class="mini">
      <div class="mtrack"><i class="mfill" style="width:${(pos * 100).toFixed(2)}%"></i>
        ${ST.map((s, k) => {
          const x = X(k, 0);
          return `<span class="mst${x <= pos + 1e-6 ? ' v' : ''}${k === cur ? ' cur' : ''}" style="left:${(x * 100).toFixed(2)}%"></span>`;
        }).join('')}
        <span class="mst tm${pos >= 1 ? ' v' : ''}" style="left:100%"></span>
        <span class="mtrain" style="left:${(pos * 100).toFixed(2)}%${VEH ? `;width:${VEH.w}px;height:${VEH.h}px` : ''}">${VEH
          ? `<span class="veh" style="background-image:url('${VEH.img}')${VEH.dy ? `;transform:translateY(${-VEH.dy * 100}%)` : ''}"></span>`
          : TRAIN}</span>
      </div>
      ${legende ? `<p class="mlab"><span>${legende}</span><span class="url">${esc(T[lang].cta)}</span></p>` : ''}
    </div>`;

  const oeil = `<p class="eye"><span class="code">${esc(U.code)}</span>${esc(nom)} · ${esc(parcours)}</p>`;

  /* ---- la plaque de station : une par ere, l'image en plein ecran ---- */
  const plaque = (s, k) => `<section class="f plate" style="--era:${encreEre(s)}">
      ${artEre(s) ? `<img class="pbg" src="${esc(artEre(s))}" alt="">` : ''}
      ${oeil}
      <div class="pbody">
        <div class="prail"><span class="pdot${k === 0 ? '' : ' v'}"></span></div>
        <div class="ptxt">
          <p class="pk"><span class="code">${esc(U.code)}</span>${esc(rangEre(s))}</p>
          <h2 class="${nomEre(s).length > 22 ? 'n3' : nomEre(s).length > 14 ? 'n2' : ''}">${esc(nomEre(s))}</h2>
          <p class="pm"><b>${s.n}</b> ${esc(s.n > 1 ? t.stops : t.stop)}</p>
        </div>
      </div>
      ${plan(X(k, 0), k, `<b>${esc(t.station)} ${k + 1}</b> / ${ST.length}`)}
    </section>`;

  /* ---- l'arret : une oeuvre ---- */
  const carte = (e, i) => {
    const k = ST.findIndex(s => s.i === e.ereI);
    const s = ST[k];
    const ty = typeDe(e);
    const titreE = decode(e.title);
    const taille = titreE.length > 40 ? 't3' : titreE.length > 24 ? 't2' : '';
    const ep = episodes(e.subitems, lang);
    /* l'horaire des pages : la date en or ; chez Assassin's Creed le present
       en or et les souvenirs dans leur cadre rouge, dessous. Sans present,
       rien ne s'ecrit a sa place — un tiret se lirait comme un manque. */
    const grand = e.present ? decode(e.present) : e.date ? decode(e.date) : '';
    const souvenir = e.present && e.date ? decode(e.date) : '';
    const marques = [
      e.flashback && `<span class="mk" style="--k:#f0c97c">FLASHBACK</span>`,
      e.flashforward && `<span class="mk" style="--k:#8fd6c4">FLASHFORWARD</span>`,
      e.parallel && `<span class="mk" style="--k:#67e8f9">${PARALLELE[lang]}</span>`,
    ].filter(Boolean).join('');
    return `<section class="f card" data-w="${poidsCarte(e)}" style="--era:${encreEre(s)}">
      ${e.img ? `<img class="cbg" src="${esc(visuel(e.img))}" alt="">` : ''}
      ${oeil}
      <div class="stop"><div class="row">
        <div class="rail"><span class="dot"></span></div>
        <div class="bulle">
          <div class="vis">
            ${e.img ? `<img src="${esc(visuel(e.img))}" alt="">` : '<div class="ph"></div>'}
            ${marques ? `<div class="mks">${marques}</div>` : ''}
          </div>
          <div class="time">
            <div class="tn"><small>${esc(t.stop)}</small><b>${String(e.rang).padStart(2,'0')}</b></div>
            ${grand ? `<p class="d${grand.length > 11 ? ' dl' : ''}">${esc(grand)}</p>` : '<p class="d"></p>'}
            ${souvenir ? `<p class="mem"><small>${esc(t.souvenirs)}</small><b>${esc(souvenir)}</b></p>` : ''}
          </div>
          <div class="txt">
            <p class="tags"><span class="b" style="--k:${ty.k}">${esc(ty.lib)}</span>${e.must ? ETOILE : ''}${e.imp ? TRIANGLE : ''}<span class="sn">${esc(nomEre(s))}</span></p>
            <h2 class="${taille}">${esc(titreE)}</h2>
            ${ep ? `<div class="eps${ep.txt.length > 150 ? ' e3' : ep.txt.length > 80 ? ' e2' : ''}">` +
              `${ep.tete ? `<b>${esc(ep.tete)}</b>` : ''}<p>${esc(ep.txt)}</p></div>` : ''}
          </div>
        </div>
      </div></div>
      ${plan(X(k, i - s.debut), k, `<b>${esc(t.stop)} ${i + 1}</b> / ${cartes.length}`)}
    </section>`;
  };

  /* la legende des signes, et seulement de ceux que la video montre */
  const legende = [
    cartes.some(c => c.must) && `<span>${ETOILE}${esc(t.essentiel)}</span>`,
    cartes.some(c => c.imp) && `<span>${TRIANGLE}${esc(t.important)}</span>`,
    cartes.some(c => c.flashback) && `<span><i class="mk" style="--k:#f0c97c">FLASHBACK</i></span>`,
    cartes.some(c => c.flashforward) && `<span><i class="mk" style="--k:#8fd6c4">FLASHFORWARD</i></span>`,
    cartes.some(c => c.parallel) && `<span><i class="mk" style="--k:#67e8f9">${PARALLELE[lang]}</i></span>`,
  ].filter(Boolean);

  /* le plan vertical de l'accroche : toute la ligne d'un coup d'oeil, avant
     d'y monter. Le pas se resserre avec le nombre de stations — sept chez
     Assassin's Creed, quatorze chez The Walking Dead. */
  /* avec une phrase d'accroche, la ligne se resserre : tout doit tenir au-dessus de 1 480 px */
  const pas = Math.min(96, Math.floor((accroche ? 600 : 690) / ST.length));
  const corps = Math.min(46, Math.round(pas * 0.5));
  const vplan = `<div class="vplan" style="--pas:${pas}px;--corps:${corps}px">
      ${ST.map((s, k) => `<div class="vs" style="--era:${encreEre(s)}"><span class="vd${k === 0 ? ' cur' : ''}"></span>` +
        `<b>${esc(nomEre(s))}</b><small>${esc(arrets(s.n))}</small></div>`).join('')}
      <div class="vs tm"><span class="vd"></span><b>${esc(t.terminus)}</b></div>
    </div>`;

  const suite = [];
  cartes.forEach((c, i) => {
    const k = ST.findIndex(s => s.i === c.ereI);
    if (ST[k].debut === i) suite.push(plaque(ST[k], k));
    suite.push(carte(c, i));
  });

  const police = n => 'file:///' + path.join(RACINE, 'fonts', n).replace(/\\/g,'/');
  return `<!doctype html><meta charset="utf-8">
<style>
@font-face{font-family:'Big Shoulders Display';font-weight:100 900;src:url(${police('bigshoulders-latin.woff2')}) format('woff2');
  unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212}
@font-face{font-family:'Big Shoulders Display';font-weight:100 900;src:url(${police('bigshoulders-latin-ext.woff2')}) format('woff2');
  unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+2020,U+20A0-20AB}
@font-face{font-family:'Chivo';font-weight:100 900;src:url(${police('chivo-latin.woff2')}) format('woff2');
  unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+2000-206F}
@font-face{font-family:'Chivo';font-weight:100 900;src:url(${police('chivo-latin-ext.woff2')}) format('woff2');
  unicode-range:U+0100-02BA,U+1E00-1E9F}
/* Les aplats du site, depuis le 9 decembre 2026 (le site y est passe le
   12 novembre) : ni lueur, ni flou, ni diodes, ni degrade decoratif, des
   coins a 3 px au plus. Les ronds restent ronds, les pastilles aussi. */
:root{--ink:#131215;--plaque:#1c1b20;--plaque2:#26252b;--paper:#fffdf7;--line:rgba(255,253,247,.26);--hot:#f0c97c;--uni:${encre};
  --rest:#3b3a41;--board:#0b0a0d;--memory:#e2515f}
*{margin:0;padding:0;box-sizing:border-box}
body{background:#000;font-family:Chivo,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
.disp,h1,h2,.eye,.code,.b,.mk,.url,.mlab,.tn,.d,.mem,.pk,.pm,.vs,.sl,.lg,.tk,.hk{font-family:'Big Shoulders Display',sans-serif}
.f{position:relative;isolation:isolate;width:1080px;height:1920px;overflow:hidden;background:var(--ink);color:var(--paper);
   display:flex;flex-direction:column;--era:var(--uni)}
/* rien ne se tasse : un tableau ecrase perdait ses libelles sans un mot */
.f>*{flex-shrink:0}

/* Les zones sures, communes a TikTok, Reels et Shorts : l'en-tete couvre
   environ 150 px, la legende, le nom du compte et la musique environ 440 en
   bas, et la colonne des boutons 130 a droite. Rien de lisible n'y va : la
   premiere version posait « STOP 25 / 45 » et l'adresse a 1 550 px, sous la
   legende de TikTok, et le numero d'arret sous ses boutons. */
/* centre, comme la colonne des pages : 130 px de chaque cote, ce que les
   boutons demandent a droite (9/12/2026) */
.card,.plate{padding:150px 130px 440px}
/* au-dessus de la voie : sur les plaques elle monte jusqu'a la pastille et la coupait */
.eye{position:relative;z-index:3;display:flex;align-items:center;gap:16px;font-weight:800;font-size:31px;letter-spacing:.14em;
  text-transform:uppercase;color:rgba(255,253,247,.66);white-space:nowrap;overflow:hidden}
.code{display:inline-grid;place-items:center;flex:none;background:var(--uni);color:var(--ink);border:3px solid var(--ink);
  border-radius:3px;padding:3px 13px 1px;font-weight:900;font-size:32px;letter-spacing:.04em;line-height:1.1;
  box-shadow:0 0 0 2px var(--paper)}

/* ---- l'arret ---- */
/* l'arret se centre dans la place qui reste ; la ligne court au-dela de la
   bulle jusqu'aux bords de cette place, et s'y coupe (overflow) */
.stop{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:center;overflow:hidden;
  margin-top:22px;--dy:522px}
.row{display:grid;grid-template-columns:84px minmax(0,1fr);column-gap:22px}
.rail{position:relative}
.rail::before{content:"";position:absolute;left:50%;top:-1600px;bottom:-1600px;width:14px;margin-left:-7px;border-radius:7px;
  background:linear-gradient(var(--uni) 0 calc(1600px + var(--dy)),var(--rest) calc(1600px + var(--dy)))}
.dot{position:absolute;left:50%;top:var(--dy);width:62px;height:62px;margin:-31px 0 0 -31px;border-radius:50%;
  background:var(--uni);border:6px solid var(--paper);box-shadow:0 0 0 6px var(--ink)}
.rail::after{content:"";position:absolute;top:var(--dy);left:calc(50% + 30px);right:-22px;height:10px;margin-top:-5px;background:var(--uni)}
.bulle{border:3px solid var(--line);border-radius:3px;overflow:hidden;align-self:start;background:var(--plaque)}
.vis{position:relative;aspect-ratio:16/10;background:var(--plaque2);border-bottom:3px solid var(--ink)}
.vis img{width:100%;height:100%;object-fit:cover;display:block}
.vis .ph{width:100%;height:100%;background:var(--plaque2)}
.mks{position:absolute;left:22px;top:22px;display:flex;gap:12px}
.mk{font-style:normal;display:inline-block;background:var(--k);color:var(--ink);border:3px solid var(--ink);border-radius:3px;
  font-weight:900;font-size:38px;letter-spacing:.1em;line-height:1;padding:10px 18px 7px}
/* l'horaire : le numero de l'arret, la date en or, les souvenirs */
.time{height:140px;display:flex;align-items:center;gap:28px;padding:0 30px;background:var(--plaque2);
  border-bottom:3px dashed rgba(255,253,247,.16)}
.tn{display:flex;flex-direction:column;align-items:center;padding-right:28px;border-right:3px dashed rgba(255,253,247,.16)}
.tn small{font-weight:800;font-size:24px;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,253,247,.55)}
.tn b{font-weight:900;font-size:62px;line-height:.9;font-variant-numeric:tabular-nums}
.d{flex:1;font-weight:900;font-size:80px;line-height:.9;color:var(--hot);white-space:nowrap}
.d.dl{font-size:58px}
.mem{flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 16px 9px;border-radius:3px;
  border:2px solid var(--memory);background:color-mix(in srgb,var(--memory) 18%,var(--plaque2));color:var(--memory)}
.mem small{font-weight:800;font-size:20px;letter-spacing:.16em;text-transform:uppercase}
.mem b{font-weight:900;font-size:42px;line-height:1;white-space:nowrap}
.txt{padding:28px 30px 34px}
.tags{display:flex;align-items:center;gap:14px;margin-bottom:18px;min-width:0}
.b{display:inline-block;flex:none;background:var(--k);color:var(--ink);border:3px solid var(--ink);border-radius:3px;
  font-weight:800;font-size:32px;letter-spacing:.09em;text-transform:uppercase;line-height:1;padding:8px 14px 6px}
.lvi{width:50px;height:50px;flex:none;fill:none;stroke-width:2;stroke-linejoin:miter;stroke-linecap:square}
.lvi.must{stroke:var(--hot);fill:color-mix(in srgb,var(--hot) 30%,transparent)}
.lvi.imp{stroke:#ff9d5c}
.sn{margin-left:auto;font-family:'Big Shoulders Display';font-weight:800;font-size:28px;letter-spacing:.12em;
  text-transform:uppercase;color:color-mix(in srgb,var(--era) 45%,var(--paper));white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.txt h2{font-weight:900;font-size:104px;line-height:.92;text-transform:uppercase;text-wrap:balance}
.txt h2.t2{font-size:88px} .txt h2.t3{font-size:72px;line-height:.96}
.eps{margin-top:22px;padding-top:18px;border-top:3px dashed rgba(255,253,247,.16);
  font-family:'Big Shoulders Display';font-weight:800;font-size:42px;line-height:1.2;letter-spacing:.03em;color:#e4e1ee}
.eps p{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
.eps.e2{font-size:37px} .eps.e3{font-size:33px}
.eps b{display:block;font-weight:900;font-size:28px;letter-spacing:.14em;text-transform:uppercase;color:var(--hot);margin-bottom:6px}

/* ---- le plan en miniature, en bas : le numero d'arret et l'adresse sur
   une seule ligne, a gauche, loin des boutons ---- */
.mini{flex:none;margin-top:30px;padding:0 20px 0 36px}
.mtrack{position:relative;height:16px;border-radius:8px;background:var(--rest);box-shadow:0 0 0 4px var(--ink)}
.mfill{position:absolute;left:0;top:0;bottom:0;border-radius:8px;background:var(--uni)}
.mst{position:absolute;top:50%;width:32px;height:32px;transform:translate(-50%,-50%);border-radius:50%;
  background:var(--paper);border:5px solid var(--ink);box-shadow:0 0 0 3px var(--rest)}
.mst.v{background:var(--uni);border-color:var(--paper);box-shadow:0 0 0 3px var(--ink)}
.mst.cur{box-shadow:0 0 0 5px var(--hot)}
.mst.tm{border-radius:3px;width:34px;height:34px}
.mtrain{position:absolute;top:50%;z-index:2;width:66px;height:34px;transform:translate(-50%,-50%)}
.veh{display:block;width:100%;height:100%;background:center/contain no-repeat}
.train{display:block;width:100%;height:100%;overflow:visible}
.train .body{fill:var(--hot);stroke:var(--ink);stroke-width:2.2}
.train .win{fill:var(--ink)}
.mlab{margin-top:30px;display:flex;align-items:baseline;gap:18px;font-weight:800;font-size:30px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,253,247,.6)}
.mlab b{color:var(--hot);font-weight:900}
.mlab .url{margin:0;font-size:30px;color:rgba(255,253,247,.6)}
.mlab .url::before{content:"·";margin-right:18px}

/* ---- la plaque de station : l'image nette en bandeau, sous un filet
   papier, puis l'aplat de l'ere, comme sur les pages ---- */
/* le fond : l'image de l'ere sur la plaque, la vignette de l'oeuvre sur l'arret,
   nettes sous un voile uni, comme le premier ecran des pages. En bandeau, l'image
   couvrait la voie ; sans fond, l'ecran etait vide (Niko, 9/12/2026). */
.pbg,.cbg{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover}
.card::before,.plate::before{content:"";position:absolute;inset:0;z-index:-1;background:rgba(19,18,21,.86)}
.plate::before{background:rgba(19,18,21,.5)}
/* la voie va du meme point au meme point que sur un arret : de sous l'en-tete
   au-dessus du petit plan. Elle montait jusqu'au code de ligne sur les plaques. */
.pbody{flex:1 1 auto;min-height:0;margin-top:22px;overflow:hidden;display:grid;grid-template-columns:84px minmax(0,1fr);column-gap:22px;align-items:end;padding-bottom:30px}
.prail{position:relative;align-self:stretch}
.prail::before,.prail::after{content:"";position:absolute;left:50%;width:14px;margin-left:-7px;border-radius:7px}
.prail::before{top:-2000px;bottom:24%;background:var(--uni)}
.prail::after{top:76%;bottom:-2000px;background:var(--rest)}
.pdot{position:absolute;z-index:1;left:50%;top:76%;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;
  background:var(--paper);border:14px solid var(--ink);box-shadow:0 0 0 7px var(--uni)}
.ptxt{padding:30px 36px 34px;border:4px solid var(--paper);border-radius:3px;background:var(--era);
  display:flex;flex-direction:column;gap:16px}
.pk{display:flex;align-items:center;gap:16px;font-weight:800;font-size:32px;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,253,247,.92)}
.ptxt h2{font-weight:900;font-size:140px;line-height:.86;text-transform:uppercase;text-wrap:balance}
.ptxt h2.n2{font-size:116px} .ptxt h2.n3{font-size:94px;line-height:.9}
.pm{font-weight:800;font-size:38px;letter-spacing:.12em;text-transform:uppercase}
.pm b{color:var(--hot);font-weight:900}

/* ---- l'accroche ---- */
/* l'accroche est la couverture : TikTok et Instagram la rognent en 3:4 au
   centre (y 240 a 1680) sur la grille du profil, et la legende couvre le bas
   pendant la lecture. Tout tient donc entre 240 et 1 480, centre. */
.hook{padding:240px 110px 440px;justify-content:center}
.filet{position:absolute;left:0;right:0;top:0;height:14px;background:${FILET};border-bottom:3px solid var(--paper)}
.hook .bg{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover}
.hook::before{content:"";position:absolute;inset:0;z-index:-1;background:rgba(19,18,21,.82)}
/* la phrase qui arrete le pouce : celle que la voix dit, en or, avant tout */
.hk{align-self:center;max-width:860px;text-align:center;font-weight:900;font-size:82px;line-height:.98;text-transform:uppercase;
  text-wrap:balance;color:var(--hot);margin-bottom:34px}
.hk.h2{font-size:68px}
.hook .tag{align-self:center;background:var(--paper);color:var(--ink);font-family:'Big Shoulders Display';
  font-weight:900;font-size:36px;letter-spacing:.14em;text-transform:uppercase;padding:8px 20px 5px;border-radius:3px}
.hook h1{margin-top:20px;text-align:center;font-weight:900;font-size:172px;line-height:.84;text-transform:uppercase;text-wrap:balance}
.sl{align-self:center;margin-top:26px;font-weight:900;font-size:44px;letter-spacing:.1em;text-transform:uppercase;color:var(--paper);white-space:nowrap}
.sl b{color:var(--hot);font-weight:900}
.sl i{font-style:normal;color:rgba(255,253,247,.45);margin:0 14px}
.vplan{position:relative;margin:40px auto 0;width:max-content;max-width:100%;padding-left:6px}
.vplan::before{content:"";position:absolute;left:calc(6px + 23px);top:calc(var(--pas) / 2);bottom:calc(var(--pas) / 2);width:12px;
  margin-left:-6px;border-radius:6px;background:var(--rest);box-shadow:0 0 0 4px var(--ink)}
.vs{position:relative;display:flex;align-items:center;gap:26px;height:var(--pas)}
.vd{flex:none;position:relative;z-index:1;width:46px;height:46px;border-radius:50%;background:var(--paper);border:8px solid var(--ink);
  box-shadow:0 0 0 5px var(--era)}
.vd.cur{background:var(--hot);box-shadow:0 0 0 6px var(--hot)}
.vs.tm .vd{border-radius:3px;background:var(--paper);box-shadow:0 0 0 5px var(--rest)}
.vs b{font-weight:900;font-size:var(--corps);letter-spacing:.03em;text-transform:uppercase;line-height:1;white-space:nowrap}
.vs small{font-weight:800;font-size:calc(var(--corps) * .6);letter-spacing:.12em;text-transform:uppercase;color:var(--hot);white-space:nowrap}
.vs.tm b{color:rgba(255,253,247,.7)}
.lg{display:flex;justify-content:center;align-items:center;gap:36px;margin-top:36px;flex-wrap:wrap;font-weight:800;font-size:34px;
  letter-spacing:.12em;text-transform:uppercase;color:#e4e1ee}
.lg span{display:flex;align-items:center;gap:12px}
.lg .mk{font-size:28px;padding:8px 14px 5px}

/* ---- le terminus ---- */
.out{padding:150px 130px 440px;justify-content:center;align-items:center;text-align:center}
.out .tmk{width:120px;height:120px;border-radius:3px;background:var(--uni);border:16px solid var(--ink);box-shadow:0 0 0 8px var(--paper)}
.out .k{margin-top:46px;font-family:'Big Shoulders Display';font-weight:800;font-size:40px;letter-spacing:.24em;text-transform:uppercase;color:var(--hot)}
.out h2{margin-top:14px;font-weight:900;font-size:130px;line-height:.86;text-transform:uppercase}
.tk{--st:140px;display:flex;align-items:stretch;margin-top:60px;background:var(--paper);color:var(--ink);text-align:left;transform:rotate(-1.6deg);
  -webkit-mask:radial-gradient(circle 16px at var(--st) 0,#0000 98%,#000) top/100% 51% no-repeat,
    radial-gradient(circle 16px at var(--st) 100%,#0000 98%,#000) bottom/100% 51% no-repeat}
.tk .stub{flex:0 0 var(--st);display:grid;place-items:center;background:var(--uni);border-right:4px dashed var(--ink);
  font-weight:900;font-size:50px}
.tk .tx{padding:24px 34px 26px 30px}
.tk em{display:block;font-style:normal;font-weight:800;font-size:26px;letter-spacing:.22em;text-transform:uppercase;color:#6b6480}
.tk b{display:block;font-weight:900;font-size:72px;line-height:.95;text-transform:uppercase;margin:4px 0 6px}
.tk span{display:block;font-family:Chivo;font-weight:600;font-size:30px;color:#3a3548}
.out .t{margin-top:64px;font-family:'Big Shoulders Display';font-weight:800;font-size:34px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,253,247,.55)}
/* le vrai site dans un telephone, le billet pose sur son bas */
.out .tel{margin-top:36px;width:420px;padding:12px;border-radius:44px;background:#0b0a0d;border:3px solid rgba(255,253,247,.3)}
.out .tel img{display:block;width:390px;height:700px;object-fit:cover;object-position:top;border-radius:32px}
.out.avec-site h2{font-size:104px}
.out.avec-site .k{margin-top:0}
.out.avec-site .tk{margin-top:-70px;position:relative;z-index:1}
.out.avec-site .t{margin-top:34px}
/* la question au lecteur : en or, la derniere chose qu'on lit avant de commenter */
.out .q{margin-top:44px;max-width:820px;font-family:'Big Shoulders Display';font-weight:900;font-size:58px;line-height:1;
  text-transform:uppercase;color:var(--hot);text-wrap:balance}
.out .rail12{position:absolute;left:0;right:0;top:0;height:14px;background:${FILET};border-bottom:3px solid var(--paper)}
</style>

<section class="f hook" style="--era:${encre}">
  ${cover ? `<img class="bg" src="${esc(cover)}"${cadre ? ` style="object-position:${esc(cadre)} 50%"` : ''} alt="">` : ''}
  <span class="filet"></span>
  ${accroche ? `<p class="hk${accroche.length > 46 ? ' h2' : ''}">${esc(accroche)}</p>` : ''}
  <p class="tag">${esc(ouv.ord)}</p>
  <h1 style="font-size:${(accroche ? [100, 124, 140] : [120, 150, 172])[nom.length > 22 ? 0 : nom.length > 14 ? 1 : 2]}px">${esc(nom)}</h1>
  <p class="sl">${ouv.st.map(([b, s]) => `<b>${esc(b)}</b> ${esc(s)}`).join('<i>·</i>')}</p>
  ${vplan}
  ${legende.length && !accroche ? `<div class="lg">${legende.join('')}</div>` : ''}
</section>
${suite.join('')}
<section class="f out${fin.site ? ' avec-site' : ''}">
  ${fin.site ? '' : '<span class="tmk"></span>'}
  <p class="k">${esc(t.fin)}</p>
  <h2>${esc(fin.titre || t.outro1)}</h2>
  ${fin.site ? `<div class="tel"><img src="${esc(fin.site)}" alt=""></div>` : ''}
  <div class="tk"><span class="stub">${esc(U.code)}</span><div class="tx"><em>${esc(t.prochain)}</em><b>${esc(t.cta)}</b><span>${esc(fin.sous || t.outro2)}</span></div></div>
  ${fin.question ? `<p class="q">${esc(fin.question)}</p>` : ''}
  <p class="t">${esc(fin.pied || t.outro3(...decompte()))}</p>
  <span class="rail12"></span>
</section>`;
}

/* ---------- assemblage ---------- */

function monte(dossier, plans, sortie, audio, voixSeule, sons = []) {
  /* la voix et le carillon se posent de la meme facon : un fichier, un instant */
  const voix = [...(voixSeule || []), ...sons];
  if (!voix.length) return monte0(dossier, plans, sortie, audio, null);
  return monte0(dossier, plans, sortie, audio, voix);
}

/* Le carillon des stations (9/12/2026) : deux notes descendantes, comme l'annonce
   d'une rame, generees par ffmpeg — aucun fichier tiers, aucun droit a payer, rien
   que Content ID puisse reclamer sur YouTube. Fabrique une fois par video. */
function carillon(dossier) {
  const wav = path.join(dossier, '_carillon.wav');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error',
    '-f', 'lavfi', '-i', 'sine=frequency=1175:duration=0.9:sample_rate=48000',
    '-f', 'lavfi', '-i', 'sine=frequency=880:duration=1.1:sample_rate=48000',
    '-filter_complex',
    '[0:a]afade=t=out:st=0:d=0.9:curve=exp,volume=0.22[a];' +
    '[1:a]afade=t=out:st=0:d=1.1:curve=exp,volume=0.22,adelay=230:all=1[b];' +
    '[a][b]amix=inputs=2:duration=longest:normalize=0,aformat=channel_layouts=stereo',
    wav]);
  return wav;
}

function monte0(dossier, plans, sortie, audio, voix) {
  /* le demuxer concat rejoue la derniere image sans duree : elle est repetee,
     sinon ffmpeg coupe la fin de la video au lieu de la tenir. */
  const liste = plans.map(p =>
    `file '${p.img.replace(/\\/g,'/')}'\nduration ${p.dur.toFixed(3)}`).join('\n')
    + `\nfile '${plans[plans.length-1].img.replace(/\\/g,'/')}'\n`;
  const f = path.join(dossier, '_plans.txt');
  fs.writeFileSync(f, liste, 'utf8');

  /* la duree de la derniere entree du concat est ignoree par le demuxer : elle
     reprend celle d'avant et la video depassait de trois secondes. On coupe donc
     a la duree voulue, sinon l'ecran de fin tient deux fois trop longtemps. */
  const total = plans.reduce((s, p) => s + p.dur, 0);

  /* --audio boucle la piste plutot que de laisser du silence si elle est plus
     courte que la video, et la ferme sur un fondu : une musique coupee net a la
     derniere image s'entend comme un bug. Sans --audio, la piste reste muette —
     TikTok et Instagram refusent une video sans aucune piste audio. */
  const entree = audio
    ? ['-stream_loop', '-1', '-i', audio]
    : ['-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000'];
  const fondu = Math.min(1.5, total / 4);
  const musique = `afade=t=in:st=0:d=0.5,afade=t=out:st=${(total - fondu).toFixed(3)}:d=${fondu.toFixed(3)}`;
  /* la voix se pose sur l'accroche et sur la fin ; une musique passe dessous,
     baissee, et le tout sort a -16 LUFS comme la video de presentation */
  const voixIn = voix ? voix.flatMap(v => ['-i', v.wav]) : [];
  const filtre = voix
    ? ['-filter_complex',
        `[1:a]aresample=48000,${audio ? musique + ',volume=0.35' : 'anull'}[m];` +
        voix.map((v, i) => `[${i + 2}:a]adelay=${Math.round(v.t * 1000)}:all=1[v${i}];`).join('') +
        `[m]${voix.map((_, i) => `[v${i}]`).join('')}amix=inputs=${voix.length + 1}:duration=first:normalize=0,` +
        `loudnorm=I=-16:TP=-1.5:LRA=11[a]`,
       '-map', '0:v', '-map', '[a]']
    : audio ? ['-af', musique] : [];

  execFileSync('ffmpeg', [
    '-y', '-loglevel', 'error',
    '-f', 'concat', '-safe', '0', '-i', f,
    ...entree,
    ...voixIn,
    '-t', total.toFixed(3),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '19',
    '-vf', 'fps=30,format=yuv420p', '-r', '30',
    ...filtre,
    '-c:a', 'aac', '-b:a', audio || voix ? '192k' : '96k', '-ar', '48000',
    '-movflags', '+faststart',
    sortie,
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
}

/* ---------- ---------- */

async function main() {
  const a = process.argv.slice(2);
  const val = (n, d) => a.includes(n) ? a[a.indexOf(n) + 1] : d;
  const cle = a.find(x => !x.startsWith('--') && UNIVERS[x]);
  const lang = val('--lang', 'en') === 'fr' ? 'fr' : 'en';
  let dur = Number(val('--dur', '0.62'));
  const cible = a.includes('--total') ? Number(val('--total')) : null;
  const only = val('--only', null);
  const ere = a.includes('--ere') ? Number(val('--ere')) : null;
  const sans = new Set(String(val('--sans', '')).split(',').filter(Boolean).map(Number));
  const plus = new Set(String(val('--plus', '')).split(',').map(s => s.trim()).filter(Boolean));
  const types = a.includes('--types') ? new Set(String(val('--types')).split(',').map(s => s.trim()).filter(Boolean)) : null;
  const audio = val('--audio', null);
  const titre = val('--titre', null);
  const cadre = val('--cadre', null);
  const couv = val('--couv', null);
  /* --ids ne garde que ces entrees, renumerotees : une liste venue d'ailleurs (la liste
     officielle de Marvel avant Doomsday, 28/11/2026) n'est pas une selection par niveau.
     --sel nomme cette liste a l'accroche et dans la voix, --nom le fichier. */
  const ids = a.includes('--ids') ? new Set(String(val('--ids')).split(',').map(x => x.trim()).filter(Boolean)) : null;
  const nomSel = val('--sel', null);
  /* --fin-titre, --fin-sous, --fin-pied et --fin-dit reecrivent l'ecran de fin et sa
     voix : la video Doomsday montre la liste officielle et annonce, a la fin, que la
     page propose quatre parcours sans les derouler (demande de Niko, 30/11/2026). */
  const fin = { titre: val('--fin-titre', null), sous: val('--fin-sous', null), pied: val('--fin-pied', null) };
  const finDit = val('--fin-dit', null);
  /* --accroche : la phrase qui arrete le pouce, en or en tete de la couverture,
     et c'est elle que la voix dit (9 decembre 2026). Une par video, ecrite a la main. */
  const accroche = val('--accroche', null);
  /* --question : la question au lecteur sur l'ecran de fin, la meme que dans la
     legende Instagram — les commentaires sont ce que l'algorithme lit d'abord.
     --sans-site retire la capture du site dans le telephone, --sans-carillon le
     carillon des stations (9/12/2026). */
  fin.question = val('--question', null);
  const avecSite = !a.includes('--sans-site');
  const avecCarillon = !a.includes('--sans-carillon');

  if (!cle) {
    console.error('usage : node _proto/video.mjs <' + Object.keys(UNIVERS).join('|') +
      '> [--lang en|fr] [--dur 0.62 | --total 60] [--only must|must+] [--types jeu,dlc] [--ere N] [--sans N,N] [--plus id,id] [--couv img] [--accroche "phrase"] [--audio piste.mp3]');
    process.exit(1);
  }
  if (audio && !fs.existsSync(audio)) throw new Error(`--audio : fichier introuvable "${audio}"`);

  const { D, CG, RT } = charge(UNIVERS[cle].data + (lang === 'en' ? '-en' : ''));
  const cartes = suite(D, { only, ere, plus, sans, types, ids });
  for (const id of plus) {
    if (!cartes.some(c => c.id === id)) throw new Error(`--plus : aucune entree "${id}"`);
  }
  const total = suite(D, {}).length;
  /* --sans retire des eres de l'histoire : l'accroche compte ce qui passe a l'ecran,
     les numeros doivent suivre. Garder ceux de la page faisait partir la video DC
     a 12, les onze origines retirees laissant leur trou. --only, lui, garde le rang
     de la page : c'est une selection dans la timeline, pas une autre histoire. */
  if (ids) { for (const id of ids) if (!cartes.some(c => c.id === id)) throw new Error(`--ids : aucune entree "${id}"`); }
  if ((sans.size && !only) || ids) cartes.forEach((c, i) => { c.rang = i + 1; });
  if (!cartes.length) throw new Error('la selection ne retient aucune entree');
  /* --total fixe la duree de la video et en deduit celle d'une carte : une minute
     est le format que Niko vise, et le nombre de cartes change d'un univers et
     d'un ajout a l'autre. L'accroche et la fin gardent leurs 3 et 3,4 s. */
  const parCarte = () => {
    const nPlaques = new Set(cartes.map(c => c.ereI)).size;
    /* `dur` est la duree d'une carte de poids 1 : les essentiels en prennent plus,
       les bonus moins, et la somme tombe juste */
    dur = (cible - ACCROCHE - FIN - nPlaques * PLAQUE) / cartes.reduce((s, c) => s + poidsCarte(c), 0);
    const court = dur * Math.min(...cartes.map(poidsCarte));
    if (court < 0.3) throw new Error(`--total ${cible} : ${court.toFixed(2)} s pour la carte la plus courte, illisible`);
  };
  if (cible) parCarte();

  const suffixe = [types ? [...types].join('-') : null, only, ere != null ? 'ere' + ere : null, sans.size ? 'sans' + [...sans].join('') : null, ids ? val('--nom', 'liste') : null, plus.size ? 'plus' : null]
    .filter(Boolean).join('-');
  const nomFichier = `${cle}-${lang}${suffixe ? '-' + suffixe : ''}`;
  const dossier = path.join(RACINE, 'promo', 'video-' + nomFichier);
  fs.mkdirSync(dossier, { recursive: true });

  /* le nom d'un type de la donnee, tel que l'accroche et la voix le disent :
     sans lui, `--types film` faisait dire « Star Trek: film. » */
  const NOM_TYPE = { en: { jeu: 'GAMES', dlc: 'DLC', film: 'MOVIES', serie: 'SERIES', anime: 'ANIMATED SERIES', short: 'SHORTS' },
                     fr: { jeu: 'JEUX', dlc: 'DLC', film: 'FILMS', serie: 'SÉRIES', anime: 'SÉRIES ANIMÉES', short: 'COURTS MÉTRAGES' } };
  /* une liste choisie ailleurs n'a pas de rapport avec le total de la page : la case du
     milieu dit le temps de visionnage, la seule chose que la liste officielle ne dit pas. */
  const heures = Math.round(cartes.reduce((m, c) => m + (c.rt || RT[c.id] || 0), 0) / 60);
  const sel = ids ? { nom: nomSel || T[lang].entries.toUpperCase(), unite: T[lang].stops,
                      st: [[cartes.length, T[lang].stops], [heures + (lang === 'en' ? ' H' : ' H'), lang === 'en' ? 'of watching' : 'de visionnage'], ['0', T[lang].spoil]] }
    : types ? { nom: [...types].map(t => NOM_TYPE[lang][t] || t).join(lang === 'en' ? ' & ' : ' ET '),
                        unite: T[lang].stops }
    : only === 'must' ? { nom: T[lang].essentiels, unite: T[lang].essentielsN }
    : ere != null ? { nom: decode(D.eras[ere].title || ''), unite: T[lang].entries }
    : only === 'must+' ? { nom: T[lang].importants, unite: T[lang].entries }
    : null;

  /* La voix off, depuis le 7 octobre 2026 (demande de Niko) : une phrase sur
     l'accroche, une sur la fin. L'accroche et la fin s'allongent si la phrase
     depasse, et --total reprend sur les cartes. --muet la retire. */
  let voix = null;
  if (!a.includes('--muet')) {
    const nomDit = titre || decode(D.title || cle);
    const d = T[lang].dit;
    const defaut = sel ? d.sel(nomDit, sel.nom) : D.erasReplay ? d.jeu(nomDit) : D.erasRewatch ? d.vue(nomDit) : d.ordre(nomDit);
    /* la phrase d'accroche, puis la presentation de la timeline (Niko, 9/12/2026) */
    const debut = accroche ? accroche + ' ' + defaut : defaut;
    const wD = path.join(dossier, '_voix-debut.wav'), wF = path.join(dossier, '_voix-fin.wav');
    const ditFin = finDit || d.fin;
    const tD = parle(debut, lang, wD), tF = parle(ditFin, lang, wF);
    ACCROCHE = Math.max(ACCROCHE, VOIX_ENTREE + tD + VOIX_SOUFFLE);
    FIN = Math.max(FIN, VOIX_ENTREE + tF + FIN_APRES);
    if (cible) parCarte();
    voix = [{ wav: wD, t: VOIX_ENTREE, dit: debut }, { wav: wF, fin: true, dit: ditFin }];
  }

  const nav = await chromium.launch();
  if (avecSite) fin.site = await captureSite(nav, cle, lang, dossier);

  const html = page(cle, D, CG, cartes, lang, total, sel, titre, cadre, couv, fin, accroche);
  const apercu = path.join(dossier, '_apercu.html');
  fs.writeFileSync(apercu, html, 'utf8');

  const p = await nav.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.goto('file:///' + apercu.replace(/\\/g,'/'), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(() => [...document.images].every(i => i.complete), null, { timeout: 30000 });

  const cadres = await p.$$('.f');
  const plans = [];
  for (let i = 0; i < cadres.length; i++) {
    const img = path.join(dossier, String(i).padStart(3, '0') + '.png');
    await cadres[i].screenshot({ path: img });
    /* l'accroche et la fin tiennent plus longtemps : on y lit une adresse */
    const [plaque, w] = await cadres[i].evaluate(n => [n.classList.contains('plate'), Number(n.dataset.w || 1)]);
    plans.push({ img, plaque, dur: i === 0 ? ACCROCHE : i === cadres.length - 1 ? FIN : plaque ? PLAQUE : dur * w });
  }
  await nav.close();

  const mp4 = path.join(RACINE, 'promo', nomFichier + '.mp4');
  if (voix) {
    const total = plans.reduce((s, p) => s + p.dur, 0);
    voix[1].t = total - FIN + VOIX_ENTREE;
  }
  /* le carillon : au debut de chaque plaque, le changement de station s'entend */
  const sons = [];
  if (avecCarillon) {
    const wav = carillon(dossier);
    let t = 0;
    for (const pl of plans) { if (pl.plaque) sons.push({ wav, t: t + 0.05 }); t += pl.dur; }
  }
  monte(dossier, plans, mp4, audio, voix, sons);
  if (voix) console.log(voix.map(v => '  voix : « ' + v.dit + ' »').join('\n'));

  const secondes = plans.reduce((s, p) => s + p.dur, 0);
  const poids = (fs.statSync(mp4).size / 1048576).toFixed(1);
  console.log(`${nomFichier} — ${cartes.length} cartes a ${dur.toFixed(3)} s, ${secondes.toFixed(1)} s, ${poids} Mo`);
  console.log(`→ promo/${nomFichier}.mp4`);
  /* TikTok ne pose pas plus d'une minute de musique sur une video ; les Shorts
     acceptent trois minutes depuis octobre 2024 */
  if (secondes > 180.05) console.warn('  ⚠ au-dela de 3 min : hors format Shorts et TikTok');
  else if (secondes > 60.05) console.warn('  ⚠ au-dela de 60 s : trop long pour une musique TikTok (--total 60)');
}

main().catch(e => { console.error(e.message || e); process.exit(1); });
