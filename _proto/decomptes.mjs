#!/usr/bin/env node
/* decomptes.mjs — les chiffres de l'accueil, de la liste des Dossiers et du
   Dossier, recalculés depuis les données.

   Ces pages ne chargent aucun fichier de données : elles annoncent des
   décomptes écrits dans leur HTML — douze `data-total`, « 79 stations,
   1 029 arrêts », le HUD, la table `E` du plan, le `TOTAL` du Dossier. Chaque
   ajout de média en faisait autant de retouches à la main, et un oubli ne se
   voyait qu'au 119 % d'une barre. `publier.mjs` les recalcule donc à la
   publication, dans les deux langues.

   La règle d'un arrêt est celle des pages : toute entrée d'une ère qui n'est
   ni `separator` ni `note` — DC compte 147 sans l'ouverture de l'événement,
   Star Trek 248 sans ses six repères de lecture. Le Dossier compte ses items
   `kind:'it'`, pas les 63 repères écran. Vérifié contre les douze cartes et
   la table `E` le jour de l'écriture : tout tombait juste.

   **Les dates de départ de `E` ne sont pas calculées.** Elles sont choisies :
   2063 pour le 21e siècle de Star Trek, dont la seule entrée est une note ;
   « ~2324 » pour le 24e, et pas la date de la première série. On les garde
   par ère, et seule une ère neuve reçoit la date de sa première entrée.
   Depuis le 22 décembre 2026, **les pages de timeline passent par ici aussi**
   (`timeline()`) : bande du premier écran, « N / N affichées », HUD et billet.
   Le JS les réécrit au chargement, donc rien ne se voyait à l'écran, mais le
   HTML servi — ce que lisent les moteurs, et ce qui s'affiche avant le script
   — disait « 63 arrêts » pour 78, « 0 » pour Pokémon, et quatorze pages sur
   vingt étaient fausses. `verifier.mjs` compare maintenant les deux.

   Le mois « À jour · … » n'est pas touché non plus : c'est la date
   éditoriale, que seul Niko connaît.

     node _proto/decomptes.mjs            ce qui diffère dans les protos
     node _proto/decomptes.mjs --ecrire   le réécrit dans les protos français */

import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { charge, SOURCES, erasDeLigne } from './jsonld.mjs';

const ICI = dirname(fileURLToPath(import.meta.url));

const DOSSIER = { fr: ['data-dossier-sw.js', 'CGD'], en: ['data-dossier-sw-en.js', 'CGD'], es: ['data-dossier-sw-es.js', 'CGD'], pt: ['data-dossier-sw-pt.js', 'CGD'] };

const arret = x => x && x.type !== 'separator' && x.type !== 'note';
const donnees = (racine, [f, g]) => charge(racine, f, g)[g];

/* ── Les chiffres ─────────────────────────────────────────────────────── */

export function decomptes(racine) {
  const univers = {};
  for (const [k, src] of Object.entries(SOURCES)) {
    const fr = donnees(racine, src.fr), en = donnees(racine, src.en), es = donnees(racine, src.es), pt = donnees(racine, src.pt);
    if (!fr?.eras?.length || !en?.eras?.length) throw new Error(`${k} : données sans ères`);
    if (fr.eras.length !== en.eras.length) throw new Error(`${k} : ${fr.eras.length} ères en français, ${en.eras.length} en anglais`);
    const eras = fr.eras.map((e, i) => {
      const a = (e.entries || []).filter(arret);
      return { fr: e.title, en: en.eras[i].title, es: (es.eras[i] || en.eras[i]).title, pt: (pt.eras[i] || en.eras[i]).title, n: a.length, date: (a[0] || {}).date || '' };
    });
    /* Une œuvre comptée une fois : chez Pokémon, les trois timelines sont des
       colonnes côte à côte et une œuvre de deux timelines y paraît deux fois
       (21 décembre 2026). Les autres univers n'ont pas de doublon. */
    const ids = new Set();
    fr.eras.forEach(e => (e.entries || []).filter(arret).forEach(x => ids.add(x.id || x.ref || JSON.stringify(x))));
    const somme = eras.reduce((s, e) => s + e.n, 0);
    univers[k] = { total: ids.size < somme ? ids.size : somme, stations: eras.length, eras };
  }
  const d = donnees(racine, DOSSIER.fr);
  const eras = d.eras.map(e => (e.items || []).filter(x => x.kind === 'it').length);
  /* Par nature, pour la bande du Dossier : « 436 comics » y est resté écrit à la
     main depuis la refonte, et la somme des quatre cases ne tombait plus juste. */
  const natures = {};
  d.eras.forEach(e => (e.items || []).filter(x => x.kind === 'it').forEach(x => { natures[x.k] = (natures[x.k] || 0) + 1; }));
  // la première œuvre et son ère, par langue, pour le billet (titres déjà échappés)
  const premier = Object.fromEntries(Object.keys(DOSSIER).map(l => {
    const e = donnees(racine, DOSSIER[l]).eras[0];
    return [l, [e.title, e.items.find(x => x.kind === 'it').title]];
  }));
  const dossier = { total: eras.reduce((s, n) => s + n, 0), stations: eras.length, eras, natures, premier };
  const total = Object.values(univers).reduce((s, u) => s + u.total, 0);
  const stations = Object.values(univers).reduce((s, u) => s + u.stations, 0);
  return { racine, univers, dossier, total, stations, n: Object.keys(univers).length };
}

