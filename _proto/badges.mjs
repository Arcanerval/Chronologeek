// badges.mjs — `/badges-<langue>.json`, ce que lit la fenêtre « Mes badges » du menu.
//
// Chaque page de timeline attribue ses badges et les garde sous `<clé>-badges` : la fenêtre ne fait que
// les réunir, elle n'écrit rien. Elle connaît aussi les œuvres à cocher de chaque badge, pour dire où l'on
// en est et pour montrer un badge gagné par un import, avant que sa page ait été rouverte.
//
// Les œuvres demandées suivent la règle des pages (`needOf`) sur le parcours de découverte :
//   · `last` nomme la fin d'un bloc : tout, du repère précédent jusqu'à elle ; en colonnes (DC), sa ligne ;
//   · `100pct` demande la page entière ; les autres listent leurs œuvres.

import { charge, SOURCES, decode } from './jsonld.mjs';
import { ENCRES } from './recherche.mjs';
import { CODES } from './reglages.mjs';

// La clé du stockage, là où elle n'est pas celle de l'univers. La même table vit dans `UNIVERS` (`e-app.js`).
const CLES = { startrek: 'st', dcanimation: 'dcanim', residentevil: 're' };
const arret = e => e && e.id && e.type !== 'separator' && e.type !== 'note';

export function badges({ racine, langue, urls }) {
  const out = [];
  for (const [cle, s] of Object.entries(SOURCES)) {
    const [fichier, nom] = s[langue] || s.en;
    const m = charge(racine, fichier, nom), D = m[nom], CG = m.CG || {};
    if (!D || !D.eras) throw new Error(`badges : ${cle} sans ères`);
    const liste = (CG.badges || []).filter(b => !b.universe || b.universe === CG.universe);
    if (!liste.length) throw new Error(`badges : ${cle} n'en a aucun`);
    const tout = D.eras.flatMap(era => (era.entries || []).filter(arret).map(e => e.id));
    const rang = new Map(tout.map((id, i) => [id, i]));
    const lignes = Object.values(CG.groups || {}).filter(g => g.ids);
    const reperes = liste.filter(b => b.trigger === 'last').map(b => rang.get(b.ids[0])).filter(i => i !== undefined).sort((a, b) => a - b);
    const besoin = b => {
      if (b.trigger === '100pct') return 0;
      if (b.trigger !== 'last') return b.ids;
      const ligne = lignes.filter(g => g.ids.includes(b.ids[0])).pop();
      if (/^(dc|dcanimation|witcher|zelda|pokemon)$/.test(cle)) return ligne ? ligne.ids : b.ids;
      const i = rang.get(b.ids[0]);
      if (i === undefined) throw new Error(`badges : ${b.id} vise une œuvre absente, ${b.ids[0]}`);
      return tout.slice((reperes[reperes.indexOf(i) - 1] ?? -1) + 1, i + 1);
    };
    out.push({
      u: cle, k: 'cg-proto-' + (CLES[cle] || cle), c: ENCRES[cle], s: CODES[cle], h: urls[cle],
      n: decode(D.title).replace(/\s+[—–-]\s.*$/, '').replace(/^Marvel Cinematic Universe$/, 'Marvel'),
      t: tout,
      // une œuvre se note par son rang dans `t` ; son identifiant sinon
      b: liste.map(b => { const n = besoin(b); return [b.id, b.icon, b.color, decode(b.label), decode(b.desc || ''), n && n.map(id => rang.get(id) ?? id)]; }),
    });
  }
  return JSON.stringify(out);
}
