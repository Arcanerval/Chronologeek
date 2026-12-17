/* « En bref » — la réponse courte, pour les moteurs de réponse.
 *
 * Posé le 8 décembre 2026, demandé par Niko : être la source que citent les
 * réponses IA de Google. Elles citent une page qui répond à « dans quel ordre
 * regarder X » en une phrase et une liste courte ; la timeline y répond aussi,
 * mais en 78 cartes sur 14 000 px. Ce bloc est le résumé, écrit depuis les
 * données : une barre repliée juste après « Ce qui est écarté », au même
 * dessin, 56 px fermée (Niko a refusé un bloc ouvert : trop de place en haut).
 *
 * Ce qu'il contient : les entrées `must` du parcours de découverte, dans
 * l'ordre, les blocs consécutifs d'une même œuvre fondus en une ligne (Star
 * Trek passe de 52 blocs à 13 œuvres). Rien d'écrit à la main : une œuvre
 * ajoutée ou un niveau changé y entre à la publication suivante.
 *
 * Pas de bloc sans essentiels : DC n'en a pas en multivers (ses niveaux sont
 * `imp` et `bonus`), ses lignes non plus.
 *
 * Il est posé à deux endroits, toujours le même HTML :
 *   - dans l'accroche pré-rendue (`accroche()` de prerendu.mjs), pour le HTML
 *     servi — c'est ce que lit un moteur qui n'exécute pas le JS ;
 *   - dans `/data/*.js` (`scriptBref()`, appelé par publier.mjs), qui retouche
 *     `notes` avant que la page l'écrive dans #intro : sans lui le script de la
 *     page effacerait le bloc pré-rendu.
 * Les sources `_proto/data*.js` ne sont jamais touchées. */

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { decode, erasDeLigne } from './jsonld.mjs';

/* DC et DC Animation sont des réseaux : la page entière n'a pas de barre (DC n'a
   pas d'essentiels en multivers, et les trois univers de DC Animation mis bout à
   bout ne sont pas un ordre), chaque ligne seule a la sienne — demandé par Niko le
   8 décembre 2026. Les niveaux d'une ligne DC sont ceux de la table `NIVEAUX` de
   `e-dc.html`, relue ici plutôt que recopiée. */
const RESEAUX = { dc: 1, dcanimation: 1 };
let NIVEAUX_DC = null;
function niveauxDc() {
  if (NIVEAUX_DC) return NIVEAUX_DC;
  const src = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'e-dc.html'), 'utf8');
  const m = src.match(/var NIVEAUX=(\{[\s\S]*?\r?\n  \});/);
  if (!m) throw new Error('bref.mjs : table NIVEAUX introuvable dans e-dc.html');
  return (NIVEAUX_DC = Function('return ' + m[1])());
}

const NOMS = { mcu: 'Marvel' };

