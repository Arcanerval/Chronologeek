/* ═══ POKÉMON : LE FRANÇAIS ÉCRIT ════════════════════════════════════════
   Ce que `traduire-pokemon.mjs` ne retrouve pas dans les autres protos :
   l'accroche de Niko, les repères de lecture, les FAQ, les ères, les badges,
   les titres des jeux. Le gabarit du site n'est jamais écrit ici.

   Les titres et les noms suivent les jeux français, relevés sur Poképédia
   (pages liées depuis Bulbapedia, 21 décembre 2026) : un jeu prend le titre
   de sa version seule (« Pokémon Version Rouge Feu », « Pokémon Épée »),
   Anabel est Cathy, Looker Beladonis, Sada la Professeure Olim, Bea Faïza,
   Allister Alistair, Zinnia Amaryllis, Unova Unys, Opelucid Janusia, l'Ultimate
   Weapon l'Arme Suprême, le « Hero of Many Battles » le Héros Aguerri, la
   Team Galactic la Team Galaxie. Vouvoiement, « je » pour l'auteur, comme
   tout le site. Les dates ne se traduisent pas.

   Les héros jouables (« Play … » devient « Incarnez … ») : May = Flora,
   Brendan = Brice, Ethan = Luth, Kellyn et Kate = Primo et Clara, Lucas et
   Dawn = Louka et Aurore, Ben = Sully, Hilbert = Ludwig, Hilda = Ludvina,
   Nate et Rosa = Mélis et Écho, Calem = Kalem ; les autres gardent leur nom.
   Les lieux : Ecruteak = Rosalia, Lilycove = Nénucrique, Eterna Forest =
   Forêt de Vestigion, Stark Mountain = Mont Abrupt, Battle Frontier = Zone
   de Combat, Red Gyarados = Léviator Rouge, Sceptile = Jungko. */

import { EPISODES } from './pokemon-episodes.mjs';

/* Les titres des jeux, ceux de l'édition française (Poképédia), et les
   notes « During … » qui en dépendent. */
const TITRES = {
  'Pokémon: Hisuian Snow': 'Pokémon : Les neiges de Hisui',
  'Pokémon Legends: Arceus': 'Légendes Pokémon : Arceus',
  'Pokémon: Fire Red': 'Pokémon Version Rouge Feu',
  'Pokémon: Emerald': 'Pokémon Version Émeraude',
  'Pokémon: Omega Ruby': 'Pokémon Rubis Oméga',
  'Pokémon: Colosseum': 'Pokémon Colosseum',
  'Pokémon: SoulSilver': 'Pokémon Version Argent SoulSilver',
  'Pokémon: Let’s Go Pikachu': 'Pokémon : Let’s Go, Pikachu',
  'Pokémon Ranger: Shadows of Almia': 'Pokémon Ranger : Nuit sur Almia',
  'Pokémon: Platinum': 'Pokémon Version Platine',
  'Pokémon: Brilliant Diamond': 'Pokémon Diamant Étincelant',
  'Pokémon Ranger: Guardian Signs (Animated Special)': 'Pokémon Ranger : Sillages de Lumière (court métrage)',
  'Pokémon Ranger: Guardian Signs': 'Pokémon Ranger : Sillages de Lumière',
  'Pokémon XD: Gale of Darkness': 'Pokémon XD : Le Souffle des Ténèbres',
  'Pokémon: White': 'Pokémon Version Blanche',
  'Pokémon: Black': 'Pokémon Version Noire',
  'Pokémon: White 2': 'Pokémon Version Blanche 2',
  'Pokémon: Black 2': 'Pokémon Version Noire 2',
  'Pokémon: Y': 'Pokémon Y',
  'Pokémon: Ultra Sun': 'Pokémon Ultra-Soleil',
  'Pokémon: Sword': 'Pokémon Épée',
  'Pokémon: Generations': 'Pokémon Générations',
  'Pokémon: Evolutions': 'Pokémon Évolutions',
  'Pokémon: Twilight Wings': 'Pokémon : Ailes du crépuscule',
  'Pokémon: Sword - Expansion Pass': 'Pokémon Épée - Pass d’extension',
  'Pokémon Legends: Z-A': 'Légendes Pokémon : Z-A',
  'Pokémon Legends: Z-A - Mega Dimension': 'Légendes Pokémon : Z-A - Méga-Dimension',
  'Pokémon: Scarlet': 'Pokémon Écarlate',
  'Pokémon: Paldean Winds': 'Pokémon : les Vents de Paldea',
  'Pokémon: Scarlet - The Hidden Treasure of Area Zero': 'Pokémon Écarlate - Le trésor enfoui de la Zone Zéro'
};
const PENDANT = ['Fire Red', 'Omega Ruby', 'SoulSilver', 'Let’s Go Pikachu', 'Platinum', 'White', 'White 2', 'Y',
  'Sword', 'Scarlet'].map(t => ['During Pokémon: ' + t, 'Pendant ' + TITRES['Pokémon: ' + t]]);
