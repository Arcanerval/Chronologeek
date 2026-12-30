# La publication (`publier.mjs`) et les contrôles

`node _proto/publier.mjs` écrit les pages, `/data/`, `app.js`, puis lance `cablage.mjs` et `verifier.mjs`. Il sort en erreur au moindre doute. Options : `--check`, `--sans-navigateur`, `--sans-vf`. `data/sources.json` dit d'où vient chaque fichier publié.

- Protos en **CRLF**, sortie en LF : un motif `/>` suivi de `\n` ne trouve rien dans un proto.
- **Échafaudage de maquette** (bouton « proto : simuler ») : entre marqueurs `echafaudage-debut` / `echafaudage-fin`, retiré à la publication, `TRACES` vérifie. Rien à changer dans le script pour un nouveau.

## 1. SEO (`_proto/seo.json`, `LOCALES`)

- Les protos sont en `noindex` sans balises ; tout vient de `seo.json`. `og:locale` se déduit de la langue.
- **Titre : 60 signes** marque comprise, la requête d'abord, deux noms propres au plus, et seulement si les données les portent. **Description : 160 signes**, dit combien et d'où à où. Gabarit commun, sans jamais promettre « sans spoil ». Les chiffres se relèvent dans la page affichée.
- Titres calés sur la Search Console, à ne pas défaire : Marvel FR « Marvel dans l'ordre chronologique (MCU) » ; fiches EN « When does X take place in Marvel? » ; « Timeline » dans les titres anglais de TWD, Avatar, DCAMU, DCAU. Les fiches FR gardent « Où placer ».
- Déjà audité, ne pas refaire : h1 unique, canoniques, `hreflang` + `x-default`, descriptions uniques, `og:image`, maillage vers les fiches. `/a-venir` et `/nouveautes` à la racine sont d'anciennes URL en `noindex` + `refresh`, c'est voulu.
- `robots.txt` écarte `/promo/`. **Ne jamais supprimer** `BingSiteAuth.xml` ni `e2b20f36dbee6819992c5982cf8f6cec.txt` (clé IndexNow).

## 2. Liens

- `e-marvel.html` devient `/marvel`, dans le HTML **et dans les données** (`data-news.js`). `localiseLiens()` passe `e-` en `en-`. `LIEN_RE` accepte `\"`.
- Un lien dans la prose **enrobe des mots déjà écrits**, on n'écrit pas de phrase pour lui. Côté anglais : `RETOUCHES` (`notes/09-traduction.md`).

## 3. PWA

- L'en-tête prend `env(safe-area-inset-top)` (bloc `PWA`) : ne pas retirer `black-translucent` sans y penser, le menu iPhone tomberait sous la Dynamic Island.
- **`sw.js` redemande toujours pages, scripts et feuilles (`frais()`)** : GitHub Pages les laisse dix minutes en cache, et l'appli installée montrait l'ancien dessin juste après une publication.
- `PRECACHE` de `sw.js` est tout ou rien : ni l'index de recherche ni le radar n'y entrent.

## 4. Données structurées (`jsonld.mjs`)

- `WebSite` (accueils), `BreadcrumbList`, `ItemList` (univers, accueil, Dossiers), `FAQPage`. Lit les mêmes `data*.js` que la page.
- `type` passe avant `media` : `media` dit quelle fiche ouvrir, pas ce qu'est l'œuvre (romans et DLC en `media:"tv"`). `dlc` et `video` aussi.
- `charge()` connaît le nom du global (`SOURCES`) : `data-dragonage.js` déclare `var DATA_DA`. `decode()` sur tous les titres.
- **Pas d'`ItemList` ni de h3 au Dossier**, délibéré (poids, liste de lecture).
- `FAQPage` : seules les questions qui portent `{name}` entrent ; un titre répété prend ses `subitems`. Il exige que la réponse soit visible, donc le pré-rendu. Pas de résultat enrichi à attendre, il sert les moteurs de réponse.

## 5. Pré-rendu et stabilité (`prerendu.mjs`)

