# Suggérer, Mes ajouts, progression, réglages

Presque tout vit dans `e-app.js` (une copie pour toutes les pages, bilingue par `documentElement.lang`). Un texte posé là n'a rien à traduire dans `traduire-pages.mjs`.

## Suggérer

- « Suggérer une œuvre » : au bas de `.cuts-body` (univers et Dossier). « Suggérer une timeline » : case « Bientôt » d'`e-accueil.html`, bouton écrit vide.
- `data-contact` prend `oeuvre` ou `timeline`, écouté en délégation sur `document`. Classes `.sg` et `.sg-p`.

## Mes ajouts (`e-perso.js`, publié `/perso.js`)

- **Sécurité** : un ajout ou un réglage peut venir d'un lien piégé (`#import=`), d'un fichier ou de Drive. Les pages posent `id`, `type` et `img` bruts dans leur HTML : tout passe par `net()` à la lecture, et les réglages par `propre()` (`e-app.js`). Un champ neuf s'y ajoute, sinon il est jeté.
- Chargé **entre** les données et le script de la page : il pose ses entrées dans `D.eras`, elles sont comme les autres. Identifiants `p-`. Le Dossier ne le charge pas.
- Le second parcours reçoit un `{ref}` ; l'ordre de sortie non, c'est voulu.
- Un ajout recharge la page. La suppression passe par `oublie()`, qui retire aussi la coche, après une question dans la carte (pas de `confirm()`).
- Le type vient de `CG.badgeLabels`. Pas de niveau : l'ajout reste visible quels que soient les filtres. L'accueil écarte les `p-` de ses décomptes.
- Durée : en minutes, posée dans `e.rt` **et** `window.RT[id]`. Ne pas créer `RT` là où elle n'existe pas (Avatar, Dragon Age, Assassin's Creed…), le champ s'y fie.
- Image réduite à 760 px en WebP, 300 Ko au plus : le stockage fait 5 Mo pour tout le site.

## Export et import

- Le fichier porte coches, ajouts (`mine`), dates et réglages. À l'import la progression est **remplacée**, les ajouts et les dates sont **fusionnés** (`fusionne()`).
- « Tout exporter » sur l'accueil : union des univers sous `universes`, table `UNIVERS`. La clé est celle du champ `universe`, pas celle du stockage (Star Trek : `cg-proto-st` / `startrek`).
- Les deux formats se lisent des deux côtés, grâce à la ligne `if(d&&d.universes) d=d.universes.<clé>||{};` dans chaque page source. **Univers neuf** : `UNIVERS`, cette ligne, et vérifier le `universe` de l'export (le copier-coller emporte celui d'avant).

## Ce qui efface la progression

