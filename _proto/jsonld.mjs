// jsonld.mjs — les données structurées, posées par publier.mjs.
//
// Les vingt-deux pages n'avaient pas une ligne de JSON-LD, alors qu'une timeline
// chronologique est exactement ce qu'`ItemList` décrit et chaque entrée un
// `Movie`, une `TVSeries` ou un `Book`. C'est le seul gain de référencement qui
// ne se voit pas à l'écran : rien à redessiner, un `<script type="application/
// ld+json">` en tête de page.
//
// Quatre blocs, jamais plus :
//   · `WebSite`        — l'accueil seul, dans sa langue ;
//   · `BreadcrumbList` — toutes les pages sauf l'accueil ; c'est le seul des
//     quatre qui donne un résultat enrichi chez Google, et il ne coûte rien ;
//   · `ItemList`       — les huit univers, la liste des Dossiers et l'accueil.
//     Chaque élément porte son ancre, son nom et son visuel ;
//   · `FAQPage`        — les cinq univers dont les entrées portent une `faq`.
//
// **Le `FAQPage` ne vise pas un résultat enrichi, et il ne faut pas l'attendre.**
// Google a réservé l'affichage des FAQ aux sites d'administration et de santé
// en août 2023 : le balisage reste lu, il ne se voit plus dans la page de
// résultats. Ce qu'il sert est ce que le pré-rendu sert déjà — les moteurs de
// réponse, qui citent une réponse à une question posée, et « pourquoi regarder
// Andor maintenant » est exactement ça. C'est la longue traîne du site, celle
// qui vise une entrée et non une page.
//
// Le contenu balisé est **visible dans la page** : depuis le pré-rendu du
// 6 septembre 2026, les réponses de FAQ sont dans le HTML servi, pas seulement
// écrites par le JS au chargement. C'est la condition que Google pose au
// balisage, et elle n'était pas remplie la veille.
//
// **Le Dossier n'a pas d'`ItemList`, et c'est délibéré.** Ses 534 œuvres
// pesaient 10 Ko brotli et faisaient passer la page de 65 à 168 Ko de HTML brut
// — sur celle qui était déjà la plus lourde du site — pour un gain nul en
// résultat enrichi : Google ne fait pas de carrousel de livres. Il garde son
// fil d'Ariane. Ne pas la rétablir sans une raison qui vaille ce poids.
//
// Ce que le script ne fait pas : lire les pages publiées. Il lit les mêmes
// `_proto/data*.js` que `publier.mjs` copie ensuite dans `/data/`, donc la
// donnée structurée et la donnée affichée ne peuvent pas diverger.
//
// Deux pièges qui ont chacun leur ligne ici :
//   · l'échappement n'est pas le même d'une page à l'autre — DC stocke ses
//     titres en texte brut et les rend avec `esc()`, d'autres les stockent
//     échappés parce qu'ils les injectent directement. JSON-LD veut le texte,
//     pas l'entité : `decode()` passe donc sur tous les titres ;
//   · un `<` laissé tel quel dans le JSON refermerait le `<script>` qui le
//     porte. Il sort échappé en notation unicode, qui reste du JSON valide.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { poseSynopsis } from './synopsis-jeux.mjs';

/* ── Lecture des données ────────────────────────────────────────────────── */

// Les `data*.js` posent `window.X = {...}` : on les exécute avec un faux
// `window` plutôt que de les analyser. `require` ne convient pas — il met en
// cache, et le second appel sur le même fichier ne rejouerait pas l'affectation.
// Onze fichiers sur douze posent leurs données sur `window` ; `data-dragonage.js`
// déclare `var DATA_DA` au premier niveau. Dans un navigateur c'est la même
// chose — un `var` de premier niveau est une propriété de `window` — mais dans
// un `new Function` il reste local, et l'objet est introuvable. On rapatrie donc
// le global nommé quand on le connaît. Sans ce pont, la page Dragon Age et les
// deux accueils sortaient en « Cannot read properties of undefined ».
//
// Les résumés de jeux traduits (`synopsis-jeux.mjs`) y sont posés, comme la
// page les pose depuis `/data/` : le pré-rendu et les fiches d'œuvres voient
// le même texte qu'elle. `brut` les laisse de côté.
export function charge(racine, fichier, global, brut) {
  const w = {};
  const src = readFileSync(join(racine, '_proto', fichier), 'utf8');
  const pont = global ? `;if(typeof ${global}!=='undefined')window[${JSON.stringify(global)}]=${global};` : '';
  new Function('window', 'document', src + pont)(w, {});
  return brut ? w : poseSynopsis(w, fichier);
}

