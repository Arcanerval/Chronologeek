// decors-eres.mjs — le décor d'ère de chaque arrêt, pour le haut des fiches d'œuvres.
//
// Chaque timeline choisit l'image de ses stations à sa façon (`ARTS`, `era.art`, l'image
// d'une œuvre à défaut) : on lit donc ce qu'elle affiche, page ouverte. Écrit
// `decors-eres.json` : `{ route: { d: [images], e: { id: rang } } }`.
//
// À relancer après un univers, une ère ou une image de station neufs, une fois le site
// publié : `py _proto/serveur.py 8951`, puis `node _proto/decors-eres.mjs`. Un oubli ne
// casse rien : une œuvre absente prend le décor de sa station, sinon l'image de l'univers.
import { chromium } from 'playwright-core';
import { writeFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ICI = dirname(fileURLToPath(import.meta.url)), RACINE = join(ICI, '..');
const ROUTES_UNIVERS = [...new Set(readdirSync(join(RACINE, 'works', 'lignes')).map(f => f.replace(/-\w\w\.json$/, '')))].sort();
const nav = await chromium.launch();
const out = {};
await Promise.all(ROUTES_UNIVERS.map(async r => {
  const p = await nav.newPage({ viewport: { width: 1366, height: 850 } });
  await p.goto(`http://localhost:8951/${r}`);
  await p.waitForSelector('.era-sec .bu', { state: 'attached' });
  await p.waitForTimeout(1200);
  const l = await p.evaluate(r => [...document.querySelectorAll('.era-sec')].flatMap(s => {
    const im = [...s.querySelectorAll('.stn-img')].map(i => (i.querySelector('img') || { getAttribute() {} }).getAttribute('src') || (i.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/) || [])[1]).filter(Boolean)[0];
    // DC Animation, The Witcher, Zelda, Pokémon : plusieurs univers sous une seule station, chacun a son image au tableau des départs
    const lignes = ['dcanimation', 'witcher', 'zelda', 'pokemon'].includes(r) ? [...s.querySelectorAll('.cols>.col')].map((c, i) => [c, s.querySelector(`.dep[data-dep="${i}"]`)?.dataset.im]) : [];
    return im ? [...s.querySelectorAll('.bu[id]')].map(c => [c.id, (lignes.find(([l, u]) => u && l.contains(c)) || [, im])[1].replace(location.origin, '')]) : [];
  }), r);
  const d = [], e = {};
  for (const [id, im] of l) {
    if (!id || e[id] !== undefined || !existsSync(join(RACINE, im))) continue;
    if (!d.includes(im)) d.push(im);
    e[id] = d.indexOf(im);
  }
  out[r] = { d, e };
  await p.close();
}));
await nav.close();
const tri = Object.fromEntries(ROUTES_UNIVERS.map(r => [r, out[r]]));
writeFileSync(join(ICI, 'decors-eres.json'), JSON.stringify(tri, null, 0).replace(/\},"(?=[a-z]+":\{"d")/g, '},\n"') + '\n');
for (const r of ROUTES_UNIVERS) console.log(r.padEnd(16), Object.keys(out[r].e).length, 'arrêts,', out[r].d.length, 'décors');
