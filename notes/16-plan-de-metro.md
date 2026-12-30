# Le plan de métro : lignes, billet, train, véhicules

Le dessin est recouvert par « Cinéma » (`notes/22-cinema.md`). Ici, la structure et le fonctionnement, dans les sources `e-*` / `en-*`.

## Le gabarit d'une page

- Premier écran `.ln-hero` avec le plan du haut (`#ln-map`, stations par ère) ; billet à cheval dans `<div class="wrap ticket-row">` juste après ; ligne verticale en un seul SVG (`.ln-svg`, `rail()`), jamais deux traits superposés ; barre du bas (`#k-fill`, `.hud-train`).
- `row()` pose `.bu-time` avant `.bu-head`, `.bu-card` est une grille. Fiche ouverte : `--mid` garde l'arrêt en face de la date. Fiche TMDB à toute la largeur, affiche calée en haut.
- **Positions lues par `offsetTop`**, jamais `getBoundingClientRect` : les bulles arrivent en glissant (`.rv`).
- Étiquettes du plan sur plusieurs étages (`etage()`). Pas un point par œuvre. `nom()` coupe les années de l'ordre de sortie.
- **Échelle mixte** (`ech()`, moitié à parts égales, moitié au prorata) quand une ère écrase les autres : Star Trek, TWD, Assassin's Creed, Dossiers.
- **Une image par ère**, choisie par Niko : `ARTS` de la page, ou `art` dans les données. `resolve()` doit reporter `art`, sinon le second parcours perd ses images. Quand Niko dépose un `.webp` puis un `.jpg` du même nom, le `.jpg` est son recadrage et l'emporte.
- `prefers-reduced-motion` coupe tout et dessine la ligne entière. « terminés » est masqué par `#hud-btn>b+.lbl{display:none}`.
- `header`, pas `body>header` : il battait le CSS du menu. Une tête de colonne n'est donc pas un `<header>`.
- Dialogue de parcours : « Choisissez votre voie », libellés en CSS `content` avec leur version `html[lang=en]`.
- Barres du bas : `cgBillet()`, une plaque unie, plus un billet.

## Train, reprise, fin de ligne

- **Le train est à la dernière case cochée**, partout. « Reprendre » mène à l'arrêt du billet, le premier non coché (`notes/21-tranche.md`). La couleur de la ligne : `notes/22-cinema.md`.
- `dessine()` pose la barre du bas après `tally()`. L'accueil lit la position dans `cg-train` (par route), sinon le décompte.
- **« Prochain départ »** : l'univers non terminé coché le plus récemment, par le jour (`cg-dates`), puis l'ordre de `cg-derniers` (`[[univers, jour]]`, écrit par `e-app.js`), puis `cg_last`. Jamais le plus coché : DC gagnait dès que le dernier univers était fini. L'accueil se repeint sur `pageshow` et `storage`.
- **Ligne terminée** : classe `cg-fini` sur `<html>` (`#k-on` contre `#k-tot`), tout dans `e-app.js`.

## Réseaux : DC, DC Animation, The Witcher (puis Zelda, Pokémon)

