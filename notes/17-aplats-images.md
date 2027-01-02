# Style plat, hiérarchie de liste, coche, images

Le dessin est dans `_proto/cinema/` (`notes/22-cinema.md`). Le style plat, lui, vaut toujours.

## Plat, partout

- Interdits : lueur (`text-shadow`, `box-shadow:0 0 …`, `drop-shadow`), flou (`backdrop-filter`, image floutée), trame, dégradé décoratif, onde ou impulsion animée, coins de plus de 3 px. Rien ne le contrôle à la publication.
- Permis : une ombre dure et décalée (`3px 3px 0`), un dégradé à paliers francs qui **dessine** quelque chose, les ronds, le flou de l'anti-spoil.
- Fonds : `--ink:#131215`, `--plaque:#1c1b20`, `--plaque2:#26252b`, `--rest:#3b3a41`.
- Les pistes refusées (plan imprimé, badges tampons, haut « affiche »…) sont dans `notes/21-tranche.md`.

## La liste

- La taille d'une carte suit son niveau (essentiel, important, optionnel) : bloc en tête d'`e-app.js`, `cg-niv`, `:has()` sur `.lv`. L'optionnel garde son image, à 220 px au moins sur ordinateur : en dessous, l'étiquette d'avis et « Fiche » se chevauchent au survol. Le Dossier n'est pas concerné, les cartes compactes l'emportent.
- **Coche** (`e-app.js`, « Badges, coche, véhicule, filtres en bas ») : rond rempli, embranchement, média validé de gauche à droite. Rien ne joue au chargement (`cg-vpret`), sous « Sans animations » ni en mouvement réduit.
- Sous 720 px, les filtres sont dans la barre du bas.
- Pas de chiffres tabulaires, Big Shoulders n'en a pas.
- Après une retouche d'`e-app.js` : `moteur-es.mjs` et `moteur-pt.mjs`, puis publier.

## Images

