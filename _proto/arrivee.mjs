// L'écran d'arrivée des accueils, « les lignes s'ouvrent » (refait le 23 décembre 2026).
// Tout le détail, et ce qui a mordu, est dans notes/10-publication.md, « Écran d’arrivée ».
//
//   0 s      les lignes des univers jaillissent du Nexus, en faisceau, vers le haut et le bas
//   0,4 s    elles s'écartent et s'élargissent en lames
//   0,95 s   chaque lame découvre l'image nette de son univers (dès que la planche est là)
//   2,65 s   les lames s'ouvrent sur l'accueil, et le logo rejoint sa place dans le menu
//
// `BOOT` va dans le <head> (le fond d'encre doit précéder le premier rendu),
// `BOOT_CORPS(langue)` juste après <body>, qui est le premier endroit où poser un élément.

// Une encre par univers, dans l'ordre du site. `cablage.mjs` compte cette table et mesure
// les planches : un univers de plus demande son encre ici, son cadre dans
// `planche-arrivee.py`, et le nombre écrit en lettres dans les quatre langues ci-dessous.
const BOOT_ENCRES = ['#4d9fff', '#e23636', '#f5c842', '#7dd3fc', '#b48cf2',
                     '#a8bf4f', '#e07b39', '#d4a02c', '#2dd4bf', '#45c46b',
                     '#b0bec5', '#dc0000', '#ff5f1f', '#d946ef', '#ffe600', '#43b02a', '#ff9a1f', '#a8f20c', '#ffcb05'];

const BOOT_PHRASES = {
  // L'espagnol, posé le 14 novembre 2026 : les trois de Niko, puis le même ton.
  es: [
    'Restaurando el multiverso',
    'Borrando las anomalías cronológicas',
    'Reiniciando el bucle temporal',
    'Alineando las cronologías',
    'Recalibrando el Animus',
    'Ordenando diecinueve universos',
    'Desenredando los flashbacks',
    'Consultando los archivos',
    'Despertando la Fuerza',
    'Cargando el núcleo de curvatura',
    'Verificando el canon',
    'Contando escenas poscréditos',
    'Volviendo al episodio uno',
    'Clasificando los retcons',
    'Cruzando fechas de estreno',
    'Desfragmentando la continuidad',
    'Puliendo los escudos antispoiler',
    'Invocando el orden de visionado',
    'Calentando el proyector',
    'Desempolvando los cómics',
  ],
  // Le portugais, posé le 15 novembre 2026 : les mêmes vingt, dans le même ton.
  pt: [
    'Restaurando o multiverso',
    'Apagando as anomalias cronológicas',
    'Reiniciando o loop temporal',
    'Alinhando as cronologias',
    'Recalibrando o Animus',
    'Organizando dezenove universos',
    'Desembaraçando os flashbacks',
    'Consultando os arquivos',
    'Despertando a Força',
    'Carregando o núcleo de dobra',
    'Verificando o cânone',
    'Contando as cenas pós-créditos',
    'Voltando ao episódio um',
    'Arquivando os retcons',
    'Cruzando as datas de lançamento',
    'Desfragmentando a continuidade',
    'Polindo os escudos antispoiler',
    'Invocando a ordem para assistir',
    'Aquecendo o projetor',
    'Tirando o pó dos quadrinhos',
  ],
  en: [
    'Restoring the multiverse',
    'Erasing the chronological anomalies',
    'Resetting the time loop',
    'Aligning the timelines',
    'Recalibrating the Animus',
    'Sorting nineteen universes',
    'Untangling the flashbacks',
    'Consulting the archives',
    'Waking up the Force',
    'Charging the warp core',
    'Checking canon status',
    'Counting the post-credit scenes',
    'Rewinding to episode one',
    'Filing the retcons',
    'Cross-checking the release dates',
    'Defragmenting the continuity',
    'Polishing the spoiler shields',
    'Summoning the watch order',
    'Warming up the projector',
    'Dusting off the comics',
  ],
  fr: [
    'Restauration du multivers',
    'Effacement des anomalies chronologiques',
    'Réinitialisation de la boucle temporelle',
    'Alignement des chronologies',
    'Recalibrage de l’Animus',
    'Tri de dix-neuf univers',
    'Démêlage des flashbacks',
    'Consultation des archives',
    'Réveil de la Force',
    'Chargement du cœur de distorsion',
    'Vérification du canon',
    'Comptage des scènes post-générique',
    'Retour à l’épisode un',
    'Classement des retcons',
    'Recoupement des dates de sortie',
    'Défragmentation de la continuité',
    'Astiquage des boucliers anti-spoil',
    'Invocation de l’ordre de visionnage',
    'Préchauffage du projecteur',
    'Dépoussiérage des comics',
  ],
};

