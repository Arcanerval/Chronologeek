## Le dessin « Cinéma », sur tout le site depuis le 22 décembre 2026

Choisi par Niko après une série d'essais (Cinéma, Cases, Jeu vidéo, Carte). Il habille les
pages existantes : données, moteur, URL et clés du navigateur n'ont pas bougé.

### Où il vit

- **`_proto/cinema/*.css`** → `/cinema.css`, **`_proto/cinema/cinema.js`** → `/cinema.js`.
  Ne jamais éditer les deux fichiers de la racine.
- **`_proto/cinema.mjs`** compile la feuille (`feuille()`) et habille chaque page à la
  publication (`habiller()`, étape 10 de `publier()`) : attributs de `<html>`, bandeau, menu,
  pied, haut de page. Les fiches, la confidentialité et « avant Doomsday » prennent le menu et
  le pied de la page Star Wars, comme avant (`habillage()`), et posent `LIEN` et `FIN`.
- Les sources `e-*.html`, `en-*`, `es-*`, `pt-*` gardent leur ancien menu et leur ancien pied :
  `habiller()` y lit les libellés et les liens, puis les remplace. **Un univers ajouté entre au
  menu tout seul**, par `var U` de l'accueil.

### La feuille

- Chaque déclaration sort en `!important` : elle passe sur le CSS des sources et sur celui
  qu'`e-app.js` écrit au chargement. **`!simple`** retire cet `!important` à une déclaration
  quand un script doit garder le dernier mot. Seul cas : les marges du plan, que `etage()`
  agrandit quand les étiquettes montent d'un étage. Sans lui, elles couvraient les voies.
- Préfixes, du plus faible au plus fort : `H*`, `H4`, `T*`, `M1`, `T1`, `P*` (pages sans
  timeline), `R*` (réglages du visiteur).
- `data-da` vaut `h` (accueil) ou `c` ; `data-g` porte le genre : `accueil`, la clé de
  l'univers, `dossier-sw`, `dossiers`, `a-venir`, `nouveautes`, `fiche`, `texte`, `avant`.
- **Un réglage du visiteur se redit dans `reglages.css`.** Le CSS de `reglages.mjs` est moins
  fort que le dessin : une option neuve sans sa ligne ici ne ferait rien, sans erreur.
- La feuille est en `media="screen"` : l'impression garde la sienne.

### Le script

- Textes des quatre langues dans la table `L` en tête du fichier.
- **Il n'écrit jamais dans `localStorage`.**
- « Texte plus grand » pose un `zoom` sur `<body>` : une mesure prise à l'écran se divise par
  `zoom()` avant de redevenir un style, sinon le train quitte la ligne.
- Marvel, les autres univers : `terre()` retire la lettre finale. **10005, 10005A, 10005A/B et
  10005B sont la même Terre** pour les panneaux (demandé par Niko) ; le badge garde le texte exact.
- **Seules les coches colorent la ligne, jamais le véhicule** (Niko, 23 et 26 décembre 2026) :
  `colorer()` peint la voie **entre deux œuvres cochées qui se suivent**, et nulle part ailleurs.
  Une coche isolée ne colore que son arrêt : Resident Evil 0 coché, le rouge s'arrête là, pas au
  suivant. Deux ères de suite se rejoignent de la même façon. C'est une découpe (`clip-path`) sur
  `.fil`, ou sur `.v-on` là où la ligne quitte la Terre-616. Le véhicule suit le défilement.
- **La barre du bas et le plan du haut** : une case par œuvre, colorée si elle est cochée
  (`jauges()`). Le véhicule y reste à la dernière coche. Les plans en réseau (DC, Zelda, Pokémon,
  The Witcher, DC Animation) gardent une jauge par tronçon.

### Le bandeau et le bas de l'accueil (23 décembre 2026)

- **Le menu se cache selon le sens du défilement, et rien d'autre.** Il attendait que le focus
  quitte le `<header>` : après un clic sur « Univers », la loupe ou la langue, il ne partait plus
  tant qu'on n'avait pas cliqué ailleurs. Il revient au clavier par `focusin`, et il faut remonter
  de 24 px pour le rappeler.
- **`accueil.css`** tient la grosse sortie, la FAQ, les trois blocs (Dossiers, sauvegarde, récap de
  l'année) et la barre du bas. Le récap ne paraît que s'il y a une coche datée : le poser en essai
  avec `cg-dates` pour le voir.
- **La grosse sortie** : `fond`, `fondBandeau` et `arret` de `SORTIES` (`avant.mjs`) portent les
  décors. Les quatre voies du bandeau mènent à la page par `#officiel`, `#chronologeek`, `#saga`,
  `#tout`. Film sorti : le tag passe à « Au cinéma », l'accroche à `dekS`, et les voies n'annoncent
  plus que la date de fin.
- **Le billet « Prochain départ »** est entre la recherche et les timelines, à cheval sur le
  bord du décor de « Toutes les lignes » (Niko, 23 décembre 2026) :
  le bandeau de `publier.mjs` et la recherche du moteur se posent tous deux avant `#resume`.
- **La barre du bas** : un tronçon par univers, de largeur égale (elle tient à trente), qui mène à
  sa page. Au téléphone, les codes disparaissent et elle ne se touche plus. Pas de véhicule dessus :
  Niko l'a fait retirer le 23 décembre 2026, « c'est bizarre ».

### Les fiches d'œuvres (23 décembre 2026)

Dessin dans `_proto/cinema/fiche.css`, HTML dans `oeuvres.mjs`, animation dans `e-fiche.js`.

- **Le haut** : l'image de l'œuvre nette et entière (`.f-aff`), sur le décor de son ère. Avant,
  elle s'étirait en fond et son logo doublait le titre.
- **Les décors viennent de `_proto/decors-eres.json`**, relevé dans les timelines par
  `node _proto/decors-eres.mjs` (serveur 8951 lancé). **À relancer après un univers, une ère ou
  une image de station neufs** : sans lui, la fiche prend le décor de l'ère voisine, sans erreur.
- `--lg` est la longueur du mot le plus long du titre, posée au build : elle borne sa taille.
- « Où placer Assassin's Creed… ? » : quand le titre contient l'univers, le « ? » suit le titre.
- La ligne reprend le rail de « Que regarder avant » ; une série aux places multiples a des
  points pleins sur le plan, les anneaux se chevauchaient.

### L'écran du parcours (découvrir ou revoir)

L'intro de l'accueil, elle, est dans `notes/10-publication.md`, point 11.

Il ne s'ouvre de lui-même que sur les pages qui proposent découvrir **et** revoir (ou rejouer) :
c'est là qu'il évite un spoil. `habiller()` retire l'ouverture des autres pages ; `#choix`
l'ouvre toujours. La clé reste `<clé>-mode`. Le réglage « Sans intro à l'accueil » (`arrivee`) ne parle que de l'accueil.

### Ce qui a mordu

- **`<header>` apparaît dans un commentaire CSS** de DC, Zelda, Pokémon et d'autres : une
  recherche sur toute la page mangeait du `<style>` au vrai menu, et la page sortait vide sans
  erreur. `habiller()` cherche le menu et le pied après `</head>`.
- Changer une hauteur du haut de page demande `node _proto/mesurer-plans.mjs`, puis une
  publication : `verifier.mjs` le dit.

### Les mentions légales

Le pied court ne les tient plus. Le texte entier (« ni approuvé ni certifié par TMDB », les
marques) est au bas de la page Confidentialité, relevé dans le pied des sources par
`publier.mjs` : le corriger là-bas. Les sources de données restent citées au pied.
