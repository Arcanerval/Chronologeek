## Les aplats, posés le 12 novembre 2026

> Depuis le 22 décembre 2026, le dessin décrit ici est recouvert par « Cinéma » : lire `22-cinema.md`. Ce qui suit reste vrai pour les sources et le fonctionnement.

Niko trouvait le site trop « codé par une IA ». Testé sur une maquette de la
page Star Wars : le plan imprimé calé à gauche, les badges en tampons, en
plaques émaillées ou en billets, et un haut de page « affiche » ont été
**refusés** ; la hiérarchie de la liste par niveau, d'abord laissée de côté, est posée
le 13 novembre 2026 (voir plus bas). Sa décision : « on va juste tout passer en plat ». Ne pas
reproposer les pistes refusées.

**Ce que « plat » veut dire, sur tout le site** : aucune lueur (ni
`text-shadow`, ni ombre floue `0 0 Npx`, ni `drop-shadow`), aucun flou (ni
`backdrop-filter`, ni image floutée sous le premier écran), ni trame de
diodes (`--led` n'existe plus), ni dégradé décoratif, ni onde « ping » ou
impulsion animée sur les voies ; des coins à 3 px au plus. Une seule ombre
reste permise : décalée et dure (`3px 3px 0`), au survol d'une carte et sur
les billets. Les dégradés à paliers francs qui **dessinent** quelque chose
restent — l'horloge de `.dur`, les fenêtres du train, le filet des encres,
les encoches des billets (`mask`), les rayures « en chantier », le dégradé
SVG de la voie DC. Les ronds restent ronds (`50%`, et les pastilles dont le
rayon vaut la demi-hauteur). **Le flou de l'anti-spoil** (`reglages.mjs`)
n'est pas une lueur : il cache, il reste.

Où ça vit :

- **Dans chaque source, sans exception** : les règles ont été retirées en
  place (lueurs, flous, diodes, rayons), puis un bloc **« les aplats »**
  est posé à la fin du `<style>` de tête des dix-neuf sources — mêmes
  lignes partout : `--ink:#131215`, `--plaque:#1c1b20`,
  `--plaque2:#26252b`, `--rest:#3b3a41`, le voile uni du premier écran
  (`.ln-bg` net sous `rgba(19,18,21,.8)`), le tableau des départs en aplat,
  la plaque de station (aplat `--era` à gauche, image nette à droite
  derrière un filet papier, en bandeau au-dessus sur téléphone — par
  `:has(>.stn-img)`, À venir et Nouveautés n'ayant pas d'image), la carte
  d'œuvre (`--plaque`, horaire `--plaque2`, bordure transparente — elle
  garde sa place pour l'éclair de saut d'ancre). **Une page neuve recopie
  ce bloc.**
- **`e-app.js`** : ses chaînes CSS ont suivi (billet doré de la ligne
  terminée en aplat sans reflet, jauge dorée fixe, encart « prochaine
  sortie » en aplat, trait des réglages uni, carte de partage sans halo).
- **`arrivee.mjs`** (écran d'arrivée sans halo), **`oeuvres.mjs`** (premier
  écran des fiches net), **`erreur404.mjs`** (coins).

Un nouveau composant se pose donc sans `box-shadow:0 0`, sans `blur`, sans
`border-radius` au-delà de 3 px : rien ne le contrôle à la publication, et
une lueur ajoutée ne casse rien — elle se voit seulement.

**L'accueil a suivi le même jour** (« piste A », choisie par Niko sur trois
maquettes). Le premier écran **garde ses images qui défilent** — demandé
par Niko ; la pastille blanche du titre devient un texte doré, et l'étiquette
« Nexus » passe en coins de 3 px. Les cartes : image en couleurs franches,
filet de 5 px à l'encre de la ligne dessous, **code et nom sortis de
l'image** dans un `<span class="tl-hd">` posé juste après `.tl-img`, sur
l'aplat `--plaque`. Grille à 4 colonnes, 3 sous 1080 px, 1 sous 720 px ; la
case « en chantier » prend deux colonnes et ferme la dernière rangée.
Écartées le même jour : **l'index des lignes en rangées serrées** et **trois
têtes de ligne en grand au-dessus de l'index**, ainsi que le premier écran
sans images. Ne pas les reproposer.

