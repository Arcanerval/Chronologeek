/* ═══ GOD OF WAR : LE FRANÇAIS ÉCRIT ═════════════════════════════════
   Ce que `traduire-godofwar.mjs` ne retrouve pas dans les autres protos :
   l'accroche de Niko, les repères de lecture, les ères, les badges, les
   résumés écrits pour la page. Le gabarit du site n'est jamais écrit ici.

   Les titres d'œuvres restent anglais : les jeux sont sortis en France sous
   leur titre d'origine, et le comic Dark Horse aussi (Mana Books, 2019). La
   ponctuation française du deux-points est posée par `typo-fr.mjs` à la
   sortie. Vouvoiement, « je » pour l'auteur, comme tout le site. */

/* Les dates « Year N » deviennent « An N », comme chez Borderlands. */
export function GW_DATE(d) {
  const m = /^Year (~?-?\d+(?:-\d+)?\+?)$/.exec(d);
  if (m) return 'An ' + m[1];
  throw new Error('date God of War non reconnue : ' + d);
}

export const GW_IDENTIQUES = [
  'God of War', 'GOW', 'godofwar', 'cg-proto-godofwar', 'chronologeek-godofwar.json',
  '/images/gowtimeline.webp', 'Chronologeek — God of War (proto E)',
  '<span class="stn-k"><span class="code">GOW</span>',
  'Rise of the Warrior',
  'God of War: Ascension', 'God of War: Chains of Olympus', 'God of War: Ghost of Sparta',
  'God of War: Betrayal', 'God of War II', 'God of War III', 'God of War: Sons of Sparta',
  'God of War: Fallen God', 'God of War (Dark Horse Comics)', 'God of War: A Call From the Wilds',
  'God of War (2018)', 'God of War: Lore and Legends', 'God of War Ragnarök',
  'God of War Ragnarök: Valhalla', 'Ghost of Sparta', 'Lorekeeper',
];

