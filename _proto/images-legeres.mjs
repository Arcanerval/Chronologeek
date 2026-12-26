/* images-legeres.mjs — les pages demandent l'image à la taille où elle s'affiche.

   Mesuré le 22 décembre 2026 : une page de timeline envoyait 1 à 1,7 Mo d'images à
   un téléphone, la bannière en 1 920 px et **toutes** les plaques d'ère d'un coup,
   jusqu'à 50 000 px sous l'écran, un fond CSS ne sachant pas attendre. En 4G lente
   le décor du haut arrivait au bout de 9 s chez Marvel.

   `images-legeres.py` fabrique les fichiers (`images/p`, `m`, `h`) et tient le
   registre ; ici on ne fait que poser les adresses, à la publication. Les sources
   nomment toujours l'original. Une image absente du registre garde son adresse. */

import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Une image neuve ou remplacée reçoit ses versions légères avant qu'on lise le
// registre. Sur GitHub Actions, sans Pillow, on se contente de ce qui est versionné.
if (!process.env.CI) spawnSync('py', [fileURLToPath(new URL('./images-legeres.py', import.meta.url))], { stdio: 'inherit' });

let REG = {};
try { REG = JSON.parse(readFileSync(new URL('./images-legeres.json', import.meta.url), 'utf8')); } catch (_) {}
const nomDe = u => (/^\/images\/([\w.-]+)\.webp$/.exec(u) || [])[1];
const a = (u, v) => { const n = nomDe(u); return !!(n && REG[n] && REG[n].v && REG[n].v.includes(v)); };

export const version = (u, v) => a(u, v) ? `/images/${v}/${nomDe(u)}.webp` : u;
// L'original reste au choix du navigateur : un très grand écran le prendra.
export const srcset = (u, tailles) => a(u, 'p')
  ? ` srcset="${version(u, 'p')} 400w, ${u} 760w" sizes="${tailles}"` : '';

// la taille vraiment affichée : plus petite, la vignette partait d'abord, puis `net()` (cinema.js) reprenait l'original
export const TAILLES = '(max-width:720px) 40vw, 500px';

/* Dans la page, les mêmes choix, pour ce que le script écrit. Ne voyagent que
   les plaques qui ont une version (89, les données d'une page en nomment aussi), les
   fonds cités par la page, et les images qui n'ont pas de vignette. */
function aide(html) {
  const noms = new Set([...html.matchAll(/\/images\/([\w.-]+)\.webp/g)].map(m => m[1]));
  const liste = (v, l) => '|' + l.filter(n => REG[n].v && REG[n].v.includes(v)).join('|') + '|';
  const sansP = '|' + (REG._sans || []).join('|') + '|';
  return '<script>(function(){var R=/^\\/images\\/([\\w.-]+)\\.webp$/,S=' + JSON.stringify(sansP) + ',M=' + JSON.stringify(html.includes('CG_M(') ? liste('m', Object.keys(REG)) : '') +
    ',H=' + JSON.stringify(html.includes('CG_H(') ? liste('h', [...noms].filter(n => REG[n])) : '') + ';function n(u,l){var m=R.exec(u||"");return m&&l.indexOf("|"+m[1]+"|")>-1?m[1]:""}' +
    'window.CG_P=function(u){var m=R.exec(u||"");return m&&!n(u,S)?\' srcset="/images/p/\'+m[1]+\'.webp 400w, \'+u+\' 760w" sizes="' + TAILLES + '"\':""};' +
    'window.CG_M=function(u){var k=n(u,M);return k?"/images/m/"+k+".webp":u};' +
    'window.CG_H=function(u){var k=n(u,H);return k&&matchMedia("(max-width:480px) and (orientation:portrait)").matches?"/images/h/"+k+".webp":u}})()</script>';
}

// plein écran, donc l'original d'emblée : la version `m` partait pour rien avant lui
const PLAQUE = (cond, url) => `'<span class="stn-img" aria-hidden="true">'+${cond}'<img src="'+${url}+'" alt="" loading="lazy" decoding="async"/>'`;
const GABARITS = [
  // la vignette d'une œuvre
  [`'<img src="'+e.img+'" alt="'`, `'<img src="'+e.img+'"'+CG_P(e.img)+' alt="'`],
  // la plaque d'une ère : un fond CSS part tout de suite, une <img> sait attendre
  [`'<span class="stn-img" aria-hidden="true"'+(art?' style="background-image:url('+art+')"':'')+'></span>'`, PLAQUE('(art?', 'art') + `:'')+'</span>'`],
  [`(e.art?'<span class="stn-img" aria-hidden="true" style="background-image:url('+e.art+')"></span>':'')`, `(e.art?` + PLAQUE('', 'e.art') + `+'</span>':'')`],
  [`'<span class="stn-img" aria-hidden="true" style="background-image:url('+ARTS[era.rg!=null?era.rg:i]+')"></span>'`, PLAQUE('', 'ARTS[era.rg!=null?era.rg:i]') + `+'</span>'`],
  // Nouveautés
  [`'<span class="vig"><img src="'+esc(src)+'"`, `'<span class="vig"><img src="'+esc(src)+'"'+CG_P(src)+'`],
  [`return '<img src="'+esc(p)+'" alt=""`, `return '<img src="'+esc(p)+'"'+CG_P(p)+' alt=""`],
  // le fond tournant de l'accueil
  [`l.style.backgroundImage='url('+U[i].img+')'`, `l.style.backgroundImage='url('+CG_H(U[i].img)+')'`],
];
const PLAQUE_CSS = '.stn-img>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%}';

export function alleger(html) {
  let n = 0;
  for (const [de, vers] of GABARITS) if (html.includes(de)) { html = html.split(de).join(vers); n++; }
  html = html.replace(/(<span class="tl-img"><img src=")([^"]+)"/g, (_, t, u) => t + version(u, 'm') + '"');
  // la bannière : c'est la dernière règle écrite qui vaut
  const fonds = [...html.matchAll(/\.ln-bg\{[^}]*url\((\/images\/[^)]+)\)/g)].map(m => m[1]);
  const fond = fonds.length ? fonds[fonds.length - 1] : '', h = fond && version(fond, 'h');
  let css = html.includes('<span class="stn-img" aria-hidden="true">') ? PLAQUE_CSS : '';
  if (h && h !== fond) css += `@media(max-width:480px) and (orientation:portrait){.ln-bg{background-image:url(${h})}}`;
  // les pages préchargent déjà leur bannière : chaque écran ne doit prendre que la sienne
  if (h && h !== fond) {
    const lien = `<link rel="preload" as="image" href="${fond}"/>`;
    if (html.split(lien).length !== 2) throw new Error(`préchargement de ${fond} introuvable`);
    html = html.replace(lien, () => `<link rel="preload" as="image" href="${h}" media="(max-width:480px) and (orientation:portrait)" fetchpriority="high"/>` +
      `<link rel="preload" as="image" href="${fond}" media="(min-width:480.02px),(orientation:landscape)"/>`);
  }
  if (css) html = html.replace(/<\/head>/i, () => `<style>${css}</style>\n</head>`);
  if (n) html = html.replace(/<\/head>/i, () => aide(html) + '\n</head>');
  return html;
}
