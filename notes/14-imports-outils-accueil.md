### L'import Letterboxd, posé le 13 novembre 2026

Bouton « Importer Letterboxd » du bloc « Toutes vos timelines » de l'accueil
(`e-app.js`, bloc juste après celui-ci). On dépose l'export Letterboxd (.zip, ou
`watched.csv`) ; il est lu dans le navigateur, sans bibliothèque (zip par
`DecompressionStream`), la liste reconnue s'affiche par univers, et rien n'est
coché sans validation. La coche va dans la clé de l'univers (`CLES`, recopie de
`UNIVERS`), le jour du visionnage dans `cg-dates` s'il n'y en avait pas ; les
seconds parcours suivent au chargement par `bootBridge`.

**L'appariement vient de `/films.json`**, écrit par `_proto/films.mjs` à la
publication : chaque entrée de découverte `media:"movie"` avec un identifiant
TMDB, son année et ses titres TMDB (anglais, original, variantes US/GB) plus les
deux de nos données, normalisés. Reconnu = même titre normalisé et année à un an
près. Les réponses TMDB sont gardées dans **`_proto/films-cache.json`**
(versionné) : un film neuf est demandé à la publication suivante, avec la clé
publique des données, et reste hors de l'import si TMDB ne répond pas — le bilan
le dit. `node _proto/films.mjs` remplit le cache seul.

### L'import Trakt, posé le 28 novembre 2026

Demandé par Niko : Letterboxd ne connaît que les films, le gros du site est fait de
séries. Bouton « Importer Trakt » à côté de Letterboxd, **dans la même fenêtre**
(`e-app.js`, même bloc, `SRC` vaut `lb` ou `tk`). On dépose l'export Trakt (.zip ou
ses .json, plusieurs à la fois) ; les fichiers sont **reconnus à leur forme, pas à leur
nom** — `watched-shows` (série + saisons), historique (`episode` + `watched_at`),
`watched-movies` ; notes, watchlist et collection n'ont pas de date de visionnage et
n'entrent pas. TV Time a fermé : pas d'import pour lui.

- **Les films** s'apparient par identifiant TMDB dans `/films.json`, date du premier
  visionnage.
