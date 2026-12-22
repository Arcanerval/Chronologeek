## Le plan de métro, publié le 28 septembre 2026

> Depuis le 22 décembre 2026, le dessin décrit ici est recouvert par « Cinéma » : lire `22-cinema.md`. Ce qui suit reste vrai pour les sources et le fonctionnement.

L'accueil et la page Star Wars sont passés au design « ligne de métro ».
**Les maquettes ne sont plus la source** : `maquette-accueil-train*.html` et
`maquette-starwars-train.html` ont été recopiées dans `e-accueil.html` et
`e-starwars.html`, et c'est là qu'on édite désormais. Les dix autres pages
gardent l'ancien menu et l'ancien pied de page.

- **L'anglais de l'accueil est celui de la maquette anglaise validée par
  Niko**, reporté dans `TRADUCTIONS` de `traduire-pages.mjs` ; celui de la
  page Star Wars y est écrit dans le même registre. Une phrase écrite exacte
  l'emporte maintenant sur le lexique qui ne la connaît qu'à la casse près —
  sans ça, « septembre 2026 » sortait « september 2026 ».
- **Les tables `U` et `E` du plan sont bilingues**, en `i18n-off`, et le
  script choisit la langue à l'exécution. **`E` se recalcule à la
  publication** (`decomptes.mjs`), comme « 79 stations, 1 029 arrêts » de
  l'accroche : noms et comptes depuis les données, dates gardées.
- **Un grand nombre `<b>1 028</b>` passe en `<b>1,028</b>`** côté anglais
  (`traduire-pages.mjs`, avant la traduction) : sans lettre, le lexique ne le
  voit pas.
- **Resident Evil comptait zéro sur l'accueil depuis sa publication** :
  `read()` lisait `cg-proto-residentevil`, sa clé est `cg-proto-re`. Corrigé
  dans la même table de correspondance que Star Trek et DC Animation.
- `cablage.mjs` vérifie `U` (nom de la barre de reprise) et `E` (stations du
  plan) à la place de l'ancienne table `NAMES`.

**Trois écrans communs ont suivi le même jour**, au même dessin :

- **L'écran d'arrivée** (`publier.mjs`) : les cases sont devenues une ligne
  de métro — douze arrêts vides qui prennent leur encre au passage d'un
  train doré, la voie se colorant derrière lui — et la phrase se lit sous
  un « Prochain départ » / « Now departing » (`BOOT_DEPART`). Le fondu des
  vignettes ne change pas. Le train part avec la planche (`boot-img`) :
  `--t` vaut `(n-1) × BOOT_PAS`, et l'arrêt k s'allume à k × P, l'instant
  où le train l'atteint.
- **Les deux barres du bas** (`e-app.js`) partagent une seule forme,
  `cgBillet()` : filet aux douze encres, billet papier à souche dorée
  encochée. Kickers « Voyager hors ligne » et « Consigne ». Pas d'ombre sur
  le billet : le `mask` des encoches la découperait.
- **Le dialogue de parcours** (cinq sources : `e-starwars`, `e-marvel`,
  `e-avatar`, `en-dragonage`, `en-jurassic`) : bandeau « Choisissez votre
  voie » à l'encre de l'univers, un rond de ligne numéroté par voie. Les
  libellés ajoutés sont en CSS (`content`) avec leur version
  `html[lang=en]`, jamais au lexique. Même correctif pour les voies du
  bandeau Star Wars, qui disaient « Voie » en anglais.

**Retouches du même soir, demandées par Niko** — pour Star Wars et pour
toute page « ligne de métro » à venir :

- **La colonne horaire est une colonne de la bulle**, plus un morceau du
  bouton : `row()` pose `.bu-time` avant `.bu-head`, et `.bu-card` est une
  grille. Les pointillés descendent jusqu'en bas quelle que soit la hauteur,
  la date et l'arrêt se centrent dans la hauteur. Fiche ouverte, l'arrêt
  reste en face de la date : le script pose `--mid` sur la ligne. Un clic
  sur la date ouvre toujours la fiche (renvoyé au bouton).
