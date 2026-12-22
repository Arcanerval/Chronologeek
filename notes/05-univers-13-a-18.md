## Blade Runner, le treizième univers

Publié le 12 octobre 2026, directement au plan de métro, bâti sur la page
Resident Evil : une ligne, un parcours, une seule date, pas de table `RT` —
dix des seize arrêts sont des comics. Code de ligne **BR**, trois stations
« ÈRE N / 3 ».

- **Les données sortent d'un script** : `node _proto/construire-bladerunner.mjs`
  écrit `data-bladerunner-en.js` depuis le document de Niko, et c'est lui qu'on
  corrige. La page `en-bladerunner.html`, elle, s'édite à la main — le
  générateur qui l'a tirée de Resident Evil ne doit plus tourner.
- **Trois ères posées par moi**, le document étant une liste plate, validées à
  l'écran : The Tyrell Era (2009-2019), The Blackout (2022-2029), The Wallace
  Era (2032-2049), qui s'ouvre sur *Black Lotus* depuis le 5 novembre 2026, décision de Niko. Les niveaux, eux, sont dans le document : E = `must`,
  I = `important`, sans marque = `bonus`, sauf la série *Black Lotus*, passée en `important` par Niko le 1er décembre 2026.
- **L'orange `#ff5f1f`** est demandé par Niko — le logo Tyrell, les titres de
  2049. Il est poussé vers le vermillon et saturé à fond parce que Dragon Age
  tient déjà un orange brûlé (`#e07b39`) : deux oranges voisins sur l'accueil
  sont le risque que les trois rouges avaient posé à Assassin's Creed.
- **« Final Cut » est un `bignote`**, rendu comme « Ultimate Edition » chez DC :
  l'avertissement est dans le texte, à l'encre `--hot`, et la page n'ajoute pas
  de gyrophare.
- **Les dix synopsis de comics (`desc`) sont écrits**, courts et sans spoil,
  d'après le wiki Blade Runner — TMDB ne connaît pas les comics, et rien n'est
  recopié de l'éditeur.
- **Douze œuvres sur seize portent le badge VO**, et seuls les deux films et
  deux comics y échappent. Côté comics, *Blade Runner 2019* et *Blade Runner
  2029* sont les seuls à avoir une édition française, chez Delcourt — relevé
  au catalogue de la BnF (`catalogue.bnf.fr/api/SRU`), qui répond à un script
  là où Google Books coupe au quota. Côté écran, la règle est celle des
  webséries de The Walking Dead et de *Battle at Big Rock* : **jamais doublé
  vaut VO, même sous-titré**. Les trois courts sont sortis en France en bonus
  de 2049, sous-titrés ; *Black Lotus* est sous-titrée chez Crunchyroll, qui
  ne la double qu'en espagnol. Corrigé le 12 octobre 2026 sur une remarque de
  Niko : le premier jet n'avait regardé que les comics.
- **Le bouton « remonter en haut » est plus grand que les autres** : 136 px, et
  100 sur téléphone. La licorne en origami est une silhouette fine, et dans le
  carré de 96 px elle paraissait deux fois plus petite que Grogu.
  `brtop1.webp` est blanche, `brtop2.webp` orange et penchée de 10°.
