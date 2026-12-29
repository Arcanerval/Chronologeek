/* cinema.mjs — l'habillage « Cinéma » du site, posé à la publication (22 décembre 2026).

   Une seule source pour toutes les pages et les quatre langues :

     _proto/cinema/*.css      →  /cinema.css   (`feuille()`)
     _proto/cinema/cinema.js  →  /cinema.js    (`script()`, textes des quatre langues dedans)

   `habiller()` pose sur une page publiée ce qui doit être là dès le premier
   affichage : les attributs du dessin sur <html>, le bandeau, le menu, le pied, et
   le haut de page. Le reste se fait dans `cinema.js`, au bout de la page.

   **Rien ici ne touche aux clés du navigateur.** La progression (`cg-proto-*`), les
   réglages (`cg-options`), les filtres et le parcours choisi restent écrits et lus par
   les scripts des pages et `e-app.js`, exactement comme avant.

   Les feuilles gardent l'écriture courte des essais, traduite par `feuille()` :
     T*   toutes les pages            H4, H*   pareil, moins fort
     M1   le menu en affiches         T1       le haut de page
     P*   les pages sans timeline     R*       les réglages du visiteur, qui passent sur tout
   Chaque déclaration sort en `!important` : le dessin passe sur le CSS des vingt-cinq
   sources, celui qu'`e-app.js` écrit au chargement compris, sans qu'on y touche. Un
   réglage du visiteur qui doit gagner sur lui s'écrit donc dans `cinema/reglages.css`. */

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { survolCss } from './tactile.mjs';
import { decode } from './jsonld.mjs';
import { version } from './images-legeres.mjs';
import { css as cadrages } from './cadrages.mjs';
import { tete as vueTete, poser, vehicule, feuilles, toutDeSuite, ATTENDRE, PRET } from './empreinte.mjs';

const ICI = dirname(fileURLToPath(import.meta.url));
const lire = f => readFileSync(join(ICI, 'cinema', f), 'utf8');

/* ── La feuille ─────────────────────────────────────────────────────────── */

const ORDRE = ['socle', 'b', 'c', 'n', 'h', 'ultime', 'epure', 'tops', 'menus', 'lignes', 'voies', 'lore', 'cartes', 'pages', 'accueil', 'boutons', 'badges', 'fenetres', 'avis', 'descente', 'fiche', 'reglages'];

function regles(css) {
  return css.replace(/\{([^{}]*)\}/g, (_, b) => '{' + b.split(/;(?![^(]*\))/).map(d => d.trim()).filter(Boolean)
    // `!simple` : la page garde le dernier mot (le plan pousse ses marges quand ses étiquettes s'étagent)
    .map(d => d.includes('!simple') ? d.replace('!simple', '') : d.includes('!important') ? d : d + '!important').join(';') + '}');
}
function important(css) {
  let out = '', i = 0;
  for (const m of css.matchAll(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*\s*\}/g)) { out += regles(css.slice(i, m.index)) + m[0]; i = m.index + m[0].length; }
  return out + regles(css.slice(i));
}

