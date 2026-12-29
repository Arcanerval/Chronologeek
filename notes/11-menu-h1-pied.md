# Menu, h1 et h3, pied de page, contact, Ko-fi

Dessin actuel du menu et du pied : `notes/22-cinema.md`. Ici, le fonctionnement et les sources.

## Menu

- Star Wars, Marvel et DC en clair, tout le reste sous « Plus d'univers » (`<details class="nav-more">`, sans JS ; `:has(a[aria-current])` l'allume). Le tiroir mobile a tous les univers en deux colonnes (`.u-sw`…), puis les pages du site (`.dw-site a`, jamais `.drawer a`).
- Fermeture (clic à côté, lien, Échap) : dans `e-app.js`.
- Un univers neuf va dans le déroulant et la grille du tiroir, dans tous les protos source, jamais dans un `en-*` produit.

## h1 et h3

- `<h1 class="disp off"><span class="tag">requête</span> <span class="nm">Univers</span></h1>`. La pastille `.tag` porte la requête. Un libellé peut servir plusieurs univers, c'est voulu (Niko).
- Changer un libellé : dans la source, **et** le `subtitle` des données, **et** `PERIMES` de `traduire.mjs` pour Star Wars et Marvel.
- `max-width:6.08em` sur `.nm`, pas sur le h1, avec `margin-inline:auto` : `text-align:center` ne centre pas la boîte, et ça ne se voit qu'au téléphone. `.tag` : `display:block;width:max-content;text-shadow:none`.
- `titrePage()` d'`e-app.js` saute `.sub` et `.tag` : tout élément ajouté au h1 repose la question.
- Hiérarchie : un h1, un h2 par ère, un `<h3 class="bu-title">` par œuvre. **Pas de h3 au Dossier.**
- Accueil et Dossiers : `.attract h1 span` colore tous les spans, donc `.nm` et `.tag` y ont leur couleur propre.
- « À venir » et « Nouveautés » n'ont pas de pastille, et n'en reçoivent pas.

## Pied de page

- Sous 720 px, les deux listes sont côte à côte. Liens tactiles : `.foot li a` en `inline-block` (pas `.foot a`, qui gonflerait la mention légale).
- **Ko-fi** (`ko-fi.com/chronologeek`) : bouton officiel servi depuis `images/kofi-button.svg`, posé par `e-app.js`, **au pied de page seulement**. Sélecteur `.foot a.kofi`, `rel="noopener"` sans `noreferrer`, pas de `loading="lazy"`. **Rien de flottant**, refusé par Niko.
- **Comptes** : YouTube, X (`@chronologeekapp`, 29 décembre 2026), Instagram, TikTok, table `COMPTES` d'`e-app.js`. Leurs bannières sortent de `node _proto/bannieres.mjs` (→ `promo/bannieres/`, non versionné) : un univers neuf s'y ajoute à la main.
- Les boutons Google Drive et Trakt portent les vrais logos (Niko), pris aux sources officielles : celui de Drive a changé en mai 2026.
- Le coin bas de l'écran se partage `--hud-h` et `--cg-bar-h` : tout élément neuf s'y cale.

## Contact

- Formulaire dans `e-app.js`, envoi par `mailto:` (pas de serveur). Il reste ouvert après l'envoi. Adresse recomposée en JS, jamais dans le HTML.
- Lien : `data-contact` et `href="#contact"`. `margin:auto` sur le `<dialog>`, les pages posant `*{margin:0}`. Corps borné à 1 500 signes.
