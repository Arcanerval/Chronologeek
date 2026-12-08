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

import { decode } from './jsonld.mjs';

const NOMS = { mcu: 'Marvel' };

const TEXTES = {
  fr: { titre: n => `${n} dans l’ordre, en bref`, compte: k => `${k} essentiels`,
        phrase: (n, k) => `Pour suivre ${n} dans l’ordre chronologique, les ${k} essentiels :`,
        fin: t => `La timeline complète compte ${t} arrêts, sans spoil.` },
  en: { titre: n => `${n} in order, at a glance`, compte: k => `${k} essentials`,
        phrase: (n, k) => `To follow ${n} in chronological order, here are the ${k} essentials:`,
        fin: t => `The full timeline has ${t} stops, spoiler-free.` },
  es: { titre: n => `${n} en orden, en resumen`, compte: k => `${k} esenciales`,
        phrase: (n, k) => `Para seguir ${n} en orden cronológico, estos son los ${k} esenciales:`,
        fin: t => `La línea temporal completa tiene ${t} paradas, sin spoilers.` },
  pt: { titre: n => `${n} em ordem, em resumo`, compte: k => `${k} essenciais`,
        phrase: (n, k) => `Para acompanhar ${n} em ordem cronológica, estes são os ${k} essenciais:`,
        fin: t => `A linha do tempo completa tem ${t} paradas, sem spoilers.` },
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function bref(D, cle, langue) {
  const T = TEXTES[langue];
  if (!D || !T || !Array.isArray(D.eras)) return '';
  const arrets = [];
  D.eras.forEach(er => (er.entries || []).forEach(e => {
    if (e && e.type !== 'separator' && e.type !== 'note') arrets.push(e);
  }));
  const lignes = [];
  for (const e of arrets) {
    if (e.level !== 'must') continue;
    const t = decode(e.title);
    if (lignes.length && lignes[lignes.length - 1].t === t) continue;
    lignes.push({ t, d: e.date ? decode(e.date) : '' });
  }
  if (!lignes.length) return '';
  const nom = esc(NOMS[cle] || decode(D.title));
  return '<details class="cuts bref"><summary>' + T.titre(nom) +
    '<span class="n">' + T.compte(lignes.length) + '</span>' +
    '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
    '</summary><div class="cuts-body"><p>' + T.phrase(nom, lignes.length) + '</p><ol class="bref-l">' +
    lignes.map(l => '<li>' + esc(l.t) + (l.d ? ' <span class="bref-d">' + esc(l.d) + '</span>' : '') + '</li>').join('') +
    '</ol><p>' + T.fin(arrets.length) + '</p></div></details>';
}

/* Après le </details> de « Ce qui est écarté » ; à défaut, rien. */
export function avecBref(notes, D, cle, langue) {
  const b = bref(D, cle, langue);
  if (!b || !notes) return notes;
  const i = notes.indexOf('<details class="cuts"');
  if (i < 0) return notes;
  const j = notes.indexOf('</details>', i);
  if (j < 0) return notes;
  return notes.slice(0, j + 10) + b + notes.slice(j + 10);
}

/* Ajouté au bout de `/data/<page>-<langue>.js`. */
export function scriptBref(D, cle, langue, global) {
  const b = bref(D, cle, langue);
  if (!b) return '';
  const G = `(typeof ${global}!=='undefined'?${global}:window[${JSON.stringify(global)}])`;
  return `\n/* En bref (_proto/bref.mjs) */\n` +
    `;(function(D,b){if(!D||typeof D.notes!=='string'||D.notes.indexOf('cuts bref')>=0)return;` +
    `var i=D.notes.indexOf('<details class="cuts"');if(i<0)return;var j=D.notes.indexOf('</details>',i);if(j<0)return;` +
    `D.notes=D.notes.slice(0,j+10)+b+D.notes.slice(j+10);})(${G},${JSON.stringify(b)});\n`;
}
