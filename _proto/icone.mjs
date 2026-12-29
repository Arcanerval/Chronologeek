/* L'icône : le sigle CG du logo, retracé net et agrandi (Niko, 29 décembre 2026).
   node _proto/icone.mjs → images/icon-*.png (l'appli), images/favicon.png (l'onglet, lettres plus grandes)
   et promo/bannieres/profil.png (les réseaux la coupent en rond). */
import { chromium } from 'playwright-core';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const degrade = (id, a, b, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
/* 314 × 137, comme sur l'icône d'origine */
const C = 'M146 0H62C22 0 0 29 0 68.5S22 137 62 137H146V111H64C42 111 29 94 29 68.5S42 26 64 26H146Z';
const G = 'M312 0H224C184 0 162 29 162 68.5S184 137 224 137H314V57H235V81H287V111H226C204 111 191 94 191 68.5S204 26 226 26H312Z';
const sigle = (k, coin = 0) => `<defs>${degrade('o', '#f7d183', '#e3b05c', '#a97c3c')}${degrade('b', '#b3d4f0', '#7fb0dc', '#4577a6')}</defs><rect width="1024" height="1024" rx="${coin}" fill="#08080f"/>
<g transform="translate(${512 - 157 * k} ${512 - 68.5 * k}) scale(${k})"><path d="${C}" fill="url(#o)"/><path d="${G}" fill="url(#b)"/></g>`;
/* Android rogne la « maskable » à un rond des 80 % du milieu : les lettres y sont plus petites */
const SORTIES = [['images/icon-192.png', 192, sigle(2.35)], ['images/icon-512.png', 512, sigle(2.35)], ['images/icon-maskable-512.png', 512, sigle(1.95)],
  ['images/favicon.png', 192, sigle(2.95, 160)], ['promo/bannieres/profil.png', 1024, sigle(2.35)]];
fs.mkdirSync(path.join(R, 'promo/bannieres'), { recursive: true });
const nav = await chromium.launch(), p = await nav.newPage();
for (const [f, n, v] of SORTIES) {
  await p.setViewportSize({ width: n, height: n });
  await p.setContent(`<style>body{margin:0}svg{display:block}</style><svg width="${n}" height="${n}" viewBox="0 0 1024 1024">${v}</svg>`);
  await p.screenshot({ path: path.join(R, f), omitBackground: true });
}
await nav.close();
