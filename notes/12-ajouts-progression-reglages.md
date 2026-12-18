### Suggérer, et ajouter — les deux réponses au « il manque quelque chose »

Posées le 1er septembre 2026, après les premiers courriers de remerciement
venus de Reddit. La demande revenait sous deux formes qui n'appellent pas la
même réponse, et le site fait les deux.

**Suggérer** est une lettre : l'arbitrage reste éditorial. Deux boutons, tous
deux dans `e-app.js`, qui ouvrent le formulaire de contact déjà en place avec
le motif choisi et un gabarit de trois lignes — une suggestion sans titre ni
raison ne se traite pas.

- « Suggérer une œuvre » est injecté au bas de `.cuts-body`, la section « Ce
  qui est écarté », sur les neuf univers **et le Dossier**. C'est là qu'on lit
  ce qui manque, donc là qu'on se dit qu'il manque autre chose.
- « Suggérer une timeline » est dans le HTML de `e-accueil.html`, sur la case
  « Bientôt », qui annonce déjà les univers en préparation.

Trois choses à savoir. Le bloc `.cuts` **vit dans le champ `intro` des
`data-*.js`**, en HTML : le poser en JS évite d'écrire le même bouton dans
dix-huit fichiers de données. Le bouton de l'accueil est écrit **vide** et
reçoit son libellé au chargement — un texte dans le HTML devrait être traduit
dans `traduire-pages.mjs`, et le gabarit du message avec lui. Et
`data-contact` prend désormais une **valeur** (`oeuvre`, `timeline`) là où les
vingt-huit liens du pied de page le portent nu ; la capture est passée en
délégation sur `document`, sans quoi les boutons injectés plus tard ne
seraient jamais écoutés.

Au passage : `.cx-cpt[hidden]` ne se cachait pas, `display:block` battant
l'attribut. Invisible tant que la boîte s'ouvrait vide — un gabarit pré-écrit
donne au compteur un texte à montrer.

**Ajouter** est l'autre réponse : l'œuvre entre dans *sa* copie de la page et
n'en sort jamais. Le principe tient en une phrase — **une entrée perso est une
entrée comme les autres**. `_proto/e-perso.js` se glisse entre le fichier de
données et le script de la page, et pose ses entrées dans `D.eras` avant que
quiconque l'ait lu :

```
<script src="data-mcu.js"></script>
<script src="e-perso.js"></script>     ← ici
<script> … la page … </script>
```

Tout suit alors sans une ligne de plus : `ALL` les numérote, `row()` les
dessine, `applyFilters()` les filtre, `tally()` les compte, la case à cocher
les retient. Le fichier est publié en `/perso.js` (`ASSETS` et `ASSET_RE` de
`publier.mjs`, `PRECACHE` de `sw.js`), et l'interface — dialogue, crayon,
marquage — vit dans `e-app.js`, une copie pour vingt-huit pages.

Six points, tous rencontrés :

- **Le second parcours reçoit un `{ref}`, pas une copie.** Sans lui, l'ajout
  manquerait à qui rejoue, sans un mot — c'est exactement le piège que « Les
  parcours » nomme déjà pour les ajouts éditoriaux. **Le troisième, lui, n'en
  reçoit pas** : `e-perso.js` ne connaît que `erasRewatch`, et une entrée
  ajoutée à la main ne paraît donc pas dans l'ordre de sortie. C'est
  défendable — personne ne sait quand sort une œuvre qu'il vient d'inventer,
  et le champ « Juste après » ne désigne qu'une entrée de la découverte —
  mais c'est à savoir : la carte manque sans un mot, comme toujours ici.
- **Un ajout recharge la page.** Le rendu est déjà fait quand `e-app.js`
  s'exécute ; réinjecter à chaud demanderait de connaître le rendu de chacune
  des huit pages. C'est le geste qu'emploie déjà la bascule des deux parcours.
- **La suppression retire aussi la coche.** La clé de progression est déclarée
  dans le script de chaque page (`var KEY='cg-proto-mcu'`), inaccessible d'ici :
  `oublie()` cherche donc l'identifiant lui-même dans toutes les clés du
  stockage. Il est unique et préfixé `p-`, rien d'autre ne peut porter ce nom.
