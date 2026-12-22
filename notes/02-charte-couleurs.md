## Charte couleurs

Univers : Star Wars `#4d9fff`, Marvel `#e23636`, DC `#f5c842`, Avatar Legends `#7dd3fc`,
Star Trek `#b48cf2`, The Walking Dead `#a8bf4f`, Dragon Age `#e07b39`,
Assassin's Creed `#d4a02c`, DC Animation `#2dd4bf` (branches DCAU `#5aa9f8`,
DCAMU `#c084fc`, Arkhamverse `#4ade80`), Jurassic World `#45c46b`,
The Witcher `#b0bec5` (colonnes Sapkowski `#d4a857`, CD Projekt RED `#e5484d`),
Resident Evil `#dc0000`, Blade Runner `#ff5f1f`, Monsterverse `#d946ef`,
Borderlands `#ffe600`, The Legend of Zelda `#43b02a` (branches Fallen Hero
`#e5484d`, Child `#f5a524`, Adult `#38bdf8`), God of War `#ff9a1f` (ères
`#7a3d12` bronze, `#1f4a6b` glacier), Alien / Predator `#a8f20c` (vert fluo,
les trois parcours), Pokémon `#ffcb05` (jaune Pikachu, choisi par Niko le
21 décembre 2026 ; timelines Classic `#ff5350`, Modern `#3d7dca` — le bleu du
logo, qui était la couleur de l’univers au proto —, Remake `#c9a0ff`).
Chaque page pose `data-universe` sur `<body>` (`sw`, `mcu`, `dc`, `avatar`) et `--tl-color`.

**Assassin's Creed est passé du rouge à l'or le 24 septembre 2026**, sur
décision de Niko, pour laisser le rouge à Resident Evil — le rouge d'Umbrella,
relevé dans son logo. Trois univers en rouge auraient été illisibles sur
l'accueil. Son or est profond (`#d4a02c`), nettement plus sombre que la crête
de l'accent (`#f0c97c`) : sans cet écart, la case cochée et la date en grand
se confondraient sur la même carte. Son encadré « Souvenirs » garde en
revanche son rouge `--memory` — trois ors côte à côte n'en feraient plus
aucun. Le changement vit dans les **sources** : les trente-quatre protos, les
deux fichiers de données, `carrousel.mjs`, `erreur404.mjs`, `publier.mjs`,
`recherche.mjs`, `stories.mjs`, `video.mjs`, `radar.py` et `radar.html`. Les
pages publiées le prennent à la publication suivante.

**Le quatrième univers s'appelle « Avatar Legends » depuis le 18 août 2026**, pour ne
plus se confondre avec les films de James Cameron. Seul le libellé change : le fichier
reste `avatar.html`, la clé reste `avatar`, l'URL reste `/avatar`. Et rien de ce qui
porte le mot dans une œuvre ne bouge — *Avatar : Le Dernier Maître de l'Air*, les
*Chronicles of the Avatar*, *Team Avatar Tales*, l'Avatar lui-même, l'Avatar Almanac
du radar. Le badge « Avatar Accompli » garde son nom : il joue sur le personnage.
Badges de type, **couleurs franches depuis le 18 décembre 2026** (les pastels 300 de
Material d'avant faisaient site généré) : film `#1f6bff`, film animé `#00a3d9`, série
`#00a65a`, série animée `#a548e0`, jeu `#ff7a00`, vidéo `#e8338a`, DLC, spécial,
court et web `#ffb000`, comic `#12b5a5`, roman `#7b61ff`, audio `#9ccc00`. Le badge est une
plaque papier à encre noire, la couleur tient dans un bloc de 8 px à gauche. Elles sont
redéfinies sur `:root` par le bloc « Badges, coche, véhicule, filtres en bas » de
`e-app.js` : les `--t-*` des sources restent les anciennes et sont écrasées. Une couleur
de type se change donc là, pas dans les pages.
Cases à cocher : `border:2px solid #7e7ea8` + `box-shadow:0 0 0 1px rgba(126,126,168,.25)`.

**Les petits textes passent 4,5:1 par `_proto/contrastes.mjs` (22 décembre 2026)**,
une feuille posée par `publier.mjs` après le CSS des pages. Aucune couleur
d'univers n'y bouge : c'est l'encre posée dessus, ou le texte écrit dans cette
couleur, qui s'éclaircit. Concernés : les rouges de Marvel et de Resident Evil, le
fuchsia du Monsterverse, l'orange de Dragon Age, les souvenirs d'Assassin's Creed.
**Un univers neuf à encre sombre** (moins de 4,5:1 sur `#131215` éclairci de sa
teinte) s'ajoute aux listes `--c:var(--xx)` de ce fichier. Les boutons désactivés
restent pâles exprès.
