/* Pokémon en espagnol neutre, tutoiement ; titres et noms des personnages
   jouables en anglais, comme les titres du site. Lieux et personnages non
   jouables sous leur nom espagnol quand les jeux en ont un. */

import { EPISODES } from '../pokemon-episodes.mjs';

export default {
  /* los resúmenes de episodios (TMDB, pokemon-episodes.mjs) */
  ...Object.fromEntries(Object.values(EPISODES).map(e => [e.en, e.es])),
  "Pokémon": "Pokémon",
  "/images/pokemontimeline.webp": "/images/pokemontimeline.webp",
  "/images/pokemon3timelines.webp": "/images/pokemon3timelines.webp",
  "Chronologeek — Pokémon (proto E)": "Chronologeek — Pokémon (proto E)",
  "PKM": "PKM",
  "RMK": "RMK",
  "MOD": "MOD",
  "CLS": "CLS",
  "Spoilers": "Spoilers",
  "Ocarina of Time": "Ocarina of Time",
  "Era": "Era",
  "Three timelines":
    "Tres cronologías",
  "Games · DLC · Web series":
    "Juegos · DLC · Webseries",
  "If you’re here it’s probably because you want to discover the unofficial timeline of the Pokémon games. Nintendo never released an official one so this is based on fan theories by exploring everything surrounding the games, like recurring characters, references to events or gameplay systems. This timeline only contains the main games, the webseries (only the episodes that follow the games and characters I chose to pick) and the RPGs spin-offs with a human protagonist. I didn’t include the Retro timeline because it only features Yellow and Crystal. This guide contains spoilers that are indicated.":
    "Si estás aquí, seguramente es porque quieres descubrir la cronología no oficial de los juegos de Pokémon. Nintendo nunca publicó una oficial, así que esta se basa en teorías de fans que exploran todo lo que rodea a los juegos, como los personajes recurrentes, las referencias a acontecimientos o los sistemas de juego. Esta cronología solo contiene los juegos principales, las webseries (solo los episodios que siguen los juegos y los personajes que elegí) y los spin-offs de rol con un protagonista humano. No incluí la cronología Retro porque solo tiene Yellow y Crystal. Esta guía contiene spoilers, que están señalados.",
  "This guide works for first plays or replays. You’re on the three timelines side by side: you can follow one of them alone or the release order higher up.":
    "Esta guía sirve tanto para una primera partida como para volver a jugar. Estás en las tres cronologías lado a lado: más arriba puedes seguir solo una de ellas o el orden de lanzamiento.",
  "This guide works for first plays or replays. You’re on the Classic Timeline: you can switch to another timeline or the release order higher up.":
    "Esta guía sirve tanto para una primera partida como para volver a jugar. Estás en la cronología Clásica: más arriba puedes cambiar a otra cronología o al orden de lanzamiento.",
  "This guide works for first plays or replays. You’re on the Modern Timeline: you can switch to another timeline or the release order higher up.":
    "Esta guía sirve tanto para una primera partida como para volver a jugar. Estás en la cronología Moderna: más arriba puedes cambiar a otra cronología o al orden de lanzamiento.",
  "This guide works for first plays or replays. You’re on the Remake Timeline: you can switch to another timeline or the release order higher up.":
    "Esta guía sirve tanto para una primera partida como para volver a jugar. Estás en la cronología Remake: más arriba puedes cambiar a otra cronología o al orden de lanzamiento.",
  "This guide works for first plays or replays. You’re following the release order: every game and episode of the three timelines, in the order they came out.":
    "Esta guía sirve tanto para una primera partida como para volver a jugar. Sigues el orden de lanzamiento: todos los juegos y episodios de las tres cronologías, en el orden en que salieron.",
  "Pokémon is a multiverse with various universes, dimensions and timeline branches. Since pretty much every generation has 2 or 3 games that change the story or the environment a little bit, each one of them coexist simultaneously in different timelines where the events happen with some differences, where the protagonist is a girl or a boy, where you capture or choose this Pokémon or not (2 main characters and 3 starter choices at the beginning makes already 6 timelines)... Since I can’t fit all these games and timelines next to each other in the same chronology, I will deliberately choose only one version and character of each generation and try to pick the most logical ones if it’s possible and write why in the games FAQ so be careful it contains spoilers.":
    "Pokémon es un multiverso con varios universos, dimensiones y ramas temporales. Como casi cada generación tiene 2 o 3 juegos que cambian un poco la historia o el entorno, cada uno coexiste a la vez en cronologías distintas donde los acontecimientos ocurren con algunas diferencias, donde el protagonista es una chica o un chico, donde capturas o eliges tal Pokémon o no (2 protagonistas y 3 iniciales al principio ya suman 6 cronologías)... Como no puedo poner todos estos juegos y cronologías uno junto a otro en la misma cronología, elegiré a propósito una sola versión y un solo personaje de cada generación, intentaré escoger los más lógicos cuando sea posible y explicaré por qué en las FAQ de los juegos, así que cuidado: contienen spoilers.",
  "The third game of the first 4 generations is often considered the “main” story because the games that come after treat characters and events as established history.":
    "El tercer juego de las 4 primeras generaciones suele considerarse la historia “principal”, porque los juegos posteriores tratan sus personajes y acontecimientos como historia ya establecida.",
  "By collecting all the clues we can consider the existence of at least 3 universes worth including in the timeline, one where the mega evolution never existed so we can add the spin-offs, one with mega evolution existing and mostly contained in Kalos, and one with mega evolution existing since a long time and pretty much everywhere. Some games can happen in more than one timeline, some games are absent from a timeline but their story can still happen with some differences, we will probably have more remakes in the future that will fill in the gaps.":
    "Reuniendo todas las pistas, podemos considerar que existen al menos 3 universos que vale la pena incluir en la cronología: uno donde la megaevolución nunca existió, así que podemos añadir los spin-offs; uno donde la megaevolución existe y se limita sobre todo a Kalos; y uno donde la megaevolución existe desde hace mucho tiempo y casi en todas partes. Algunos juegos pueden ocurrir en más de una cronología, otros no aparecen en una cronología pero su historia puede ocurrir igual con algunas diferencias, y probablemente tendremos más remakes en el futuro que llenarán los huecos.",
  "Calendar":
    "Calendario",
  "We don’t know how the calendar works in the Pokémon world, if we count in years like us does it mean Jesus Christ is canon in Pokémon? Did they have a Roman Empire to use the Gregorian Calendar?":
    "No sabemos cómo funciona el calendario en el mundo Pokémon. Si cuentan los años como nosotros, ¿significa que Jesucristo es canon en Pokémon? ¿Tuvieron un Imperio romano para usar el calendario gregoriano?",
  "Gen 1 had the same calendar as us. The Pewter Museum even specifically mentioned 1969 as the year where the moon landing happened. But then again in Gen 1 the Pokémon world was explicitly supposed to be our world just with Pokémon. The real life references became a lot more vague with future gens.":
    "La 1.ª generación tenía el mismo calendario que nosotros. El Museo de Ciudad Plateada incluso mencionaba 1969 como el año de la llegada a la Luna. Pero claro, en la 1.ª generación el mundo Pokémon se suponía explícitamente que era nuestro mundo, solo que con Pokémon. Las referencias a la vida real se volvieron mucho más vagas en las generaciones siguientes.",
  "The specific years of events are not mentioned in the games themselves, but An Illustrated Book of POCKET MONSTERS implies that Pokémon Red and Green take place in 1995 or 1996, the latter being the year in which they were released; this year is also referenced in Pokémon Sun, Moon, Ultra Sun, and Ultra Moon on a well known character’s shirt, which features a symbol resembling the number “96”. Pokémon Gold and Silver are known to occur three years later, also aligning with their release in 1999. We also see different Nintendo consoles in the character’s bedroom, more or less modern technologies but these are not hints and just reflect the state of the real world while they developed the games. For the sake of understanding, we will use real world dates, don’t think too much about it like I did.":
    "Los años exactos de los acontecimientos no se mencionan en los propios juegos, pero An Illustrated Book of POCKET MONSTERS da a entender que Pokémon Red y Green ocurren en 1995 o 1996, este último el año en que salieron; ese año también aparece en Pokémon Sun, Moon, Ultra Sun y Ultra Moon en la camiseta de un personaje muy conocido, con un símbolo que parece el número “96”. Se sabe que Pokémon Gold y Silver ocurren tres años después, lo que también coincide con su lanzamiento en 1999. También vemos distintas consolas de Nintendo en la habitación del personaje y tecnologías más o menos modernas, pero no son pistas: solo reflejan el mundo real mientras se desarrollaban los juegos. Para que se entienda, usaremos fechas del mundo real; no le des tantas vueltas como yo.",
  "Pokémon anime and movies, webseries not in the timeline":
    "El anime y las películas de Pokémon, las webseries que no están en la cronología",
  "Different universes.":
    "Universos distintos.",
  "Manga series":
    "Series de manga",
  "Most mobile games, puzzle, pinball, cards, rumble":
    "La mayoría de los juegos para móviles, puzles, pinball, cartas, Rumble",
  "No story and/or different universes.":
    "Sin historia o en universos distintos.",
  "Masters EX":
    "Masters EX",
  "Exists in its own timeline where Hoopa travels in time to bring every character together.":
    "Existe en su propia cronología, donde Hoopa viaja en el tiempo para reunir a todos los personajes.",
  "Mystery Dungeon &amp; Pokopia":
    "Mystery Dungeon &amp; Pokopia",
  "Different universes or maybe in a distant future, too hard to fit here.":
    "Universos distintos o quizá un futuro lejano, demasiado difíciles de encajar aquí.",
  "Pokémon Stadium, Battle Revolution, Ranch, Champions":
    "Pokémon Stadium, Battle Revolution, Ranch, Champions",
  "No story.":
    "Sin historia.",
  "Red/Blue/Yellow &amp; Gold/Silver/Crystal":
    "Red/Blue/Yellow &amp; Gold/Silver/Crystal",
  "Different universe with only these games, too old for many people, not worth including.":
    "Un universo distinto con solo estos juegos, demasiado antiguos para mucha gente; no vale la pena incluirlos.",
  "Pokémon Snap &amp; New Pokémon Snap":
    "Pokémon Snap &amp; New Pokémon Snap",
  "Probably canon to the Anime/movies universes but not the games.":
    "Probablemente canon en los universos del anime y las películas, pero no en el de los juegos.",
  "Detective Pikachu movie &amp; games, Pokkén Tournament, Unite":
    "La película y los juegos de Detective Pikachu, Pokkén Tournament, Unite",
  "Classic Timeline":
    "Cronología Clásica",
  "Modern Timeline":
    "Cronología Moderna",
  "Remake Timeline":
    "Cronología Remake",
  "Three Timelines":
    "Las tres cronologías",
  "Play Red":
    "Juega con Red",
  "Same story but Red’s version-exclusive Pokémon lines up with Blue’s later Johto Gym team, Red is the canon protagonist, you’ll meet him again.":
    "La misma historia, pero los Pokémon exclusivos de Red cuadran con el equipo que Blue tiene después como líder de gimnasio en Johto. Red es el protagonista canon: lo volverás a ver.",
  "During Pokémon: Fire Red":
    "Durante Pokémon: Fire Red",
  "Set just after Red defeated Giovanni.":
    "Ocurre justo después de que Red derrote a Giovanni.",
  "Set just before Red arrives at the League.":
    "Ocurre justo antes de que Red llegue a la Liga.",
  "Play May · During Pokémon: Fire Red":
    "Juega con May · Durante Pokémon: Fire Red",
  "Anabel (head of Emerald’s Battle Tower, who wasn’t in Ruby or Sapphire) reappears as an International Police agent in later games, proving her Emerald arc happened in that timeline.":
    "Anabel (jefa de la Torre Batalla de Emerald, que no estaba en Ruby ni en Sapphire) reaparece como agente de la Policía Internacional en juegos posteriores, lo que demuestra que su historia de Emerald ocurrió en esta cronología.",
  "Play Lunick or Solana (Solana is in the anime)":
    "Juega con Lunick o Solana (Solana sale en el anime)",
  "You can have a Manaphy egg in this game and transfer it to Platinum!":
    "¡En este juego puedes conseguir un huevo de Manaphy y transferirlo a Platinum!",
  "Play Ethan":
    "Juega con Ethan",
  "SoulSilver puts Lugia as the main legendary, tying Johto’s mythos directly back to Gen 1, whereas Ho-Oh is a more standalone Johto legend.":
    "SoulSilver pone a Lugia como legendario principal, lo que une directamente la mitología de Johto con la 1.ª generación, mientras que Ho-Oh es una leyenda más propia de Johto.",
  "During Pokémon: SoulSilver":
    "Durante Pokémon: SoulSilver",
  "Set before you arrive at Ecruteak.":
    "Ocurre antes de que llegues a Ciudad Iris.",
  "Set between 6th and 7th badge, imply you didn’t catch the Red Gyarados.":
    "Ocurre entre la 6.ª y la 7.ª medalla, y da a entender que no capturaste al Gyarados rojo.",
  "Set before you meet Silver at the League.":
    "Ocurre antes de que te enfrentes a Silver en la Liga.",
  "Play Kellyn or Kate":
    "Juega con Kellyn o Kate",
  "Play Lucas or Dawn":
    "Juega con Lucas o Dawn",
  "Looker (introduced in Platinum, absent from Diamond and Pearl) becomes a recurring series regular across Unova, Kalos, and Alola, and Cynthia references Giratina’s Distortion World events from Platinum in Black/White.":
    "Handsome (presentado en Platinum, ausente de Diamond y Pearl) se vuelve un habitual de la saga en Teselia, Kalos y Alola, y Cintia menciona en Black/White lo ocurrido en el Mundo Distorsión de Giratina en Platinum.",
  "During Pokémon: Platinum":
    "Durante Pokémon: Platinum",
  "Set while you are in the Eterna Forest.":
    "Ocurre mientras estás en el Bosque Vetusto.",
  "Set at the end of the game during the climax.":
    "Ocurre al final del juego, durante el clímax.",
  "Set during the post-game at Stark Mountain.":
    "Ocurre durante el posjuego, en el Monte Abrupto.",
  "Set during the post-game at the Battle Frontier.":
    "Ocurre durante el posjuego, en el Frente Batalla.",
  "A short animated special based on the game, following Ben, a Pokémon Ranger of the Oblivia region.":
    "Un especial animado corto basado en el juego, que sigue a Ben, un Pokémon Ranger de la región de Oblivia.",
  "Watch on Pokeflix":
    "Ver en Pokeflix",
  "Play Ben":
    "Juega con Ben",
  "Play Hilbert":
    "Juega con Hilbert",
  "Evolutions and Generations pick White as the main version, I will pick Black in another timeline (Note: White must pair with White 2 so N’s dragon stays consistent).":
    "Evolutions y Generations eligen White como versión principal; yo elegiré Black en otra cronología (nota: White va con White 2 para que el dragón de N sea coherente).",
  "During Pokémon: White":
    "Durante Pokémon: White",
  "Set during most of the game.":
    "Ocurre durante la mayor parte del juego.",
  "Play Nate or Rosa":
    "Juega con Nate o Rosa",
  "During Pokémon: White 2":
    "Durante Pokémon: White 2",
  "Set during the main game (7th badge).":
    "Ocurre durante la historia principal (7.ª medalla).",
  "Play Calem or Serena":
    "Juega con Calem o Serena",
  "Yveltal (Destruction) gives Lysandre’s plan to wipe out all life with the Ultimate Weapon much stronger thematic weight than Xerneas (Life) powering a doomsday laser.":
    "Yveltal (la destrucción) le da al plan de Lysson de acabar con toda la vida con el Arma Definitiva mucho más peso temático que Xerneas (la vida) alimentando un láser apocalíptico.",
  "During Pokémon: Y":
    "Durante Pokémon: Y",
  "Set during the climax of the game.":
    "Ocurre durante el clímax del juego.",
  "Set during the post-game.":
    "Ocurre durante el posjuego.",
  "Play Elio or Selene":
    "Juega con Elio o Selene",
  "Sun runs on real-world daytime, matching the main story’s intended pacing, and Solgaleo visually ties into Alola’s sun-altar symbolism and Ultra Necrozma’s light theme. Ultra Sun retells Sun’s story with more Pokémon, a better challenge and adds Episode RR (Team Rainbow Rocket), where Giovanni leads alternate-universe versions of other characters.":
    "Sun sigue la hora del día real, lo que encaja con el ritmo previsto de la historia principal, y Solgaleo se vincula visualmente con el simbolismo del altar del sol de Alola y con el tema de la luz de Ultra-Necrozma. Ultra Sun vuelve a contar la historia de Sun con más Pokémon, un reto mayor, y añade el Episodio RR (Team Rainbow Rocket), donde Giovanni dirige versiones de otros personajes venidas de universos alternativos.",
  "Before the events of Pokémon: Sword.":
    "Antes de los acontecimientos de Pokémon: Sword.",
  "An animated web series of short episodes set in the Galar region, each one following the people around its trainers and Gym Leaders.":
    "Una serie web animada de episodios cortos ambientada en la región de Galar, cada uno centrado en las personas que rodean a sus entrenadores y líderes de gimnasio.",
  "Play Victor":
    "Juega con Victor",
  "Zacian’s hero-warrior motif fits the Galar legend of the “Hero of Many Battles” cleanly, and Bea (Fighting-type Gym Leader) has a more prominent anime/spin-off presence than Allister.":
    "El motivo de héroe guerrero de Zacian encaja limpiamente con la leyenda de Galar del “héroe de las mil batallas”, y Judith (líder de gimnasio de tipo Lucha) tiene más presencia en el anime y los spin-offs que Alistair.",
  "During Pokémon: Sword":
    "Durante Pokémon: Sword",
  "Set just before the final fight.":
    "Ocurre justo antes del combate final.",
  "Wave 1 – The Isle of Armor":
    "Parte 1 – The Isle of Armor",
  "Wave 2 – The Crown Tundra":
    "Parte 2 – The Crown Tundra",
  "Play Florian or Juliana":
    "Juega con Florian o Juliana",
  "Scarlet wins decisively on lore: the prehistoric Paradox Pokémon, Koraidon’s primal backstory, and Professor Sada’s obsession with the past fit the “ancient civilization / Area Zero expedition book” mystery far better than Violet’s futuristic robots.":
    "Scarlet gana claramente en lore: los Pokémon Paradoja prehistóricos, el pasado primitivo de Koraidon y la obsesión de la profesora Olim por el pasado encajan con el misterio de la “civilización antigua / el libro de la expedición a la Zona Cero” mucho mejor que los robots futuristas de Violet.",
  "During Pokémon: Scarlet":
    "Durante Pokémon: Scarlet",
  "Set during the treasure hunt.":
    "Ocurre durante la búsqueda del tesoro.",
  "A four-episode animated web series set in the Paldea region, following three students of the academy.":
    "Una serie web animada de cuatro episodios ambientada en la región de Paldea, que sigue a tres estudiantes de la academia.",
  "Wave 2 – Part 1: The Teal Mask":
    "Parte 2 – Episodio 1: The Teal Mask",
  "Wave 3 – Part 2: The Indigo Disk":
    "Parte 3 – Episodio 2: The Indigo Disk",
  "A three-episode animated web series set in the Hisui region, long before it became the Sinnoh region of the games.":
    "Una serie web animada de tres episodios ambientada en la región de Hisui, mucho antes de que se convirtiera en la región de Sinnoh de los juegos.",
  "Pick Brendan":
    "Elige a Brendan",
  "Team Magma and Groudon fit the “expanding landmass for human civilization” theme more logically than flooding the planet, and ORAS’s Zinnia/Delta Episode ties slightly more smoothly into the meteorite/land-shaping lore.":
    "El Equipo Magma y Groudon encajan de forma más lógica con la idea de “ampliar la tierra firme para la civilización humana” que inundar el planeta, y el Episodio Delta de Zinnia en ORAS se une un poco mejor al lore del meteorito y de la formación de la tierra.",
  "During Pokémon: Omega Ruby":
    "Durante Pokémon: Omega Ruby",
  "Set while you infiltrate Team Magma’s base in Lilycove, imply you chose Sceptile.":
    "Ocurre mientras te infiltras en la guarida del Equipo Magma en Ciudad Calagua, y da a entender que elegiste a Sceptile.",
  "Set at the very end of the Delta episode.":
    "Ocurre al final del Episodio Delta.",
  "Play Elaine":
    "Juega con Elaine",
  "Both games are remakes of 1998’s Pokémon Yellow but follow new characters and Red/Blue have already completed their adventure. In Pokémon Evolutions Episode 8 (“The Discovery”), Elaine appears as the Kanto Champion and she is shown using a Pikachu alongside Green and Trace, subtly favoring the Pikachu version in that adaptation, and making Elaine the main character. Even if the show is a retelling of events in a different universe, it tells Nintendo wants to make Elaine and Pikachu the core characters so I’ll follow them.":
    "Los dos juegos son remakes de Pokémon Yellow (1998), pero siguen a personajes nuevos, y Red y Blue ya han terminado su aventura. En el episodio 8 de Pokémon Evolutions (“The Discovery”), Elaine aparece como campeona de Kanto y se la ve con un Pikachu junto a Green y Trace, lo que favorece discretamente la versión Pikachu en esa adaptación y convierte a Elaine en la protagonista. Aunque la serie vuelve a contar los hechos en otro universo, muestra que Nintendo quiere que Elaine y Pikachu sean los personajes centrales, así que los seguiré.",
  "During Pokémon: Let’s Go Pikachu":
    "Durante Pokémon: Let’s Go Pikachu",
  "Set during Johto’s adventures.":
    "Ocurre durante las aventuras en Johto.",
  "Dialga (Time) pairs cleanly with the overarching timeline theme of Sinnoh’s creation mythos, though both versions have identical Team Galactic plots.":
    "Dialga (el tiempo) encaja limpiamente con el gran tema temporal del mito de la creación de Sinnoh, aunque las dos versiones tienen la misma trama del Equipo Galaxia.",
  "Play Hilda":
    "Juega con Hilda",
  "Black gives the hero Reshiram (Truth) and N Zekrom (Ideals), which many fans feel fits N’s idealistic worldview better—plus Opelucid City is futuristic in Black, contrasting nicely with White’s traditional aesthetic. (Note: Black must pair with Black 2 so N’s dragon stays consistent).":
    "Black le da al héroe Reshiram (la verdad) y a N Zekrom (los ideales), algo que muchos fans sienten más acorde con la visión idealista de N; además, Ciudad Caelestis es futurista en Black, en buen contraste con la estética tradicional de White. (Nota: Black va con Black 2 para que el dragón de N sea coherente).",
  "Set during Alola’s Adventures.":
    "Ocurre durante las aventuras en Alola.",
  "Play Paxton or Harmony":
    "Juega con Paxton o Harmony",
  "Lysandre is alive, his team caught Xerneas AND Yveltal in the past, so maybe it’s a sequel to a canceled Z game because it merges the 2 stories so it fits better here where the events of X/Y played differently, and it has links to Legends Arceus.":
    "Lysson está vivo y su equipo capturó a Xerneas Y a Yveltal en el pasado, así que quizá sea la secuela de un juego Z cancelado: fusiona las 2 historias, por eso encaja mejor aquí, donde los hechos de X/Y ocurrieron de otra manera, y tiene vínculos con Legends Arceus.",
  "Wave 2 – Additional story content":
    "Parte 2 – Contenido de historia adicional",
  "The expansion of Pokémon Legends: Z-A, which continues the story in Lumiose City.":
    "La expansión de Pokémon Legends: Z-A, que continúa la historia en Ciudad Luminalia.",
  "From Kanto to Sinnoh":
    "De Kanto a Sinnoh",
  "From Unova to Paldea":
    "De Teselia a Paldea",
  "The Hisui Era":
    "La era de Hisui",
  "THE GAME BOY ADVANCE YEARS · 2003-2005":
    "LOS AÑOS GAME BOY ADVANCE · 2003-2005",
  "Play May":
    "Juega con May",
  "THE DS YEARS · 2006-2012":
    "LOS AÑOS DS · 2006-2012",
  "THE 3DS YEARS · 2013-2017":
    "LOS AÑOS 3DS · 2013-2017",
  "THE SWITCH YEARS · 2018-2025":
    "LOS AÑOS SWITCH · 2018-2025",
  "PARALLEL":
    "EN PARALELO",
  "CLASSIC":
    "CLÁSICA",
  "MODERN":
    "MODERNA",
  "REMAKE":
    "REMAKE",
  "Why this version? (Spoilers)":
    "¿Por qué esta versión? (Spoilers)",
  "Classic Trainer":
    "Entrenador clásico",
  "Classic Timeline completed":
    "Cronología Clásica completada",
  "Modern Champion":
    "Campeón moderno",
  "Modern Timeline completed":
    "Cronología Moderna completada",
  "Remake Master":
    "Maestro del remake",
  "Remake Timeline completed":
    "Cronología Remake completada",
  "Pokémon Master":
    "Maestro Pokémon",
  "Pokémon 100% completed":
    "Pokémon completado al 100 %",
  "Reset your Pokémon progress?":
    "¿Reiniciar tu progreso de Pokémon?",
  "Games · DLC · Web series — the Classic, Modern and Remake timelines in their most optimized order.":
    "Juegos · DLC · Webseries: las cronologías Clásica, Moderna y Remake en su orden más optimizado.",
  "Pokémon network map":
    "Plano de la red Pokémon",
  "Web series":
    "Webseries",
  "The three timelines or the release order?":
    "¿Las tres cronologías o el orden de lanzamiento?",
};

export const RETOUCHES = [
  ["End of the Pokémon network · '+ZONES.length+' station'+(ZONES.length>1?'s':'')+'", "Fin de la red Pokémon · '+ZONES.length+(ZONES.length>1?' estaciones':' estación')+'"],
  ["'Pokémon network complete'", "'Red Pokémon completada'"],
];