// L'étiquette au-dessus de la phrase.
const BOOT_DEPART = { fr: 'Prochain départ', en: 'Now departing', es: 'Próxima salida', pt: 'Próxima partida' };

// Au-dessous de 720 px, la petite planche : une lame y fait 120 px de large au plus.
const PETIT = '(max-width:720px)';

const CSS = `
html.boot::before{content:"";position:fixed;inset:0;z-index:998;background:#131215}
html.boot .brand img{opacity:0}
#cga,#cgl,#cgt{position:fixed;margin:0;pointer-events:none}
#cga{--e:clamp(150px,25vh,226px);--h:calc((100dvh - var(--e))/2/var(--R));--o:calc(var(--h)*var(--k)/2 + 2px);inset:0;z-index:999;overflow:hidden;pointer-events:auto}
#cga div{position:absolute;top:var(--y);left:calc(-1*var(--o));right:calc(-1*var(--o));height:var(--h);display:flex;transform:skewX(var(--a))}
#cga b{position:relative;flex:1;overflow:hidden;background:var(--c);transform-origin:50% var(--pied);animation:cgligne 1s var(--d) both}
@keyframes cgligne{
0%{transform:translateX(calc(var(--p)*(var(--pas) - 100%) + (50dvh - var(--y) - var(--h)/2)*var(--k))) scale(var(--f),0);animation-timing-function:cubic-bezier(.16,1,.3,1)}
42%{transform:translateX(calc(var(--p)*(var(--pas) - 100%) + (50dvh - var(--y) - var(--h)/2)*var(--k))) scale(var(--f),1);animation-timing-function:cubic-bezier(.76,0,.18,1)}
100%{transform:none}}
#cga i{position:absolute;inset:0 1.5px;overflow:hidden;background:#131215;clip-path:var(--clos)}
#cga u{position:absolute;left:50%;top:50%;--l:max(calc((100vw + 2*var(--o))/var(--m) + var(--h)*var(--k)),calc(var(--h)*.667));width:var(--l);height:calc(var(--l)*1.5);background-image:url(/images/arrivee.webp);background-repeat:no-repeat;background-size:calc(var(--N)*100%) 100%;background-position:var(--x) 0;transform:translate(-50%,-50%) skewX(calc(-1*var(--a)))}
@media ${PETIT}{#cga u{background-image:url(/images/arrivee-m.webp)}}
html.boot-img #cga i{animation:cgimage .75s cubic-bezier(.16,1,.3,1) calc(var(--q)*45ms) both}
html.boot-img #cga u{animation:cgpose 2.2s cubic-bezier(.16,1,.3,1) calc(var(--q)*45ms) both}
@keyframes cgimage{from{clip-path:var(--clos)}to{clip-path:var(--ouvert)}}
@keyframes cgpose{from{transform:translate(-50%,-50%) skewX(calc(-1*var(--a))) scale(1.35)}to{transform:translate(-50%,-50%) skewX(calc(-1*var(--a))) scale(1.02)}}
#cgl{z-index:1001;left:50%;top:calc(50dvh - 46px);width:min(600px,82vw);height:auto;transform:translate(-50%,-50%);clip-path:inset(0 50%)}
html.boot-logo #cgl{animation:cglogo .8s cubic-bezier(.16,1,.3,1) both}
@keyframes cglogo{to{clip-path:inset(-10% 0)}}
#cgt{z-index:1001;left:0;right:0;top:calc(50dvh - 4px);display:flex;flex-direction:column;align-items:center;gap:11px;text-align:center;font-family:'Big Shoulders Display','BSD repli',sans-serif;text-transform:uppercase;line-height:1}
#cgt span{background:#fffdf7;color:#0e0e10;clip-path:polygon(0 0,100% 0,calc(100% - 9px) 100%,0 100%);padding:6px 19px 6px 12px;font-weight:800;font-size:16px;letter-spacing:.07em;animation:cgetiq .5s cubic-bezier(.16,1,.3,1) .2s both}
@keyframes cgetiq{from{clip-path:polygon(0 0,0 0,0 100%,0 100%)}}
#cgt p{margin:0;font-weight:900;font-size:clamp(18px,calc(190vw/var(--n)),32px);letter-spacing:.02em;color:#fffdf7;white-space:nowrap}
#cgt em{display:inline-block;font-style:normal;white-space:pre;transform-origin:50% 0;animation:cgpalette .34s cubic-bezier(.3,1.2,.5,1) calc(.35s + var(--j)*16ms) both}
@keyframes cgpalette{0%{opacity:0;transform:perspective(160px) rotateX(-88deg)}1%{opacity:1}}
@media (max-width:720px){#cga{--e:158px}#cgl{top:calc(50dvh - 35px)}#cgt{top:calc(50dvh - 8px);gap:9px}#cgt span{font-size:14px;padding:5px 16px 5px 10px}}
@media (max-height:480px){#cga{--e:132px}#cgl{top:calc(50dvh - 34px);width:min(380px,82vw)}#cgt{top:calc(50dvh - 8px);gap:8px}}
html.boot-out::before{opacity:0;transition:opacity .28s}
html.boot-out #cga{pointer-events:none}
html.boot-out #cga b{animation:cgouvre .6s cubic-bezier(.7,0,.2,1) calc(var(--q)*32ms) both}
@keyframes cgouvre{from{transform:none}to{transform:translateY(var(--fuite))}}
html.boot-out #cgt{opacity:0;transition:opacity .16s}
@media (prefers-reduced-motion:reduce){
#cga b,#cga i,#cga u,#cgl,#cgt *,html.boot-img #cga i,html.boot-img #cga u,html.boot-logo #cgl,html.boot-out #cga b{animation:none}
#cgl{clip-path:none}html.boot-img #cga i{clip-path:var(--ouvert)}
#cga,#cgl{transition:opacity .3s}html.boot-out #cga,html.boot-out #cgl{opacity:0}}
`.replace(/\n/g, '');

