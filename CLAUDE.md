# Chronologeek

Timelines geek, site statique (HTML/CSS/JS vanilla) sur GitHub Pages, `chronologeek.app`. Dix-neuf univers et un Dossier, en anglais (racine), `/fr/`, `/es/`, `/pt/`.

## Les notes

Le détail est dans `notes/`. **Lire la note du sujet avant d'y toucher, et elle seule. Avant de proposer une idée : `21-tranche.md`.** Une décision ou une leçon neuve s'écrit dans sa note, en une ou deux lignes : la règle et sa raison, sans récit ni mesure. L'historique long est dans git (`git show 3e4a5168a:notes/<fichier>`).

| sujet | note |
|---|---|
| univers : clé, route, source à éditer | `notes/01-chaine-et-univers.md` |
| couleurs, badges de type, contraste | `notes/02-charte-couleurs.md` |
| composants supprimés, `PRECACHE` | `notes/03-refonte-remplace.md` |
| `radar.py`, `runtime.py`, « À venir » | `notes/04-radar.md` |
| Blade Runner, Monsterverse, Borderlands, Zelda, God of War, Alien / Predator, Pokémon | `notes/05-univers-13-a-18.md` |
| espagnol, portugais | `notes/06-espagnol-portugais.md` |
| parcours, ordre de sortie, une URL par ligne | `notes/07-parcours-ordre-sortie.md` |
| pages en colonnes, onglets | `notes/08-colonnes-paralleles-dc.md` |
| traduction FR / EN, `sync.py`, renommages, décomptes, contenu du Dossier | `notes/09-traduction.md` |
| `publier.mjs`, SEO, écran d'arrivée, fiches d'œuvres, itinéraire, `verifier.mjs`, tactile, badges VO | `notes/10-publication.md` |
| menu, h1, pied de page, contact, Ko-fi | `notes/11-menu-h1-pied.md` |
| Suggérer, Mes ajouts, export, sauvegarde, réglages | `notes/12-ajouts-progression-reglages.md` |
| Où regarder / jouer / lire, synopsis de jeux, encart, recherche | `notes/13-fiche-tmdb-encart-recherche.md` |
| imports, « Que regarder avant… », FAQ, bandeaux d'histoire, widgets, récap, vote, Drive, confidentialité, agenda, partage | `notes/14-imports-outils-accueil.md` |
| Star Wars : Resistance, Forces of Destiny ; repère EN PARALLÈLE | `notes/15-star-wars-ajouts-parallele.md` |
| plan de métro, billet, train, véhicules | `notes/16-plan-de-metro.md` |
| style plat, taille des cartes, coche, images | `notes/17-aplats-images.md` |
| niveaux d'importance | `notes/18-niveaux.md` |
| ajouter un univers | `notes/19-ajout-univers.md` |
| reste à faire, ce qui se tient à la main | `notes/20-reste-a-faire.md` |
| **ce qui est tranché** | `notes/21-tranche.md` |
| dessin « Cinéma » (`_proto/cinema/`) | `notes/22-cinema.md` |

Ajout d'un média ou d'un univers : suivre aussi la checklist de la mémoire.

## La chaîne : les pages publiées ne s'éditent jamais

Tout sort de `_proto/`. Une retouche faite dans `starwars.html`, `/data/`, `app.js` ou `cinema.css` est perdue à la publication suivante, sans message.

```
1. la source        e-*.html + data*.js  (français : Star Wars, Marvel, DC, Avatar, accueil, Dossiers, À venir, Nouveautés)
                    en-*.html + data-*-en.js  (anglais : tous les autres univers ; parfois écrits par construire-<u>.mjs)
2. l'autre langue   français → node _proto/traduire.mjs puis traduire-pages.mjs
                    anglais  → node _proto/traduire-<u>.mjs
3. ES et PT         node _proto/traduire-es.mjs puis traduire-pt.mjs ; moteur-es.mjs et moteur-pt.mjs si e-app.js a changé
4. le site          node _proto/publier.mjs   (lance cablage.mjs et verifier.mjs)
```

- Un univers à source anglaise n'entre **jamais** dans `PAGES` de `traduire-pages.mjs` : il écraserait la source.
- Un fichier produit (`en-*` d'une source française, `e-*` d'une source anglaise, `es-*`, `pt-*`, `e-app-es.js`) se corrige dans la table de traduction, puis on relance.
- `py sync.py check` : parité des langues (`py`, pas `python`). `py _proto/serveur.py 8951` : le site en local. `node _proto/verifier.mjs [pages]` : **un échec = ne pas commiter**.

## Règles qui valent partout

- **Le mode de défaillance ici est le silence** : une page qui charge sans erreur peut être fausse. Vérifier au navigateur, au DOM.
- Le dessin s'écrit dans `_proto/cinema/` : un `<style>` de source ne se verra pas.
- Site plat : ni lueur, ni flou, ni dégradé décoratif, coins à 3 px au plus.
- Un attribut `hidden` ne suffit jamais : poser `[hidden]{display:none}` en face.
- Image neuve : WebP, taille d'affichage ×4.
- Une date de timeline ne se traduit pas (« BC » reste « BC »).
- Une correction ou un oubli rattrapé n'entre pas aux Nouveautés et ne bouge pas le mois « À jour ».

## Pièges

- `const X` au premier niveau n'est pas sur `window` : lire l'identifiant nu, protégé par `typeof`.
- Un parseur d'entrées accepte la clé avec et sans guillemets (`{id:` et `{"id":`), et apparie la même quote (apostrophes internes).
- `crisis-start` (DC) est un `type:"separator"`, pas une entrée.
- Filtres : zéro type coché affiche zéro entrée, jamais toute la timeline.
- Wikis Fandom : API MediaWiki standard, `/api/v1` rend 403. OpenLibrary : 350 ms entre requêtes, ISBN d'abord. TMDB : sociétés résolues par nom.
- Émojis drapeaux invisibles sous Windows : images.

## Textes

- **Ne jamais réécrire un texte de Niko** : l'extraire mot pour mot et vérifier par script que chaque fragment affiché existe dans sa source. Seules exceptions, à signaler : un intitulé de structure absent, la majuscule d'une phrase découpée.
- Ses fautes d'orthographe se corrigent d'office, en le disant. Pas les tournures, ni les abréviations, ni le vocabulaire.
- Le français **vouvoie**. Le site dit « je » (*I*, *yo*, *eu*), jamais « nous », sauf le « nous » qui inclut le lecteur.
- Deux-points : espacé en français, même dans un titre anglais (« Dragon Age : Origins ») ; collé en anglais, comme « ? » et « ! ».
