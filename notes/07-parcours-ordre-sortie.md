## Les parcours

Star Wars et Marvel ont deux ordres de lecture depuis la refonte, Dragon Age
un troisième depuis le **26 août 2026**, Avatar Legends un quatrième depuis le
**9 septembre 2026**, Jurassic World un cinquième dès sa publication le
**11 septembre 2026** : la découverte, et la reprise. Star Wars et Marvel en
ont un **troisième depuis le 23 septembre 2026**, l'ordre de sortie — voir
plus bas. La
question se pose une fois à l'arrivée (`dialog.ask`), la bascule vit ensuite
sous le bouton d'entrée (`.par`), et le choix est retenu dans
`localStorage` sous `<clé de la page>-mode`. Le second ordre s'écrit dans
l'URL par un hash — `#rewatch` chez les deux premiers, **`#replay` chez
Dragon Age** : on y rejoue, on n'y revoit pas. La découverte reste le
parcours de base, sans hash : c'est le lien qu'on partage.

Le second ordre vit dans les données, à côté de `eras` : `erasRewatch` pour
Star Wars, Marvel et Avatar Legends, `erasReplay` pour Dragon Age. **Il ne recopie presque
aucune entrée** — chaque ligne est un `{ref:"<id>"}`, et `drop` retire ce
qui n'a plus lieu d'être une fois l'œuvre remise dans l'ordre du monde : le
repère `tags` du flashback, la FAQ « pourquoi ici », la note de placement de
Leliana's Song. Chez Dragon Age les cinq ères ne sont pas répétées non plus
— `resolve()` les reprend par leur rang. `ref`, `drop` et `covers` sont dans
`TECHNIQUES` de `traduire-dragonage.mjs` : « tags » ou « faq.read » traduits
ne retireraient plus rien.

Quatre choses à savoir :

- **Une entrée ajoutée à `eras` ne paraît pas dans le second parcours.**
  Elle n'y a pas de `ref`, et rien ne le signale : la page se charge, la
  console reste vide, et l'œuvre manque à qui rejoue. C'est le contrôle à
  faire à chaque ajout.
- **Dragon Age n'a qu'un seul `covers`, et il recolle Origins.** Leliana's
  Song passait entre `da-origins-2` et `da-origins-3` ; le flashback remonté
  au début, les deux segments devenaient deux cartes identiques côte à côte.
  Le rejeu les remplace par `da-r-origins-mid`, qui les couvre tous les deux
  et porte sa propre note, « Early to endgame ». D'où **43 entrées en rejeu
  contre 44 en découverte** — `s-tot`, `fcount` et le HUD sont recalculés
  depuis `ALL`, il n'y a rien à corriger à la main.
- **Le pont de progression tient les deux sens.** `COVERS` / `COVERED`,
  `bridge()` au clic et `bootBridge()` au chargement et à l'import : cocher
  la carte recollée coche les deux segments, décocher l'un des deux la
  décoche. C'est ce qui garde les cinq badges vrais dans les deux parcours —
  `da_warden` nomme `da-origins-2` et `da-origins-3`, qui n'existent pas
  en rejeu. Pas de `markId()` en revanche : les badges de Dragon Age listent
  leurs entrées eux-mêmes (`trigger:"oeuvre"`), là où Star Wars nomme la
  dernière d'une ère.
- **Le seul texte d'`erasReplay` est cette note-là.** Tout le reste n'est
  qu'identifiants : une entrée du rejeu hérite de celle qu'elle référence,
  titre et résumé compris.

### Avatar Legends, le quatrième — l'ordre change d'ères, pas que d'entrées

Posé le 9 septembre 2026, avec le comic *Jet : Rebels and Rhinos*. C'est le
seul des quatre où **les ères elles-mêmes changent de place** : en découverte
on regarde la série d'abord (Livre 1, 2, 3, puis l'ère de Aang), et les trois
Avatars du passé — Yangchen, Kyoshi, Roku — viennent **après**, en flashback,
avant l'ère de Korra. En rejeu tout revient à sa date, donc à l'ordre
chronologique : Yangchen, Kyoshi, Roku, puis les trois Livres, Aang, Korra.
Les sept entrées de ces trois ères portent donc `tags:["flashback"]` dans
`eras`, et `drop:["tags"]` dans `erasRewatch`. **73 entrées en découverte,
72 en rejeu.**

**Une neuvième ère depuis le 10 octobre 2026 : « ÈRE DE PAVI & NISHA »**
(« THE PAVI & NISHA ERA »), nommée par Niko, en fin de timeline dans les
deux parcours. Elle porte la saison 1 d'*Avatar : Les Sept Refuges* —
*Avatar: Seven Havens* en anglais, le titre français étant celui de TMDB,
tranché par Niko le jour même —
(`avt-seven-havens-s1`, 399 AG, TMDB `tv/284833`). Une ère de plus se pose
à trois endroits de `e-avatar.html` : `--era9` (`#3d3a94`), une image dans
chacune des deux listes d'`ARTS` (`pavinisha.webp`), et rien d'autre —
`ENCRE` la numérote seule. Le plan du haut accorde « 1 arrêt » — sur les
treize pages à ligne depuis le même jour : The Walking Dead, Star Trek et
Jurassic World écrivaient « 1 arrêts » sur leurs stations à une seule œuvre. La saison 2
s'y ajoutera comme une entrée de plus, avec son `{ref}` dans `erasRewatch`.

Quatre choses à savoir :

