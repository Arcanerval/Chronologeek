## Ce que la refonte a remplacé

Les composants partagés d'avant — `cg.css`, `cg-timeline.js`, `cg-dc.js`,
`cg-dossier.js`, `cg-badges-fx.js`, `cg-upcoming.js`, `cg-nav.js`, `progress.css`,
`progress.js`, `intro.css`, `filters.css`, `filters.js`, `anim.js`, `badges.js` —
**ont été supprimés**. Chaque page de la refonte porte son propre CSS et son propre
JS, et `app.js` tient le peu qui est commun.

Ne pas les remettre dans `PRECACHE` de `sw.js` : `addAll` est tout ou rien, et un
seul fichier absent fait échouer l'installation du service worker en entier. Le
hors-ligne disparaît alors sans un mot dans la console.

Les deux conventions qui coexistaient (`.progress-block` / `.prog`,
`.en[data-id]` / `.it`, `.fbt` / `.chip`) n'ont plus cours : la refonte a le sien.
Un script qui cherche encore `.en[data-id]` dans une page ne trouve rien —
et rendra zéro plutôt qu'une erreur.
