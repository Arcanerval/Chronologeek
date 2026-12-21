/* ═══ LE FRANÇAIS ÉCRIT DE JURASSIC WORLD ═════════════════════════════
   Trois listes, et la distinction compte.

   `JW_IDENTIQUES` — ce qui ne se traduit pas. Rien n'y est écrit, donc
   rien n'en repart à la relecture.

   `JW_RETROUVES` — les titres d'exploitation française. Ils ne sont pas
   écrits : ils viennent de TMDB en fr-FR, et celui du roman de Claire du
   catalogue de la BnF (« Le Destin de Claire », Glénat jeunesse, 2018).
   Les deux Maisie Lockwood n'ont pas d'édition française : ils gardent
   leur titre et prennent le badge VO. Battle at Big Rock aussi, à la
   demande de Niko, bien que TMDB lui connaisse « La Bataille de Big Rock ».

   `JW_TRADUCTIONS` — ce qui est vraiment écrit, et qui part en relecture :
   l'accroche, le repère des séries animées, ce qui est écarté, les quatre
   ères, les badges et les trois résumés de romans. Le deux-points des
   titres restés anglais y est aussi : le nom ne se traduit pas, la
   ponctuation si — c'est la règle de Star Trek.
   ═════════════════════════════════════════════════════════════════════ */

export const JW_IDENTIQUES = [
  'Jurassic World',
  'Jurassic Park',
  'Jurassic Park III',
  'Chronologeek — Jurassic World (proto E)',
  // le titre de la maquette métro, remplacé à sa génération
  'Chronologeek — Jurassic World (mock-up: metro line)',
  '50 h',
  /* les deux surnoms de bande : ce sont des noms propres, comme
     Flashpoint ou Knightfall chez DC Animation */
  'Camp Fam',
  'Nublar Six',
  /* le court garde son titre dans les deux langues, à la demande de Niko :
     il n'existe qu'en anglais, sur YouTube, et porte le badge VO */
  'Battle at Big Rock',
  /* le nom du fichier d'export, la clé de stockage, la clé d'univers et
     le visuel : une seule copie sert les deux langues */
  'chronologeek-jurassicworld.json',
  'jurassic',
  'cg-proto-jurassic',
  '/images/jurassicworld.webp',
];

export const JW_RETROUVES = [
  ['The Lost World: Jurassic Park', 'Le Monde perdu : Jurassic Park'],
  ['Jurassic World: Camp Cretaceous', 'Jurassic World : La Colo du Crétacé'],
  ['Jurassic World: Fallen Kingdom', 'Jurassic World : Fallen Kingdom'],
  ['Jurassic World: Dominion', 'Jurassic World : Le Monde d’après'],
  ['Jurassic World: Chaos Theory', 'Jurassic World : La théorie du chaos'],
  ['Jurassic World: Rebirth', 'Jurassic World : Renaissance'],
  ['The Evolution of Claire', 'Le Destin de Claire'],
  /* le libellé du lien des shorts d'Avatar Legends */
  ['Watch on YouTube', 'Regarder sur YouTube'],
];