- **Les séries** passent par **`/series.json`** (`_proto/series.mjs`, à la publication) :
  pour chaque bloc de découverte `media:"tv"`, les épisodes TMDB qu'il tient, en
  plages `[saison, de, à]`. Les plages sont celles de `detailler-sortie.mjs` (sous-items,
  `season`, `plages` et `saisons` d'`UNIVERS`, épisodes doubles par `doubles`) ; un bloc
  qui ne nomme rien tient toute la série, ou le dernier épisode quand ses frères nomment
  leurs saisons (l'épilogue de Rebels). **Seuls les épisodes déjà sortis comptent.**
  Cache versionné `_proto/series-cache.json` ; une saison sortie il y a moins de soixante
  jours ou sans date est redemandée. `node _proto/series.mjs` le remplit seul.
- **Un bloc entièrement vu est coché d'office** (date = dernier épisode vu), **un bloc
  entamé est proposé décoché** avec « en cours · 5 / 10 épisodes ».
- Cinq blocs n'ont pas d'épisodes chez TMDB (trois webséries TWD, *Lineage* et
  *Ascendance* d'AC, fiches de film rangées en `tv`) : ils restent hors de l'import.
- Le chemin du menu Trakt (« Settings → Data → Export ») est écrit d'après l'API, **pas
  vérifié sur un compte** : à corriger dans `T.tk.aide` (et ES/PT) s'il diffère.

### Ce qu'entend un lecteur d'écran, posé le 28 novembre 2026

Audit d'accessibilité demandé par Niko, sur la page Star Wars puis vérifié en ordre de
sortie. Ce qui tenait déjà : aucun élément interactif sans nom, aucune image sans `alt`,
lien d'évitement, repères `header`/`nav`/`main`/`footer`, un h1, cases annoncées
« Marquer « … » comme vu » (`role="checkbox"`), contour doré `:focus-visible` global,
`aria-expanded` et `aria-pressed` posés, `prefers-reduced-motion` respecté. Les
contrastes relevés sous 4,5 sont des pastilles sur encre d'ère, à la marge.

Corrigé dans `e-app.js` (bloc « CE QU'ENTEND UN LECTEUR D'ÉCRAN », un
`MutationObserver` sur `#timeline` repasse à chaque redessin) :
- **le bouton d'une carte se nomme par son h3** (`aria-labelledby`) : il était annoncé
  titre, type, titre, durée — l'`alt` de la vignette puis le h3. Le niveau, que seule
  l'icône disait, passe en description (`aria-describedby`, span `.cg-sr`) avec les
  pastilles, la date et la durée ;
- **une station du plan se nomme « titre, N arrêts »** (le `<small>` collait au titre),
  et son focus prend le contour doré au lieu du seul agrandissement.

**Reste, et c'est un chantier de gabarit** : le h3 d'une œuvre est *dans* le bouton
`.bu-head`. Un lecteur d'écran aplatit le contenu d'un bouton, donc les 63 titres ne sont
pas navigables comme titres (touche H). La forme juste est `<h3><button>…</button></h3>`,
à poser dans `row()` des seize sources, avec une passe CSS : à décider avec Niko.

### « Que regarder avant… », une page par grosse sortie, posée le 28 novembre 2026

Demandé par Niko pour *Avengers: Doomsday*, « et on fera ça pour chaque grosse sortie ».
`_proto/avant.mjs` écrit, à la publication, `/what-to-watch-before-avengers-doomsday`,
`/fr/que-regarder-avant-avengers-doomsday`, `/es/que-ver-antes-de-avengers-doomsday` et
`/pt/o-que-assistir-antes-de-vingadores-doomsday`, à l'habillage des fiches (textes des
quatre langues dans le fichier, hors chaînes de traduction), plus un bandeau statique sur
les quatre accueils, avant `<section class="lines" id="uni">`, qui s'efface seul `apres`
jours après la sortie. Les pages entrent au plan du site (`AVANT_PLAN` de `publier.mjs`).

- **Une sortie de plus = une entrée dans `SORTIES`** : dates par langue (TMDB
  `release_dates`, type 3 : FR, Brésil et Amérique latine le 16/12, US et Espagne le 18),
  URL, titre local (PT : *Vingadores*), liste officielle par identifiants.
- **Quatre parcours, l'officiel en tête** (choix de Niko) : la liste de Marvel (15 titres,
  publiée en août 2026) **remise dans l'ordre du guide**, c'est l'angle que Marvel n'a pas ;
  puis **la spéciale Chronologeek** (`chronologeek` de `SORTIES`, 34 titres choisis par Niko (39, puis 34 le même jour pour finir à 5 h par jour)
  le 30 novembre 2026, à la place des seuls films, eux aussi remis dans l'ordre du guide),
  la saga (essentiels depuis la Phase IV) et tous les essentiels, calculés depuis les données.
- **Le film sorti, le compte à rebours part dès la publication** (22 décembre 2026) :
  `.av-cd` est en `display:flex`, donc son `hidden` ne cachait rien, et la page a
  affiché « – jours » du 16 au 22 décembre. La règle `[hidden]` est là, et le HTML
  servi dit déjà « Au cinéma ». `verifier.mjs` n'ouvre pas ces quatre pages : elles
  se contrôlent à part.
- **La vidéo** d'annonce est `node _proto/sortie.mjs avant-doomsday` : elle dit que la page
  propose quatre parcours **sans en dérouler un seul** (aucun titre à l'écran), demandée par
  Niko le 30 novembre 2026 ; ses chiffres viennent de `trajets()` d'`avant.mjs`. X-Men, X2, Deadpool et Logan sont dans la saga et dans tous les essentiels (`plus` de `SORTIES`) ; la case « voie X-Men » a été retirée le 30 novembre 2026, à la demande de Niko. Le
  rythme (1 à 5 h par jour) dit si l'on finit à temps.
- **Le film lui-même n'entre jamais dans ses parcours** : `film_id` de `SORTIES`
  (`mcu-doom`), écarté par `parcours()`. Sans lui, Doomsday entré à la timeline
  le 16 décembre 2026 se serait compté dans « que regarder avant Doomsday ». Le
  même jour, `mcu-tb-pc2` a quitté la timeline et la spéciale Chronologeek
  (33 titres) : `parcours()` refuse d'écrire si un identifiant manque.
- **Le parcours officiel est rendu dans le HTML**, avec un `ItemList` : les autres sont
  dans le JSON `AV` de la page.
- Ce module ne connaît que Marvel (`DONNEES`, `saga`, `voie.special`) : un autre univers
  demandera de généraliser ces trois points.
- **La vidéo** : `node _proto/video.mjs mcu --total 60 --ids <ids> --sel "THE 15 TO WATCH
  BEFORE DOOMSDAY" --nom doomsday`. `--ids` garde ces entrées et les renumérote, et la case
  du milieu de l'accroche dit alors les heures de visionnage, pas le total de la page.

### La FAQ de l'accueil, posée le 29 novembre 2026

Demandée par Niko, qui a donné les trois premières questions (premier visionnage /
revisionnage, « canon », les médias qui manquent) ; les neuf autres et toutes les
réponses sont de moi, validées par Niko à l'écran. `_proto/faq-accueil.mjs` porte les
quatre langues (hors chaînes de traduction), et `publier.mjs` l'écrit dans le HTML des
quatre accueils, juste avant `<section class="duo">` (Dossiers et « Toutes vos
timelines »), avec un `FAQPage`. Des `<details>` natifs, pas de JS. **Une réponse
décrit le site** (import, synchro, réglages, ordre de sortie) : à relire quand l'une de
ces fonctions change.

Le 17 décembre 2026, Niko en a donné une de plus, posée juste après « Il manque
certains médias » : « ce qui est écarté ne me convient pas, comment y remédier ? ».
La réponse renvoie aux deux boutons du bas de « Ce qui est écarté » (« Ajouter une
œuvre », « Suggérer une œuvre ») et au lien Contact du pied de page.

### Intégrer une ligne ailleurs, posé le 28 novembre 2026

Demandé par Niko. Bouton « Intégrer » dans le panneau de la barre du bas des seize
timelines (après « Imprimer », bloc « INTÉGRER LA LIGNE AILLEURS » de `e-app.js`) : il
donne le code à coller sur un blog, un wiki ou un forum, **une iframe et, en dessous,
un lien en clair vers la timeline** — c'est ce lien qui sert le référencement, une
iframe seule ne vaut presque rien. Parcours (si la page a `[data-parcours="release"]`),
niveau, thème et langue se règlent dans la fenêtre, avec un aperçu ; par défaut, le
parcours affiché et la langue de la page. Le lien sous l'iframe parle la langue du
widget (`CREDIT`, quatre langues écrites hors des bascules `FR ?`). Le Dossier n'en a
pas (pas de `.lv`).

- **Les widgets sont `/embed/<langue>/<route>`**, 64 pages écrites par
  `_proto/embed.mjs` à la publication (dossier vidé puis réécrit) : autonomes, sans
  `app.js` ni service worker ni GoatCounter, les arrêts en JSON dans la page, dessinés
  selon `?o=release`, `?n=must|important`, `?theme=clair`. `noindex`, canonique sur la
  timeline. Une œuvre ajoutée paraît dans tous les widgets déjà collés.
- Encres des stations relues dans la page publiée (`--eraN`), branches des réseaux à
  l'encre de leur groupe (`CG.groups`), code de ligne `CODES` de `reglages.mjs`
  (exporté pour l'occasion). Un univers neuf y entre seul s'il est dans `SOURCES` et
  `CODES` ; la publication signale moins de 64 widgets.

### Le récap de l'année, posé le 13 novembre 2026

Une bande « Votre année 2026 » sous le duo Dossiers / « Toutes vos timelines » de
l'accueil (`e-app.js`, bloc « LE RÉCAP DE L'ANNÉE »), qui ne paraît que s'il y a
une coche datée ; « Voir mon récap » ouvre le détail (par univers, mois par mois,
par nature, première et dernière, mois le plus chargé, sélecteur d'année) et
l'image 1080 × 1350 en aplats. Il lit `cg-dates`, croisé avec l'union de toutes
les clés `cg-proto-*` (une date dont la coche est partie ne compte pas), et
**`/recap.json`** (`_proto/recap.mjs`, à la publication) : univers, nature et
minutes de chaque identifiant, seconds parcours compris — un morceau sans `rt`
prend la part de chaque bloc couvert, un bloc partagé comptant à moitié. Les
titres viennent de `/search-<langue>.json`. Les ajouts `p-` n'y sont pas.

### Le vote pour la prochaine ligne, posé le 13 novembre 2026

Bouton « Voter pour la prochaine ligne » à côté de « Suggérer une timeline », sur la
case « Lignes en chantier » de l'accueil (`e-app.js`, bloc « LE VOTE »). Quinze
candidats choisis par Niko, dans `CANDIDATS` :
Stargate, Gears of War, Mass Effect, Donjons & Dragons,
Terminator, Avatar (les films de Cameron), Pokémon, Dragons, Runeterra (League of Legends), Indiana Jones (les deux le 6 décembre 2026), Pixar Theory
(clé `pixar`, le 14 décembre 2026, même libellé dans les quatre langues), Firefly (clé `firefly`) et Terre du Milieu, les livres et les films
(clé `middle-earth`, libellé espagnol et portugais dans `_proto/<langue>/moteur.mjs`), puis
Divinity (clé `divinity`) et The Expanse (clé `the-expanse`), même libellé dans les quatre
langues, le 17 décembre 2026. Borderlands en est
sorti à sa publication, le 16 novembre 2026, Zelda le 24, God of War le 6 décembre et Alien / Predator le 13 : **un univers publié
quitte le vote**.
**La clé d'un
candidat ne bouge plus une fois des votes reçus** : c'est l'événement GoatCounter
`vote-<clé>`. Un vote par candidat et par navigateur (`cg-votes`), plusieurs
candidats permis, pas de retrait. **Résultats publics**, choix de Niko, lus sur
`https://arcanerval.goatcounter.com/counter/vote-<clé>.json` — ce point répond 403
tant que l'option « Allow adding visitor counts on your website » n'est pas cochée
dans les réglages GoatCounter ; la liste reste alors sans chiffres.

### La synchro Google Drive, posée le 14 novembre 2026

Bouton « Google Drive » du bloc « Toutes vos timelines » de l'accueil (`e-app.js`, dans
`demarre()` du bloc d'export, après l'import par fichier). Le visiteur range sa
progression dans **un fichier `chronologeek.json` de son propre Drive** : rien n'est
stocké chez nous. Portée `drive.file` (non sensible : l'appli ne voit que ses
fichiers), jeton par Google Identity Services, script de Google chargé au survol ou
au clic du bouton seulement. **Un bouton, jamais en arrière-plan** : sans geste du
visiteur, la fenêtre de Google serait bloquée. **La fusion est une union**
(`union()`, exposée en `window.CG_DRIVE_UNION` pour la vérifier sans compte) : une
coche faite d'un côté reste — une coche retirée revient donc si l'autre appareil l'a
encore, le moindre défaut —, ajouts réunis par identifiant (l'appareil gagne), dates
les plus récentes, réglages de l'appareil. Puis réécriture du fichier, et
rechargement par `applique()` si Drive apportait du neuf. **`DRIVE_ID`** porte l'identifiant OAuth du projet Google Cloud de Niko (posé le 14 novembre
2026, public par nature ; vide, le bouton se cache). Origines autorisées :
`https://chronologeek.app` et `http://localhost:8951`. **Jamais le code secret
(`GOCSPX-…`)** : un site sans serveur n'en a pas l'usage. **Le navigateur intégré de
l'appli n'ouvre pas les fenêtres de Google** : la synchro se teste dans un vrai
navigateur. Une fenêtre bloquée ou fermée a son propre message, distinct du refus.

### La politique de confidentialité, posée le 14 novembre 2026

`/fr/confidentialite` et `/privacy`, écrites par `_proto/confidentialite.mjs` à la
publication, à l'habillage des fiches d'œuvres (menu, pied, `/works/fiche.css`).
Demandée par Niko, et exigée par Google pour passer l'identifiant OAuth de la synchro
Drive en production. **Le lien est dans le pied de page seulement** (liste « Plus »,
après « Contact », posé par `publier.mjs` étape 7 bis — la publication signale une
page où il n'a pas pu se poser), **jamais au menu du haut**, choix de Niko.

**Le texte dit ce que le site fait vraiment**, d'après l'inventaire des adresses que le
code appelle : stockage local seulement, GoatCounter sans cookie ni IP conservée,
GitHub Pages, TMDB / JustWatch / RAWG / Open Library appelés par le navigateur,
YouTube en lien seulement, Google Drive en `drive.file` avec la mention « utilisation
limitée » des API Google. **Un service ajouté au site (API, script, police) se déclare
dans ce fichier**, sans quoi la page ment sans que rien ne le dise. Le même jour, la
page d'erreur a cessé de demander ses polices à Google Fonts (`POLICES` d'
`erreur404.mjs`) : c'était la seule page du site à le faire.

### Trois canaux de plus, posés le 27 septembre 2026

Tous dans `e-app.js`, bilingues par `documentElement.lang`, et sans une ligne
dans les protos — donc rien à traduire ni à apparier.

**Le lien de transfert**, sur l'accueil, à côté de « Tout exporter ». Même
contenu que le fichier, serré (listes d'identifiants, clés d'une lettre),
passé par `CompressionStream('deflate-raw')` puis en base64 d'URL, posé dans
le fragment : `/#import=z…`. **Le fragment ne part jamais au serveur** — ni
GitHub, ni GoatCounter : c'est ce qui permet de transporter une progression
sans compte. Un QR code l'accompagne toujours ; l'encodeur est écrit dans le
bloc, mode octet, niveaux M puis L, vérifié contre zxing de la version 1 à la
40. Il grandit avec sa version — trois pixels par module, 200 à 520 px — et
passe au-dessus du lien quand il dépasse 240.

**Une coche vaut un bit.** En toutes lettres, huit cents coches faisaient un
lien de six mille signes, au-delà de ce qu'un QR code porte : le code
disparaissait sur l'ordinateur, là où l'on suit le plus d'univers et d'où
l'on scanne avec son téléphone — premier signalement de Niko, le jour même.
Les identifiants de `/search-*.json`, triés par univers, donnent un rang à
chaque œuvre ; 949 coches tiennent en 400 signes, un code en version 17. Ce
que l'index ne connaît pas (`p-`, entrées de second parcours) reste en clair.
Le lien porte une empreinte de la liste : **un lien créé avant une
publication qui ajoute une œuvre est refusé**, avec la raison, plutôt que
relu de travers.

- **Arriver par le lien ne remplace rien sans le demander** : le panneau
  s'ouvre sur « Ce lien apporte N univers… » et attend « Remplacer ici ».
  Le fragment est retiré avant le rechargement, sans quoi la question
  reviendrait.
- **Le champ « Collez un lien » est la vraie réponse pour l'iPhone** : un
  lien ouvert depuis l'application installée s'ouvre dans Safari, dont le
  stockage est distinct. On copie le lien, on le colle dans l'app.
- **Les images des ajouts ne voyagent pas** : elles feraient passer le lien
  de deux mille signes à cinquante mille. La fusion (`fusionne(…, true)`)
  garde alors l'image déjà présente plutôt que de l'effacer.

**L'agenda du radar.** `radar.py` écrit chaque nuit dix-huit fichiers
iCalendar dans `/agenda/` — `fr.ics`, `en.ics` et un par univers suivi —, et
`radar.yml` les commite avec `radar.json`. `py radar.py --ics` les refait
depuis le `radar.json` en place, sans réseau. La page « À venir » donne trois
façons de s'abonner : `webcal://` (Apple, Outlook), `cid=` chez Google, et
l'adresse à copier. **Un lien `https://` vers le `.ics` serait un import, pas
un abonnement** : les sorties suivantes n'arriveraient jamais.

Seules les dates au jour entrent ; la langue choisit la date (sortie
française ou américaine) comme sur la page ; l'UID ne porte pas la date, donc
une sortie repoussée déplace son événement au lieu d'en créer un second ; et
`DTSTAMP` est une constante, sans quoi les dix-huit fichiers changeraient
chaque nuit et le radar commiterait pour rien.

**La carte de progression**, bouton « Partager » du panneau de la barre du
bas, sur les douze timelines et le Dossier. Un canvas de 1200 × 630 : la
bannière de `.attract` sous un voile, le nom du h1, le décompte et le temps
restant **lus dans le HUD**, le mot « terminés » / « terminées » repris de
son libellé, et la dernière entrée cochée. Rien n'est recalculé. Le nombre de
badges n'y est pas : les pages ne le calculent qu'à l'ouverture de leur
boîte. Feuille de partage native sur téléphone, téléchargement ailleurs.

**L'affiche de la ligne**, posée le 14 novembre 2026 : bouton « Affiche » à côté de
« Partager » dans le panneau de la barre du bas (treize timelines et Dossier), bloc
juste après la carte de partage dans `e-app.js`, qui lui prête `window.CG_CARTE` (nom,
fond, chargement, code de ligne). Toute la ligne en JPEG 2 400 px de large : en-tête
au décor du premier écran, puis chaque station (`.era-sec`, encre `--era`), chaque
colonne de réseau (`.col`, `--br`) et chaque arrêt coché ou non, relus dans la page,
donc dans le parcours affiché. Une à six colonnes pour approcher le format A ; au-delà
l'affiche s'allonge (Dossier : 2 400 × 5 452). Un titre répété reçoit son premier
sous-titre, et le nom de la franchise en tête de titre tombe (`PREFIXE`). Le parcours affiché est écrit en haut à droite, dans un cartouche : c'est le texte du bouton enfoncé de la bascule (`.par` ou `.ln-go`, `aria-pressed="true"`) — « Je découvre », « Ordre de sortie », ou la ligne choisie chez DC et DC Animation —, demandé par Niko ; rien sur une page à un seul parcours. Le plan
général du réseau (n° 7) a été essayé en maquette le même jour et écarté par Niko :
il redisait les cartes de l'accueil. Ne pas le reproposer.

**La version imprimable**, posée le 14 novembre 2026 : une feuille `@media print` dans
`e-app.js` (bloc « LA VERSION IMPRIMABLE », chaîne exposée en `window.CG_IMPRIME`
pour la vérifier à l'écran), donc Ctrl+P comme le bouton « Imprimer » du panneau
donnent une checklist noir sur blanc : en-tête (univers, parcours, décompte,
adresse, `.cg-imp` posé au `beforeprint`), stations en titre, une ligne par arrêt
— case, arrêt, date, type, titre, sous-titres — sur deux colonnes. Tout en
`!important`, et **la règle de masquage en dernier** : `.wrap` plus haut
réaffichait le billet. **La carte passe en flex** : un `<button>` ne se met jamais
vraiment `inline` dans Chrome, et l'heure, le type et le titre partaient sur trois
lignes. `.rv` est forcé visible, et `.col[hidden]` aussi : toutes les lignes d'un
réseau s'impriment.
