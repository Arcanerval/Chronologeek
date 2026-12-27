/* ═══ L'EMPREINTE DU PREMIER ÉCRAN ═══════════════════════════════════════════
   Le billet, le plan, la barre du bas et la prochaine sortie dépendent de ce que
   le visiteur a coché : la page les écrit en fin de corps, puis `app.js` et
   `cinema.js` les finissent. Au téléphone, on voyait donc le billet « Commencer »,
   puis le bon, puis sa version dorée.

   La page garde leur état fini dans `localStorage` (`cg-vue:<adresse>`), et les
   repose ici, pendant la lecture du HTML, donc avant le premier affichage.
     · `sig()` : la progression, le mode et les réglages au moment de la photo. S'ils
       ont changé ailleurs (autre langue, import), l'empreinte est fausse : le billet
       et la barre gardent leur place, contenu caché (`cg-att`), jusqu'au vrai.
     · une écriture identique à celle de la visite d'avant est ignorée : sans quoi la
       page effacerait le véhicule, la coupe du titre et les couleurs déjà posés.
     · `V` change quand le balisage de ces blocs change : une vieille empreinte
       n'est alors plus reposée. */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { survolJs } from './tactile.mjs';

const ICI = dirname(fileURLToPath(import.meta.url));
export const V = 2;

