# Ce qui reste à faire, et ce qui se tient à la main

## À faire, rien ne presse

- **Un constructeur de timeline** (idée de Niko) : le visiteur fait la sienne, ses entrées, son ordre, ses ères, export JSON. Briques existantes : `e-perso.js` et le dialogue d'`e-app.js`.
- **Contact sans messagerie** : demande un compte chez un passeur (Formspree, Web3Forms, gratuits) ; seul `envoyer()` d'`e-app.js` change.
- `<h3><button>` dans les cartes, pour les lecteurs d'écran (`notes/14`).
- Plans du haut en réseau (DC, Zelda, Pokémon, The Witcher, DC Animation) : jauge continue par tronçon, au lieu d'une case par œuvre. À faire seulement si Niko le veut.

## À la main, exprès

- **Le mois « À jour · <mois> »** de l'accueil : la dernière mise à jour *éditoriale*. Il bouge à l'ajout d'un média, jamais pour une correction ou un oubli rattrapé. Ne pas l'automatiser. En anglais « Updated · ».
- Les nombres en lettres de l'accueil et de l'écran d'arrivée, à l'ajout d'un univers.
- `ogTitle` et `desc` d'« À venir » dans `seo.json` ne citent que les univers qui ont une sortie au radar ; le `title` s'arrête à « Star Wars, Marvel, DC ». Le pied de page cite tous les univers.
