## Ce qui est tranché, et ne revient pas

- **Pas de `content-visibility:auto` sur les lignes de timeline.** Mesuré le
  5 septembre 2026, puis écarté. Le gain est réel sur le papier — la
  disposition complète du Dossier passe de 54 à 9,5 ms —, mais **il casse
  tout saut vers un identifiant** : hors écran, une ligne prend la hauteur
  de `contain-intrinsic-size` au lieu de la sienne, la page annonce 65 000 px
  au lieu de 133 820, et un `scrollIntoView()` vers la 430ᵉ entrée du Dossier
  atterrit à **51 892 px de sa cible**. Or « Reprendre », l'ancre de l'URL et
  les badges visent tous un identifiant.

  Et la lenteur qu'il corrigeait n'existe pas : une frappe dans la recherche
  coûte 4 à 14 ms au Dossier (535 lignes) et 8 ms chez DC (147 lignes sur
  quatre colonnes), pour un `DOMContentLoaded` à 170 ms. Les 54 ms étaient une
  disposition forcée à la main, que rien ne déclenche à ce prix dans l'usage.

  Le repli par élément ne sauve rien non plus : la containment de peinture
  vaut **aussi quand l'élément est à l'écran**, et elle rognerait le
  `transform:translate(-3px,-3px)` de `.bu-card:hover` et l'infobulle
  « Lien copié » de `.dr-link.ok::after`, qui déborde sous sa ligne. Ne pas le
  reproposer sans une lenteur mesurée, et sans une réponse au saut d'ancre.
- **Le visiteur ne réordonne pas la timeline.** Tranché par Niko le 1er
  septembre 2026, à la première demande venue des courriers. Il peut ajouter
  ce qui manque et choisir où son ajout se place — c'est le champ « Juste
  après » —, mais les entrées du guide restent où elles sont.

  La raison n'est pas le coût : réutiliser le select « Juste après » pour un
  bouton « Déplacer » aurait tenu en quatre heures, `e-perso.js` manipulant
  déjà `D.eras` avant le rendu. C'est que **les ères et les badges tiennent
  à l'ordre**. Six badges Star Wars et un badge Marvel portent
  `trigger:"last"` et se débloquent sur la **dernière entrée d'une ère** :
  sortir celle qui y était, ou en pousser une autre à sa place, change quel
  badge tombe et quand — sans erreur, sans message. Les bannières d'ère et
  les notes de placement (« ne pas regarder avant… ») supposent le même
  ordre.

  Le glisser-déposer, lui, n'a jamais été sur la table : trois à quatre
  jours pour 248 entrées réparties en sections, des cartes qui se déplient,
  et un conflit avec le défilement sur mobile.

  La suite est ailleurs — **un outil pour se construire sa propre timeline**,
  où l'ordre, les ères et les repères seraient à celui qui la fait. Voir
  « Ce qui reste à faire ». Ne pas reproposer le déplacement dans les huit
  guides en attendant : ce serait cet outil-là, en moins bien, et au prix de
  la cohérence de ceux-ci.

- **« Reprendre » mène à l'arrêt écrit sur le billet, et nulle part ailleurs.**
  Tranché par Niko le 23 décembre 2026 ; remplace la règle du 26 août (« la dernière
  entrée vue »), qui menait au bas de la page dès que la dernière œuvre était cochée,
  pendant que le billet annonçait autre chose. L'arrêt : l'œuvre qui **suit la dernière
  cochée** ; si la dernière de la page est cochée, **la première sautée** (« Arrêt
  manqué ») ; tout coché, le terminus. Une œuvre sautée en route ne ramène donc pas en
  arrière tant qu'il reste une suite. `dessine()` pose cet arrêt sur `#ticket`
  (`_arret`) et le clic de `#start` le lit : une seule réponse pour les deux. Les
  billets de l'accueil et des Dossiers annoncent sa station par `cg-arret`, posé par
  `e-app.js` à côté de `cg-train`.
- **Le véhicule voyage avec le lecteur**, au milieu de l'écran, le long de la ligne.
  Un essai le garait à la dernière œuvre cochée et le faisait rouler à chaque coche
  (Star Wars, 23 décembre 2026) : écarté par Niko, « le fait que le véhicule voyage
  avec nous c'est logique ».