- **Une image neuve se pose en WebP à sa taille d'affichage ×4**, jamais agrandie : vignette d'entrée 760 px, bannière et décor 1 920 px. `icon-192`, `icon-512` et `icon-maskable-512` restent en PNG. Originaux dans `images/originaux/<univers>/`, non versionné ; `montages/` pour les sources des `montage.py`, `_retirees-du-site/` pour une image que plus aucune page n'affiche.
- **Icône** (Niko, 29 décembre 2026) : le sigle CG du logo, retracé net et agrandi. Train, horloge et monogramme essayés, refusés : ne pas reproposer. `node _proto/icone.mjs` écrit l'appli, le favicon et la photo de profil des réseaux ; une icône changée fait monter `?v=` dans `manifest.json` et `publier.mjs`, sinon l'appli installée garde l'ancienne.
- Les versions légères se fabriquent seules à la publication (`images-legeres.py` et `.mjs`) : `images/p` (400 px), `images/m` (1 000 px), `images/h` (carré du haut au téléphone), `images/n` (360 px, menu Univers). **Les commiter avec l'original**, et `images-legeres.json`.
- **Images d'avance** (`cinema.js`) : la page chargée, celles du menu puis six écrans de timeline, trois à la fois ; rien en économie de données. `sw.js` sert la copie si son empreinte est celle d'`images-versions.json` (écrit par `publier.mjs`, à commiter) : **une image remplacée sous le même nom se voit tout de suite**, à condition de publier.
- Une image part une seule fois à la bonne taille (`TAILLES`) : une vignette remplacée ensuite par l'original se télécharge deux fois.
- Un script du `<head>` passe avant `<meta viewport>` : `matchMedia` y répond « ordinateur » sur un téléphone, lire `screen.width`.
- Un gabarit d'image réécrit dans une source (`'<img src="'+e.img+'"`) ne correspond plus à `GABARITS` : la page sert alors l'original, sans erreur.
- `alt` = le titre quand l'image montre l'œuvre (`esc(e.title)`), `alt=""` quand elle décore ou retombe sur une bannière.
- Pas de `width`/`height` sur les vignettes : `.bu-fig` réserve déjà la place.
- Détourage : réduire en alpha prémultiplié, sinon halo clair. Ne pas ré-encoder un WebP déjà à la bonne taille.
- **Au téléphone, une bannière d'ère se centre sur son personnage ou son élément principal, dans toutes les timelines** (Niko, 29 décembre 2026) : l'écran n'en montre qu'un quart en largeur. Image d'ère neuve ou remplacée : `node _proto/cadrages.mjs <image> <0-100>` (place du personnage dans la largeur), table `cadrages.json`. Le billet de reprise de l'accueil suit la même table, à toutes les largeurs, et grossit l'image quand le personnage est trop près du bord. La publication bloque sur un oubli ou une image changée ; `--parcours` contrôle aussi « Je revois » et l'ordre de sortie.
- Cadre, filigrane ou marge dans un visuel : ça se corrige dans l'image, pas en CSS.
- Une image renommée ou oubliée ne lève rien : contrôler `naturalWidth === 0` au navigateur.
- DC : le DCEU est `TERRE-TUD13`, l'Arrowverse `TERRE-1` puis `TERRE-PRIME` après l'événement.
- **DC Animation : une image par ligne** (`ARTS` et `AFFICHES` d'`en-dcanimation.html`), Gotham pour « Les 3 univers » ; le montage en trois bandes reste en haut de page et sur l'accueil. `decors-eres.mjs` lit l'image de la ligne, pas celle de la station.
- **The Witcher** suit le même modèle (`ARTS`, `AFFICHES` d'`en-witcher.html`) : la carte pour « Les 2 chronologies », Geralt de profil pour Sapkowski, Geralt de face pour CD Projekt RED.
- **Pokémon** aussi (`AFFICHES` d'`en-pokemon.html`, image de station par `artSplit` de `construire-pokemon.mjs`) : Arceus pour « Three Timelines », Bourg Palette dans trois styles pour Classic, Modern et Remake. La capture en pixels (Modern) s'agrandit au plus proche voisin et sans perte : lissée, elle bave.
- **Dossier Star Wars** : `starwarsdeepdive` partout (Dossier, liste, accueil, Nouveautés). Le bloc de l'accueil (`.duo .deep`) la cale en hauteur : calée en largeur, une image 2:1 s'arrête avant la fin du fondu et laisse un bord net.
- **Zelda** : trois bandes à traits **blancs** (Niko, 2 janvier 2027 ; son image les avait rouges), Link au milieu au téléphone.
- **Haut d'« À venir »** : l'image large TMDB du prochain départ, sinon la bannière de l'univers, jamais l'affiche verticale (étirée, elle débordait).
- **Marvel : une image par série, pas par saison** (Niko, 29 décembre 2026) : celle de la saison 1, sauf `agentsofshield` et `agentcarter`.
- **Image d'univers en trois bandes** (Niko, 30 décembre 2026) : seulement pour une timeline à univers indépendants (DC, DC Animation), avec le plus marquant de chacun ; une image de groupe qui existe ne se découpe pas. `py _proto/montage-dc/montage.py <dossier>` les refait en 1 920 px, sources dans `images/originaux/montage-*`. Au téléphone, l'image du haut se décale sur la bande de la voie choisie : places dans `pages.css`, version `h` entière (`ENTIERES`, `images-legeres.py`). Star Trek suit le même chemin, calé sur Kirk : le milieu coupait deux visages. The Walking Dead aussi, calé sur Rick et Michonne ; Rick y remplace l'homme à la capuche (`_proto/montage-twd/montage.py`). Blade Runner aussi, calé sur Deckard, Pris et Rachael. Borderlands : Lilith, Handsome Jack au centre (Niko) et Moxxi, filets blancs fins (`_proto/montage-borderlands/montage.py`) ; Jack tombe au milieu au téléphone, rien à caler. Monsterverse reste centré au téléphone : on y voit Godzilla et Kong (Niko, 1er janvier 2027). Alien / Predator garde son image d'origine (Niko, 2 janvier 2027, après trois essais tirés du jeu de 2010) ; au téléphone, calée sur l'Alien sur `/alien`, sur le Predator sur `/predator`, sur leur combat ailleurs. **Les séparations entre panneaux sont blanches partout** (Niko, 30 décembre 2026) : ni couleur d'univers, ni ocre.