/* ── Correspondances ────────────────────────────────────────────────────── */

// Quelle page tire ses éléments de quel fichier, et sous quel global.
export const SOURCES = {
  sw:       { fr: ['data.js', 'SW'],            en: ['data-en.js', 'SW'] },
  mcu:      { fr: ['data-mcu.js', 'MCU'],       en: ['data-mcu-en.js', 'MCU'] },
  dc:       { fr: ['data-dc.js', 'DC'],         en: ['data-dc-en.js', 'DC'] },
  avatar:   { fr: ['data-avatar.js', 'AVATAR'], en: ['data-avatar-en.js', 'AVATAR'] },
  startrek: { fr: ['data-startrek.js', 'ST'],   en: ['data-startrek-en.js', 'ST'] },
  twd:      { fr: ['data-twd.js', 'TWD'],       en: ['data-twd-en.js', 'TWD'] },
  dragonage:{ fr: ['data-dragonage.js', 'DATA_DA'], en: ['data-dragonage-en.js', 'DATA_DA'] },
  assassinscreed: { fr: ['data-assassinscreed.js', 'ASSASSINSCREED'],
                    en: ['data-assassinscreed-en.js', 'ASSASSINSCREED'] },
  dcanimation: { fr: ['data-dcanimation.js', 'DCANIM'],
                 en: ['data-dcanimation-en.js', 'DCANIM'] },
  jurassic: { fr: ['data-jurassic.js', 'JURASSIC'], en: ['data-jurassic-en.js', 'JURASSIC'] },
  witcher: { fr: ['data-witcher.js', 'WITCHER'], en: ['data-witcher-en.js', 'WITCHER'] },
  residentevil: { fr: ['data-re.js', 'RE'], en: ['data-re-en.js', 'RE'] },
  bladerunner: { fr: ['data-bladerunner.js', 'BLADERUNNER'], en: ['data-bladerunner-en.js', 'BLADERUNNER'] },
  monsterverse: { fr: ['data-monsterverse.js', 'MONSTERVERSE'], en: ['data-monsterverse-en.js', 'MONSTERVERSE'] },
  borderlands: { fr: ['data-borderlands.js', 'BORDERLANDS'], en: ['data-borderlands-en.js', 'BORDERLANDS'] },
  zelda: { fr: ['data-zelda.js', 'ZELDA'], en: ['data-zelda-en.js', 'ZELDA'] },
  godofwar: { fr: ['data-godofwar.js', 'GODOFWAR'], en: ['data-godofwar-en.js', 'GODOFWAR'] },
  avp: { fr: ['data-avp.js', 'AVP'], en: ['data-avp-en.js', 'AVP'] },
  pokemon: { fr: ['data-pokemon.js', 'POKEMON'], en: ['data-pokemon-en.js', 'POKEMON'] },
};

/* L'espagnol, posé le 14 novembre 2026, univers par univers : un univers
   qui n'a pas encore ses données espagnoles (`traduire-es.mjs`) prend
   les anglaises, et sa page espagnole n'existe pas encore. */
export const DONNEES_ES = Object.fromEntries(Object.entries(SOURCES).map(([k, s]) =>
  [k, k === 'sw' ? 'data-es.js' : s.en[0].replace('-en.js', '-es.js')]));