- ***Blade Runner 2099* est entrée le 26 novembre 2026**, à sa sortie (TMDB
  `tv/171802`, saison 1 d'un bloc le 24 novembre sur Prime Video), dans une
  **quatrième ère, « The Replicants Era »** (« L’ère des réplicants »), nommée par Niko (d’abord « The New Era », renommée le 1er décembre 2026) :
  `serie`, `must` (Niko), `--era4` `#26458f`, badge `br_newera`.
  18 entrées. Images de Niko : `replicantsera.webp` (ère ; elle avait écrasé le `newera.webp` de Jurassic World, rendu depuis git le 1er décembre 2026 — un nom d’image ne se réutilise jamais d’un univers à l’autre) et `bladerunner2099.webp`
  (vignette), originaux dans `images/originaux/`. Le radar continue d'interroger
  Alcon (`TMDB_COMPANY_NAMES`, garde-fou `UNIVERS_TITRE`) pour la saison 2.
- **La clé de stockage est `cg-proto-bladerunner`**, celle du `data-u` de
  l'accueil : pas d'exception à ajouter dans `read()`, contrairement à Star
  Trek, DC Animation et Resident Evil.

## Le Monsterverse, le quatorzième univers

Publié le 7 novembre 2026, bâti sur la page Blade Runner : une ligne, deux
parcours (chronologique et sortie), pas de table `RT` — neuf des dix-huit
arrêts sont des comics. Code de ligne **MV**, quatre stations « ÈRE N / 4 ».

- **Les données sortent d'un script** : `node _proto/construire-monsterverse.mjs`
  écrit `data-monsterverse-en.js` et `sorties/monsterverse.json` depuis le
  document de Niko, puis relance `detailler-sortie.mjs`. C'est lui qu'on corrige ;
  la page `en-monsterverse.html` s'édite à la main.
- **Ères et niveaux posés par moi**, le document n'en ayant pas, validés par
  Niko à l'écran : Skull Island, Godzilla Returns, The Titans Awaken, Hollow
  Earth. Films `must`, Monarch `important`, la série Skull Island (tranché par
  Niko), les neuf comics et le jeu `bonus`.
- **Le fuchsia `#d946ef`** est celui des plaques de Godzilla dans *Le Nouvel
  Empire* : les bleus de son souffle sont déjà pris trois fois sur l'accueil.
- **Badge VO sur les neuf comics** : aucun n'a d'édition française à la BnF.
  Le jeu n'en porte pas, comme ceux de Resident Evil.
- ***Godzilla: Fight or Flight*** est l'histoire inédite de l'omnibus *Legends
  of the Monsterverse* (librairie le 5 mars 2024) : le wiki Godzilla ne la
  connaît pas, Wikizilla si.
- **Le jeu n'a pas d'identifiant RAWG** : RAWG répondait 522 le jour de la
  publication. Sa fiche passe par le titre ; poser l'identifiant dans `tmdb`
  quand RAWG revient.
- **Le bouton « remonter en haut » est l'écusson de Monarch, redessiné** (PIL,
  d'après le logo en nœud papillon de Wikizilla — Fandom bloque les scripts) :
  intact au repos, brisé au survol à la demande de Niko. 96 px.
- **Au radar** par Legendary (`TMDB_COMPANY_NAMES`), avec le garde-fou
  `UNIVERS_TITRE` — Legendary produit aussi Dune et Pacific Rim. *Godzilla x
  Kong: Supernova* (`movie/1288438`, mars 2027) est la raison de cette ligne.

## Borderlands, le quinzième univers

Publié le 16 novembre 2026, bâti sur la page Monsterverse : une ligne, deux
parcours (chronologique et sortie), pas de table `RT` — des jeux, des DLC, des
vidéos, un roman et un comic. Code de ligne **BL**, quatre stations « ÈRE N / 4 ».

- **Les données sortent d'un script** : `node _proto/construire-borderlands.mjs`
  écrit `data-borderlands-en.js` et `sorties/borderlands.json` depuis le document
  de Niko, puis relance `detailler-sortie.mjs`. C'est lui qu'on corrige ; la page
  `en-borderlands.html` s'édite à la main. Toutes les dates de sortie sont écrites
  dans `UNIVERS.borderlands` d'`ordre-sortie.mjs` (rien chez TMDB).
  Les épisodes 1 à 3 de *Tales from the Borderlands* se délient dans l'ordre de sortie
  (demandé par Niko le 19 novembre 2026) : leurs dates sont dans `sorties/numeros.mjs`,
  et `ep` y fait écrire « Episode 2 » au lieu de « #2 » (`morceauNumeros()`). Les
  épisodes 4 et 5 restent une carte, rien n'étant sorti entre eux.
- **36 entrées**, niveaux du document (E `must`, I `important`, le reste
  `bonus`) : 6 / 10 / 20. ***Borderlands: DeadECHOs*** (podcast de fiction de Gearbox, sur YouTube du 20 juillet au
  28 septembre 2026) est entré le 27 novembre 2026, demandé par Niko : en flashback à la toute fin,
  « ~Year 17-18 », `bonus`, type `audio` (badge AUDIO, case « Podcast » de la bande), une carte à
  sa période (`periodes` d'`ordre-sortie.mjs`), vignette de Niko. Pas de « Où écouter » : `e-app.js`
  saute les liens de boutique d'une œuvre dont le lien est YouTube (`f.yt`). **Quatre ères** : Welcome to Pandora (nommée par Niko),
  Handsome Jack, Children of the Vault, Kairos ; en français Bienvenue sur Pandore,
  Le Beau Jack, Descendants de l’Arche, Kairos (tranché par Niko).
- **Le seul flashback** est celui du document, sur *Tales from the Borderlands*
  Episodes 4-5, avec la note de Niko ; *The Pre-Sequel* n'en porte pas, il est à
  sa place. L'encadré « Flashbacks » est son texte (« … for understanding, and are
  marked as such. »), français retrouvé au lexique du site.
- **La timeline compte depuis le premier jeu, Year 0** (proposé à Niko par un
  lecteur, adopté le 19 novembre 2026) : le premier jeu en Year 0, Borderlands 2 en
  Year 5, Tales et Commander Lilith en Year 6, Borderlands 3 en Year 12, New Tales
  en Year 13, Borderlands 4 en Year 18. Le document comptait en « y.a. » depuis la
  dernière sortie : le repère bougeait à chaque jeu, et les chiffres descendaient dans
  le sens de lecture. Le paragraphe « Calendar » a été réécrit en conséquence, avec
  l'accord de Niko. **The Pre-Sequel et ses deux DLC** sont en « Year 2 & 6 » : deux
  périodes, l'histoire racontée et le récit d'Athena. Le synopsis de *Tales* est écrit
  ici : celui de RAWG appelle Rhys « Reese ».
- **Les dates sont la seule exception à « une date ne se traduit jamais »** :
  « An 6 », « Año 6 », « Ano 6 » (`BL_DATE` de `traductions-borderlands.mjs`, et
  les clés `date:…` des tables `es/` et `pt/borderlands.mjs`, lues par
  `traduitObjet` de `traduire-langue.mjs`). Une date de plus de dix signes passe en
  17 px dans la colonne horaire (classe `mot`), sinon elle déborde.
- **Les noms français des DLC** sont ceux des versions françaises des jeux, relevés
  sur le wiki Borderlands francophone par les liens interlangues de l'API MediaWiki
  du wiki anglais (qui répond aux scripts). Six DLC n'en ont pas et gardent l'anglais.
- **Le jaune citron `#ffe600`** est celui du logo, demandé par Niko : plus froid
  et plus saturé que le jaune de DC (`#f5c842`), qui tire vers l'or.
- **Badge VO** sur le roman et le comic (rien à la BnF, ni à la BNE) et sur les sept
  vidéos, jamais doublées (`SANS_DOUBLAGE` de `titres-es.mjs` et `titres-pt.mjs`).
- **Ce qui est écarté** : chaque ligne du document coupée à son deux-points,
  l'écarté en intitulé, la raison dessous avec sa majuscule. Un intitulé écrit à
  part plus la ligne entière faisait doublon.
- **Pas au radar** : rien n'est annoncé après le second story pack de Borderlands 4.
  Un bouton à zéro sur « À venir », comme les autres univers sans sortie.
- **Le véhicule est la station Helios** (`images/vehicules/helios.webp`, 88 × 146,
  image de Niko du 16 novembre 2026). Le bouton « remonter » est son logo du Vault détouré
  (`bltop1/2.webp`, rouille au repos, orange au survol).

## The Legend of Zelda, le seizième univers

Publié le 24 novembre 2026, bâti sur la page The Witcher (réseau) : une ligne
commune qui **se sépare en trois puis se rejoint**. Code **ZL**, cinq stations :
Sky Era, Force Era, Era of the Hero of Time (une colonne chacune), « Three
Timelines » (trois colonnes FH / CT / AT : Fallen Hero, Child, Adult), Era of the
Wilds. Deux parcours (chronologique et sortie) : 22 jeux et, depuis le 28 novembre
2026, les deux DLC de *Breath of the Wild* juste après lui (*The Champions’ Ballad*,
puis *The Master Trials*, l'ordre de Niko ; FR *La Ballade des Prodiges* et *Les
Épreuves légendaires*, `Z_TITRES`), 24 entrées, datés « During BotW » (Niko ; PENDANT,
DURANTE par `date:DURING BOTW` des tables ES/PT, lu par `traduire-langue.mjs`). **La seule timeline de jeux à porter
un temps** : table `RT` dans `HEURES` de `construire-zelda.mjs`, le temps « Main Story »
de HowLongToBeat relevé par Niko (HLTB refuse les scripts et les robots d'Anthropic ;
RAWG est faux), 473 h. « Trajet restant » dans la bande, « de trajet » sur les plaques
et sous-stations, temps restant dans la barre du bas (`k-time`). **Règle de Niko : une
timeline qui mêle romans ou comics n'a pas de temps, une timeline faite uniquement de
jeux en a un.** Les DLC n'ont pas de fiche RAWG : ils pointent sur celle du jeu.

- **Les données sortent d'un script** : `node _proto/construire-zelda.mjs` écrit
  `data-zelda-en.js` et `sorties/zelda.json` depuis le document de Niko, puis
  relance `detailler-sortie.mjs`. La page `en-zelda.html` s'édite à la main. Les
  dates de sortie (version conseillée, la plus récente, comme Resident Evil : le
  remake Switch 2 d'Ocarina of Time) sont dans `UNIVERS.zelda` d'`ordre-sortie.mjs`.
- **Les ères d'une branche sont des plaques de station** (`.stn-sub`, image,
  « Era N / M », décompte `data-sdone`), posées par les séparateurs des données.
  Sur le plan du haut, les voies se rejoignent (la zone n'est pas la dernière).
  **Les codes de ligne se lisent par branche** (`CODES` objet), pas par rang :
  l'ordre de sortie n'a pas les mêmes bandes. On arrive sur la branche Child
  (`first:true`, `data-first`), le conseil de Niko.
- **L'intitulé de chaque branche divulgue la fin d'Ocarina of Time** : il est dans
  un bandeau de spoil replié, au dessin de Star Trek (`.bn.major`), centré.
- **Les noms d'ères traduits sont ceux des wikis Zelda** FR / ES / PT-BR (pages
  liées depuis « The Legend of Zelda timeline »), sauf Era of the Wilds (aucun ne
  la nomme) et, en français, l'Ère de la Force.
- **Les dates sont des durées** (« + ~200-500 YEARS ») : leur unité se traduit
  (ANS, AÑOS, ANOS), seconde exception à la règle des dates après Borderlands —
  dans `traduire-zelda.mjs` et, en ES/PT, par les clés `date:` d'`es/zelda.mjs`
  (`traduire-langue.mjs` ne les lit que si la date commence par « + » ou « - » :
  l'Arkhamverse écrit « YEAR 0 »).
- **Les synopsis officiels viennent de RAWG**, lu en direct ; `rawgSyn()` de la
  page recolle les lignes coupées et écarte la notice Virtual Console, les
  palmarès, « Click here » et les textes de wiki. Cinq jeux sans texte officiel
  portent un synopsis écrit (`DESC` de `construire-zelda.mjs`). `CONSOLES_FIXES`
  corrige RAWG pour les jeux Switch 2.
- **Le vert de Link `#43b02a`**, demandé par Niko. Véhicule : la paravoile
  (`images/vehicules/paravoile.webp`, son image) ; bouton « remonter » : ses deux
  Triforce (`zltop1/2.webp`, la première rendue depuis son SVG).
- **Pas au radar.**

## God of War, le dix-septième univers

Publié le 6 décembre 2026, bâti sur la page Dragon Age : une ligne, **trois
parcours** — « First play » (découverte, `eras`, quatre flashbacks : Rise,
Ascension, Chains, Sons), « Playing again » (`erasReplay`, que des `{ref}`,
`drop:['tags']` sur les flashbacks) et l'ordre de sortie (`erasRelease`, trois
ères « LES ANNÉES PLAYSTATION 2 / PORTABLES ET PS3 / NORDIQUES »). Code **GOW**,
deux stations : Greek Era / Ère grecque (`gowgreekera.webp`), North Era / Ère
nordique (`gownorthera.webp`), un seul nom pour toute la période nordique (Niko).
Pas de table `RT` : la timeline mêle comics, livre et vidéos.

- **Les données sortent d'un script** : `node _proto/construire-godofwar.mjs` écrit
  `data-godofwar-en.js` (les trois parcours compris) depuis le document de Niko
  (`Desktop/God of War.txt`). C'est lui qu'on corrige ; la page `en-godofwar.html`
  s'édite à la main. **L'ordre de sortie n'est pas détaillé numéro par numéro** :
  les trois comics (Wildstorm, Dark Horse ×2) restent une carte chacun, avec leur
  période dans `rel`. À faire par `sorties/godofwar.json` et `detailler-sortie.mjs`
  le jour où Niko le demande.
- **Le calendrier est la seule chose de la page qui ait demandé un arbitrage** :
  aucune timeline officielle, les années comptent depuis le premier jeu (Year 0 =
  God of War 2005), « An N » / « Año N » / « Ano N » (`GW_DATE` de
  `traductions-godofwar.mjs`, clés `date:` des tables ES/PT ; `traduire-langue.mjs`
  lit aussi les années négatives depuis ce jour). La partie visible ne spoile rien ;
  les indices (GoW III à 4 603 jours du premier, *Lore and Legends* : Týr 140 ans,
  Kratos 115, les parents d'Atreus 40, le vase grec du coffre de Týr, d'où 13 + 139
  = 152) sont dans un bandeau replié `.bn.major.cal-sp`, au dessin de Zelda. Texte
  validé par Niko : ne pas y rajouter « GoW III est avant 2018 ».
- **Le synopsis de *Betrayal*** est écrit (le jeu Java de 2007) et dit qu'on le trouve
  encore sur internet, sans spoiler : ni l'Olympe, ni Argos, ni le messager.
- **Badge VO** : le comic Wildstorm, *Fallen God*, *Lore and Legends* et les deux
  vidéos (`SANS_DOUBLAGE` de `titres-es.mjs` / `titres-pt.mjs`). Le comic Dark Horse
  a son édition française (Mana Books, 2019).
- **Les vidéos** portent `link` (au singulier, comme Dragon Age) ; le jeu Facebook
  de *Rise of the Warrior* et *A Call From the Wilds* n'existent plus qu'en vidéo.
- **« Où jouer »** passe par RAWG ; `CONSOLES_FIXES` corrige *God of War III* (PS4,
  PS3) et *Valhalla* (PS5, PC, PS4). *Betrayal* n'a pas de ligne, et c'est juste.
- **Le orange `#ff9a1f`** est celui des logos de la saga grecque (Niko), plus jaune
  que l'orange de Dragon Age (`#e07b39`) et que le vermillon de Blade Runner.
- **Le bouton « remonter »** : `gowtop1.webp` (doré) au repos, `gowtop2.webp` (bleu)
  au survol — Niko a corrigé l'inversion.
- **Le véhicule est la barque** de Kratos et Atreus (`images/vehicules/barque.webp`,
  250 × 110, silhouette de Niko du 6 décembre 2026, retournée tête de dragon à droite,
  remontée d’un quart (`dy` .25) : la voie passe derrière la coque, qui la cache — demandé par Niko).
- **Au radar depuis le 6 décembre 2026**, pour *God of War Laufey* (20 mai 2027, PS5,
  repoussé du 16 février le 4 novembre 2026). Ni TMDB ni RAWG ne datent juste un jeu :
  `source_godofwar` de `radar.py` lit la table `GOW_ANNONCES`, tenue à la main (titre,
  date, synopsis EN/FR sans spoil). **Un report se corrige là.**
  Le site était déjà câblé (`RADAR`, `UNIS`, « À venir ») : seul `radar.py` manquait.

## Alien / Predator, le dix-huitième univers

Publié le 13 décembre 2026, bâti sur la page God of War : **trois timelines** —
Alien, Alien vs. Predator, Predator — et l'ordre de sortie, quatre parcours.
Clé `avp`, **route `alienpredator`** (choix de Niko), d'où `alienpredator: 'avp'`
dans `PROTO` de `SOURCES` (`e-app.js`) et `alienpredator: { u: 'avp' }` dans `RADAR`.

- **Depuis le 17 décembre 2026, AVP est le parcours de base** (sans hash) et
  Alien et Predator ont leur page, `/alien` et `/predator` : voir « Alien, Predator
  et les deux Witcher » dans `notes/07-parcours-ordre-sortie.md`. Ce qui suit
  décrit l'état du 13 décembre.
- **Les quatre parcours, dans l'ordre de la bascule** : Alien (base, sans hash,
  `erasAlien`, 71 entrées, code ALN), `#avp` (`eras`, 119, AVP — **la seule liste
  qui porte les entrées**, les autres ne sont que des `{ref}`), `#predator`
  (`erasPredator`, 24, PRD), `#release` (`erasRelease`, 111 cartes). Six ères
  nommées et illustrées par Niko ; en Predator seul, deux (`ERE_FORCEE`).
