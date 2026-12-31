# Le dessin « Cinéma »

Il habille les pages existantes : données, moteur, URL et clés du navigateur n'ont pas bougé.

## Où il vit

- `_proto/cinema/*.css` → `/cinema.css`, `_proto/cinema/cinema.js` → `/cinema.js` : ne jamais éditer ceux de la racine. `cinema.mjs` compile (`feuille()`) et habille chaque page (`habiller()`) ; passer par `publier.mjs --sans-navigateur` plutôt que d'appeler le module.
- Les sources gardent leur ancien menu et leur ancien pied : `habiller()` y lit libellés et liens, puis les remplace. **Un univers ajouté entre au menu tout seul**, par `var U` de l'accueil. Fiches, confidentialité et « avant… » prennent ceux de la page Star Wars.

## La feuille

- Tout sort en `!important`. **`!simple`** le retire à une déclaration qu'un script doit pouvoir changer (les marges du plan, `etage()`).
- Préfixes, du plus faible au plus fort : `H*`, `H4`, `T*`, `M1`, `T1`, `P*` (pages sans timeline), `R*` (réglages). `data-da` = `h` (accueil) ou `c` ; `data-g` = le genre de page.
- **Une option de réglage se redit dans `reglages.css`**, sinon elle ne fait rien, sans erreur.
- `media="screen"` : l'impression garde sa feuille.

## Le script

- Textes des quatre langues dans la table `L`. **Il n'écrit jamais dans `localStorage`.**
- « Texte plus grand » pose un `zoom` sur `<body>` : une mesure d'écran se divise par `zoom()` avant de redevenir un style.
- Marvel : `terre()` retire la lettre finale, 10005, 10005A et 10005B sont la même Terre pour les panneaux (Niko).
- **Seules les coches colorent la ligne** : `colorer()` peint entre deux œuvres cochées **qui se suivent**, ères voisines comprises ; une coche isolée ne colore que son arrêt. Découpe `clip-path` sur `.fil`, `.v-on` hors Terre-616.
- Barre du bas et plan du haut : une case par œuvre (`jauges()`), le véhicule à la dernière coche. Les plans en réseau gardent une jauge par tronçon.

- Une continuité sans texte (New 52, Tomorrowverse) est un panneau fixe (`.lo-s`) : pas de « Sans spoil », il n'y a rien à déplier (Niko, 31 décembre 2026).

## Accueil et menu