for (const [k, s] of Object.entries(SOURCES)) s.es = DONNEES_ES[k] ? [DONNEES_ES[k], s.en[1]] : s.en;
/* Le fichier qui porte `CG.t` dans chaque langue. */
/* Le portugais, posé le 15 novembre 2026, suit le même chemin (`traduire-pt.mjs`). */
export const DONNEES_PT = Object.fromEntries(Object.entries(SOURCES).map(([k, s]) =>
  [k, k === 'sw' ? 'data-pt.js' : s.en[0].replace('-en.js', '-pt.js')]));
for (const [k, s] of Object.entries(SOURCES)) s.pt = [DONNEES_PT[k], s.en[1]];
export const CG_DE = { fr: 'data.js', en: 'data-en.js', es: 'data-es.js', pt: 'data-pt.js' };

// Le fil d'Ariane des pages qui n'ont pas de timeline. La clé du libellé est
// celle de `CG.t.nav`, lue dans les données : rien n'est réécrit ici.
const FIL = {
  dossiers:   [['deep', null]],
  'dossier-sw': [['deep', 'dossiers'], ['sw', 'dossier-sw']],
  nouveautes: [['news', null]],
  'a-venir':  [['upcoming', null]],
};

// Le type schema.org d'une entrée.
//
// **`type` passe avant `media`, et c'est tout le piège.** `media` ne dit pas ce
// qu'est l'œuvre, il dit quelle fiche TMDB la page va ouvrir : les trente-quatre
// romans et comics d'Avatar portent `media:"tv"` parce qu'ils empruntent le
// visuel et la fiche de la série. Lu dans l'autre sens, *Le Cycle de Kyoshi*
// ressortait en `TVSeries`. L'écrit se reconnaît à son `type`, jamais à son
// `media` — et `media` reprend la main pour tout le reste, où il est plus sûr
// que le `type` (DC et Avatar écrivent `imp` là où Star Wars écrit
// `important` : les vocabulaires ne sont pas alignés d'une page à l'autre).
export function typeSchema(it) {
  switch (it.type) {
    case 'roman': case 'jeunesse': case 'manga': return 'Book';
    case 'comic':                  return 'ComicStory';
    case 'audio':                  return 'Audiobook';
    // `jeu` et `dlc` pour la même raison que l'écrit : les quinze DLC de Dragon
    // Age portent `media:"tv"` parce qu'ils empruntent une fiche de série faute
    // d'en avoir une à eux. Lus dans l'autre sens, ils ressortaient en
    // `TVSeries`. Une vidéo YouTube est un `CreativeWork`, pas un `VideoObject` :
    // Google exige d'un `VideoObject` sa miniature, sa date de mise en ligne et
    // la vidéo jouable dans la page, or nos pages n'y font que renvoyer. La
    // Search Console en relevait 42 non valides le 15 novembre 2026.
    case 'jeu': case 'dlc':        return 'VideoGame';
    case 'video':                  return 'CreativeWork';
  }
  if (it.media === 'movie') return 'Movie';
  if (it.media === 'tv')    return 'TVSeries';
  if (it.media === 'game')  return 'VideoGame';
  switch (it.type) {
    case 'film': case 'filmanim': case 'short': case 'special': return 'Movie';
    case 'serie': case 'anime': case 'web':                     return 'TVSeries';
    default:                                                    return 'CreativeWork';
  }
}

/* ── Outils ─────────────────────────────────────────────────────────────── */

const ENTITES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

// Les titres n'ont pas le même échappement d'une page à l'autre : DC les stocke
// en texte brut et les rend avec `esc()`, le Dossier les stocke échappés parce
// qu'il les injecte directement. JSON-LD veut le texte dans les deux cas.
export const decode = s => String(s)
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g,        (_, d) => String.fromCodePoint(+d))
  .replace(/&([a-z]+);/gi,     (t, n) => ENTITES[n.toLowerCase()] ?? t)
  .trim();

// Un `<` dans le JSON refermerait le `<script>` qui le porte. Échappé en
// notation unicode, il reste du JSON valide et ne ressemble plus à une balise.
const enScript = obj =>
  '<script type="application/ld+json">' +
  JSON.stringify(obj).replace(/</g, '\\u003c') +
  '</script>';

