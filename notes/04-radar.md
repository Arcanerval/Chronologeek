## Scripts de génération

Tous lisent leur clé TMDB dans la variable d'environnement `TMDB_KEY`
(secret GitHub du même nom). Tous sont rejouables : ils nettoient leur propre bloc
avant de réinjecter. Ils sont deux.

- `runtime.py` — calcule le temps de visionnage par entrée et injecte
  `const RT={id:minutes}`. Workflow `runtime.yml`, déclenchement manuel.
  Il écrit dans **`_proto/data.js`, `_proto/data-mcu.js`, `_proto/data-dc.js`**,
  pas dans les pages : celles-ci sont produites, et une table posée dedans serait
  perdue à la publication suivante. Le workflow enchaîne donc `traduire.mjs` puis
  `publier.mjs` et commite les deux bouts. Avatar n'a pas de table `RT`.
- `radar.py` — radar des sorties, workflow `radar.yml`, une fois par jour
  (`cron: "0 6 * * *"`, soit 8 h à Paris en été, 7 h en hiver). Il n'y a pas
  assez de sorties pour tourner plus souvent.

`dossier.py` et `dossier_i18n.py` ont été **supprimés le 10 août 2026**,
avec leur workflow et leurs deux caches : ils produisaient l'ancien HTML du Dossier et
auraient écrasé `deep-dives/star-wars.html` et `fr/dossiers/star-wars.html`, publiées
depuis `_proto/` depuis la refonte. Rien ne les lançait tout seuls — leur workflow était
en `workflow_dispatch` — mais un clic sur « Run workflow » suffisait, et c'était le seul
vrai risque du dépôt. Les 536 entrées du Dossier vivent dans `_proto/data-dossier-sw.js`,
et c'est là qu'on ajoute. Ne pas les rétablir depuis l'historique git.

### Ce que le radar écarte

`EXCLUDE` porte, par univers, des motifs testés sur « titre + type ». On y trouve
LEGO et les novélisations, et depuis le 5 août 2026 **Batman: Knightfall** : c'est un
film d'animation du Tomorrowverse, hors du périmètre du guide DC, qui suit les
Elseworlds, l'Arrowverse, le DCEU et le DCU. Le motif `\bknightfall\b` attrape les
deux parties annoncées.

Deux exclusions du 13 août 2026. `\bpodcast\b` est dans la clé `*`, donc pour tous
les univers : **Lanterns: The Official Podcast** n'est pas la série Lanterns, c'est
l'émission qui en parle, et TMDB la range parmi les séries — elle arrivait au radar
à côté de la vraie. Aucun des six guides ne suit de podcast. Et côté Star Wars,
`\bthe book of boba fett \d` écarte le **comic** qui adapte la série chapitre par
chapitre : quatre numéros au radar pour une série déjà au guide. Le chiffre suffit à
les distinguer, la série n'en portant pas.

Deux exclusions DC du 13 août 2026, même règle que Knightfall : **Teen Titans
Go!** et **My Adventures with Superman** sont de l'animation télé, hors du
périmètre du guide. Elles sont arrivées avec la lecture des épisodes — DC Studios
produit l'animation aussi, et interroger `air_date` la fait remonter là où la
seule date de première ne la montrait pas. **Krypto Saves the Day!** (courts
animés pour enfants) les a rejointes le 9 octobre 2026, motif `\bkrypto\b`.

Retirer une entrée de `radar.json` à la main ne suffit pas : le fichier est régénéré
chaque jour. C'est dans `EXCLUDE` que l'exclusion doit vivre — le JSON n'est nettoyé
en plus que pour ne pas attendre le lendemain.

### Les cinq sources du radar

`source_tmdb` sert six univers sur huit, par **société de production** —
Lucasfilm, Marvel Studios, DC Studios, Avatar Studios, AMC Studios, Ubisoft
Film & Television.

**Dragon Age n'est pas au radar, et c'est délibéré.** Le septième univers est
fait de jeux, de DLC, de romans et de comics : TMDB ne connaît aucun des quatre
comme sortie datée, et interroger Electronic Arts ou BioWare par société
ramènerait le catalogue EA entier. Il faudrait une cinquième source — RAWG, dont
la page porte déjà la clé — et il n'y a rien à annoncer : *The Veilguard* est
sorti, rien n'est daté après lui. La page publie donc sa timeline sans entrer au
radar, et l'accroche de « À venir » continue de n'énumérer que les six univers
que le radar suit.
`source_avatar_almanac` y ajoute l'écrit, que TMDB ne couvre pas,
`source_wookieepedia` la timeline des médias canon Star Wars, et
`source_witcher` les jeux, livres et comics de The Witcher — voir plus bas.
`source_bladerunner`, posée le 5 novembre 2026, lit les comics de Titan sur
bladerunner.fandom.com : un tableau par série, un lien « … #2 » et sa date. Titan
l'emporte sur lui depuis le 12 décembre 2026 (`source_titan`).

