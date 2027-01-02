/* Pokémon en portugais du Brésil, « você » ; titres et noms en anglais :
   les jeux principaux ne sont pas traduits en portugais. */

import { EPISODES } from '../pokemon-episodes.mjs';

export default {
  /* los resúmenes de episodios (TMDB, pokemon-episodes.mjs) */
  ...Object.fromEntries(Object.values(EPISODES).map(e => [e.en, e.pt])),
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
    "Três cronologias",
  "Games · DLC · Web series":
    "Jogos · DLC · Webséries",
  "If you’re here it’s probably because you want to discover the unofficial timeline of the Pokémon games. Nintendo never released an official one so this is based on fan theories by exploring everything surrounding the games, like recurring characters, references to events or gameplay systems. This timeline only contains the main games, the webseries (only the episodes that follow the games and characters I chose to pick) and the RPGs spin-offs with a human protagonist. I didn’t include the Retro timeline because it only features Yellow and Crystal. This guide contains spoilers that are indicated.":
    "Se você está aqui, provavelmente é porque quer descobrir a cronologia não oficial dos jogos de Pokémon. A Nintendo nunca lançou uma oficial, então esta se baseia em teorias de fãs que exploram tudo o que cerca os jogos, como personagens recorrentes, referências a acontecimentos ou sistemas de jogo. Esta cronologia contém apenas os jogos principais, as webséries (só os episódios que acompanham os jogos e os personagens que escolhi) e os spin-offs de RPG com um protagonista humano. Não incluí a cronologia Retro porque ela só tem Yellow e Crystal. Este guia contém spoilers, que estão sinalizados.",
  "This guide works for first plays or replays. You’re on the three timelines side by side: you can follow one of them alone or the release order higher up.":
    "Este guia serve tanto para uma primeira jogatina quanto para rejogar. Você está nas três cronologias lado a lado: mais acima, você pode seguir só uma delas ou a ordem de lançamento.",
  "This guide works for first plays or replays. You’re on the Classic Timeline: you can switch to another timeline or the release order higher up.":
    "Este guia serve tanto para uma primeira jogatina quanto para rejogar. Você está na cronologia Clássica: mais acima, você pode mudar para outra cronologia ou para a ordem de lançamento.",
  "This guide works for first plays or replays. You’re on the Modern Timeline: you can switch to another timeline or the release order higher up.":
    "Este guia serve tanto para uma primeira jogatina quanto para rejogar. Você está na cronologia Moderna: mais acima, você pode mudar para outra cronologia ou para a ordem de lançamento.",
  "This guide works for first plays or replays. You’re on the Remake Timeline: you can switch to another timeline or the release order higher up.":
    "Este guia serve tanto para uma primeira jogatina quanto para rejogar. Você está na cronologia Remake: mais acima, você pode mudar para outra cronologia ou para a ordem de lançamento.",
  "This guide works for first plays or replays. You’re following the release order: every game and episode of the three timelines, in the order they came out.":
    "Este guia serve tanto para uma primeira jogatina quanto para rejogar. Você está seguindo a ordem de lançamento: todos os jogos e episódios das três cronologias, na ordem em que saíram.",
  "Pokémon is a multiverse with various universes, dimensions and timeline branches. Since pretty much every generation has 2 or 3 games that change the story or the environment a little bit, each one of them coexist simultaneously in different timelines where the events happen with some differences, where the protagonist is a girl or a boy, where you capture or choose this Pokémon or not (2 main characters and 3 starter choices at the beginning makes already 6 timelines)... Since I can’t fit all these games and timelines next to each other in the same chronology, I will deliberately choose only one version and character of each generation and try to pick the most logical ones if it’s possible and write why in the games FAQ so be careful it contains spoilers.":
    "Pokémon é um multiverso com vários universos, dimensões e ramificações temporais. Como quase toda geração tem 2 ou 3 jogos que mudam um pouco a história ou o ambiente, cada um deles coexiste ao mesmo tempo em cronologias diferentes, onde os acontecimentos se passam com algumas diferenças, onde o protagonista é uma garota ou um garoto, onde você captura ou escolhe tal Pokémon ou não (2 protagonistas e 3 iniciais no começo já dão 6 cronologias)... Como não consigo encaixar todos esses jogos e cronologias lado a lado na mesma cronologia, vou escolher de propósito uma só versão e um só personagem de cada geração, tentar pegar os mais lógicos quando possível e explicar o porquê nas FAQ dos jogos, então cuidado: elas contêm spoilers.",
  "The third game of the first 4 generations is often considered the “main” story because the games that come after treat characters and events as established history.":
    "O terceiro jogo das 4 primeiras gerações costuma ser considerado a história “principal”, porque os jogos seguintes tratam seus personagens e acontecimentos como história já estabelecida.",
  "By collecting all the clues we can consider the existence of at least 3 universes worth including in the timeline, one where the mega evolution never existed so we can add the spin-offs, one with mega evolution existing and mostly contained in Kalos, and one with mega evolution existing since a long time and pretty much everywhere. Some games can happen in more than one timeline, some games are absent from a timeline but their story can still happen with some differences, we will probably have more remakes in the future that will fill in the gaps.":
    "Juntando todas as pistas, podemos considerar a existência de pelo menos 3 universos que valem a pena incluir na cronologia: um onde a megaevolução nunca existiu, então podemos acrescentar os spin-offs; um onde a megaevolução existe e fica restrita sobretudo a Kalos; e um onde a megaevolução existe há muito tempo e praticamente em toda parte. Alguns jogos podem acontecer em mais de uma cronologia, outros ficam fora de uma cronologia mas a história deles pode acontecer mesmo assim com algumas diferenças, e provavelmente teremos mais remakes no futuro para preencher as lacunas.",
  "Calendar":
    "Calendário",
  "We don’t know how the calendar works in the Pokémon world, if we count in years like us does it mean Jesus Christ is canon in Pokémon? Did they have a Roman Empire to use the Gregorian Calendar?":
    "Não sabemos como funciona o calendário no mundo Pokémon. Se eles contam os anos como nós, isso quer dizer que Jesus Cristo é canônico em Pokémon? Eles tiveram um Império Romano para usar o calendário gregoriano?",
  "Gen 1 had the same calendar as us. The Pewter Museum even specifically mentioned 1969 as the year where the moon landing happened. But then again in Gen 1 the Pokémon world was explicitly supposed to be our world just with Pokémon. The real life references became a lot more vague with future gens.":
    "A 1ª geração tinha o mesmo calendário que o nosso. O Pewter Museum chegava a citar 1969 como o ano em que o homem pisou na Lua. Mas, de novo, na 1ª geração o mundo Pokémon devia ser explicitamente o nosso mundo, só que com Pokémon. As referências ao mundo real ficaram bem mais vagas nas gerações seguintes.",
  "The specific years of events are not mentioned in the games themselves, but An Illustrated Book of POCKET MONSTERS implies that Pokémon Red and Green take place in 1995 or 1996, the latter being the year in which they were released; this year is also referenced in Pokémon Sun, Moon, Ultra Sun, and Ultra Moon on a well known character’s shirt, which features a symbol resembling the number “96”. Pokémon Gold and Silver are known to occur three years later, also aligning with their release in 1999. We also see different Nintendo consoles in the character’s bedroom, more or less modern technologies but these are not hints and just reflect the state of the real world while they developed the games. For the sake of understanding, we will use real world dates, don’t think too much about it like I did.":
    "Os anos exatos dos acontecimentos não são citados nos próprios jogos, mas An Illustrated Book of POCKET MONSTERS dá a entender que Pokémon Red e Green se passam em 1995 ou 1996, este último o ano em que foram lançados; esse ano também aparece em Pokémon Sun, Moon, Ultra Sun e Ultra Moon na camiseta de um personagem bem conhecido, com um símbolo parecido com o número “96”. Sabe-se que Pokémon Gold e Silver se passam três anos depois, o que também bate com o lançamento deles em 1999. Também vemos diferentes consoles da Nintendo no quarto do personagem e tecnologias mais ou menos modernas, mas não são pistas: só refletem o mundo real enquanto os jogos eram desenvolvidos. Para facilitar, vamos usar datas do mundo real; não pense demais nisso como eu pensei.",
  "Pokémon anime and movies, webseries not in the timeline":
    "O anime e os filmes de Pokémon, as webséries que não estão na cronologia",
  "Different universes.":
    "Universos diferentes.",
  "Manga series":
    "Séries de mangá",
  "Most mobile games, puzzle, pinball, cards, rumble":
    "A maioria dos jogos de celular, quebra-cabeças, pinball, cartas, Rumble",
  "No story and/or different universes.":
    "Sem história e/ou em universos diferentes.",
  "Masters EX":
    "Masters EX",
  "Exists in its own timeline where Hoopa travels in time to bring every character together.":
    "Existe na sua própria cronologia, onde Hoopa viaja no tempo para reunir todos os personagens.",
  "Mystery Dungeon &amp; Pokopia":
    "Mystery Dungeon &amp; Pokopia",
  "Different universes or maybe in a distant future, too hard to fit here.":
    "Universos diferentes ou talvez um futuro distante, difíceis demais de encaixar aqui.",
  "Pokémon Stadium, Battle Revolution, Ranch, Champions":
    "Pokémon Stadium, Battle Revolution, Ranch, Champions",
  "No story.":
    "Sem história.",
  "Red/Blue/Yellow &amp; Gold/Silver/Crystal":
    "Red/Blue/Yellow &amp; Gold/Silver/Crystal",
  "Different universe with only these games, too old for many people, not worth including.":
    "Um universo diferente só com esses jogos, antigos demais para muita gente; não vale a pena incluir.",
  "Pokémon Snap &amp; New Pokémon Snap":
    "Pokémon Snap &amp; New Pokémon Snap",
  "Probably canon to the Anime/movies universes but not the games.":
    "Provavelmente canônico nos universos do anime e dos filmes, mas não no dos jogos.",
  "Detective Pikachu movie &amp; games, Pokkén Tournament, Unite":
    "O filme e os jogos de Detective Pikachu, Pokkén Tournament, Unite",
  "Classic Timeline":
    "Cronologia Clássica",
  "Modern Timeline":
    "Cronologia Moderna",
  "Remake Timeline":
    "Cronologia Remake",
  "Three Timelines":
    "As três cronologias",
  "Play Red":
    "Jogue com Red",
  "Same story but Red’s version-exclusive Pokémon lines up with Blue’s later Johto Gym team, Red is the canon protagonist, you’ll meet him again.":
    "A mesma história, mas os Pokémon exclusivos de Red batem com o time que Blue tem depois como líder de ginásio em Johto. Red é o protagonista canônico: você vai encontrá-lo de novo.",
  "During Pokémon: Fire Red":
    "Durante Pokémon: Fire Red",
  "Set just after Red defeated Giovanni.":
    "Se passa logo depois de Red derrotar Giovanni.",
  "Set just before Red arrives at the League.":
    "Se passa logo antes de Red chegar à Liga.",
  "Play May · During Pokémon: Fire Red":
    "Jogue com May · Durante Pokémon: Fire Red",
  "Anabel (head of Emerald’s Battle Tower, who wasn’t in Ruby or Sapphire) reappears as an International Police agent in later games, proving her Emerald arc happened in that timeline.":
    "Anabel (chefe da Battle Tower de Emerald, que não estava em Ruby nem em Sapphire) reaparece como agente da Polícia Internacional em jogos posteriores, o que prova que a história dela em Emerald aconteceu nesta cronologia.",
  "Play Lunick or Solana (Solana is in the anime)":
    "Jogue com Lunick ou Solana (Solana aparece no anime)",
  "You can have a Manaphy egg in this game and transfer it to Platinum!":
    "Neste jogo você pode ganhar um ovo de Manaphy e transferi-lo para Platinum!",
  "Play Ethan":
    "Jogue com Ethan",
  "SoulSilver puts Lugia as the main legendary, tying Johto’s mythos directly back to Gen 1, whereas Ho-Oh is a more standalone Johto legend.":
    "SoulSilver coloca Lugia como lendário principal, ligando a mitologia de Johto diretamente à 1ª geração, enquanto Ho-Oh é uma lenda mais isolada de Johto.",
  "During Pokémon: SoulSilver":
    "Durante Pokémon: SoulSilver",
  "Set before you arrive at Ecruteak.":
    "Se passa antes de você chegar a Ecruteak.",
  "Set between 6th and 7th badge, imply you didn’t catch the Red Gyarados.":
    "Se passa entre a 6ª e a 7ª insígnia, e dá a entender que você não capturou o Gyarados vermelho.",
  "Set before you meet Silver at the League.":
    "Se passa antes de você encontrar Silver na Liga.",
  "Play Kellyn or Kate":
    "Jogue com Kellyn ou Kate",
  "Play Lucas or Dawn":
    "Jogue com Lucas ou Dawn",
  "Looker (introduced in Platinum, absent from Diamond and Pearl) becomes a recurring series regular across Unova, Kalos, and Alola, and Cynthia references Giratina’s Distortion World events from Platinum in Black/White.":
    "Looker (apresentado em Platinum, ausente de Diamond e Pearl) vira presença fixa da série em Unova, Kalos e Alola, e Cynthia cita em Black/White os acontecimentos do Distortion World de Giratina em Platinum.",
  "During Pokémon: Platinum":
    "Durante Pokémon: Platinum",
  "Set while you are in the Eterna Forest.":
    "Se passa enquanto você está na Eterna Forest.",
  "Set at the end of the game during the climax.":
    "Se passa no fim do jogo, durante o clímax.",
  "Set during the post-game at Stark Mountain.":
    "Se passa no pós-jogo, na Stark Mountain.",
  "Set during the post-game at the Battle Frontier.":
    "Se passa no pós-jogo, na Battle Frontier.",
  "A short animated special based on the game, following Ben, a Pokémon Ranger of the Oblivia region.":
    "Um especial animado curto baseado no jogo, que acompanha Ben, um Pokémon Ranger da região de Oblivia.",
  "Watch on Pokeflix":
    "Assistir no Pokeflix",
  "Play Ben":
    "Jogue com Ben",
  "Play Hilbert":
    "Jogue com Hilbert",
  "Evolutions and Generations pick White as the main version, I will pick Black in another timeline (Note: White must pair with White 2 so N’s dragon stays consistent).":
    "Evolutions e Generations escolhem White como versão principal; vou escolher Black em outra cronologia (observação: White tem que vir com White 2 para o dragão de N continuar coerente).",
  "During Pokémon: White":
    "Durante Pokémon: White",
  "Set during most of the game.":
    "Se passa durante a maior parte do jogo.",
  "Play Nate or Rosa":
    "Jogue com Nate ou Rosa",
  "During Pokémon: White 2":
    "Durante Pokémon: White 2",
  "Set during the main game (7th badge).":
    "Se passa durante a história principal (7ª insígnia).",
  "Play Calem or Serena":
    "Jogue com Calem ou Serena",
  "Yveltal (Destruction) gives Lysandre’s plan to wipe out all life with the Ultimate Weapon much stronger thematic weight than Xerneas (Life) powering a doomsday laser.":
    "Yveltal (a destruição) dá ao plano de Lysandre de acabar com toda a vida com a Arma Suprema um peso temático muito maior do que Xerneas (a vida) alimentando um laser do fim do mundo.",
  "During Pokémon: Y":
    "Durante Pokémon: Y",
  "Set during the climax of the game.":
    "Se passa durante o clímax do jogo.",
  "Set during the post-game.":
    "Se passa no pós-jogo.",
  "Play Elio or Selene":
    "Jogue com Elio ou Selene",
  "Sun runs on real-world daytime, matching the main story’s intended pacing, and Solgaleo visually ties into Alola’s sun-altar symbolism and Ultra Necrozma’s light theme. Ultra Sun retells Sun’s story with more Pokémon, a better challenge and adds Episode RR (Team Rainbow Rocket), where Giovanni leads alternate-universe versions of other characters.":
    "Sun segue o horário do dia real, o que combina com o ritmo pensado para a história principal, e Solgaleo se liga visualmente ao simbolismo do altar do sol de Alola e ao tema da luz de Ultra Necrozma. Ultra Sun reconta a história de Sun com mais Pokémon, um desafio maior, e acrescenta o Episode RR (Team Rainbow Rocket), em que Giovanni lidera versões de outros personagens vindas de universos alternativos.",
  "Before the events of Pokémon: Sword.":
    "Antes dos acontecimentos de Pokémon: Sword.",
  "An animated web series of short episodes set in the Galar region, each one following the people around its trainers and Gym Leaders.":
    "Uma websérie animada de episódios curtos ambientada na região de Galar, cada um acompanhando as pessoas ao redor dos seus treinadores e líderes de ginásio.",
  "Play Victor":
    "Jogue com Victor",
  "Zacian’s hero-warrior motif fits the Galar legend of the “Hero of Many Battles” cleanly, and Bea (Fighting-type Gym Leader) has a more prominent anime/spin-off presence than Allister.":
    "O tema de herói guerreiro de Zacian combina direitinho com a lenda de Galar do “Hero of Many Battles”, e Bea (líder de ginásio do tipo Lutador) aparece mais no anime e nos spin-offs do que Allister.",
  "During Pokémon: Sword":
    "Durante Pokémon: Sword",
  "Set just before the final fight.":
    "Se passa logo antes da batalha final.",
  "Wave 1 – The Isle of Armor":
    "Parte 1 – The Isle of Armor",
  "Wave 2 – The Crown Tundra":
    "Parte 2 – The Crown Tundra",
  "Play Florian or Juliana":
    "Jogue com Florian ou Juliana",
  "Scarlet wins decisively on lore: the prehistoric Paradox Pokémon, Koraidon’s primal backstory, and Professor Sada’s obsession with the past fit the “ancient civilization / Area Zero expedition book” mystery far better than Violet’s futuristic robots.":
    "Scarlet ganha de longe no lore: os Pokémon Paradoxo pré-históricos, o passado primitivo de Koraidon e a obsessão da Professora Sada pelo passado combinam com o mistério da “civilização antiga / livro da expedição à Area Zero” muito melhor do que os robôs futuristas de Violet.",
  "During Pokémon: Scarlet":
    "Durante Pokémon: Scarlet",
  "Set during the treasure hunt.":
    "Se passa durante a caça ao tesouro.",
  "A four-episode animated web series set in the Paldea region, following three students of the academy.":
    "Uma websérie animada de quatro episódios ambientada na região de Paldea, que acompanha três estudantes da academia.",
  "Wave 2 – Part 1: The Teal Mask":
    "Parte 2 – Episódio 1: The Teal Mask",
  "Wave 3 – Part 2: The Indigo Disk":
    "Parte 3 – Episódio 2: The Indigo Disk",
  "A three-episode animated web series set in the Hisui region, long before it became the Sinnoh region of the games.":
    "Uma websérie animada de três episódios ambientada na região de Hisui, muito antes de ela virar a região de Sinnoh dos jogos.",
  "Pick Brendan":
    "Escolha Brendan",
  "Team Magma and Groudon fit the “expanding landmass for human civilization” theme more logically than flooding the planet, and ORAS’s Zinnia/Delta Episode ties slightly more smoothly into the meteorite/land-shaping lore.":
    "A Team Magma e Groudon combinam de forma mais lógica com a ideia de “expandir a terra firme para a civilização humana” do que inundar o planeta, e o Delta Episode de Zinnia em ORAS se liga um pouco melhor ao lore do meteorito e da formação da terra.",
  "During Pokémon: Omega Ruby":
    "Durante Pokémon: Omega Ruby",
  "Set while you infiltrate Team Magma’s base in Lilycove, imply you chose Sceptile.":
    "Se passa enquanto você se infiltra na base da Team Magma em Lilycove, e dá a entender que você escolheu Sceptile.",
  "Set at the very end of the Delta episode.":
    "Se passa bem no fim do Delta Episode.",
  "Play Elaine":
    "Jogue com Elaine",
  "Both games are remakes of 1998’s Pokémon Yellow but follow new characters and Red/Blue have already completed their adventure. In Pokémon Evolutions Episode 8 (“The Discovery”), Elaine appears as the Kanto Champion and she is shown using a Pikachu alongside Green and Trace, subtly favoring the Pikachu version in that adaptation, and making Elaine the main character. Even if the show is a retelling of events in a different universe, it tells Nintendo wants to make Elaine and Pikachu the core characters so I’ll follow them.":
    "Os dois jogos são remakes de Pokémon Yellow (1998), mas acompanham personagens novos, e Red e Blue já terminaram a aventura deles. No episódio 8 de Pokémon Evolutions (“The Discovery”), Elaine aparece como campeã de Kanto e é mostrada com um Pikachu ao lado de Green e Trace, o que favorece discretamente a versão Pikachu nessa adaptação e faz de Elaine a protagonista. Mesmo que a série reconte os fatos em outro universo, ela mostra que a Nintendo quer que Elaine e Pikachu sejam os personagens centrais, então vou segui-los.",
  "During Pokémon: Let’s Go Pikachu":
    "Durante Pokémon: Let’s Go Pikachu",
  "Set during Johto’s adventures.":
    "Se passa durante as aventuras em Johto.",
  "Dialga (Time) pairs cleanly with the overarching timeline theme of Sinnoh’s creation mythos, though both versions have identical Team Galactic plots.":
    "Dialga (o tempo) combina direitinho com o grande tema temporal do mito da criação de Sinnoh, embora as duas versões tenham a mesma trama da Team Galactic.",
  "Play Hilda":
    "Jogue com Hilda",
  "Black gives the hero Reshiram (Truth) and N Zekrom (Ideals), which many fans feel fits N’s idealistic worldview better—plus Opelucid City is futuristic in Black, contrasting nicely with White’s traditional aesthetic. (Note: Black must pair with Black 2 so N’s dragon stays consistent).":
    "Black dá ao herói Reshiram (a verdade) e a N Zekrom (os ideais), o que muitos fãs acham mais coerente com a visão idealista de N; além disso, Opelucid City é futurista em Black, num belo contraste com a estética tradicional de White. (Observação: Black tem que vir com Black 2 para o dragão de N continuar coerente).",
  "Set during Alola’s Adventures.":
    "Se passa durante as aventuras em Alola.",
  "Play Paxton or Harmony":
    "Jogue com Paxton ou Harmony",
  "Lysandre is alive, his team caught Xerneas AND Yveltal in the past, so maybe it’s a sequel to a canceled Z game because it merges the 2 stories so it fits better here where the events of X/Y played differently, and it has links to Legends Arceus.":
    "Lysandre está vivo e a equipe dele capturou Xerneas E Yveltal no passado, então talvez seja a sequência de um jogo Z cancelado: ele junta as 2 histórias, por isso encaixa melhor aqui, onde os acontecimentos de X/Y foram diferentes, e tem ligações com Legends Arceus.",
  "Wave 2 – Additional story content":
    "Parte 2 – Conteúdo de história adicional",
  "The expansion of Pokémon Legends: Z-A, which continues the story in Lumiose City.":
    "A expansão de Pokémon Legends: Z-A, que continua a história em Lumiose City.",
  "From Kanto to Sinnoh":
    "De Kanto a Sinnoh",
  "From Unova to Paldea":
    "De Unova a Paldea",
  "The Hisui Era":
    "A era de Hisui",
  "THE GAME BOY ADVANCE YEARS · 2003-2005":
    "OS ANOS GAME BOY ADVANCE · 2003-2005",
  "Play May":
    "Jogue com May",
  "THE DS YEARS · 2006-2012":
    "OS ANOS DS · 2006-2012",
  "THE 3DS YEARS · 2013-2017":
    "OS ANOS 3DS · 2013-2017",
  "THE SWITCH YEARS · 2018-2025":
    "OS ANOS SWITCH · 2018-2025",
  "PARALLEL":
    "EM PARALELO",
  "CLASSIC":
    "CLÁSSICA",
  "MODERN":
    "MODERNA",
  "REMAKE":
    "REMAKE",
  "Why this version? (Spoilers)":
    "Por que esta versão? (Spoilers)",
  "Classic Trainer":
    "Treinador clássico",
  "Classic Timeline completed":
    "Cronologia Clássica concluída",
  "Modern Champion":
    "Campeão moderno",
  "Modern Timeline completed":
    "Cronologia Moderna concluída",
  "Remake Master":
    "Mestre do remake",
  "Remake Timeline completed":
    "Cronologia Remake concluída",
  "Pokémon Master":
    "Mestre Pokémon",
  "Pokémon 100% completed":
    "Pokémon 100% concluído",
  "Reset your Pokémon progress?":
    "Zerar seu progresso de Pokémon?",
  "Games · DLC · Web series — the Classic, Modern and Remake timelines in their most optimized order.":
    "Jogos · DLC · Webséries: as cronologias Clássica, Moderna e Remake na ordem mais otimizada.",
  "Pokémon network map":
    "Mapa da rede Pokémon",
  "Web series":
    "Webséries",
  "The three timelines or the release order?":
    "As três cronologias ou a ordem de lançamento?",
};

export const RETOUCHES = [
  ["End of the Pokémon network · '+ZONES.length+' station'+(ZONES.length>1?'s':'')+'", "Fim da rede Pokémon · '+ZONES.length+(ZONES.length>1?' estações':' estação')+'"],
  ["'Pokémon network complete'", "'Rede Pokémon concluída'"],
];
