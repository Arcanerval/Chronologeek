# Ce que la refonte a remplacé

- `cg.css`, `cg-*.js`, `progress.*`, `intro.css`, `filters.*`, `anim.js`, `badges.js` sont supprimés : chaque page porte son CSS et son JS, `app.js` tient le commun.
- Ne jamais les remettre dans `PRECACHE` de `sw.js` : `addAll` est tout ou rien, un fichier absent tue le hors-ligne en silence.
- Un script qui cherche `.en[data-id]`, `.fbt` ou `.progress-block` trouve zéro, sans erreur.