const JOUEURS = [
  ['Play Red', 'Incarnez Red'], ['Play May', 'Incarnez Flora'], ['Pick Brendan', 'Choisissez Brice'],
  ['Play Lunick or Solana (Solana is in the anime)', 'Incarnez Lunick ou Solana (Solana est dans la série animée)'],
  ['Play Ethan', 'Incarnez Luth'], ['Play Elaine', 'Incarnez Elaine'], ['Play Kellyn or Kate', 'Incarnez Primo ou Clara'],
  ['Play Lucas or Dawn', 'Incarnez Louka ou Aurore'], ['Play Ben', 'Incarnez Sully'], ['Play Hilbert', 'Incarnez Ludwig'],
  ['Play Hilda', 'Incarnez Ludvina'], ['Play Nate or Rosa', 'Incarnez Mélis ou Écho'],
  ['Play Calem or Serena', 'Incarnez Kalem ou Serena'], ['Play Elio or Selene', 'Incarnez Elio ou Selene'],
  ['Play Victor', 'Incarnez Victor'], ['Play Paxton or Harmony', 'Incarnez Paxton ou Harmony'],
  ['Play Florian or Juliana', 'Incarnez Florian ou Juliana']
];

const MOIS = { January: 'janvier', February: 'février', March: 'mars', April: 'avril',
  May: 'mai', June: 'juin', July: 'juillet', August: 'août', September: 'septembre',
  October: 'octobre', November: 'novembre', December: 'décembre' };