- **`PARCOURS`, sur l'accueil, écarte les ids `p-`** comme il écarte déjà ceux
  du rejeu. Les huit `data-total` sont éditoriaux et écrits à la main : trois
  ajouts cochés, et le HUD annonçait 850 / 847.
- **Le type vient de `CG.badgeLabels`, jamais d'une liste à nous.** C'est lui
  qui décide de la couleur du badge et des cases du panneau de filtres ; un
  type inventé s'afficherait tel quel et ne répondrait à aucun filtre. Il n'y a
  **pas de niveau** : `offLv[undefined]` est faux, donc une entrée sans niveau
  reste visible quels que soient les filtres — c'est ce qui rend Star Trek,
  qui n'a pas de niveaux du tout, faisable sans cas particulier.
- **Le Dossier n'en est pas.** Sa liste de romans n'a ni `.bu-tags` ni carte
  bâtie comme celles des timelines ; il ne charge pas `e-perso.js`, et le
  garde-fou de `e-app.js` le laisserait sortir de toute façon. Il garde le
  bouton « Suggérer une œuvre », lui.

**L'export emporte les ajouts, et l'import fusionne.** Le fichier ne portait
que les coches ; réimporté sur un navigateur neuf, il y ramenait des coches
`p-` **sans les entrées qui vont avec** — des identifiants morts que rien
n'affiche. Il porte maintenant une clé `mine`, la liste complète : titre,
type, date, durée, note, image et placement.

L'import ne remplace pas cette liste, il la fusionne. La progression, elle,
reste remplacée par le fichier — c'est le choix des pages, et il tient, on
restaure une sauvegarde. Les ajouts sont d'une autre nature : des œuvres
écrites à la main, parfois avec une image, et perdre celles qu'on a faites
depuis la sauvegarde serait une perte sèche. Le fichier gagne à identifiant
égal, le reste est conservé.

`fusionne()` ne rend `true` que si quelque chose a changé **et** que
l'écriture a réussi : c'est ce qui décide du rechargement — et recharger sur
une écriture refusée ramènerait la page sans les entrées, sans un mot. Le
rechargement est nécessaire parce qu'un ajout change la timeline elle-même,
là où une coche ne change qu'un état.

Ce sont les deux seules lignes de ce chantier qui vivent dans les huit pages
plutôt que dans `e-app.js` : l'export est à elles, `prog` et la clé d'univers
leur appartenant.

Au passage, **quatre pages annonçaient le mauvais univers dans leur export** —
Avatar « sw », The Walking Dead « st », Dragon Age et Assassin's Creed « sw »,
chacune ayant gardé la clé de celle sur laquelle elle a été bâtie. Rien ne
cassait, le champ n'étant alors pas relu à l'import, mais il était faux dans un
fichier que le visiteur garde. **Il est relu depuis le 2 septembre 2026** —
c'est par lui que l'accueil reconnaît un fichier de page —, et à vérifier au
prochain univers : c'est le genre de valeur qu'un copier-coller emporte sans
qu'on la relise.

**Tout exporter, depuis l'accueil.** Posé le 2 septembre 2026, après des
courriers de gens qui suivent quatre univers à la fois : ils devaient faire
le geste quatre fois, sur quatre pages, et tenir quatre fichiers. Le bloc
« Toutes vos timelines, en un fichier » se pose sous « Les Dossiers », et
il est **entièrement dans `e-app.js`** — pas une ligne dans `e-accueil.html`,
donc rien à traduire dans `traduire-pages.mjs` et pas une ligne de plus à
apparier pour `py sync.py check`. Il se reconnaît à `.slot[data-u]`, que
seul l'accueil porte.

Le fichier n'invente rien : c'est l'union des exports de page, rangés par
univers sous `universes`, plus le mode de parcours (`<clé>-mode`) et
`cg_last`. Quatre choses à savoir :