**La période dans l'univers, posée le 6 décembre 2026** (demandé par Niko) : la
carte du radar affiche `era` en « Période », comme Wookieepedia le fait depuis
toujours. Pour les autres sources, `ERAS` de `radar.py` la pose après le
dédoublonnage, par `(univers, titre normalisé)`, au format de la timeline et
jamais traduite. **Seulement quand une annonce officielle ou un wiki fiable la
donne**, source en commentaire : *Starfighter* « c. 40 ABY » (Lucasfilm, cinq
ans après l'Épisode IX), *God of War Laufey* « Year 152+ » (pendant 2018 et
Ragnarök), *Seven Havens* S2 « 399 AG » (Avatar Almanac). L'Almanac donne aussi
sa `Chronology` (« XX AG » quand elle est inconnue, écartée), lue comme période
depuis le même jour, et son type s'arrête au champ suivant : la carte d'*Enter
the Blue Spirit* affichait « Graphic Novel Chronology: XX AG Release Date… ».

**Le relevé du 6 décembre 2026, univers par univers** : rien de daté au jour pour
Dragon Age, DC Animation, Borderlands (story pack 2 sorti le 10/09/2026), Assassin's Creed (*Hexe* en juin 2027 n'est
qu'une fuite), Jurassic World (9 juin 2028 est une rumeur), Star Trek (*Starfleet
Academy* S2 en mars 2027, *Strange New Worlds* S5 à l'été, sans jour), ni pour
Marvel au-delà du radar (*Daredevil: Born Again* S3 en mars 2027, sans jour).
**Zelda reste hors radar** : *Age of Calamity Definitive Edition* (25/02/2027) est
un Hyrule Warriors, que le guide écarte, et le film (30/04/2027) n'est pas un jeu.
Le film n'est pas canon, tranché par Niko le même jour : ne pas le reproposer. Les quatorze autres sont relevés par les
sources existantes.

**Resident Evil est au radar depuis le 12 décembre 2026**, par `source_residentevil` :
*Echoes of Spencer*, l'extension de *Requiem* (19 mars 2027), est dans `RE_ANNONCES`,
tenue à la main. *Resident Evil Veronica* (automne 2027, sans jour) attend sa date
chez Steam, voir ci-dessous.
***Resident Evil Fragments*** (TMDB `tv/345416`, « 2027 ») entre au premier épisode daté
d'un autre jour que le 19 mars, qui n'est que l'avant-première de trois épisodes dans
l'Anniversary Edition de *Requiem*. Le journal du radar dit ceux qui attendent.

**Steam et les éditeurs, posés le 12 décembre 2026** (demandés par Niko). Trois sources
qui passent après les wikis :

- **`source_steam`** lit chaque nuit les jeux de `STEAM_ATTENDUS` : *The Witcher 4*,
  *Songs of the Past*, *Resident Evil Veronica* par leur fiche ; *Hexe*, *Invictus*,
  *Eclipse*, le prochain *Jedi*, le remake de *The Witcher* et un éventuel Story Pack 3 de
  Borderlands 4 par une recherche, faute de fiche. Un jeu entre le jour où la fiche
  porte une date au jour, jamais sur « 2027 » — **à vérifier alors chez l'éditeur**,
  Steam écrivant parfois la veille. Un jeu annoncé de plus = une ligne dans la table.
- **`source_darkhorse` et `source_titan`** lisent le catalogue des éditeurs de comics
  (Witcher, God of War, Assassin's Creed, Borderlands ; Blade Runner, Assassin's Creed).
  **Leur date l'emporte sur celle du wiki** : au premier passage, trois étaient périmées
  et l'album *The Witcher: Eternal Flame* (15 juin 2027) manquait. Seuls un numéro ou un
  album inédit entrent : les recueils, éditions et livres d'art sont écartés
  (`EDITEUR_HORS`). Aucun texte d'éditeur n'est repris : le synopsis s'écrit dans
  `EDITEUR_SYN`. Un site muet reprend ses cartes de la veille. Ils remplacent
  `BR_ANNONCES`. **Une date de Titan qui bouge se reporte dans `sorties/numeros.mjs`**,
  puis la chaîne Blade Runner.
