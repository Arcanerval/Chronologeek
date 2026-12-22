/* tactile.mjs — le site sous le doigt, posé à la publication (22 décembre 2026).

   `survol()` réserve chaque `:hover` à qui a vraiment une souris : un téléphone
   n'a pas de survol, il l'imite au premier tap et le laisse collé jusqu'au
   suivant. Les sources écrivent `:hover` comme avant, la règle s'ajoute ici —
   vingt-cinq pages et le CSS d'`e-app.js` n'ont donc rien à retenir.

   `TACTILE` est le CSS commun : retour à l'appui, zones de tap, champs à 16 px.
   Il entre dans toutes les pages avec le sélecteur de langue.

   `verifier.mjs` sort en erreur si un `:hover` nu arrive dans une page. */

export const SOURIS = '@media(hover:hover) and (pointer:fine)';

// Coupe une liste de sélecteurs aux virgules de premier niveau : `:is(a,b)` reste entier.
function selecteurs(s) {
  const out = []; let p = 0, d = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(' || s[i] === '[') p++;
    else if (s[i] === ')' || s[i] === ']') p--;
    else if (s[i] === ',' && !p) { out.push(s.slice(d, i)); d = i + 1; }
  }
  return [...out, s.slice(d)];
}

function regle(prelude, corps) {
  const l = selecteurs(prelude), nu = l.filter(x => !x.includes(':hover')), h = l.filter(x => x.includes(':hover'));
  return (nu.length ? `${nu.join(',')}{${corps}}` : '') +
    `${SOURIS}{${h.join(',').trim()}{${nu.length ? corps.replace(/\s*\n\s*/g, '') : corps}}}`;
}

// Une feuille entière : on la lit au caractère, commentaires et chaînes sautés.
export function survolCss(css) {
  let out = '', debut = 0, i = 0; const pile = [];     // pile : une règle @ est-elle une souris ?
  const saute = k => {
    if (css.startsWith('/*', k)) { const f = css.indexOf('*/', k + 2); return f < 0 ? css.length : f + 2; }
    if (css[k] === '"' || css[k] === "'") { let f = k + 1; while (f < css.length && css[f] !== css[k]) f += css[f] === '\\' ? 2 : 1; return f + 1; }
    return k;
  };
  while (i < css.length) {
    const s = saute(i);
    if (s !== i) { i = s; continue; }
    if (css[i] === ';') { i++; out += css.slice(debut, i); debut = i; continue; }
    if (css[i] === '}') { i++; out += css.slice(debut, i); debut = i; pile.pop(); continue; }
    if (css[i] !== '{') { i++; continue; }
    const tete = css.slice(debut, i), m = tete.match(/^(?:\s|\/\*[\s\S]*?\*\/)*/)[0], prelude = tete.slice(m.length);
    if (prelude[0] === '@' && !/^@(font-face|page|property|counter-style)/.test(prelude)) {
      pile.push(/hover:\s*hover/.test(prelude)); i++; out += css.slice(debut, i); debut = i; continue;
    }
    let f = i + 1;
    while (f < css.length && css[f] !== '}') { const t = saute(f); f = t !== f ? t : f + 1; }
    const nue = prelude.replace(/\/\*[\s\S]*?\*\//g, '');
    out += nue.includes(':hover') && !pile.includes(true) ? m + regle(nue, css.slice(i + 1, f)) : css.slice(debut, f + 1);
    i = debut = f + 1;
  }
  return out + css.slice(debut);
}

// Le CSS écrit dans les chaînes d'un script : une règle entière dans une chaîne.
export function survolJs(js) {
  return js.replace(/(['}]|\*\/)([^{}'"`;\n]*:hover[^{}'"`;\n]*)\{((?:[^{}'\n]|\\')*)\}/g,
    (tout, avant, prelude, corps) => /^\s*@/.test(prelude) ? tout : avant + regle(prelude, corps));
}

export function survol(texte, fichier) {
  if (/\.css$/.test(fichier)) return survolCss(texte);
  if (/\.js$/.test(fichier)) return survolJs(texte);
  if (/\.html$/.test(fichier)) return texte.replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (_, a, css, b) => a + survolCss(css) + b);
  return texte;
}

/* Une zone de tap s'agrandit par un `::before` transparent : le dessin ne bouge
   pas, le doigt vise plus large. Les débords ont été mesurés à 375 px pour ne pas
   mordre sur le voisin : les arrêts du plan, à 15 px l'un de l'autre chez The
   Walking Dead, ne grandissent qu'en hauteur. */
const zone = (sel, inset) => sel.split(',').map(s => s + '::before').join(',') + `{content:"";position:absolute;inset:${inset}}`;

export const TACTILE = '<style>html{-webkit-tap-highlight-color:transparent}' +
  'a,button,summary,label,select{touch-action:manipulation}' +
  'button:not(.bu-head){-webkit-user-select:none;user-select:none}' +
  // l'appui : `scale` et non `transform`, que la moitié des boutons emploie déjà
  'a:active,button:active,summary:active{filter:brightness(.8)}a:active,button:not(.bu-head):active{scale:.97}svg a:active{scale:none}' +
  // le bouton « remonter » : sa seconde image vit au survol, que le doigt n'a pas.
  // Elle se montre à l'appui et pendant toute la remontée (classe `monte`)
  '#totop.monte{opacity:1;transform:none}#totop:active .nl,#totop.monte .nl{opacity:0}#totop:active .hv,#totop.monte .hv{opacity:1}#totop:active{filter:none}' +
  '@media(pointer:coarse){' +
  // sous 16 px, un iPhone zoome dans le champ et ne revient pas
  'input,select,textarea{font-size:16px!important}' +
  '.brand,.iti-b,.nx-a,.cg-filt,.xg,.av-go,.fl-go,.fl-next,.ztabs button,.sgroup button,.srow button{position:relative}' +
  zone('.bu-chk', '-13px') + zone('.iti li button', '-12px') + '.iti-g button{min-height:36px}' + zone('.lm-st', '-13px -2px') + zone('.brand', '-13px 0') +
  zone('.iti-b,.nx-a,.fl-next', '-10px -6px') + zone('.cg-filt', '-9px 0') + zone('.ztabs button', '-8px -2px') +
  zone('.fl-go,.av-go,.xg', '-4px -2px') + zone('.sgroup button,.srow button', '-4px -3px') +
  zone('.bu-link', '-9px -9px -9px -1px') + zone('.bu-buy', '-9px -2px -9px -16px') + '}' +
  // « Maj + clic » ne veut rien dire sans clavier
  '@media not all and (hover:hover) and (pointer:fine){.rng-h{display:none}}' +
  // le lien de partage se montrait par le survol collé, carte ouverte : il s'y
  // montre pour de bon, et fermée il ne se tape plus sans se voir. Les cartes du
  // Dossier ne s'ouvrent pas : il y reste visible, à côté du livre
  '@media not all and (hover:hover) and (pointer:fine){.bu-card:has(.bu-head[aria-expanded=true]) .bu-link,.bu-card:not(:has(.bu-head[aria-expanded])) .bu-link{opacity:1}' +
  '.bu-card:has(.bu-head[aria-expanded=false]) .bu-link{pointer-events:none}}</style>' +
  // sans écouteur de toucher, Safari n'applique pas `:active`
  '<script>addEventListener("touchstart",function(){},{passive:true});' +
  '(function(){var t,m;function fin(){clearTimeout(m);m=setTimeout(function(){t.classList.remove("monte");t=0},700)}' +
  'addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#totop");if(b){t=b;b.classList.add("monte");fin()}},true);' +
  'addEventListener("scroll",function(){if(t)fin()},{passive:true})})()</script>';
