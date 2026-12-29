#!/usr/bin/env node
/* verifier.mjs — ouvre les pages publiées dans un vrai navigateur et sort en
   erreur sur tout ce qui casse sans le dire.

   C'est le mode de défaillance propre à ce dépôt : le fichier se charge, la
   console reste vide, et la page est fausse — « undefined » dans la barre de
   reprise, une image morte, une ancre que le JS ne pose plus. Aucune lecture
   de fichier ne le voit, la moitié du contenu étant écrite au chargement.
   Ce script charge donc chaque page comme un visiteur, à deux largeurs, et
   relève ce que le DOM dit.

     node _proto/verifier.mjs              toutes les pages
     node _proto/verifier.mjs starwars dc  seulement les URL qui contiennent ces mots

   `publier.mjs` l'appelle à la fin, hors GitHub Actions (pas de navigateur
   là-bas). Il sert le site lui-même, avec le même mappage que `serveur.py`
   — les URL sans extension —, sur un port libre : rien à lancer à côté.

   Ce qui est vérifié, page par page :
     · aucune erreur JS, ni dans la console ni non rattrapée ;
     · aucune ressource du site en 404 (une ressource extérieure qui échoue
       n'est qu'un avertissement : TMDB n'est pas à nous) ;
     · aucune image locale morte (`naturalWidth === 0`), lazy comprises ;
     · ni « undefined », ni « NaN », ni « [object Object] » dans le texte,
       replié ou non ;
     · un seul h1 ;
     · le pré-rendu remplacé par le rendu du JS (`.pr` disparu) ;
     · chaque ancre de l'`ItemList` présente dans le DOM ;
     · le service worker installé (PRECACHE complet) ;
     · aucun contenu coupé par le bord de l'écran, à 1366 et à 375 px ;
     · les chiffres et le billet du HTML servi disent ce que le script écrit ;
     · la place réservée au plan est bien sa hauteur ;
     · aucun identifiant porté par deux éléments ;
     · aucun lien, bouton ou carte écrasé à zéro pixel de large ;
     · aucun mot plus large que sa case, posé sur la voisine ;
     · aucun `:hover` hors d'une règle réservée à la souris ;
     · tout lien interne mène à un fichier qui existe. */

import { chromium } from 'playwright-core';
import { noms } from './cadrages.mjs';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ICI = dirname(fileURLToPath(import.meta.url));
const RACINE = dirname(ICI);
const CADREES_ = noms();
const FILTRES = process.argv.slice(2).filter(a => !a.startsWith('--'));

/* ── Les URL, lues dans ROUTES de publier.mjs ─────────────────────────── */