/* ── L'application, page par page ─────────────────────────────────────── */

const nombre = (n, langue) => langue === 'en' ? n.toLocaleString('en-US')
  : langue === 'pt' ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const NB = '[0-9][0-9  ,.]*';

/* Chaque remplacement doit trouver sa cible : un motif qui ne trouve plus
   rien est un chiffre qui ne serait plus tenu, sans un mot. */
function remplaceur(html, nom) {
  const r = { html, changes: [], manquants: [] };
  r.sub = (etiquette, re, fn) => {
    let vu = 0;
    r.html = r.html.replace(re, (...m) => {
      vu++;
      const neuf = fn(...m);
      if (neuf !== m[0]) r.changes.push(etiquette);
      return neuf;
    });
    if (!vu) r.manquants.push(`${nom} : ${etiquette} introuvable`);
  };
  return r;
}

function accueil(html, langue, V, nom) {
  const r = remplaceur(html, nom);
  for (const [k, u] of Object.entries(V.univers)) {
    r.sub(`${k} data-total`, new RegExp(`(data-u="${k}" data-total=")\\d+`), (_, a) => a + u.total);
    // la ligne « 0 / 62 · 6 stations » de la même case, et d'elle seule
    r.sub(`${k} carte`, new RegExp(`(data-u="${k}"[\\s\\S]*?<b class="d-n">0</b> / )\\d+( · )\\d+`),
      (_, a, b) => a + u.total + b + u.stations);
    r.sub(`${k} U.total`, new RegExp(`("u":"${k}","total":)\\d+`), (_, a) => a + u.total);
  }
  r.sub('stations et arrêts', new RegExp(`(m-nb"><b>)${NB}(</b>[^<]*<b>)${NB}(</b>)`),
    (_, a, b, c) => a + nombre(V.stations, langue) + b + nombre(V.total, langue) + c);
  r.sub('HUD', /(<em id="k-on">0<\/em> \/ )\d+/, (_, a) => a + V.total);
  r.sub('univers et Dossier', /(<span class="lbl">)\d+( univers(?:es|os)? · )\d+/,
    (_, a, b) => a + V.n + b + V.dossier.total);
  // la carte des Dossiers : écrite à la main, elle annonçait encore 536 à 550
  r.sub('carte Dossiers', /(<span class="k-meta"><b>)\d+(<\/b> (?:œuvres|works|obras) · )/,
    (_, a, b) => a + V.dossier.total + b);

  // La table du plan : noms et comptes depuis les données, dates gardées.
  r.sub('table E', /(var E=)(\{.*?\});(\r?\n)/, (_, a, json, nl) => {
    const E = JSON.parse(json);
    const neuf = {};
    for (const [k, u] of Object.entries(V.univers)) {
      const ancien = E[k] || [];
      neuf[k] = u.eras.map((e, i) => {
        const garde = ancien[i] && (ancien[i][0] === e.fr || ancien[i][1] === e.en) ? ancien[i][3] : e.date;
        // la page espagnole lit la colonne anglaise : l'espagnol va dans les deux
        // (le portugais pareil)
        return langue === 'es' ? [e.es, e.es, e.n, garde] : langue === 'pt' ? [e.pt, e.pt, e.n, garde] : [e.fr, e.en, e.n, garde];
      });
    }
    return a + JSON.stringify(neuf) + ';' + nl;
  });
  return r;
}