- **Les huit encres d'ère se numérotent par le rejeu, pas par le rang à
  l'écran.** `--era1` à `--era8` suivent les nations — l'Eau en bleu, la
  Terre en vert, le Feu en orange —, et c'est l'ordre du monde, donc celui
  du rejeu. Numéroter par `i+1` donnait au Livre de l'Eau l'or de Yangchen
  dès que la découverte a changé d'ordre, et les deux parcours n'auraient
  pas donné la même couleur à la même ère. D'où la table `ENCRE`, bâtie sur
  `D.erasRewatch`. Rien à changer dans le CSS, et `--era3` reste ce que le
  voile du bandeau attend.
- **Cinq œuvres bougent en plus des trois ères.** *Jet : Rebels and Rhinos*
  (~95 AG) est en découverte un flashback posé après la saison 2 épisode 17,
  là où Jet meurt ; en rejeu il ouvre le Livre 1, cinq ans avant le réveil
  d'Aang. *Earth & Water* (~55 BG) quitte le Livre 3 pour l'ère de Roku. Et
  les trois comics qui ouvrent l'ère de Korra — *Amies pour la Vie*,
  *Skyscrapers*, *Weaver's Ball*, de ~158 à ~167 AG — passent en découverte
  **après le Livre 1 : L'Air**, la série les éclairant : ils y prennent
  `tags:["flashback"]`, et `drop:["tags"]` en rejeu, où ils reprennent la
  tête de l'ère. Dix-sept flashbacks en découverte.
- **Le seul `covers` recolle la saison 2.** Jet coupe le bloc
  `avt-s2e10-20` en `avt-s2e10-17` et `avt-s2e18-20` ; en rejeu rien ne
  s'intercale plus entre eux, et `avt-r-s2e10-20` les couvre tous les deux.
  C'est le même geste que `da-r-origins-mid`, et il explique l'écart de une
  entrée entre les deux parcours. Le badge « Maître de la Terre » vise
  désormais `avt-s2e18-20` — en rejeu cet identifiant n'existe pas, et c'est
  `bridge()` qui le coche.
- **`resolve()` reporte `group`.** Avatar est la seule timeline à deux
  niveaux de titre : ses trois Livres sont chapeautés par « GUERRE DE CENT
  ANS ». La version de Marvel ne garde que `title`, et le chapeau
  disparaissait du rejeu sans un mot.

### Jurassic World, le cinquième — les séries se coupent autour des films

Posé le 11 septembre 2026, bâti sur la page Star Wars (`en-starwars.html`),
dont il reprend la question, la bascule, le pont et le HUD en heures.
**13 entrées en découverte, 16 en rewatch.** En découverte, Camp Cretaceous
et Chaos Theory tombent chacune d'un bloc en flashback après leur film, et
The Evolution of Claire aussi, après Jurassic World. En rewatch tout reprend
sa date, et les deux séries **se coupent autour des films** : Camp
Cretaceous en trois (S1 É1-3, puis le film, puis S1 É4-8 en flashback et
S2-5), Chaos Theory en deux (S1-2, Dominion, S3-4 en flashback).

Deux choses à savoir :

- **C'est le geste inverse de `da-r-origins-mid`.** Là, le rejeu recolle
  deux entrées de découverte ; ici il en découpe une. Chaque morceau porte
  `covers:["jw-cc"]` et sa propre `rt`, exactement comme les
  `sw-r-tcw-20a` / `20b` de Star Wars : `bridge()` coche la série entière
  quand tous ses morceaux le sont, et cocher la série en découverte coche
  les morceaux. Rien à ajouter au moteur.
- **Le texte de Niko a d'abord oublié Claire en première vision**, corrigé
  le même jour. Elle a vécu une heure en `jw-r-claire`, entrée propre au
  rewatch, avec une exception dans `resolve()` pour l'accepter sans `ref`
  ni `covers` — retirée depuis. Une entrée qui n'existerait que dans le
  second parcours échappe à la recherche, au pré-rendu et au JSON-LD, qui
  ne lisent que `eras` : c'est à savoir le jour où le cas reviendra.

### L'ordre de sortie, le troisième parcours

Posé le **23 septembre 2026**, sur Star Wars puis sur Marvel, et publié le
même jour : les œuvres reprises **dans l'ordre où elles sont sorties**,
et non dans celui du monde. Star Wars en tire 39 entrées en quatre époques
— la trilogie originale, l'ère de la prélogie, le rachat par Disney, l'ère
Disney+ ; Marvel 109 en dix ères, qui sont ses phases. Le hash est
`#release`, les données `erasRelease`, à côté de `eras` et d'`erasRewatch`.

C'est le seul des trois qui ne tranche rien : la découverte et la reprise
sont des propositions éditoriales, l'ordre de sortie est un fait. Il répond
à une question que les deux autres ne posent pas — dans quel état les gens
ont-ils découvert la saga, et ce qu'ils savaient à chaque film.

**`MODES` fait foi partout.** Le hash, le choix retenu, la bascule : un mode
inconnu retombe sur la découverte plutôt que sur une page vide. Avant, trois
lignes se répondaient à distance — `location.hash==='#rewatch'`,
`if(MODE!=='rewatch') MODE='first'`, `m==='rewatch'` dans `vaVers` — et un
troisième parcours demandait de les retrouver toutes. `var MODES={rewatch:1,
release:1}` les remplace, et un quatrième n'y ajoute qu'une clé.

