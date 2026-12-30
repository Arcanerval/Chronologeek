# Traduction FR / EN (`sync.py`, `traduire*.mjs`)

ES et PT : `notes/06-espagnol-portugais.md`.

## `sync.py` (à la main, `py` et non `python`)

- `py sync.py check` : même nombre de lignes HTML et mêmes identifiants de données par paire. « LECTURE VIDE » = zéro des deux côtés, ce n'est pas un feu vert.
- `py sync.py show <page> <id>` : une entrée dans les deux langues, sans ouvrir les fichiers.
- `py sync.py mirror <page> "<ancien>" "<nouveau>"` : remplace dans le proto **source** et rappelle les commandes à relancer.
- Il compte tous les identifiants du fichier (badges et descripteur compris), pas les œuvres. `langue_source="en"` pour les chaînes inversées. Les Nouveautés se comptent au titre.
- Lire et écrire avec `newline=""`, sinon Python réécrit tout le fichier en changeant les fins de ligne.

## Les scripts (tous acceptent `--check`)

| script | rôle |
|---|---|
| `traduire.mjs` | les `data-*-en.js` des sources françaises |
| `traduire-pages.mjs` | les `en-*.html` des sources françaises |
| `traduire-<u>.mjs` + `traductions-<u>.mjs` | chaîne inversée : le français depuis l'anglais |
| `cabler-nav.mjs` | remplace les `href="#"` morts ; `#` ne vaut que sur la page courante, avec `aria-current="page"` (menu et pied) |
| `relecture.mjs` | `A-RELIRE-EN.md`, local, non versionné |
| `typo-fr.mjs` | l'espace du deux-points dans les chaînes inversées |

- **Ils ne traduisent pas, ils retrouvent** l'anglais déjà relu, figé dans `_proto/reference/`. **Ne jamais régénérer ce dossier depuis le site.** Une phrase neuve s'écrit dans `TRADUCTIONS` du script (ou `traductions-<u>.mjs`), jamais dans un `en-*` produit.
- **Le proto fait foi, pas la prod.** La prod française sert de témoin de fraîcheur : si le proto ne dit plus la même chose, l'anglais de la prod n'est pas repris. Il est coupé au même séparateur si le proto est le début du titre, sinon la phrase est à écrire (« corrigé depuis la prod »).
- **Avatar** : source `_proto/data-avatar.js`, éditée à la main ; textes anglais dans `traductions-avatar.mjs`. `AVATAR_IDENTIQUES` = lexique (titres jamais traduits, « 483 BG »), `AVATAR_TRADUCTIONS` = écrit et consigné. L'accroche s'y traduit d'un bloc : changer la clé française **et** l'anglais. Le préfixe d'un recueil français tombe en anglais. `ol` (requête OpenLibrary) est technique.
- `construire-avatar.mjs`, `spec-avatar.json`, `dossier.py` : supprimés, **ne pas les rétablir depuis git**. `timeline-avatar-source.txt` est le document de Niko, il reste.

## Chaînes inversées

- **Jamais dans `PAGES` de `traduire-pages.mjs`** (il écraserait la source). Partout ailleurs, si : `ROUTES` et `ASSETS` de `publier.mjs`, `seo.json`, `sync.py`, `PRECACHE`.
- Le gabarit est retrouvé dans les paires `e-*` / `en-*` (textes, attributs, chaînes du JS) et `data-*` (libellés de `CG.t`). Seuls les titres VF, ères, FAQ, bandeaux et badges s'écrivent.
- Un `\n` de paragraphe (FAQ) doit être dans la traduction : la clé du lexique est resserrée sur une ligne.
- `reflow()` garde le même nombre de lignes, sinon `sync.py check` échoue.
- L'espace du bord (`' watched'`) appartient au gabarit : le script le remet.
- Titre resté anglais : l'espace du deux-points quand même (« Star Trek : Voyager »).
- `en-startrek.html` est en LF, les autres protos en CRLF.
- « Updated · <mois> <année> » est un gabarit dans cinq chaînes. **Changer le mois d'une page peut changer le lexique des autres** : relire le diff des `e-*` après un passage.

## Pièges

