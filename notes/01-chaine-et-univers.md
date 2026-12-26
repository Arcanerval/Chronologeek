# La chaîne de chaque univers

Le schéma général est dans `CLAUDE.md`. `ROUTES` et `ASSETS` de `publier.mjs` font foi pour les noms.

| univers | clé | route | source à éditer |
|---|---|---|---|
| Star Wars | `sw` | `/starwars` | `e-starwars.html`, `data.js` |
| Marvel | `mcu` | `/marvel` | `e-marvel.html`, `data-mcu.js` |
| DC | `dc` | `/dc` | `e-dc.html`, `data-dc.js` |
| Avatar Legends | `avatar` | `/avatar` | `e-avatar.html`, `data-avatar.js` |
| Dossier Star Wars | `dossier-sw` | `/deep-dives/star-wars` | `e-dossier-star-wars.html`, `data-dossier-sw.js` |
| Star Trek | `startrek` | `/startrek` | `en-startrek.html`, `data-startrek-en.js` |
| The Walking Dead | `twd` | `/walkingdead` | `en-twd.html`, `data-twd-en.js` |
| Dragon Age | `dragonage` | `/dragonage` | `en-dragonage.html`, `data-dragonage-en.js` |
| Assassin's Creed | `assassinscreed` | `/assassinscreed` | `en-assassinscreed.html`, `data-assassinscreed-en.js` |
| DC Animation | `dcanimation` | `/dcanimation` | `en-dcanimation.html`, `data-dcanimation-en.js` |
| Jurassic World | `jurassic` | `/jurassicworld` | `en-jurassic.html`, `data-jurassic-en.js` |
| The Witcher | `witcher` | `/witcher` | `en-witcher.html`, `data-witcher-en.js` |
| Resident Evil | `residentevil` | `/residentevil` | `en-residentevil.html`, `data-re-en.js` |
| Blade Runner | `bladerunner` | `/bladerunner` | `en-bladerunner.html`, **`construire-bladerunner.mjs`** |
| Monsterverse | `monsterverse` | `/monsterverse` | `en-monsterverse.html`, **`construire-monsterverse.mjs`** |
| Borderlands | `borderlands` | `/borderlands` | `en-borderlands.html`, **`construire-borderlands.mjs`** |
| Zelda | `zelda` | `/zelda` | `en-zelda.html`, **`construire-zelda.mjs`** |
| God of War | `godofwar` | `/godofwar` | `en-godofwar.html`, **`construire-godofwar.mjs`** |
| Alien / Predator | `avp` | `/alienpredator` | `en-avp.html`, **`construire-avp.mjs`** |
| Pokémon | `pokemon` | `/pokemon` | `en-pokemon.html`, **`construire-pokemon.mjs`** |

- Source `en-*` : le français sort de `node _proto/traduire-<clé>.mjs`, ses textes sont dans `traductions-<clé>.mjs`.
- En gras : les données sont **écrites par le script**. On corrige le script, pas `data-<u>-en.js`. La page, elle, s'édite à la main.
- Clés de stockage irrégulières : `cg-proto-st`, `cg-proto-dcanim`, `cg-proto-re`.
- Lignes à leur propre URL (`/arrowverse`, `/alien`, `/witcher-books`…) : `notes/07-parcours-ordre-sortie.md`.