- **Les deux sens se lisent.** Un fichier de page s'importe sur l'accueil
  (`universe` désigne alors le seul bloc), et le fichier global s'importe
  sur une page, qui n'en prend que sa part : `if(d&&d.universes)
  d=d.universes.mcu||{};`, une ligne dans chacune des neuf. **Sans elle,
  `d.progress` étant absent, la page prenait le fichier entier pour une
  progression** et rangeait `universes` et `chronologeek` parmi ses coches.
  Rien n'aurait cassé, et la page aurait été fausse. C'est la seule ligne
  de ce chantier qui vit dans les pages ; elle s'écrit donc dans les
  **sources** — les cinq protos français et les quatre protos anglais des
  chaînes inversées.
- **La clé de bloc est celle du champ `universe`, pas celle du stockage.**
  Star Trek stocke sous `cg-proto-st` et s'annonce `startrek` ; le Dossier
  fait `dossier-sw`. La table `UNIVERS` porte les trois colonnes en clair
  plutôt qu'une dérivation, et les ajouts de Dragon Age s'y rangent sous
  `cg-perso-data_da`, du nom de son global.
- **La ligne d'état dit ce que le fichier contiendra**, avec le filtre du
  HUD (`p-` et `-r-` écartés) pour annoncer le même nombre que la barre du
  bas. À zéro, le bouton se ferme : un fichier vide n'apprend rien.
- **`fusionne()` est recopié, pas appelé.** Celui de `e-perso.js` ne vit que
  sur les pages qui ont une timeline, et ne connaît que la sienne. La
  version de l'accueil rend `false` sur la seule écriture refusée — « rien à
  changer » est un succès.

Un neuvième univers se pose dans `UNIVERS`, et sa page reçoit la ligne
d'extraction.

**La durée entre dans les compteurs, et n'est proposée que là où ils
existent.** Un champ de plus dans le formulaire, et l'ajout compte dans le
« restant à voir » du HUD, le total du bandeau et le « au total » de son ère —
tout cela est déjà calculé depuis `rt()`, il n'y a rien à additionner nulle
part.

Trois choses à savoir :

- **Elle se pose aux deux endroits où les pages la cherchent.** Star Wars et
  Marvel écrivent `rt(e){ return e.rt || RT[e.id] || … }` ; les six autres ne
  connaissent que `RT[e.id]`, la table que `runtime.py` injecte. Écrire `e.rt`
  **et** `window.RT[id]` est la seule forme qui vaille partout, et rien ne se
  marche dessus — un identifiant `p-` n'existe dans aucune table publiée.
- **Six pages sur neuf comptent le temps** : Star Wars, Marvel, DC, Star Trek,
  The Walking Dead et DC Animation, dont la table de 80 durées a été relevée le
  5 septembre 2026 — la ligne annonçait encore cinq pages, écrite avant la
  publication du neuvième univers. À ne pas confondre avec les trois que
  `runtime.py` alimente — Star Trek, TWD et DC Animation ont bien une table
  `RT`, mais elle est écrite à
  la main dans leur source anglaise, et le script ne les connaît pas. Avatar
  Legends, Dragon Age et Assassin's Creed n'en ont aucune, et le champ n'y
  paraît pas. D'où le
  `if (window.RT)` de `e-perso.js` : **créer la table là où elle n'existe pas
  ferait apparaître le champ dans un formulaire où il ne mènerait nulle part**,
  `e-app.js` s'y fiant pour savoir si la page compte le temps.
- **La saisie n'est pas le stockage.** On stocke des minutes, comme `RT`, mais
  personne ne connaît une série en minutes : « 12 h 57 » plutôt que 777. Le
  champ accepte `2 h 15`, `2h15`, `2:15`, `90 min` et `135`, et l'édition rend
  l'écriture qui se lit le mieux.

Au passage : les intitulés du dialogue sont posés par leur champ
(`label[for="mx-r"]`) et non par leur rang — un champ inséré au milieu
décalait toute la suite, et les intitulés partaient sur les mauvaises lignes.

**La croix ne supprime pas, elle demande.** « Retirer ? Oui / Non » prend la
place des deux boutons dans la carte, et Échap, un clic ailleurs ou le « Non »
les ramènent. Le bloc `.mine-act` est calé par la droite, donc la question
s'étend vers la gauche sans rien déplacer : 151 px, dans une carte qui en fait
295 sur un téléphone. Il n'y a **pas de `confirm()`** — il serait sorti du
site, se serait posé au milieu de l'écran et n'aurait pas dit de quelle carte
il parlait. Le dialogue n'a donc plus de bouton « Retirer » : un seul chemin,
une seule confirmation.

**L'image est réduite dans le navigateur, jamais stockée telle quelle.** La
règle du site vaut ici aussi — quatre fois les 190 px de la vignette, donc
760, et on n'agrandit jamais. Un canvas redimensionne, `toDataURL` encode en
WebP (JPEG à défaut), et la qualité descend par paliers tant que le résultat
dépasse 300 Ko. Une photo de téléphone de 2,9 Mo ressort à 6 Ko.

Ce n'est pas un raffinement : le stockage local compte cinq mégaoctets pour
tout le site. Une seule image brute y entrerait, et elle ferait tomber
l'écriture de tout le reste — d'où le message d'échec qui nomme l'image quand
il y en a une, plutôt que de renvoyer à un réglage de navigateur qui n'y est
pour rien. `toDataURL` d'un format inconnu rend du PNG **sans le dire** : c'est
l'en-tête du résultat qui répond, pas une déclaration.

Deux pièges rencontrés, tous deux de la même famille que `.cx-cpt[hidden]` :
les pages posent `img{display:block}`, qui bat le `display:none` de l'attribut
`hidden` — l'aperçu vide occupait sa place avant tout choix ; et le champ de
fichier héritait de `.mx-f input` (bordure, rembourrage, pleine largeur) et
ressortait en petit bloc à côté du bouton qui le pilote. **Un attribut `hidden`
ne suffit jamais sur ce site : il faut la règle `[hidden]{display:none}` en
face.**

Les deux boutons partagent la classe `.sg` et le `<p class="sg-p">` qui les
porte. Les deux blocs de `e-app.js` s'inscrivent sur `DOMContentLoaded` —
`e-app.js` est chargé en fin de corps, donc pendant l'analyse du document, et
le bloc des ajouts ne trouverait pas le `.sg-p` que l'autre pose. Il en
créerait un second, et les deux boutons tomberaient sur deux lignes.

### Ce qui efface la progression, et les trois réponses

Posées le 3 septembre 2026, après un courrier : un visiteur avait ajouté
plusieurs œuvres à sa timeline Marvel et les a retrouvées disparues en
revenant. **Rien dans le code ne les perd** — écriture, relecture, second
parcours, import, réinitialisation, filtres non persistés, aucun appel à
`clear()` : tout a été vérifié au navigateur. C'est le navigateur du
visiteur qui vide, et c'est normal — **Safari efface les données d'un site
après sept jours sans visite**, ce qui est court pour une timeline qui se
suit sur des années. Chrome et Firefox le font quand le disque se remplit,
et certains réglages effacent à la fermeture.

L'IP n'y est pour rien, et ça revient à chaque fois : `localStorage` est
indexé par **origine + profil de navigateur**. Le site n'a qu'une origine,
`www`, `http` et `arcanerval.github.io` redirigeant tous en 301 vers
`https://chronologeek.app`.