- **La fiche TMDB prend toute la largeur, collée à gauche**, et sur
  téléphone l'affiche flotte : le texte à côté, puis dessous.
- **L'affiche se cale en haut** de la bulle : centrée, elle descendait dès
  que le titre passait sur deux lignes. Sur téléphone la date se centre
  dans son bandeau — à droite, elle passait sous le lien de partage.
- **« Départ » se cale par la droite** du plan, à distance fixe de la voie :
  « Departure » passait sous le premier arrêt. L'accroche s'élargit à
  800 px pour tenir sa première phrase sur une ligne.
- **« terminés » est masqué dans la barre du bas des treize pages** par
  `#hud-btn>b+.lbl{display:none}`, posé dans les sources. La carte de
  partage ne le lit plus depuis qu'elle est un billet ; le retirer du DOM
  est possible, à condition de vérifier qu'aucun `querySelector('.lbl')`
  ne tombe alors sur « Restant ».
- **Les positions de la ligne se lisent dans la mise en page**
  (`offsetTop`), jamais par `getBoundingClientRect` : les bulles arrivent
  avec un glissement (`.rv`), et une mesure prise pendant qu'il court
  décalait tout d'une vingtaine de pixels.

**Troisième passe, même soir :**

- **La ligne est un seul trait SVG** (`.ln-svg`, fonction `rail()` du
  script de la ligne), tracé d'arrêt en arrêt dans l'ordre de la page ;
  `#timeline::before/::after` ne s'affichent plus. Le parcouru est le même
  tracé coupé par `stroke-dasharray` à la hauteur du train. C'est ce qui a
  réglé les raccords des voies déviées : deux lignes superposées plus des
  aiguillages dessinés en CSS laissaient des trous à chaque essai.
- **Une image par ère**, choisie par Niko, dans `images/` à 1920 px au plus
  en WebP (ses originaux `.jpg` restent à côté, non versionnés). Table
  `ARTS` de la page, par rang et par parcours ; une ère sans image reprend
  la vignette de sa première œuvre essentielle. **À faire pour chaque page
  qui passe au plan de métro.**
- **Le plan du haut ne porte pas les années de l'ordre de sortie**
  (`nom()` coupe « · 1977-1983 ») ; sur téléphone ses stations passent aux
  deux tiers et `padding-left` revient à 8 px.
- **Le train de « Vous en êtes là » roule dans le sens de la marche**
  (tourné de 90°). Sur téléphone l'arrêt reste à gauche du bandeau, la
  date au milieu, et le lien de partage remonte à 4 px.
- **La carte de partage est un billet** (`e-app.js`, les treize pages) :
  souche à l'encre de l'univers avec le code de ligne (`.t-stub`, sinon les
  initiales) et le parcouru, filet aux douze encres, plan de la ligne avec
  ses stations et le train, trois cases, code-barres. Le fond vient de
  `.ln-bg` ou des plans de `.attract`.

**Marvel est publié au plan de métro le même soir** : la maquette a été
recopiée dans `e-marvel.html`, qui est désormais la source, et supprimée. Ses
trois phrases propres (« Plan de la ligne Marvel », « Fin de la ligne
Marvel · », « Ligne Marvel terminée ») et « Embranchement » sont dans
`TRADUCTIONS` de `traduire-pages.mjs`.