- **`cg_last` est la timeline où l'on a coché en dernier, pas la dernière
  visitée.** Corrigé le 13 septembre 2026, sur un signalement de Niko : la
  barre de reprise de l'accueil « avait l'air d'en sortir un au hasard tous
  les x jours ». Les dix pages écrivaient la clé **au chargement** — ouvrir
  une page pour lire suffisait donc à faire changer la barre de monde, et
  rien ne le laissait voir. Elles ne l'écrivent plus qu'au clic d'une case,
  par `marque()`, appelé sur la ligne `save(); marque();` du gestionnaire de
  `[data-check]` — donc aussi sous le Maj + clic, qui rejoue de vrais clics.
  Pas dans `save()` : l'import et `bootBridge()` y passent, et un pont rejoué
  au chargement aurait reposé le même défaut par une autre porte.

  **Et la valeur doit être celle du `data-u` de l'accueil**, qui n'est pas
  toujours celle du stockage : DC Animation stocke sous `cg-proto-dcanim` et
  écrivait `{u:'dcanim'}` là où la case s'annonce `dcanimation`. Le filtre ne
  trouvait rien, la barre tombait dans son repli — « la plus avancée » — et
  DC Animation n'a jamais pu être reprise depuis sa publication, sans une
  ligne dans la console. Le repli, lui, reste juste : il sert au premier
  passage et à qui vient de terminer la timeline qu'il suivait, un univers à
  100 % quittant `running`. Le geste s'écrit dans les **dix sources** — les
  quatre protos français et les six protos anglais des chaînes inversées.
- **Les deux dates d'Assassin's Creed se lisent côte à côte, sous le
  titre, à toute largeur, et l'absence de présent ne s'écrit pas.**
  Tranché par Niko le 26 août 2026. La grande date en or est celle du
  présent, le cadre rouge « Souvenirs » celle du passé : séparées sur deux
  lignes, elles n'ont plus l'air d'un couple. La colonne de texte tombait à
  100 px sur un téléphone — la vignette en prenait 128 — et le cadre, qui
  ne se coupe pas, passait donc sous le grand nombre quand il ne débordait
  pas de la carte.

  Trois gestes sous 560 px, et **la bande reste où elle a toujours été** :
  la vignette devient fluide (`clamp(64px,23vw,96px)`), les corps se
  resserrent d'un cran de plus sous 400 px, et **le mot « Souvenirs »
  quitte le cadre** — une quarantaine de pixels pour redire ce que le rouge
  dit déjà, là où la date entière en fait soixante. Le cadre garde l'encre
  des souvenirs et l'or reste au présent : les deux se distinguent à la
  couleur, comme partout ailleurs sur la page. Le libellé revient au-dessus
  de 560 px. Le pire couple du guide — « 1998-2000 » et « 1888-1918 », les
  deux dates de *The Fall* — s'arrête alors à 34 px du chevron sur un écran
  de 375 px, à 61 px sur 430.

  Deux choses à ne pas défaire. **`white-space:nowrap` sur `.bu-meta .d`
  n'est pas une précaution** : « 1998-2000 » se coupe au tiret, et *The
  Fall* écrivait « 1998- » puis « 2000 » sous lui-même, le cadre à côté du
  premier morceau. Deux dates d'intervalle dans le guide, une seule tombait
  dessus. Et **ne pas remettre `flex-wrap:wrap` sur `.bu-meta` en mobile**,
  c'est ce qui faisait tomber le cadre à la ligne.

  Le `—` qui tenait la place du présent a disparu de partout, mobile
  comme bureau : 27 des 111 entrées n'en ont pas, et un tiret se lit comme
  une donnée manquante là où il n'y a rien à manquer — c'est déjà la règle
  du cadre « Souvenirs », qui ne se pose que si la date existe.
- **Une date de timeline ne se traduit jamais, et « BC » reste « BC ».**
  Tranché par Niko le 25 août 2026, et la règle vaut pour **toutes** les
  timelines, pas seulement Assassin's Creed. Une date est un repère qu'on lit
  d'un coup d'œil et qu'on compare d'une page à l'autre, pas une phrase :
  « 49-43 BC » se lit pareil dans les deux langues, « 49-43 av. J.-C. » allonge
  la pastille sans rien apprendre à personne. C'est déjà ce que font « BBY »
  chez Star Wars et « BG » chez Avatar Legends — à cette différence près que
  ceux-là sont des unités inventées, alors que « BC » a un équivalent français
  et que la tentation de le poser revient. Le champ `date` est donc dans
  `IDENTIQUES_PAR_CHAMP` de chaque script de traduction, avec `present` là où
  il existe. Cela ne concerne que les dates : dans la prose d'un synopsis,
  « le Vᵉ siècle av. J.-C. » reste du français.