- **Ce qui reste aux wikis** : les romans, les comics Star Wars (Wookieepedia) et Avatar
  (l'Almanac), tous deux bien tenus. **Legendary ne date pas ses comics** : un comic
  Monsterverse s'ajoute à la main, dans `MV_ANNONCES` de `radar.py` (posée le
  13 décembre 2026, relevée sur Wikizilla et le wiki Godzilla) : *Monarch: The Lost
  Adventures* au 21 septembre 2027, *Godzilla x Kong: Supernova – Day One* qui attend
  son jour (« printemps 2027 »). *Justice League vs. Godzilla vs. Kong* n'y entre pas,
  le guide n'a pas les crossovers DC. La recherche de prhcomics.com refuse les scripts et
  celle de penguinrandomhouse.com est interdite par son `robots.txt`.
- `borderlands` et `zelda` sont entrés dans `UNIVERSES` ce jour-là, sans sortie :
  « À venir » proposait leur agenda, et le fichier n'existait pas.

**The Witcher : *The Last Wish – The Complete Collection* reste au radar** (Dark
Horse, 22 décembre 2026 d'après l'éditeur), tranché par Niko le 6 décembre 2026. C'est un recueil
des six adaptations des nouvelles déjà au guide (`wc-grain`, `wc-lesser`,
`wc-edge`, `wc-lastwish`, `wc-price`, `wc-witcher`), plus une seule histoire
inédite, l'adaptation de *The Voice of Reason*. **À sa sortie, seule cette
adaptation entre dans la timeline**, colonne CD Projekt RED, en `bonus`, comme
les six autres : le recueil lui-même n'y entre pas.
Le 16 décembre 2026 il a quitté le radar sans un mot : la carte tenait par le
wiki, que Dark Horse ne faisait que corriger, et « collection » tombe sous
`EDITEUR_HORS`. Le jour où le wiki ne l'a plus datée, rien ne la reposait.
Depuis le 17, **un titre qui a son synopsis dans `EDITEUR_SYN` entre toujours**,
qu'`EDITEUR_HORS` l'écarte ou non : écrire ce synopsis, c'est le décider.

**Un wiki muet reprend la veille**, depuis le 20 octobre 2026. Ce jour-là
Fandom a rendu 503 à l'API et 403 à la page : les quatorze comics et romans
Star Wars ont quitté le radar d'un coup, et rien d'autre que deux lignes de
journal ne le disait. `main()` relit donc `radar.json` avant de tourner, et
une source wiki (Almanac, Wookieepedia, AC, Witcher) qui ne rend **aucune**
entrée reprend les siennes de la veille, tant qu'elles sont à venir dans l'un
des deux pays. TMDB n'y est pas : il sert six univers, et une panne s'y
verrait partout.

**DC Animation n'est pas au radar non plus, publié le 4 septembre 2026.**
Ses trois continuités sont closes — le DCAU s'est terminé en 2019, le DCAMU
en 2020, et l'Arkhamverse n'a rien d'annoncé après *Arkham Shadow*. Le studio
qui les porte est déjà interrogé par la colonne DC, et ce qu'il annonce
aujourd'hui appartient au DCU, pas à ces trois-là. La page publie donc sa
timeline sans entrer au radar, comme Dragon Age, et l'accroche de « À venir »
continue de n'énumérer que les six univers que le radar suit.

**Un film peut se suivre par sa fiche TMDB**, depuis le 17 décembre 2026 :
`TMDB_ATTENDUS` de `radar.py`. Le 7 décembre, la fiche de *Spider-Man: Beyond
the Spider-Verse* a perdu ses sociétés de production, `/discover` ne la rendait
plus et le film a quitté le radar sans un mot. Un film Sony (ou tout film que
les sociétés ne ramènent pas) se pose là, par son identifiant. Le même audit
(tous les retraits de carte avant leur date, depuis le 15 octobre) n'a rien
trouvé d'autre : les comics Star Wars de la panne du 20 octobre sont tous sortis
depuis, *The Hero Awakens* et *Iron Man and His Awesome Friends* sont écartés
exprès, et les séries *Blue Beetle* et *Mister Terrific* (7 juillet 2027, une
date de remplissage) ont été supprimées de TMDB.