- Safari efface après sept jours sans visite. `localStorage` est par origine et profil, l'IP n'y est pour rien.
- Réponses : `navigator.storage.persist()` (seulement s'il y a une coche), barre d'installation (exporter, installer, réimporter : l'appli iOS démarre à vide), rappel de sauvegarde (20 coches ou 5 ajouts, une semaine, jamais avec l'autre barre).
- Les barres sont **en bas et en `position:fixed`**, sur `--hud-h` : dans le flux, elles décalaient la page.
- Compter `aria-checked`, jamais `.done` : le Dossier ne pose `done` qu'au clic.
- Écartés : cookie, IndexedDB, File System Access API, compte avec serveur.

## Conforts

- Maj + clic coche une plage ; filtres retenus sous `cg-filtres-<chemin>` (**pas la recherche**) ; « Vous en êtes là » sous la dernière coche.
- Le temps restant en soirées a été **retiré par Niko**.
- **Toujours rejouer un vrai `click()`** : `prog`, `bridge()`, `save()` appartiennent à la page, une écriture directe perdrait le pont entre parcours.
- `offsetParent` est à éviter (lent, `null` si la page n'est pas peinte) : `checkVisibility()`, avec repli sur les ancêtres `hidden` quand `document.body.offsetHeight` vaut 0.

## Dates des coches

`cg-dates` = `{id:"AAAA-MM-JJ"}`, la case cliquée seulement. Toujours la croiser avec la progression : une date peut survivre à sa coche. Exportée, le plus récent gagne ; absente du lien de transfert.

## Avis (`CG_AVIS`, `cg-avis`, dessin `cinema/avis.css`)

- Le système de Niko : **pas de note**, quatre couleurs et leur mot (pas aimé, moyen, aimé, adoré). Jamais la couleur seule, jamais sur la coche ni la ligne : Marvel est déjà rouge. « Terminé » sans avis est **blanc**, pour la même raison.
- **Noter reste facultatif** (Niko) : rien ne retient, ne relance ni ne retarde celui qui coche sans noter. « Masquer les terminés » cache donc la carte aussitôt, c'est voulu.
- Le choix se pose à la place de « Résumé et liens », en absolu : rien ne doit se décaler quand on coche en série. Une plage (Maj) ou un clic rejoué ne demande rien.
- `{id:[avis, jour, rang]}` ; `0` = avis retiré, gardé pour que la fusion ne le ramène pas ; le rang départage deux avis du même jour. À croiser avec la progression, comme les dates. Exporté (`avis`), fusionné à l'import et sur Drive, absent du lien de transfert.
- Un parcours qui découpe autrement (`covers`) partage l'avis dans les deux sens (`jumeaux()`, qui lit `CG_OPT.D`) : le dernier donné gagne.
- Sans image (Dossier, cartes compactes), l'étiquette est `.av-e`, sur la ligne des badges.
- Récapitulatif « Mes avis » : fenêtre du trophée (tous les univers, Dossier et ajouts compris) et panneau « Badges et avis » d'une timeline. Titres lus dans `/search-<langue>.json`.
- Mots des quatre langues dans `CG_AVIS.mots`, hors chaîne de traduction.

## Réglages (`reglages.mjs`, `cg-options`)

- Options : types masqués, niveau minimum, VO, coches, titres originaux, univers masqués ou favoris, anti-spoil (synopsis ; bandes spoilers, `bs` ; affiches floutées ; **la FAQ reste**, sauf les questions qui se disent « spoilers »), cartes compactes, grand texte, contraste, `calme` (sans animations), `arrivee` (sans écran d'arrivée), pays, plateformes, consoles. Une valeur par défaut n'est pas écrite. `cg-opt2` marque l'ancien « calme » coupé en deux.
- **Bande spoiler neuve** : lui donner une des classes que `bs` cache (`bn minor`, `bn major`, `crisis-spoil`, `lore minor`, `lore major`, `fsp`), sinon l'option la laisse à l'écran.
- **Écartés par Niko** : parcours par défaut, thème clair, « À venir » allégé.
- `reglages.mjs` pose dans le `<head>` `CG_OPT` (`o`, `voit()`, `masque`, `ex()`) et la roue ; sous 440 px la roue passe dans le tiroir (`.dw-rg`). Il écrit `/reglages.js`.
- **`voit()` est la seule règle de masquage.** `sansMust` pour DC. Les `p-` ne sont jamais masqués.
- Médias masqués : une case du haut que la page ne recompte pas (`cgEcrit`) se retire avec `hidden`, si son type est touché ; un `style.display` perd contre les `!important` de la feuille.
- `droit` (« Toujours vertical ») : l'appli tourne avec l'écran (`orientation:any` du manifeste) ; le verrou n'existe que dans l'appli installée sur Android, la case ne paraît que là et le `<head>` le repose à chaque page.
- **Trier après la résolution des parcours** (`CG_OPT.garde()` sur `ERAS`), sinon les coches des entrées masquées seraient effacées. Une option ne retire jamais rien du stockage.
- Une ère vidée disparaît, les autres gardent leur rang (`era.rg`, `CG_OPT.rang()`) : encres, `ARTS`, codes. Badges calés sur `PLEIN` et `CG_OPT.voitId`.
- Un lien vers une œuvre masquée suspend le tri. Le rappel dit ce que la page a retiré (`O.stat`).
- Le Dossier trie en ligne, avant `ALL`, sur `k` et `vo`. L'accueil recompte sur `VIS`.
- **Type neuf** : entre seul au panneau ; son pluriel s'écrit dans `PLURIELS` (`reglages.mjs`) et `PLUR` (`e-app.js`).
- **Plateformes** : `plateformes.mjs` écrit `/plateformes.json`, chaque nuit par `plateformes.yml`. `nomCourt()` rogne l'espace final de TMDB.
- Cache des titres originaux : `cg-titres-vo`, une semaine. Pré-rendu et JSON-LD restent entiers.
- Dessin : roue Lucide au trait fin, sans cadre ; panneau en ligne dorée à stations numérotées.
- **`hidden` ne suffit jamais** : `#sieve button[hidden]{display:none!important}`, `img`, `.cx-cpt`…
