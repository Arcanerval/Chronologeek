/* contrastes.mjs — les petits textes sous 4,5:1, remis au-dessus (22 décembre 2026).

   Mesurés au navigateur sur trente pages, à deux largeurs. **Aucune couleur
   d'univers ne bouge** (`notes/02-charte-couleurs.md`) : c'est l'encre posée
   dessus, ou le texte écrit dans cette couleur, qui s'éclaircit. Une seule
   feuille, posée après le CSS des pages : vingt-cinq sources à ne pas retoucher.

   Le rouge d'Umbrella (#dc0000) est le plus sombre des dix-neuf : il ne se lit
   en texte sur le fond du site qu'éclairci. */

const clair = (v, p) => `color-mix(in srgb,${v} ${p}%,#fffdf7)`;

export const CONTRASTES = '<style>' +
  // la plaque d'ère : son encre est pleine, les teintes d'ère ne laissent pas de marge
  '.stn-txt .stn-k,.stn-cx .lab{color:#fffdf7}' +
  `.stn-txt .stn-saga{color:${clair('var(--hot)', 60)}}` +
  `.cx:not([data-w]){background:${clair('var(--k)', 93)}}.cx b{color:${clair('var(--k)', 70)}}` +
  // les onglets des colonnes et le tableau des départs
  `.ztabs .zt-n,.fl-go .zt-n{opacity:.9}.ztabs button[aria-selected=true] .zt-n b,.dep-n b{color:${clair('var(--k)', 65)}}` +
  `.ln-code,a.nt-code{background-image:linear-gradient(rgba(255,253,247,.08),rgba(255,253,247,.08))}` +
  // les pastilles rouges à encre blanche, Marvel et Resident Evil : 5 % plus sombres
  '.f-uni i.w,.code.w,.tl-code.w,.cx[data-w],.av-k,.av-ban-k,.av-term .av-dot{background-image:linear-gradient(rgba(0,0,0,.05),rgba(0,0,0,.05))}' +
  // leur nom écrit en rouge sur le fond du site
  `:is([style*="--c:var(--re)"],[style*="--c:var(--mcu)"],[style*="--c:var(--mv)"],[style*="--c:var(--da)"]) :is(.cta,.u),.rel:is([style*="--c:var(--re)"],[style*="--c:var(--mcu)"],[style*="--c:var(--mv)"],[style*="--c:var(--da)"]) .bu-time .dn,` +
  `.rel:is([style*="--c:var(--re)"],[style*="--c:var(--mcu)"],[style*="--c:var(--mv)"],[style*="--c:var(--da)"]) .cd:not(.soonest){color:${clair('var(--c)', 58)}}` +
  `.f-card .f-hor{color:${clair('var(--uni)', 72)}}` +
  `.nx{--nx-c:${clair('var(--uni)', 68)}!important}` +
  // Assassin's Creed : le cadre des souvenirs, plus clair sur la carte, plus sombre
  // sur la plaque blanche d'un essentiel
  `.bu-time .mem,.bu-time .mem i{color:${clair('var(--memory)', 72)}}` +
  '.cg-niv .bu:has(.bu-tags .lv.must) .bu-time :is(.mem,.mem i){color:color-mix(in srgb,var(--memory) 72%,#131215)}' +
  // une ancre s'arrête sous le bandeau collé, pas derrière
  '.bu[id]{scroll-margin-top:118px}' +
  '</style>';