const abs = (site, u) => !u ? undefined : /^https?:/.test(u) ? u : site + u;

/* ── Les trois blocs ────────────────────────────────────────────────────── */

function blocSite(site, t, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Chronologeek',
    url: site + url,
    inLanguage: t.locale,
  };
}

function blocFil(site, t, cle, urls, moi, nomUnivers) {
  const etapes = [{ name: decode(t.nav.home), url: site + urls.accueil }];
  for (const [libelle, page] of (FIL[cle] || [[cle, cle]])) {
    // `CG.t.nav` ne porte que les quatre premiers univers — Star Trek, The
    // Walking Dead, Dragon Age et Assassin's Creed sont sous « Plus d'univers »
    // et n'y ont pas tous de clé. Sans ce repli, leur fil d'Ariane annoncerait
    // « startrek », « twd », « dragonage » et « assassinscreed ».
    etapes.push({
      name: decode(t.nav[libelle] || nomUnivers(libelle) || libelle),
      url: site + (page ? urls[page] : moi),
    });
  }
  // La dernière étape est la page courante : son URL est celle qu'on publie,
  // quelle que soit la table.
  etapes[etapes.length - 1].url = site + moi;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: etapes.map((e, i) => ({
      '@type': 'ListItem', position: i + 1, name: e.name, item: e.url,
    })),
  };
}

function blocListe(nom, langue, elements) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: nom,
    inLanguage: langue,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: elements.length,
    itemListElement: elements.map((e, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': e.t,
        name: e.nom,
        url: e.url,
        // `isbn` n'appartient qu'à `Book` dans le vocabulaire : le poser sur un
        // `ComicStory` donnerait une propriété inconnue, alors que les comics
        // d'Avatar en portent un eux aussi.
        ...(e.isbn && e.t === 'Book' ? { isbn: e.isbn } : {}),
        ...(e.img ? { image: e.img } : {}),
      },
    })),
  };
}

/* ── Les éléments, par page ─────────────────────────────────────────────── */

// Une timeline : toutes les entrées de toutes les ères, à plat et dans l'ordre.
// `separator` et `note` sont écartés — `crisis-start` est un séparateur, pas une
// entrée, et les notes de Star Trek sont des repères de lecture.
function elementsTimeline(univers, site, moi) {
  const out = [];
  for (const era of univers.eras || []) {
    for (const it of era.entries || []) {
      if (it.type === 'separator' || it.type === 'note' || !it.id || !it.title) continue;
      out.push({
        t: typeSchema(it),
        nom: decode(it.title),
        url: `${site}${moi}#${it.id}`,
        img: abs(site, it.img),
        isbn: it.isbn,
      });
    }
  }
  return out;
}

/* ── La FAQ des entrées ─────────────────────────────────────────────────── */

