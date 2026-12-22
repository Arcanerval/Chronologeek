### Le menu : trois univers en clair, trois sous un déroulant

> Depuis le 22 décembre 2026, le dessin décrit ici est recouvert par « Cinéma » : lire `22-cinema.md`. Ce qui suit reste vrai pour les sources et le fonctionnement.

Six univers alignés débordaient la barre. Depuis le **18 août 2026**, Star Wars,
Marvel et DC restent en clair ; Avatar Legends, Star Trek, The Walking Dead,
Dragon Age depuis le 20 août, Assassin's Creed depuis le 25, DC Animation
depuis le 4 septembre et Jurassic World depuis le 11 passent sous
« Plus d'univers » / « More universes ». C'est un `<details class="nav-more">`
natif : **pas une ligne de JS pour l'ouvrir**, et le clavier le pilote seul.
`.nav-more:has(a[aria-current])>summary` le passe à l'or quand la page courante
est dedans — sans ça, cinq pages sur vingt-huit n'auraient rien d'allumé au menu.

Le tiroir mobile a suivi : les neuf univers en **grille à deux colonnes** avec
leur pastille de couleur (`.u-sw` … `.u-dca`, les neuf encres de la charte), puis
les quatre pages du site. La règle générique `.drawer a` est devenue `.dw-site a`
— laissée telle quelle, elle repassait les tuiles d'univers en blocs de 21 px et
la grille tombait. Même chose pour le `@media(max-width:720px)`.

Le burger porte deux dessins dans un seul SVG, `<g class="m">` et `<g class="x">`,
commutés par `aria-expanded` — que le script de chaque page pose déjà.

**Ce qui referme ces deux menus vit dans `e-app.js`**, pas dans les pages : clic
à côté, clic sur un lien du tiroir, touche Échap. Le HTML ne le fait pour aucun
des deux, et un menu resté ouvert par-dessus la page qu'on vient d'ouvrir passe
pour une page cassée. Une seule copie pour vingt-huit pages, comme le formulaire
de contact ci-dessous.

Un dixième univers se pose donc dans le déroulant et dans la grille du tiroir,
pas dans la rangée du haut — et dans les douze protos source, jamais dans les
`en-*` produits.

### Le h1 porte la requête, et chaque œuvre est un h3

Posés le 5 septembre 2026, à la suite des titres. Le `<title>` dit ce que fait la
page ; le h1 est le signal qui vient juste après, celui qui confirme que le titre
ne mentait pas. Il ne disait que le nom nu de la franchise — « DC » tout court, qui
ne désigne même pas DC Comics — et la pastille `.tag`, qui porte le bon mot, vivait
**au-dessus** de lui, hors du h1. Elle y est entrée :

```html
<h1 class="disp off"><span class="tag">Chronologie canon complète</span>
  <span class="nm">Star Wars</span></h1>
```

Les neuf libellés ont suivi — « Timeline Chronologique » servait trois univers sur
neuf sans rien dire d'aucun. Le champ `subtitle` du descripteur d'univers reprend
ce texte et doit suivre aussi : il n'est affiché nulle part, mais c'est la même
raison que `legal3`.

**Réécrits par Niko le 9 septembre 2026, et ils se répètent d'une page à
l'autre — c'est voulu.** Neuf univers pour quatre formules : « Chronologie
canon complète » chez Star Wars, Avatar Legends, Dragon Age et Assassin's
Creed ; « Ordre de visionnage chronologique » chez Marvel, Star Trek et The
Walking Dead ; « Guide du multivers » chez DC ; et « Chronologies DCAU, DCAMU
et Arkhamverse » chez DC Animation, la seule qui ne partage pas la sienne,
parce que ce sont ses trois continuités qu'on tape pour la trouver. Deux
pages disaient « ordre de jeu » là où le guide couvre aussi des romans, et
Star Trek « In-Universe », qui ne se tape pas.