- **Dragon Age n'entre pas au radar.** Tranché par Niko le 20 août 2026 : la
  saga est au point mort, rien n'est annoncé après *The Veilguard*. La raison
  technique tenait déjà — `radar.py` n'a aucune source pour les jeux, les DLC,
  les romans et les comics, et interroger EA ou BioWare par société ramènerait
  le catalogue EA entier — mais celle-ci suffit seule : un radar sans rien à
  annoncer est une colonne vide. L'accroche de « À venir », les deux `ogTitle`
  et les deux `desc` de `seo.json` continuent donc de n'énumérer que les six
  univers que le radar suit. Le pied de page, lui, en compte bien huit : c'est
  la liste des univers du site, pas celle du radar. Ne pas le reproposer tant
  qu'un jeu n'est pas daté.
- **Le visuel d'univers de Dragon Age est recadré, pas encadré.**
  `images/dragonage.webp` arrivait avec un encadrement doré à coins à encoches ;
  la case de l'accueil, en 20/9 et `object-fit:cover`, le rognait en haut et en
  bas mais le laissait voir à gauche et à droite. Le cadre est retiré du fichier
  (1733×907 → 1575×813), pas masqué par un `transform:scale()` posé sur un seul
  univers : le même fichier sert la case, la bannière de la page et l'`og:image`,
  et une règle de zoom aurait eu à coexister avec celui du survol. **La leçon
  vaut pour tout visuel neuf** — un cadre, un filigrane ou une marge dans la
  source se voit dans la case, et ça se corrige dans l'image.
- **La bannière Star Trek reste en 576×324.** Elle est étirée sur la case pleine
  largeur de l'accueil et sur son propre bandeau, là où les autres univers ont
  1280 px ou plus. Il n'existe pas de source meilleure, et agrandir est pire que
  le défaut. Ne pas le reproposer.
- **Avatar Legends n'aura pas de table `RT`.** Ce n'est pas un oubli de
  `runtime.py` : sa timeline mêle comics et romans, qui n'ont pas de durée. Un
  compteur « temps restant » qui n'additionnerait qu'une partie des entrées
  mentirait sur le reste. Star Wars, Marvel et DC en ont une parce qu'elles sont
  presque entièrement à l'écran.
- **Les relectures sont faites, validées par Niko le 19 août 2026.** Les 120
  phrases françaises de Star Trek — titres de films, huit ères, trente réponses
  de FAQ, neuf bandeaux, badges — et les 257 phrases anglaises écrites, dont
  tout Avatar Legends, qui n'avait aucune page anglaise en prod à retrouver. Le
  reste du site n'a jamais été traduit, il a été retrouvé mot pour mot : il n'y
  a rien à relire là. `A-RELIRE-EN.md` n'est plus un document ouvert.
- **Pas de lignes de personnage.** Écartées par Niko le 17 décembre 2026, après un
  proto sur Star Wars : une barre « Suivre un personnage » (Ahsoka, Rex, Obi-Wan,
  Maul) qui ne gardait que les arrêts où il apparaît, épisodes compris, tirés des
  listes « Appearances » de Wookieepedia. Deux raisons : **ça spoile** (savoir
  qu'un personnage revient dans telle série, ou n'y revient plus, dit déjà
  l'histoire), et **le haut des pages est déjà chargé**, une barre de plus n'y a
  pas sa place. Ne pas le reproposer, ni sous une autre forme (filtre, page par
  personnage).
- **Le dessin est « Cinéma », tranché par Niko le 22 décembre 2026** après une dizaine de
  tours d'essais. Refusés, à ne pas reproposer : teinte ou bichromie sur une image, bandes de
  couleur sur l'accueil, défilement horizontal, écran coupé en deux, hauts de page Hublots,
  Départs, Billet, Jeu vidéo et Comic, plaque noire derrière les textes, repères en cartes ou à
  feuilleter, badges en jetons ronds, menu et réglages en plein écran blanc, pied de page aux
  dix-neuf lignes ou en long générique. Plus de bouton « remonter en haut ».
- **En haut d'une page, on ne retire aucune fonction** (plan, chiffres, voies, itinéraire,
  billet) : seul le dessin change. **Le guide se lit à même la page**, jamais derrière un bouton.
- **Tout composant neuf doit tenir à trente univers.**
