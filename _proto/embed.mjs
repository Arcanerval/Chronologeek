// embed.mjs — les timelines à intégrer, `/embed/<langue>/<route>`.
//
// Posé le 28 novembre 2026, demandé par Niko. Un blog, un wiki ou un forum qui
// explique « dans quel ordre regarder » colle la ligne dans son article plutôt
// que de la recopier. Le code donné par le bouton « Intégrer » (`e-app.js`)
// porte l'iframe **et un lien en clair** vers la timeline : c'est ce lien-là
// qui compte pour le référencement, une iframe seule ne vaut presque rien.
//
// - **Une page autonome par univers et par langue**, sans `app.js`, sans
//   service worker ni compteur : les arrêts sont posés en JSON dans la page,
//   et un script d'une trentaine de lignes les dessine selon l'adresse —
//   `?o=release` (ordre de sortie, s'il existe), `?n=must` ou `?n=important`
//   (niveau), `?theme=clair`, `?ligne=arrowverse` (une seule timeline d'un réseau).
// - **`noindex`, et la canonique sur la timeline** : ce sont des doublons.
// - **Les encres des stations sont relues dans la page publiée** (`--eraN`),
//   et les branches des réseaux (DC, The Witcher, Zelda, DC Animation)
//   prennent l'encre de leur groupe (`CG.groups`).
// - **Tout se refait à chaque publication** : une œuvre ajoutée paraît dans
//   tous les widgets déjà collés, et c'est l'argument du bouton.

import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { charge, SOURCES, decode, erasDeLigne } from './jsonld.mjs';
import { ENCRES } from './recherche.mjs';
import { CODES } from './reglages.mjs';

const T = {
  fr: { chrono: 'Ordre chronologique', sortie: 'Ordre de sortie', must: 'essentiels seulement', imp: 'sans les bonus',
        arrets: 'arrêts', arret: 'arrêt', st: 'stations', st1: 'station', pied: 'Sans spoil, à jour à chaque sortie.', lien: 'Cocher ma progression →' },
  en: { chrono: 'Chronological order', sortie: 'Release order', must: 'essentials only', imp: 'without bonus content',
        arrets: 'stops', arret: 'stop', st: 'stations', st1: 'station', pied: 'No spoilers, updated with every release.', lien: 'Track your progress →' },
  es: { chrono: 'Orden cronológico', sortie: 'Orden de estreno', must: 'solo lo esencial', imp: 'sin el contenido extra',
        arrets: 'paradas', arret: 'parada', st: 'estaciones', st1: 'estación', pied: 'Sin spoilers, al día con cada estreno.', lien: 'Marcar mi progreso →' },
  pt: { chrono: 'Ordem cronológica', sortie: 'Ordem de lançamento', must: 'só o essencial', imp: 'sem o conteúdo extra',
        arrets: 'paradas', arret: 'parada', st: 'estações', st1: 'estação', pied: 'Sem spoilers, atualizado a cada lançamento.', lien: 'Marcar meu progresso →' },
};
// les couleurs des pastilles de type, celles de la charte
const KC = { film: '#64b5f6', filmanim: '#90caf9', serie: '#81c784', anime: '#ce93d8', jeu: '#ffb74d', dlc: '#ffb74d',
  special: '#ffa726', short: '#ffa726', video: '#f472b6', web: '#f472b6', comic: '#4dd0e1', manga: '#f0525a', roman: '#bcaaa4',
  livre: '#bcaaa4', audio: '#b0bec5' };
const REPLI = ['#0f6d63', '#a8331b', '#2b2f6b', '#8a6a12', '#134a72', '#5c2060', '#3d6b1f', '#7a2944', '#26458f', '#6b4a12'];

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// une liste d'ères → [[titre, encre, [[ancre, titre, sous-titre, date, type, niveau], …]], …]
function lignes(eras, BYID, CG, encres, sortie) {
  const groupes = (CG && CG.groups) || {};
  const out = eras.map((era, i) => {
    const arrets = [];
    for (const x of era.entries || []) {
      if (!x || x.type === 'separator' || x.type === 'note') continue;
      const base = x.ref ? BYID[x.ref] : (!x.title && x.covers ? BYID[x.covers[0]] : null);
      const b = base ? { ...base, ...x } : x;
      if (!b.title) continue;
      const ancre = x.ref || (x.covers && x.covers[0]) || x.id;
      let date = decode(b.date || '');
      if (sortie && x.rel) {
        const [a, z] = String(x.rel).split('/').map(s => s.slice(0, 4));
        date = z && z !== a ? a + '-' + z.slice(2) : a;
      }
      const lv = b.level === 'imp' ? 'important' : (b.level || 'important');
      arrets.push([ancre, decode(b.title), decode((b.subitems || [])[0] || ''), date, b.type || '', lv]);
    }
    const g = era.branch && groupes[era.branch];
    const encre = (g && g.color) || encres[i] || REPLI[i % REPLI.length];
    return [decode(era.title || '').split(' · ')[0], encre, arrets];
  }).filter(e => e[2].length);
  // un titre qui se répète garde son sous-titre, les autres le perdent
  const n = {};
  out.forEach(e => e[2].forEach(a => { n[a[1]] = (n[a[1]] || 0) + 1; }));
  out.forEach(e => e[2].forEach(a => { if (n[a[1]] < 2) a[2] = ''; }));
  return out;
}