// Les questions sont dans `CG.faqCats`, avec leur gabarit ; les réponses dans
// le champ `faq` de chaque entrée. Rien n'est écrit ici : on assemble ce que la
// page affiche déjà.
//
// **Une seule règle décide de ce qui entre : la question doit porter `{name}`.**
// C'est un test mécanique plutôt qu'une liste à tenir, et il écarte exactement
// ce qu'il faut. `faqCats` mêle deux choses — de vraies questions sur une œuvre
// (« Quand se déroule {name} dans le MCU ? ») et des intitulés de champ, qui
// n'en sont pas : « Et la ou les scènes post-générique ? » chez Marvel, « Qui
// revit ces souvenirs à notre époque ? » chez Assassin's Creed. Ceux-là ne
// nomment aucune œuvre. Versés tels quels, la même question paraîtrait 121 puis
// 80 fois sur une même page, chaque fois avec une autre réponse : ce n'est plus
// une FAQ, c'est un champ de données, et le balisage serait faux avant d'être
// inutile.
//
// Assassin's Creed n'a donc aucun bloc — ses deux seules catégories tombent —
// et Marvel garde ses trois autres. Avatar Legends, The Walking Dead et DC
// Animation n'ont pas de `faq` du tout dans leurs données. Un dixième univers
// entre de lui-même s'il en porte, et se tait sinon.
//
// **Un titre ne suffit pas à désigner une entrée, et c'est le second piège.**
// Une série découpée en blocs porte le même titre à chaque bloc : « Les Agents
// du S.H.I.E.L.D. » revient treize fois chez Marvel, « The Clone Wars » six
// fois chez Star Wars, « Enterprise » sept fois chez Star Trek. La question
// sortait donc treize fois à l'identique avec treize réponses différentes —
// le défaut même qu'on écarte plus haut, arrivé par une autre porte. Le nom
// reçoit alors ce que la page affiche déjà sous le titre, ses `subitems` :
// « Les Agents du S.H.I.E.L.D. (Saison 1 Épisodes 1-7) ». Rien n'est écrit,
// on rapproche deux textes que l'écran montre déjà l'un sous l'autre.
//
// La précision n'est ajoutée que là où le titre se répète : les cinquante
// autres entrées de Marvel gardent leur question telle quelle.
function elementsFaq(univers, cats, site, moi) {
  const vraies = (cats || []).filter(c => c && c.key && /\{name\}/.test(c.q || ''));
  if (!vraies.length) return [];

  // Une passe pour relever les entrées, une seconde pour nommer : on ne sait
  // qu'un titre se répète qu'après avoir tout lu.
  const brut = [];
  const vus = {};
  for (const era of univers.eras || []) {
    for (const it of era.entries || []) {
      if (!it.faq || !it.id || !it.title) continue;
      const titre = decode(it.title);
      vus[titre] = (vus[titre] || 0) + 1;
      brut.push({ it, titre, precision: (it.subitems || []).map(decode).filter(Boolean).join(' · ') });
    }
  }

  const out = [];
  const dejaVu = new Set();
  const collisions = [];
  for (const { it, titre, precision } of brut) {
    const nom = vus[titre] > 1 && precision ? `${titre} (${precision})` : titre;
    for (const c of vraies) {
      const r = decode(it.faq[c.key] || '');
      if (!r) continue;
      const q = decode(c.q).replace(/\{name\}/g, nom);
      // Deux entrées que ni leur titre ni leurs `subitems` ne distinguent
      // poseraient encore la même question. Ça ne se produit pas aujourd'hui ;
      // le jour où ça arrive, la publication le dit plutôt que de laisser
      // passer un balisage qui se contredit.
      if (dejaVu.has(q)) { collisions.push(q); continue; }
      dejaVu.add(q);
      out.push({ q, r, url: `${site}${moi}#${it.id}` });
    }
  }
  if (collisions.length) {
    throw new Error(`FAQPage — ${collisions.length} question(s) en double, ` +
      `titre et sous-titres identiques : « ${collisions[0]} »`);
  }
  return out;
}

function blocFaq(langue, qr) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: langue,
    mainEntity: qr.map(e => ({
      '@type': 'Question',
      name: e.q,
      // L'ancre de l'entrée : c'est là que la réponse se lit dans la page, et
      // c'est le seul endroit du bloc qui dise de quelle œuvre on parle quand
      // deux titres posent la même question.
      url: e.url,
      acceptedAnswer: { '@type': 'Answer', text: e.r },
    })),
  };
}

/* ── Entrée publique ────────────────────────────────────────────────────── */

/**
 * Rend les `<script type="application/ld+json">` d'une page, ou '' si elle n'en
 * a pas. `urls` donne l'URL de chaque clé de route dans la langue demandée.
 */
/* Les bandes de la page d'une ligne (`LIGNES` de publier.mjs) : celles dont
   `branch` vaut la ligne (DC, DC Animation, The Witcher), ou le parcours qui
   porte son nom — `erasAlien` pour `/alien`, `erasPredator` pour `/predator`
   (17 décembre 2026) —, résolu sur `eras` : ses entrées n'y sont que des
   `{ref}`, comme le fait le script de la page. */