- Pose le texte de chaque entrée dans `<div id="timeline">`, que le JS écrase. Caché par `.js .pr{visibility:hidden}` : **`visibility`, jamais `display`**. Liste noire de champs. `<ul>` au Dossier. `esc()` retire les balises. Posé après le recâblage ; `accroche()` avant.
- **Un bloc qui arrive après le premier rendu se réserve** : une entrée dans `reservations()` de `publier.mjs`, un `CG_RES()` à son insertion. La largeur se choisit en CSS, l'encart par `main::before`.
- **Univers qui entre au radar** : l'inscrire à `RES_RADAR`.
- **Ère ajoutée ou renommée** : publier, `node _proto/mesurer-plans.mjs` (une minute, écrit `plans.json`), publier.
- Polices de repli : `FONTES_REPLI`, `repli()` (lit `font-family:` et `font:`). `size-adjust` est un pourcentage. **Pas de `ch`** sur un élément dont la police se fait attendre : `6.08em` = 12 ch en Big Shoulders 900.

## 6. Autres sorties

- **`sitemap.mjs`** : `lastmod` = dernier commit des sources (aujourd'hui si non commitées), `hreflang` et `x-default` sur chaque URL.
- **IndexNow** : `indexnow.yml` à chaque push qui touche du HTML, jamais depuis `publier.mjs`. « Run workflow » envoie tout. Les commits des bots ne le déclenchent pas.
- **« En bref »** (`bref.mjs`) : barre **repliée** après « Ce qui est écarté » (Niko : ouverte, elle « prend dix fois trop de place »), liste des `must`. DC et DC Animation : sur les pages d'une ligne seulement. Niveaux d'une ligne DC lus dans `NIVEAUX` d'`e-dc.html`.
- **`erreur404.mjs`** : un `404.html` à la racine et un par langue, `noindex` gardé, ni `app.js` ni données ni service worker.
- **`flux.mjs`** : Atom. L'`id` (clé du mois + titre normalisé) ne doit pas changer. « Et avant ça » n'y est pas. Lien visible posé par `e-app.js`, reconnu à `#tag-t`.
- **`recherche.mjs`** : `/search-<langue>.json`, entrées en tableaux `[univers, titre, id, date, précision, autre titre]`.

## 7. Écran d'arrivée (`arrivee.mjs`)

Les lignes jaillissent du Nexus, deviennent des lames, découvrent l'image de chaque univers, s'ouvrent, et le logo rejoint le menu.

- Une fois par session ; `?boot` le force, le réglage `arrivee` le coupe, un clic ou une touche le passe. Environ 3,5 s, **5,2 s au plus**.
- Il attend 1,7 s d'images **et** le document prêt. Les lignes n'attendent aucune image.
- Planches `images/arrivee.webp` et `arrivee-m.webp` : `py _proto/planche-arrivee.py`, cadrage dans `CADRES`.
- **Une image d'univers remplacée** : revoir son cadre dans `CADRES`, relancer la planche. C'est une copie, elle ne suit pas ; `cablage.mjs` arrête la publication (`arrivee-sources.json`).
- **Un univers de plus** : `BOOT_ENCRES`, le nombre en lettres des phrases, `CADRES`, relancer la planche. `cablage.mjs` contrôle.
- Le fond est un pseudo-élément de `<html>` écrit dans le `<head>`. Pas de `<link rel="preload">`. `BOOT_CORPS` est une fonction : l'appeler avec ses parenthèses.
- Vingt phrases par langue, trois sont de Niko mot pour mot. Tient sur une ligne par `--n`.
- **Écartés** : le défilement des images, une image teintée, du texte sur une image.
- Le splash de l'appli installée vient du manifeste (`#131215`), il ne se personnalise pas.

## 8. Fiches d'œuvres (`oeuvres.mjs`)

`/works/<route>/<chemin>`, `/fr/oeuvres/…` et équivalents ES/PT. Rien à écrire à l'ajout d'une œuvre. Le Dossier n'en a pas.

- Une œuvre = titre anglais + fiche TMDB. **Renommer un titre anglais change l'URL.** Dossiers vidés avant écriture. Homonymes : `homonyme`, le type entre dans le `<title>`, jamais dans le h1.
- Adresse de fiche abandonnée après un renommage : l'ajouter à `DEMENAGEES` (`publier.mjs`), sinon l'ancien lien rend une 404.
- Habillage relu dans la page Star Wars publiée (`/works/fiche.css`). Script `e-fiche.js`, publié en `/works/fiche.js`, quatre langues dedans.
- « En bref » sans image, infos sous « Plus d'infos ». Filtres de la timeline parente (`OPTS`), rail depuis `/works/lignes/<route>-<langue>.json` (`ligneJson()`), vue dans l'URL. **Des ✕ par arrêt : retirés par Niko.**
- Œuvre en plusieurs blocs : sélecteur `#f-bloc`, l'ancre porte le bloc. Deux arrêts avant et après (`VOISINS`, identique dans `oeuvres.mjs` et `e-fiche.js`).
- « Résumé des épisodes » : `series()` → `eps`. Cinq au plus, fermé si anti-spoil.
- « Les volumes » : `couvertures.json` à la main (ISBN, numéros ; `r` recueil d'un FCBD ; `f`/`u` visuel de presse ; `f` seul = image de Niko), puis `py _proto/couvertures.py`. **Regarder chaque couverture neuve**, un ISBN faux rend un autre livre. Années : `sorties/numeros.mjs`.
- L'image d'une carte de timeline mène à la fiche (`versFiche()`), le reste déplie.

## 9. Itinéraire (fin d'`e-app.js`)

- « Calculer mon itinéraire » ou `?vers=<id>` ouvre la fenêtre ; le résultat est **une page** : `?de=&a=&f=` + `#rewatch`/`#replay`/`#release`. `trajet()` d'`e-perso.js` trie avant le rendu, le stockage n'est pas touché.
- Ce sont les filtres qui décident, les autres réalités de Marvel ne sont pas écartées d'office. Partager prend le parcours affiché (`modeIti()`, `baseIti()`).
- Le Dossier n'en a pas. Jamais le mot « requis » : le niveau dit l'essentiel, pas la dépendance.
- Dans ce bloc, ne pas redéclarer `adresse()` ni nommer une fonction `BASE` : ça masque l'existant sans erreur.

## 10. Vérifier

- `py _proto/serveur.py 8951` sert le site comme GitHub Pages (`http.server` ne connaît pas les URL sans extension).
- **`node _proto/verifier.mjs`** : toutes les pages dans Chromium, à 1366 et 375 px. **Un échec = ne pas commiter.** `verifier.mjs starwars dc` pour quelques pages (sans `/` en tête), `--part=1/3` pour lancer trois parts de front, `--tout` montre les avertissements.
- Il relève : erreurs JS, 4xx, images et liens morts, « undefined » / « NaN », h1, `.pr` resté, ancres, service worker, contenu coupé, `:hover` nu, `id` en double, chiffres servis ≠ affichés. **Il n'ouvre pas** les pages « Que regarder avant… » ni toutes les fiches.
- `scrollWidth` ne voit pas un débordement (`overflow-x:clip`). Un contrôle ajouté se prouve en le voyant échouer.

## 11. Tactile (`tactile.mjs`)

- Chaque `:hover` est enveloppé dans `@media(hover:hover) and (pointer:fine)`. Un sélecteur **concaténé** en JS n'est pas vu : écrire la media query à la main.
- Ce que montre le survol doit se montrer autrement au doigt. L'appui (`:active`) passe par `scale`, jamais `transform`.
- Zone de tap agrandie par un `::before` transparent (pas sur un bouton qui en a déjà un). Champs à 16 px ; jamais `maximum-scale=1`.
- Le survol collé et le zoom ne se voient que sur un vrai téléphone.

## 12. Badges VO (`verifier-vf.mjs`)

- Demande à la BnF si une œuvre écrite badgée VO a paru en français. **Il signale, Niko tranche** : `rapport-vf.md`. `verifier-vf.mjs [univers…]`, `--temoin` (preuve), `--rafraichir`.
- Lit `lang:'vo'` (timelines) et `vo:true` (Dossier). L'écran n'y entre pas (`ECRAN`) : « jamais doublé vaut VO, même sous-titré ».
- Changer `notices()` ou la lecture d'Open Library : monter `FORME`. *Legacy* est un faux positif connu.
- Lancé par `publier.mjs` quand une route neuve manque à `verifier-vf.json`. Il ne bloque jamais (code 3 hors ligne).