**Les trois accroches se masquent toutes, puis on rallume celle du
parcours.** Éteindre les deux autres par des `:not()` était l'endroit où
l'on oublie un cas, et un oubli montre deux accroches contradictoires sans
une ligne dans la console. **Chez Marvel le bloc doit venir APRÈS `.itag`**,
qui déclare `display:inline-flex` : à une classe chacun, c'est le dernier
écrit qui gagne, et posé plus haut le `display:none` ne masquait rien. Star
Wars y échappe par l'ordre de son CSS, pas par une règle.

Six choses à savoir :

- **L'année de sortie a son encadré, à côté de la date du monde.** C'est la
  disposition des deux dates d'Assassin's Creed, à l'encre de l'univers
  plutôt qu'à la sienne ; l'or reste au grand nombre. Le champ est `rel`, et
  **il n'existe que dans ce parcours** : les entrées des deux autres n'en
  ont pas, et un cadre vide se lirait comme une donnée manquante. Le repli
  est celui d'Assassin's Creed, payé une troisième fois — vignette fluide
  sous 560 px, le mot « Sortie » qui quitte le cadre, les corps resserrés
  sous 400, la vignette encore sous 360 pour Star Wars. Mesuré à 320 px sur
  les deux pages : rien ne déborde.
- **`drop` retire la FAQ « pourquoi le regarder ici », et rien d'autre par
  défaut.** Elle ne parle que du placement chronologique. « Quand ça se
  déroule » reste : c'est ce qui manque le plus quand on suit les sorties.
  Le repère `tags` du flashback tombe aussi, mais **entrée par entrée** :
  chez Marvel `tags` porte AUSSI la canonicité non confirmée des Agents du
  S.H.I.E.L.D. et d'Agent Carter, et un `drop:["tags"]` posé partout la
  ferait disparaître. Cinq entrées Marvel portent « flashback », seize
  portent « nc ».
- **Le pont de progression s'indexe par parcours.** `COVERS[id]` vaut
  `{p:parcours, d:[ids]}` et `COVERED[id]` est un objet par parcours. Sur
  une table commune, une entrée couverte des deux côtés — coupée par le
  rewatch et prise dans un bloc de l'ordre de sortie — ne se cochait plus :
  il aurait fallu en plus les moitiés d'un parcours qu'on ne lit pas. Rien
  dans la console, une coche qui ne prend pas.
- **La progression vit dans deux clés**, `KEY` pour les œuvres et `AKEY`
  pour les entrées de second parcours. L'accueil et l'export global comptent
  les clés du stockage sans avoir les données sous la main ; tant que tout
  vivait dans la même clé, il leur fallait deviner à la forme de
  l'identifiant si c'en était une œuvre, et l'ordre de sortie de Star Wars a
  suffi à les faire compter 119 %.
- **Les badges d'ère de Star Wars nomment eux-mêmes leur repère**,
  `idsRelease`, et portent un `descRelease`. Le rewatch a les mêmes ères que
  la découverte et s'y retrouve par leur rang ; l'ordre de sortie découpe
  des années et non des époques du monde, le rang ne veut plus rien dire.
  Marvel n'en a pas besoin : son seul badge `last` tombe sur Far From Home,
  qui clôt la Saga de l'Infini dans les trois parcours.
- **`resolve()` reporte l'en-tête entier de l'ère**, pas seulement son
  titre. Chez Marvel, `special` fait le segment et `saga` nomme l'ensemble ;
  ne recopier que `title` les perdait sans un mot. Même piège que le `group`
  d'Avatar, qui chapeaute ses Livres.

**Côté traduction**, `date` et `rel` passent par `identiques` dans
`creerTraducteur` : l'homologue anglais d'une entrée porte « 1 BBY – 0 ABY »
là où l'ordre de sortie porte « 1977 », et le reprendre annulerait la date
sans un mot. Les titres d'ères s'écrivent dans `TRADUCTIONS` — rien en prod
ne les porte —, sauf les six phases de Marvel, qui s'appellent « PHASE N ·
années » des deux côtés et entrent donc dans `TITRES_IDENTIQUES`. Les deux
segments, eux, gardent le titre qu'ils ont en découverte et se retrouvent
tout seuls au lexique.

**`node _proto/ordre-sortie.mjs [sw|mcu]` vérifie que l'ordre écrit est le
bon**, et c'est à rejouer à chaque œuvre ajoutée. `erasRelease` ne porte que
l'année, et l'année ne suffit pas à ranger une ère : The Punisher: One Last
Kill et Spider-Man: Brand New Day annonçaient 2026 tous les deux, et deux
mois et demi les séparent — ils étaient à l'envers. **Personne ne voit ça à
l'écran**, les deux cartes disant « SORTIE 2026 ». Le script relève la date
complète chez TMDB et sort en erreur sur un rang faux.

Quatre choses qu'il a fallu pour qu'il dise vrai :

- **Une série est datée par SA SAISON, jamais par sa première.** Une saison 2
  datée par la série entière remonte de plusieurs années et casse tout
  l'ordre autour d'elle. Le numéro vient du champ `season` quand il existe —
  Marvel le pose — et sinon du premier sous-item, « Saison 3 », qui est la
  seule marque que Star Wars en donne.
- **La sortie américaine, pas la première au monde.** `release_date` d'un
  film peut être une projection de festival ; on lit d'abord les dates par
  pays et on ne retombe sur elle qu'à défaut.
