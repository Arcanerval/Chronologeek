### Resistance dans la timeline Star Wars, posée le 1er décembre 2026

Décidé par Niko, qui l'avait écartée jusque-là : Griff (Galactic Racer), le père
de Kaz (The Mandalorian), Phasma et Poe y gagnent du lore. Deux cartes `bonus` en
découverte (S1 en FLASHBACK + EN PARALLÈLE après le 7, S2 après le 8), et **le
découpage de Niko en reprise** : S1 É1-19, puis Battlefront II M12 (EN PARALLÈLE,
« Pendant Resistance S1 », date « 34 ABY »), le 7, S1 É20-21 + S2 É1 pendant le 7
(un morceau qui couvre les deux saisons), Résurrection (FLASHBACK + EN PARALLÈLE dans
les deux parcours), le 8, S2 É2-19 entre le 8 et le 9 — le 8 tient en un ou deux
jours. **Numérotation du guide** : *The Recruit* et *The Escape* comptent double
(`doubles` d'`ordre-sortie.mjs`, `79093|1` et `79093|2`). Les fillers ne sont pas
retirés (quatre au plus, selon Niko). Les **courts métrages** prennent sa place dans
« Ce qui est écarté », texte anglais de Niko (`RETOUCHES` de `traduire.mjs`). Pas de
carte aux Nouveautés : la série n'est pas une sortie.

**Au Dossier, six repères écran le 3 décembre 2026**, places de Niko : S1E1-16 entre
*La Décrypteuse* et *Phasma*, S1E17-19 juste avant l'Épisode VII, S1E20-S2E1 entre
*Black Spire* et *Attack on Starkiller Base*, S2E2-10 entre *Path of the Lightsaber* et
*Poe Dameron 26-31*, S2E11-17 entre *Renaissance* et *Allégeance*, S2E18-19 juste avant
l'Épisode IX. Titres d'épisodes de TMDB, anglais dans `TRADUCTIONS` de `traduire.mjs`.
**Young Jedi Adventures y entre le 14 décembre 2026**, six repères, places de Niko :
S1E1-24 juste avant *La Lumière des Jedi* (233-232 BBY), S1E25 juste après (« Pendant La
Lumière des Jedi »), S2E1-20 juste derrière, S2E21-23 après *Les Aventures 3-5*, S3E1-4
juste avant *L'Orage Gronde* (232-231 BBY), S3E5-7 juste après (231-230 BBY, « Épilogue
après La Chute de l'Étoile »). **Niko avait écrit « S2E21 »** : TMDB compte 23 épisodes en
saison 2, et Wookieepedia place les trois derniers (*Yoda Rescue* à *The Battle of Tenoo*)
après *HRA* 3 — d'où « S2E21-23 ». Le titre d'un repère est le dernier segment de son
dernier épisode (TMDB double ses épisodes, « A / B »). Un repère écran peut porter une
`note` (`.scr-n`, posée ce jour-là dans `screenRow()`), et `pairesEcran` sait que
plusieurs repères neufs peuvent se suivre. « Ce qui est écarté » la nomme à
côté de *The Acolyte*, « les seuls médias cinématographiques » de la Haute République
(reformulé à la demande de Niko le 15 décembre 2026 ; `REECRITS` + `RETOUCHES`, et `es/`,
`pt/dossier.mjs`).
**75 repères écran** depuis, écrits à la main dans `e-dossiers.html` (trois fois) et
`traduire-pages.mjs`. **Les repères s'apparient à la référence par leur titre**, plus par
leur rang (`pairesEcran` de `traduire.mjs`) : un repère neuf décalait l'anglais de tous
ceux qui le suivent.

**« Où regarder » et « Où lire » suivent `covers`** depuis le même jour (`e-app.js`) :
un morceau de second parcours n'avait pas de type et la ligne manquait sur tous les
morceaux recollés ou découpés (The Clone Wars en reprise compris).

### Forces of Destiny dans la timeline Star Wars, posé le 2 décembre 2026

Demandé par Niko : neuf courts, type **`video`** (badge VIDÉO `#f472b6`, `--t-video`
dans `e-starwars.html`), niveau `bonus`, places données par Niko : *Teach You, I Will*
et *Unexpected Company* entre TCW S3E9 et S3E10, *A Disarming Lesson* entre Rebels S1
et S2, *The Stranger* et *Accidental Allies* entre Rebels S2E10 et E11, *Bounty of
Trouble* entre S2E15 et E16, *Art History* juste avant Andor S2E7 (Niko l'a écrit
« après Legacy of Mandalore », S3E16 ; la carte Rebels finit à S3E17 et n'a pas été
coupée pour un épisode), *Bounty Hunted* entre Outlaws et l'Épisode VI, *An Imperial
Feast* entre l'Épisode VI et le prologue de Battlefront II. Titres français ceux de
Star Wars Kids France (« Forces du Destin — … »), anglais ceux de Lucasfilm.

- **Trois blocs coupés pour les recevoir**, l'identifiant d'origine gardé sur le
  premier morceau : `sw-tcw-21` / `sw-tcw-21b`, `sw-rebels-s1` / `sw-rebels-s1b`,
  `sw-rebels-s2` / `-s2b` / `-s2c`. Une coche posée avant sur le bloc entier ne passe
  pas aux morceaux neufs. Leurs durées sont relevées chez TMDB dans `RT`.
- **Le lien change de langue** : `links` porte la vidéo française, et `LIENS_EN` de
  `traduire.mjs` la remplace par l'anglaise (YouTube, Dailymotion, Facebook) ;
  l'espagnol et le portugais, qui descendent de l'anglais, la reprennent. Le contrôle
  de structure l'accepte (`CLE_TECHNIQUE`, même table).
- **La fiche n'a pas de TMDB** (`tmdb:"0"`, `media:"video"`) : `loadRich()` pose le
  résumé (`desc`, écrit ici), la période et « ▶ Voir la vidéo ». Durée `rt` dans
  l'entrée, dates de mise en ligne dans `dates` d'`ordre-sortie.mjs` (Wookieepedia).
- **« Ce qui est écarté »** : « Forces of Destiny », texte anglais de Niko
  (« eachothers » corrigé), posé par `RETOUCHES` après les courts de Resistance.
- **Pas de case « Vidéos » dans la bande du premier écran** : elle ne passe pas à la
  ligne sur téléphone.

### Le repère EN PARALLÈLE, posé le 30 novembre 2026

Demandé par Niko, à côté de FLASHBACK : une œuvre qui **se passe en même temps
que celle d'avant** (on ne peut pas regarder les deux à la fois). Tag `parallel`
dans `tags`, pastille `.ft` « EN PARALLÈLE » / « PARALLEL » / « EN PARALELO » /
« EM PARALELO », et le détail dans `note` (« Pendant La Revanche des Sith »).
Une œuvre peut porter les deux (`["flashback","parallel"]`). L'encadré de
l'accroche devient « Flashbacks & parallèles » ; l'anglais est le texte de Niko
(`RETOUCHES` de `traduire.mjs`, « detailled » corrigé). `parallel` est un repère
de placement comme `flashback` : il tombe dans l'ordre de sortie (`PLACE` de
`detailler-sortie.mjs`).

