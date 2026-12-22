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

  **Le plan de ligne et le billet, le 22 décembre 2026.** Quatre blocs
  bougeaient encore sur connexion lente (mesuré à 390 et 1 440 px, cache coupé) :
  - **Le plan** (`#ln-map`, `#metro` de l'accueil) est dessiné par le script de
    fin de corps : la page se peignait avant, plan vide, puis le billet
    « Commencer » descendait de 50 à 110 px sous le doigt. Sa hauteur suit les
    étages d'étiquettes, donc les textes et la langue : elle se mesure par
    `node _proto/mesurer-plans.mjs` (une minute), qui écrit `_proto/plans.json`,
    et `reservePlan()` de `publier.mjs` la pose en CSS par paliers, sur le plan
    **vide seulement**. Le palier de 385 px n'est pas décoratif : à 375 et à
    390 px de large, un étage d'étiquettes (23 px) apparaît ou non.
    **Une ère ajoutée ou renommée : publier, `mesurer-plans.mjs`, publier.**
    `verifier.mjs` le réclame dès 6 px d'écart.
  - **Le billet** (`t-nm`, `t-st`) était vide dans le HTML : `decomptes.mjs` y
    écrit la première œuvre et sa station.
  - **L'encart « prochaine sortie »** : Resident Evil, Blade Runner, Monsterverse
    et God of War manquaient à `RES_RADAR`. **Un univers qui entre au radar
    s'y inscrit.**
  - **La page Doomsday** n'avait pas les polices de repli : `repli()` ne lisait
    que `font-family:`, pas la forme courte `font:900 26px 'Big Shoulders
    Display'`. Il lit les deux, et la page précharge ses deux polices.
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
ce qui était faisable : `background_color` et `theme_color` valent `#131215`
(l'encre du site ; `#08080f` jusqu'au 22 décembre 2026),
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
l'arrivée, sur la branche de l'arrivée (**les autres réalités de Marvel ne sont plus
écartées d'office** depuis le 16 décembre 2026 : Loki « hors du temps », Deadpool &
Wolverine et Les 4 Fantastiques manquaient au trajet d'Endgame à Doomsday. Tranché par
Niko : ce sont les filtres qui décident — Spider-Verse et Fox / X-Men cochés, ils sont
dans le trajet ; décochés, ils n'y sont pas. Même chose pour « les essentiels avant
elle » des fiches d'œuvres) : plan,
billet, compteurs et rail suivent seuls, rien ne quitte le stockage. Un bandeau en tête du
premier écran dit le trajet, ses arrêts et son temps, avec Partager, Modifier et Toute la
timeline. **Partager prend le parcours et la ligne que la page affiche**
(`modeIti()`, `baseIti()`), pas seulement le hash : un parcours retenu d'une visite à
l'autre n'est pas dans l'adresse, et le lien s'ouvrait en découverte chez qui le
recevait (corrigé le 16 décembre 2026). Ne pas nommer une fonction `BASE` dans ce
bloc : la variable `BASE` des fiches la masque, et le clic tombe en erreur sans que
`verifier.mjs` le voie. Les filtres de l'URL ne s'écrivent pas dans ceux que le visiteur a retenus. Ce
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
de `/` en tête : il le prend pour un chemin Windows). **`--part=1/3`** n'en
ouvre qu'un tiers : le site a 136 pages, trois parts se lancent de front.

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

### Le site sous le doigt : `tactile.mjs`

Posé le 22 décembre 2026, demandé par Niko. Un module, appelé par `publier.mjs` :
**les sources n'ont rien à écrire de plus.**

- **Le survol est réservé à la souris.** Un téléphone n'a pas de survol : il
  l'imite au premier tap et le laisse collé, donc une carte touchée restait
  décalée. `survol()` enveloppe chaque règle `:hover` dans
  `@media(hover:hover) and (pointer:fine)`, dans les pages et dans le CSS écrit
  par les scripts. Il ne lit que la règle **entière dans une seule chaîne** : si
  le sélecteur est concaténé (`B + ' .bu-card:hover{…}'`), la media query
  s'écrit à la main. `verifier.mjs` sort en erreur sur un `:hover` nu, lu
  dans les feuilles telles que le navigateur les tient.
- **Ce que le survol montrait doit se montrer autrement.** Le lien de partage
  d'une carte n'apparaissait que par ce survol collé ; il s'affiche maintenant
  carte ouverte, et partout au Dossier, dont les cartes ne s'ouvrent pas.
- **L'appui répond** (`:active`) par `scale`, jamais par `transform` : la case,
  le ticket et les arrêts du plan ont déjà le leur. Safari ne l'applique que
  si la page écoute `touchstart`, d'où l'écouteur vide.
- **Une zone de tap s'agrandit par un `::before` transparent**, sans toucher au
  dessin : la case fait 26 px et se tape sur 46. Les arrêts du plan ne
  grandissent qu'en hauteur, ils sont à 15 px l'un de l'autre chez The Walking
  Dead. Un bouton qui a déjà un `::before` ne s'y inscrit pas.
- **Les champs font 16 px au doigt** : en dessous, un iPhone zoome dans le champ
  et ne revient pas. **Jamais `maximum-scale=1`**, qui interdit le zoom à ceux
  qui en ont besoin.

- **Le bouton « remonter » montre sa seconde image à l'appui et pendant toute la
  remontée** (classe `monte`, retirée 0,7 s après l'arrivée) : elle vivait au survol
  seul, donc jamais sur un téléphone.

Le survol collé, l'éclair gris au tap et le zoom ne se reproduisent pas dans
l'émulation d'un navigateur : ils se jugent sur un vrai téléphone.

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

**La bande du haut s'accorde à la publication (22 décembre 2026).** Une ligne
tirée d'un guide gardait ses cases : « 0 Série », « 1 Jeux ». `accorderBande()`
de `decomptes.mjs` masque une case à zéro et met un « 1 » au singulier. **Un
libellé pluriel neuf s'ajoute à `SINGULIER`, dans les quatre langues** : inconnu,
il est signalé à la publication. Et `verifier.mjs` refuse désormais deux éléments
au même `id`.
