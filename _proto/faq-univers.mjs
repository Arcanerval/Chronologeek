/* La FAQ d'un univers : un bouton de plus sous le guide, à côté du calendrier et de
 * « Ce qui est écarté ». Demandée par Niko le 27 décembre 2026.
 *
 * Elle raconte l'histoire : elle ne s'affiche que dans les parcours de `parcours`
 * (revisionnage, rejouage), se dit « Spoilers » et ses réponses restent repliées.
 *
 * Même chemin que « En bref » (bref.mjs) : dans l'accroche pré-rendue et au bout de
 * `/data/*.js`. `cinema.js` en fait un bouton, ou la retire si le parcours ne s'y prête pas.
 * Les textes sont dans `_proto/faq/`, quatre langues par fichier, hors chaînes de traduction.
 *
 * `node _proto/faq-univers.mjs` écrit l'aperçu des FAQ proposées, non publiées
 * (`_proto/faq/apercu/`), que `py _proto/serveur.py 8952 --faq` ajoute aux pages. */

import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import mcu from './faq/mcu.mjs';
import sw from './faq/sw.mjs';
import avatar from './faq/avatar.mjs';
import jurassic from './faq/jurassic.mjs';
import dragonage from './faq/dragonage.mjs';
import godofwar from './faq/godofwar.mjs';
import dc from './faq/dc.mjs';
import dcanimation from './faq/dcanimation.mjs';
import startrek from './faq/startrek.mjs';
import twd from './faq/twd.mjs';
import assassinscreed from './faq/assassinscreed.mjs';
import witcher from './faq/witcher.mjs';
import residentevil from './faq/residentevil.mjs';
import bladerunner from './faq/bladerunner.mjs';
import monsterverse from './faq/monsterverse.mjs';
import borderlands from './faq/borderlands.mjs';
import zelda from './faq/zelda.mjs';
import avp from './faq/avp.mjs';
import pokemon from './faq/pokemon.mjs';

/* Les FAQ relues par Niko, donc publiées. */
const VALIDEES = {
  mcu, sw, avatar, jurassic, dragonage, godofwar, dc, dcanimation, startrek,
  twd, assassinscreed, witcher, residentevil, bladerunner, monsterverse, borderlands, zelda, avp, pokemon,
};

const AVIS = {
  fr: 'Ces réponses dévoilent l’histoire : ouvrez seulement celles que vous voulez.',
  en: 'These answers give the story away: open only the ones you want.',
  es: 'Estas respuestas revelan la historia: abre solo las que quieras.',
  pt: 'Estas respostas revelam a história: abra só as que quiser.',
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/* L'espace insécable du français, pour qu'un « ? » ne passe jamais seul à la ligne. */
const texte = (s, langue) => esc(langue === 'fr' ? s.replace(/ (?=[?!:;»])/g, '\u00a0').replace(/« /g, '«\u00a0') : s);

function html(F, langue) {
  const qr = F && F[langue];
  if (!qr || !qr.length) return '';
  return `<details class="cuts faq-u"${F.parcours ? ` data-pc="${F.parcours.join(' ')}"` : ''}><summary>FAQ</summary>` +
    `<div class="cuts-body"><p>${texte(AVIS[langue], langue)}</p><div class="faq-l">` +
    qr.map(([q, r]) => `<details><summary>${texte(q, langue)}</summary>` +
      r.split('\n').map(p => `<p>${texte(p, langue)}</p>`).join('') + '</details>').join('') +
    '</div></div></details>';
}

/* Avant « En bref », sinon au bout. */
export function avecFaq(notes, cle, langue) {
  const h = html(VALIDEES[cle], langue);
  if (!h || !notes) return notes;
  const i = notes.indexOf('<details class="cuts bref"');
  return i < 0 ? notes + h : notes.slice(0, i) + h + notes.slice(i);
}

function script(h, global) {
  const G = `(typeof ${global}!=='undefined'?${global}:window[${JSON.stringify(global)}])`;
  return `\n/* FAQ (_proto/faq-univers.mjs) */\n` +
    `;(function(D,h){if(!D||typeof D.notes!=='string'||D.notes.indexOf('cuts faq-u')>=0)return;` +
    `var i=D.notes.indexOf('<details class="cuts bref"');D.notes=i<0?D.notes+h:D.notes.slice(0,i)+h+D.notes.slice(i);})(${G},${JSON.stringify(h)});\n`;
}

export function scriptFaq(cle, langue, global) {
  const h = html(VALIDEES[cle], langue);
  return h ? script(h, global) : '';
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { SOURCES } = await import('./jsonld.mjs');
  const { readFileSync } = await import('node:fs');
  const ICI = dirname(fileURLToPath(import.meta.url));
  const { default: P } = await import('./faq/propositions.mjs');
  const table = JSON.parse(readFileSync(join(ICI, '../data/sources.json'), 'utf8'));
  const dossier = join(ICI, 'faq/apercu');
  rmSync(dossier, { recursive: true, force: true });
  mkdirSync(dossier, { recursive: true });
  for (const [cle, F] of Object.entries(P)) {
    if (!SOURCES[cle]) throw new Error(`faq : univers inconnu « ${cle} »`);
    const [src, global] = SOURCES[cle].fr;
    const dest = Object.keys(table).find(k => table[k] === `_proto/${src}`);
    if (!dest) throw new Error(`faq : ${src} absent de data/sources.json`);
    writeFileSync(join(dossier, dest.replace('data/', '')), script(html(F, 'fr'), global));
  }
  console.log(`aperçu : ${Object.keys(P).length} FAQ proposées, ${Object.values(P).reduce((n, F) => n + F.fr.length, 0)} questions`);
}