- **Ce que TMDB ne connaît pas est écrit dans le script** : les six jeux de
  Star Wars et les quatre Marvel One-Shots portent `tmdb:0`. Un jeu est daté
  de sa sortie PC/console, un One-Shot du Blu-ray qui le porte. Et The Clone
  Wars est daté de sa première télé et non de sa saison 1 — le bloc tient
  les sept saisons d'un coup, rangées dans l'ordre du guide : c'est le seul
  endroit des deux parcours où l'ordre de sortie ne descend pas jusqu'à
  l'intérieur d'une entrée.
- **Une date peut être partielle** quand seul le mois est connu — Zero
  Company. La comparaison est lexicographique, donc « 2026-08 » se range
  bien entre juillet et septembre, et l'affichage le dit avec des points
  d'interrogation plutôt que d'inventer un jour.

### L'ordre de sortie chez Marvel — presque tout se regroupe

**109 entrées contre 122 en découverte**, et l'écart n'est pas une perte :
ce sont dix regroupements, parce qu'une sortie n'est pas un morceau
d'œuvre.

- **Les treize blocs des Agents du S.H.I.E.L.D. redeviennent sept saisons.**
  La découverte les découpe pour les intercaler entre les films ; une série
  ne sort pas en morceaux rangés autour d'eux. Quatre entrées `covers`
  suffisent — S1, S2, S3 et S5 —, S4, S6 et S7 étant déjà entières. Leur
  `rt` est la somme des blocs, et `drop` y retire `faq.quand`, la date
  recomposée n'étant plus celle du premier bloc.
- **Les six scènes post-génériques rentrent dans leur film.** Elles n'ont
  jamais été des sorties : Ragnarok, Ant-Man et la Guêpe, Captain Marvel,
  Black Widow, The Marvels et Thunderbolts\* les reprennent par `covers`, et
  les notes « ne pas regarder la scène post-crédits » tombent avec elles —
  elles ne parlaient que du placement chronologique. Celle des Gardiens
  Vol. 2 aussi, sur sa quatrième scène. La réponse de FAQ « Et la ou les
  scènes post-générique ? » reste : c'est désormais le seul endroit qui en
  parle. Le générateur refuse d'écrire s'il reste une note qui mentionne les
  post-crédits.

**Les deux segments sont à leur place de la découverte, et avec son
contenu** : le Spider-Verse de Sony juste avant No Way Home, les films Fox
juste avant Deadpool & Wolverine. C'est aussi un moment juste dans l'ordre
de sortie — ce sont les deux films qui les convoquent. Les phases se coupent
donc autour d'eux, d'où « SUITE PHASE IV » et « SUITE PHASE V », comme en
découverte.

**Un segment « Autres univers » en tête a été essayé le même jour, et
écarté** : rassembler dix-sept films de 2000 à 2019 « au début » n'est plus
un ordre de sortie, c'est une liste à côté. Ne pas le reproposer. Venom,
Into the Spider-Verse et Venom: Let There Be Carnage sont **dans** le
segment Spider-Verse, comme en découverte ; à l'intérieur, l'ordre de sortie
s'applique et Venom passe devant Into the Spider-Verse de deux mois. Across
the Spider-Verse et Venom: The Last Dance restent dans la timeline : ils
sont sortis après No Way Home, donc après le segment qui le précède.

**Chaque ère nomme sa saga sous son titre**, `saga`, entre le nom et le
décompte. « PHASE I » seule ne dit pas de quelle saga il s'agit ; la
découverte le disait dans le même souffle, « PHASE I — Saga de l'Infini », et
les années sont venues se mettre entre les deux moitiés. Les deux segments y
nomment leur studio, Sony et 20th Century Fox. Le filet reprend l'encre
d'accent, comme le décompte juste en dessous.

**Une phase se ferme quand le film suivant l'ouvre, pas au 31 décembre.**
C'est ce qui décide des bornes, et les trois cas qui s'en écartaient ont été
corrigés le jour même : Daredevil saison 2 sort en mars 2016, deux mois
avant Civil War, et termine donc la Phase II — qui déborde sur 2016 ; Les 4
Fantastiques ouvre la Phase VI le 25 juillet 2025, et Eyes of Wakanda comme
Marvel Zombies, qui sortent après lui, y sont aussi.

### L'ordre de sortie partout, posé le 22 octobre 2026

Demandé par Niko le 21 octobre 2026 : **toutes les timelines l'ont, sauf DC
et DC Animation**. Neuf univers de plus — Avatar Legends, Dragon Age et
Jurassic World en troisième parcours, Star Trek, The Walking Dead, Assassin's
Creed, The Witcher, Resident Evil et Blade Runner en second. Les ères sont
des choix à moi, que Niko corrigera à l'écran : périodes de production,
jamais époques du monde, avec les années dans le titre comme chez Star Wars.

| univers | entrées | découverte | ères de sortie |
|---|---|---|---|
| Avatar Legends | 54 | 73 | série originale, Korra, Chroniques, Avatar Studios |
| Star Trek | 66 | 248 | série originale, Next Generation, Kelvin, streaming |
| The Walking Dead | 37 | 45 | série originale, Fear et webséries, fins, séries dérivées |
| Dragon Age | 37 | 44 | années Origins, DA II, Inquisition, Veilguard |
| Assassin's Creed | 99 | 112 | Desmond, Abstergo Entertainment, mythologie, Animus Hub |
| Jurassic World | 20 | 13 | trilogie Park, trilogie World, nouvelle ère |
| The Witcher | 43 | 54 | les deux colonnes, chacune en ordre de sortie |
| Resident Evil | 30 | 30 | ère originale, action, RE Engine |
| Blade Runner | 15 | 17 | films, comics Titan, Black Lotus |

