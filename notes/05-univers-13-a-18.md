# Particularités : Blade Runner → Pokémon

Commun à tous : données écrites par `construire-<u>.mjs` depuis le document de Niko, page `en-<u>.html` éditée à la main. Couleurs dans `notes/02`, radar dans `notes/04`.

**Règles de Niko**
- Une timeline qui mêle romans ou comics n'a pas de temps (`RT`) ; une timeline faite uniquement de jeux en a un.
- Jamais doublé vaut VO, même sous-titré. À l'écrit, la BnF tranche.
- Les synopsis écrits ici sont courts, sans spoil, jamais recopiés d'un éditeur.
- **Un nom d'image ne se réutilise jamais d'un univers à l'autre.**

## Blade Runner (BR)

- Quatre ères : The Tyrell Era, The Blackout, The Wallace Era (s'ouvre sur *Black Lotus*), The Replicants Era (*2099*, nom de Niko). Niveaux du document (E `must`, I `important`), *Black Lotus* `important`, *2099* `must`.
- « Final Cut » est un `bignote`. Seuls *Blade Runner 2019* et *2029* ont une édition française (Delcourt).

## Monsterverse (MV)

- Quatre ères. Films `must`, Monarch `important`, le reste `bonus`. Neuf comics en VO.
- Le jeu n'a pas d'identifiant RAWG, il se cherche au titre.

## Borderlands (BL)

- Quatre ères : Welcome to Pandora (nom de Niko), Handsome Jack, Children of the Vault, Kairos ; en français Bienvenue sur Pandore, Le Beau Jack, Descendants de l'Arche, Kairos.
- **La timeline compte depuis le premier jeu, Year 0**, et ses dates se traduisent (« An 6 », « Año 6 », « Ano 6 ») : `BL_DATE`, clés `date:…` des tables ES/PT.
- *Tales from the Borderlands* 1-3 se délient dans l'ordre de sortie (`numeros.mjs`, `ep`). *DeadECHOs* est en `audio`, sans « Où écouter » (`f.yt`).
- Noms français des DLC : wiki Borderlands francophone. Dates de sortie : `UNIVERS.borderlands`.

## Zelda (ZL)

- Tronc commun → trois branches (FH / CT / AT) → réunion. Codes par branche (`CODES` objet), pas par rang. On arrive sur Child (`first:true`), conseil de Niko. L'intitulé des branches divulgue Ocarina of Time : bandeau de spoil replié. Il est centré comme celui de DC (`col-bn` → `seul` dans `cinema.js`), et chaque branche a son image au tableau des départs (`AFFICHES` d'`en-zelda.html`), reprise en haut des fiches (Niko, 1er janvier 2027).
- Temps « Main Story » de HowLongToBeat relevés par Niko (`HEURES`). DLC de BotW dans l'ordre de Niko (*The Champions' Ballad*, puis *The Master Trials*), datés « During BotW ».
- Dates = durées, l'unité se traduit (clés `date:`, lues si elles commencent par « + » ou « - »).
- Noms d'ères des wikis Zelda FR / ES / PT-BR. Synopsis RAWG, sinon `DESC`. Switch 2 : `CONSOLES_FIXES`.

## God of War (GOW)

- Trois parcours : `eras`, `erasReplay`, `erasRelease`. Deux ères, un seul nom pour toute la période nordique (Niko). *Sons of Sparta* en `bonus`.
- Year 0 = le jeu de 2005, « An N » / « Año N » / « Ano N » (`GW_DATE`). Calcul détaillé dans un bandeau replié : **ne pas y rajouter « GoW III est avant 2018 »**.
- Les trois comics restent une carte chacun dans l'ordre de sortie, sauf demande de Niko. Vidéos : `link` au singulier. *Betrayal* n'a pas de ligne « Où jouer », c'est juste.

## Alien / Predator (AVP, ALN, PRD)

- **AVP est le parcours de base** (`eras`, la seule liste qui porte les entrées ; `erasAlien` et `erasPredator` sont des `{ref}`). `/alien` et `/predator` : `notes/07`.
- `alienpredator` est la route, `avp` la clé : `PROTO` de `SOURCES` et `RADAR` d'`e-app.js`.
- Ordre de sortie dans `SORTIE` du script, pas dans `sorties/`. Le script refuse une clé absente ou une date hors ordre.
- Titres français de l'édition (TMDB, Vestron, Panini, Huginn & Muninn), `AVEC_VF` ; tout autre écrit et toutes les vidéos en VO.
- **Une œuvre ajoutée reçoit son synopsis** `[en, fr, es, pt]` dans `avp-desc.mjs`, le script refuse sans.
- Retirées par Niko, ne pas remettre : *Quiet Eye*, *Project Prometheus: Mission*, *Prometheus Transmission*, *Phobos*, *Crew Messages*. Pas de crossovers avec d'autres univers.
- `fr` et `rg` sont des champs techniques. Vert pour les trois timelines, l'orange a été refusé pour Predator.

## Pokémon (PKM)

- Trois timelines indépendantes, en onglets, jamais mélangées. À l'arrivée, deux voies seulement : les trois timelines ou l'ordre de sortie (Niko).
- Une œuvre commune paraît dans chaque colonne : seul le premier arrêt garde l'`id`, **tout le reste se cherche par `data-id`**. Les comptes ne la prennent qu'une fois.
- Séries web : épisodes et résumés dans `pokemon-episodes.mjs`, écrits « Season 1 Episode 2 ».

ES et PT : une vidéo ou une œuvre jamais doublée s'ajoute à `SANS_DOUBLAGE` de `titres-es.mjs` et `titres-pt.mjs`.
