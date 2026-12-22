### Où regarder, dans la fiche TMDB

Posé le 1er octobre 2026, dans `e-app.js`. La fiche ouverte porte une ligne
de plus, entre les mesures et la bande-annonce : les plateformes où l'œuvre
est incluse, par leur logo, lues chez TMDB (`/watch/providers`) — la France
sur la page française, les États-Unis sur l'anglaise. **Une copie pour les
douze timelines** : toutes rendent leur fiche dans un `.bu-panel` qui porte
`data-tmdb` et `data-media`, et un `MutationObserver` sur `#timeline`
complète chaque `.expand-info` à son arrivée. Le code de rendu des pages n'a
pas bougé.

Cinq choses à savoir :

- **Le type de l'œuvre décide, en plus de `media`.** Seuls film, film animé,
  série, série animée, court métrage, spécial et web passent, lus dans les
  données de la page (second parcours compris, par `ref`). Les jeux et les
  scènes post-génériques tombent déjà par `media`, et les romans et comics
  d'Avatar n'ont pas de fiche (`tmdb:"0"`) ; le type est le garde-fou du jour
  où une œuvre écrite empruntera la fiche de sa série.
- **L'abonnement et le gratuit d'abord, la location et l'achat seulement à
  défaut**, avec la mention « location ou achat ». Rien n'est affiché si TMDB
  n'a rien : une ligne vide se lirait comme « nulle part ».
- **Une marque, une fois** (`marqueDe()`). TMDB sépare les offres d'une même
  plateforme, et la série Avatar alignait Netflix et quatre Paramount+ —
  Premium, Essential, chaînes Apple, Amazon et Roku. Six logos au plus.
- **JustWatch et RAWG sont cités au pied de page** (`publier.mjs`, 7 ter) et dans
  la confidentialité, condition de leurs données. Les « Données : … » sous chaque
  ligne ont été retirées le 12 décembre 2026 à la demande de Niko : ne pas les
  remettre, et ne pas retirer celles du pied de page.
- **Une marque, l'offre directe** : à rang égal de marque, l'offre en
  propre passe devant la chaîne revendue — TMDB classe « HBO Max Amazon
  Channel » devant HBO Max aux États-Unis.
- **« À venir » l'a aussi**, posée le même jour, par le même bloc. La carte
  porte sa fiche dans `data-tm` (« tv/95350 »), et une carte d'épisode
  celle de sa série. Sa clé TMDB vit dans le script de la page, hors de
  portée : `e-app.js` en garde une copie (`CLE_RADAR`). La fiche du radar
  s'écrit en plusieurs retours de TMDB, donc la ligne se recale devant `.tr`
  quand la bande-annonce arrive. Ce qui n'est pas sorti n'a rien chez TMDB
  et reste sans ligne ; en pratique, ce sont les séries en diffusion
  (Lanterns, Ahsoka) qui en ont une.

- **Le repli sur le diffuseur**, posé le 10 octobre 2026 avec *Avatar :
  Seven Havens*. Une série sortie la veille n'a encore **aucune** plateforme
  chez TMDB — JustWatch met des jours à la relever —, et sa fiche restait
  sans ligne. `diffuseur()` lit alors `networks` dans la fiche de la série
  (Paramount+ ici). Deux garde-fous : le repli ne joue que si TMDB n'a de
  plateforme pour **aucun pays** — une vieille série absente d'un seul pays
  ne doit pas annoncer sa chaîne d'origine —, et le diffuseur doit être une
  plateforme du pays de la page, retrouvée par sa marque dans
  `/watch/providers/tv?watch_region=` : on en tire le logo carré des autres
  lignes. Il vaut aussi sur
  « À venir » : une série annoncée y montre désormais son diffuseur.
  **À chaque média ajouté, ouvrir sa fiche et vérifier que la ligne y est.**

- **Le repli sur la salle**, posé le 16 décembre 2026 avec *Avengers :
  Doomsday*. Un film en salles n'est sur aucune plateforme : sa fiche restait
  sans ligne tout le temps de son exploitation. `salles()` lit
  `release_dates` du pays de la page : sortie salle (type 2 ou 3) déjà
  passée, depuis moins de 120 jours, et aucune sortie numérique, physique
  ou télé (types 4 à 6) passée → « Au cinéma » / « In theaters » / « En
  cines » / « Nos cinemas ». Pas avant le jour de la sortie dans le pays :
  le 16 décembre, la page française et la brésilienne l'affichent,
  l'américaine attend le 18 et l'espagnole le 17.