Ces décomptes sont ceux des œuvres entières. Le découpage à l'écran est dans
« Le détail, épisode par épisode ».

**Le moteur est celui de Star Wars, posé à l'identique dans les neuf
pages** : `MODES`, `resolve()` qui reporte l'en-tête entier de l'ère (et
qui, avec `parRang`, reprend les ères de la découverte pour le rejeu de
Dragon Age), `KEY` / `AKEY`, le pont indexé par parcours, la question et la
bascule. Les six pages qui n'avaient qu'un parcours ont reçu en plus le
dialogue, la bascule dans `.ln-go` (« Ordre chronologique » / « Ordre de
sortie », libellés validés par Niko) et **un appel à `bridge(id)` au clic
et à `bootBridge()` à l'import** — sans lui, cocher une saison recollée ne
cochait rien, sans un mot. Leur accroche unique est devenue `pc-first`,
texte inchangé.

Sept choses à savoir :

- **Une saison n'est une sortie que si rien ne s'y intercale**, corrigé par
  Niko le 4 novembre 2026 : voir « Le détail, épisode par épisode ». Ce qui a
  paru **dans un même livre ou un même numéro** reste une seule sortie, et ça
  tient toujours : les deux recueils de Sapkowski (*L'Épée de la providence*,
  *Le Dernier Vœu*), le numéro 2 de *Nick Mag Presents* et le recueil des
  *Lost Adventures* chez Avatar, son FCBD 2021 et l'anthologie *Patterns in
  Time*, les FCBD d'Assassin's Creed 2016 et de Blade Runner 2021, les trois
  épisodes de *Legacy of the First Blade*. *Blade Runner 2019* et *Fumée et
  Ombre*, cités le 22 octobre, se découpent maintenant : leurs numéros et leurs
  tomes ne sont pas sortis ensemble.
- **Star Trek** : un bloc de
  découverte peut tenir deux saisons (« Season 1 Episodes 20-26, Season 2
  Episodes 1-19 »), donc chaque saison couvre **tous** les blocs qui la
  nomment, et le pont coche un bloc quand toutes ses saisons le sont. Une
  saison porte sa propre `rt`, relevée chez TMDB : sommer les blocs couverts
  compterait deux fois ceux qui en tiennent deux. `rt()` des pages à un
  parcours lit désormais `e.rt`, puis `RT`, puis la somme des `covers`.
- **Resident Evil est daté par la version que la timeline conseille** —
  RE 2 Remake en 2019, l'HD Remaster en 2015, Code: Veronica X en 2001 —,
  tranché par Niko. Les jeux portent un identifiant RAWG dans `tmdb` : tout
  est écrit dans `ordre-sortie.mjs`.
- **The Witcher garde ses deux colonnes**, tranché par Niko : livres et jeux
  sont deux canons, et l'ordre de sortie ne les mélange pas. Les ères de
  sortie gardent `zone` et `branch`, le réseau se dessine pareil. Les
  nouvelles d'un recueil se traduisent **par l'identifiant de la nouvelle
  couverte** (`traduire-witcher.mjs`, rang de `covers`) : au texte, « The
  Witcher » restait anglais, le lexique le gardant comme nom de franchise.
- **Un badge `last` se compte sur la découverte en ordre de sortie**
  (`SUITE` dans les pages à badges d'ère) : sans ça, le seul repère encore
  présent réclamait toutes les sorties qui le précèdent.
- **La seconde clé voyage dans l'export global** : `alt` de la table
  `UNIVERS` de `e-app.js` pour tout univers dont un parcours porte un
  `covers` — `cablage.mjs` le vérifie et la publication refuse sans.
- **Une note qui dit où s'arrêter tombe.** Un jeu recollé hérite des notes
  de son premier segment, et « Until end of Sequence 12 » n'a pas de sens
  quand on joue le jeu d'une traite : retirées des jeux d'Assassin's Creed
  (`drop:['notes']`, ou `notes` réécrit sans la ligne quand une autre
  reste, texte intact), comme les « lisez-le pendant le jeu » des romans de
  Valhalla et les « accessible tôt » de ses deux extensions — demandé par
  Niko le 22 octobre 2026. Les notes de conseil (glyphes, personnage
  canon) restent.
- **Les bornes d'ères suivies par Niko le même jour** : la mythologie
  d'Assassin's Creed s'ouvre sur *Desert Oath* (le roman prequel d'Origins,
  sorti dix-sept jours avant le jeu) et se ferme sur *The Hidden Codex* ;
  la dernière saison de Fear the Walking Dead clôt « The Endings » ; la
  démo *Beginning Hour* ouvre l'ère RE Engine. Et *The Stolen Throne* et
  *The Calling* sont bien sortis avant *Origins* (mars et octobre 2009,
  Tor) : ne pas les remettre après le jeu.
- **`ordre-sortie.mjs` contrôle aussi l'année affichée** : `rel` doit valoir
  l'année de la date relevée (la première d'une saison à cheval). Et une
  date partielle qui préfixe la précédente — « 2011 » après « 2011-05-17 »
  — n'est pas hors ordre : on ne sait pas, et elle ne fait pas reculer le
  repère. Les sources des dates sont dites univers par univers dans le
  script ; tout ce qui n'est pas chez TMDB vient des wikis Fandom par l'API
  MediaWiki, la BnF ou l'éditeur.