- Le menu se cache selon le sens du défilement, et rien d'autre. Il revient au clavier (`focusin`) ou en remontant de 24 px.
- Grosse sortie : `fond`, `fondBandeau`, `arret` de `SORTIES` (`avant.mjs`), voies `#officiel`, `#chronologeek`, `#saga`, `#tout`.
- **La Descente** : le haut (`.tete`), la recherche, la plaque du Nexus et son billet (`.gare`), puis les lignes. Dessin dans `descente.css` (préfixe `Z*`, le plus fort), moteur dans `CG_PLAN` d'`e-accueil.html`.
- Les cases `.slot` de `.ici` restent **la source** (texte, mois, chiffres, bouton) : `CG_PLAN` les lit, puis les remplace par les rangées avant le premier affichage. Un script qui cherche une case après coup vise `.cel[data-u]`.
- **Ligne du billet et plan du haut : parcouru en couleur (noir sur le billet), le reste en blanc cerné de noir** (Niko, 28 décembre 2026) : le gris se perdait sur certains univers. Pas de code d'univers sur l'image du billet, le nom et la couleur suffisent.
- Image du billet : table `ERES`, une par station de `E`, même ordre (le cadrage vient de `cadrages.json`, posé à la publication ; `avance()` le calcule pour le cadre). `cablage.mjs` compte.
- Véhicule d'une ligne : table `VEH` (fichier, largeur, hauteur) ; sans silhouette, le petit train.
- La grosse sortie passe sous les timelines, avant les questions. Barre du bas : un tronçon par univers, de largeur égale, sans véhicule.
- **Jamais d'`overflow:hidden` sur `<body>`** : il devient une zone de défilement et le bandeau collant part en haut de la page. Le verrou du menu ouvert est sur `<html>`.
- Ce qui est collé sous le bandeau (`.sieve`, `.ztabs`) monte avec lui, même durée, même courbe, à toutes les largeurs.
- Le mot « Univers » du titre prend l'encre de l'univers affiché derrière (`--ici`, posé par `hero()`).
- Récap de l'année : ne paraît qu'avec une coche datée (`cg-dates`).
- **Badges et avis** (« Mes badges » jusqu'au 28 décembre 2026) : trophée du bandeau (dans le menu au téléphone), panneau « Badges » d'une timeline, « Toutes vos timelines ». Liste dans `/badges-<langue>.json`, écrite par `badges.mjs` d'après les données : **un badge neuf ou un `needOf` changé dans une page se vérifie là aussi**. Un badge compte aussi quand toutes ses œuvres sont cochées, l'export ne portant pas les badges.
- Le bloc `#sync` est bâti par `app.js` au `DOMContentLoaded` : `cinema.js` ne le trouve pas avant.
- Flashback et parallèle gardent leur couleur propre (doré, cyan), jamais celle de l'univers.

## Fiches d'œuvres

- Dessin dans `fiche.css`, HTML dans `oeuvres.mjs`, animation dans `e-fiche.js`. L'image de l'œuvre nette et entière (`.f-aff`) sur le décor de son ère.
- **Univers, ère ou image de station neufs** : `node _proto/decors-eres.mjs` (serveur 8951 lancé), sinon la fiche prend le décor de l'ère voisine, sans erreur.
- `--lg` = longueur du mot le plus long du titre.

## Écran du parcours

- **Il est écrit et ouvert dans le HTML** (`ASK_JS` de `cinema.mjs`), textes et plan compris : posé après coup par `cinema.js`, il s'habillait sous les yeux du lecteur. `cinema.js` n'y garde que les gestes.

Il ne s'ouvre seul que sur les pages qui proposent découvrir **et** revoir ; `#choix` l'ouvre toujours. Le réglage `arrivee` ne concerne que l'accueil.

## Pièges

- `<header>` apparaît dans des commentaires CSS : `habiller()` cherche le menu et le pied après `</head>`.
- La coche se cale sur la tête de la carte (`--tete`), pas sur la carte : une liste d'épisodes l'envoyait dans le vide.
- **Rien du premier écran n'attend un script** : `class="sommet haut"` est dans le `<html>` (`attributs()`), les deux liens sous les voies dans le HTML (`iti-2`), et `e-app.js` les anime sans les créer. Un élément neuf en haut de page s'écrit dans `cinema.mjs`, jamais dans `e-app.js`.
- **Les statistiques du haut sont finies dans le HTML** (couleur, palettes, et chiffres d'À venir et des Nouveautés) : `CHIFFRES` (`cinema.mjs`) reprend `textContent`, sinon le script de la page les réécrit en texte nu et blanc jusqu'à `cinema.js`. Les couleurs `--t-*` d'`e-app.js` sont recopiées dans le `<head>`. Elles ne s'animent qu'après un geste ; au téléphone, six ou plus se rangent par trois.
- Des boutons de filtre peuvent arriver après la mise en page (À venir, le radar) : le rangement les suit par un `MutationObserver`.
- Hauteur du haut de page changée : `node _proto/mesurer-plans.mjs`, puis republier.
- Le texte légal entier est au bas de la page Confidentialité, relevé dans le pied **des sources** : le corriger là. Les sources de données restent citées au pied.
- **L'empreinte** (`_proto/empreinte.mjs`) : le billet, le plan, la barre du bas et la prochaine sortie dépendent des coches ; la page garde leur état fini (`cg-vue:<adresse>`) et le repose avant le premier affichage. Changer le balisage de ces blocs = augmenter `V`. Un contrôle de chargement se fait **avec des œuvres cochées**, sinon il ne voit rien.
- Accueil : le script est dans le `<head>`, `CG_PLAN` se joue sous les lignes, `CG_TUILES` sous la barre du bas.
- **Carte d'œuvre** (`cartes.css`) : l'affiche mène à la fiche, une petite flèche au coin le dit (le mot « Fiche » au survol seulement) ; le titre ouvre le dépliant, une ligne de texte sans cadre le dit (« Résumé, liens et FAQ »). **Discrets, choix de Niko** : une étiquette cachait l'affiche, un bouton cerné se voyait trop. Le panneau prend une teinte de l'univers. Un titre coupé (`.tseg`, en `inline-block`) ne reçoit pas le soulignement de son parent : le poser aussi sur `.tseg`, sinon seules les espaces sont soulignées.
- **À venir et Nouveautés** : fond uni ; chaque ligne a sa vignette et le bord de son univers.
- **Prochaine sortie** : l'affiche est sur l'axe de la page. Sa hauteur est réservée par `RES_NX` (`publier.mjs`).
- **Exporter, importer, installer** (`boutons.css`, `cgBillet()`) : un seul bouton plein par endroit, en or ; son pendant cerné de blanc, le reste en retrait.
- **Barres d'installation et de sauvegarde** (`.cgbar`) : elles descendent avec la barre du bas quand celle-ci est rentrée (`.haut`), sinon elles flottent au-dessus du vide.
- **Fenêtres** (`fenetres.css`) : toute fenêtre neuve passe par `cgFen({c,t,x,h,b})` (`e-app.js`), qui donne la coque, la croix et la fermeture au clic dehors. Une classe de racine courte peut déjà servir ailleurs (`.cx`) : la vérifier avant.
- **Véhicules de l'accueil** (`VEH`, `quai()` dans `e-accueil.html`) : le quatrième nombre remonte le corps sur le trait ; la place du véhicule est gardée avant la première station, et une station qu'il couvre ne se dessine pas (à demi cachée, elle fait une tache).