Les logos restent chez TMDB (`w92` pour 28 px), comme les affiches.

**Les jeux ont leur ligne depuis le 1er novembre 2026, « Où jouer » / « Where to
play »**, demandée par Niko : le même bloc de `e-app.js`, lue chez RAWG
(`platforms`), sur les six timelines qui ont des jeux, du plus récent au plus ancien
et le mobile après ; « Web » est écarté. **Les vrais logos sont dans
`images/consoles/`**, vingt-quatre SVG servis par le site : Simple Icons (CC0) pour
PlayStation, Apple, iOS, Android, Linux et Oculus, Wikimedia Commons (domaine public)
pour Xbox, Nintendo et Windows, Simple Icons ayant retiré ces marques à leur demande.
Ils sont recadrés au plus juste (`viewBox`) — ceux de PlayStation sortaient
minuscules dans leur carré — et passés en blanc par un filtre CSS. Une plateforme
absente de `LOGOS` garde son nom écrit. Quatre choses à savoir :

- **`media:"game"` et un type `jeu` ou `dlc`**, les deux. Les DLC de Dragon Age
  en `media:"tv"` n'ont pas de fiche, donc pas de ligne.
- **L'identifiant RAWG quand il y en a un, sinon le titre.** Star Wars, DC
  Animation et The Witcher n'ont que le titre, et un titre français ne trouve
  rien : la page française prend le titre anglais dans `search-fr.json` (sixième
  place). `meme()` refuse un résultat dont les mots ne recoupent pas le titre, et
  un titre d'un seul mot doit être exact : rien plutôt qu'une ligne fausse.
- **`CONSOLES_FIXES` l'emporte sur RAWG**, par identifiant d'entrée. RAWG n'a pas
  de plateforme pour *Arkham Shadow*, rend un autre *Side Effects*, compte le jeu
  mobile d'*Arkham Origins*. **À chaque jeu ajouté, ouvrir sa fiche et relire la
  ligne** : RAWG est souvent incomplet sur les portages récents, et rien ne le
  signale.
- **RAWG demande d'être cité avec un lien** : il est au pied de page.

**RAWG laisse parfois du HTML dans `description_raw`** : *Resident Evil HD Remaster*
affichait ses `<br/>` et ses `<ul>` en toutes lettres, seule fiche sur les soixante-huit
relevées le 1er novembre 2026. `rawgSyn()` les retire, dans les quatre pages qui la
portent.