**Jurassic World est au radar depuis le 13 décembre 2026** (demandé par Niko), par
`source_tmdb` : Universal Pictures, Amblin Entertainment et DreamWorks Animation
(les séries) dans `TMDB_COMPANY_NAMES`, avec le garde-fou `UNIVERS_TITRE`
`\bjurassic\b` — les trois produisent tout leur catalogue. Clé de radar `jurassic`,
comme sur « À venir » ; route `jurassicworld` dans `RADAR` d'`e-app.js`, et `UNIS` de
l'agenda. La suite de *Rebirth* (TMDB `1714034`) n'a pas de date : le premier
passage rend 0 sortie, et la carte paraîtra le jour où TMDB la datera.

**The Witcher est au radar depuis le 20 septembre 2026, et sa source est un
wiki.** C'est le seul univers dont les sorties sont des jeux, et ni TMDB ni
RAWG ne les tient : RAWG, qui sert déjà les fiches de jeux des pages, ignorait
*The Witcher 3 Remastered* à neuf jours de sa sortie et datait *Songs of the
Past* au 31 décembre 2027, une date de remplissage. `source_witcher()` lit donc
**witcher.fandom.com** par l'API MediaWiki standard — celle de Fandom répond
403, comme partout ailleurs — et ratisse quatre catégories : Games, The
Witcher 3 expansions, Books, Comics, une centaine de pages en quatre requêtes.

Trois choses à savoir :

- **Une page de jeu porte toutes ses sorties sur une seule ligne**, séparées
  par des `<br/>`, et la mention entre accolades dit de laquelle il s'agit :
  `29 September 2026 {{Small|Remastered, anticipated}}`. Elle devient le
  sous-titre de la carte — « The Witcher 3: Wild Hunt — Remastered » —, sans
  quoi le radar annoncerait un jeu de 2015. **C'est ce qui fait entrer un
  remaster qui n'a pas de page à lui**, et « anticipated » n'entre pas dans
  le titre : il dit que la date n'est pas tombée, pas quelle édition sort.
- **Les extensions ont leur propre catégorie**, et leur page ne porte pas le
  nom du jeu : « Songs of the Past » seul, à côté de Star Wars et de Marvel,
  ne dit pas de quoi il s'agit. `WI_PREFIXE` le repose. Leur type `DLC` prend
  la couleur et le libellé du jeu (`("dlc", "game")` dans `_KIND_MATCH`) : la
  page n'a pas de case pour lui, et une extension est bien une sortie de jeu.
- **`loose_date` lit « 29 September 2026 » depuis ce jour-là.** Elle ne
  connaissait que « September 29, 2026 » ; le wiki Witcher écrit l'autre
  forme, et toutes ses dates tombaient en « vague » sur l'année seule.
- **Une série de comics se lit numéro par numéro depuis le 5 novembre 2026.** Le
  champ écrit « 1st issue: May 26, 2021 », parfois sur plusieurs lignes : la mention
  devant la date la faisait tomber en « vague », et seule la première ligne était
  lue. Aucun numéro de série n'arrivait donc au radar, sans rien dans le journal
  que « sans date ». La carte s'appelle maintenant « … #2 ».

**Assassin's Creed est au radar depuis le 25 août 2026, et sa colonne est vide.**
C'est voulu, et ce n'est pas le cas de Dragon Age : la saga a bien sept œuvres
annoncées — Hexe, Invictus, Jade, le jeu mobile Netflix et les trois séries —
mais **aucune n'a de date**. `main()` écarte les entrées sans date, et
`e-a-venir.html` n'affiche de colonne et de bouton de filtre que pour un univers
qui a au moins une carte : la colonne paraîtra donc toute seule le jour où une
date tombera. Rien à rebrancher à ce moment-là — sauf l'accroche, voir plus bas.

Deux sources pour lui, et une troisième qui n'en est pas une :

- **`source_assassinscreed`** lit la section « Upcoming Assassin's Creed
  releases » du blog de Kulurak sur le wiki Assassin's Creed, par l'API
  MediaWiki standard — celle de Fandom, `/api/v1`, répond 403, comme pour
  Wookieepedia. Le tableau donne la date, un code de type (VG, MG, F, B, C) et
  le titre entre `''`. Trois lignes désignent leur page par une **redirection**
  (« Hexe » pour « Codename Hexe ») : `ac_intros` reporte le contenu du titre
  d'arrivée sur celui de départ, sans quoi ces trois-là sortaient sans synopsis.
  Et `fill_wiki_synopses` ne sert pas ici : elle interroge starwars.fandom.com
  en dur.