- **DC** : une branche = une ligne (`CODES` : SUP, BAT, ARW, DCEU, ELS, DCU), une correspondance = une zone à plusieurs colonnes, l'événement = nœud rouge. **Une ligne à la fois, à toutes les largeurs** (`MOB` = `all`), tableau des départs en tête de correspondance. Rappel « Plus de retour en arrière » (`.sep-fin`) avant l'événement, sauf Arrowverse affiché.
- **Écartés** : les onglets seuls, les colonnes côte à côte avec un train par voie.
- **DC, changements d'univers** (Niko, 29 décembre 2026) : comme chez Marvel. La Terre d'une ligne est celle de sa première œuvre (`terreDe`), le reste prend la voie déviée (`.bu.dev`). Les Elseworlds n'ont pas de Terre à eux : `data-libre`, ligne droite, un panneau à chaque changement.
- **DC, affiches des départs** : `AFFICHES` d'`e-dc.html`, au rang de `CODES` ; les stations dans `ARTS`, le plan de l'accueil dans `ERES`.
- **« Départ », le compteur et « Terminus »** se calent sur la voie, jamais sur le milieu du plan (`tops.css`) : une étiquette à l'étage n'agrandit le plan que d'un côté. Avec plusieurs voies, « Terminus » s'écrit une fois, sur la plus haute.
- **DC Animation** (DCAU / DCAMU / ARK) et **The Witcher** (SAP / CDPR) : univers **indépendants**, un terminus par voie, pas de parallélisme (Niko). New 52 et Tomorrowverse sont des sous-stations (`.sep-row.sub`).
- Marvel : une œuvre `dim` roule sur une voie déviée à 45° (`dev-a` / `dev-z`) ; la ligne principale n'existe pas le long de la déviation.
- Marvel, **revisionnage seulement** : la scène post-crédits de The Marvels porte `dim:"TERRE-10005"` sur son `{ref}` et roule encore sur la voie déviée ; le retour à la Terre-616 vient après (Niko). En découverte, elle reste sans badge.
- **Star Trek** : même voie pour la chronologie Kelvin (tag `kelvin` : `dev` et `dim` dans `row()`), dans les deux parcours, en bleu `--hu`. En ordre chronologique, le bandeau d’histoire de 2387 (`voie: true` dans `lore/startrek.mjs`) sert d’aiguillage ; caché par l’anti-spoil ou la recherche, un panneau nu le remplace.

## Particularités par page

- Codes : AV, ST, TWD, DA, AC, DCA, JW, TW, RE (`CODES` de `reglages.mjs`). Sans table `RT` (ni « Trajet restant » ni « de trajet ») : Avatar, Dragon Age, Assassin's Creed, The Witcher, Resident Evil.
- Star Trek : une station sans arrêt (21e siècle) n'est pas sur le plan ; bandeaux de spoil hors ligne ; images dans les données.
- Assassin's Creed : le présent en or, les souvenirs dessous en `--memory`.
- **Accueil** : tables `U` et `E` en `i18n-off`, `E` recalculée. Le dessin : `notes/22-cinema.md`. Un grand nombre `<b>1 028</b>` devient `1,028` en anglais. Clés de stockage irrégulières (`cg-proto-re`) : table de correspondance de `read()`.
- **À venir** : la ligne est le temps, rien ne s'y coche. `<span class="fx" hidden>` est l'ancre de l'agenda, ne pas la retirer. **Tous les univers sont dans l'accroche et les filtres**, suivis ou non (Niko : aucun n'est officiellement terminé). `UNIS` de l'agenda ne liste que ceux qui ont une sortie au radar.
- **Nouveautés** : remonte le temps, finit au « Terminus · Aux origines ». Une ouverture est un nœud (`BANNIERE`). `#log` et `#tag-t` doivent rester.
- **Dossiers** : `.slot[data-u="dossier-sw"]` porte « Tout exporter ». Noms courts de `E` à la main.
- **Dossier Star Wars** : lectures au format `.bu` sans vignette ni h3 ; repères écran `.scr` hors ligne et hors compte ; « Star Wars » jamais coupé (`.nw`).

## Fichiers supprimés, ne pas rétablir depuis git

Générateurs d'Assassin's Creed, Dragon Age, TWD, Resident Evil (`construire-*`, `descriptions-*`, `visuels-*`, `desc-*.json`) et `verif-liens.py`, `verif-textes*.py`. Les sources sont les `data-*-en.js` et `en-*.html`. `construire-bladerunner.mjs` et les suivants restent des sources.

## Un véhicule par univers

- `VEHICULES` en tête d'`e-app.js`, par route : plan du haut, barre du bas, « Vous en êtes là ». Le billet à partager et l'affiche prennent le véhicule de l'univers (`CG_VEH`) ; les wagons gardent le train.
- **Silhouettes fournies par Niko** (`images/vehicules/*.webp`, 250 × 146 px au plus) : nez à droite, coque or `#f0c97c`, détails comblés à l'encre `#131215` (Niko ne veut pas voir à travers), contour d'encre de 5 px cuit dans l'image. Jamais d'image filigranée ou payante.
- Même surface pour tous (`taille(aire, lmax, hmax)`) ; `dy`, quatrième argument de `v()`, décale en hauteur (porte-avions du Monsterverse).
- `<span class="veh">`, **jamais un `<i>`** : `.hud .bar i` l'écraserait.
- L'Argo de Monarch a été écartée par Niko. DC Animation reprend la Batmobile.
