#!/usr/bin/env node
/* mesurer-plans.mjs — la hauteur des plans de ligne, lue au navigateur.

   Le plan de chaque timeline et celui de l'accueil sont dessinés par le script
   de la page : le HTML servi les porte vides. `publier.mjs` leur réserve donc
   leur place, sans quoi le billet « Commencer » saute à leur arrivée. La hauteur
   suit les étages d'étiquettes, donc les textes et la langue : elle ne se calcule
   pas, elle se mesure, à une largeur par palier de `PALIERS` (publier.mjs).

     node _proto/mesurer-plans.mjs     écrit _proto/plans.json (une minute)

   À relancer quand `verifier.mjs` le demande — une ère ajoutée ou renommée —,
   puis publier. Les pages doivent avoir été publiées avant. */

import { chromium } from 'playwright-core';
import { writeFileSync } from 'node:fs';
import { serveur, urlsDeRoutes } from './verifier.mjs';

const LARGEURS = [375, 393, 800, 960, 1100, 1440];
const srv = await serveur();
const base = `http://127.0.0.1:${srv.address().port}`;
const nav = await chromium.launch();
const urls = [...new Set(urlsDeRoutes())], plans = {};
let i = 0;
async function ouvrier() {
  const ctx = await nav.newContext({ serviceWorkers: 'block' });
  await ctx.route(u => !u.href.startsWith(base), r => r.abort());
  while (i < urls.length) {
    const u = urls[i++], page = await ctx.newPage();
    await page.setViewportSize({ width: LARGEURS[0], height: 844 });
    await page.goto(base + u, { waitUntil: 'load' });
    if (await page.$('#ln-map,#metro')) {
      const h = [];
      for (const w of LARGEURS) {
        await page.setViewportSize({ width: w, height: 900 });
        // Le redessin attend 150 ms après le resize, et le resize attend l'image
        // suivante : le délai se compte donc dans la page, après deux images. Compté
        // d'ici, il lisait parfois l'ancien plan étiré (751 px pour 642).
        await page.evaluate(() => document.fonts.ready.then(() => new Promise(ok =>
          requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(ok, 220))))));
        h.push(await page.$eval('#ln-map,#metro', e => Math.round(e.offsetHeight)));
      }
      plans[u] = h;
    }
    await page.close();
  }
  await ctx.close();
}
await Promise.all(Array.from({ length: 8 }, ouvrier));
await nav.close();
srv.close();
const tri = Object.fromEntries(Object.keys(plans).sort().map(k => [k, plans[k]]));
writeFileSync(new URL('./plans.json', import.meta.url),
  '{\n' + Object.entries(tri).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n}\n');
console.log(`${Object.keys(tri).length} plans mesurés, ${LARGEURS.length} largeurs.`);
process.exit(0);
