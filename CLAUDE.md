# Chronologeek

Référence mondiale des timelines geek, publiée sur GitHub Pages à `chronologeek.app`.
Site statique : HTML/CSS/JS vanilla, pas de build front, pas de framework.
Des scripts Python génèrent ou enrichissent les pages et sont lancés par GitHub Actions.

## Comment lire ce fichier

Ce fichier ne tient que l'essentiel. **Le détail vit dans `notes/`**, un fichier par
sujet, recopié mot pour mot de l'ancien `CLAUDE.md` (366 Ko, découpé le 15 décembre
2026 parce qu'il coûtait ~100 000 tokens à chaque requête).

**Règle : avant de travailler sur un sujet, lire la note correspondante en entier.**
Avant de proposer une idée, relire `notes/21-tranche.md` : ce qui y est écarté ne
se repropose pas. Une décision ou une leçon nouvelle s'écrit dans la note de son
sujet, jamais ici, sauf si c'est une règle qui vaut pour tout le dépôt.

| sujet | note |
|---|---|
| la chaîne de chaque univers, dates de publication, sources FR ou EN | `notes/01-chaine-et-univers.md` |
| couleurs des univers, badges, cases | `notes/02-charte-couleurs.md` |
| composants supprimés par la refonte, `PRECACHE` | `notes/03-refonte-remplace.md` |
| `radar.py`, `runtime.py`, sources du radar, épisodes, dates, affiches, fiche TMDB du radar | `notes/04-radar.md` |
| Blade Runner, Monsterverse, Borderlands, Zelda, God of War, Alien / Predator | `notes/05-univers-13-a-18.md` |
| espagnol, portugais (`traduire-langue.mjs`, `_proto/es/`, `_proto/pt/`, titres, VO) | `notes/06-espagnol-portugais.md` |
| parcours (rewatch, replay), ordre de sortie, `detailler-sortie.mjs`, lignes DC, URL par ligne | `notes/07-parcours-ordre-sortie.md` |
| colonnes parallèles de DC (onglets, `--stick`) | `notes/08-colonnes-paralleles-dc.md` |
| `sync.py`, `traduire.mjs`, `traduire-pages.mjs`, chaînes inversées, lexique, renommages, pièges de traduction | `notes/09-traduction.md` |
| `publier.mjs` (SEO, liens, PWA, JSON-LD, FAQPage, pré-rendu, sitemap, IndexNow, « En bref », 404, flux, recherche, écran d'arrivée, fiches d'œuvres), `verifier.mjs`, `verifier-vf.mjs` | `notes/10-publication.md` |
| menu, h1 et h3, pied de page, contact, Ko-fi | `notes/11-menu-h1-pied.md` |
| Suggérer / Mes ajouts (`e-perso.js`), export, rappel de sauvegarde, conforts, dates des coches, réglages | `notes/12-ajouts-progression-reglages.md` |
| Où regarder / jouer / lire, synopsis de jeux, encart « prochaine sortie », recherche, titres d'origine | `notes/13-fiche-tmdb-encart-recherche.md` |
| imports Letterboxd et Trakt, accessibilité, « Que regarder avant… », FAQ de l'accueil, intégrer, récap, vote, Drive, confidentialité, lien de transfert, agenda, carte et affiche, impression | `notes/14-imports-outils-accueil.md` |
| Resistance, Forces of Destiny, repère EN PARALLÈLE | `notes/15-star-wars-ajouts-parallele.md` |
| plan de métro (pages, billet, train, véhicules) | `notes/16-plan-de-metro.md` |
| aplats (le style plat), hiérarchie de liste, images (WebP ×4, `alt`) | `notes/17-aplats-images.md` |
| niveaux d'importance et répartitions | `notes/18-niveaux.md` |
| ajouter un univers : tous les points de câblage | `notes/19-ajout-univers.md` |
| ce qui reste à faire | `notes/20-reste-a-faire.md` |
| ce qui est tranché et ne revient pas | `notes/21-tranche.md` |
| le dessin « Cinéma » : menu, pied, haut de page, réglages, `cinema.mjs`, `_proto/cinema/` | `notes/22-cinema.md` |

Les mémoires (`MEMORY.md`) gardent leurs propres checklists : ajout d'un média,
ajout d'un univers. Elles restent valables.

## Structure

- Racine = version **anglaise** : `starwars.html`, `marvel.html`, `dc.html`,
  `avatar.html`, `startrek.html`, `walkingdead.html`, `dragonage.html`,
  `assassinscreed.html`, `dcanimation.html`, `jurassicworld.html`