function dossiers(html, langue, V, nom) {
  const r = remplaceur(html, nom);
  const D = V.dossier;
  r.sub('data-total', /(data-u="dossier-sw" data-total=")\d+/, (_, a) => a + D.total);
  r.sub('carte', /(data-u="dossier-sw"[\s\S]*?<b class="d-n">0<\/b> \/ )\d+( · )\d+/,
    (_, a, b) => a + D.total + b + D.stations);
  r.sub('bande', /(<div class="s"><b>)\d+(<\/b><span>(?:œuvres|works|obras))/, (_, a, b) => a + D.total + b);
  r.sub('HUD', /(<em id="k-on">0<\/em> \/ )\d+/, (_, a) => a + D.total);
  r.sub('TOTAL', /(var TOTAL=)\d+/, (_, a) => a + D.total);
  // la rame : écrite à la main, elle en était restée à 436 comics pour 451
  r.sub('rame', /(--kc:var\(--k-(comic|manga|roman|jeunesse|audio)\)(?:;flex:|"><b>))\d+/g, (_, a, t) => a + (D.natures[t] || 0));
  // `E` : les noms courts sont écrits pour le plan, on ne touche qu'aux comptes.
  r.sub('table E', /(var E=)(\[[\s\S]*?\]\])(\.map)/, (_, a, corps, b) => {
    let i = 0;
    const neuf = corps.replace(/(\["[^"]*","[^"]*",)\d+/g, (m, t) => t + D.eras[i++]);
    if (i !== D.stations) r.manquants.push(`${nom} : table E à ${i} stations, le Dossier en a ${D.stations}`);
    return a + neuf + b;
  });
  return r;
}

function dossier(html, langue, V, nom) {
  const r = remplaceur(html, nom);
  const n = V.dossier.total;
  r.sub('s-tot', /(id="s-tot">)\d+/, (_, a) => a + n);
  const k = V.dossier.natures;
  r.sub('bande', /(class="ln-board stats">\s*<div class="s"><b>)\d+(<\/b>[\s\S]*?<div class="s"><b>)\d+(<\/b>[\s\S]*?<div class="s"><b>)\d+(<\/b>[\s\S]*?<div class="s"><b>)\d+(<\/b>[\s\S]*?<div class="s"><b>)\d+/,
    (_, a, b, c, d, e) => a + k.roman + b + k.jeunesse + c + k.comic + d + k.manga + e + k.audio);
  r.sub('fcount', /(id="fcount">)\d+ \/ \d+/, (_, a) => `${a}${n} / ${n}`);
  r.sub('k-tot', /(id="k-tot">)\d+/, (_, a) => a + n);
  r.sub('k-left', /(id="k-left">)\d+/, (_, a) => a + n);
  billet(r, html, V.dossier.premier[langue][1], 1, V.dossier.premier[langue][0]);
  return r;
}

/* Le billet « Commencer » : vide dans le HTML, il s'écrivait au chargement et
   poussait la page. `titre` est déjà échappé. */
function billet(r, html, titre, rang, gare) {
  const mot = (html.match(/st\.textContent=cur\?'([^']*)'\+/) || [])[1];
  if (!mot) r.manquants.push('billet : le mot « Station » est introuvable');
  r.sub('billet', /(id="t-nm">)[^<]*(<\/span><span class="t-st" id="t-st">)[^<]*/,
    (_, a, b) => `${a}${titre}${b}${mot}${rang} · ${gare}`);
}

/* Une page de timeline, telle que son script l'écrit pour qui n'a rien coché :
   mêmes règles de comptage, même billet. La ligne d'un réseau (`/arrowverse`)
   compte ses seules entrées. */
const TYPES_DE = {                       // un compteur qui réunit plusieurs types
  dcanimation: { film: ['filmanim'], jeu: ['jeu', 'dlc'] },
  witcher: { jeu: ['jeu', 'dlc'] },
  pokemon: { web: ['web', 'short'] },
  sw: { film: ['film', 'filmanim'] }, mcu: { film: ['film', 'filmanim'] },
};
const PAR_TITRE = { dc: ['film'] };      // *Suicide Squad* est dans deux lignes
const PAR_SERIE = { sw: 1, mcu: 1, dc: 1 }; // une série tient sur plusieurs entrées
const echappe = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function timeline(html, langue, V, nom, cle, ligne) {
  const r = remplaceur(html, nom);
  const w = charge(V.racine, ...SOURCES[cle][langue]);
  const D = w[SOURCES[cle][langue][1]], RT = w.RT || {};
  const eras = ligne ? erasDeLigne(D, ligne) : D.eras;
  const vus = new Set(), tout = [];
  for (const e of eras) for (const x of (e.entries || []).filter(arret)) {
    if (vus.has(x.id)) continue;
    vus.add(x.id); tout.push(x);
  }
  const n = tout.length;
  const h = Math.round(tout.reduce((s, x) => s + (x.rt || RT[x.id] ||
    (x.covers || []).reduce((t, i) => t + (RT[i] || 0), 0)), 0) / 60);
  const compte = t => {
    if (t === 'serie' && PAR_SERIE[cle])
      return new Set(tout.filter(x => x.type === 'serie' || x.type === 'anime').map(x => x.tmdb || x.title)).size;
    const ts = (TYPES_DE[cle] || {})[t] || [t], l = tout.filter(x => ts.includes(x.type));
    return (PAR_TITRE[cle] || []).includes(t) ? new Set(l.map(x => x.title)).size : l.length;
  };
  r.sub('s-tot', /(id="s-tot">)\d+/, (_, a) => a + n);
  r.sub('k-tot', /(id="k-tot">)\d+/, (_, a) => a + n);
  r.sub('fcount', /(id="fcount">)\d+ \/ \d+/, (_, a) => `${a}${n} / ${n}`);
  // ceux-là, toutes les pages ne les portent pas
  if (/id="k-left"/.test(html)) r.sub('k-left', /(id="k-left">)\d+/, (_, a) => a + n);
  if (/id="s-h"/.test(html)) r.sub('s-h', /(id="s-h">)\d+/, (_, a) => a + h);
  if (/id="k-time"/.test(html)) r.sub('k-time', /(id="k-time">)\d+/, (_, a) => a + h);
  if (/<b id="s-(?!tot|h")[a-z]+"/.test(html)) r.sub('compteurs', /<div class="s"><b id="s-(?!tot"|h")([a-z]+)">\d+/g, (_, t) => {
    const c = compte(t);
    return `<div class="s"${c || !ligne ? '' : ' hidden'}><b id="s-${t}">${c}`;
  });
  if (/<div class="s" data-k=/.test(html)) r.sub('compteurs', /<div class="s" data-k="([^"]+)"><b>\d+/g, (_, ts) => {
    const c = tout.filter(x => ts.split(',').includes(x.type)).length;
    return `<div class="s" data-k="${ts}"${c ? '' : ' hidden'}><b>${c}`;
  });
  const era = eras.find(e => (e.entries || []).some(arret));
  // une ligne seule porte le nom de sa bande, le réseau celui de sa zone
  let gare = ligne ? era.title : era.zone || era.title;
  const z4 = (html.match(/var Z4="([^"]*)"/) || [])[1];
  if (cle === 'dc' && !ligne && z4) gare = z4;
  gare = String(gare).replace(/\s+·\s+\d.*$/, '');
  if (cle === 'mcu') gare = gare.split(' — ')[0];
  // sur un réseau, le code de la colonne, lu dans la page
  const lg = (html.match(/\(col\?'([^']*)'\+col/) || [])[1];
  const codes = (html.match(/var CODES=(\[[^\]]*\]|\{main:[^}]*\})/) || [])[1];
  if (lg && codes) {
    const C = new Function('return ' + codes)();
    const c = Array.isArray(C) ? C[D.eras.indexOf(era)] : C[era.branch];
    if (c) gare += lg + c;
  }
  billet(r, html, echappe(tout[0].title), eras.indexOf(era) + 1, echappe(gare));
  return r;
}

