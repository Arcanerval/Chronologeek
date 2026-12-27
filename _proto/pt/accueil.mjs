/* L'accueil en portugais : ses textes sont tous au lexique commun. Restent
   les bascules du script de la page, `EN ? anglais : français`, qui sur une
   page portugaise prendraient le français. */
export default {
  'Central Station': 'Estação central',
  Nexus: 'Nexus',
  // du code, pas du texte
  'view()': 'view()', 'px)': 'px)', '(min-width:': '(min-width:', 'scale(-1 1)': 'scale(-1 1)', '640w,': '640w,',
};
export const RETOUCHES = [
  /* les noms des univers : ceux de l'anglais */
  ['if(EN&&x.nameEn) x.name=x.nameEn;', 'if(x.nameEn) x.name=x.nameEn;'],
  /* les stations du plan : decomptes.mjs écrit le portugais dans les deux colonnes */
  ['return [EN?e[1]:e[0],e[2],e[3]];', 'return [e[1],e[2],e[3]];'],
  ["var MOTS=EN?['works','eras','seen','stations','Updated: ']:['œuvres','ères','vues','stations','À jour : '];",
   "var MOTS=['obras','eras','vistas','estações','Atualizado: '];"],
];
