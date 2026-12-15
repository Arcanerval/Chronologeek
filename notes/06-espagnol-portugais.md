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