const PAGES = { accueil, dossiers, 'dossier-sw': dossier };

/* Pour `publier.mjs` : `null` si la route n'a pas de décompte. */
export function appliquer(html, cle, langue, V, nom = cle, ligne = null) {
  const f = PAGES[cle];
  return f ? f(html, langue, V, nom) : SOURCES[cle] ? timeline(html, langue, V, nom, cle, ligne) : null;
}

/* ── En ligne de commande ─────────────────────────────────────────────── */

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const racine = dirname(ICI);
  const ECRIRE = process.argv.includes('--ecrire');
  const V = decomptes(racine);
  console.log(`${V.n} univers, ${V.stations} stations, ${V.total} arrêts ; Dossier ${V.dossier.total} œuvres.`);
  const PROTOS = [['accueil', 'e-accueil.html', 'fr'], ['accueil', 'en-accueil.html', 'en'],
    ['dossiers', 'e-dossiers.html', 'fr'], ['dossiers', 'en-dossiers.html', 'en'],
    ['dossier-sw', 'e-dossier-star-wars.html', 'fr'], ['dossier-sw', 'en-dossier-star-wars.html', 'en']];
  let manque = 0;
  for (const [cle, f, langue] of PROTOS) {
    const src = readFileSync(join(ICI, f), 'utf8');
    const r = appliquer(src, cle, langue, V, f);
    manque += r.manquants.length;
    r.manquants.forEach(m => console.log('  ✗ ' + m));
    console.log(`  ${f.padEnd(28)} ${r.changes.length ? r.changes.length + ' à corriger : ' + r.changes.join(', ') : 'à jour'}`);
    // Les `en-*` sont produits : seuls les protos français s'écrivent ici.
    if (ECRIRE && langue === 'fr' && r.changes.length) writeFileSync(join(ICI, f), r.html);
  }
  if (manque) process.exit(1);
}