**Sa couleur est le cyan `#67e8f9`** (`.ft.prl`), pas l'or du flashback, demandé
par Niko. **Il ne se pose que quand ça sert** (règle de Niko, dite dans la FAQ de
l'accueil) : une histoire à l'autre bout de la galaxie, sans incidence, n'a pas le
repère même si elle se passe au même moment.

**Star Wars** : Tales of the Jedi 4 et 5 (5 reçoit « Pendant The Clone Wars »),
Tales of the Empire 1 et 4, The Clone Wars S7E9-12 en parallèle ; Zero Company et
Tales of the Empire 3 en flashback et parallèle. **Marvel**, le même jour : Iron
Man 2, L'Incroyable Hulk, Thor, Agents of S.H.I.E.L.D. S2E20-22, S3E19-22, S4 et
S5E19-22 (qui gardent « nc »), Luke Cage S1, Black Panther, Daredevil S3, Jessica
Jones S3 et la première scène post-crédits d'Ant-Man et la Guêpe — notes de Niko
(« During Daredevil S2 »…). Deux FAQ corrigées au passage : S3E19-22 disait
« Infinity War » au lieu de Civil War, et **Ant-Man et la Guêpe portait la FAQ de
Quantumania depuis la prod d'avant la refonte** ; la sienne est écrite par moi.

**Avatar Legends**, le même jour : The Kyoshi Warriors (« During The Last Airbender
S1 »), The Rift (« During Smoke and Shadow 1 ») en parallèle ; Suki, Alone et City of
Echoes en flashback et parallèle (« During The Last Airbender S3 »). Chez Avatar,
l'accroche se traduit d'un seul bloc dans `traductions-avatar.mjs` : l'encadré s'y
change dans la clé française **et** dans l'anglais. Son titre disait « Les flashback ».

**Une œuvre reprise entière dans l'ordre de sortie** (`ref`) perd aussi ses
repères de placement : `sansPlace()` de `detailler-sortie.mjs`, qui garde « nc ».
Sans lui, sept œuvres Marvel gardaient PARALLEL dans l'ordre de sortie.

**The Walking Dead**, le même jour : Flight 462 et Passage (qui perdent FLASHBACK),
Fear saison 4, TWD saison 9 épisodes 6-15, saison 11 épisodes 13-24 et The Ones Who
Live, notes de Niko dans `data-twd-en.js`. TWD rend ses repères de façon générique :
`"parallel": "PARALLEL"` dans `markLabels` et `--m-parallel:#67e8f9` dans
`en-twd.html` suffisent, rien à toucher dans `marks()`.

**Jurassic World, en rewatch seulement** : `jw-r-cc-s1b` (« During Jurassic World ») et
`jw-r-ct-s3` (« During Jurassic World: Dominion ») portent `tags:["parallel"]` et leur
`note` dans `erasRewatch`, ce qui remplace le FLASHBACK hérité de la série ; la
découverte garde ses deux flashbacks. **Resident Evil** : RE 2 (« During Outbreak »)
et RE 3 (« During Outbreak and Resident Evil 2 ») ; les notes « Same week as… »
d'Outbreak, de son DLC et des deux remakes sont retirées (Niko). RE rend comme TWD
(`--m-parallel`), Jurassic comme Star Wars (`.ft.prl`).

**Borderlands** : dans `construire-borderlands.mjs` (la source), *Tales from the
Borderlands* 1-3 (« During Tiny Tina's Assault on Dragon Keep », dont la note est
retirée), 4-5 (perd FLASHBACK, note réécrite par Niko) et DeadECHOs (flashback et
parallèle, « Before and During Borderlands 4 »). L'ordre de sortie retire les deux
repères (`drop:['tags']` posé par le script pour `flashback` et `parallel`).

Les autres timelines suivront univers par univers : le rendu (`row()`, la légende
`.marks`, la règle `.ft.prl`) est à recopier dans chaque page, avec l'encadré
(`RETOUCHES` de `traduire.mjs` ou la source anglaise des chaînes inversées) et ses
traductions ES/PT.