const GARDE = /^(\.(bu(?!-tags|-sub|-note)|faq|en-faq|expand|wt|iti-fiche|stn|rows|terminus|era-sec)|body|:is)/;
const scoper = css => css.replace(/(html(?:\[data-da=c\]|:not\(\[data-da="0"\]\))) ([^\s,{>]+)/g,
  (t, a, b) => GARDE.test(b) ? t : `${a}:not([data-h]) ${b}`);
function variantes(css) {
  return css.replaceAll('H* ', 'html[data-h]:not(#z) ').replace(/\bH([1234]) ([^,{]+)/g, (t, n, reste) => {
    if (n === '4') return 'html[data-h="4"]:not(#z):not(#y):not(#x) ' + reste;
    const ep = reste.includes('.bu-sub'), acc = /\.(l-grid|lines|plan)/.test(reste);
    const aussi = { 1: !ep && !acc, 2: acc, 3: ep }[n];
    return (aussi ? `html:is([data-h="${n}"],[data-h="4"])` : `html[data-h="${n}"]`) + ':not(#z):not(#y) ' + reste;
  });
}
const tetes = css => css.replace(/([PR])\*/g, (_, x) => `html[data-t][data-h]:not(#z):not(#y):not(#x):not(#w):not(#v)${x === 'R' ? ':not(#u)' : ''}`)
  .replaceAll('Z*', 'html[data-t][data-h]:not(#z):not(#y):not(#x):not(#w):not(#v):not(#u):not(#t)')
  .replaceAll('T*', 'html[data-t][data-h]:not(#z):not(#y):not(#x)')
  .replace(/(?<![\w-])M([12])(?=[ {.])/g, 'html[data-m="$1"][data-t][data-h]:not(#z):not(#y):not(#x)')
  .replace(/(?<![\w-])T([123])(?=[ {])/g, 'html[data-t="$1"][data-h]:not(#z):not(#y):not(#x):not(#w)');

/* Les essais se choisissaient par des attributs de <html>. Le site n'en garde que deux :
   `data-da` (`h` l'accueil, `c` le reste) et `data-g` (le genre de page). Les autres se
   résolvent ici, et une règle qui ne peut plus servir ne part pas. `[lang]`, vrai partout,
   prend la place des attributs retirés pour que l'ordre des règles ne bouge pas. */
const FIXE = { v: 'h', h: '4', t: '1', k: 'h4', m: '1' };
function resoudre(tete) {
  let mort = false;
  const vaut = a => {                                  // true, false, ou null si la page décide
    const m = a.match(/^\[data-(\w+)(?:=["']?([^"'\]]*)["']?)?\]$/);
    if (!m) return null;
    if (m[1] === 'da') return m[2] === 'c' || m[2] === 'h' ? null : false;
    if (!(m[1] in FIXE)) return m[1] === 'n' ? false : null;
    return m[2] === undefined || m[2] === FIXE[m[1]];
  };
  const out = tete
    .replace(/:is\(((?:\[data-[^\]]+\],?)+)\)/g, (t, l) => {
      const v = l.match(/\[[^\]]+\]/g).map(vaut);
      if (v.includes(true)) return '[lang]';
      if (v.every(x => x === false)) mort = true;
      return t;
    })
    .replace(/:not\((\[data-[^\]]+\])\)/g, (t, a) => { const v = vaut(a); if (v === true) mort = true; return v === false ? '[lang]' : t; })
    .replace(/\[data-[^\]]+\]/g, a => { const v = vaut(a); if (v === false) mort = true; return v === true ? '[lang]' : a; });
  // `:not(#z):not(#y)` et `:not(#z#y)` pèsent pareil ; la seconde écriture est deux fois plus courte
  return mort ? null : out.replace(/(?::not\(#[u-z]\))+/g, x => `:not(${x.match(/#\w/g).join('')})`);
}
function listeDe(s) {
  const out = []; let p = 0, d = 0;
  for (let i = 0; i < s.length; i++) {
    if ('(['.includes(s[i])) p++; else if (')]'.includes(s[i])) p--;
    else if (s[i] === ',' && !p) { out.push(s.slice(d, i)); d = i + 1; }
  }
  return [...out, s.slice(d)];
}
const elaguer = css => css.replace(/([^{}]+)\{([^{}]*)\}/g, (t, sel, corps) => {
  if (/^\s*(@|\d+%|from|to)/.test(sel)) return t;
  const l = listeDe(sel).map(s => s.trim()).filter(s => !s.includes('#essai-bar')).map(s => {
    const m = s.match(/^html[^\s>+~]*/);
    if (!m) return s;
    const r = resoudre(m[0]);
    return r && r + s.slice(m[0].length);
  }).filter(Boolean);
  return l.length && corps ? `${l.join(',')}{${corps}}` : '';
}).replace(/@media[^{]+\{\s*\}/g, '');

export function feuille(repli) {
  const etapes = { socle: scoper, c: scoper, h: variantes, ultime: variantes, epure: variantes,
    tops: tetes, menus: tetes, lignes: tetes, voies: tetes, lore: tetes, cartes: tetes, pages: tetes, accueil: tetes, boutons: tetes, badges: tetes, fenetres: tetes, avis: tetes, descente: tetes, fiche: tetes, reglages: tetes };
  const css = ORDRE.map(f => {
    const nu = lire(f + '.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, ' ');
    return important((etapes[f] || (x => x))(nu));
  }).join('');
  return '/* Produit par publier.mjs depuis _proto/cinema/ : ne pas éditer. */\n' +
    repli(survolCss(elaguer(css))).out.replace(/\}(?=[^}])/g, '}\n') + '\n' + cadrages();
}
export const script = () => lire('cinema.js');

/* ── Les textes du bandeau, du pied et du haut de page ──────────────────── */

const T = {
  fr: { iti: 'Calculer mon itinéraire', partage: 'Partager la timeline', univers: 'Univers', menu: 'Menu', nav: 'Navigation', actu: 'Actualités', pages: 'Pages', reglages: 'Réglages', badges: 'Badges et avis', pied: 'Pied de page', voie: 'Voie',
    kofi: 'Soutenez-moi sur Ko-fi', filtres: 'Filtres et recherche', sources: ['Films et séries\u00a0:', 'Streaming\u00a0:', 'Jeux\u00a0:', 'Livres\u00a0:'] },
  en: { iti: 'Plan my route', partage: 'Share this timeline', univers: 'Universes', menu: 'Menu', nav: 'Navigation', actu: 'News', pages: 'Pages', reglages: 'Settings', badges: 'Badges & opinions', pied: 'Footer', voie: 'Track',
    kofi: 'Support me on Ko-fi', filtres: 'Filters and search', sources: ['Movies and series:', 'Streaming:', 'Games:', 'Books:'] },
  es: { iti: 'Calcular mi itinerario', partage: 'Compartir la cronología', univers: 'Universos', menu: 'Menú', nav: 'Navegación', actu: 'Actualidad', pages: 'Páginas', reglages: 'Ajustes', badges: 'Insignias y opiniones', pied: 'Pie de página', voie: 'Vía',
    kofi: 'Apóyame en Ko-fi', filtres: 'Filtros y búsqueda', sources: ['Películas y series:', 'Streaming:', 'Juegos:', 'Libros:'] },
  pt: { iti: 'Calcular meu itinerário', partage: 'Compartilhar a cronologia', univers: 'Universos', menu: 'Menu', nav: 'Navegação', actu: 'Atualidades', pages: 'Páginas', reglages: 'Configurações', badges: 'Conquistas e opiniões', pied: 'Rodapé', voie: 'Via',
    kofi: 'Me apoie no Ko-fi', filtres: 'Filtros e busca', sources: ['Filmes e séries:', 'Streaming:', 'Jogos:', 'Livros:'] },
};
const SV = (d, c = '') => `<svg${c ? ` class="${c}"` : ''} viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;

/* Les comptes et l'adresse Ko-fi vivent dans `e-app.js` ; écrits ici dans le HTML, ils ne
   s'ajoutent plus après coup (`e-app.js` voit qu'ils y sont et passe). */
const COMPTES = (() => {
  const src = readFileSync(join(ICI, 'e-app.js'), 'utf8');
  const bloc = src.slice(src.indexOf('var COMPTES = ['), src.indexOf('];', src.indexOf('var COMPTES = [')));
  const l = [...bloc.matchAll(/\['([^']+)',\s*'([^']+)',\s*'([^']+)'\]/g)].map(m => m.slice(1));
  if (l.length < 3) throw new Error('cinema : COMPTES illisible dans e-app.js');
  return l;
})();

/* Le calage du titre sur la largeur de l'écran, avant le premier affichage : posé dans le
   <head>, appelé juste sous le titre, puis rappelé par `cinema.js` quand la police arrive. */
const CALE = '<script>window.CIN_T=function(){var q=function(s){return document.querySelector(s)},pc=matchMedia("(min-width:721px)").matches,n=q(".ln-head .nm"),W,h,r,w,H=innerHeight;' +
  'if(n){h=n.parentNode;W=h.closest(".wrap").clientWidth-(pc?120:44);h.style.setProperty("--tf","100px");r=document.createRange();r.selectNodeContents(n);w=r.getBoundingClientRect().width;' +
  'if(w)h.style.setProperty("--tf",Math.min(100*W/w,H*(pc?H<821?.17:.2:.17)).toFixed(1)+"px");else h.style.removeProperty("--tf")}' +
  // l'accueil au téléphone : les deux lignes du titre ont la même largeur, dans toutes les langues
  'n=q(".m-hd h1 .nm");var e=n&&n.querySelector("em");if(e){h=n.parentNode;h.style.removeProperty("--l1");h.style.removeProperty("--l2");if(!pc){' +
  'var L=function(a){r=document.createRange();r.selectNodeContents(a);return r.getBoundingClientRect().width},f=function(x){return parseFloat(getComputedStyle(x).fontSize)};' +
  'W=h.getBoundingClientRect().width;var a=L(n.firstChild),b=L(e),fh=f(h),fe=f(e);if(a&&b){h.style.setProperty("--l1",(fh*W/a).toFixed(2)+"px");h.style.setProperty("--l2",(fe*W/b).toFixed(2)+"px")}}}}</script>';

const PT = /['’.:!,\-\u2011/–~]/;
const palette = t => {
  let i = 0;
  return t.trim().split(/\s+/).map(m => '<span class="w">' + [...m].map(c =>
    `<i${PT.test(c) ? ' class="pt"' : /[mw]/i.test(c) ? ' class="lg"' : ''} style="--i:${i++}">${c}</i>`).join('') + '</span>').join(' ');
};

/* Le tableau des chiffres. La page les recompte à son démarrage et les réécrivait en texte nu : blancs, sans
   leurs palettes ni leur couleur jusqu'à cinema.js, soit deux ou trois secondes au téléphone. La couleur est donc
   écrite ici, et `CHIFFRES` reprend `textContent` : un nombre inchangé ne touche à rien, un nombre neuf naît en
   palettes. */
const COULEUR = [[/anim/i, '--t-anime'], [/film|movie|feature|métrage|metraje|metrage|pel[ií]cul|courts|shorts|cortos|curtas/i, '--t-film'],
  [/s[ée]rie|show/i, '--t-serie'], [/jeu|game|juego|jogo/i, '--t-jeu'], [/arrêt|stop|parada/i, '--uni']];
const colorer = b => b.replace(/<div class="s"([^>]*)>(\s*<b[^>]*>[^<]*<\/b>\s*<span>([^<]*)<\/span>)/g, (tout, a, x, nom) => {
  const c = COULEUR.find(([re]) => re.test(decode(nom)));
  return c && !/style=/.test(a) ? `<div class="s"${a} style="--k:var(${c[1]})">${x}` : tout;
});
const CHIFFRES = "(function(){var s=document.currentScript,B=s.previousElementSibling,g=0,D=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');" +
  "addEventListener('click',function(){g=1},{capture:true,once:true});" +
  "[].forEach.call(B.querySelectorAll('.s>b'),function(b){Object.defineProperty(b,'textContent',{configurable:true,get:function(){return D.get.call(b)},set:function(v){b.cgEcrit=1;" +
  "v=String(v).trim();if(!v||v===b.getAttribute('aria-label'))return;var i=0;b.setAttribute('aria-label',v);D.set.call(b,'');" +
  "v.split(/\\s+/).forEach(function(m,k){if(k)b.appendChild(document.createTextNode(' '));var w=document.createElement('span');w.className='w';" +
  "Array.from(m).forEach(function(c){var e=document.createElement('i');e.textContent=c;if(" + PT + ".test(c))e.className='pt';else if(/[mw]/i.test(c))e.className='lg';" +
  "e.style.setProperty('--i',i++);w.appendChild(e)});b.appendChild(w)});b.classList.toggle('vif',!!g)}})});";

/* « À venir » et « Nouveautés » comptent à l'arrivée de leurs données et montraient « … » en attendant : leurs
   chiffres sont écrits à la publication. Le radar change sans republier : ses dates partent dans la page, qui
   compte elle-même au jour du visiteur ; la page complète corrige ensuite s'il y a eu du neuf. */
function chiffresDe(genre, langue, h) {
  if (genre === 'nouveautes') {
    const w = {}; new Function('window', readFileSync(join(ICI, 'data-news.js'), 'utf8'))(w);
    const mois = w.CG_NEWS.months, tout = mois.flatMap(m => m.items), site = tout.filter(e => e.nat === 'site').length;
    return { fixes: { 'b-n': tout.length, 'b-l': site, 'b-a': tout.length - site, 'b-m': mois.filter(m => m.key && m.items.length).length } };
  }
  if (genre === 'a-venir') {
    const cd = (h.match(/function cd\(n\)\{[\s\S]*?\n  \}/) || [])[0];
    const L = JSON.parse(readFileSync(join(ICI, '..', 'radar.json'), 'utf8'))
      .map(e => [(langue === 'fr' && e.date_sort_fr) || e.date_sort || '', e.universe]).sort((a, b) => a[0].localeCompare(b[0]));
    if (cd) return { script: `var T=new Date();T.setHours(0,0,0,0);var J=new Date(T.getTime()-T.getTimezoneOffset()*60000).toISOString().slice(0,10),L=${JSON.stringify(L)}.filter(function(e){return !e[0]||e[0]>=J}),` +
      `U={},M={},P=function(k,v){var b=document.getElementById(k);if(b)b.textContent=v};${cd};L.forEach(function(e){U[e[1]]=1;M[e[0].slice(0,7)]=1});` +
      "if(L.length&&L[0][0]){P('b-n',L.length);P('b-u',Object.keys(U).length);P('b-p',cd(Math.round((new Date(L[0][0]+'T00:00:00')-T)/864e5)));P('b-m',Object.keys(M).length)}" };
  }
  return {};
}

/* Les dix-neuf univers, dans l'ordre de l'accueil : `var U` de sa source, une par langue. */
export function universDe(src, liens) {
  const U = JSON.parse(src.match(/var U=(\[\{[\s\S]*?\}\]);/)[1]);
  return U.map(u => ({ nom: u.name, href: liens[u.href] || u.href, encre: u.c, u: u.u,
    img: version(u.img, 'n') }));
}

// le trophée du menu : la fenêtre « Mes badges » (`cinema.js`), même trait que la roue
const TROPHEE = SV('<path d="M8 21h8M12 17v4M17 4H7v6a5 5 0 0 0 10 0V4zM7 5H4v2a4 4 0 0 0 3 3.9M17 5h3v2a4 4 0 0 1-3 3.9"/>');

function bandeau(h, langue, U, moi, univ) {
  const t = T[langue];
  const prend = (re, quoi) => { const m = h.match(re); if (!m) throw new Error(`cinema : ${quoi} introuvable dans le menu`); return m; };
  const marque = prend(/<a class="brand" href="([^"]*)"[\s\S]*?<\/a>/, 'logo');
  const lien = c => { const m = prend(new RegExp(`<nav class="nav-links"[\\s\\S]*?<a href="([^"]*)"[^>]*class="${c}"[^>]*>([^<]*)<`), c); return [m[2], m[1]]; };
  const accueil = [prend(/<nav class="nav-links"[^>]*>\s*<a href="[^"]*"[^>]*>([^<]*)</, 'accueil')[1], U.accueil];
  const P = [accueil, lien('doss'), lien('upc'), lien('news')];
  P[1][1] = U.dossiers; P[2][1] = U.avenir; P[3][1] = U.nouveautes;
  const page = ([n, u]) => u === moi ? `<a href="#" aria-current="page">${n}</a>` : `<a href="${u}">${n}</a>`;
  const roue = prend(/<button type="button" class="icon-btn cg-roue"[\s\S]*?<\/button>/, 'roue des réglages')[0];
  const langues = prend(/<details class="lang-pick">[\s\S]*?<\/details>/, 'sélecteur de langue')[0];
  const roueSvg = roue.match(/<svg[\s\S]*<\/svg>/)[0];
  const cases = U.liste.map(u => `<a ${u.href === moi ? 'href="#" aria-current="page"' : `href="${u.href}"${u.href === univ ? ' aria-current="true"' : ''}`} style="--k:var(${u.encre})" data-u="${u.u}">` +
    `<img src="${u.img}" alt="" width="640" height="360" loading="lazy" decoding="async"/><span>${u.nom}</span></a>`).join('');
  return `<header>
  <div class="wrap">
    <nav class="mn g" aria-label="${t.nav}">${page(P[0])}<button type="button" class="m-u" aria-expanded="false" aria-controls="ndx">${t.univers}${SV('<path d="m6 9 6 6 6-6"/>')}</button>${page(P[1])}</nav>
    <button type="button" class="m-ouv" aria-label="${t.menu}" aria-expanded="false" aria-controls="ndx">${SV('<g class="m"><path d="M3 6h18M3 12h18M3 18h18"/></g><g class="x"><path d="M5 5l14 14M19 5 5 19"/></g>')}</button>
    ${marque[0].replace(/href="[^"]*"/, `href="${U.accueil}"`).replace('<img ', '<img width="1143" height="101" ')}
    <div class="m-dr">
      <nav class="mn d" aria-label="${t.actu}">${page(P[2])}${page(P[3])}</nav>
      <div class="nav-tools">
        <button type="button" class="icon-btn cg-tro" data-badges aria-label="${t.badges}" title="${t.badges}">${TROPHEE}</button>
        ${roue}
        ${langues}
      </div>
    </div>
  </div>
  <div class="ndx" id="ndx" hidden>
    <nav class="ndx-p" aria-label="${t.pages}">${P.map(page).join('')}</nav>
    <nav class="ndx-l" aria-label="${t.univers}">${cases}</nav>
    <button type="button" class="ndx-r ndx-b" data-badges>${TROPHEE}${t.badges}</button>
    <button type="button" class="ndx-r" data-reglages>${roueSvg}${t.reglages}</button>
  </div>
</header>`;
}

function pied(h, langue) {
  const t = T[langue];
  const contact = h.match(/<a href="#contact" data-contact>[^<]*<\/a>/), conf = h.match(/<a href="[^"]*(?:confidentialite|privacy|privacidad|privacidade)">[^<]*<\/a>/);
  if (!contact || !conf) throw new Error('cinema : contact ou confidentialité introuvable au pied de page');
  const src = [['www.themoviedb.org', 'TMDB'], ['www.justwatch.com', 'JustWatch'], ['rawg.io', 'RAWG'], ['openlibrary.org', 'Open Library']]
    .map(([u, n], i) => `<span>${t.sources[i]} <a href="https://${u}/" rel="noopener">${n}</a></span>`).join('');
  const soc = COMPTES.map(([n, u, d]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}"/></svg></a>`).join('');
  return `<footer>
  <div class="foot"><div class="pd">
    <img class="f-logo" src="/images/logo-chronologeek.webp" alt="Chronologeek" width="1143" height="101"/>
    <nav class="pd-l" aria-label="${t.pied}">${contact[0]}${conf[0]}</nav>
    <ul class="f-suiv">
      <li><a class="kofi" href="https://ko-fi.com/chronologeek" target="_blank" rel="noopener"><img src="/images/kofi-button.svg" width="223" height="30" alt="${t.kofi}"/></a></li>
      <li class="soc">${soc}</li>
    </ul>
    <p class="pd-s">${src}<span>© ${new Date().getFullYear()} Chronologeek</span></p>
  </div></div>
</footer>`;
}

/* ── L'écran du parcours, là où l'on choisit entre découvrir et revoir ───── */

/* Il est complet dans le HTML et s'ouvre dès que le navigateur le lit, avant la timeline. Il était
   habillé par `cinema.js`, au bout de la page : une tablette montrait d'abord une boîte nue, et le
   vrai écran deux à quatre secondes plus tard. */
const ASK = {
  fr: { first:['Pour découvrir','C’est votre première fois : l’ordre est pensé pour la découverte.'],
    rewatch:['Spoile si c’est la première fois','Vous avez déjà tout vu : chaque œuvre revient à sa date.'],
    replay:['Spoile si c’est la première fois','Vous avez déjà tout fait : chaque œuvre revient à sa date.'],
    release:['Année après année','Tout dans l’ordre où le public l’a découvert.'],
    plusTard:'Vous pourrez changer de voie à tout moment, en haut de la page.' },
  en: { first:['To discover it all','It’s your first time: this order is built for discovery.'],
    rewatch:['Spoils if it’s your first time','You have seen it all: every entry goes back to its own date.'],
    replay:['Spoils if it’s your first time','You have played it all: every entry goes back to its own date.'],
    release:['Year after year','Everything in the order audiences discovered it.'],
    plusTard:'You can switch tracks at any time, at the top of the page.' },
  es: { first:['Para descubrir','Es tu primera vez: este orden está pensado para descubrirlo todo.'],
    rewatch:['Tiene spoilers si es tu primera vez','Ya lo has visto todo: cada obra vuelve a su fecha.'],
    replay:['Tiene spoilers si es tu primera vez','Ya lo has jugado todo: cada obra vuelve a su fecha.'],
    release:['Año tras año','Todo en el orden en que el público lo descubrió.'],
    plusTard:'Puedes cambiar de vía cuando quieras, en la parte superior de la página.' },
  pt: { first:['Para descobrir','É a sua primeira vez: esta ordem foi pensada para a descoberta.'],
    rewatch:['Tem spoilers se for a sua primeira vez','Você já viu tudo: cada obra volta à sua data.'],
    replay:['Tem spoilers se for a sua primeira vez','Você já jogou tudo: cada obra volta à sua data.'],
    release:['Ano após ano','Tudo na ordem em que o público descobriu.'],
    plusTard:'Você pode trocar de via quando quiser, no topo da página.' },
};
const VEHICULES = (() => {
  const src = readFileSync(join(ICI, 'e-app.js'), 'utf8'), out = {};
  const bloc = src.slice(src.indexOf('var VEHICULES = {'), src.indexOf('};', src.indexOf('var VEHICULES = {')));
  for (const [, k, nom] of bloc.matchAll(/(\w+): v\('([^']+)'/g)) out[k] = `/images/vehicules/${nom}.webp`;
  if (!out.starwars) throw new Error('cinema : VEHICULES illisible dans e-app.js');
  return out;
})();
// le tronc se sépare en autant de voies que de boutons ; au téléphone elles s'empilent, sans tracé
const ASK_JS = (cle, modes) => '<script>(function(){var a=document.getElementById("ask"),q=function(s){return a.querySelector(s)},pl=q(".ask-pl"),B=[].slice.call(a.querySelectorAll(".ask-b button")),c=null,h=location.hash.slice(1);' +
  'q(".ask-im").style.setProperty("--im",getComputedStyle(document.querySelector(".ln-bg")).backgroundImage);' +
  'window.CIN_A=function(){if(!a.open)return;var r=pl.getBoundingClientRect(),W=r.width,H=r.height,m=H*.5,k=16,c=W/2;if(!W)return;' +
  'var D=B.map(function(b){var z=b.getBoundingClientRect(),x=z.left+z.width/2-r.left,s=x<c-2?-1:x>c+2?1:0;return s?"M"+c+" 0 V"+(m-k)+" L"+(c+s*k)+" "+m+" H"+(x-s*k)+" L"+x+" "+(m+k)+" V"+H:"M"+c+" 0 V"+H});' +
  'q(".ask-pl svg").innerHTML=D.map(function(d){return \'<path d="\'+d+\'"/>\'}).join("")+\'<path class="on" d=""/>\';q(".ask-tr").style.setProperty("--d",\'path("\'+(D[1]||D[0])+\'")\')};' +
  `try{c=localStorage.getItem("${cle}-mode")}catch(_){}` +
  `if(a.showModal&&(h==="choix"||!document.body.dataset.mode&&!c&&!/^(${modes})$/.test(h))){a.showModal();a.focus();CIN_A()}})()</script>`;
function voies(h, langue, moi, pose, problemes, ou) {
  const ask = h.match(/<dialog class="ask"[\s\S]*?<\/dialog>/);
  if (!ask || !/data-parcours="(rewatch|replay)"/.test(ask[0])) return;
  const t = ASK[langue], cle = h.match(/\bKEY *= *'([^']+)'/), modes = h.match(/\bMODES *= *\{([^}]*)\}/), nm = h.match(/<h1[^>]*>[\s\S]*?<span class="nm">([\s\S]*?)<\/span>/);
  const q = ask[0].match(/<b id="ask-t">[\s\S]*?<\/b>/), img = VEHICULES[moi.split('/').pop()];
  const B = [...ask[0].matchAll(/<button type="button" data-parcours="(\w+)">([^<]*)<\/button>/g)];
  if (!cle || !modes || !nm || !q || !img || B.length < 2) { problemes.push(`${ou} : Cinéma, écran du parcours illisible`); return; }
  const boutons = B.map(([, k, n], i) => `<button type="button" data-parcours="${k}"><span class="vn">${T[langue].voie}<b>${i + 1}</b></span><span class="vt"><span class="v1">${n}</span>` +
    (t[k] ? `<span class="v2">${t[k][1]}</span><span class="v3">${t[k][0]}</span>` : '') + '</span></button>').join('\n    ');
  pose(ask[0], () => `<dialog class="ask" id="ask" aria-labelledby="ask-t" tabindex="-1">
  <div class="ask-im" aria-hidden="true"></div>
  <div class="ask-in">
    <span class="ask-u">${nm[1].replace(/<[^>]+>/g, '').trim()}</span>
    ${q[0]}
    <div class="ask-pl" aria-hidden="true"><svg></svg><span class="ask-tr"><span style="--im:url(${img})"></span></span></div>
    <div class="ask-b">
    ${boutons}
    </div>
    <p class="ask-n">${t.plusTard}</p>
  </div>
</dialog>
${ASK_JS(cle[1], [...modes[1].matchAll(/(\w+) *:/g)].map(m => m[1]).join('|'))}`, 'écran du parcours');
}

/* ── Une page ───────────────────────────────────────────────────────────── */

/* `genre` : `accueil`, la clé de l'univers, `dossier-sw`, `dossiers`, `a-venir`,
   `nouveautes`. Les fiches, la confidentialité et « avant » prennent leur menu et leur
   pied à la page Star Wars : elles n'appellent que `tete()`. */
// `sommet` (bandeau sans fond) et `haut` (barre du bas rentrée) sont vrais à l'arrivée : posés par cinema.js seul,
// le bandeau noir et la barre se montraient jusqu'à la fin du chargement. `SUIVRE` les tient d'ici là.
export const attributs = genre => ` class="sommet haut" data-da="${genre === 'accueil' ? 'h' : 'c'}" data-g="${genre}"`;
// la feuille ne sert qu'à l'écran : à l'impression, ce que cinema.js a ajouté s'efface,
// et les titres d'ère, estompés par le défilement, reviennent pleins
// les couleurs de type viennent d'`e-app.js`, qui ne les posait qu'à son arrivée : l'ancienne teinte se voyait avant
const TYPES = (() => {
  const t = [...readFileSync(join(ICI, 'e-app.js'), 'utf8').matchAll(/--t-([a-z]+):(#[0-9a-f]{6})\b/g)].map(m => m[0]);
  if (t.length < 12) throw new Error('cinema : couleurs de type illisibles dans e-app.js');
  return `<style>:root{${[...new Set(t)].join(';')}}</style>\n`;
})();
const SUIVRE = '<script>(function(H){var q=function(s){return document.querySelector(s)},f=function(){H.classList.toggle("sommet",scrollY<90);var h=q(".ln-hero")||q(".tete")||q(".av-hero");' +
  'if(h)H.classList.toggle("haut",h.getBoundingClientRect().bottom>innerHeight*.45)};addEventListener("scroll",f,{passive:true});addEventListener("load",function(){removeEventListener("scroll",f)})})(document.documentElement)</script>\n';
export const LIEN = TYPES + SUIVRE + '<link rel="stylesheet" href="/cinema.css" media="screen"/>\n' +
  '<style media="print">.upd,.nx-hote,.guide,.rpg,.aig-p,.v-tr,.fil,.hors,#ndx,.ndx-v,#sauv,.av-ban{display:none!important}' +
  '.stn,.stn-txt{opacity:1!important;transform:none!important}</style>';
const APP = readFileSync(join(ICI, 'e-app.js'), 'utf8').replace(/\r\n/g, '\n');
export const FIN = '<script src="/cinema.js"></script>';

export function habiller(h, { genre, langue, U, moi, univ, ou, problemes }) {
  const pose = (re, par, quoi, requis = true) => { const a = h; h = h.replace(re, par); if (requis && h === a) problemes.push(`${ou} : Cinéma, ${quoi} introuvable`); };
  pose(/<html([^>]*)>/, (_, a) => `<html${a}${attributs(genre)}>`, '<html>');
  pose(/<\/head>/i, () => `${LIEN}\n${CALE}\n</head>`, '</head>');
  // dans le corps seulement : des commentaires de la feuille parlent de `<header>`, et s'y tromper mange la page
  const corps = h.slice(h.search(/<\/head>/i));
  const tete = corps.match(/<header>[\s\S]*?<\/header>/), bas = corps.match(/<footer>[\s\S]*?<\/footer>/);
  if (!tete || !bas) { problemes.push(`${ou} : Cinéma, menu ou pied introuvable`); return h; }
  pose(tete[0], () => bandeau(tete[0], langue, U, moi, univ), 'menu');
  pose(bas[0], () => pied(bas[0], langue), 'pied');
  // l'ancien tiroir n'est plus là : son bouton non plus
  pose(/[ \t]*var bg=(?:\$\('#burger'\)|document\.getElementById\('burger'\))[\s\S]*?\n  \}\);\r?\n/, '', 'script du tiroir');
  pose(/<\/body>/, `${FIN}\n</body>`, '</body>');

  // la question d'entrée ne s'ouvre d'elle-même que là où elle évite un spoil (découvrir ou revoir) ;
  // ailleurs les voies sous le titre suffisent, et `#choix` l'ouvre toujours
  const ask = h.match(/<dialog class="ask"[\s\S]*?<\/dialog>/);
  if (ask && !/data-parcours="(rewatch|replay)"/.test(ask[0]))
    pose(/[ \t]*else if\([^\n]*\) poseAsk\(\);\r?\n/, '', 'ouverture de la question d’entrée');
  voies(h, langue, moi, pose, problemes, ou);

  if (genre === 'accueil') { pose(/(<div class="m-hd">\s*<h1>[\s\S]*?<\/h1>)/, '$1<script>CIN_T()</script>', 'titre'); pose(/<script>CG_PLAN\(\);<\/script>/, m => m + PRET, 'fin du premier écran');
    // « Dix-neuf » ne se coupe pas à son trait d'union
    pose(/(<span class="m-l">)([\s\S]*?)(<\/span>)/, (_, a, t, z) => a + t.replace(/\p{L}+-\p{L}+/gu, '<span class="nb">$&</span>') + z, 'accroche', false); pose(/<\/head>/i, () => ATTENDRE + '</head>', 'attente'); return h; }

  // le haut de page : la première phrase répète le compteur, celle de la progression reste
  pose(/(<div class="ln-head">[\s\S]*?<\/h1>[\s\S]*?<\/div>)/, '$1<script>CIN_T()</script>', 'titre');
  pose(/(<p class="dek">)[\s\S]*?(<b>[\s\S]*?<\/b>)\s*<\/p>/, '$1$2</p>', 'phrase', false);
  if (/<div class="ticket-row|<div class="wrap ticket-row/.test(h)) {
    const up = h.match(/[ \t]*<p class="upd">[\s\S]*?<\/p>\r?\n?/);
    if (up) {
      h = h.replace(up[0], '');
      pose(/(<div class="wrap ticket-row">[\s\S]*?\r?\n<\/div>)/, (_, a) => `${a}\n${up[0].trim().replace('class="upd"', 'class="upd sous"')}`, 'billet');
    }
  }
  // seul le premier choix est une affaire de voies ; The Witcher en a un second, l'ordre, sans numéro
  let n = 0, groupe = 0;
  pose(/<div class="par-b"[\s\S]*?<\/div>/g, b => { groupe++; return b.replace(/(<button[^>]*>)([\s\S]*?)(<\/button>)/g,
    (_, a, x, z) => `${a}${groupe > 1 ? '' : `<span class="vn">${T[langue].voie}<b>${++n}</b></span>`}<span class="vt">${x}</span>${z}`); }, 'voies', false);
  // les deux liens sous les voies : `e-app.js` les anime, il ne les crée plus (le Dossier n'a pas d'itinéraire)
  if (genre !== 'dossier-sw') pose(/(<div class="ln-go">[\s\S]*?)(\n    <\/div>\s*<\/div>\s*<\/section>)/, (_, a, z) => `${a}
      <div class="iti-2"><button type="button" class="iti-b">${T[langue].iti}</button><button type="button" id="partage-l" class="iti-b">${T[langue].partage}</button></div>${z}`, 'liens sous les voies', /class="ln-go"/.test(h));
  // l'empreinte : ce qui dépend de la progression reprend son état fini avant le premier affichage
  const cle = h.match(/\bKEY *= *'(cg-proto-[\w-]+)'/), veh = cle && vehicule(APP, univ);
  pose(/<\/head>/i, () => `${cle ? `<style>${feuilles(APP)}${veh}</style>\n` : ''}${vueTete(cle ? cle[1] : 'cg-proto-dossier-sw')}\n</head>`, 'empreinte');
  pose(/<div class="ln-map[^>]*id="ln-map"[^>]*><\/div>/, m => m + poser('ln-map'), 'plan de l’empreinte');
  if (cle) {
    pose(/<div class="wrap ticket-row">[\s\S]*?\r?\n<\/div>/, m => m + poser('ticket'), 'billet de l’empreinte');
    pose(/<button class="hud-bar"[\s\S]*?<\/button>/, m => m + poser('hud-btn'), 'barre de l’empreinte');
    pose(/<main id="body">/, m => m + poser('nx') + PRET, 'prochaine sortie de l’empreinte');
    pose(/<\/head>/i, () => ATTENDRE + '</head>', 'attente');
    // le train de série laissait sa place au véhicule à l'arrivée d'`e-app.js`
    if (veh) pose(/var TRAIN='[\s\S]*?<\/svg>';/, `var TRAIN='<span class="veh" aria-hidden="true"></span>';`, 'train');
  }
  if (genre === 'a-venir') pose(/<div id="cal"><\/div>/, m => m + toutDeSuite(langue, "box.id = 'agenda'") + PRET, 'agenda');
  if (genre === 'nouveautes') pose(/<div id="log"><\/div>/, m => m + toutDeSuite(langue, "p.className = 'fx'") + PRET, 'ligne RSS');
  if (genre === 'a-venir' || genre === 'nouveautes') pose(/<\/head>/i, () => ATTENDRE + '</head>', 'attente');
  const { fixes = {}, script = '' } = chiffresDe(genre, langue, h);
  pose(/<div class="ln-board[^>]*>(?:\s*(?:<!--[\s\S]*?-->\s*)?<div class="s"[^>]*>[\s\S]*?<\/div>)+\s*<\/div>/, b => colorer(b).replace(/<b([^>]*)>([^<]+)<\/b>/g, (_, a, x0) => {
    const x = String(fixes[(a.match(/id="([^"]+)"/) || [])[1]] ?? x0);
    return `<b${a} class="pl" aria-label="${x}">${palette(decode(x))}</b>`;
  }) + `<script>${CHIFFRES}${script}})()</script>` + poser('stats'), 'compteur');
  pose(/(<details class="filt">\s*<summary>)[^<]*/, (_, a) => a + SV('<path d="M4 6h16M7 12h10M10 18h4"/>', 'fi') + T[langue].filtres, 'filtres', false);
  return h;
}

export const TEXTES = T;
