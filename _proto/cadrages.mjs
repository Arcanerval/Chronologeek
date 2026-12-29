/* cadrages.mjs — au téléphone, une bannière d'ère se centre sur son personnage.

   L'écran est en hauteur : d'une image large il ne montre qu'une bande, le quart
   d'un 16/9. Centrée d'office, elle tombait à côté de Katara, Toph et Zuko
   (Niko, 29 décembre 2026). `cadrages.json` dit donc où regarder :

       "bookonewater": [21, "a1b2c3d4e5"]
                        │    └ empreinte du fichier : image remplacée, cadrage à revoir
                        └ `object-position` horizontal, en %

   Poser ou revoir un cadrage, où 24 est la place du personnage dans la LARGEUR de
   l'image (0 à gauche, 100 à droite) :

       node _proto/cadrages.mjs bookonewater 24

   Un écran large montre l'image entière en largeur : la valeur n'y change rien.
   `publier.mjs` refuse une empreinte périmée, `verifier.mjs` une bannière sans cadrage.
   Il n'ouvre que le parcours par défaut ; pour tous les autres, serveur 8951 lancé :

       node _proto/cadrages.mjs --parcours

   Une image d'un autre site (RAWG) se nomme par son adresse, sa ligne n'a pas d'empreinte. */

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TABLE = new URL('./cadrages.json', import.meta.url);
const image = n => new URL(`../images/${n}.webp`, import.meta.url);
const lire = () => JSON.parse(readFileSync(TABLE, 'utf8'));
const empreinte = n => createHash('md5').update(readFileSync(image(n))).digest('hex').slice(0, 10);
const TEL = 390 / 844;
const dehors = n => /^https:/.test(n);
/* le nom d'une image dans la table, d'après son `src` ; la même règle dans `verifier.mjs` */
const nomDe = u => dehors(u) ? u : (/([\w.-]+)\.webp/.exec(u) || [])[1];

/* La variable est lue par `.stn-img img` (c.css, b.css, lignes.css) et `.f-dec` (fiche.css). */
export const css = () => Object.entries(lire()).filter(([, [x]]) => x !== 50)
  .map(([n, [x]]) => `:is(.stn-img img,.f-dec)${dehors(n) ? `[src="${n}"]` : `[src*="/${n}.webp"]`}{--cx:${x}%}`).join('\n') + '\n';

export const defauts = () => Object.entries(lire()).flatMap(([n, [, e]]) => dehors(n) ? [] :
  !existsSync(image(n)) ? [`cadrages.json : images/${n}.webp n'existe plus, retirer sa ligne`]
    : empreinte(n) !== e ? [`images/${n}.webp a changé : revoir son cadrage (node _proto/cadrages.mjs ${n} <0-100>)`] : []);

export const noms = () => Object.keys(lire());

/* Chaque univers, chaque parcours, au téléphone : les bannières sans ligne. */
async function parcours() {
  const { chromium } = await import('playwright-core');
  const connus = new Set(noms()), taches = [], manquent = new Map();
  for (const f of readdirSync(new URL('../works/lignes', import.meta.url)).filter(f => /-en\.json$/.test(f))) {
    const r = f.slice(0, -8), src = readFileSync(new URL(`../${r}.html`, import.meta.url), 'utf8');
    const m = (/MODES\s*=\s*\{([\s\S]*?)\}\s*;/.exec(src) || [])[1] || '';
    for (const h of new Set(['first', 'rewatch', 'release', ...[...m.matchAll(/(?:^|[,{\s])["']?(\w+)["']?\s*:/g)].map(x => x[1])])) taches.push([r, h]);
  }
  const n = taches.length, nav = await chromium.launch();
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let t; (t = taches.pop());) {
      const c = await nav.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, serviceWorkers: 'block' }), p = await c.newPage();
      await p.goto(`http://localhost:8951/${t[0]}#${t[1]}`);
      await p.waitForSelector('.stn-img img', { state: 'attached' });
      await p.waitForTimeout(500);
      for (const u of await p.evaluate(() => [...document.querySelectorAll('.stn-img img')].map(i => i.getAttribute('src'))))
        if (!connus.has(nomDe(u))) manquent.set(nomDe(u), t.join('#'));
      await c.close();
    }
  }));
  await nav.close();
  console.log(manquent.size ? [...manquent].map(([a, b]) => `sans cadrage : ${a} (${b})`).join('\n') : `${n} parcours, toutes les bannières sont cadrées`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [n, v] = process.argv.slice(2), f = +v;
  if (n === '--parcours') { await parcours(); process.exit(); }
  if (!n) { console.log(defauts().join('\n') || `${noms().length} cadrages à jour`); process.exit(); }
  if (!dehors(n) && !existsSync(image(n)) || v === undefined || !(f >= 0 && f <= 100)) { console.error('node _proto/cadrages.mjs <image sans .webp> <0-100>'); process.exit(1); }
  if (dehors(n)) { console.error('image d\'un autre site : écrire sa ligne à la main dans cadrages.json'); process.exit(1); }
  const t = spawnSync('py', ['-c', 'import sys;from PIL import Image;print(*Image.open(sys.argv[1]).size)', fileURLToPath(image(n))], { encoding: 'utf8' });
  const [l, h] = t.stdout.trim().split(' ').map(Number), r = l / h;
  const x = r <= TEL ? 50 : Math.round(100 * Math.max(0, Math.min(1, (f / 100 * r - TEL / 2) / (r - TEL))));
  const table = { ...lire(), [n]: [x, empreinte(n)] };
  writeFileSync(TABLE, '{\n' + Object.keys(table).sort().map(k => `${JSON.stringify(k)}: ${JSON.stringify(table[k])}`).join(',\n') + '\n}\n');
  console.log(`${n} : ${x} %`);
}
