# Imports, outils, blocs de l'accueil

Sauf mention, le code est dans `e-app.js`.

## Imports Letterboxd et Trakt

- Bloc « Toutes vos timelines » de l'accueil, même fenêtre (`SRC` = `lb` / `tk`, clés `CLES`). Lu dans le navigateur, rien n'est coché sans validation.
- **`/films.json`** (`films.mjs`, cache `films-cache.json`) : titre normalisé et année à un an près. **`/series.json`** (`series.mjs`, cache `series-cache.json`) : plages `[saison, de, à]` par bloc `media:"tv"`, mêmes règles que `detailler-sortie.mjs`, épisodes déjà sortis seulement. Les caches sont versionnés et se remplissent seuls à la publication.
- Trakt se reconnaît à la forme des fichiers. Bloc entièrement vu : coché. Bloc entamé : proposé décoché.
- Cinq blocs n'ont pas d'épisodes chez TMDB (trois webséries TWD, *Lineage*, *Ascendance*). Le chemin du menu Trakt (`T.tk.aide`) n'a jamais été vérifié sur un compte. TV Time a fermé.

## Accessibilité

- Le bouton d'une carte se nomme par son h3 (`aria-labelledby`), niveau, date et durée en description (`.cg-sr`). Une station dit « titre, N arrêts ».
- **Reste à décider avec Niko** : passer à `<h3><button>` dans `row()` de toutes les sources (les h3 dans un bouton ne sont pas navigables).

## « Que regarder avant… » (`avant.mjs`)