**Le référencement le dit aussi**, depuis le 22 octobre 2026 : les vingt-quatre
`desc` de `seo.json` des onze pages et de l'accueil annoncent « ordre
chronologique ou de sortie » / « chronological or release order », sous les
160 signes. Pour tenir, l'appel final « Cochez ce que vous avez fini » est
tombé chez Star Wars et Avatar Legends — les neuf autres univers n'en
portaient déjà pas — et les énumérations ont perdu leurs articles. Six
titres anglais avaient la place de « Release Order » (Star Wars, Marvel,
Star Trek, Dragon Age, Resident Evil, Blade Runner) ; les titres français
sont tous au plafond de soixante signes et n'ont pas bougé.

**Les ères s'écrivent dans `_proto/sorties/<u>.json`** —
`construire-bladerunner.mjs` pour Blade Runner — et leur français dans
`traductions-<u>.mjs` (`ERA N` → `ÈRE N` par gabarit chez Star Trek et
The Walking Dead). `rel`, `ref`, `covers` et `drop` sont identiques ou
techniques dans les neuf scripts de traduction.

### Le détail, épisode par épisode, posé le 4 novembre 2026

Demandé par Niko : « les séries qui sortent en même temps tu mets épisode par
épisodes, les comics certains sont sortis sur plusieurs années ». **`erasRelease`
ne s'écrit plus à la main.** La source est `_proto/sorties/<u>.json`, l'ordre par
œuvres entières, et `node _proto/detailler-sortie.mjs <u>` fusionne tout par date
puis pose le résultat dans le fichier de données. **Une œuvre ajoutée se met dans
ce JSON, puis on relance** ; le script refuse de tourner si une entrée de
découverte n'y est pas. Blade Runner écrit son JSON depuis
`construire-bladerunner.mjs`, qui relance le détail tout seul.

La règle : un atome par épisode (`air_date` de TMDB), par numéro de comic, par
film, jeu ou livre, tous triés par date. Des atomes consécutifs de la même saison
ou de la même série restent une carte. Donc une saison sans rien au milieu reste
entière, deux séries qui alternent font une carte par épisode, un film coupe une
saison en deux, et une saison sortie d'un coup reste une carte.

| univers | œuvres entières | cartes |
|---|---|---|
| Star Trek | 66 | 319 |
| Marvel | 110 | 137 |
| Assassin's Creed | 99 | 133 |
| The Walking Dead | 37 | 74 |
| Avatar Legends | 54 | 71 |
| Star Wars | 42 | 75 |
| The Witcher | 43 | 47 |
| Dragon Age | 37 | 38 |
| Blade Runner | 15 | 33 |
| Resident Evil, Jurassic World | 30, 20 | sans coupe |

Dix choses à savoir :

- **`rel` porte la date, plus seulement l'année** : `2015-10-11`, ou
  `2015-10-11/2016-04-03` pour une période. Deux séries qui alternent tombent la
  même année, et seul le jour dit laquelle passe devant. La case est rendue par
  `CG_REL()` (`e-perso.js`, une copie pour les onze pages) : l'année en gros, les
  années quand ça déborde, le jour dessous, dans la langue de la page.
- **Une websérie reste une carte** (`type:"web"`), avec sa période : seize
  épisodes d'une minute intercalés dans une saison font trente-deux cartes pour
  seize minutes. Choix à moi, une ligne dans `atomesDe()` si Niko veut l'inverse.
- **Les ères se recoupent à la place de leur première œuvre.** Tout ce qui sort
  après elle est de son ère, même la fin d'une saison commencée avant : la fin de
  *Fear* saison 8 passe donc dans « The Spin-Offs », et *The Clone Wars* saison 7
  dans l'ère Disney+. Une ère qui ne doit pas fusionner se déclare par `flux` dans
  `UNIVERS` : les segments de Marvel et les deux colonnes de The Witcher.
- **Un bloc de découverte peut être couvert par plusieurs morceaux, et un morceau
  couvrir plusieurs blocs** (`Season 11 Episodes 9-16` tient sur `twd-twd-13` et
  `twd-twd-14`). `covers` ne porte que les blocs qui ont un épisode du morceau, et
  `bridge()` fait le reste : rien de neuf dans le moteur. Vérifié dans les deux
  sens sur les onze pages, en français et en anglais.
- **Un morceau est nommé d'après sa carte** : `twd-rl-twd-s11-e9-16`, ou
  `twd-twd-2-rl-e1-7` quand la carte était un `ref`, et `-n5-8` pour des numéros.
  C'est ce qui permet la reprise : une entrée qui a quitté le parcours passe sa
  coche aux morceaux qui commencent par son identifiant, et quitte le stockage
  (bloc juste après `indexeCouvertures` dans les onze pages). Restée là, elle
  retombait dans la clé des œuvres, et l'accueil la comptait.
- **Le guide compte deux fois les épisodes doubles, TMDB une seule.** « Encounter
  at Farpoint » y vaut 1 et 2 ; tout ce qui suit est décalé d'un cran, et les
  libellés partiraient sur le voisin. `doubles` dans `UNIVERS` nomme les épisodes
  TMDB concernés, et un libellé parle toujours le numéro du guide. Enterprise et
  Prodigy n'en ont pas besoin : TMDB y saute le numéro 2.