- **`source_tmdb`**, qui connaît la série Netflix (`tv/209962`) mais **sans date
  de première** : `/discover` filtre sur `first_air_date` et ne la voit donc pas.
  Elle arrivera d'elle-même le jour où Netflix en annoncera une.
  `UNIVERS_TITRE["assassinscreed"]` exige `\bassassin.?s creed\b` — l'apostrophe
  est facultative, TMDB écrit les deux — parce qu'« Ubisoft » tout court ramène
  Rayman Minis, Splinter Cell: Deathwatch, Side Quest et Mythic Quest. Même
  garde-fou qu'Avatar et The Walking Dead.
- **IMDb n'est pas lisible par un script.** La fiche de la série existe
  (`tt13363220`, TMDB la désigne), mais imdb.com répond **202 et une page vide**
  — un mur anti-robot AWS WAF — à toute requête, même avec un user-agent de
  navigateur, et une IP de GitHub Actions n'arrangerait rien. Ne pas le
  reproposer : TMDB porte la même fiche, avec les dates par pays, les synopsis
  dans les deux langues et l'affiche.

**The Walking Dead a le même garde-fou, pour la même raison.** AMC Studios,
AMC Networks et Skybound portent aussi Mad Men, Breaking Bad et Interview with
the Vampire : sans motif de titre, la lecture des épisodes ramènerait la grille
AMC entière. `UNIVERS_TITRE["twd"]` exige `\bwalking dead\b`, et les quinze
œuvres de la timeline le disent toutes — « Fear the… », « Tales of the… »,
« The Walking Dead: Dead City ».

`source_startrek` est la quatrième, et elle passe elle aussi par **TMDB** depuis le
13 août 2026. Elle interrogeait Memory Alpha, faute de savoir isoler la franchise :
Paramount produit tout le reste du catalogue, et chercher par société aurait ramené
le cinéma entier. Mais un guide qui ne suit que des films et des séries n'a rien à
aller chercher dans un wiki — TMDB les connaît mieux, avec les dates par pays, les
synopsis dans les deux langues et le découpage en épisodes que le portail annonçait
à la main, une semaine à la fois. Ce que Memory Alpha donnait en plus — coffrets
Blu-ray, comics IDW, romans — est justement ce que le guide écarte.

La franchise se retrouve de deux façons, réunies puis dédoublonnées par `main()` :
le **mot-clé TMDB** « star trek », résolu dynamiquement comme les sociétés le sont,
et la **recherche par titre**, parce qu'une annonce fraîche arrive souvent avant que
quiconque ait posé le mot-clé sur sa fiche. La recherche par titre exige que le
titre commence par « Star Trek » — sans quoi elle ramène les documentaires et les
hommages, et « The Center Seat: 55 Years of Star Trek » n'est pas un épisode.

**`ST_TITRE` vaut aussi pour les séries en diffusion.** Le mot-clé TMDB est posé
par les contributeurs sur tout ce qui *parle* de la franchise, pas seulement sur
ce qui *en est* : le 13 août 2026, il a rapporté vingt et un épisodes de
« A Captain's Log », une émission d'entretiens, sous la bannière Star Trek. Le
motif `\bpodcast\b` de la clé `*` ne l'attrapait pas — son titre ne le dit pas.
C'est donc le titre qui tranche, à l'entrée du chemin « hors catalogue », comme
`UNIVERS_TITRE` le fait pour Avatar. Une série de la franchise s'est toujours
appelée « Star Trek: quelque chose ».

### Les épisodes, semaine par semaine

Une série qui diffuse n'est plus une sortie : sa date de première est passée, et
`/discover`, qui filtre sur `first_air_date`, ne la voit donc plus. Ses épisodes,
eux, sortent chaque semaine — et c'est ce qu'un radar doit annoncer. Les cinq
univers les ont depuis le **13 août 2026** ; seul Star Trek en avait, et
`TRACKED_SHOWS`, la liste d'ids à tenir à la main, a disparu avec.

Trois fonctions, partagées par `source_tmdb` et `source_startrek` :

- `tmdb_series_qui_diffusent()` — le seul filtre de `/discover/tv` qui retrouve
  une série au milieu de sa saison est **`air_date`**, qui porte sur les épisodes
  là où `first_air_date` porte sur la série. Le paramètre `cle` vaut
  `with_companies` pour les quatre univers qui se désignent par leur studio, et
  `with_keywords` pour Star Trek, que Paramount ne suffit pas à isoler.
- `tmdb_saison()` — la saison dans les deux langues, appariée par **numéro
  d'épisode**, jamais par rang dans la liste.
