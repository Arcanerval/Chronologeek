// publier.mjs — met la refonte en production.
//
// Les protos de _proto/ sont des maquettes : liens en `e-*.html`, scripts en
// chemin relatif, `noindex` en tête et aucune des cinq lignes de référencement
// que portent les pages en ligne. Les recopier telles quelles effacerait
// silencieusement le référencement de dix-huit pages — rien ne casserait, et
// le site disparaîtrait des résultats.
//
// Ce script fait donc cinq choses, et rien d'autre :
//   1. il pose sur chaque proto son référencement — titre, description, Open
//      Graph, hreflang, canonique — repris de `_proto/seo.json` ;
//   2. il réécrit les liens de maquette vers les vraies URL du site, dans le
//      HTML comme dans les données ;
//   3. il rebranche la PWA (manifeste, icônes, service worker) et la mesure
//      d'audience, que les protos n'avaient pas ;
//   4. il retire l'échafaudage de maquette — le bouton « proto : simuler une
//      progression » et son gréement — et sort en erreur s'il en reste ;
//   5. il pose les données structurées — fil d'Ariane et `ItemList` — tirées
//      des mêmes `data*.js` qu'il copie dans `/data/` (voir jsonld.mjs).
//
// Ce qu'il ne fait pas : lire les pages du site. Elles sont sa sortie, et un
// script qui se relit lui-même ne retrouve plus rien.
//
// `--check` n'écrit rien et affiche le bilan.

import { readFileSync, writeFileSync as poser, mkdirSync, existsSync, rmSync } from 'node:fs';
import { survol, TACTILE } from './tactile.mjs';
import { alleger } from './images-legeres.mjs';
import { CONTRASTES } from './contrastes.mjs';
// tout ce qui sort passe par là : les `:hover` y sont réservés à la souris
function writeFileSync(f, c, ...o) {
  const contenu = typeof c === 'string' ? survol(c, f) : c;
  // Windows verrouille parfois un fichier une fraction de seconde (antivirus,
  // indexation) : la publication s'arrêtait au milieu, deux fois le 22 décembre 2026
  for (let i = 0; ; i++) {
    try { return poser(f, contenu, ...o); }
    catch (e) {
      if (i > 99 || !['UNKNOWN', 'EBUSY', 'EPERM'].includes(e.code)) throw e;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 150);
    }
  }
}
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { jsonLd } from './jsonld.mjs';
import { prerendu, comptePrerendu, accroche } from './prerendu.mjs';
import { SOURCES, charge } from './jsonld.mjs';
import { scriptSynopsis, langueDe } from './synopsis-jeux.mjs';
import { scriptBref } from './bref.mjs';
import { sitemap } from './sitemap.mjs';
import { erreur404 } from './erreur404.mjs';
import { recherche } from './recherche.mjs';
import { films } from './films.mjs';
import { series } from './series.mjs';
import { embed } from './embed.mjs';
import { recap } from './recap.mjs';
import { reglages, TETE_REGLAGES, boutonReglages, tiroirReglages } from './reglages.mjs';
import { flux } from './flux.mjs';
import { oeuvres, habillage } from './oeuvres.mjs';
import { confidentialite } from './confidentialite.mjs';
import { avant, banniere, BANNIERE_CSS, SORTIES } from './avant.mjs';
import { faqAccueil, FAQ_CSS, FAQ_ANCRE } from './faq-accueil.mjs';
import { decomptes, appliquer, accorderBande } from './decomptes.mjs';
import { feuille, script, habiller, universDe } from './cinema.mjs';

const ICI = dirname(fileURLToPath(import.meta.url));
const RACINE = join(ICI, '..');
const CHECK = process.argv.includes('--check');
const SITE = 'https://chronologeek.app';

const lire = p => readFileSync(join(RACINE, p), 'utf8');
const existe = p => existsSync(join(RACINE, p));

// Les protos sont en CRLF, et les scripts de traduction réécrivent en LF les
// seules lignes qu'ils touchent : la sortie était panachée, et deux versions au
// contenu identique ressortaient différentes à l'octet près. Le dépôt stocke en
// LF — on écrit en LF.
const ecrire = (rel, contenu) => {
  mkdirSync(dirname(join(RACINE, rel)), { recursive: true });
  writeFileSync(join(RACINE, rel), contenu.replace(/\r\n/g, '\n'));
};

/* ── Les douze pages, dans leurs deux langues ────────────────────────────── */

const ROUTES = [
  // `es` : l'espagnol, posé le 14 novembre 2026 page par page. Une route qui
  // n'a pas encore d'espagnol n'en porte pas, et la page espagnole qui y mène
  // renvoie à l'anglaise. Les protos `es-*` sortent de traduire-es.mjs.
  { cle: 'accueil',
    fr: { proto: 'e-accueil.html',            sortie: 'fr/index.html',            url: '/fr/' },
    en: { proto: 'en-accueil.html',           sortie: 'index.html',               url: '/' },
    es: { proto: 'es-accueil.html',           sortie: 'es/index.html',            url: '/es/' } },
  { cle: 'sw',
    fr: { proto: 'e-starwars.html',           sortie: 'fr/starwars.html',         url: '/fr/starwars' },
    en: { proto: 'en-starwars.html',          sortie: 'starwars.html',            url: '/starwars' },
    es: { proto: 'es-starwars.html',          sortie: 'es/starwars.html',         url: '/es/starwars' } },
  { cle: 'mcu',
    fr: { proto: 'e-marvel.html',             sortie: 'fr/marvel.html',           url: '/fr/marvel' },
    en: { proto: 'en-marvel.html',            sortie: 'marvel.html',              url: '/marvel' },
    es: { proto: 'es-marvel.html', sortie: 'es/marvel.html', url: '/es/marvel' } },
  { cle: 'dc',
    fr: { proto: 'e-dc.html',                 sortie: 'fr/dc.html',               url: '/fr/dc' },
    en: { proto: 'en-dc.html',                sortie: 'dc.html',                  url: '/dc' },
    es: { proto: 'es-dc.html', sortie: 'es/dc.html', url: '/es/dc' } },
  { cle: 'avatar',
    fr: { proto: 'e-avatar.html',             sortie: 'fr/avatar.html',                       url: '/fr/avatar' },
    en: { proto: 'en-avatar.html',            sortie: 'avatar.html',                       url: '/avatar' },
    es: { proto: 'es-avatar.html', sortie: 'es/avatar.html', url: '/es/avatar' } },
  // Star Trek se publie comme les autres, alors que sa chaîne de traduction va
  // en sens inverse : c'est `en-startrek.html` qui est écrit à la main et
  // `e-startrek.html` qui en descend. La publication, elle, ne voit que deux
  // protos et deux sorties — le sens de la traduction ne la regarde pas.
  { cle: 'startrek',
    fr: { proto: 'e-startrek.html',           sortie: 'fr/startrek.html',         url: '/fr/startrek' },
    en: { proto: 'en-startrek.html',          sortie: 'startrek.html',            url: '/startrek' },
    es: { proto: 'es-startrek.html', sortie: 'es/startrek.html', url: '/es/startrek' } },
  // The Walking Dead prend la chaîne à l'envers comme Star Trek : `en-twd.html`
  // est écrit à la main, `e-twd.html` en descend par traduire-twd.mjs.
  { cle: 'twd',
    fr: { proto: 'e-twd.html',                sortie: 'fr/walkingdead.html',      url: '/fr/walkingdead' },
    en: { proto: 'en-twd.html',               sortie: 'walkingdead.html',         url: '/walkingdead' },
    es: { proto: 'es-twd.html', sortie: 'es/walkingdead.html', url: '/es/walkingdead' } },
  // Dragon Age est le troisième à prendre la chaîne à l'envers :
  // `en-dragonage.html` est écrit à la main, `e-dragonage.html` en descend
  // par traduire-dragonage.mjs.
  { cle: 'dragonage',
    fr: { proto: 'e-dragonage.html',          sortie: 'fr/dragonage.html',        url: '/fr/dragonage' },
    en: { proto: 'en-dragonage.html',         sortie: 'dragonage.html',           url: '/dragonage' },
    es: { proto: 'es-dragonage.html', sortie: 'es/dragonage.html', url: '/es/dragonage' } },
  // Assassin's Creed est le quatrième à prendre la chaîne à l'envers :
  // `en-assassinscreed.html` est écrit à la main, `e-assassinscreed.html` en
  // descend par traduire-assassinscreed.mjs.
  { cle: 'assassinscreed',
    fr: { proto: 'e-assassinscreed.html',     sortie: 'fr/assassinscreed.html',   url: '/fr/assassinscreed' },
    en: { proto: 'en-assassinscreed.html',    sortie: 'assassinscreed.html',      url: '/assassinscreed' },
    es: { proto: 'es-assassinscreed.html', sortie: 'es/assassinscreed.html', url: '/es/assassinscreed' } },
  // DC Animation est le cinquième à prendre la chaîne à l'envers :
  // `en-dcanimation.html` est écrit à la main, `e-dcanimation.html` en descend
  // par traduire-dcanimation.mjs.
  { cle: 'dcanimation',
    fr: { proto: 'e-dcanimation.html',        sortie: 'fr/dcanimation.html',      url: '/fr/dcanimation' },
    en: { proto: 'en-dcanimation.html',       sortie: 'dcanimation.html',         url: '/dcanimation' },
    es: { proto: 'es-dcanimation.html', sortie: 'es/dcanimation.html', url: '/es/dcanimation' } },
  // Jurassic World est le sixième à prendre la chaîne à l'envers :
  // `en-jurassic.html` est écrit à la main, `e-jurassic.html` en descend
  // par traduire-jurassic.mjs.
  { cle: 'jurassic',
    fr: { proto: 'e-jurassic.html',           sortie: 'fr/jurassicworld.html',    url: '/fr/jurassicworld' },
    en: { proto: 'en-jurassic.html',          sortie: 'jurassicworld.html',       url: '/jurassicworld' },
    es: { proto: 'es-jurassic.html', sortie: 'es/jurassicworld.html', url: '/es/jurassicworld' } },
  // The Witcher est le septième à prendre la chaîne à l'envers :
  // `en-witcher.html` est écrit à la main, `e-witcher.html` en descend
  // par traduire-witcher.mjs.
  { cle: 'witcher',
    fr: { proto: 'e-witcher.html',            sortie: 'fr/witcher.html',          url: '/fr/witcher' },
    en: { proto: 'en-witcher.html',           sortie: 'witcher.html',             url: '/witcher' },
    es: { proto: 'es-witcher.html', sortie: 'es/witcher.html', url: '/es/witcher' } },
  // Resident Evil est le huitième à prendre la chaîne à l'envers :
  // `en-residentevil.html` est écrit à la main, `e-residentevil.html` en
  // descend par traduire-residentevil.mjs.
  { cle: 'residentevil',
    fr: { proto: 'e-residentevil.html',       sortie: 'fr/residentevil.html',     url: '/fr/residentevil' },
    en: { proto: 'en-residentevil.html',      sortie: 'residentevil.html',        url: '/residentevil' },
    es: { proto: 'es-residentevil.html', sortie: 'es/residentevil.html', url: '/es/residentevil' } },
  // Blade Runner est le neuvième à prendre la chaîne à l'envers :
  // `en-bladerunner.html` est la source, `e-bladerunner.html` en descend
  // par traduire-bladerunner.mjs.
  { cle: 'bladerunner',
    fr: { proto: 'e-bladerunner.html',        sortie: 'fr/bladerunner.html',      url: '/fr/bladerunner' },
    en: { proto: 'en-bladerunner.html',       sortie: 'bladerunner.html',         url: '/bladerunner' },
    es: { proto: 'es-bladerunner.html', sortie: 'es/bladerunner.html', url: '/es/bladerunner' } },
  // `en-monsterverse.html` est la source, `e-monsterverse.html` en descend
  // par traduire-monsterverse.mjs.
  { cle: 'monsterverse',
    fr: { proto: 'e-monsterverse.html',       sortie: 'fr/monsterverse.html',     url: '/fr/monsterverse' },
    en: { proto: 'en-monsterverse.html',      sortie: 'monsterverse.html',        url: '/monsterverse' },
    es: { proto: 'es-monsterverse.html', sortie: 'es/monsterverse.html', url: '/es/monsterverse' } },
  // `en-borderlands.html` est la source, `e-borderlands.html` en descend
  // par traduire-borderlands.mjs.
  { cle: 'borderlands',
    fr: { proto: 'e-borderlands.html',        sortie: 'fr/borderlands.html',      url: '/fr/borderlands' },
    en: { proto: 'en-borderlands.html',       sortie: 'borderlands.html',         url: '/borderlands' },
    es: { proto: 'es-borderlands.html', sortie: 'es/borderlands.html', url: '/es/borderlands' } },
  // `en-zelda.html` est la source, `e-zelda.html` en descend
  // par traduire-zelda.mjs.
  { cle: 'zelda',
    fr: { proto: 'e-zelda.html',              sortie: 'fr/zelda.html',            url: '/fr/zelda' },
    en: { proto: 'en-zelda.html',             sortie: 'zelda.html',               url: '/zelda' },
    es: { proto: 'es-zelda.html', sortie: 'es/zelda.html', url: '/es/zelda' } },
  // God of War, le dix-septième univers (6 décembre 2026) : `en-godofwar.html`
  // est la source, `e-godofwar.html` en descend par traduire-godofwar.mjs.
  { cle: 'godofwar',
    fr: { proto: 'e-godofwar.html',           sortie: 'fr/godofwar.html',         url: '/fr/godofwar' },
    en: { proto: 'en-godofwar.html',          sortie: 'godofwar.html',            url: '/godofwar' },
    es: { proto: 'es-godofwar.html', sortie: 'es/godofwar.html', url: '/es/godofwar' } },
  // Alien / Predator, le dix-huitième univers (13 décembre 2026) : `en-avp.html`
  // est la source, `e-avp.html` en descend par traduire-avp.mjs. La clé reste
  // `avp`, la route est `alienpredator` (choix de Niko).
  { cle: 'avp',
    fr: { proto: 'e-avp.html',                sortie: 'fr/alienpredator.html',    url: '/fr/alienpredator' },
    en: { proto: 'en-avp.html',               sortie: 'alienpredator.html',       url: '/alienpredator' },
    es: { proto: 'es-avp.html', sortie: 'es/alienpredator.html', url: '/es/alienpredator' } },
  // Pokémon, le dix-neuvième univers (21 décembre 2026) : `en-pokemon.html`
  // est la source, `e-pokemon.html` en descend par traduire-pokemon.mjs. Page
  // bâtie sur celle de Zelda : trois timelines en colonnes, aux onglets.
  { cle: 'pokemon',
    fr: { proto: 'e-pokemon.html',            sortie: 'fr/pokemon.html',          url: '/fr/pokemon' },
    en: { proto: 'en-pokemon.html',           sortie: 'pokemon.html',             url: '/pokemon' },
    es: { proto: 'es-pokemon.html', sortie: 'es/pokemon.html', url: '/es/pokemon' } },
  { cle: 'dossiers',
    fr: { proto: 'e-dossiers.html',           sortie: 'fr/dossiers/index.html',   url: '/fr/dossiers/' },
    en: { proto: 'en-dossiers.html',          sortie: 'deep-dives/index.html',    url: '/deep-dives/' },
    es: { proto: 'es-dossiers.html', sortie: 'es/expedientes/index.html', url: '/es/expedientes/' } },
  { cle: 'dossier-sw',
    fr: { proto: 'e-dossier-star-wars.html',  sortie: 'fr/dossiers/star-wars.html', url: '/fr/dossiers/star-wars' },
    en: { proto: 'en-dossier-star-wars.html', sortie: 'deep-dives/star-wars.html',  url: '/deep-dives/star-wars' },
    es: { proto: 'es-dossier-star-wars.html', sortie: 'es/expedientes/star-wars.html', url: '/es/expedientes/star-wars' } },
  { cle: 'nouveautes',
    fr: { proto: 'e-nouveautes.html',         sortie: 'fr/nouveautes.html',       url: '/fr/nouveautes' },
    en: { proto: 'en-nouveautes.html',        sortie: 'whats-new.html',           url: '/whats-new' },
    es: { proto: 'es-nouveautes.html', sortie: 'es/novedades.html', url: '/es/novedades' } },
  { cle: 'a-venir',
    fr: { proto: 'e-a-venir.html',            sortie: 'fr/a-venir.html',          url: '/fr/a-venir' },
    en: { proto: 'en-a-venir.html',           sortie: 'upcoming.html',            url: '/upcoming' },
    es: { proto: 'es-a-venir.html', sortie: 'es/proximamente.html', url: '/es/proximamente' } },
];

