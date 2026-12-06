// Les résumés de jeux, traduits.
//
// Un jeu sans `desc` montre le résumé de RAWG, lu en direct à l'ouverture de
// sa fiche (`rawgSyn()` des pages). RAWG n'écrit qu'en anglais : sur les pages
// française, espagnole et portugaise, le texte sortait en anglais. Il est donc
// relevé une fois ici, nettoyé comme la page le nettoie, et traduit à la main
// dans `synopsis-jeux.json` (versionné) : `{clé: {en, fr, es, pt}}`.
//
// La clé est l'identifiant RAWG de l'entrée (son champ `tmdb`), ou, faute
// d'identifiant, celui de l'entrée : DC Animation cherche ses jeux au titre.
//
// Où le texte se pose — sans rien écrire dans les sources :
//   - `charge()` de `jsonld.mjs` l'applique aux données qu'elle lit, donc le
//     pré-rendu, les fiches d'œuvres et le reste le voient ;
//   - `publier.mjs` ajoute à chaque `/data/<univers>-<langue>.js` quelques
//     lignes qui le posent avant que la page lise ses données.
// Il ne vaut que pour une entrée de jeu **sans** `desc`. L'anglais garde RAWG
// en direct, sauf là où la page ne lit pas RAWG (clé = identifiant d'entrée)
// et pour un texte marqué `ecrit: true` : RAWG n'avait rien d'utilisable
// (notice, texte coupé), on l'a écrit ou recollé, et il vaut aussi en anglais.
// `--rafraichir` ne touche pas à un texte `ecrit`.
//
//   node _proto/synopsis-jeux.mjs                relève ce qui manque, dit ce qui reste à traduire
//   node _proto/synopsis-jeux.mjs --rafraichir   relit tout chez RAWG ; un texte changé perd ses traductions
//   node _proto/synopsis-jeux.mjs --check        n'écrit rien, sort en erreur s'il manque une traduction

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const ICI = dirname(fileURLToPath(import.meta.url));
const FICHIER = join(ICI, 'synopsis-jeux.json');
const LANGUES = ['fr', 'es', 'pt'];

let TABLE = null;
function table() {
  if (!TABLE) TABLE = existsSync(FICHIER) ? JSON.parse(readFileSync(FICHIER, 'utf8')) : {};
  return TABLE;
}

export const estJeu = e => !!e && !e.ref && (e.media === 'game' || e.type === 'jeu' || e.type === 'dlc');
const rawgId = e => /^\d+$/.test(String(e.tmdb || '')) && String(e.tmdb) !== '0' ? String(e.tmdb) : '';
export const cleJeu = e => rawgId(e) || e.id;

// La langue d'un fichier de données, à son nom : `data-re-es.js`, `data-es.js`.
export function langueDe(fichier) {
  const m = /(?:^|-)(en|es|pt)\.js$/.exec(String(fichier).split('/').pop());
  return m ? m[1] : 'fr';
}

function* entrees(u) {
  for (const k of Object.keys(u || {})) {
    if (!/^eras/.test(k) || !Array.isArray(u[k])) continue;
    for (const era of u[k]) for (const e of (era && era.entries) || []) if (estJeu(e)) yield e;
  }
}

// `{id d'entrée: texte}` pour les jeux sans résumé d'un univers, dans une langue.
export function carteSynopsis(u, langue) {
  const T = table(), carte = {};
  for (const e of entrees(u)) {
    if (e.desc) continue;
    const cle = cleJeu(e);
    // RAWG en direct, sauf pour un texte écrit à la main (`ecrit`)
    if (langue === 'en' && cle === rawgId(e) && !(T[cle] && T[cle].ecrit)) continue;
    const t = T[cle] && T[cle][langue];
    if (t) carte[e.id] = t;
  }
  return carte;
}

// Pose les résumés dans un objet de données déjà chargé (`charge()`).
export function poseSynopsis(w, fichier) {
  const langue = langueDe(fichier);
  for (const u of Object.values(w || {})) {
    if (!u || typeof u !== 'object' || !Array.isArray(u.eras)) continue;
    const carte = carteSynopsis(u, langue);
    for (const e of entrees(u)) if (!e.desc && carte[e.id]) e.desc = carte[e.id];
  }
  return w;
}

// Les lignes ajoutées au `/data/*.js` publié : la même carte, posée dans le
// navigateur avant le script de la page. `global` peut être un `var` de premier
// niveau (`DATA_DA`) : on le lit par `typeof`, pas sur `window`.
export function scriptSynopsis(u, langue, global) {
  const carte = carteSynopsis(u, langue);
  if (!Object.keys(carte).length) return '';
  const D = `(typeof ${global}!=='undefined'?${global}:window[${JSON.stringify(global)}])`;
  return `\n/* Résumés de jeux traduits (_proto/synopsis-jeux.json) */\n` +
    `;(function(S,D){if(!D)return;Object.keys(D).forEach(function(k){if(!/^eras/.test(k)||!Array.isArray(D[k]))return;` +
    `D[k].forEach(function(r){((r&&r.entries)||[]).forEach(function(e){if(e&&!e.ref&&!e.desc&&S[e.id])e.desc=S[e.id];});});});})` +
    `(${JSON.stringify(carte)},${D});\n`;
}

/* ── Le relevé chez RAWG ─────────────────────────────────────────────────── */