- `tmdb_episodes()` — la fiche de la série donne la saison en cours
  (`next_episode_to_air`), puis la saison entière rend la grille sur plusieurs
  semaines au lieu du seul épisode suivant. *The Original Series* n'a pas de
  prochain épisode, et la fiche est le seul endroit qui le dise.

**L'âge d'une série ne dit rien de ce qu'elle a encore à sortir.** Star Trek
n'appelait `tmdb_episodes()` que pour les séries dont la première avait moins de
trois ans, `ST_FRAICHEUR`, pour s'épargner des fiches. Ce filtre a fait tomber
l'univers entier au premier vrai passage, le 13 août 2026 : « 0 film(s),
0 série(s), 0 épisode(s) — 27 fiche(s) série lues », et une colonne « Rien à
venir » au radar. *Strange New Worlds* a débuté en 2022 et diffuse aujourd'hui ;
la fenêtre la jetait, ainsi que tout ce qui dure. `ST_FRAICHEUR` a été retiré —
le catalogue tient en une trentaine de fiches, on les demande toutes, et
`tmdb_series_qui_diffusent()` par mot-clé complète pour les séries qui ne
commencent pas par « Star Trek ». Ne pas remettre de fenêtre comptée depuis la
première : c'est `next_episode_to_air` qui répond, rien d'autre.

**Le titre d'une carte d'épisode est celui de la série, et rien d'autre.** La
saison et le numéro sont dans `ep`, et la page les écrit sous le nom. Accrocher
le titre de l'épisode donnait deux cartes qui ne se ressemblaient pas : l'anglais
rendait `Teen Titans Go! — "Teen Titans Go to the Repair Shop (1)"`, le français
`Teen Titans Go! — « Épisode 45 »`, TMDB n'ayant pas traduit le titre. `S9E45`
s'écrit pareil des deux côtés. Le dédoublonnage de `main()` porte donc aussi sur
`ep.s` / `ep.e` : sur le seul titre, une saison entière se réduirait à une carte.

**`UNIVERS_TITRE` est né de là.** Le filtre par société ne suffit plus dès qu'on
interroge `air_date` : **Nickelodeon Animation Studio produit tout le catalogue de
la chaîne**, et il est dans la liste d'Avatar parce qu'« Avatar Studios » seul ne
porte pas *Seven Havens*. Tant que le radar ne demandait que les séries dont la
première est à venir, ça ne se voyait pas — il y en a peu. Le premier passage a
ramené douze épisodes de *SpongeBob SquarePants*, *The Patrick Star Show* et
*Rock, Paper, Scissors* au radar Avatar. Le titre doit maintenant répondre à
`\b(avatar|korra|aang|airbender)\b`, et il est jugé **avant** que la fiche soit
demandée — une fiche coûte trois requêtes. Lucasfilm, Marvel Studios et DC Studios
ne désignent qu'un univers : eux n'ont pas de garde-fou. C'est la même idée que
`ST_TITRE`, que Star Trek applique à sa recherche par titre.

Chaque épisode porte `ep:{s,e,mark}`, et cette clé n'existe que là — la poser à
`null` sur les huit cents autres entrées n'apprendrait rien à la page. `mark` vaut
`premiere` au premier épisode, `finale` au dernier, `saison` quand la saison sort
d'un bloc, et `""` entre les deux. La page en tire une pastille à contour : verte
avec un triangle, orange avec un drapeau, bleue avec trois barres, et le numéro
écrit `S2E05` dans les deux langues.

**Une saison qui tombe d'un bloc n'est pas treize sorties, c'en est une.**
*Avatar: Seven Havens* lâche ses treize épisodes le 09/10 ; sans regroupement, la
journée comptait treize cartes au même nom que seul leur numéro distinguait.
`tmdb_episodes()` n'en rend alors qu'une, avec `e:0` — la saison entière n'a pas
de numéro d'épisode, et la page s'arrête à « S1 ». Deux garde-fous : il faut au
moins deux épisodes, et la saison doit être **complète** au sens d'`episode_count`
— quatre épisodes du même jour sur treize sont un lot, pas une saison. Si le bloc
tombe le jour de la première, rien n'est ajouté : c'est la carte de la série qui
reçoit le repère.

Deux pièges qui ont chacun leur garde-fou dans `tmdb_episodes()` :

- **Une saison n'est pas toujours listée en entier.** Si TMDB annonce dix épisodes
  et n'en donne que quatre, le dernier connu est un épisode du milieu, et il
  sortirait marqué « finale ». Le repère n'est posé que si `episode_count` de la
  fiche vaut le nombre d'épisodes rendus.