**Les résumés de jeux sont traduits depuis le 6 décembre 2026**, demandé par Niko : un
jeu sans `desc` montrait le texte RAWG en anglais sur les pages FR, ES et PT. Ils vivent
dans **`_proto/synopsis-jeux.json`** (versionné), `{clé: {titre, rawg, en, fr, es, pt}}`,
la clé étant l'identifiant RAWG de l'entrée (`tmdb`), ou celui de l'entrée quand la page
cherche le jeu au titre (les saisons de *Suicide Squad* chez DC Animation). `en` est le
texte RAWG nettoyé comme la page le nettoie ; `fr` vouvoie, `es` est neutre et tutoie,
`pt` est brésilien, titres comme le site les écrit. **Rien n'est écrit dans les sources** :
`charge()` de `jsonld.mjs` pose le texte (pré-rendu, fiches d'œuvres, JSON-LD), et
`publier.mjs` ajoute à chaque `/data/*.js` quelques lignes qui le posent avant la page
(`scriptSynopsis()`). Seulement pour un jeu **sans** `desc`, jamais en anglais quand la
page lit RAWG en direct.

- **Un jeu ajouté** : `node _proto/synopsis-jeux.mjs` relève son texte et dit ce qui
  reste à traduire ; écrire `fr`, `es`, `pt` dans le JSON, puis publier. Sans traduction,
  la page garde le texte RAWG anglais, comme avant.
- **`--rafraichir`** relit tout chez RAWG ; un texte qui a changé perd ses traductions.
  `--check` sort en erreur s'il en manque.
- Un jeu qui reçoit son propre `desc` dans les données n'utilise plus le JSON.
- **`ecrit: true`** : RAWG n'avait rien d'utilisable, le texte vaut alors aussi en
  anglais et `--rafraichir` n'y touche plus. Cinq cas, tranchés par Niko le 6 décembre
  2026 : *Umbrella Chronicles* (RAWG ne rend qu'une notice Virtual Console), *The Da
  Vinci Disappearance* et *Dead Kings* (dates et prix seulement) sont écrits ;
  *Darkside Chronicles* et le remake de *RE4* sont le texte RAWG recollé — RAWG coupe
  ses lignes au milieu des phrases, et `rawgSyn()` n'en gardait que la première. Les
  saisons de *Suicide Squad* gardent le résumé du jeu de base : RAWG n'a rien sur elles.

**« Où lire » / « Where to read », posé le 13 novembre 2026** (même fichier, bloc juste
après « Où regarder ») : romans, comics et livres audio des huit timelines qui en ont, et
les 550 lectures du Dossier (bouton livre à côté du lien de partage, la ligne se déplie
sous le titre). **Des liens de recherche**, pas des fiches, **choisis par le pays des
réglages** (« Mon pays », celui de « Où regarder », depuis le 28 novembre 2026, demandé par
Niko) : table `LIBRAIRIES` de `e-app.js`, deux ou trois boutiques par pays (France : Place
des Libraires, Fnac, amazon.fr ; États-Unis : Bookshop.org, Amazon, WorldCat ; Espagne :
Casa del Libro, amazon.es ; Brésil : amazon.com.br, Estante Virtual ; Amérique latine :
Buscalibre…), Amazon et WorldCat ailleurs ; `AUDIBLE` donne le site Audible du pays,
audible.com à défaut. Avant, l'espagnol et le portugais menaient à amazon.com : **pas de
ternaire `EN ? … : …` dans ce bloc**, `moteur-langue.mjs` en remplace la branche française.
Liens essayés un par un : un 403 est un mur anti-robot (la page s'ouvre pour un humain),
un 404 est écarté (Gandhi, Kennys). Le titre de la page, sauf la VO en français (titre anglais,
sixième place de `/search-fr.json`) ; l'ISBN en anglais seulement (c'est celui de
l'édition anglaise) ; les numéros d'une série de comics tombent ; la franchise est ajoutée
quand le titre ne la porte pas (`FRANCHISE`, par route). **`AFFIL` attend les
identifiants Amazon Partenaires** : posés, la ligne dit « liens affiliés » et les liens
prennent `rel="sponsored"`.

**Les pastilles de ligne du pied de page** (`.f-uni i`) manquaient sur
« À venir » et « Nouveautés » depuis leur passage au plan de métro : la
règle n'avait pas été recopiée, et les codes SW, MCU, DC… sortaient en texte
nu. Corrigé le 10 octobre 2026 dans `e-a-venir.html` et `e-nouveautes.html`.
Une page neuve qui porte `<nav class="f-uni">` doit porter aussi cette règle.

### La prochaine sortie, en tête de sa timeline

Posée le 6 septembre 2026, dans `e-app.js` comme les quatre conforts.
**`radar.json` était lu par une seule page sur vingt-huit** : les neuf guides ne
disaient rien de ce qui sort demain, alors que c'est la question de quiconque
suit une saga en cours, et que le radar avait déjà la réponse à un lien de là.

Un encart d'une ligne, **juste au-dessus de l'accroche** : ce qui tombe le plus
tôt pour cet univers, son compte à rebours, sa date, et le lien vers « À
venir ». Deux gains d'un coup — une page statique qui se rafraîchit toute seule
chaque jour, et un maillage vers le radar depuis les pages les plus visitées.

Il est **à la largeur de son contenu et centré**, comme la pastille du titre et
la ligne « Mis à jour » : les encadrés de ces pages ne s'étirent pas d'un bord à
l'autre. 752 × 51 px sur 1 280, 335 × 104 px sur 375.

Six choses à savoir :

- **Star Wars est coupé en deux, et c'est le partage éditorial du site.**
  Quatorze de ses seize sorties au radar sont des comics et des romans, que la
  timeline principale ne couvre pas — ses 62 entrées sont 12 films, 28 animés,
  1 film animé, 11 séries et 10 jeux, et l'écrit vit dans le Dossier. L'encart
  annonçait donc à peu près toujours une œuvre dont la page ne parle pas.
  `/starwars` ne montre plus que l'écran et les jeux, **le Dossier reçoit
  l'écrit** — et un encart qu'il n'avait pas. Les autres univers n'ont pas de
  coupure parce qu'ils n'ont pas de Dossier : les comics d'Avatar Legends sont
  dans sa timeline, ils ont donc leur place dans son encart. Un dixième univers
  n'en a besoin que le jour où son écrit sortira dans une page à lui.
- **La clé du radar n'est pas celle du site.** `radar.json` écrit `starwars` et
  `marvel` là où le dépôt dit `sw` et `mcu`, et The Walking Dead s'y appelle
  `twd` quand sa route est `walkingdead`. La table `RADAR` part donc du dernier
  segment de l'URL, qui est le nom de la route — et c'est ce qui fait que le
  Dossier s'y désigne par `star-wars`, ses deux routes finissant par là. Un
  univers absent de la table n'a pas d'encart : **Dragon Age et DC Animation ne
  sont pas au radar**, et c'est délibéré. Un dixième univers s'y pose le jour où
  le radar le suit, pas avant.
- **Assassin's Creed est dans la table et n'affiche rien**, exactement comme sa
  colonne au radar : ses sept œuvres annoncées sont toutes sans date. L'encart
  paraîtra tout seul le jour où une date tombera, sans rien à rebrancher.
- **`iso()`, `titreDe()` et `dateDe()` sont celles d'`e-a-venir.html`, à
  l'identique.** Chaque langue coupe à sa propre date — `date_sort` est la
  sortie américaine, `date_sort_fr` la française —, et deux lectures qui
  divergeraient donneraient deux dates pour une même sortie. Le compte à rebours
  suit la même règle : « J‑3 » en français, « D‑3 » en anglais, et le mot
  (« AUJOURD’HUI », « DEMAIN ») prend la classe `mot` qui le resserre, comme au
  radar.
- **Le fetch part tout de suite, pas après `load`.** Sur ces pages le premier
  rendu arrive bien après le script — 3 452 ms contre 1 233 —, donc l'encart est
  en place avant que l'écran s'allume : `layout-shift` mesuré à 0. Différé, il
  serait arrivé après coup et aurait poussé toute la page vers le bas. Il est
  lu en `no-cache`, comme « À venir » : le radar est régénéré chaque nuit.
- **Rien ne paraît si quoi que ce soit manque** — pas de radar, pas d'univers,
  rien à venir. Un encart qui annonce son propre échec sur une page qui n'a rien
  demandé vaut moins que pas d'encart. Vérifié : l'accueil, « À venir », les
  Nouveautés, la liste des Dossiers et le Dossier n'en portent aucun.

Sous 560 px la ligne se plie en trois rangs — libellé et compte à rebours, puis
le titre sur sa ligne entière, puis la date et le lien. Les `order` ne sont pas
une précaution : sans eux le compte à rebours se retrouvait entre le libellé et
le titre. Mesuré à 375 px : 335 × 129 px, aucun débordement.

### La recherche, depuis l'accueil

Posée le 6 septembre 2026, dans `e-app.js` comme les quatre conforts et
l'encart. **Chaque page cherchait dans la sienne, et rien ne cherchait dans les
autres** : qui arrive en se demandant où se place *Andor*, *Le Cycle de Kyoshi*
ou *Arkham Origins* devait deviner l'univers, ouvrir la page, puis y chercher —
trois gestes pour une question qui en vaut un.

Un champ entre « Continuer » et la sélection des univers, un panneau de
résultats groupés par univers avec leur encre, et l'index de `recherche.mjs`
derrière. **Pas une ligne dans `e-accueil.html`** — donc rien à traduire dans
`traduire-pages.mjs` et rien de plus à apparier pour `py sync.py check`, la
raison qui vaut déjà pour « Tout exporter ». L'accueil se reconnaît à
`.slot[data-u]`.

Cinq choses à savoir :

- **Le bloc n'est pas dans le héros, et il ne peut pas y être.** `.attract`
  porte `overflow:hidden` pour ses plans et son halftone : le panneau y serait
  coupé net. L'ordre où il tombe dit d'ailleurs le bon parcours — on reprend,
  sinon on cherche, sinon on parcourt.
- **`padding-top`, jamais `padding:26px 0 0`.** Le bloc porte la classe `wrap`,
  qui pose `padding:0 20px` ; la forme courte écrite dans `e-app.js` passe après
  elle et remet les côtés à zéro. Le champ se collait aux deux bords sur un
  téléphone, seul bloc de la page dans ce cas. Et le panneau, absolu, se cale
  sur la boîte de **padding** du conteneur, pas sur son contenu : `left:0` le
  rendait 20 px plus large que le champ de chaque côté.
- **La ponctuation ne doit pas faire échouer la recherche.** « shield » ne
  trouve pas « S.H.I.E.L.D. » par sous-chaîne : chaque titre porte aussi une
  forme compacte, sans accent ni ponctuation, et c'est le dernier recours du
  classement. Les deux formes sont calculées une fois au chargement de l'index —
  les refaire à chaque frappe, c'est 1 463 `normalize()` par lettre. Mesuré à
  **2,1 ms par frappe**.
- **À score égal, l'ordre de l'index, jamais la longueur du titre.** Un tri par
  longueur avait l'air plus fin et rendait les huit jeux Arkham dans le désordre
  — VR, City, Shadow, Asylum — là où l'ordre de lecture est précisément ce que
  le site a à dire. Le score suffit à faire passer « Andor » devant « Rogue
  One : Cassian Andor ».
- **`overscroll-behavior:contain` sur le panneau.** Sans lui, la molette arrivée
  au bout de la liste continuait dans la page derrière, et on perdait le panneau
  qu'on était en train de lire. Un panneau qui tient en entier dans sa hauteur
  n'est pas scrollable et laisse passer la molette — c'est le comportement
  attendu, pas le même défaut.
- **Rien ne s'ouvre si l'index manque.** Un champ de recherche qui ne cherche
  pas vaut moins que pas de champ.

### Un titre d'origine se trouve dans les deux langues

Posé le 10 octobre 2026, demandé par Niko le jour où *Avatar : Seven Havens*
a pris son titre français (« Les Sept Refuges ») : **tout titre doit rester
trouvable, quelle que soit la langue de la page.**

- **L'index porte l'autre titre en sixième place**, quand il diffère
  (`recherche.mjs`, apparié par `id` avec les données de l'autre langue) :
  708 œuvres sur 1 567, +5 Ko brotli. Deux titres qui ne diffèrent que par
  la graphie n'y sont pas. Les identifiants ne bougent pas, donc l'empreinte
  du lien de transfert non plus.
- **Sur l'accueil**, le titre de la page passe d'abord ; celui de l'autre
  langue ne compte que s'il fait mieux, et le résultat l'affiche alors en
  petit à côté — sans quoi « seven havens » rendrait un titre où le mot ne
  paraît pas.
- **Dans les treize pages**, la ligne de filtre consulte `window.CG_ALT`
  après son propre titre. `e-app.js` le remplit au premier focus de `#q`,
  depuis le même `/search-<langue>.json`, et rejoue la frappe à son arrivée.
  Star Trek et The Walking Dead mettent en cache leur champ de recherche
  (`e._h`) : il se recalcule quand `CG_ALT` arrive (`e._a`). **Une page
  neuve reprend cette ligne** — sans elle sa recherche marche, mais dans une
  seule langue, et rien ne le dit.
- **Accents et apostrophes ne comptent plus, le 22 décembre 2026** : « pokemon »
  rendait zéro contre 72 pour « pokémon », et l'apostrophe droite d'un clavier
  ne trouvait rien là où le titre porte la courbe. `window.CG_N()`, dans
  `e-app.js`, replie accents, apostrophes, espaces insécables, œ et æ ; la ligne
  de filtre y passe le titre **et** la frappe (`qn`), `CG_ALT` est déjà replié.
  `q` reste la frappe brute, pour le message « Aucun résultat pour ».

**Et « Updated · <mois> <année> » est un gabarit dans cinq chaînes
inversées** (Assassin's Creed, DC Animation, Jurassic World, The Witcher,
Resident Evil). Au lexique, la phrase se retrouvait par la première page
portant le même mois ; quand Avatar est passé à octobre, il ne restait que
le Dossier, qui écrit « À jour · », et les cinq pages perdaient leur « Mis
à jour · » au premier passage de leur chaîne. **Changer le mois d'une page
peut changer le lexique des autres** : relire le diff des `e-*` après un
passage de chaîne inversée.

**Une fiche ratée se relance (22 décembre 2026).** `loadRich` marquait la fiche
chargée avant d'avoir la réponse, et gardait en cache une erreur 5xx de TMDB comme
une fiche vide : « Chargement impossible » restait jusqu'au rechargement de la page.
Un échec retire `data-loaded` (rouvrir la carte relance) et pose un bouton
« Réessayer » (`CG_KO`, dans `e-app.js`). La seconde requête, celle des
bandes-annonces anglaises, peut échouer sans emporter la fiche.