export function erasDeLigne(D, ligne) {
  const p = D['eras' + ligne[0].toUpperCase() + ligne.slice(1)];
  if (!Array.isArray(p)) return (D.eras || []).filter(e => e.branch === ligne);
  const parId = new Map((D.eras || []).flatMap(e => e.entries || []).map(x => [x.id, x]));
  return p.map(e => ({ ...e, entries: (e.entries || []).map(x => {
    const src = parId.get(x.ref || (x.covers || [])[0]);
    if (!src) return x.ref ? null : x;
    const o = { ...src, ...x, id: x.ref || x.id };
    for (const k of x.drop || []) if (!k.includes('.')) delete o[k];
    delete o.ref; delete o.drop;
    return o;
  }).filter(Boolean) }));
}

export function jsonLd({ racine, site, cle, langue, moi, urls, imagesUnivers, ligne, nomLigne }) {
  const t = charge(racine, CG_DE[langue]).CG.t;
  const blocs = [];

  // Le nom que porte un univers dans ses propres données — « The Walking Dead »
  // plutôt que « twd ». Chargé à la demande : une page n'en nomme qu'un ou deux.
  const nomUnivers = k => {
    if (!SOURCES[k]) return null;
    const [fichier, global] = SOURCES[k][langue];
    return decode(charge(racine, fichier, global)[global].title);
  };

  if (cle === 'accueil') {
    blocs.push(blocSite(site, t, moi));
    // Les dix univers : la liste que l'accueil montre, et la seule de la page.
    const huit = ['sw', 'mcu', 'dc', 'avatar', 'startrek', 'twd', 'dragonage', 'assassinscreed', 'dcanimation', 'jurassic', 'witcher', 'residentevil', 'bladerunner', 'monsterverse', 'borderlands', 'zelda', 'godofwar', 'avp', 'pokemon'].map(k => ({
      t: 'CollectionPage',
      nom: nomUnivers(k),
      url: site + urls[k],
      img: abs(site, imagesUnivers[k]),
    }));
    blocs.push(blocListe('Chronologeek', t.locale, huit));
  } else if (ligne) {
    // La page d'une ligne : Accueil › DC › Arrowverse.
    const fil = blocFil(site, t, cle, urls, urls[cle], nomUnivers);
    fil.itemListElement.push({ '@type': 'ListItem', position: fil.itemListElement.length + 1,
                               name: nomLigne, item: site + moi });
    blocs.push(fil);
  } else {
    blocs.push(blocFil(site, t, cle, urls, moi, nomUnivers));
  }

  if (SOURCES[cle]) {
    const [fichier, global] = SOURCES[cle][langue];
    // Le fichier pose deux globaux : l'univers et le `CG` de sa page, qui porte
    // les questions. C'est bien celui-ci qu'il faut, pas celui de Star Wars lu
    // plus haut pour `t`.
    const w = charge(racine, fichier, global);
    const u0 = w[global];
    // Une ligne seule ne liste que ses bandes, comme sa page.
    // Alien / Predator s'ouvre sur la timeline AVP (`eras`) depuis le 17 décembre
    // 2026 ; `/alien` et `/predator` sont des lignes, résolues par `erasDeLigne`.
    const u = ligne ? { ...u0, eras: erasDeLigne(u0, ligne) } : u0;
    blocs.push(blocListe(ligne ? nomLigne : decode(u.title), t.locale, elementsTimeline(u, site, moi)));
    const qr = elementsFaq(u, (w.CG || {}).faqCats, site, moi);
    if (qr.length) blocs.push(blocFaq(t.locale, qr));
  } else if (cle === 'dossiers') {
    blocs.push(blocListe(decode(t.nav.deep), t.locale, [{
      t: 'CollectionPage',
      nom: decode(t.nav.sw),
      url: site + urls['dossier-sw'],
      img: abs(site, imagesUnivers.sw),
    }]));
  }

  return blocs.map(enScript).join('\n');
}