- **Une série neuve s'annonce deux fois.** Elle arrive par `first_air_date` comme
  « Série », et son S1E1 arrive par `air_date` le même jour et sous le même nom :
  deux cartes pour une seule sortie. `sauf_le` écarte l'épisode qui tombe le jour
  de la première. Mais **son repère n'existait que sur la carte écartée** : la
  carte qui reste était la seule du radar à ne rien dire de son rang, et
  « Lanterns » s'annonçait sans sa mention « Première ». La carte d'une série
  porte donc `PREMIERE` d'emblée — les deux `/discover/tv` filtrent sur
  `first_air_date`, qui est par définition le jour du premier épisode, et le
  repère est connu sans rien demander de plus. `tmdb_episodes` l'affine ensuite
  en rendant `(compte, repère du premier)`, ce qui ne sert que si TMDB a la
  grille : *Avatar: Seven Havens* et *VisionQuest* n'ont pas encore la leur.

### Les dates du radar

Un film ne sort pas le même jour partout. `radar.py` écrit la sortie **US** dans
`date_sort` / `date_txt` et la **française** dans `date_sort_fr` / `date_txt_fr`,
laissées vides quand les deux coïncident.

TMDB ne filtre `/discover` que sur `primary_release_date`, la **première sortie
au monde**, qui n'est ni l'une ni l'autre. Interroger à partir d'aujourd'hui
faisait donc disparaître un film avant sa propre date. La fenêtre remonte
maintenant de `FILM_LOOKBACK` (45 jours) dans le passé pour les films, et c'est
`tmdb_country_dates()` qui tranche : l'entrée reste au radar tant que **l'un des
deux pays** ne l'a pas vue sortir, le jour J compris.

`radar.json` porte donc l'union des deux pays, et chaque langue coupe à sa propre
date dans `cg-upcoming.js` (`stillUpcoming`). Brand New Day reste sur « À venir »
jusqu'au 29/07 et sur « Upcoming » jusqu'au 31/07.

Ne pas remettre de filtre `d < TODAY` avant la lecture des dates par pays : c'est
précisément ce qui annulait la fenêtre élargie.

Après avoir poussé une page à la main, **relancer l'action concernée** : les pages
livrées n'ont pas la table `RT`, c'est l'action qui l'injecte. Pousser d'abord,
lancer ensuite, sinon le push écrase la table.

### Les affiches, posées le 19 août 2026

`add()` prend un `poster`, et les quatre appels TMDB — les deux de
`source_tmdb`, celui des films de `source_startrek`, les deux de
`tmdb_episodes` — y passent `poster_path`. Les épisodes reprennent l'affiche de
leur série : TMDB donne bien une vignette par épisode (`still_path`), mais une
image de plateau ne se reconnaît pas au vol là où une affiche se reconnaît.

Trois choses à savoir :

- **On stocke le chemin nu** (`/8Vt6.jpg`), jamais l'URL. La page compose
  `https://image.tmdb.org/t/p/w342` + le chemin, et choisit donc sa taille sans
  qu'on regénère le radar. `radar.json` tient en 28 Ko ; vingt-cinq URL
  entières le gonfleraient pour rien.
- **La clé est absente quand il n'y a pas d'affiche**, comme `ep`. Wookieepedia
  et l'Avatar Almanac n'en ont aucune — 19 des 44 sorties, les comics Star Wars
  et les romans Avatar. La carte n'affiche alors rien du tout.
- **La règle « WebP local ×4 » ne s'applique pas ici.** Ces images restent chez
  TMDB : le radar est régénéré chaque jour, et rapatrier vingt-cinq fichiers
  quotidiens ferait grossir le dépôt sans fin. Le ×4 vaut quand même pour la
  taille demandée — 82 px de rendu, donc `w342`, le palier TMDB juste au-dessus
  de 328.

**Côté page, l'affiche n'existe qu'une fois la carte ouverte.** Elle est dans le
corps du `<details>`, à gauche du synopsis, et `row()` ne pose qu'un
`<span class="po" data-po="…">` vide : c'est un `toggle` capté sur `#cal` qui
écrit le `<img>`, une seule fois.

`loading="lazy"` ne suffisait pas, et c'est le piège : **un `<img>` dans un
`<details>` fermé est chargé quand même** dès que sa ligne est à l'écran. Vérifié
au navigateur — vingt-cinq affiches, près d'un mégaoctet, sur une page où la
plupart des cartes restent repliées. L'événement `toggle` ne remonte pas : il se
capte (`addEventListener('toggle', …, true)`).

