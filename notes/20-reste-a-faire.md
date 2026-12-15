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