- **Une série qui ne nomme aucune saison est la saison 1 entière** (Kenobi, Ahsoka,
  Boba Fett). Les quatre livres de Korra passent par `plages`, et Flight 462, saison
  0 de *Fear* chez TMDB, par `saisons`. Un bloc qui ne nomme rien à côté de blocs qui
  nomment — l'épilogue de Rebels — se rattache au dernier épisode de la carte.
- **Les comics vivent dans `sorties/numeros.mjs`**, relevé sur les wikis Fandom. Les
  dates écrites jusque-là pour Assassin's Creed étaient parfois celles du recueil :
  *Trial by Fire* passait pour mai 2016, son premier numéro est d'octobre 2015. Un
  morceau de comic s'écrit `#5-8`, qui se lit pareil dans les deux langues. **Une
  série en cours reste ouverte** : *Tokyo Nexus* a trois volumes, nommés par `v`
  (« Die With Honor #1-3 »), et un numéro annoncé y entre le jour où il a une date,
  dans `numeros.mjs` (le radar la lit chez Titan). L'avoir arrêtée au premier
  volume, le 4 novembre, faisait dire au site que la série s'était finie en 2024.
  **Tous les comics ont été revérifiés le 5 novembre 2026**, un par un contre les
  wikis. Un comic sans ligne dans `numeros.mjs` est un seul numéro ou un seul livre ;
  un feuilleton en ligne ou en DVD (*Dynasty*, *Forgotten Temple*, *Divided We Fall*,
  *Private Fire*) n'a qu'une carte, avec sa période dans `periodes` d'`UNIVERS`.
- **La traduction** : `Saison N Épisodes a-b` par `valeur()` dans `traduire.mjs`, et
  par gabarit dans `traductions-<u>.mjs` pour les chaînes inversées — ajouté pour
  Blade Runner, dont Black Lotus se coupe. Un morceau qui manque au gabarit bloque
  l'écriture du français (« le bilan n'est pas propre »), et le français reste alors
  sur l'ancien découpage sans rien casser : `fr/bladerunner` a affiché 15 cartes là
  où `/bladerunner` en avait 33 le temps de le voir. **Relancer les chaînes inversées
  après le détail, et lire leur bilan.**
- **Le poids** : 319 cartes chez Star Trek font 30 Ko de données en plus, et le lien
  de transfert prend 1,2 Ko de base64 quand tout est coché.

### DC et DC Animation : une ligne au choix, posé le 23 octobre 2026

Demandé par Niko : les deux réseaux n’ont pas d’ordre de sortie, mais ils
posent une question à l’arrivée — **tout le réseau, ou une seule ligne**.
DC propose « Multivers DC (tout) », « Arrowverse seul », « DCEU seul »,
« DCU seul » ; DC Animation « Les 3 timelines », « DCAU », « DCAMU »,
« Arkhamverse ». Même dialogue `dialog.ask` que les parcours, bandeau
« Choisissez votre ligne », puis la bascule dans `.ln-go`, sous le plan.

Cinq choses à savoir :

- **Ce n’est pas un ordre, c’est un sous-ensemble.** Le script garde les
  bandes dont `branch` vaut la ligne (`D.eras.filter`) **avant** que
  quiconque lise `D.eras` : plan, billet, compteurs, terminus suivent
  sans rien savoir du choix. L’Arrowverse garde l’événement majeur, qui
  porte `branch:"arrowverse"`. La progression est la même clé — une
  œuvre cochée en Arrowverse l’est dans le multivers. Hash `#arrowverse`,
  `#dceu`, `#dcu` (DC) et `#dcau`, `#dcamu`, `#arkham` (DC Animation),
  choix retenu sous `<KEY>-mode`, `#choix` repose la question.
- **Une ligne seule n’a plus de correspondance** : chaque bande devient
  sa station (`solo`), sous son propre nom. `code()` lit le rang
  d’origine (`era.rang`), sans quoi le DCEU seul prenait le code SUP.
- **Un lien vers une œuvre d’une autre ligne rouvre tout le réseau**, au
  chargement comme au saut d’ancre (`TOUS`), sans toucher au choix retenu.
- **L’accroche du premier écran a une phrase par ligne** (`.pl-*`,
  masquées sauf celle de `body[data-ligne]`), posée par un script en
  tête du héros pour ne rien décaler ; sans JS, c’est celle du réseau
  entier. La bande recompte films et séries (ou jeux), une case à zéro se
  masque, et le billet prend le code de la ligne.
- **La phrase de Niko qui renvoyait aux cases à décocher** (« vous
  pouvez choisir de le faire plus bas en décochant… ») dit maintenant
  qu’on choisit sa ligne à l’arrivée ou sous le plan — `REECRITS` et
  `RETOUCHES` de `traduire.mjs`, comme les Terres.
- **Chaque ligne seule a ses niveaux**, tranchés par Niko le 24 octobre 2026
  (table `NIVEAUX` de `e-dc.html`, en `i18n-off`) : l’Arrowverse est tout
  essentiel sauf Constantine et Black Lightning ; le DCEU tout essentiel sauf
  Peacemaker (important), Wonder Woman 1984 et Blue Beetle (optionnels) ; le
  DCU met Superman en essentiel, Suicide Squad, Clayface et Creature
  Commandos en optionnel, le reste en important. `defaut` vaut pour ce que
  la table ne nomme pas, et le multivers garde les niveaux des données. Les
  boutons de niveau se rebâtissent sur ce qui reste.

### Une URL par ligne, posée le 15 novembre 2026

