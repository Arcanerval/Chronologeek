# Ajouter un univers : tous les points de câblage

**`node _proto/cablage.mjs` contrôle la liste** (appelé par `publier.mjs`, source de vérité `ROUTES`). Un oubli ne lève sinon aucune erreur. Le nom du fichier de données ne se déduit pas du proto (`ASSETS` apparie), et `stories.mjs` part des clés du radar.

1. **Chaîne** : `en-<u>.html`, `data-<u>-en.js` (ou `construire-<u>.mjs`), `traduire-<u>.mjs`, `traductions-<u>.mjs`. Tables ES et PT, `IDENTIQUES` : `notes/06`.
2. **Publication** : `ROUTES` et `ASSETS` de `publier.mjs`, `seo.json`, `SOURCES` et la liste d'univers de `jsonld.mjs`, `PAGES` de `sync.py` (`langue_source`), `PRECACHE` de `sw.js`, encre dans `recherche.mjs` et `erreur404.mjs`, `CODES` de `reglages.mjs`, `FRANCHISE` de `verifier-vf.mjs` au besoin.
3. **Écran d'arrivée** : `BOOT_ENCRES` et le nombre en lettres dans les quatre langues (`arrivee.mjs`), `CADRES`, puis `py _proto/planche-arrivee.py`.
4. **`e-app.js`** : `UNIVERS` (export), `SOURCES` (ligne « Sources »), `VEHICULES`, `FRANCHISE`, et `RADAR` + `UNIS` si le radar le suit.
5. **`e-perso.js`** : le global dans `NOMS`, sinon « Mes ajouts » ne s'ouvre pas.
6. **Accueil** : la case, la variable CSS, le sous-titre en lettres, la table `U`, `E` par `decomptes.mjs --ecrire`. Colonnes indépendantes : `INDEP`.
7. **Autres pages** : `UNI` et variable CSS dans `e-nouveautes.html` et `e-a-venir.html` ; menu, tiroir, pied et mention légale de tous les protos source (**la mention est parfois coupée en fin de ligne**, un remplacement sur une ligne la rate) ; carte dans `data-news.js` et sa traduction dans `traduire.mjs`.
8. **Page** : ligne d'import `d.universes`, clé `universe` de l'export, recherche bilingue (`CG_ALT`), bloc des aplats.
9. **Ordre de sortie** : `sorties/<u>.json` (ou le `construire`), `UNIVERS` d'`ordre-sortie.mjs`, `detailler-sortie.mjs <u>`.
10. **Radar**, s'il le suit : `UNIVERSES`, la source, `EXCLUDE`, `UNIVERS_TITRE`, `RES_RADAR` de `publier.mjs`.
11. **Images** : bannière 1 920 px, vignettes ×4, une image par ère, véhicule (silhouette de Niko), puis `decors-eres.mjs` et `mesurer-plans.mjs`.
12. **Couleur** : `notes/02`, et `contrastes.mjs` si l'encre est sombre.
13. **Promo** : `video.mjs`, `carrousel.mjs` (deux tables), `stories.mjs`.
14. **Vote** : le retirer de `CANDIDATS`.

Après publication, **regarder l'accueil au téléphone de haut en bas** : la case « Bientôt » (`.l-grid .lock`) a un `grid-column` par palier, `auto` sous 720 px, sans quoi une timeline sur deux disparaît.
