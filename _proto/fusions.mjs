/* fusions.mjs — des saisons regroupées en un seul arrêt, et les coches qui suivent.

   Un regroupement garde l'identifiant de son premier bloc. Les autres disparaissent des
   données : restés dans le stockage du visiteur, ils gonfleraient le décompte de l'accueil.
   Et le bloc gardé n'est « vu » que si **tous** l'étaient, sans quoi avoir fini la saison 1
   cocherait les six suivantes.

   Une seule fois par visiteur et par bloc (`cg-fusions`). Une progression partielle passe
   dans la clé de l'ordre de sortie, dont la page tire ses morceaux (`<ancien id>-rl…`) :
   elle n'y est pas perdue. DC et DC Animation n'ont pas ce parcours.

   Regrouper de nouveau : une ligne ici, `sorties/<u>.json` avec `covers`, puis la chaîne.
   « ! » devant un identifiant : à retirer, sans qu'il compte dans « tous ». */
export const FUSIONS = {
  'cg-proto-twd': {
    'twd-ftwd-2': ['twd-ftwd-3'],
    'twd-twd-1': ['twd-twd-2'],
    'twd-twd-4': ['twd-twd-5'],
    'twd-twd-6': ['twd-twd-7', 'twd-twd-8'],
    'twd-ftwd-5': ['twd-ftwd-6'],
    'twd-ftwd-8': ['twd-ftwd-9'],
    'twd-wb-1': ['twd-wb-2'],
    'twd-twd-10': ['twd-twd-11'],
    'twd-twd-12': ['twd-twd-13', '!twd-twd-14'],
    'twd-dc-2': ['!twd-dc-3'],
  },
  'cg-proto-st': {
    'st-ent-2': ['st-ent-3', 'st-ent-4', 'st-ent-5'],
    'st-snw-1': ['st-snw-2', 'st-snw-3', 'st-snw-4'],
    'st-tng-1': ['st-tng-2', 'st-tng-3', 'st-tng-4', 'st-tng-5', 'st-tng-6'],
    'st-tng-16': ['st-tng-17'],
    'st-voy-14': ['st-voy-15'],
    'st-voy-27': ['st-voy-28'],
    'st-voy-40': ['st-voy-41'],
    'st-voy-62': ['st-voy-63', 'st-voy-64', 'st-voy-65'],
    'st-ld-1': ['st-ld-2'],
    'st-ld-3': ['st-ld-4'],
    'st-pro-1': ['st-pro-2', 'st-pro-3'],
    'st-disco-4': ['st-disco-5'],
    'st-disco-6': ['st-disco-7'],
  },
  'cg-proto-avatar': {
    'avt-s1e01-10': ['avt-s1e11-16'],
    'avt-la-legende-de-korra-livre-2-les-esprits': ['avt-la-legende-de-korra-livre-3-le-changemen'],
  },
  'cg-proto-dcanim': {
    'dca-jlu-1': ['dca-jlu-2'],
  },
  'cg-proto-dc': {
    'dc-titans-s1': ['dc-titans-s2'],
    'av-arrow-s12': ['av-arrow-s3e1-3'],
    'av-flash-s8e6-20': ['av-flash-s9'],
    'dc-stargirl-s1': ['dc-stargirl-s2', 'dc-stargirl-s3'],
    'dc-titans-s3': ['dc-titans-s4'],
  },
  'cg-proto-monsterverse': {
    'mv-monarch-s1': ['mv-monarch-s2'],
  },
};

/* Posé dans le <head> : avant que la page, ou l'accueil, ne lise la progression. */
const SCRIPT = F => '<script>(function(F){try{var L=localStorage,J=function(k){return JSON.parse(L.getItem(k)||"{}")||{}},' +
  'V=J("cg-fusions"),n=0;for(var k in F){var p=J(k),a=J(k+"-alt"),m=0,x=0;for(var g in F[k]){' +
  'var o=F[k][g],q=[g].concat(o.filter(function(i){return i[0]!=="!"}));' +
  'if(!V[g]){V[g]=n=1;if(!q.every(function(i){return p[i]}))q.forEach(function(i){if(p[i]){a[i]=x=1;delete p[i];m=1}})}' +
  'o.forEach(function(i){i=i.replace("!","");if(p[i]){delete p[i];m=1}})}' +
  'if(m)L.setItem(k,JSON.stringify(p));if(x&&!/-(dc|dcanim)$/.test(k))L.setItem(k+"-alt",JSON.stringify(a))}' +
  'if(n)L.setItem("cg-fusions",JSON.stringify(V))}catch(e){}})(' + JSON.stringify(F) + ')</script>\n';

export const teteFusions = () => SCRIPT(FUSIONS);
