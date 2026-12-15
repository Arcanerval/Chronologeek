/* Les synopsis des livres, comics et videos d'Alien / Predator, dans les
   quatre langues : [anglais, francais, espagnol, portugais].

   Demandes par Niko le 15 decembre 2026 : aucun ecrit n'avait de resume, et
   ni TMDB ni RAWG ne les connaissent. Ecrits ici, courts et sans spoil,
   d'apres Xenopedia (avp.fandom.com, API MediaWiki) : rien n'est recopie de
   l'editeur ni du wiki. `construire-avp.mjs` pose l'anglais dans `desc`,
   `traductions-avp.mjs` le francais, `es/avp.mjs` et `pt/avp.mjs` le reste.
   Une oeuvre ajoutee a la timeline recoit sa ligne ici. */

export const DESC = {
  /* ── Predator ─────────────────────────────────────────────────────── */
  'eotd-aftermath': [
    'A short story from Eyes of the Demon that picks up Dutch Schaefer shortly after his fight in the jungle.',
    'Une nouvelle d’Eyes of the Demon qui retrouve Dutch Schaefer peu après son combat dans la jungle.',
    'Un relato de Eyes of the Demon que retoma a Dutch Schaefer poco después de su combate en la jungla.',
    'Um conto de Eyes of the Demon que reencontra Dutch Schaefer pouco depois de sua luta na selva.'],
  'iib-drugwar': [
    'A short story from If It Bleeds. Retired from the LAPD, Mike Harrigan advises police forces around the world, and a conference in Rio puts him back on the trail of an old acquaintance.',
    'Une nouvelle d’If It Bleeds. Retraité de la police de Los Angeles, Mike Harrigan conseille les polices du monde entier, et une conférence à Rio le remet sur la piste d’une vieille connaissance.',
    'Un relato de If It Bleeds. Retirado de la policía de Los Ángeles, Mike Harrigan asesora a policías de todo el mundo, y una conferencia en Río lo pone de nuevo tras la pista de un viejo conocido.',
    'Um conto de If It Bleeds. Aposentado da polícia de Los Angeles, Mike Harrigan dá consultoria a polícias do mundo inteiro, e uma conferência no Rio o coloca de novo na pista de um velho conhecido.'],
  stalking: [
    'After the events of Predator 2, a young Marine is assigned to the clean-up in Los Angeles and starts piecing together what really happened, while Dutch Schaefer is still out there.',
    'Après les événements de Predator 2, un jeune Marine est affecté au nettoyage de Los Angeles et commence à reconstituer ce qui s’y est vraiment passé, pendant que Dutch Schaefer court toujours.',
    'Tras los sucesos de Predator 2, un joven marine es destinado a la limpieza de Los Ángeles y empieza a reconstruir lo que pasó de verdad, mientras Dutch Schaefer sigue ahí fuera.',
    'Depois dos eventos de Predator 2, um jovem fuzileiro é designado para a limpeza de Los Angeles e começa a reconstituir o que realmente aconteceu, enquanto Dutch Schaefer continua por aí.'],
  turnabout: [
    'In the Alaskan backwoods, a game warden hunting poachers finds a bear that no human killed. Something else is hunting in his forest.',
    'Dans les forêts reculées de l’Alaska, un garde-chasse sur la piste de braconniers trouve un ours qu’aucun humain n’a tué. Quelque chose d’autre chasse dans sa forêt.',
    'En los bosques remotos de Alaska, un guardabosques tras la pista de unos cazadores furtivos encuentra un oso que ningún humano mató. Otra cosa está cazando en su bosque.',
    'Nas florestas remotas do Alasca, um guarda-florestal atrás de caçadores ilegais encontra um urso que nenhum humano matou. Outra coisa está caçando na floresta dele.'],
  'preserve-game': [
    'A few weeks after Predators, the survivors stranded on the hunting planet still have a plan to get away.',
    'Quelques semaines après Predators, les survivants coincés sur la planète de chasse ont encore un plan pour s’en sortir.',
    'Unas semanas después de Predators, los supervivientes atrapados en el planeta de caza todavía tienen un plan para escapar.',
    'Algumas semanas depois de Predators, os sobreviventes presos no planeta de caça ainda têm um plano para escapar.'],
  'up-kyodai': [
    'A short story from Ultimate Prey and a sequel to Predators: weeks after his brother Hanzo vanished, Eiji Kawakami faces both the Yautja and the Xenomorphs.',
    'Une nouvelle d’Ultimate Prey, suite de Predators : quelques semaines après la disparition de son frère Hanzo, Eiji Kawakami fait face aux Yautja comme aux Xénomorphes.',
    'Un relato de Ultimate Prey y secuela de Predators: semanas después de la desaparición de su hermano Hanzo, Eiji Kawakami se enfrenta a los Yautja y a los xenomorfos.',
    'Um conto de Ultimate Prey e continuação de Predators: semanas depois do desaparecimento do irmão Hanzo, Eiji Kawakami enfrenta os Yautja e os Xenomorfos.'],
  'iib-tin': [
    'A short story from If It Bleeds. In a secret research base, a sergeant tests a combat exosuit built from captured Predator technology, against a Predator.',
    'Une nouvelle d’If It Bleeds. Dans une base de recherche secrète, un sergent teste un exosquelette de combat tiré de la technologie Predator, face à un Predator.',
    'Un relato de If It Bleeds. En una base de investigación secreta, un sargento prueba un exoesqueleto de combate creado con tecnología Predator, contra un Predator.',
    'Um conto de If It Bleeds. Numa base de pesquisa secreta, um sargento testa um exoesqueleto de combate feito com tecnologia Predator, contra um Predator.'],
  'iib-rematch': [
    'A short story from If It Bleeds and a sequel to Turnabout: nine years after Alaska, the survivors live hidden in the Oregon woods, but they have not been forgotten.',
    'Une nouvelle d’If It Bleeds, suite de Turnabout : neuf ans après l’Alaska, les survivants vivent cachés dans les bois de l’Oregon, mais on ne les a pas oubliés.',
    'Un relato de If It Bleeds y secuela de Turnabout: nueve años después de Alaska, los supervivientes viven escondidos en los bosques de Oregón, pero no los han olvidado.',
    'Um conto de If It Bleeds e continuação de Turnabout: nove anos depois do Alasca, os sobreviventes vivem escondidos nas florestas do Oregon, mas não foram esquecidos.'],
  hunters: [
    'A Vietnam veteran who once survived a Predator now trains the Reavers, a secret strike force with one goal: capture one alive.',
    'Un vétéran du Vietnam qui a survécu à un Predator entraîne aujourd’hui les Reavers, une unité secrète qui n’a qu’un but : en capturer un vivant.',
    'Un veterano de Vietnam que sobrevivió a un Predator entrena ahora a los Reavers, una unidad secreta con un único objetivo: capturar uno vivo.',
    'Um veterano do Vietnã que sobreviveu a um Predator agora treina os Reavers, uma força secreta com um só objetivo: capturar um vivo.'],
  bloodshed: [
    'In the near future, the best fighters on Earth gather for a secret underground tournament, until an unexpected contestant enters the ring.',
    'Dans un futur proche, les meilleurs combattants de la Terre se retrouvent pour un tournoi clandestin, jusqu’à ce qu’un concurrent inattendu entre dans l’arène.',
    'En un futuro cercano, los mejores luchadores de la Tierra se reúnen en un torneo clandestino, hasta que un participante inesperado sube al ring.',
    'Num futuro próximo, os melhores lutadores da Terra se reúnem num torneio clandestino, até que um competidor inesperado entra no ringue.'],
  dayhunter: [
    'As a child, Theta saw a Predator kill her family. Years later, on a ship that barely holds together, she roams space to track it down.',
    'Enfant, Theta a vu un Predator tuer sa famille. Des années plus tard, à bord d’un vaisseau qui tient à peine, elle sillonne l’espace pour le retrouver.',
    'De niña, Theta vio a un Predator matar a su familia. Años después, en una nave que apenas se sostiene, recorre el espacio para encontrarlo.',
    'Quando criança, Theta viu um Predator matar sua família. Anos depois, numa nave que mal se aguenta, ela percorre o espaço para encontrá-lo.'],
  thepreserve: [
    'Eight strangers wake up on a Predator game preserve far from Earth. But this time, someone else is hunting the hunters.',
    'Huit inconnus se réveillent dans une réserve de chasse Predator, loin de la Terre. Mais cette fois, quelqu’un d’autre chasse les chasseurs.',
    'Ocho desconocidos despiertan en una reserva de caza Predator lejos de la Tierra. Pero esta vez, alguien más está cazando a los cazadores.',
    'Oito desconhecidos acordam numa reserva de caça Predator longe da Terra. Mas desta vez, outra pessoa está caçando os caçadores.'],
  lasthunt: [
    'Theta goes back to the game preserve to free the humans held there, and finds an even deadlier hunter waiting for her.',
    'Theta retourne à la réserve de chasse pour libérer les humains qui y sont retenus, et y trouve un chasseur plus redoutable encore.',
    'Theta vuelve a la reserva de caza para liberar a los humanos retenidos allí, y encuentra a un cazador aún más letal esperándola.',
    'Theta volta à reserva de caça para libertar os humanos presos lá, e encontra um caçador ainda mais letal à sua espera.'],

  /* ── Les annees Weyland : les videos ─────────────────────────────── */
  ted: [
    'Peter Weyland takes the stage at the 2023 TED conference to talk about fire, gods and what humanity is about to become. Made for Prometheus.',
    'Peter Weyland monte sur la scène de la conférence TED 2023 pour parler du feu, des dieux et de ce que l’humanité s’apprête à devenir. Tourné pour Prometheus.',
    'Peter Weyland sube al escenario de la conferencia TED de 2023 para hablar del fuego, de los dioses y de lo que la humanidad está a punto de ser. Rodado para Prometheus.',
    'Peter Weyland sobe ao palco da conferência TED de 2023 para falar do fogo, dos deuses e do que a humanidade está prestes a se tornar. Gravado para Prometheus.'],
  happybday: [
    'An advertisement for the David 8 synthetic, from the production line to the interview where he answers what he can do and what he feels. Made for Prometheus.',
    'Une publicité pour le synthétique David 8, de la chaîne de fabrication à l’entretien où il dit ce qu’il sait faire et ce qu’il ressent. Tournée pour Prometheus.',
    'Un anuncio del sintético David 8, desde la cadena de montaje hasta la entrevista en la que cuenta lo que sabe hacer y lo que siente. Rodado para Prometheus.',
    'Um comercial do sintético David 8, da linha de produção à entrevista em que ele conta o que sabe fazer e o que sente. Gravado para Prometheus.'],
  crossing: [
    'Elizabeth Shaw and David leave LV-223 aboard an Engineer ship, in search of the Engineers’ homeworld. Made for Alien: Covenant.',
    'Elizabeth Shaw et David quittent LV-223 à bord d’un vaisseau Ingénieur, à la recherche du monde des Ingénieurs. Tourné pour Alien: Covenant.',
    'Elizabeth Shaw y David dejan LV-223 a bordo de una nave de los Ingenieros, en busca de su planeta natal. Rodado para Alien: Covenant.',
    'Elizabeth Shaw e David deixam LV-223 a bordo de uma nave dos Engenheiros, em busca do planeta natal deles. Gravado para Alien: Covenant.'],
  covorigins: [
    'While the Covenant colony ship is getting ready in Earth orbit, a series of violent incidents reveals that someone wants to stop it from leaving.',
    'Alors que le vaisseau colonial Covenant se prépare en orbite terrestre, une série d’incidents violents révèle que quelqu’un veut l’empêcher de partir.',
    'Mientras la nave colonial Covenant se prepara en órbita terrestre, una serie de incidentes violentos revela que alguien quiere impedir que despegue.',
    'Enquanto a nave colonial Covenant se prepara na órbita da Terra, uma série de incidentes violentos revela que alguém quer impedir sua partida.'],
  meetwalter: [
    'An advertisement for Walter, the new Weyland-Yutani synthetic, built piece by piece before he introduces himself. Made for Alien: Covenant.',
    'Une publicité pour Walter, le nouveau synthétique de Weyland-Yutani, assemblé pièce par pièce avant de se présenter. Tournée pour Alien: Covenant.',
    'Un anuncio de Walter, el nuevo sintético de Weyland-Yutani, montado pieza a pieza antes de presentarse. Rodado para Alien: Covenant.',
    'Um comercial de Walter, o novo sintético da Weyland-Yutani, montado peça por peça antes de se apresentar. Gravado para Alien: Covenant.'],
  lastsupper: [
    'The crew of the Covenant share a last meal and a party before going into hypersleep for the long journey. Made for Alien: Covenant.',
    'L’équipage du Covenant partage un dernier repas et une fête avant d’entrer en hypersommeil pour le long voyage. Tourné pour Alien: Covenant.',
    'La tripulación de la Covenant comparte una última cena y una fiesta antes de entrar en hipersueño para el largo viaje. Rodado para Alien: Covenant.',
    'A tripulação da Covenant compartilha um último jantar e uma festa antes de entrar em hipersono para a longa viagem. Gravado para Alien: Covenant.'],
  advent: [
    'David records a tour of his laboratory and tells what he did after the Prometheus expedition. Made for Alien: Covenant, best seen after the movie.',
    'David filme la visite de son laboratoire et raconte ce qu’il a fait après l’expédition du Prometheus. Tourné pour Alien: Covenant, à voir après le film.',
    'David graba un recorrido por su laboratorio y cuenta lo que hizo tras la expedición de la Prometheus. Rodado para Alien: Covenant, mejor verlo después de la película.',
    'David grava um tour pelo seu laboratório e conta o que fez depois da expedição da Prometheus. Gravado para Alien: Covenant, melhor ver depois do filme.'],
  davidslab: [
    'Years later, a Weyland-Yutani team reaches David’s abandoned laboratory, and one explorer starts documenting what he left behind.',
    'Des années plus tard, une équipe de Weyland-Yutani atteint le laboratoire abandonné de David, et l’un des explorateurs commence à recenser ce qu’il y a laissé.',
    'Años después, un equipo de Weyland-Yutani llega al laboratorio abandonado de David, y uno de los exploradores empieza a documentar lo que dejó allí.',
    'Anos depois, uma equipe da Weyland-Yutani chega ao laboratório abandonado de David, e um dos exploradores começa a documentar o que ele deixou para trás.'],

  /* ── Alien ────────────────────────────────────────────────────────── */
  isocomic: [
    'A one-shot given away with the game, set on Sevastopol station under lockdown, where the station’s synthetics report on a crumbling order.',
    'Un one-shot offert avec le jeu, sur la station Sevastopol en quarantaine, où les synthétiques de la station rendent compte d’un ordre qui s’effondre.',
    'Un número único regalado con el juego, en la estación Sevastopol en cuarentena, donde los sintéticos de la estación informan de un orden que se derrumba.',
    'Uma edição única distribuída com o jogo, na estação Sevastopol em quarentena, onde os sintéticos da estação relatam uma ordem que desmorona.'],
  defiance: [
    'Colonial Marine Zula Hendricks, still haunted by her past, is sent with Weyland-Yutani synthetics on a derelict ship, and the discovery aboard sets her on a long journey across the stars.',
    'Zula Hendricks, Marine coloniale encore hantée par son passé, est envoyée avec des synthétiques de Weyland-Yutani sur un vaisseau abandonné, et ce qu’elle y trouve la lance dans un long voyage à travers les étoiles.',
    'La marine colonial Zula Hendricks, todavía atormentada por su pasado, es enviada con sintéticos de Weyland-Yutani a una nave abandonada, y lo que encuentra a bordo la lanza a un largo viaje entre las estrellas.',
    'A fuzileira colonial Zula Hendricks, ainda assombrada pelo passado, é enviada com sintéticos da Weyland-Yutani a uma nave abandonada, e o que encontra a bordo a lança numa longa viagem pelas estrelas.'],
  extravehicular: [
    'A short story released for Free Comic Book Day 2016, linked to the Aliens: Defiance series.',
    'Une histoire courte parue pour le Free Comic Book Day 2016, liée à la série Aliens: Defiance.',
    'Una historia corta publicada para el Free Comic Book Day 2016, ligada a la serie Aliens: Defiance.',
    'Uma história curta lançada no Free Comic Book Day 2016, ligada à série Aliens: Defiance.'],
  prototype: [
    'Venture, a rival of Weyland-Yutani, gets its hands on a strange egg and brings it to its research facility. Zula Hendricks is on the security team.',
    'Venture, rival de Weyland-Yutani, met la main sur un œuf étrange et l’apporte dans son centre de recherche. Zula Hendricks fait partie de la sécurité.',
    'Venture, rival de Weyland-Yutani, se hace con un huevo extraño y lo lleva a su centro de investigación. Zula Hendricks forma parte del equipo de seguridad.',
    'A Venture, rival da Weyland-Yutani, põe as mãos num ovo estranho e o leva ao seu centro de pesquisa. Zula Hendricks faz parte da equipe de segurança.'],
  resistance: [
    'Silenced by Weyland-Yutani since Sevastopol, Amanda Ripley teams up with Zula Hendricks to expose a secret bioweapons program.',
    'Réduite au silence par Weyland-Yutani depuis Sevastopol, Amanda Ripley fait équipe avec Zula Hendricks pour révéler un programme secret d’armes biologiques.',
    'Silenciada por Weyland-Yutani desde Sevastopol, Amanda Ripley se une a Zula Hendricks para destapar un programa secreto de armas biológicas.',
    'Silenciada pela Weyland-Yutani desde Sevastopol, Amanda Ripley se une a Zula Hendricks para expor um programa secreto de armas biológicas.'],
  rescue: [
    'The boy Amanda Ripley and Zula Hendricks once saved has become a Colonial Marine, and a secret mission sends him back to the moon where it all happened.',
    'Le garçon qu’Amanda Ripley et Zula Hendricks ont sauvé est devenu Marine colonial, et une mission secrète le renvoie sur la lune où tout a commencé.',
    'El chico al que Amanda Ripley y Zula Hendricks salvaron se ha convertido en marine colonial, y una misión secreta lo devuelve a la luna donde todo ocurrió.',
    'O garoto que Amanda Ripley e Zula Hendricks salvaram virou fuzileiro colonial, e uma missão secreta o leva de volta à lua onde tudo aconteceu.'],
  romuluscomic: [
    'A one-shot written with the filmmakers, which shows how the Xenomorphs ended up on the path of Rain, Andy and their crew.',
    'Un one-shot écrit avec l’équipe du film, qui montre comment les Xénomorphes se sont retrouvés sur la route de Rain, Andy et leur équipage.',
    'Un número único escrito con el equipo de la película, que muestra cómo los xenomorfos acabaron en el camino de Rain, Andy y su tripulación.',
    'Uma edição única escrita com a equipe do filme, que mostra como os Xenomorfos foram parar no caminho de Rain, Andy e sua tripulação.'],
  paradiso: [
    'Two Colonial Marshals are sent to Paradiso, a tropical colony full of very rich criminals, to break up a smuggling ring. It sounds like a dream job.',
    'Deux Marshals coloniaux sont envoyés à Paradiso, une colonie tropicale peuplée de criminels très riches, pour démanteler un réseau de contrebande. Ça ressemble à une mission de rêve.',
    'Dos marshals coloniales son enviados a Paradiso, una colonia tropical llena de criminales muy ricos, para desarticular una red de contrabando. Parece un trabajo de ensueño.',
    'Dois marshals coloniais são enviados a Paradiso, uma colônia tropical cheia de criminosos muito ricos, para desmontar uma rede de contrabando. Parece um trabalho dos sonhos.'],
  annual2023: [
    'A double-sized one-shot told from the other side: a Xenomorph queen and her hive arrive on a dark world.',
    'Un one-shot double raconté de l’autre côté : une reine Xénomorphe et sa ruche arrivent sur un monde obscur.',
    'Un número único doble contado desde el otro lado: una reina xenomorfa y su colmena llegan a un mundo oscuro.',
    'Uma edição única dupla contada do outro lado: uma rainha Xenomorfa e sua colmeia chegam a um mundo sombrio.'],
  outofshadows: [
    'On a remote mining planet, a crew digging for the hardest ore known to man finds something else in the caverns. And a shuttle from the past is about to arrive.',
    'Sur une lointaine planète minière, une équipe qui extrait le minerai le plus dur connu trouve autre chose dans les cavernes. Et une navette venue du passé est sur le point d’arriver.',
    'En un planeta minero remoto, un equipo que extrae el mineral más duro conocido encuentra otra cosa en las cavernas. Y una lanzadera del pasado está a punto de llegar.',
    'Num planeta minerador distante, uma equipe que extrai o minério mais duro conhecido encontra outra coisa nas cavernas. E uma nave do passado está prestes a chegar.'],
  echo: [
    'Olivia and her twin sister follow their xenobiologist parents from colony to colony, until their newest home is torn apart by a creature unlike any other.',
    'Olivia et sa sœur jumelle suivent leurs parents xénobiologistes de colonie en colonie, jusqu’à ce que leur nouveau foyer soit ravagé par une créature pas comme les autres.',
    'Olivia y su hermana gemela siguen a sus padres xenobiólogos de colonia en colonia, hasta que su nuevo hogar es arrasado por una criatura distinta a cualquier otra.',
    'Olivia e sua irmã gêmea seguem os pais xenobiólogos de colônia em colônia, até que o novo lar delas é devastado por uma criatura diferente de todas.'],
  riverofpain: [
    'The story of Hadley’s Hope, the colony on LV-426, and of the Jorden family, whose daughter Newt is the first child born there.',
    'L’histoire de Hadley’s Hope, la colonie de LV-426, et de la famille Jorden, dont la fille Newt est la première enfant née sur place.',
    'La historia de Hadley’s Hope, la colonia de LV-426, y de la familia Jorden, cuya hija Newt es la primera niña nacida allí.',
    'A história de Hadley’s Hope, a colônia de LV-426, e da família Jorden, cuja filha Newt é a primeira criança nascida lá.'],
  coldforge: [
    'After the loss of Hadley’s Hope, Weyland-Yutani still has a remote station working on the Xenomorphs. An executive is sent to check on it, and finds a spy aboard.',
    'Après la perte de Hadley’s Hope, Weyland-Yutani a encore une station isolée qui travaille sur les Xénomorphes. Un cadre envoyé l’inspecter découvre qu’un espion est à bord.',
    'Tras la pérdida de Hadley’s Hope, Weyland-Yutani aún tiene una estación remota que trabaja con los xenomorfos. Un ejecutivo enviado a inspeccionarla descubre que hay un espía a bordo.',
    'Depois da perda de Hadley’s Hope, a Weyland-Yutani ainda tem uma estação remota trabalhando com os Xenomorfos. Um executivo enviado para inspecioná-la descobre que há um espião a bordo.'],
  bishop: [
    'A sequel to Aliens and Alien³: Weyland-Yutani, the Colonial Marines and Bishop’s own creator all want the android for what is stored in his memory.',
    'Une suite d’Aliens, le retour et d’Alien³ : Weyland-Yutani, les Marines coloniaux et le créateur de Bishop veulent tous l’androïde pour ce que contient sa mémoire.',
    'Una secuela de Aliens y Alien³: Weyland-Yutani, los marines coloniales y el propio creador de Bishop quieren al androide por lo que guarda su memoria.',
    'Uma continuação de Aliens e Alien³: a Weyland-Yutani, os fuzileiros coloniais e o próprio criador de Bishop querem o androide pelo que está guardado em sua memória.'],
  charybdis: [
    'A tech team is hired to set up a new colony built on old ruins. The colony is Iranian, diplomacy is tense, and the caves beneath it hide a dark history.',
    'Une équipe technique est engagée pour installer une colonie bâtie sur d’anciennes ruines. La colonie est iranienne, la diplomatie tendue, et les grottes en dessous cachent un sombre passé.',
    'Un equipo técnico es contratado para instalar una colonia construida sobre antiguas ruinas. La colonia es iraní, la diplomacia está tensa y las cuevas de abajo esconden una historia oscura.',
    'Uma equipe técnica é contratada para instalar uma colônia construída sobre ruínas antigas. A colônia é iraniana, a diplomacia está tensa e as cavernas embaixo escondem uma história sombria.'],
  dusttodust: [
    'A colony is being evacuated, and all twelve-year-old Maxon and his mother have to do is reach the spaceport. Something stands in their way.',
    'Une colonie est évacuée, et Maxon, douze ans, et sa mère n’ont qu’à rejoindre le spatioport. Quelque chose se dresse entre eux et lui.',
    'Una colonia está siendo evacuada, y lo único que tienen que hacer Maxon, de doce años, y su madre es llegar al puerto espacial. Algo se interpone en su camino.',
    'Uma colônia está sendo evacuada, e tudo o que Maxon, de doze anos, e sua mãe precisam fazer é chegar ao espaçoporto. Algo está no caminho deles.'],
  cult: [
    'In a wealthy colony, people are disappearing and witnesses die in gruesome ways. An FBI agent on the trail of a serial killer runs into a cult.',
    'Dans une colonie aisée, des gens disparaissent et les témoins meurent de façon atroce. Un agent du FBI sur la piste d’un tueur en série tombe sur une secte.',
    'En una colonia rica desaparece gente y los testigos mueren de forma espantosa. Un agente del FBI tras la pista de un asesino en serie se topa con una secta.',
    'Numa colônia rica, pessoas desaparecem e as testemunhas morrem de forma horrível. Um agente do FBI atrás de um assassino em série esbarra numa seita.'],
  colonywar: [
    'Tensions between the great powers spread to the colonies, and a British colony breaks away. A journalist looking into her sister’s death is caught in the middle.',
    'Les tensions entre les grandes puissances gagnent les colonies, et une colonie britannique fait sécession. Une journaliste qui enquête sur la mort de sa sœur se retrouve prise au milieu.',
    'Las tensiones entre las grandes potencias llegan a las colonias, y una colonia británica se separa. Una periodista que investiga la muerte de su hermana queda atrapada en medio.',
    'As tensões entre as grandes potências chegam às colônias, e uma colônia britânica se separa. Uma jornalista que investiga a morte da irmã fica presa no meio.'],
  infernosfall: [
    'A huge horseshoe-shaped ship appears above a mining planet and unleashes a black rain. The colonists’ only hope is an elite squad called the Jackals.',
    'Un immense vaisseau en fer à cheval apparaît au-dessus d’une planète minière et déverse une pluie noire. Le seul espoir des colons est une unité d’élite, les Chacals.',
    'Una enorme nave con forma de herradura aparece sobre un planeta minero y desata una lluvia negra. La única esperanza de los colonos es un escuadrón de élite, los Chacales.',
    'Uma enorme nave em forma de ferradura aparece sobre um planeta minerador e solta uma chuva negra. A única esperança dos colonos é um esquadrão de elite, os Chacais.'],
  enemy: [
    'A colony is doomed by a moon on a collision course, and a bioweapons lab is about to go down with it. The evacuation leads straight into a diplomatic powder keg.',
    'Une colonie est condamnée par une lune qui va s’écraser, et un laboratoire d’armes biologiques va y passer avec elle. L’évacuation mène droit à une poudrière diplomatique.',
    'Una colonia está condenada por una luna en rumbo de colisión, y un laboratorio de armas biológicas va a caer con ella. La evacuación lleva directo a un polvorín diplomático.',
    'Uma colônia está condenada por uma lua em rota de colisão, e um laboratório de armas biológicas vai junto com ela. A evacuação leva direto a um barril de pólvora diplomático.'],
  seventhcircle: [
    'While a dark pathogen wipes out colony after colony, a family of scavengers finds a man with no memory who may know what is tearing the galaxy apart.',
    'Pendant qu’un pathogène noir anéantit les colonies l’une après l’autre, une famille de récupérateurs trouve un amnésique qui sait peut-être ce qui déchire la galaxie.',
    'Mientras un patógeno oscuro arrasa una colonia tras otra, una familia de chatarreros encuentra a un amnésico que quizá sepa qué está destrozando la galaxia.',
    'Enquanto um patógeno sombrio destrói colônia após colônia, uma família de sucateiros encontra um homem sem memória que talvez saiba o que está despedaçando a galáxia.'],
  riftwar: [
    'On a jungle planet where cartels force people to harvest a rare flower, the Predators come to hunt, and they bring Xenomorph eggs with them.',
    'Sur une planète de jungle où les cartels forcent des gens à récolter une fleur rare, les Predators viennent chasser, et ils apportent des œufs de Xénomorphes.',
    'En un planeta selvático donde los cárteles obligan a la gente a cosechar una flor rara, llegan los Predators a cazar, y traen huevos de xenomorfo.',
    'Num planeta de selva onde cartéis obrigam pessoas a colher uma flor rara, os Predators chegam para caçar, e trazem ovos de Xenomorfo.'],
  annual2022: [
    'Years before Bloodlines, Gabriel Cruz is a loyal Weyland-Yutani security chief, until the company runs a test with a Xenomorph and soldiers’ lives are at stake.',
    'Des années avant Les Liens du sang, Gabriel Cruz est un chef de la sécurité dévoué à Weyland-Yutani, jusqu’à ce que la compagnie fasse un essai avec un Xénomorphe et que des soldats soient en jeu.',
    'Años antes de Bloodlines, Gabriel Cruz es un jefe de seguridad leal a Weyland-Yutani, hasta que la compañía hace una prueba con un xenomorfo y hay vidas de soldados en juego.',
    'Anos antes de Bloodlines, Gabriel Cruz é um chefe de segurança leal à Weyland-Yutani, até que a empresa faz um teste com um Xenomorfo e vidas de soldados estão em jogo.'],
  thaw: [
    'A scientist wants nothing more than to get her family off the frozen moon where they research water. Then they find something buried in the ice.',
    'Une scientifique ne rêve que de faire quitter à sa famille la lune glacée où ils étudient l’eau. Puis ils trouvent quelque chose enfoui dans la glace.',
    'Una científica solo quiere sacar a su familia de la luna helada donde investigan el agua. Entonces encuentran algo enterrado en el hielo.',
    'Uma cientista só quer tirar a família da lua gelada onde pesquisam a água. Então eles encontram algo enterrado no gelo.'],
  perfectorg: [
    'Some years after Aliens and Alien³, a ship’s captain short on money accepts a strange job from a reclusive billionaire: go to an abandoned colony.',
    'Quelques années après Aliens, le retour et Alien³, une capitaine à court d’argent accepte un travail étrange d’un milliardaire reclus : aller dans une colonie abandonnée.',
    'Unos años después de Aliens y Alien³, una capitana sin dinero acepta un encargo extraño de un multimillonario recluido: ir a una colonia abandonada.',
    'Alguns anos depois de Aliens e Alien³, uma capitã sem dinheiro aceita um trabalho estranho de um bilionário recluso: ir a uma colônia abandonada.'],
  thicker: [
    'Predators board a luxury space charter. A teenage girl and her little brother are left alone to escape them, and the Predators are not the only danger aboard.',
    'Des Predators abordent un vaisseau de croisière de luxe. Une adolescente et son petit frère doivent leur échapper seuls, et les Predators ne sont pas le seul danger à bord.',
    'Unos Predators abordan una nave de lujo. Una adolescente y su hermano pequeño tienen que escapar solos, y los Predators no son el único peligro a bordo.',
    'Predators invadem uma nave de luxo. Uma adolescente e o irmão mais novo precisam fugir sozinhos, e os Predators não são o único perigo a bordo.'],
  bloodlines: [
    'Gabriel Cruz has just retired from Weyland-Yutani and tries to make peace with his son, with the help of a Bishop android. But he is not done with the Xenomorphs.',
    'Gabriel Cruz vient de quitter Weyland-Yutani et tente de renouer avec son fils, avec l’aide d’un androïde Bishop. Mais il n’en a pas fini avec les Xénomorphes.',
    'Gabriel Cruz acaba de retirarse de Weyland-Yutani e intenta reconciliarse con su hijo, con la ayuda de un androide Bishop. Pero no ha terminado con los xenomorfos.',
    'Gabriel Cruz acabou de se aposentar da Weyland-Yutani e tenta fazer as pazes com o filho, com a ajuda de um androide Bishop. Mas ele não terminou com os Xenomorfos.'],
  vasquez: [
    'The life of Private Jenette Vasquez before the mission to LV-426, and the story of the children she had to leave behind.',
    'La vie du soldat Jenette Vasquez avant la mission sur LV-426, et l’histoire des enfants qu’elle a dû laisser derrière elle.',
    'La vida de la soldado Jenette Vasquez antes de la misión a LV-426, y la historia de los hijos que tuvo que dejar atrás.',
    'A vida da soldado Jenette Vasquez antes da missão em LV-426, e a história dos filhos que ela teve de deixar para trás.'],
  revival: [
    'A small community of settlers has almost finished terraforming a moon, until a ship falls from the sky onto their new Eden.',
    'Une petite communauté de colons a presque fini de terraformer une lune, jusqu’à ce qu’un vaisseau tombe du ciel sur leur nouvel Éden.',
    'Una pequeña comunidad de colonos casi ha terminado de terraformar una luna, hasta que una nave cae del cielo sobre su nuevo Edén.',
    'Uma pequena comunidade de colonos quase terminou de terraformar uma lua, até que uma nave cai do céu sobre o novo Éden deles.'],
  infiltrator: [
    'The prequel to Fireteam Elite. A scientist arrives at a Weyland-Yutani station that experiments with Xenomorph biomaterials, and someone among the staff is not who they seem.',
    'Le préquel de Fireteam Elite. Un scientifique arrive sur une station de Weyland-Yutani qui expérimente les biomatériaux Xénomorphes, et quelqu’un dans l’équipe n’est pas ce qu’il prétend être.',
    'La precuela de Fireteam Elite. Un científico llega a una estación de Weyland-Yutani que experimenta con biomateriales xenomorfos, y alguien del personal no es quien parece.',
    'A prequela de Fireteam Elite. Um cientista chega a uma estação da Weyland-Yutani que faz experimentos com biomateriais Xenomorfos, e alguém da equipe não é quem parece.'],
  descendant: [
    'Somewhere in deep space lies a world infested with Xenomorphs. Anyone sane would seal it off. Weyland-Yutani sees the biggest payday in history.',
    'Quelque part dans l’espace profond se trouve un monde infesté de Xénomorphes. N’importe qui de sensé le mettrait en quarantaine. Weyland-Yutani y voit le plus gros profit de l’histoire.',
    'En algún lugar del espacio profundo hay un mundo infestado de xenomorfos. Cualquiera en su sano juicio lo aislaría. Weyland-Yutani ve el mayor negocio de la historia.',
    'Em algum lugar do espaço profundo existe um mundo infestado de Xenomorfos. Qualquer pessoa sensata o isolaria. A Weyland-Yutani vê o maior lucro da história.'],
  aftermath: [
    'Thirty-five years after Hadley’s Hope, a crew of investigative journalists heads for the moon Weyland-Yutani erased from every record.',
    'Trente-cinq ans après Hadley’s Hope, une équipe de journalistes d’investigation met le cap sur la lune que Weyland-Yutani a effacée de tous les registres.',
    'Treinta y cinco años después de Hadley’s Hope, un equipo de periodistas de investigación pone rumbo a la luna que Weyland-Yutani borró de todos los registros.',
    'Trinta e cinco anos depois de Hadley’s Hope, uma equipe de jornalistas investigativos segue para a lua que a Weyland-Yutani apagou de todos os registros.'],
  icarus: [
    'A small colony of synthetics lives in secret on a remote moon. When human soldiers come asking for their help on a hostile planet, they must decide whether to trust them.',
    'Une petite colonie de synthétiques vit en secret sur une lune perdue. Quand des soldats humains viennent leur demander de l’aide sur une planète hostile, ils doivent décider s’ils leur font confiance.',
    'Una pequeña colonia de sintéticos vive en secreto en una luna perdida. Cuando unos soldados humanos llegan a pedirles ayuda en un planeta hostil, deben decidir si confiar en ellos.',
    'Uma pequena colônia de sintéticos vive em segredo numa lua distante. Quando soldados humanos chegam pedindo ajuda num planeta hostil, eles precisam decidir se confiam neles.'],
  kingmaker: [
    'A free one-shot from Comics Giveaway Day 2026, set in the same dark era as King Killer, on a world where humanity has already lost to the Xenomorphs.',
    'Un one-shot gratuit du Comics Giveaway Day 2026, dans la même ère sombre que King Killer, sur un monde où l’humanité a déjà perdu face aux Xénomorphes.',
    'Un número único gratuito del Comics Giveaway Day 2026, en la misma era oscura que King Killer, en un mundo donde la humanidad ya ha perdido contra los xenomorfos.',
    'Uma edição única gratuita do Comics Giveaway Day 2026, na mesma era sombria de King Killer, num mundo onde a humanidade já perdeu para os Xenomorfos.'],
  kingkiller: [
    'Humanity has lost the war against the Xenomorphs. On an overrun planet, the last humans live under the protection of three warlord siblings, and a fourth one wants revenge.',
    'L’humanité a perdu la guerre contre les Xénomorphes. Sur une planète envahie, les derniers humains vivent sous la protection de trois seigneurs de guerre, frères et sœurs, et un quatrième veut se venger.',
    'La humanidad ha perdido la guerra contra los xenomorfos. En un planeta invadido, los últimos humanos viven bajo la protección de tres hermanos señores de la guerra, y un cuarto quiere venganza.',
    'A humanidade perdeu a guerra contra os Xenomorfos. Num planeta tomado, os últimos humanos vivem sob a proteção de três irmãos senhores da guerra, e um quarto quer vingança.'],
  fieldreport: [
    'A short comic that follows the Colonial Marines as they go down into the processing station of Hadley’s Hope, seen through Hicks.',
    'Un comic court qui suit les Marines coloniaux dans leur descente vers la station de traitement de Hadley’s Hope, à travers les yeux de Hicks.',
    'Un cómic corto que sigue a los marines coloniales mientras bajan a la estación de procesamiento de Hadley’s Hope, a través de Hicks.',
    'Um quadrinho curto que acompanha os fuzileiros coloniais descendo à estação de processamento de Hadley’s Hope, pelo olhar de Hicks.'],

  /* Les courts du 40e anniversaire qui ont une fiche TMDB : leur resume
     TMDB passe d'abord, celui-ci sert quand TMDB n'en a pas dans la langue
     de la page (Harvest et Alone n'en ont pas en francais). */
  harvest: [
    'The survivors of a damaged harvester ship have only a motion tracker to find their way out, while something hunts them in the dark. One of the 40th anniversary shorts.',
    'Les survivants d’un vaisseau-moissonneuse endommagé n’ont qu’un détecteur de mouvement pour trouver la sortie, pendant que quelque chose les traque dans le noir. L’un des courts métrages du 40e anniversaire.',
    'Los supervivientes de una nave cosechadora dañada solo tienen un detector de movimiento para encontrar la salida, mientras algo los acecha en la oscuridad. Uno de los cortos del 40.º aniversario.',
    'Os sobreviventes de uma nave colheitadeira danificada só têm um detector de movimento para encontrar a saída, enquanto algo os caça no escuro. Um dos curtas do 40º aniversário.'],
  containment: [
    'Four survivors in a small escape pod try to understand what destroyed their ship. One of the 40th anniversary shorts.',
    'Quatre survivants à bord d’une petite capsule de sauvetage tentent de comprendre ce qui a détruit leur vaisseau. L’un des courts métrages du 40e anniversaire.',
    'Cuatro supervivientes en una pequeña cápsula de escape intentan entender qué destruyó su nave. Uno de los cortos del 40.º aniversario.',
    'Quatro sobreviventes numa pequena cápsula de fuga tentam entender o que destruiu a nave deles. Um dos curtas do 40º aniversário.'],
  specimen: [
    'On the night shift in a colony greenhouse, a botanist tries to contain soil samples that her lab dog does not like at all. One of the 40th anniversary shorts.',
    'Pendant le service de nuit dans la serre d’une colonie, une botaniste tente de confiner des échantillons de sol qui ne plaisent pas du tout à son chien de laboratoire. L’un des courts métrages du 40e anniversaire.',
    'En el turno de noche del invernadero de una colonia, una botánica intenta contener unas muestras de tierra que no le gustan nada a su perro de laboratorio. Uno de los cortos del 40.º aniversario.',
    'No turno da noite da estufa de uma colônia, uma botânica tenta conter amostras de solo de que seu cachorro de laboratório não gosta nada. Um dos curtas do 40º aniversário.'],
  alone: [
    'Left behind on a derelict chemical hauler, a crew member keeps herself and her ship alive, until she finds a hidden cargo. One of the 40th anniversary shorts.',
    'Abandonnée à bord d’un cargo chimique à la dérive, une membre d’équipage maintient son vaisseau et elle-même en vie, jusqu’à ce qu’elle trouve une cargaison cachée. L’un des courts métrages du 40e anniversaire.',
    'Abandonada a bordo de un carguero químico a la deriva, una tripulante mantiene con vida su nave y a sí misma, hasta que encuentra un cargamento oculto. Uno de los cortos del 40.º aniversario.',
    'Abandonada a bordo de um cargueiro químico à deriva, uma tripulante mantém a si mesma e a nave vivas, até encontrar uma carga escondida. Um dos curtas do 40º aniversário.'],
  nightshift: [
    'A missing space trucker turns up confused and sick, and the young worker of a colony supply depot ends up alone to deal with it. One of the 40th anniversary shorts.',
    'Un routier de l’espace disparu réapparaît confus et malade, et la jeune employée d’un dépôt de ravitaillement de la colonie se retrouve seule à devoir s’en occuper. L’un des courts métrages du 40e anniversaire.',
    'Un camionero espacial desaparecido reaparece confuso y enfermo, y la joven empleada de un depósito de suministros de la colonia acaba sola para encargarse de ello. Uno de los cortos del 40.º aniversario.',
    'Um caminhoneiro espacial desaparecido reaparece confuso e doente, e a jovem funcionária de um depósito de suprimentos da colônia acaba sozinha para lidar com isso. Um dos curtas do 40º aniversário.'],
  ore: [
    'On a mining colony, Lorraine Hawkes is days away from retirement when the miners break into something that was waiting in the rock. One of the 40th anniversary shorts.',
    'Dans une colonie minière, Lorraine Hawkes est à quelques jours de la retraite quand les mineurs percent quelque chose qui attendait dans la roche. L’un des courts métrages du 40e anniversaire.',
    'En una colonia minera, a Lorraine Hawkes le quedan días para jubilarse cuando los mineros abren algo que esperaba en la roca. Uno de los cortos del 40.º aniversario.',
    'Numa colônia mineradora, Lorraine Hawkes está a poucos dias da aposentadoria quando os mineiros abrem algo que esperava na rocha. Um dos curtas do 40º aniversário.'],

  /* ── Fire and Stone, Life and Death ──────────────────────────────── */
  'fs-aliens': [
    'During an outbreak on their colony, an engineer leads a group of survivors onto an old mining ship. They escape, and crash on a strange planet.',
    'Pendant une épidémie sur leur colonie, un ingénieur entraîne un groupe de survivants sur un vieux vaisseau minier. Ils s’échappent, et s’écrasent sur une planète étrange.',
    'Durante un brote en su colonia, un ingeniero lleva a un grupo de supervivientes a una vieja nave minera. Escapan y se estrellan en un planeta extraño.',
    'Durante um surto na colônia, um engenheiro leva um grupo de sobreviventes para uma velha nave mineradora. Eles escapam e caem num planeta estranho.'],
  'fs-prometheus': [
    'The Prometheus never came back from LV-223. A new team of explorers goes there to find out what happened, and why.',
    'Le Prometheus n’est jamais revenu de LV-223. Une nouvelle équipe d’explorateurs s’y rend pour découvrir ce qui s’est passé, et pourquoi.',
    'La Prometheus nunca volvió de LV-223. Un nuevo equipo de exploradores va allí para descubrir qué pasó y por qué.',
    'A Prometheus nunca voltou de LV-223. Uma nova equipe de exploradores vai até lá para descobrir o que aconteceu, e por quê.'],
  'fs-avp': [
    'As the crew of the Perses leaves LV-223 behind, one of the passengers turns out to be a new danger, and a Predator hunt begins.',
    'Alors que l’équipage du Perses laisse LV-223 derrière lui, l’un des passagers se révèle être un nouveau danger, et une chasse Predator commence.',
    'Mientras la tripulación de la Perses deja atrás LV-223, uno de los pasajeros resulta ser un nuevo peligro, y empieza una cacería Predator.',
    'Enquanto a tripulação da Perses deixa LV-223 para trás, um dos passageiros se revela um novo perigo, e começa uma caçada Predator.'],
  'fs-predator': [
    'On the long trip home, the crew of the Perses discovers an unseen stowaway, and the hunter aboard is after much bigger game.',
    'Pendant le long retour, l’équipage du Perses découvre un passager clandestin invisible, et le chasseur à bord vise un gibier bien plus gros.',
    'En el largo viaje de vuelta, la tripulación de la Perses descubre un polizón invisible, y el cazador a bordo busca una presa mucho mayor.',
    'Na longa viagem de volta, a tripulação da Perses descobre um clandestino invisível, e o caçador a bordo quer uma presa muito maior.'],
  'fs-omega': [
    'The last chapter of Fire and Stone: the survivors stranded on LV-223 look for the answer deep underground.',
    'Le dernier chapitre de Fire and Stone : les survivants coincés sur LV-223 cherchent la réponse au plus profond du sol.',
    'El último capítulo de Fire and Stone: los supervivientes atrapados en LV-223 buscan la respuesta bajo tierra.',
    'O último capítulo de Fire and Stone: os sobreviventes presos em LV-223 procuram a resposta no fundo da terra.'],
  'ld-predator': [
    'On the jungle planet Tartarus, Colonial Marines and Predators fight over a strange horseshoe-shaped ship of unknown origin.',
    'Sur la planète-jungle Tartarus, Marines coloniaux et Predators se disputent un étrange vaisseau en fer à cheval d’origine inconnue.',
    'En el planeta selvático Tartarus, marines coloniales y Predators se disputan una extraña nave con forma de herradura de origen desconocido.',
    'No planeta de selva Tartarus, fuzileiros coloniais e Predators disputam uma estranha nave em forma de ferradura de origem desconhecida.'],
  'ld-prometheus': [
    'The Marines have taken the alien ship from the Predators. But its owner wakes up, and they are trapped in space with it.',
    'Les Marines ont pris le vaisseau aux Predators. Mais son propriétaire se réveille, et les voilà coincés dans l’espace avec lui.',
    'Los marines le han quitado la nave a los Predators. Pero su dueño despierta, y quedan atrapados en el espacio con él.',
    'Os fuzileiros tomaram a nave dos Predators. Mas o dono dela acorda, e eles ficam presos no espaço com ele.'],
  'ld-aliens': [
    'The survivors on LV-223 are wounded and scattered, and a horde of Xenomorphs is gathering.',
    'Les survivants de LV-223 sont blessés et dispersés, et une horde de Xénomorphes se rassemble.',
    'Los supervivientes de LV-223 están heridos y dispersos, y una horda de xenomorfos se está reuniendo.',
    'Os sobreviventes de LV-223 estão feridos e espalhados, e uma horda de Xenomorfos está se reunindo.'],
  'ld-avp': [
    'A Predator clan arrives on LV-223, and the Marines need to know which side it will take when the Xenomorphs come.',
    'Un clan de Predators arrive sur LV-223, et les Marines doivent savoir de quel côté il se rangera quand les Xénomorphes arriveront.',
    'Un clan de Predators llega a LV-223, y los marines necesitan saber de qué lado se pondrá cuando lleguen los xenomorfos.',
    'Um clã de Predators chega a LV-223, e os fuzileiros precisam saber de que lado ele vai ficar quando os Xenomorfos chegarem.'],
  'ld-final': [
    'The end of the Fire and Stone and Life and Death cycle: a last battle on LV-223, while three humans in space try to change the course of a ship.',
    'La fin du cycle Fire and Stone et Life and Death : une dernière bataille sur LV-223, pendant que trois humains dans l’espace tentent de changer la course d’un vaisseau.',
    'El final del ciclo Fire and Stone y Life and Death: una última batalla en LV-223, mientras tres humanos en el espacio intentan cambiar el rumbo de una nave.',
    'O fim do ciclo Fire and Stone e Life and Death: uma última batalha em LV-223, enquanto três humanos no espaço tentam mudar o rumo de uma nave.'],
  deadorbit: [
    'After an accident on a space station, an engineering officer is alone with a timer, a tool kit and his wits to survive what is hunting him.',
    'Après un accident sur une station spatiale, un officier mécanicien n’a qu’un minuteur, une trousse à outils et sa tête pour survivre à ce qui le traque.',
    'Tras un accidente en una estación espacial, un oficial de ingeniería solo tiene un temporizador, un kit de herramientas y su ingenio para sobrevivir a lo que lo acecha.',
    'Depois de um acidente numa estação espacial, um oficial de engenharia só tem um cronômetro, um kit de ferramentas e a própria cabeça para sobreviver ao que o caça.'],

  /* ── Le futur lointain ───────────────────────────────────────────── */
  uncivilwar: [
    'After crash-landing on the wrong planet, a former Marine and widowed father just wants a quiet life with his two daughters. A civil war is brewing, and a Xenomorph is loose.',
    'Après s’être écrasé sur la mauvaise planète, un ancien Marine, père veuf, ne veut qu’une vie tranquille avec ses deux filles. Une guerre civile couve, et un Xénomorphe rôde.',
    'Tras estrellarse en el planeta equivocado, un exmarine y padre viudo solo quiere una vida tranquila con sus dos hijas. Se avecina una guerra civil y hay un xenomorfo suelto.',
    'Depois de cair no planeta errado, um ex-fuzileiro e pai viúvo só quer uma vida tranquila com as duas filhas. Uma guerra civil se aproxima, e um Xenomorfo está à solta.'],
  badlandscomic: [
    'Dek, a young Predator considered too weak by his clan, vows to hunt a creature that even the Yautja fear, to earn his father’s respect. A prelude to the movie.',
    'Dek, un jeune Predator jugé trop faible par son clan, jure de chasser une créature que même les Yautja redoutent, pour gagner le respect de son père. Un prélude au film.',
    'Dek, un joven Predator al que su clan considera demasiado débil, jura cazar a una criatura que hasta los Yautja temen, para ganarse el respeto de su padre. Un preludio de la película.',
    'Dek, um jovem Predator considerado fraco demais pelo clã, jura caçar uma criatura que até os Yautja temem, para ganhar o respeito do pai. Um prelúdio do filme.'],
  pbwb: [
    'An anthology in black, white and red, across many eras: young Predators proving themselves, from the Australian frontier to the stars.',
    'Une anthologie en noir, blanc et rouge, à travers les époques : de jeunes Predators qui font leurs preuves, de la frontière australienne jusqu’aux étoiles.',
    'Una antología en negro, blanco y rojo, a través de muchas épocas: jóvenes Predators que demuestran su valía, de la frontera australiana a las estrellas.',
    'Uma antologia em preto, branco e vermelho, por várias épocas: jovens Predators provando seu valor, da fronteira australiana às estrelas.'],
  abwb: [
    'An anthology in black, white, red and acid green: short stories from across the saga, and one story that runs through all four issues.',
    'Une anthologie en noir, blanc, rouge et vert acide : des histoires courtes de toute la saga, et un récit qui court sur les quatre numéros.',
    'Una antología en negro, blanco, rojo y verde ácido: historias cortas de toda la saga, y un relato que recorre los cuatro números.',
    'Uma antologia em preto, branco, vermelho e verde ácido: histórias curtas de toda a saga, e uma história que atravessa as quatro edições.'],
  seaofsorrows: [
    'On LV-178, an inspector who keeps the colonists safe is forced to join mercenaries sent by Weyland-Yutani to an ancient dig beneath the toxic sands.',
    'Sur LV-178, un inspecteur chargé de la sécurité des colons est forcé de suivre des mercenaires envoyés par Weyland-Yutani vers une fouille ancienne, sous les sables toxiques.',
    'En LV-178, un inspector encargado de la seguridad de los colonos es obligado a unirse a unos mercenarios enviados por Weyland-Yutani a una antigua excavación bajo las arenas tóxicas.',
    'Em LV-178, um inspetor responsável pela segurança dos colonos é forçado a se juntar a mercenários enviados pela Weyland-Yutani a uma escavação antiga sob as areias tóxicas.'],
  phalanx: [
    'On Ataegina, a world of medieval castles, demons have killed nine people out of ten. A young runner carries messages between the last mountain keeps.',
    'Sur Ataegina, un monde de châteaux médiévaux, des démons ont tué neuf habitants sur dix. Une jeune coureuse porte les messages entre les derniers bastions des montagnes.',
    'En Ataegina, un mundo de castillos medievales, unos demonios han matado a nueve de cada diez habitantes. Una joven corredora lleva mensajes entre las últimas fortalezas de las montañas.',
    'Em Ataegina, um mundo de castelos medievais, demônios mataram nove em cada dez habitantes. Uma jovem corredora leva mensagens entre as últimas fortalezas das montanhas.'],
  'up-anothermother': [
    'A short story from Ultimate Prey, twenty years after Phalanx: the demons are back on Ataegina, and a team of runners has gone missing.',
    'Une nouvelle d’Ultimate Prey, vingt ans après Phalanx : les démons sont de retour sur Ataegina, et une équipe de coureurs a disparu.',
    'Un relato de Ultimate Prey, veinte años después de Phalanx: los demonios han vuelto a Ataegina, y un equipo de corredores ha desaparecido.',
    'Um conto de Ultimate Prey, vinte anos depois de Phalanx: os demônios voltaram a Ataegina, e uma equipe de corredores desapareceu.'],
  'iib-devildogs': [
    'A short story from If It Bleeds and a prequel to The Rage War: a squad of Colonial Marines is sent to a research station that has gone silent.',
    'Une nouvelle d’If It Bleeds, préquel de The Rage War : une escouade de Marines coloniaux est envoyée sur une station de recherche qui ne répond plus.',
    'Un relato de If It Bleeds y precuela de The Rage War: un pelotón de marines coloniales es enviado a una estación de investigación que ha dejado de responder.',
    'Um conto de If It Bleeds e prequela de The Rage War: um esquadrão de fuzileiros coloniais é enviado a uma estação de pesquisa que parou de responder.'],
  'eotd-titans': [
    'A short story from Eyes of the Demon: an old librarian on a terraformed moon remembers his years as a Colonial Marine, and what he met there.',
    'Une nouvelle d’Eyes of the Demon : un vieux bibliothécaire sur une lune terraformée se souvient de ses années de Marine colonial, et de ce qu’il y a croisé.',
    'Un relato de Eyes of the Demon: un viejo bibliotecario en una luna terraformada recuerda sus años como marine colonial, y lo que se encontró allí.',
    'Um conto de Eyes of the Demon: um velho bibliotecário numa lua terraformada se lembra dos anos como fuzileiro colonial, e do que encontrou lá.'],
  incursion: [
    'The first book of The Rage War. Predator ships pour into human space in numbers never seen before, and the Colonial Marines answer.',
    'Le premier livre de The Rage War. Des vaisseaux Predators affluent dans l’espace humain en nombre jamais vu, et les Marines coloniaux répliquent.',
    'El primer libro de The Rage War. Naves Predator entran en el espacio humano en un número nunca visto, y los marines coloniales responden.',
    'O primeiro livro de The Rage War. Naves Predator invadem o espaço humano em números nunca vistos, e os fuzileiros coloniais respondem.'],
  invasion: [
    'The second book of The Rage War. Someone has managed to turn the Xenomorphs into weapons, and humanity has to look for unlikely allies.',
    'Le deuxième livre de The Rage War. Quelqu’un a réussi à faire des Xénomorphes une arme, et l’humanité doit chercher des alliés improbables.',
    'El segundo libro de The Rage War. Alguien ha conseguido convertir a los xenomorfos en armas, y la humanidad tiene que buscar aliados improbables.',
    'O segundo livro de The Rage War. Alguém conseguiu transformar os Xenomorfos em armas, e a humanidade precisa procurar aliados improváveis.'],
  armageddon: [
    'The last book of The Rage War. The enemy launches its final assault, and Earth is the target.',
    'Le dernier livre de The Rage War. L’ennemi lance son assaut final, et la cible est la Terre.',
    'El último libro de The Rage War. El enemigo lanza su asalto final, y el objetivo es la Tierra.',
    'O último livro de The Rage War. O inimigo lança seu ataque final, e o alvo é a Terra.'],

  /* ── Les anthologies ─────────────────────────────────────────────── */
  iib: [
    'Sixteen short stories of Predator hunts, on Earth and in space, across the centuries. Most of them can be read on their own, at any point of the saga.',
    'Seize nouvelles de chasses Predator, sur Terre et dans l’espace, à travers les siècles. La plupart se lisent seules, à n’importe quel moment de la saga.',
    'Dieciséis relatos de cacerías Predator, en la Tierra y en el espacio, a lo largo de los siglos. La mayoría se leen por separado, en cualquier momento de la saga.',
    'Dezesseis contos de caçadas Predator, na Terra e no espaço, ao longo dos séculos. A maioria pode ser lida sozinha, em qualquer momento da saga.'],
  eotd: [
    'Fifteen short stories of Predator hunts in the past, the present and the future, on Earth and far away. Most of them can be read on their own.',
    'Quinze nouvelles de chasses Predator dans le passé, le présent et le futur, sur Terre et bien plus loin. La plupart se lisent seules.',
    'Quince relatos de cacerías Predator en el pasado, el presente y el futuro, en la Tierra y mucho más lejos. La mayoría se leen por separado.',
    'Quinze contos de caçadas Predator no passado, no presente e no futuro, na Terra e muito além. A maioria pode ser lida sozinha.'],
  ultimateprey: [
    'Fifteen short stories where Predators hunt Xenomorphs, with humans caught in the middle, on Earth and in distant space.',
    'Quinze nouvelles où les Predators chassent les Xénomorphes, avec des humains pris au milieu, sur Terre et dans l’espace lointain.',
    'Quince relatos en los que los Predators cazan xenomorfos, con humanos atrapados en medio, en la Tierra y en el espacio lejano.',
    'Quinze contos em que os Predators caçam Xenomorfos, com humanos presos no meio, na Terra e no espaço distante.']
};

