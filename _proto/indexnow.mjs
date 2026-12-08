/* IndexNow — prévenir Bing (et Yandex, Seznam, Naver) qu'une page a changé.
 *
 * Google n'accepte plus qu'on le prévienne depuis 2023 : lui lit le plan du
 * site. Bing, lui, prend une liste d'adresses par IndexNow, et c'est son index
 * que lisent DuckDuckGo et les moteurs de réponse.
 *
 * Lancé par .github/workflows/indexnow.yml après chaque push sur main, une fois
 * GitHub Pages en ligne : jamais depuis publier.mjs, où les pages ne sont pas
 * encore servies — Bing viendrait lire l'ancienne version.
 *
 *   git diff --name-status A B | node _proto/indexnow.mjs   les pages changées
 *   node _proto/indexnow.mjs --plan                         tout sitemap.xml
 *   … --check                                               liste, n'envoie rien
 *
 * L'adresse soumise est la canonique de la page, lue dans le fichier : une page
 * en noindex ou dont la canonique désigne une autre page (widgets /embed/,
 * anciennes URL françaises en refresh) n'est pas envoyée. Une page supprimée
 * l'est, pour que Bing la retire.
 *
 * La clé est publique par nature : elle est servie à la racine, dans
 * <clé>.txt, et c'est ce fichier qui prouve que le site est à nous. Changer de
 * clé = renommer le fichier et changer CLE ci-dessous, ensemble. */

import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..');
const HOTE = 'chronologeek.app';
const CLE = 'e2b20f36dbee6819992c5982cf8f6cec';
const CHECK = process.argv.includes('--check');

if (!existsSync(join(RACINE, CLE + '.txt'))) {
  console.error(`IndexNow : ${CLE}.txt manque à la racine, rien n'est envoyé.`);
  process.exit(1);
}

/* Ce qui n'est jamais une page du site, quoi qu'en dise le fichier. */
const HORS = /^(_proto|promo|embed|images|data|node_modules|\.github)\//;

function depuisChemin(f) {
  const p = f.replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
  return `https://${HOTE}/${p}`;
}

function canonique(f) {
  const html = readFileSync(join(RACINE, f), 'utf8');
  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) return null;
  const m = html.match(/<link rel="canonical" href="([^"]+)"/);
  const propre = depuisChemin(f);
  if (!m) return null;
  /* Une canonique qui désigne une autre page : c'est cette autre page qui compte,
     et elle est soumise d'elle-même si elle a changé. */
  return m[1] === propre ? propre : null;
}

async function entree() {
  if (process.argv.includes('--plan')) {
    const plan = readFileSync(join(RACINE, 'sitemap.xml'), 'utf8');
    return [...plan.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  }
  let txt = '';
  for await (const c of process.stdin) txt += c;
  const urls = [];
  for (const ligne of txt.split(/\r?\n/)) {
    const cols = ligne.split('\t');
    if (cols.length < 2) continue;
    const etat = cols[0][0];
    const f = cols[cols.length - 1];
    if (!f.endsWith('.html') || HORS.test(f) || /(^|\/)404\.html$/.test(f)) continue;
    if (etat === 'D') { urls.push(depuisChemin(f)); continue; }
    /* Un renommage retire aussi l'ancienne adresse. */
    if (etat === 'R' && cols.length === 3 && cols[1].endsWith('.html') && !HORS.test(cols[1]))
      urls.push(depuisChemin(cols[1]));
    if (!existsSync(join(RACINE, f))) continue;
    const u = canonique(f);
    if (u) urls.push(u);
  }
  return urls;
}

const urls = [...new Set(await entree())];
console.log(`IndexNow : ${urls.length} adresse(s).`);
if (CHECK) { urls.slice(0, 40).forEach(u => console.log('  ' + u)); process.exit(0); }
if (!urls.length) process.exit(0);

/* 10 000 adresses au plus par envoi. */
for (let i = 0; i < urls.length; i += 10000) {
  const lot = urls.slice(i, i + 10000);
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOTE, key: CLE, keyLocation: `https://${HOTE}/${CLE}.txt`, urlList: lot })
  });
  /* 200 et 202 veulent dire reçu ; 422, une adresse hors du domaine ou une clé
     qui ne correspond pas ; 429, trop d'envois. */
  console.log(`  lot ${i / 10000 + 1} : ${lot.length} adresse(s) → HTTP ${r.status}`);
  if (r.status !== 200 && r.status !== 202) {
    console.error(await r.text().catch(() => ''));
    process.exit(1);
  }
}
