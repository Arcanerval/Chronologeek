# Star Wars : ajouts, et le repère EN PARALLÈLE

## Resistance (timeline et Dossier)

- Deux cartes `bonus` en découverte (S1 flashback + parallèle après le 7, S2 après le 8). En reprise, découpage de Niko : S1 É1-19, Battlefront II M12 (parallèle, « 34 ABY »), le 7, S1 É20-21 + S2 É1 pendant le 7, Résurrection (flashback + parallèle), le 8, S2 É2-19, le 9.
- Numérotation du guide : *The Recruit* et *The Escape* comptent double (`doubles` d'`ordre-sortie.mjs`, `79093|1` et `79093|2`). Les fillers ne sont pas retirés.
- Les courts métrages ont pris sa place dans « Ce qui est écarté » (`RETOUCHES` de `traduire.mjs`).
- Dossier : six repères écran, places de Niko. S1E1-16 entre *La Décrypteuse* et *Phasma* ; S1E17-19 avant l'Ép. VII ; S1E20-S2E1 entre *Black Spire* et *Attack on Starkiller Base* ; S2E2-10 entre *Path of the Lightsaber* et *Poe Dameron 26-31* ; S2E11-17 entre *Renaissance* et *Allégeance* ; S2E18-19 avant l'Ép. IX.

## Young Jedi Adventures (Dossier)

- Six repères, places de Niko : S1E1-24 avant *La Lumière des Jedi*, S1E25 après, S2E1-20 derrière, S2E21-23 après *Les Aventures 3-5*, S3E1-4 avant *L'Orage Gronde*, S3E5-7 après.
- Citée dans « Ce qui est écarté » à côté de *The Acolyte* (`REECRITS` + `RETOUCHES`, `es/` et `pt/dossier.mjs`).

## Repères écran du Dossier

- Écrits à la main dans `e-dossiers.html` (**leur nombre y est trois fois**) et `traduire-pages.mjs`. Appariés par titre (`pairesEcran`).
- Titre = dernier segment du dernier épisode (TMDB double les siens, « A / B »). Une `note` est possible (`.scr-n`, `screenRow()`).

## Forces of Destiny (timeline)

- Neuf courts, type `video` (`#f472b6`, `--t-video`), niveau `bonus`, places de Niko. Titres français de Star Wars Kids France, anglais de Lucasfilm.
- Trois blocs coupés pour les recevoir, l'identifiant d'origine sur le premier morceau : `sw-tcw-21`/`21b`, `sw-rebels-s1`/`s1b`, `sw-rebels-s2`/`s2b`/`s2c`. Durées dans `RT`.
- `links` porte la vidéo française, `LIENS_EN` de `traduire.mjs` l'anglaise (ES et PT en héritent) ; `CLE_TECHNIQUE` l'accepte au contrôle.
- Pas de TMDB (`tmdb:"0"`, `media:"video"`) : `loadRich()` pose `desc`, la période et « ▶ Voir la vidéo ». Durée `rt` dans l'entrée, dates dans `dates` d'`ordre-sortie.mjs`.
- Pas de case « Vidéos » dans la bande du premier écran : elle ne passe pas à la ligne au téléphone.

« Où regarder » et « Où lire » suivent `covers` : un morceau recollé ou découpé a sa ligne.

## Épisodes seuls

- Le titre porte la série seule, l'épisode va dans `subitems` : « Saison N Épisode N », ou « Épisode N » si la série n'a qu'une saison. Jamais l'épisode dans le titre.

## Le repère EN PARALLÈLE

- **Règle de Niko** : une œuvre qui se passe en même temps que celle d'avant, et **seulement quand ça sert**. Sans incidence sur l'histoire, pas de repère.
- `parallel` dans `tags` (avec `flashback` au besoin), le détail dans `note` (« Pendant La Revanche des Sith »). Couleur cyan `#67e8f9` (`.ft.prl`).
- L'encadré de l'accroche s'intitule « Flashbacks & parallèles ».
- Repère de placement : il tombe dans l'ordre de sortie (`PLACE` et `sansPlace()` de `detailler-sortie.mjs`, qui gardent `nc`).
- Posé sur Star Wars, Marvel, Avatar Legends, The Walking Dead, Jurassic World (rewatch seulement, dans `erasRewatch`), Resident Evil, Borderlands (`construire-borderlands.mjs`, `drop:['tags']` pour la sortie). Les notes sont de Niko.
- **Sur une autre page** : recopier `row()`, la légende `.marks`, la règle `.ft.prl`, l'encadré et ses traductions ES/PT. TWD et Resident Evil sont génériques : `"parallel"` dans `markLabels` et `--m-parallel` suffisent.
- **DC Animation** (Niko, 31 décembre 2026) : cinq œuvres en parallèle, plus aucun flashback ; l'encadré et la légende ne parlent que des parallèles.
- **Dragon Age** (Niko, 30 décembre 2026) : posé sur dix œuvres, DLC compris, où la note dit d'abord quand y jouer. En reprise, `tags:["parallel"]` dans le `{ref}` retire le flashback et garde le repère (pas sur *Magekiller*, « Before and during Inquisition », qui ne le porte qu’en découverte). L'ordre de sortie n'a ni l'un ni l'autre.