**Les neuf s'écrivent dans les sources, jamais dans un fichier produit** :
les quatre protos français et les cinq protos anglais des chaînes inversées,
plus le `subtitle` du fichier de données correspondant. Et c'est le piège du
renommage : Star Wars et Marvel reprennent leur `subtitle` de la prod
anglaise, donc corriger le français seul les laisse sur l'ancienne valeur
sans une ligne au rapport. Ce sont les deux entrées de `PERIMES` dans
`traduire.mjs` — leur clé est celle de la prod, qui ne bouge pas, seule la
valeur suit.

Cinq choses à savoir :

- **Le rendu ne bouge pas d'un pixel, et quatre règles y pourvoient.**
  `max-width:12ch` (devenue `6.08em` le 27 septembre 2026, voir le pré-rendu)
  passe du h1 au `.nm` seul — laissée sur le h1, elle cassait la
  pastille dans la colonne étroite du titre ; `.tag` reprend `display:block` avec
  `width:max-content`, sinon elle s'étire ou se met sur la ligne du nom ;
  `text-shadow:none`, **l'ombre décalée de `.off` s'héritant** ; et
  `margin-inline:auto` sur le span qui reçoit la `max-width`. Le reste vient de
  `.tag`, qui déclarait déjà sa taille et son gras.
- **Une `max-width` déplacée emporte le centrage avec elle**, et c'est le
  quatrième point ci-dessus. Le h1 est centré par le `margin-left:auto;
  margin-right:auto` de son média-query ; le span qui porte désormais la
  `max-width` ne l'était pas, et se calait donc à gauche dès que 12ch tombe sous
  la largeur disponible — **c'est-à-dire sur téléphone seulement**. Les onze
  pages à `.attract h1` avaient leur titre 22 px trop à gauche à 375 px, la
  pastille restant centrée juste au-dessus. Corrigé le 6 septembre 2026 ; rien
  ne bouge au-dessus de 560 px, où le span fait déjà la largeur du h1.
  `text-align:center` ne suffit jamais ici : il centre le texte **dans** la
  boîte, pas la boîte dans son parent.
- **`titrePage()` de `e-app.js` doit sauter la pastille.** Elle compose le sujet du
  courrier de contact depuis le h1 et ne sautait que le `.sub` du Dossier : le
  formulaire s'annonçait « Ordre de visionnage canon — Star Wars ». Le test est
  passé à `/\b(sub|tag)\b/`. **Tout élément ajouté au h1 repose la question.**
- **Le titre d'une entrée est un `<h3 class="bu-title">`**, et non plus un `<span>`.
  Chaque œuvre est un `<article class="bu">` — la bonne balise — mais un article
  dont le nom n'est pas un titre est un article anonyme : les pages comptaient onze
  titres pour soixante-deux œuvres. C'est ce qui manquait à la longue traîne, où un
  guide peut gagner : « où placer Andor » vise une entrée, pas la page. **Pas une
  ligne de CSS** — `*{margin:0;padding:0}` et `.bu-title` couvrent déjà tout ce
  qu'un h3 apporte par défaut. Vérifié en injectant un span témoin à côté du h3 et
  en comparant neuf propriétés calculées : zéro différence.
- **Le Dossier n'a pas de h3**, et c'est délibéré : ses 535 lignes sont une liste
  de lecture, pas 535 sections, et son titre porte le badge VO dans le même span.
  C'est la raison qui lui vaut déjà de ne pas avoir d'`ItemList`.
- **Le contrôle se fait au DOM, jamais à l'œil sur une capture.** Le panneau
  navigateur ne peint pas la page quand il est masqué et rend des images noires ;
  `getComputedStyle` et `getBoundingClientRect`, eux, répondent juste. La
  hiérarchie attendue est un h1, un h2 par ère, un h3 par œuvre — Star Wars 1/6/63,
  DC 1/4/149, Assassin's Creed 1/7/112, le compte des h3 dépassant d'une ou deux
  unités celui des entrées (« Mes Badges » et le pied de page en portent déjà).