Trois réponses, toutes dans `e-app.js` :

- **`navigator.storage.persist()`**, qui n'était appelé nulle part. Il
  n'est demandé **que si le visiteur a déjà coché ou ajouté quelque
  chose** : Firefox ouvre une demande d'autorisation, la poser devant une
  page vierge ne veut rien dire, et un refus ne se redemande pas. Chrome
  l'accorde en silence sur ses heuristiques.
- **La barre d'installation Apple vend la persistance, plus le
  hors-ligne.** Sur l'écran d'accueil, une web app échappe au cap de sept
  jours — c'est la seule exemption que WebKit documente, et donc la seule
  sur laquelle compter côté Safari. Elle donne l'ordre des gestes parce
  que **le conteneur de l'application est distinct de celui de Safari et
  démarre à vide** : exporter, installer, réimporter. Sans ça on remplace
  une perte à une semaine par une perte immédiate.

  **Les deux barres sont en bas et en fixe depuis le 6 septembre 2026, et
  ne doivent pas remonter dans le flux.** Posées avant le `<header>`,
  elles poussaient la page de 141 à 207 px une seconde après l'ouverture :
  mesuré au navigateur, réseau lent et cache vide, c'est **0,158 de
  décalage cumulé à elles seules** — le seuil que Google tient pour bon
  est 0,1, et les pages retombaient à **zéro** dès qu'on les retirait.
  Elles se posent donc en fin de corps, en `position:fixed`, à
  `bottom:var(--hud-h,0px)`, soit au-dessus de la barre de progression
  dont `paint()` mesure déjà la hauteur ; les pages sans HUD ne posent pas
  la variable et la barre tombe au bas de l'écran. Réserver leur place en
  haut était l'autre réponse, et elle est fausse : la barre ne paraît pas
  à tout le monde — déjà installée, fermée depuis moins d'une semaine,
  Firefox qui n'envoie pas `beforeinstallprompt` — et le trou aurait été
  pour tous les autres. `--cg-bar-h` porte la hauteur relevée après coup
  et la classe `cg-bar` sur `<html>` remonte le bouton « en haut », seul
  élément qui partage ce coin. L'animation part maintenant du bas
  (`translateY(100%)`).

  **Le décalage restant vient de l'encart « prochaine sortie »** : 0,0525
  sur les pages au radar, contre 0 ailleurs. Il s'insère avant l'accroche
  quand `radar.json` revient, et le « layout-shift mesuré à 0 » plus haut
  était vrai à cache chaud, faux à cache vide sur réseau lent.