// Dans le <head> : décider si l'écran se joue, charger les deux images, fixer l'heure de sortie.
// Les fonctions ci-dessous partent telles quelles dans la page : pas de commentaire dedans.
//  · la sortie attend 1,7 s d'images à l'écran et le document prêt, 5,2 s au plus ;
//  · `screen.width` : ce script passe avant `<meta viewport>`, où un téléphone se dit large de 980 px et prenait les deux planches ;
//  · `r.cg0` est l'instant où les lignes sont parties, posé par le corps ;
//  · un clic, un toucher ou une touche passent l'écran.
function tete(PETIT) {
  try {
    var r = document.documentElement, S = sessionStorage;
    if ((S.getItem('cg-boot') || (window.CG_OPT && CG_OPT.o.arrivee)) && !/[?&]boot\b/.test(location.search)) return;
    S.setItem('cg-boot', '1');
    r.classList.add('boot');
    var t0 = performance.now(), fini = 0, img = 0, dom = document.readyState !== 'loading';
    var now = function () { return performance.now() };
    var sortir = function () {
      if (fini) return; fini = 1;
      removeEventListener('pointerdown', passer, true); removeEventListener('keydown', passer, true);
      if (window.cgSortie) cgSortie();
      r.classList.add('boot-out');
      setTimeout(function () {
        r.classList.remove('boot', 'boot-img', 'boot-logo', 'boot-out');
        ['cga', 'cgl', 'cgt'].forEach(function (i) { var e = document.getElementById(i); if (e) e.remove() });
      }, 860);
    };
    var passer = function () { setTimeout(sortir, Math.max(0, (r.cg0 || now()) + 1000 - now())) };
    var pret = function () { if (img && dom) setTimeout(sortir, Math.max(0, img + 1700 - now())) };
    addEventListener('pointerdown', passer, true); addEventListener('keydown', passer, true);
    if (!dom) document.addEventListener('DOMContentLoaded', function () { dom = true; pret() });
    var logo = new Image(), pl = new Image();
    logo.onload = logo.onerror = function () { r.classList.add('boot-logo') };
    pl.onload = pl.onerror = function () {
      setTimeout(function () { r.classList.add('boot-img'); img = now(); pret() }, Math.max(0, (r.cg0 || now()) + 950 - now()));
    };
    logo.src = '/images/logo-chronologeek.webp';
    pl.src = screen.width <= 720 || matchMedia(PETIT).matches ? '/images/arrivee-m.webp' : '/images/arrivee.webp';
    setTimeout(sortir, 5200);
  } catch (e) {}
}

