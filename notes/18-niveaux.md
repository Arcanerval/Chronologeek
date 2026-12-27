# Niveaux d'importance

- `level:"must"` (⭐), `"important"` (🚨), `"bonus"` (rien). DC et Avatar écrivent `imp` pour important : un parseur accepte les deux, **et une entrée sans niveau** (ajouts du visiteur, notes). Les répartitions se comptent dans les données.
- **À l'écran, jamais d'icône ni d'emoji** (Niko) : essentiel = plaque pleine à la couleur de l'univers et station à double anneau ; important = mot en couleur et anneau simple ; optionnel = mot gris et petit anneau. Les filtres reprennent les anneaux. « Optionnel » est un `::before`, pas un `.lv` : beaucoup de sélecteurs lisent `:not(:has(.lv))`.
- Niko tranche les niveaux. Déjà fixés :
  - **Star Trek** : essentiels TOS, TNG, films I à VI, Generations, First Contact, Insurrection, Nemesis, Picard ; importants Enterprise, Discovery, Strange New Worlds, DS9, Voyager ; optionnels Short Treks, TAS, Lower Decks, Prodigy, films Kelvin, Section 31, Starfleet Academy.
  - **Resident Evil** : les quatorze jeux principaux `must` ; films d'animation, Infinite Darkness, Outbreak et Chronicles `important` ; le reste `bonus`, démos comprises.
  - **Jurassic World** : films `must`, séries `important`, romans et court `bonus`.
  - Lignes DC seules : `NIVEAUX` d'`e-dc.html`.
