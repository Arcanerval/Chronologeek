## Un univers de plus : les points de câblage

**`node _proto/cablage.mjs` vérifie la liste ci-dessous, et `publier.mjs`
l'appelle avant d'écrire** : un univers à moitié câblé ne part pas en ligne.
Le script lit `ROUTES` comme source de vérité et ne connaît aucun univers par
son nom — un douzième est contrôlé le jour où il y entre, sans qu'on touche au
fichier. 264 points sur onze univers, et il sort en erreur avec la liste de ce
qui manque.

Trois pièges d'écriture rencontrés en l'écrivant, qui valent pour tout outil
qui relit le dépôt : le nom du fichier de données **ne se déduit pas** de celui
du proto (Star Wars s'appelle `data.js`, c'est `ASSETS` qui apparie) ; un
fichier de données expose **plusieurs noms** — `var DATA_DA` et
`window.DRAGONAGE` —, et il suffit qu'une table en connaisse un ; et
`stories.mjs` part des clés de `radar.json` (« starwars »), pas de celles du
dépôt (« sw »).


Relevé à la publication de The Witcher, le 20 septembre 2026, parce que
**deux points ont été trouvés après la mise en ligne, et qu'aucun des deux ne
lève d'erreur** — la barre de reprise de l'accueil affichait « undefined », et
le dialogue « Mes ajouts » ne s'ouvrait pas sur la page.

- **La chaîne** : `en-<u>.html` + `data-<u>-en.js` (ou les `e-*` si la source
  est française), `traduire-<u>.mjs`, `traductions-<u>.mjs`.
- **La publication** : `ROUTES` et `ASSETS` de `publier.mjs`, `seo.json`,
  `SOURCES` et la liste d'univers de `jsonld.mjs`, `PAGES` de `sync.py` avec
  `langue_source`, `PRECACHE` de `sw.js`, la couleur dans `recherche.mjs` et
  dans `erreur404.mjs`. Et `FRANCHISE` de `verifier-vf.mjs` si le nom de
  l'univers ne suffit pas à le trouver à la BnF — sans entrée, c'est ce nom
  qui sert ; la publication lance d'elle-même le contrôle des badges VO.
- **L'écran d'arrivée** : l'encre dans `BOOT_ENCRES` d'`arrivee.mjs`, le cadre dans
  `CADRES` de `planche-arrivee.py`, puis `py _proto/planche-arrivee.py`. Et la phrase
  « Tri de dix-neuf univers » d'`arrivee.mjs` dans les quatre langues : le nombre y est
  écrit en lettres (resté à dix-sept une journée après Alien / Predator).
- **`e-app.js`** : la table `UNIVERS` de l'export global, et `RADAR` pour
  l'encart « prochaine sortie » si le radar suit l'univers, et `SOURCES`
  pour la ligne « Sources » du dépliant des filtres, radar et Dossier compris (posée le 21 septembre
  2026 : une table par route, les noms propres ne se traduisent pas).
- **L'accueil** : la case, la variable CSS, le sous-titre, le HUD (total et
  « N univers »), le numéro de la case verrouillée — et **`NAMES`**, la table
  que lit la barre de reprise. C'est l'oubli du 20 septembre : la barre
  trouvait bien `cg_last`, elle n'avait pas de nom à mettre en face.
- **`e-perso.js`** : le nom du global dans `NOMS`. Sans lui, `D` reste `null`
  et « Mes ajouts » ne s'ouvre pas — l'autre oubli du même jour.
- **Les autres pages** : `UNI` et variable CSS dans `e-nouveautes.html` et
  `e-a-venir.html`, la nav des seize protos source (déroulant, tiroir, pied de
  page, mention légale), une carte dans `data-news.js` et sa traduction dans
  `traduire.mjs`.
- **L'ordre de sortie**, s'il l'a : `_proto/sorties/<u>.json`, l'entrée de
  `UNIVERS` dans `ordre-sortie.mjs`, puis `detailler-sortie.mjs <u>`.
- **Le radar**, s'il le suit : `UNIVERSES`, la source, `EXCLUDE` et
  `UNIVERS_TITRE` au besoin, puis l'accroche de « À venir » et le `seo.json` de
  la page — ces derniers seulement quand une sortie est datée. Et `UNIS` du
  bloc « Les sorties dans votre agenda » de `e-app.js`, sans quoi son agenda
  est écrit chaque nuit et personne ne peut s'y abonner.
- **La promo** : `video.mjs`, `carrousel.mjs` (deux tables), `stories.mjs`.
- **Les images** : bannière 1920, vignettes ×4, la paire du bouton « remonter
  en haut » sur une seule toile, la vignette de la planche d'arrivée.

**Ce que Pokémon a appris (publié le 21 décembre 2026)** :
- **La case « Bientôt » (`.l-grid .lock`) change de largeur à chaque univers**, pour
  finir la rangée : son `grid-column:span N` se recalcule par palier (4 colonnes, 3
  sous 1080 px) et vaut toujours `auto` sous 720 px. Resté à `span 2` sur une seule
  colonne, il en crée une seconde : la première tombe à 0 px et une timeline sur deux
  disparaît de l'accueil mobile, les autres poussées à droite. C'est resté en ligne
  du 21 au 22 décembre, vu par Niko. **Regarder l'accueil au téléphone, de haut en
  bas, après chaque univers** ; `verifier.mjs` sort maintenant en erreur sur une
  carte écrasée à zéro pixel et sur un mot plus large que sa case.
- La mention légale est **coupée en fin de ligne** dans plusieurs protos
  (`en-borderlands.html`, `en-monsterverse.html` : « God of War and Alien /
  Predator⏎are »). Un remplacement sur une seule ligne les rate : chercher aussi
  la fin de ligne, et les clés de `traductions-monsterverse.mjs` suivent.
- Le **nom et le code** du nouvel univers vont dans `IDENTIQUES` de
  `es/lexique.mjs` et `pt/lexique.mjs`, sinon la nav fait manquer deux textes
  à chacune des pages espagnoles et portugaises.
- Un univers en **colonnes indépendantes** (DC Animation, The Witcher, Pokémon)
  entre dans `INDEP` de `e-accueil.html` : sans lui la case affiche
  « Départ / Terminus » entre deux timelines qui ne se suivent pas.
- `decomptes.mjs` compte une œuvre une fois quand elle paraît dans plusieurs
  colonnes. La table `E` de l'accueil se pose par `decomptes.mjs --ecrire`,
  sinon `cablage.mjs` bloque la publication.
- **Les séries web de Pokémon** (22 décembre 2026, demandé par Niko : « ça fait
  trop vide ») : identifiants TMDB et résumé de chaque épisode dans
  `_proto/pokemon-episodes.mjs` (anglais, français, espagnol relevés chez TMDB ;
  portugais traduit à la main, TMDB n'en a presque pas). Les épisodes s'écrivent
  « Season 1 Episode 2 », comme les Short Treks : c'est la forme que lisent
  `series.mjs` et la fiche pour son « Résumé des épisodes ». `oeuvres.mjs` ne
  compte qu'une fois une entrée présente dans plusieurs colonnes : sans ça,
  chaque épisode sortait deux fois sur sa fiche.
- **Le choix d'arrivée de Pokémon** n'offre que deux voies, les trois timelines
  ou l'ordre de sortie (Niko : « en arrivant on comprend rien ») ; une timeline
  seule se choisit ensuite dans la page.