- **Les données sortent d'un script** : `node _proto/construire-avp.mjs` écrit
  `data-avp-en.js` depuis le document de Niko (`Desktop/AVP.txt`), cache des
  fiches dans `avp-cache.json`. C'est lui qu'on corrige ; `en-avp.html` s'édite à
  la main. Niveaux validés par Niko : films et *Alien: Earth* essentiels, *Killer of
  Killers* et *Alien: Isolation* importants, le reste optionnel.
- **L'ordre de sortie est écrit dans `SORTIE` du script**, pas dans
  `sorties/avp.json` : cinq ères de production posées par moi, validées par Niko le
  15 décembre 2026 (films originaux, années crossover, années Prometheus, 40e anniversaire, années
  Marvel). Dates relevées sur Xenopedia (`avp.fandom.com`, API MediaWiki) ; une
  série Marvel est datée de son #1, une série Dark Horse par sa période. Les trois
  anthologies (*If It Bleeds*, *Ultimate Prey*, *Eyes of the Dragon*) sont une
  carte chacune. *Kingmaker* (Comics Giveaway Day 2026) est daté du 5 mai 2026 et
  *Extravehicular* du FCBD 2016 (Niko). Le script refuse une clé absente ou une date hors ordre.
- **Les titres français sont ceux de l'édition** : films par TMDB fr-FR (*Aliens
  vs. Predator : Requiem*, pas « Alien vs. Predator 2 »), écrit par la BnF — Vestron
  (*Résistance*, *Cendres* = *Dust to Dust*, *Perdition* = *Dead Orbit*, *Defiance*,
  *Fire and Stone*, *Life and Death*…), Panini (*Les Liens du sang*, *Renouveau*,
  *Dégel*, *Icare*, *Descendance*, *Le Jour du chasseur*, *La Réserve*, *La Dernière
  Chasse*…), Huginn & Muninn (les trois romans de Tim Lebbon et James A. Moore).
  `AVEC_VF` de `construire-avp.mjs` liste l'écrit qui a une édition française ;
  tout le reste de l'écrit et toutes les vidéos portent `lang:'vo'` (66 œuvres).
  Le bouton de parcours « Alien » ne se traduit pas (`ou==='page'` dans
  `traduire-avp.mjs`), sans quoi il devenait le titre du film.