// Les trois nettoyages des pages, à l'identique : Zelda (paragraphes, notices
// Virtual Console écartées), les autres pages de jeux (première ligne longue),
// et la fiche d'œuvre, seule à montrer un texte RAWG pour DC Animation.
const NETTOIE = {
  zelda(t) {
    t = t.replace(/<br\s*\/?>|<\/(p|li|ul|ol|h\d)>/gi, '\n\n').replace(/<[^>]+>/g, '');
    t = t.replace(/This game is only playable in 2D\.?/g, '\n\n')
      .replace(/This classic game is part of the Virtual Console service[^\n]*/g, '\n\n');
    const p = t.split(/\n\s*\n/).map(x => x.replace(/\s+/g, ' ').trim())
      .filter(x => x.length > 80 && !/^(WINNER|--|Click\b|New Features|Features:)/i.test(x) &&
        !/\bis an? [a-z -]*game\b[^.]*\.( It (came out|is the))/i.test(x) &&
        !/\b(installment|instalment) (in|of) (Nintendo's )?The Legend of Zelda series\b/i.test(x));
    return p[0] || '';
  },
  ligne(t) {
    t = t.replace(/<br\s*\/?>|<\/(p|li|ul|ol|h\d)>/gi, '\n').replace(/<[^>]+>/g, '');
    const l = t.split('\n').map(s => s.trim()).filter(Boolean);
    return l.filter(s => s.length > 80)[0] || l[0] || '';
  },
  fiche(t) {
    t = t.replace(/<br\s*\/?>|<\/(p|li|ul|ol|h\d)>/gi, '\n\n').replace(/<[^>]+>/g, '');
    t = t.replace(/This game is only playable in 2D\.?/g, '\n\n')
      .replace(/This classic game is part of the Virtual Console service[^\n]*/g, '\n\n');
    const p = t.split(/\n\s*\n/).map(x => x.replace(/\s+/g, ' ').trim())
      .filter(x => x.length > 80 && !/^(WINNER|--|Click\b|New Features|Features:)/i.test(x));
    return p[0] || '';
  },
};

const pause = ms => new Promise(r => setTimeout(r, ms));
async function json(url) {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(url, { signal: AbortSignal.timeout(20000) }); if (r.ok) return await r.json(); } catch (_) {}
    await pause(1500);
  }
  return null;
}

async function principal() {
  const { charge, SOURCES } = await import('./jsonld.mjs');
  const RACINE = join(ICI, '..');
  const args = process.argv.slice(2);
  const RAFRAICHIR = args.includes('--rafraichir'), CHECK = args.includes('--check');
  const T = table();
  const cle0 = charge(RACINE, 'data-en.js', undefined, true).CG.rawgKey;

  // Ce dont les pages ont besoin : chaque jeu sans résumé, dans l'anglais source.
  const besoins = new Map();
  for (const [u, s] of Object.entries(SOURCES)) {
    const [f, g] = s.en;
    const D = charge(RACINE, f, g, true)[g];
    for (const e of entrees(D)) {
      if (e.desc) continue;
      const cle = cleJeu(e);
      if (!besoins.has(cle)) besoins.set(cle, { cle, u, id: rawgId(e), titre: e.title,
        net: u === 'zelda' ? 'zelda' : rawgId(e) ? 'ligne' : 'fiche' });
    }
  }

  let releves = 0;
  if (!CHECK) for (const b of besoins.values()) {
    if (T[b.cle] && T[b.cle].ecrit) continue;            // écrit à la main : RAWG n'y touche plus
    if (T[b.cle] && T[b.cle].en && !RAFRAICHIR) continue;
    let g = null;
    if (b.id) g = await json(`https://api.rawg.io/api/games/${b.id}?key=${cle0}`);
    else {
      const q = String(b.titre).split(/\s\+\s|\s—\s/)[0].replace(/[:.+]/g, ' ').trim();
      const j = await json(`https://api.rawg.io/api/games?search=${encodeURIComponent(q)}&page_size=1&key=${cle0}`);
      const r = j && j.results && j.results[0];
      if (r) g = await json(`https://api.rawg.io/api/games/${r.id}?key=${cle0}`);
    }
    await pause(300);
    const en = g && g.description_raw ? NETTOIE[b.net](String(g.description_raw)) : '';
    if (!g) { console.log(`  ${b.cle} (${b.titre}) : RAWG ne répond pas`); continue; }
    const ancien = T[b.cle];
    if (ancien && ancien.en === en) continue;
    if (ancien && ancien.en) console.log(`  ${b.cle} (${b.titre}) : le texte RAWG a changé, traductions à refaire`);
    T[b.cle] = { titre: b.titre, rawg: g.name, en };
    releves++;
  }

  const manquent = [...besoins.values()].filter(b => T[b.cle] && T[b.cle].en && LANGUES.some(l => !T[b.cle][l]));
  const vides = [...besoins.values()].filter(b => T[b.cle] && !T[b.cle].en);
  if (!CHECK && releves) {
    const trie = Object.fromEntries(Object.keys(T).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).map(k => [k, T[k]]));
    writeFileSync(FICHIER, JSON.stringify(trie, null, 2) + '\n');
  }
  console.log(`synopsis-jeux : ${besoins.size} jeux sans résumé, ${releves} relevé(s) chez RAWG, ` +
    `${vides.length} sans texte RAWG, ${manquent.length} à traduire.`);
  for (const b of manquent) console.log(`  à traduire : ${b.cle} — ${b.titre}`);
  if (CHECK && manquent.length) process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) principal();