- `/fr/` = version **française**, mêmes noms de fichiers
- `/deep-dives/star-wars.html` et `/fr/dossiers/star-wars.html` = le Dossier
  (550 romans, comics, mangas et fictions audio, plus 63 repères écran)
- `index.html`, `whats-new.html` / `nouveautes.html`, `upcoming.html` / `a-venir.html`
- `/data/` — les entrées de chaque page, `<nom de page>-fr.js` et `-en.js`
- `app.js` — le moteur, bilingue, un seul fichier
- `radar.html` — vue interne du radar, `noindex`, hors du site public


### Ce qui s'édite, et ce qui se produit

**Les pages du site ne s'éditent jamais.** Elles sont produites depuis `_proto/` par
`node _proto/publier.mjs`, et toute retouche faite directement dans `starwars.html`
(ou `/data/`, `app.js`) est perdue à la publication suivante — sans erreur, sans message.

```
_proto/e-*.html + _proto/data*.js        ← le français, écrit à la main
        │  node _proto/traduire.mjs           les données anglaises
        │  node _proto/traduire-pages.mjs     les pages anglaises
        ▼
_proto/en-*.html + _proto/data-*-en.js
        │  node _proto/traduire-es.mjs puis traduire-pt.mjs (après FR et EN)
        │  node _proto/publier.mjs            (lance cablage.mjs et verifier.mjs)
        ▼
pages FR / EN / ES / PT + /data/ + app.js ← le site, jamais édité à la main
```

- **Source française** : Star Wars, Marvel, DC, Avatar Legends (`data-avatar.js`
  s'édite à la main), l'accueil, les Dossiers, À venir, Nouveautés.
- **Chaînes inversées, source anglaise** (`en-<u>.html` + `data-<u>-en.js`, le
  français tiré par `node _proto/traduire-<u>.mjs`) : Star Trek, The Walking Dead,
  Dragon Age, Assassin's Creed, DC Animation, Jurassic World, The Witcher, Resident
  Evil, Blade Runner, Monsterverse, Borderlands, Zelda, God of War, Alien / Predator.
  Certaines ont un `construire-<u>.mjs` qui écrit la source : c'est lui qu'on corrige.
  **Ne jamais les inscrire dans `PAGES` de `traduire-pages.mjs`** : il écraserait la source.
- **Ne jamais éditer un `en-*` produit, `e-app-es.js` ni `e-app-pt.js`** : corriger
  la table de traduction du script concerné, puis relancer.
- `py sync.py check` vérifie la parité des langues (`py`, pas `python`).
- `py _proto/serveur.py 8951` sert le site comme GitHub Pages ; `node _proto/verifier.mjs`
  ouvre les pages dans Chromium. **Un échec veut dire : ne pas commiter.**
- Règle absolue : toute modification vaut dans toutes les langues — la chaîne l'assure.

### Règles qui valent partout

- **Le dessin vit dans `_proto/cinema/`**, posé en `!important` par-dessus le CSS des sources
  (`notes/22-cinema.md`) : une règle de dessin s'écrit là, un `<style>` de source ne se verra pas.
- **Le site est plat** : ni lueur, ni flou, ni dégradé décoratif, coins à 3 px au plus
  (détail dans `notes/17-aplats-images.md`).
- **Un attribut `hidden` ne suffit jamais** : il faut la règle `[hidden]{display:none}` en face.
- **Une image neuve se pose à sa taille d'affichage ×4, en WebP.**
- **Une date de timeline ne se traduit jamais** (« BC » reste « BC »).
- **Une correction ou un oubli rattrapé n'entre pas aux Nouveautés** et ne bouge pas
  le mois « À jour ».
- **Le mode de défaillance de ce dépôt est le silence** : une page qui charge sans
  erreur peut être fausse. Vérifier au navigateur, au DOM, pas dans le fichier.

## Pièges déjà rencontrés

- `const RT` au premier niveau d'un script **n'est pas** sur `window` : lire l'identifiant
  nu protégé par `typeof`, jamais `window.RT`.
- Un parseur d'entrées doit accepter la clé **avec et sans guillemets** : les pages
  d'avant écrivaient `{id:"sw-ep1"`, les données de la refonte sortent d'une
  sérialisation JSON et écrivent `{"id":"sw-ep1"`. Une seule des deux formes rend
  zéro entrée — sans erreur et sans message.
- Les apostrophes internes (`Propriété d'Ezra Bridger`) cassent un regex naïf :
  apparier la même quote.
- `crisis-start` est un `type:"separator"`, pas une entrée : DC compte 146 entrées
  et 147 identifiants. Ce n'est pas un manque.
- Wookieepedia : l'API `/api/v1` de Fandom renvoie 403, passer par l'API MediaWiki standard.
- TMDB : résoudre les identifiants de société dynamiquement, jamais en dur.
- OpenLibrary : espacer les requêtes de 350 ms, dédupliquer le cache, préférer les ISBN directs.
- Les émojis drapeaux ne s'affichent pas sur Windows : utiliser des SVG pour les
  sélecteurs de langue.
- `openpyxl` en `read_only` : vérifier la longueur des tuples, les lignes vides en
  renvoient des courts.
- Ne pas remettre l'échappatoire `showTypes.size===0` dans `applyFilters` : zéro type
  coché doit afficher zéro entrée, sinon décocher tout réaffiche toute la timeline.

## Registre et ponctuation, harmonisés le 30 septembre 2026

Relevés par un audit complet du site (36 pages × 5 largeurs, de 320 à
1 366 px). Trois règles, chacune tenue par la chaîne et non à la main :

- **Le site vouvoie, partout.** `CG.t` tutoyait encore (« Essaie une autre
  orthographe », « ta progression »), comme les descriptions SEO (« Coche ce
  que tu as complété », devenu « Cochez ce que vous avez fini » pour tenir
  sous 160 signes) et le h1 de l'accueil, devenu « Choisissez votre
  univers ». `REGISTRE` de `traduire-pages.mjs` reste : il sert à retrouver
  l'anglais de la prod, qui tutoyait. Les quatre libellés de `CG.t` ont leur
  anglais dans `TRADUCTIONS` de `traduire.mjs` — le témoin de fraîcheur
  l'écartait, la phrase française ayant bougé.
- **L'anglais ne met pas d'espace devant « : ? ! ».** `typoEn()` de
  `traduire.mjs` le retire à la sérialisation : 241 titres du Dossier, 44
  chez Avatar. Dans les sources anglaises, ça se corrige à la main — et la
  clé de `traductions-<u>.mjs` avec, sans quoi le français ne se retrouve
  plus.
- **Le français espace le deux-points, même dans un titre resté anglais**
  — « Dragon Age : Origins », comme « Star Trek : Voyager ».
  `_proto/typo-fr.mjs` l'applique à la sortie des chaînes inversées (TWD,
  Dragon Age, DC Animation, The Witcher) sur `title`, `desc`, `note(s)` et
  `intro`, et le Dossier a été corrigé dans sa source. Une chaîne inversée
  qui recopierait un deux-points collé l'importe : la brancher là.

