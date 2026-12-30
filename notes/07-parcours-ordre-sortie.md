# Parcours, ordre de sortie, lignes

## Les parcours

- Découverte = `eras`, sans hash, c'est le lien qu'on partage. Reprise = `erasRewatch` (`#rewatch`) ou `erasReplay` (`#replay`, Dragon Age et God of War). Sortie = `erasRelease` (`#release`). Choix retenu sous `<KEY>-mode`, `MODES` fait foi, un mode inconnu retombe sur la découverte.
- Une entrée de second parcours est un `{ref:"<id>"}`. `drop` retire ce qui n'a plus lieu (`tags`, `faq.read`, `notes`). `covers` recolle ou découpe des blocs. Ces champs sont techniques, jamais traduits.
- **Une entrée ajoutée à `eras` ne paraît pas dans les autres parcours**, sans aucun signal : lui poser son `{ref}`.
- Une entrée qui n'existe que dans le second parcours échappe à la recherche, au pré-rendu et au JSON-LD.
- **Pont** : `COVERS`, `COVERED`, `bridge()` au clic, `bootBridge()` au chargement et à l'import, indexés **par parcours**. Œuvres dans `KEY`, morceaux dans `AKEY`. Un univers avec `covers` a son `alt` dans `UNIVERS` d'`e-app.js`.
- `resolve()` reporte **tout** l'en-tête de l'ère (`group`, `special`, `saga`, `art`), pas seulement `title`.
- Badges « dernière entrée d'une ère » : `idsRelease` et `descRelease` chez Star Wars, `SUITE` ailleurs.
- Les accroches par parcours se masquent toutes, puis on rallume la bonne (chez Marvel, le bloc vient après `.itag`).

**Avatar Legends** : en découverte, Yangchen, Kyoshi et Roku viennent après la série, en flashback. Encres numérotées par le rejeu (`ENCRE`, `--eraN`). L'ère « Pavi & Nisha » (nom de Niko) porte *Les Sept Refuges* ; sa saison 2 s'y ajoute avec son `{ref}`. Une ère de plus = `--eraN` et une image dans les deux listes d'`ARTS`. **Korra** : titre « La Légende de Korra » et « Saison 1 », sans le nom du livre (essayé entre parenthèses, retiré par Niko, 29 décembre 2026) ; les quatre anciennes fiches mènent à la fiche unique par `DEMENAGEES`.

**Jurassic World** : le rewatch découpe *Camp Cretaceous* et *Chaos Theory* autour des films (`covers:["jw-cc"]`, chaque morceau a sa `rt`).

## L'ordre de sortie

Partout, **sauf DC et DC Animation**. Un fait, pas un choix éditorial ; seules les ères sont choisies (périodes de production, années dans le titre).

- **`erasRelease` ne s'écrit jamais à la main.** Source : `_proto/sorties/<u>.json` (œuvres entières). `node _proto/detailler-sortie.mjs <u>` découpe et pose le résultat. **Écrit par le `construire-<u>.mjs`, donc à corriger là** : Blade Runner, Monsterverse, Borderlands, Zelda (JSON et découpage), Alien / Predator, Pokémon et God of War (`erasRelease` directement, sans JSON).
- **Une œuvre ajoutée** : dans ce JSON (ou le `construire`), relancer, puis `node _proto/ordre-sortie.mjs <u>` (contrôle rang et année), puis la chaîne de traduction **en lisant son bilan** : un gabarit qui manque laisse le français sur l'ancien découpage.
- Un atome par épisode, numéro, film, jeu ou livre, triés par date ; des atomes consécutifs d'une même saison restent une carte. Une websérie reste une carte. Un même livre ou numéro = une seule sortie.
- `rel` = `2015-10-11` ou `début/fin`, rendu par `CG_REL()`. Date américaine d'abord. Saison datée par **sa** saison. Date partielle permise (`2026-08`).
- Ce que TMDB ignore s'écrit dans `UNIVERS` d'`ordre-sortie.mjs` (`dates`, `periodes`, `plages`, `saisons`, `flux`). Comics : `sorties/numeros.mjs` ; une série en cours y reste ouverte.
- **`doubles`** : le guide compte deux fois les épisodes doubles, TMDB une fois.
- Un morceau est nommé d'après sa carte (`…-rl-…`, `-n5-8`), ce qui permet de reprendre les coches.
- **Des saisons qui se suivent sans rien entre elles font un seul bloc**, avec une date à tiret (Niko, 30 décembre 2026). Restent coupées celles dont le bloc porte sa FAQ, sa note ou son repère : ils ne valent que pour lui.
- **Regrouper** : garder l'identifiant du premier bloc, ajouter la ligne dans `_proto/fusions.mjs` (coches des visiteurs, décompte de l'accueil), et dans `sorties/<u>.json` `{id:"<ancien>-rl", covers:[gardé]}`, sinon les coches de l'ordre de sortie se perdent. Toute carte qui couvre un bloc regroupé dit son `rt` et ses `dates` (`{bloc: "2369"}`) : sans eux elle prend la durée et la plage du bloc entier.
- `drop` : la FAQ « pourquoi ici » et le repère `flashback`, mais **pas `nc`**. Une note qui dit où s'arrêter tombe, un conseil reste.

**Marvel** : les blocs d'Agents of S.H.I.E.L.D. redeviennent des saisons, les scènes post-génériques rentrent dans leur film. Spider-Verse avant No Way Home, Fox avant Deadpool & Wolverine, comme en découverte. Une phase se ferme quand le film suivant l'ouvre. **Écarté** : un segment « Autres univers » en tête.

**Choix de Niko** : Resident Evil est daté par la version conseillée (remakes) ; The Witcher garde ses deux colonnes ; la mythologie d'Assassin's Creed va de *Desert Oath* à *The Hidden Codex* ; *Beginning Hour* ouvre l'ère RE Engine ; *The Stolen Throne* et *The Calling* sont avant *Origins*.

## Une ligne au choix

- **DC** et **DC Animation** demandent à l'arrivée : tout le réseau ou une ligne. C'est un sous-ensemble (`D.eras.filter` sur `branch`), même progression. `solo`, `era.rang`, `TOUS` (un lien vers une autre ligne rouvre tout). Niveaux propres à chaque ligne DC, de Niko : `NIVEAUX` d'`e-dc.html`.
- **The Witcher** : question sur la ligne (`cg-proto-witcher-ligne`), ordre dans la bascule ; les deux se combinent.
- **Alien / Predator** : une ligne est un parcours ; `erasDeLigne()` (`jsonld.mjs`) gère les deux cas.

## Une URL par ligne

`/arrowverse`, `/dceu`, `/dcu`, `/dcau`, `/dcamu`, `/arkhamverse`, `/alien`, `/predator`, `/witcher-books`, `/witcher-games`, dans les quatre langues.

- Pas de proto : `LIGNES` de `publier.mjs` republie la page avec `window.CG_LIGNE`, `CG_CHEMIN`, `CG_LIGNES`. `nomDe()` pour un nom par langue.
- **`e-app.js` lit `CG_CHEMIN` avant `location.pathname`** partout où la route sert de clé.
- **Une ligne de plus** : `LIGNES`, `seo.json`, `MODES` si la branche est neuve. **Une œuvre qui entre dans une ligne** : revoir les chiffres de son entrée `seo.json`.