- Une page par grosse sortie et par langue, plus un bandeau sur les accueils avant `<section class="lines" id="uni">`, effacé `apres` jours après la sortie. `AVANT_PLAN` pour le sitemap. **`verifier.mjs` ne les ouvre pas : les contrôler à part.**
- **Une sortie de plus = une entrée de `SORTIES`** : dates par langue (TMDB `release_dates` type 3), URL, titre local, liste officielle, `chronologeek`, `plus`, `film_id` (le film n'entre jamais dans ses parcours).
- Quatre parcours : l'officiel en tête **dans l'ordre du guide**, la spéciale Chronologeek (choix de Niko), la saga, tous les essentiels. `parcours()` refuse d'écrire si un identifiant manque. L'officiel est dans le HTML avec un `ItemList`, les autres dans le JSON `AV`.
- Ne connaît que Marvel : `DONNEES`, `saga`, `voie.special` à généraliser pour un autre univers.
- Vidéos : `node _proto/sortie.mjs avant-doomsday` (aucun titre à l'écran), `node _proto/video.mjs mcu --total 60 --ids <ids> --sel "…" --nom doomsday`.

## FAQ de l'accueil (`faq-accueil.mjs`)

Quatre langues dans le fichier, écrite avant `<section class="duo">`, avec `FAQPage`. **À relire quand une fonction qu'elle décrit change** (import, synchro, réglages, ordre de sortie).

## FAQ d'un univers (`faq-univers.mjs`, textes dans `_proto/faq/`)

- Un bouton « FAQ · Spoilers » sous le guide, **dans tous les parcours, « Spoilers » en rouge** (Niko, 28 décembre 2026). Pas de `FAQPage`. L'option qui cache les bandes spoilers la retire (`fsp`). La plaque noire derrière « Spoilers » ne vient qu'au bouton ouvert : sur grand écran l'image du haut passe derrière le bouton fermé, et la plaque s'y voyait.
- Quatre langues dans `_proto/faq/<cle>.mjs`, hors chaînes de traduction. **Seules les FAQ de `VALIDEES` sont publiées.**
- Propositions pas encore relues par Niko : `propositions.mjs`, français seul. `node _proto/faq-univers.mjs`, puis serveur `faq` (port 8952) : elles se lisent dans les pages, rien n'en va dans les fichiers du site.
- **Des questions globales** (Niko) : un concept de l'univers, un trou du scénario, une chose racontée hors écran. Jamais le résumé d'un évènement ni le sort d'un personnage (« D'où vient le virus ? » oui, « Comment Maul a-t-il survécu ? » non). Ni une question dont la réponse est déjà claire dans l'œuvre : on répond à ce qu'elle laisse dehors.
- VF de Marvel (Niko) : « **le** TVA », « **Être Agglomérateur** ».
- **Noms officiels en espagnol et en portugais**, relevés chez les éditeurs (EA, 2K) et sur les wikis traduits ; les prendre aussi dans les textes de l'univers. Dragon Age : ES « el Más Allá », PT « Podridão », « Imaterial », « Chantria », « lírio ». Borderlands PT : « Caça-Arcas ». Marvel ES : « la AVT », « Ser de Anclaje », « Sagrada Línea del Tiempo » ; PT : « a AVT », « Dimensão Negra ». Pokémon : « Lt. Surge ». Avatar ES : « Mundo de los Espíritus », « leones tortuga ».
- **Une question ne dévoile jamais rien, le spoil n'est que dans la réponse** (Niko) : la liste des questions se lit dès la découverte. « Qu'est-il arrivé aux clones ? », pas « Pourquoi ont-ils trahi ? ». Les 19 univers en ont une, dans les quatre langues.

## Bandeaux d'histoire (`lore.mjs`, textes dans `_proto/lore/`)

- Le panneau « Vous quittez… » de Marvel et le dépliant de Star Trek en une pièce (Niko, 28 décembre 2026) : d'où l'on vient, où l'on entre, puis le niveau (« Sans spoil », « Spoils mineurs », « Spoils majeurs ») **suivi de l'œuvre dévoilée** (`de`) et le texte replié. Star Wars, Star Trek, Jurassic (avant Jurassic World), Zelda et DC (la Crise, « Plus de retour en arrière »), **pas les autres univers d'office** : partout, ce serait un wiki.
- Quatre langues dans `_proto/lore/<cle>.mjs`, hors chaînes de traduction, posés au bout de `/data/*.js` et dessinés par `cinema.js` (`lore.css`). Ni coche, ni décompte.
- `avant` nomme l'œuvre qui suit, **une par parcours** : le premier arrêt change au revisionnage. Pas de bandeau dans l'ordre de sortie, l'histoire n'y suit pas les dates.
- **Panneau court comme celui de Marvel, jamais relié à la ligne ; le niveau en texte de couleur, pas en plaque** (Niko). Le texte s'ouvre dessous, en pleine largeur : le panneau ne bouge pas.
- **Pas de trou, pas de bandeau** : il répond à « qu'est-ce que j'ai raté entre ces deux œuvres ? ». « Vous quittez… » seulement quand on quitte vraiment, sinon « Pendant ce temps ».
- Star Trek, Zelda et DC : le texte reste dans leurs données ou leur page (`note`, `spoil`, `crisis`, `crisis-start`), `cinema.js` le reprend dans le même dessin ; `lore/startrek.mjs` ajoute « Vous quittez… » et les œuvres dévoilées, par `id`. « Plus de retour en arrière » est ouvert d'office : c'est un conseil, replié on le rate.
- `medias` (« Autres médias ») : exception pour Star Wars (Niko), les romans et comics mènent au Dossier.
- Le titre fermé ne spoile jamais lui-même (« Leia Organa », pas « Ben Solo »).
- Les trois niveaux sont définis dans la FAQ de l'accueil : la relire si l'un change.

## Intégrer (`embed.mjs`)

- Bouton du panneau de la barre du bas : iframe **et lien en clair** (`CREDIT`), c'est le lien qui sert au référencement. Pas au Dossier.
- Widgets `/embed/<langue>/<route>`, `noindex`, `?o=release`, `?n=must|important`, `?theme=clair`, `?ligne=<branche ou parcours>` pour une seule timeline (`lignesEmbed()` : `LIGNES` de `publier.mjs`, sinon `SANS_PAGE`). Un univers y entre s'il est dans `SOURCES` et `CODES` (`reglages.mjs`).

## Récap de l'année

`cg-dates` croisé avec les `cg-proto-*`, et `/recap.json` (`recap.mjs`). Ne paraît que s'il y a une coche datée. Image 1080 × 1350.

## Vote pour la prochaine ligne

- `CANDIDATS`, choisis par Niko. **Un univers publié quitte le vote.** La clé ne bouge plus après des votes (événement GoatCounter `vote-<clé>`, `cg-votes`). Libellés ES et PT dans `_proto/<langue>/moteur.mjs`.
- **Nombre de votants** : événement `vote-votants`, un par navigateur (`cg-votant`), lu par Niko dans GoatCounter et **jamais affiché** sur le site. Compté depuis le 28 décembre 2026, donc trop bas au début.
- Résultats publics, choix de Niko. Un 403 = option « Allow adding visitor counts » décochée chez GoatCounter.

## Synchro Google Drive

- Un `chronologeek.json` dans le Drive du visiteur, portée `drive.file`, **au clic, jamais en arrière-plan**. Fusion par union (`union()`, `CG_DRIVE_UNION`) : une coche retirée peut revenir.
- `DRIVE_ID` est public. **Jamais le code secret `GOCSPX-…`.** Origines : `https://chronologeek.app` et `http://localhost:8951`. Se teste dans un vrai navigateur, pas dans le panneau de l'appli.

## Confidentialité (`confidentialite.mjs`)

`/fr/confidentialite`, `/privacy`… Lien au pied de page **seulement**, jamais au menu (Niko). **Un service ajouté au site (API, script, police) se déclare dans ce fichier.** Aucune police chez Google Fonts.

## Lien de transfert

- `/#import=z…` : `deflate-raw` puis base64 dans le fragment, jamais envoyé au serveur. Une coche = un bit, rang dans `/search-*.json`, avec empreinte : un lien d'avant une publication qui ajoute une œuvre est refusé.
- Il demande avant de remplacer. « Collez un lien » est la voie de l'iPhone. Les images des ajouts ne voyagent pas. QR code écrit dans le bloc.

## Agenda

- `radar.py` écrit `/agenda/*.ics` (langue et univers) ; `py radar.py --ics` les refait sans réseau. Abonnement `webcal://`, `cid=` Google, ou adresse à copier : un `https://` serait un import. UID sans la date, `DTSTAMP` constant.

## Partager, Affiche, Imprimer (panneau de la barre du bas)

- **« Partager la timeline »** : le lien de la page et de son parcours, à côté de « Calculer mon itinéraire », car l'appli n'a pas de barre d'adresse. Au Dossier, dans le panneau. À ne pas confondre avec « Partager », l'image de la progression.
- **Carte** (canvas) : lit le HUD, ne recalcule rien. **Affiche** : toute la ligne en JPEG 2 400 px, relue dans la page (`window.CG_CARTE`, `PREFIXE`), parcours affiché en haut à droite. **Impression** : `@media print`, `window.CG_IMPRIME`, tout en `!important`, la règle de masquage en dernier ; un `<button>` ne se met pas en `inline` sous Chrome, d'où le flex.
- L'affiche du plan général du réseau a été **écartée par Niko**.

## Images et impression
- Billet, affiche et récap de l'année se dessinent avec `CG_CARTE` (`haut()`, `charge()`, `ajuste()`, `releve()`) : le même haut de page partout. Une image reste sous 16,7 millions de pixels, limite d'un canvas sur iPhone.
- L'impression est un document à part (`.cg-imp`, `CG_IMPRIME()`), le reste de la page est caché : habiller la page rognait les colonnes et perdait des titres.
- Une police encore en route s'imprime en blanc : `polices()` la demande d'avance avec les caractères de la page. Contrôler sur un vrai PDF, pas à l'écran.