- **Le rappel de sauvegarde**, une barre à la place et à l'allure de la
  précédente, qui déclenche le `#export` de la page. Deux seuils, parce
  que ce n'est pas la même perte : **vingt coches**, qui se refont de
  mémoire, ou **cinq ajouts**, tapés à la main et parfois avec une image.
  Fermée pour une semaine, et **jamais en même temps que la barre
  d'installation** — sur iPhone c'est elle qui porte la vraie réponse.
  D'où le report à `load` + 1,4 s : la barre Apple se construit à 1,2 s,
  et on regarde une fois qu'elle a eu sa chance.

Trois choses à savoir :

- **Le rappel ne dépend pas de « Mes ajouts ».** Son premier jet vivait
  dans ce bloc-là et ne comptait que les entrées écrites à la main — le
  cas rare : la plupart des visiteurs cochent sans jamais rien ajouter.
  Il est son propre bloc, et ne regarde que deux choses que les dix pages
  ont toutes : les lignes cochées dans le DOM et le bouton `#export`. Le
  Dossier, qui porte 535 œuvres et la plus longue progression du site, ne
  charge pas `perso.js` et n'aurait jamais rien vu.
- **On compte `aria-checked`, jamais la classe `done`.** Les huit
  timelines posent les deux au rendu ; **le Dossier ne pose `done` qu'au
  clic**, et ses 535 lignes arrivent donc cochées à l'écran et sans la
  classe. Un compteur qui cherche `.done` rend zéro là où la progression
  est la plus longue — sans erreur, sans une ligne dans la console. Les
  neuf pages écrivent `aria-checked` dans le gabarit de leur ligne : c'est
  la seule marque qui vaille pour les neuf. Même famille de piège que le
  `.en[data-id]` d'avant la refonte, qui rendait zéro plutôt qu'une erreur.
- **Les coches se comptent au rendu, pas dans le stockage.** La clé de
  progression est déclarée dans le script de chaque page, sous un nom qui
  change à la publication, et un navigateur qui a vu quatre univers en
  porte quatre. Le DOM, lui, ne dit qu'une chose : ce qui est coché sur
  cette page-ci. C'est le même raisonnement qu'`oublie()`.

Ce qui n'a pas été fait, et pourquoi. **Un cookie de secours** ne marche
pas : Safari plafonne aussi à sept jours les cookies posés en JS, et
GitHub Pages ne peut pas en poser côté serveur. **IndexedDB** non plus :
mêmes règles d'effacement, seul le quota est plus grand. **La File System
Access API** — un fichier choisi une fois, réécrit tout seul — n'existe
que sur Chrome et Edge de bureau, donc rate exactement la plateforme
touchée. Et **un compte avec stockage serveur** est la seule chose qui
survive vraiment à des années : il fait passer « rien n'est envoyé » à
faux, et ajoute un service à administrer. À rouvrir seulement si les
courriers se répètent.

### Quatre conforts posés d'un coup, tous dans `e-app.js`