/* ── La bande du haut, accordée ────────────────────────────────────────
   Une ligne tirée d'un guide (Predator, DCEU, les livres du Witcher) garde les
   cases du guide : « 0 Série », « 1 Jeux ». Une case à zéro se masque, un « 1 »
   passe au singulier. Un pluriel inconnu est rendu, pour que la publication le dise. */
const SINGULIER = {
  fr: { 'Films': 'Film', 'Longs métrages': 'Long métrage', 'Films animés': 'Film animé', 'Séries': 'Série', 'Séries animées': 'Série animée',
        'Jeux': 'Jeu', 'Jeux vidéo': 'Jeu vidéo', 'Livres': 'Livre', 'Romans': 'Roman', 'Comics': 'Comic', 'Courts': 'Court', 'Spéciaux': 'Spécial' },
  en: { 'Movies': 'Movie', 'Films': 'Film', 'Feature films': 'Feature film', 'Animated movies': 'Animated movie', 'Shows': 'Show', 'TV shows': 'TV show',
        'Series': 'Series', 'Games': 'Game', 'Video games': 'Video game', 'Books': 'Book', 'Novels': 'Novel', 'Comics': 'Comic', 'Shorts': 'Short', 'Specials': 'Special' },
  es: { 'Películas': 'Película', 'Largometrajes': 'Largometraje', 'Películas animadas': 'Película animada', 'Series': 'Serie', 'Series animadas': 'Serie animada',
        'Juegos': 'Juego', 'Videojuegos': 'Videojuego', 'Libros': 'Libro', 'Novelas': 'Novela', 'Cómics': 'Cómic', 'Cortos': 'Corto', 'Especiales': 'Especial' },
  pt: { 'Filmes': 'Filme', 'Longas-metragens': 'Longa-metragem', 'Filmes animados': 'Filme animado', 'Séries': 'Série', 'Séries animadas': 'Série animada',
        'Jogos': 'Jogo', 'Livros': 'Livro', 'Romances': 'Romance', 'Quadrinhos': 'Quadrinho', 'Curtas': 'Curta', 'Especiais': 'Especial' },
};
export function accorderBande(html, langue) {
  const inconnus = [];
  const neuf = html.replace(/<div class="ln-board stats">[\s\S]*?<\/div>\s*<\/div>/, bande =>
    bande.replace(/<div class="s"([^>]*)>(<b[^>]*>)([01])(<\/b><span>)([^<]*)/g, (t, attr, b, n, m, mot) => {
      if (n === '0') return /id="(s-tot|s-h)"/.test(b) || /hidden/.test(attr) ? t : `<div class="s"${attr} hidden>${b}0${m}${mot}`;
      const un = SINGULIER[langue][mot];
      if (!un && /[sx]$/.test(mot)) inconnus.push(mot);
      return `<div class="s"${attr}>${b}1${m}${un || mot}`;
    }));
  return { html: neuf, inconnus };
}