function urlsDeRoutes() {
  const src = readFileSync(join(ICI, 'publier.mjs'), 'utf8');
  const debut = src.indexOf('const ROUTES');
  const bloc = src.slice(debut, src.indexOf('\n];', debut));
  const urls = [...bloc.matchAll(/url:\s*'([^']+)'/g)].map(m => m[1]);
  if (!urls.length) throw new Error('ROUTES illisible dans publier.mjs');
  /* Le portugais n'est pas écrit dans ROUTES : publier.mjs le tire de
     l'espagnol (`versPt`). On refait le même geste. */
  const SLUGS_PT = { expedientes: 'dossies', novedades: 'novidades', proximamente: 'em-breve' };
  for (const u of urls.filter(u => u.startsWith('/es/'))) {
    urls.push(u.replace(/^\/es\//, '/pt/').replace(/expedientes|novedades|proximamente/, m => SLUGS_PT[m]));
  }
  /* Les pages de ligne de DC et DC Animation (`LIGNES`, 15 novembre 2026) :
     une par langue, à la racine de chacune. */
  const dL = src.indexOf('const LIGNES');
  const blocL = dL < 0 ? '' : src.slice(dL, src.indexOf('\n];', dL));
  for (const m of blocL.matchAll(/slug:\s*'([^']+)'/g))
    for (const pre of ['/', '/fr/', '/es/', '/pt/']) urls.push(pre + m[1]);
  return urls;
}

/* ── Le serveur, au mappage de GitHub Pages ───────────────────────────── */

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.xml': 'application/xml',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.avif': 'image/avif',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.webmanifest': 'application/manifest+json', '.ics': 'text/calendar',
};

/* Le chemin d'URL → le fichier que GitHub Pages servirait, ou null. */
function fichierDe(chemin) {
  let p;
  try { p = decodeURIComponent(chemin.split(/[?#]/)[0]); } catch { return null; }
  const abs = normalize(join(RACINE, p));
  if (!abs.startsWith(RACINE)) return null;
  if (existsSync(abs) && statSync(abs).isDirectory()) {
    const idx = join(abs, 'index.html');
    return existsSync(idx) ? idx : null;
  }
  if (existsSync(abs)) return abs;
  if (!extname(abs) && existsSync(abs + '.html')) return abs + '.html';
  return null;
}

function serveur() {
  const srv = createServer((req, res) => {
    const f = fichierDe(req.url);
    if (!f) { res.writeHead(404); res.end('404'); return; }
    res.writeHead(200, {
      'Content-Type': TYPES[extname(f).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(readFileSync(f));
  });
  return new Promise(ok => srv.listen(0, '127.0.0.1', () => ok(srv)));
}

/* ── Ce qui se mesure dans la page ────────────────────────────────────── */

/* Exécuté dans le navigateur. Rend une liste de problèmes, et la liste des
   liens internes à contrôler côté disque. */
async function relever({ largeur, CADREES }) {
  const P = [];
  const ici = location.origin;

  // Les images lazy ne sont demandées qu'à l'écran : on les force, puis on
  // attend qu'elles aient répondu, bien ou mal.
  const imgs = [...document.images].filter(i => i.getAttribute('src'));
  imgs.forEach(i => { i.loading = 'eager'; });
  await Promise.race([
    Promise.all(imgs.map(i => i.complete ? 0 : new Promise(r => {
      i.addEventListener('load', r, { once: true });
      i.addEventListener('error', r, { once: true });
    }))),
    new Promise(r => setTimeout(r, 15000)),
  ]);
  const mortes = imgs.filter(i => i.complete && i.naturalWidth === 0);
  for (const i of mortes) {
    const src = i.currentSrc || i.src;
    P.push({ grave: src.startsWith(ici), quoi: 'image morte : ' + src.replace(ici, '') });
  }

  /* Une bannière d'ère sans cadrage : au téléphone, le personnage sort de l'écran. */
  for (const n of new Set(imgs.filter(i => i.closest('.stn-img')).map(i => i.getAttribute('src')).map(u => /^https:/.test(u) ? u : (/([\w.-]+)\.webp/.exec(u) || [])[1])))
    if (n && !CADREES.includes(n)) P.push({ grave: true, quoi: `bannière d'ère sans cadrage : node _proto/cadrages.mjs ${n} <0-100>` });

  // Le texte, replié compris : innerText ignore les <details> fermés, on y
  // ajoute leur textContent sans les ouvrir (l'ouverture déclenche TMDB).
  const morceaux = [document.body.innerText];
  document.querySelectorAll('details:not([open])').forEach(d => {
    const c = d.cloneNode(true);
    c.querySelectorAll('script,style,template').forEach(n => n.remove());
    morceaux.push(c.textContent);
  });
  const texte = morceaux.join('\n');
  for (const mot of ['undefined', 'NaN', '[object Object]']) {
    const re = new RegExp('(^|[^\\w])' + mot.replace(/[[\]]/g, '\\$&') + '(?![\\w])', 'g');
    const n = (texte.match(re) || []).length;
    if (n) {
      const i = texte.search(re);
      const autour = texte.slice(Math.max(0, i - 40), i + mot.length + 40).replace(/\s+/g, ' ').trim();
      P.push({ grave: true, quoi: `« ${mot} » ×${n} dans le texte — …${autour}…` });
    }
  }

  const h1 = document.querySelectorAll('h1').length;
  if (h1 !== 1) P.push({ grave: true, quoi: `${h1} h1 au lieu d'un` });

  if (document.querySelector('#timeline .pr')) {
    P.push({ grave: true, quoi: 'le pré-rendu est resté : le JS n\'a pas rendu la timeline' });
  }

  // Les ancres que le JSON-LD promet aux moteurs.
  let ancres = 0;
  const manquantes = [];
  for (const s of document.querySelectorAll('script[type="application/ld+json"]')) {
    let d; try { d = JSON.parse(s.textContent); } catch { P.push({ grave: true, quoi: 'JSON-LD illisible' }); continue; }
    for (const b of [].concat(d)) {
      if (b['@type'] !== 'ItemList') continue;
      for (const el of b.itemListElement || []) {
        const url = (el.item && el.item.url) || el.url || '';
        const h = url.indexOf('#');
        if (h < 0) continue;
        ancres++;
        const id = decodeURIComponent(url.slice(h + 1));
        if (!document.getElementById(id)) manquantes.push(id);
      }
    }
  }
  if (manquantes.length) {
    P.push({ grave: true, quoi: `${manquantes.length}/${ancres} ancre(s) de l'ItemList absente(s) du DOM : ` +
      manquantes.slice(0, 6).join(', ') + (manquantes.length > 6 ? '…' : '') });
  }

  // Le service worker : `addAll` est tout ou rien, et un seul fichier de
  // PRECACHE absent fait échouer l'installation sans un mot.
  if ('serviceWorker' in navigator) {
    const sw = await Promise.race([
      navigator.serviceWorker.ready.then(() => true),
      new Promise(r => setTimeout(() => r(false), 40000)),  // 160 fichiers à mettre en cache, trois navigateurs de front
    ]);
    if (!sw) P.push({ grave: true, quoi: 'service worker non installé (un fichier de PRECACHE manque ?)' });
  }

  // Les chiffres servis contre les chiffres écrits. Le JS repasse sur la bande,
  // le HUD et le billet : un HTML resté à « 63 arrêts » ne se voit donc jamais à
  // l'écran, mais c'est lui que lisent les moteurs, et lui qui s'affiche d'abord.
  if (document.getElementById('s-tot')) {
    const servi = new DOMParser().parseFromString(await (await fetch(location.pathname)).text(), 'text/html');
    const dit = doc => [
      ...[...doc.querySelectorAll('.ln-board .s')].map(c => c.hidden ? '' : c.textContent),
      ...['k-tot', 'k-time', 'k-left', 'fcount', 't-k', 't-nm', 't-st'].map(i => (doc.getElementById(i) || {}).textContent || ''),
    ].map(t => t.replace(/\s+/g, ' ').trim());
    const a = dit(servi), b = dit(document);
    const faux = b.map((t, i) => t === a[i] ? '' : `« ${a[i]} » servi, « ${t} » à l'écran`).filter(Boolean);
    if (faux.length) P.push({ grave: true, quoi: 'HTML servi périmé (decomptes.mjs) : ' + faux.join(' ; ') });
  }

  // La place réservée au plan (`plans.json`) contre sa vraie hauteur.
  const plan = document.querySelector('#ln-map');
  if (plan && plan.querySelector('svg')) {
    const vide = plan.cloneNode(false);
    vide.removeAttribute('style');
    plan.after(vide);
    const ecart = Math.round(plan.offsetHeight - vide.offsetHeight);
    vide.remove();
    if (Math.abs(ecart) > 6) P.push({ grave: true, quoi: `la place du plan est fausse de ${ecart} px : ` +
      'relancer `node _proto/mesurer-plans.mjs`, puis publier' });
  }

  // Un `:hover` hors d'une règle réservée à la souris reste collé sous le doigt
  // (`tactile.mjs`). On lit les feuilles telles que le navigateur les tient, CSS
  // posé par les scripts compris.
  const colles = new Set();
  const lire = (regles, souris) => { for (const r of regles) {
    if (r.selectorText && !souris && r.selectorText.includes(':hover')) colles.add(r.selectorText);
    else if (r.cssRules && !r.selectorText) lire(r.cssRules, souris || /hover:\s*hover/.test(r.conditionText || ''));
  } };
  for (const f of document.styleSheets) { try { lire(f.cssRules, false); } catch (_) {} }
  if (colles.size) P.push({ grave: true, quoi: 'survol non réservé à la souris : ' + [...colles].slice(0, 4).join(' | ') });

  // Le débordement. `html` porte `overflow-x:clip` : un élément trop large ne
  // fait plus défiler la page, il est coupé — sans barre, sans un mot. On
  // cherche donc le contenu réel (texte, image, bouton, champ) qui sort de
  // l'écran sans être dans un conteneur qui le rogne ou le fait défiler.
  const W = window.innerWidth;
  const rogne = n => {
    for (let a = n.parentElement; a && a !== document.body; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (/hidden|clip|auto|scroll/.test(cs.overflowX)) return true;
      if (cs.position === 'fixed') return true;           // tiroir, barre, dialogue
      if (cs.display === 'none' || cs.visibility === 'hidden') return true;
    }
    return false;
  };
  const coupes = [];
  for (const n of document.body.querySelectorAll('*')) {
    const contenu = /^(IMG|BUTTON|INPUT|SELECT|TEXTAREA|VIDEO)$/.test(n.tagName) ||
      [...n.childNodes].some(c => c.nodeType === 3 && c.textContent.trim());
    if (!contenu) continue;
    const r = n.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    // À cheval sur un bord : visible en partie, coupé pour le reste. Ce qui est
    // entièrement dehors est voulu — liens d'évitement à −10 000 px, tiroirs.
    const aCheval = (r.right > W + 1 && r.left < W - 1) || (r.left < -1 && r.right > 1);
    if (!aCheval) continue;
    const cs = getComputedStyle(n);
    if (cs.visibility === 'hidden' || cs.position === 'fixed' || +cs.opacity === 0) continue;
    if (n.closest('[aria-hidden="true"],[hidden],.sr-only,.visually-hidden')) continue;
    if (rogne(n)) continue;
    coupes.push(n);
  }
  if (coupes.length) {
    const nom = n => n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') +
      (n.classList.length ? '.' + [...n.classList].join('.') : '');
    const pire = coupes.reduce((m, n) => n.getBoundingClientRect().right > m.getBoundingClientRect().right ? n : m);
    const dep = Math.round(pire.getBoundingClientRect().right - W);
    P.push({ grave: true, quoi: `${coupes.length} élément(s) coupé(s) par le bord à ${largeur} px — ` +
      `${nom(pire)} dépasse de ${dep} px (« ${(pire.textContent || pire.alt || '').trim().slice(0, 40)} »)` });
  }

  // Deux éléments au même id : l'ancre, l'étiquette et le filtre n'en voient
  // qu'un. Pokémon en avait 24, une œuvre y ayant un arrêt par timeline.
  const vusId = new Set(), doublesId = new Set();
  for (const e of document.querySelectorAll('[id]')) { if (e.closest('svg')) continue; if (vusId.has(e.id)) doublesId.add(e.id); vusId.add(e.id); }
  if (doublesId.size) P.push({ grave: true, quoi: `${doublesId.size} identifiant(s) en double : ` + [...doublesId].slice(0, 4).join(', ') });

  // L'écrasé. Une colonne de grille tombée à 0 px garde ses cartes, hautes et
  // invisibles : l'accueil mobile a caché une timeline sur deux du 21 au 22
  // décembre 2026, et ce contrôle sautait tout ce qui n'avait pas de largeur.
  const signe = n => n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') + (n.classList.length ? '.' + [...n.classList].join('.') : '') +
    ` (« ${(n.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30)} »)`;
  const visible = n => n.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !n.closest('[aria-hidden="true"]');
  const ecrases = [...document.body.querySelectorAll('a,button,summary,h1,h2,h3,li,article')].filter(n => {
    if (n.closest('svg') || !n.textContent.trim()) return false;
    const r = n.getBoundingClientRect();
    return r.width < 4 && r.height > 12 && getComputedStyle(n).display !== 'inline' && visible(n);
  });
  if (ecrases.length) P.push({ grave: true, quoi: `${ecrases.length} élément(s) écrasé(s) à ${largeur} px : ` + ecrases.slice(0, 3).map(signe).join(', ') });

  // Le mot qui sort de sa case : `nowrap` dans un bloc trop étroit, il se pose
  // sur le voisin (« AUJOURD’HUI » d'À venir, sur un téléphone).
  const sortis = [...document.body.querySelectorAll('b,span,strong,em,p,div,button,a')].filter(n => {
    if (n.scrollWidth <= n.clientWidth + 2 || n.clientWidth < 4 || n.closest('svg')) return false;
    if (![...n.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())) return false;
    const cs = getComputedStyle(n);
    if (cs.overflowX !== 'visible' || cs.display === 'inline' || cs.position === 'absolute' || !visible(n)) return false;
    const g = document.createRange(); g.selectNodeContents(n);
    return g.getBoundingClientRect().right > n.parentElement.getBoundingClientRect().right + 2;
  });
  if (sortis.length) P.push({ grave: true, quoi: `${sortis.length} mot(s) plus large(s) que leur case à ${largeur} px : ` + sortis.slice(0, 3).map(signe).join(', ') });

  // Un <a> de SVG porte un `href` objet : on lit l'attribut.
  const liens = [...new Set([...document.querySelectorAll('a[href]')]
    .map(a => { try { return new URL(a.getAttribute('href'), location.href).href; } catch { return ''; } })
    .filter(h => h.startsWith(ici))
    .map(h => h.slice(ici.length).split('#')[0]).filter(Boolean))];

  return { P, liens, ancres };
}

/* ── Une page, à une largeur ──────────────────────────────────────────── */

const LARGEURS = [{ nom: 'bureau', width: 1366, height: 900 }, { nom: 'mobile', width: 375, height: 812 }];

async function verifier(nav, base, url, vue) {
  const ctx = await nav.newContext({
    viewport: { width: vue.width, height: vue.height },
    ...(vue.nom === 'mobile' ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : {}),
  });
  // La mesure d'audience ne doit pas compter nos passages.
  await ctx.route(/goatcounter/, r => r.abort());
  const page = await ctx.newPage();
  const P = [];
  page.on('pageerror', e => P.push({ grave: true, quoi: 'erreur JS : ' + String(e.message || e).split('\n')[0] }));
  page.on('console', m => {
    if (m.type() !== 'error') return;
    const t = m.text();
    if (/^Failed to load resource/.test(t)) return;   // relevé par la réponse, avec son URL
    P.push({ grave: true, quoi: 'console : ' + t.split('\n')[0].slice(0, 200) });
  });
  page.on('response', r => {
    if (r.status() < 400) return;
    const u = r.url();
    const local = u.startsWith(base);
    P.push({ grave: local, quoi: `${r.status()} sur ${local ? u.slice(base.length) : u}` });
  });
  page.on('requestfailed', r => {
    const u = r.url();
    if (/goatcounter/.test(u)) return;
    const local = u.startsWith(base);
    P.push({ grave: local, quoi: `requête échouée (${r.failure()?.errorText}) : ${local ? u.slice(base.length) : u}` });
  });

  let res = { liens: [], ancres: 0 };
  try {
    await page.goto(base + url, { waitUntil: 'load', timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(400);
    res = await page.evaluate(relever, { largeur: vue.width, CADREES: CADREES_ });
    P.push(...res.P);
  } catch (e) {
    P.push({ grave: true, quoi: 'chargement impossible : ' + String(e.message).split('\n')[0] });
  }
  await ctx.close();
  return { url, vue: vue.nom, P, liens: res.liens, ancres: res.ancres };
}

/* ── Le tout ──────────────────────────────────────────────────────────── */

async function main() {
  let urls = urlsDeRoutes();
  /* Les pages d'œuvres sont plus de mille : `publier.mjs` les contrôle toutes en
     lecture, et on en ouvre ici la première de chaque univers, dans chaque langue. */
  for (const base of ['works', 'fr/oeuvres', 'es/obras', 'pt/obras']) {
    const dossier = join(RACINE, base);
    if (!existsSync(dossier)) continue;
    for (const u of readdirSync(dossier, { withFileTypes: true }).filter(d => d.isDirectory())) {
      const f = readdirSync(join(dossier, u.name)).find(n => n.endsWith('.html'));
      if (f) urls.push(`/${base}/${u.name}/${f.replace(/\.html$/, '')}`);
    }
  }
  if (FILTRES.length) urls = urls.filter(u => FILTRES.some(f => f === 'accueil' ? /^\/(\w\w\/)?$/.test(u) : u.includes(f)));
  // `--part=2/3` : le deuxième tiers des pages, pour en lancer trois de front
  const part = (process.argv.find(x => x.startsWith('--part=')) || '').match(/(\d+)\/(\d+)/);
  if (part) urls = urls.filter((_, i) => i % part[2] === part[1] - 1);
  if (!urls.length) { console.error('aucune page ne correspond'); process.exit(1); }

  const srv = await serveur();
  const base = `http://127.0.0.1:${srv.address().port}`;
  let nav;
  try { nav = await chromium.launch(); }
  catch (e) {
    srv.close();
    console.error('Chromium introuvable : `npx playwright install chromium`, puis relancer.');
    process.exit(2);
  }

  const t0 = Date.now();
  const taches = urls.flatMap(u => LARGEURS.map(v => [u, v]));
  const resultats = [];
  let i = 0;
  const ouvrier = async () => {
    while (i < taches.length) {
      const [u, v] = taches[i++];
      resultats.push(await verifier(nav, base, u, v));
    }
  };
  await Promise.all(Array.from({ length: 4 }, ouvrier));
  await nav.close();
  srv.close();

  // Les liens internes, contrôlés une fois chacun sur le disque.
  const liens = new Map();
  for (const r of resultats) for (const l of r.liens) {
    if (!liens.has(l)) liens.set(l, new Set());
    liens.get(l).add(r.url);
  }
  const morts = [...liens].filter(([l]) => !fichierDe(l));

  // Le rapport, une ligne par problème, les deux largeurs fusionnées quand
  // elles disent la même chose.
  let graves = 0, avert = 0;
  const parPage = new Map();
  for (const r of resultats) {
    if (!parPage.has(r.url)) parPage.set(r.url, new Map());
    const m = parPage.get(r.url);
    for (const p of r.P) {
      const k = (p.grave ? '!' : '?') + p.quoi;
      if (!m.has(k)) m.set(k, new Set());
      m.get(k).add(r.vue);
    }
  }
  console.log('— vérification au navigateur —\n');
  for (const u of urls) {
    const m = parPage.get(u);
    const anc = Math.max(...resultats.filter(r => r.url === u).map(r => r.ancres));
    const g = [...m.keys()].filter(k => k[0] === '!').length;
    console.log(`  ${g ? '✗' : '✓'} ${u.padEnd(26)}${anc ? `${anc} ancres` : ''}`);
    for (const [k, vues] of m) {
      const largeurs = vues.size === LARGEURS.length ? '' : ` [${[...vues].join(', ')}]`;
      if (k[0] === '!') { graves++; console.log(`      · ${k.slice(1)}${largeurs}`); }
      else { avert++; if (process.argv.includes('--tout')) console.log(`      ~ ${k.slice(1)}${largeurs}`); }
    }
  }
  for (const [l, depuis] of morts) {
    graves++;
    console.log(`  ✗ lien mort ${l}  (depuis ${[...depuis].slice(0, 3).join(', ')})`);
  }

  const s = ((Date.now() - t0) / 1000).toFixed(0);
  console.log(`\n  ${urls.length} pages × ${LARGEURS.length} largeurs, ${liens.size} liens internes, ${s} s.`);
  if (avert) console.log(`  ${avert} avertissement(s) sur des ressources extérieures (--tout pour les voir).`);
  if (graves) { console.error(`  ${graves} PROBLÈME(S).`); process.exit(1); }
  console.log('  Aucun problème.');
}

export { serveur, urlsDeRoutes };

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main().catch(e => { console.error(e.stack || e); process.exit(1); });
