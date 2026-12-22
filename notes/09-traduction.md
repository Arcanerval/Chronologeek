## Synchronisation FR/EN

`sync.py` sert la règle absolue ci-dessus. Contrairement aux scripts de génération,
il n'utilise pas `TMDB_KEY` et aucune action ne le lance : il s'appelle à la main.
L'interpréteur est `py` sur la machine de Niko, pas `python`.

- `py sync.py check` — vérifie les quinze paires : même nombre de lignes dans
  le HTML, mêmes identifiants dans les données. Les quinze clés sont `sw`,
  `mcu`, `dc`, `avatar`, `startrek`, `twd`, `dragonage`, `assassinscreed`,
  `dcanimation`, `jurassic`, `dossier`, `news`, `accueil`, `avenir`, `dossiers`.
- `py sync.py show <page> <id>` — affiche une entrée dans les deux langues sans
  ouvrir les fichiers entiers.
- `py sync.py mirror <page> "<ancien>" "<nouveau>"` — remplace dans le proto
  français, et rappelle les commandes à relancer pour propager.

**Une page ne porte plus ses entrées** : elle charge `data/<nom>-<langue>.js`. Le
contrôle regarde donc deux couples à la fois. Chercher les entrées dans le HTML ne
rendait pas d'erreur — il rendait zéro de chaque côté, et « 0 (aligne) » passait
pour un feu vert. C'est le mode de défaillance propre à ce projet ; le script
signale maintenant « LECTURE VIDE » plutôt que de compter zéro contre zéro.

Le compte affiché est celui de **tous** les identifiants du fichier, badges et
descripteur d'univers compris : 70 pour Star Wars, pas 61. Ne restreindre au bloc
`eras` que si on trouve mieux qu'un découpage par ligne — le français tient sur une
ligne, l'anglais est indenté, et la même donnée ressortait à 71 d'un côté et 69 de
l'autre. Un contrôle de parité ne doit pas dépendre de la mise en forme. Les
chiffres d'entrées réels se comptent dans les données, pas ici.

`mirror` écrit dans le proto source, plus dans les deux fichiers publiés. Écrire
dans ce qui est produit se perdrait à la publication suivante, sans erreur et sans
message. Le proto source est le français partout, **sauf les six chaînes
inversées** — Star Trek, The Walking Dead, Dragon Age, Assassin's Creed, Jurassic World et
DC Animation — dont `langue_source` vaut `en` : écrire dans `e-startrek.html` serait écrasé au
prochain `traduire-startrek.mjs`. Le journal des Nouveautés n'a pas
d'identifiants : ses cartes se comptent au titre.

Lecture / écriture avec `newline=""` : sans ça Python retraduit CRLF en LF et
réécrit les fichiers entiers alors que le dépôt les stocke en LF.

## La version anglaise de la refonte

Deux scripts Node produisent les fichiers `en-*` de `_proto/` à partir des `e-*`.
**Ils ne traduisent pas : ils retrouvent.** La racine du site était déjà anglaise et
`/fr/` française, tenues à parité ; la refonte ayant extrait ses données du
français, l'anglais correspondant était déjà écrit, relu et en ligne. Le retraduire
ferait diverger deux textes qui doivent rester le même.

**Cet anglais-là est maintenant figé dans `_proto/reference/`.** Les scripts le
lisaient dans les pages du site ; la publication de la refonte les a remplacées par
sa propre sortie, et un script qui se relit lui-même ne retrouve plus rien.
`traduire.mjs` levait d'ailleurs `Cannot read properties of undefined (reading
'eras')`, le Dossier ne posant plus ses items dans `window.CG_DATA`. Le dossier de
référence contient les seize pages telles qu'elles étaient la veille, avec le
pourquoi dans son `LISEZ-MOI.md`. **Ne jamais le régénérer depuis le site.**

- `node _proto/traduire.mjs` — les six `data-*-en.js`. Les entrées de timeline et
  les items du Dossier portent le même `id` des deux côtés : on lit le champ
  homologue de l'entrée anglaise. Ce qui n'a pas d'identifiant — libellés, titres
  d'ères, colonnes DC — passe par un lexique bâti en lisant les deux pages de prod
  en parallèle. 994 entrées, 597 items, 109 libellés.
- `node _proto/traduire-pages.mjs` — les neuf `en-*.html`. Même principe appliqué au
  HTML, le lexique venant cette fois du parallélisme **ligne à ligne** des pages de
  prod, celui-là même sur lequel `sync.py` s'appuie.
- `node _proto/cabler-nav.mjs` — remplace les `href="#"` morts des protos par leur
  cible. Les maquettes avaient gardé des liens de démonstration : depuis l'accueil,
  aucun univers n'était cliquable ; depuis Star Wars, ni Marvel ni DC. Un `#` ne
  reste volontaire que sur la page courante, et il porte alors `aria-current="page"`
  — c'est la marque à laquelle on reconnaît celui qui n'est pas un oubli.

  **Le script n'avait regardé que le menu, pas le pied de page.** Corrigé le
  18 août 2026 : quarante liens morts y dormaient depuis la refonte, deux par
  page. Le lien de la mention légale (`© 2026 Chronologeek — chronologeek.app`)
  ne conduisait nulle part sur les vingt-quatre alors publiées ; il pointe maintenant l'accueil de
  sa langue. Et la liste « Timelines » désignait la page courante par un `#` nu,
  sans `aria-current` — seul le pied de page d'Avatar Legends était conforme, et
  c'est son écriture qui a servi de modèle aux huit autres. Rien ne cassait : un
  `#` fait remonter en haut, ce qui ressemble assez à une page qui répond.
