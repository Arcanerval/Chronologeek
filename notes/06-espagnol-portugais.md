# Espagnol et portugais

**Choix de Niko** : espagnol neutre, tutoiement (*tú*) ; portugais du Brésil, *você*. Titres d'œuvres **en anglais**, même dans les phrases, avec l'option « Títulos en español » / « Títulos em português ». Pas de cinquième langue.

## La chaîne

- Les deux descendent de l'**anglais** : `node _proto/traduire-es.mjs`, puis `node _proto/traduire-pt.mjs`, **après** les chaînes française et anglaise. Moteurs communs : `traduire-langue.mjs`, `moteur-langue.mjs`.
- Tables : `_proto/es/` et `_proto/pt/` (`lexique.mjs`, `gabarits.mjs`, `moteur.mjs`, une par univers et par page ; `pt/parts/` pour les grosses). `memes(ES)` reprend ce que l'espagnol rend à l'identique.
- Ce qui manque sort dans `a-traduire-<langue>-<cle>.json` (non versionné). **Un univers incomplet n'est pas écrit**, l'ancienne page reste.
- `moteur-es.mjs` / `moteur-pt.mjs` tirent `e-app-es.js` / `e-app-pt.js` d'`e-app.js` (branche française de `FR ? … : …`). **Jamais édités à la main** ; à relancer après toute retouche d'`e-app.js`.

## Pièges

- Un mot seul en minuscules dans le JS (`'all'`, `'release'`) est un identifiant, laissé tel quel. Un vrai libellé porte son espace, ou passe par `RETOUCHES`.
- `titreOeuvre()` garde le titre et ne traduit que le suffixe connu (`SUFFIXES`, `SUFFIXES_RE`).
- Blocs `i18n-off` d'À venir, Nouveautés, Dossiers : `RETOUCHES` force la branche anglaise, puis traduit mois et libellés.
- Libellés en CSS (`content`) et bascules `EN ? … : …` : `RETOUCHES` de la table de la page.

## Publication

- `ROUTES` porte `es` ; `versPt()` en tire le portugais (`expedientes` → `dossies`, `novedades` → `novidades`, `proximamente` → `em-breve`). `DONNEES_ES` et `DONNEES_PT` de `jsonld.mjs`, `seo.json` par langue, `PRECACHE`.
- **Un univers de plus** : `es/<cle>.mjs` et `pt/<cle>.mjs`, `UNIVERS` de `traduire-es.mjs`, `DONNEES_ES` et `DONNEES_PT`, `ASSETS`, `ROUTES`, `seo.json`, `PRECACHE`. Nom et code dans `IDENTIQUES` des deux `lexique.mjs`.
- Drapeaux : `selecteurLangue()`, `DRAPEAUX`, vrais drapeaux WebP dans `images/drapeaux/` coupés en diagonale (Espagne / Mexique, Brésil / Portugal, choix de Niko). Pas de dessin à la main.

## Titres et badge VO de la langue

- `titres-es.mjs` écrit `es/titres.json` (`es`, `mx`, `vo`), `titres-pt.mjs` écrit `pt/titres.json` (`br`, `pt`, `vo`), **dans cet ordre**, puis relancer les deux chaînes. Un cas faux : `CORRECTIONS`.
- Le badge VO dit ce qui n'existe pas **dans la langue de la page**. Écran : `SANS_DOUBLAGE`, à la main (*Black Lotus* est doublé en espagnol, pas en portugais). Écrit : absent de la BNE **et** du français ; en portugais, absent d'Open Library, du français et de l'espagnol. Les jeux n'ont ni titre ni badge.
- Bibliothèques portugaise et brésilienne : illisibles par script.
- « Où regarder » : `PAYS` d'`e-app.js` et de `plateformes.mjs`, pays par défaut selon `navigator.language`.