// Part telle quelle dans la page : pas de commentaire dedans.
function vue(K, V) {
  var H = document.documentElement, P = location.pathname.replace(/\.html$/, ''), C = 'cg-vue:' + P, L = null, v = null, bon = false, ecrits = {}, pret = false;
  var cle = new RegExp('^(' + K + '(-|$)|cg-perso|cg-titres|cg-options|cg-filtres)');
  var hors = /[?&](de|a|embed|integre)=/.test(location.search);
  function h(s) { for (var n = 5381, i = 0; i < s.length; i++) n = n * 33 ^ s.charCodeAt(i) | 0; return n + '.' + s.length }
  function sig() {
    for (var t = [], i = 0; i < L.length; i++) { var k = L.key(i); if (cle.test(k)) t.push(k + '=' + L.getItem(k)) }
    return h(t.sort().join('|') + (/^#(rewatch|replay|release)$/.test(location.hash) ? location.hash : ''));
  }
  function id(i) { return document.getElementById(i) }
  try {
    L = localStorage;
    if (!hors) v = JSON.parse(L.getItem(C) || 'null');
    bon = !!v && v.v === V && v.s === sig();
    if (!bon && !hors && (L.getItem(K) || '').length > 2) { H.classList.add('cg-att'); setTimeout(function () { H.classList.remove('cg-att') }, 7000) }
    if (bon && v.f) H.classList.add('cg-fini');
  } catch (e) { bon = false }
  function garder(e, prop, base, nom) {
    if (!e) return;
    var D = Object.getOwnPropertyDescriptor(base, prop), der = null, deja = bon && v.b[nom] || [];
    ecrits[nom] = [];
    Object.defineProperty(e, prop, { configurable: true, get: D.get, set: function (x) {
      var m = h(String(x)); if (ecrits[nom].indexOf(m) < 0) ecrits[nom].push(m); if (ecrits[nom].length > 4) ecrits[nom].shift();
      if (!pret && deja.indexOf(m) > -1) return;
      if (m === der && prop === 'innerHTML') return;
      der = m; D.set.call(this, x);
    } });
  }
  var F = {
    poser: function (i) {
      var e = id(i);
      try {
        if (i === 'nx') {
          var x = bon && v.n; if (!x) return;
          document.currentScript.insertAdjacentHTML('afterend', x); H.classList.remove('res-nx'); return;
        }
        if (i === 'stats') {
          var B = document.querySelectorAll('.ln-board .s'); if (!bon || !v.t || B.length !== v.t.length) return;
          v.t.forEach(function (y, j) { var b = B[j].querySelector('b'); if (b && y[0] != null && b.textContent !== y[0] && b.getAttribute('aria-label') !== y[0]) b.textContent = y[0]; if (y[1]) B[j].hidden = true });
          return;
        }
        if (bon && v.h[i] && (i !== 'ln-map' || v.w === innerWidth)) {
          e.innerHTML = v.h[i];
          if (i === 'ln-map') { e.dataset.vu = '1'; e.style.cssText = v.p || '' }
        } else if (bon && i === 'ln-map') v.b.map = [];
      } catch (z) { bon = false }
      if (i === 'ln-map') garder(e, 'innerHTML', Element.prototype, 'map');
      if (i === 'ticket') {
        ['t-k', 't-nm', 't-st'].forEach(function (k) { garder(id(k), 'textContent', Node.prototype, k) });
        garder(id('start'), 'innerHTML', Element.prototype, 'start');
      }
    },
    fini: function () { pret = true; H.classList.remove('cg-att') },
    photo: function () {
      if (!L || hors || !pret || H.classList.contains('cg-fini-go')) return;
      var o = { v: V, s: sig(), t: [], w: innerWidth, d: Date.now(), h: {}, b: ecrits, f: H.classList.contains('cg-fini') }, m = id('ln-map'), n = document.querySelector('.nx');
      ['ln-map', 'ticket', 'hud-btn'].forEach(function (i) { var e = id(i); if (e && e.firstChild) o.h[i] = e.innerHTML });
      if (m) o.p = m.style.cssText;
      if (n) o.n = n.outerHTML;
      [].forEach.call(document.querySelectorAll('.ln-board .s'), function (s) { var b = s.querySelector('b'); o.t.push([b && (b.getAttribute('aria-label') || b.textContent), s.hidden]) });
      try {
        for (var A = [], i = 0; i < L.length; i++) { var k = L.key(i); if (k.indexOf('cg-vue:') === 0 && k !== C) A.push(k) }
        if (A.length > 23) { A.map(function (k) { return [(/"d":(\d+)/.exec(L.getItem(k)) || [])[1] || 0, k] }).sort(function (a, b) { return a[0] - b[0] }).slice(0, A.length - 23).forEach(function (a) { L.removeItem(a[1]) }) }
        L.setItem(C, JSON.stringify(o));
      } catch (e) { try { L.removeItem(C) } catch (z) {} }
    }
  };
  return F;
}

export const tete = cle => '<style>.cg-att .ticket>*,.cg-att #hud-btn>*{visibility:hidden}</style>\n' +
  `<script>window.CG_VUE=(${vue.toString().replace(/\n\s*/g, ' ')})(${JSON.stringify(cle)},${V})</script>`;
// le navigateur attend `#pret` pour peindre la première fois : le premier écran sort entier, au lieu de
// se compléter morceau par morceau (Chrome et Android ; ailleurs la ligne est ignorée)
export const ATTENDRE = '<link rel="expect" href="#pret" blocking="render"/>\n';
export const PRET = '<i id="pret" hidden></i>';
export const poser = i => `<script>CG_VUE.poser(${JSON.stringify(i)})</script>`;

/* Deux feuilles qu'`e-app.js` pose à son arrivée : la ligne terminée, la prochaine sortie.
   Il les garde (les protos en vivent) ; la page les a d'avance. */
export function feuilles(app) {
  const prend = (deb, fin) => {
    const a = app.indexOf(deb), z = app.indexOf(fin, a);
    if (a < 0 || z < 0) throw new Error(`empreinte : feuille « ${deb} » introuvable dans e-app.js`);
    const css = new Function('return (' + app.slice(app.indexOf('=', a) + 1, z + fin.length).trim().replace(/;$/, '') + ')')();
    if (typeof css !== 'string' || css.length < 900) throw new Error(`empreinte : feuille « ${deb} » illisible`);
    return css;
  };
  return prend("var CSS =\n    '.ticket{position:relative}'", "}';\n") +
    prend('var CSS = [\n    /* Les dix pages posent `.intro', "].join('');");
}

/* Un bloc d'`e-app.js` qui ne dépend de rien (l'agenda d'« À venir », la ligne RSS des
   Nouveautés) joue dans la page, à la lecture : celui d'`app.js` le trouve fait et passe. */
export function toutDeSuite(langue, marque) {
  const app = readFileSync(join(ICI, langue === 'es' || langue === 'pt' ? `e-app-${langue}.js` : 'e-app.js'), 'utf8').replace(/\r\n/g, '\n');
  const i = app.indexOf(marque), a = app.lastIndexOf('\n(function(){', i), z = app.indexOf('\n})();', i);
  const bloc = app.slice(a + 1, z + 6).replace("document.readyState === 'loading'", 'false').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*\n/g, '\n');
  if (i < 0 || a < 0 || z < 0 || !bloc.includes('if (false)')) throw new Error(`empreinte : bloc « ${marque} » introuvable`);
  // la règle du tactile, comme pour `app.js` : pas de survol sans souris
  return `<script>window.CG_RES=function(c){document.documentElement.classList.remove('res-'+c)};\n${survolJs(bloc)}</script>`;
}

/* Le véhicule de l'univers : sa feuille, écrite par `e-app.js` à son arrivée, part dans la page.
   Le bloc est exécuté ici avec un faux document : une seule source pour les tailles. */
export function vehicule(app, url) {
  const a = app.lastIndexOf('(function(){', app.indexOf('var VEHICULES = {')), z = app.indexOf('\n})();', a);
  if (a < 0 || z < 0) throw new Error('empreinte : bloc des véhicules introuvable dans e-app.js');
  let css = '';
  const doc = { createElement: () => ({}), head: { appendChild: s => { css = s.textContent } }, querySelectorAll: () => [], body: {} };
  new Function('window', 'location', 'document', 'MutationObserver', app.slice(a, z + 6))({}, { pathname: url }, doc, class { observe() {} });
  return css;
}
