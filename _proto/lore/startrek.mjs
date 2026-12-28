/* Star Trek garde ses textes dans ses données (`type:"note"`, écrits par Niko). Ici, par date :
 * `de`, les œuvres que le texte dévoile (leur `id` : le titre vient des données, dans la langue de la page ;
 * `+` ajoute la saison et l'épisode), et la ligne « Vous quittez… » là où l'on quitte vraiment quelque chose.
 * `voie` : le bandeau est aussi l'aiguillage vers la chronologie Kelvin ; ses deux lignes viennent de `cinema.js` (`T.prime`). */
export default {
  '2063': { de: ['st-fc-1'] },
  '2156-2160': { de: ['st-tos-1'], fr: 'Vous quittez Enterprise', en: 'You are leaving Enterprise', es: 'Sales de Enterprise', pt: 'Você está saindo de Enterprise' },
  '2161': { de: ['st-ent-10+'] },
  '2233': { de: ['st-st09-1'] },
  '2387': { de: ['st-st09-1', 'st-pic-1'], voie: true },
};