- **Chaque écrit, vidéo et court a son synopsis**, dans `_proto/avp-desc.mjs`
  (`DESC`, `[en, fr, es, pt]`, demandé par Niko le 15 décembre 2026) : écrits par
  moi d'après Xenopedia, sans spoil, rien de recopié. `construire-avp.mjs` pose
  l'anglais et refuse un écrit ou une vidéo sans synopsis ; `traductions-avp.mjs`,
  `es/avp.mjs` et `pt/avp.mjs` lisent le reste. Les courts à fiche TMDB gardent le
  résumé TMDB, le nôtre sert de repli (`d.overview||e.desc`). `LIENS` porte les
  adresses YouTube de Niko. Cinq vidéos virales retirées par Niko (« ça raconte
  rien ») : *Quiet Eye*, *Project Prometheus: Mission*, *Prometheus Transmission*,
  *Phobos*, *Crew Messages* — ne pas les remettre. Une œuvre ajoutée reçoit sa ligne
  dans `DESC`.
- **`fr` et `rg` sont techniques** dans `traduire-avp.mjs` et `traduire-langue.mjs` :
  la franchise d'une œuvre (A, P, X) et le rang d'encre d'une ère.
- **Badge VO ES/PT** : les dix-huit vidéos et courts sont dans `SANS_DOUBLAGE` de
  `titres-es.mjs` / `titres-pt.mjs`.