**Le site parle à la première personne**, tranché par Niko le 29 novembre 2026 :
« je » quand c'est l'auteur ou le site qui parle (FAQ, confidentialité, page
Doomsday ; *I*, *yo*, *eu* dans les autres langues), jamais « nous ». Le « nous »
qui inclut le lecteur reste — « le one shot nous apprend », les « we will come
back to it » des guides de Niko. Un texte neuf écrit pour le site part au « je ».

Et le témoin de fraîcheur de `traduire.mjs` compare désormais **sans la
graphie** — espace du deux-points, apostrophe, casse : corriger
« Vader'S Castle » ne doit pas faire jeter l'anglais juste.

## Les textes de Niko

**Ne jamais réécrire ses textes.** Quand il fournit un texte, l'extraire mot pour mot
et vérifier par script que chaque fragment affiché existe à l'identique dans la source.
Reformuler, condenser ou « améliorer » sa prose est une erreur, pas une initiative.

Seules exceptions admises, et à signaler explicitement : les intitulés de structure
(titres de cartes, libellés de catégories) quand sa version en prose n'en a pas,
et la majuscule initiale quand on découpe une phrase.

**Les fautes d'orthographe se corrigent d'office**, tranché par Niko le
6 septembre 2026 : on corrige sans demander, et on le dit dans la réponse. Ce
n'est pas une réécriture — l'intention et les mots restent les siens, seule la
graphie est remise droite. Premier cas : « Reseting the time loop », l'une des
vingt phrases de l'écran d'arrivée, passée à « Resetting ». Cela ne s'étend ni
aux tournures, ni aux abréviations, ni au vocabulaire, qui restent intouchables.