export const JW_TRADUCTIONS = [
  // Le repère EN PARALLÈLE, 30 novembre 2026, rewatch seulement
  ['FLASHBACKS &amp; PARALLELS', 'FLASHBACKS &amp; PARALLÈLES'],
  ['Some events work better as a FLASHBACK for understanding, and are marked as such. Others happen at the same time as a media before them and since you can’t watch both of them at the same time they are marked PARALLEL and are detailed further so you understand better the timeline.',
   'Certains événements se comprennent mieux en FLASHBACK, et sont signalés comme tels. D’autres se déroulent en même temps qu’un média qui les précède : comme on ne peut pas regarder les deux à la fois, ils sont marqués EN PARALLÈLE et détaillés pour mieux comprendre la timeline.'],
  ['PARALLEL', 'EN PARALLÈLE'],
  ['During Jurassic World', 'Pendant Jurassic World'],
  // Corrections de Niko du 6 décembre 2026 : repères de la découverte,
  // et les sites de marketing viral dans « Ce qui est écarté »
  ['During and after Jurassic World', 'Pendant et après Jurassic World'],
  ['Before and during Dominion', 'Avant et pendant Le Monde d’après'],
  ['The epilogue of the last episode of the show spoils a major element of Fallen Kingdom, if you care, stop the episode at the end when it flashforwards and watch the end after Fallen Kingdom',
   'L’épilogue du dernier épisode de la série dévoile un élément majeur de Fallen Kingdom : si ça vous importe, arrêtez l’épisode quand il fait un bond dans le futur, et regardez la fin après Fallen Kingdom'],
  ['The viral marketing websites', 'Les sites de marketing viral'],
  ['You can find them', 'Vous les trouverez'],
  ['here', 'ici'],
  [', they add a bit of lore to the Jurassic World movies.', ', ils ajoutent un peu de lore aux films Jurassic World.'],
  ['During Jurassic World: Dominion', 'Pendant Jurassic World : Le Monde d’après'],
  // « Remaining » et « completed » à l'accroche depuis le 21 septembre 2026
  ['Remaining', 'Restant'],
  ['Check off what you\'ve completed — your progress is saved.', 'Cochez ce que vous avez complété, votre progression est sauvegardée.'],
  // « completed » partout depuis le 21 septembre 2026 : une timeline qui mêle
  // livres, jeux et écrans ne dit plus un verbe en oubliant les autres
  ['completed', 'terminés'],
  ['completed</span>', 'terminés</span>'],
  ['Hide completed', 'Masquer les terminés'],
  /* les badges */
  ['Welcome to Jurassic Park', 'Bienvenue à Jurassic Park'],
  ['The three Jurassic Park movies completed', 'Les trois films Jurassic Park terminés'],
  ['Camp Cretaceous completed', 'La Colo du Crétacé terminée'],
  ['The Alpha', 'L’Alpha'],
  ['The three Jurassic World movies completed', 'Les trois films Jurassic World terminés'],
  ['Chaos Theory completed', 'La théorie du chaos terminée'],
  /* la réplique de Ian Malcolm, telle que la version française la dit */
  ['Life Finds a Way', 'La vie trouve toujours un chemin'],
  ['Jurassic World 100% completed', '100% Jurassic World complété'],
  ['Reset your Jurassic World progress?', 'Réinitialiser votre progression Jurassic World ?'],

  /* l'univers et l'accroche */
  ['Movies · Animated Shows · Books', 'Films · Séries animées · Livres'],
  ['Movies · Animated Shows · Books — all the Jurassic World franchise in its most optimized order.',
   'Films · Séries animées · Livres — toute la franchise Jurassic World dans son ordre le plus optimisé.'],
  ['If you&#x27;re here, it&#x27;s because you want to discover or rediscover all the Jurassic World franchise in its most optimized order, a mix of chronological order and release order. This entire site is guaranteed free of major spoilers.',
   'Si vous êtes ici c&#x27;est que vous souhaitez découvrir ou redécouvrir toute la franchise Jurassic World dans son ordre le plus optimisé, un mélange d&#x27;ordre chronologique et d&#x27;ordre de sortie. Tout ce site est garanti sans spoil majeur.'],
  ['ANIMATED SHOWS', 'SÉRIES ANIMÉES'],
  ['Both animated series are aimed primarily at children, but they feature events that are important to the overall lore of the saga, and the characters are endearing.',
   'Les deux séries animées s&#x27;adressent avant tout aux enfants, mais elles comportent des événements importants pour l&#x27;univers de la saga dans son ensemble, et les personnages sont attachants.'],

  /* ce qui est écarté */
  ['5 entries', '5 entrées'],
  ['Jurassic World: Live Tour', 'Jurassic World : Live Tour'],
  ['A live theatrical show, its canonicity is not confirmed.', 'Un spectacle vivant, sa canonicité n&#x27;est pas confirmée.'],
  ['The Jurassic World: Apatosaurus VR Experience', 'L&#x27;expérience VR Jurassic World : Apatosaurus'],
  ['A virtual reality experience with no story.', 'Une expérience de réalité virtuelle sans histoire.'],
  ['Jurassic World: Blue', 'Jurassic World : Blue'],
  ['A virtual reality experience with a very light story around Blue.', 'Une expérience de réalité virtuelle avec une histoire très légère autour de Blue.'],
  ['The comics, Jurassic Park: Adventures novels and games', 'Les comics, les romans Jurassic Park : Adventures et les jeux'],
  ['Not canon or soft-canon.', 'Pas canon, ou à moitié.'],
  ['The original novels', 'Les romans d&#x27;origine'],
  ['In their own universe.', 'Dans leur propre univers.'],

  /* les quatre ères */
  ['THE INGEN ISLANDS', 'LES ÎLES D’INGEN'],
  ['THE PARK REOPENS', 'LE PARC ROUVRE'],
  ['A WORLD OF DINOSAURS', 'UN MONDE DE DINOSAURES'],
  ['THE LAST DINOSAURS', 'LES DERNIERS DINOSAURES'],

  /* l'ordre de sortie, posé le 21 octobre 2026 : ses trois ères et son
     accroche, sur le modèle de Star Wars et de Marvel */
  ['THE JURASSIC PARK TRILOGY · 1993-2001', 'LA TRILOGIE JURASSIC PARK · 1993-2001'],
  ['THE JURASSIC WORLD TRILOGY · 2015-2022', 'LA TRILOGIE JURASSIC WORLD · 2015-2022'],
  ['A NEW ERA · 2024-2025', 'UNE NOUVELLE ÈRE · 2024-2025'],
  ['This guide follows the order the works came out, from 1993 to today, but you can switch back to a chronological version higher up.',
   'Ce guide suit ici l’ordre de sortie des œuvres, de 1993 à aujourd’hui, mais vous pouvez repasser à une version chronologique plus haut.'],

  /* les deux romans sans édition française : le titre reste, le
     deux-points prend son espace */
  ['Jurassic World: Maisie Lockwood Adventures 1 - Off the Grid', 'Jurassic World : Maisie Lockwood Adventures 1 - Off the Grid'],
  ['Jurassic World: Maisie Lockwood Adventures 2 - The Yosemite Six', 'Jurassic World : Maisie Lockwood Adventures 2 - The Yosemite Six'],

  /* les trois résumés : Open Library et l'éditeur ne les donnent qu'en anglais */
  ['This original hardcover novel tells the all-new adventures of Maisie Lockwood as she navigates a world filled with dinosaurs both ferocious and friendly.',
   'Ce roman inédit raconte les nouvelles aventures de Maisie Lockwood dans un monde peuplé de dinosaures, féroces comme amicaux.'],
  ['When Maisie, Owen, and Claire track Blue to Yosemite, they find her tracker in the park, but the dinosaur is nowhere to be found. Owen and Claire decide they should stay until they locate Blue, and that means Maisie has to go on her most exciting adventure yet—school! She’s nervous, but quickly makes new friends but also discovers there are six dinosaurs that need their protection. Unfortunately, there’s also a predator hunting in the area. Is it Blue, or is there a more dangerous carnivore on the loose? Maisie will need all of her skills and bravery to save her new friends and the Yosemite Six.',
   'Quand Maisie, Owen et Claire suivent Blue jusqu’à Yosemite, ils retrouvent sa balise dans le parc, mais le dinosaure reste introuvable. Owen et Claire décident de rester jusqu’à ce qu’ils la retrouvent, et Maisie part donc pour sa plus grande aventure : l’école ! Elle est nerveuse, se fait vite de nouveaux amis, mais découvre aussi six dinosaures qui ont besoin de protection. Hélas, un prédateur rôde dans les parages. Est-ce Blue, ou un carnivore plus dangereux s’est-il échappé ? Maisie aura besoin de tout son courage et de tout son savoir-faire pour sauver ses nouveaux amis et les Six de Yosemite.'],
  ['In this prequel to the "Jurassic World" movies, college freshman Claire Dearing interns at the soon-to-open Jurassic World theme park, where she falls in love with fellow student Justin and uncovers a sinister plot.',
   'Dans ce préquel des films Jurassic World, Claire Dearing, étudiante de première année, fait un stage dans le parc à thème Jurassic World, qui s’apprête à ouvrir. Elle y tombe amoureuse de Justin, un autre étudiant, et met au jour un sinistre complot.'],

  /* la mention légale du pied de page, qui compte désormais Jurassic World */
  ['. Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator and Pokémon are trademarks of their respective owners; Chronologeek is an independent fan project.',
   '. Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator et Pokémon sont des marques de leurs ayants droit respectifs ; Chronologeek est un projet de fan indépendant.'],

  /* le plan de métro */
  ['Jurassic World line map', 'Plan de la ligne Jurassic World'],
  ['Jurassic World line complete', 'Ligne Jurassic World terminée'],
  ['<p><b>Terminus</b><span>End of the Jurassic World line ·', '<p><b>Terminus</b><span>Fin de la ligne Jurassic World ·'],
  ['<span class="stn-k"><span class="code">JW</span>Era', '<span class="stn-k"><span class="code">JW</span>Ère'],
];

export const JW_GABARITS = [
  /* « Updated · September 2026 » est une forme, pas un libellé : le mois
     change à chaque ajout. Au lexique, il se retrouvait par la première page
     qui porte le même mois — le Dossier, qui écrit « À jour · » —, et cinq
     pages ont failli perdre leur « Mis à jour · » le 10 octobre 2026, le jour
     où Avatar est passé à octobre. Le gabarit passe avant le lexique. */
  [/^Updated · (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/,
    m => `Mis à jour · ${({ January: 'janvier', February: 'février', March: 'mars', April: 'avril',
      May: 'mai', June: 'juin', July: 'juillet', August: 'août', September: 'septembre',
      October: 'octobre', November: 'novembre', December: 'décembre' })[m[1]]} ${m[2]}`],
  [/^Season (\d+)$/, m => `Saison ${m[1]}`],
  [/^Season (\d+) Episodes? (\d+(?:-\d+)?)$/, m =>
    `Saison ${m[1]} ${m[2].includes('-') ? 'Épisodes' : 'Épisode'} ${m[2]}`],
  [/^(\d+) \/ (\d+) shown$/, m => `${m[1]} / ${m[2]} affichées`],
];