/* Les videos et courts : l'adresse YouTube, donnee par Niko le
   15 decembre 2026. Le libelle est celui des autres pages. */
export const LIENS = {
  ted: 'https://www.youtube.com/watch?v=6EtegGrPcp4',
  happybday: 'https://www.youtube.com/watch?v=DOOJl5lWNfM',
  crossing: 'https://www.youtube.com/watch?v=XeMVrnYNwus',
  meetwalter: 'https://www.youtube.com/watch?v=B4Cmf4BuNgg',
  lastsupper: 'https://www.youtube.com/watch?v=EkXgRlRao5I',
  advent: 'https://www.youtube.com/watch?v=6JyhF66eEnk',
  davidslab: 'https://www.youtube.com/watch?v=oLcUiIy_ghw',
  harvest: 'https://www.youtube.com/watch?v=Q0tIu7zvQcw',
  ore: 'https://www.youtube.com/watch?v=BUMsMaVhnQs',
  containment: 'https://www.youtube.com/watch?v=oputwvJRPz0',
  specimen: 'https://www.youtube.com/watch?v=dYAHOZ_91A0',
  alone: 'https://www.youtube.com/watch?v=ApNPbQxMFtk',
  nightshift: 'https://www.youtube.com/watch?v=lZnDnK3YLsI'
};