Un dixième univers reprend les deux d'emblée. La pastille s'écrit dans les protos
source — les cinq français et les quatre anglais des chaînes inversées — et sa
traduction dans la table du script concerné, jamais dans un `en-*` produit.

**L'accueil et la liste des Dossiers ont suivi**, avec une règle de plus chacun :
leur `.attract h1 span{color:var(--hot)}` colore *tout* span du h1, donc la
pastille en serait ressortie en or sur son fond papier et « Choisis ton » aurait
viré à l'or avec elle. `.attract h1 .nm{color:var(--paper)}` et
`.attract h1 .tag{…;color:var(--ink)}` rendent les deux couleurs, et
`max-width:12ch` passe du h1 à `>span:not(.tag)` — les deux classes battent
`.attract h1 span`, qui n'a qu'une classe pour deux éléments.

**« À venir » et « Nouveautés » n'ont pas de pastille de qualification, et on ne
leur en pose pas.** Ce qu'elles portent sous ce nom — « ▸ Mis à jour chaque
jour », le `#tag-t` que le JS remplit — est un indicateur de fraîcheur posé
**après** le h1 : l'y faire entrer donnerait « Mis à jour chaque jour / À venir »,
qui ne dit toujours pas la requête. Leur h1 est le nom de la page dans la
navigation, le pied de page et le fil d'Ariane ; le changer se paierait partout
pour un gain que le `<title>` et le `.dek` rendent déjà — « Prochaines sorties »
et l'énumération des univers y sont.

### Le pied de page et son formulaire de contact

Le pied faisait **722 px de haut sur un téléphone**, presque un écran entier : une
seule colonne empilait l'accroche, six liens de timelines, quatre liens « Plus »
et la mention légale. Sous 720 px, les deux listes passent maintenant côte à côte,
le bloc de tête garde la largeur entière, et le reste se resserre — **455 px**,
rien de retiré. La règle qui tenait ça en une ligne
(`.foot{grid-template-columns:1fr}`) est devenue un bloc de treize, dans chacun
des dix protos source.

**Une police plus petite rétrécit la cible tactile.** À 12,5 px les liens
tombaient à 19 px de haut, là où un doigt vise 24. Ils reçoivent un rembourrage
vertical, et un `display:inline-block` sans lequel il n'agrandirait rien — un
lien est `inline` par défaut. Le sélecteur est `.foot li a` et non `.foot a` :
TMDB et Open Library sont au milieu d'une phrase, et l'`inline-block` y gonflait
les lignes de la mention légale.

**« Soutenir le site » est revenu le 6 septembre 2026**, avec le Ko-fi de Niko
(`ko-fi.com/chronologeek`) — il avait quitté le pied de page le 14 août parce
que rien ne recevait derrière, et c'était la seule condition posée.

C'est **le bouton officiel de Ko-fi**, celui que leur aide donne à copier —
mais **servi depuis `images/kofi-button.svg`**, pas depuis leurs serveurs. Le
fichier est le leur à l'octet près ; ce qui change est qu'il ne coûte pas une
requête vers un tiers sur chacune des vingt-huit pages, et que l'adresse IP du
visiteur ne part nulle part. C'est déjà pourquoi les deux polices du site sont
auto-hébergées.

Il est posé sous l'accroche du pied de page, et il vit dans `e-app.js` comme le
formulaire de contact et les deux « Suggérer » : un texte écrit dans le HTML
devrait être traduit dans `traduire-pages.mjs`, et il y en aurait vingt-huit
copies à tenir.

Cinq choses à savoir :

- **Le pied de page, et lui seul.** Le panneau de la barre du bas l'a porté une
  heure : on l'ouvre pour sa progression, ses badges et son export, pas pour
  payer.
- **Le libellé du bouton est en anglais dans les deux langues.** Ko-fi n'en
  fournit pas d'autre, et c'est le prix du visuel officiel. Le `alt`, lui, suit
  la page.