Le radar n'aura ses affiches qu'au prochain passage de `radar.yml` (cron 6 h UTC,
ou « Run workflow »). D'ici là les cartes s'ouvrent comme avant, sans image.

### La fiche TMDB, posée le 19 août 2026

L'affiche seule ne disait rien de plus que le titre. La carte ouverte porte
maintenant la bande des six pages d'univers : synopsis, année, deux genres,
note et bande-annonce. `add()` prend un `tmdb` (l'identifiant) et un `media`
(`movie` ou `tv`, le segment d'URL de l'API), posés par les cinq mêmes appels
que `poster` ; 25 des 44 sorties en ont, les 19 autres venant de Wookieepedia
et de l'Avatar Almanac.

**Rien d'autre n'est stocké, et c'est délibéré.** La note bouge avec les votes,
la bande-annonce paraît quand elle paraît : les figer dans un fichier régénéré
chaque nuit ne les tiendrait pas plus à jour que l'appel direct, et
`radar.json` porterait quarante fiches dont on n'ouvre qu'une poignée. La page
appelle donc TMDB elle-même à l'ouverture (`ficheTmdb`), avec la clé publique
déjà présente dans les douze `data-*.js` du site. Deux requêtes, une troisième
pour un épisode.

**La disposition est celle des six pages d'univers, au pixel près** : les
quatre mesures sur une ligne — `<strong>Année</strong> 2026`, Genre, Note,
Période — et la bande-annonce en dessous, seule. Une même donnée doit se lire
au même endroit d'une page à l'autre. Seule l'encre du bouton change : les
pages d'univers n'en ont qu'une, le radar en aligne six, et `var(--c)` porte
celle de la ligne.

La **Période** est la seule mesure que TMDB ne donne pas : elle vient de la
pastille `.era` de l'en-tête, lue dans le DOM plutôt que portée deux fois. Ne
pas s'étonner de ne la voir nulle part — seul Wookieepedia pose une ère, et ses
entrées n'ont pas de fiche TMDB. La mesure attend celle qui en aura une.

Quatre points qui ont demandé un arbitrage :

- **Le synopsis d'épisode passe avant celui de la série, mais pas avant
  l'anglais déjà là.** Douze des vingt épisodes du radar n'ont aucun synopsis
  chez TMDB, et aucun n'en a en français. Strange New Worlds S4E5 a le sien en
  anglais dans `radar.json` : « une panne de téléporteur change tout l'équipage
  en marionnettes » apprend plus que le pitch de la série, et il est conservé
  avec son badge EN. La série ne reprend la main que si la carte n'avait rien —
  Lanterns S1E2, par exemple — ou s'il ne s'agit pas d'un épisode, où c'est la
  même fiche, mieux traduite.
- **Les deux tiennent, l'épisode d'abord.** Le résumé de la série revient sous
  celui de l'épisode, sous l'intitulé « La série », plus petit et plus pâle :
  qui arrive au radar sans connaître Strange New Worlds n'avait rien pour la
  situer. Rien n'est ajouté quand la carte affiche déjà le résumé de la série.
- **Une œuvre pas encore sortie n'a pas de votes.** TMDB rend `0`, et
  « ★ 0.0/10 » se lit comme un jugement là où c'est un silence : la pastille
  n'est posée que si la note existe. Clayface n'en a pas, Lanterns si.
- **Sous 560 px, la bande passe sous l'affiche.** La colonne de texte fait
  170 px : les mesures s'y empilaient une par ligne, et la carte ouverte
  gagnait cent pixels. `.bd` devient une grille, `.inf` s'efface en
  `display:contents`, `.syn` reste en colonne 2 et `.ser`, `.tm`, `.tr`
  prennent `grid-column:1/-1`. Le bouton a besoin en plus de
  `justify-self:start` : un `inline-block` devenu item de grille s'étire sur
  toute la colonne, et son biseau partait à deux cents pixels de son texte.

Tout cela vit dans un bloc `i18n-off` : les deux libellés (« Bande-annonce » /
« Trailer ») sont choisis à l'exécution, comme les noms de mois.

**Les durées de Rebels sont écrites à la main** (`MANUAL_MINUTES` de `runtime.py`,
22 décembre 2026). TMDB fond en un numéro, ou range hors saison, les épisodes
doubles que le site compte pour deux, comme Disney+ : le calcul par numéro perdait
24 min sur la saison 3 et 23 sur la saison 1.