export const GW_GABARITS = [
  [/^ERA (\d+)$/, m => 'ÈRE ' + m[1]],
  [/^Updated · (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/,
    m => `Mis à jour · ${({ January: 'janvier', February: 'février', March: 'mars', April: 'avril',
      May: 'mai', June: 'juin', July: 'juillet', August: 'août', September: 'septembre',
      October: 'octobre', November: 'novembre', December: 'décembre' })[m[1]]} ${m[2]}`],
  [/^(\d+) entries$/, m => `${m[1]} entrées`],
];

export const GW_TRADUCTIONS = [
  /* l'interface */
  ['Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator and Pokémon are trademarks of their respective owners; Chronologeek is an independent fan project.',
   'Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator et Pokémon sont des marques de leurs propriétaires respectifs ; Chronologeek est un projet de fan indépendant.'],
  ['. Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator and Pokémon are trademarks of their respective owners; Chronologeek is an independent fan project.',
   '. Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator et Pokémon sont des marques de leurs propriétaires respectifs ; Chronologeek est un projet de fan indépendant.'],
  ['Reset your God of War progress?', 'Réinitialiser la progression God of War ?'],
  ['Games · DLC · Comics · Book · Videos', 'Jeux · DLC · Comics · Livre · Vidéos'],
  ['Games · DLC · Comics · Book · Videos — the whole God of War universe in its most optimized order.',
   'Jeux · DLC · Comics · Livre · Vidéos — tout l’univers God of War dans son ordre le plus optimisé.'],
  ['God of War line map', 'Plan de la ligne God of War'],
  ['First play', 'Je découvre'],
  ['First play, playing again, or following the releases?', 'Vous découvrez, vous rejouez, ou vous suivez les sorties ?'],
  ['<p><b>Terminus</b><span>End of the God of War line ·', '<p><b>Terminus</b><span>Fin de la ligne God of War ·'],
  ['God of War line complete', 'Ligne God of War terminée'],
  ['Watch on YouTube', 'Regarder sur YouTube'],

  /* les badges */
  ['Greek Era completed', 'Ère grecque terminée'],
  ['Hunter of Midgard', 'Chasseur de Midgard'],
  ['North Era completed', 'Ère nordique terminée'],
  ['Every comic, book and video done', 'Tous les comics, le livre et les vidéos terminés'],
  ['God of War 100% completed', 'God of War terminé à 100 %'],

  /* les ères */
  ['Greek Era', 'Ère grecque'],
  ['North Era', 'Ère nordique'],
  ['THE PLAYSTATION 2 YEARS · 2005-2007', 'LES ANNÉES PLAYSTATION 2 · 2005-2007'],
  ['THE HANDHELD & PS3 YEARS · 2008-2013', 'LES ANNÉES PORTABLES ET PS3 · 2008-2013'],
  ['THE NORSE YEARS · 2018-2026', 'LES ANNÉES NORDIQUES · 2018-2026'],

  /* l'accroche, la prose de Niko */
  ['If you’re here it’s either because you did some of the games and want to discover the lore of God of War or you’re absolutely sure to love this universe before even trying it. If you just want to discover the games in chronological order uncheck the rest, all other medias are bonus content. This guide is spoiler free like the others.',
   'Si vous êtes ici, c’est soit que vous avez fait quelques jeux et que vous voulez découvrir le lore de God of War, soit que vous êtes absolument sûr d’aimer cet univers avant même de l’avoir essayé. Si vous voulez seulement découvrir les jeux dans l’ordre chronologique, décochez le reste : tous les autres médias sont du contenu bonus. Ce guide est sans spoil, comme les autres.'],
  ['This guide works best for first plays but you can switch to the replay version higher up.',
   'Ce guide marche mieux pour une première partie mais vous pouvez passer à la version rejeu plus haut.'],
  ['This guide works best for replays but you can switch to the first play version higher up.',
   'Ce guide marche mieux quand vous rejouez mais vous pouvez passer à la version première partie plus haut.'],
  ['This guide follows the order the works came out, from 2005 to today, but you can switch back to a chronological version higher up.',
   'Ce guide suit ici l’ordre de sortie des œuvres, de 2005 à aujourd’hui, mais vous pouvez repasser à une version chronologique plus haut.'],
  ['How to read this', 'Repères de lecture'],
  ['Flashback', 'Flashback'],
  ['Some events work better as a FLASHBACK for understanding, and are marked as such.',
   'Certains événements fonctionnent mieux en FLASHBACK pour la compréhension, et sont marqués comme tels.'],
  ['Calendar', 'Le calendrier'],
  ['There is no official God of War timeline, so I built one from the clues the games leave behind. The years count from the first game: Year 0 is God of War (2005).',
   'Il n’existe pas de chronologie officielle de God of War, alors j’en ai construit une à partir des indices que laissent les jeux. Les années se comptent depuis le premier jeu : l’An 0 est God of War (2005).'],
  ['Don’t look for real-world dates: only the clues inside the games and books hold.',
   'Ne cherchez pas de dates réelles : seuls les indices des jeux et des livres tiennent.'],
  ['How I got these dates', 'D’où viennent ces dates'],
  ['Real history doesn’t help: the Greek saga packs Troy, Atlantis and both Persian Wars into a single lifetime. So every date comes from the games and books, counted from the first game.',
   'L’histoire réelle n’aide pas : la saga grecque fait tenir Troie, l’Atlantide et les deux guerres médiques dans une seule vie. Chaque date vient donc des jeux et des livres, comptée depuis le premier jeu.'],
  ['Year 13, God of War III.', 'An 13, God of War III.'],
  ['Daedalus’ notes in the game count 4,603 days since the first one, about 12 and a half years.',
   'Les notes de Dédale dans le jeu comptent 4 603 jours depuis le premier, environ douze ans et demi.'],
  ['Year 152, God of War (2018).', 'An 152, God of War (2018).'],
  ['Lore and Legends, written a year after the game, says Týr vanished 140 years earlier, Kratos arrived 115 years earlier and Atreus’ parents met 40 years earlier. Týr’s vault holds a Greek vase showing Kratos’ war on Olympus, so the game is at least 139 years after God of War III: 13 + 139 = 152.',
   'Lore and Legends, écrit un an après le jeu, dit que Týr a disparu 140 ans plus tôt, que Kratos est arrivé 115 ans plus tôt et que les parents d’Atreus se sont rencontrés 40 ans plus tôt. Le trésor de Týr garde un vase grec qui montre la guerre de Kratos contre l’Olympe : le jeu se passe donc au moins 139 ans après God of War III, 13 + 139 = 152.'],
  ['Year 150, the stops just before.', 'An 150, les arrêts juste avant.'],
  ['The Dark Horse comic and A Call From the Wilds come a year or two before God of War (2018).',
   'Le comic Dark Horse et A Call From the Wilds viennent un ou deux ans avant God of War (2018).'],
  ['Games order', 'L’ordre des jeux'],
  ['The games were released in an order that gradually reveals key points in Kratos’s story, with prequels and spin-offs set between two main games. For a first playthrough, I therefore recommend following the “First Play” order, unless you don’t mind a game spoiling what comes next, in which case the “Playing Again” order is more satisfying chronologically. Playing God of War (2005) first presents the character and main story if you don’t know anything about them, if you already played 2018 and Ragnarök you could take the real chronological order. Also remember that the first game in chronological order is a side scroller and can be a bit weird in a franchise full of hack &amp; slash and action games.',
   'Les jeux sont sortis dans un ordre qui dévoile peu à peu des moments clés de l’histoire de Kratos, avec des préquelles et des spin-off placés entre deux jeux principaux. Pour une première partie, je recommande donc de suivre l’ordre « Je découvre », à moins que ça ne vous dérange pas qu’un jeu divulgue la suite, auquel cas l’ordre « Je rejoue » est plus satisfaisant chronologiquement. Jouer d’abord à God of War (2005) présente le personnage et l’histoire principale si vous ne les connaissez pas ; si vous avez déjà joué à 2018 et à Ragnarök, vous pouvez prendre le vrai ordre chronologique. Gardez aussi en tête que le premier jeu dans l’ordre chronologique est un jeu à défilement horizontal, ce qui peut surprendre dans une franchise faite de beat them all et de jeux d’action.'],
  ['What’s left out and why?', 'Ce qui est écarté, et pourquoi ?'],
  ['Novelizations', 'Les romans adaptés des jeux'],
  ['Read them as a bonus if you want.', 'À lire en bonus si vous voulez.'],
  ['B is for Boy book', 'Le livre B is for Boy'],
  ['Retelling of the 2018 game for children.', 'Le jeu de 2018 raconté aux enfants.'],
  ['Mimir&#x27;s Vision', 'Mimir&#x27;s Vision'],
  ['An AR companion map app bringing a bit more lore to the 2018 game, not really worth your time.',
   'Une application compagnon en réalité augmentée, une carte qui apporte un peu plus de lore au jeu de 2018 ; elle ne vaut pas vraiment votre temps.'],
  ['The Lost Pages of Norse Myth', 'The Lost Pages of Norse Myth'],
  ['Audio stories released ahead of the 2018 game, retold in Lore and Legends.',
   'Des histoires audio sorties avant le jeu de 2018, racontées à nouveau dans Lore and Legends.'],

  /* les titres et résumés */
  ['God of War (DC/Wildstorm comic series)', 'God of War (série de comics DC/Wildstorm)'],
  ['A six-issue series by Marv Wolfman and Andrea Sorrentino, published by Wildstorm, in which Kratos sets out on a new quest across Greece.',
   'Une série en six numéros de Marv Wolfman et Andrea Sorrentino, publiée par Wildstorm, où Kratos part pour une nouvelle quête à travers la Grèce.'],
  ['A Facebook game released ahead of Ascension, in which a Spartan warrior of your own pledges himself to a god of Olympus. The video tells its story.',
   'Un jeu Facebook sorti avant Ascension, où un guerrier spartiate que vous créez se voue à un dieu de l’Olympe. La vidéo en raconte l’histoire.'],
  ['Kratos is accused of a murder he did not commit and sets out across Greece to find the real culprit. A 2D action game made for the mobile phones of 2007: it is not sold anymore, but it can still be found on the internet and played with a Java phone emulator.',
   'Kratos est accusé d’un meurtre qu’il n’a pas commis et parcourt la Grèce pour trouver le vrai coupable. Un jeu d’action en 2D fait pour les téléphones portables de 2007 : il n’est plus vendu, mais on le trouve encore sur internet, et il se joue avec un émulateur de téléphone Java.'],
  ['A 2D action game set in the hard years of Kratos’ Spartan training, alongside his brother Deimos, long before he ever became a god.',
   'Un jeu d’action en 2D qui se passe pendant les dures années de l’entraînement spartiate de Kratos, aux côtés de son frère Deimos, bien avant qu’il devienne un dieu.'],
  ['A four-issue series by Chris Roberson and Tony Parker, published by Dark Horse, in which Kratos tries to leave the Greek world behind him.',
   'Une série en quatre numéros de Chris Roberson et Tony Parker, publiée par Dark Horse, où Kratos tente de laisser le monde grec derrière lui.'],
  ['A four-issue series by Chris Roberson and Tony Parker, published by Dark Horse, set in the Norse wilds where Kratos now lives.',
   'Une série en quatre numéros de Chris Roberson et Tony Parker, publiée par Dark Horse, dans les terres sauvages du Nord où Kratos vit désormais.'],
  ['A text adventure first released on Facebook Messenger, in which Atreus ventures alone into the wilds of Midgard for the first time. The video tells its story.',
   'Une aventure textuelle sortie d’abord sur Facebook Messenger, où Atreus s’aventure seul pour la première fois dans les terres sauvages de Midgard. La vidéo en raconte l’histoire.'],
  ['Atreus’ journal: an illustrated book where he records the creatures, places and stories of the Norse realms, in his own words.',
   'Le journal d’Atreus : un livre illustré où il consigne les créatures, les lieux et les récits des royaumes nordiques, avec ses propres mots.'],
];