- `node _proto/relecture.mjs` — regroupe dans `A-RELIRE-EN.md` les seules phrases
  qu'il a fallu écrire, contre plusieurs milliers reprises telles quelles. **Ce
  fichier et les trois JSON dont il sort ne sont plus versionnés** (voir
  `.gitignore`) : Niko ne relit pas un document, il ouvre le proto anglais au
  navigateur et valide ou non. Le script reste, sa sortie est locale.
- `node _proto/traduire-startrek.mjs` — l'un des deux qui traduisent dans l'autre
  sens : `e-startrek.html` et `data-startrek.js` depuis les fichiers anglais, qui
  sont la source. Voir « Star Trek, la chaîne inversée ».
- `node _proto/traduire-twd.mjs` — l'autre, pour The Walking Dead. Même script à
  quelques lignes près, et une différence qui compte : **Star Trek fait partie de
  ses paires de pages**. La page TWD est bâtie sur la sienne, et c'est de loin ce
  qui rend le plus — 1 808 textes retrouvés, 42 emplois de 39 phrases écrites,
  zéro manque. Ce qui reste à écrire vit dans `traductions-twd.mjs` : l'accroche,
  les trois repères de lecture, les quatorze phases et les cinq badges. Les quinze
  œuvres, elles, gardent leur titre — aucune n'a de titre français.
- `node _proto/publier.mjs` — pose les vingt-huit pages, `/data/` et `app.js`. Voir
  « La publication » plus bas.

Les quatre premiers acceptent `--check`, qui n'écrit rien et affiche le bilan.
**Ne jamais éditer un fichier `en-*` à la main** : corriger la table `TRADUCTIONS`
du script concerné, puis relancer.

### Star Trek, la chaîne inversée

Le cinquième univers est parti de l'anglais — Niko a écrit ce guide-là dans cette
langue. `en-startrek.html` et `data-startrek-en.js` sont donc la **source**, et le
français en descend, par `node _proto/traduire-startrek.mjs`. C'est le seul endroit
du dépôt où l'on traduit dans ce sens.

**Ne jamais inscrire Star Trek, The Walking Dead, Dragon Age, Assassin's Creed,
DC Animation, Jurassic World, The Witcher, Resident Evil ni Blade Runner dans `PAGES` de
`traduire-pages.mjs`.** Ce script produit l'anglais depuis le français : il
écraserait la source avec une retraduction de sa propre sortie, sans erreur et
sans message.

En revanche il est inscrit partout ailleurs, et sans exception : `ROUTES` et
`ASSETS` de `publier.mjs`, `seo.json`, `PAGES` de `sync.py` (avec
`langue_source="en"`), `PRECACHE` de `sw.js` et `sitemap.xml`. La publication ne
voit que deux protos et deux sorties — le sens de la traduction ne la regarde
pas.

Ce qui rend le script tenable, c'est qu'il ne traduit presque rien. Le gabarit du
site — navigation, pied de page, filtres, progression, boutons — existe déjà en
français dans les neuf autres protos, relu et en ligne : il est **retrouvé**, par
deux appariements, exactement comme `traduire-pages.mjs` retrouve l'anglais.

- les paires `e-*.html` / `en-*.html`, parallèles ligne à ligne — textes,
  attributs **et chaînes littérales du JS**, d'où viennent « Fermer le menu » ou
  « Bande-annonce » ;
- les paires `data-*.js` / `data-*-en.js`, appariées par chemin de clé, qui
  rendent les 112 libellés de `CG.t`.

1 686 textes retrouvés, 254 sous-items sortis d'un gabarit (« Season 6 Episodes
1-4 » → « Saison 6 Épisodes 1-4 »), et **120 phrases écrites** : les titres repris
de l'exploitation française, les huit ères, les trente réponses de FAQ, les neuf
bandeaux, les badges. Elles vivent dans `_proto/traductions-startrek.mjs`.

Six points qui ont coûté quelque chose :

- **Le `\n` des réponses de FAQ.** La clé du lexique est resserrée sur une ligne,
  donc le saut de paragraphe ne peut venir que de la traduction. Sans lui, la
  réponse sort en un seul pavé. Le script compte les sauts des deux côtés.