- **Renommer un libellé** : le lexique rend l'ancien nom anglais, le rapport dit « complet ». Nourrir les deux garde-fous : `table.delete` + `identiques` (`traduire-pages.mjs`), `RENOMMES` (`traduire.mjs`). Chaînes inversées : `ST_IDENTIQUES`, ou la source anglaise. Contrôle : compter le nouveau nom, même chiffre dans les deux langues.
- **`CG.t` et `subtitle` se reprennent en bloc de la prod** : corriger le français seul laisse l'ancien anglais. La phrase périmée va dans `PERIMES` (`traduire.mjs`), appliqué aussi à `refEn`. Avatar n'y entre pas.
- **Apparier par identifiant**, jamais par rang : une entrée ajoutée décalerait tout. Les repères écran du Dossier, sans `id`, s'apparient par titre (`pairesEcran`).
- **Un décompte qui change** ne fait plus tomber sa phrase : les nombres sont des jetons. Un mot qui change (« juillet » → « août ») se réécrit.
- **Un `<a>` posé dans une accroche** : `sansLiensInternes()` retrouve l'anglais, `RETOUCHES` y remet le lien. Il faut les deux.
- **Le code n'est pas du texte.** Jamais traduits : arguments du DOM (`getElementById('note')` était devenu `'rating'`), `classList.*`, chaînes valant exactement `fr` ou `en`, valeurs d'API (`Opening Credits`). Une classe concaténée dans un `class="…"` n'est protégée par rien : la vérifier après génération.
- **Tables de correspondance** (`MATCH` d'`e-a-venir.html`, `U`, `E`, `MOIS`) : entre `i18n-off` et `i18n-on`. `radar.json` reste français dans toutes les langues.
- **Regex sur un mot français** (« Saison N ») : la faire bilingue et insensible à la casse.
- **Échappement** : DC stocke du texte brut (`esc()` au rendu), le Dossier du texte échappé. L'anglais suit le français, champ par champ.
- `window.CG` se traduit, il ne se remplace pas (sinon `groups` se perd).
- **Liste noire, jamais liste blanche** : tout champ non technique se traduit, une clé inconnue est signalée. Un champ identique partout dans les deux langues est un champ oublié.
- Pluriels anglais : gabarits entiers dans `EXPRESSIONS`.
- `header{…}` touche aussi les têtes de colonnes : viser le bon élément.
- Vérifier au navigateur, tout déplié (`details.open = true`, chaque carte ouverte). Chercher les accents ne suffit pas : « Continuer » n'en a pas.

## Décomptes (`decomptes.mjs`, à la publication)

- Recalculés : `data-total`, tables `U` et `E` (noms et comptes d'ères), stations et arrêts de l'accueil, HUD, bande, billet, chiffres des Dossiers. `node _proto/decomptes.mjs` montre l'écart, `--ecrire` corrige les protos français (puis `traduire-pages.mjs`).
- Un arrêt = toute entrée ni `separator` ni `note` ; une œuvre du Dossier = `kind:'it'`. Un compteur qui réunit des types va dans `TYPES_DE`.
- `accorderBande()` masque une case à zéro et accorde le singulier. Un pluriel neuf s'ajoute à `SINGULIER`, dans les quatre langues.
- **À la main** : dates de départ de `E`, mois « À jour · … », nombres en lettres, chiffres cités dans `seo.json`.

## Radar et langues

- `e-a-venir.html` : `iso()` coupe chaque langue à sa date (`date_sort` US, `date_sort_fr` France, jour J compris) ; `dateTxt()` reformate l'anglais ; `titleOf()` réserve `title_fr` au français.
- Le compte à rebours dit « J‑8 » / « D‑8 », jamais « T‑8 ». À un jour ou moins c'est un mot, avec la classe `mot` qui le resserre.
- **Badge VO** : jamais sur les pages anglaises (`EXPRESSIONS`, pas une retouche du proto).
- **Bande-annonce** : repli du français vers l'anglais, jamais l'inverse. Faute de trailer, le générique (`Opening Credits`).

## Ce que contient le Dossier

- Un manga : `k:"manga"`, `type:"Manga"` (type `manga` sur les timelines, manhua édité en manga compris). Pluriel : « Mangas » en français et en espagnol, « Mangás » en portugais, **« Manga » en anglais**. Titre français : BnF, par le titre anglais de la série.
- Écartés par Niko, ne pas reproposer : adaptations d'œuvres déjà au guide (*The Book of Boba Fett*, mangas *The Mandalorian* et *Fallen Order*), *Beyond Victory*, one-shots sans histoire (*Life Day*, *Tales from the Rancor Pit*, *Tales from the Death Star*, *Jaxxon*, *Journey to Danger!*).
- L'ordre est celui de Niko, pas celui de Wookieepedia (*Vague de Terreur* en 23 BBY).

## Vocabulaire : un support, un mot (Niko, 28 décembre 2026)

Le badge des cartes fait foi, le reste du site suit (bande, accroche, accueil, réglages, SEO).

| FR | EN | ES | PT |
|---|---|---|---|
| Films, Films animés | Movies, Animated movies | Películas, Películas animadas | Filmes, Filmes animados |
| Séries, Séries animées, Webséries | TV shows, Animated shows, Web series | Series, Series animadas, Webseries | Séries, Séries animadas, Webséries |
| Courts métrages (sans trait d'union) | Shorts | Cortos | Curtas |
| Jeux (badge : Jeu vidéo) | Games | Juegos | Jogos |
| Livres | Books | Libros | Livros |
| Vidéos | Videos | Videos (jamais « vídeo ») | Vídeos |

- Jamais : longs métrages, animés, séries web, films d'animation, scènes post-générique (post-crédits), « Timeline chronologique » (Ordre chronologique).
- « Romans » ne sert qu'au Dossier, à À venir et aux Nouveautés, qui le distinguent de « Romans jeune adulte » ; dans une phrase, un roman reste un roman.
- Lien vidéo : « Regarder sur YouTube » si c'est YouTube, « Regarder la vidéo » sinon. L'adresse anglaise peut différer de la française (`libellesEN`, `traduire.mjs`).

## Séries à une seule saison

- **Une saison entière dans un bloc s'écrit « Saison 2 », sans numéros d'épisodes** (Niko, 30 décembre 2026), dans tous les univers : ils n'apprennent rien. Les noms d'épisodes entre parenthèses restent. Une série à une seule saison s'écrit donc « Saison 1 ».
- Les numéros ne servent qu'à une saison coupée : « Saison 1 Épisodes 1-10 », ou « Épisodes 1-6 » pour une série à une saison. Les lecteurs (`series.mjs`, `ordre-sortie.mjs`, `detailler-sortie.mjs`, `runtime.py`) y lisent la saison 1. **Une saison 2 qui sort : remettre « Saison 1 »**.
