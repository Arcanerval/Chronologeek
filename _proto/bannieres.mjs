/* Les bannières des comptes, au dessin du site : node _proto/bannieres.mjs → promo/bannieres/
   X : 1500 × 500 (la photo de profil couvre le bas à gauche, 60 px peuvent sauter en haut et en bas).
   YouTube : 2560 × 1440. Téléphone : les 1546 × 423 du milieu ; ordinateur : 2560 × 423 ; télé : tout.
   Post épinglé de X : 1600 × 900, trois vraies pages prises sur le serveur local (py _proto/serveur.py 8951). */
import { chromium } from 'playwright-core';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), S = path.join(R, 'promo', 'bannieres');
const MIME = { webp: 'image/webp', woff2: 'font/woff2' };
const data = f => `data:${MIME[f.split('.').pop()]};base64,${fs.readFileSync(path.join(R, f)).toString('base64')}`;
/* encre, image, place du personnage (x, y) et hauteur montrée, en fractions de l'image. Du centre vers les bords, un à gauche, un à droite */
const T = [
  ['#4d9fff', 'starwars-banner', .615, .42, .84], ['#e23636', 'mcu', .50, .42, .55],
  ['#f5c842', 'batmanorigins', .50, .42, .84], ['#43b02a', 'zelda', .565, .55, .84],
  ['#7dd3fc', 'korraera', .70, .45, .9], ['#ffcb05', 'pokemontimeline', .50, .50, 1],
  ['#ff9a1f', 'gowtimeline', .475, .36, .72], ['#a8bf4f', 'twd', .505, .44, .52],
  ['#d4a02c', 'altair', .405, .40, .8], ['#d946ef', 'monsterverse', .385, .55, .84],
  ['#a8f20c', 'alienpredatortimeline', .83, .35, .7], ['#45c46b', 'jurassicworld', .50, .28, .56],
  ['#b0bec5', 'witcher', .585, .42, .6], ['#dc0000', 'residentevil', .445, .35, .7],
  ['#ff5f1f', 'bladerunnertimeline', .69, .37, .74], ['#ffe600', 'handsomejackera', .71, .36, .72],
];
const LIGNES = ['#4d9fff', '#f5c842', '#b48cf2', '#e07b39', '#2dd4bf', '#b0bec5', '#ff5f1f', '#ffe600', '#ff9a1f', '#ffcb05', '#a8f20c', '#43b02a', '#d946ef', '#dc0000', '#45c46b', '#d4a02c', '#a8bf4f', '#7dd3fc', '#e23636'];
function bande({ W, H, centre, pas, biais, rail, k, logo, dx = 0 }) {
  const m = W / 2 + dx; let h = '';
  T.forEach((t, i) => {
    const n = Math.floor(i / 2), g = i % 2 === 0, x = g ? m - centre / 2 - (n + 1) * pas : m + centre / 2 + n * pas;
    if (x + pas + biais < 0 || x - biais > W) return;
    const [c, f, fx, fy, fh] = t, hi = (H - rail) / fh;
    h += `<div class="t" style="left:${x - biais}px;width:${pas + biais * 2}px;height:${H}px;clip-path:polygon(${biais * 2}px 0,100% 0,${pas}px 100%,0 100%)"><img src="${data(`images/${f}.webp`)}" data-x="${fx}" data-y="${fy}" style="height:${hi}px"><i style="height:${rail}px;background:${c}"></i></div>`;
  });
  return `<div class="b" style="width:${W}px;height:${H}px;--k:${k};--r:${rail}px">${h}
  <div class="c" style="left:${m}px"><img src="${data('images/logo-chronologeek.webp')}" style="width:${logo}px"><p class="n">Every universe</p><p class="o">in order</p><p class="u">chronologeek.app</p></div></div>`;
}
/* une vraie page au téléphone : [chemin, ère montrée (null : la timeline, premières œuvres cochées)] */
async function ecran(nav, page, ere) {
  const c = await nav.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await c.newPage();
  await p.goto('http://localhost:8951/' + page); await p.waitForTimeout(2500);
  await p.touchscreen.tap(226, 340); await p.waitForTimeout(2500);       /* « First time » */
  if (ere === null) { await p.evaluate(() => [...document.querySelectorAll('.bu-chk')].slice(0, 6).forEach(b => b.click())); await p.waitForTimeout(1500); }
  for (let i = 0; i < 3; i++) { await p.evaluate(e => { const x = e === null ? document.querySelectorAll('.bu')[5] : document.querySelectorAll('.stn-img')[e]; scrollBy({ top: x.getBoundingClientRect().top - (e === null ? 40 : 0), behavior: 'instant' }); }, ere); await p.waitForTimeout(900); }
  if (ere === null) await p.evaluate(() => document.querySelectorAll('[class*=toast],[role=status]').forEach(x => x.style.visibility = 'hidden'));
  const b = await p.screenshot(); await c.close();
  return 'data:image/png;base64,' + b.toString('base64');
}
const css = `@font-face{font-family:B;font-weight:100 900;src:url(${data('fonts/bigshoulders-latin.woff2')})}
*{box-sizing:border-box;margin:0}body{background:#0e0e10}#z{position:relative;overflow:hidden;background:#0e0e10}
.b{position:absolute;overflow:hidden;background:#0e0e10}.t{position:absolute;top:0;overflow:hidden}.t img{position:absolute;max-width:none}.t i{position:absolute;left:0;right:0;bottom:0;border-top:4px solid #0e0e10}
.c{position:absolute;top:0;bottom:0;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:B;font-weight:900;text-transform:uppercase;white-space:nowrap;text-align:center;color:#fffdf7;line-height:.86}
.n{font-size:calc(88px*var(--k));margin-top:calc(26px*var(--k))}.o{font-size:calc(140px*var(--k));color:#f0c97c;margin-top:calc(4px*var(--k))}
.u{font-size:calc(34px*var(--k));line-height:1;color:#0e0e10;background:#fffdf7;padding:calc(7px*var(--k)) calc(22px*var(--k)) calc(6px*var(--k)) calc(16px*var(--k));clip-path:polygon(0 0,100% 0,calc(100% - 12px*var(--k)) 100%,0 100%);margin-top:calc(18px*var(--k));letter-spacing:.03em;text-transform:none}
.g{position:absolute;left:70px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;font-family:B;font-weight:900;text-transform:uppercase;color:#fffdf7;line-height:.86}
.g b{font-size:250px;color:#f0c97c;line-height:.8;margin-top:44px}.g .un{font-size:104px;margin-top:14px}.g .or{font-size:104px}.g .u{--k:1.25;margin-top:34px}
.e{position:absolute;width:306px;border:5px solid #fffdf7;border-radius:3px;background:#0e0e10}.e img{display:block;width:100%}
.v{position:absolute;display:flex;justify-content:center;gap:4px;left:0;right:0}.v i{width:22px;height:100%}.l i{flex:1}`;
const F = {
  x: { w: 1500, h: 500, corps: () => bande({ W: 1500, H: 500, centre: 590, pas: 122, biais: 26, rail: 16, k: 1, logo: 400 }) },
  youtube: { w: 2560, h: 1440, corps: () => {
    const l = LIGNES.map(c => `<i style="background:${c}"></i>`).join('');
    return `<div class="v" style="top:0;height:508px">${l}</div><div class="v" style="bottom:0;height:508px">${l}</div><div style="position:absolute;left:0;top:508px">${bande({ W: 2560, H: 424, centre: 580, pas: 140, biais: 24, rail: 16, k: .93, logo: 400 })}</div>`; } },
  'x-epingle': { w: 1600, h: 900, corps: () => {
    const l = LIGNES.map(c => `<i style="background:${c}"></i>`).join('');
    return `<div class="v l" style="left:566px;top:0;height:900px">${l}</div>
    <div class="g"><img src="${data('images/logo-chronologeek.webp')}" style="width:430px;margin-left:-8px"><b>19</b><span class="un">universes</span><span class="or">in order</span><p class="u">chronologeek.app</p></div>
    ${[[594, 150], [930, 60], [1266, 150]].map(([x, y], i) => `<div class="e" style="left:${x}px;top:${y}px"><img src="${E[i]}"></div>`).join('')}`; } },
};
fs.mkdirSync(S, { recursive: true });
const nav = await chromium.launch();
const E = await Promise.all([ecran(nav, 'starwars', 5), ecran(nav, 'marvel', null), ecran(nav, 'avatar', 0)]);
await Promise.all(Object.entries(F).map(async ([n, f]) => {
  const p = await nav.newPage({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: n === 'youtube' ? 1 : 2 });
  await p.setContent(`<style>${css}</style><div id="z" style="width:${f.w}px;height:${f.h}px">${f.corps()}</div>`);
  await p.evaluate(async () => { await document.fonts.ready; for (const i of document.querySelectorAll('.t img')) { await i.decode(); const b = i.parentNode, H = b.clientHeight - b.querySelector('i').offsetHeight, w = i.offsetWidth, h = i.offsetHeight;
    i.style.left = Math.max(b.clientWidth - w, Math.min(0, b.clientWidth / 2 - i.dataset.x * w)) + 'px'; i.style.top = Math.max(H - h, Math.min(0, H / 2 - i.dataset.y * h)) + 'px'; } });
  await p.locator('#z').screenshot({ path: path.join(S, `${n}.jpg`), type: 'jpeg', quality: 93 });
}));
await nav.close();
for (const n in F) console.log(n, Math.round(fs.statSync(path.join(S, n + '.jpg')).size / 1024) + ' Ko');
