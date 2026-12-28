/* Les bandeaux d'histoire (« lore ») des timelines, demandés par Niko le 28 décembre 2026 :
 * le panneau « Vous quittez… » de Marvel et le dépliant de Star Trek, en une pièce.
 *
 * Textes dans `_proto/lore/<cle>.mjs`, quatre langues par fichier, hors chaînes de traduction.
 * Un bandeau : `avant` (l'œuvre qu'il précède, une par parcours ; un parcours absent n'en a pas),
 * `niveau` (« sans », « mineur » ou « majeur »), puis par langue `de` (ce que le texte dévoile, obligatoire
 * dès qu'il y a un spoil), `quitte` (facultatif), `entre`, `texte`,
 * `medias` (facultatif : [nom, adresse], ce qui raconte la période hors de la timeline ; Niko, pour Star Wars seulement).
 * Star Trek (`note` de ses données) et DC (`crisis`, `crisis-start`) gardent leur texte : `cinema.js` leur donne le même dessin.
 * Posés au bout de `/data/*.js` ; `cinema.js` les dessine. Ce ne sont pas des œuvres : ni coche, ni décompte. */

import sw from './lore/sw.mjs';
import jurassic from './lore/jurassic.mjs';
import startrek from './lore/startrek.mjs';

const LORE = { sw, jurassic };
const NIVEAUX = ['sans', 'mineur', 'majeur'];

/* `donnees` : l'objet de la timeline, pour refuser un bandeau posé devant une œuvre qui n'existe pas. */
export function scriptLore(cle, langue, donnees) {
  if (cle === 'startrek') {
    const tout = donnees.eras.flatMap(e => e.entries), Q = {};
    const titre = ref => {
      const e = tout.find(x => x.id === ref.replace('+', ''));
      if (!e) throw new Error(`lore startrek : œuvre inconnue « ${ref} »`);
      return (e.title + (ref.endsWith('+') ? ` (${e.subitems[0].replace(/ /g, '\u00a0')})` : '')).replace(/ (?=:)/g, '\u00a0');
    };
    for (const n of tout.filter(x => x.type === 'note')) if (n.level && !(startrek[n.date] || {}).de) throw new Error(`lore startrek : la note du ${n.date} ne dit pas ce qu'elle dévoile`);
    for (const [d, t] of Object.entries(startrek)) {
      if (!tout.some(x => x.type === 'note' && x.date === d)) throw new Error(`lore startrek : aucune note du ${d}`);
      Q[d] = { q: t[langue] || '', d: t.de.map(titre).join(', '), ...(t.voie && { v: 1 }) };
    }
    return `\n/* Bandeaux d'histoire (_proto/lore.mjs) */\n;window.CG_LORE_Q=${JSON.stringify(Q)};\n`;
  }
  const L = LORE[cle];
  if (!L) return '';
  const tout = JSON.stringify(donnees);
  const sortie = L.map(b => {
    const t = b[langue];
    if (!NIVEAUX.includes(b.niveau)) throw new Error(`lore ${cle} : niveau inconnu « ${b.niveau} »`);
    if (!t || !t.entre || !t.texte.length) throw new Error(`lore ${cle} : texte ${langue} manquant`);
    if (b.niveau !== 'sans' && !t.de) throw new Error(`lore ${cle} : ${t.entre} (${langue}) ne dit pas ce qu'il dévoile`);
    for (const id of Object.values(b.avant)) if (!tout.includes(`"${id}"`)) throw new Error(`lore ${cle} : œuvre inconnue « ${id} »`);
    const nb = s => langue === 'fr' ? s.replace(/ (?=[?!:;»])/g, '\u00a0').replace(/« /g, '«\u00a0') : s;
    return { a: b.avant, n: b.niveau, d: nb(t.de || ''), q: nb(t.quitte || ''), e: nb(t.entre), t: t.texte.map(nb), m: t.medias };
  });
  return `\n/* Bandeaux d'histoire (_proto/lore.mjs) */\n;window.CG_LORE=${JSON.stringify(sortie)};\n`;
}
