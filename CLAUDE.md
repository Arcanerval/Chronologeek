# Chronologeek

Référence mondiale des timelines geek, publiée sur GitHub Pages à `chronologeek.app`.
Site statique : HTML/CSS/JS vanilla, pas de build front, pas de framework.
Des scripts Python génèrent ou enrichissent les pages et sont lancés par GitHub Actions.

## Structure

- Racine = version **anglaise** : `starwars.html`, `marvel.html`, `dc.html`,
  `avatar.html`, `startrek.html`, `walkingdead.html`, `dragonage.html`,
  `assassinscreed.html`, `dcanimation.html`, `jurassicworld.html`
- `/fr/` = version **française**, mêmes noms de fichiers
- `/deep-dives/star-wars.html` et `/fr/dossiers/star-wars.html` = le Dossier
  (550 romans, comics, mangas et fictions audio, plus 63 repères écran)
- `index.html`, `whats-new.html` / `nouveautes.html`, `upcoming.html` / `a-venir.html`
- `/data/` — les entrées de chaque page, `<nom de page>-fr.js` et `-en.js`
- `app.js` — le moteur, bilingue, un seul fichier
- `radar.html` — vue interne du radar, `noindex`, hors du site public

### Ce qui s'édite, et ce qui se produit

**Les vingt-huit pages du site ne s'éditent pas.** Elles sont produites depuis
`_proto/` par `node _proto/publier.mjs`, et toute retouche faite directement dans
`starwars.html` est perdue à la publication suivante — sans erreur, sans message.

La chaîne, dans l'ordre :

```
_proto/e-*.html + _proto/data*.js        ← le français, écrit à la main
        │  node _proto/traduire.mjs           les données anglaises
        │  node _proto/traduire-pages.mjs     les pages anglaises
        ▼
_proto/en-*.html + _proto/data-*-en.js
        │  node _proto/publier.mjs
        ▼
26 pages + /data/ + app.js               ← le site, jamais édité à la main
```

Star Trek prend cette chaîne à l'envers : sa source est anglaise, et
`node _proto/traduire-startrek.mjs` en tire le français. Voir « Star Trek, la
chaîne inversée » plus bas. **The Walking Dead fait pareil** —
`en-twd.html` + `data-twd-en.js` sont la source, `node _proto/traduire-twd.mjs`
écrit `e-twd.html` et `data-twd.js`. Publié le 16 août 2026 sous
`/walkingdead` et `/fr/walkingdead`. **Dragon Age est le troisième** —
`en-dragonage.html` + `data-dragonage-en.js` sont la source,
`node _proto/traduire-dragonage.mjs` écrit `e-dragonage.html` et
`data-dragonage.js`. Publié le 20 août 2026 sous `/dragonage` et
`/fr/dragonage`. **Assassin's Creed est le quatrième** —
`en-assassinscreed.html` + `data-assassinscreed-en.js` sont la source,
`node _proto/traduire-assassinscreed.mjs` écrit `e-assassinscreed.html` et
`data-assassinscreed.js`. Publié le 25 août 2026 sous `/assassinscreed` et
`/fr/assassinscreed`. **DC Animation est le cinquième** —
`en-dcanimation.html` + `data-dcanimation-en.js` sont la source,
`node _proto/traduire-dcanimation.mjs` écrit `e-dcanimation.html` et
`data-dcanimation.js`. Publié le 4 septembre 2026 sous `/dcanimation` et
`/fr/dcanimation`. **Jurassic World est le sixième** —
`en-jurassic.html` + `data-jurassic-en.js` sont la source,
`node _proto/traduire-jurassic.mjs` écrit `e-jurassic.html` et
`data-jurassic.js`. Publié le 11 septembre 2026 sous `/jurassicworld` et
`/fr/jurassicworld` : le site compte trente pages et dix univers.
**The Witcher est le septième** — `en-witcher.html` + `data-witcher-en.js`
sont la source, `node _proto/traduire-witcher.mjs` écrit `e-witcher.html` et
`data-witcher.js`. Publié le 20 septembre 2026 sous `/witcher` et
`/fr/witcher` : le site compte trente-deux pages et onze univers.
**Resident Evil est le huitième** — `en-residentevil.html` + `data-re-en.js`
sont la source, `node _proto/traduire-residentevil.mjs` écrit
`e-residentevil.html` et `data-re.js`. Publié le 24 septembre 2026 sous
`/residentevil` et `/fr/residentevil` : le site compte trente-quatre pages
et douze univers. Trente œuvres en quatre phases, aucune traduite — Capcom
n'a jamais sorti un titre de la saga en français, et c'est la seule page du
site dont `RETROUVES` est vide.
**Blade Runner est le neuvième** — `en-bladerunner.html` +
`data-bladerunner-en.js` sont la source, `node _proto/traduire-bladerunner.mjs`
écrit `e-bladerunner.html` et `data-bladerunner.js`. Publié le 12 octobre 2026
sous `/bladerunner` et `/fr/bladerunner` : le site compte trente-six pages et
treize univers. Seize œuvres en trois ères — voir « Blade Runner, le treizième
univers » plus bas.
**Le Monsterverse est le dixième** — `en-monsterverse.html` +
`data-monsterverse-en.js` sont la source, `node _proto/traduire-monsterverse.mjs`
écrit `e-monsterverse.html` et `data-monsterverse.js`. Publié le 7 novembre 2026
sous `/monsterverse` et `/fr/monsterverse` : le site compte trente-huit pages et
quatorze univers. Voir « Le Monsterverse, le quatorzième univers » plus bas.
**Borderlands est le onzième** — `en-borderlands.html` +
`data-borderlands-en.js` sont la source, `node _proto/traduire-borderlands.mjs`
écrit `e-borderlands.html` et `data-borderlands.js`. Publié le 16 novembre
2026 sous `/borderlands`, `/fr/borderlands`, `/es/borderlands` et
`/pt/borderlands` : quinze univers. Voir « Borderlands, le quinzième univers »
plus bas.
**The Legend of Zelda est le douzième** — `en-zelda.html` + `data-zelda-en.js`
sont la source, `node _proto/traduire-zelda.mjs` écrit `e-zelda.html` et
`data-zelda.js`. Publié le 24 novembre 2026 sous `/zelda`, `/fr/zelda`,
`/es/zelda` et `/pt/zelda` : seize univers. Voir « The Legend of Zelda, le
seizième univers » plus bas.
**God of War est le treizième** — `en-godofwar.html` + `data-godofwar-en.js`
sont la source (écrite par `construire-godofwar.mjs`), `node _proto/traduire-godofwar.mjs`
écrit `e-godofwar.html` et `data-godofwar.js`. Publié le 6 décembre 2026 sous
`/godofwar`, `/fr/godofwar`, `/es/godofwar` et `/pt/godofwar` : dix-sept univers.
Voir « God of War, le dix-septième univers » plus bas.
**Alien / Predator est le quatorzième** — `en-avp.html` + `data-avp-en.js` sont
la source (écrite par `construire-avp.mjs`), `node _proto/traduire-avp.mjs` écrit
`e-avp.html` et `data-avp.js`. Publié le 13 décembre 2026 sous `/alienpredator`,
`/fr/alienpredator`, `/es/alienpredator` et `/pt/alienpredator` : dix-huit univers.
Voir « Alien / Predator, le dix-huitième univers » plus bas.

`py sync.py check` vérifie ensuite la parité des deux langues.

**Règle absolue : toute modification d'une page racine doit être répliquée dans `/fr/`.**
Elle tient toujours — elle est simplement assurée par la chaîne : on écrit en
français, l'anglais se déduit, et les deux sortent ensemble.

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
les trois parcours).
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
Badges de type : film `#64b5f6`, film animé `#90caf9`, série `#81c784`, série animée `#ce93d8`,
jeu `#ffb74d`, spécial `#ffa726`, vidéo `#f472b6`.
Cases à cocher : `border:2px solid #7e7ea8` + `box-shadow:0 0 0 1px rgba(126,126,168,.25)`.

## Ce que la refonte a remplacé

Les composants partagés d'avant — `cg.css`, `cg-timeline.js`, `cg-dc.js`,
`cg-dossier.js`, `cg-badges-fx.js`, `cg-upcoming.js`, `cg-nav.js`, `progress.css`,
`progress.js`, `intro.css`, `filters.css`, `filters.js`, `anim.js`, `badges.js` —
**ont été supprimés**. Chaque page de la refonte porte son propre CSS et son propre
JS, et `app.js` tient le peu qui est commun.

Ne pas les remettre dans `PRECACHE` de `sw.js` : `addAll` est tout ou rien, et un
seul fichier absent fait échouer l'installation du service worker en entier. Le
hors-ligne disparaît alors sans un mot dans la console.

Les deux conventions qui coexistaient (`.progress-block` / `.prog`,
`.en[data-id]` / `.it`, `.fbt` / `.chip`) n'ont plus cours : la refonte a le sien.
Un script qui cherche encore `.en[data-id]` dans une page ne trouve rien —
et rendra zéro plutôt qu'une erreur.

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

## L'espagnol, troisième langue, posé le 14 novembre 2026

Demandé par Niko. **Espagnol neutre** (Espagne et Amérique latine),
**tutoiement**, **titres d'œuvres en anglais**, y compris dans les phrases —
l'Espagne et l'Amérique latine ne traduisent pas les titres pareil. Badge VO
**en espagnol, le badge VO dit ce qui n'existe pas en espagnol** (voir plus
bas). **Tout le site est en espagnol depuis le 14 novembre 2026** : les
quatorze univers, `/es/proximamente`, `/es/novedades`, `/es/expedientes/`, le
Dossier, les fiches d'œuvres (`/es/obras/<univers>/<œuvre>`), `/es/privacidad`,
`/es/feed.xml` et `/es/404.html`.

- **L'espagnol descend de l'anglais** : `node _proto/traduire-es.mjs` écrit
  `es-*.html` et `data-*-es.js` depuis les `en-*`, avec les tables de
  `_proto/es/` (`lexique.mjs` commun, `<cle>.mjs` par univers, `gabarits.mjs`).
  À lancer **après** les chaînes française et anglaise. Ce qui manque sort dans
  `a-traduire-es-<cle>.json`, et un univers incomplet n'est pas écrit.
- **Le moteur** : `moteur-es.mjs` tire `e-app-es.js` de `e-app.js` en
  remplaçant la branche française de chaque `FR ? … : …` par la traduction de
  la branche anglaise. Ce qui n'est pas un libellé se tranche dans `RETOUCHES`
  de `es/moteur.mjs` (radar en date US et titre original, pays par défaut lu
  dans `navigator.language`). Ne jamais éditer `e-app-es.js`.
- **Publication** : `ROUTES` porte `es` route par route ; une route sans `es`
  n'a pas de page espagnole, et les liens espagnols y mènent à l'anglaise.
  `DONNEES_ES` de `jsonld.mjs` donne les données espagnoles, l'anglais sert de
  repli partout ailleurs. **Le drapeau est un sélecteur** (`selecteurLangue()`
  de `publier.mjs`, un `<details>`, demandé par Niko) : il montre la langue de
  la page et ouvre au clic la liste des versions de la route. L'espagnol est
  coupé en diagonale comme l'anglais, Espagne en haut à gauche, Mexique en bas
  à droite (idée de Niko). **Les drapeaux sont les vrais depuis le 15 novembre
  2026** (les dessins à la main faisaient parodie, dit Niko) : SVG de flag-icons
  (MIT) dans `images/drapeaux/`, rendus en WebP ×4 coupés en diagonale
  (`es.webp`, `en.webp`), l'aigle et les armoiries gardés dans leur triangle ;
  `DRAPEAUX` de `publier.mjs` les pose dans une enveloppe `<svg>`, le CSS des
  pages visant `.lang-btn svg`. Le français reste dessiné, en `#000091` /
  `#E1000F`. Les fiches et la confidentialité retirent l'espagnol de la liste.
  `/reglages.js` a une troisième colonne.
- **Un univers de plus en espagnol** : sa table `es/<cle>.mjs`, son entrée dans
  `UNIVERS` de `traduire-es.mjs`, `DONNEES_ES`, `ASSETS` et `ROUTES` de
  `publier.mjs`, `seo.json`, puis `PRECACHE` de `sw.js` une fois publié
  (`addAll` est tout ou rien).
- **Les libellés posés en CSS** (`html[lang=en] …{content:…}`) reçoivent leur
  règle `html[lang=es]` à la traduction ; les bascules `EN ? … : …` des scripts
  de page se tranchent dans `RETOUCHES` de la table de la page
  (`es/accueil.mjs`).
- **Le titre d'une œuvre n'est jamais dans une table** : `titreOeuvre()` de
  `traduire-es.mjs` garde le `title` d'une entrée ou d'une lecture et ne
  traduit que son suffixe connu (« — First Post-Credits Scene », « — Episode
  2 », « — EPISODES 1-2 »). Les épisodes « Season 1 Episode 7 (P.O.V.) »
  passent par `gabarits.mjs`.
- **Un mot seul en minuscules, dans le JS, est un identifiant** : `MODE='all'`,
  `matchMedia('all')`, `indexeCouvertures(RL,'release')`. Traduits, ils
  vidaient DC et DC Animation (« todo ») et cassaient l'ordre de sortie de
  Marvel, sans un mot. `traduitJs` les laisse ; un vrai libellé porte son
  espace (`' stops'`) et se retouche s'il n'en a pas (`pl(n,'release')`).
- **Les blocs `i18n-off` d'À venir, Nouveautés et Dossiers** posent
  `FR = lang !== 'en'` : sur la page espagnole, `RETOUCHES` force la branche
  anglaise (sortie américaine, titre original) et en traduit les mois, les
  jours et les libellés. Une date se lit « 14 de noviembre de 2026 ».
- **Les titres espagnols et la VO de l'espagnol**, demandés par Niko le
  14 novembre 2026. `node _proto/titres-es.mjs` écrit `_proto/es/titres.json`
  (versionné, `{id: {es, mx, vo}}`, cache `.cache-es.json` non versionné) ;
  `poseTitres()` de `traduire-es.mjs` en tire `tes` (Espagne), `tmx`
  (Amérique latine, s'il diffère) et `lang:'vo'` — ou `vo` au Dossier — dans
  les données espagnoles, à la place de la VO du français. L'option
  **« Títulos en español »** (`o.tes`, Ajustes, page espagnole seulement)
  remplace le titre anglais par `tes`/`tmx` selon le pays réglé
  (`O.titreEs` de `e-perso.js` ; ligne en propre au Dossier) ; par défaut
  l'espagnol garde l'anglais. La recherche espagnole porte le titre espagnol
  en alias (sixième place de `/search-es.json`).
  - **L'écran** vient des traductions TMDB (`es-ES`, `es-MX`) ; un titre égal
    à celui de TMDB en anglais n'en est pas un. Le badge de l'écran est écrit
    à la main : `SANS_DOUBLAGE` (la VO du français, moins *Black Lotus*).
  - **L'écrit** vient de la BNE (`catalogo.bne.es/view/sru/34BNE_INST`,
    MARC) : notice en espagnol, titre original **exactement** celui de
    l'œuvre, **franchise présente dans la notice** (`FRANCHISE`, sans quoi
    « The Lesser Evil » rendait un essai de philosophie), jamais pour un comic
    en série numérotée (le titre d'un recueil n'est pas celui des numéros).
  - **Le badge VO de l'écrit demande deux absences** : la BNE ne connaît pas
    l'œuvre, et le français non plus (sa VO, vérifiée à la BnF). La BNE seule
    rate trop d'éditions (Amérique latine, comics de Planeta) : le premier jet
    en marquait 508. Corriger un cas dans `CORRECTIONS`, puis relancer
    `titres-es.mjs` et `traduire-es.mjs`.
  - Les jeux n'ont ni titre ni badge.
- **« Où regarder » couvre l'Amérique latine, le Brésil et le Portugal** : MX, AR, CO, CL, PE, VE, EC, UY, BR, PT
  dans `PAYS` de `e-app.js` et de `plateformes.mjs` (23 pays, 65 Ko ; SkyShowtime fusionné par `marqueDe()`). Sur la
  page espagnole le pays par défaut vient de `navigator.language` (es-419
  donne le Mexique), l'Espagne et l'Amérique latine passent en tête de la
  liste, et leurs noms s'écrivent en espagnol.

## Le portugais, quatrième langue, posé le 15 novembre 2026

Demandé pour les 9 % de visiteurs lusophones. **Portugais du Brésil**,
**« você »**, **titres d'œuvres en anglais** avec l'option « Títulos em
português » — tranché par Niko. Exactement les fonctionnalités de
l'espagnol, sous `/pt/` : les quatorze univers, `/pt/em-breve`,
`/pt/novidades`, `/pt/dossies/`, le Dossier, les fiches
(`/pt/obras/<univers>/<œuvre>`), `/pt/privacidade`, `/pt/feed.xml`,
`/pt/404.html`.

- **Une seule chaîne pour les deux langues.** `traduire-langue.mjs` et
  `moteur-langue.mjs` sont les moteurs ; `traduire-es.mjs` / `traduire-pt.mjs`
  et `moteur-es.mjs` / `moteur-pt.mjs` ne font que décrire leur langue (code,
  locale, champs de titres). La refactorisation a été vérifiée à l'octet : les
  36 fichiers espagnols ressortent identiques. Une cinquième langue = un
  dossier de tables, deux scripts de dix lignes.
- **Les tables vivent dans `_proto/pt/`**, comme `_proto/es/` : `lexique.mjs`,
  `gabarits.mjs` (avec les suffixes de titres, `SUFFIXES` et `SUFFIXES_RE`,
  sortis de `traduire-es.mjs` pour l'occasion), `moteur.mjs`, une table par
  univers et par page. **`memes(ES)` (`pt/outils.mjs`) reprend les entrées
  que l'espagnol rend à l'identique** — titres et noms propres — et la table
  portugaise n'écrit que ce qui se traduit. Les grosses tables sont coupées
  dans `pt/parts/` (Marvel, The Witcher, Assassin's Creed).
- **À lancer après la chaîne espagnole** : `node _proto/traduire-pt.mjs`.
  Ce qui manque sort dans `a-traduire-pt-<cle>.json`.
- **Publication** : `ROUTES` ne porte pas le portugais en toutes lettres —
  `versPt()` de `publier.mjs` le tire de chaque route espagnole
  (`expedientes` → `dossies`, `novedades` → `novidades`, `proximamente` →
  `em-breve`), et `verifier.mjs` refait le même geste pour ouvrir les pages
  `/pt/`. Une route qui reçoit l'espagnol reçoit donc le portugais : il faut
  alors sa table dans `_proto/pt/`. `DONNEES_PT` de `jsonld.mjs` donne les
  données, `seo.json` porte une clé `pt` par route (titres ≤ 60 signes,
  descriptions ≤ 160), `/search-pt.json`, `/reglages.js` a une quatrième
  colonne, `PRECACHE` de `sw.js` les pages et données portugaises.
- **Le drapeau** : Brésil en haut à gauche, Portugal en bas à droite, coupés
  en diagonale avec un trait blanc, chacun centré plein cadre (les emblèmes
  sont coupés, décision de Niko), WebP 156 × 104 (`images/drapeaux/pt.webp`,
  SVG de flag-icons 7.2.3, MIT, rendus par playwright-core puis PIL).
- **« Onde assistir »** : pays par défaut lu dans `navigator.language`
  (pt-PT donne le Portugal, tout le reste le Brésil), le Brésil et le
  Portugal en tête de la liste, noms de pays en portugais (`RETOUCHES` de
  `pt/moteur.mjs`).
- **Les titres portugais et la VO du portugais** : `node _proto/titres-pt.mjs`
  écrit `_proto/pt/titres.json` (`{id: {br, pt, vo}}`, cache `.cache-pt.json`
  non versionné) ; les données portugaises reçoivent `tpt` (Brésil), `tpp`
  (Portugal, s'il diffère) et `lang:'vo'`. L'option `o.tpt` (Configurações,
  page portugaise seulement) passe par `O.titreEs` de `e-perso.js`, qui
  sert les deux langues.
  - **L'écran** : traductions TMDB `pt-BR` / `pt-PT`. `SANS_DOUBLAGE` est
    celui de l'espagnol plus *Black Lotus*, que Crunchyroll ne double qu'en
    espagnol.
  - **L'écrit** : ni la Biblioteca Nacional de Portugal (porbase, 403) ni la
    Fundação Biblioteca Nacional (Cloudflare) ne répondent à un script, et
    Google Books est au quota — relevé le 15 novembre 2026. La source est
    **Open Library**, éditions `por`, qui en connaît très peu : les titres
    d'écrit sont rares. Si un SRU brésilien ou portugais ouvre un jour, c'est
    `ol()` de `titres-pt.mjs` qu'on remplace.
  - **Le badge VO de l'écrit demande trois absences** : Open Library, le
    français et l'espagnol (la VO de `es/titres.json`). Relancer
    `titres-es.mjs` avant `titres-pt.mjs`.

## Les parcours

Star Wars et Marvel ont deux ordres de lecture depuis la refonte, Dragon Age
un troisième depuis le **26 août 2026**, Avatar Legends un quatrième depuis le
**9 septembre 2026**, Jurassic World un cinquième dès sa publication le
**11 septembre 2026** : la découverte, et la reprise. Star Wars et Marvel en
ont un **troisième depuis le 23 septembre 2026**, l'ordre de sortie — voir
plus bas. La
question se pose une fois à l'arrivée (`dialog.ask`), la bascule vit ensuite
sous le bouton d'entrée (`.par`), et le choix est retenu dans
`localStorage` sous `<clé de la page>-mode`. Le second ordre s'écrit dans
l'URL par un hash — `#rewatch` chez les deux premiers, **`#replay` chez
Dragon Age** : on y rejoue, on n'y revoit pas. La découverte reste le
parcours de base, sans hash : c'est le lien qu'on partage.

Le second ordre vit dans les données, à côté de `eras` : `erasRewatch` pour
Star Wars, Marvel et Avatar Legends, `erasReplay` pour Dragon Age. **Il ne recopie presque
aucune entrée** — chaque ligne est un `{ref:"<id>"}`, et `drop` retire ce
qui n'a plus lieu d'être une fois l'œuvre remise dans l'ordre du monde : le
repère `tags` du flashback, la FAQ « pourquoi ici », la note de placement de
Leliana's Song. Chez Dragon Age les cinq ères ne sont pas répétées non plus
— `resolve()` les reprend par leur rang. `ref`, `drop` et `covers` sont dans
`TECHNIQUES` de `traduire-dragonage.mjs` : « tags » ou « faq.read » traduits
ne retireraient plus rien.

Quatre choses à savoir :

- **Une entrée ajoutée à `eras` ne paraît pas dans le second parcours.**
  Elle n'y a pas de `ref`, et rien ne le signale : la page se charge, la
  console reste vide, et l'œuvre manque à qui rejoue. C'est le contrôle à
  faire à chaque ajout.
- **Dragon Age n'a qu'un seul `covers`, et il recolle Origins.** Leliana's
  Song passait entre `da-origins-2` et `da-origins-3` ; le flashback remonté
  au début, les deux segments devenaient deux cartes identiques côte à côte.
  Le rejeu les remplace par `da-r-origins-mid`, qui les couvre tous les deux
  et porte sa propre note, « Early to endgame ». D'où **43 entrées en rejeu
  contre 44 en découverte** — `s-tot`, `fcount` et le HUD sont recalculés
  depuis `ALL`, il n'y a rien à corriger à la main.
- **Le pont de progression tient les deux sens.** `COVERS` / `COVERED`,
  `bridge()` au clic et `bootBridge()` au chargement et à l'import : cocher
  la carte recollée coche les deux segments, décocher l'un des deux la
  décoche. C'est ce qui garde les cinq badges vrais dans les deux parcours —
  `da_warden` nomme `da-origins-2` et `da-origins-3`, qui n'existent pas
  en rejeu. Pas de `markId()` en revanche : les badges de Dragon Age listent
  leurs entrées eux-mêmes (`trigger:"oeuvre"`), là où Star Wars nomme la
  dernière d'une ère.
- **Le seul texte d'`erasReplay` est cette note-là.** Tout le reste n'est
  qu'identifiants : une entrée du rejeu hérite de celle qu'elle référence,
  titre et résumé compris.

### Avatar Legends, le quatrième — l'ordre change d'ères, pas que d'entrées

Posé le 9 septembre 2026, avec le comic *Jet : Rebels and Rhinos*. C'est le
seul des quatre où **les ères elles-mêmes changent de place** : en découverte
on regarde la série d'abord (Livre 1, 2, 3, puis l'ère de Aang), et les trois
Avatars du passé — Yangchen, Kyoshi, Roku — viennent **après**, en flashback,
avant l'ère de Korra. En rejeu tout revient à sa date, donc à l'ordre
chronologique : Yangchen, Kyoshi, Roku, puis les trois Livres, Aang, Korra.
Les sept entrées de ces trois ères portent donc `tags:["flashback"]` dans
`eras`, et `drop:["tags"]` dans `erasRewatch`. **73 entrées en découverte,
72 en rejeu.**

**Une neuvième ère depuis le 10 octobre 2026 : « ÈRE DE PAVI & NISHA »**
(« THE PAVI & NISHA ERA »), nommée par Niko, en fin de timeline dans les
deux parcours. Elle porte la saison 1 d'*Avatar : Les Sept Refuges* —
*Avatar: Seven Havens* en anglais, le titre français étant celui de TMDB,
tranché par Niko le jour même —
(`avt-seven-havens-s1`, 399 AG, TMDB `tv/284833`). Une ère de plus se pose
à trois endroits de `e-avatar.html` : `--era9` (`#3d3a94`), une image dans
chacune des deux listes d'`ARTS` (`pavinisha.webp`), et rien d'autre —
`ENCRE` la numérote seule. Le plan du haut accorde « 1 arrêt » — sur les
treize pages à ligne depuis le même jour : The Walking Dead, Star Trek et
Jurassic World écrivaient « 1 arrêts » sur leurs stations à une seule œuvre. La saison 2
s'y ajoutera comme une entrée de plus, avec son `{ref}` dans `erasRewatch`.

Quatre choses à savoir :

- **Les huit encres d'ère se numérotent par le rejeu, pas par le rang à
  l'écran.** `--era1` à `--era8` suivent les nations — l'Eau en bleu, la
  Terre en vert, le Feu en orange —, et c'est l'ordre du monde, donc celui
  du rejeu. Numéroter par `i+1` donnait au Livre de l'Eau l'or de Yangchen
  dès que la découverte a changé d'ordre, et les deux parcours n'auraient
  pas donné la même couleur à la même ère. D'où la table `ENCRE`, bâtie sur
  `D.erasRewatch`. Rien à changer dans le CSS, et `--era3` reste ce que le
  voile du bandeau attend.
- **Cinq œuvres bougent en plus des trois ères.** *Jet : Rebels and Rhinos*
  (~95 AG) est en découverte un flashback posé après la saison 2 épisode 17,
  là où Jet meurt ; en rejeu il ouvre le Livre 1, cinq ans avant le réveil
  d'Aang. *Earth & Water* (~55 BG) quitte le Livre 3 pour l'ère de Roku. Et
  les trois comics qui ouvrent l'ère de Korra — *Amies pour la Vie*,
  *Skyscrapers*, *Weaver's Ball*, de ~158 à ~167 AG — passent en découverte
  **après le Livre 1 : L'Air**, la série les éclairant : ils y prennent
  `tags:["flashback"]`, et `drop:["tags"]` en rejeu, où ils reprennent la
  tête de l'ère. Dix-sept flashbacks en découverte.
- **Le seul `covers` recolle la saison 2.** Jet coupe le bloc
  `avt-s2e10-20` en `avt-s2e10-17` et `avt-s2e18-20` ; en rejeu rien ne
  s'intercale plus entre eux, et `avt-r-s2e10-20` les couvre tous les deux.
  C'est le même geste que `da-r-origins-mid`, et il explique l'écart de une
  entrée entre les deux parcours. Le badge « Maître de la Terre » vise
  désormais `avt-s2e18-20` — en rejeu cet identifiant n'existe pas, et c'est
  `bridge()` qui le coche.
- **`resolve()` reporte `group`.** Avatar est la seule timeline à deux
  niveaux de titre : ses trois Livres sont chapeautés par « GUERRE DE CENT
  ANS ». La version de Marvel ne garde que `title`, et le chapeau
  disparaissait du rejeu sans un mot.

### Jurassic World, le cinquième — les séries se coupent autour des films

Posé le 11 septembre 2026, bâti sur la page Star Wars (`en-starwars.html`),
dont il reprend la question, la bascule, le pont et le HUD en heures.
**13 entrées en découverte, 16 en rewatch.** En découverte, Camp Cretaceous
et Chaos Theory tombent chacune d'un bloc en flashback après leur film, et
The Evolution of Claire aussi, après Jurassic World. En rewatch tout reprend
sa date, et les deux séries **se coupent autour des films** : Camp
Cretaceous en trois (S1 É1-3, puis le film, puis S1 É4-8 en flashback et
S2-5), Chaos Theory en deux (S1-2, Dominion, S3-4 en flashback).

Deux choses à savoir :

- **C'est le geste inverse de `da-r-origins-mid`.** Là, le rejeu recolle
  deux entrées de découverte ; ici il en découpe une. Chaque morceau porte
  `covers:["jw-cc"]` et sa propre `rt`, exactement comme les
  `sw-r-tcw-20a` / `20b` de Star Wars : `bridge()` coche la série entière
  quand tous ses morceaux le sont, et cocher la série en découverte coche
  les morceaux. Rien à ajouter au moteur.
- **Le texte de Niko a d'abord oublié Claire en première vision**, corrigé
  le même jour. Elle a vécu une heure en `jw-r-claire`, entrée propre au
  rewatch, avec une exception dans `resolve()` pour l'accepter sans `ref`
  ni `covers` — retirée depuis. Une entrée qui n'existerait que dans le
  second parcours échappe à la recherche, au pré-rendu et au JSON-LD, qui
  ne lisent que `eras` : c'est à savoir le jour où le cas reviendra.

### L'ordre de sortie, le troisième parcours

Posé le **23 septembre 2026**, sur Star Wars puis sur Marvel, et publié le
même jour : les œuvres reprises **dans l'ordre où elles sont sorties**,
et non dans celui du monde. Star Wars en tire 39 entrées en quatre époques
— la trilogie originale, l'ère de la prélogie, le rachat par Disney, l'ère
Disney+ ; Marvel 109 en dix ères, qui sont ses phases. Le hash est
`#release`, les données `erasRelease`, à côté de `eras` et d'`erasRewatch`.

C'est le seul des trois qui ne tranche rien : la découverte et la reprise
sont des propositions éditoriales, l'ordre de sortie est un fait. Il répond
à une question que les deux autres ne posent pas — dans quel état les gens
ont-ils découvert la saga, et ce qu'ils savaient à chaque film.

**`MODES` fait foi partout.** Le hash, le choix retenu, la bascule : un mode
inconnu retombe sur la découverte plutôt que sur une page vide. Avant, trois
lignes se répondaient à distance — `location.hash==='#rewatch'`,
`if(MODE!=='rewatch') MODE='first'`, `m==='rewatch'` dans `vaVers` — et un
troisième parcours demandait de les retrouver toutes. `var MODES={rewatch:1,
release:1}` les remplace, et un quatrième n'y ajoute qu'une clé.

**Les trois accroches se masquent toutes, puis on rallume celle du
parcours.** Éteindre les deux autres par des `:not()` était l'endroit où
l'on oublie un cas, et un oubli montre deux accroches contradictoires sans
une ligne dans la console. **Chez Marvel le bloc doit venir APRÈS `.itag`**,
qui déclare `display:inline-flex` : à une classe chacun, c'est le dernier
écrit qui gagne, et posé plus haut le `display:none` ne masquait rien. Star
Wars y échappe par l'ordre de son CSS, pas par une règle.

Six choses à savoir :

- **L'année de sortie a son encadré, à côté de la date du monde.** C'est la
  disposition des deux dates d'Assassin's Creed, à l'encre de l'univers
  plutôt qu'à la sienne ; l'or reste au grand nombre. Le champ est `rel`, et
  **il n'existe que dans ce parcours** : les entrées des deux autres n'en
  ont pas, et un cadre vide se lirait comme une donnée manquante. Le repli
  est celui d'Assassin's Creed, payé une troisième fois — vignette fluide
  sous 560 px, le mot « Sortie » qui quitte le cadre, les corps resserrés
  sous 400, la vignette encore sous 360 pour Star Wars. Mesuré à 320 px sur
  les deux pages : rien ne déborde.
- **`drop` retire la FAQ « pourquoi le regarder ici », et rien d'autre par
  défaut.** Elle ne parle que du placement chronologique. « Quand ça se
  déroule » reste : c'est ce qui manque le plus quand on suit les sorties.
  Le repère `tags` du flashback tombe aussi, mais **entrée par entrée** :
  chez Marvel `tags` porte AUSSI la canonicité non confirmée des Agents du
  S.H.I.E.L.D. et d'Agent Carter, et un `drop:["tags"]` posé partout la
  ferait disparaître. Cinq entrées Marvel portent « flashback », seize
  portent « nc ».
- **Le pont de progression s'indexe par parcours.** `COVERS[id]` vaut
  `{p:parcours, d:[ids]}` et `COVERED[id]` est un objet par parcours. Sur
  une table commune, une entrée couverte des deux côtés — coupée par le
  rewatch et prise dans un bloc de l'ordre de sortie — ne se cochait plus :
  il aurait fallu en plus les moitiés d'un parcours qu'on ne lit pas. Rien
  dans la console, une coche qui ne prend pas.
- **La progression vit dans deux clés**, `KEY` pour les œuvres et `AKEY`
  pour les entrées de second parcours. L'accueil et l'export global comptent
  les clés du stockage sans avoir les données sous la main ; tant que tout
  vivait dans la même clé, il leur fallait deviner à la forme de
  l'identifiant si c'en était une œuvre, et l'ordre de sortie de Star Wars a
  suffi à les faire compter 119 %.
- **Les badges d'ère de Star Wars nomment eux-mêmes leur repère**,
  `idsRelease`, et portent un `descRelease`. Le rewatch a les mêmes ères que
  la découverte et s'y retrouve par leur rang ; l'ordre de sortie découpe
  des années et non des époques du monde, le rang ne veut plus rien dire.
  Marvel n'en a pas besoin : son seul badge `last` tombe sur Far From Home,
  qui clôt la Saga de l'Infini dans les trois parcours.
- **`resolve()` reporte l'en-tête entier de l'ère**, pas seulement son
  titre. Chez Marvel, `special` fait le segment et `saga` nomme l'ensemble ;
  ne recopier que `title` les perdait sans un mot. Même piège que le `group`
  d'Avatar, qui chapeaute ses Livres.

**Côté traduction**, `date` et `rel` passent par `identiques` dans
`creerTraducteur` : l'homologue anglais d'une entrée porte « 1 BBY – 0 ABY »
là où l'ordre de sortie porte « 1977 », et le reprendre annulerait la date
sans un mot. Les titres d'ères s'écrivent dans `TRADUCTIONS` — rien en prod
ne les porte —, sauf les six phases de Marvel, qui s'appellent « PHASE N ·
années » des deux côtés et entrent donc dans `TITRES_IDENTIQUES`. Les deux
segments, eux, gardent le titre qu'ils ont en découverte et se retrouvent
tout seuls au lexique.

**`node _proto/ordre-sortie.mjs [sw|mcu]` vérifie que l'ordre écrit est le
bon**, et c'est à rejouer à chaque œuvre ajoutée. `erasRelease` ne porte que
l'année, et l'année ne suffit pas à ranger une ère : The Punisher: One Last
Kill et Spider-Man: Brand New Day annonçaient 2026 tous les deux, et deux
mois et demi les séparent — ils étaient à l'envers. **Personne ne voit ça à
l'écran**, les deux cartes disant « SORTIE 2026 ». Le script relève la date
complète chez TMDB et sort en erreur sur un rang faux.

Quatre choses qu'il a fallu pour qu'il dise vrai :

- **Une série est datée par SA SAISON, jamais par sa première.** Une saison 2
  datée par la série entière remonte de plusieurs années et casse tout
  l'ordre autour d'elle. Le numéro vient du champ `season` quand il existe —
  Marvel le pose — et sinon du premier sous-item, « Saison 3 », qui est la
  seule marque que Star Wars en donne.
- **La sortie américaine, pas la première au monde.** `release_date` d'un
  film peut être une projection de festival ; on lit d'abord les dates par
  pays et on ne retombe sur elle qu'à défaut.
- **Ce que TMDB ne connaît pas est écrit dans le script** : les six jeux de
  Star Wars et les quatre Marvel One-Shots portent `tmdb:0`. Un jeu est daté
  de sa sortie PC/console, un One-Shot du Blu-ray qui le porte. Et The Clone
  Wars est daté de sa première télé et non de sa saison 1 — le bloc tient
  les sept saisons d'un coup, rangées dans l'ordre du guide : c'est le seul
  endroit des deux parcours où l'ordre de sortie ne descend pas jusqu'à
  l'intérieur d'une entrée.
- **Une date peut être partielle** quand seul le mois est connu — Zero
  Company. La comparaison est lexicographique, donc « 2026-08 » se range
  bien entre juillet et septembre, et l'affichage le dit avec des points
  d'interrogation plutôt que d'inventer un jour.

### L'ordre de sortie chez Marvel — presque tout se regroupe

**109 entrées contre 122 en découverte**, et l'écart n'est pas une perte :
ce sont dix regroupements, parce qu'une sortie n'est pas un morceau
d'œuvre.

- **Les treize blocs des Agents du S.H.I.E.L.D. redeviennent sept saisons.**
  La découverte les découpe pour les intercaler entre les films ; une série
  ne sort pas en morceaux rangés autour d'eux. Quatre entrées `covers`
  suffisent — S1, S2, S3 et S5 —, S4, S6 et S7 étant déjà entières. Leur
  `rt` est la somme des blocs, et `drop` y retire `faq.quand`, la date
  recomposée n'étant plus celle du premier bloc.
- **Les six scènes post-génériques rentrent dans leur film.** Elles n'ont
  jamais été des sorties : Ragnarok, Ant-Man et la Guêpe, Captain Marvel,
  Black Widow, The Marvels et Thunderbolts\* les reprennent par `covers`, et
  les notes « ne pas regarder la scène post-crédits » tombent avec elles —
  elles ne parlaient que du placement chronologique. Celle des Gardiens
  Vol. 2 aussi, sur sa quatrième scène. La réponse de FAQ « Et la ou les
  scènes post-générique ? » reste : c'est désormais le seul endroit qui en
  parle. Le générateur refuse d'écrire s'il reste une note qui mentionne les
  post-crédits.

**Les deux segments sont à leur place de la découverte, et avec son
contenu** : le Spider-Verse de Sony juste avant No Way Home, les films Fox
juste avant Deadpool & Wolverine. C'est aussi un moment juste dans l'ordre
de sortie — ce sont les deux films qui les convoquent. Les phases se coupent
donc autour d'eux, d'où « SUITE PHASE IV » et « SUITE PHASE V », comme en
découverte.

**Un segment « Autres univers » en tête a été essayé le même jour, et
écarté** : rassembler dix-sept films de 2000 à 2019 « au début » n'est plus
un ordre de sortie, c'est une liste à côté. Ne pas le reproposer. Venom,
Into the Spider-Verse et Venom: Let There Be Carnage sont **dans** le
segment Spider-Verse, comme en découverte ; à l'intérieur, l'ordre de sortie
s'applique et Venom passe devant Into the Spider-Verse de deux mois. Across
the Spider-Verse et Venom: The Last Dance restent dans la timeline : ils
sont sortis après No Way Home, donc après le segment qui le précède.

**Chaque ère nomme sa saga sous son titre**, `saga`, entre le nom et le
décompte. « PHASE I » seule ne dit pas de quelle saga il s'agit ; la
découverte le disait dans le même souffle, « PHASE I — Saga de l'Infini », et
les années sont venues se mettre entre les deux moitiés. Les deux segments y
nomment leur studio, Sony et 20th Century Fox. Le filet reprend l'encre
d'accent, comme le décompte juste en dessous.

**Une phase se ferme quand le film suivant l'ouvre, pas au 31 décembre.**
C'est ce qui décide des bornes, et les trois cas qui s'en écartaient ont été
corrigés le jour même : Daredevil saison 2 sort en mars 2016, deux mois
avant Civil War, et termine donc la Phase II — qui déborde sur 2016 ; Les 4
Fantastiques ouvre la Phase VI le 25 juillet 2025, et Eyes of Wakanda comme
Marvel Zombies, qui sortent après lui, y sont aussi.

### L'ordre de sortie partout, posé le 22 octobre 2026

Demandé par Niko le 21 octobre 2026 : **toutes les timelines l'ont, sauf DC
et DC Animation**. Neuf univers de plus — Avatar Legends, Dragon Age et
Jurassic World en troisième parcours, Star Trek, The Walking Dead, Assassin's
Creed, The Witcher, Resident Evil et Blade Runner en second. Les ères sont
des choix à moi, que Niko corrigera à l'écran : périodes de production,
jamais époques du monde, avec les années dans le titre comme chez Star Wars.

| univers | entrées | découverte | ères de sortie |
|---|---|---|---|
| Avatar Legends | 54 | 73 | série originale, Korra, Chroniques, Avatar Studios |
| Star Trek | 66 | 248 | série originale, Next Generation, Kelvin, streaming |
| The Walking Dead | 37 | 45 | série originale, Fear et webséries, fins, séries dérivées |
| Dragon Age | 37 | 44 | années Origins, DA II, Inquisition, Veilguard |
| Assassin's Creed | 99 | 112 | Desmond, Abstergo Entertainment, mythologie, Animus Hub |
| Jurassic World | 20 | 13 | trilogie Park, trilogie World, nouvelle ère |
| The Witcher | 43 | 54 | les deux colonnes, chacune en ordre de sortie |
| Resident Evil | 30 | 30 | ère originale, action, RE Engine |
| Blade Runner | 15 | 17 | films, comics Titan, Black Lotus |

Ces décomptes sont ceux des œuvres entières. Le découpage à l'écran est dans
« Le détail, épisode par épisode ».

**Le moteur est celui de Star Wars, posé à l'identique dans les neuf
pages** : `MODES`, `resolve()` qui reporte l'en-tête entier de l'ère (et
qui, avec `parRang`, reprend les ères de la découverte pour le rejeu de
Dragon Age), `KEY` / `AKEY`, le pont indexé par parcours, la question et la
bascule. Les six pages qui n'avaient qu'un parcours ont reçu en plus le
dialogue, la bascule dans `.ln-go` (« Ordre chronologique » / « Ordre de
sortie », libellés validés par Niko) et **un appel à `bridge(id)` au clic
et à `bootBridge()` à l'import** — sans lui, cocher une saison recollée ne
cochait rien, sans un mot. Leur accroche unique est devenue `pc-first`,
texte inchangé.

Sept choses à savoir :

- **Une saison n'est une sortie que si rien ne s'y intercale**, corrigé par
  Niko le 4 novembre 2026 : voir « Le détail, épisode par épisode ». Ce qui a
  paru **dans un même livre ou un même numéro** reste une seule sortie, et ça
  tient toujours : les deux recueils de Sapkowski (*L'Épée de la providence*,
  *Le Dernier Vœu*), le numéro 2 de *Nick Mag Presents* et le recueil des
  *Lost Adventures* chez Avatar, son FCBD 2021 et l'anthologie *Patterns in
  Time*, les FCBD d'Assassin's Creed 2016 et de Blade Runner 2021, les trois
  épisodes de *Legacy of the First Blade*. *Blade Runner 2019* et *Fumée et
  Ombre*, cités le 22 octobre, se découpent maintenant : leurs numéros et leurs
  tomes ne sont pas sortis ensemble.
- **Star Trek** : un bloc de
  découverte peut tenir deux saisons (« Season 1 Episodes 20-26, Season 2
  Episodes 1-19 »), donc chaque saison couvre **tous** les blocs qui la
  nomment, et le pont coche un bloc quand toutes ses saisons le sont. Une
  saison porte sa propre `rt`, relevée chez TMDB : sommer les blocs couverts
  compterait deux fois ceux qui en tiennent deux. `rt()` des pages à un
  parcours lit désormais `e.rt`, puis `RT`, puis la somme des `covers`.
- **Resident Evil est daté par la version que la timeline conseille** —
  RE 2 Remake en 2019, l'HD Remaster en 2015, Code: Veronica X en 2001 —,
  tranché par Niko. Les jeux portent un identifiant RAWG dans `tmdb` : tout
  est écrit dans `ordre-sortie.mjs`.
- **The Witcher garde ses deux colonnes**, tranché par Niko : livres et jeux
  sont deux canons, et l'ordre de sortie ne les mélange pas. Les ères de
  sortie gardent `zone` et `branch`, le réseau se dessine pareil. Les
  nouvelles d'un recueil se traduisent **par l'identifiant de la nouvelle
  couverte** (`traduire-witcher.mjs`, rang de `covers`) : au texte, « The
  Witcher » restait anglais, le lexique le gardant comme nom de franchise.
- **Un badge `last` se compte sur la découverte en ordre de sortie**
  (`SUITE` dans les pages à badges d'ère) : sans ça, le seul repère encore
  présent réclamait toutes les sorties qui le précèdent.
- **La seconde clé voyage dans l'export global** : `alt` de la table
  `UNIVERS` de `e-app.js` pour tout univers dont un parcours porte un
  `covers` — `cablage.mjs` le vérifie et la publication refuse sans.
- **Une note qui dit où s'arrêter tombe.** Un jeu recollé hérite des notes
  de son premier segment, et « Until end of Sequence 12 » n'a pas de sens
  quand on joue le jeu d'une traite : retirées des jeux d'Assassin's Creed
  (`drop:['notes']`, ou `notes` réécrit sans la ligne quand une autre
  reste, texte intact), comme les « lisez-le pendant le jeu » des romans de
  Valhalla et les « accessible tôt » de ses deux extensions — demandé par
  Niko le 22 octobre 2026. Les notes de conseil (glyphes, personnage
  canon) restent.
- **Les bornes d'ères suivies par Niko le même jour** : la mythologie
  d'Assassin's Creed s'ouvre sur *Desert Oath* (le roman prequel d'Origins,
  sorti dix-sept jours avant le jeu) et se ferme sur *The Hidden Codex* ;
  la dernière saison de Fear the Walking Dead clôt « The Endings » ; la
  démo *Beginning Hour* ouvre l'ère RE Engine. Et *The Stolen Throne* et
  *The Calling* sont bien sortis avant *Origins* (mars et octobre 2009,
  Tor) : ne pas les remettre après le jeu.
- **`ordre-sortie.mjs` contrôle aussi l'année affichée** : `rel` doit valoir
  l'année de la date relevée (la première d'une saison à cheval). Et une
  date partielle qui préfixe la précédente — « 2011 » après « 2011-05-17 »
  — n'est pas hors ordre : on ne sait pas, et elle ne fait pas reculer le
  repère. Les sources des dates sont dites univers par univers dans le
  script ; tout ce qui n'est pas chez TMDB vient des wikis Fandom par l'API
  MediaWiki, la BnF ou l'éditeur.

**Le référencement le dit aussi**, depuis le 22 octobre 2026 : les vingt-quatre
`desc` de `seo.json` des onze pages et de l'accueil annoncent « ordre
chronologique ou de sortie » / « chronological or release order », sous les
160 signes. Pour tenir, l'appel final « Cochez ce que vous avez fini » est
tombé chez Star Wars et Avatar Legends — les neuf autres univers n'en
portaient déjà pas — et les énumérations ont perdu leurs articles. Six
titres anglais avaient la place de « Release Order » (Star Wars, Marvel,
Star Trek, Dragon Age, Resident Evil, Blade Runner) ; les titres français
sont tous au plafond de soixante signes et n'ont pas bougé.

**Les ères s'écrivent dans `_proto/sorties/<u>.json`** —
`construire-bladerunner.mjs` pour Blade Runner — et leur français dans
`traductions-<u>.mjs` (`ERA N` → `ÈRE N` par gabarit chez Star Trek et
The Walking Dead). `rel`, `ref`, `covers` et `drop` sont identiques ou
techniques dans les neuf scripts de traduction.

### Le détail, épisode par épisode, posé le 4 novembre 2026

Demandé par Niko : « les séries qui sortent en même temps tu mets épisode par
épisodes, les comics certains sont sortis sur plusieurs années ». **`erasRelease`
ne s'écrit plus à la main.** La source est `_proto/sorties/<u>.json`, l'ordre par
œuvres entières, et `node _proto/detailler-sortie.mjs <u>` fusionne tout par date
puis pose le résultat dans le fichier de données. **Une œuvre ajoutée se met dans
ce JSON, puis on relance** ; le script refuse de tourner si une entrée de
découverte n'y est pas. Blade Runner écrit son JSON depuis
`construire-bladerunner.mjs`, qui relance le détail tout seul.

La règle : un atome par épisode (`air_date` de TMDB), par numéro de comic, par
film, jeu ou livre, tous triés par date. Des atomes consécutifs de la même saison
ou de la même série restent une carte. Donc une saison sans rien au milieu reste
entière, deux séries qui alternent font une carte par épisode, un film coupe une
saison en deux, et une saison sortie d'un coup reste une carte.

| univers | œuvres entières | cartes |
|---|---|---|
| Star Trek | 66 | 319 |
| Marvel | 110 | 137 |
| Assassin's Creed | 99 | 133 |
| The Walking Dead | 37 | 74 |
| Avatar Legends | 54 | 71 |
| Star Wars | 42 | 75 |
| The Witcher | 43 | 47 |
| Dragon Age | 37 | 38 |
| Blade Runner | 15 | 33 |
| Resident Evil, Jurassic World | 30, 20 | sans coupe |

Dix choses à savoir :

- **`rel` porte la date, plus seulement l'année** : `2015-10-11`, ou
  `2015-10-11/2016-04-03` pour une période. Deux séries qui alternent tombent la
  même année, et seul le jour dit laquelle passe devant. La case est rendue par
  `CG_REL()` (`e-perso.js`, une copie pour les onze pages) : l'année en gros, les
  années quand ça déborde, le jour dessous, dans la langue de la page.
- **Une websérie reste une carte** (`type:"web"`), avec sa période : seize
  épisodes d'une minute intercalés dans une saison font trente-deux cartes pour
  seize minutes. Choix à moi, une ligne dans `atomesDe()` si Niko veut l'inverse.
- **Les ères se recoupent à la place de leur première œuvre.** Tout ce qui sort
  après elle est de son ère, même la fin d'une saison commencée avant : la fin de
  *Fear* saison 8 passe donc dans « The Spin-Offs », et *The Clone Wars* saison 7
  dans l'ère Disney+. Une ère qui ne doit pas fusionner se déclare par `flux` dans
  `UNIVERS` : les segments de Marvel et les deux colonnes de The Witcher.
- **Un bloc de découverte peut être couvert par plusieurs morceaux, et un morceau
  couvrir plusieurs blocs** (`Season 11 Episodes 9-16` tient sur `twd-twd-13` et
  `twd-twd-14`). `covers` ne porte que les blocs qui ont un épisode du morceau, et
  `bridge()` fait le reste : rien de neuf dans le moteur. Vérifié dans les deux
  sens sur les onze pages, en français et en anglais.
- **Un morceau est nommé d'après sa carte** : `twd-rl-twd-s11-e9-16`, ou
  `twd-twd-2-rl-e1-7` quand la carte était un `ref`, et `-n5-8` pour des numéros.
  C'est ce qui permet la reprise : une entrée qui a quitté le parcours passe sa
  coche aux morceaux qui commencent par son identifiant, et quitte le stockage
  (bloc juste après `indexeCouvertures` dans les onze pages). Restée là, elle
  retombait dans la clé des œuvres, et l'accueil la comptait.
- **Le guide compte deux fois les épisodes doubles, TMDB une seule.** « Encounter
  at Farpoint » y vaut 1 et 2 ; tout ce qui suit est décalé d'un cran, et les
  libellés partiraient sur le voisin. `doubles` dans `UNIVERS` nomme les épisodes
  TMDB concernés, et un libellé parle toujours le numéro du guide. Enterprise et
  Prodigy n'en ont pas besoin : TMDB y saute le numéro 2.
- **Une série qui ne nomme aucune saison est la saison 1 entière** (Kenobi, Ahsoka,
  Boba Fett). Les quatre livres de Korra passent par `plages`, et Flight 462, saison
  0 de *Fear* chez TMDB, par `saisons`. Un bloc qui ne nomme rien à côté de blocs qui
  nomment — l'épilogue de Rebels — se rattache au dernier épisode de la carte.
- **Les comics vivent dans `sorties/numeros.mjs`**, relevé sur les wikis Fandom. Les
  dates écrites jusque-là pour Assassin's Creed étaient parfois celles du recueil :
  *Trial by Fire* passait pour mai 2016, son premier numéro est d'octobre 2015. Un
  morceau de comic s'écrit `#5-8`, qui se lit pareil dans les deux langues. **Une
  série en cours reste ouverte** : *Tokyo Nexus* a trois volumes, nommés par `v`
  (« Die With Honor #1-3 »), et un numéro annoncé y entre le jour où il a une date,
  dans `numeros.mjs` (le radar la lit chez Titan). L'avoir arrêtée au premier
  volume, le 4 novembre, faisait dire au site que la série s'était finie en 2024.
  **Tous les comics ont été revérifiés le 5 novembre 2026**, un par un contre les
  wikis. Un comic sans ligne dans `numeros.mjs` est un seul numéro ou un seul livre ;
  un feuilleton en ligne ou en DVD (*Dynasty*, *Forgotten Temple*, *Divided We Fall*,
  *Private Fire*) n'a qu'une carte, avec sa période dans `periodes` d'`UNIVERS`.
- **La traduction** : `Saison N Épisodes a-b` par `valeur()` dans `traduire.mjs`, et
  par gabarit dans `traductions-<u>.mjs` pour les chaînes inversées — ajouté pour
  Blade Runner, dont Black Lotus se coupe. Un morceau qui manque au gabarit bloque
  l'écriture du français (« le bilan n'est pas propre »), et le français reste alors
  sur l'ancien découpage sans rien casser : `fr/bladerunner` a affiché 15 cartes là
  où `/bladerunner` en avait 33 le temps de le voir. **Relancer les chaînes inversées
  après le détail, et lire leur bilan.**
- **Le poids** : 319 cartes chez Star Trek font 30 Ko de données en plus, et le lien
  de transfert prend 1,2 Ko de base64 quand tout est coché.

### DC et DC Animation : une ligne au choix, posé le 23 octobre 2026

Demandé par Niko : les deux réseaux n’ont pas d’ordre de sortie, mais ils
posent une question à l’arrivée — **tout le réseau, ou une seule ligne**.
DC propose « Multivers DC (tout) », « Arrowverse seul », « DCEU seul »,
« DCU seul » ; DC Animation « Les 3 timelines », « DCAU », « DCAMU »,
« Arkhamverse ». Même dialogue `dialog.ask` que les parcours, bandeau
« Choisissez votre ligne », puis la bascule dans `.ln-go`, sous le plan.

Cinq choses à savoir :

- **Ce n’est pas un ordre, c’est un sous-ensemble.** Le script garde les
  bandes dont `branch` vaut la ligne (`D.eras.filter`) **avant** que
  quiconque lise `D.eras` : plan, billet, compteurs, terminus suivent
  sans rien savoir du choix. L’Arrowverse garde l’événement majeur, qui
  porte `branch:"arrowverse"`. La progression est la même clé — une
  œuvre cochée en Arrowverse l’est dans le multivers. Hash `#arrowverse`,
  `#dceu`, `#dcu` (DC) et `#dcau`, `#dcamu`, `#arkham` (DC Animation),
  choix retenu sous `<KEY>-mode`, `#choix` repose la question.
- **Une ligne seule n’a plus de correspondance** : chaque bande devient
  sa station (`solo`), sous son propre nom. `code()` lit le rang
  d’origine (`era.rang`), sans quoi le DCEU seul prenait le code SUP.
- **Un lien vers une œuvre d’une autre ligne rouvre tout le réseau**, au
  chargement comme au saut d’ancre (`TOUS`), sans toucher au choix retenu.
- **L’accroche du premier écran a une phrase par ligne** (`.pl-*`,
  masquées sauf celle de `body[data-ligne]`), posée par un script en
  tête du héros pour ne rien décaler ; sans JS, c’est celle du réseau
  entier. La bande recompte films et séries (ou jeux), une case à zéro se
  masque, et le billet prend le code de la ligne.
- **La phrase de Niko qui renvoyait aux cases à décocher** (« vous
  pouvez choisir de le faire plus bas en décochant… ») dit maintenant
  qu’on choisit sa ligne à l’arrivée ou sous le plan — `REECRITS` et
  `RETOUCHES` de `traduire.mjs`, comme les Terres.
- **Chaque ligne seule a ses niveaux**, tranchés par Niko le 24 octobre 2026
  (table `NIVEAUX` de `e-dc.html`, en `i18n-off`) : l’Arrowverse est tout
  essentiel sauf Constantine et Black Lightning ; le DCEU tout essentiel sauf
  Peacemaker (important), Wonder Woman 1984 et Blue Beetle (optionnels) ; le
  DCU met Superman en essentiel, Suicide Squad, Clayface et Creature
  Commandos en optionnel, le reste en important. `defaut` vaut pour ce que
  la table ne nomme pas, et le multivers garde les niveaux des données. Les
  boutons de niveau se rebâtissent sur ce qui reste.

### Une URL par ligne, posée le 15 novembre 2026

« arrowverse ordre » et « chronologie arrowverse » amenaient des clics à `/dc`
alors que l'Arrowverse n'y existait qu'en `#arrowverse`, qu'un moteur n'indexe
pas. Chaque ligne a maintenant sa page, **à la racine de sa langue** :
`/arrowverse`, `/dceu`, `/dcu`, `/dcau`, `/dcamu`, `/arkhamverse`, et leurs
`/fr/`, `/es/`, `/pt/` — 24 pages. Sous `/dc/`, le dossier aurait disputé `/dc`
à `dc.html` chez GitHub Pages.

- **Pas de proto de plus.** `LIGNES` de `publier.mjs` (clé, `branch`, slug, nom)
  publie la page de l'univers une seconde fois sous `ROUTES_LIGNES`, avec
  `window.CG_LIGNE` (la ligne), `window.CG_CHEMIN` (l'URL du réseau) et
  `data-ligne` sur `<body>` dès le HTML. Toutes les pages du réseau reçoivent
  `window.CG_LIGNES`, l'adresse de chaque ligne.
- **Le script des deux pages** (`e-dc.html`, `en-dcanimation.html`) lit
  `CG_LIGNE` avant le hash et le choix retenu (`FIXE`), ne pose pas la question,
  et la bascule mène à l'URL de la ligne (`LADR`) au lieu de poser un hash. Un
  ancien lien `/dc#arrowverse` est renvoyé à `/arrowverse`, et un lien vers une
  œuvre d'une autre ligne (`/arrowverse#dceu-mos`) à `/dc#dceu-mos`. Le choix
  retenu continue d'afficher sa ligne sur `/dc`, sans redirection.
- **Le référencement de chaque ligne** : une entrée `dc-arrowverse`,
  `dcanimation-arkham`… dans `seo.json` (titre ≤ 60, description ≤ 160, chiffres
  relevés dans les données : **à revoir quand une œuvre entre dans la ligne**),
  la canonique sur elle-même, les `hreflang` entre les quatre langues, un
  pré-rendu et un `ItemList` limités à ses bandes, et le fil d'Ariane Accueil ›
  DC › Arrowverse.
- **Les liens qui y mènent** : le pré-rendu de `/dc` et `/dcanimation` ouvre
  sur la liste des lignes (la bascule est faite de boutons, qu'un moteur ne
  suit pas), le plan du site, et les fiches d'œuvres — leur fil d'Ariane passe
  par la ligne et leur billet « Voir sur la ligne » y mène.
- **`e-app.js` lit `CG_CHEMIN` avant `location.pathname`** partout où la route
  sert de clé (véhicule, radar, sources, franchise, lien vers la fiche) : sans
  lui, `/arkhamverse` n'avait ni Batmobile ni encart. `cg-train` garde la vraie
  route — la position du train sur une ligne seule ne vaut pas pour le réseau.
- **Une ligne de plus** : une entrée dans `LIGNES`, une dans `seo.json`, et son
  nom dans `MODES` de la page si c'est une nouvelle branche. `verifier.mjs` lit
  `LIGNES` et ouvre ses quatre pages.

## Les colonnes parallèles sous 1440 px

DC est le seul univers à colonnes, et depuis le **2 septembre 2026** elles ne
glissent plus : **une branche à la fois, choisie aux onglets.** La règle vaut
telle quelle pour tout dossier multi-colonnes qu'on ajouterait.

Ce qui l'a imposée est une mesure. Le carrousel mettait les quatre colonnes
dans une seule ligne flex, donc **la plus haute donnait sa hauteur à la bande** :
sur « Les origines », la grille faisait 15 486 px, l'Arrowverse en occupait
15 478 et « Origines de Superman » 851. Choisir Superman sur un téléphone,
c'était trois fiches puis quatorze mille pixels de rien — et l'onglet pour en
sortir était resté tout en haut. La bande fait maintenant la hauteur de la
branche qu'on lit.

Le parallélisme n'est pas perdu : il est dit par les onglets, quatre noms côte
à côte en permanence avec le décompte de chacun, là où le carrousel le disait
par un morceau de colonne coupé au bord.

Sept choses à savoir :

- **La borne est 1440, pas 820.** Le carrousel de la tranche 821-1439 avait le
  même défaut à la même hauteur — montrer deux colonnes au lieu d'une ne change
  rien au vide des trois autres. Bornes décimales (`1439.98`), pour la raison
  déjà dite ailleurs : la largeur de fenêtre n'est pas entière. **`MOB` en JS et
  la requête média doivent porter la même valeur.**
- **`.col.on:not([hidden])`, et le `:not` n'est pas une précaution.** `.on` a
  plus de poids que le `.col[hidden]` du filtre : sans lui, une branche décochée
  revenait à l'écran dès qu'elle était l'onglet actif. Même famille de piège que
  `.ztabs button[hidden]{display:none}`, sans quoi l'onglet d'une branche
  décochée restait cliquable — **un attribut `hidden` ne suffit jamais ici.**
- **On arrive sur la branche la plus fournie, par décompte.** Pas sur la
  première, qui n'a que trois fiches, et pas sur un rang écrit à la main. Les
  deux zones tombent sur l'Arrowverse, et la règle tient pour une zone ajoutée.
- **Les onglets sont collants dans leur bande**, pas dans la page :
  `position:sticky` sur un élément du corps de la zone se décroche seul quand
  la zone sort de l'écran. C'est ce qui permet de changer de branche depuis
  n'importe quelle profondeur.
- **`--stick` se mesure, il ne s'écrit pas.** C'est le bas de la barre de
  filtres **une fois collée** (`getComputedStyle(sieve).top + hauteur`), pas la
  somme des deux hauteurs : la barre se colle à 63 alors que le bandeau en fait
  64, et la somme laissait un pixel de fente où les fiches défilaient. Elle vaut
  59 px à 375, 47 à 1000, et **48 au premier rendu contre 59 une fois Big
  Shoulders chargée** — d'où le `ResizeObserver`, qui couvre les polices, le
  redimensionnement et le panneau déplié sans rien savoir de la cause. Une ombre
  haute de 8 px bouche ce qu'un demi-pixel laisserait encore passer.
- **Le glissement est rendu, sur la commutation.** Trois garde-fous, chacun né
  d'un faux positif : plus horizontal que vertical (un défilement de lecture
  oblique changeait de branche), plus de 55 px, moins de 700 ms. Tout en
  `passive` — on ne prend jamais la main sur le défilement vertical. Il saute
  les branches décochées et ne boucle pas au bout.
- **Rejoindre une entrée demande d'ouvrir sa branche d'abord.** « Reprendre »,
  l'ancre de l'URL et les badges visent un identifiant, pas une branche : sans
  ce détour (`reveal`), on défilait jusqu'à une entrée qui n'est pas à l'écran.

La phrase d'aide vit dans le `T` local de `e-dc.html` (vouvoiement) et sa
traduction dans `TRADUCTIONS` de `traduire-pages.mjs`, pas dans `CG.t.swipe` :
celui-ci sert les autres pages, et le renommer serait le piège du lexique.

## Synchronisation FR/EN

`sync.py` sert la règle absolue ci-dessus. Contrairement aux scripts de génération,
il n'utilise pas `TMDB_KEY` et aucune action ne le lance : il s'appelle à la main.
L'interpréteur est `py` sur la machine de Niko, pas `python`.

- `py sync.py check` — vérifie les quinze paires : même nombre de lignes dans
  le HTML, mêmes identifiants dans les données. Les quinze clés sont `sw`,
  `mcu`, `dc`, `avatar`, `startrek`, `twd`, `dragonage`, `assassinscreed`,
  `dcanimation`, `jurassic`, `dossier`, `news`, `accueil`, `avenir`, `dossiers`.
- `py sync.py show <page> <id>` — affiche une entrée dans les deux langues sans
  ouvrir les fichiers entiers.
- `py sync.py mirror <page> "<ancien>" "<nouveau>"` — remplace dans le proto
  français, et rappelle les commandes à relancer pour propager.

**Une page ne porte plus ses entrées** : elle charge `data/<nom>-<langue>.js`. Le
contrôle regarde donc deux couples à la fois. Chercher les entrées dans le HTML ne
rendait pas d'erreur — il rendait zéro de chaque côté, et « 0 (aligne) » passait
pour un feu vert. C'est le mode de défaillance propre à ce projet ; le script
signale maintenant « LECTURE VIDE » plutôt que de compter zéro contre zéro.

Le compte affiché est celui de **tous** les identifiants du fichier, badges et
descripteur d'univers compris : 70 pour Star Wars, pas 61. Ne restreindre au bloc
`eras` que si on trouve mieux qu'un découpage par ligne — le français tient sur une
ligne, l'anglais est indenté, et la même donnée ressortait à 71 d'un côté et 69 de
l'autre. Un contrôle de parité ne doit pas dépendre de la mise en forme. Les
chiffres d'entrées réels se comptent dans les données, pas ici.

`mirror` écrit dans le proto source, plus dans les deux fichiers publiés. Écrire
dans ce qui est produit se perdrait à la publication suivante, sans erreur et sans
message. Le proto source est le français partout, **sauf les six chaînes
inversées** — Star Trek, The Walking Dead, Dragon Age, Assassin's Creed, Jurassic World et
DC Animation — dont `langue_source` vaut `en` : écrire dans `e-startrek.html` serait écrasé au
prochain `traduire-startrek.mjs`. Le journal des Nouveautés n'a pas
d'identifiants : ses cartes se comptent au titre.

Lecture / écriture avec `newline=""` : sans ça Python retraduit CRLF en LF et
réécrit les fichiers entiers alors que le dépôt les stocke en LF.

## La version anglaise de la refonte

Deux scripts Node produisent les fichiers `en-*` de `_proto/` à partir des `e-*`.
**Ils ne traduisent pas : ils retrouvent.** La racine du site était déjà anglaise et
`/fr/` française, tenues à parité ; la refonte ayant extrait ses données du
français, l'anglais correspondant était déjà écrit, relu et en ligne. Le retraduire
ferait diverger deux textes qui doivent rester le même.

**Cet anglais-là est maintenant figé dans `_proto/reference/`.** Les scripts le
lisaient dans les pages du site ; la publication de la refonte les a remplacées par
sa propre sortie, et un script qui se relit lui-même ne retrouve plus rien.
`traduire.mjs` levait d'ailleurs `Cannot read properties of undefined (reading
'eras')`, le Dossier ne posant plus ses items dans `window.CG_DATA`. Le dossier de
référence contient les seize pages telles qu'elles étaient la veille, avec le
pourquoi dans son `LISEZ-MOI.md`. **Ne jamais le régénérer depuis le site.**

- `node _proto/traduire.mjs` — les six `data-*-en.js`. Les entrées de timeline et
  les items du Dossier portent le même `id` des deux côtés : on lit le champ
  homologue de l'entrée anglaise. Ce qui n'a pas d'identifiant — libellés, titres
  d'ères, colonnes DC — passe par un lexique bâti en lisant les deux pages de prod
  en parallèle. 994 entrées, 597 items, 109 libellés.
- `node _proto/traduire-pages.mjs` — les neuf `en-*.html`. Même principe appliqué au
  HTML, le lexique venant cette fois du parallélisme **ligne à ligne** des pages de
  prod, celui-là même sur lequel `sync.py` s'appuie.
- `node _proto/cabler-nav.mjs` — remplace les `href="#"` morts des protos par leur
  cible. Les maquettes avaient gardé des liens de démonstration : depuis l'accueil,
  aucun univers n'était cliquable ; depuis Star Wars, ni Marvel ni DC. Un `#` ne
  reste volontaire que sur la page courante, et il porte alors `aria-current="page"`
  — c'est la marque à laquelle on reconnaît celui qui n'est pas un oubli.

  **Le script n'avait regardé que le menu, pas le pied de page.** Corrigé le
  18 août 2026 : quarante liens morts y dormaient depuis la refonte, deux par
  page. Le lien de la mention légale (`© 2026 Chronologeek — chronologeek.app`)
  ne conduisait nulle part sur les vingt-quatre alors publiées ; il pointe maintenant l'accueil de
  sa langue. Et la liste « Timelines » désignait la page courante par un `#` nu,
  sans `aria-current` — seul le pied de page d'Avatar Legends était conforme, et
  c'est son écriture qui a servi de modèle aux huit autres. Rien ne cassait : un
  `#` fait remonter en haut, ce qui ressemble assez à une page qui répond.
- `node _proto/relecture.mjs` — regroupe dans `A-RELIRE-EN.md` les seules phrases
  qu'il a fallu écrire, contre plusieurs milliers reprises telles quelles. **Ce
  fichier et les trois JSON dont il sort ne sont plus versionnés** (voir
  `.gitignore`) : Niko ne relit pas un document, il ouvre le proto anglais au
  navigateur et valide ou non. Le script reste, sa sortie est locale.
- `node _proto/traduire-startrek.mjs` — l'un des deux qui traduisent dans l'autre
  sens : `e-startrek.html` et `data-startrek.js` depuis les fichiers anglais, qui
  sont la source. Voir « Star Trek, la chaîne inversée ».
- `node _proto/traduire-twd.mjs` — l'autre, pour The Walking Dead. Même script à
  quelques lignes près, et une différence qui compte : **Star Trek fait partie de
  ses paires de pages**. La page TWD est bâtie sur la sienne, et c'est de loin ce
  qui rend le plus — 1 808 textes retrouvés, 42 emplois de 39 phrases écrites,
  zéro manque. Ce qui reste à écrire vit dans `traductions-twd.mjs` : l'accroche,
  les trois repères de lecture, les quatorze phases et les cinq badges. Les quinze
  œuvres, elles, gardent leur titre — aucune n'a de titre français.
- `node _proto/publier.mjs` — pose les vingt-huit pages, `/data/` et `app.js`. Voir
  « La publication » plus bas.

Les quatre premiers acceptent `--check`, qui n'écrit rien et affiche le bilan.
**Ne jamais éditer un fichier `en-*` à la main** : corriger la table `TRADUCTIONS`
du script concerné, puis relancer.

## La publication

`node _proto/publier.mjs` fait douze choses, et rien d'autre.

**1. Le référencement.** Les protos n'ont aucune des lignes que portent les pages
en ligne — canonique, `hreflang`, Open Graph, Twitter Card, description — et ils
posent `noindex`. Les recopier tels quels aurait effacé le référencement de
vingt-huit pages : rien n'aurait cassé, la console serait restée vide, et le site
aurait disparu des résultats. Ces textes vivent dans **`_proto/seo.json`**, extrait
une fois des pages d'avant la refonte, avec Avatar écrit à la main faute de page à
reprendre. Le script ne les relit pas dans les pages publiées : celles-ci sont sa
sortie, et la boucle aurait marché sans que rien ne dise d'où venait la valeur.

**`og:locale` ne vient pas de `seo.json`, il se déduit de la langue.** Posé le
18 août 2026, avec `og:locale:alternate` qui désigne l'autre version — les
`hreflang` le disaient aux moteurs depuis toujours, les partages sociaux ne le
disaient à personne. La table `LOCALES` tient les deux valeurs (`fr_FR`,
`en_US`) et `blocSeo()` reçoit désormais `langue` : rien à écrire par page, rien
à tenir à jour. Un neuvième univers n'y entre pas, une troisième **langue** si.
Le garde-fou vérifie les deux balises dans chaque page produite, à côté de celui
du `<title>`.

**Ce qu'un titre et une description doivent porter**, révisés les 4 et 5 septembre
2026. Un titre fait **soixante signes rendus**, marque comprise : il répartit son
poids, il ne l'additionne pas. Il porte donc la requête, puis **deux marques au
plus** — DC nomme l'Arrowverse et le DCEU, pas les quatre branches ; Avatar nomme
le Dernier Maître de l'Air et Korra, « Avatar Legends » n'étant tapé par personne
et « Avatar » seul ramenant les films de Cameron. Le nom d'une œuvre ne vaut d'y
entrer que si les données le portent vraiment : ça se compte avant d'écrire.

Une description tient sous **160 signes** et dit **combien** et **d'où à où** — les
deux choses qu'un concurrent ne peut pas copier sans faire le travail. Le gabarit
commun est voulu et ne change pas : même ouverture, même tiret, « sans spoil » et
l'appel final à leur place. **Les chiffres se relèvent dans la page**, HUD et bande
de statistiques, jamais dans ce fichier-ci : DC en annonce 147 là où les données
comptent 146 entrées plus le séparateur de l'événement, et c'est le chiffre affiché
qui fait foi.

**2. Les liens.** `e-marvel.html` devient `/marvel`, et les scripts prennent leur
nom de production. Ça vaut aussi **dans les données** : `data-news.js` pose
`href:"e-marvel.html#mcu-smbnd"` sur chaque carte du journal, et ce lien-là n'est
écrit dans le DOM qu'au chargement. Ne recâbler que le HTML laissait seize liens
morts qu'aucune lecture de page ne montre.

**Un lien d'une page à l'autre dans le corps du texte demande trois choses**,
apprises le 5 septembre 2026 en posant les premiers — Star Wars renvoie au
Dossier depuis son accroche et depuis « Ce qui est écarté », DC renvoie à DC
Animation depuis le sien, puisque ce qu'il écarte a sa propre page depuis le
4 septembre. Les dix guides n'en portaient aucun : ils ne se citaient qu'au menu
et au pied de page, où tous se valent et aucun ne dit pourquoi il vient.

**On enrobe, on ne réécrit pas.** Les trois phrases existaient déjà sous la plume
de Niko et appelaient le lien qui manquait ; la balise se pose autour de mots qui
étaient là, en français comme en anglais où le texte vient de la prod. Un lien qui
oblige à écrire une phrase n'est pas encore mûr.

Et trois points de tuyauterie, chacun trouvé par son garde-fou :

- **Le lexique se cherche en repli sans l'enrobage** (`sansLiensInternes()` dans
  `traduire.mjs`). L'accroche de DC est une seule chaîne de plusieurs milliers de
  signes : un `<a>` de plus la rendait introuvable, et elle ressortait entière en
  français sur la page anglaise. `RETOUCHES` repose ensuite le lien côté anglais,
  et **les deux vont ensemble** — sans la seconde, la page anglaise perd le lien
  sans que rien ne le dise.
- **`localiseLiens()` passe `e-` en `en-`** sur toute valeur traduite. Le journal
  traitait déjà `it.href`, mais à sa ligne, parce que c'est un champ ; ici le lien
  est au milieu d'une phrase. Sans ça la page anglaise renvoie vers le français —
  rien ne casse, le lien répond, dans l'autre langue.
- **`LIEN_RE` accepte le guillemet échappé.** Côté français ce HTML vit dans un
  gabarit et le guillemet est nu ; côté anglais il sort d'une sérialisation JSON
  et s'écrit `\"`. Le motif ne voyait alors rien, et les liens anglais restaient
  sur `en-dcanimation.html`.

**3. La PWA et l'audience.** Manifeste, icônes, `theme-color`, `pwa.js`,
GoatCounter : les protos n'en avaient rien. **L'en-tête prend la zone de sécurité
d'iOS** (`env(safe-area-inset-top)`, dans le bloc `PWA`) depuis le 24 novembre
2026 : installée sur un iPhone, l'application se dessine sous la barre d'état
(`black-translucent` + `viewport-fit=cover`), et le drapeau et le menu tombaient
à côté de la Dynamic Island, où l'écran ne transmet pas les touches — un visiteur
ne pouvait plus changer de langue. La barre des filtres et le tiroir suivent
seuls, calés sur `--hh`. Ne pas retirer `black-translucent` pour régler autre
chose sans relire ceci.

**4. L'échafaudage de maquette.** L'accueil et la liste des Dossiers portent un
bouton « proto : simuler une progression » qui remplit le HUD de valeurs
inventées, pour qu'on puisse voir la page autrement qu'à zéro. Il était en
production sur les quatre pages produites depuis `e-accueil.html` et
`e-dossiers.html` — la publication recopiait le proto tel quel.

Ce n'est pas un bloc mais **cinq zones disjointes** par page : la règle CSS
`.demo`, le bouton du pied de page, `var fake=null;`, la dérivation
`if(fake) return …` posée au milieu du vrai calcul, et le gestionnaire de clic.
Les deux dernières sont solidaires du bouton : le retirer sans son gestionnaire
ferait lever `addEventListener of null`, `paint()` ne tournerait jamais, et le
HUD resterait à zéro sans une ligne dans la console.

D'où des **marqueurs posés dans le proto** plutôt que des motifs devinés dans le
script — `echafaudage-debut` / `echafaudage-fin`, dans un commentaire HTML, CSS
ou JS selon l'endroit, même geste que les `i18n-off` / `i18n-on` de
`traduire-pages.mjs`. Celui-ci ne touche ni au CSS ni aux commentaires : les
marqueurs traversent la génération de l'anglais sans qu'on ait à les reposer
dans les `en-*`. Ils tiennent tous sur des lignes existantes, pour que
`py sync.py check` continue de voir le même nombre de lignes des deux côtés.

Le garde-fou est dans `TRACES` : la publication sort en erreur si `class="demo"`,
`id="demo"`, `getElementById('demo')`, une règle `.demo`, `var fake` ou un
marqueur non apparié survit dans une page produite. Le bilan annonce le nombre
de blocs retirés par page — cinq sur chacune des quatre — parce qu'un retrait
qui échoue en silence est exactement ce qu'on cherche à empêcher.

Tout nouvel échafaudage se pose donc entre marqueurs, et rien n'est à changer
dans `publier.mjs`.

**5. Les données structurées**, depuis le 18 août 2026, dans `_proto/jsonld.mjs`.
Quatre blocs, jamais plus : `WebSite` sur les deux accueils, `BreadcrumbList` sur
les vingt-six autres pages, `ItemList` sur les neuf univers, la liste des
Dossiers et l'accueil, et `FAQPage` depuis le 6 septembre 2026. Chaque entrée de
timeline y est un `Movie`, une
`TVSeries`, un `Book`, un `ComicStory`, un `VideoGame` ou un `VideoObject`, avec
son ancre (`/dc#dcu-lanterns`), son nom et son visuel — plus son `isbn` quand
c'est un livre. 742 éléments par langue, 765 en comptant les fils d'Ariane.

Le script lit les mêmes `_proto/data*.js` que la publication copie dans
`/data/` : la donnée structurée et la donnée affichée ne peuvent pas diverger.

### Le `FAQPage`, posé le 6 septembre 2026

Les réponses étaient écrites depuis toujours et n'étaient balisées nulle part :
`CG.faqCats` porte la question avec son gabarit, le champ `faq` de chaque entrée
porte la réponse, et la page les affiche l'une sous l'autre. **551 questions par
langue**, sur les cinq univers qui en ont — Star Wars 124, Marvel 363, DC 27,
Star Trek 30, Dragon Age 7. Avatar Legends, The Walking Dead, Assassin's Creed
et DC Animation n'en portent aucune.

**Ce bloc ne vise pas un résultat enrichi, et il ne faut pas l'attendre.** Google
a réservé l'affichage des FAQ aux sites d'administration et de santé en août
2023 : le balisage reste lu, il ne se voit plus dans la page de résultats. Ce
qu'il sert est ce que le pré-rendu sert déjà — les moteurs de réponse, qui citent
une réponse à une question posée. « Pourquoi regarder Andor maintenant » est
exactement ça, et c'est la longue traîne du site : elle vise une entrée, pas une
page.

Quatre choses à savoir :

- **Le contenu balisé doit être visible dans la page, et il ne l'était pas la
  veille.** C'est la condition que Google pose, et le pré-rendu du même jour est
  ce qui la remplit : jusque-là les réponses n'existaient que pour un navigateur
  qui exécute le JS. Les deux chantiers vont ensemble ; retirer le pré-rendu
  rendrait ce bloc irrégulier.
- **Une seule règle décide de ce qui entre : la question doit porter `{name}`.**
  Test mécanique, pas liste à tenir. `faqCats` mêle de vraies questions sur une
  œuvre et des intitulés de champ qui n'en sont pas — « Et la ou les scènes
  post-générique ? » chez Marvel, « Qui revit ces souvenirs à notre époque ? »
  chez Assassin's Creed. Ceux-là ne nomment aucune œuvre : versés tels quels, la
  même question paraîtrait 121 puis 80 fois sur une page, avec une réponse
  différente à chaque fois. C'est un champ de données, pas une FAQ. Assassin's
  Creed n'a donc aucun bloc, et Marvel garde ses trois autres catégories.
- **Un titre ne suffit pas à désigner une entrée.** Une série découpée en blocs
  le répète — « Les Agents du S.H.I.E.L.D. » treize fois chez Marvel, « The Clone
  Wars » six fois chez Star Wars, « Enterprise » sept fois chez Star Trek — et la
  question sortait treize fois à l'identique avec treize réponses : le défaut du
  point précédent, arrivé par une autre porte. Le nom reçoit alors les `subitems`
  de l'entrée, que la page affiche déjà sous le titre. La précision n'est ajoutée
  **que là où le titre se répète**. Si deux entrées restaient indistinguables, la
  publication sort en erreur plutôt que de poser un balisage qui se contredit.
- **Le coût est celui de l'`ItemList`, pas celui du brut.** 123 Ko de JSON-LD sur
  la page Marvel ne font que **+4,1 Ko brotli** : le texte est déjà dans la page
  grâce au pré-rendu, et la compression ne le paie qu'une fois. Star Wars +2,0,
  DC +0,5, Star Trek +0,6, Dragon Age +0,2 — 13 Ko sur les dix pages. Restreindre
  aux entrées `must` avait été envisagé et n'a pas lieu d'être.

Six choses à savoir :

- **`type` passe avant `media`, et c'est tout le piège.** `media` ne dit pas ce
  qu'est l'œuvre, il dit quelle fiche TMDB la page ouvrira : les trente-quatre
  romans et comics d'Avatar portent `media:"tv"` parce qu'ils empruntent le
  visuel de la série. Lu dans l'autre sens, *Le Cycle de Kyoshi* ressortait en
  `TVSeries`. L'écrit se reconnaît à son `type` ; `media` reprend la main pour
  tout le reste, où il est plus sûr que des vocabulaires qui ne s'alignent pas
  d'une page à l'autre.
- **Le Dossier n'a pas d'`ItemList`, et c'est délibéré.** Ses 536 œuvres
  pesaient 10 Ko brotli et faisaient passer la page de 65 à 168 Ko de HTML brut
  — la plus lourde du site — pour un gain nul : Google ne fait pas de carrousel
  de livres. Il garde son fil d'Ariane. Ne pas la rétablir sans une raison qui
  vaille ce poids. Le reste coûte +1 à +2,7 Ko brotli par page, +14 Ko sur douze.
- **`CG.t.nav` ne porte que quatre univers.** Star Trek, The Walking Dead,
  Dragon Age et Assassin's Creed sont sous « Plus d'univers » et n'y ont pas
  tous de clé : sans repli sur le `title` de leurs données, leur fil d'Ariane
  annoncerait « startrek », « twd », « dragonage » et « assassinscreed ».
- **`dlc` et `video` se rangent avant `media`, comme l'écrit.** Les quinze DLC de
  Dragon Age et sa vidéo YouTube portent `media:"tv"` faute de fiche à eux : lus
  dans l'autre sens, ils ressortaient en `TVSeries`. C'est exactement le piège du
  premier point, sur deux clés de plus.
- **`charge()` doit connaître le nom du global.** Onze fichiers sur douze posent
  `window.X = {…}` ; `data-dragonage.js` déclare `var DATA_DA` au premier niveau.
  Dans un navigateur c'est la même chose — un `var` de premier niveau est une
  propriété de `window` —, mais dans le `new Function` du script il reste local
  et l'objet est introuvable. La page Dragon Age et les deux accueils sortaient
  en « Cannot read properties of undefined ». Le nom vient de `SOURCES`, et un
  pont l'y rapatrie.
- **`decode()` passe sur tous les titres.** L'échappement n'est pas le même
  d'une page à l'autre — DC stocke en texte brut et rend avec `esc()`, d'autres
  stockent échappé parce qu'ils injectent directement. JSON-LD veut le texte.

Le contrôle ne se fait pas dans le fichier : les ancres sont posées par le JS au
chargement, et `document.getElementById()` sur les 742 identifiants est ce qui
dit qu'une ancre est morte. Une lecture statique les déclare toutes fausses.

**6. Le texte des entrées**, depuis le 6 septembre 2026, dans
`_proto/prerendu.mjs`. **Le contenu du site n'existait dans aucune page** :
`starwars.html` faisait 110 Ko et le mot « Andor » n'y paraissait que dans le
JSON-LD — pas un titre, pas une date, pas un résumé, pas une réponse de FAQ.
Tout est écrit par le JS au chargement depuis `/data/`, et les `<h3>` et les
`alt` posés la veille n'existaient donc que pour un navigateur qui exécute le
script. Google finit par exécuter le JS, avec retard et budget ; Bing,
DuckDuckGo et les moteurs de réponse le font mal ou pas du tout, et un extrait
de résultat ne peut pas citer un texte qui n'est pas servi. Or c'est exactement
là qu'un guide gagne : « où placer Andor » vise une entrée, pas la page.

Le module rend donc le texte de chaque entrée dans `<div id="timeline">`.
2 926 entrées sur les vingt pages qui ont une timeline, +2 à +11 Ko brotli
chacune, 98 Ko en tout — l'ordre de grandeur du JSON-LD déjà accepté, pour le
contenu lui-même plutôt que pour sa description.

Cinq choses à savoir :

- **Rien à changer dans les dix pages, et c'est tout le principe.** Elles posent
  toutes `<div id="timeline"></div>` vide et l'écrasent par
  `$('#timeline').innerHTML = html` depuis un script inline de fin de corps,
  donc synchrone. Un second moteur de rendu à tenir à jour aurait été le vrai
  coût de ce chantier ; il n'y en a pas, ce qui est posé est du HTML nu, sans
  une classe, et n'a pas à ressembler à la page.
- **Il faut quand même le cacher, et la première mesure a menti.**
  `domInteractive` à 1 233 ms contre un premier rendu à 3 452 ms concluait que
  le pré-rendu ne se voyait jamais — c'était **à cache froid**. À cache chaud le
  rendu passe avant le script, et le texte nu paraît une fraction de seconde,
  aligné à gauche et sans mise en page. C'est ce que Niko a vu, et aucune mesure
  ne l'aurait montré : il fallait recharger une page déjà visitée.
  `publier.mjs` pose donc dans le `<head>`, avant tout rendu, un script d'une
  ligne qui ajoute la classe `js` à `<html>`, et la règle `.js .pr{visibility:hidden}`
  — le pré-rendu est caché dès que le JS est là, et **reste visible quand il ne
  l'est pas**. Un `display:none` inconditionnel aurait rendu la page vide sans
  JS. Ce n'est pas du cloaking : c'est le même texte, mieux rendu.

  **`visibility`, pas `display`**, depuis le 27 septembre 2026. Replié à zéro,
  le pré-rendu laissait au premier affichage une page sans timeline : le pied de
  page tombait à mi-écran, puis la timeline du JS l'éjectait. Mesuré : 0,29 de
  décalage cumulé pour ce seul mouvement, sur toutes les pages à timeline.

  **Les deux autres sources ont été corrigées le même jour**, et les pages
  passent de 0,14–0,42 à 0,01–0,09 :
  - **L'accroche est posée dans le HTML** (`accroche()` de `prerendu.mjs`),
    avant le recâblage puisqu'elle porte des liens. Vide, `#intro` se
    remplissait vers 900 ms et poussait la timeline.
  - **Les polices ont une famille de repli calée sur leurs métriques**
    (`FONTES_REPLI` et `repli()` dans `publier.mjs`) : Arial rétréci par
    `size-adjust`, métriques verticales forcées. Le nom est ajouté à la
    publication derrière les 898 `font-family:'Big Shoulders Display'` qui
    n'avaient rien derrière.
  - **Et le `max-width:12ch` du nom dans le h1 est devenu `6.08em`.** Un `ch`
    est la largeur du « 0 » *de la police en cours* : en repli il est plus
    étroit, « RESIDENT EVIL » passait sur deux lignes, puis revenait sur une
    à l'arrivée de Big Shoulders — 0,13 à lui seul. 6,08 em, c'est 12 ch en
    Big Shoulders 900 (le « 0 » y fait 0,507 em). Même chose pour le
    `14ch` du h1 du Dossier, devenu `7.1em`. **Pas de `ch` sur un élément
    dont la police se fait attendre.**

  **Le reste a été fermé le même soir**, et les pages mesurent 0,000 à 0,004
  sur ordinateur comme sur téléphone, à froid comme au second passage :
  - **Les places réservées.** Quatre blocs arrivent après le premier rendu —
    l'encart « prochaine sortie », le champ de recherche de l'accueil, le
    bloc agenda d'« À venir », la ligne RSS des Nouveautés. `reservations()`
    de `publier.mjs` pose dans le `<head>` un script qui réserve leur hauteur
    (celle mesurée à la visite précédente, clé `cg-res`, sinon un défaut
    calculé à la publication — pour l'encart, d'après `radar.json`), et
    `CG_RES()` en tête de `e-app.js` la libère dans la même tâche que
    l'insertion. **La largeur se choisit en CSS** : le script est posé avant
    `<meta name="viewport">`, où un téléphone se croit large de 980 px.
    **L'encart se réserve par `main::before`**, jamais par une marge sur
    l'accroche, qui s'échappait de `<main>` par fusion.
  - **Le calendrier d'« À venir » et le journal des Nouveautés** tiennent un
    écran de haut tant qu'ils sont vides (`#cal:empty`, `#log:empty`) : ils
    faisaient 0,62 et 0,63 à eux seuls, le pied de page remontant à
    mi-écran puis s'en faisant chasser.
  - **Le logo a sa place avant d'arriver** : `.brand{flex:0 1 260px}` et
    `aspect-ratio:1143/101` sur l'image. Sans dimensions, il faisait 0 px,
    et la navigation sautait de 260 px à son arrivée.
  - **Les métriques du repli étaient fausses d'un facteur cent** :
    `size-adjust` est un pourcentage, la première formule divisait par 69,6
    au lieu de 0,696. Vérifié au canvas : 98/21 et 94/25, comme les vraies.

  Un bloc de plus arrivé après le premier rendu se réserve de la même façon :
  une entrée dans `reservations()`, un `CG_RES()` à son insertion.
- **Liste noire, jamais liste blanche.** Les neuf univers n'ont pas le même
  schéma : Star Wars et Marvel portent leur texte dans `faq`, DC et Star Trek
  dans `subitems`, Assassin's Creed dans `notes` et `desc`, et **The Walking
  Dead n'a ni `desc` ni `faq` du tout**. Une liste des champs à rendre en aurait
  raté la moitié sans rien dire — c'est la leçon déjà payée par `traduire.mjs`
  avec `faq.comment`. On ratisse donc toute chaîne qui n'est pas explicitement
  technique, et une page ajoutée demain apporte ses propres champs sans qu'on
  touche au script.
- **Le Dossier sort en `<ul>`, pas en `<article>` + `<h3>`.** Il n'a
  délibérément pas de h3 — ses 535 lignes sont une liste de lecture, pas 535
  sections, la raison qui lui vaut déjà de ne pas avoir d'`ItemList`. Le
  pré-rendu suit ce choix au lieu de le contredire dans le HTML servi.
- **`decode()` puis `esc()`, comme dans `jsonld.mjs`**, et `esc()` **retire les
  balises** avant d'échapper. Les textes d'entrées sont du texte nu aujourd'hui,
  mais l'accroche des pages porte du HTML depuis le maillage du 5 septembre :
  le jour où une FAQ en portera, la laisser passer poserait un `<a>` non
  recâblé, et l'échapper afficherait la balise en toutes lettres.
- **Il se pose après le recâblage des liens**, sur du texte qui n'a ni balise ni
  lien : rien à y gagner, et l'exposer à des substitutions faites pour du HTML
  de page serait un risque sans contrepartie.

Le bilan de publication annonce le nombre d'entrées par page et le total. Un
pré-rendu tombé à zéro sur une page qui en avait est le genre de silence que ce
dépôt paie cher : `prerendu()` sort en erreur si une page a des ères et aucune
entrée rendue, et `publier.mjs` signale un `<div id="timeline"></div>`
introuvable.

**7. Le plan du site**, depuis le 6 septembre 2026, dans `_proto/sitemap.mjs`.
`sitemap.xml` **était écrit à la main** — les commits de Dragon Age,
d'Assassin's Creed et de DC Animation le touchent tous les trois. C'était la
même liste de routes que `ROUTES` porte déjà, tenue à part : un oubli qui
attendait son tour. Un dixième univers y entre maintenant tout seul.

**Et ses vingt-huit URL n'avaient aucun `lastmod`.** C'est ce que Google lit
pour décider quoi recrawler : sans lui, une page corrigée hier et une page
inchangée depuis six mois se valent.

Trois choses à savoir :

- **La date vient de git, pas du disque.** `publier.mjs` réécrit les vingt-huit
  pages à chaque passage : leur `mtime` est celui de la dernière publication,
  identique pour toutes. On demande donc à git le dernier commit qui a touché
  les **sources** d'une page — son proto et son fichier de données.
- **Une source modifiée et pas encore commitée vaut aujourd'hui.** Sinon la page
  qu'on vient d'écrire s'annoncerait à la date d'avant, et le plan serait faux
  précisément le jour où il compte.
- **Les `hreflang` restent sur chaque URL** : les deux langues sont deux URL qui
  se désignent l'une l'autre, et c'est ce qui empêche Google de les prendre pour
  un doublon. Le fichier écrit à la main le faisait déjà ; on ne le perd pas en
  le produisant. Le garde-fou vérifie qu'il sort autant d'URL que `ROUTES` a de
  pages.

**IndexNow, posé le 8 décembre 2026** (demandé par Niko) : Google lit le plan du site
et n'accepte plus qu'on le prévienne, mais Bing — dont l'index sert DuckDuckGo et les
moteurs de réponse — prend une liste d'adresses. `.github/workflows/indexnow.yml` tourne
à chaque push sur `main` qui touche du HTML, attend que GitHub Pages ait servi la
nouvelle version (150 s), puis `_proto/indexnow.mjs` envoie les pages changées : la
canonique lue dans le fichier, jamais une page en `noindex` ni une page dont la
canonique désigne une autre (widgets, anciennes URL françaises), et les pages
supprimées pour que Bing les retire. **Jamais depuis `publier.mjs`** : les pages n'y
sont pas encore en ligne. « Run workflow » envoie tout `sitemap.xml`. La clé est
publique par nature : `e2b20f36dbee6819992c5982cf8f6cec.txt` à la racine, à ne pas
supprimer, et son nom est écrit dans le script. Les commits des bots ne déclenchent
pas le workflow (`GITHUB_TOKEN`).

**« En bref », posé le 8 décembre 2026** (demandé par Niko, pour être la source des
réponses IA de Google) : `_proto/bref.mjs` écrit, à la publication, une barre repliée
juste après « Ce qui est écarté », au même dessin (`details.cuts.bref`) — « Star Wars
dans l'ordre, en bref · 9 essentiels » —, qui donne une phrase de réponse et la liste
des `must` du parcours de découverte, blocs consécutifs d'une même œuvre fondus (Star
Trek : 52 → 13). Rien d'écrit à la main. **DC et DC Animation : seulement sur les
pages d'une ligne** (`/arrowverse`, `/dcau`…), jamais sur la page entière (Niko) ; les
niveaux d'une ligne DC sont relus dans `NIVEAUX` de `e-dc.html`, et une ligne qui a moins
de trois essentiels (le DCU) prend aussi ses importants. Un titre qui revient plus loin
porte sa précision (« Arrow Saison 3 Épisode 4 »), sans quoi l'Arrowverse ne disait rien.
**Repliée, c'est la décision de Niko** : un bloc ouvert en haut de page « prend dix
fois trop de place ». Posée à deux endroits, le même HTML : l'accroche pré-rendue
(`accroche()` de `prerendu.mjs`) et `/data/*.js` (`scriptBref()`, qui retouche `notes`
avant que la page l'écrive). Les sources `_proto/data*.js` n'en portent rien. La liste
se met en colonnes par un bloc CSS à la fin de `e-app.js`, qui ne joue qu'à l'ouverture.

**8. La page d'erreur**, même jour, dans `_proto/erreur404.mjs`. **Il n'y en
avait aucune** : toute la navigation passe par des URL sans extension —
`/starwars`, pas `/starwars.html` —, donc une faute de frappe ou un lien d'un
vieux partage tombaient sur la page par défaut de GitHub Pages, fond blanc et
aucun retour.

Deux fichiers, `/404.html` et `/fr/404.html` : **GitHub Pages sert le `404.html`
le plus proche du chemin demandé**, donc une URL cassée sous `/fr/` reçoit la
française et le reste l'anglaise. C'est la seule raison pour laquelle il y en a
deux.

Trois choses à savoir :

- **Elle est en `noindex`, et c'est la seule page du site à l'être.**
  `publier.mjs` retire le `noindex` des protos et sort en erreur s'il en reste —
  c'est son premier garde-fou. Celle-ci n'y passe pas : elle n'est pas dans
  `ROUTES`, elle n'a pas de proto, et un garde-fou à part vérifie au contraire
  qu'elle **garde** son `noindex`.
- **Les neuf noms d'univers sont lus dans les données**, comme le fait
  `jsonld.mjs` pour ses fils d'Ariane. Une liste écrite là serait la troisième
  copie de la même chose, et celle qu'on oublierait au dixième univers. Seules
  les neuf encres de la charte y sont écrites.
- **Elle ne charge ni `app.js`, ni données, ni service worker.** Une page
  d'erreur doit répondre tout de suite et ne rien supposer de ce qui a échoué :
  son style est en ligne, elle pèse 3,7 Ko, et elle n'a qu'un travail — rendre
  des chemins. Treize liens, zéro mort, vérifiés dans les deux langues ; elle
  tient dans un écran de bureau et fait 816 px à 375.

**9. Le flux du journal**, même jour, dans `_proto/flux.mjs`. Le site n'avait
aucun canal de retour : qui découvre une timeline et veut savoir quand elle
bouge n'avait que deux choix, revenir voir ou attendre que Google le lui
rappelle. `nouveautes.html` tient déjà le journal, carte par carte, avec sa date
et son lien — il ne manquait qu'un fichier que les lecteurs de flux sachent
lire. **C'est le seul canal du site qui ne dépende de personne**, et il n'y a
rien à administrer.

`/feed.xml` et `/fr/feed.xml`, 17 entrées, 7 Ko chacun. Le
`<link rel="alternate" type="application/atom+xml">` est posé sur les
vingt-huit pages — c'est ce qu'un navigateur et un lecteur vont chercher.

Cinq choses à savoir :

- **Atom plutôt que RSS**, pour trois raisons qui comptent ici : les dates y
  sont en ISO 8601 quand RSS 2.0 veut du RFC 822, un format à mois anglais
  qu'il faudrait écrire à la main ; `xml:lang` y est natif alors que le site
  publie deux flux ; et chaque entrée exige un `id` stable, ce que le journal
  n'a pas et qu'il vaut mieux se voir imposer que d'oublier. Les lecteurs
  modernes lisent les deux.
- **Le journal n'a pas d'identifiants**, ses cartes se comptent au titre.
  L'`id` est donc fabriqué — `tag:` + la clé du mois + le titre normalisé — et
  il doit rester stable : un lecteur qui le voit changer croit à une nouvelle
  entrée et la remontre. Il ne dépend ni du rang de la carte, ni de son texte,
  ni de son lien.
- **Le journal date au mois, pas au jour.** Toutes les cartes d'un mois
  tomberaient à la même seconde et un lecteur qui trie par date perdrait
  l'ordre éditorial — or la première carte du mois est la plus importante.
  Chaque entrée recule d'une minute sur la précédente à l'intérieur de son
  mois : l'heure n'est pas une donnée du site, elle ne prétend rien, et elle
  préserve l'ordre.
- **« Et avant ça » n'est pas dans le flux.** Ce bloc range les deux timelines
  fondatrices et n'a pas de clé de mois, donc pas de date : une entrée sans
  date honnête remonterait en tête ou en queue au hasard du lecteur. D'où 17
  entrées pour 19 cartes.
- **Les liens passent par le même recâblage que le HTML.** `data-news.js` pose
  `href:"e-marvel.html#mcu-smbnd"` ; deux recâblages qui divergeraient
  donneraient des liens morts dans le flux seulement, où personne ne les verrait.

**Le lien visible vit dans `e-app.js`**, sur la seule page où il veut dire
quelque chose — il se reconnaît à `#tag-t`, l'indicateur de fraîcheur que
personne d'autre ne porte. Il est là plutôt que dans le proto pour la raison des
deux boutons « Suggérer » : un texte dans le HTML devrait être traduit dans
`traduire-pages.mjs`. **L'URL du flux est lue dans le `<link>` du `<head>`**,
jamais réécrite : deux écritures divergeraient, et c'est `publier.mjs` qui la
connaît.

**10. L'index de la recherche**, posé le 6 septembre 2026, dans
`_proto/recherche.mjs`. `/search-fr.json` et `/search-en.json`, à la racine
comme `radar.json` : **1 463 œuvres par langue**, les neuf timelines et le
Dossier. Il est produit depuis les mêmes `data*.js` que le reste — une œuvre
ajoutée demain s'y trouve sans qu'on y touche, et une liste tenue à part ne peut
pas diverger de la timeline puisqu'il n'y en a pas.

125 Ko brut, **23 Ko brotli**, et il n'est demandé qu'au premier focus du champ.
Quatre choses à savoir :

- **Les entrées sont des tableaux, pas des objets** — `[univers, titre, id,
  date, précision]`. Les cinq mêmes clés répétées 1 463 fois pesaient 30 Ko pour
  rien. L'ordre est celui de la timeline, donc celui de lecture, et c'est le
  seul classement que l'index porte.
- **La précision ne vient que là où le titre se répète**, par les `subitems` et
  pour la raison déjà connue du `FAQPage` : « Les Agents du S.H.I.E.L.D. »
  revient treize fois chez Marvel, et treize résultats identiques ne désignent
  rien.
- **Le Dossier n'a pas de titre dans ses données** — `CGD` ne porte que `eras`
  et `intro`. Son nom se compose des libellés de navigation, comme `jsonld.mjs`
  compose son fil d'Ariane : « Dossiers — Star Wars », « Deep Dives — Star
  Wars ». `decode(undefined)` rendait « undefined », et l'en-tête du groupe
  l'annonçait tel quel sans une ligne dans la console. Un garde-fou refuse
  maintenant un univers sans nom ou sans URL.
- **Il n'entre pas dans `PRECACHE` de `sw.js`.** La recherche demande le réseau,
  comme le radar, et `addAll` est tout ou rien.

**11. L'écran d'arrivée**, posé le 6 septembre 2026, idée de Niko. Les neuf
univers **en fondu enchaîné** sur deux secondes, le logo par-dessus, et **neuf
cases qui prennent chacune l'encre de son univers**, l'une après l'autre — c'est
ce que le site a
à dire, et ça se voit avant la première ligne de texte. **Sur les deux accueils
seulement**, **une fois par session** : revenir à l'accueil depuis une timeline
ne le rejoue pas. `?boot` le force, comme `?app=` force la barre
d'installation.

Il tient dans le `<head>` — un `<style>` et huit lignes de script — plus trois
lignes posées juste après `<body>` pour les cases, qui demandent un élément et
donc un `document.body`. Le tout posé par `publier.mjs` pour la seule route
`accueil` : rien dans les protos, rien dans `e-app.js`.

**Un fondu, pas un défilement.** Le premier jet faisait glisser la bande
verticalement : ça glisse là où un fondu pose, et le passage d'un univers au
suivant coupait l'écran d'un trait net. Ce sont maintenant **dix couches
empilées**, chacune calée sur sa vignette et amenée en fondu par-dessus la
précédente, à 0,2 s d'intervalle. Le glissement est écarté ; ne pas le
reproposer.

**Les dix visuels tiennent dans un seul fichier**, `images/boot-univers.webp` :
empilés en bande verticale, 560 × 315 chacun, fondus au noir sur 22 % de leur
hauteur en haut et en bas, floutés au rendu et encodés à 58.
**89 Ko pour les dix**, contre 2,3 Mo pour les originaux, qu'on ne pouvait pas
demander sur le chemin d'arrivée. Le flou n'est pas qu'un effet : il divise le
poids par trois, et l'image passe de toute façon sous un voile à 56 %. C'est le
seul endroit du site où une planche vaut mieux que des fichiers séparés.

`max(100vw,177.8vh)` donne à chaque vignette de quoi couvrir l'écran quelle que
soit sa forme — c'est le `cover` qu'une planche ne sait pas demander seule — et
le décalage d'une couche à l'autre vaut exactement la hauteur d'une vignette,
`max(56.25vw,100vh)`. Une planche au ratio différent oblige à changer les deux.

**Le voile attend deux choses, et c'est la plus tardive qui décide** : les deux
images, et le **document prêt**. La seconde a été ajoutée le 6 septembre 2026,
après que Niko a vu passer, **dans l'application installée seulement**, un fond
noir avec le pied de page et la barre de progression — une page vide, dont les
deux seuls éléments déjà en place remontent en haut de l'écran. Au navigateur
ça ne se voyait pas : le document y est prêt bien avant trois secondes. Le
plafond de 5,2 s reste au-dessus des deux, et il joue : mesuré à 400 kbps avec
un processeur ralenti huit fois, le document n'était toujours pas prêt et le
voile s'est levé quand même. Une page qui ne se construit pas ne doit pas
retenir l'écran d'arrivée pour autant.

**Les trois durées se règlent ensemble** : le pas de 0,25 s (couches et cases),
les dix fois ce pas plus le dernier fondu, et les 2,95 s que le voile tient
une fois les images arrivées — **trois secondes en tout**, réglées par Niko le
6 septembre 2026. Changer l'une seule fait finir l'écran avant ou après
lui-même. Le plafond de 5,2 s est le filet, pas la durée : sur un réseau très
lent il coupe le fondu, et c'est le bon arbitrage.

**Le splash de l'application installée n'est pas celui-ci, et ne peut pas
l'être.** Android, Windows et iOS le dessinent eux-mêmes à partir du manifeste
— l'icône sur `background_color` —, **avant que la moindre ligne de la page
soit lue** : aucun HTML ne peut s'y substituer. Ce qui est fait, et c'est tout
ce qui était faisable : `background_color` et `theme_color` valent `#08080f`,
la couleur exacte du voile, donc le splash système enchaîne sur l'écran
d'arrivée sans rupture de fond ; et celui-ci se joue bien à chaque lancement de
l'app, une app qui démarre ouvrant une session neuve, donc un `sessionStorage`
vide. La seule chose qui pourrait s'ajouter est `apple-touch-startup-image` sur
iOS : une image figée par résolution d'écran, une quinzaine de fichiers pour
remplacer un fond uni par un logo, sur la seule plateforme qui l'accepte.

Sept choses à savoir :

- **Il est dessiné par deux pseudo-éléments de `<html>`**, jamais par un
  `<div>` : dans le `<head>`, `document.body` n'existe pas encore, et c'est
  pourtant le seul endroit qui garantisse qu'il paraisse **avant le premier
  rendu**. Écrit dans `e-app.js`, en fin de corps, on aurait vu l'accueil
  puis un voile lui tomber dessus.
- **Il ne fait qu'attendre le logo, jamais la page.** Première version : il se
  levait au document prêt, et sur un réseau lent **le plus grand affichage
  passait de 0,8 s à 5,8 s** — mesuré en Slow 4G, cache vide. Google
  chronomètre ce que le visiteur voit, et ce qu'il voyait était le voile. Il
  part maintenant 400 ms après l'arrivée du logo, 620 ms au moins depuis le
  début, **1 500 ms au plus quoi qu'il arrive** ; le contenu se construit
  dessous pendant ce temps. Coût mesuré : +300 ms de plus grand affichage sur
  l'accueil, une fois par session, et **zéro décalage** — 0,0675 avec ou sans
  lui, celui du h1 et de la grille d'univers, qui préexiste.
- **Le compte part à l'arrivée des deux images, pas au chargement de la
  page.** Le logo arrive après 300 ms en Slow 4G, la planche après 900 : le
  voile s'ouvrait et se fermait sur un aplat noir vide, l'effet exactement à
  l'envers. `onerror` lève le voile comme `onload`, et le plafond de 3 000 ms
  est le filet si un fichier a disparu.
- **Le défilé ne part qu'avec la planche**, par la classe `boot-img` : posée
  au parse du CSS, l'animation aurait couru sur un fond vide et se serait
  terminée avant que l'image arrive. Sa durée (1,42 s) et le délai des cases
  (neuf fois 0,15 s) sont réglés sur le temps qui reste après le chargement —
  changer l'un demande de revoir les autres.
- **Pas de `<link rel="preload">`, et c'est voulu.** Il est inconditionnel :
  les 85 Ko de la planche seraient descendus à chaque visite de l'accueil, y
  compris les neuf sur dix où le voile ne se joue pas. Les deux `new Image()`
  du script font le même travail au même endroit du `<head>`, et seulement
  quand il se joue. Le CSS ne charge rien non plus : un fond n'est demandé
  que si un élément le porte.
- **Les propriétés de fond s'écrivent une par une**, jamais dans le raccourci
  `background` : un `min()` dans sa partie `taille` invalide la déclaration
  entière, et le voile sortait sans logo — sans une ligne dans la console.
  Même famille de piège que le `.cx-cpt[hidden]` du dialogue.
- **La rangée de cases se centre par `translateX(-50%)`**, pas par une marge
  négative : sa largeur dépend du nombre de cases et d'un `min()`, donc la
  moitié à retrancher n'est pas connue à l'écriture. La première version, une
  jauge dorée, partait 22 px trop à gauche sur un téléphone pour cette raison.
- **Un univers de plus se pose à trois endroits** : `BOOT_ENCRES` dans
  `publier.mjs`, la planche, et `BOOT_PAS` — le décompte des cases se
  déduit de la table. Au dixième, le 11 septembre 2026, le pas est passé de
  0,28 à 0,25 s pour que la dernière couche parte au même instant (2,25 s
  contre 2,24) : la durée réglée par Niko ne bouge pas. Un onzième demandera
  0,225. La planche n'a pas été refaite depuis les originaux, dont la
  recette n'est pas versionnée : la dixième vignette a été ajoutée au bas
  de l'ancienne, au même traitement — recadrage `cover` à 560 × 315, flou
  gaussien de rayon 2 (mesuré contre la vignette de DC Animation), fondu
  linéaire vers `#08080f` sur 22 % en haut et en bas, WebP à 58.

**Une phrase au hasard sous les cases**, posée le 6 septembre 2026 : vingt par
langue, tirées à chaque arrivée. Les trois premières sont de Niko, mot pour mot
— « Restoring the multiverse », « Erasing the chronological anomalies »,
« Reseting the time loop », **sa graphie comprise** ; les dix-sept autres
suivent son ton. Le français n'est pas la traduction ligne à ligne de l'anglais,
c'est la même idée dans sa langue.

Trois choses à savoir :

- **Seules les vingt de la page sont injectées.** `publier.mjs` connaît la
  langue de chaque route : `BOOT_CORPS` est une fonction qui la reçoit, et il
  n'y a aucune raison d'envoyer les quarante. Attention en l'appelant —
  `${BOOT_CORPS}` sans parenthèses injecte le **code source de la fonction**
  dans la page, ce qui se voit au `langue =>` qui traîne dans le HTML et rien
  d'autre : la publication ne dit rien.
- **`animation:none` en plus de l'opacité à la sortie.** Une animation
  `forwards` fige sa dernière image et bat la règle qui suit : sans ça, la
  phrase restait à l'écran pendant que tout le reste s'effaçait. Les cases
  n'ont pas ce défaut, c'est leur parent qui s'efface.
- **`textContent`, jamais une concaténation de HTML.** Les phrases françaises
  portent des apostrophes typographiques et des ligatures (« cœur »).


`prefers-reduced-motion` retire le défilé, le remplissage des cases et les
fondus ; la durée, elle, ne bouge pas — il n'y a plus rien qui remue.

Le script sort en erreur au moindre doute — `noindex` resté, lien de maquette non
recâblé, entrée manquante de `seo.json`. Trois pièges rencontrés valent d'être
retenus : les protos sont en **CRLF**, donc un motif qui cherche `/>` suivi de `\n`
ne trouve rien ; la sortie est normalisée en LF, sans quoi deux versions au contenu
identique diffèrent à l'octet près ; et le nom des fichiers de `/data/` suit celui
des pages — un outil qui découvre les univers en listant la racine y compte.

`data/sources.json` dit d'où vient chaque fichier publié. `sync.py` le lit pour
nommer le fichier à éditer plutôt que celui qui en sort.

**12. Une page par œuvre**, posée le 5 novembre 2026, dans `_proto/oeuvres.mjs` :
`/works/<route>/<chemin>` et `/fr/oeuvres/<route>/<chemin>`, 609 œuvres, 1 218 pages,
5 Mo par langue. Une ancre n'est pas une page : ni Google ni un partage ne voient
`/starwars#sw-andor`, alors que la question du site vise une œuvre. Chaque page dit où
placer l'œuvre, ses arrêts voisins, les essentiels du guide avant elle et les textes des
données, à l'identique. Rien à écrire à l'ajout d'une œuvre : elle a sa page.

- **Une œuvre, c'est le titre anglais et la fiche TMDB**, pas l'entrée : les blocs d'une
  série tiennent une page, deux « Superman » de fiches différentes en font deux.
- **Le chemin vient du titre anglais** : renommer un titre anglais change l'URL.
- **Le Dossier n'en a pas** : 550 pages sans texte nuiraient au reste.
- **`publier.mjs` vide `works/` et `fr/oeuvres/` avant d'écrire** : sans ça une œuvre
  renommée laisserait sa vieille page en ligne. Il relit toutes les pages (valeurs
  vides, liens morts) ; `verifier.mjs` ouvre la première de chaque univers.
- **L'habillage est relu dans la page Star Wars publiée** : menu, tiroir, pied et tout son CSS, plus les règles `.f-*`, dans `/works/fiche.css`. Les fiches portent donc les vrais composants (premier écran, afficheur, billet), et suivent toute retouche du menu.
- **Trois chemins y mènent** : le plan du site, un lien dans le pré-rendu, et
  « Fiche complète » dans la carte ouverte (`e-app.js`, par `/works/<route>.json`).
- **« En bref » et les filtres, posés le 24 novembre 2026** (demandés par Niko : « où
  placer Jessica Jones sans Agents of S.H.I.E.L.D. »). Le script est `_proto/e-fiche.js`,
  publié en `/works/fiche.js` (quatre langues écrites dedans, hors chaînes de traduction).
  « En bref », centré et **sans image** (choix de Niko) : le résumé TMDB (RAWG pour un jeu,
  `desc` des données pour l'écrit), puis la bande-annonce, « Où regarder / Où jouer »
  (`CG_WT.regarder` / `CG_WT.consoles` d'`e-app.js`) et les sources, une ligne chacun ; les
  infos (année, création, saisons, genres, note, distribution…) repliées sous « Plus
  d'infos ». Les filtres sont **ceux de la timeline parente**, au dessin de sa barre
  (`.sieve`, `.filt`) : niveaux, types, branches (`OPTS` : `nc`, `defenders`, `groups`) et
  « Masquer les terminés ». Le rail se redessine depuis `/works/lignes/<route>-<langue>.json`
  (`ligneJson()` d'`oeuvres.mjs`), et l'URL garde la vue (`?o=nc&t=serie&n=bonus`), sauf
  « terminés », qui dépend du visiteur. Des ✕ par arrêt ont été essayés et retirés par Niko :
  ne pas les reproposer.

- **Le bloc regardé, posé le 12 décembre 2026** (demandé par Niko). Une œuvre en plusieurs
  blocs a un sélecteur en tête de fiche (`#f-bloc`), et l'ancre le porte
  (`/works/marvel/agents-of-shield#mcu-aos-s2a`) : résumés, rail et billet s'y tiennent ;
  sans ancre, toutes les places sont montrées. **Le rail donne deux arrêts avant et deux
  après** (`VOISINS`, écrit à l'identique dans `oeuvres.mjs` et `e-fiche.js`).
- **« Résumé des épisodes »** : `series()` rend `eps`, les épisodes TMDB de chaque bloc
  (`[saison, de, à]`, plus la saison du guide et les doubles), posés dans `f-data` ; la page
  lit les résumés chez TMDB à l'ouverture, en anglais à défaut. Cinq au plus, le reste sur
  un bouton ; fermé quand l'anti-spoil est coché. Les cinq blocs sans épisodes chez TMDB
  n'ont pas la section.
- **« Les volumes », posé le même jour** : la couverture des volumes d'un comic sur sa
  fiche, en grand au clic. `_proto/couvertures.json` (à la main) donne l'ISBN de chaque
  volume et les numéros qu'il contient, `py _proto/couvertures.py` télécharge ce qui manque
  dans `images/couvertures/` depuis Penguin Random House (Titan, Dark Horse, Legendary).
  **Regarder chaque couverture neuve** : un ISBN faux rend un autre livre. L'année vient de
  `sorties/numeros.mjs`. Fandom et la Grand Comics Database refusent leurs images aux
  scripts. **Un Free Comic Book Day n'a
  pas d'ISBN** : on cherche le recueil qui le reprend (`r`), sinon son visuel de presse
  (`f` le fichier, `u` l'adresse). `f` seul est une image de
  Niko (*Kiddo*, *Reasons of State*, *Matters of Conscience*). Les 124 comics ont leur
  couverture ; un comic sans ligne n'a pas la section.
- **L'image d'une carte de timeline mène à la fiche** (`e-app.js`, bloc de l'itinéraire,
  `versFiche()`), sur son bloc ; le reste de la carte déplie. Le clic est capté, l'image
  étant dans un `<button>`. `adresse()` existe déjà dans ce bloc, pour l'itinéraire : un
  second `adresse` l'avait remplacé sans un mot.

**Le référencement des fiches, revu le 15 novembre 2026** (audit SEO complet, 2 603 pages
relues hors navigateur, CWV mesurés au navigateur : CLS 0 à 0,014, LCP local 0,3 à 2,1 s) :

- **Deux œuvres homonymes d'un univers** (le jeu et le film *Assassin's Creed*, les deux
  *The Flash* et *Supergirl* de DC, deux *Origins* et deux *Unity* chez AC) avaient le même
  `<title>` dans les quatre langues — vingt doublons. `oeuvresDe()` les marque `homonyme`,
  et le titre, `og:title` et la description prennent leur type en casse de phrase :
  « Où placer The Flash (Film) dans DC ? ». **Jamais le h1.**
- **Une œuvre à plusieurs places** n'annonce plus de voisins dans sa description : « 19
  places, après Arrow, avant Arrow » ne disait rien.
- **L'entité JSON-LD** porte `datePublished` (le début de `rel` le plus ancien dans
  `erasRelease`, par `ref` ou `covers`), `sameAs` vers la fiche TMDB (films et séries
  seulement, identifiant numérique) et `isPartOf` vers la timeline
  (`CreativeWorkSeries`). Rien d'écrit : tout vient des données. `og:image:alt` en plus.
- **Le plan du site** porte `x-default` sur chaque URL (comme le HTML) et l'affiche de
  chaque fiche (`image:image`, images locales seulement — une image TMDB n'est pas à nous).
  2 504 images.
- **`robots.txt` écarte `/promo/`** : les `_apercu.html` des carrousels y sont servis sans
  titre ni description, et rien ne les lie.
- Les deux pages de confidentialité ont leur `og:image` (la bannière de l'accueil).
- **Le titre français de Marvel suit la Search Console** : « ordre chronologique marvel »
  pèse 3 195 impressions, « chronologie marvel » 1 306. Il devient « Marvel dans l'ordre
  chronologique (MCU) », qui couvre aussi « marvel dans l'ordre » et « mcu ordre
  chronologique ». C'est la page qui rapporte le plus de clics au site.
- **`BingSiteAuth.xml` à la racine** est la vérification Bing Webmaster Tools de Niko :
  ne pas le supprimer, sans quoi Bing perd la propriété.

**La Search Console du 28 novembre 2026** (export trois mois de Niko, non versionné) :
les fiches d'œuvres font 64 555 impressions pour 218 clics (0,3 %) à la 7e place, et les
requêtes anglaises sont « when does X take place » (7 966 impressions, 13 clics). Le titre
anglais d'une fiche devient **« When does X take place in Marvel? »** (h1 compris, `tag` et
`fin`), et la description y répond d'entrée : « X takes place in 2026, after …, before … .
Spoiler-free Marvel timeline: stop 110 of 124. » — la date n'y entre que si elle porte un
chiffre et n'est pas une durée (Zelda). Quatre titres de timeline anglais prennent
« Timeline », le mot tapé : The Walking Dead, Avatar, DCAMU, DCAU. Les fiches françaises
gardent « Où placer » : aucune requête « quand se passe » ; leurs impressions viennent de
requêtes de navigation (« korra livre 3 »).

Ce qui a été relu et **tient déjà**, à ne pas refaire : un h1 par page, canonique = URL
partout, `hreflang` réciproques et `x-default` sur toutes les pages publiques, aucune
description en double, toutes les `og:image` présentes sur le disque, 63 liens vers les
fiches dans le pré-rendu de chaque timeline, `seo.json` au plafond de 60 / 160 signes dans
les quatre langues. Les `/a-venir` et `/nouveautes` à la racine sont d'anciennes URL
françaises en `noindex` + `refresh` : c'est voulu.

**L'itinéraire**, même jour, à la fin de `e-app.js` : « Calculer mon itinéraire » dans
`.ln-go`, ou `?vers=<id>` (et `de`) depuis une page d'œuvre, ouvre une fenêtre : départ,
arrivée et **les filtres de la page** (copies de ses boutons, qui cliquent les vrais).
**Depuis le 7 décembre 2026, l'itinéraire est une page** (Niko : « la petite fenêtre tu la
fermes et t'as perdu ton truc ») : « Voir mon itinéraire » ouvre
`?de=<id>&a=<id>&f=<boutons éteints>` (+ `#rewatch`/`#replay`/`#release`). `trajet()` de
`e-perso.js` ne garde, avant le rendu, que le départ (vu, en pointillés) et tout jusqu'à
l'arrivée, sur la branche de l'arrivée (et sans les autres réalités de Marvel) : plan,
billet, compteurs et rail suivent seuls, rien ne quitte le stockage. Un bandeau en tête du
premier écran dit le trajet, ses arrêts et son temps, avec Partager, Modifier et Toute la
timeline. Les filtres de l'URL ne s'écrivent pas dans ceux que le visiteur a retenus. Ce
qui est coché n'est plus retiré d'office (« Masquer les terminés » est l'un des filtres).
**Le Dossier n'en a pas**, faute de niveaux (Star Trek l'a depuis le 13 novembre 2026). Le niveau dit ce que le guide
juge essentiel, pas ce dont l'intrigue dépend : jamais « requis » dans les libellés.

### Vérifier avant de pousser

`py _proto/serveur.py 8951` sert le site comme GitHub Pages. `python -m http.server`
ne suffit pas : il ne connaît pas les URL sans extension, et toute la navigation de
la refonte passe par `/starwars`, pas `/starwars.html`. Une vérification locale qui
tombe en 404 sur chaque lien ne prouve rien.

**`node _proto/verifier.mjs` ouvre les trente-quatre pages dans Chromium**, à
1366 et à 375 px, et sort en erreur sur ce qui casse sans le dire. Posé le
1er octobre 2026. `publier.mjs` l'appelle à la fin — hors `--check`, hors
GitHub Actions (`CI`, pas de navigateur), et `--sans-navigateur` le saute. **Un
échec veut dire : ne pas commiter**, les pages étant déjà écrites. Il sert le
site lui-même, au mappage de `serveur.py`, sur un port libre ; 30 s pour tout,
`node _proto/verifier.mjs starwars dc` pour quelques pages (sous Git Bash, pas
de `/` en tête : il le prend pour un chemin Windows).

Ce qu'il relève : erreur JS (console ou non rattrapée), ressource du site en
4xx, image locale morte (lazy forcées), « undefined » / « NaN » / « [object
Object] » dans le texte, `<details>` fermés compris, nombre de h1, pré-rendu
`.pr` resté, ancre de l'`ItemList` absente du DOM, service worker non installé
(le piège de `PRECACHE`), contenu coupé par le bord de l'écran, lien interne
mort. Ce qui vient de l'extérieur (TMDB) n'est qu'un avertissement, `--tout`
les montre. GoatCounter est coupé, pour ne pas compter nos passages.

Deux choses à savoir :

- **Le débordement ne se mesure pas par `scrollWidth`.** `html` porte
  `overflow-x:clip` : un bloc trop large ne fait plus défiler la page, il est
  rogné, et `scrollWidth` reste égal à la fenêtre. On cherche donc le contenu
  réel — texte, image, bouton, champ — **à cheval** sur un bord, hors d'un
  conteneur qui rogne ou défile et hors `position:fixed`. Ce qui est
  entièrement dehors est voulu : les `.skip` sont à −10 000 px.
- **Chaque détecteur a été vu échouer** avant d'être cru : texte
  « undefined », image et script absents, erreur JS, lien fantôme, bloc de
  2 000 px, identifiant renommé dans `data/starwars-en.js`. Un contrôle ajouté
  se prouve de la même façon, sur une copie qu'on restaure ensuite.

### Les badges VO devenus faux : `verifier-vf.mjs`

Posé le 21 octobre 2026, demandé par Niko. Le badge VO dit qu'une œuvre
n'existe pas en français ; c'est vrai le jour où on le pose, et ça cesse de
l'être le jour où un éditeur français la sort — sans que rien dans le dépôt
ne le sache. **`node _proto/verifier-vf.mjs` relit toutes les œuvres écrites
qui portent le badge**, sur les timelines et le Dossier, et demande à la BnF
si elle en connaît une édition française. **Il signale, il ne corrige
rien** : le rapport (`_proto/rapport-vf.md`, non versionné) donne la notice
trouvée — titre français, éditeur, date, lien vers le catalogue —, un niveau
de confiance et le fichier où retirer le badge, et c'est Niko qui tranche.

```
node _proto/verifier-vf.mjs                  tout le site
node _proto/verifier-vf.mjs witcher dossier  quelques univers (clé ou route)
node _proto/verifier-vf.mjs --temoin         la preuve qu'il voit juste
node _proto/verifier-vf.mjs --rafraichir     sans le cache
```

- **Ce qui entre** : `lang:'vo'` dans les timelines, `vo:true` dans le
  Dossier, lus dans les sources de `_proto/` comme `jsonld.mjs` les charge.
  **Ce qui se regarde n'y entre pas** — la règle y est « jamais doublé vaut
  VO, même sous-titré », et la BnF n'en dit rien. La liste est noire
  (`ECRAN`) : un type d'écrit imprévu entre au contrôle plutôt que d'en
  sortir sans un mot. Le titre cherché est celui de l'anglais, apparié par
  `id` — c'est le titre original.
- **Deux sources.** La **BnF** (`catalogue.bnf.fr/api/SRU`, notices UNIMARC)
  répond à un script là où Google Books coupe au quota. **Open Library**
  donne l'auteur et l'année de l'original, que nos données ne portent pas :
  un titre français ressemble rarement à l'original, et c'est par l'auteur
  qu'on retrouve ses traductions. Une traduction datée d'avant l'original
  est écartée — c'est l'auteur qui a écrit autre chose avant.
- **Le faux positif à écarter est l'import.** Une édition anglaise
  cataloguée en France porte `eng` en zone 101 ; seule une notice `fre`
  est retenue. Une recherche par ISBN — Avatar et Jurassic World en portent
  — ne ramène justement que ces imports, et ils ne comptent pas.
- **Ce que le guide connaît déjà ne remonte pas.** Une notice dont le titre
  ou la série, franchise ôtée (`cle()`), est celui d'une entrée sans badge
  du même univers est une autre œuvre de la série : « Le trône volé » ne
  doit pas se proposer pour *The Calling*, ni *Blade Runner 2019* pour le
  FCBD qui le précède.
- **Trois niveaux, trois notices au plus par œuvre.** *Haute* : le titre
  original est dans la notice (zones 454, 500, « Trad. de… »), à une
  lettre près — la BnF a catalogué *Brotherhood* sous « brotherwood » —,
  le titre est le même, ou l'œuvre est au sommaire d'un recueil.
  *Moyenne* : le résumé de l'éditeur **l'annonce en complément** (« Et en
  plus : plongez dans le passé de Kelnacca »), ses mots sont dans le titre
  avec la franchise, ou c'est un titre d'un seul mot — « Legacy » est aussi
  le titre d'un comic Legends. *Basse* : une traduction du même auteur
  dans la franchise, titre à confirmer. Un résumé qui cite seulement le
  nom ne compte pas : celui de l'adaptation de *Rogue One* cite Jyn Erso.
- **Le premier auteur seulement, nom entier.** Le second est souvent le
  dessinateur de la couverture — Phil Noto ramenait tous les *Poe Dameron*
  —, et un nom seul confond : « Wein » rendait Len Wein pour Elizabeth.
- **Un titre qui n'est que la franchise** — le comic *The Witcher* — ne se
  reconnaît pas au titre, toutes les notices le portant : il ne reste que
  l'auteur.
- **Le cache** (`_proto/.cache-vf.json`, non versionné) garde chaque
  réponse trente jours, déjà réduite : changer `notices()` ou la lecture
  d'Open Library demande de monter son numéro dans `FORME`. Une requête par
  seconde à la BnF, une toutes les 350 ms chez Open Library ; un premier
  passage complet prend cinq à six minutes, le suivant quarante secondes.
  Hors ligne, le passage va au bout, les œuvres sortent « non vérifiées »
  et le script rend 3.
- **`--temoin` rejoue deux cas connus** — *Blade Runner 2019* et *2029*,
  chez Delcourt, sans badge depuis le 12 octobre 2026 — et sort en erreur
  si l'un n'est pas trouvé en confiance haute.

**Le déclencheur est dans `publier.mjs`**, en dernier : quand une route
apparaît dans `ROUTES` que `_proto/verifier-vf.json` (versionné) ne connaît
pas, il lance le contrôle sur tout le site — le jour où un univers entre est
le bon moment de relire tous les autres. Jamais en `--check` ni dans GitHub
Actions, et `--sans-vf` le saute. **Il ne bloque jamais** : une panne de
réseau le fait sortir en 3, la publication continue, et les routes ne sont
pas retenues, pour qu'il retente à la publication suivante.

**Premier passage, le 21 octobre 2026** : 94 écrits badgés sur sept
univers et le Dossier, trois signalements, tous au Dossier — *The Acolyte:
Kelnacca*, au bout du tome 2 de *La Haute République* chez Panini (2025) ;
*Brotherhood*, devenu *Comme des frères* chez Pocket (2023) ; et *Legacy*,
faux positif, le comic Legends de Delcourt. Rien ailleurs. Les deux badges
ont été retirés le jour même.

### Star Trek, la chaîne inversée

Le cinquième univers est parti de l'anglais — Niko a écrit ce guide-là dans cette
langue. `en-startrek.html` et `data-startrek-en.js` sont donc la **source**, et le
français en descend, par `node _proto/traduire-startrek.mjs`. C'est le seul endroit
du dépôt où l'on traduit dans ce sens.

**Ne jamais inscrire Star Trek, The Walking Dead, Dragon Age, Assassin's Creed,
DC Animation, Jurassic World, The Witcher, Resident Evil ni Blade Runner dans `PAGES` de
`traduire-pages.mjs`.** Ce script produit l'anglais depuis le français : il
écraserait la source avec une retraduction de sa propre sortie, sans erreur et
sans message.

En revanche il est inscrit partout ailleurs, et sans exception : `ROUTES` et
`ASSETS` de `publier.mjs`, `seo.json`, `PAGES` de `sync.py` (avec
`langue_source="en"`), `PRECACHE` de `sw.js` et `sitemap.xml`. La publication ne
voit que deux protos et deux sorties — le sens de la traduction ne la regarde
pas.

Ce qui rend le script tenable, c'est qu'il ne traduit presque rien. Le gabarit du
site — navigation, pied de page, filtres, progression, boutons — existe déjà en
français dans les neuf autres protos, relu et en ligne : il est **retrouvé**, par
deux appariements, exactement comme `traduire-pages.mjs` retrouve l'anglais.

- les paires `e-*.html` / `en-*.html`, parallèles ligne à ligne — textes,
  attributs **et chaînes littérales du JS**, d'où viennent « Fermer le menu » ou
  « Bande-annonce » ;
- les paires `data-*.js` / `data-*-en.js`, appariées par chemin de clé, qui
  rendent les 112 libellés de `CG.t`.

1 686 textes retrouvés, 254 sous-items sortis d'un gabarit (« Season 6 Episodes
1-4 » → « Saison 6 Épisodes 1-4 »), et **120 phrases écrites** : les titres repris
de l'exploitation française, les huit ères, les trente réponses de FAQ, les neuf
bandeaux, les badges. Elles vivent dans `_proto/traductions-startrek.mjs`.

Six points qui ont coûté quelque chose :

- **Le `\n` des réponses de FAQ.** La clé du lexique est resserrée sur une ligne,
  donc le saut de paragraphe ne peut venir que de la traduction. Sans lui, la
  réponse sort en un seul pavé. Le script compte les sauts des deux côtés.
- **Le nombre de lignes.** Une phrase tient sur trois lignes en anglais et sur une
  en français ; `reflow()` la répartit sur le même nombre de lignes, sans quoi
  `py sync.py check` verrait les deux versions désalignées.
- **Le scanner de chaînes doit connaître les expressions régulières.** `esc()`
  teste `/["&<>]/g` : un scanner qui prend ce `"` pour une ouverture de chaîne
  repart en plein code et rend des fragments qui n'en sont pas.
- **L'accroche de la page est un bloc de HTML de quatre mille signes.** Elle se
  traduit nœud de texte par nœud de texte — ses intitulés sont ceux des quatre
  autres univers, déjà écrits.
- **L'espace du bord appartient au gabarit, pas au libellé.** La clé du lexique
  est resserrée par `net()`, donc la traduction revient rognée : `' watched'` et
  `' in total'` ressortaient collés au nombre qui les précède, et les huit bandes
  d'ère annonçaient « ÈRE2 / 8 », « 0 / 8VUES », « 68 H 31AU TOTAL ». La branche
  JS retrouve maintenant les bords de la chaîne d'origine, comme le faisait déjà
  la branche HTML avec `tete` et `queue`. Rien dans la console, rien au rapport :
  seule la page le disait.
- **La ponctuation française du deux-points.** Les titres restés anglais —
  Discovery, Picard, Voyager, Deep Space Nine… — étaient déclarés identiques, et
  la page écrivait donc « Star Trek : La Nouvelle Génération » deux lignes
  au-dessus de « Star Trek: Voyager ». Le nom ne se traduit pas, la ponctuation
  si : les quatre autres univers n'ont pas un seul deux-points collé. Ces titres
  sont passés aux traductions, avec l'espace. `Star trek: Lower Decks` est une
  coquille de la source anglaise, corrigée côté français seulement.

`en-startrek.html` est en **LF**, contrairement aux autres protos qui sont en CRLF.

### Ce que le Dossier contient, comparé à Wookieepedia

Le Dossier n'était relu contre rien : son premier jet vient de la prod d'avant la
refonte, et les œuvres n'y entrent qu'à mesure qu'on les remarque. **Le 5 novembre
2026, la comparaison avec la « Timeline of canon media » a trouvé deux trous** —
*Jedi Knights* et *Vague de Terreur 1-4*, sortis en 2025 —, et Niko a fait entrer
deux mangas : *La Haute République : Un Équilibre Fragile* (quatre tomes, Prologue,
Prémonition) et *Path of the Lightsaber 1*. Un manga reste `k:"comic"`, avec
`note:"Manga"`. **Les adaptations d'œuvres déjà au guide n'y entrent pas** (*The Book
of Boba Fett*, les mangas de *The Mandalorian* et de *Fallen Order*), ni *Beyond
Victory*, qui accompagne un jeu en réalité virtuelle, ni les one-shots sans histoire
— *Life Day*, *Tales from the Rancor Pit*, *Tales from the Death Star*, l'annuel
*Jaxxon*, *Journey to Danger!* : tranché par Niko le même jour, ne pas les reproposer.

**L'ordre écrit par Wookieepedia n'est pas celui du Dossier.** Niko a placé *Vague de
Terreur* en 23 BBY, juste avant l'Épisode II, là où le wiki dit « By 21 BBY », et
coupé *Jedi Knights* autour du Free Comic Book Day 2025 : le wiki donne le rang d'une
œuvre, il ne tranche pas.

**Rattraper un oubli n'est pas une nouveauté** : aucune carte au journal pour ces
ajouts-là. Niko le redit le 5 novembre 2026, « les corrections c'est pas des
nouveautés ». Nouveautés ne porte que ce qui entre au guide parce que c'est neuf.
**Et le mois « À jour · … » ne bouge pas non plus**, ni sur la page ni sur la carte
de l'accueil : tranché par Niko le même jour.

Le titre français se cherche à la BnF, par le titre de la série en anglais : le
catalogue range *Jedi Knights* sous « Les gardiens de la République » et « Une voie
plus noble », *Tides of Terror* sous « Vague de terreur », *Precedent* sous
« Prologue ». Comparer au seul titre rend de faux manques : le Dossier écrivait « Saw
Guerrera », et une série rangée sous son nom français ne se retrouve pas toujours.

### Avatar, la seule exception

**La source d'Avatar est `_proto/data-avatar.js` lui-même, et il s'édite à la
main.** C'est le seul fichier de données du dépôt dans ce cas — les cinq autres
timelines descendent d'un proto français, les cinq chaînes inversées d'un proto
anglais.

`construire-avatar.mjs` et `spec-avatar.json` le bâtissaient, et ils ont été
**supprimés le 9 septembre 2026** : la refonte avait emporté les deux sources du
script — `avatar.html` à la racine, devenue la page produite, et `badges.js`,
supprimé avec les composants partagés. Il levait une `SyntaxError` en essayant de
lire du HTML comme un littéral JS, y compris en `--check` : c'était un contrôle
qui ment. La spec, elle, avait pris deux ajouts de retard — *Masters of the
Elements* (25 août 2026) et *Jet : Rebels and Rhinos* (9 septembre 2026) n'y
figurent pas. **Ne pas les rétablir depuis l'historique git**, comme
`dossier.py` : ils ne rendraient pas le fichier qui est en ligne.

`timeline-avatar-source.txt` reste — c'est le document de Niko, la prose dont
l'accroche de la page est tirée, pas un intermédiaire de production.

Avatar est le seul univers qu'il faut vraiment traduire. `avatar.html` à la racine
est encore la page française non traduite et `fr/avatar.html` n'existe pas : il n'y
a ni page à apparier ni entrée homologue à lire. Ses textes sont donc **écrits**,
et ils vivent dans `_proto/traductions-avatar.mjs`, à part des douze phrases de
`traduire.mjs` pour ne pas noyer celles-ci.

Le fichier a deux listes, et la distinction compte. `AVATAR_IDENTIQUES` entre au
lexique : ce sont les titres jamais traduits en français (les six *Chronicles of the
Avatar*, *Patterns in Time*, *An Avatar's Chronicle*), les repères de calendrier
« 483 BG », et les valeurs de données croisées en chemin. Rien n'y est écrit, donc
rien n'en repart à la relecture. `AVATAR_TRADUCTIONS` entre dans `TRAD`, où le
traducteur ne va qu'en dernier recours **et en consignant chaque emploi** : c'est ce
qui fait apparaître les 103 phrases dans `A-RELIRE-EN.md`. Les poser au lexique les
rendrait muettes.

Ce que la traduction fait tomber, et pourquoi. Les recueils « Les Héroïnes de la
Team Avatar » et « Feu et Trésor Familial » sont des éditions françaises : en
anglais, *Katara and the Pirate's Silver*, *Suki, Alone* et les autres ont paru
chacune de leur côté, et le titre reste donc seul, sans préfixe qui n'existe pas.
La phrase « VF dans le recueil… » tombe pour la même raison que le badge VO. Les
recueils qui existent des deux côtés restent : « Aussi disponible dans le recueil
Team Avatar Tales » devient « Also available in the Team Avatar Tales collection ».

Deux points de vigilance propres à cet univers. Le champ `ol` porte la requête
OpenLibrary d'un roman — `q` cherché, `inc` exigé, `exc` écarté ; il est dans
`TECHNIQUES`, exactement pour la raison qui vaut aux arguments du DOM. Et faute de
prod à qui se comparer, le garde-fou du champ resté français regarde le français
lui-même : une chaîne rendue à l'identique alors qu'elle porte un accent ou un mot
de liaison français n'a pas été traduite, elle est passée au travers.

### Le proto fait foi, pas la prod

**C'est la règle la plus importante, et celle qui a été apprise le plus cher.**

Le raisonnement de départ — « le proto vient de la prod, donc l'anglais existe
déjà » — était vrai le jour de l'extraction, et faux ensuite. Les protos français
continuent d'être corrigés : un titre raccourci, une FAQ réécrite, un `~` retiré
d'une date. La prod anglaise, elle, garde l'ancienne version. La reprendre
réintroduit en anglais ce que la correction avait retiré, et **sans rien signaler**.

Le script lit donc les trois versions : le proto français, la prod française et la
prod anglaise. La prod française sert de témoin de fraîcheur — quand le proto ne dit
plus ce qu'elle dit, la valeur anglaise ne traduit plus rien et n'est pas reprise.

Deux suites possibles, dans cet ordre :

- **La coupe se rejoue.** Le proto a raccourci « The Clone Wars — 22 BBY » en « The
  Clone Wars », la date étant affichée à part. Quand le proto est exactement le début
  du titre de la prod, on coupe l'anglais au même séparateur. Rien n'est traduit, on
  applique une opération que le français a déjà faite. Quinze titres Star Wars.
- **Sinon, la phrase part en relecture.** Les FAQ de Doctor Strange et de
  Thunderbolts* avaient été réécrites : la version anglaise en ligne racontait autre
  chose. Elles sont traduites et signalées avec la mention « corrigé depuis la prod ».

### Apparier par identifiant, et par rang seulement à défaut

Les 63 repères écran du Dossier n'ont pas d'`id`. Indexés par identifiant, ils
tombaient tous sur la clé `undefined` et le dernier écrasait les 62 autres : les
63 repères annonçaient « Episode IX: The Rise of Skywalker ».

Le rang, qui a corrigé ça, avait son propre défaut : il suppose que les trois
versions listent exactement les mêmes items. **Une entrée ajoutée au proto
décalait alors tout ce qui la suit dans son ère**, et chaque item recevait le texte
anglais de son voisin de gauche — 533 entrées justes la veille, fausses le
lendemain, sans une ligne dans la console. Corrigé le 13 août 2026, en ajoutant
*The Fall of Kylo Ren 1-5*.

Les 533 identifiants sont uniques dans les trois versions : ils **apparient
exactement**, et une entrée neuve n'a pas d'homologue, ce qui est la bonne réponse
— elle part en relecture, et le script la nomme. Les repères écran, eux,
s'apparient par leur rang **parmi les écrans**, que l'ajout d'une entrée ne déplace
pas.

Un garde-fou en découle : si le français a 63 titres distincts et l'anglais un seul,
ce n'est pas une traduction, c'est un appariement qui a raté. Le script compare la
variété des valeurs des deux côtés — aucun contrôle de clés ne voit ça.

### Renommer un libellé : le lexique rend l'ancien nom

**C'est le piège du renommage, et il ne se voit qu'à l'écran.** Les deux scripts
retrouvent l'anglais par appariement — `traduire-pages.mjs` ligne à ligne avec la
prod, `traduire.mjs` clé par clé. Renommer un libellé dans le proto français leur
apprend donc « nouveau nom français » → **ancien nom anglais**, et la page anglaise
garde l'ancien nom. Aucun compteur ne bouge : la clé *est* traduite, elle l'est
juste vers ce qu'on venait de retirer.

Au renommage d'« Avatar » en « Avatar Legends », le 18 août 2026, la mention légale
a suivi — sa ligne avait changé, l'appariement a décroché — mais le menu, le tiroir,
le pied de page, la tuile d'accueil et `NAMES` sont restés en « Avatar » côté
anglais. Le rapport annonçait « complet, 0 sans traduction ».

Deux garde-fous, un par script, et il faut nourrir les deux :

- `traduire-pages.mjs` — la clé est retirée du lexique (`table.delete`) juste avant
  `indexeCasse()`, puis déclarée dans `identiques`.
- `traduire.mjs` — `RENOMMES` porte `ancien → nouveau`. Le nouveau nom ne s'apprend
  plus (`Lexique.ajoute`) et ne se cherche plus (`valeur`, avant le témoin de
  fraîcheur, sinon il ressort « sans traduction » à chaque passage).

**`CG.t` n'est pas traduit clé par clé.** Quand la prod anglaise porte la clé, sa
valeur est reprise telle quelle — c'est le principe même du « retrouver plutôt que
traduire ». Corriger la phrase française ne change donc rien à l'anglaise, et le
rapport reste propre : la clé *est* renseignée. C'est ce qui est arrivé à `legal3`,
la mention légale des données, qui énumérait quatre univers ; le 18 août 2026 elle
passe à six, et quatre univers sur cinq gardaient l'ancienne. `rejoueRenommages()`
applique donc `PERIMES` — la phrase anglaise périmée en clé — aux trois sorties
`CG`. Avatar n'y entre pas : sans prod anglaise il n'a rien à reprendre, sa phrase
est écrite dans `traductions-avatar.mjs`.

`legal3` n'est affiché nulle part, le pied de page portant son propre texte. Ce
n'est pas une raison de le laisser faux : une donnée périmée qui traîne finit par
ressortir, et c'est le seul endroit du dépôt qui comptait encore quatre univers.

**`PERIMES` s'applique aussi à `refEn` dans `valeur()` depuis le 5 septembre
2026**, et plus seulement aux trois sorties `CG`. Le champ `subtitle` du
descripteur d'univers a le même défaut sans passer par `rejoueRenommages()` : il
se reprend de la prod anglaise en bloc, et corriger le français seul laissait Star
Wars en « Canon Timeline » et Marvel en « Optimized Multiverse Timeline » quand la
pastille du h1 a changé de libellé. **Le témoin de fraîcheur ne le rattrape pas** —
il ne joue que si la prod française porte la clé (`typeof refFr === 'string'`), et
le descripteur d'univers n'y est pas apparié : `refFr` vaut `undefined`, donc rien
ne paraît périmé et la valeur anglaise passe telle quelle. Une entrée de
`TRADUCTIONS` ne suffit pas non plus, `refEn` étant lu avant elle. DC et Avatar
s'écrivent, eux, la prod n'ayant pas leur clé.

Les deux scripts inverses ont leur propre liste : `ST_IDENTIQUES` pour Star Trek,
et pour The Walking Dead la valeur doit être corrigée dans sa source anglaise
(`data-twd-en.js`), sans quoi le français hérite de l'ancien nom.

**Le contrôle est le même des deux côtés** : compter le nouveau nom dans la page
française et dans l'anglaise, et exiger le même chiffre. Un écart, c'est
l'appariement qui a rendu l'ancien.

### Un décompte qui bouge ne doit pas faire tomber sa phrase

« 533 entrées · 63 repères à l'écran » est au lexique parce que la prod l'écrivait
ainsi des deux côtés. Ajoutez une entrée, le proto écrit 534, et la clé ne
correspond plus à rien : la phrase ressort **en français sur la page anglaise**.
Rien dans la console, rien qui alerte à l'écran — seul le compteur « sans
traduction » du rapport bouge, et il faut le lire.

`traduire-pages.mjs` indexe donc aussi les phrases **avec leurs nombres remplacés
par un jeton**, le lexique comme les traductions écrites. Deux garde-fous : le
gabarit doit désigner un seul gabarit anglais — sinon on ne sait pas lequel, et on
renonce —, et les deux côtés doivent porter autant de nombres. Ce sont bien des
gabarits qui sont comparés, pas les phrases : « 121 / 121 affichées » et « 69 / 69
affichées » sont deux traductions écrites pour un seul et même moule.

Rien de neuf n'est traduit là : on réapplique une traduction déjà relue à une
phrase dont seul un chiffre a bougé. Ce qui change vraiment de mots — « à jour ·
juillet 2026 » devenu « août 2026 » — reste à écrire à la main.

**Les décomptes de l'accueil, des Dossiers et du Dossier se recalculent à la
publication**, depuis le 1er octobre 2026, par `_proto/decomptes.mjs` : les
douze `data-total` et leur ligne « 0 / 62 · 6 stations », `total` de la
table `U`, la table `E` (noms d'ères et comptes), « 79 stations, 1 029
arrêts », le HUD et « 12 univers · 536 au dossier » ; côté Dossiers,
`data-total`, la carte, la bande, le HUD, `TOTAL` et les comptes de `E` ;
côté Dossier, `s-tot`, `fcount`, `k-tot`, `k-left` et, depuis le 5 novembre 2026,
les quatre cases de sa bande (romans, jeunesse, comics, audio). `publier.mjs` les pose
dans les deux langues, et `node _proto/decomptes.mjs` dit ce qui a dérivé
dans les protos (`--ecrire` corrige les protos français, puis
`traduire-pages.mjs`).

Un arrêt est **toute entrée qui n'est ni `separator` ni `note`** — c'est ce
qui redonnait exactement les douze cartes —, et une œuvre du Dossier un item
`kind:'it'`. Trois choses restent à la main, et c'est voulu : **les dates de
départ de `E`**, choisies (2063 pour un 21e siècle qui ne porte qu'une note),
gardées par ère, une ère neuve recevant la date de sa première entrée ;
**le mois « À jour · … »**, éditorial ; et **les nombres en toutes lettres** —
« Douze lignes », « Douze chronologies » —, qui ne bougent qu'à l'ajout d'un
univers et sont dans sa checklist. Un motif qui ne trouve plus sa cible
fait sortir la publication en erreur. Le reste est calculé au chargement. Le rail des ères du Dossier divisait par 533 en dur : il divise
maintenant par `ALL.length`, sinon la progression n'atteint jamais 100 %.

### Les quatre garde-fous, et pourquoi ils existent

Chacun est né d'un bug qui n'avait **rien cassé** — le fichier se chargeait, la
console restait vide, et la page était fausse. C'est le mode de défaillance propre
à ce travail : ne pas se fier à « ça marche ».

**Les clés, une par une.** `traduire.mjs` compare la sortie anglaise au proto
français clé par clé. La sérialisation du Dossier n'écrivait que `eras` et jetait
`intro` : la page affichait « undefined » en gros à la place de son accroche. Celle
des timelines ne gardait que `title` et `entries`, perdant les `zone`, `branch` et
`hint` dont DC tire ses deux colonnes — la page s'affichait, à plat.

**Le champ resté français.** Un champ dont *toutes* les valeurs sont identiques
d'une langue à l'autre n'a pas été traduit. `faq.comment` et `faq.postcredits`
étaient français dans les 121 entrées Marvel parce qu'ils ne figuraient pas dans la
liste blanche des champs textuels — 238 réponses, et rien ne le disait.

**Liste noire plutôt que liste blanche.** C'est la leçon du point précédent : une
liste blanche rate mécaniquement ce qu'elle ne connaît pas. On traduit désormais
tout ce qui n'est pas explicitement technique, et les clés inconnues sont signalées.

**Les arguments du DOM ne se traduisent jamais.** `getElementById('note')` était
devenu `getElementById('rating')`, « Note » figurant au lexique. Le script levait
une exception, le `catch` de la page l'avalait, et « À venir » annonçait « le radar
n'a pas pu être chargé » sans une ligne dans la console.

### Ce que la traduction ne voit pas : les regex et les sélecteurs

Trois divergences se sont glissées là où le script ne regarde pas, parce que ce ne
sont ni des chaînes affichées ni des clés de données.

**Un regex qui teste un mot français.** `subs()` groupait les sous-items quand ils
commençaient tous par « Saison N » ; en anglais ils s'écrivent « Season N », le test
échouait et la page empilait ce que le français mettait côte à côte. Les dix saisons
de Smallville tenaient sur une bande d'un côté, sur dix lignes de l'autre. DC empile
désormais des deux côtés — c'est la disposition qui tient dans les deux langues.
Star Wars et Marvel gardent leurs arcs, avec un test bilingue **et insensible à la
casse** : l'anglais écrit « Season 7 Episode 9 », avec deux majuscules.

**Une clé ajoutée par la refonte, écrasée par la prod.** `window.CG` était recopié
tel quel depuis la page anglaise, ce qui perdait `groups` — les quatre branches DC
avec leurs couleurs et leurs identifiants. Le groupe « Branches » du panneau de
filtres s'affichait alors vide : un intitulé, aucun bouton. Le CG du proto est
maintenant *traduit*, jamais remplacé.

**Un échappement qui n'est pas le même partout.** Chaque page a sa convention et le
proto français la respecte déjà : DC rend ses titres avec `esc()` et les stocke donc
en texte brut, le Dossier les injecte directement et les stocke échappés — d'où les
`L&#x27;Ère` de ses items, qui sont normaux. Les pages de prod, elles, échappent
partout : recopier leur valeur telle quelle donnait `Superman &amp; Lois` dans les
données DC, que la page ré-échappait, et l'écran affichait l'entité en toutes
lettres. L'anglais suit maintenant l'échappement du français, champ par champ.

**Un code de langue pris pour un mot.** `'fr'` et `'en'` sont au lexique — la page
française pose `otherFlag:"en"`, l'anglaise `"fr"`, et l'appariement en tire
« en » → « fr ». Appliqué à du code, ça **retourne le test** : le badge VO de la
page Avatar était protégé par `T.lang!=='en'`, devenu `T.lang!=='fr'`, vrai en
anglais — et le badge s'affichait sur les vingt entrées où le français le pose.
Rien dans la console, rien au rapport. `traduire-pages.mjs` ne traduit désormais
jamais une chaîne qui vaut exactement `fr` ou `en`.

**Un sélecteur d'élément trop large.** `header{position:sticky;top:0;z-index:60}`
visait tous les `<header>`, or les têtes de colonnes DC en sont. « SUPERMAN
ORIGINS » venait donc se coller par-dessus le menu et la légende au défilement. La
règle est passée à `body>header`. Seul DC avait des `<header>` imbriqués.

### Vérifier au navigateur, pas dans le fichier

Lire le HTML ne suffit pas : la moitié des textes sont écrits par le JS au
chargement, et les fiches, FAQ et panneaux sont repliés. Une vérification sérieuse
déplie tout — `details.open = true`, un clic sur chaque entrée — avant de relever le
français résiduel. Chercher des accents ne suffit pas non plus : « Continuer »,
« univers » et « Ouvrir » n'en portent pas.

### Les quatre pièges de la traduction automatique

Chacun a été rencontré, et chacun a coûté un bug silencieux.

**Ne jamais traduire l'argument d'une API du DOM.** « Note » est au lexique parce
qu'une fiche de film affiche une note, rendue par « Rating » ; `getElementById('note')`
est donc devenu `getElementById('rating')`, qui ne trouve plus rien. Le `catch` de la
page avalait l'exception et « À venir » affichait « le radar n'a pas pu être chargé »
sans une ligne dans la console. Le script regarde maintenant ce qui précède la chaîne.

**Les tables de correspondance sont des données, pas des libellés.** `MATCH`, dans
`e-a-venir.html`, cherche « livre », « série », « épisode » dans `radar.json`, lequel
reste français dans les deux langues puisque c'est le même fichier qui alimente les
deux pages. La zone est encadrée par `i18n-off` / `i18n-on`, que le script respecte.

**Les commentaires français sont pleins d'apostrophes.** Un regex qui cherche des
chaînes littérales prend le `'` de « l'événement » pour un délimiteur et découpe la
prose n'importe où. Le script parcourt le JS caractère par caractère en suivant son
état réel — code, chaîne, gabarit, commentaire.

**L'anglais n'accorde qu'une fois.** « 31 sorties affichées » porte deux `s`,
« 31 releases shown » un seul : une substitution mot à mot rendait « showns ». Ces
gabarits sont réécrits en entier dans `EXPRESSIONS`, et le script s'arrête si l'un
d'eux ne se retrouve plus dans le proto.

### Le radar est commun, les dates ne le sont pas

`e-a-venir.html` lit `radar.json`, un fichier unique qui sert les deux langues. La
page décide donc elle-même de ce qu'elle en montre, comme `cg-upcoming.js` le fait
en production : `var FR = document.documentElement.lang !== 'en'`, et trois fonctions
en dépendent.

- `iso()` — la date de coupure. `radar.py` écrit la sortie **US** dans `date_sort` et
  la **française** dans `date_sort_fr` ; chaque langue s'arrête à la sienne, jour J
  compris. Batman: Knightfall sort le 23/06 en France et le 25/08 aux États-Unis :
  il quitte « À venir » le 24/06 et « Upcoming » le 26/08. Prendre la date française
  sur la page anglaise faisait disparaître le film deux mois trop tôt.
- `dateTxt()` — `date_txt` et `date_txt_fr` sont **tous deux** en JJ/MM/AAAA, y
  compris la sortie américaine. La page anglaise reformate donc depuis `date_sort` :
  « August 12, 2026 ».
- `titleOf()` — `title_fr` ne vaut que pour le français ; l'anglais veut toujours le
  titre d'origine.

Ces trois fonctions, ainsi que les tableaux `MOIS` et `JOURS`, sont encadrées par
`i18n-off` / `i18n-on` : la traduction automatique n'a rien à y faire, elle ne
saurait pas garder les deux versions côte à côte.

### Deux écarts assumés entre les deux langues

Le badge **VO** ne s'affiche pas en anglais : il signale l'absence de version
française, information sans objet pour qui lit justement l'anglais. C'est déjà le
choix de la prod, où `deep-dives/star-wars.html` ne le pose nulle part. La règle
vaut partout où le badge apparaît : le Dossier et le journal des Nouveautés, qui
le posait sur la carte de Legacy. Les deux sont neutralisés par une entrée
`EXPRESSIONS` de `traduire-pages.mjs`, pas par une retouche du proto français —
c'est la même donnée `vo` qui sert les deux langues.

La **bande-annonce** ne se replie que dans un sens. Sans trailer dans la langue de
la page, la fiche complète en anglais, et en anglais seulement : une bande-annonce
française n'a rien à faire sur la page anglaise. Le repli ne joue donc que depuis
le français — ne pas le rendre symétrique.

Reste le cas où TMDB n'a pas de trailer du tout : la série *Avatar : Le Dernier
Maître de l'Air* (`tv/246`) n'a en anglais qu'un « Opening Credits », son seul
trailer étant la bande-annonce DVD française. **À défaut de bande-annonce, on
prend le générique** — il montre la série, il fait le même travail. Le bouton
garde son libellé. `Opening Credits` est une valeur de l'API TMDB, comparée au
champ `type` de la réponse : elle est déclarée identique dans
`traduire-pages.mjs`, comme les arguments du DOM, sinon la comparaison ne
trouverait plus rien du côté anglais.

Le compte à rebours du radar passe de **« J‑8 » à « D‑8 »** : J comme Jour, D comme
Day, et « D‑Day moins N » se dit en anglais. `CG.t.inDays` écrit « in {n} d » sur le
site en ligne, mais c'est une phrase là où la pastille est un signe — elle casserait
le bloc de Big Shoulders 900 qui fait l'effet de la carte. Ne pas y remettre « T‑8 » :
le « T‑minus » des lancements se compte en secondes, pas en jours.

**Les deux derniers jours, le compteur n'est plus un signe mais un mot**, et un
mot ne tient pas dans la place d'un signe : « AUJOURD’HUI » fait onze caractères
contre trois. La classe `mot`, posée par le JS quand il reste un jour ou moins,
répare trois choses d'un coup — le cadran du bloc « Prochaine » descend de 72 à
44 px, « avant la sortie » disparaît (la phrase ne dit rien de plus, et « demain
avant la sortie » se lit mal), et sur mobile `.hd:has(.cd.mot) .txt` rend au
titre sa ligne entière. Ce dernier repli existait déjà en intention — `.cd` porte
`order:3` depuis toujours — mais il ne se déclenchait jamais : `.txt` a
`min-width:0` et se comprimait au lieu de passer à la ligne, réduisant « Star
Trek: Strange New Worlds » à 97 px. Il n'est forcé que pour la classe `mot` :
sous les quarante cartes, une ligne de plus chacune coûterait un écran entier.

`classList.\w+` figure dans les arguments techniques de `traduire-pages.mjs` :
`classList.toggle('mot', …)` traverse donc la traduction sans que « mot » soit
pris pour un libellé. La même chaîne écrite en dur dans une concaténation de
`class="…"`, elle, n'est protégée par rien — vérifier après génération qu'elle
est encore là, comme pour tout sélecteur.

`e-app.js` est **bilingue dans un seul fichier**, sur le modèle de `pwa.js` : il lit
`documentElement.lang`. Deux jumeaux se seraient désynchronisés à la première
retouche du CSS, qui est commun.

### Le menu : trois univers en clair, trois sous un déroulant

Six univers alignés débordaient la barre. Depuis le **18 août 2026**, Star Wars,
Marvel et DC restent en clair ; Avatar Legends, Star Trek, The Walking Dead,
Dragon Age depuis le 20 août, Assassin's Creed depuis le 25, DC Animation
depuis le 4 septembre et Jurassic World depuis le 11 passent sous
« Plus d'univers » / « More universes ». C'est un `<details class="nav-more">`
natif : **pas une ligne de JS pour l'ouvrir**, et le clavier le pilote seul.
`.nav-more:has(a[aria-current])>summary` le passe à l'or quand la page courante
est dedans — sans ça, cinq pages sur vingt-huit n'auraient rien d'allumé au menu.

Le tiroir mobile a suivi : les neuf univers en **grille à deux colonnes** avec
leur pastille de couleur (`.u-sw` … `.u-dca`, les neuf encres de la charte), puis
les quatre pages du site. La règle générique `.drawer a` est devenue `.dw-site a`
— laissée telle quelle, elle repassait les tuiles d'univers en blocs de 21 px et
la grille tombait. Même chose pour le `@media(max-width:720px)`.

Le burger porte deux dessins dans un seul SVG, `<g class="m">` et `<g class="x">`,
commutés par `aria-expanded` — que le script de chaque page pose déjà.

**Ce qui referme ces deux menus vit dans `e-app.js`**, pas dans les pages : clic
à côté, clic sur un lien du tiroir, touche Échap. Le HTML ne le fait pour aucun
des deux, et un menu resté ouvert par-dessus la page qu'on vient d'ouvrir passe
pour une page cassée. Une seule copie pour vingt-huit pages, comme le formulaire
de contact ci-dessous.

Un dixième univers se pose donc dans le déroulant et dans la grille du tiroir,
pas dans la rangée du haut — et dans les douze protos source, jamais dans les
`en-*` produits.

### Le h1 porte la requête, et chaque œuvre est un h3

Posés le 5 septembre 2026, à la suite des titres. Le `<title>` dit ce que fait la
page ; le h1 est le signal qui vient juste après, celui qui confirme que le titre
ne mentait pas. Il ne disait que le nom nu de la franchise — « DC » tout court, qui
ne désigne même pas DC Comics — et la pastille `.tag`, qui porte le bon mot, vivait
**au-dessus** de lui, hors du h1. Elle y est entrée :

```html
<h1 class="disp off"><span class="tag">Chronologie canon complète</span>
  <span class="nm">Star Wars</span></h1>
```

Les neuf libellés ont suivi — « Timeline Chronologique » servait trois univers sur
neuf sans rien dire d'aucun. Le champ `subtitle` du descripteur d'univers reprend
ce texte et doit suivre aussi : il n'est affiché nulle part, mais c'est la même
raison que `legal3`.

**Réécrits par Niko le 9 septembre 2026, et ils se répètent d'une page à
l'autre — c'est voulu.** Neuf univers pour quatre formules : « Chronologie
canon complète » chez Star Wars, Avatar Legends, Dragon Age et Assassin's
Creed ; « Ordre de visionnage chronologique » chez Marvel, Star Trek et The
Walking Dead ; « Guide du multivers » chez DC ; et « Chronologies DCAU, DCAMU
et Arkhamverse » chez DC Animation, la seule qui ne partage pas la sienne,
parce que ce sont ses trois continuités qu'on tape pour la trouver. Deux
pages disaient « ordre de jeu » là où le guide couvre aussi des romans, et
Star Trek « In-Universe », qui ne se tape pas.

**Les neuf s'écrivent dans les sources, jamais dans un fichier produit** :
les quatre protos français et les cinq protos anglais des chaînes inversées,
plus le `subtitle` du fichier de données correspondant. Et c'est le piège du
renommage : Star Wars et Marvel reprennent leur `subtitle` de la prod
anglaise, donc corriger le français seul les laisse sur l'ancienne valeur
sans une ligne au rapport. Ce sont les deux entrées de `PERIMES` dans
`traduire.mjs` — leur clé est celle de la prod, qui ne bouge pas, seule la
valeur suit.

Cinq choses à savoir :

- **Le rendu ne bouge pas d'un pixel, et quatre règles y pourvoient.**
  `max-width:12ch` (devenue `6.08em` le 27 septembre 2026, voir le pré-rendu)
  passe du h1 au `.nm` seul — laissée sur le h1, elle cassait la
  pastille dans la colonne étroite du titre ; `.tag` reprend `display:block` avec
  `width:max-content`, sinon elle s'étire ou se met sur la ligne du nom ;
  `text-shadow:none`, **l'ombre décalée de `.off` s'héritant** ; et
  `margin-inline:auto` sur le span qui reçoit la `max-width`. Le reste vient de
  `.tag`, qui déclarait déjà sa taille et son gras.
- **Une `max-width` déplacée emporte le centrage avec elle**, et c'est le
  quatrième point ci-dessus. Le h1 est centré par le `margin-left:auto;
  margin-right:auto` de son média-query ; le span qui porte désormais la
  `max-width` ne l'était pas, et se calait donc à gauche dès que 12ch tombe sous
  la largeur disponible — **c'est-à-dire sur téléphone seulement**. Les onze
  pages à `.attract h1` avaient leur titre 22 px trop à gauche à 375 px, la
  pastille restant centrée juste au-dessus. Corrigé le 6 septembre 2026 ; rien
  ne bouge au-dessus de 560 px, où le span fait déjà la largeur du h1.
  `text-align:center` ne suffit jamais ici : il centre le texte **dans** la
  boîte, pas la boîte dans son parent.
- **`titrePage()` de `e-app.js` doit sauter la pastille.** Elle compose le sujet du
  courrier de contact depuis le h1 et ne sautait que le `.sub` du Dossier : le
  formulaire s'annonçait « Ordre de visionnage canon — Star Wars ». Le test est
  passé à `/\b(sub|tag)\b/`. **Tout élément ajouté au h1 repose la question.**
- **Le titre d'une entrée est un `<h3 class="bu-title">`**, et non plus un `<span>`.
  Chaque œuvre est un `<article class="bu">` — la bonne balise — mais un article
  dont le nom n'est pas un titre est un article anonyme : les pages comptaient onze
  titres pour soixante-deux œuvres. C'est ce qui manquait à la longue traîne, où un
  guide peut gagner : « où placer Andor » vise une entrée, pas la page. **Pas une
  ligne de CSS** — `*{margin:0;padding:0}` et `.bu-title` couvrent déjà tout ce
  qu'un h3 apporte par défaut. Vérifié en injectant un span témoin à côté du h3 et
  en comparant neuf propriétés calculées : zéro différence.
- **Le Dossier n'a pas de h3**, et c'est délibéré : ses 535 lignes sont une liste
  de lecture, pas 535 sections, et son titre porte le badge VO dans le même span.
  C'est la raison qui lui vaut déjà de ne pas avoir d'`ItemList`.
- **Le contrôle se fait au DOM, jamais à l'œil sur une capture.** Le panneau
  navigateur ne peint pas la page quand il est masqué et rend des images noires ;
  `getComputedStyle` et `getBoundingClientRect`, eux, répondent juste. La
  hiérarchie attendue est un h1, un h2 par ère, un h3 par œuvre — Star Wars 1/6/63,
  DC 1/4/149, Assassin's Creed 1/7/112, le compte des h3 dépassant d'une ou deux
  unités celui des entrées (« Mes Badges » et le pied de page en portent déjà).

Un dixième univers reprend les deux d'emblée. La pastille s'écrit dans les protos
source — les cinq français et les quatre anglais des chaînes inversées — et sa
traduction dans la table du script concerné, jamais dans un `en-*` produit.

**L'accueil et la liste des Dossiers ont suivi**, avec une règle de plus chacun :
leur `.attract h1 span{color:var(--hot)}` colore *tout* span du h1, donc la
pastille en serait ressortie en or sur son fond papier et « Choisis ton » aurait
viré à l'or avec elle. `.attract h1 .nm{color:var(--paper)}` et
`.attract h1 .tag{…;color:var(--ink)}` rendent les deux couleurs, et
`max-width:12ch` passe du h1 à `>span:not(.tag)` — les deux classes battent
`.attract h1 span`, qui n'a qu'une classe pour deux éléments.

**« À venir » et « Nouveautés » n'ont pas de pastille de qualification, et on ne
leur en pose pas.** Ce qu'elles portent sous ce nom — « ▸ Mis à jour chaque
jour », le `#tag-t` que le JS remplit — est un indicateur de fraîcheur posé
**après** le h1 : l'y faire entrer donnerait « Mis à jour chaque jour / À venir »,
qui ne dit toujours pas la requête. Leur h1 est le nom de la page dans la
navigation, le pied de page et le fil d'Ariane ; le changer se paierait partout
pour un gain que le `<title>` et le `.dek` rendent déjà — « Prochaines sorties »
et l'énumération des univers y sont.

### Le pied de page et son formulaire de contact

Le pied faisait **722 px de haut sur un téléphone**, presque un écran entier : une
seule colonne empilait l'accroche, six liens de timelines, quatre liens « Plus »
et la mention légale. Sous 720 px, les deux listes passent maintenant côte à côte,
le bloc de tête garde la largeur entière, et le reste se resserre — **455 px**,
rien de retiré. La règle qui tenait ça en une ligne
(`.foot{grid-template-columns:1fr}`) est devenue un bloc de treize, dans chacun
des dix protos source.

**Une police plus petite rétrécit la cible tactile.** À 12,5 px les liens
tombaient à 19 px de haut, là où un doigt vise 24. Ils reçoivent un rembourrage
vertical, et un `display:inline-block` sans lequel il n'agrandirait rien — un
lien est `inline` par défaut. Le sélecteur est `.foot li a` et non `.foot a` :
TMDB et Open Library sont au milieu d'une phrase, et l'`inline-block` y gonflait
les lignes de la mention légale.

**« Soutenir le site » est revenu le 6 septembre 2026**, avec le Ko-fi de Niko
(`ko-fi.com/chronologeek`) — il avait quitté le pied de page le 14 août parce
que rien ne recevait derrière, et c'était la seule condition posée.

C'est **le bouton officiel de Ko-fi**, celui que leur aide donne à copier —
mais **servi depuis `images/kofi-button.svg`**, pas depuis leurs serveurs. Le
fichier est le leur à l'octet près ; ce qui change est qu'il ne coûte pas une
requête vers un tiers sur chacune des vingt-huit pages, et que l'adresse IP du
visiteur ne part nulle part. C'est déjà pourquoi les deux polices du site sont
auto-hébergées.

Il est posé sous l'accroche du pied de page, et il vit dans `e-app.js` comme le
formulaire de contact et les deux « Suggérer » : un texte écrit dans le HTML
devrait être traduit dans `traduire-pages.mjs`, et il y en aurait vingt-huit
copies à tenir.

Cinq choses à savoir :

- **Le pied de page, et lui seul.** Le panneau de la barre du bas l'a porté une
  heure : on l'ouvre pour sa progression, ses badges et son export, pas pour
  payer.
- **Le libellé du bouton est en anglais dans les deux langues.** Ko-fi n'en
  fournit pas d'autre, et c'est le prix du visuel officiel. Le `alt`, lui, suit
  la page.
- **Pas de `loading="lazy"`.** L'image fait 16 Ko et vit en bas de page, donc
  exactement là où le report se voit : elle arrivait après le défilement, et le
  pied montrait un trou à sa place. La règle du site vaut pour les vignettes de
  timeline, pas pour une image qu'on ne voit qu'une fois arrivé au bas.
- **`.foot a.kofi`, jamais `.kofi`.** Le pied pose sa propre taille et sa propre
  encre sur ses liens, et une seule classe perd contre lui : la première
  version, un bouton dessiné à la main, sortait en 12,5 px et en gris pâle.
  Même famille de piège que le `display:block` des images qui bat l'attribut
  `hidden`.
- **`rel="noopener"` seul, pas `noreferrer`.** Ko-fi n'a rien à savoir de plus,
  mais le référent lui dit d'où viennent ses visiteurs, et c'est une
  information que Niko a intérêt à lui laisser.

C'est la seule image du site à porter `width` et `height` en attributs : les
vignettes de timeline ont leur taille en CSS, celle-ci n'a pas de règle qui la
dimensionne avant son chargement.


**Le bouton flottant a été essayé le même jour, et retiré.** C'est l'autre
widget de Ko-fi, `overlay-widget.js`, et celui-là est intégrable : il ne rend
pas par `document.write`, il pose un bouton en bas à gauche et ouvre son
panneau dans une iframe. Il a même reçu son calage sur `--hud-h` et
`--cg-bar-h`, sans quoi il recouvrait la barre de progression et, sur
téléphone, la barre d'installation.

Niko n'en veut pas : **rien de flottant**. Deux choses valent d'être gardées
de l'essai :

- **Il coûte 10 requêtes vers trois domaines tiers pour 5 Ko**, mesuré au
  navigateur : le script, deux feuilles de style, le logo Ko-fi — et **DM Sans
  chez Google Fonts**. Le site auto-héberge ses deux polices ; ce bouton en
  faisait venir une troisième de chez Google, avec l'adresse IP du visiteur.
  Ç'aurait été le seul appel de ce genre sur le site.
- **Quatre éléments se partagent le coin bas de l'écran** — barre de
  progression, barre d'installation ou rappel de sauvegarde, bouton
  « remonter en haut », et tout ce qu'on y ajouterait. Ils se rangent tous sur
  les deux mêmes variables. Un cinquième s'y rangerait pareil.



« Contact » ouvre un formulaire, et il vit dans `e-app.js` — le seul fichier que
les vingt-huit pages partagent. L'écrire dans les protos aurait voulu dire vingt-huit copies
du même dialogue et de son CSS. Quatre choses à savoir :

- **L'envoi passe par `mailto:`**, faute de serveur : GitHub Pages ne reçoit pas de
  POST. Le formulaire remplit sujet et corps, la messagerie du visiteur envoie.
  C'est dit sous le bouton — un formulaire qui a l'air de partir tout seul et qui
  ouvre une fenêtre de messagerie passe pour cassé. Et le dialogue **reste ouvert**
  après l'envoi : sans messagerie installée il ne se passe rien du tout, et
  l'adresse écrite en dessous est alors le seul recours.
- **L'adresse n'est nulle part dans le HTML** : elle est recomposée en JS. Les
  moissonneuses ramassent les pages, pas les concaténations.
- **`margin:auto` est rappelé sur le `<dialog>`.** C'est lui qui centre un dialogue
  modal, et les vingt-huit pages posent `*{margin:0}` : sans le rappel, la boîte se colle
  en haut à gauche de l'écran. Rien dans la console, la page marche — elle est juste
  de travers.
- **Le lien porte `data-contact` et `href="#contact"`.** L'attribut est ce que le
  script cherche ; l'ancre évite un `href="#"` de plus. `cabler-nav.mjs` ne voit
  donc plus qu'un seul `#` légitime, celui de la page courante.

Au-delà de 1 500 signes les messageries tronquent le corps sans prévenir : le champ
est borné, et un compteur apparaît à partir de 1 200.

### Suggérer, et ajouter — les deux réponses au « il manque quelque chose »

Posées le 1er septembre 2026, après les premiers courriers de remerciement
venus de Reddit. La demande revenait sous deux formes qui n'appellent pas la
même réponse, et le site fait les deux.

**Suggérer** est une lettre : l'arbitrage reste éditorial. Deux boutons, tous
deux dans `e-app.js`, qui ouvrent le formulaire de contact déjà en place avec
le motif choisi et un gabarit de trois lignes — une suggestion sans titre ni
raison ne se traite pas.

- « Suggérer une œuvre » est injecté au bas de `.cuts-body`, la section « Ce
  qui est écarté », sur les neuf univers **et le Dossier**. C'est là qu'on lit
  ce qui manque, donc là qu'on se dit qu'il manque autre chose.
- « Suggérer une timeline » est dans le HTML de `e-accueil.html`, sur la case
  « Bientôt », qui annonce déjà les univers en préparation.

Trois choses à savoir. Le bloc `.cuts` **vit dans le champ `intro` des
`data-*.js`**, en HTML : le poser en JS évite d'écrire le même bouton dans
dix-huit fichiers de données. Le bouton de l'accueil est écrit **vide** et
reçoit son libellé au chargement — un texte dans le HTML devrait être traduit
dans `traduire-pages.mjs`, et le gabarit du message avec lui. Et
`data-contact` prend désormais une **valeur** (`oeuvre`, `timeline`) là où les
vingt-huit liens du pied de page le portent nu ; la capture est passée en
délégation sur `document`, sans quoi les boutons injectés plus tard ne
seraient jamais écoutés.

Au passage : `.cx-cpt[hidden]` ne se cachait pas, `display:block` battant
l'attribut. Invisible tant que la boîte s'ouvrait vide — un gabarit pré-écrit
donne au compteur un texte à montrer.

**Ajouter** est l'autre réponse : l'œuvre entre dans *sa* copie de la page et
n'en sort jamais. Le principe tient en une phrase — **une entrée perso est une
entrée comme les autres**. `_proto/e-perso.js` se glisse entre le fichier de
données et le script de la page, et pose ses entrées dans `D.eras` avant que
quiconque l'ait lu :

```
<script src="data-mcu.js"></script>
<script src="e-perso.js"></script>     ← ici
<script> … la page … </script>
```

Tout suit alors sans une ligne de plus : `ALL` les numérote, `row()` les
dessine, `applyFilters()` les filtre, `tally()` les compte, la case à cocher
les retient. Le fichier est publié en `/perso.js` (`ASSETS` et `ASSET_RE` de
`publier.mjs`, `PRECACHE` de `sw.js`), et l'interface — dialogue, crayon,
marquage — vit dans `e-app.js`, une copie pour vingt-huit pages.

Six points, tous rencontrés :

- **Le second parcours reçoit un `{ref}`, pas une copie.** Sans lui, l'ajout
  manquerait à qui rejoue, sans un mot — c'est exactement le piège que « Les
  parcours » nomme déjà pour les ajouts éditoriaux. **Le troisième, lui, n'en
  reçoit pas** : `e-perso.js` ne connaît que `erasRewatch`, et une entrée
  ajoutée à la main ne paraît donc pas dans l'ordre de sortie. C'est
  défendable — personne ne sait quand sort une œuvre qu'il vient d'inventer,
  et le champ « Juste après » ne désigne qu'une entrée de la découverte —
  mais c'est à savoir : la carte manque sans un mot, comme toujours ici.
- **Un ajout recharge la page.** Le rendu est déjà fait quand `e-app.js`
  s'exécute ; réinjecter à chaud demanderait de connaître le rendu de chacune
  des huit pages. C'est le geste qu'emploie déjà la bascule des deux parcours.
- **La suppression retire aussi la coche.** La clé de progression est déclarée
  dans le script de chaque page (`var KEY='cg-proto-mcu'`), inaccessible d'ici :
  `oublie()` cherche donc l'identifiant lui-même dans toutes les clés du
  stockage. Il est unique et préfixé `p-`, rien d'autre ne peut porter ce nom.
- **`PARCOURS`, sur l'accueil, écarte les ids `p-`** comme il écarte déjà ceux
  du rejeu. Les huit `data-total` sont éditoriaux et écrits à la main : trois
  ajouts cochés, et le HUD annonçait 850 / 847.
- **Le type vient de `CG.badgeLabels`, jamais d'une liste à nous.** C'est lui
  qui décide de la couleur du badge et des cases du panneau de filtres ; un
  type inventé s'afficherait tel quel et ne répondrait à aucun filtre. Il n'y a
  **pas de niveau** : `offLv[undefined]` est faux, donc une entrée sans niveau
  reste visible quels que soient les filtres — c'est ce qui rend Star Trek,
  qui n'a pas de niveaux du tout, faisable sans cas particulier.
- **Le Dossier n'en est pas.** Sa liste de romans n'a ni `.bu-tags` ni carte
  bâtie comme celles des timelines ; il ne charge pas `e-perso.js`, et le
  garde-fou de `e-app.js` le laisserait sortir de toute façon. Il garde le
  bouton « Suggérer une œuvre », lui.

**L'export emporte les ajouts, et l'import fusionne.** Le fichier ne portait
que les coches ; réimporté sur un navigateur neuf, il y ramenait des coches
`p-` **sans les entrées qui vont avec** — des identifiants morts que rien
n'affiche. Il porte maintenant une clé `mine`, la liste complète : titre,
type, date, durée, note, image et placement.

L'import ne remplace pas cette liste, il la fusionne. La progression, elle,
reste remplacée par le fichier — c'est le choix des pages, et il tient, on
restaure une sauvegarde. Les ajouts sont d'une autre nature : des œuvres
écrites à la main, parfois avec une image, et perdre celles qu'on a faites
depuis la sauvegarde serait une perte sèche. Le fichier gagne à identifiant
égal, le reste est conservé.

`fusionne()` ne rend `true` que si quelque chose a changé **et** que
l'écriture a réussi : c'est ce qui décide du rechargement — et recharger sur
une écriture refusée ramènerait la page sans les entrées, sans un mot. Le
rechargement est nécessaire parce qu'un ajout change la timeline elle-même,
là où une coche ne change qu'un état.

Ce sont les deux seules lignes de ce chantier qui vivent dans les huit pages
plutôt que dans `e-app.js` : l'export est à elles, `prog` et la clé d'univers
leur appartenant.

Au passage, **quatre pages annonçaient le mauvais univers dans leur export** —
Avatar « sw », The Walking Dead « st », Dragon Age et Assassin's Creed « sw »,
chacune ayant gardé la clé de celle sur laquelle elle a été bâtie. Rien ne
cassait, le champ n'étant alors pas relu à l'import, mais il était faux dans un
fichier que le visiteur garde. **Il est relu depuis le 2 septembre 2026** —
c'est par lui que l'accueil reconnaît un fichier de page —, et à vérifier au
prochain univers : c'est le genre de valeur qu'un copier-coller emporte sans
qu'on la relise.

**Tout exporter, depuis l'accueil.** Posé le 2 septembre 2026, après des
courriers de gens qui suivent quatre univers à la fois : ils devaient faire
le geste quatre fois, sur quatre pages, et tenir quatre fichiers. Le bloc
« Toutes vos timelines, en un fichier » se pose sous « Les Dossiers », et
il est **entièrement dans `e-app.js`** — pas une ligne dans `e-accueil.html`,
donc rien à traduire dans `traduire-pages.mjs` et pas une ligne de plus à
apparier pour `py sync.py check`. Il se reconnaît à `.slot[data-u]`, que
seul l'accueil porte.

Le fichier n'invente rien : c'est l'union des exports de page, rangés par
univers sous `universes`, plus le mode de parcours (`<clé>-mode`) et
`cg_last`. Quatre choses à savoir :

- **Les deux sens se lisent.** Un fichier de page s'importe sur l'accueil
  (`universe` désigne alors le seul bloc), et le fichier global s'importe
  sur une page, qui n'en prend que sa part : `if(d&&d.universes)
  d=d.universes.mcu||{};`, une ligne dans chacune des neuf. **Sans elle,
  `d.progress` étant absent, la page prenait le fichier entier pour une
  progression** et rangeait `universes` et `chronologeek` parmi ses coches.
  Rien n'aurait cassé, et la page aurait été fausse. C'est la seule ligne
  de ce chantier qui vit dans les pages ; elle s'écrit donc dans les
  **sources** — les cinq protos français et les quatre protos anglais des
  chaînes inversées.
- **La clé de bloc est celle du champ `universe`, pas celle du stockage.**
  Star Trek stocke sous `cg-proto-st` et s'annonce `startrek` ; le Dossier
  fait `dossier-sw`. La table `UNIVERS` porte les trois colonnes en clair
  plutôt qu'une dérivation, et les ajouts de Dragon Age s'y rangent sous
  `cg-perso-data_da`, du nom de son global.
- **La ligne d'état dit ce que le fichier contiendra**, avec le filtre du
  HUD (`p-` et `-r-` écartés) pour annoncer le même nombre que la barre du
  bas. À zéro, le bouton se ferme : un fichier vide n'apprend rien.
- **`fusionne()` est recopié, pas appelé.** Celui de `e-perso.js` ne vit que
  sur les pages qui ont une timeline, et ne connaît que la sienne. La
  version de l'accueil rend `false` sur la seule écriture refusée — « rien à
  changer » est un succès.

Un neuvième univers se pose dans `UNIVERS`, et sa page reçoit la ligne
d'extraction.

**La durée entre dans les compteurs, et n'est proposée que là où ils
existent.** Un champ de plus dans le formulaire, et l'ajout compte dans le
« restant à voir » du HUD, le total du bandeau et le « au total » de son ère —
tout cela est déjà calculé depuis `rt()`, il n'y a rien à additionner nulle
part.

Trois choses à savoir :

- **Elle se pose aux deux endroits où les pages la cherchent.** Star Wars et
  Marvel écrivent `rt(e){ return e.rt || RT[e.id] || … }` ; les six autres ne
  connaissent que `RT[e.id]`, la table que `runtime.py` injecte. Écrire `e.rt`
  **et** `window.RT[id]` est la seule forme qui vaille partout, et rien ne se
  marche dessus — un identifiant `p-` n'existe dans aucune table publiée.
- **Six pages sur neuf comptent le temps** : Star Wars, Marvel, DC, Star Trek,
  The Walking Dead et DC Animation, dont la table de 80 durées a été relevée le
  5 septembre 2026 — la ligne annonçait encore cinq pages, écrite avant la
  publication du neuvième univers. À ne pas confondre avec les trois que
  `runtime.py` alimente — Star Trek, TWD et DC Animation ont bien une table
  `RT`, mais elle est écrite à
  la main dans leur source anglaise, et le script ne les connaît pas. Avatar
  Legends, Dragon Age et Assassin's Creed n'en ont aucune, et le champ n'y
  paraît pas. D'où le
  `if (window.RT)` de `e-perso.js` : **créer la table là où elle n'existe pas
  ferait apparaître le champ dans un formulaire où il ne mènerait nulle part**,
  `e-app.js` s'y fiant pour savoir si la page compte le temps.
- **La saisie n'est pas le stockage.** On stocke des minutes, comme `RT`, mais
  personne ne connaît une série en minutes : « 12 h 57 » plutôt que 777. Le
  champ accepte `2 h 15`, `2h15`, `2:15`, `90 min` et `135`, et l'édition rend
  l'écriture qui se lit le mieux.

Au passage : les intitulés du dialogue sont posés par leur champ
(`label[for="mx-r"]`) et non par leur rang — un champ inséré au milieu
décalait toute la suite, et les intitulés partaient sur les mauvaises lignes.

**La croix ne supprime pas, elle demande.** « Retirer ? Oui / Non » prend la
place des deux boutons dans la carte, et Échap, un clic ailleurs ou le « Non »
les ramènent. Le bloc `.mine-act` est calé par la droite, donc la question
s'étend vers la gauche sans rien déplacer : 151 px, dans une carte qui en fait
295 sur un téléphone. Il n'y a **pas de `confirm()`** — il serait sorti du
site, se serait posé au milieu de l'écran et n'aurait pas dit de quelle carte
il parlait. Le dialogue n'a donc plus de bouton « Retirer » : un seul chemin,
une seule confirmation.

**L'image est réduite dans le navigateur, jamais stockée telle quelle.** La
règle du site vaut ici aussi — quatre fois les 190 px de la vignette, donc
760, et on n'agrandit jamais. Un canvas redimensionne, `toDataURL` encode en
WebP (JPEG à défaut), et la qualité descend par paliers tant que le résultat
dépasse 300 Ko. Une photo de téléphone de 2,9 Mo ressort à 6 Ko.

Ce n'est pas un raffinement : le stockage local compte cinq mégaoctets pour
tout le site. Une seule image brute y entrerait, et elle ferait tomber
l'écriture de tout le reste — d'où le message d'échec qui nomme l'image quand
il y en a une, plutôt que de renvoyer à un réglage de navigateur qui n'y est
pour rien. `toDataURL` d'un format inconnu rend du PNG **sans le dire** : c'est
l'en-tête du résultat qui répond, pas une déclaration.

Deux pièges rencontrés, tous deux de la même famille que `.cx-cpt[hidden]` :
les pages posent `img{display:block}`, qui bat le `display:none` de l'attribut
`hidden` — l'aperçu vide occupait sa place avant tout choix ; et le champ de
fichier héritait de `.mx-f input` (bordure, rembourrage, pleine largeur) et
ressortait en petit bloc à côté du bouton qui le pilote. **Un attribut `hidden`
ne suffit jamais sur ce site : il faut la règle `[hidden]{display:none}` en
face.**

Les deux boutons partagent la classe `.sg` et le `<p class="sg-p">` qui les
porte. Les deux blocs de `e-app.js` s'inscrivent sur `DOMContentLoaded` —
`e-app.js` est chargé en fin de corps, donc pendant l'analyse du document, et
le bloc des ajouts ne trouverait pas le `.sg-p` que l'autre pose. Il en
créerait un second, et les deux boutons tomberaient sur deux lignes.

### Ce qui efface la progression, et les trois réponses

Posées le 3 septembre 2026, après un courrier : un visiteur avait ajouté
plusieurs œuvres à sa timeline Marvel et les a retrouvées disparues en
revenant. **Rien dans le code ne les perd** — écriture, relecture, second
parcours, import, réinitialisation, filtres non persistés, aucun appel à
`clear()` : tout a été vérifié au navigateur. C'est le navigateur du
visiteur qui vide, et c'est normal — **Safari efface les données d'un site
après sept jours sans visite**, ce qui est court pour une timeline qui se
suit sur des années. Chrome et Firefox le font quand le disque se remplit,
et certains réglages effacent à la fermeture.

L'IP n'y est pour rien, et ça revient à chaque fois : `localStorage` est
indexé par **origine + profil de navigateur**. Le site n'a qu'une origine,
`www`, `http` et `arcanerval.github.io` redirigeant tous en 301 vers
`https://chronologeek.app`.

Trois réponses, toutes dans `e-app.js` :

- **`navigator.storage.persist()`**, qui n'était appelé nulle part. Il
  n'est demandé **que si le visiteur a déjà coché ou ajouté quelque
  chose** : Firefox ouvre une demande d'autorisation, la poser devant une
  page vierge ne veut rien dire, et un refus ne se redemande pas. Chrome
  l'accorde en silence sur ses heuristiques.
- **La barre d'installation Apple vend la persistance, plus le
  hors-ligne.** Sur l'écran d'accueil, une web app échappe au cap de sept
  jours — c'est la seule exemption que WebKit documente, et donc la seule
  sur laquelle compter côté Safari. Elle donne l'ordre des gestes parce
  que **le conteneur de l'application est distinct de celui de Safari et
  démarre à vide** : exporter, installer, réimporter. Sans ça on remplace
  une perte à une semaine par une perte immédiate.

  **Les deux barres sont en bas et en fixe depuis le 6 septembre 2026, et
  ne doivent pas remonter dans le flux.** Posées avant le `<header>`,
  elles poussaient la page de 141 à 207 px une seconde après l'ouverture :
  mesuré au navigateur, réseau lent et cache vide, c'est **0,158 de
  décalage cumulé à elles seules** — le seuil que Google tient pour bon
  est 0,1, et les pages retombaient à **zéro** dès qu'on les retirait.
  Elles se posent donc en fin de corps, en `position:fixed`, à
  `bottom:var(--hud-h,0px)`, soit au-dessus de la barre de progression
  dont `paint()` mesure déjà la hauteur ; les pages sans HUD ne posent pas
  la variable et la barre tombe au bas de l'écran. Réserver leur place en
  haut était l'autre réponse, et elle est fausse : la barre ne paraît pas
  à tout le monde — déjà installée, fermée depuis moins d'une semaine,
  Firefox qui n'envoie pas `beforeinstallprompt` — et le trou aurait été
  pour tous les autres. `--cg-bar-h` porte la hauteur relevée après coup
  et la classe `cg-bar` sur `<html>` remonte le bouton « en haut », seul
  élément qui partage ce coin. L'animation part maintenant du bas
  (`translateY(100%)`).

  **Le décalage restant vient de l'encart « prochaine sortie »** : 0,0525
  sur les pages au radar, contre 0 ailleurs. Il s'insère avant l'accroche
  quand `radar.json` revient, et le « layout-shift mesuré à 0 » plus haut
  était vrai à cache chaud, faux à cache vide sur réseau lent.
- **Le rappel de sauvegarde**, une barre à la place et à l'allure de la
  précédente, qui déclenche le `#export` de la page. Deux seuils, parce
  que ce n'est pas la même perte : **vingt coches**, qui se refont de
  mémoire, ou **cinq ajouts**, tapés à la main et parfois avec une image.
  Fermée pour une semaine, et **jamais en même temps que la barre
  d'installation** — sur iPhone c'est elle qui porte la vraie réponse.
  D'où le report à `load` + 1,4 s : la barre Apple se construit à 1,2 s,
  et on regarde une fois qu'elle a eu sa chance.

Trois choses à savoir :

- **Le rappel ne dépend pas de « Mes ajouts ».** Son premier jet vivait
  dans ce bloc-là et ne comptait que les entrées écrites à la main — le
  cas rare : la plupart des visiteurs cochent sans jamais rien ajouter.
  Il est son propre bloc, et ne regarde que deux choses que les dix pages
  ont toutes : les lignes cochées dans le DOM et le bouton `#export`. Le
  Dossier, qui porte 535 œuvres et la plus longue progression du site, ne
  charge pas `perso.js` et n'aurait jamais rien vu.
- **On compte `aria-checked`, jamais la classe `done`.** Les huit
  timelines posent les deux au rendu ; **le Dossier ne pose `done` qu'au
  clic**, et ses 535 lignes arrivent donc cochées à l'écran et sans la
  classe. Un compteur qui cherche `.done` rend zéro là où la progression
  est la plus longue — sans erreur, sans une ligne dans la console. Les
  neuf pages écrivent `aria-checked` dans le gabarit de leur ligne : c'est
  la seule marque qui vaille pour les neuf. Même famille de piège que le
  `.en[data-id]` d'avant la refonte, qui rendait zéro plutôt qu'une erreur.
- **Les coches se comptent au rendu, pas dans le stockage.** La clé de
  progression est déclarée dans le script de chaque page, sous un nom qui
  change à la publication, et un navigateur qui a vu quatre univers en
  porte quatre. Le DOM, lui, ne dit qu'une chose : ce qui est coché sur
  cette page-ci. C'est le même raisonnement qu'`oublie()`.

Ce qui n'a pas été fait, et pourquoi. **Un cookie de secours** ne marche
pas : Safari plafonne aussi à sept jours les cookies posés en JS, et
GitHub Pages ne peut pas en poser côté serveur. **IndexedDB** non plus :
mêmes règles d'effacement, seul le quota est plus grand. **La File System
Access API** — un fichier choisi une fois, réécrit tout seul — n'existe
que sur Chrome et Edge de bureau, donc rate exactement la plateforme
touchée. Et **un compte avec stockage serveur** est la seule chose qui
survive vraiment à des années : il fait passer « rien n'est envoyé » à
faux, et ajoute un service à administrer. À rouvrir seulement si les
courriers se répètent.

### Quatre conforts posés d'un coup, tous dans `e-app.js`

Posés le 5 septembre 2026. Aucun n'a demandé une ligne dans les dix pages :
ce sont quatre blocs de plus dans le seul fichier que les vingt-huit
partagent, bilingues comme le reste par `documentElement.lang`. C'est ce qui
les rend tenables — l'alternative était dix copies, dont cinq à faire passer
par une table de traduction.

Ils tiennent tous les quatre au même appui : **le geste passe par la page,
jamais à côté d'elle.** `prog`, `bridge()`, `save()`, `tally()`, `syncBadges()`,
`offLv`, `offK`, `hideDone` vivent dans le script de chaque page, sous des
noms qui lui appartiennent ; d'ici on ne les atteint pas. On rejoue donc de
vrais `click()`, et la page repasse par son propre chemin, celui qui est déjà
juste. Vérifié : cocher 450 lignes du Dossier en série laisse bien les deux
identifiants du pont de rejeu (`sw-r-tcw-20a`, `sw-r-tcw-20b`) dans le
stockage, qu'une écriture directe dans `prog` aurait perdus.

- **Maj + clic coche toute la plage** depuis la case cliquée juste avant, sur
  l'état que la page vient de poser — on coche vers l'avant, on décoche vers
  l'arrière. 450 lignes du Dossier en 141 ms, 8 lignes ailleurs en 5 ms. Le
  geste ne s'invente pas : il est dit une fois, au bas du panneau de filtres.
- **Les filtres se retiennent**, sous `cg-filtres-<chemin de la page>`. **Pas
  la recherche** : une requête oubliée qui masque quatre-vingts entrées se lit
  comme une page cassée, là où un type décoché se voit au décompte
  « 39 / 62 affichées ». « Reprendre » remet tous les filtres à zéro sans
  passer par les boutons — il est donc écouté lui aussi, sinon le stockage
  gardait l'état d'avant.
- ~~Le temps restant en soirées~~ — **retiré le 28 septembre 2026**, à la
  demande de Niko : la barre du bas ne porte plus que le nombre et le temps
  restant. Ne pas le remettre.
- **« Vous en êtes là »**, un trait posé sous la dernière entrée cochée. Le
  bouton « Reprendre » vit tout en haut ; en défilant, plus rien ne disait où
  l'on s'était arrêté.

Quatre pièges rencontrés, chacun du genre qui ne casse rien :

- **`offsetParent` est un piège double.** Il répond sur la mise en page :
  il force une disposition complète — 54 ms sur les 535 lignes du Dossier, à
  chaque clic — et il rend `null` pour la page entière quand celle-ci n'est
  pas peinte. Le marqueur disparaissait alors sans un mot. `checkVisibility()`
  répond sur le style, et c'est bien `display:none` que l'on cherche.
- **Mais `checkVisibility()` ne vaut que sur une page peinte.** Dans un onglet
  jamais affiché, une prévisualisation ou une capture de vignette, la page
  fait 0 × 0 et il rend faux pour tout. D'où le repli : on remonte les
  ancêtres à la recherche d'un attribut `hidden` — qui porte déjà les filtres,
  les ères vides et les colonnes DC décochées —, et le style ne tranche que si
  `document.body.offsetHeight` n'est pas nul. Cette mesure-là se prend **une
  fois par appel, jamais par ligne**.
- **Le marqueur se repose à tout clic**, pas sur une liste de ceux qui le
  déplacent. La liste avait manqué les onglets de branche de DC : le trait
  restait dans une branche qu'on ne lisait plus. Ce n'est tenable que parce
  que la recherche remonte depuis la fin et s'arrête à la première ligne
  visible — presque toujours la première essayée. La recherche et le
  glissement, eux, ne passent pas par un clic et ont leur propre écouteur.
- **Une ligne masquée par la recherche gardait le trait contre elle**, donc au
  milieu de nulle part. Rien dans la console : seule la page le disait.

Les quatre s'appuient sur des repères que les dix pages portent toutes —
`[data-check]` dans un `[data-id]`, `#sieve button[aria-pressed]`, `#k-time`,
`--uni` — et sur rien d'autre. Une onzième page les reçoit d'elle-même si elle
les porte.

### La date de chaque coche, posée le 5 novembre 2026

`prog[id]` ne dit que 1 ou rien. **`cg-dates`, une clé globale `{id:"AAAA-MM-JJ"}`**,
porte le jour de chaque coche, depuis `e-app.js` : pas de quoi faire un bilan
aujourd'hui, mais un historique qui ne se rattrape pas. Elle prépare le récap,
sans encore rien afficher.

- **Seule la case cliquée est datée**, pas ce que `bridge()` coche par ricochet :
  ce serait compter deux fois la même œuvre. Le Maj + clic y passe.
- **Qui lit la clé la croise avec la progression** : « Réinitialiser » vide celle-ci
  sans passer par `e-app.js`, et une date peut survivre à sa coche.
- **Les quatorze exports la portent** (`dates`), posée dans les **sources** ; l'import
  fusionne, le plus récent gagnant. **Le lien de transfert ne la porte pas** : il doit
  tenir dans un QR code.

### Les réglages, posés le 5 novembre 2026

Une roue dentée à côté du drapeau ouvre un dialogue. Tout tient dans **`cg-options`**,
dans le navigateur, sans compte, et voyage dans les quatorze exports, celui de
l'accueil et le lien de transfert (`s` dans `serre()`). Une option à sa valeur par
défaut n'est pas écrite. Retenu par Niko : masquer des types (A), un niveau minimum
(B), la VO (N, français seulement), ses coches partout (P), les titres originaux (M,
français seulement), ses univers masqués ou favoris (D, accueil et « À venir »),
l'anti-spoil (E : le synopsis attend la coche, **la FAQ reste**, affiches floutées en
option), les cartes compactes (F), le grand texte et le contraste (G), le calme (H :
ni écran d'arrivée ni animations de la ligne), son pays (J), ses plateformes (K) et
ses consoles (L). **Écartés par Niko** : le parcours par défaut, le thème clair,
« À venir » allégé — ne pas les reproposer.

Où ça vit :

- **`_proto/reglages.mjs`** pose dans le `<head>` de toutes les pages, œuvres
  comprises, un script qui lit la clé avant le premier rendu : `CG_OPT` (`o`, `voit()`,
  `masque`, `ex()`), le CSS des seules options actives, et `matchMedia` remplacé pour
  le mouvement réduit — les pages coupent déjà leurs animations sur ce test. Il pose
  aussi la roue (`publier.mjs`, juste avant `.lang-btn`, jamais au chargement : la
  barre sauterait) et, **sous 440 px, la roue passe dans le tiroir** (`.dw-rg`) : le
  logo est fixe et le burger sortait de 19 px. Il écrit **`/reglages.js`** : libellés
  des types, noms et encres des univers, et chaque arrêt `[id, type, niveau, vo]` par
  ère. Le panneau le charge à l'ouverture, l'accueil et la liste des Dossiers par un
  `document.write` **seulement si une option masque quelque chose**.
- **`voit()` est la seule règle de masquage**, partout. `sansMust` : DC n'a pas
  d'essentiels en multivers, « essentiels seulement » y garde son niveau le plus haut.
  Star Trek a ses niveaux depuis le 13 novembre 2026. Les ajouts `p-` ne sont jamais masqués.
- **Le tri se fait après la résolution des parcours** (`CG_OPT.garde()` de
  `e-perso.js`, appelé sur `ERAS` dans les treize pages, sur `D.eras` après les niveaux
  de ligne chez DC et DC Animation). Fait dans `D.eras` avant le script de la page, il
  aurait vidé `BYID` et `COVERS` : les coches des entrées masquées seraient passées
  pour périmées et **effacées du stockage**. Une option ne retire jamais rien du
  stockage. Un bloc qui recolle plusieurs entrées reste tant que l'une d'elles reste.
  Une ère vidée disparaît, et **ce qui se lisait par rang garde son rang d'origine**
  (`era.rg`, `CG_OPT.rang()`) : encres `--eraN`, `ARTS`, codes de ligne de The Witcher.
- **Les badges** se calent sur la suite entière (`PLEIN`) et ne comptent que ce qui
  reste à l'écran (`CG_OPT.voitId`) ; un badge dont tout est masqué quitte la boîte.
- **Un lien vers une œuvre masquée** (hash, `?vers=`) suspend le tri pour ce
  chargement, et des réglages qui videraient toute la page aussi. Le rappel le dit.
- **Le Dossier** ne charge pas `e-perso.js` : son tri est en ligne, avant `ALL`, sur
  la nature (`k`) et `vo`. Ses titres sont stockés échappés, le titre original aussi.
- **`e-app.js`** (bloc « Les réglages ») tient le panneau, le rappel (« Masqués :
  Comics · 30 / 73 arrêts affichés · Tout réafficher · Réglages », qui ne nomme que ce
  que la page a vraiment retiré, `O.stat`), les boutons de filtres masqués, P (le
  bouton `#hide-done` écrit le réglage, et `relit()` des filtres retenus l'ignore
  désormais), le cache des titres originaux (`cg-titres-vo`, refait chaque semaine
  depuis la sixième place de `/search-fr.json`), et les plateformes sur la timeline.
  Les cases de la bande du premier écran sans identifiant (films, séries, jeux,
  écrites à la publication) se masquent quand des médias le sont : elles mentiraient.
- **L'accueil recompte** totaux, stations et coches sur les arrêts visibles (`VIS`),
  le train lisant `cg-train` que la page pose déjà ; la liste des Dossiers aussi.
  « À venir » retire les univers masqués et met les favoris devant (`starwars` →
  `sw`, `marvel` → `mcu`).
- **Les plateformes** : `_proto/plateformes.mjs` écrit **`/plateformes.json`** (270
  fiches, 13 pays, abonnement, gratuit et pub seulement, 39 Ko, 7 Ko compressés),
  refait chaque nuit à 4 h 30 UTC par `plateformes.yml`, une heure et demie avant le
  radar, et commité seulement s'il change. Coût : zéro (API TMDB gratuite, minutes
  gratuites d'un dépôt public). La page ne le demande que si le visiteur a coché des
  plateformes ; les siennes passent devant dans « Où regarder », cerclées d'or, et un
  petit logo se pose dans `.bu-tags`. Le pays (J) vaut pour « Où regarder » et le
  radar ; les consoles (L) passent devant dans « Où jouer ».

**Le dessin, revu par Niko le 7 novembre 2026** : la roue est celle de Lucide
(licence ISC), au trait fin, moyeu doré, **sans le cadre carré** des autres boutons du
menu (`header .cg-roue` dans le `<head>`, pour qu'elle ne saute pas au chargement), et
elle tourne d'un quart au survol. Le panneau reprend le site : le filet aux treize
encres du billet en tête, une ligne dorée dont chaque section est une station
numérotée, des pastilles arrondies (un type masqué est barré en pointillés, comme une
voie fermée), un sélecteur à trois voies pour le niveau, des interrupteurs en bout de
ligne, et les univers sous leur code de ligne à leur encre (`k` de `/reglages.js`).
**TMDB laisse parfois une espace au bout d'un nom de plateforme** (« Cine+ OCS Amazon
Channel ␠ ») : `nomCourt()` de `plateformes.mjs` rogne avant de retirer la chaîne
revendeuse, sans quoi le panneau affichait les « … Amazon Channel ».

Google n'est pas touché : le pré-rendu et le JSON-LD restent entiers. **Un attribut
`hidden` ne suffit pas ici non plus** : `#sieve button[hidden]{display:none!important}`.
Un type ajouté au site entre au panneau tout seul (`badgeLabels`, `kindLabels`) ; son
pluriel s'écrit dans `PLURIELS` de `reglages.mjs` et `PLUR` de `e-app.js`, faute de
quoi il garde le libellé de la carte.

### Où regarder, dans la fiche TMDB

Posé le 1er octobre 2026, dans `e-app.js`. La fiche ouverte porte une ligne
de plus, entre les mesures et la bande-annonce : les plateformes où l'œuvre
est incluse, par leur logo, lues chez TMDB (`/watch/providers`) — la France
sur la page française, les États-Unis sur l'anglaise. **Une copie pour les
douze timelines** : toutes rendent leur fiche dans un `.bu-panel` qui porte
`data-tmdb` et `data-media`, et un `MutationObserver` sur `#timeline`
complète chaque `.expand-info` à son arrivée. Le code de rendu des pages n'a
pas bougé.

Cinq choses à savoir :

- **Le type de l'œuvre décide, en plus de `media`.** Seuls film, film animé,
  série, série animée, court métrage, spécial et web passent, lus dans les
  données de la page (second parcours compris, par `ref`). Les jeux et les
  scènes post-génériques tombent déjà par `media`, et les romans et comics
  d'Avatar n'ont pas de fiche (`tmdb:"0"`) ; le type est le garde-fou du jour
  où une œuvre écrite empruntera la fiche de sa série.
- **L'abonnement et le gratuit d'abord, la location et l'achat seulement à
  défaut**, avec la mention « location ou achat ». Rien n'est affiché si TMDB
  n'a rien : une ligne vide se lirait comme « nulle part ».
- **Une marque, une fois** (`marqueDe()`). TMDB sépare les offres d'une même
  plateforme, et la série Avatar alignait Netflix et quatre Paramount+ —
  Premium, Essential, chaînes Apple, Amazon et Roku. Six logos au plus.
- **JustWatch et RAWG sont cités au pied de page** (`publier.mjs`, 7 ter) et dans
  la confidentialité, condition de leurs données. Les « Données : … » sous chaque
  ligne ont été retirées le 12 décembre 2026 à la demande de Niko : ne pas les
  remettre, et ne pas retirer celles du pied de page.
- **Une marque, l'offre directe** : à rang égal de marque, l'offre en
  propre passe devant la chaîne revendue — TMDB classe « HBO Max Amazon
  Channel » devant HBO Max aux États-Unis.
- **« À venir » l'a aussi**, posée le même jour, par le même bloc. La carte
  porte sa fiche dans `data-tm` (« tv/95350 »), et une carte d'épisode
  celle de sa série. Sa clé TMDB vit dans le script de la page, hors de
  portée : `e-app.js` en garde une copie (`CLE_RADAR`). La fiche du radar
  s'écrit en plusieurs retours de TMDB, donc la ligne se recale devant `.tr`
  quand la bande-annonce arrive. Ce qui n'est pas sorti n'a rien chez TMDB
  et reste sans ligne ; en pratique, ce sont les séries en diffusion
  (Lanterns, Ahsoka) qui en ont une.

- **Le repli sur le diffuseur**, posé le 10 octobre 2026 avec *Avatar :
  Seven Havens*. Une série sortie la veille n'a encore **aucune** plateforme
  chez TMDB — JustWatch met des jours à la relever —, et sa fiche restait
  sans ligne. `diffuseur()` lit alors `networks` dans la fiche de la série
  (Paramount+ ici). Deux garde-fous : le repli ne joue que si TMDB n'a de
  plateforme pour **aucun pays** — une vieille série absente d'un seul pays
  ne doit pas annoncer sa chaîne d'origine —, et le diffuseur doit être une
  plateforme du pays de la page, retrouvée par sa marque dans
  `/watch/providers/tv?watch_region=` : on en tire le logo carré des autres
  lignes. Il vaut aussi sur
  « À venir » : une série annoncée y montre désormais son diffuseur.
  **À chaque média ajouté, ouvrir sa fiche et vérifier que la ligne y est.**

Les logos restent chez TMDB (`w92` pour 28 px), comme les affiches.

**Les jeux ont leur ligne depuis le 1er novembre 2026, « Où jouer » / « Where to
play »**, demandée par Niko : le même bloc de `e-app.js`, lue chez RAWG
(`platforms`), sur les six timelines qui ont des jeux, du plus récent au plus ancien
et le mobile après ; « Web » est écarté. **Les vrais logos sont dans
`images/consoles/`**, vingt-quatre SVG servis par le site : Simple Icons (CC0) pour
PlayStation, Apple, iOS, Android, Linux et Oculus, Wikimedia Commons (domaine public)
pour Xbox, Nintendo et Windows, Simple Icons ayant retiré ces marques à leur demande.
Ils sont recadrés au plus juste (`viewBox`) — ceux de PlayStation sortaient
minuscules dans leur carré — et passés en blanc par un filtre CSS. Une plateforme
absente de `LOGOS` garde son nom écrit. Quatre choses à savoir :

- **`media:"game"` et un type `jeu` ou `dlc`**, les deux. Les DLC de Dragon Age
  en `media:"tv"` n'ont pas de fiche, donc pas de ligne.
- **L'identifiant RAWG quand il y en a un, sinon le titre.** Star Wars, DC
  Animation et The Witcher n'ont que le titre, et un titre français ne trouve
  rien : la page française prend le titre anglais dans `search-fr.json` (sixième
  place). `meme()` refuse un résultat dont les mots ne recoupent pas le titre, et
  un titre d'un seul mot doit être exact : rien plutôt qu'une ligne fausse.
- **`CONSOLES_FIXES` l'emporte sur RAWG**, par identifiant d'entrée. RAWG n'a pas
  de plateforme pour *Arkham Shadow*, rend un autre *Side Effects*, compte le jeu
  mobile d'*Arkham Origins*. **À chaque jeu ajouté, ouvrir sa fiche et relire la
  ligne** : RAWG est souvent incomplet sur les portages récents, et rien ne le
  signale.
- **RAWG demande d'être cité avec un lien** : il est au pied de page.

**RAWG laisse parfois du HTML dans `description_raw`** : *Resident Evil HD Remaster*
affichait ses `<br/>` et ses `<ul>` en toutes lettres, seule fiche sur les soixante-huit
relevées le 1er novembre 2026. `rawgSyn()` les retire, dans les quatre pages qui la
portent.

**Les résumés de jeux sont traduits depuis le 6 décembre 2026**, demandé par Niko : un
jeu sans `desc` montrait le texte RAWG en anglais sur les pages FR, ES et PT. Ils vivent
dans **`_proto/synopsis-jeux.json`** (versionné), `{clé: {titre, rawg, en, fr, es, pt}}`,
la clé étant l'identifiant RAWG de l'entrée (`tmdb`), ou celui de l'entrée quand la page
cherche le jeu au titre (les saisons de *Suicide Squad* chez DC Animation). `en` est le
texte RAWG nettoyé comme la page le nettoie ; `fr` vouvoie, `es` est neutre et tutoie,
`pt` est brésilien, titres comme le site les écrit. **Rien n'est écrit dans les sources** :
`charge()` de `jsonld.mjs` pose le texte (pré-rendu, fiches d'œuvres, JSON-LD), et
`publier.mjs` ajoute à chaque `/data/*.js` quelques lignes qui le posent avant la page
(`scriptSynopsis()`). Seulement pour un jeu **sans** `desc`, jamais en anglais quand la
page lit RAWG en direct.

- **Un jeu ajouté** : `node _proto/synopsis-jeux.mjs` relève son texte et dit ce qui
  reste à traduire ; écrire `fr`, `es`, `pt` dans le JSON, puis publier. Sans traduction,
  la page garde le texte RAWG anglais, comme avant.
- **`--rafraichir`** relit tout chez RAWG ; un texte qui a changé perd ses traductions.
  `--check` sort en erreur s'il en manque.
- Un jeu qui reçoit son propre `desc` dans les données n'utilise plus le JSON.
- **`ecrit: true`** : RAWG n'avait rien d'utilisable, le texte vaut alors aussi en
  anglais et `--rafraichir` n'y touche plus. Cinq cas, tranchés par Niko le 6 décembre
  2026 : *Umbrella Chronicles* (RAWG ne rend qu'une notice Virtual Console), *The Da
  Vinci Disappearance* et *Dead Kings* (dates et prix seulement) sont écrits ;
  *Darkside Chronicles* et le remake de *RE4* sont le texte RAWG recollé — RAWG coupe
  ses lignes au milieu des phrases, et `rawgSyn()` n'en gardait que la première. Les
  saisons de *Suicide Squad* gardent le résumé du jeu de base : RAWG n'a rien sur elles.

**« Où lire » / « Where to read », posé le 13 novembre 2026** (même fichier, bloc juste
après « Où regarder ») : romans, comics et livres audio des huit timelines qui en ont, et
les 550 lectures du Dossier (bouton livre à côté du lien de partage, la ligne se déplie
sous le titre). **Des liens de recherche**, pas des fiches, **choisis par le pays des
réglages** (« Mon pays », celui de « Où regarder », depuis le 28 novembre 2026, demandé par
Niko) : table `LIBRAIRIES` de `e-app.js`, deux ou trois boutiques par pays (France : Place
des Libraires, Fnac, amazon.fr ; États-Unis : Bookshop.org, Amazon, WorldCat ; Espagne :
Casa del Libro, amazon.es ; Brésil : amazon.com.br, Estante Virtual ; Amérique latine :
Buscalibre…), Amazon et WorldCat ailleurs ; `AUDIBLE` donne le site Audible du pays,
audible.com à défaut. Avant, l'espagnol et le portugais menaient à amazon.com : **pas de
ternaire `EN ? … : …` dans ce bloc**, `moteur-langue.mjs` en remplace la branche française.
Liens essayés un par un : un 403 est un mur anti-robot (la page s'ouvre pour un humain),
un 404 est écarté (Gandhi, Kennys). Le titre de la page, sauf la VO en français (titre anglais,
sixième place de `/search-fr.json`) ; l'ISBN en anglais seulement (c'est celui de
l'édition anglaise) ; les numéros d'une série de comics tombent ; la franchise est ajoutée
quand le titre ne la porte pas (`FRANCHISE`, par route). **`AFFIL` attend les
identifiants Amazon Partenaires** : posés, la ligne dit « liens affiliés » et les liens
prennent `rel="sponsored"`.

**Les pastilles de ligne du pied de page** (`.f-uni i`) manquaient sur
« À venir » et « Nouveautés » depuis leur passage au plan de métro : la
règle n'avait pas été recopiée, et les codes SW, MCU, DC… sortaient en texte
nu. Corrigé le 10 octobre 2026 dans `e-a-venir.html` et `e-nouveautes.html`.
Une page neuve qui porte `<nav class="f-uni">` doit porter aussi cette règle.

### La prochaine sortie, en tête de sa timeline

Posée le 6 septembre 2026, dans `e-app.js` comme les quatre conforts.
**`radar.json` était lu par une seule page sur vingt-huit** : les neuf guides ne
disaient rien de ce qui sort demain, alors que c'est la question de quiconque
suit une saga en cours, et que le radar avait déjà la réponse à un lien de là.

Un encart d'une ligne, **juste au-dessus de l'accroche** : ce qui tombe le plus
tôt pour cet univers, son compte à rebours, sa date, et le lien vers « À
venir ». Deux gains d'un coup — une page statique qui se rafraîchit toute seule
chaque jour, et un maillage vers le radar depuis les pages les plus visitées.

Il est **à la largeur de son contenu et centré**, comme la pastille du titre et
la ligne « Mis à jour » : les encadrés de ces pages ne s'étirent pas d'un bord à
l'autre. 752 × 51 px sur 1 280, 335 × 104 px sur 375.

Six choses à savoir :

- **Star Wars est coupé en deux, et c'est le partage éditorial du site.**
  Quatorze de ses seize sorties au radar sont des comics et des romans, que la
  timeline principale ne couvre pas — ses 62 entrées sont 12 films, 28 animés,
  1 film animé, 11 séries et 10 jeux, et l'écrit vit dans le Dossier. L'encart
  annonçait donc à peu près toujours une œuvre dont la page ne parle pas.
  `/starwars` ne montre plus que l'écran et les jeux, **le Dossier reçoit
  l'écrit** — et un encart qu'il n'avait pas. Les autres univers n'ont pas de
  coupure parce qu'ils n'ont pas de Dossier : les comics d'Avatar Legends sont
  dans sa timeline, ils ont donc leur place dans son encart. Un dixième univers
  n'en a besoin que le jour où son écrit sortira dans une page à lui.
- **La clé du radar n'est pas celle du site.** `radar.json` écrit `starwars` et
  `marvel` là où le dépôt dit `sw` et `mcu`, et The Walking Dead s'y appelle
  `twd` quand sa route est `walkingdead`. La table `RADAR` part donc du dernier
  segment de l'URL, qui est le nom de la route — et c'est ce qui fait que le
  Dossier s'y désigne par `star-wars`, ses deux routes finissant par là. Un
  univers absent de la table n'a pas d'encart : **Dragon Age et DC Animation ne
  sont pas au radar**, et c'est délibéré. Un dixième univers s'y pose le jour où
  le radar le suit, pas avant.
- **Assassin's Creed est dans la table et n'affiche rien**, exactement comme sa
  colonne au radar : ses sept œuvres annoncées sont toutes sans date. L'encart
  paraîtra tout seul le jour où une date tombera, sans rien à rebrancher.
- **`iso()`, `titreDe()` et `dateDe()` sont celles d'`e-a-venir.html`, à
  l'identique.** Chaque langue coupe à sa propre date — `date_sort` est la
  sortie américaine, `date_sort_fr` la française —, et deux lectures qui
  divergeraient donneraient deux dates pour une même sortie. Le compte à rebours
  suit la même règle : « J‑3 » en français, « D‑3 » en anglais, et le mot
  (« AUJOURD’HUI », « DEMAIN ») prend la classe `mot` qui le resserre, comme au
  radar.
- **Le fetch part tout de suite, pas après `load`.** Sur ces pages le premier
  rendu arrive bien après le script — 3 452 ms contre 1 233 —, donc l'encart est
  en place avant que l'écran s'allume : `layout-shift` mesuré à 0. Différé, il
  serait arrivé après coup et aurait poussé toute la page vers le bas. Il est
  lu en `no-cache`, comme « À venir » : le radar est régénéré chaque nuit.
- **Rien ne paraît si quoi que ce soit manque** — pas de radar, pas d'univers,
  rien à venir. Un encart qui annonce son propre échec sur une page qui n'a rien
  demandé vaut moins que pas d'encart. Vérifié : l'accueil, « À venir », les
  Nouveautés, la liste des Dossiers et le Dossier n'en portent aucun.

Sous 560 px la ligne se plie en trois rangs — libellé et compte à rebours, puis
le titre sur sa ligne entière, puis la date et le lien. Les `order` ne sont pas
une précaution : sans eux le compte à rebours se retrouvait entre le libellé et
le titre. Mesuré à 375 px : 335 × 129 px, aucun débordement.

### La recherche, depuis l'accueil

Posée le 6 septembre 2026, dans `e-app.js` comme les quatre conforts et
l'encart. **Chaque page cherchait dans la sienne, et rien ne cherchait dans les
autres** : qui arrive en se demandant où se place *Andor*, *Le Cycle de Kyoshi*
ou *Arkham Origins* devait deviner l'univers, ouvrir la page, puis y chercher —
trois gestes pour une question qui en vaut un.

Un champ entre « Continuer » et la sélection des univers, un panneau de
résultats groupés par univers avec leur encre, et l'index de `recherche.mjs`
derrière. **Pas une ligne dans `e-accueil.html`** — donc rien à traduire dans
`traduire-pages.mjs` et rien de plus à apparier pour `py sync.py check`, la
raison qui vaut déjà pour « Tout exporter ». L'accueil se reconnaît à
`.slot[data-u]`.

Cinq choses à savoir :

- **Le bloc n'est pas dans le héros, et il ne peut pas y être.** `.attract`
  porte `overflow:hidden` pour ses plans et son halftone : le panneau y serait
  coupé net. L'ordre où il tombe dit d'ailleurs le bon parcours — on reprend,
  sinon on cherche, sinon on parcourt.
- **`padding-top`, jamais `padding:26px 0 0`.** Le bloc porte la classe `wrap`,
  qui pose `padding:0 20px` ; la forme courte écrite dans `e-app.js` passe après
  elle et remet les côtés à zéro. Le champ se collait aux deux bords sur un
  téléphone, seul bloc de la page dans ce cas. Et le panneau, absolu, se cale
  sur la boîte de **padding** du conteneur, pas sur son contenu : `left:0` le
  rendait 20 px plus large que le champ de chaque côté.
- **La ponctuation ne doit pas faire échouer la recherche.** « shield » ne
  trouve pas « S.H.I.E.L.D. » par sous-chaîne : chaque titre porte aussi une
  forme compacte, sans accent ni ponctuation, et c'est le dernier recours du
  classement. Les deux formes sont calculées une fois au chargement de l'index —
  les refaire à chaque frappe, c'est 1 463 `normalize()` par lettre. Mesuré à
  **2,1 ms par frappe**.
- **À score égal, l'ordre de l'index, jamais la longueur du titre.** Un tri par
  longueur avait l'air plus fin et rendait les huit jeux Arkham dans le désordre
  — VR, City, Shadow, Asylum — là où l'ordre de lecture est précisément ce que
  le site a à dire. Le score suffit à faire passer « Andor » devant « Rogue
  One : Cassian Andor ».
- **`overscroll-behavior:contain` sur le panneau.** Sans lui, la molette arrivée
  au bout de la liste continuait dans la page derrière, et on perdait le panneau
  qu'on était en train de lire. Un panneau qui tient en entier dans sa hauteur
  n'est pas scrollable et laisse passer la molette — c'est le comportement
  attendu, pas le même défaut.
- **Rien ne s'ouvre si l'index manque.** Un champ de recherche qui ne cherche
  pas vaut moins que pas de champ.

### Un titre d'origine se trouve dans les deux langues

Posé le 10 octobre 2026, demandé par Niko le jour où *Avatar : Seven Havens*
a pris son titre français (« Les Sept Refuges ») : **tout titre doit rester
trouvable, quelle que soit la langue de la page.**

- **L'index porte l'autre titre en sixième place**, quand il diffère
  (`recherche.mjs`, apparié par `id` avec les données de l'autre langue) :
  708 œuvres sur 1 567, +5 Ko brotli. Deux titres qui ne diffèrent que par
  la graphie n'y sont pas. Les identifiants ne bougent pas, donc l'empreinte
  du lien de transfert non plus.
- **Sur l'accueil**, le titre de la page passe d'abord ; celui de l'autre
  langue ne compte que s'il fait mieux, et le résultat l'affiche alors en
  petit à côté — sans quoi « seven havens » rendrait un titre où le mot ne
  paraît pas.
- **Dans les treize pages**, la ligne de filtre consulte `window.CG_ALT`
  après son propre titre. `e-app.js` le remplit au premier focus de `#q`,
  depuis le même `/search-<langue>.json`, et rejoue la frappe à son arrivée.
  Star Trek et The Walking Dead mettent en cache leur champ de recherche
  (`e._h`) : il se recalcule quand `CG_ALT` arrive (`e._a`). **Une page
  neuve reprend cette ligne** — sans elle sa recherche marche, mais dans une
  seule langue, et rien ne le dit.

**Et « Updated · <mois> <année> » est un gabarit dans cinq chaînes
inversées** (Assassin's Creed, DC Animation, Jurassic World, The Witcher,
Resident Evil). Au lexique, la phrase se retrouvait par la première page
portant le même mois ; quand Avatar est passé à octobre, il ne restait que
le Dossier, qui écrit « À jour · », et les cinq pages perdaient leur « Mis
à jour · » au premier passage de leur chaîne. **Changer le mois d'une page
peut changer le lexique des autres** : relire le diff des `e-*` après un
passage de chaîne inversée.

### L'import Letterboxd, posé le 13 novembre 2026

Bouton « Importer Letterboxd » du bloc « Toutes vos timelines » de l'accueil
(`e-app.js`, bloc juste après celui-ci). On dépose l'export Letterboxd (.zip, ou
`watched.csv`) ; il est lu dans le navigateur, sans bibliothèque (zip par
`DecompressionStream`), la liste reconnue s'affiche par univers, et rien n'est
coché sans validation. La coche va dans la clé de l'univers (`CLES`, recopie de
`UNIVERS`), le jour du visionnage dans `cg-dates` s'il n'y en avait pas ; les
seconds parcours suivent au chargement par `bootBridge`.

**L'appariement vient de `/films.json`**, écrit par `_proto/films.mjs` à la
publication : chaque entrée de découverte `media:"movie"` avec un identifiant
TMDB, son année et ses titres TMDB (anglais, original, variantes US/GB) plus les
deux de nos données, normalisés. Reconnu = même titre normalisé et année à un an
près. Les réponses TMDB sont gardées dans **`_proto/films-cache.json`**
(versionné) : un film neuf est demandé à la publication suivante, avec la clé
publique des données, et reste hors de l'import si TMDB ne répond pas — le bilan
le dit. `node _proto/films.mjs` remplit le cache seul.

### L'import Trakt, posé le 28 novembre 2026

Demandé par Niko : Letterboxd ne connaît que les films, le gros du site est fait de
séries. Bouton « Importer Trakt » à côté de Letterboxd, **dans la même fenêtre**
(`e-app.js`, même bloc, `SRC` vaut `lb` ou `tk`). On dépose l'export Trakt (.zip ou
ses .json, plusieurs à la fois) ; les fichiers sont **reconnus à leur forme, pas à leur
nom** — `watched-shows` (série + saisons), historique (`episode` + `watched_at`),
`watched-movies` ; notes, watchlist et collection n'ont pas de date de visionnage et
n'entrent pas. TV Time a fermé : pas d'import pour lui.

- **Les films** s'apparient par identifiant TMDB dans `/films.json`, date du premier
  visionnage.
- **Les séries** passent par **`/series.json`** (`_proto/series.mjs`, à la publication) :
  pour chaque bloc de découverte `media:"tv"`, les épisodes TMDB qu'il tient, en
  plages `[saison, de, à]`. Les plages sont celles de `detailler-sortie.mjs` (sous-items,
  `season`, `plages` et `saisons` d'`UNIVERS`, épisodes doubles par `doubles`) ; un bloc
  qui ne nomme rien tient toute la série, ou le dernier épisode quand ses frères nomment
  leurs saisons (l'épilogue de Rebels). **Seuls les épisodes déjà sortis comptent.**
  Cache versionné `_proto/series-cache.json` ; une saison sortie il y a moins de soixante
  jours ou sans date est redemandée. `node _proto/series.mjs` le remplit seul.
- **Un bloc entièrement vu est coché d'office** (date = dernier épisode vu), **un bloc
  entamé est proposé décoché** avec « en cours · 5 / 10 épisodes ».
- Cinq blocs n'ont pas d'épisodes chez TMDB (trois webséries TWD, *Lineage* et
  *Ascendance* d'AC, fiches de film rangées en `tv`) : ils restent hors de l'import.
- Le chemin du menu Trakt (« Settings → Data → Export ») est écrit d'après l'API, **pas
  vérifié sur un compte** : à corriger dans `T.tk.aide` (et ES/PT) s'il diffère.

### Ce qu'entend un lecteur d'écran, posé le 28 novembre 2026

Audit d'accessibilité demandé par Niko, sur la page Star Wars puis vérifié en ordre de
sortie. Ce qui tenait déjà : aucun élément interactif sans nom, aucune image sans `alt`,
lien d'évitement, repères `header`/`nav`/`main`/`footer`, un h1, cases annoncées
« Marquer « … » comme vu » (`role="checkbox"`), contour doré `:focus-visible` global,
`aria-expanded` et `aria-pressed` posés, `prefers-reduced-motion` respecté. Les
contrastes relevés sous 4,5 sont des pastilles sur encre d'ère, à la marge.

Corrigé dans `e-app.js` (bloc « CE QU'ENTEND UN LECTEUR D'ÉCRAN », un
`MutationObserver` sur `#timeline` repasse à chaque redessin) :
- **le bouton d'une carte se nomme par son h3** (`aria-labelledby`) : il était annoncé
  titre, type, titre, durée — l'`alt` de la vignette puis le h3. Le niveau, que seule
  l'icône disait, passe en description (`aria-describedby`, span `.cg-sr`) avec les
  pastilles, la date et la durée ;
- **une station du plan se nomme « titre, N arrêts »** (le `<small>` collait au titre),
  et son focus prend le contour doré au lieu du seul agrandissement.

**Reste, et c'est un chantier de gabarit** : le h3 d'une œuvre est *dans* le bouton
`.bu-head`. Un lecteur d'écran aplatit le contenu d'un bouton, donc les 63 titres ne sont
pas navigables comme titres (touche H). La forme juste est `<h3><button>…</button></h3>`,
à poser dans `row()` des seize sources, avec une passe CSS : à décider avec Niko.

### « Que regarder avant… », une page par grosse sortie, posée le 28 novembre 2026

Demandé par Niko pour *Avengers: Doomsday*, « et on fera ça pour chaque grosse sortie ».
`_proto/avant.mjs` écrit, à la publication, `/what-to-watch-before-avengers-doomsday`,
`/fr/que-regarder-avant-avengers-doomsday`, `/es/que-ver-antes-de-avengers-doomsday` et
`/pt/o-que-assistir-antes-de-vingadores-doomsday`, à l'habillage des fiches (textes des
quatre langues dans le fichier, hors chaînes de traduction), plus un bandeau statique sur
les quatre accueils, avant `<section class="lines" id="uni">`, qui s'efface seul `apres`
jours après la sortie. Les pages entrent au plan du site (`AVANT_PLAN` de `publier.mjs`).

- **Une sortie de plus = une entrée dans `SORTIES`** : dates par langue (TMDB
  `release_dates`, type 3 : FR, Brésil et Amérique latine le 16/12, US et Espagne le 18),
  URL, titre local (PT : *Vingadores*), liste officielle par identifiants.
- **Quatre parcours, l'officiel en tête** (choix de Niko) : la liste de Marvel (15 titres,
  publiée en août 2026) **remise dans l'ordre du guide**, c'est l'angle que Marvel n'a pas ;
  puis **la spéciale Chronologeek** (`chronologeek` de `SORTIES`, 34 titres choisis par Niko (39, puis 34 le même jour pour finir à 5 h par jour)
  le 30 novembre 2026, à la place des seuls films, eux aussi remis dans l'ordre du guide),
  la saga (essentiels depuis la Phase IV) et tous les essentiels, calculés depuis les données.
- **La vidéo** d'annonce est `node _proto/sortie.mjs avant-doomsday` : elle dit que la page
  propose quatre parcours **sans en dérouler un seul** (aucun titre à l'écran), demandée par
  Niko le 30 novembre 2026 ; ses chiffres viennent de `trajets()` d'`avant.mjs`. X-Men, X2, Deadpool et Logan sont dans la saga et dans tous les essentiels (`plus` de `SORTIES`) ; la case « voie X-Men » a été retirée le 30 novembre 2026, à la demande de Niko. Le
  rythme (1 à 5 h par jour) dit si l'on finit à temps.
- **Le parcours officiel est rendu dans le HTML**, avec un `ItemList` : les autres sont
  dans le JSON `AV` de la page.
- Ce module ne connaît que Marvel (`DONNEES`, `saga`, `voie.special`) : un autre univers
  demandera de généraliser ces trois points.
- **La vidéo** : `node _proto/video.mjs mcu --total 60 --ids <ids> --sel "THE 15 TO WATCH
  BEFORE DOOMSDAY" --nom doomsday`. `--ids` garde ces entrées et les renumérote, et la case
  du milieu de l'accroche dit alors les heures de visionnage, pas le total de la page.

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

### La FAQ de l'accueil, posée le 29 novembre 2026

Demandée par Niko, qui a donné les trois premières questions (premier visionnage /
revisionnage, « canon », les médias qui manquent) ; les neuf autres et toutes les
réponses sont de moi, validées par Niko à l'écran. `_proto/faq-accueil.mjs` porte les
quatre langues (hors chaînes de traduction), et `publier.mjs` l'écrit dans le HTML des
quatre accueils, juste avant `<section class="duo">` (Dossiers et « Toutes vos
timelines »), avec un `FAQPage`. Des `<details>` natifs, pas de JS. **Une réponse
décrit le site** (import, synchro, réglages, ordre de sortie) : à relire quand l'une de
ces fonctions change.

### Intégrer une ligne ailleurs, posé le 28 novembre 2026

Demandé par Niko. Bouton « Intégrer » dans le panneau de la barre du bas des seize
timelines (après « Imprimer », bloc « INTÉGRER LA LIGNE AILLEURS » de `e-app.js`) : il
donne le code à coller sur un blog, un wiki ou un forum, **une iframe et, en dessous,
un lien en clair vers la timeline** — c'est ce lien qui sert le référencement, une
iframe seule ne vaut presque rien. Parcours (si la page a `[data-parcours="release"]`),
niveau, thème et langue se règlent dans la fenêtre, avec un aperçu ; par défaut, le
parcours affiché et la langue de la page. Le lien sous l'iframe parle la langue du
widget (`CREDIT`, quatre langues écrites hors des bascules `FR ?`). Le Dossier n'en a
pas (pas de `.lv`).

- **Les widgets sont `/embed/<langue>/<route>`**, 64 pages écrites par
  `_proto/embed.mjs` à la publication (dossier vidé puis réécrit) : autonomes, sans
  `app.js` ni service worker ni GoatCounter, les arrêts en JSON dans la page, dessinés
  selon `?o=release`, `?n=must|important`, `?theme=clair`. `noindex`, canonique sur la
  timeline. Une œuvre ajoutée paraît dans tous les widgets déjà collés.
- Encres des stations relues dans la page publiée (`--eraN`), branches des réseaux à
  l'encre de leur groupe (`CG.groups`), code de ligne `CODES` de `reglages.mjs`
  (exporté pour l'occasion). Un univers neuf y entre seul s'il est dans `SOURCES` et
  `CODES` ; la publication signale moins de 64 widgets.

### Le récap de l'année, posé le 13 novembre 2026

Une bande « Votre année 2026 » sous le duo Dossiers / « Toutes vos timelines » de
l'accueil (`e-app.js`, bloc « LE RÉCAP DE L'ANNÉE »), qui ne paraît que s'il y a
une coche datée ; « Voir mon récap » ouvre le détail (par univers, mois par mois,
par nature, première et dernière, mois le plus chargé, sélecteur d'année) et
l'image 1080 × 1350 en aplats. Il lit `cg-dates`, croisé avec l'union de toutes
les clés `cg-proto-*` (une date dont la coche est partie ne compte pas), et
**`/recap.json`** (`_proto/recap.mjs`, à la publication) : univers, nature et
minutes de chaque identifiant, seconds parcours compris — un morceau sans `rt`
prend la part de chaque bloc couvert, un bloc partagé comptant à moitié. Les
titres viennent de `/search-<langue>.json`. Les ajouts `p-` n'y sont pas.

### Le vote pour la prochaine ligne, posé le 13 novembre 2026

Bouton « Voter pour la prochaine ligne » à côté de « Suggérer une timeline », sur la
case « Lignes en chantier » de l'accueil (`e-app.js`, bloc « LE VOTE »). Onze
candidats choisis par Niko, dans `CANDIDATS` :
Stargate, Gears of War, Mass Effect, Donjons & Dragons,
Terminator, Avatar (les films de Cameron), Pokémon, Dragons, Runeterra (League of Legends), Indiana Jones (les deux le 6 décembre 2026), Pixar Theory
(clé `pixar`, le 14 décembre 2026, même libellé dans les quatre langues). Borderlands en est
sorti à sa publication, le 16 novembre 2026, Zelda le 24, God of War le 6 décembre et Alien / Predator le 13 : **un univers publié
quitte le vote**.
**La clé d'un
candidat ne bouge plus une fois des votes reçus** : c'est l'événement GoatCounter
`vote-<clé>`. Un vote par candidat et par navigateur (`cg-votes`), plusieurs
candidats permis, pas de retrait. **Résultats publics**, choix de Niko, lus sur
`https://arcanerval.goatcounter.com/counter/vote-<clé>.json` — ce point répond 403
tant que l'option « Allow adding visitor counts on your website » n'est pas cochée
dans les réglages GoatCounter ; la liste reste alors sans chiffres.

### La synchro Google Drive, posée le 14 novembre 2026

Bouton « Google Drive » du bloc « Toutes vos timelines » de l'accueil (`e-app.js`, dans
`demarre()` du bloc d'export, après l'import par fichier). Le visiteur range sa
progression dans **un fichier `chronologeek.json` de son propre Drive** : rien n'est
stocké chez nous. Portée `drive.file` (non sensible : l'appli ne voit que ses
fichiers), jeton par Google Identity Services, script de Google chargé au survol ou
au clic du bouton seulement. **Un bouton, jamais en arrière-plan** : sans geste du
visiteur, la fenêtre de Google serait bloquée. **La fusion est une union**
(`union()`, exposée en `window.CG_DRIVE_UNION` pour la vérifier sans compte) : une
coche faite d'un côté reste — une coche retirée revient donc si l'autre appareil l'a
encore, le moindre défaut —, ajouts réunis par identifiant (l'appareil gagne), dates
les plus récentes, réglages de l'appareil. Puis réécriture du fichier, et
rechargement par `applique()` si Drive apportait du neuf. **`DRIVE_ID`** porte l'identifiant OAuth du projet Google Cloud de Niko (posé le 14 novembre
2026, public par nature ; vide, le bouton se cache). Origines autorisées :
`https://chronologeek.app` et `http://localhost:8951`. **Jamais le code secret
(`GOCSPX-…`)** : un site sans serveur n'en a pas l'usage. **Le navigateur intégré de
l'appli n'ouvre pas les fenêtres de Google** : la synchro se teste dans un vrai
navigateur. Une fenêtre bloquée ou fermée a son propre message, distinct du refus.

### La politique de confidentialité, posée le 14 novembre 2026

`/fr/confidentialite` et `/privacy`, écrites par `_proto/confidentialite.mjs` à la
publication, à l'habillage des fiches d'œuvres (menu, pied, `/works/fiche.css`).
Demandée par Niko, et exigée par Google pour passer l'identifiant OAuth de la synchro
Drive en production. **Le lien est dans le pied de page seulement** (liste « Plus »,
après « Contact », posé par `publier.mjs` étape 7 bis — la publication signale une
page où il n'a pas pu se poser), **jamais au menu du haut**, choix de Niko.

**Le texte dit ce que le site fait vraiment**, d'après l'inventaire des adresses que le
code appelle : stockage local seulement, GoatCounter sans cookie ni IP conservée,
GitHub Pages, TMDB / JustWatch / RAWG / Open Library appelés par le navigateur,
YouTube en lien seulement, Google Drive en `drive.file` avec la mention « utilisation
limitée » des API Google. **Un service ajouté au site (API, script, police) se déclare
dans ce fichier**, sans quoi la page ment sans que rien ne le dise. Le même jour, la
page d'erreur a cessé de demander ses polices à Google Fonts (`POLICES` d'
`erreur404.mjs`) : c'était la seule page du site à le faire.

### Trois canaux de plus, posés le 27 septembre 2026

Tous dans `e-app.js`, bilingues par `documentElement.lang`, et sans une ligne
dans les protos — donc rien à traduire ni à apparier.

**Le lien de transfert**, sur l'accueil, à côté de « Tout exporter ». Même
contenu que le fichier, serré (listes d'identifiants, clés d'une lettre),
passé par `CompressionStream('deflate-raw')` puis en base64 d'URL, posé dans
le fragment : `/#import=z…`. **Le fragment ne part jamais au serveur** — ni
GitHub, ni GoatCounter : c'est ce qui permet de transporter une progression
sans compte. Un QR code l'accompagne toujours ; l'encodeur est écrit dans le
bloc, mode octet, niveaux M puis L, vérifié contre zxing de la version 1 à la
40. Il grandit avec sa version — trois pixels par module, 200 à 520 px — et
passe au-dessus du lien quand il dépasse 240.

**Une coche vaut un bit.** En toutes lettres, huit cents coches faisaient un
lien de six mille signes, au-delà de ce qu'un QR code porte : le code
disparaissait sur l'ordinateur, là où l'on suit le plus d'univers et d'où
l'on scanne avec son téléphone — premier signalement de Niko, le jour même.
Les identifiants de `/search-*.json`, triés par univers, donnent un rang à
chaque œuvre ; 949 coches tiennent en 400 signes, un code en version 17. Ce
que l'index ne connaît pas (`p-`, entrées de second parcours) reste en clair.
Le lien porte une empreinte de la liste : **un lien créé avant une
publication qui ajoute une œuvre est refusé**, avec la raison, plutôt que
relu de travers.

- **Arriver par le lien ne remplace rien sans le demander** : le panneau
  s'ouvre sur « Ce lien apporte N univers… » et attend « Remplacer ici ».
  Le fragment est retiré avant le rechargement, sans quoi la question
  reviendrait.
- **Le champ « Collez un lien » est la vraie réponse pour l'iPhone** : un
  lien ouvert depuis l'application installée s'ouvre dans Safari, dont le
  stockage est distinct. On copie le lien, on le colle dans l'app.
- **Les images des ajouts ne voyagent pas** : elles feraient passer le lien
  de deux mille signes à cinquante mille. La fusion (`fusionne(…, true)`)
  garde alors l'image déjà présente plutôt que de l'effacer.

**L'agenda du radar.** `radar.py` écrit chaque nuit dix-huit fichiers
iCalendar dans `/agenda/` — `fr.ics`, `en.ics` et un par univers suivi —, et
`radar.yml` les commite avec `radar.json`. `py radar.py --ics` les refait
depuis le `radar.json` en place, sans réseau. La page « À venir » donne trois
façons de s'abonner : `webcal://` (Apple, Outlook), `cid=` chez Google, et
l'adresse à copier. **Un lien `https://` vers le `.ics` serait un import, pas
un abonnement** : les sorties suivantes n'arriveraient jamais.

Seules les dates au jour entrent ; la langue choisit la date (sortie
française ou américaine) comme sur la page ; l'UID ne porte pas la date, donc
une sortie repoussée déplace son événement au lieu d'en créer un second ; et
`DTSTAMP` est une constante, sans quoi les dix-huit fichiers changeraient
chaque nuit et le radar commiterait pour rien.

**La carte de progression**, bouton « Partager » du panneau de la barre du
bas, sur les douze timelines et le Dossier. Un canvas de 1200 × 630 : la
bannière de `.attract` sous un voile, le nom du h1, le décompte et le temps
restant **lus dans le HUD**, le mot « terminés » / « terminées » repris de
son libellé, et la dernière entrée cochée. Rien n'est recalculé. Le nombre de
badges n'y est pas : les pages ne le calculent qu'à l'ouverture de leur
boîte. Feuille de partage native sur téléphone, téléchargement ailleurs.

**L'affiche de la ligne**, posée le 14 novembre 2026 : bouton « Affiche » à côté de
« Partager » dans le panneau de la barre du bas (treize timelines et Dossier), bloc
juste après la carte de partage dans `e-app.js`, qui lui prête `window.CG_CARTE` (nom,
fond, chargement, code de ligne). Toute la ligne en JPEG 2 400 px de large : en-tête
au décor du premier écran, puis chaque station (`.era-sec`, encre `--era`), chaque
colonne de réseau (`.col`, `--br`) et chaque arrêt coché ou non, relus dans la page,
donc dans le parcours affiché. Une à six colonnes pour approcher le format A ; au-delà
l'affiche s'allonge (Dossier : 2 400 × 5 452). Un titre répété reçoit son premier
sous-titre, et le nom de la franchise en tête de titre tombe (`PREFIXE`). Le parcours affiché est écrit en haut à droite, dans un cartouche : c'est le texte du bouton enfoncé de la bascule (`.par` ou `.ln-go`, `aria-pressed="true"`) — « Je découvre », « Ordre de sortie », ou la ligne choisie chez DC et DC Animation —, demandé par Niko ; rien sur une page à un seul parcours. Le plan
général du réseau (n° 7) a été essayé en maquette le même jour et écarté par Niko :
il redisait les cartes de l'accueil. Ne pas le reproposer.

**La version imprimable**, posée le 14 novembre 2026 : une feuille `@media print` dans
`e-app.js` (bloc « LA VERSION IMPRIMABLE », chaîne exposée en `window.CG_IMPRIME`
pour la vérifier à l'écran), donc Ctrl+P comme le bouton « Imprimer » du panneau
donnent une checklist noir sur blanc : en-tête (univers, parcours, décompte,
adresse, `.cg-imp` posé au `beforeprint`), stations en titre, une ligne par arrêt
— case, arrêt, date, type, titre, sous-titres — sur deux colonnes. Tout en
`!important`, et **la règle de masquage en dernier** : `.wrap` plus haut
réaffichait le billet. **La carte passe en flex** : un `<button>` ne se met jamais
vraiment `inline` dans Chrome, et l'heure, le type et le titre partaient sur trois
lignes. `.rv` est forcé visible, et `.col[hidden]` aussi : toutes les lignes d'un
réseau s'impriment.

## Le plan de métro, publié le 28 septembre 2026

L'accueil et la page Star Wars sont passés au design « ligne de métro ».
**Les maquettes ne sont plus la source** : `maquette-accueil-train*.html` et
`maquette-starwars-train.html` ont été recopiées dans `e-accueil.html` et
`e-starwars.html`, et c'est là qu'on édite désormais. Les dix autres pages
gardent l'ancien menu et l'ancien pied de page.

- **L'anglais de l'accueil est celui de la maquette anglaise validée par
  Niko**, reporté dans `TRADUCTIONS` de `traduire-pages.mjs` ; celui de la
  page Star Wars y est écrit dans le même registre. Une phrase écrite exacte
  l'emporte maintenant sur le lexique qui ne la connaît qu'à la casse près —
  sans ça, « septembre 2026 » sortait « september 2026 ».
- **Les tables `U` et `E` du plan sont bilingues**, en `i18n-off`, et le
  script choisit la langue à l'exécution. **`E` se recalcule à la
  publication** (`decomptes.mjs`), comme « 79 stations, 1 029 arrêts » de
  l'accroche : noms et comptes depuis les données, dates gardées.
- **Un grand nombre `<b>1 028</b>` passe en `<b>1,028</b>`** côté anglais
  (`traduire-pages.mjs`, avant la traduction) : sans lettre, le lexique ne le
  voit pas.
- **Resident Evil comptait zéro sur l'accueil depuis sa publication** :
  `read()` lisait `cg-proto-residentevil`, sa clé est `cg-proto-re`. Corrigé
  dans la même table de correspondance que Star Trek et DC Animation.
- `cablage.mjs` vérifie `U` (nom de la barre de reprise) et `E` (stations du
  plan) à la place de l'ancienne table `NAMES`.

**Trois écrans communs ont suivi le même jour**, au même dessin :

- **L'écran d'arrivée** (`publier.mjs`) : les cases sont devenues une ligne
  de métro — douze arrêts vides qui prennent leur encre au passage d'un
  train doré, la voie se colorant derrière lui — et la phrase se lit sous
  un « Prochain départ » / « Now departing » (`BOOT_DEPART`). Le fondu des
  vignettes ne change pas. Le train part avec la planche (`boot-img`) :
  `--t` vaut `(n-1) × BOOT_PAS`, et l'arrêt k s'allume à k × P, l'instant
  où le train l'atteint.
- **Les deux barres du bas** (`e-app.js`) partagent une seule forme,
  `cgBillet()` : filet aux douze encres, billet papier à souche dorée
  encochée. Kickers « Voyager hors ligne » et « Consigne ». Pas d'ombre sur
  le billet : le `mask` des encoches la découperait.
- **Le dialogue de parcours** (cinq sources : `e-starwars`, `e-marvel`,
  `e-avatar`, `en-dragonage`, `en-jurassic`) : bandeau « Choisissez votre
  voie » à l'encre de l'univers, un rond de ligne numéroté par voie. Les
  libellés ajoutés sont en CSS (`content`) avec leur version
  `html[lang=en]`, jamais au lexique. Même correctif pour les voies du
  bandeau Star Wars, qui disaient « Voie » en anglais.

**Retouches du même soir, demandées par Niko** — pour Star Wars et pour
toute page « ligne de métro » à venir :

- **La colonne horaire est une colonne de la bulle**, plus un morceau du
  bouton : `row()` pose `.bu-time` avant `.bu-head`, et `.bu-card` est une
  grille. Les pointillés descendent jusqu'en bas quelle que soit la hauteur,
  la date et l'arrêt se centrent dans la hauteur. Fiche ouverte, l'arrêt
  reste en face de la date : le script pose `--mid` sur la ligne. Un clic
  sur la date ouvre toujours la fiche (renvoyé au bouton).
- **La fiche TMDB prend toute la largeur, collée à gauche**, et sur
  téléphone l'affiche flotte : le texte à côté, puis dessous.
- **L'affiche se cale en haut** de la bulle : centrée, elle descendait dès
  que le titre passait sur deux lignes. Sur téléphone la date se centre
  dans son bandeau — à droite, elle passait sous le lien de partage.
- **« Départ » se cale par la droite** du plan, à distance fixe de la voie :
  « Departure » passait sous le premier arrêt. L'accroche s'élargit à
  800 px pour tenir sa première phrase sur une ligne.
- **« terminés » est masqué dans la barre du bas des treize pages** par
  `#hud-btn>b+.lbl{display:none}`, posé dans les sources. La carte de
  partage ne le lit plus depuis qu'elle est un billet ; le retirer du DOM
  est possible, à condition de vérifier qu'aucun `querySelector('.lbl')`
  ne tombe alors sur « Restant ».
- **Les positions de la ligne se lisent dans la mise en page**
  (`offsetTop`), jamais par `getBoundingClientRect` : les bulles arrivent
  avec un glissement (`.rv`), et une mesure prise pendant qu'il court
  décalait tout d'une vingtaine de pixels.

**Troisième passe, même soir :**

- **La ligne est un seul trait SVG** (`.ln-svg`, fonction `rail()` du
  script de la ligne), tracé d'arrêt en arrêt dans l'ordre de la page ;
  `#timeline::before/::after` ne s'affichent plus. Le parcouru est le même
  tracé coupé par `stroke-dasharray` à la hauteur du train. C'est ce qui a
  réglé les raccords des voies déviées : deux lignes superposées plus des
  aiguillages dessinés en CSS laissaient des trous à chaque essai.
- **Une image par ère**, choisie par Niko, dans `images/` à 1920 px au plus
  en WebP (ses originaux `.jpg` restent à côté, non versionnés). Table
  `ARTS` de la page, par rang et par parcours ; une ère sans image reprend
  la vignette de sa première œuvre essentielle. **À faire pour chaque page
  qui passe au plan de métro.**
- **Le plan du haut ne porte pas les années de l'ordre de sortie**
  (`nom()` coupe « · 1977-1983 ») ; sur téléphone ses stations passent aux
  deux tiers et `padding-left` revient à 8 px.
- **Le train de « Vous en êtes là » roule dans le sens de la marche**
  (tourné de 90°). Sur téléphone l'arrêt reste à gauche du bandeau, la
  date au milieu, et le lien de partage remonte à 4 px.
- **La carte de partage est un billet** (`e-app.js`, les treize pages) :
  souche à l'encre de l'univers avec le code de ligne (`.t-stub`, sinon les
  initiales) et le parcouru, filet aux douze encres, plan de la ligne avec
  ses stations et le train, trois cases, code-barres. Le fond vient de
  `.ln-bg` ou des plans de `.attract`.

**Marvel est publié au plan de métro le même soir** : la maquette a été
recopiée dans `e-marvel.html`, qui est désormais la source, et supprimée. Ses
trois phrases propres (« Plan de la ligne Marvel », « Fin de la ligne
Marvel · », « Ligne Marvel terminée ») et « Embranchement » sont dans
`TRADUCTIONS` de `traduire-pages.mjs`.

**Les animations de l'accueil, posées sur les deux pages** : le plan du haut
se dessine au premier affichage (`.ln-map.go`, stations allumées à `--d`,
proportionnel à leur place), des impulsions filent sur son parcouru
(`.lm-fill::after`) ; la ligne verticale se dessine à mesure qu'on descend
(`vue()`, jamais plus bas que ce qu'on a vu, jamais effacée en remontant),
ses impulsions (`.ln-svg .p`) courent jusqu'au train, et le train émet son
onde. `prefers-reduced-motion` coupe tout et dessine la ligne entière.
**Le plan du haut n'a plus un point par œuvre** — sur Marvel ils se
touchaient ; les stations suffisent.

**DC est publié au plan de métro le 28 septembre 2026**, et c'est un
**réseau**, pas une ligne : chaque branche est une ligne à sa couleur et à son
code (SUP, BAT, ARW, DCEU, ELS, DCU — table `CODES`, par rang de bande), une
zone à plusieurs colonnes est une station de correspondance, l'événement
majeur un nœud rouge « Toutes lignes ». `e-dc.html` est la source ; son
générateur (scratchpad `dc2.py`) repart d'une copie d'avant la bascule et ne
doit plus tourner.

- **Une ligne à la fois, à toutes les largeurs.** Deux essais écartés le même
  jour : les onglets seuls cachaient le parallélisme sur PC, et les colonnes
  côte à côte avec un train par voie ont été jugées trop chargées — ne pas les
  reproposer. Le parallélisme est dit par le **tableau des départs** en tête
  de chaque correspondance (une carte par ligne : code, années, décompte,
  jauge), qui commande l'onglet du même rang ; la barre compacte des onglets,
  centrée, ne paraît qu'une fois le tableau sorti de l'écran. `MOB` vaut donc
  `all` et la borne de 1440 px de la section suivante ne joue plus.
- **Au bout de chaque ligne, ses correspondances** et « Continuer vers » la
  station suivante ; les codes du plan du haut mènent à leur ligne.
- **« Plus de retour en arrière » est rappelé avant l'événement** pour toutes
  les lignes (`.sep-fin`), et se tait quand l'Arrowverse est affiché : il y
  est déjà à sa place, avant les épisodes du crossover.
- **Le train du plan roule sur la ligne suivie** — l'onglet affiché dans la
  zone où l'on a changé de ligne en dernier ; au changement, il revient au
  nœud de la station puis repart sur la nouvelle voie.
- **Le trait vertical prend la couleur de la ligne qu'il traverse**, par un
  dégradé à paliers francs.
- **Les têtes de colonne ne sont plus des `<header>`.** DC visait
  `body>header` pour les épargner, et cette règle battait celles du menu de
  l'accueil : la barre du haut restait tassée à gauche.

**Avatar Legends est publié au plan de métro le 28 septembre 2026**, même
gabarit que Marvel : `e-avatar.html` est la source, la maquette est
supprimée. Code de ligne **AV**. Les trois Livres portent « Guerre de Cent
Ans » en sous-titre de plaque (la saga de Marvel), à la place de l'ancien
chapeau `.epoch` ; les encres d'ère restent celles de `ENCRE`. Pas de table
`RT` : ni « Trajet restant » dans la bande, ni « de trajet » sur les plaques.
Neuf images d'ère, une par station, dans `ARTS` pour les deux parcours.

**Star Trek est publié au plan de métro le 29 septembre 2026**, et c'est la
première page métro dont la source est **anglaise** : la maquette a été bâtie
sur `en-startrek.html` avec le gabarit métro anglais de Marvel publié, puis
recopiée dans `en-startrek.html`, et le français descend comme toujours par
`traduire-startrek.mjs` — les textes du gabarit y sont retrouvés dans la paire
`e-marvel` / `en-marvel`, les trois phrases propres sont dans
`traductions-startrek.mjs`. Code de ligne **ST**.

- **Le 21e siècle n'a qu'un bandeau** : sa plaque n'a ni décompte ni
  correspondances, et il ne se pose pas sur le plan du haut (une station sans
  arrêt se compte au rang de l'arrêt qui la suit).
- **Les bandeaux de spoil sont dans la colonne des bulles**, hors ligne : la
  voie passe à côté sans s'y arrêter.
- **Le plan du haut est à échelle mixte** (`ech()`, demandée par Niko) : la
  moitié de la place à parts égales entre stations, l'autre au prorata des
  arrêts. Le 24e siècle porte 206 arrêts sur 248, et au seul prorata les
  quatre derniers siècles s'empilaient dans les 3 % de droite. Le train, le
  parcouru et les stations de la barre du bas suivent la même échelle. À
  reprendre sur une autre page si une ère y écrase les autres.
- **Images locales, posées dans les données** : `art` des huit ères
  (`21century.webp` … `43century.webp`) et `img` des 248 entrées (27
  vignettes, une par œuvre) dans `data-startrek-en.js` — plus une seule URL
  TMDB. Pas de table `ARTS` : les données portaient déjà `art`.
- **`body>header` est devenu `header`**, comme chez DC : il battait le CSS du
  menu de l'accueil.

**The Walking Dead est publié au plan de métro le 29 septembre 2026**, sur
le modèle de Star Trek : source anglaise, `en-twd.html` repris de la maquette
bâtie sur le gabarit métro anglais de Marvel, français tiré par
`traduire-twd.mjs` ; les quatre phrases propres sont dans
`traductions-twd.mjs`. Code de ligne **TWD**, quatorze stations, et chaque
plaque dit « PHASE N / 14 », l'intitulé du document de Niko. Le plan du haut
est à **échelle mixte** (`ech()`), les phases 10 à 13 n'ayant qu'un arrêt
chacune. Les niveaux passent dans les pastilles de la carte, comme chez
Marvel ; le badge VO reste, en français seulement. **Images locales, posées
dans les données** : `art` des quatorze phases et `img` des 44 entrées
(Flight 462 garde la sienne) dans `data-twd-en.js` — plus une URL TMDB.
Quand Niko dépose un `.webp` puis un `.jpg` du même nom, le `.jpg` est son
recadrage et l'emporte ; l'ancien part dans `images/originaux/`.

**Dragon Age est publié au plan de métro le 29 septembre 2026**, sur le
modèle de The Walking Dead : source anglaise, `en-dragonage.html` repris de la
maquette bâtie sur le gabarit métro anglais de Marvel, français tiré par
`traduire-dragonage.mjs` ; les phrases métro et le code de plaque sont dans
`traductions-dragonage.mjs`. Code de ligne **DA**, cinq stations « PHASE N / 5 ».
C'est la première page métro d'une source anglaise **à deux parcours** :
la bascule « First time / Playing again » passe dans `.ln-go`, sous le plan,
comme chez Marvel, et le script de la page n'a pas bougé. Pas de table `RT` :
ni « Trajet restant » dans la bande, ni « de trajet » sur les plaques. Pas
d'échelle mixte, les phases sont équilibrées. **Images d'ère posées dans les
données** (`art`) — fifthblight, kirkwall, magetemplarwar, inquisitionera,
dreadwolf — et valables pour les deux parcours, le rejeu reprenant les ères par
leur rang.

**Assassin's Creed est publié au plan de métro le 29 septembre 2026**, sur le
modèle de Dragon Age : source anglaise, `en-assassinscreed.html` repris de la
maquette bâtie sur le gabarit métro anglais de Marvel, français tiré par
`traduire-assassinscreed.mjs` ; les phrases métro et le code de plaque sont
dans `traductions-assassinscreed.mjs`. Code de ligne **AC**, sept stations
« SAGA N / 7 », un seul parcours. **Les deux dates passent dans la colonne
horaire** : le présent en grand et en or, les souvenirs dans leur cadre rouge
juste dessous — la disposition de l'année de sortie chez Marvel, à l'encre
`--memory`. Sans présent, rien ne s'écrit à sa place, et sur téléphone le
cadre se recentre (`.bu-n+.mem`). Plan du haut à **échelle mixte**
(`ech()`) : Altaïr n'a que trois arrêts, les deux dernières sagas sept et
quatre. Pas de table `RT`. **Images de saga posées dans les données**
(`art`) — altair, ezio, kenway, helixsaga, laylahassan, animushub,
assassinstroughhistory. Ses générateurs d'origine ont été **supprimés le
26 octobre 2026** — voir « Les générateurs supprimés ».

**Les générateurs supprimés, le 26 octobre 2026.** `construire-assassinscreed.mjs`,
`construire-page-assassinscreed.mjs`, `construire-dragonage.py`,
`construire-page-dragonage.py`, `construire-twd.py`, `construire-residentevil.mjs`,
leurs trois aides (`descriptions-assassinscreed.py`, `descriptions-dragonage.py`,
`visuels-assassinscreed.py`) et leurs JSON (`desc-*.json`,
`visuels-assassinscreed.json`) ont bâti les données et les pages au départ ; leurs
documents sources ne sont plus dans le dépôt, et leurs sorties ont été retouchées
à la main une vingtaine de fois depuis — relancés, ils les auraient écrasées.
Les sources sont désormais les `data-*-en.js` et `en-*.html` eux-mêmes. Partis
le même jour : `verif-liens.py`, `verif-textes.py` et `verif-textes-dossier.py`,
qui comparaient à la prod d'avant la refonte et ne rendaient plus que de faux
échecs — `verifier.mjs` tient les liens et les ressources. Comme `dossier.py` et
`construire-avatar.mjs`, **ne pas les rétablir depuis l'historique git**.
`construire-bladerunner.mjs` reste : c'est toujours la source de Blade Runner.

**DC Animation est publié au plan de métro le 30 septembre 2026**, et c'est
un **réseau**, comme DC : `en-dcanimation.html` a été repris du réseau DC
publié (`en-dc.html`), avec les écarts qui séparaient les deux pages, et le
français descend par `traduire-dcanimation.mjs` ; les phrases du réseau sont
dans `traductions-dcanimation.mjs`. Une seule correspondance, trois lignes
**DCAU / DCAMU / ARK** (code d'univers DCA).

- **Trois univers indépendants, pas trois lignes parallèles** — tranché par
  Niko. Les voies du plan du haut ne se rejoignent pas : chacune finit à son
  **terminus**, bordé de son encre, une seule étiquette sur la voie du
  milieu. Le tableau des départs dit « Choose your line » et rien de plus, et
  l'accroche « three independent universes ». Ne pas y remettre le
  parallélisme de DC.
- **New 52 et Tomorrowverse sont des sous-stations** du DCAMU (`.sep-row.sub`,
  « Continuity »), pas des signaux rouges, et pas de rappel en fin de zone.
  Tomorrowverse est marquée d'un anneau sur la voie du plan.
- **Une seule station** : sous le plan, le prochain arrêt plutôt que
  « Terminus » dès le départ.
- **Vignettes locales, dans les données** : 79 des 80 `img` pointent
  `/images/*.webp` (fichiers de Niko, ≤ 760 px) ; seul *Nightwing and Robin*
  garde son image TMDB, faute de fichier.

**Jurassic World est publié au plan de métro le 30 septembre 2026**, sur le
modèle de Dragon Age : source anglaise, `en-jurassic.html` repris de la
maquette bâtie sur le gabarit métro anglais de Marvel, français tiré par
`traduire-jurassic.mjs` ; les phrases métro sont dans `traductions-jurassic.mjs`.
Code de ligne **JW**, quatre stations « Era N / 4 », deux parcours (la bascule
dans `.ln-go`), et la table `RT` : « Trajet restant » dans la bande, « de
trajet » sur les plaques. Pas d'échelle mixte. **Images posées dans les
données** : `art` des quatre ères et `img` des treize entrées dans
`data-jurassic-en.js` — plus une URL TMDB ni Penguin. `eraArt()` lit `era.art`
d'abord, et `resolve()` reporte `art` : sans lui le rewatch perdait ses images.
`ingenislands.webp` est recadré dans le fichier (ciel retiré), pas par un
`background-position` propre à une plaque.

**The Witcher est publié au plan de métro le 30 septembre 2026**, et c'est
un **réseau**, comme DC Animation : `en-witcher.html` a été repris du réseau
DC Animation publié, avec les écarts qui séparaient les deux pages, et le
français descend par `traduire-witcher.mjs` ; les phrases du réseau sont dans
`traductions-witcher.mjs`. Une correspondance, deux lignes **SAP / CDPR**
(code d'univers TW), un terminus par voie : les livres et les jeux sont deux
canons, pas deux lignes parallèles — l'accroche dit « deux chronologies
indépendantes ». Pas de table `RT`. Badge VO sur les quatorze comics sans
édition française. Pas encore d'image de station : `ARTS` reprend la
bannière `witcher.webp`.

**Resident Evil est publié au plan de métro le 30 septembre 2026**, sur le
modèle d'Assassin's Creed, sur lequel il avait été bâti : `en-residentevil.html`
est repris de la page AC métro publiée, avec les écarts qui séparaient les deux
pages, et le français descend par `traduire-residentevil.mjs` ; les phrases
métro sont dans `traductions-residentevil.mjs`. Code de ligne **RE**, quatre
stations « PHASE N / 4 », un seul parcours. **Une seule date dans la colonne
horaire**, l'année dans le monde : pas de cadre « Souvenirs ». Pas d'échelle
mixte (9/5/9/7), pas de table `RT`. **Images de phase posées dans les données**
(`art`) — raccooncity, afterumbrella, bioterrorism, backtohorror.

**« À venir » est publié au plan de métro le 30 septembre 2026.** La ligne
y est le temps : le train est à aujourd'hui, chaque mois est une station
(plaque « Station N / M », correspondances = codes d'univers avec leur
décompte, éventail d'affiches TMDB w185, masqué sur téléphone), chaque sortie
un arrêt plein à l'encre de son univers — rien ne s'y coche —, avec son
horaire en diodes et son compte à rebours en afficheur. Plan du haut : un mois
par station, l'année à chaque changement. Tableau des départs, billet
« Prochain départ » à cheval (une souche par sortie du même jour), fond du
premier écran = affiche du prochain départ. `e-a-venir.html` est la source,
toujours française ; ses phrases neuves sont dans `TRADUCTIONS` de
`traduire-pages.mjs`. Deux points de tuyauterie :

- **`<span class="fx" hidden>` en bas du premier écran est l'ancre de
  l'agenda** : `e-app.js` pose « Les sorties dans votre agenda » juste après
  `.fx` (sinon après `.dek`), et la place réservée par `publier.mjs` est en
  fin de `.attract .wrap`. Sans l'ancre, l'agenda se glissait entre
  l'accroche et le plan, et poussait tout le premier écran.
- **Les douze univers sont dans l'accroche et dans les filtres**, suivis ou
  non par le radar — décision de Niko du même jour : aucun univers n'est
  officiellement terminé. Un univers sans sortie garde son bouton, en
  pointillés, avec « 0 ». Ça remplace, pour l'accroche de la page, la règle
  de « Ce qui reste à faire » qui n'énumérait que les univers suivis. Les
  `ogTitle` et `desc` de `seo.json` n'ont pas bougé. **`UNIS` de l'agenda
  (`e-app.js`) reste à huit** : Dragon Age, DC Animation, Jurassic World et
  Resident Evil y entrent le jour où le radar leur trouve une sortie.

**« Nouveautés » est publié au plan de métro le 30 septembre 2026**, sur
le modèle d'« À venir ». La ligne **remonte le temps** : le train est à
aujourd'hui, chaque mois du journal est une station, et le fond sans date
(« Et avant ça ») devient la station « Terminus · Aux origines », plaque en
tirets et anneau sur le plan — le dépliant des mois anciens a disparu, tout
est sur la ligne. Une timeline ou un Dossier ouvert est un **nœud de
correspondance** (arrêt plein cerclé de papier, horaire = code de ligne et
« Ouverture », vignette = la bannière de l'univers sur l'accueil, table
`BANNIERE`) ; un média ajouté est un arrêt (horaire = sa date dans le monde
et son code). Billet « Dernier ajout » à cheval, tableau (changements,
ouvertures, arrêts ajoutés, mois). `e-nouveautes.html` est la source,
toujours française ; ses phrases neuves sont dans `TRADUCTIONS` et
`EXPRESSIONS` de `traduire-pages.mjs`. `#log` et `#tag-t` restent : le
premier porte la place réservée par `publier.mjs`, le second fait poser la
ligne du flux RSS par `e-app.js`.

**« Dossiers » est publié au plan de métro le 30 septembre 2026**, sur le
modèle de « Nouveautés ». Un Dossier est une ligne de correspondance : le plan
du haut est la ligne *Dossier Star Wars*, sept stations en noms courts (table
`E` bilingue, en `i18n-off`, noms courts écrits à la main, **comptes
recalculés à la publication** comme ceux de l'accueil), à **échelle mixte** (la Rébellion porte
295 arrêts sur 536), terminus en anneau, train à `cg-train` (`dossier-star-wars`
en proto, `star-wars` en ligne) sinon au décompte. Tableau, billet à cheval
(« Premier départ » / « Prochain départ »), deux tuiles de l'accueil — la
seconde en chantier, voie en tirets — et « Composition de la rame ». La page
garde `.slot[data-u="dossier-sw"]`, donc le bloc « Tout exporter » de
`e-app.js` s'y pose, comme avant. `e-dossiers.html` est la source ; ses
phrases neuves sont dans `TRADUCTIONS` de `traduire-pages.mjs`.

**Le Dossier Star Wars est publié au plan de métro le même jour.** Son
gabarit est celui de `e-starwars.html` (plan, billet, ligne SVG, barre du
bas sans badges), son script de ligne rejoué à **échelle mixte** ; son moteur
reste le sien, mais pose chaque lecture au format d'un arrêt (`.bu`) : case,
horaire « Arrêt 001 » et date, nature en couleur, VO, note — ni vignette ni
fiche, et le titre reste un span, pas un h3. Les 63 repères écran sont des
**correspondances « SW »** posées sur la voie (`.scr`), hors ligne et hors
compte. Une image par station : `highrepublic.webp` (déposée par Niko) puis
les ères de la timeline Star Wars. « Star Wars » ne se coupe jamais dans le
titre (`.nw`). `e-dossier-star-wars.html` est la source.

**Le billet est à cheval sur le filet blanc du premier écran**, comme celui
de l'accueil, depuis le 29 septembre 2026, sur les cinq pages métro (demandé
par Niko). Il est sorti de `.ln-hero` — qui rogne son fond flouté par
`overflow:hidden` — dans un `<div class="wrap ticket-row">` posé juste après,
à `margin-top:-34px` ; le premier écran garde en bas la place de sa moitié
(`section.ln-hero>.wrap`, 66 px, 56 sur téléphone — le sélecteur plus lourd
bat la règle mobile écrite plus bas). Les voies du parcours restent dans le
premier écran. Une page métro à venir le pose au même endroit.

**Le train est partout à la dernière case cochée**, depuis le 29 septembre
2026, sur signalement de Niko : l'intro suivait la dernière case cochée, la
barre du bas et l'accueil le décompte, et des cases éparpillées donnaient
trois trains à trois endroits. C'est la règle de « Reprendre » et de « Vous
en êtes là ». La barre du bas et son remplissage (`#k-fill`) se posent dans
`dessine()` des sept pages métro, après `tally()`, qui écrit encore le
décompte. **L'accueil n'a pas l'ordre des œuvres** : `e-app.js` laisse la
position de chaque page dans `cg-train` (part de la ligne, clé = la route),
et l'accueil retombe sur le décompte tant que la page n'a pas été revue.
Le nombre affiché, lui, reste le décompte.

**Les étiquettes du plan du haut prennent des étages** (`etage()`, même
jour, sur les quatre pages métro) : deux rangs ne suffisaient pas quand
trois stations se suivent de près, et les noms se recouvraient sur
tablette. Chacune va au premier étage libre, son côté d'abord, et le plan
grandit d'autant ; mesuré par `offsetLeft`, les stations arrivant avec une
animation d'échelle.

**Une ligne terminée se voit, depuis le 1er octobre 2026** (demandé par Niko).
Sur les treize pages à timeline, le billet du premier écran passe à l'or, son
« Terminus atteint » devient un tampon rouge et la souche prend une coche ; la
barre du bas passe en jauge dorée animée, et la pastille « Ligne terminée »
remplace le libellé du temps restant (sa coche seule sous 480 px, sinon la barre
passait sur deux lignes). **Tout est dans `e-app.js`**, classe `cg-fini` sur
`<html>`, décidée par `#k-on` contre `#k-tot` du HUD — rien dans les protos. Le
tampon ne tombe qu'au passage, quand la dernière case se coche (`cg-fini-go`).

**Les cartes de l'accueil portent leur départ, leur terminus et un wagon**,
même jour : la première et la dernière station de `E`, avec leur date quand elle
porte un chiffre (« ??? » de Star Trek écarté), et le wagon à la place du train
du plan (`cg-train`), au dessin du train du site — sans roues. DC Animation et
The Witcher disent « Réseau · 3 / 2 lignes indépendantes » à la place (`INDEP`) :
un départ et un terminus y feraient croire qu'on passe d'un univers à l'autre.
Ligne finie : bord doré, « Terminus atteint ». Les
libellés sont dans `BOUTS`, en `i18n-off`.

Marvel ajoute **la voie des autres univers** : une œuvre `dim` roule sur une voie
parallèle qui se détache à 45° avant la première d'une série et rejoint la
ligne après la dernière (`dev-a` / `dev-z` posées au rendu). La ligne
principale n'existe pas le long de la déviation — le trait unique dévie
à 45° et revient, dans la couleur de la ligne : la déviation se suffit à
elle-même.

### Un véhicule par univers, posé le 13 novembre 2026

Le train doré devient le véhicule de l'univers sur le plan du haut (`.lm-train`), la
barre du bas (`.hud-train`) et « Vous en êtes là » (`.rows>.ici::before`), depuis le
bloc « UN VÉHICULE PAR UNIVERS » en tête de `e-app.js` (table `VEHICULES`, par
route). **Ce sont les silhouettes fournies par Niko**, un dessin de mémoire ne
ressemblant pas : `images/vehicules/*.webp`, tournées nez vers la droite, la coque
à l'or (#f0c97c), les détails **comblés à l'encre** (#131215) — Niko ne veut pas voir
à travers —, et **un contour à l'encre de 5 px cuit dans l'image** (≈ 1,5 px à l'écran :
sans lui le véhicule disparaissait sur le terminus blanc ; un `drop-shadow` CSS est
interdit par les aplats), 250 × 146 px au plus. **Tous à la même surface**
(`taille(aire, lmax, hmax)`), pas dans la même boîte : un porte-avions y tombait à
15 px de haut. **Le véhicule est un `<span class="veh">`, jamais un `<i>`** : la règle
`.hud .bar i` des pages (la jauge, `scaleX(0)`) l'écrasait, et la barre du bas n'avait
plus de véhicule, sans un mot. Le script de conversion n'est pas versionné ; il
détecte le fond, comble les trous, met la coque en or, tourne nez à droite. Faucon (Star Wars et Dossier), Batmobile (DC),
Appa, Enterprise, camping-car (TWD), griffon (Dragon Age), Jeep (Jurassic), Ablette
(The Witcher), hélicoptère (Resident Evil), Spinner, un porte-avions vu de trois quarts avant (Monsterverse ; l'Argo de Monarch a été essayée et écartée par Niko le même jour), remonté d'un quart de sa hauteur (`dy`, quatrième argument de `v()`) pour que sa coque, pas sa tour, soit sur la ligne — le décalage se fait dans le repère de l'image, donc il vaut aussi pour la ligne verticale,
héliporteur du S.H.I.E.L.D. (Marvel), aigle (Assassin's Creed) ; DC Animation reprend
la Batmobile, choix de Niko ; God of War a la barque de Kratos et Atreus (6 décembre 2026). Jamais d'image filigranée ou payante. La carte de
partage et les wagons de l'accueil gardent le train.

## Les aplats, posés le 12 novembre 2026

Niko trouvait le site trop « codé par une IA ». Testé sur une maquette de la
page Star Wars : le plan imprimé calé à gauche, les badges en tampons, en
plaques émaillées ou en billets, et un haut de page « affiche » ont été
**refusés** ; la hiérarchie de la liste par niveau, d'abord laissée de côté, est posée
le 13 novembre 2026 (voir plus bas). Sa décision : « on va juste tout passer en plat ». Ne pas
reproposer les pistes refusées.

**Ce que « plat » veut dire, sur tout le site** : aucune lueur (ni
`text-shadow`, ni ombre floue `0 0 Npx`, ni `drop-shadow`), aucun flou (ni
`backdrop-filter`, ni image floutée sous le premier écran), ni trame de
diodes (`--led` n'existe plus), ni dégradé décoratif, ni onde « ping » ou
impulsion animée sur les voies ; des coins à 3 px au plus. Une seule ombre
reste permise : décalée et dure (`3px 3px 0`), au survol d'une carte et sur
les billets. Les dégradés à paliers francs qui **dessinent** quelque chose
restent — l'horloge de `.dur`, les fenêtres du train, le filet des encres,
les encoches des billets (`mask`), les rayures « en chantier », le dégradé
SVG de la voie DC. Les ronds restent ronds (`50%`, et les pastilles dont le
rayon vaut la demi-hauteur). **Le flou de l'anti-spoil** (`reglages.mjs`)
n'est pas une lueur : il cache, il reste.

Où ça vit :

- **Dans chaque source, sans exception** : les règles ont été retirées en
  place (lueurs, flous, diodes, rayons), puis un bloc **« les aplats »**
  est posé à la fin du `<style>` de tête des dix-neuf sources — mêmes
  lignes partout : `--ink:#131215`, `--plaque:#1c1b20`,
  `--plaque2:#26252b`, `--rest:#3b3a41`, le voile uni du premier écran
  (`.ln-bg` net sous `rgba(19,18,21,.8)`), le tableau des départs en aplat,
  la plaque de station (aplat `--era` à gauche, image nette à droite
  derrière un filet papier, en bandeau au-dessus sur téléphone — par
  `:has(>.stn-img)`, À venir et Nouveautés n'ayant pas d'image), la carte
  d'œuvre (`--plaque`, horaire `--plaque2`, bordure transparente — elle
  garde sa place pour l'éclair de saut d'ancre). **Une page neuve recopie
  ce bloc.**
- **`e-app.js`** : ses chaînes CSS ont suivi (billet doré de la ligne
  terminée en aplat sans reflet, jauge dorée fixe, encart « prochaine
  sortie » en aplat, trait des réglages uni, carte de partage sans halo).
- **`publier.mjs`** (écran d'arrivée sans halo), **`oeuvres.mjs`** (premier
  écran des fiches net), **`erreur404.mjs`** (coins).

Un nouveau composant se pose donc sans `box-shadow:0 0`, sans `blur`, sans
`border-radius` au-delà de 3 px : rien ne le contrôle à la publication, et
une lueur ajoutée ne casse rien — elle se voit seulement.

**L'accueil a suivi le même jour** (« piste A », choisie par Niko sur trois
maquettes). Le premier écran **garde ses images qui défilent** — demandé
par Niko ; la pastille blanche du titre devient un texte doré, et l'étiquette
« Nexus » passe en coins de 3 px. Les cartes : image en couleurs franches,
filet de 5 px à l'encre de la ligne dessous, **code et nom sortis de
l'image** dans un `<span class="tl-hd">` posé juste après `.tl-img`, sur
l'aplat `--plaque`. Grille à 4 colonnes, 3 sous 1080 px, 1 sous 720 px ; la
case « en chantier » prend deux colonnes et ferme la dernière rangée.
Écartées le même jour : **l'index des lignes en rangées serrées** et **trois
têtes de ligne en grand au-dessus de l'index**, ainsi que le premier écran
sans images. Ne pas les reproposer.

**La hiérarchie de la liste, posée le 13 novembre 2026**, demandée par Niko : la
taille de la carte suit le niveau. Essentiel : vignette 210 px, titre 29 px,
horaire sur plaque blanche ; important : 176 px, titre 24 ; optionnel : ligne
serrée, fond effacé, vignette 132 px, titre 20 (Niko voulait qu'il garde son
image). **L'écart a été resserré deux fois le 22 novembre 2026**, à sa demande
(c'était 236 / 150 / 96 et 33 / 22 / 17). Un changement ici touche aussi les
pages espagnoles et portugaises : relancer `moteur-es.mjs` et `moteur-pt.mjs`
avant de publier. Tout est dans un bloc
synchrone en tête de `e-app.js`, lu par `:has()` sur le `.lv` que les treize pages
posent déjà dans `.bu-tags` — rien dans les gabarits. `cg-niv` n'est posé que si la
timeline porte un `.lv` : le Dossier reste tel quel. Les cartes
compactes des réglages l'emportent (leurs règles sont en `!important`).

## Les images

**Une vignette d'entrée porte le titre de son œuvre en `alt`**, depuis le
5 septembre 2026 — `alt="'+esc(e.title)+'"` dans le gabarit de `row()`, la même
fonction que le h3 juste à côté, et elle échappe bien `&`, `<`, `>` et `"`. Le
gabarit posait un `alt=""` explicite : soixante-quatre images sur soixante-cinq
n'avaient donc aucun nom sur la page Star Wars, ni pour Google Images ni pour un
lecteur d'écran, qui annonçait soixante-deux fois « image ».

**Deux images gardent leur `alt=""`, et c'est juste** : les deux WebP du bouton
« remonter en haut » sont décoratives et vivent dans un bouton qui porte déjà son
`aria-label`. Une image neuve suit l'une ou l'autre règle selon qu'elle nomme
quelque chose ou qu'elle décore.

**Les vignettes du journal ont suivi le 9 septembre 2026**, et elles montrent
que la règle se tranche image par image, pas gabarit par gabarit. `.vig img`
sortait avec un `alt=""` sur les dix cartes ; il porte maintenant le titre —
mais **seulement quand la vignette est celle de l'œuvre** (`e.img`). Les trois
cartes sans visuel propre retombent sur `DOSS[e.uni]`, la bannière du Dossier
de l'univers : celle-là ne montre pas l'œuvre, elle dit d'où l'entrée vient.
Lui prêter le titre serait faux, et le titre est de toute façon la ligne d'à
côté — `alt=""` y est la bonne réponse. Sept vignettes nommées, trois muettes.

**Les 147 vignettes DC sont locales depuis le 28 septembre 2026**, déposées par
Niko : `img` de `_proto/data-dc.js` pointe `/images/<œuvre>.webp`, apparié par
identifiant TMDB, plus aucune URL TMDB. Quatre WebP arrivés trop grands ont été
réduits à 760 px, leurs originaux gardés dans `images/originaux/`, non versionné.
Le même jour, les Terres : le DCEU passe à `TERRE-TUD13` (`EARTH-TUD13` dans
`TRADUCTIONS`), l'Arrowverse d'avant l'événement à `TERRE-1` ; après
l'événement il reste sur la `TERRE-PRIME`. L'accroche (« la Terre-Prime et la
Terre-1 ») et la FAQ de Man of Steel sont des textes de Niko et n'ont pas bougé.

**Il n'y a pas de `width`/`height` sur les vignettes, et il n'en faut pas** :
`.bu-fig` fixe 128×72 en CSS avec `object-fit:cover`, donc la place est réservée
avant le chargement et rien ne se décale. Ne pas les ajouter en croyant régler un
CLS qui n'existe pas.

**Tout est en WebP, à quatre fois la taille où l'image s'affiche.** Le 14 août 2026,
`images/` pesait 25 Mo pour 207 fichiers, dont **20,8 Mo de vignettes d'entrée** :
`.bu-fig` les rend dans une case de **190 px de large**, et `thelegendofkorra.png`
arrivait en 3840×2160. Les données, elles, tiennent en 17 Ko compressés — le poids
du site n'a jamais été là.

Les largeurs, toutes plafonnées à la taille native (on n'agrandit jamais) :

| ce que c'est | affiché à | fichier |
|---|---|---|
| vignette d'entrée (`img` des `data-*.js`) | 190 px | **760 px** |
| bannière, carte d'accueil, image de partage | 1 240 px | **1 920 px** |
| bouton « remonter en haut » | 96 à 217 px | 400 à 900 px |
| `icon-192`, `icon-512`, `icon-maskable-512` | — | **restent en PNG** |

Les trois icônes sont celles du manifeste PWA : il les déclare en `image/png`, et
elles ne se convertissent pas.

**Neuf univers sur dix ont deux WebP dans `images/` pour leur bouton
« remonter en haut »** — DC Animation reprend le bat-signal de DC — les deux
logos de Jurassic Park et Jurassic World (`jurassic1.webp` au repos,
`jurassic2.webp` au survol, 384×286 sur une même toile ; le premier arrivait
en SVG et a été rendu au navigateur, faute de convertisseur sur la machine), Grogu, Miss Minutes, Appa, le bat-signal, le delta de Starfleet, le
soleil de la Chantrie (`da1.webp` / `da2.webp`, 384×384), l'insigne des Assassins
(`actop1.webp` / `actop2.webp`, 384×384 — grisé au repos, doré et brisé au
survol), et Rick Grimes
depuis le 17 août 2026 : assis le revolver contre l'épaule
(`twd1.webp`), en joue au survol (`twd2.webp`). Un chapeau de shérif dessiné en
SVG en ligne a tenu la place une journée — plus léger, sans source à trouver,
sans personnage — mais deux photos disent la série mieux qu'une silhouette. Le
sélecteur du CSS est redevenu `#totop img` seul, comme sur les cinq autres pages.

**Ces deux-là partagent une seule toile, 360×480.** C'est la règle du calage dans
l'image, celle que les deux fichiers de Star Trek avaient enfreinte : la source du
survol faisait exactement la moitié de l'autre, l'autre a été réduite de moitié,
et rien n'a été agrandi. Une image portrait rendue dans le carré de 96 px par
`object-fit:contain` occupe 72×96 : 360×480 est bien la règle du ×4.

**Un cutout PNG se réduit en alpha prémultiplié, jamais autrement.** Les pixels
transparents de `twd1` portaient du blanc en RGB ; un rééchantillonnage naïf mêle
ce blanc aux bords et cerne le personnage d'un halo clair, très visible sur le
fond sombre de la page. Multiplier RGB par alpha avant le redimensionnement, puis
diviser après, l'enlève entièrement.

Trois choses apprises en le faisant :

- **Un WebP déjà à la bonne taille ne se retouche pas.** Le ré-encoder dégrade
  l'image pour rien, et le premier passage a fait *grossir* `autresunivers.webp` de
  322 à 392 Ko. Le script ne touche un WebP que s'il doit le réduire.
- **Le renommage traverse toute la chaîne.** 59 fichiers ont changé d'extension,
  soit 318 références dans les protos source, `seo.json` et la spec d'Avatar —
  `img` étant un champ technique, `traduire.mjs` le recopie tel quel et l'anglais
  suit. Une référence oubliée ne lève rien : l'image manque, c'est tout.
- **Le contrôle se fait au navigateur, pas au disque.** La moitié des visuels sont
  posés par le JS au chargement et n'apparaissent nulle part dans le HTML :
  `document.images` avec `naturalWidth === 0` est ce qui dit qu'une image est morte.

Le script de conversion n'est pas versionné — il ne resservira pas tel quel. Ce qui
compte est la règle : **une image neuve se pose déjà à sa taille d'affichage ×4, en
WebP.** Une capture de 4 000 px déposée dans `images/` annule le travail sans que
rien ne le signale.

## Niveaux d'importance

`level:"must"` (⭐), `level:"important"` (🚨), `level:"bonus"` (rien).
DC et Avatar écrivent `imp` là où Star Wars et Marvel écrivent `important` : un
parseur doit accepter les deux.
Répartitions actuelles :
Star Wars 78 (9 must / 41 important / 28 bonus), Marvel 123 (49 / 27 / 47),
DC 147 (117 imp / 30 bonus), Avatar 73 (19 / 18 / 36),
The Walking Dead 45 (29 must / 3 important / 13 bonus),
Dragon Age 44 (15 must / 10 important / 19 bonus),
Assassin's Creed 112 (34 must / 37 important / 41 bonus),
DC Animation 80 (61 must / 9 important / 10 bonus),
Jurassic World 13 (7 must / 2 important / 4 bonus) — films essentiels, séries
animées importantes, romans et court métrage optionnels : le texte de Niko
n'en posait aucun, la répartition est déduite de son repère « important to
the overall lore ».
Resident Evil 30 (14 must / 9 important / 7 bonus) — son document ne les pose
pas non plus, il dit seulement « all other medias are bonus content (some
important) ». Niko a tranché le détail le 24 septembre 2026 : les quatorze
jeux de la ligne principale en `must` ; les quatre films d'animation, la
série Infinite Darkness, les deux Outbreak et les deux Chronicles — qui
récapitulent ce qui a déjà été joué — en `important` ; le reste en `bonus`,
dont les deux démos, Beginning Hour et Maiden.
Blade Runner 18 (3 must / 4 important / 11 bonus) — les marques « E » et « I »
du document, le reste étant « bonus content ».
God of War 17 (6 must / 3 important / 8 bonus), *Sons of Sparta* en `bonus` (Niko).

**Star Trek a ses niveaux depuis le 13 novembre 2026**, donnés par Niko série par
série : essentiels The Original Series, The Next Generation, les films I à VI,
Generations, First Contact, Insurrection, Nemesis et Picard ; importants
Enterprise, Discovery, Strange New Worlds, Deep Space Nine et Voyager ; optionnels
Short Treks, The Animated Series, Lower Decks, Prodigy, les trois films Kelvin,
Section 31 et Starfleet Academy. 248 entrées : 52 / 175 / 21. Ils sont dans
`data-startrek-en.js`, et la page a reçu le filtre Niveau, les icônes et
`offLv` sur le modèle de The Walking Dead. Un parseur doit toujours accepter une
entrée sans niveau (les ajouts du visiteur, les notes).

## Pièges déjà rencontrés

- `const RT` au premier niveau d'un script **n'est pas** sur `window` : lire l'identifiant
  nu protégé par `typeof`, jamais `window.RT`.
- Un parseur d'entrées doit accepter la clé **avec et sans guillemets** : les pages
  d'avant écrivaient `{id:"sw-ep1"`, les données de la refonte sortent d'une
  sérialisation JSON et écrivent `{"id":"sw-ep1"`. Une seule des deux formes rend
  zéro entrée — sans erreur et sans message.
- Les apostrophes internes (`Propriété d'Ezra Bridger`) cassent un regex naïf :
  apparier la même quote.
- `crisis-start` est un `type:"separator"`, pas une entrée : DC compte 146 entrées
  et 147 identifiants. Ce n'est pas un manque.
- Wookieepedia : l'API `/api/v1` de Fandom renvoie 403, passer par l'API MediaWiki standard.
- TMDB : résoudre les identifiants de société dynamiquement, jamais en dur.
- OpenLibrary : espacer les requêtes de 350 ms, dédupliquer le cache, préférer les ISBN directs.
- Les émojis drapeaux ne s'affichent pas sur Windows : utiliser des SVG pour les
  sélecteurs de langue.
- `openpyxl` en `read_only` : vérifier la longueur des tuples, les lignes vides en
  renvoient des courts.
- Ne pas remettre l'échappatoire `showTypes.size===0` dans `applyFilters` : zéro type
  coché doit afficher zéro entrée, sinon décocher tout réaffiche toute la timeline.

## Registre et ponctuation, harmonisés le 30 septembre 2026

Relevés par un audit complet du site (36 pages × 5 largeurs, de 320 à
1 366 px). Trois règles, chacune tenue par la chaîne et non à la main :

- **Le site vouvoie, partout.** `CG.t` tutoyait encore (« Essaie une autre
  orthographe », « ta progression »), comme les descriptions SEO (« Coche ce
  que tu as complété », devenu « Cochez ce que vous avez fini » pour tenir
  sous 160 signes) et le h1 de l'accueil, devenu « Choisissez votre
  univers ». `REGISTRE` de `traduire-pages.mjs` reste : il sert à retrouver
  l'anglais de la prod, qui tutoyait. Les quatre libellés de `CG.t` ont leur
  anglais dans `TRADUCTIONS` de `traduire.mjs` — le témoin de fraîcheur
  l'écartait, la phrase française ayant bougé.
- **L'anglais ne met pas d'espace devant « : ? ! ».** `typoEn()` de
  `traduire.mjs` le retire à la sérialisation : 241 titres du Dossier, 44
  chez Avatar. Dans les sources anglaises, ça se corrige à la main — et la
  clé de `traductions-<u>.mjs` avec, sans quoi le français ne se retrouve
  plus.
- **Le français espace le deux-points, même dans un titre resté anglais**
  — « Dragon Age : Origins », comme « Star Trek : Voyager ».
  `_proto/typo-fr.mjs` l'applique à la sortie des chaînes inversées (TWD,
  Dragon Age, DC Animation, The Witcher) sur `title`, `desc`, `note(s)` et
  `intro`, et le Dossier a été corrigé dans sa source. Une chaîne inversée
  qui recopierait un deux-points collé l'importe : la brancher là.

**Le site parle à la première personne**, tranché par Niko le 29 novembre 2026 :
« je » quand c'est l'auteur ou le site qui parle (FAQ, confidentialité, page
Doomsday ; *I*, *yo*, *eu* dans les autres langues), jamais « nous ». Le « nous »
qui inclut le lecteur reste — « le one shot nous apprend », les « we will come
back to it » des guides de Niko. Un texte neuf écrit pour le site part au « je ».

Et le témoin de fraîcheur de `traduire.mjs` compare désormais **sans la
graphie** — espace du deux-points, apostrophe, casse : corriger
« Vader'S Castle » ne doit pas faire jeter l'anglais juste.

## Les textes de Niko

**Ne jamais réécrire ses textes.** Quand il fournit un texte, l'extraire mot pour mot
et vérifier par script que chaque fragment affiché existe à l'identique dans la source.
Reformuler, condenser ou « améliorer » sa prose est une erreur, pas une initiative.

Seules exceptions admises, et à signaler explicitement : les intitulés de structure
(titres de cartes, libellés de catégories) quand sa version en prose n'en a pas,
et la majuscule initiale quand on découpe une phrase.

**Les fautes d'orthographe se corrigent d'office**, tranché par Niko le
6 septembre 2026 : on corrige sans demander, et on le dit dans la réponse. Ce
n'est pas une réécriture — l'intention et les mots restent les siens, seule la
graphie est remise droite. Premier cas : « Reseting the time loop », l'une des
vingt phrases de l'écran d'arrivée, passée à « Resetting ». Cela ne s'étend ni
aux tournures, ni aux abréviations, ni au vocabulaire, qui restent intouchables.

## Un univers de plus : les points de câblage

**`node _proto/cablage.mjs` vérifie la liste ci-dessous, et `publier.mjs`
l'appelle avant d'écrire** : un univers à moitié câblé ne part pas en ligne.
Le script lit `ROUTES` comme source de vérité et ne connaît aucun univers par
son nom — un douzième est contrôlé le jour où il y entre, sans qu'on touche au
fichier. 264 points sur onze univers, et il sort en erreur avec la liste de ce
qui manque.

Trois pièges d'écriture rencontrés en l'écrivant, qui valent pour tout outil
qui relit le dépôt : le nom du fichier de données **ne se déduit pas** de celui
du proto (Star Wars s'appelle `data.js`, c'est `ASSETS` qui apparie) ; un
fichier de données expose **plusieurs noms** — `var DATA_DA` et
`window.DRAGONAGE` —, et il suffit qu'une table en connaisse un ; et
`stories.mjs` part des clés de `radar.json` (« starwars »), pas de celles du
dépôt (« sw »).


Relevé à la publication de The Witcher, le 20 septembre 2026, parce que
**deux points ont été trouvés après la mise en ligne, et qu'aucun des deux ne
lève d'erreur** — la barre de reprise de l'accueil affichait « undefined », et
le dialogue « Mes ajouts » ne s'ouvrait pas sur la page.

- **La chaîne** : `en-<u>.html` + `data-<u>-en.js` (ou les `e-*` si la source
  est française), `traduire-<u>.mjs`, `traductions-<u>.mjs`.
- **La publication** : `ROUTES` et `ASSETS` de `publier.mjs`, `seo.json`,
  `SOURCES` et la liste d'univers de `jsonld.mjs`, `PAGES` de `sync.py` avec
  `langue_source`, `PRECACHE` de `sw.js`, la couleur dans `recherche.mjs` et
  dans `erreur404.mjs`. Et `FRANCHISE` de `verifier-vf.mjs` si le nom de
  l'univers ne suffit pas à le trouver à la BnF — sans entrée, c'est ce nom
  qui sert ; la publication lance d'elle-même le contrôle des badges VO.
- **L'écran d'arrivée** : `BOOT_ENCRES`, `BOOT_PAS` et la vignette de plus dans
  `images/boot-univers.webp`.
- **`e-app.js`** : la table `UNIVERS` de l'export global, et `RADAR` pour
  l'encart « prochaine sortie » si le radar suit l'univers, et `SOURCES`
  pour la ligne « Sources » du dépliant des filtres, radar et Dossier compris (posée le 21 septembre
  2026 : une table par route, les noms propres ne se traduisent pas).
- **L'accueil** : la case, la variable CSS, le sous-titre, le HUD (total et
  « N univers »), le numéro de la case verrouillée — et **`NAMES`**, la table
  que lit la barre de reprise. C'est l'oubli du 20 septembre : la barre
  trouvait bien `cg_last`, elle n'avait pas de nom à mettre en face.
- **`e-perso.js`** : le nom du global dans `NOMS`. Sans lui, `D` reste `null`
  et « Mes ajouts » ne s'ouvre pas — l'autre oubli du même jour.
- **Les autres pages** : `UNI` et variable CSS dans `e-nouveautes.html` et
  `e-a-venir.html`, la nav des seize protos source (déroulant, tiroir, pied de
  page, mention légale), une carte dans `data-news.js` et sa traduction dans
  `traduire.mjs`.
- **L'ordre de sortie**, s'il l'a : `_proto/sorties/<u>.json`, l'entrée de
  `UNIVERS` dans `ordre-sortie.mjs`, puis `detailler-sortie.mjs <u>`.
- **Le radar**, s'il le suit : `UNIVERSES`, la source, `EXCLUDE` et
  `UNIVERS_TITRE` au besoin, puis l'accroche de « À venir » et le `seo.json` de
  la page — ces derniers seulement quand une sortie est datée. Et `UNIS` du
  bloc « Les sorties dans votre agenda » de `e-app.js`, sans quoi son agenda
  est écrit chaque nuit et personne ne peut s'y abonner.
- **La promo** : `video.mjs`, `carrousel.mjs` (deux tables), `stories.mjs`.
- **Les images** : bannière 1920, vignettes ×4, la paire du bouton « remonter
  en haut » sur une seule toile, la vignette de la planche d'arrivée.

## Ce qui reste à faire

- **Un constructeur de timeline**, idée de Niko le 1er septembre 2026, en
  réponse aux demandes de réordonnancement. Plutôt que de laisser bouger
  l'ordre des huit guides — ce que « Ce qui est tranché » écarte, les badges
  et les ères y tenant —, une page où le visiteur fait *sa* timeline : ses
  entrées, son ordre, ses repères, sans rien qui présuppose un travail
  éditorial derrière.

  Deux briques existent déjà. `e-perso.js` sait poser des entrées dans une
  structure d'ères avant le rendu, et le dialogue de `e-app.js` sait les
  saisir, image comprise, réduite dans le navigateur. Ce qui manque est la
  page elle-même, la création d'ères, et un moyen de sortir le résultat —
  un fichier JSON, faute de serveur pour le partager.

  Rien n'est commencé, et rien ne presse : la demande est venue une fois.
- ~~Monétisation~~ — **fait le 6 septembre 2026** : Niko a ouvert un Ko-fi, et
  la condition posée le 14 août est remplie. Voir « Soutenir le site » plus haut.
- **Le formulaire de contact envoie par `mailto:`, faute de serveur.** Le site est
  statique : personne ne peut recevoir un POST. Le vrai envoi demande un compte
  chez un passeur de formulaire (Formspree, Web3Forms — gratuits à ce volume) et
  sa clé ; seul le corps de `envoyer()`, dans `_proto/e-app.js`, change alors.
- **Un univers ajouté se met dans les textes, pas seulement dans le code.** Trois
  endroits énumèrent les univers : l'accroche de « À venir » (`.dek`), les deux
  `ogTitle` et les deux `desc` de `seo.json`, et le pied de page de toutes les
  pages. **Les deux premiers ne comptent que ce que le radar suit, pas ce que le
  site publie.** Dragon Age n'y est donc pas entré le 20 août 2026 : `radar.py`
  n'a pas de source pour les jeux, la colonne serait vide et l'accroche
  promettrait des sorties qui n'arriveront jamais. Le pied de page, lui, énumère
  bien les huit — c'est la liste des univers du site, pas celle du radar.
  **Assassin's Creed est le cas limite** : le radar le suit depuis le 25 août
  2026, mais ses sept œuvres annoncées sont toutes sans date. L'annoncer à
  l'accroche promettrait des sorties que la colonne ne montre pas. Il y entre —
  accroche, deux `ogTitle`, deux `desc` — le jour où une date tombe, pas avant. **Plus les deux `title` de `a-venir`** : ils portaient la même
  énumération et faisaient 103 signes rendus, quand Google en montre soixante —
  le nom du site, en fin de titre, était coupé sur les deux pages les plus
  souvent partagées. Ils s'arrêtent depuis le 18 août 2026 à « Star Wars,
  Marvel, DC », les six restant dans l'`ogTitle` et la description, où la
  longueur ne coûte rien. Un septième univers n'a donc plus à y entrer.
  Les trois portent Star Trek depuis le 13 août 2026 et The Walking Dead
  depuis le 16 ; pour Star Trek, les deux premiers y sont entrés avec deux mois
  de retard sur la page elle-même, parce que rien ne les relie à la liste des
  univers. La formule est la sienne, celle du pied de page : « Star Wars,
  Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age et
  Assassin's Creed ».
  L'accroche anglaise se tient dans `TRADUCTIONS` de `traduire-pages.mjs`, la
  prod n'ayant jamais porté cette phrase-là.

  Sur l'accueil, le HUD et « N univers · N au dossier » se recalculent à la
  publication (`decomptes.mjs`) ; le sous-titre (« Douze chronologies… ») et
  le numéro de la case verrouillée restent à la main. Huit univers plus elle font
  **neuf** cases dans une grille à deux colonnes : la case « Bientôt » tombe
  seule sur la dernière rangée, et `.slot.lock` prend alors la largeur entière
  parce qu'elle est sur un rang impair (`:nth-child(odd)`). À sept univers la
  rangée était pleine et la case gardait la taille des autres : la règle
  alterne d'un univers à l'autre, et c'est voulu. Ne pas remettre
  `grid-column:1/-1` en dur — au neuvième univers il laisserait un trou à
  droite de la huitième.
- Le mois « À jour · <mois> » des huit cases de l'accueil est écrit à la main,
  huit fois, dans `e-accueil.html` — et une neuvième dans `traduire-pages.mjs`
  quand le mois n'a pas d'homologue en prod. **Ce n'est pas une donnée calculée,
  et il ne faut pas l'automatiser** : il annonce la dernière mise à jour
  *éditoriale* de l'univers, ce que Niko sait et qu'aucun fichier ne dit — la
  date git d'un `data-*.js` bouge à la moindre correction globale (`legal3` a
  touché les sept le 18 août 2026 sans qu'une seule œuvre soit ajoutée). Il se
  met à jour à la main, à l'ajout d'un média, et il est dans la checklist. **Une
  correction ou un oubli rattrapé ne le fait pas bouger.**
  Ce qui a été corrigé le 18 août, c'est l'anglais : trois cases disaient
  « Updated » et trois « Up to date ». Les neuf portent maintenant « Updated · »,
  ou « In progress » pour la case verrouillée.

## Ce qui est tranché, et ne revient pas

- **Pas de `content-visibility:auto` sur les lignes de timeline.** Mesuré le
  5 septembre 2026, puis écarté. Le gain est réel sur le papier — la
  disposition complète du Dossier passe de 54 à 9,5 ms —, mais **il casse
  tout saut vers un identifiant** : hors écran, une ligne prend la hauteur
  de `contain-intrinsic-size` au lieu de la sienne, la page annonce 65 000 px
  au lieu de 133 820, et un `scrollIntoView()` vers la 430ᵉ entrée du Dossier
  atterrit à **51 892 px de sa cible**. Or « Reprendre », l'ancre de l'URL et
  les badges visent tous un identifiant.

  Et la lenteur qu'il corrigeait n'existe pas : une frappe dans la recherche
  coûte 4 à 14 ms au Dossier (535 lignes) et 8 ms chez DC (147 lignes sur
  quatre colonnes), pour un `DOMContentLoaded` à 170 ms. Les 54 ms étaient une
  disposition forcée à la main, que rien ne déclenche à ce prix dans l'usage.

  Le repli par élément ne sauve rien non plus : la containment de peinture
  vaut **aussi quand l'élément est à l'écran**, et elle rognerait le
  `transform:translate(-3px,-3px)` de `.bu-card:hover` et l'infobulle
  « Lien copié » de `.dr-link.ok::after`, qui déborde sous sa ligne. Ne pas le
  reproposer sans une lenteur mesurée, et sans une réponse au saut d'ancre.
- **Le visiteur ne réordonne pas la timeline.** Tranché par Niko le 1er
  septembre 2026, à la première demande venue des courriers. Il peut ajouter
  ce qui manque et choisir où son ajout se place — c'est le champ « Juste
  après » —, mais les entrées du guide restent où elles sont.

  La raison n'est pas le coût : réutiliser le select « Juste après » pour un
  bouton « Déplacer » aurait tenu en quatre heures, `e-perso.js` manipulant
  déjà `D.eras` avant le rendu. C'est que **les ères et les badges tiennent
  à l'ordre**. Six badges Star Wars et un badge Marvel portent
  `trigger:"last"` et se débloquent sur la **dernière entrée d'une ère** :
  sortir celle qui y était, ou en pousser une autre à sa place, change quel
  badge tombe et quand — sans erreur, sans message. Les bannières d'ère et
  les notes de placement (« ne pas regarder avant… ») supposent le même
  ordre.

  Le glisser-déposer, lui, n'a jamais été sur la table : trois à quatre
  jours pour 248 entrées réparties en sections, des cartes qui se déplient,
  et un conflit avec le défilement sur mobile.

  La suite est ailleurs — **un outil pour se construire sa propre timeline**,
  où l'ordre, les ères et les repères seraient à celui qui la fait. Voir
  « Ce qui reste à faire ». Ne pas reproposer le déplacement dans les huit
  guides en attendant : ce serait cet outil-là, en moins bien, et au prix de
  la cohérence de ceux-ci.

- **« Reprendre » ramène à la dernière entrée vue, pas à la première non
  vue.** Tranché par Niko le 26 août 2026. Le bouton visait jusque-là le
  premier trou de la progression, ce qui renvoyait au début dès qu'une œuvre
  avait été sautée : sauter est un choix, pas un oubli, et le bouton n'a pas
  à y ramener. `startBtn()` prend donc la **dernière** entrée cochée dans
  l'ordre de `ALL` — `vues[vues.length-1]` —, avec `ALL[0]` et le libellé
  « Commencer » quand rien n'est coché. Les neuf pages qui ont ce bouton
  portent le même bloc, et il faut l'écrire dans les **sources** : les cinq
  protos français (`e-starwars`, `e-marvel`, `e-dc`, `e-avatar`,
  `e-dossier-star-wars`) et les quatre protos anglais des chaînes inversées
  (`en-startrek`, `en-twd`, `en-dragonage`, `en-assassinscreed`). L'accueil
  et la liste des Dossiers n'ont rien à changer : leur bandeau de reprise ne
  fait que renvoyer vers la page avec `#reprendre`, qui rejoue le clic.
- **`cg_last` est la timeline où l'on a coché en dernier, pas la dernière
  visitée.** Corrigé le 13 septembre 2026, sur un signalement de Niko : la
  barre de reprise de l'accueil « avait l'air d'en sortir un au hasard tous
  les x jours ». Les dix pages écrivaient la clé **au chargement** — ouvrir
  une page pour lire suffisait donc à faire changer la barre de monde, et
  rien ne le laissait voir. Elles ne l'écrivent plus qu'au clic d'une case,
  par `marque()`, appelé sur la ligne `save(); marque();` du gestionnaire de
  `[data-check]` — donc aussi sous le Maj + clic, qui rejoue de vrais clics.
  Pas dans `save()` : l'import et `bootBridge()` y passent, et un pont rejoué
  au chargement aurait reposé le même défaut par une autre porte.

  **Et la valeur doit être celle du `data-u` de l'accueil**, qui n'est pas
  toujours celle du stockage : DC Animation stocke sous `cg-proto-dcanim` et
  écrivait `{u:'dcanim'}` là où la case s'annonce `dcanimation`. Le filtre ne
  trouvait rien, la barre tombait dans son repli — « la plus avancée » — et
  DC Animation n'a jamais pu être reprise depuis sa publication, sans une
  ligne dans la console. Le repli, lui, reste juste : il sert au premier
  passage et à qui vient de terminer la timeline qu'il suivait, un univers à
  100 % quittant `running`. Le geste s'écrit dans les **dix sources** — les
  quatre protos français et les six protos anglais des chaînes inversées.
- **Les deux dates d'Assassin's Creed se lisent côte à côte, sous le
  titre, à toute largeur, et l'absence de présent ne s'écrit pas.**
  Tranché par Niko le 26 août 2026. La grande date en or est celle du
  présent, le cadre rouge « Souvenirs » celle du passé : séparées sur deux
  lignes, elles n'ont plus l'air d'un couple. La colonne de texte tombait à
  100 px sur un téléphone — la vignette en prenait 128 — et le cadre, qui
  ne se coupe pas, passait donc sous le grand nombre quand il ne débordait
  pas de la carte.

  Trois gestes sous 560 px, et **la bande reste où elle a toujours été** :
  la vignette devient fluide (`clamp(64px,23vw,96px)`), les corps se
  resserrent d'un cran de plus sous 400 px, et **le mot « Souvenirs »
  quitte le cadre** — une quarantaine de pixels pour redire ce que le rouge
  dit déjà, là où la date entière en fait soixante. Le cadre garde l'encre
  des souvenirs et l'or reste au présent : les deux se distinguent à la
  couleur, comme partout ailleurs sur la page. Le libellé revient au-dessus
  de 560 px. Le pire couple du guide — « 1998-2000 » et « 1888-1918 », les
  deux dates de *The Fall* — s'arrête alors à 34 px du chevron sur un écran
  de 375 px, à 61 px sur 430.

  Deux choses à ne pas défaire. **`white-space:nowrap` sur `.bu-meta .d`
  n'est pas une précaution** : « 1998-2000 » se coupe au tiret, et *The
  Fall* écrivait « 1998- » puis « 2000 » sous lui-même, le cadre à côté du
  premier morceau. Deux dates d'intervalle dans le guide, une seule tombait
  dessus. Et **ne pas remettre `flex-wrap:wrap` sur `.bu-meta` en mobile**,
  c'est ce qui faisait tomber le cadre à la ligne.

  Le `—` qui tenait la place du présent a disparu de partout, mobile
  comme bureau : 27 des 111 entrées n'en ont pas, et un tiret se lit comme
  une donnée manquante là où il n'y a rien à manquer — c'est déjà la règle
  du cadre « Souvenirs », qui ne se pose que si la date existe.
- **Une date de timeline ne se traduit jamais, et « BC » reste « BC ».**
  Tranché par Niko le 25 août 2026, et la règle vaut pour **toutes** les
  timelines, pas seulement Assassin's Creed. Une date est un repère qu'on lit
  d'un coup d'œil et qu'on compare d'une page à l'autre, pas une phrase :
  « 49-43 BC » se lit pareil dans les deux langues, « 49-43 av. J.-C. » allonge
  la pastille sans rien apprendre à personne. C'est déjà ce que font « BBY »
  chez Star Wars et « BG » chez Avatar Legends — à cette différence près que
  ceux-là sont des unités inventées, alors que « BC » a un équivalent français
  et que la tentation de le poser revient. Le champ `date` est donc dans
  `IDENTIQUES_PAR_CHAMP` de chaque script de traduction, avec `present` là où
  il existe. Cela ne concerne que les dates : dans la prose d'un synopsis,
  « le Vᵉ siècle av. J.-C. » reste du français.
- **Dragon Age n'entre pas au radar.** Tranché par Niko le 20 août 2026 : la
  saga est au point mort, rien n'est annoncé après *The Veilguard*. La raison
  technique tenait déjà — `radar.py` n'a aucune source pour les jeux, les DLC,
  les romans et les comics, et interroger EA ou BioWare par société ramènerait
  le catalogue EA entier — mais celle-ci suffit seule : un radar sans rien à
  annoncer est une colonne vide. L'accroche de « À venir », les deux `ogTitle`
  et les deux `desc` de `seo.json` continuent donc de n'énumérer que les six
  univers que le radar suit. Le pied de page, lui, en compte bien huit : c'est
  la liste des univers du site, pas celle du radar. Ne pas le reproposer tant
  qu'un jeu n'est pas daté.
- **Le visuel d'univers de Dragon Age est recadré, pas encadré.**
  `images/dragonage.webp` arrivait avec un encadrement doré à coins à encoches ;
  la case de l'accueil, en 20/9 et `object-fit:cover`, le rognait en haut et en
  bas mais le laissait voir à gauche et à droite. Le cadre est retiré du fichier
  (1733×907 → 1575×813), pas masqué par un `transform:scale()` posé sur un seul
  univers : le même fichier sert la case, la bannière de la page et l'`og:image`,
  et une règle de zoom aurait eu à coexister avec celui du survol. **La leçon
  vaut pour tout visuel neuf** — un cadre, un filigrane ou une marge dans la
  source se voit dans la case, et ça se corrige dans l'image.
- **La bannière Star Trek reste en 576×324.** Elle est étirée sur la case pleine
  largeur de l'accueil et sur son propre bandeau, là où les autres univers ont
  1280 px ou plus. Il n'existe pas de source meilleure, et agrandir est pire que
  le défaut. Ne pas le reproposer.
- **Avatar Legends n'aura pas de table `RT`.** Ce n'est pas un oubli de
  `runtime.py` : sa timeline mêle comics et romans, qui n'ont pas de durée. Un
  compteur « temps restant » qui n'additionnerait qu'une partie des entrées
  mentirait sur le reste. Star Wars, Marvel et DC en ont une parce qu'elles sont
  presque entièrement à l'écran.
- **Les relectures sont faites, validées par Niko le 19 août 2026.** Les 120
  phrases françaises de Star Trek — titres de films, huit ères, trente réponses
  de FAQ, neuf bandeaux, badges — et les 257 phrases anglaises écrites, dont
  tout Avatar Legends, qui n'avait aucune page anglaise en prod à retrouver. Le
  reste du site n'a jamais été traduit, il a été retrouvé mot pour mot : il n'y
  a rien à relire là. `A-RELIRE-EN.md` n'est plus un document ouvert.