- **Au radar** : 20th Century Studios et FX Productions par TMDB, garde-fou
  `UNIVERS_TITRE` `\b(alien|aliens|predator|predators|prometheus)\b` ; la suite
  d'*Alien: Isolation* dans `STEAM_ATTENDUS` ; et **`source_marvel`** pour les
  comics. **Ni marvel.com ni Penguin Random House ne se lisent par un script** —
  le calendrier de marvel.com rend 403 à un robot qui se nomme, et le `robots.txt`
  de PRH interdit sa recherche : ne pas contourner. `source_marvel` lit donc
  Xenopedia, les pages à infobox « Comic Book » dont l'éditeur est Marvel Comics,
  une date par numéro. Les crossovers (*Predator Vs. Punisher*, *Alien, Predator &
  Planet of the Apes*, *… Kills the Marvel Universe*) n'entrent pas, le guide les
  écarte. Zéro sortie au premier passage : rien n'est daté après *Fireteam Alpha 2*.
- **Le vert fluo `#a8f20c`** vaut pour les trois timelines (Niko a refusé l'orange
  pour Predator). Bannière `alienpredatortimeline.webp`, bouton « remonter »
  `avptop1/2.webp`. Pas de table `RT` : la timeline mêle romans et comics.
- **Alien / Predator a quitté le vote** (`CANDIDATS`) à sa publication.

**Pokémon : une œuvre, plusieurs arrêts.** Une œuvre commune à deux timelines est
rendue dans chaque colonne. Seul le premier arrêt garde l'`id` ; tout le reste se
cherche par `data-id` (22 décembre 2026).