« arrowverse ordre » et « chronologie arrowverse » amenaient des clics à `/dc`
alors que l'Arrowverse n'y existait qu'en `#arrowverse`, qu'un moteur n'indexe
pas. Chaque ligne a maintenant sa page, **à la racine de sa langue** :
`/arrowverse`, `/dceu`, `/dcu`, `/dcau`, `/dcamu`, `/arkhamverse`, et leurs
`/fr/`, `/es/`, `/pt/` — 24 pages. Sous `/dc/`, le dossier aurait disputé `/dc`
à `dc.html` chez GitHub Pages.

- **Pas de proto de plus.** `LIGNES` de `publier.mjs` (clé, `branch`, slug, nom)
  publie la page de l'univers une seconde fois sous `ROUTES_LIGNES`, avec
  `window.CG_LIGNE` (la ligne), `window.CG_CHEMIN` (l'URL du réseau) et
  `data-ligne` sur `<body>` dès le HTML. Toutes les pages du réseau reçoivent
  `window.CG_LIGNES`, l'adresse de chaque ligne.
- **Le script des deux pages** (`e-dc.html`, `en-dcanimation.html`) lit
  `CG_LIGNE` avant le hash et le choix retenu (`FIXE`), ne pose pas la question,
  et la bascule mène à l'URL de la ligne (`LADR`) au lieu de poser un hash. Un
  ancien lien `/dc#arrowverse` est renvoyé à `/arrowverse`, et un lien vers une
  œuvre d'une autre ligne (`/arrowverse#dceu-mos`) à `/dc#dceu-mos`. Le choix
  retenu continue d'afficher sa ligne sur `/dc`, sans redirection.
- **Le référencement de chaque ligne** : une entrée `dc-arrowverse`,
  `dcanimation-arkham`… dans `seo.json` (titre ≤ 60, description ≤ 160, chiffres
  relevés dans les données : **à revoir quand une œuvre entre dans la ligne**),
  la canonique sur elle-même, les `hreflang` entre les quatre langues, un
  pré-rendu et un `ItemList` limités à ses bandes, et le fil d'Ariane Accueil ›
  DC › Arrowverse.
- **Les liens qui y mènent** : le pré-rendu de `/dc` et `/dcanimation` ouvre
  sur la liste des lignes (la bascule est faite de boutons, qu'un moteur ne
  suit pas), le plan du site, et les fiches d'œuvres — leur fil d'Ariane passe
  par la ligne et leur billet « Voir sur la ligne » y mène.
- **`e-app.js` lit `CG_CHEMIN` avant `location.pathname`** partout où la route
  sert de clé (véhicule, radar, sources, franchise, lien vers la fiche) : sans
  lui, `/arkhamverse` n'avait ni Batmobile ni encart. `cg-train` garde la vraie
  route — la position du train sur une ligne seule ne vaut pas pour le réseau.
- **Une ligne de plus** : une entrée dans `LIGNES`, une dans `seo.json`, et son
  nom dans `MODES` de la page si c'est une nouvelle branche. `verifier.mjs` lit
  `LIGNES` et ouvre ses quatre pages.

### Alien, Predator et les deux Witcher : des lignes aussi, posées le 17 décembre 2026

Demandé par Niko : `/alienpredator` arrive sur la timeline AVP, Alien et Predator
ont leur page comme les lignes de DC, et The Witcher se lit en entier, livres seuls
ou jeux seuls. Huit pages par langue de plus au total (`/alien`, `/predator`,
`/witcher-books`, `/witcher-games`).

- **Une ligne peut être un parcours, pas une branche.** `erasDeLigne()`
  (`jsonld.mjs`) prend `eras<Ligne>` s'il existe (`erasAlien`, `erasPredator`,
  résolus sur `eras`, leurs entrées n'étant que des `{ref}`), sinon les bandes de
  la branche. Pré-rendu, ItemList et « En bref » passent tous par elle.
- **Alien / Predator** : AVP est le parcours de base, sans hash ; Alien a quitté
  `first` pour `alien` (accroche `.pc-alien` dans `construire-avp.mjs`), un choix
  retenu `first` d'avant vaut Alien. Sur `/alien` et `/predator`, `CG_LIGNE` impose
  le parcours et la question n'est pas posée ; « AVP » et « Ordre de sortie » y
  ramènent à `/alienpredator`. `#avp` est retiré, `#alien` et `#predator`
  renvoient à leur page, une œuvre absente de la page rouvre AVP. Bascule et
  question dans l'ordre AVP, Alien, Predator, sortie.
- **The Witcher** : la question d'arrivée porte maintenant sur la ligne (« Les 2
  timelines, les livres, ou les jeux ? », retenue sous `cg-proto-witcher-ligne`),
  l'ordre chronologique ou de sortie reste dans la bascule, sous la rangée des
  lignes. Filtre par `branch` sur `eras` ET `erasRelease`, `rg` posé avant pour
  garder les codes SAP / CDPR ; la bande se recompte, la bande seule devient sa
  station (`solo`). Une ligne et un parcours se combinent : `/witcher-games#release`.
- **Le nom d'une ligne peut changer de langue** : `nom` de `LIGNES` est une chaîne
  ou `{fr, en, es, pt}`, lu par `nomDe()`. Les chiffres des quatre entrées de
  `seo.json` (`avp-alien`, `avp-predator`, `witcher-sapkowski`, `witcher-cdpr`)
  sont à revoir quand une œuvre entre dans la ligne.
