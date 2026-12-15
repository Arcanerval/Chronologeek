## Niveaux d'importance

`level:"must"` (⭐), `level:"important"` (🚨), `level:"bonus"` (rien).
DC et Avatar écrivent `imp` là où Star Wars et Marvel écrivent `important` : un
parseur doit accepter les deux.
Répartitions actuelles :
Star Wars 78 (9 must / 41 important / 28 bonus), Marvel 123 (49 / 27 / 47),
DC 147 (117 imp / 30 bonus), Avatar 73 (19 / 18 / 36),
The Walking Dead 45 (29 must / 3 important / 13 bonus),
Dragon Age 44 (15 must / 10 important / 19 bonus),
Assassin's Creed 112 (34 must / 37 important / 41 bonus),
DC Animation 80 (61 must / 9 important / 10 bonus),
Jurassic World 13 (7 must / 2 important / 4 bonus) — films essentiels, séries
animées importantes, romans et court métrage optionnels : le texte de Niko
n'en posait aucun, la répartition est déduite de son repère « important to
the overall lore ».
Resident Evil 30 (14 must / 9 important / 7 bonus) — son document ne les pose
pas non plus, il dit seulement « all other medias are bonus content (some
important) ». Niko a tranché le détail le 24 septembre 2026 : les quatorze
jeux de la ligne principale en `must` ; les quatre films d'animation, la
série Infinite Darkness, les deux Outbreak et les deux Chronicles — qui
récapitulent ce qui a déjà été joué — en `important` ; le reste en `bonus`,
dont les deux démos, Beginning Hour et Maiden.
Blade Runner 18 (3 must / 4 important / 11 bonus) — les marques « E » et « I »
du document, le reste étant « bonus content ».
God of War 17 (6 must / 3 important / 8 bonus), *Sons of Sparta* en `bonus` (Niko).

**Star Trek a ses niveaux depuis le 13 novembre 2026**, donnés par Niko série par
série : essentiels The Original Series, The Next Generation, les films I à VI,
Generations, First Contact, Insurrection, Nemesis et Picard ; importants
Enterprise, Discovery, Strange New Worlds, Deep Space Nine et Voyager ; optionnels
Short Treks, The Animated Series, Lower Decks, Prodigy, les trois films Kelvin,
Section 31 et Starfleet Academy. 248 entrées : 52 / 175 / 21. Ils sont dans
`data-startrek-en.js`, et la page a reçu le filtre Niveau, les icônes et
`offLv` sur le modèle de The Walking Dead. Un parseur doit toujours accepter une
entrée sans niveau (les ajouts du visiteur, les notes).
