# Couleurs des univers, badges, cases

| univers | encre | branches |
|---|---|---|
| Star Wars | `#4d9fff` | |
| Marvel | `#e23636` | |
| DC | `#f5c842` | |
| Avatar Legends | `#7dd3fc` | |
| Star Trek | `#b48cf2` | |
| The Walking Dead | `#a8bf4f` | |
| Dragon Age | `#e07b39` | |
| Assassin's Creed | `#d4a02c` | souvenirs en rouge, `--memory` |
| DC Animation | `#2dd4bf` | DCAU `#5aa9f8`, DCAMU `#c084fc`, Arkhamverse `#4ade80` |
| Jurassic World | `#45c46b` | |
| The Witcher | `#b0bec5` | Sapkowski `#d4a857`, CD Projekt RED `#e5484d` |
| Resident Evil | `#dc0000` | |
| Blade Runner | `#ff5f1f` | |
| Monsterverse | `#d946ef` | |
| Borderlands | `#ffe600` | |
| Zelda | `#43b02a` | Fallen Hero `#e5484d`, Child `#f5a524`, Adult `#38bdf8` |
| God of War | `#ff9a1f` | ères `#7a3d12`, `#1f4a6b` |
| Alien / Predator | `#a8f20c` | la même pour les trois parcours |
| Pokémon | `#ffcb05` | Classic `#ff5350`, Modern `#3d7dca`, Remake `#c9a0ff` |

- Accent du site : or `#f0c97c`. Une encre d'univers proche de l'or doit rester nettement plus sombre.
- Changer une encre : `grep` du code couleur dans `_proto/`, `radar.py` et `radar.html`.
- **« Avatar Legends »** est le libellé (pas « Avatar », réservé aux films de Cameron) ; fichier, clé et URL restent `avatar`. Les titres d'œuvres et le badge « Avatar Accompli » ne changent pas.
- **Badges de type** : film `#1f6bff`, film animé `#00a3d9`, série `#00a65a`, série animée `#a548e0`, jeu `#ff7a00`, vidéo `#e8338a`, DLC / spécial / court / web `#ffb000`, comic `#12b5a5`, manga `#e5383b`, roman `#7b61ff`, audio `#9ccc00`. Ils se changent **dans `e-app.js`** (bloc « Badges, coche, véhicule, filtres en bas ») : les `--t-*` des sources sont écrasés.
- **Contraste** : `contrastes.mjs` garde les petits textes à 4,5:1 sans toucher aux couleurs d'univers. Un univers neuf à encre sombre s'ajoute à ses listes `--c:var(--xx)`. Les boutons désactivés restent pâles exprès.
