# Le radar (`radar.py`) et les durées (`runtime.py`)

Clé TMDB dans `TMDB_KEY`. Les identifiants de société se résolvent par nom, jamais en dur.

- **`runtime.py`** : écrit la table `RT` dans `_proto/data.js`, `data-mcu.js`, `data-dc.js`. Workflow `runtime.yml`, à la main, qui enchaîne traduction et publication. Pousser d'abord, lancer ensuite. `MANUAL_MINUTES` : Rebels, dont TMDB fond les épisodes doubles.
- **`radar.py`** : `radar.yml`, chaque jour à 6 h UTC, écrit `radar.json` et `/agenda/*.ics`. **Corriger `radar.json` à la main ne tient pas une journée** : la règle s'écrit dans `radar.py`.

## Où se règle quoi, dans `radar.py`

| table | rôle |
|---|---|
| `UNIVERSES` | les univers suivis (clés `starwars`, `marvel`…, pas celles du dépôt) |
| `TMDB_COMPANY_NAMES` | les sociétés interrogées |
| `UNIVERS_TITRE` | motif de titre exigé, quand la société produit autre chose que l'univers |
| `EXCLUDE` | ce qu'on écarte, motif sur « titre + type » ; clé `*` pour tous |
| `TMDB_ATTENDUS` | un film suivi par sa fiche, quand les sociétés ne le ramènent pas |
| `STEAM_ATTENDUS` | les jeux attendus (fiche ou recherche) |
| `RE_ANNONCES`, `GOW_ANNONCES`, `MV_ANNONCES` | annonces à la main : **un report se corrige là** |
| `EDITEUR_HORS`, `EDITEUR_SYN` | recueils écartés ; un titre qui a son synopsis entre toujours |
| `ERAS` | la « Période » d'une sortie, seulement sur annonce officielle ou wiki fiable, source en commentaire |
| `TITLE_FR_OVERRIDE`, `KIND_OVERRIDE` | titre français et type forcés |

## Les sources

- `source_tmdb` (sociétés), `source_startrek` (mot-clé TMDB + recherche de titre, `ST_TITRE` tranche), `source_avatar_almanac`, `source_wookieepedia`, `source_assassinscreed` (blog de Kulurak), `source_witcher`, `source_bladerunner`, `source_marvel` (Xenopedia, comics Alien / Predator), `source_residentevil`, `source_godofwar`, `source_monsterverse`, `source_steam`, `source_darkhorse`, `source_titan`.
- Wikis Fandom : API MediaWiki standard, `/api/v1` rend 403. **Un wiki muet reprend ses cartes de la veille**, pas TMDB.
- Les éditeurs (Dark Horse, Titan) l'emportent sur le wiki. Aucun de leurs textes n'est recopié. Une date de Titan qui bouge se reporte dans `sorties/numeros.mjs`, puis la chaîne Blade Runner.
- Steam n'entre qu'avec une date au jour, **à vérifier chez l'éditeur** (il écrit parfois la veille).
- **Illisibles par script, ne pas reproposer** : IMDb, marvel.com, Penguin Random House, prhcomics.com. Legendary ne date pas ses comics : à la main dans `MV_ANNONCES`.
- The Witcher : la mention entre accolades d'une page de jeu devient le sous-titre (« — Remastered ») ; `WI_PREFIXE` remet le nom du jeu devant une extension.

## Règles à ne pas défaire

- **Aucune fenêtre comptée depuis la première d'une série** : `next_episode_to_air` répond, `air_date` retrouve une série au milieu de sa saison.
- **Aucun `d < TODAY` avant la lecture des dates par pays.** Un film reste tant que la France ou les États-Unis ne l'ont pas vu sortir (`FILM_LOOKBACK`, `tmdb_country_dates()`). `date_sort` = US, `date_sort_fr` = France ; chaque langue coupe à la sienne dans `iso()` d'`e-a-venir.html`.
- Épisodes appariés par numéro, jamais par rang. Le titre d'une carte est celui de la série, le reste est dans `ep:{s,e,mark}`. `finale` seulement si la saison est listée en entier (`episode_count`). Une saison lâchée d'un bloc = une carte (`e:0`). `sauf_le` évite le doublon du premier épisode.
- Affiche : chemin nu, servi par TMDB en `w342`, posé au `toggle` (une image dans un `<details>` fermé se charge quand même).
- Fiche ouverte : lue en direct par `ficheTmdb`. Le synopsis de l'épisode avant celui de la série, même en anglais. Pas de note « 0.0 ».
- Une sortie sans date n'entre pas ; la colonne d'un univers paraît seule quand une date tombe.

## Hors radar

- **Dragon Age, DC Animation, Pokémon** : ne pas les brancher sans annonce datée. **Zelda** est dans `UNIVERSES` pour son agenda seulement : les Hyrule Warriors et **le film (non canon, Niko)** n'y entrent pas.
- Écartés : Knightfall, Teen Titans Go!, My Adventures with Superman, Krypto, podcasts, LEGO, novélisations, comic *The Book of Boba Fett*.

## En attente

- ***The Last Wish – The Complete Collection*** (Witcher) : à sa sortie, **seule l'adaptation de *The Voice of Reason* entre dans la timeline**, colonne CD Projekt RED, `bonus`. Pas le recueil.
- *Resident Evil Fragments* (`tv/345416`) : au premier épisode daté d'un autre jour que le 19 mars 2027.
- *Godzilla x Kong: Supernova – Day One* : attend son jour. *Justice League vs. Godzilla vs. Kong* n'entre pas.
## Les couvertures

- `radar_covers.py` donne une image à chaque comic et roman : la couverture de l'éditeur, rangée dans `images/radar/`, sinon l'image de repli de l'univers (`REPLI`). Le radar la remplace de lui-même quand l'éditeur la publie ; une couverture trouvée ailleurs s'écrit dans `PRESSE`.