/* Le portugais, posé le 15 novembre 2026 : chaque route qui a l'espagnol a le
   portugais, sous `/pt/`. Les univers gardent leur nom, les pages du site
   prennent un mot portugais. Les protos `pt-*` sortent de traduire-pt.mjs. */
const SLUGS_PT = { expedientes: 'dossies', novedades: 'novidades', proximamente: 'em-breve' };
const versPt = c => c.replace(/^(\/?)es\//, '$1pt/').replace(/expedientes|novedades|proximamente/, m => SLUGS_PT[m]);
for (const r of ROUTES) if (r.es) {
  r.pt = { proto: r.es.proto.replace(/^es-/, 'pt-'), sortie: versPt(r.es.sortie), url: versPt(r.es.url) };
}

/* Une URL par ligne de DC et de DC Animation, posée le 15 novembre 2026.
   « arrowverse ordre » et « chronologie arrowverse » amenaient des clics à
   `/dc`, alors que l'Arrowverse n'y existait que comme `#arrowverse` — un
   hash que Google n'indexe pas. Chaque ligne a maintenant sa page, à la
   racine de sa langue (`/arrowverse`, `/fr/arrowverse`…) : sous `/dc/`, le
   dossier aurait disputé `/dc` à `dc.html` chez GitHub Pages.

   Ce n'est pas un proto de plus : la page de ligne est la page de l'univers,
   publiée une seconde fois avec `window.CG_LIGNE` posé dans le `<head>`. Son
   script lit la ligne là avant le hash et le choix retenu, et ne pose pas la
   question. `window.CG_LIGNES` donne à toutes les pages du réseau l'adresse
   de chaque ligne : la bascule y mène au lieu de poser un hash.

   `slug` est l'URL, `ligne` la valeur de `branch` dans les données. */
const LIGNES = [
  { cle: 'dc',          ligne: 'arrowverse', slug: 'arrowverse',  nom: 'Arrowverse' },
  { cle: 'dc',          ligne: 'dceu',       slug: 'dceu',        nom: 'DCEU' },
  { cle: 'dc',          ligne: 'dcu',        slug: 'dcu',         nom: 'DCU' },
  { cle: 'dcanimation', ligne: 'dcau',       slug: 'dcau',        nom: 'DCAU' },
  { cle: 'dcanimation', ligne: 'dcamu',      slug: 'dcamu',       nom: 'DCAMU' },
  { cle: 'dcanimation', ligne: 'arkham',     slug: 'arkhamverse', nom: 'Arkhamverse' },
  /* Alien / Predator (17 décembre 2026) : la ligne est un parcours, pas une
     branche — `erasAlien`, `erasPredator`, voir `erasDeLigne` de jsonld.mjs. */
  { cle: 'avp',         ligne: 'alien',      slug: 'alien',       nom: 'Alien' },
  { cle: 'avp',         ligne: 'predator',   slug: 'predator',    nom: 'Predator' },
  /* The Witcher (17 décembre 2026) : les livres de Sapkowski seuls, les jeux
     de CD Projekt RED seuls. Le nom change de langue : `nomDe()`. */
  { cle: 'witcher',     ligne: 'sapkowski',  slug: 'witcher-books', nom: { fr: 'The Witcher : les livres', en: 'The Witcher: the Books', es: 'The Witcher: los libros', pt: 'The Witcher: os livros' } },
  { cle: 'witcher',     ligne: 'cdpr',       slug: 'witcher-games', nom: { fr: 'The Witcher : les jeux', en: 'The Witcher: the Games', es: 'The Witcher: los juegos', pt: 'The Witcher: os jogos' } },
];
/* Le nom d'une ligne dans une langue : une chaîne vaut pour les quatre. */
const nomDe = (L, l) => typeof L === 'string' ? L : (L && typeof L === 'object' ? (L[l] || L.en) : L);
const LANGUES_L = ['fr', 'en', 'es', 'pt'];
const ROUTES_LIGNES = LIGNES.map(L => {
  const base = ROUTES.find(r => r.cle === L.cle);
  const r = { cle: L.cle, seo: `${L.cle}-${L.ligne}`, ligne: L.ligne, nomLigne: L.nom };
  for (const l of LANGUES_L) {
    if (!base[l]) continue;
    const dossier = base[l].url.replace(/[^/]*$/, '');
    r[l] = { proto: base[l].proto, sortie: dossier.slice(1) + L.slug + '.html', url: dossier + L.slug };
  }
  return r;
});
// `{dc: {fr: {all:'/fr/dc', arrowverse:'/fr/arrowverse', …}}}`
const CARTE_LIGNES = {};
for (const r of ROUTES_LIGNES) for (const l of LANGUES_L) {
  const c = (CARTE_LIGNES[r.cle] = CARTE_LIGNES[r.cle] || {});
  c[l] = c[l] || { all: ROUTES.find(x => x.cle === r.cle)[l].url };
  c[l][r.ligne] = r[l].url;
}

/* Le référencement de chaque page, dans les deux langues : titre, titre Open
   Graph, description, image. Il vient des pages en ligne d'avant la refonte,
   extrait une fois dans `seo.json`.

   Il n'est plus relu dans les pages publiées, et c'est volontaire : celles-ci
   sont désormais la sortie de ce script, qui se relirait donc lui-même. Ça
   marchait — la valeur écrite est celle qu'on relit — mais rien n'aurait dit
   d'où elle venait, et une description perdue une fois l'aurait été pour
   toujours. Une table qu'on peut ouvrir et corriger vaut mieux qu'une boucle.

   Avatar y figure avec des textes écrits, faute de page en ligne à reprendre :
   c'est l'accroche que Niko a écrite, mot pour mot. */
const SEO = JSON.parse(lire('_proto/seo.json'));

/* ── Les fichiers de données et le moteur ───────────────────────────────── */

// Le nom de sortie suit celui de la page, pas celui du proto : lore_gap.py
// découvre les univers en listant la racine et n'a rien de codé en dur. S'il
// doit lire data/starwars-en.js là où il lisait starwars.html, la règle tient ;
// avec « sw-en.js » elle tombe et il faut une table de correspondance.
const ASSETS = {
  'data.js':               '/data/starwars-fr.js',
  'data-en.js':            '/data/starwars-en.js',
  'data-mcu.js':           '/data/marvel-fr.js',
  'data-mcu-en.js':        '/data/marvel-en.js',
  'data-dc.js':            '/data/dc-fr.js',
  'data-dc-en.js':         '/data/dc-en.js',
  'data-avatar.js':        '/data/avatar-fr.js',
  'data-avatar-en.js':     '/data/avatar-en.js',
  'data-startrek.js':      '/data/startrek-fr.js',
  'data-startrek-en.js':   '/data/startrek-en.js',
  'data-twd.js':           '/data/walkingdead-fr.js',
  'data-twd-en.js':        '/data/walkingdead-en.js',
  'data-dragonage.js':     '/data/dragonage-fr.js',
  'data-dragonage-en.js':  '/data/dragonage-en.js',
  'data-assassinscreed.js':    '/data/assassinscreed-fr.js',
  'data-assassinscreed-en.js': '/data/assassinscreed-en.js',
  'data-dcanimation.js':       '/data/dcanimation-fr.js',
  'data-dcanimation-en.js':    '/data/dcanimation-en.js',
  'data-jurassic.js':          '/data/jurassicworld-fr.js',
  'data-jurassic-en.js':       '/data/jurassicworld-en.js',
  'data-witcher.js':           '/data/witcher-fr.js',
  'data-witcher-en.js':        '/data/witcher-en.js',
  'data-re.js':                '/data/residentevil-fr.js',
  'data-re-en.js':             '/data/residentevil-en.js',
  'data-bladerunner.js':       '/data/bladerunner-fr.js',
  'data-bladerunner-en.js':    '/data/bladerunner-en.js',
  'data-monsterverse.js':      '/data/monsterverse-fr.js',
  'data-monsterverse-en.js':   '/data/monsterverse-en.js',
  'data-borderlands.js':       '/data/borderlands-fr.js',
  'data-borderlands-en.js':    '/data/borderlands-en.js',
  'data-zelda.js':             '/data/zelda-fr.js',
  'data-zelda-en.js':          '/data/zelda-en.js',
  'data-godofwar.js':          '/data/godofwar-fr.js',
  'data-godofwar-en.js':       '/data/godofwar-en.js',
  'data-avp.js':               '/data/alienpredator-fr.js',
  'data-avp-en.js':            '/data/alienpredator-en.js',
  'data-pokemon.js':           '/data/pokemon-fr.js',
  'data-pokemon-en.js':        '/data/pokemon-en.js',
  'data-dossier-sw.js':    '/data/dossier-star-wars-fr.js',
  'data-dossier-sw-en.js': '/data/dossier-star-wars-en.js',
  'data-news.js':          '/data/news-fr.js',
  'data-news-en.js':       '/data/news-en.js',
  'e-app.js':              '/app.js',
  // L'espagnol : ses données une à une, et son moteur, tiré de e-app.js par moteur-es.mjs.
  'data-es.js':            '/data/starwars-es.js',
  'data-mcu-es.js': '/data/marvel-es.js',
  'data-dc-es.js': '/data/dc-es.js',
  'data-avatar-es.js': '/data/avatar-es.js',
  'data-startrek-es.js': '/data/startrek-es.js',
  'data-twd-es.js': '/data/walkingdead-es.js',
  'data-dragonage-es.js': '/data/dragonage-es.js',
  'data-assassinscreed-es.js': '/data/assassinscreed-es.js',
  'data-dcanimation-es.js': '/data/dcanimation-es.js',
  'data-jurassic-es.js': '/data/jurassicworld-es.js',
  'data-witcher-es.js': '/data/witcher-es.js',
  'data-re-es.js': '/data/residentevil-es.js',
  'data-bladerunner-es.js': '/data/bladerunner-es.js',
  'data-monsterverse-es.js': '/data/monsterverse-es.js',
  'data-borderlands-es.js': '/data/borderlands-es.js',
  'data-zelda-es.js': '/data/zelda-es.js',
  'data-godofwar-es.js': '/data/godofwar-es.js',
  'data-avp-es.js': '/data/alienpredator-es.js',
  'data-pokemon-es.js': '/data/pokemon-es.js',
  'data-news-es.js': '/data/news-es.js',
  'data-dossier-sw-es.js': '/data/dossier-star-wars-es.js',
  'e-app-es.js':           '/app-es.js',
  // Le portugais, posé le 15 novembre 2026 : ses données et son moteur (moteur-pt.mjs).
  'data-pt.js':            '/data/starwars-pt.js',
  'data-mcu-pt.js': '/data/marvel-pt.js',
  'data-dc-pt.js': '/data/dc-pt.js',
  'data-avatar-pt.js': '/data/avatar-pt.js',
  'data-startrek-pt.js': '/data/startrek-pt.js',
  'data-twd-pt.js': '/data/walkingdead-pt.js',
  'data-dragonage-pt.js': '/data/dragonage-pt.js',
  'data-assassinscreed-pt.js': '/data/assassinscreed-pt.js',
  'data-dcanimation-pt.js': '/data/dcanimation-pt.js',
  'data-jurassic-pt.js': '/data/jurassicworld-pt.js',
  'data-witcher-pt.js': '/data/witcher-pt.js',
  'data-re-pt.js': '/data/residentevil-pt.js',
  'data-bladerunner-pt.js': '/data/bladerunner-pt.js',
  'data-monsterverse-pt.js': '/data/monsterverse-pt.js',
  'data-borderlands-pt.js': '/data/borderlands-pt.js',
  'data-zelda-pt.js': '/data/zelda-pt.js',
  'data-godofwar-pt.js': '/data/godofwar-pt.js',
  'data-avp-pt.js': '/data/alienpredator-pt.js',
  'data-pokemon-pt.js': '/data/pokemon-pt.js',
  'data-news-pt.js': '/data/news-pt.js',
  'data-dossier-sw-pt.js': '/data/dossier-star-wars-pt.js',
  'e-app-pt.js':           '/app-pt.js',
  // Chargé entre les données et le script de page, sur les huit univers :
  // il pose les entrées du visiteur dans `D.eras` avant que la page les lise.
  'e-perso.js':            '/perso.js',
};

/* ── Table des liens : nom de maquette → URL réelle ─────────────────────── */

const LIENS = {};
const LANGUES = ['fr', 'en', 'es', 'pt'];
for (const r of ROUTES) for (const l of LANGUES) if (r[l]) LIENS[r[l].proto] = r[l].url;

/* L'URL de chaque page par clé de route, dans les deux langues, et l'image de
   chaque univers reprise de son référencement. `jsonld.mjs` en tire les fils
   d'Ariane et les deux listes qui renvoient d'une page à l'autre. */
const URLS = { fr: {}, en: {}, es: {}, pt: {} };
for (const r of ROUTES) { URLS.fr[r.cle] = r.fr.url; URLS.en[r.cle] = r.en.url; URLS.es[r.cle] = (r.es || r.en).url; URLS.pt[r.cle] = (r.pt || r.en).url; }

// Une page par œuvre : calculées ici parce que le pré-rendu y fait des liens.
const OEUVRES = oeuvres({ racine: RACINE, site: SITE, urls: URLS,
  lignes: Object.fromEntries(LANGUES.map(l => [l, Object.fromEntries(Object.keys(CARTE_LIGNES).map(k =>
    [k, Object.fromEntries(LIGNES.filter(L => L.cle === k).map(L => [L.ligne, { url: CARTE_LIGNES[k][l][L.ligne], nom: nomDe(L.nom, l) }]))]))])) });

const IMAGES = Object.fromEntries(LANGUES.map(langue => [langue,
  Object.fromEntries(Object.entries(SEO).map(([k, v]) => [k, (v[langue] || v.en) && (v[langue] || v.en).image]))]));

/* ── Le bloc PWA, identique sur toutes les pages en ligne ───────────────── */

const PWA = [
  '<link rel="icon" type="image/png" href="/images/icon-192.png"/>',
  '<link rel="manifest" href="/manifest.json"/>',
  '<meta name="theme-color" content="#131215"/>',
  '<link rel="apple-touch-icon" href="/images/icon-192.png"/>',
  '<meta name="apple-mobile-web-app-capable" content="yes"/>',
  '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"/>',
  '<meta name="apple-mobile-web-app-title" content="Chronologeek"/>',
  /* Installée sur l'écran d'accueil d'un iPhone, l'application se dessine sous
     la barre d'état (`black-translucent` + `viewport-fit=cover`) : l'en-tête,
     collé tout en haut, posait le drapeau et le menu à côté de la Dynamic
     Island, où l'écran ne transmet pas les touches — signalé par un visiteur le
     24 novembre 2026, qui ne pouvait plus changer de langue. L'en-tête prend
     donc la hauteur de la zone de sécurité ; elle vaut 0 dans Safari et partout
     ailleurs. La barre des filtres et le tiroir suivent seuls : ils se calent
     sur `--hh`, la hauteur mesurée de l'en-tête. */
  '<style>header{padding-top:env(safe-area-inset-top,0px);padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px)}</style>',
].join('\n');

// Le pré-rendu ne doit jamais se voir, et il doit rester lisible sans JS.
//
// La mesure d'origine — premier rendu à 3 452 ms, script à 1 233 — était prise
// à cache froid : à cache chaud le rendu passe avant le script, et le texte nu
// paraissait une fraction de seconde, aligné à gauche et sans mise en page,
// avant que `$('#timeline').innerHTML` ne l'écrase. C'est ce que Niko a vu.
//
// La classe `js` est posée par un script d'une ligne, **dans le `<head>` et
// avant tout rendu** : le pré-rendu est donc caché dès que le JS est là, et
// visible quand il ne l'est pas. Un `display:none` inconditionnel aurait rendu
// la page vide sans JS, et le contenu affiché reste le même dans les deux cas —
// ce n'est pas du cloaking, c'est le même texte, mieux rendu.
//
// **`visibility:hidden`, pas `display:none`** — corrigé le 27 septembre 2026.
// Replié à zéro, le pré-rendu laissait au premier affichage une page sans
// timeline : le pied de page tombait à mi-écran, puis la timeline du JS
// l'éjectait vers le bas. Mesuré au navigateur, 0,29 de décalage cumulé pour
// ce seul mouvement, sur toutes les pages à timeline — le seuil de Google est
// 0,1. Invisible mais à sa hauteur, il tient le pied de page sous la ligne de
// flottaison jusqu'à ce que le rendu le remplace.
// Le flux du journal, dans les deux langues. Le `<link rel="alternate">` qui le
// désigne est posé sur les vingt-huit pages : c'est ce qu'un navigateur et un
// lecteur de flux vont chercher, et personne ne devine une URL de flux.
const FLUX = { 'fr/feed.xml': 'fr', 'feed.xml': 'en', 'es/feed.xml': 'es', 'pt/feed.xml': 'pt' };
const LIEN_FLUX = langue =>
  `<link rel="alternate" type="application/atom+xml" href="/${langue === 'en' ? '' : langue + '/'}feed.xml" ` +
  `title="${{ fr: 'Chronologeek — Nouveautés', en: 'Chronologeek — What’s new', es: 'Chronologeek — Novedades', pt: 'Chronologeek — Novidades' }[langue]}"/>`;

// Les polices de repli, posées le 27 septembre 2026.
//
// Big Shoulders arrive après le premier affichage — 567 ms contre 524, mesuré
// en local avec le préchargement. `font-display:block` cache le texte pendant
// l'attente, mais **la page est mise en page avec la police de secours**, et
// l'arrivée de la vraie la remet en page : 0,06 à 0,13 de décalage cumulé sur
// chaque page, Chivo ajoutant le sien cent millisecondes plus tard.
//
// La réponse est la technique de `next/font` : une famille de repli sur Arial,
// rétrécie par `size-adjust` à la largeur moyenne de la vraie, et dont les
// métriques verticales sont forcées sur les siennes. Le texte, invisible,
// occupe alors déjà la place qu'il aura.
//
// - **Big Shoulders est étroite** : 69,6 % de la largeur d'Arial gras au 900,
//   65 % au 800, 60,4 % au 700, 54,2 % d'Arial au regular — mesuré au canvas
//   sur les titres, la navigation et les pastilles du site. D'où une face par
//   tranche de graisse.
// - **Les métriques verticales viennent des fichiers** (fontTools) : 0,984 et
//   0,213 d'em pour Big Shoulders, 0,94 et 0,25 pour Chivo, sans interligne.
//   Elles se divisent par `size-adjust`, qui les réduit aussi.
// - **Les noms s'ajoutent à la publication, pas dans les protos** : 898
//   déclarations écrivent `font-family:'Big Shoulders Display';` sans rien
//   derrière, sur trente fichiers source. `repli()` les complète toutes, et
//   laisse les `@font-face` tranquilles.
// - Sans Arial (Android, Linux), `local()` échoue et le navigateur retombe sur
//   `sans-serif`, comme avant : rien n'est pire qu'aujourd'hui.
const REPLI_FACE = (famille, poids, local, sa, asc, desc) =>
  `@font-face{font-family:'${famille}';font-weight:${poids};src:${local};` +
  `size-adjust:${sa}%;ascent-override:${(asc / sa * 1e4).toFixed(1)}%;` +
  `descent-override:${(desc / sa * 1e4).toFixed(1)}%;line-gap-override:0%}`;
// `sa` est un pourcentage : 0,984 / 69,6 % = 141,4 %, soit `asc / sa × 10⁴`.
// La première version divisait par 69,6 au lieu de 0,696 et posait des
// métriques de 1,4 % — des lignes d'un pixel, vues au canvas le jour même.
const ARIAL = "local('Arial'),local('ArialMT'),local('Liberation Sans')";
const ARIAL_GRAS = "local('Arial Bold'),local('Arial-BoldMT'),local('Liberation Sans Bold')";
const FONTES_REPLI = '<style>' + [
  REPLI_FACE('BSD repli', '100 599', ARIAL,      54.2, .984, .213),
  REPLI_FACE('BSD repli', '600 749', ARIAL_GRAS, 60.4, .984, .213),
  REPLI_FACE('BSD repli', '750 849', ARIAL_GRAS, 65.0, .984, .213),
  REPLI_FACE('BSD repli', '850 900', ARIAL_GRAS, 69.6, .984, .213),
  REPLI_FACE('Chivo repli', '100 549', ARIAL,      105.0, .94, .25),
  REPLI_FACE('Chivo repli', '550 900', ARIAL_GRAS, 99.4,  .94, .25),
].join('') + '</style>';

// Ajoute la famille de repli derrière chaque déclaration, guillemet échappé
// compris (le CSS écrit dans les chaînes de `e-app.js`). Les `@font-face` ne
// sont pas touchés : ils nomment la famille, ils ne l'emploient pas.
function repli(texte) {
  let n = 0;
  const out = texte.replace(/(@font-face\{)?(font-family:\s*)(\\?')(Big Shoulders Display|Chivo)\3/g,
    (tout, face, decl, q, nom) => {
      if (face) return tout;
      n++;
      return `${decl}${q}${nom}${q},${q}${nom === 'Chivo' ? 'Chivo' : 'BSD'} repli${q}`;
    })
    // la forme courte, `font:900 26px 'Big Shoulders Display',sans-serif` : la
    // page Doomsday n'écrit que celle-là, et son titre passait de trois lignes
    // à une à l'arrivée de la police (0,19 de décalage, 22 décembre 2026)
    .replace(/(font:[^;}'"]*)'(Big Shoulders Display|Chivo)'(?!,'(?:BSD|Chivo) repli')/g, (_, decl, nom) => {
      n++;
      return `${decl}'${nom}','${nom === 'Chivo' ? 'Chivo' : 'BSD'} repli'`;
    });
  return { out, n };
}

// Les places réservées, posées le 27 septembre 2026 — voir « LES PLACES
// RÉSERVÉES » en tête de `e-app.js`, qui les libère.
//
// Deux blocs arrivent après le premier affichage et poussaient tout ce qui
// était dessous : l'encart « prochaine sortie » (il attend `radar.json`) et le
// champ de recherche de l'accueil. Le script du `<head>` réserve leur hauteur
// avant le premier rendu : celle que `CG_RES` a mesurée à la visite précédente
// sur cette page et cette largeur, sinon la valeur par défaut d'ici.
//
// **Le défaut de l'encart se décide à la publication**, d'après `radar.json` :
// réserver 84 px sur une page qui n'aura rien à annoncer laisserait un trou
// puis le refermerait — le décalage même qu'on retire. Le tri reprend celui de
// `RADAR` dans `e-app.js`, écran d'un côté et écrit de l'autre pour Star Wars.
// Une page que le radar suit mais sans sortie datée ne réserve rien, et la
// visite suivante corrige d'elle-même si une date est tombée entre-temps.
//
// Les hauteurs sont mesurées au navigateur : 84,2 px au-dessus de 560 px de
// large, 141,15 px en dessous (un titre sur deux lignes en fait 162 — la
// visite suivante l'apprend). Le champ de recherche : 76,08 et 65,35. Huit
// secondes au plus : passé ce délai la place se rend, radar ou pas.
const RES_RADAR = {
  sw: ['starwars', 'ecran'], 'dossier-sw': ['starwars', 'ecrit'], mcu: ['marvel'],
  dc: ['dc'], avatar: ['avatar'], startrek: ['startrek'], twd: ['twd'],
  assassinscreed: ['assassinscreed'], witcher: ['witcher'], residentevil: ['residentevil'],
  bladerunner: ['bladerunner'], monsterverse: ['monsterverse'], godofwar: ['godofwar'],
};
const RES_NX = { d: 84.2, m: 141.15 };
const RES_SR = { d: 76.08, m: 65.35 };
const RES_AG = { d: 83.75, m: 210.65 };
const RES_FX = { d: 30.85, m: 30.85 };

// La place du bouton « Calculer mon itinéraire », que `e-app.js` pose dans `.ln-go`
// après le premier rendu : +0,015 de décalage sur téléphone sans elle. Star Trek
// l'a aussi depuis ses niveaux (13 novembre 2026).
const RES_ITI = "<style>.ln-go:not(:has(.iti-b))::after{content:'';display:block;height:26px}</style>";

// La place du plan de ligne (`#ln-map`) et de celui de l'accueil (`#metro`), que
// les scripts de page dessinent en fin de corps : sur une connexion lente la page
// se peint avant, plan vide, et le dessin poussait le billet « Commencer » de 50 à
// 110 px sous le doigt (0,07 à 0,17 de décalage, mesuré le 22 décembre 2026).
// Leur hauteur dépend du nombre d'étages d'étiquettes, donc des textes : elle se
// mesure au navigateur, par `mesurer-plans.mjs`, dans `plans.json`. `:empty`
// lâche la réserve dès que le plan est là ; `.js`, parce que sans script il ne
// vient jamais. `verifier.mjs` sort en erreur si une hauteur a vieilli.
let PLANS = {};
try { PLANS = JSON.parse(lire('_proto/plans.json')); } catch (_) {}
const PALIERS = ['', '(min-width:385px)', '(min-width:721px)', '(min-width:881px)', '(min-width:1041px)', '(min-width:1181px)'];
function reservePlan(url) {
  const h = PLANS[url];
  if (!h) return '';
  const sel = '.js #ln-map:empty,.js #metro:not(:has(svg))';
  return '\n<style>' + h.map((v, i) => i && v === h[i - 1] ? '' :
    PALIERS[i] ? `@media${PALIERS[i]}{${sel}{min-height:${v}px}}` : `${sel}{min-height:${v}px}`).join('') + '</style>';
}

function reservations(cle, langue) {
  const R = {};
  if (cle === 'accueil') R.sr = RES_SR;
  if (cle === 'a-venir') R.ag = RES_AG;
  if (cle === 'nouveautes') R.fx = RES_FX;
  if (RES_RADAR[cle]) {
    let radar = [];
    try { radar = JSON.parse(lire('radar.json')); } catch (_) {}
    const [u, tri] = RES_RADAR[cle];
    const auj = new Date().toISOString().slice(0, 10);
    const vient = radar.some(e => {
      if (e.universe !== u) return false;
      const ecrit = e.kindKey === 'comic' || e.kindKey === 'novel';
      if (tri === 'ecran' && ecrit) return false;
      if (tri === 'ecrit' && !ecrit) return false;
      const iso = (langue === 'fr' && e.date_sort_fr) || e.date_sort || '';
      return iso >= auj;
    });
    R.nx = vient ? RES_NX : { d: 0, m: 0 };
  }
  if (!Object.keys(R).length) return '';
  // **La largeur se choisit en CSS, jamais dans le script.** Celui-ci est posé
  // juste après le charset, donc avant `<meta name="viewport">` : à cet instant
  // un téléphone se croit encore large de 980 px, et `matchMedia` y répondait
  // « ordinateur ». Le script pose les deux hauteurs, la media query choisit.
  return '<script>(function(R){try{var d=document.documentElement,' +
    "c=JSON.parse(localStorage.getItem('cg-res')||'{}')[location.pathname]||{},k,m,h,n;" +
    "for(k in R){n=0;for(m in R[k]){h=c[k]&&c[k][m]!=null?c[k][m]:R[k][m];" +
    "d.style.setProperty('--res-'+k+'-'+m,h+'px');if(h>0)n=1}" +
    "if(n)d.classList.add('res-'+k)}" +
    "setTimeout(function(){for(k in R)d.classList.remove('res-'+k)},8000)}catch(e){}})(" +
    JSON.stringify(R) + ')</script>\n' +
    // L'encart se réserve par un pseudo-élément en tête de `<main>`, pas par
    // une marge sur l'accroche : celle-ci est le premier enfant de `<main>`,
    // qui n'a ni padding ni bordure, et sa marge s'en échappait par fusion —
    // c'est `<main>` entier qui bougeait à la libération.
    '<style>:root{--res-nx:var(--res-nx-d);--res-sr:var(--res-sr-d);--res-ag:var(--res-ag-d);--res-fx:var(--res-fx-d)}' +
    '@media(max-width:560px){:root{--res-nx:var(--res-nx-m);--res-sr:var(--res-sr-m);--res-ag:var(--res-ag-m);--res-fx:var(--res-fx-m)}}' +
    '.res-nx main::before{content:"";display:block;height:var(--res-nx)}' +
    '.res-sr #uni{margin-top:var(--res-sr)}' +
    '.res-ag .attract .wrap::after{content:"";display:block;height:var(--res-ag)}' +
    '.res-fx .attract .wrap::after{content:"";display:block;height:var(--res-fx)}' +
    // Le calendrier d'« À venir » est écrit quand `radar.json` revient, le
    // journal des Nouveautés depuis ses données : vides au premier rendu, ils
    // laissaient le pied de page à mi-écran, puis l'en chassaient — 0,62 et
    // 0,63 de décalage, mesurés le 27 septembre 2026. Un écran de haut suffit
    // à tenir le pied de page sous la ligne de flottaison.
    (cle === 'a-venir' ? '.js #cal:empty{min-height:100vh}' : '') +
    (cle === 'nouveautes' ? '.js #log:empty{min-height:100vh}' : '') +
    '</style>';
}

// Les réglages du visiteur passent en premier : leur CSS doit être là avant
// le premier rendu (voir reglages.mjs).
const PRERENDU_CSS =
  TETE_REGLAGES + '\n' +
  '<script>document.documentElement.className+=" js"</script>\n' +
  '<style>.js .pr{visibility:hidden}</style>\n' + FONTES_REPLI;

// L'écran d'arrivée, sur les deux accueils seulement.
//
// Il est **posé dans le `<head>` et dessiné par deux pseudo-éléments de
// `<html>`**, pas par un `<div>` : à cet endroit `document.body` n'existe pas
// encore, et c'est justement le seul endroit qui garantisse qu'il paraisse
// avant le premier rendu. Écrit dans `e-app.js`, chargé en fin de corps, il
// serait arrivé après la page — on aurait vu l'accueil, puis un voile.
//
// **Il ne retarde rien.** C'est une superposition : la page se construit
// dessous pendant qu'il est là, et `e-app.js` le retire dès qu'elle est prête.
// Le fond est écrit en dur (`#131215`, la couleur du manifeste) parce que
// `var(--ink)` vit dans la feuille de la page, qui n'est pas encore lue.
//
// **Une fois par session, et pas une de plus** : revenir à l'accueil depuis
// une timeline ne le rejoue pas. `?boot` le force, comme `?app=` force la
// barre d'installation — sans quoi il ne se voit qu'une fois par onglet et
// devient impossible à juger.
//
// **Il dure 620 ms et n'attend rien.** Première version : il se levait quand
// la page était prête, et c'était l'erreur — sur un réseau lent le voile
// tenait jusqu'au document prêt, et **le plus grand affichage passait de
// 0,8 s à 5,8 s**, mesuré en Slow 4G, cache vide. Un écran d'arrivée qui
// attend le chargement transforme un effet en attente, et Google chronomètre
// ce que le visiteur voit : le voile. Levé à l'heure dite, il ne coûte plus
// que sa propre durée — le contenu paraît derrière quand il paraîtrait de
// toute façon.
//
// Le lever vit donc **ici, dans le head**, et non dans `e-app.js` : celui-ci
// est en fin de corps, et sur un réseau lent il n'est lu qu'après plusieurs
// secondes — le compte à rebours n'aurait même pas commencé.
//
// **Le compte part à l'arrivée du logo, pas au début de la page.** C'est la
// seule ressource que le voile attend, et il l'attend pour une raison : en
// Slow 4G les 23 Ko du logo arrivent après 300 ms, et le voile s'ouvrait
// puis se fermait sur un aplat noir vide — l'effet exactement à l'envers.
// Il tient donc 400 ms de plus une fois le logo peint, 620 ms au moins
// depuis le début, et **1 500 ms au plus quoi qu'il arrive** : un logo qui
// n'arrive jamais ne doit pas retenir la page. Ce plafond est aussi le
// filet si le fichier a disparu — `onerror` lève le voile comme `onload`.
// Le défilé des dix univers tient dans **un seul fichier**,
// `images/boot-univers.webp` : les dix visuels empilés en bande verticale,
// 560 × 315 chacun, floutés au rendu et encodés à 58 — 89 Ko pour les dix.
// Les originaux pèsent 2,3 Mo à eux tous, et les demander tous les dix sur
// le chemin d'arrivée aurait coûté plus cher que tout ce que ce dépôt a
// économisé. Le flou n'est pas qu'un effet : il divise le poids par trois,
// et l'image passe de toute façon sous un voile à 62 %.
//
// C'est le seul endroit du site où une planche vaut mieux que des fichiers
// séparés — ailleurs, une vignette se demande seule et se met en cache seule.
const BOOT_PLANCHE = '/images/boot-univers.webp';
// L'ordre est celui du site : les trois en clair, puis « Plus d'univers ».
const BOOT_ENCRES = ['#4d9fff', '#e23636', '#f5c842', '#7dd3fc', '#b48cf2',
                     '#a8bf4f', '#e07b39', '#d4a02c', '#2dd4bf', '#45c46b',
                     '#b0bec5', '#dc0000', '#ff5f1f', '#d946ef', '#ffe600', '#43b02a', '#ff9a1f', '#a8f20c', '#ffcb05'];

const BOOT =
  /* **Pas de `<link rel="preload">`**, et c'est voulu : il est inconditionnel,
     et les 85 Ko de la planche seraient descendus à chaque visite de
     l'accueil — y compris les neuf sur dix où le voile ne se joue pas. Les
     deux `new Image()` ci-dessous font le même travail au même endroit du
     `<head>`, et seulement quand il se joue. Le CSS ne charge rien non plus
     de son côté : un fond n'est demandé que si un élément le porte. */
  '<script>try{if((!sessionStorage.getItem("cg-boot")&&!(window.CG_OPT&&CG_OPT.o.arrivee))||/[?&]boot\\b/.test(location.search)){' +
  'var r=document.documentElement,f=0;r.className+=" boot";sessionStorage.setItem("cg-boot","1");' +
  'var s=function(d){if(f)return;f=1;setTimeout(function(){r.classList.add("boot-out");' +
  'setTimeout(function(){r.classList.remove("boot","boot-out");' +
  'var q=document.getElementById("cgb");if(q)q.remove();var w=document.getElementById("cgv");if(w)w.remove();var t=document.getElementById("cgt");if(t)t.remove()},360)},d)};' +
  /* Deux conditions, et c'est la plus tardive qui décide.
     · **Les deux images**, sans quoi le défilé courrait sur un fond vide
       et se terminerait avant que la planche arrive. `boot-img` le lance.
     · **Le document prêt**, sans quoi le voile se lève sur une page qui
       n'est pas encore construite. Ça ne se voyait pas au navigateur, où
       le document est prêt bien avant trois secondes, mais **dans
       l'application installée** : Niko y voyait passer un fond noir avec
       le pied de page et la barre de progression — une page vide, dont
       les deux seuls éléments déjà en place remontent en haut de l'écran.
     Le plafond de 5,2 s reste au-dessus des deux : une page qui ne se
     construit pas ne doit pas retenir le voile pour autant. */
  'var n=0,dom=document.readyState!=="loading"?1:0,ti=0;' +
  'var e=function(){if(n<2||!dom)return;s(Math.max(0,ti+2950-performance.now()))};' +
  'var g=function(){if(++n<2)return;r.classList.add("boot-img");' +
  'ti=performance.now();e()};' +
  'if(!dom)document.addEventListener("DOMContentLoaded",function(){dom=1;e()});' +
  'var i=new Image();i.onload=i.onerror=g;i.src="/images/logo-chronologeek.webp";' +
  `var j=new Image();j.onload=j.onerror=g;j.src="${BOOT_PLANCHE}";` +
  'setTimeout(function(){s(0)},5200)' +
  '}}catch(e){}</script>\n' +
  '<style>' +
  /* Les propriétés sont écrites une par une, jamais dans le raccourci
     `background` : un `min()` ou un `max()` posé dans sa partie `taille`
     invalide la déclaration entière, et le voile sortait alors sans logo —
     un aplat noir, sans une ligne dans la console. */
  /* Le fond d'encre, posé dès le `<head>` : il couvre la page avant même que
     le corps existe, donc avant les dix couches d'images, qui en demandent
     un. */
  'html.boot::before{content:"";position:fixed;inset:0;z-index:998;' +
  'background:#131215;opacity:1;transition:opacity .34s ease}' +
  /* Les dix univers en **fondu enchaîné**, une couche par univers, toutes
     empilées : chacune paraît en fondu par-dessus la précédente et y reste.
     Un défilement continu avait été essayé et écarté — il glisse là où un
     fondu pose. `max(100vw,177.8vh)` donne à chaque vignette de quoi couvrir
     l'écran quelle que soit sa forme — c'est le `cover` qu'une planche ne
     peut pas demander toute seule —, et le décalage d'une vignette à l'autre
     vaut exactement sa hauteur, `max(56.25vw,100vh)`. Le voile sombre est le
     `::after` du conteneur, donc au-dessus des dix. */
  '#cgv{position:fixed;inset:0;z-index:999;opacity:1;transition:opacity .34s ease}' +
  '#cgv b{position:absolute;inset:0;opacity:0;' +
  `background-image:url(${BOOT_PLANCHE});background-repeat:no-repeat;` +
  'background-size:max(100vw,177.8vh) auto}' +
  '#cgv::after{content:"";position:absolute;inset:0;background:rgba(8,8,15,.56)}' +
  'html.boot-img #cgv b{animation:cgfondu .5s ease forwards}' +
  '@keyframes cgfondu{to{opacity:1}}' +
  /* le logo, seul dans sa couche, au-dessus du défilé */
  'html.boot::after{content:"";position:fixed;inset:0;z-index:1000;' +
  'background-image:url(/images/logo-chronologeek.webp);' +
  'background-position:center center;background-size:min(340px,68vw) auto;' +
  'background-repeat:no-repeat;opacity:1;transition:opacity .34s ease}' +
  /* **La ligne du multivers**, refaite le 28 septembre 2026 au dessin du
     plan de métro de l'accueil. Douze arrêts, un par univers, vides —
     c'est la règle du plan, un arrêt vide est un arrêt qu'on n'a pas
     encore passé —, et le train qui les parcourt : chacun prend son encre
     au moment où il l'atteint, et la ligne se colore derrière lui.
     Rien n'est mesuré — rien n'est mesurable à cet instant — : la ligne
     dit ce qu'est le site, douze univers qu'on traverse dans l'ordre.
     `translateX(-50%)` et non une marge négative, la largeur venant d'un
     `min()`. Le train part avec la planche (`boot-img`), comme le fondu
     des vignettes : parti au parse, il arrivait au terminus sur un réseau
     lent avant que l'écran ait rien montré. */
  '#cgb{position:fixed;z-index:1001;left:50%;top:calc(50% + 50px);' +
  'transform:translateX(-50%);width:min(560px,80vw);height:22px;' +
  'opacity:1;transition:opacity .34s ease}' +
  /* la voie, puis la ligne vive qui la recouvre derrière le train */
  '#cgb::before,#cgb s{content:"";position:absolute;left:0;right:0;top:9px;height:4px;border-radius:2px}' +
  '#cgb::before{background:rgba(255,253,247,.16)}' +
  '#cgb s{transform:scaleX(0);transform-origin:left center}' +
  'html.boot-img #cgb s{animation:cgvoie var(--t) linear forwards}' +
  '@keyframes cgvoie{to{transform:none}}' +
  /* les arrêts : un rond vide, qui prend l'encre de son univers au
     passage du train */
  '#cgb i{position:absolute;top:4px;width:14px;height:14px;margin-left:-7px;' +
  'border-radius:50%;background:#131215;border:2.5px solid rgba(255,253,247,.55);box-sizing:border-box}' +
  'html.boot-img #cgb i{animation:cgarret .36s ease forwards}' +
  '@keyframes cgarret{55%{transform:scale(1.5)}' +
  'to{background:var(--c);border-color:#fffdf7}}' +
  /* le train : trois fenêtres sur la caisse dorée, le nez à droite. Son
     porteur fait toute la largeur de la ligne, si bien que `100%` de sa
     translation l'amène pile au terminus. */
  '#cgb u{position:absolute;left:0;right:0;top:0;height:0}' +
  'html.boot-img #cgb u{animation:cgtrain var(--t) linear forwards}' +
  '@keyframes cgtrain{to{transform:translateX(100%)}}' +
  '#cgb u::before{content:"";position:absolute;left:-16px;top:3px;width:32px;height:16px;' +
  'box-sizing:border-box;border:2px solid #0d0b12;border-radius:6px 11px 11px 6px;' +
  'background:linear-gradient(90deg,transparent 5px,#0d0b12 5px 9px,transparent 9px 12px,' +
  '#0d0b12 12px 16px,transparent 16px 19px,#0d0b12 19px 23px,transparent 23px) 0 3px/100% 5px no-repeat,#f0c97c}' +
  /* la phrase, sous la ligne, en panneau de quai : « prochain départ »,
     puis la phrase tirée au sort. Elle change à chaque arrivée, et c'est
     le seul texte de l'écran. Elle paraît un demi-temps après le reste —
     d'un coup avec le logo, elle aurait fait bloc avec lui. */
  '#cgt{position:fixed;z-index:1001;left:50%;top:calc(50% + 92px);' +
  'transform:translateX(-50%);width:max-content;max-width:min(84vw,460px);' +
  'text-align:center;font-family:\'Big Shoulders Display\',sans-serif;' +
  'font-weight:800;font-size:15px;line-height:1.25;letter-spacing:.12em;' +
  'text-transform:uppercase;color:rgba(255,253,247,.82);' +
  'opacity:0;animation:cgtxt .55s ease .3s forwards;transition:opacity .34s ease}' +
  '#cgt span{display:block;font-size:11px;letter-spacing:.3em;color:#f0c97c;margin-bottom:5px}' +
  '@keyframes cgtxt{to{opacity:1}}' +
  'html.boot.boot-out::before,html.boot.boot-out::after,' +
  'html.boot.boot-out #cgb,html.boot.boot-out #cgv{opacity:0;pointer-events:none}' +
  /* **`animation:none` en plus de l'opacité**, et ce n'est pas une
     précaution : une animation `forwards` fige sa dernière image et bat la
     règle qui suit. Sans ça la phrase restait à l'écran pendant que tout le
     reste s'effaçait. Les cases n'ont pas ce défaut — c'est leur parent qui
     s'efface, pas elles. */
  'html.boot.boot-out #cgt{animation:none;opacity:0;pointer-events:none}' +
  /* qui a demandé moins d'animation reçoit le premier univers et le logo,
     sans fondus et sans remplissage — la durée, elle, ne bouge pas : il n'y
     a plus rien qui remue */
  '@media(prefers-reduced-motion:reduce){' +
  'html.boot-img #cgv b{animation:none}#cgv b:first-child{opacity:1}' +
  'html.boot-img #cgb i,#cgb i{animation:none;background:var(--c);border-color:#fffdf7}' +
  'html.boot-img #cgb s,#cgb s{animation:none;transform:none}' +
  'html.boot-img #cgb u,#cgb u{animation:none;transform:translateX(100%)}' +
  '#cgt{animation:none;opacity:1}' +
  'html.boot::before,html.boot::after,#cgb,#cgv,#cgt{transition:none}}' +
  '</style>';

// Les vingt phrases de l'écran d'arrivée, une tirée au hasard à chaque
// arrivée. Les trois premières sont de Niko, mot pour mot — sa graphie
// comprise ; les dix-sept autres suivent son ton. Le français n'est pas la
// traduction de l'anglais ligne à ligne, c'est la même idée dans sa langue.
//
// **Seules les vingt de la page sont injectées** : `publier.mjs` connaît la
// langue de chaque route, il n'y a donc aucune raison d'envoyer les quarante.
const BOOT_PHRASES = {
  // L'espagnol, posé le 14 novembre 2026 : les trois de Niko, puis le même ton.
  es: [
    'Restaurando el multiverso',
    'Borrando las anomalías cronológicas',
    'Reiniciando el bucle temporal',
    'Alineando las cronologías',
    'Recalibrando el Animus',
    'Ordenando diecinueve universos',
    'Desenredando los flashbacks',
    'Consultando los archivos',
    'Despertando la Fuerza',
    'Cargando el núcleo de curvatura',
    'Verificando el canon',
    'Contando escenas poscréditos',
    'Volviendo al episodio uno',
    'Clasificando los retcons',
    'Cruzando fechas de estreno',
    'Desfragmentando la continuidad',
    'Puliendo los escudos antispoiler',
    'Invocando el orden de visionado',
    'Calentando el proyector',
    'Desempolvando los cómics',
  ],
  // Le portugais, posé le 15 novembre 2026 : les mêmes vingt, dans le même ton.
  pt: [
    'Restaurando o multiverso',
    'Apagando as anomalias cronológicas',
    'Reiniciando o loop temporal',
    'Alinhando as cronologias',
    'Recalibrando o Animus',
    'Organizando dezenove universos',
    'Desembaraçando os flashbacks',
    'Consultando os arquivos',
    'Despertando a Força',
    'Carregando o núcleo de dobra',
    'Verificando o cânone',
    'Contando as cenas pós-créditos',
    'Voltando ao episódio um',
    'Arquivando os retcons',
    'Cruzando as datas de lançamento',
    'Desfragmentando a continuidade',
    'Polindo os escudos antispoiler',
    'Invocando a ordem para assistir',
    'Aquecendo o projetor',
    'Tirando o pó dos quadrinhos',
  ],
  en: [
    'Restoring the multiverse',
    'Erasing the chronological anomalies',
    'Resetting the time loop',
    'Aligning the timelines',
    'Recalibrating the Animus',
    'Sorting nineteen universes',
    'Untangling the flashbacks',
    'Consulting the archives',
    'Waking up the Force',
    'Charging the warp core',
    'Checking canon status',
    'Counting the post-credit scenes',
    'Rewinding to episode one',
    'Filing the retcons',
    'Cross-checking the release dates',
    'Defragmenting the continuity',
    'Polishing the spoiler shields',
    'Summoning the watch order',
    'Warming up the projector',
    'Dusting off the comics',
  ],
  fr: [
    'Restauration du multivers',
    'Effacement des anomalies chronologiques',
    'Réinitialisation de la boucle temporelle',
    'Alignement des chronologies',
    'Recalibrage de l’Animus',
    'Tri de dix-neuf univers',
    'Démêlage des flashbacks',
    'Consultation des archives',
    'Réveil de la Force',
    'Chargement du cœur de distorsion',
    'Vérification du canon',
    'Comptage des scènes post-générique',
    'Retour à l’épisode un',
    'Classement des retcons',
    'Recoupement des dates de sortie',
    'Défragmentation de la continuité',
    'Astiquage des boucliers anti-spoil',
    'Invocation de l’ordre de visionnage',
    'Préchauffage du projecteur',
    'Dépoussiérage des comics',
  ],
};

// Les dix couches d'images et les dix cases demandent des éléments, donc un
// `document.body` : ce bloc-ci est posé juste après l'ouverture du corps, là
// où le voile du `<head>` ne peut pas aller.
//
// **0,2 s d'intervalle**, pour les couches comme pour les cases : neuf fois,
// plus le demi-temps du dernier fondu, font 2,1 s — et c'est exactement ce que
// le voile tient une fois les images arrivées. Les trois valeurs se règlent
// ensemble ; changer l'une seule fait finir l'écran avant ou après lui-même.
// Le dixième univers a fait passer le pas de 0,28 à 0,25 s : la dernière
// couche part ainsi à 2,25 s, là où la neuvième partait à 2,24 — la durée
// totale réglée par Niko ne bouge pas. Un onzième demandera 0,225.
// Treize univers depuis Blade Runner, le 12 octobre 2026 : 12 × 0,188 = 2,256 s.
// Quatorze depuis le Monsterverse, le 7 novembre 2026 : 13 × 0,174 = 2,262 s.
// Quinze depuis Borderlands, le 16 novembre 2026 : 14 × 0,162 = 2,268 s.
// Seize depuis Zelda, le 24 novembre 2026 : 15 × 0,151 = 2,265 s.
// Dix-sept depuis God of War, le 6 décembre 2026 : 16 × 0,1415 = 2,264 s.
// Dix-huit depuis Alien / Predator, le 13 décembre 2026 : 17 × 0,1332 = 2,264 s.
// Dix-neuf depuis Pokémon, le 21 décembre 2026 : 18 × 0,1258 = 2,264 s.
const BOOT_PAS = 0.1258;
// L'intitulé du panneau de quai, au-dessus de la phrase.
const BOOT_DEPART = { fr: 'Prochain départ', en: 'Now departing', es: 'Próxima salida', pt: 'Próxima partida' };
const BOOT_CORPS = langue =>
  '<script>(function(){var r=document.documentElement;' +
  'if(!r.classList.contains("boot"))return;' +
  `var C=${JSON.stringify(BOOT_ENCRES)},P=${BOOT_PAS};` +
  /* le pas vertical d'une vignette à l'autre, écrit en CSS pour que la
     couche se cale toute seule quelle que soit la forme de l'écran */
  'var H="max(56.25vw,100vh)",v=document.createElement("div");v.id="cgv";' +
  'for(var k=0;k<C.length;k++){var b=document.createElement("b");' +
  'b.style.backgroundPosition="center calc((100vh - "+H+")/2 - "+H+"*"+k+")";' +
  'b.style.animationDelay=(k*P)+"s";v.appendChild(b)}' +
  'document.body.appendChild(v);' +
  /* la ligne : la voie vive aux douze encres, un arrêt par univers posé
     à sa part de la longueur, et le train. `--t` est le temps du départ
     au terminus : le train atteint l'arrêt k à k × P, l'instant où
     celui-ci s'allume. */
  'var d=document.createElement("div"),n=C.length;d.id="cgb";' +
  'd.style.setProperty("--t",((n-1)*P)+"s");' +
  'var l=document.createElement("s");l.style.background="linear-gradient(90deg,"+C.join(",")+")";d.appendChild(l);' +
  'for(var i=0;i<n;i++){var s=document.createElement("i");' +
  's.style.cssText="--c:"+C[i]+";left:"+(i/(n-1)*100)+"%;animation-delay:"+(i*P)+"s";d.appendChild(s)}' +
  'd.appendChild(document.createElement("u"));' +
  'document.body.appendChild(d);' +
  /* La phrase est posée en `textContent` : elle porte des apostrophes
     typographiques, et une concaténation de HTML les aurait laissées
     passer sans échappement. */
  `var T=${JSON.stringify(BOOT_PHRASES[langue] || BOOT_PHRASES.en)};` +
  'var p=document.createElement("p");p.id="cgt";' +
  `p.appendChild(document.createElement("span")).textContent=${JSON.stringify(BOOT_DEPART[langue] || BOOT_DEPART.en)};` +
  'p.appendChild(document.createTextNode(T[Math.random()*T.length|0]));' +
  'document.body.appendChild(p)})()</script>';

const PIED = [
  '<script src="/pwa.js"></script>',
  '<script data-goatcounter="https://arcanerval.goatcounter.com/count"',
  '        async src="//gc.zgo.at/count.js"></script>',
].join('\n');

/* ── Le sélecteur de langue ─────────────────────────────────────────────
   Un drapeau par langue ; `n` suffixe les identifiants des `clipPath`, le
   même drapeau paraissant deux fois (le bouton et la liste). */
/* Les drapeaux, refaits le 14 novembre 2026 à la demande de Niko : les
   dessins à la main (ronds pour étoiles, médaillon pour l'aigle) faisaient
   parodie. L'Espagne-Mexique et les États-Unis-Royaume-Uni sont des WebP
   ×4 (`images/drapeaux/`), rendus depuis les SVG de flag-icons (licence MIT,
   `images/drapeaux/*.svg`), coupés en diagonale, l'aigle et les armoiries
   gardés dans leur triangle. Ils restent dans une enveloppe `<svg>` : le CSS
   des pages vise `.lang-btn svg` et `.lp-i svg`. Le français, trois bandes,
   reste dessiné, aux couleurs officielles. */
const DRAPEAUX = {
    es: '<svg viewBox="0 0 60 40" aria-hidden="true"><image href="/images/drapeaux/es.webp" width="60" height="40"/></svg>',
    en: '<svg viewBox="0 0 60 40" aria-hidden="true"><image href="/images/drapeaux/en.webp" width="60" height="40"/></svg>',
    pt: '<svg viewBox="0 0 60 40" aria-hidden="true"><image href="/images/drapeaux/pt.webp" width="60" height="40"/></svg>',
    fr: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#000091"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#E1000F"/></svg>',
  };

const drapeau = (l, n) => DRAPEAUX[l].replace(/id="lx(\w+)"/g, `id="lx$1${n}"`).replace(/url\(#lx(\w+)\)/g, `url(#lx$1${n})`);
const NOMS_LANGUES = { fr: 'Français', en: 'English', es: 'Español', pt: 'Português' };
const TITRE_SELECTEUR = { fr: 'Langue', en: 'Language', es: 'Idioma', pt: 'Idioma' };
function selecteurLangue(route, langue) {
  const items = ['fr', 'en', 'es', 'pt'].filter(l => route[l]).map(l => l === langue
    ? `<span class="lp-i" aria-current="true">${drapeau(l, 'b')}<b>${NOMS_LANGUES[l]}</b></span>`
    : `<a class="lp-i" href="${route[l].url}" hreflang="${l}" lang="${l}">${drapeau(l, 'b')}<b>${NOMS_LANGUES[l]}</b></a>`);
  return `<details class="lang-pick"><summary class="icon-btn lang-btn" aria-label="${TITRE_SELECTEUR[langue]}" title="${TITRE_SELECTEUR[langue]}">` +
    `${drapeau(langue, 'a')}</summary><div class="lp-pop">${items.join('')}</div></details>`;
}
// Aplat, coins à 3 px, comme le reste du site. Le petit script ferme la liste
// au clic à côté et sur Échap, ce que `<details>` ne fait pas seul.
// Les compteurs du haut, sur téléphone : quatre ou cinq cases égales, et un mot trop
// long pour la sienne (« AUJOURD’HUI », « Quadrinhos ») se posait sur la voisine
const SELECTEUR_CSS = TACTILE + CONTRASTES + '<style>.ln-board .s[hidden]{display:none}@media(max-width:720px){div.ln-board .s{min-width:min-content;padding-inline:5px}}@media(max-width:400px){div.ln-board .s{padding-inline:3px}div.ln-board span{letter-spacing:0}}@media(max-width:340px){div.ln-board span{font-size:7.7px}}.lang-pick{position:relative}.lang-pick>summary{list-style:none;cursor:pointer}' +
  '.lang-pick>summary::-webkit-details-marker{display:none}' +
  '.lang-pick .lp-pop{position:absolute;right:0;top:calc(100% + 8px);z-index:80;min-width:170px;background:#1c1b20;' +
  'border:2px solid #3b3a41;border-radius:3px;padding:6px;display:grid;gap:2px}' +
  '.lp-i{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:2px;color:#f4efe6;text-decoration:none;' +
  "font:700 15px/1 'Chivo',sans-serif}.lp-i svg{width:30px;height:auto;flex:none;box-shadow:0 0 0 2px rgba(13,11,18,.6)}" +
  'a.lp-i:hover,a.lp-i:focus-visible{background:#26252b}.lp-i[aria-current]{color:#f0c97c}</style>' +
  '<script>addEventListener("click",function(e){document.querySelectorAll("details.lang-pick[open]").forEach(function(d){' +
  'if(!d.contains(e.target))d.removeAttribute("open")})});addEventListener("keydown",function(e){if(e.key==="Escape")' +
  'document.querySelectorAll("details.lang-pick[open]").forEach(function(d){d.removeAttribute("open")})})</script>';

// Les partages sociaux ne disaient pas leur langue : les hreflang etaient poses
// depuis toujours, og:locale non. Facebook et LinkedIn en tirent la langue de
// l'apercu et le lien vers l'autre version ; sans lui, ils devinent.
const LOCALES = { fr: 'fr_FR', en: 'en_US', es: 'es_ES', pt: 'pt_BR' };

// Toutes les versions d'une route se désignent l'une l'autre ; `hreflang="es"`
// sans pays, l'espagnol du site étant neutre (Espagne et Amérique latine).
function blocSeo(seo, route, moi, langue) {
  const e = s => s.replace(/&(?!(amp|lt|gt|quot|#\d+|#x[0-9a-f]+);)/gi, '&amp;');
  const autres = LANGUES.filter(l => l !== langue && route[l]);
  return [
    `<title>${seo.title}</title>`,
    `<meta name="description" content="${e(seo.desc)}"/>`,
    '<meta property="og:type" content="website"/>',
    '<meta property="og:site_name" content="Chronologeek"/>',
    `<meta property="og:title" content="${e(seo.ogTitle || seo.title)}"/>`,
    `<meta property="og:description" content="${e(seo.desc)}"/>`,
    `<meta property="og:image" content="${seo.image}"/>`,
    `<meta property="og:url" content="${SITE}${moi}"/>`,
    `<meta property="og:locale" content="${LOCALES[langue]}"/>`,
    ...autres.map(l => `<meta property="og:locale:alternate" content="${LOCALES[l]}"/>`),
    '<meta name="twitter:card" content="summary_large_image"/>',
    ...["en", "fr", "es", "pt"].filter(l => route[l]).map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${route[l].url}"/>`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}${route.en.url}"/>`,
    `<link rel="canonical" href="${SITE}${moi}"/>`,
  ].join('\n');
}

/* ── Recablage des liens ────────────────────────────────────────────────── */

// Les liens de maquette ne vivent pas qu'en attribut : data-news.js pose
// `href:"e-marvel.html#mcu-smbnd"` sur chaque carte du journal, et ce lien-la
// n'est ecrit dans le DOM qu'au chargement. Ne recabler que le HTML laissait
// donc seize liens morts qu'aucune lecture de page ne montre. On traite toute
// chaine entre guillemets, ancre comprise.
//
// Le guillemet peut etre echappe, et il faut le prevoir : les intros portent
// depuis le 5 septembre 2026 des liens d'une page a l'autre, ecrits dans le
// HTML du champ `notes`. Cote francais ce HTML vit dans un gabarit et le
// guillemet est nu ; cote anglais il sort d'une serialisation JSON et s'ecrit
// \". Le motif ne voyait alors rien, et les trois liens anglais restaient sur
// « en-dcanimation.html » — un lien mort qu'aucune lecture de page ne montre,
// exactement le defaut que ce recablage existe pour empecher. L'echappement
// est donc capture, et la fermeture doit porter le meme.
const LIEN_RE = /(\\?)(["'])((?:e|en|es|pt)-[a-z0-9-]+\.html)(#[^"'\\]*)?\1\2/g;
const ASSET_RE = /(\\?)(["'])((?:data[a-z0-9-]*|e-app(?:-es|-pt)?|e-perso)\.js)\1\2/g;

function recabler(texte, ou, problemes) {
  let out = texte.replace(LIEN_RE, (tout, ech, q, nom, ancre) =>
    LIENS[nom] ? `${ech}${q}${LIENS[nom]}${ancre || ''}${ech}${q}` : tout);
  out = out.replace(ASSET_RE, (tout, ech, q, nom) =>
    ASSETS[nom] ? `${ech}${q}${ASSETS[nom]}${ech}${q}` : tout);

  for (const re of [LIEN_RE, ASSET_RE]) {
    re.lastIndex = 0;
    const restes = [...out.matchAll(re)].map(m => m[3]);
    if (restes.length) problemes.push(`${ou} : non recable — ${[...new Set(restes)].join(', ')}`);
  }
  return out;
}

/* ── L'échafaudage de maquette ──────────────────────────────────────────── */

// Les protos de l'accueil et de la liste des Dossiers portent un bouton
// « proto : simuler une progression » : il remplit le HUD de valeurs inventées
// pour qu'on puisse voir la page autrement qu'à zéro. Il n'avait rien à faire
// en production, et il y est passé quatre fois — publier.mjs recopiait le proto
// tel quel.
//
// Il ne fait pas un bloc mais quatre zones disjointes : la règle CSS, le bouton
// du pied de page, la variable `fake` avec sa dérivation au milieu du vrai
// calcul, et le gestionnaire de clic. Les deux dernières sont solidaires :
// retirer le bouton sans son gestionnaire ferait lever `addEventListener of
// null`, `paint()` ne tournerait jamais, et le HUD resterait à zéro sans une
// ligne dans la console.
//
// D'où des marqueurs posés dans le proto plutôt que des motifs devinés ici —
// même geste que les `i18n-off` / `i18n-on` de traduire-pages.mjs, qui ne
// touche ni au CSS ni aux commentaires : les marqueurs traversent donc la
// génération de l'anglais sans qu'on ait à les reposer.
const ECHAFAUDAGE = [
  /[ \t]*<!--\s*echafaudage-debut\s*-->[\s\S]*?<!--\s*echafaudage-fin\s*-->[ \t]*\r?\n?/g,
  /[ \t]*\/\*[^*]*echafaudage-debut[\s\S]*?echafaudage-fin\s*\*\/[ \t]*\r?\n?/g,
];

// Ce qui doit avoir disparu. Le marqueur resté en place compte autant que le
// bouton : il dit qu'une paire s'est décrochée, et un retrait qui échoue en
// silence est exactement ce qu'on cherche à empêcher.
const TRACES = [
  [/class="demo"/, 'bouton de maquette'],
  [/\bid="demo"/, 'bouton de maquette'],
  [/getElementById\((['"])demo\1\)/, 'gestionnaire du bouton de maquette'],
  [/(^|[\s,}])\.demo\s*[{:,]/m, 'règle CSS .demo'],
  [/\bvar fake\b/, 'variable d\'échafaudage `fake`'],
  [/echafaudage-(debut|fin)/, 'marqueur d\'échafaudage non apparié'],
];

/* ── Transformation d'un proto ──────────────────────────────────────────── */

const problemes = [];
// Les dix-neuf univers du menu, lus dans l'accueil de chaque langue, et les mentions
// légales du pied d'avant, que la page Confidentialité porte depuis le dessin « Cinéma ».
const UNIVERS = Object.fromEntries(LANGUES.map(l => [l, universDe(lire(`_proto/${ROUTES.find(r => r.cle === 'accueil')[l].proto}`), LIENS)]));
const MENTIONS = {};
const bilan = [];
// Les chiffres de l'accueil et des Dossiers, comptés une fois dans les
// données. Voir `decomptes.mjs` : chaque ajout de média en faisait autant de
// retouches à la main.
const DECOMPTES = decomptes(RACINE);

function publier(route, langue) {
  const c = route[langue];
  const cleSeo = route.seo || route.cle;
  const seo = SEO[cleSeo] && SEO[cleSeo][langue];
  if (!seo) { problemes.push(`${c.sortie} : rien dans _proto/seo.json pour « ${cleSeo} »`); return; }
  for (const champ of ['title', 'ogTitle', 'desc', 'image']) {
    if (!seo[champ]) problemes.push(`${c.sortie} : ${champ} manquant dans _proto/seo.json`);
  }

  let h = lire(`_proto/${c.proto}`);
  const avant = h;

  // 0. les décomptes écrits dans la page, recalculés depuis les données
  let recalcules = 0;
  const dc = appliquer(h, route.cle, langue, DECOMPTES, c.proto, route.ligne);
  if (dc) { h = dc.html; recalcules = dc.changes.length; problemes.push(...dc.manquants); }

  // 1. le proto ne doit plus s'interdire aux moteurs
  h = h.replace(/[ \t]*<meta name="robots"[^>]*noindex[^>]*>\r?\n?/gi, '');
  if (/noindex/.test(h)) problemes.push(`${c.sortie} : noindex encore présent`);

  // 2. l'échafaudage de maquette ne va pas en production
  let retires = 0;
  for (const re of ECHAFAUDAGE) {
    h = h.replace(re, () => { retires++; return ''; });
  }
  for (const [re, quoi] of TRACES) {
    if (re.test(h)) problemes.push(`${c.sortie} : échafaudage encore présent — ${quoi}`);
  }

  // 3. PWA et icônes, juste après le charset
  // Le proto est en CRLF : chercher « /> » suivi de « \n » ne trouve rien,
  // le \r s'intercale. Même piège que le noindex ci-dessus.
  const avantPwa = h;
  h = h.replace(/(<meta charset="[^"]*"\s*\/?>)/i,
                `$1\n${PWA}\n${LIEN_FLUX(langue)}\n${PRERENDU_CSS}` +
                (reservations(route.cle, langue) ? `\n${reservations(route.cle, langue)}` : '') +
                (SOURCES[route.cle] ? `
${RES_ITI}` : '') +
                reservePlan(c.url) +
                (route.cle === 'accueil' ? `\n${BOOT}` : ''));
  // La roue dentée des réglages, juste avant le drapeau de langue (voir reglages.mjs).
  {
    const avantRoue = h;
    h = h.replace(/<a class="icon-btn lang-btn"/, m => boutonReglages(langue) + '\n      ' + m);
    if (h === avantRoue) problemes.push(`${c.sortie} : drapeau de langue introuvable pour la roue des réglages`);
    const avantTiroir = h;
    h = h.replace(/(<nav class="drawer"[\s\S]*?<a [^>]*class="news"[^>]*>[^<]*<\/a>)/, m => m + '\n      ' + tiroirReglages(langue));
    if (h === avantTiroir) problemes.push(`${c.sortie} : tiroir introuvable pour les réglages`);
  }
  // 3 ter. le sélecteur de langue (14 novembre 2026, demandé par Niko). Le
  // drapeau de la page — celui de sa langue — ouvre au clic la liste des
  // versions qui existent pour cette route. Un `<details>` natif, comme « Plus
  // d'univers » : le clavier le pilote seul. Le drapeau espagnol est coupé en
  // diagonale comme l'anglais : Espagne en haut à gauche, Mexique en bas à
  // droite, l'aigle réduit à un médaillon (sans lui on lit l'Italie).
  {
    const avantLp = h;
    h = h.replace(/<a class="icon-btn lang-btn"[\s\S]*?<\/a>/, () => selecteurLangue(route, langue));
    if (h === avantLp) problemes.push(`${c.sortie} : drapeau de langue introuvable pour le sélecteur`);
    h = h.replace(/<\/head>/i, () => SELECTEUR_CSS + '\n</head>');
  }
  if (route.cle === 'accueil') {
    const avantCorps = h;
    h = h.replace(/(<body[^>]*>)/i, `$1\n${BOOT_CORPS(langue)}`);
    if (h === avantCorps) problemes.push(`${c.sortie} : <body> introuvable pour l'écran d'arrivée`);
  }
  if (h === avantPwa) problemes.push(`${c.sortie} : bloc PWA non injecté`);
  // Les lignes du réseau (voir LIGNES) : l'adresse de chacune sur toutes les
  // pages de l'univers, et la ligne imposée sur la sienne. `data-ligne` est
  // posé sur `<body>` dès le HTML, pour que l'accroche montre la phrase de la
  // ligne même sans JS.
  if (CARTE_LIGNES[route.cle]) {
    const avantL = h;
    const js = `window.CG_LIGNES=${JSON.stringify(CARTE_LIGNES[route.cle][langue])};` +
      (route.ligne ? `window.CG_LIGNE=${JSON.stringify(route.ligne)};` +
        `window.CG_CHEMIN=${JSON.stringify(CARTE_LIGNES[route.cle][langue].all)};` : '');
    h = h.replace(/<\/head>/i, () => `<script>${js}</script>
</head>`);
    if (route.ligne) h = h.replace(/<body>/, `<body data-ligne="${route.ligne}">`);
    if (h === avantL || (route.ligne && !h.includes(`<body data-ligne="${route.ligne}">`)))
      problemes.push(`${c.sortie} : ligne ${route.ligne || ''} non posée`);
  }
  for (const attendu of ['/manifest.json', 'apple-touch-icon', 'theme-color']) {
    if (!h.includes(attendu)) problemes.push(`${c.sortie} : ${attendu} absent`);
  }

  // 4. titre et référencement à la place du titre de maquette
  const bloc = blocSeo(seo, route, c.url, langue);
  const avantTitre = h;
  h = h.replace(/<title>[\s\S]*?<\/title>/, () => bloc);
  if (h === avantTitre) problemes.push(`${c.sortie} : <title> introuvable`);
  for (const attendu of [`content="${LOCALES[langue]}"`, 'og:locale:alternate', `hreflang="${langue}"`]) {
    if (!h.includes(attendu)) problemes.push(`${c.sortie} : ${attendu} absent`);
  }

  // 5. les données structurées, en tête de page, juste avant </head>
  let ld = '';
  try {
    ld = jsonLd({ racine: RACINE, site: SITE, cle: route.cle, langue,
                  moi: c.url, urls: URLS[langue], imagesUnivers: IMAGES[langue],
                  ligne: route.ligne, nomLigne: nomDe(route.nomLigne, langue) });
  } catch (e) {
    problemes.push(`${c.sortie} : JSON-LD — ${e.message}`);
  }
  if (ld) {
    const avantLd = h;
    h = h.replace(/<\/head>/i, `${ld}\n</head>`);
    if (h === avantLd) problemes.push(`${c.sortie} : </head> introuvable, JSON-LD non posé`);
  } else if (!problemes.some(p => p.startsWith(`${c.sortie} : JSON-LD`))) {
    problemes.push(`${c.sortie} : aucune donnée structurée`);
  }

  // 5 bis. l'accroche, **avant** le recâblage : elle porte des liens écrits
  //    `e-*.html` dans les données. Voir `accroche()` dans prerendu.mjs.
  try {
    const acc = accroche({ racine: RACINE, cle: route.cle, langue, ligne: route.ligne, nomLigne: nomDe(route.nomLigne, langue) });
    if (acc) {
      const avantAcc = h;
      h = h.replace(/<div class="wrap">(<div class="intro" id="intro">)(<\/div>)/,
                    (t, a, b) => '<div class="wrap nx-hote">' + a + acc + b);
      if (h === avantAcc) problemes.push(`${c.sortie} : <div id="intro"></div> introuvable, accroche non posée`);
    }
  } catch (e) {
    problemes.push(`${c.sortie} : accroche — ${e.message}`);
  }

  // 6. les liens de maquette deviennent les URL du site, les données et le
  //    moteur prennent leur nom de production
  h = recabler(h, c.sortie, problemes);

  // 6 bis. les polices de repli derrière chaque déclaration — voir FONTES_REPLI
  const rp = repli(h);
  h = rp.out;
  if (!rp.n) problemes.push(`${c.sortie} : aucune police de repli posée`);

  // 7. le texte des entrées dans le HTML servi
  //
  // Il se pose **après** le recâblage : le pré-rendu est du texte sans balise
  // ni lien, il n'a rien à y gagner, et le laisser passer dessus reviendrait à
  // exposer son contenu à des substitutions faites pour du HTML de page.
  //
  // Les dix pages qui ont une timeline posent `<div id="timeline"></div>` vide
  // et l'écrasent par `innerHTML` depuis un script inline de fin de corps, donc
  // avant le premier rendu. Une page sans timeline rend '' et n'est pas touchée.
  let entrees = 0;
  try {
    const pr = prerendu({ racine: RACINE, cle: route.cle, langue, oeuvres: OEUVRES.tables,
                          ligne: route.ligne, lignes: route.ligne ? null : (CARTE_LIGNES[route.cle] || {})[langue],
                          nomsLignes: Object.fromEntries(LIGNES.filter(L => L.cle === route.cle).map(L => [L.ligne, nomDe(L.nom, langue)])) });
    if (pr) {
      const avantPr = h;
      h = h.replace(/(<div id="timeline")(\s*)(><\/div>)/, `$1$2>${pr}</div>`);
      if (h === avantPr) {
        problemes.push(`${c.sortie} : <div id="timeline"></div> introuvable, pré-rendu non posé`);
      } else {
        entrees = comptePrerendu(pr);
      }
    }
  } catch (e) {
    problemes.push(`${c.sortie} : pré-rendu — ${e.message}`);
  }

  // La place de l'encart est réservée en tête de `<main>` : elle ne vaut que
  // si l'accroche en est bien le premier enfant, là où l'encart s'insère.
  if (/"nx":\{"d":[1-9]/.test(h) && !/<main[^>]*>\s*<div class="wrap nx-hote">/.test(h))
    problemes.push(`${c.sortie} : l'accroche n'est plus en tête de <main>, la place de l'encart tomberait à côté`);

  // 7 bis. la politique de confidentialité, dans le pied de page seulement (pas
  // au menu du haut : personne ne la cherche là, choix de Niko)
  {
    const lien = langue === 'fr' ? '<li><a href="/fr/confidentialite">Confidentialité</a></li>'
               : langue === 'es' ? '<li><a href="/es/privacidad">Privacidad</a></li>'
               : langue === 'pt' ? '<li><a href="/pt/privacidade">Privacidade</a></li>'
                                 : '<li><a href="/privacy">Privacy</a></li>';
    const avantLien = h;
    h = h.replace(/(<li><a href="#contact" data-contact>[^<]*<\/a><\/li>)/, `$1\n      ${lien}`);
    if (h === avantLien) problemes.push(`${c.sortie} : lien « Confidentialité » non posé (pas de « Contact » au pied de page)`);
  }

  // 7 ter. JustWatch et RAWG demandent d'être cités : c'est au pied de page, à
  // côté de TMDB et d'Open Library, et non plus sous chaque ligne « Où regarder »
  // (demandé par Niko le 12 décembre 2026 : « c'est moche »).
  {
    const [flux, jeux] = { fr: ['Plateformes de streaming : ', 'Jeux : '], en: ['Streaming platforms: ', 'Games: '],
      es: ['Plataformas de streaming: ', 'Juegos: '], pt: ['Plataformas de streaming: ', 'Jogos: '] }[langue];
    const avantSrc = h;
    h = h.replace(/(<a href="https:\/\/openlibrary\.org\/" rel="noopener">Open Library<\/a>\.)/,
      `$1 ${flux}<a href="https://www.justwatch.com/" rel="noopener">JustWatch</a>. ${jeux}<a href="https://rawg.io/" rel="noopener">RAWG</a>.`);
    if (h === avantSrc) problemes.push(`${c.sortie} : JustWatch et RAWG non cités au pied de page`);
  }

  // 8. service worker et mesure d'audience
  h = h.replace(/(\r?\n)<\/body>/, `$1${PIED}$1</body>`);
  if (!h.includes('/pwa.js')) problemes.push(`${c.sortie} : pied de page non injecté`);

  // 8 bis. « 0 Série », « 1 Jeux » : la bande du haut s'accorde
  {
    const b = accorderBande(h, langue);
    h = b.html;
    for (const mot of b.inconnus) problemes.push(`${c.sortie} : « 1 ${mot} », singulier inconnu (SINGULIER de decomptes.mjs)`);
  }

  // 9. les images à la taille où elles s'affichent
  h = alleger(h);

  // 10. le dessin « Cinéma » : bandeau, menu, pied et haut de page (cinema.mjs)
  MENTIONS[langue] = MENTIONS[langue] || (h.match(/<div class="legal">([\s\S]*?)<br\/>/) || [])[1];
  h = habiller(h, { genre: route.cle, langue, moi: c.url, univ: URLS[langue][route.cle], ou: c.sortie, problemes,
    U: { liste: UNIVERS[langue], accueil: URLS[langue].accueil, dossiers: URLS[langue].dossiers, avenir: URLS[langue]['a-venir'], nouveautes: URLS[langue].nouveautes } });

  if (h === avant) problemes.push(`${c.sortie} : aucune transformation appliquée`);

  bilan.push({ sortie: c.sortie, titre: seo.title, octets: h.length, retires, recalcules, ld: ld.length, entrees });
  if (!CHECK) ecrire(c.sortie, h);
}

/* ── Le câblage des univers, avant d'écrire quoi que ce soit ────────────
   Un univers se pose à dix-neuf endroits et aucun oubli ne lève d'erreur :
   la barre de reprise de l'accueil a annoncé « undefined » deux jours, et
   « Mes ajouts » ne s'ouvrait pas sur la page Witcher. `cablage.mjs` lit
   `ROUTES` comme source de vérité et vérifie chaque table ; il sort en
   erreur, et la publication s'arrête avec lui. */
{
  const ctrl = spawnSync(process.execPath, [join(ICI, 'cablage.mjs'), '--court'],
    { encoding: 'utf8' });
  if (ctrl.status !== 0) {
    console.log(ctrl.stdout || '');
    console.log("  rien n'a été écrit : un univers n'est pas câblé partout.");
    process.exit(1);
  }
}

for (const r of [...ROUTES, ...ROUTES_LIGNES]) for (const l of LANGUES) if (r[l]) publier(r, l);

/* ── Les données et le moteur, copiés sous leur nom de production ───────── */

const GLOBAL_DE = {};
const CLE_DE = {};
for (const [k, s] of Object.entries(SOURCES)) for (const l of ['fr', 'en', 'es', 'pt']) if (s[l]) { GLOBAL_DE[s[l][0]] = s[l][1]; CLE_DE[s[l][0]] = [k, l]; }
const copies = [];
for (const [src, dest] of Object.entries(ASSETS)) {
  const de = `_proto/${src}`;
  if (!existe(de)) { problemes.push(`${de} manquant`); continue; }
  let contenu = recabler(lire(de), dest, problemes);
  // Les résumés de jeux traduits (synopsis-jeux.mjs), posés avant la page.
  if (GLOBAL_DE[src]) contenu += scriptSynopsis(charge(RACINE, src, GLOBAL_DE[src], true)[GLOBAL_DE[src]], langueDe(src), GLOBAL_DE[src]);
  // « En bref » (bref.mjs) : le même bloc que l'accroche pré-rendue, posé dans `notes`.
  if (CLE_DE[src]) contenu += scriptBref(charge(RACINE, src, GLOBAL_DE[src])[GLOBAL_DE[src]], CLE_DE[src][0], CLE_DE[src][1], GLOBAL_DE[src],
    LIGNES.filter(L => L.cle === CLE_DE[src][0]).map(L => ({ ligne: L.ligne, nom: nomDe(L.nom, CLE_DE[src][1]) })));
  // Le CSS écrit par `e-app.js` et `e-perso.js` suit la même règle que les pages.
  if (/\.js$/.test(dest) && !/^\/data\//.test(dest)) contenu = repli(contenu).out;
  copies.push({ dest, octets: contenu.length });
  if (!CHECK) ecrire(dest.slice(1), contenu);
}

// Le dessin « Cinéma » : une feuille et un script pour toutes les pages (cinema.mjs)
for (const [dest, contenu] of [['/cinema.css', feuille(repli)], ['/cinema.js', repli(script()).out]]) {
  copies.push({ dest, octets: contenu.length });
  if (!CHECK) ecrire(dest.slice(1), contenu);
}

/* Où éditer quoi. data/*.js est produit : y écrire une entrée à la main ne
   survivrait pas à la publication suivante. La source est le proto français,
   dont l'anglais est déduit par traduire.mjs. lore_gap.py lit cette table pour
   nommer le bon fichier, plutôt que d'en tenir une copie qui divergerait. */
const MANIFESTE = 'data/sources.json';
const table = Object.fromEntries(
  Object.entries(ASSETS).map(([src, dest]) => [dest.slice(1), `_proto/${src}`])
);
if (!CHECK) writeFileSync(join(RACINE, MANIFESTE), JSON.stringify(table, null, 2) + '\n');

/* ── Le plan du site ────────────────────────────────────────────────────── */

// Ce que chaque page doit à ses sources : son proto, et le fichier de données
// qui porte ses entrées quand elle en a un. C'est de là que sort son `lastmod`.
// Le Dossier n'est pas dans `SOURCES` — il range ses 535 lignes sous `CGD`.
const DONNEES = { 'dossier-sw': { fr: ['data-dossier-sw.js'], en: ['data-dossier-sw-en.js'], es: ['data-dossier-sw-es.js'], pt: ['data-dossier-sw-pt.js'] },
                  news:         { fr: ['data-news.js'],       en: ['data-news-en.js'], es: ['data-news-es.js'], pt: ['data-news-pt.js'] } };

function sourcesDe(cle, langue) {
  const route = ROUTES.find(r => r.cle === cle);
  const f = [`_proto/${route[langue].proto}`];
  const d = SOURCES[cle] ? [SOURCES[cle][langue][0]] : (DONNEES[cle] || {})[langue];
  for (const n of d || []) f.push(`_proto/${n}`);
  return f;
}

/* ── La page d'erreur ───────────────────────────────────────────────────── */

// GitHub Pages sert le `404.html` le plus proche du chemin demandé : une URL
// cassée sous `/fr/` reçoit la française, le reste l'anglaise. Elle n'est pas
// dans `ROUTES` — elle n'a pas de proto, pas de version à apparier, et c'est la
// seule page du site qui doit garder son `noindex`.
const autres = [];

/* ── Le flux du journal ─────────────────────────────────────────────────── */

// Le seul canal du site qui ne dépende de personne : pas d'algorithme entre le
// journal et qui le suit, et rien à administrer. Les liens des cartes passent
// par le **même** recâblage que le HTML — `data-news.js` pose
// `href:"e-marvel.html#mcu-smbnd"`, et deux recâblages qui divergeraient
// donneraient des liens morts dans le flux seulement.
const unLien = h => {
  const m = /^([^#]+)(#.*)?$/.exec(h) || [];
  return (LIENS[m[1]] || '') + (m[2] || '');
};

for (const [sortie, langue] of Object.entries(FLUX)) {
  const f = flux({ racine: RACINE, site: SITE, langue, moi: '/' + sortie,
                   urls: URLS[langue], lien: unLien });
  const n = (f.match(/<entry>/g) || []).length;
  if (!n) problemes.push(`${sortie} : flux vide`);
  if (/href="(?:https:\/\/chronologeek\.app)?"/.test(f)) {
    problemes.push(`${sortie} : lien de carte non recâblé`);
  }
  if (!CHECK) ecrire(sortie, f);
  autres.push({ dest: '/' + sortie, octets: f.length, note: `${n} entrées` });
}

const ERREURS = { 'fr/404.html': 'fr', '404.html': 'en', 'es/404.html': 'es', 'pt/404.html': 'pt' };
for (const [sortie, langue] of Object.entries(ERREURS)) {
  const page = erreur404({ racine: RACINE, langue, urls: URLS[langue] });
  if (!/name="robots" content="noindex/.test(page)) {
    problemes.push(`${sortie} : la page d'erreur doit rester en noindex`);
  }
  if (!CHECK) ecrire(sortie, page);
  autres.push({ dest: '/' + sortie, octets: page.length });
}

// L'index de la recherche de l'accueil, un fichier par langue, à la racine
// comme `radar.json` : les titres et les URL diffèrent d'une langue à l'autre.
try {
  const t = reglages({ racine: RACINE });
  if (!CHECK) writeFileSync(join(RACINE, 'reglages.js'), t);
  autres.push({ dest: '/reglages.js', octets: t.length, note: 'réglages : types et arrêts' });
} catch (e) { problemes.push(`reglages.js : ${e.message}`); }
const INDEX = { 'search-fr.json': 'fr', 'search-en.json': 'en', 'search-es.json': 'es', 'search-pt.json': 'pt' };
for (const [sortie, langue] of Object.entries(INDEX)) {
  let index = '';
  try {
    index = recherche({ racine: RACINE, langue, urls: URLS[langue] });
  } catch (e) {
    problemes.push(`${sortie} : ${e.message}`);
    continue;
  }
  const n = JSON.parse(index).e.length;
  if (!CHECK) writeFileSync(join(RACINE, sortie), index);
  autres.push({ dest: '/' + sortie, octets: index.length, note: `${n} œuvres` });
}

// L'index des films de l'import Letterboxd (`films.mjs`) : titres et années
// TMDB, gardés en cache dans `_proto/films-cache.json`.
try {
  const r = await films({ racine: RACINE });
  if (!CHECK) writeFileSync(join(RACINE, 'films.json'), r.json);
  autres.push({ dest: '/films.json', octets: r.json.length,
    note: `${r.n} films` + (r.nouveaux ? `, ${r.nouveaux} demandés à TMDB` : '') +
          (r.echecs ? `, ${r.echecs} sans réponse — hors de l'import` : '') });
} catch (e) { problemes.push(`films.json : ${e.message}`); }

// L'index des séries de l'import Trakt (`series.mjs`) : les épisodes TMDB de
// chaque bloc de série, gardés en cache dans `_proto/series-cache.json`. Les
// fiches d'œuvres en tirent les résumés d'épisodes de chaque bloc (`EPISODES`).
let EPISODES = {};
try {
  const r = await series({ racine: RACINE });
  EPISODES = r.eps;
  if (!CHECK) writeFileSync(join(RACINE, 'series.json'), r.json);
  autres.push({ dest: '/series.json', octets: r.json.length,
    note: `${r.n} séries, ${r.blocs} blocs` + (r.nouveaux ? `, ${r.nouveaux} saisons demandées à TMDB` : '') +
          (r.echecs ? `, ${r.echecs} sans réponse` : '') });
} catch (e) { problemes.push(`series.json : ${e.message}`); }

// Les timelines à intégrer (`embed.mjs`) : une page autonome par univers et
// par langue, relue chaque fois, pour que les widgets déjà collés suivent.
try {
  const pe = embed({ racine: RACINE, routes: ROUTES, langues: LANGUES });
  if (!CHECK) {
    rmSync(join(RACINE, 'embed'), { recursive: true, force: true });
    for (const p of pe) { mkdirSync(dirname(join(RACINE, p.chemin)), { recursive: true }); writeFileSync(join(RACINE, p.chemin), p.html); }
  }
  if (pe.length < 16 * 4) problemes.push(`embed : ${pe.length} pages seulement`);
  autres.push({ dest: '/embed/', octets: pe.reduce((a, p) => a + p.html.length, 0), note: `${pe.length} widgets` });
} catch (e) { problemes.push(`embed : ${e.message}`); }

// Le récap de l'année (`recap.mjs`) : univers, nature et durée de chaque
// identifiant, seconds parcours compris.
try {
  const r = recap({ racine: RACINE });
  if (!CHECK) writeFileSync(join(RACINE, 'recap.json'), r.json);
  autres.push({ dest: '/recap.json', octets: r.json.length, note: `${r.n} identifiants` });
} catch (e) { problemes.push(`recap.json : ${e.message}`); }

/* Les pages d'œuvres : le dossier est vidé d'abord, sans quoi une œuvre renommée
   laisserait son ancienne page en ligne, sans lien et toujours indexable. */
const AVANT_PLAN = [];
{
  // Le menu, le pied et le CSS sont ceux de la page Star Wars tout juste écrite.
  const ch = {};
  for (const langue of LANGUES) {
    const r = ROUTES.find(x => x.cle === 'sw')[langue];
    ch[langue] = habillage(readFileSync(join(RACINE, r.sortie), 'utf8'), r.url);
  }
  const rendu = OEUVRES.rendre(ch, EPISODES);
  // Le sélecteur de langue des fiches : son CSS n'est pas dans l'habillage
  // (il est posé dans le <head> des pages), et sans lui la liste n'a ni fond
  // ni position — « Português » sortait de l'écran.
  for (const p of rendu.pages) p.html = p.html.replace(/<\/head>/i, () => SELECTEUR_CSS + '\n</head>');
  OEUVRES.pages = rendu.pages;
  OEUVRES.css = rendu.css;
  const connues = new Set(OEUVRES.pages.map(p => '/' + p.sortie.replace(/\.html$/, '')));
  connues.add('/works/fiche.css');
  for (const p of OEUVRES.pages) {
    if (/undefined|\[object Object\]|NaN/.test(p.html)) {
      problemes.push(`${p.url} : valeur vide dans la page`);
    }
    for (const [, h] of p.html.matchAll(/href="(\/(?:fr\/oeuvres|es\/obras|pt\/obras|works)\/[^"#?]+)"/g)) {
      if (!connues.has(h)) problemes.push(`${p.url} : lien mort ${h}`);
    }
  }
  if (!CHECK) {
    rmSync(join(RACINE, 'works'), { recursive: true, force: true });
    rmSync(join(RACINE, 'fr/oeuvres'), { recursive: true, force: true });
    rmSync(join(RACINE, 'es/obras'), { recursive: true, force: true });
    rmSync(join(RACINE, 'pt/obras'), { recursive: true, force: true });
    for (const p of OEUVRES.pages) {
      mkdirSync(dirname(join(RACINE, p.sortie)), { recursive: true });
      writeFileSync(join(RACINE, p.sortie), p.html);
    }
    writeFileSync(join(RACINE, 'works/fiche.css'), OEUVRES.css);
    // le script des fiches (« En bref », filtres) et la ligne de chaque univers
    writeFileSync(join(RACINE, 'works/fiche.js'), readFileSync(join(RACINE, '_proto/e-fiche.js'), 'utf8'));
    for (const f of OEUVRES.fichiers) {
      mkdirSync(dirname(join(RACINE, f.sortie)), { recursive: true });
      writeFileSync(join(RACINE, f.sortie), f.json);
    }
    for (const [route, table] of Object.entries(OEUVRES.tables)) {
      writeFileSync(join(RACINE, 'works', route + '.json'), JSON.stringify(table));
    }
  }
  autres.push({ dest: '/works/, /fr/oeuvres/, /es/obras/ et /pt/obras/', octets: OEUVRES.pages.reduce((a, p) => a + p.html.length, 0),
                note: `${OEUVRES.pages.length} pages d'œuvres` });

  // La politique de confidentialité, au même habillage (`confidentialite.mjs`).
  const urlsCf = { fr: '/fr/confidentialite', en: '/privacy', es: '/es/privacidad', pt: '/pt/privacidade' };
  for (const langue of LANGUES) {
    const r = confidentialite({ langue, ch: ch[langue], site: SITE, urls: urlsCf, mentions: MENTIONS[langue] });
    r.html = repli(r.html.replace(/<\/head>/i, () => SELECTEUR_CSS + '\n</head>')).out;
    if (/undefined|NaN/.test(r.html)) problemes.push(`${r.url} : valeur vide dans la page`);
    if (!CHECK) writeFileSync(join(RACINE, r.sortie), r.html);
    autres.push({ dest: r.url, octets: r.html.length, note: 'confidentialité' });
  }

  /* « Que regarder avant… » (`avant.mjs`), une page par grosse sortie et par langue, et
     son bandeau sur les quatre accueils, posé dans le HTML pour ne rien décaler. */
  for (const s of SORTIES) {
    const plan = { cle: s.univers };
    for (const langue of LANGUES) {
      const r = avant({ racine: RACINE, langue, ch: ch[langue], site: SITE, fiches: OEUVRES.tables[s.route] || {}, s });
      r.html = repli(r.html.replace(/<\/head>/i, () => SELECTEUR_CSS + '\n</head>')).out;
      if (/undefined|NaN/.test(r.html)) problemes.push(`${r.url} : valeur vide dans la page`);
      if (!CHECK) writeFileSync(join(RACINE, r.sortie), r.html);
      autres.push({ dest: r.url, octets: r.html.length, note: `avant ${s.cle}` });
      plan[langue] = r.url;
      const acc = ROUTES.find(x => x.cle === 'accueil')[langue];
      const fa = join(RACINE, acc.sortie);
      let h = readFileSync(fa, 'utf8');
      const ancre = '<section class="lines" id="uni">';
      if (!h.includes(ancre)) { problemes.push(`${acc.url} : ancre du bandeau « ${s.cle} » introuvable`); continue; }
      if (h.includes(`id="av-ban-${s.cle}"`)) continue;
      h = h.replace(ancre, () => banniere(s, langue, r.chiffres) + '\n' + ancre);
      if (!h.includes('.av-ban{')) h = h.replace(/<\/head>/i, () => repli(BANNIERE_CSS).out + '\n</head>');
      if (!CHECK) writeFileSync(fa, h);
    }
    AVANT_PLAN.push(plan);
  }

  /* Les questions fréquentes (`faq-accueil.mjs`), en bas des quatre accueils, avant le
     bloc Dossiers / « Toutes vos timelines » : du HTML servi tel quel et son `FAQPage`. */
  for (const langue of LANGUES) {
    const acc = ROUTES.find(x => x.cle === 'accueil')[langue];
    const fa = join(RACINE, acc.sortie);
    let h = readFileSync(fa, 'utf8');
    if (h.includes('id="faq"')) continue;
    if (!h.includes(FAQ_ANCRE)) { problemes.push(`${acc.url} : ancre de la FAQ introuvable`); continue; }
    const f = faqAccueil(langue);
    h = h.replace(FAQ_ANCRE, () => f.html + FAQ_ANCRE);
    h = h.replace(/<\/head>/i, () => repli(FAQ_CSS).out + '\n' + f.ld + '\n</head>');
    if (!CHECK) writeFileSync(fa, h);
  }
}

const plan = sitemap({ racine: RACINE, site: SITE, routes: [...ROUTES, ...ROUTES_LIGNES], sources: sourcesDe, oeuvres: [...OEUVRES.plan, ...AVANT_PLAN] });
if (!CHECK) writeFileSync(join(RACINE, 'sitemap.xml'), plan);
const urls = (plan.match(/<loc>/g) || []).length;
const pagesAttendues = [...ROUTES, ...ROUTES_LIGNES].reduce((n, r) => n + LANGUES.filter(l => r[l]).length, 0) + (OEUVRES.plan.length + AVANT_PLAN.length) * LANGUES.length;
if (urls !== pagesAttendues) {
  problemes.push(`sitemap.xml : ${urls} URL pour ${pagesAttendues} pages attendues`);
}

/* ── Bilan ──────────────────────────────────────────────────────────────── */

console.log(CHECK ? '— contrôle, rien n’est écrit —\n' : '— publication —\n');
for (const b of bilan) console.log(`  ${b.sortie.padEnd(34)} ${String(b.octets).padStart(7)} o   ` +
  `${String('ld ' + (b.ld < 1024 ? b.ld + ' o' : Math.round(b.ld / 1024) + ' Ko')).padEnd(10)} ` +
  `${String(b.entrees ? b.entrees + ' entrées' : '').padEnd(12)} ` +
  `${b.retires ? `[${b.retires} bloc(s) d'échafaudage retiré(s)] ` : ''}` +
  `${b.recalcules ? `[${b.recalcules} décompte(s) recalculé(s)] ` : ''}${b.titre}`);
console.log('');
// Un pré-rendu qui tombe à zéro sur une page qui en avait est le genre de
// silence que ce dépôt paie cher : il se lit ici, pas dans la page.
console.log(`  Pré-rendu : ${bilan.reduce((s, b) => s + b.entrees, 0)} entrées sur ` +
            `${bilan.filter(b => b.entrees).length} pages.`);
for (const c of copies) console.log(`  ${c.dest.padEnd(34)} ${String(c.octets).padStart(7)} o`);
console.log('');
for (const a of autres) console.log(`  ${a.dest.padEnd(34)} ${String(a.octets).padStart(7)} o` +
  (a.note ? `   ${a.note}` : ''));
console.log(`  ${'/sitemap.xml'.padEnd(34)} ${String(plan.length).padStart(7)} o   ${urls} URL datées`);
console.log(`\n  ${bilan.length} pages, ${copies.length} fichiers de données, ` +
            `2 flux, 2 pages d'erreur, 1 plan de site.`);

if (problemes.length) {
  console.error(`\n  ${problemes.length} PROBLÈME(S) :`);
  for (const p of problemes) console.error(`   · ${p}`);
  process.exit(1);
}
console.log('  Aucun problème.');

/* ── Au navigateur, une fois tout écrit ─────────────────────────────────
   Les contrôles ci-dessus lisent des fichiers ; la moitié des pages est
   écrite par le JS au chargement, et c'est là que ce dépôt casse sans le
   dire. `verifier.mjs` ouvre les trente-quatre pages à deux largeurs. Il
   ne tourne ni en `--check`, rien n'étant écrit, ni dans GitHub Actions,
   qui n'a pas de navigateur. Un échec ici veut dire : ne pas commiter. */
if (!CHECK && !process.env.CI && !process.argv.includes('--sans-navigateur')) {
  console.log('');
  const v = spawnSync(process.execPath, [join(ICI, 'verifier.mjs')], { stdio: 'inherit' });
  if (v.status === 2) console.log('  (vérification au navigateur sautée : Chromium absent)');
  else if (v.status !== 0) {
    console.error('\n  Les pages sont écrites, mais fausses au navigateur : ne pas commiter.');
    process.exit(1);
  }
}

/* ── Les badges VO, à chaque univers neuf ─────────────────────────────────
   Un éditeur français peut sortir une œuvre des années après qu'on lui a
   posé le badge VO, et rien dans le dépôt ne le sait. `verifier-vf.mjs`
   demande à la BnF une édition française pour chaque écrit badgé, sur tout
   le site — mais il coûte quelques minutes de réseau, et ne se lance donc
   que quand une route apparaît dans `ROUTES` : c'est le jour où un univers
   entre, et le bon moment de relire tous les autres. `verifier-vf.json`
   garde les routes déjà vues. Il signale, ne corrige rien et ne bloque
   jamais : une panne de réseau le fait sortir en 3, et les routes ne sont
   alors pas retenues, pour qu'il retente à la publication suivante. */
if (!CHECK && !process.env.CI && !process.argv.includes('--sans-vf')) {
  const etat = join(ICI, 'verifier-vf.json');
  let vues = [];
  try { vues = JSON.parse(readFileSync(etat, 'utf8')).routes || []; } catch {}
  const neuves = ROUTES.map(r => r.cle).filter(c => !vues.includes(c));
  if (neuves.length) {
    console.log(`\n  Route(s) neuve(s) : ${neuves.join(', ')} — contrôle des badges VO à la BnF.`);
    const v = spawnSync(process.execPath, [join(ICI, 'verifier-vf.mjs')], { stdio: 'inherit', timeout: 20 * 60e3 });
    if (v.status === 0) {
      writeFileSync(etat, JSON.stringify({ routes: ROUTES.map(r => r.cle),
        passage: new Date().toISOString().slice(0, 10) }, null, 2) + '\n');
    } else console.log('  (contrôle VF incomplet : il sera relancé à la prochaine publication)');
  }
}