Posés le 5 septembre 2026. Aucun n'a demandé une ligne dans les dix pages :
ce sont quatre blocs de plus dans le seul fichier que les vingt-huit
partagent, bilingues comme le reste par `documentElement.lang`. C'est ce qui
les rend tenables — l'alternative était dix copies, dont cinq à faire passer
par une table de traduction.

Ils tiennent tous les quatre au même appui : **le geste passe par la page,
jamais à côté d'elle.** `prog`, `bridge()`, `save()`, `tally()`, `syncBadges()`,
`offLv`, `offK`, `hideDone` vivent dans le script de chaque page, sous des
noms qui lui appartiennent ; d'ici on ne les atteint pas. On rejoue donc de
vrais `click()`, et la page repasse par son propre chemin, celui qui est déjà
juste. Vérifié : cocher 450 lignes du Dossier en série laisse bien les deux
identifiants du pont de rejeu (`sw-r-tcw-20a`, `sw-r-tcw-20b`) dans le
stockage, qu'une écriture directe dans `prog` aurait perdus.

- **Maj + clic coche toute la plage** depuis la case cliquée juste avant, sur
  l'état que la page vient de poser — on coche vers l'avant, on décoche vers
  l'arrière. 450 lignes du Dossier en 141 ms, 8 lignes ailleurs en 5 ms. Le
  geste ne s'invente pas : il est dit une fois, au bas du panneau de filtres.
- **Les filtres se retiennent**, sous `cg-filtres-<chemin de la page>`. **Pas
  la recherche** : une requête oubliée qui masque quatre-vingts entrées se lit
  comme une page cassée, là où un type décoché se voit au décompte
  « 39 / 62 affichées ». « Reprendre » remet tous les filtres à zéro sans
  passer par les boutons — il est donc écouté lui aussi, sinon le stockage
  gardait l'état d'avant.
- ~~Le temps restant en soirées~~ — **retiré le 28 septembre 2026**, à la
  demande de Niko : la barre du bas ne porte plus que le nombre et le temps
  restant. Ne pas le remettre.
- **« Vous en êtes là »**, un trait posé sous la dernière entrée cochée. Le
  bouton « Reprendre » vit tout en haut ; en défilant, plus rien ne disait où
  l'on s'était arrêté.

Quatre pièges rencontrés, chacun du genre qui ne casse rien :

- **`offsetParent` est un piège double.** Il répond sur la mise en page :
  il force une disposition complète — 54 ms sur les 535 lignes du Dossier, à
  chaque clic — et il rend `null` pour la page entière quand celle-ci n'est
  pas peinte. Le marqueur disparaissait alors sans un mot. `checkVisibility()`
  répond sur le style, et c'est bien `display:none` que l'on cherche.
- **Mais `checkVisibility()` ne vaut que sur une page peinte.** Dans un onglet
  jamais affiché, une prévisualisation ou une capture de vignette, la page
  fait 0 × 0 et il rend faux pour tout. D'où le repli : on remonte les
  ancêtres à la recherche d'un attribut `hidden` — qui porte déjà les filtres,
  les ères vides et les colonnes DC décochées —, et le style ne tranche que si
  `document.body.offsetHeight` n'est pas nul. Cette mesure-là se prend **une
  fois par appel, jamais par ligne**.
- **Le marqueur se repose à tout clic**, pas sur une liste de ceux qui le
  déplacent. La liste avait manqué les onglets de branche de DC : le trait
  restait dans une branche qu'on ne lisait plus. Ce n'est tenable que parce
  que la recherche remonte depuis la fin et s'arrête à la première ligne
  visible — presque toujours la première essayée. La recherche et le
  glissement, eux, ne passent pas par un clic et ont leur propre écouteur.
- **Une ligne masquée par la recherche gardait le trait contre elle**, donc au
  milieu de nulle part. Rien dans la console : seule la page le disait.

Les quatre s'appuient sur des repères que les dix pages portent toutes —
`[data-check]` dans un `[data-id]`, `#sieve button[aria-pressed]`, `#k-time`,
`--uni` — et sur rien d'autre. Une onzième page les reçoit d'elle-même si elle
les porte.

### La date de chaque coche, posée le 5 novembre 2026