**Les animations de l'accueil, posées sur les deux pages** : le plan du haut
se dessine au premier affichage (`.ln-map.go`, stations allumées à `--d`,
proportionnel à leur place), des impulsions filent sur son parcouru
(`.lm-fill::after`) ; la ligne verticale se dessine à mesure qu'on descend
(`vue()`, jamais plus bas que ce qu'on a vu, jamais effacée en remontant),
ses impulsions (`.ln-svg .p`) courent jusqu'au train, et le train émet son
onde. `prefers-reduced-motion` coupe tout et dessine la ligne entière.
**Le plan du haut n'a plus un point par œuvre** — sur Marvel ils se
touchaient ; les stations suffisent.

**DC est publié au plan de métro le 28 septembre 2026**, et c'est un
**réseau**, pas une ligne : chaque branche est une ligne à sa couleur et à son
code (SUP, BAT, ARW, DCEU, ELS, DCU — table `CODES`, par rang de bande), une
zone à plusieurs colonnes est une station de correspondance, l'événement
majeur un nœud rouge « Toutes lignes ». `e-dc.html` est la source ; son
générateur (scratchpad `dc2.py`) repart d'une copie d'avant la bascule et ne
doit plus tourner.

- **Une ligne à la fois, à toutes les largeurs.** Deux essais écartés le même
  jour : les onglets seuls cachaient le parallélisme sur PC, et les colonnes
  côte à côte avec un train par voie ont été jugées trop chargées — ne pas les
  reproposer. Le parallélisme est dit par le **tableau des départs** en tête
  de chaque correspondance (une carte par ligne : code, années, décompte,
  jauge), qui commande l'onglet du même rang ; la barre compacte des onglets,
  centrée, ne paraît qu'une fois le tableau sorti de l'écran. `MOB` vaut donc
  `all` et la borne de 1440 px de la section suivante ne joue plus.
- **Au bout de chaque ligne, ses correspondances** et « Continuer vers » la
  station suivante ; les codes du plan du haut mènent à leur ligne.
- **« Plus de retour en arrière » est rappelé avant l'événement** pour toutes
  les lignes (`.sep-fin`), et se tait quand l'Arrowverse est affiché : il y
  est déjà à sa place, avant les épisodes du crossover.
- **Le train du plan roule sur la ligne suivie** — l'onglet affiché dans la
  zone où l'on a changé de ligne en dernier ; au changement, il revient au
  nœud de la station puis repart sur la nouvelle voie.
- **Le trait vertical prend la couleur de la ligne qu'il traverse**, par un
  dégradé à paliers francs.
- **Les têtes de colonne ne sont plus des `<header>`.** DC visait
  `body>header` pour les épargner, et cette règle battait celles du menu de
  l'accueil : la barre du haut restait tassée à gauche.

**Avatar Legends est publié au plan de métro le 28 septembre 2026**, même
gabarit que Marvel : `e-avatar.html` est la source, la maquette est
supprimée. Code de ligne **AV**. Les trois Livres portent « Guerre de Cent
Ans » en sous-titre de plaque (la saga de Marvel), à la place de l'ancien
chapeau `.epoch` ; les encres d'ère restent celles de `ENCRE`. Pas de table
`RT` : ni « Trajet restant » dans la bande, ni « de trajet » sur les plaques.
Neuf images d'ère, une par station, dans `ARTS` pour les deux parcours.

**Star Trek est publié au plan de métro le 29 septembre 2026**, et c'est la
première page métro dont la source est **anglaise** : la maquette a été bâtie
sur `en-startrek.html` avec le gabarit métro anglais de Marvel publié, puis
recopiée dans `en-startrek.html`, et le français descend comme toujours par
`traduire-startrek.mjs` — les textes du gabarit y sont retrouvés dans la paire
`e-marvel` / `en-marvel`, les trois phrases propres sont dans
`traductions-startrek.mjs`. Code de ligne **ST**.

- **Le 21e siècle n'a qu'un bandeau** : sa plaque n'a ni décompte ni
  correspondances, et il ne se pose pas sur le plan du haut (une station sans
  arrêt se compte au rang de l'arrêt qui la suit).
- **Les bandeaux de spoil sont dans la colonne des bulles**, hors ligne : la
  voie passe à côté sans s'y arrêter.
- **Le plan du haut est à échelle mixte** (`ech()`, demandée par Niko) : la
  moitié de la place à parts égales entre stations, l'autre au prorata des
  arrêts. Le 24e siècle porte 206 arrêts sur 248, et au seul prorata les
  quatre derniers siècles s'empilaient dans les 3 % de droite. Le train, le
  parcouru et les stations de la barre du bas suivent la même échelle. À
  reprendre sur une autre page si une ère y écrase les autres.
- **Images locales, posées dans les données** : `art` des huit ères
  (`21century.webp` … `43century.webp`) et `img` des 248 entrées (27
  vignettes, une par œuvre) dans `data-startrek-en.js` — plus une seule URL
  TMDB. Pas de table `ARTS` : les données portaient déjà `art`.
- **`body>header` est devenu `header`**, comme chez DC : il battait le CSS du
  menu de l'accueil.

**The Walking Dead est publié au plan de métro le 29 septembre 2026**, sur
le modèle de Star Trek : source anglaise, `en-twd.html` repris de la maquette
bâtie sur le gabarit métro anglais de Marvel, français tiré par
`traduire-twd.mjs` ; les quatre phrases propres sont dans
`traductions-twd.mjs`. Code de ligne **TWD**, quatorze stations, et chaque
plaque dit « PHASE N / 14 », l'intitulé du document de Niko. Le plan du haut
est à **échelle mixte** (`ech()`), les phases 10 à 13 n'ayant qu'un arrêt
chacune. Les niveaux passent dans les pastilles de la carte, comme chez
Marvel ; le badge VO reste, en français seulement. **Images locales, posées
dans les données** : `art` des quatorze phases et `img` des 44 entrées
(Flight 462 garde la sienne) dans `data-twd-en.js` — plus une URL TMDB.
Quand Niko dépose un `.webp` puis un `.jpg` du même nom, le `.jpg` est son
recadrage et l'emporte ; l'ancien part dans `images/originaux/`.

**Dragon Age est publié au plan de métro le 29 septembre 2026**, sur le
modèle de The Walking Dead : source anglaise, `en-dragonage.html` repris de la
maquette bâtie sur le gabarit métro anglais de Marvel, français tiré par
`traduire-dragonage.mjs` ; les phrases métro et le code de plaque sont dans
`traductions-dragonage.mjs`. Code de ligne **DA**, cinq stations « PHASE N / 5 ».
C'est la première page métro d'une source anglaise **à deux parcours** :
la bascule « First time / Playing again » passe dans `.ln-go`, sous le plan,
comme chez Marvel, et le script de la page n'a pas bougé. Pas de table `RT` :
ni « Trajet restant » dans la bande, ni « de trajet » sur les plaques. Pas
d'échelle mixte, les phases sont équilibrées. **Images d'ère posées dans les
données** (`art`) — fifthblight, kirkwall, magetemplarwar, inquisitionera,
dreadwolf — et valables pour les deux parcours, le rejeu reprenant les ères par
leur rang.

**Assassin's Creed est publié au plan de métro le 29 septembre 2026**, sur le
modèle de Dragon Age : source anglaise, `en-assassinscreed.html` repris de la
maquette bâtie sur le gabarit métro anglais de Marvel, français tiré par
`traduire-assassinscreed.mjs` ; les phrases métro et le code de plaque sont
dans `traductions-assassinscreed.mjs`. Code de ligne **AC**, sept stations
« SAGA N / 7 », un seul parcours. **Les deux dates passent dans la colonne
horaire** : le présent en grand et en or, les souvenirs dans leur cadre rouge
juste dessous — la disposition de l'année de sortie chez Marvel, à l'encre
`--memory`. Sans présent, rien ne s'écrit à sa place, et sur téléphone le
cadre se recentre (`.bu-n+.mem`). Plan du haut à **échelle mixte**
(`ech()`) : Altaïr n'a que trois arrêts, les deux dernières sagas sept et
quatre. Pas de table `RT`. **Images de saga posées dans les données**
(`art`) — altair, ezio, kenway, helixsaga, laylahassan, animushub,
assassinstroughhistory. Ses générateurs d'origine ont été **supprimés le
26 octobre 2026** — voir « Les générateurs supprimés ».

**Les générateurs supprimés, le 26 octobre 2026.** `construire-assassinscreed.mjs`,
`construire-page-assassinscreed.mjs`, `construire-dragonage.py`,
`construire-page-dragonage.py`, `construire-twd.py`, `construire-residentevil.mjs`,
leurs trois aides (`descriptions-assassinscreed.py`, `descriptions-dragonage.py`,
`visuels-assassinscreed.py`) et leurs JSON (`desc-*.json`,
`visuels-assassinscreed.json`) ont bâti les données et les pages au départ ; leurs
documents sources ne sont plus dans le dépôt, et leurs sorties ont été retouchées
à la main une vingtaine de fois depuis — relancés, ils les auraient écrasées.
Les sources sont désormais les `data-*-en.js` et `en-*.html` eux-mêmes. Partis
le même jour : `verif-liens.py`, `verif-textes.py` et `verif-textes-dossier.py`,
qui comparaient à la prod d'avant la refonte et ne rendaient plus que de faux
échecs — `verifier.mjs` tient les liens et les ressources. Comme `dossier.py` et
`construire-avatar.mjs`, **ne pas les rétablir depuis l'historique git**.
`construire-bladerunner.mjs` reste : c'est toujours la source de Blade Runner.

**DC Animation est publié au plan de métro le 30 septembre 2026**, et c'est
un **réseau**, comme DC : `en-dcanimation.html` a été repris du réseau DC
publié (`en-dc.html`), avec les écarts qui séparaient les deux pages, et le
français descend par `traduire-dcanimation.mjs` ; les phrases du réseau sont
dans `traductions-dcanimation.mjs`. Une seule correspondance, trois lignes
**DCAU / DCAMU / ARK** (code d'univers DCA).

- **Trois univers indépendants, pas trois lignes parallèles** — tranché par
  Niko. Les voies du plan du haut ne se rejoignent pas : chacune finit à son
  **terminus**, bordé de son encre, une seule étiquette sur la voie du
  milieu. Le tableau des départs dit « Choose your line » et rien de plus, et
  l'accroche « three independent universes ». Ne pas y remettre le
  parallélisme de DC.
- **New 52 et Tomorrowverse sont des sous-stations** du DCAMU (`.sep-row.sub`,
  « Continuity »), pas des signaux rouges, et pas de rappel en fin de zone.
  Tomorrowverse est marquée d'un anneau sur la voie du plan.
- **Une seule station** : sous le plan, le prochain arrêt plutôt que
  « Terminus » dès le départ.
- **Vignettes locales, dans les données** : 79 des 80 `img` pointent
  `/images/*.webp` (fichiers de Niko, ≤ 760 px) ; seul *Nightwing and Robin*
  garde son image TMDB, faute de fichier.

**Jurassic World est publié au plan de métro le 30 septembre 2026**, sur le
modèle de Dragon Age : source anglaise, `en-jurassic.html` repris de la
maquette bâtie sur le gabarit métro anglais de Marvel, français tiré par
`traduire-jurassic.mjs` ; les phrases métro sont dans `traductions-jurassic.mjs`.
Code de ligne **JW**, quatre stations « Era N / 4 », deux parcours (la bascule
dans `.ln-go`), et la table `RT` : « Trajet restant » dans la bande, « de
trajet » sur les plaques. Pas d'échelle mixte. **Images posées dans les
données** : `art` des quatre ères et `img` des treize entrées dans
`data-jurassic-en.js` — plus une URL TMDB ni Penguin. `eraArt()` lit `era.art`
d'abord, et `resolve()` reporte `art` : sans lui le rewatch perdait ses images.
`ingenislands.webp` est recadré dans le fichier (ciel retiré), pas par un
`background-position` propre à une plaque.

**The Witcher est publié au plan de métro le 30 septembre 2026**, et c'est
un **réseau**, comme DC Animation : `en-witcher.html` a été repris du réseau
DC Animation publié, avec les écarts qui séparaient les deux pages, et le
français descend par `traduire-witcher.mjs` ; les phrases du réseau sont dans
`traductions-witcher.mjs`. Une correspondance, deux lignes **SAP / CDPR**
(code d'univers TW), un terminus par voie : les livres et les jeux sont deux
canons, pas deux lignes parallèles — l'accroche dit « deux chronologies
indépendantes ». Pas de table `RT`. Badge VO sur les quatorze comics sans
édition française. Pas encore d'image de station : `ARTS` reprend la
bannière `witcher.webp`.

**Resident Evil est publié au plan de métro le 30 septembre 2026**, sur le
modèle d'Assassin's Creed, sur lequel il avait été bâti : `en-residentevil.html`
est repris de la page AC métro publiée, avec les écarts qui séparaient les deux
pages, et le français descend par `traduire-residentevil.mjs` ; les phrases
métro sont dans `traductions-residentevil.mjs`. Code de ligne **RE**, quatre
stations « PHASE N / 4 », un seul parcours. **Une seule date dans la colonne
horaire**, l'année dans le monde : pas de cadre « Souvenirs ». Pas d'échelle
mixte (9/5/9/7), pas de table `RT`. **Images de phase posées dans les données**
(`art`) — raccooncity, afterumbrella, bioterrorism, backtohorror.

**« À venir » est publié au plan de métro le 30 septembre 2026.** La ligne
y est le temps : le train est à aujourd'hui, chaque mois est une station
(plaque « Station N / M », correspondances = codes d'univers avec leur
décompte, éventail d'affiches TMDB w185, masqué sur téléphone), chaque sortie
un arrêt plein à l'encre de son univers — rien ne s'y coche —, avec son
horaire en diodes et son compte à rebours en afficheur. Plan du haut : un mois
par station, l'année à chaque changement. Tableau des départs, billet
« Prochain départ » à cheval (une souche par sortie du même jour), fond du
premier écran = affiche du prochain départ. `e-a-venir.html` est la source,
toujours française ; ses phrases neuves sont dans `TRADUCTIONS` de
`traduire-pages.mjs`. Deux points de tuyauterie :

- **`<span class="fx" hidden>` en bas du premier écran est l'ancre de
  l'agenda** : `e-app.js` pose « Les sorties dans votre agenda » juste après
  `.fx` (sinon après `.dek`), et la place réservée par `publier.mjs` est en
  fin de `.attract .wrap`. Sans l'ancre, l'agenda se glissait entre
  l'accroche et le plan, et poussait tout le premier écran.
- **Les douze univers sont dans l'accroche et dans les filtres**, suivis ou
  non par le radar — décision de Niko du même jour : aucun univers n'est
  officiellement terminé. Un univers sans sortie garde son bouton, en
  pointillés, avec « 0 ». Ça remplace, pour l'accroche de la page, la règle
  de « Ce qui reste à faire » qui n'énumérait que les univers suivis. Les
  `ogTitle` et `desc` de `seo.json` n'ont pas bougé. **`UNIS` de l'agenda
  (`e-app.js`) reste à huit** : Dragon Age, DC Animation, Jurassic World et
  Resident Evil y entrent le jour où le radar leur trouve une sortie.

**« Nouveautés » est publié au plan de métro le 30 septembre 2026**, sur
le modèle d'« À venir ». La ligne **remonte le temps** : le train est à
aujourd'hui, chaque mois du journal est une station, et le fond sans date
(« Et avant ça ») devient la station « Terminus · Aux origines », plaque en
tirets et anneau sur le plan — le dépliant des mois anciens a disparu, tout
est sur la ligne. Une timeline ou un Dossier ouvert est un **nœud de
correspondance** (arrêt plein cerclé de papier, horaire = code de ligne et
« Ouverture », vignette = la bannière de l'univers sur l'accueil, table
`BANNIERE`) ; un média ajouté est un arrêt (horaire = sa date dans le monde
et son code). Billet « Dernier ajout » à cheval, tableau (changements,
ouvertures, arrêts ajoutés, mois). `e-nouveautes.html` est la source,
toujours française ; ses phrases neuves sont dans `TRADUCTIONS` et
`EXPRESSIONS` de `traduire-pages.mjs`. `#log` et `#tag-t` restent : le
premier porte la place réservée par `publier.mjs`, le second fait poser la
ligne du flux RSS par `e-app.js`.

**« Dossiers » est publié au plan de métro le 30 septembre 2026**, sur le
modèle de « Nouveautés ». Un Dossier est une ligne de correspondance : le plan
du haut est la ligne *Dossier Star Wars*, sept stations en noms courts (table
`E` bilingue, en `i18n-off`, noms courts écrits à la main, **comptes
recalculés à la publication** comme ceux de l'accueil), à **échelle mixte** (la Rébellion porte
295 arrêts sur 536), terminus en anneau, train à `cg-train` (`dossier-star-wars`
en proto, `star-wars` en ligne) sinon au décompte. Tableau, billet à cheval
(« Premier départ » / « Prochain départ »), deux tuiles de l'accueil — la
seconde en chantier, voie en tirets — et « Composition de la rame ». La page
garde `.slot[data-u="dossier-sw"]`, donc le bloc « Tout exporter » de
`e-app.js` s'y pose, comme avant. `e-dossiers.html` est la source ; ses
phrases neuves sont dans `TRADUCTIONS` de `traduire-pages.mjs`.

**Le Dossier Star Wars est publié au plan de métro le même jour.** Son
gabarit est celui de `e-starwars.html` (plan, billet, ligne SVG, barre du
bas sans badges), son script de ligne rejoué à **échelle mixte** ; son moteur
reste le sien, mais pose chaque lecture au format d'un arrêt (`.bu`) : case,
horaire « Arrêt 001 » et date, nature en couleur, VO, note — ni vignette ni
fiche, et le titre reste un span, pas un h3. Les 63 repères écran sont des
**correspondances « SW »** posées sur la voie (`.scr`), hors ligne et hors
compte. Une image par station : `highrepublic.webp` (déposée par Niko) puis
les ères de la timeline Star Wars. « Star Wars » ne se coupe jamais dans le
titre (`.nw`). `e-dossier-star-wars.html` est la source.

**Le billet est à cheval sur le filet blanc du premier écran**, comme celui
de l'accueil, depuis le 29 septembre 2026, sur les cinq pages métro (demandé
par Niko). Il est sorti de `.ln-hero` — qui rogne son fond flouté par
`overflow:hidden` — dans un `<div class="wrap ticket-row">` posé juste après,
à `margin-top:-34px` ; le premier écran garde en bas la place de sa moitié
(`section.ln-hero>.wrap`, 66 px, 56 sur téléphone — le sélecteur plus lourd
bat la règle mobile écrite plus bas). Les voies du parcours restent dans le
premier écran. Une page métro à venir le pose au même endroit.

**Le train est partout à la dernière case cochée**, depuis le 29 septembre
2026, sur signalement de Niko : l'intro suivait la dernière case cochée, la
barre du bas et l'accueil le décompte, et des cases éparpillées donnaient
trois trains à trois endroits. C'est la règle de « Reprendre » et de « Vous
en êtes là ». La barre du bas et son remplissage (`#k-fill`) se posent dans
`dessine()` des sept pages métro, après `tally()`, qui écrit encore le
décompte. **L'accueil n'a pas l'ordre des œuvres** : `e-app.js` laisse la
position de chaque page dans `cg-train` (part de la ligne, clé = la route),
et l'accueil retombe sur le décompte tant que la page n'a pas été revue.
Le nombre affiché, lui, reste le décompte.

**Les étiquettes du plan du haut prennent des étages** (`etage()`, même
jour, sur les quatre pages métro) : deux rangs ne suffisaient pas quand
trois stations se suivent de près, et les noms se recouvraient sur
tablette. Chacune va au premier étage libre, son côté d'abord, et le plan
grandit d'autant ; mesuré par `offsetLeft`, les stations arrivant avec une
animation d'échelle.

**Une ligne terminée se voit, depuis le 1er octobre 2026** (demandé par Niko).
Sur les treize pages à timeline, le billet du premier écran passe à l'or, son
« Terminus atteint » devient un tampon rouge et la souche prend une coche ; la
barre du bas passe en jauge dorée animée, et la pastille « Ligne terminée »
remplace le libellé du temps restant (sa coche seule sous 480 px, sinon la barre
passait sur deux lignes). **Tout est dans `e-app.js`**, classe `cg-fini` sur
`<html>`, décidée par `#k-on` contre `#k-tot` du HUD — rien dans les protos. Le
tampon ne tombe qu'au passage, quand la dernière case se coche (`cg-fini-go`).

**Les cartes de l'accueil portent leur départ, leur terminus et un wagon**,
même jour : la première et la dernière station de `E`, avec leur date quand elle
porte un chiffre (« ??? » de Star Trek écarté), et le wagon à la place du train
du plan (`cg-train`), au dessin du train du site — sans roues. DC Animation et
The Witcher disent « Réseau · 3 / 2 lignes indépendantes » à la place (`INDEP`) :
un départ et un terminus y feraient croire qu'on passe d'un univers à l'autre.
Ligne finie : bord doré, « Terminus atteint ». Les
libellés sont dans `BOUTS`, en `i18n-off`.

Marvel ajoute **la voie des autres univers** : une œuvre `dim` roule sur une voie
parallèle qui se détache à 45° avant la première d'une série et rejoint la
ligne après la dernière (`dev-a` / `dev-z` posées au rendu). La ligne
principale n'existe pas le long de la déviation — le trait unique dévie
à 45° et revient, dans la couleur de la ligne : la déviation se suffit à
elle-même.

### Un véhicule par univers, posé le 13 novembre 2026

Le train doré devient le véhicule de l'univers sur le plan du haut (`.lm-train`), la
barre du bas (`.hud-train`) et « Vous en êtes là » (`.rows>.ici::before`), depuis le
bloc « UN VÉHICULE PAR UNIVERS » en tête de `e-app.js` (table `VEHICULES`, par
route). **Ce sont les silhouettes fournies par Niko**, un dessin de mémoire ne
ressemblant pas : `images/vehicules/*.webp`, tournées nez vers la droite, la coque
à l'or (#f0c97c), les détails **comblés à l'encre** (#131215) — Niko ne veut pas voir
à travers —, et **un contour à l'encre de 5 px cuit dans l'image** (≈ 1,5 px à l'écran :
sans lui le véhicule disparaissait sur le terminus blanc ; un `drop-shadow` CSS est
interdit par les aplats), 250 × 146 px au plus. **Tous à la même surface**
(`taille(aire, lmax, hmax)`), pas dans la même boîte : un porte-avions y tombait à
15 px de haut. **Le véhicule est un `<span class="veh">`, jamais un `<i>`** : la règle
`.hud .bar i` des pages (la jauge, `scaleX(0)`) l'écrasait, et la barre du bas n'avait
plus de véhicule, sans un mot. Le script de conversion n'est pas versionné ; il
détecte le fond, comble les trous, met la coque en or, tourne nez à droite. Faucon (Star Wars et Dossier), Batmobile (DC),
Appa, Enterprise, camping-car (TWD), griffon (Dragon Age), Jeep (Jurassic), Ablette
(The Witcher), hélicoptère (Resident Evil), Spinner, un porte-avions vu de trois quarts avant (Monsterverse ; l'Argo de Monarch a été essayée et écartée par Niko le même jour), remonté d'un quart de sa hauteur (`dy`, quatrième argument de `v()`) pour que sa coque, pas sa tour, soit sur la ligne — le décalage se fait dans le repère de l'image, donc il vaut aussi pour la ligne verticale,
héliporteur du S.H.I.E.L.D. (Marvel), aigle (Assassin's Creed) ; DC Animation reprend
la Batmobile, choix de Niko ; God of War a la barque de Kratos et Atreus (6 décembre 2026). Pokémon a le vélo (22 décembre 2026, `velo.webp`, silhouette de Niko sur un faux damier : le vert est relevé par `g − r`). Jamais d'image filigranée ou payante. La carte de
partage et les wagons de l'accueil gardent le train.