/* Les timelines qu'on peut intégrer seules, dans l'ordre de la page. DC, DC Animation,
   Alien / Predator et The Witcher ont une page par ligne (`LIGNES` de publier.mjs), qui leur
   donne nom et adresse ; Zelda et Pokémon n'en ont pas, le nom vient de leurs données. */
const SANS_PAGE = { zelda: ['fallen', 'child', 'adult'], pokemon: ['classic', 'modern', 'remake'] };
export function lignesEmbed({ racine, cle, langue, lignes: L }) {
  const avec = L.filter(x => x.cle === cle);
  if (avec.length) return avec.map(x => {
    const nom = typeof x.nom === 'string' ? x.nom : x.nom[langue] || x.nom.en;
    const court = nom.replace(/^[^:]+?\s?: /, '');
    return { k: x.ligne, court: court.charAt(0).toUpperCase() + court.slice(1), nom, slug: x.slug };
  });
  if (!SANS_PAGE[cle]) return [];
  const [f, g] = SOURCES[cle][langue], w = charge(racine, f, g), D = w[g], G = (w.CG || {}).groups || {};
  return SANS_PAGE[cle].map(k => {
    const court = decode((G[k] || {}).label || ((D.eras || []).find(e => e.branch === k) || {}).title || k);
    return { k, court, nom: `${decode(D.title || '').split(' — ')[0]} : ${court}`.replace(/ : /, langue === 'fr' ? ' : ' : ': '), slug: '',
      // une timeline Pokémon est un parcours, avec son repère ; une branche de Zelda n'en a pas
      h: cle === 'pokemon' ? '#' + k : '' };
  });
}

