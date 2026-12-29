# Ce qui est tranché et ne revient pas

À relire avant de proposer une idée. Une ligne = un refus ou un choix, avec sa raison.

## Refusé, ne pas reproposer

- **Réordonner la timeline du guide** : les badges et les ères tiennent à l'ordre. Le visiteur ajoute et choisit « Juste après », rien de plus.
- **Lignes de personnage**, sous aucune forme (filtre, page) : ça spoile, et le haut des pages est déjà chargé.
- **Une cinquième langue** : FR, EN, ES et PT font 91 % des visiteurs.
- **Dragon Age au radar** tant qu'aucun jeu n'est daté.
- **Avatar Legends avec un temps restant** : ses romans et comics n'ont pas de durée.
- **`content-visibility:auto`** sur les lignes : casse tout saut vers une entrée, et la lenteur n'existe pas.
- **Agrandir la bannière Star Trek** (576 × 324) : pas de meilleure source.
- **Réglages** : parcours par défaut, thème clair, « À venir » allégé.
- **Rien de flottant** (bouton Ko-fi compris), pas de Ko-fi hors du pied de page.
- **Compte avec serveur, cookie de secours, IndexedDB** pour la progression.
- **Temps restant en soirées** dans la barre du bas, **« Données : … »** sous « Où regarder ».
- **Affiche du plan général** du réseau, **✕ par arrêt** sur les fiches.
- **Segment « Autres univers »** en tête de l'ordre de sortie Marvel.
- **Mangas d'adaptation et one-shots sans histoire** au Dossier : liste dans `notes/09`.
- **The Batman et The Penguin** sur la timeline DC, retirés par Niko (29 décembre 2026) ; la suite est exclue du radar (`EXCLUDE`).
- **Les animes japonais** (Dragon Ball, One Piece) et les sagas de livres ou de films qui se suivent simplement dans l'ordre : seulement du transmédia ou une chronologie à démêler. L'anime ou le manga d'une franchise transmédia, lui, entre, sauf simple réadaptation (Niko, 29 décembre 2026 ; dit dans la FAQ de l'accueil).
- **Le film Zelda** (non canon), les Hyrule Warriors, les crossovers DC du Monsterverse et ceux d'Alien / Predator.

## Refusé en dessin

- Teinte ou bichromie sur une image, texte sur plaque noire, bandes de couleur sur l'accueil, défilement horizontal, écran coupé en deux.
- Hauts de page Hublots, Départs, Billet, Jeu vidéo, Comic, « affiche » ; plan imprimé calé à gauche.
- Niveaux : étoile et triangle, puis plaque / mot en couleur / station à double anneau (Niko, 27 décembre 2026) ; la jauge à trois barres et la voie d'évitement, essayées face au talon.
- Repères en cartes ou à feuilleter ; badges en jetons ronds, tampons, plaques émaillées ou billets.
- Menu et réglages en plein écran blanc ; pied de page aux dix-neuf lignes ou en générique.
- Accueil : index en rangées serrées, trois têtes de ligne en grand, premier écran sans images.
- Accueil : plans Serpentin, Ceinture, Cascade, Infini, Coupe, Hyperespace : aucun ne plaît, Niko préfère refaire tout l’accueil en fusionnant le Nexus et « Toutes les lignes ».
- Colonnes DC côte à côte avec un train par voie, ou onglets sans rien qui dise le parallélisme.
- Une image de fond par mois sur À venir et Nouveautés (Niko, 27 décembre 2026).
- Bouton « remonter en haut » (retiré partout avec ses images, Niko, 28 décembre 2026). Véhicule sur la barre du bas de l'accueil. Véhicule garé à la dernière coche sur la ligne.
- Chiffres tabulaires (la police n'en a pas).

## Choisi, ne pas défaire

- **Accueil : « La Descente »** (`notes/22-cinema.md`). Chaque image sort du faisceau au rythme exact du défilement, sans transition minutée (elle paraissait en retard). En haut, la plaque blanche « Nexus · Gare centrale », seule si rien n'est en cours, sinon le billet à la couleur de l'univers dessous ; les lignes commencent 6 px plus bas. Toutes les lignes sur PC et tablette tant qu'elles font 7 px ; sinon, et sur téléphone, deux rubans qui changent de couleur à chaque rangée. **Refusés** : panneau de gare, portail rond, talon « Nexus » sur le billet, mot géant, tableau des codes, lignes collées ou sur un rebord doré, lignes qui se décalent autour d'une voie blanche, véhicule au milieu ou grand, images coupées.
- **Le dessin est « Cinéma »** (`notes/22-cinema.md`). En haut d'une page, on ne retire **aucune fonction**, seul le dessin change. **Le guide se lit à même la page**, jamais derrière un bouton. **Tout composant neuf doit tenir à trente univers.**
- **« Reprendre » mène à l'arrêt écrit sur le billet** : l'œuvre qui suit la dernière cochée ; si la dernière de la page est cochée, la première sautée (« Arrêt manqué ») ; tout coché, le terminus. `dessine()` pose `_arret` sur `#ticket`, `#start` le lit, `cg-arret` le dit à l'accueil.
- **Le véhicule voyage avec le lecteur** au défilement. Seules les coches colorent la ligne.
- **`cg_last` = la timeline où l'on a coché en dernier**, pas la dernière visitée : écrit par `marque()` au clic d'une case, jamais dans `save()`. Sa valeur est le `data-u` de l'accueil (`dcanimation`, pas `dcanim`).
- **Une date de timeline ne se traduit pas**, « BC » reste « BC » (`IDENTIQUES_PAR_CHAMP`). Exceptions : Borderlands, God of War (« An 6 ») et les durées de Zelda. Dans la prose, on écrit « av. J.-C. ».
- **Assassin's Creed** : les deux dates côte à côte sous le titre, l'or pour le présent, le cadre rouge pour les souvenirs. Une date absente ne s'écrit pas, ni « — ». Sur téléphone : vignette fluide, mot « Souvenirs » retiré, `white-space:nowrap` gardé, pas de `flex-wrap`.
- **Le site ne se dit plus « sans spoilers »** (Niko, 27 décembre 2026), ni dans une description, ni dans une FAQ : les timelines de revisionnage et de rejouage en contiennent. La FAQ de l'accueil dit qu'ils sont signalés et cachés sous un panneau dépliant.