const TEXTES = {
  fr: { titre: n => `${n} dans l’ordre, en bref`, compte: k => `${k} essentiels`,
        phrase: (n, k) => `Pour suivre ${n} dans l’ordre chronologique, les ${k} essentiels :`,
        fin: t => `La timeline complète compte ${t} arrêts, sans spoil.`,
        ligne: (n, k) => `${n} : les ${k} essentiels, dans l’ordre chronologique :`,
        oeuvres: k => `${k} œuvres`, ligneLarge: (n, k) => `${n} : les ${k} œuvres essentielles et importantes, dans l’ordre chronologique :`,
        finLigne: t => `La ligne complète compte ${t} arrêts, sans spoil.` },
  en: { titre: n => `${n} in order, at a glance`, compte: k => `${k} essentials`,
        phrase: (n, k) => `To follow ${n} in chronological order, here are the ${k} essentials:`,
        fin: t => `The full timeline has ${t} stops, spoiler-free.`,
        ligne: (n, k) => `${n}: the ${k} essentials, in chronological order:`,
        oeuvres: k => `${k} works`, ligneLarge: (n, k) => `${n}: the ${k} essential and important works, in chronological order:`,
        finLigne: t => `The full line has ${t} stops, spoiler-free.` },
  es: { titre: n => `${n} en orden, en resumen`, compte: k => `${k} esenciales`,
        phrase: (n, k) => `Para seguir ${n} en orden cronológico, estos son los ${k} esenciales:`,
        fin: t => `La línea temporal completa tiene ${t} paradas, sin spoilers.`,
        ligne: (n, k) => `${n}: los ${k} esenciales, en orden cronológico:`,
        oeuvres: k => `${k} obras`, ligneLarge: (n, k) => `${n}: las ${k} obras esenciales e importantes, en orden cronológico:`,
        finLigne: t => `La línea completa tiene ${t} paradas, sin spoilers.` },
  pt: { titre: n => `${n} em ordem, em resumo`, compte: k => `${k} essenciais`,
        phrase: (n, k) => `Para acompanhar ${n} em ordem cronológica, estes são os ${k} essenciais:`,
        fin: t => `A linha do tempo completa tem ${t} paradas, sem spoilers.`,
        ligne: (n, k) => `${n}: os ${k} essenciais, em ordem cronológica:`,
        oeuvres: k => `${k} obras`, ligneLarge: (n, k) => `${n}: as ${k} obras essenciais e importantes, em ordem cronológica:`,
        finLigne: t => `A linha completa tem ${t} paradas, sem spoilers.` },
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* Les sous-titres d'un bloc : un seul tel quel, deux côte à côte, au-delà le
   premier et le dernier — The Animated Series liste ses épisodes un par un. */
function precision(sub) {
  const l = (sub || []).map(decode).filter(Boolean);
  if (l.length <= 2) return l.join(' · ');
  return l[0] + ' … ' + l[l.length - 1];
}

/* `ligne` et `nomLigne` : la page d'une ligne seule d'un réseau. */
export function bref(D, cle, langue, ligne, nomLigne) {
  const T = TEXTES[langue];
  if (!D || !T || !Array.isArray(D.eras)) return '';
  if (RESEAUX[cle] && !ligne) return '';
  let eras = D.eras;
  let niv = null;
  if (ligne) {
    eras = erasDeLigne(D, ligne);
    const t = cle === 'dc' ? niveauxDc()[ligne] : null;
    if (t) {
      niv = {};
      ['must', 'imp', 'bonus'].forEach(k => (t[k] || []).forEach(id => { niv[id] = k; }));
      niv.$ = t.defaut;
    }
  }
  const niveau = e => niv ? (niv[e.id] || niv.$ || e.level) : e.level;
  const arrets = [];
  eras.forEach(er => (er.entries || []).forEach(e => {
    if (e && e.type !== 'separator' && e.type !== 'note') arrets.push(e);
  }));
  /* Une ligne seule qui n'a presque pas d'essentiels (le DCU n'en a qu'un)
     prend aussi ses importants : une liste d'une ligne ne répond à rien. */
  let large = false;
  let garde = e => niveau(e) === 'must';
  if (ligne && arrets.filter(garde).length < 3) {
    large = true;
    garde = e => /^(must|imp|important)$/.test(niveau(e));
  }
  const lignes = [];
  for (const e of arrets) {
    if (!garde(e)) continue;
    const t = decode(e.title);
    if (lignes.length && lignes[lignes.length - 1].t === t) continue;
    lignes.push({ t, d: e.date ? decode(e.date) : '', p: precision(e.subitems) });
  }
  if (!lignes.length) return '';
  /* La précision n'est donnée que là où le titre revient plus loin : sans elle,
     « Arrow / The Flash / Arrow » ne dit pas quoi regarder. */
  const vus = {};
  lignes.forEach(l => { vus[l.t] = (vus[l.t] || 0) + 1; });
  const k = lignes.length;
  const nom = esc(ligne ? nomLigne : (NOMS[cle] || decode(D.title)));
  const phrase = ligne ? (large ? T.ligneLarge(nom, k) : T.ligne(nom, k)) : T.phrase(nom, k);
  return '<details class="cuts bref"><summary>' + T.titre(nom) +
    '<span class="n">' + (large ? T.oeuvres(k) : T.compte(k)) + '</span>' +
    '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
    '</summary><div class="cuts-body"><p>' + phrase + '</p><ol class="bref-l">' +
    lignes.map(l => '<li>' + esc(l.t) +
      (vus[l.t] > 1 && l.p ? ' <span class="bref-p">' + esc(l.p) + '</span>' : '') +
      (l.d ? ' <span class="bref-d">' + esc(l.d) + '</span>' : '') + '</li>').join('') +
    '</ol><p>' + (ligne ? T.finLigne(arrets.length) : T.fin(arrets.length)) + '</p></div></details>';
}

/* Après le </details> de « Ce qui est écarté » ; à défaut, rien. */
export function avecBref(notes, D, cle, langue, ligne, nomLigne) {
  const b = bref(D, cle, langue, ligne, nomLigne);
  if (!b || !notes) return notes;
  const i = notes.indexOf('<details class="cuts"');
  if (i < 0) return notes;
  const j = notes.indexOf('</details>', i);
  if (j < 0) return notes;
  return notes.slice(0, j + 10) + b + notes.slice(j + 10);
}

/* Ajouté au bout de `/data/<page>-<langue>.js`. Un réseau partage son fichier
   entre la page entière et ses lignes : le script choisit par `window.CG_LIGNE`,
   posé dans le <head> de la page d'une ligne, et ne pose rien sans lui. */
export function scriptBref(D, cle, langue, global, lignes) {
  let carte;
  if (RESEAUX[cle]) {
    carte = {};
    for (const L of lignes || []) { const h = bref(D, cle, langue, L.ligne, L.nom); if (h) carte[L.ligne] = h; }
    if (!Object.keys(carte).length) return '';
  } else {
    /* La page entière sous '', et chaque ligne (`/alien`, `/witcher-books`,
       17 décembre 2026) sous la sienne. */
    carte = {};
    const h = bref(D, cle, langue);
    if (h) carte[''] = h;
    for (const L of lignes || []) { const hl = bref(D, cle, langue, L.ligne, L.nom); if (hl) carte[L.ligne] = hl; }
    if (!Object.keys(carte).length) return '';
  }
  const G = `(typeof ${global}!=='undefined'?${global}:window[${JSON.stringify(global)}])`;
  return `\n/* En bref (_proto/bref.mjs) */\n` +
    `;(function(D,c){var b=c[${RESEAUX[cle] ? 'window.CG_LIGNE||"-"' : 'window.CG_LIGNE||""'}];if(!b||!D||typeof D.notes!=='string'||D.notes.indexOf('cuts bref')>=0)return;` +
    `var i=D.notes.indexOf('<details class="cuts"');if(i<0)return;var j=D.notes.indexOf('</details>',i);if(j<0)return;` +
    `D.notes=D.notes.slice(0,j+10)+b+D.notes.slice(j+10);})(${G},${JSON.stringify(carte)});\n`;
}