export function embed({ racine, routes, langues, lignes: L = [] }) {
  const pages = [];
  for (const r of routes) {
    if (!SOURCES[r.cle] || r.ligne) continue;
    for (const l of langues) {
      const v = r[l];
      if (!v || !SOURCES[r.cle][l]) continue;
      const [f, g] = SOURCES[r.cle][l];
      const w = charge(racine, f, g), D = w[g], CG = w.CG || {};
      if (!D || !D.eras) continue;
      const pub = join(racine, v.sortie);
      const html = existsSync(pub) ? readFileSync(pub, 'utf8') : '';
      const encres = [];
      for (const [, k, c] of html.matchAll(/--era(\d+):(#[0-9a-fA-F]{3,8})/g)) if (!encres[k - 1]) encres[k - 1] = c;
      const BYID = {};
      D.eras.forEach(e => (e.entries || []).forEach(x => { if (x && x.id) BYID[x.id] = x; }));
      const labels = Object.fromEntries(Object.entries(CG.badgeLabels || {}).map(([k, x]) => [k, x[1]]));
      const data = {
        f: lignes(D.eras, BYID, CG, encres, false),
        r: D.erasRelease ? lignes(D.erasRelease, BYID, CG, encres, true) : null,
        k: labels,
      };
      // une ligne seule : ses ères, et l'ordre de sortie réduit à ses œuvres
      const encreDe = Object.fromEntries(D.eras.map((e, i) => [decode(e.title || ''), encres[i]]));
      for (const x of lignesEmbed({ racine, cle: r.cle, langue: l, lignes: L })) {
        const eras = erasDeLigne(D, x.k), ids = new Set();
        const cles = y => [y.ref, y.id, ...(y.covers || [])].filter(Boolean);
        eras.forEach(e => (e.entries || []).forEach(y => cles(y).forEach(i => ids.add(i))));
        const sortie = (D.erasRelease || []).map(e => ({ ...e, entries: (e.entries || []).filter(y => cles(y).some(i => ids.has(i))) }));
        const rl = lignes(sortie, BYID, CG, encres, true);
        (data.l = data.l || {})[x.k] = { n: x.nom, u: x.slug ? v.url.replace(/[^/]*$/, x.slug) : '', h: x.h || '',
          f: lignes(eras, BYID, CG, eras.map((e, i) => encreDe[decode(e.title || '')] || encres[i]), false),
          r: rl.length ? rl : null };
      }
      const slug = v.url.split('/').filter(Boolean).pop();
      const nom = decode(D.title || CG.t && CG.t.nav && CG.t.nav[r.cle] || slug).split(' — ')[0];
      pages.push({ chemin: `embed/${l}/${slug}.html`, url: `/embed/${l}/${slug}`,
        html: page({ langue: l, nom, code: CODES[r.cle] || '', encre: ENCRES[r.cle] || '#f0c97c', url: v.url, data }) });
    }
  }
  return pages;
}

function page({ langue, nom, code, encre, url, data }) {
  const t = T[langue] || T.en;
  const site = 'https://chronologeek.app';
  return `<!doctype html>
<html lang="${langue}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<link rel="canonical" href="${site}${url}">
<title>${esc(nom)} — Chronologeek</title>
<style>
@font-face{font-family:'Big Shoulders Display';font-weight:100 900;font-display:swap;src:url(/fonts/bigshoulders-latin.woff2) format('woff2')}
@font-face{font-family:'Chivo';font-weight:100 900;font-display:swap;src:url(/fonts/chivo-latin.woff2) format('woff2')}
:root{--ink:#131215;--plaque:#1c1b20;--paper:#fffdf7;--mute:rgba(255,253,247,.62);--line:rgba(255,253,247,.14);--hot:#f0c97c;--uni:${encre}}
html.clair{--ink:#fffdf7;--plaque:#f3efe4;--paper:#131215;--mute:rgba(19,18,21,.62);--line:rgba(19,18,21,.14);--hot:#8a6a12}
*{margin:0;padding:0;box-sizing:border-box}
html,body{height:100%}
body{background:var(--ink);color:var(--paper);font:14px/1.4 'Chivo',sans-serif;display:flex;flex-direction:column;overflow:hidden}
a{color:inherit}
.hd{flex:none;border-bottom:3px solid var(--uni);padding:12px 14px 10px;display:flex;align-items:center;gap:10px}
.code{font:900 15px/1 'Big Shoulders Display',sans-serif;letter-spacing:.04em;background:var(--uni);color:#131215;padding:5px 7px;border-radius:3px}
.hd h1{font:900 20px/1 'Big Shoulders Display',sans-serif;text-transform:uppercase;min-width:0}
.hd h1 a{text-decoration:none}
.hd h1 small{display:block;font:600 11px/1.3 'Chivo',sans-serif;text-transform:none;color:var(--mute);margin-top:3px}
.nb{margin-left:auto;text-align:right;font:800 12px/1.2 'Big Shoulders Display',sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--mute);white-space:nowrap}
.nb b{display:block;font-size:22px;color:var(--hot);letter-spacing:0}
.ln{flex:1;overflow:auto;overscroll-behavior:contain;padding:8px 0 14px}
.st{margin:10px 12px 4px;background:var(--era);color:#fffdf7;padding:7px 10px;border-radius:3px;display:flex;align-items:baseline;gap:8px}
.st b{font:900 15px/1.1 'Big Shoulders Display',sans-serif;text-transform:uppercase}
.st span{margin-left:auto;font:800 11px/1 'Big Shoulders Display',sans-serif;letter-spacing:.08em;text-transform:uppercase;opacity:.85;white-space:nowrap}
.ar{display:grid;grid-template-columns:64px 26px minmax(0,1fr);align-items:center;min-height:34px;padding-right:12px;text-decoration:none}
.ar:hover{background:var(--plaque)}
.ar .d{text-align:right;font:800 12.5px/1 'Big Shoulders Display',sans-serif;letter-spacing:.03em;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ar .v{position:relative;align-self:stretch}
.ar .v::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:4px;margin-left:-2px;background:var(--uni)}
.ar .v i{position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--ink);border:3px solid var(--uni)}
.ar.must .v i{width:16px;height:16px;margin:-8px 0 0 -8px;background:var(--hot);border-color:var(--hot)}
.ar.bonus .v i{width:8px;height:8px;margin:-4px 0 0 -4px;border-width:2px}
.ar .t{display:flex;align-items:baseline;gap:7px;min-width:0;padding:6px 0}
.ar .t em{font-style:normal;font-weight:700;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ar .t em small{font-weight:400;color:var(--mute);font-size:12px}
.ar.bonus .t em{font-weight:400;color:var(--mute)}
.ar .t s{text-decoration:none;flex:none;font:800 9.5px/1 'Big Shoulders Display',sans-serif;letter-spacing:.08em;padding:3px 4px 2px;border-radius:2px;color:#131215;background:var(--k)}
.pd{flex:none;border-top:1px solid var(--line);padding:9px 14px;display:flex;align-items:center;gap:10px;font-size:12px;color:var(--mute)}
.pd a{margin-left:auto;font:800 13px/1 'Big Shoulders Display',sans-serif;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;background:var(--hot);color:#131215;padding:7px 10px;border-radius:3px;white-space:nowrap}
.pd a:hover{background:var(--paper);color:var(--ink)}
.pd .lg{font:900 13px/1 'Big Shoulders Display',sans-serif;letter-spacing:.05em;color:var(--paper);text-decoration:none}
@media(max-width:420px){.ar{grid-template-columns:50px 22px minmax(0,1fr)}.pd .x{display:none}.nb{display:none}}
</style>
</head>
<body>
<header class="hd"><span class="code">${esc(code)}</span><h1><a id="nom" href="${site}${url}" target="_blank" rel="noopener">${esc(nom)}</a><small id="sous"></small></h1><div class="nb" id="nb"></div></header>
<div class="ln" id="ln"></div>
<footer class="pd"><a class="lg" href="${site}${url}" target="_blank" rel="noopener" style="background:none;padding:0;margin:0;color:var(--paper)">CHRONOLOGEEK</a><span class="x">${esc(t.pied)}</span><a id="lien" href="${site}${url}" target="_blank" rel="noopener">${esc(t.lien)}</a></footer>
<script>
var D=${JSON.stringify(data).replace(/</g, '\\u003c')},T=${JSON.stringify(t)},SITE=${JSON.stringify(site + url)};
(function(){
  var Q=new URLSearchParams(location.search),G=(D.l||{})[Q.get('ligne')];
  if(G){D.f=G.f;D.r=G.r;if(G.u)SITE=${JSON.stringify(site)}+G.u;var q=document.getElementById('nom');q.textContent=G.n;
    [].forEach.call(document.querySelectorAll('.hd a,.pd a'),function(a){a.href=SITE+G.h})}
  var R=Q.get('o')==='release'&&D.r,N=Q.get('n')||'';
  if(Q.get('theme')==='clair')document.documentElement.classList.add('clair');
  function e(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var h='',n=0,st=0,KC=${JSON.stringify(KC)};
  (R?D.r:D.f).forEach(function(era){
    var rows='',k=0;
    era[2].forEach(function(a){
      if(N==='must'&&a[5]!=='must')return;
      if(N==='important'&&a[5]==='bonus')return;
      k++;
      rows+='<a class="ar '+a[5]+'" href="'+SITE+'#'+e(a[0])+'" target="_blank" rel="noopener"><span class="d">'+e(a[3])+
        '</span><span class="v"><i></i></span><span class="t"><em>'+e(a[1])+(a[2]?' <small>'+e(a[2])+'</small>':'')+'</em>'+
        (D.k[a[4]]?'<s style="--k:'+(KC[a[4]]||'#bbb')+'">'+e(D.k[a[4]])+'</s>':'')+'</span></a>';
    });
    if(!k)return;
    n+=k;st++;
    h+='<div class="st" style="--era:'+era[1]+'"><b>'+e(era[0])+'</b><span>'+k+' '+(k>1?T.arrets:T.arret)+'</span></div>'+rows;
  });
  document.getElementById('ln').innerHTML=h;
  document.getElementById('nb').innerHTML='<b>'+n+'</b>'+(n>1?T.arrets:T.arret)+' · '+st+' '+(st>1?T.st:T.st1);
  document.getElementById('sous').textContent=(R?T.sortie:T.chrono)+(N==='must'?' · '+T.must:N==='important'?' · '+T.imp:'');
  if(R)document.getElementById('lien').href=SITE+'#release';
})();
</script>
</body>
</html>
`;
}