// Après <body> : les lames, le logo, la phrase. La moitié des univers au-dessus de la bande,
// l'autre au-dessous ; autant d'étages que l'écran en demande pour qu'une lame reste lisible.
//  --p : place de la lame depuis le milieu de son étage ; --q : la même, sans signe ;
//  --pas : l'écart entre deux lignes du faisceau ; --f : la finesse d'une ligne.
// `cgSortie` envoie le logo sur celui du menu ; si le menu n'est pas à l'écran, il s'efface.
function corps(C, T, D) {
  var r = document.documentElement, d = document, W = innerWidth, H = innerHeight, N = C.length;
  if (!r.classList.contains('boot')) return;
  var el = function (n, p) { var e = d.createElement(n); if (p) p.appendChild(e); return e };
  var demi = Math.ceil(N / 2), R = H < 480 ? 1 : Math.ceil(demi / Math.max(5, Math.floor(W / 95)));
  var deg = W < 720 ? 5 : 8, a = el('div');
  a.id = 'cga'; a.setAttribute('aria-hidden', 'true');
  a.style.cssText = '--R:' + R + ';--N:' + N + ';--a:-' + deg + 'deg;--k:' + Math.tan(deg * Math.PI / 180).toFixed(4);
  var k = 0;
  [[demi, 0], [N - demi, 1]].forEach(function (m) {
    for (var j = 0, reste = m[0]; j < R; j++) {
      var n = Math.ceil(reste / (R - j)), bas = m[1], loin = bas ? j : R - 1 - j, g = el('div', a);
      reste -= n;
      g.style.cssText = '--m:' + n + ';--pas:' + (W < 720 ? 7 : 11) + 'px;--f:' + ((W < 720 ? 4 : 6) * n / W).toFixed(4) +
        ';--y:calc(' + (bas ? '50dvh + var(--e)/2 + ' : '') + 'var(--h)*' + j + ');--pied:' + (bas ? 0 : 100) + '%;--d:' + loin * .1 +
        's;--clos:inset(' + (bas ? '0 0 100%' : '100% 0 0') + ');--ouvert:inset(' + (bas ? '6px 0 0' : '0 0 6px') +
        ');--fuite:' + (bas ? '' : '-') + (R * 104) + '%';
      for (var i = 0; i < n; i++, k++) {
        var p = i - (n - 1) / 2, b = el('b', g);
        b.style.cssText = '--c:' + C[k] + ';--p:' + p + ';--q:' + Math.abs(p) + ';--x:' + (k / (N - 1) * 100) + '%';
        el('u', el('i', b));
      }
    }
  });
  var l = el('img'); l.id = 'cgl'; l.alt = ''; l.width = 1143; l.height = 101; l.src = '/images/logo-chronologeek.webp';
  var t = el('div'), s = T[Math.random() * T.length | 0], j = 0; t.id = 'cgt'; t.setAttribute('aria-hidden', 'true');
  el('span', t).textContent = D;
  var q = el('p', t); q.style.setProperty('--n', s.length);
  Array.from(s).forEach(function (c) { var e = el('em', q); e.textContent = c; e.style.setProperty('--j', j++) });
  d.body.append(a, l, t);
  r.cg0 = performance.now();
  window.cgSortie = function () {
    var but = d.querySelector('.brand img'), o = l.getBoundingClientRect(), v = but && but.getBoundingClientRect(), calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (calme || !l.animate) return;
    var la = v && v.width && v.bottom > 0 && v.top < innerHeight;
    l.animate(la ? { transform: ['translate(-50%,-50%)', 'translate(-50%,-50%) translate(' + (v.left + v.width / 2 - o.left - o.width / 2) + 'px,' + (v.top + v.height / 2 - o.top - o.height / 2) + 'px) scale(' + v.width / o.width + ')'] }
      : { opacity: [1, 0] }, { duration: la ? 760 : 250, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
  };
}

const compact = f => f.toString().replace(/\n\s*/g, ' ');

export const BOOT = `<script>(${compact(tete)})(${JSON.stringify(PETIT)})</script>\n<style>${CSS}</style>`;

export const BOOT_CORPS = langue =>
  `<script>(${compact(corps)})(${JSON.stringify(BOOT_ENCRES)},` +
  `${JSON.stringify(BOOT_PHRASES[langue] || BOOT_PHRASES.en)},${JSON.stringify(BOOT_DEPART[langue] || BOOT_DEPART.en)})</script>`;
