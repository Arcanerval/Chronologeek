# Où regarder / jouer / lire, synopsis de jeux, encart, recherche

Tout est dans `e-app.js`, une copie pour toutes les timelines. **À chaque média ajouté : ouvrir sa fiche et vérifier que la ligne y est et qu'elle est juste.**

## Où regarder

- Lu chez TMDB (`/watch/providers`), pays des réglages. Un `MutationObserver` sur `#timeline` complète chaque `.expand-info` ; `.bu-panel` porte `data-tmdb` et `data-media`.
- Le type décide en plus de `media` (film, série, animés, court, spécial, web). Abonnement et gratuit d'abord, location ou achat à défaut. Rien si TMDB n'a rien.
- `marqueDe()` : une marque une fois, l'offre directe avant la chaîne revendue, six logos au plus.
- **Repli diffuseur** (`diffuseur()`) : si aucun pays n'a de plateforme, `networks` de la série, à condition d'être une plateforme du pays.
- **Repli salle** (`salles()`) : « Au cinéma » si sortie salle passée dans le pays depuis moins de 120 jours, sans sortie numérique, physique ou télé.
- « À venir » l'a aussi (`data-tm`, clé copiée dans `CLE_RADAR`).
- **JustWatch et RAWG restent cités au pied de page et dans la confidentialité** (obligatoire). « Données : … » sous chaque ligne a été retiré par Niko : ne pas le remettre.

## Où jouer

- RAWG (`platforms`), `media:"game"` et type `jeu` ou `dlc`. Par identifiant RAWG, sinon par titre anglais ; `meme()` refuse un résultat douteux.
- `CONSOLES_FIXES` (par identifiant d'entrée) l'emporte : RAWG est souvent incomplet sur les portages récents. Logos `images/consoles/*.svg` (`LOGOS`).
- `rawgSyn()` retire le HTML de `description_raw`.

## Résumés de jeux (`_proto/synopsis-jeux.json`)

- Pour un jeu **sans** `desc` : `{clé:{titre, rawg, en, fr, es, pt}}`, clé = identifiant RAWG, ou de l'entrée si cherché au titre. `fr` vouvoie, `es` tutoie, `pt` brésilien. Posé par `charge()` et `scriptSynopsis()`, rien dans les sources.
- **Jeu ajouté** : `node _proto/synopsis-jeux.mjs` relève le texte, écrire `fr`, `es`, `pt`, publier. `--check` dit ce qui manque, `--rafraichir` relit RAWG.
- `ecrit: true` : texte écrit ici (RAWG inutilisable), jamais rafraîchi.

## Où lire

- Romans, comics, audio, et les lectures du Dossier. Des **liens de recherche** par pays : `LIBRAIRIES`, `AUDIBLE`, `FRANCHISE` (nom ajouté si le titre ne le porte pas). VO en français : titre anglais. ISBN en anglais seulement. Numéros de comics retirés.
- **Pas de ternaire `EN ? … : …` dans ce bloc**, `moteur-langue.mjs` remplace la branche française.
- Un 403 est un mur anti-robot (la page s'ouvre pour un humain), un 404 s'écarte. `AFFIL` attend les identifiants Amazon Partenaires.

Une page neuve avec `<nav class="f-uni">` doit porter la règle `.f-uni i`.

## L'encart « prochaine sortie »

- Au-dessus de l'accroche, depuis `radar.json` en `no-cache`, chargé tout de suite. Table `RADAR` : dernier segment de l'URL → clé du radar (`starwars`, `marvel`, `twd`…). Un univers absent n'a pas d'encart.
- Star Wars : `/starwars` montre écran et jeux, le Dossier montre l'écrit.
- `iso()`, `titreDe()`, `dateDe()` sont **identiques** à celles d'`e-a-venir.html`. Rien ne paraît si quoi que ce soit manque.

## La recherche de l'accueil

- Index de `recherche.mjs`, demandé au premier focus. Hors de `.attract` (`overflow:hidden`). `padding-top`, jamais le raccourci `padding` (il écrase `.wrap`).
- À score égal, l'ordre de l'index, jamais la longueur du titre. Une forme compacte sans ponctuation (« shield »).

## Chercher dans une page

- **Tout titre reste trouvable dans les deux langues** (Niko) : l'autre titre est la sixième place de l'index, `window.CG_ALT` le porte dans les pages.
- `window.CG_N()` replie accents, apostrophes, insécables, œ et æ, sur le titre et sur la frappe (`qn`). `q` reste la frappe brute.
- **Une page neuve reprend cette ligne de filtre**, sinon elle ne cherche que dans une langue. Star Trek et TWD mettent leur champ en cache (`e._h`, `e._a`).

## Fiche ratée

Un échec retire `data-loaded` et pose « Réessayer » (`CG_KO`). La requête des bandes-annonces peut échouer sans emporter la fiche.