- **Le nombre de lignes.** Une phrase tient sur trois lignes en anglais et sur une
  en français ; `reflow()` la répartit sur le même nombre de lignes, sans quoi
  `py sync.py check` verrait les deux versions désalignées.
- **Le scanner de chaînes doit connaître les expressions régulières.** `esc()`
  teste `/["&<>]/g` : un scanner qui prend ce `"` pour une ouverture de chaîne
  repart en plein code et rend des fragments qui n'en sont pas.
- **L'accroche de la page est un bloc de HTML de quatre mille signes.** Elle se
  traduit nœud de texte par nœud de texte — ses intitulés sont ceux des quatre
  autres univers, déjà écrits.
- **L'espace du bord appartient au gabarit, pas au libellé.** La clé du lexique
  est resserrée par `net()`, donc la traduction revient rognée : `' watched'` et
  `' in total'` ressortaient collés au nombre qui les précède, et les huit bandes
  d'ère annonçaient « ÈRE2 / 8 », « 0 / 8VUES », « 68 H 31AU TOTAL ». La branche
  JS retrouve maintenant les bords de la chaîne d'origine, comme le faisait déjà
  la branche HTML avec `tete` et `queue`. Rien dans la console, rien au rapport :
  seule la page le disait.
- **La ponctuation française du deux-points.** Les titres restés anglais —
  Discovery, Picard, Voyager, Deep Space Nine… — étaient déclarés identiques, et
  la page écrivait donc « Star Trek : La Nouvelle Génération » deux lignes
  au-dessus de « Star Trek: Voyager ». Le nom ne se traduit pas, la ponctuation
  si : les quatre autres univers n'ont pas un seul deux-points collé. Ces titres
  sont passés aux traductions, avec l'espace. `Star trek: Lower Decks` est une
  coquille de la source anglaise, corrigée côté français seulement.

`en-startrek.html` est en **LF**, contrairement aux autres protos qui sont en CRLF.

### Ce que le Dossier contient, comparé à Wookieepedia

Le Dossier n'était relu contre rien : son premier jet vient de la prod d'avant la
refonte, et les œuvres n'y entrent qu'à mesure qu'on les remarque. **Le 5 novembre
2026, la comparaison avec la « Timeline of canon media » a trouvé deux trous** —
*Jedi Knights* et *Vague de Terreur 1-4*, sortis en 2025 —, et Niko a fait entrer
deux mangas : *La Haute République : Un Équilibre Fragile* (quatre tomes, Prologue,
Prémonition) et *Path of the Lightsaber 1*. Un manga reste `k:"comic"`, avec
`note:"Manga"`. **Les adaptations d'œuvres déjà au guide n'y entrent pas** (*The Book
of Boba Fett*, les mangas de *The Mandalorian* et de *Fallen Order*), ni *Beyond
Victory*, qui accompagne un jeu en réalité virtuelle, ni les one-shots sans histoire
— *Life Day*, *Tales from the Rancor Pit*, *Tales from the Death Star*, l'annuel
*Jaxxon*, *Journey to Danger!* : tranché par Niko le même jour, ne pas les reproposer.

**L'ordre écrit par Wookieepedia n'est pas celui du Dossier.** Niko a placé *Vague de
Terreur* en 23 BBY, juste avant l'Épisode II, là où le wiki dit « By 21 BBY », et
coupé *Jedi Knights* autour du Free Comic Book Day 2025 : le wiki donne le rang d'une
œuvre, il ne tranche pas.

**Rattraper un oubli n'est pas une nouveauté** : aucune carte au journal pour ces
ajouts-là. Niko le redit le 5 novembre 2026, « les corrections c'est pas des
nouveautés ». Nouveautés ne porte que ce qui entre au guide parce que c'est neuf.
**Et le mois « À jour · … » ne bouge pas non plus**, ni sur la page ni sur la carte
de l'accueil : tranché par Niko le même jour.

Le titre français se cherche à la BnF, par le titre de la série en anglais : le
catalogue range *Jedi Knights* sous « Les gardiens de la République » et « Une voie
plus noble », *Tides of Terror* sous « Vague de terreur », *Precedent* sous
« Prologue ». Comparer au seul titre rend de faux manques : le Dossier écrivait « Saw
Guerrera », et une série rangée sous son nom français ne se retrouve pas toujours.

### Avatar, la seule exception

**La source d'Avatar est `_proto/data-avatar.js` lui-même, et il s'édite à la
main.** C'est le seul fichier de données du dépôt dans ce cas — les cinq autres
timelines descendent d'un proto français, les cinq chaînes inversées d'un proto
anglais.