- **Pas de `loading="lazy"`.** L'image fait 16 Ko et vit en bas de page, donc
  exactement là où le report se voit : elle arrivait après le défilement, et le
  pied montrait un trou à sa place. La règle du site vaut pour les vignettes de
  timeline, pas pour une image qu'on ne voit qu'une fois arrivé au bas.
- **`.foot a.kofi`, jamais `.kofi`.** Le pied pose sa propre taille et sa propre
  encre sur ses liens, et une seule classe perd contre lui : la première
  version, un bouton dessiné à la main, sortait en 12,5 px et en gris pâle.
  Même famille de piège que le `display:block` des images qui bat l'attribut
  `hidden`.
- **`rel="noopener"` seul, pas `noreferrer`.** Ko-fi n'a rien à savoir de plus,
  mais le référent lui dit d'où viennent ses visiteurs, et c'est une
  information que Niko a intérêt à lui laisser.

C'est la seule image du site à porter `width` et `height` en attributs : les
vignettes de timeline ont leur taille en CSS, celle-ci n'a pas de règle qui la
dimensionne avant son chargement.


**Le bouton flottant a été essayé le même jour, et retiré.** C'est l'autre
widget de Ko-fi, `overlay-widget.js`, et celui-là est intégrable : il ne rend
pas par `document.write`, il pose un bouton en bas à gauche et ouvre son
panneau dans une iframe. Il a même reçu son calage sur `--hud-h` et
`--cg-bar-h`, sans quoi il recouvrait la barre de progression et, sur
téléphone, la barre d'installation.

Niko n'en veut pas : **rien de flottant**. Deux choses valent d'être gardées
de l'essai :

- **Il coûte 10 requêtes vers trois domaines tiers pour 5 Ko**, mesuré au
  navigateur : le script, deux feuilles de style, le logo Ko-fi — et **DM Sans
  chez Google Fonts**. Le site auto-héberge ses deux polices ; ce bouton en
  faisait venir une troisième de chez Google, avec l'adresse IP du visiteur.
  Ç'aurait été le seul appel de ce genre sur le site.
- **Quatre éléments se partagent le coin bas de l'écran** — barre de
  progression, barre d'installation ou rappel de sauvegarde, bouton
  « remonter en haut », et tout ce qu'on y ajouterait. Ils se rangent tous sur
  les deux mêmes variables. Un cinquième s'y rangerait pareil.



« Contact » ouvre un formulaire, et il vit dans `e-app.js` — le seul fichier que
les vingt-huit pages partagent. L'écrire dans les protos aurait voulu dire vingt-huit copies
du même dialogue et de son CSS. Quatre choses à savoir :

- **L'envoi passe par `mailto:`**, faute de serveur : GitHub Pages ne reçoit pas de
  POST. Le formulaire remplit sujet et corps, la messagerie du visiteur envoie.
  C'est dit sous le bouton — un formulaire qui a l'air de partir tout seul et qui
  ouvre une fenêtre de messagerie passe pour cassé. Et le dialogue **reste ouvert**
  après l'envoi : sans messagerie installée il ne se passe rien du tout, et
  l'adresse écrite en dessous est alors le seul recours.
- **L'adresse n'est nulle part dans le HTML** : elle est recomposée en JS. Les
  moissonneuses ramassent les pages, pas les concaténations.
- **`margin:auto` est rappelé sur le `<dialog>`.** C'est lui qui centre un dialogue
  modal, et les vingt-huit pages posent `*{margin:0}` : sans le rappel, la boîte se colle
  en haut à gauche de l'écran. Rien dans la console, la page marche — elle est juste
  de travers.
- **Le lien porte `data-contact` et `href="#contact"`.** L'attribut est ce que le
  script cherche ; l'ancre évite un `href="#"` de plus. `cabler-nav.mjs` ne voit
  donc plus qu'un seul `#` légitime, celui de la page courante.

Au-delà de 1 500 signes les messageries tronquent le corps sans prévenir : le champ
est borné, et un compteur apparaît à partir de 1 200.
