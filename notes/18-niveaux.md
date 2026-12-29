# Niveaux d'importance

- `level:"must"` (⭐), `"important"` (🚨), `"bonus"` (rien). DC et Avatar écrivent `imp` pour important : un parseur accepte les deux, **et une entrée sans niveau** (ajouts du visiteur, notes). Les répartitions se comptent dans les données.
- **À l'écran : le talon du billet** (choisi par Niko, 27 décembre 2026), jamais d'icône ni d'emoji. Au bord gauche de l'image, perforé, le mot debout : couleur de l'univers, blanc, pointillés. Dans `cartes.css` (`.bu-fig::before`, mots `--n-m` `--n-i` `--n-b` par langue) et `fiche.css` (`.f-tal`). Les filtres portent sa miniature ; en cartes compactes, sans image, il se couche devant le type.
- L'image se réduit de `--tw` et n'est pas rognée : un logo au bord gauche serait coupé. Ce qui se pose sur l'image part de `--tw` (« terminé »).
- L'optionnel n'a pas de `.lv` : beaucoup de sélecteurs lisent `:not(:has(.lv))`.
- Niko tranche les niveaux. Déjà fixés :
  - **Star Trek** : essentiels TOS, TNG, films I à VI, Generations, First Contact, Insurrection, Nemesis, Picard ; importants Enterprise, Discovery, Strange New Worlds, DS9, Voyager ; optionnels Short Treks, TAS, Lower Decks, Prodigy, films Kelvin, Section 31, Starfleet Academy.
  - **Star Wars** : The Bad Batch et Maul `important`.
  - **Resident Evil** : les quatorze jeux principaux `must` ; films d'animation, Infinite Darkness, Outbreak et Chronicles `important` ; le reste `bonus`, démos comprises.
  - **Jurassic World** : films `must`, séries `important`, romans et court `bonus`.
  - **DC** : Smallville `bonus` (29 décembre 2026).
  - Lignes DC seules : `NIVEAUX` d'`e-dc.html`.