**La hiérarchie de la liste, posée le 13 novembre 2026**, demandée par Niko : la
taille de la carte suit le niveau. Essentiel : vignette 210 px, titre 29 px,
horaire sur plaque blanche ; important : 176 px, titre 24 ; optionnel : ligne
serrée, fond effacé, vignette 132 px, titre 20 (Niko voulait qu'il garde son
image). **L'écart a été resserré deux fois le 22 novembre 2026**, à sa demande
(c'était 236 / 150 / 96 et 33 / 22 / 17). Un changement ici touche aussi les
pages espagnoles et portugaises : relancer `moteur-es.mjs` et `moteur-pt.mjs`
avant de publier. Tout est dans un bloc
synchrone en tête de `e-app.js`, lu par `:has()` sur le `.lv` que les treize pages
posent déjà dans `.bu-tags` — rien dans les gabarits. `cg-niv` n'est posé que si la
timeline porte un `.lv` : le Dossier reste tel quel. Les cartes
compactes des réglages l'emportent (leurs règles sont en `!important`).

## Les images

**Les pages servent une version légère, depuis le 22 décembre 2026.** Une timeline
envoyait 1 à 1,7 Mo d'images à un téléphone ; en 4G lente, le décor de Marvel
arrivait au bout de 9 s. `images-legeres.py` (Pillow) fabrique, pour chaque image
que le site nomme : `images/p` (400 px, vignettes), `images/m` (1 000 px, plaques
d'ère et cases d'accueil), `images/h` (le carré central, bannière du haut sur
téléphone, 960 px au plus). `images-legeres.mjs` pose les adresses à la publication.

- **Rien à faire à la main** : l'original se dépose dans `images/` comme avant, les
  sources le nomment, `publier.mjs` fabrique ce qui manque ou a changé. Les trois
  dossiers et `_proto/images-legeres.json` se commitent avec l'original.
- **Une plaque d'ère est une `<img loading="lazy">` dans la page publiée** : en fond
  CSS, toutes partaient au chargement, jusqu'à 50 000 px sous l'écran.
- **Un gabarit réécrit dans une source** (`'<img src="'+e.img+'"`, la plaque) ne
  correspond plus à `GABARITS` : la page garde alors l'original, sans erreur.
- La carte à partager lit le décor du haut : elle reprend l'original, pas le carré.

**Une vignette d'entrée porte le titre de son œuvre en `alt`**, depuis le
5 septembre 2026 — `alt="'+esc(e.title)+'"` dans le gabarit de `row()`, la même
fonction que le h3 juste à côté, et elle échappe bien `&`, `<`, `>` et `"`. Le
gabarit posait un `alt=""` explicite : soixante-quatre images sur soixante-cinq
n'avaient donc aucun nom sur la page Star Wars, ni pour Google Images ni pour un
lecteur d'écran, qui annonçait soixante-deux fois « image ».

**Deux images gardent leur `alt=""`, et c'est juste** : les deux WebP du bouton
« remonter en haut » sont décoratives et vivent dans un bouton qui porte déjà son
`aria-label`. Une image neuve suit l'une ou l'autre règle selon qu'elle nomme
quelque chose ou qu'elle décore.

**Les vignettes du journal ont suivi le 9 septembre 2026**, et elles montrent
que la règle se tranche image par image, pas gabarit par gabarit. `.vig img`
sortait avec un `alt=""` sur les dix cartes ; il porte maintenant le titre —
mais **seulement quand la vignette est celle de l'œuvre** (`e.img`). Les trois
cartes sans visuel propre retombent sur `DOSS[e.uni]`, la bannière du Dossier
de l'univers : celle-là ne montre pas l'œuvre, elle dit d'où l'entrée vient.
Lui prêter le titre serait faux, et le titre est de toute façon la ligne d'à
côté — `alt=""` y est la bonne réponse. Sept vignettes nommées, trois muettes.

**Les 147 vignettes DC sont locales depuis le 28 septembre 2026**, déposées par
Niko : `img` de `_proto/data-dc.js` pointe `/images/<œuvre>.webp`, apparié par
identifiant TMDB, plus aucune URL TMDB. Quatre WebP arrivés trop grands ont été
réduits à 760 px, leurs originaux gardés dans `images/originaux/`, non versionné.
Le même jour, les Terres : le DCEU passe à `TERRE-TUD13` (`EARTH-TUD13` dans
`TRADUCTIONS`), l'Arrowverse d'avant l'événement à `TERRE-1` ; après
l'événement il reste sur la `TERRE-PRIME`. L'accroche (« la Terre-Prime et la
Terre-1 ») et la FAQ de Man of Steel sont des textes de Niko et n'ont pas bougé.

**Il n'y a pas de `width`/`height` sur les vignettes, et il n'en faut pas** :
`.bu-fig` fixe 128×72 en CSS avec `object-fit:cover`, donc la place est réservée
avant le chargement et rien ne se décale. Ne pas les ajouter en croyant régler un
CLS qui n'existe pas.

**Tout est en WebP, à quatre fois la taille où l'image s'affiche.** Le 14 août 2026,
`images/` pesait 25 Mo pour 207 fichiers, dont **20,8 Mo de vignettes d'entrée** :
`.bu-fig` les rend dans une case de **190 px de large**, et `thelegendofkorra.png`
arrivait en 3840×2160. Les données, elles, tiennent en 17 Ko compressés — le poids
du site n'a jamais été là.

Les largeurs, toutes plafonnées à la taille native (on n'agrandit jamais) :

| ce que c'est | affiché à | fichier |
|---|---|---|
| vignette d'entrée (`img` des `data-*.js`) | 190 px | **760 px** |
| bannière, carte d'accueil, image de partage | 1 240 px | **1 920 px** |
| bouton « remonter en haut » | 96 à 217 px | 400 à 900 px |
| `icon-192`, `icon-512`, `icon-maskable-512` | — | **restent en PNG** |

Les trois icônes sont celles du manifeste PWA : il les déclare en `image/png`, et
elles ne se convertissent pas.

**Neuf univers sur dix ont deux WebP dans `images/` pour leur bouton
« remonter en haut »** — DC Animation reprend le bat-signal de DC — les deux
logos de Jurassic Park et Jurassic World (`jurassic1.webp` au repos,
`jurassic2.webp` au survol, 384×286 sur une même toile ; le premier arrivait
en SVG et a été rendu au navigateur, faute de convertisseur sur la machine), Grogu, Miss Minutes, Appa, le bat-signal, le delta de Starfleet, le
soleil de la Chantrie (`da1.webp` / `da2.webp`, 384×384), l'insigne des Assassins
(`actop1.webp` / `actop2.webp`, 384×384 — grisé au repos, doré et brisé au
survol), et Rick Grimes
depuis le 17 août 2026 : assis le revolver contre l'épaule
(`twd1.webp`), en joue au survol (`twd2.webp`). Un chapeau de shérif dessiné en
SVG en ligne a tenu la place une journée — plus léger, sans source à trouver,
sans personnage — mais deux photos disent la série mieux qu'une silhouette. Le
sélecteur du CSS est redevenu `#totop img` seul, comme sur les cinq autres pages.

**Ces deux-là partagent une seule toile, 360×480.** C'est la règle du calage dans
l'image, celle que les deux fichiers de Star Trek avaient enfreinte : la source du
survol faisait exactement la moitié de l'autre, l'autre a été réduite de moitié,
et rien n'a été agrandi. Une image portrait rendue dans le carré de 96 px par
`object-fit:contain` occupe 72×96 : 360×480 est bien la règle du ×4.

**Un cutout PNG se réduit en alpha prémultiplié, jamais autrement.** Les pixels
transparents de `twd1` portaient du blanc en RGB ; un rééchantillonnage naïf mêle
ce blanc aux bords et cerne le personnage d'un halo clair, très visible sur le
fond sombre de la page. Multiplier RGB par alpha avant le redimensionnement, puis
diviser après, l'enlève entièrement.

Trois choses apprises en le faisant :

- **Un WebP déjà à la bonne taille ne se retouche pas.** Le ré-encoder dégrade
  l'image pour rien, et le premier passage a fait *grossir* `autresunivers.webp` de
  322 à 392 Ko. Le script ne touche un WebP que s'il doit le réduire.
- **Le renommage traverse toute la chaîne.** 59 fichiers ont changé d'extension,
  soit 318 références dans les protos source, `seo.json` et la spec d'Avatar —
  `img` étant un champ technique, `traduire.mjs` le recopie tel quel et l'anglais
  suit. Une référence oubliée ne lève rien : l'image manque, c'est tout.
- **Le contrôle se fait au navigateur, pas au disque.** La moitié des visuels sont
  posés par le JS au chargement et n'apparaissent nulle part dans le HTML :
  `document.images` avec `naturalWidth === 0` est ce qui dit qu'une image est morte.

Le script de conversion n'est pas versionné — il ne resservira pas tel quel. Ce qui
compte est la règle : **une image neuve se pose déjà à sa taille d'affichage ×4, en
WebP.** Une capture de 4 000 px déposée dans `images/` annule le travail sans que
rien ne le signale.

## Badges, coche, véhicule, filtres en bas (18 décembre 2026)

Proto du 17 décembre, validé par Niko le 18. Un seul bloc en tête de `_proto/e-app.js`
(après « La taille des cartes selon le niveau ») tient les quatre gestes, pour les
dix-neuf timelines et les quatre langues :

- **Badges de type** en plaque papier et bloc de couleur franche (voir
  `02-charte-couleurs.md`).
- **Le véhicule glisse sur la ligne** jusqu'à la case cochée, et la coche se valide à
  son arrivée (`--cg-delai` sur la ligne). Durée `420 + 85·√(distance/100)` ms, plafonnée
  à 1 400 : le média suivant en ~0,55 s, quarante arrêts en ~1,15 s. La voie
  (`.ln-svg .f`), le train et la jauge du bas prennent la même durée. Il ne part que si
  la case cochée est après lui. « Vous en êtes là » est repris à la mutation même
  (`pose()` le déplace dans un setTimeout) : avant la peinture, sans éclair.
- **La coche en trois temps** : rond rempli depuis le centre, embranchement, puis le
  média validé de gauche à droite (une copie en couleur de la vignette se retire derrière
  un filet `--uni`), et le TERMINÉ glisse en place. Rien ne joue au chargement
  (`cg-vpret`), sous « Sans animations » ni en mouvement réduit.
- **Sous 720 px, les filtres passent dans la barre du bas** : bouton « Filtres », panneau
  ouvert depuis le bas, jauge pleine largeur en tête de barre (331 px à 375 au lieu de
  40 à 152). Le bouton commence sous la jauge et le train : son filet ne coupe pas la
  ligne. Sous 360 px, il ne garde que l'icône.

Pas de chiffres tabulaires : Big Shoulders n'en a pas (« 1111 » fait 44 px, « 0000 »
81, `tabular-nums` ou pas). Ne pas le reproposer.