`construire-avatar.mjs` et `spec-avatar.json` le bâtissaient, et ils ont été
**supprimés le 9 septembre 2026** : la refonte avait emporté les deux sources du
script — `avatar.html` à la racine, devenue la page produite, et `badges.js`,
supprimé avec les composants partagés. Il levait une `SyntaxError` en essayant de
lire du HTML comme un littéral JS, y compris en `--check` : c'était un contrôle
qui ment. La spec, elle, avait pris deux ajouts de retard — *Masters of the
Elements* (25 août 2026) et *Jet : Rebels and Rhinos* (9 septembre 2026) n'y
figurent pas. **Ne pas les rétablir depuis l'historique git**, comme
`dossier.py` : ils ne rendraient pas le fichier qui est en ligne.

`timeline-avatar-source.txt` reste — c'est le document de Niko, la prose dont
l'accroche de la page est tirée, pas un intermédiaire de production.

Avatar est le seul univers qu'il faut vraiment traduire. `avatar.html` à la racine
est encore la page française non traduite et `fr/avatar.html` n'existe pas : il n'y
a ni page à apparier ni entrée homologue à lire. Ses textes sont donc **écrits**,
et ils vivent dans `_proto/traductions-avatar.mjs`, à part des douze phrases de
`traduire.mjs` pour ne pas noyer celles-ci.