export const PK_GABARITS = [
  // Episode 2 → Épisode 2 : une série à une seule saison ne la nomme pas
  [/^Episode(s?) (\d+(?:-\d+)?)$/, m => `Épisode${m[1]} ${m[2]}`],
  [/^ERA (\d+)$/, m => 'ÈRE ' + m[1]],
  [/^Updated · (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/,
    m => `Mis à jour · ${MOIS[m[1]]} ${m[2]}`],
  [/^(\d+) entries$/, m => `${m[1]} entrées`],
  /* les episodes, ecrits comme les series du site : titre de la serie,
     episodes en sous-lignes */
  [/^Season (\d+)$/, m => `Saison ${m[1]}`],
  [/^Season (\d+) Episode (\d+)$/, m => `Saison ${m[1]} Épisode ${m[2]}`],
  [/^Season (\d+) Episodes (\d+-\d+)$/, m => `Saison ${m[1]} Épisodes ${m[2]}`],
];

/* Ce qui s'écrit pareil des deux côtés : noms, codes, identifiants. */
export const PK_IDENTIQUES = [
  'Pokémon', 'PKM', 'pokemon', 'classic', 'modern', 'remake', 'cg-proto-pokemon', 'chronologeek-pokemon.json',
  '/images/pokemontimeline.webp', '/images/pokemon3timelines.webp', '/images/pokemonclassictimeline.webp', '/images/pokemonmoderntimeline.webp', '/images/pokemonremaketimeline.webp', 'Masters EX', 'Pokémon Stadium, Battle Revolution, Ranch, Champions',
  'Pokémon Snap &amp; New Pokémon Snap', 'Pokémon Colosseum', 'Pokémon Ranger', 'Pokémon Y', 'REMAKE', 'release', 'all', 'short', 'web', '"] [id="', '"] [data-id="', 'CLS', 'MOD', 'RMK', '<span class="stn-k"><span class="code">PKM</span>Station',
];

export const PK_TRADUCTIONS = [
  /* les résumés d'épisodes, relevés chez TMDB (pokemon-episodes.mjs) */
  ...Object.values(EPISODES).map(e => [e.en, e.fr]),
  /* ── l'interface ──────────────────────────────────────────────────── */
  ['Why this version? (Spoilers)', 'Pourquoi cette version ? (Spoilers)'],
  ['Classic Trainer', 'Dresseur classique'],
  ['Classic Timeline completed', 'Timeline classique terminée'],
  ['Modern Champion', 'Maître moderne'],
  ['Modern Timeline completed', 'Timeline moderne terminée'],
  ['Remake Master', 'As du remake'],
  ['Remake Timeline completed', 'Timeline des remakes terminée'],
  ['Pokémon Master', 'Maître Pokémon'],
  ['Pokémon 100% completed', 'Pokémon terminé à 100 %'],
  ['Reset your Pokémon progress?', 'Réinitialiser la progression Pokémon ?'],
  ['Three timelines', 'Trois timelines'],
  ['Games · DLC · Web series', 'Jeux · DLC · Webséries'],
  ['Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator and Pokémon are trademarks of their respective owners; Chronologeek is an independent fan project.',
    'Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator et Pokémon sont des marques de leurs propriétaires respectifs ; Chronologeek est un projet de fan indépendant.'],
  ['. Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator and Pokémon are trademarks of their respective owners; Chronologeek is an independent fan project.',
    '. Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator et Pokémon sont des marques de leurs propriétaires respectifs ; Chronologeek est un projet de fan indépendant.'],
  ['Chronologeek — Pokémon (proto E)', 'Chronologeek — Pokémon (proto E)'],
  ['Games · DLC · Web series — the Classic, Modern and Remake timelines in their most optimized order.',
    'Jeux · DLC · Webséries — les timelines classique, moderne et des remakes dans leur ordre le plus optimisé.'],
  ['Pokémon line map', 'Plan de la ligne Pokémon'],
  ['Web series', 'Webséries'],
  ['Classic Timeline', 'Timeline classique'],
  ['Modern Timeline', 'Timeline moderne'],
  ['Remake Timeline', 'Timeline des remakes'],
    ['<p><b>Terminus</b><span>End of the Pokémon line ·', '<p><b>Terminus</b><span>Fin de la ligne Pokémon ·'],
  ['Pokémon line complete', 'Ligne Pokémon terminée'],
  ['Watch on YouTube', 'Regarder sur YouTube'],
  ['Watch on Pokeflix', 'Regarder sur Pokeflix'],
  ['Three Timelines', 'Les trois timelines'],
  ['Pokémon network map', 'Plan du réseau Pokémon'],
  ['<p><b>Terminus</b><span>End of the Pokémon network ·', '<p><b>Terminus</b><span>Fin du réseau Pokémon ·'],
  ['Pokémon network complete', 'Réseau Pokémon terminé'],
  ['Release order', 'Ordre de sortie'],
  ['The three timelines or the release order?', 'Les trois timelines ou l’ordre de sortie ?'],
  ['CLASSIC', 'CLASSIQUE'],
  ['MODERN', 'MODERNE'],
  ['THE GAME BOY ADVANCE YEARS · 2003-2005', 'LES ANNÉES GAME BOY ADVANCE · 2003-2005'],
  ['THE DS YEARS · 2006-2012', 'LES ANNÉES DS · 2006-2012'],
  ['THE 3DS YEARS · 2013-2017', 'LES ANNÉES 3DS · 2013-2017'],
  ['THE SWITCH YEARS · 2018-2025', 'LES ANNÉES SWITCH · 2018-2025'],

  /* ── l'accroche de Niko ───────────────────────────────────────────── */
  ['If you’re here it’s probably because you want to discover the unofficial timeline of the Pokémon games. Nintendo never released an official one so this is based on fan theories by exploring everything surrounding the games, like recurring characters, references to events or gameplay systems. This timeline only contains the main games, the webseries (only the episodes that follow the games and characters I chose to pick) and the RPGs spin-offs with a human protagonist. I didn’t include the Retro timeline because it only features Yellow and Crystal. This guide contains spoilers that are indicated.',
    'Si vous êtes ici, c’est sans doute que vous voulez découvrir la timeline non officielle des jeux Pokémon. Nintendo n’en a jamais publié d’officielle, celle-ci repose donc sur des théories de fans, en explorant tout ce qui entoure les jeux : personnages récurrents, références à des événements ou systèmes de jeu. Cette timeline ne contient que les jeux principaux, les webséries (seulement les épisodes qui suivent les jeux et les personnages que j’ai choisis) et les RPG dérivés avec un protagoniste humain. Je n’ai pas inclus la timeline rétro, parce qu’elle ne compte que Jaune et Cristal. Ce guide contient des spoilers, qui sont signalés.'],
  ['This guide works for first plays or replays. You’re on the three timelines side by side: you can follow one of them alone or the release order higher up.',
    'Ce guide fonctionne pour une première partie comme pour une nouvelle. Vous êtes sur les trois timelines côte à côte : vous pouvez en suivre une seule, ou l’ordre de sortie, plus haut.'],
  ['This guide works for first plays or replays. You’re on the Classic Timeline: you can switch to another timeline or the release order higher up.',
    'Ce guide fonctionne pour une première partie comme pour une nouvelle. Vous êtes sur la timeline classique : vous pouvez passer à une autre timeline ou à l’ordre de sortie plus haut.'],
  ['This guide works for first plays or replays. You’re on the Modern Timeline: you can switch to another timeline or the release order higher up.',
    'Ce guide fonctionne pour une première partie comme pour une nouvelle. Vous êtes sur la timeline moderne : vous pouvez passer à une autre timeline ou à l’ordre de sortie plus haut.'],
  ['This guide works for first plays or replays. You’re on the Remake Timeline: you can switch to another timeline or the release order higher up.',
    'Ce guide fonctionne pour une première partie comme pour une nouvelle. Vous êtes sur la timeline des remakes : vous pouvez passer à une autre timeline ou à l’ordre de sortie plus haut.'],
  ['This guide works for first plays or replays. You’re following the release order: every game and episode of the three timelines, in the order they came out.',
    'Ce guide fonctionne pour une première partie comme pour une nouvelle. Vous suivez l’ordre de sortie : chaque jeu et chaque épisode des trois timelines, dans l’ordre où ils sont sortis.'],
  ['How to read this', 'Repères de lecture'],
  ['Pokémon is a multiverse with various universes, dimensions and timeline branches. Since pretty much every generation has 2 or 3 games that change the story or the environment a little bit, each one of them coexist simultaneously in different timelines where the events happen with some differences, where the protagonist is a girl or a boy, where you capture or choose this Pokémon or not (2 main characters and 3 starter choices at the beginning makes already 6 timelines)... Since I can’t fit all these games and timelines next to each other in the same chronology, I will deliberately choose only one version and character of each generation and try to pick the most logical ones if it’s possible and write why in the games FAQ so be careful it contains spoilers.',
    'Pokémon est un multivers fait de plusieurs univers, dimensions et branches de timeline. Comme presque chaque génération compte 2 ou 3 jeux qui changent un peu l’histoire ou l’environnement, chacun d’eux coexiste dans des timelines différentes où les événements se déroulent avec quelques différences, où le protagoniste est une fille ou un garçon, où vous capturez ou choisissez tel Pokémon ou non (2 personnages principaux et 3 starters au départ, ça fait déjà 6 timelines)... Comme je ne peux pas mettre tous ces jeux et toutes ces timelines côte à côte dans la même chronologie, je choisis délibérément une seule version et un seul personnage par génération, en essayant de prendre les plus logiques quand c’est possible, et j’explique pourquoi dans la FAQ de chaque jeu : attention, elle contient des spoilers.'],
  ['The third game of the first 4 generations is often considered the “main” story because the games that come after treat characters and events as established history.',
    'Le troisième jeu des 4 premières générations est souvent considéré comme l’histoire « principale », parce que les jeux qui suivent traitent ses personnages et ses événements comme de l’histoire acquise.'],
  ['By collecting all the clues we can consider the existence of at least 3 universes worth including in the timeline, one where the mega evolution never existed so we can add the spin-offs, one with mega evolution existing and mostly contained in Kalos, and one with mega evolution existing since a long time and pretty much everywhere. Some games can happen in more than one timeline, some games are absent from a timeline but their story can still happen with some differences, we will probably have more remakes in the future that will fill in the gaps.',
    'En rassemblant tous les indices, on peut considérer qu’il existe au moins 3 univers qui méritent une timeline : un où la Méga-Évolution n’a jamais existé, ce qui permet d’ajouter les spin-offs, un où la Méga-Évolution existe et reste surtout cantonnée à Kalos, et un où elle existe depuis longtemps et à peu près partout. Certains jeux peuvent se dérouler dans plus d’une timeline, d’autres sont absents d’une timeline mais leur histoire peut quand même s’y dérouler avec quelques différences, et on aura sûrement d’autres remakes à l’avenir pour combler les trous.'],
  ['Calendar', 'Calendrier'],
  ['We don’t know how the calendar works in the Pokémon world, if we count in years like us does it mean Jesus Christ is canon in Pokémon? Did they have a Roman Empire to use the Gregorian Calendar?',
    'On ne sait pas comment fonctionne le calendrier dans le monde Pokémon : si on compte en années comme nous, est-ce que ça veut dire que Jésus-Christ est canon dans Pokémon ? Ont-ils eu un Empire romain pour utiliser le calendrier grégorien ?'],
  ['Gen 1 had the same calendar as us. The Pewter Museum even specifically mentioned 1969 as the year where the moon landing happened. But then again in Gen 1 the Pokémon world was explicitly supposed to be our world just with Pokémon. The real life references became a lot more vague with future gens.',
    'La 1re génération avait le même calendrier que nous. Le Musée d’Argenta citait même précisément 1969 comme l’année où l’homme a marché sur la Lune. Mais en 1re génération, le monde Pokémon était explicitement censé être notre monde, avec des Pokémon en plus. Les références au monde réel sont devenues bien plus vagues dans les générations suivantes.'],
  ['The specific years of events are not mentioned in the games themselves, but An Illustrated Book of POCKET MONSTERS implies that Pokémon Red and Green take place in 1995 or 1996, the latter being the year in which they were released; this year is also referenced in Pokémon Sun, Moon, Ultra Sun, and Ultra Moon on a well known character’s shirt, which features a symbol resembling the number “96”. Pokémon Gold and Silver are known to occur three years later, also aligning with their release in 1999. We also see different Nintendo consoles in the character’s bedroom, more or less modern technologies but these are not hints and just reflect the state of the real world while they developed the games. For the sake of understanding, we will use real world dates, don’t think too much about it like I did.',
    'Les années précises des événements ne sont pas mentionnées dans les jeux eux-mêmes, mais An Illustrated Book of POCKET MONSTERS laisse entendre que Pokémon Rouge et Vert se déroulent en 1995 ou 1996, l’année de leur sortie ; cette année est aussi évoquée dans Pokémon Soleil, Lune, Ultra-Soleil et Ultra-Lune sur le t-shirt d’un personnage bien connu, qui porte un symbole ressemblant au nombre « 96 ». Pokémon Or et Argent se déroulent trois ans plus tard, ce qui correspond aussi à leur sortie en 1999. On voit aussi différentes consoles Nintendo dans la chambre du personnage, des technologies plus ou moins modernes, mais ce ne sont pas des indices : elles reflètent seulement l’état du monde réel pendant le développement des jeux. Pour que ce soit plus clair, on utilisera les dates du monde réel, n’y réfléchissez pas trop comme je l’ai fait.'],

  /* ── ce qui est écarté ────────────────────────────────────────────── */
  ['What’s left out and why?', 'Ce qui est écarté, et pourquoi ?'],
  ['Pokémon anime and movies, webseries not in the timeline', 'La série animée et les films Pokémon, les webséries absentes de la timeline'],
  ['Different universes.', 'Univers différents.'],
  ['Manga series', 'Les mangas'],
  ['Most mobile games, puzzle, pinball, cards, rumble', 'La plupart des jeux mobiles, puzzle, pinball, cartes, Rumble'],
  ['No story and/or different universes.', 'Pas d’histoire et/ou univers différents.'],
  ['Exists in its own timeline where Hoopa travels in time to bring every character together.',
    'Existe dans sa propre timeline, où Hoopa voyage dans le temps pour réunir tous les personnages.'],
  ['Mystery Dungeon &amp; Pokopia', 'Donjon Mystère &amp; Pokopia'],
  ['Different universes or maybe in a distant future, too hard to fit here.',
    'Univers différents, ou peut-être un futur lointain, trop difficile à caser ici.'],
  ['No story.', 'Pas d’histoire.'],
  ['Red/Blue/Yellow &amp; Gold/Silver/Crystal', 'Rouge/Bleu/Jaune &amp; Or/Argent/Cristal'],
  ['Different universe with only these games, too old for many people, not worth including.',
    'Univers à part qui ne compte que ces jeux, trop anciens pour beaucoup, ça ne vaut pas la peine de les inclure.'],
  ['Probably canon to the Anime/movies universes but not the games.',
    'Sans doute canon dans les univers de la série animée et des films, mais pas dans celui des jeux.'],
  ['Detective Pikachu movie &amp; games, Pokkén Tournament, Unite',
    'Le film et les jeux Détective Pikachu, Pokkén Tournament, Unite'],

  /* ── les ères (à moi, à valider) ──────────────────────────────────── */
  ['The Hisui Era', 'L’ère de Hisui'],
  ['From Kanto to Sinnoh', 'De Kanto à Sinnoh'],
  ['From Unova to Paldea', 'D’Unys à Paldea'],

  /* ── les titres et les notes, tirés des tables du haut ────────────── */
  ...Object.entries(TITRES),
  ...PENDANT,
  ...JOUEURS,
  ['Play May · During Pokémon: Fire Red', 'Incarnez Flora · Pendant Pokémon Version Rouge Feu'],

  ['Wave 1 – The Isle of Armor', 'Vague 1 – L’île solitaire de l’Armure'],
  ['Wave 2 – The Crown Tundra', 'Vague 2 – Les terres enneigées de la Couronne'],
  ['Wave 2 – Additional story content', 'Vague 2 – Contenu narratif supplémentaire'],
  ['Wave 2 – Part 1: The Teal Mask', 'Vague 2 – Partie 1 : Le Masque Turquoise'],
  ['Wave 3 – Part 2: The Indigo Disk', 'Vague 3 – Partie 2 : Le Disque Indigo'],

  /* ── les synopsis écrits par moi ──────────────────────────────────── */
  ['A three-episode animated web series set in the Hisui region, long before it became the Sinnoh region of the games.',
    'Une websérie animée de trois épisodes dans la région de Hisui, bien avant qu’elle devienne la région de Sinnoh des jeux.'],
  ['An animated web series of short episodes set in the Galar region, each one following the people around its trainers and Gym Leaders.',
    'Une websérie animée de courts épisodes dans la région de Galar, chacun suivant les gens qui entourent ses Dresseurs et ses Champions d’Arène.'],
  ['A four-episode animated web series set in the Paldea region, following three students of the academy.',
    'Une websérie animée de quatre épisodes dans la région de Paldea, qui suit trois élèves de l’académie.'],
  ['A short animated special based on the game, following Ben, a Pokémon Ranger of the Oblivia region.',
    'Un court spécial animé tiré du jeu, qui suit Sully, Pokémon Ranger de la région d’Oblivia.'],
  ['The expansion of Pokémon Legends: Z-A, which continues the story in Lumiose City.',
    'L’extension de Légendes Pokémon : Z-A, qui prolonge l’histoire à Illumis.'],

  /* ── les FAQ (« FAQ Spoilers ») ───────────────────────────────────── */
  ['Same story but Red’s version-exclusive Pokémon lines up with Blue’s later Johto Gym team, Red is the canon protagonist, you’ll meet him again.',
    'Même histoire, mais les Pokémon exclusifs à la version de Red correspondent à l’équipe d’Arène que Blue aura plus tard à Johto, et Red est le protagoniste canon : vous le retrouverez.'],
  ['Set just after Red defeated Giovanni.', 'Se déroule juste après la victoire de Red contre Giovanni.'],
  ['Set just before Red arrives at the League.', 'Se déroule juste avant l’arrivée de Red à la Ligue.'],
  ['Set while you infiltrate Team Magma’s base in Lilycove, imply you chose Sceptile.',
    'Se déroule pendant que vous infiltrez la base de la Team Magma à Nénucrique, et suppose que vous avez choisi Jungko.'],
  ['Set at the very end of the Delta episode.', 'Se déroule à la toute fin de l’Épisode Delta.'],
  ['You can have a Manaphy egg in this game and transfer it to Platinum!',
    'Vous pouvez obtenir un Œuf de Manaphy dans ce jeu et le transférer dans Platine !'],
  ['Set before you arrive at Ecruteak.', 'Se déroule avant votre arrivée à Rosalia.'],
  ['Set between 6th and 7th badge, imply you didn’t catch the Red Gyarados.',
    'Se déroule entre le 6e et le 7e badge, et suppose que vous n’avez pas capturé le Léviator Rouge.'],
  ['Set before you meet Silver at the League.', 'Se déroule avant votre rencontre avec Silver à la Ligue.'],
  ['Set during the post-game.', 'Se déroule pendant le post-game.'],
  ['Set during Johto’s adventures.', 'Se déroule pendant les aventures à Johto.'],
  ['Set while you are in the Eterna Forest.', 'Se déroule pendant que vous êtes dans la Forêt de Vestigion.'],
  ['Set at the end of the game during the climax.', 'Se déroule à la fin du jeu, pendant le point culminant.'],
  ['Set during the post-game at Stark Mountain.', 'Se déroule pendant le post-game, au Mont Abrupt.'],
  ['Set during the post-game at the Battle Frontier.', 'Se déroule pendant le post-game, à la Zone de Combat.'],
  ['Evolutions and Generations pick White as the main version, I will pick Black in another timeline (Note: White must pair with White 2 so N’s dragon stays consistent).',
    'Évolutions et Générations prennent Blanche comme version principale ; je prends Noire dans une autre timeline (Note : Blanche doit aller avec Blanche 2 pour que le dragon de N reste le même).'],
  ['Set during most of the game.', 'Se déroule pendant la majeure partie du jeu.'],
  ['Set during the main game (7th badge).', 'Se déroule pendant l’histoire principale (7e badge).'],
  ['Set during the climax of the game.', 'Se déroule pendant le point culminant du jeu.'],
  ['Set during Alola’s Adventures.', 'Se déroule pendant les aventures à Alola.'],
  ['Before the events of Pokémon: Sword.', 'Avant les événements de Pokémon Épée.'],
  ['Set just before the final fight.', 'Se déroule juste avant le combat final.'],
  ['Set during the treasure hunt.', 'Se déroule pendant la chasse au trésor.'],
  ['Anabel (head of Emerald’s Battle Tower, who wasn’t in Ruby or Sapphire) reappears as an International Police agent in later games, proving her Emerald arc happened in that timeline.',
    'Cathy (à la tête de la Tour de Combat d’Émeraude, absente de Rubis et Saphir) réapparaît comme agente de la Police Internationale dans les jeux suivants, ce qui prouve que son arc d’Émeraude a eu lieu dans cette timeline.'],
  ['SoulSilver puts Lugia as the main legendary, tying Johto’s mythos directly back to Gen 1, whereas Ho-Oh is a more standalone Johto legend.',
    'Argent SoulSilver fait de Lugia le légendaire principal, ce qui rattache directement la mythologie de Johto à la 1re génération, alors que Ho-Oh est une légende de Johto plus isolée.'],
  ['Looker (introduced in Platinum, absent from Diamond and Pearl) becomes a recurring series regular across Unova, Kalos, and Alola, and Cynthia references Giratina’s Distortion World events from Platinum in Black/White.',
    'Beladonis (introduit dans Platine, absent de Diamant et Perle) devient un habitué de la série à Unys, Kalos et Alola, et Cynthia évoque dans Noire/Blanche les événements du Monde Distorsion de Giratina vus dans Platine.'],
  ['Black gives the hero Reshiram (Truth) and N Zekrom (Ideals), which many fans feel fits N’s idealistic worldview better—plus Opelucid City is futuristic in Black, contrasting nicely with White’s traditional aesthetic. (Note: Black must pair with Black 2 so N’s dragon stays consistent).',
    'Noire donne Reshiram (la Vérité) au héros et Zekrom (les Idéaux) à N, ce qui, pour beaucoup de fans, colle mieux à la vision idéaliste de N — et Janusia est futuriste dans Noire, un joli contraste avec l’esthétique traditionnelle de Blanche. (Note : Noire doit aller avec Noire 2 pour que le dragon de N reste le même).'],
  ['Yveltal (Destruction) gives Lysandre’s plan to wipe out all life with the Ultimate Weapon much stronger thematic weight than Xerneas (Life) powering a doomsday laser.',
    'Avec Yveltal (la Destruction), le plan de Lysandre d’anéantir toute vie avec l’Arme Suprême a bien plus de poids qu’avec Xerneas (la Vie) alimentant un laser apocalyptique.'],
  ['Sun runs on real-world daytime, matching the main story’s intended pacing, and Solgaleo visually ties into Alola’s sun-altar symbolism and Ultra Necrozma’s light theme. Ultra Sun retells Sun’s story with more Pokémon, a better challenge and adds Episode RR (Team Rainbow Rocket), where Giovanni leads alternate-universe versions of other characters.',
    'Soleil suit l’heure réelle de la journée, ce qui colle au rythme voulu de l’histoire principale, et Solgaleo se rattache visuellement au symbolisme de l’autel du soleil d’Alola et au thème de la lumière d’Ultra-Necrozma. Ultra-Soleil reprend l’histoire de Soleil avec plus de Pokémon, plus de difficulté, et ajoute l’Épisode RR (Team Rainbow Rocket), où Giovanni mène des versions d’autres personnages venues d’univers alternatifs.'],
  ['Zacian’s hero-warrior motif fits the Galar legend of the “Hero of Many Battles” cleanly, and Bea (Fighting-type Gym Leader) has a more prominent anime/spin-off presence than Allister.',
    'Le motif de héros guerrier de Zacian colle parfaitement à la légende de Galar du « Héros Aguerri », et Faïza (Championne d’Arène de type Combat) est plus présente dans la série animée et les spin-offs qu’Alistair.'],
  ['Scarlet wins decisively on lore: the prehistoric Paradox Pokémon, Koraidon’s primal backstory, and Professor Sada’s obsession with the past fit the “ancient civilization / Area Zero expedition book” mystery far better than Violet’s futuristic robots.',
    'Écarlate l’emporte nettement sur le lore : les Pokémon Paradoxe préhistoriques, les origines primitives de Koraidon et l’obsession de la Professeure Olim pour le passé collent bien mieux au mystère de la « civilisation ancienne / livre de l’expédition en Zone Zéro » que les robots futuristes de Violet.'],
  ['Team Magma and Groudon fit the “expanding landmass for human civilization” theme more logically than flooding the planet, and ORAS’s Zinnia/Delta Episode ties slightly more smoothly into the meteorite/land-shaping lore.',
    'La Team Magma et Groudon collent plus logiquement au thème « étendre les terres pour la civilisation humaine » que l’idée d’inonder la planète, et l’Épisode Delta d’Amaryllis dans ROSA se rattache un peu plus naturellement au lore de la météorite et du modelage des terres.'],
  ['Both games are remakes of 1998’s Pokémon Yellow but follow new characters and Red/Blue have already completed their adventure. In Pokémon Evolutions Episode 8 (“The Discovery”), Elaine appears as the Kanto Champion and she is shown using a Pikachu alongside Green and Trace, subtly favoring the Pikachu version in that adaptation, and making Elaine the main character. Even if the show is a retelling of events in a different universe, it tells Nintendo wants to make Elaine and Pikachu the core characters so I’ll follow them.',
    'Les deux jeux sont des remakes de Pokémon Jaune (1998), mais suivent de nouveaux personnages, et Red et Blue ont déjà terminé leur aventure. Dans l’épisode 8 de Pokémon Évolutions (« La découverte »), Elaine apparaît comme Maître de Kanto et on la voit avec un Pikachu aux côtés de Green et de Trace, ce qui favorise subtilement la version Pikachu dans cette adaptation et fait d’Elaine le personnage principal. Même si la série raconte ces événements dans un autre univers, ça montre que Nintendo veut faire d’Elaine et de Pikachu les personnages centraux, donc je les suis.'],
  ['Dialga (Time) pairs cleanly with the overarching timeline theme of Sinnoh’s creation mythos, though both versions have identical Team Galactic plots.',
    'Dialga (le Temps) s’accorde parfaitement avec le thème de la timeline qui traverse la mythologie de la création de Sinnoh, même si les deux versions ont des intrigues identiques autour de la Team Galaxie.'],
  ['Lysandre is alive, his team caught Xerneas AND Yveltal in the past, so maybe it’s a sequel to a canceled Z game because it merges the 2 stories so it fits better here where the events of X/Y played differently, and it has links to Legends Arceus.',
    'Lysandre est vivant, son équipe a capturé Xerneas ET Yveltal par le passé, alors c’est peut-être la suite d’un jeu Z annulé, puisqu’il fusionne les 2 histoires : il a donc plus sa place ici, où les événements de X/Y se sont déroulés autrement, et il a des liens avec Légendes Pokémon : Arceus.'],
];