`prog[id]` ne dit que 1 ou rien. **`cg-dates`, une clé globale `{id:"AAAA-MM-JJ"}`**,
porte le jour de chaque coche, depuis `e-app.js` : pas de quoi faire un bilan
aujourd'hui, mais un historique qui ne se rattrape pas. Elle prépare le récap,
sans encore rien afficher.

- **Seule la case cliquée est datée**, pas ce que `bridge()` coche par ricochet :
  ce serait compter deux fois la même œuvre. Le Maj + clic y passe.
- **Qui lit la clé la croise avec la progression** : « Réinitialiser » vide celle-ci
  sans passer par `e-app.js`, et une date peut survivre à sa coche.
- **Les quatorze exports la portent** (`dates`), posée dans les **sources** ; l'import
  fusionne, le plus récent gagnant. **Le lien de transfert ne la porte pas** : il doit
  tenir dans un QR code.

### Les réglages, posés le 5 novembre 2026

Une roue dentée à côté du drapeau ouvre un dialogue. Tout tient dans **`cg-options`**,
dans le navigateur, sans compte, et voyage dans les quatorze exports, celui de
l'accueil et le lien de transfert (`s` dans `serre()`). Une option à sa valeur par
défaut n'est pas écrite. Retenu par Niko : masquer des types (A), un niveau minimum
(B), la VO (N, français seulement), ses coches partout (P), les titres originaux (M,
français seulement), ses univers masqués ou favoris (D, accueil et « À venir »),
l'anti-spoil (E : le synopsis attend la coche, **la FAQ reste**, affiches floutées en
option), les cartes compactes (F), le grand texte et le contraste (G), le calme (H :
ni écran d'arrivée ni animations de la ligne), son pays (J), ses plateformes (K) et
ses consoles (L). **Le calme a été coupé en deux le 18 décembre 2026**, demandé
par Niko : `calme` (« Sans animations (ligne et coches) ») garde son CSS et le
`matchMedia` remplacé, et coupe aussi le trajet du véhicule et la validation des
coches ; `arrivee` (« Sans écran d'arrivée sur l'accueil ») est lu par `BOOT` de
`publier.mjs`. Qui avait coché le calme reçoit les deux une fois, par la marque
`cg-opt2` posée hors de `cg-options` (`TETE_REGLAGES`) : un zéro n'est jamais écrit,
sans elle on ne saurait pas distinguer « jamais choisi » de « décoché ». **Écartés par Niko** : le parcours par défaut, le thème clair,
« À venir » allégé — ne pas les reproposer.

Où ça vit :

- **`_proto/reglages.mjs`** pose dans le `<head>` de toutes les pages, œuvres
  comprises, un script qui lit la clé avant le premier rendu : `CG_OPT` (`o`, `voit()`,
  `masque`, `ex()`), le CSS des seules options actives, et `matchMedia` remplacé pour
  le mouvement réduit — les pages coupent déjà leurs animations sur ce test. Il pose
  aussi la roue (`publier.mjs`, juste avant `.lang-btn`, jamais au chargement : la
  barre sauterait) et, **sous 440 px, la roue passe dans le tiroir** (`.dw-rg`) : le
  logo est fixe et le burger sortait de 19 px. Il écrit **`/reglages.js`** : libellés
  des types, noms et encres des univers, et chaque arrêt `[id, type, niveau, vo]` par
  ère. Le panneau le charge à l'ouverture, l'accueil et la liste des Dossiers par un
  `document.write` **seulement si une option masque quelque chose**.
- **`voit()` est la seule règle de masquage**, partout. `sansMust` : DC n'a pas
  d'essentiels en multivers, « essentiels seulement » y garde son niveau le plus haut.
  Star Trek a ses niveaux depuis le 13 novembre 2026. Les ajouts `p-` ne sont jamais masqués.
- **Le tri se fait après la résolution des parcours** (`CG_OPT.garde()` de
  `e-perso.js`, appelé sur `ERAS` dans les treize pages, sur `D.eras` après les niveaux
  de ligne chez DC et DC Animation). Fait dans `D.eras` avant le script de la page, il
  aurait vidé `BYID` et `COVERS` : les coches des entrées masquées seraient passées
  pour périmées et **effacées du stockage**. Une option ne retire jamais rien du
  stockage. Un bloc qui recolle plusieurs entrées reste tant que l'une d'elles reste.
  Une ère vidée disparaît, et **ce qui se lisait par rang garde son rang d'origine**
  (`era.rg`, `CG_OPT.rang()`) : encres `--eraN`, `ARTS`, codes de ligne de The Witcher.
- **Les badges** se calent sur la suite entière (`PLEIN`) et ne comptent que ce qui
  reste à l'écran (`CG_OPT.voitId`) ; un badge dont tout est masqué quitte la boîte.
- **Un lien vers une œuvre masquée** (hash, `?vers=`) suspend le tri pour ce
  chargement, et des réglages qui videraient toute la page aussi. Le rappel le dit.
- **Le Dossier** ne charge pas `e-perso.js` : son tri est en ligne, avant `ALL`, sur
  la nature (`k`) et `vo`. Ses titres sont stockés échappés, le titre original aussi.
- **`e-app.js`** (bloc « Les réglages ») tient le panneau, le rappel (« Masqués :
  Comics · 30 / 73 arrêts affichés · Tout réafficher · Réglages », qui ne nomme que ce
  que la page a vraiment retiré, `O.stat`), les boutons de filtres masqués, P (le
  bouton `#hide-done` écrit le réglage, et `relit()` des filtres retenus l'ignore
  désormais), le cache des titres originaux (`cg-titres-vo`, refait chaque semaine
  depuis la sixième place de `/search-fr.json`), et les plateformes sur la timeline.
  Les cases de la bande du premier écran sans identifiant (films, séries, jeux,
  écrites à la publication) se masquent quand des médias le sont : elles mentiraient.
- **L'accueil recompte** totaux, stations et coches sur les arrêts visibles (`VIS`),
  le train lisant `cg-train` que la page pose déjà ; la liste des Dossiers aussi.
  « À venir » retire les univers masqués et met les favoris devant (`starwars` →
  `sw`, `marvel` → `mcu`).
- **Les plateformes** : `_proto/plateformes.mjs` écrit **`/plateformes.json`** (270
  fiches, 13 pays, abonnement, gratuit et pub seulement, 39 Ko, 7 Ko compressés),
  refait chaque nuit à 4 h 30 UTC par `plateformes.yml`, une heure et demie avant le
  radar, et commité seulement s'il change. Coût : zéro (API TMDB gratuite, minutes
  gratuites d'un dépôt public). La page ne le demande que si le visiteur a coché des
  plateformes ; les siennes passent devant dans « Où regarder », cerclées d'or, et un
  petit logo se pose dans `.bu-tags`. Le pays (J) vaut pour « Où regarder » et le
  radar ; les consoles (L) passent devant dans « Où jouer ».

**Le dessin, revu par Niko le 7 novembre 2026** : la roue est celle de Lucide
(licence ISC), au trait fin, moyeu doré, **sans le cadre carré** des autres boutons du
menu (`header .cg-roue` dans le `<head>`, pour qu'elle ne saute pas au chargement), et
elle tourne d'un quart au survol. Le panneau reprend le site : le filet aux treize
encres du billet en tête, une ligne dorée dont chaque section est une station
numérotée, des pastilles arrondies (un type masqué est barré en pointillés, comme une
voie fermée), un sélecteur à trois voies pour le niveau, des interrupteurs en bout de
ligne, et les univers sous leur code de ligne à leur encre (`k` de `/reglages.js`).
**TMDB laisse parfois une espace au bout d'un nom de plateforme** (« Cine+ OCS Amazon
Channel ␠ ») : `nomCourt()` de `plateformes.mjs` rogne avant de retirer la chaîne
revendeuse, sans quoi le panneau affichait les « … Amazon Channel ».

Google n'est pas touché : le pré-rendu et le JSON-LD restent entiers. **Un attribut
`hidden` ne suffit pas ici non plus** : `#sieve button[hidden]{display:none!important}`.
Un type ajouté au site entre au panneau tout seul (`badgeLabels`, `kindLabels`) ; son
pluriel s'écrit dans `PLURIELS` de `reglages.mjs` et `PLUR` de `e-app.js`, faute de
quoi il garde le libellé de la carte.