Le fichier a deux listes, et la distinction compte. `AVATAR_IDENTIQUES` entre au
lexique : ce sont les titres jamais traduits en français (les six *Chronicles of the
Avatar*, *Patterns in Time*, *An Avatar's Chronicle*), les repères de calendrier
« 483 BG », et les valeurs de données croisées en chemin. Rien n'y est écrit, donc
rien n'en repart à la relecture. `AVATAR_TRADUCTIONS` entre dans `TRAD`, où le
traducteur ne va qu'en dernier recours **et en consignant chaque emploi** : c'est ce
qui fait apparaître les 103 phrases dans `A-RELIRE-EN.md`. Les poser au lexique les
rendrait muettes.

Ce que la traduction fait tomber, et pourquoi. Les recueils « Les Héroïnes de la
Team Avatar » et « Feu et Trésor Familial » sont des éditions françaises : en
anglais, *Katara and the Pirate's Silver*, *Suki, Alone* et les autres ont paru
chacune de leur côté, et le titre reste donc seul, sans préfixe qui n'existe pas.
La phrase « VF dans le recueil… » tombe pour la même raison que le badge VO. Les
recueils qui existent des deux côtés restent : « Aussi disponible dans le recueil
Team Avatar Tales » devient « Also available in the Team Avatar Tales collection ».

Deux points de vigilance propres à cet univers. Le champ `ol` porte la requête
OpenLibrary d'un roman — `q` cherché, `inc` exigé, `exc` écarté ; il est dans
`TECHNIQUES`, exactement pour la raison qui vaut aux arguments du DOM. Et faute de
prod à qui se comparer, le garde-fou du champ resté français regarde le français
lui-même : une chaîne rendue à l'identique alors qu'elle porte un accent ou un mot
de liaison français n'a pas été traduite, elle est passée au travers.

### Le proto fait foi, pas la prod

**C'est la règle la plus importante, et celle qui a été apprise le plus cher.**

Le raisonnement de départ — « le proto vient de la prod, donc l'anglais existe
déjà » — était vrai le jour de l'extraction, et faux ensuite. Les protos français
continuent d'être corrigés : un titre raccourci, une FAQ réécrite, un `~` retiré
d'une date. La prod anglaise, elle, garde l'ancienne version. La reprendre
réintroduit en anglais ce que la correction avait retiré, et **sans rien signaler**.

Le script lit donc les trois versions : le proto français, la prod française et la
prod anglaise. La prod française sert de témoin de fraîcheur — quand le proto ne dit
plus ce qu'elle dit, la valeur anglaise ne traduit plus rien et n'est pas reprise.

Deux suites possibles, dans cet ordre :

- **La coupe se rejoue.** Le proto a raccourci « The Clone Wars — 22 BBY » en « The
  Clone Wars », la date étant affichée à part. Quand le proto est exactement le début
  du titre de la prod, on coupe l'anglais au même séparateur. Rien n'est traduit, on
  applique une opération que le français a déjà faite. Quinze titres Star Wars.
- **Sinon, la phrase part en relecture.** Les FAQ de Doctor Strange et de
  Thunderbolts* avaient été réécrites : la version anglaise en ligne racontait autre
  chose. Elles sont traduites et signalées avec la mention « corrigé depuis la prod ».

### Apparier par identifiant, et par rang seulement à défaut

Les 63 repères écran du Dossier n'ont pas d'`id`. Indexés par identifiant, ils
tombaient tous sur la clé `undefined` et le dernier écrasait les 62 autres : les
63 repères annonçaient « Episode IX: The Rise of Skywalker ».

Le rang, qui a corrigé ça, avait son propre défaut : il suppose que les trois
versions listent exactement les mêmes items. **Une entrée ajoutée au proto
décalait alors tout ce qui la suit dans son ère**, et chaque item recevait le texte
anglais de son voisin de gauche — 533 entrées justes la veille, fausses le
lendemain, sans une ligne dans la console. Corrigé le 13 août 2026, en ajoutant
*The Fall of Kylo Ren 1-5*.

Les 533 identifiants sont uniques dans les trois versions : ils **apparient
exactement**, et une entrée neuve n'a pas d'homologue, ce qui est la bonne réponse
— elle part en relecture, et le script la nomme. Les repères écran, eux,
s'apparient par leur rang **parmi les écrans**, que l'ajout d'une entrée ne déplace
pas.

Un garde-fou en découle : si le français a 63 titres distincts et l'anglais un seul,
ce n'est pas une traduction, c'est un appariement qui a raté. Le script compare la
variété des valeurs des deux côtés — aucun contrôle de clés ne voit ça.

### Renommer un libellé : le lexique rend l'ancien nom

**C'est le piège du renommage, et il ne se voit qu'à l'écran.** Les deux scripts
retrouvent l'anglais par appariement — `traduire-pages.mjs` ligne à ligne avec la
prod, `traduire.mjs` clé par clé. Renommer un libellé dans le proto français leur
apprend donc « nouveau nom français » → **ancien nom anglais**, et la page anglaise
garde l'ancien nom. Aucun compteur ne bouge : la clé *est* traduite, elle l'est
juste vers ce qu'on venait de retirer.

Au renommage d'« Avatar » en « Avatar Legends », le 18 août 2026, la mention légale
a suivi — sa ligne avait changé, l'appariement a décroché — mais le menu, le tiroir,
le pied de page, la tuile d'accueil et `NAMES` sont restés en « Avatar » côté
anglais. Le rapport annonçait « complet, 0 sans traduction ».

Deux garde-fous, un par script, et il faut nourrir les deux :

- `traduire-pages.mjs` — la clé est retirée du lexique (`table.delete`) juste avant
  `indexeCasse()`, puis déclarée dans `identiques`.
- `traduire.mjs` — `RENOMMES` porte `ancien → nouveau`. Le nouveau nom ne s'apprend
  plus (`Lexique.ajoute`) et ne se cherche plus (`valeur`, avant le témoin de
  fraîcheur, sinon il ressort « sans traduction » à chaque passage).

**`CG.t` n'est pas traduit clé par clé.** Quand la prod anglaise porte la clé, sa
valeur est reprise telle quelle — c'est le principe même du « retrouver plutôt que
traduire ». Corriger la phrase française ne change donc rien à l'anglaise, et le
rapport reste propre : la clé *est* renseignée. C'est ce qui est arrivé à `legal3`,
la mention légale des données, qui énumérait quatre univers ; le 18 août 2026 elle
passe à six, et quatre univers sur cinq gardaient l'ancienne. `rejoueRenommages()`
applique donc `PERIMES` — la phrase anglaise périmée en clé — aux trois sorties
`CG`. Avatar n'y entre pas : sans prod anglaise il n'a rien à reprendre, sa phrase
est écrite dans `traductions-avatar.mjs`.

`legal3` n'est affiché nulle part, le pied de page portant son propre texte. Ce
n'est pas une raison de le laisser faux : une donnée périmée qui traîne finit par
ressortir, et c'est le seul endroit du dépôt qui comptait encore quatre univers.

**`PERIMES` s'applique aussi à `refEn` dans `valeur()` depuis le 5 septembre
2026**, et plus seulement aux trois sorties `CG`. Le champ `subtitle` du
descripteur d'univers a le même défaut sans passer par `rejoueRenommages()` : il
se reprend de la prod anglaise en bloc, et corriger le français seul laissait Star
Wars en « Canon Timeline » et Marvel en « Optimized Multiverse Timeline » quand la
pastille du h1 a changé de libellé. **Le témoin de fraîcheur ne le rattrape pas** —
il ne joue que si la prod française porte la clé (`typeof refFr === 'string'`), et
le descripteur d'univers n'y est pas apparié : `refFr` vaut `undefined`, donc rien
ne paraît périmé et la valeur anglaise passe telle quelle. Une entrée de
`TRADUCTIONS` ne suffit pas non plus, `refEn` étant lu avant elle. DC et Avatar
s'écrivent, eux, la prod n'ayant pas leur clé.

Les deux scripts inverses ont leur propre liste : `ST_IDENTIQUES` pour Star Trek,
et pour The Walking Dead la valeur doit être corrigée dans sa source anglaise
(`data-twd-en.js`), sans quoi le français hérite de l'ancien nom.

**Le contrôle est le même des deux côtés** : compter le nouveau nom dans la page
française et dans l'anglaise, et exiger le même chiffre. Un écart, c'est
l'appariement qui a rendu l'ancien.

### Un décompte qui bouge ne doit pas faire tomber sa phrase

« 533 entrées · 63 repères à l'écran » est au lexique parce que la prod l'écrivait
ainsi des deux côtés. Ajoutez une entrée, le proto écrit 534, et la clé ne
correspond plus à rien : la phrase ressort **en français sur la page anglaise**.
Rien dans la console, rien qui alerte à l'écran — seul le compteur « sans
traduction » du rapport bouge, et il faut le lire.

`traduire-pages.mjs` indexe donc aussi les phrases **avec leurs nombres remplacés
par un jeton**, le lexique comme les traductions écrites. Deux garde-fous : le
gabarit doit désigner un seul gabarit anglais — sinon on ne sait pas lequel, et on
renonce —, et les deux côtés doivent porter autant de nombres. Ce sont bien des
gabarits qui sont comparés, pas les phrases : « 121 / 121 affichées » et « 69 / 69
affichées » sont deux traductions écrites pour un seul et même moule.

Rien de neuf n'est traduit là : on réapplique une traduction déjà relue à une
phrase dont seul un chiffre a bougé. Ce qui change vraiment de mots — « à jour ·
juillet 2026 » devenu « août 2026 » — reste à écrire à la main.

**Les décomptes de l'accueil, des Dossiers et du Dossier se recalculent à la
publication**, depuis le 1er octobre 2026, par `_proto/decomptes.mjs` : les
douze `data-total` et leur ligne « 0 / 62 · 6 stations », `total` de la
table `U`, la table `E` (noms d'ères et comptes), « 79 stations, 1 029
arrêts », le HUD et « 12 univers · 536 au dossier » ; côté Dossiers,
`data-total`, la carte, la bande, le HUD, `TOTAL` et les comptes de `E` ;
côté Dossier, `s-tot`, `fcount`, `k-tot`, `k-left` et, depuis le 5 novembre 2026,
les quatre cases de sa bande (romans, jeunesse, comics, audio). `publier.mjs` les pose
dans les deux langues, et `node _proto/decomptes.mjs` dit ce qui a dérivé
dans les protos (`--ecrire` corrige les protos français, puis
`traduire-pages.mjs`).

**Les pages de timeline aussi, depuis le 22 décembre 2026** (`timeline()`) :
bande du premier écran, « N / N affichées », HUD et billet. Leur JS les réécrit
au chargement, donc un chiffre périmé ne se voyait pas à l'écran, mais c'est le
HTML servi que lisent les moteurs : quatorze pages sur vingt étaient fausses
(« 63 arrêts » pour 78, « 0 » pour Pokémon). `verifier.mjs` compare désormais
le servi et l'écrit. Un compteur qui réunit plusieurs types s'inscrit dans
`TYPES_DE`. **Les descriptions de `seo.json`, elles, restent à la main** : un
média ajouté y change le nombre s'il est cité (cinq étaient en retard).

Un arrêt est **toute entrée qui n'est ni `separator` ni `note`** — c'est ce
qui redonnait exactement les douze cartes —, et une œuvre du Dossier un item
`kind:'it'`. Trois choses restent à la main, et c'est voulu : **les dates de
départ de `E`**, choisies (2063 pour un 21e siècle qui ne porte qu'une note),
gardées par ère, une ère neuve recevant la date de sa première entrée ;
**le mois « À jour · … »**, éditorial ; et **les nombres en toutes lettres** —
« Douze lignes », « Douze chronologies » —, qui ne bougent qu'à l'ajout d'un
univers et sont dans sa checklist. Un motif qui ne trouve plus sa cible
fait sortir la publication en erreur. Le reste est calculé au chargement. Le rail des ères du Dossier divisait par 533 en dur : il divise
maintenant par `ALL.length`, sinon la progression n'atteint jamais 100 %.

### Les quatre garde-fous, et pourquoi ils existent

Chacun est né d'un bug qui n'avait **rien cassé** — le fichier se chargeait, la
console restait vide, et la page était fausse. C'est le mode de défaillance propre
à ce travail : ne pas se fier à « ça marche ».

**Les clés, une par une.** `traduire.mjs` compare la sortie anglaise au proto
français clé par clé. La sérialisation du Dossier n'écrivait que `eras` et jetait
`intro` : la page affichait « undefined » en gros à la place de son accroche. Celle
des timelines ne gardait que `title` et `entries`, perdant les `zone`, `branch` et
`hint` dont DC tire ses deux colonnes — la page s'affichait, à plat.

**Le champ resté français.** Un champ dont *toutes* les valeurs sont identiques
d'une langue à l'autre n'a pas été traduit. `faq.comment` et `faq.postcredits`
étaient français dans les 121 entrées Marvel parce qu'ils ne figuraient pas dans la
liste blanche des champs textuels — 238 réponses, et rien ne le disait.

**Liste noire plutôt que liste blanche.** C'est la leçon du point précédent : une
liste blanche rate mécaniquement ce qu'elle ne connaît pas. On traduit désormais
tout ce qui n'est pas explicitement technique, et les clés inconnues sont signalées.

**Les arguments du DOM ne se traduisent jamais.** `getElementById('note')` était
devenu `getElementById('rating')`, « Note » figurant au lexique. Le script levait
une exception, le `catch` de la page l'avalait, et « À venir » annonçait « le radar
n'a pas pu être chargé » sans une ligne dans la console.

### Ce que la traduction ne voit pas : les regex et les sélecteurs

Trois divergences se sont glissées là où le script ne regarde pas, parce que ce ne
sont ni des chaînes affichées ni des clés de données.

**Un regex qui teste un mot français.** `subs()` groupait les sous-items quand ils
commençaient tous par « Saison N » ; en anglais ils s'écrivent « Season N », le test
échouait et la page empilait ce que le français mettait côte à côte. Les dix saisons
de Smallville tenaient sur une bande d'un côté, sur dix lignes de l'autre. DC empile
désormais des deux côtés — c'est la disposition qui tient dans les deux langues.
Star Wars et Marvel gardent leurs arcs, avec un test bilingue **et insensible à la
casse** : l'anglais écrit « Season 7 Episode 9 », avec deux majuscules.

**Une clé ajoutée par la refonte, écrasée par la prod.** `window.CG` était recopié
tel quel depuis la page anglaise, ce qui perdait `groups` — les quatre branches DC
avec leurs couleurs et leurs identifiants. Le groupe « Branches » du panneau de
filtres s'affichait alors vide : un intitulé, aucun bouton. Le CG du proto est
maintenant *traduit*, jamais remplacé.

**Un échappement qui n'est pas le même partout.** Chaque page a sa convention et le
proto français la respecte déjà : DC rend ses titres avec `esc()` et les stocke donc
en texte brut, le Dossier les injecte directement et les stocke échappés — d'où les
`L&#x27;Ère` de ses items, qui sont normaux. Les pages de prod, elles, échappent
partout : recopier leur valeur telle quelle donnait `Superman &amp; Lois` dans les
données DC, que la page ré-échappait, et l'écran affichait l'entité en toutes
lettres. L'anglais suit maintenant l'échappement du français, champ par champ.

**Un code de langue pris pour un mot.** `'fr'` et `'en'` sont au lexique — la page
française pose `otherFlag:"en"`, l'anglaise `"fr"`, et l'appariement en tire
« en » → « fr ». Appliqué à du code, ça **retourne le test** : le badge VO de la
page Avatar était protégé par `T.lang!=='en'`, devenu `T.lang!=='fr'`, vrai en
anglais — et le badge s'affichait sur les vingt entrées où le français le pose.
Rien dans la console, rien au rapport. `traduire-pages.mjs` ne traduit désormais
jamais une chaîne qui vaut exactement `fr` ou `en`.

**Un sélecteur d'élément trop large.** `header{position:sticky;top:0;z-index:60}`
visait tous les `<header>`, or les têtes de colonnes DC en sont. « SUPERMAN
ORIGINS » venait donc se coller par-dessus le menu et la légende au défilement. La
règle est passée à `body>header`. Seul DC avait des `<header>` imbriqués.

### Vérifier au navigateur, pas dans le fichier

Lire le HTML ne suffit pas : la moitié des textes sont écrits par le JS au
chargement, et les fiches, FAQ et panneaux sont repliés. Une vérification sérieuse
déplie tout — `details.open = true`, un clic sur chaque entrée — avant de relever le
français résiduel. Chercher des accents ne suffit pas non plus : « Continuer »,
« univers » et « Ouvrir » n'en portent pas.

### Les quatre pièges de la traduction automatique

Chacun a été rencontré, et chacun a coûté un bug silencieux.

**Ne jamais traduire l'argument d'une API du DOM.** « Note » est au lexique parce
qu'une fiche de film affiche une note, rendue par « Rating » ; `getElementById('note')`
est donc devenu `getElementById('rating')`, qui ne trouve plus rien. Le `catch` de la
page avalait l'exception et « À venir » affichait « le radar n'a pas pu être chargé »
sans une ligne dans la console. Le script regarde maintenant ce qui précède la chaîne.

**Les tables de correspondance sont des données, pas des libellés.** `MATCH`, dans
`e-a-venir.html`, cherche « livre », « série », « épisode » dans `radar.json`, lequel
reste français dans les deux langues puisque c'est le même fichier qui alimente les
deux pages. La zone est encadrée par `i18n-off` / `i18n-on`, que le script respecte.

**Les commentaires français sont pleins d'apostrophes.** Un regex qui cherche des
chaînes littérales prend le `'` de « l'événement » pour un délimiteur et découpe la
prose n'importe où. Le script parcourt le JS caractère par caractère en suivant son
état réel — code, chaîne, gabarit, commentaire.

**L'anglais n'accorde qu'une fois.** « 31 sorties affichées » porte deux `s`,
« 31 releases shown » un seul : une substitution mot à mot rendait « showns ». Ces
gabarits sont réécrits en entier dans `EXPRESSIONS`, et le script s'arrête si l'un
d'eux ne se retrouve plus dans le proto.

### Le radar est commun, les dates ne le sont pas

`e-a-venir.html` lit `radar.json`, un fichier unique qui sert les deux langues. La
page décide donc elle-même de ce qu'elle en montre, comme `cg-upcoming.js` le fait
en production : `var FR = document.documentElement.lang !== 'en'`, et trois fonctions
en dépendent.

- `iso()` — la date de coupure. `radar.py` écrit la sortie **US** dans `date_sort` et
  la **française** dans `date_sort_fr` ; chaque langue s'arrête à la sienne, jour J
  compris. Batman: Knightfall sort le 23/06 en France et le 25/08 aux États-Unis :
  il quitte « À venir » le 24/06 et « Upcoming » le 26/08. Prendre la date française
  sur la page anglaise faisait disparaître le film deux mois trop tôt.
- `dateTxt()` — `date_txt` et `date_txt_fr` sont **tous deux** en JJ/MM/AAAA, y
  compris la sortie américaine. La page anglaise reformate donc depuis `date_sort` :
  « August 12, 2026 ».
- `titleOf()` — `title_fr` ne vaut que pour le français ; l'anglais veut toujours le
  titre d'origine.

Ces trois fonctions, ainsi que les tableaux `MOIS` et `JOURS`, sont encadrées par
`i18n-off` / `i18n-on` : la traduction automatique n'a rien à y faire, elle ne
saurait pas garder les deux versions côte à côte.

### Deux écarts assumés entre les deux langues

Le badge **VO** ne s'affiche pas en anglais : il signale l'absence de version
française, information sans objet pour qui lit justement l'anglais. C'est déjà le
choix de la prod, où `deep-dives/star-wars.html` ne le pose nulle part. La règle
vaut partout où le badge apparaît : le Dossier et le journal des Nouveautés, qui
le posait sur la carte de Legacy. Les deux sont neutralisés par une entrée
`EXPRESSIONS` de `traduire-pages.mjs`, pas par une retouche du proto français —
c'est la même donnée `vo` qui sert les deux langues.

La **bande-annonce** ne se replie que dans un sens. Sans trailer dans la langue de
la page, la fiche complète en anglais, et en anglais seulement : une bande-annonce
française n'a rien à faire sur la page anglaise. Le repli ne joue donc que depuis
le français — ne pas le rendre symétrique.

Reste le cas où TMDB n'a pas de trailer du tout : la série *Avatar : Le Dernier
Maître de l'Air* (`tv/246`) n'a en anglais qu'un « Opening Credits », son seul
trailer étant la bande-annonce DVD française. **À défaut de bande-annonce, on
prend le générique** — il montre la série, il fait le même travail. Le bouton
garde son libellé. `Opening Credits` est une valeur de l'API TMDB, comparée au
champ `type` de la réponse : elle est déclarée identique dans
`traduire-pages.mjs`, comme les arguments du DOM, sinon la comparaison ne
trouverait plus rien du côté anglais.

Le compte à rebours du radar passe de **« J‑8 » à « D‑8 »** : J comme Jour, D comme
Day, et « D‑Day moins N » se dit en anglais. `CG.t.inDays` écrit « in {n} d » sur le
site en ligne, mais c'est une phrase là où la pastille est un signe — elle casserait
le bloc de Big Shoulders 900 qui fait l'effet de la carte. Ne pas y remettre « T‑8 » :
le « T‑minus » des lancements se compte en secondes, pas en jours.

**Les deux derniers jours, le compteur n'est plus un signe mais un mot**, et un
mot ne tient pas dans la place d'un signe : « AUJOURD’HUI » fait onze caractères
contre trois. La classe `mot`, posée par le JS quand il reste un jour ou moins,
répare trois choses d'un coup — le cadran du bloc « Prochaine » descend de 72 à
44 px, « avant la sortie » disparaît (la phrase ne dit rien de plus, et « demain
avant la sortie » se lit mal), et sur mobile `.hd:has(.cd.mot) .txt` rend au
titre sa ligne entière. Ce dernier repli existait déjà en intention — `.cd` porte
`order:3` depuis toujours — mais il ne se déclenchait jamais : `.txt` a
`min-width:0` et se comprimait au lieu de passer à la ligne, réduisant « Star
Trek: Strange New Worlds » à 97 px. Il n'est forcé que pour la classe `mot` :
sous les quarante cartes, une ligne de plus chacune coûterait un écran entier.

`classList.\w+` figure dans les arguments techniques de `traduire-pages.mjs` :
`classList.toggle('mot', …)` traverse donc la traduction sans que « mot » soit
pris pour un libellé. La même chaîne écrite en dur dans une concaténation de
`class="…"`, elle, n'est protégée par rien — vérifier après génération qu'elle
est encore là, comme pour tout sélecteur.

`e-app.js` est **bilingue dans un seul fichier**, sur le modèle de `pwa.js` : il lit
`documentElement.lang`. Deux jumeaux se seraient désynchronisés à la première
retouche du CSS, qui est commun.
