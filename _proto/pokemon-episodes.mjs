/* Les episodes des series web Pokemon : identifiants TMDB et resumes.
   Releves chez TMDB le 22 decembre 2026 (anglais, francais, espagnol
   d'Espagne) ; le portugais, absent chez TMDB, est traduit a la main
   depuis l'anglais. Lus par construire-pokemon.mjs (anglais),
   traductions-pokemon.mjs (francais), es/ et pt/pokemon.mjs. */

export const SERIES = { gen: 67882, evo: 132636, twilight: 96420, hisuiansnow: 199966, paldean: 232214 };

export const EPISODES = {
  gen2: {
    en: "Detective Looker of the International Police uncovers critical information in the hunt for Team Rocket Boss Giovanni!",
    fr: "L’inspecteur Beladonis de la Police Internationale suit de très près la piste de Giovanni, le boss de la Team Rocket.",
    es: "El detective Handsome de la Policía Internacional descubre información crucial para la busca y captura de Giovanni, el jefe del Equipo Rocket.",
    pt: "O detetive Looker, da Polícia Internacional, descobre informações cruciais na caçada a Giovanni, o chefe da Team Rocket!"
  },
  gen3: {
    en: "A new challenger approaches to test his abilities against the Kanto region’s Elite Four. Will he prove himself worthy?",
    fr: "Un nouveau challenger s’apprête à affronter le Conseil 4 de la région de Kanto. Sera-t-il à la hauteur ?",
    es: "Un nuevo aspirante llega para poner a prueba su destreza ante el Alto Mando de la región de Kanto. ¿Estará a la altura de tamaño desafío?",
    pt: "Um novo desafiante aparece para testar suas habilidades contra a Elite dos Quatro da região de Kanto. Será que ele vai provar que está à altura?"
  },
  gen4: {
    en: "With rumors of a Red Gyarados rampaging in the Lake of Rage, Lance of the Elite Four decides to investigate.",
    fr: "Une rumeur circule à propos d’un Léviator rouge qui sèmerait la terreur au Lac Colère. Peter du Conseil 4 mène l’enquête.",
    es: "Al oír rumores de que un Gyarados rojo está causando estragos en el Lago de la Furia, Lance, del Alto Mando, decide investigar el asunto.",
    pt: "Com boatos de um Gyarados vermelho causando estragos no Lake of Rage, Lance, da Elite dos Quatro, decide investigar."
  },
  gen5: {
    en: "In the wake of Team Rocket’s takeover of the Goldenrod Radio Tower, Detective Looker’s investigation leads him to an enigmatic young Trainer.",
    fr: "Suite à la prise d’otage de la Tour Radio de Doublonville par la Team Rocket, l’inspecteur Beladonis poursuit son enquête auprès d’un jeune Dresseur mystérieux.",
    es: "Tras el asalto a la Torre Radio de Ciudad Trigal por parte del Team Rocket, las pesquisas de Handsome lo conducen hasta un enigmático joven Entrenador.",
    pt: "Depois que a Team Rocket toma a Radio Tower de Goldenrod, a investigação do detetive Looker o leva até um jovem Treinador enigmático."
  },
  gen6: {
    en: "The mysterious traveler Eusine explores the legends of Ecruteak City’s Burned Tower and the Pokémon who rose from its ashes.",
    fr: "Un mystérieux voyageur du nom d’Eusine étudie les légendes des Pokémon de la Tour Cendrée de Rosalia et leur retour miraculeux.",
    es: "El misterioso viajero Eusine rememora las leyendas acerca de la Torre Quemada de Ciudad Iris y de los Pokémon que resurgieron de las cenizas.",
    pt: "O misterioso viajante Eusine explora as lendas da Burned Tower de Ecruteak City e dos Pokémon que renasceram das suas cinzas."
  },
  gen7: {
    en: "When an uninvited guest breaks into their headquarters, Team Magma must race against time to make their ambitions a reality.",
    fr: "Un intrus s’est infiltré dans la base secrète de la Team Magma. Une véritable course contre la montre s’engage.",
    es: "Cuando un visitante inesperado se cuela en su cuartel general, el Equipo Magma debe apresurarse para hacer realidad sus ambiciosos planes.",
    pt: "Quando um intruso invade o quartel-general deles, a Team Magma precisa correr contra o tempo para transformar suas ambições em realidade."
  },
  gen9: {
    en: "While the Hoenn region rejoices after avoiding meteoric destruction, reporter Gabby and her cameraman Ty uncover the story of a lifetime.",
    fr: "Tandis que les habitants de Hoenn se réjouissent d’avoir évité une catastrophe météorique, Pat la journaliste et son caméraman Joe lèvent le voile sur une histoire incroyable, mais vraie.",
    es: "Mientras en la región de Hoenn se celebra que se ha evitado una tragedia meteórica, la reportera Gabi y su cámara Teo desvelan una exclusiva sin precedentes.",
    pt: "Enquanto a região de Hoenn comemora ter escapado da destruição por um meteoro, a repórter Gabby e o cinegrafista Ty descobrem a história de suas vidas."
  },
  gen10: {
    en: "Late at night, a young traveler and her Chansey lose their way in Eterna Forest. They soon stumble upon a house—but what waits inside?",
    fr: "Il fait nuit noire quand une jeune voyageuse et son Leveinard s’égarent dans la Forêt Vestigion. Ils tombent alors sur une mystérieuse bâtisse...",
    es: "Durante la noche, una joven Entrenadora y su Chansey se pierden en el Bosque Vetusto. No tardarán en encontrar una casa, pero… ¿qué les aguarda en su interior?",
    pt: "Tarde da noite, uma jovem viajante e sua Chansey se perdem na Eterna Forest. Logo elas encontram uma casa… mas o que as espera lá dentro?"
  },
  gen11: {
    en: "With the beginnings of a new universe laid out before him, Cyrus of Team Galactic faces extreme opposition. But aid arrives in an unusual form.",
    fr: "Hélio de la Team Galaxie s’apprête à franchir la porte d’un tout nouvel univers, mais avant cela, il doit d’abord faire face à ses opposants... jusqu’à l’intervention d’un allié inattendu.",
    es: "Cuando Helio, del Equipo Galaxia, tiene ante sí los cimientos para construir un nuevo universo, se enfrenta a una fuerte oposición, pero algo llega en su ayuda de forma inesperada.",
    pt: "Com o começo de um novo universo diante de si, Cyrus, da Team Galactic, enfrenta uma oposição feroz. Mas uma ajuda chega de um jeito inesperado."
  },
  gen12: {
    en: "The remnants of Team Galactic have awakened Heatran deep within Stark Mountain. Who can stop their burning ambitions from erupting into catastrophe?",
    fr: "Les derniers membres de la Team Galaxie ont perturbé le sommeil de Heatran, qui reposait au plus profond du Mont Abrupt. Qui saura empêcher la catastrophe volcanique qu’ils s’apprêtent à déclencher ?",
    es: "Los miembros restantes del Equipo Galaxia han despertado a Heatran en lo más profundo de la Montaña Dura. ¿Quién podrá evitar que su fervorosa ambición acabe en desastre?",
    pt: "O que restou da Team Galactic despertou Heatran nas profundezas da Stark Mountain. Quem vai impedir que essa ambição ardente acabe em catástrofe?"
  },
  gen14: {
    en: "Gym Leader Drayden prepares to defend Opelucid City against Team Plasma, but the true nature of their plans will chill him to his very core.",
    fr: "Watson, le Champion et maire de Janusia, se prépare à protéger la ville de la Team Plasma. Mais rien n’aurait pu le préparer à la violence de leur plan...",
    es: "El Líder de Gimnasio Lirio se prepara para defender Ciudad Caolín contra el Equipo Plasma, pero el verdadero propósito de sus acciones lo dejará helado.",
    pt: "O Líder de Ginásio Drayden se prepara para defender Opelucid City da Team Plasma, mas a verdadeira natureza dos planos deles vai gelar seu sangue."
  },
  gen16: {
    en: "Scientist. Entrepreneur. Visionary. Take a closer look at the man whose acts have redefined the Kalos region: Lysandre.",
    fr: "Scientifique, entrepreneur, visionnaire... Retour sur la vie de l’homme qui a changé la face de la région de Kalos : Lysandre.",
    es: "Científico, emprendedor, visionario. Observa de cerca al hombre cuyas acciones han redefinido la región de Kalos: Lysson.",
    pt: "Cientista. Empresário. Visionário. Conheça de perto o homem cujos atos redefiniram a região de Kalos: Lysandre."
  },
  gen17: {
    en: "Detective Looker’s assistants Emma and Mimi have been helping him out in Lumiose City, until a crime wave threatens to tear them apart.",
    fr: "Millie et Gribouille aident l’inspecteur Beladonis dans son enquête à Illumis, mais une vague de criminalité menace de diviser la fine équipe.",
    es: "Los ayudantes de Handsome, Matière y Peluchín, han estado a su lado en Ciudad Luminalia, pero una oleada de crímenes amenaza con separarlos.",
    pt: "Emma e Mimi, as assistentes do detetive Looker, o ajudam em Lumiose City, até que uma onda de crimes ameaça separá-los."
  },
  evo1: {
    en: "What goes on within the heart of a Champion? Doubts? Regrets? Determination? Maybe all three? Leon, the greatest Pokémon Champion Galar has known, prepares to face one of his biggest challenges ever!",
    fr: "Qu’est-ce qui traverse l’esprit d’un Maître Pokémon alors qu’il se prépare au plus grand des défis ? Les doutes ? Les regrets ? La détermination ? Les trois ?",
    es: "¿Qué pasa por la mente de un Campeón Pokémon cuando se prepara para afrontar el mayor desafío de todos? ¿Dudas? ¿Remordimientos? ¿Determinación? ¿Todo al mismo tiempo?",
    pt: "O que se passa no coração de um Campeão? Dúvidas? Arrependimentos? Determinação? Talvez os três? Leon, o maior Campeão Pokémon que Galar já conheceu, se prepara para um dos maiores desafios da sua vida!"
  },
  evo2: {
    en: "With a dash of determination and courage, Lillie vows to rescue her mother and bring back her friend Nebby! But be strong, Lillie—there seems to be a sinister presence on the horizon…",
    fr: "Tandis que la nuit tombe sur des souvenirs douloureux, Lilie promet de secourir sa maman et de ramener son ami Doudou. Mais alors qu’elle triomphe, une présence malveillante jette une ombre sur leurs retrouvailles au clair de lune...",
    es: "Mientras el sol se pone sobre un horizonte de dolorosos recuerdos, Lylia promete rescatar a su madre y recuperar a su amigo Nebulilla. Pero, en el momento del triunfo, una siniestra presencia ensombrece su reencuentro bajo la luna…",
    pt: "Com determinação e coragem, Lillie promete resgatar a mãe e trazer de volta seu amigo Nebby! Mas seja forte, Lillie: uma presença sinistra parece surgir no horizonte…"
  },
  evo4: {
    en: "A sinister plot that manipulates both people and Pokémon has been realized! All of Ghetsis’s schemes are falling into place, but what does that mean for the fate of the Unova region?",
    fr: "Il avait pensé à tout alors qu’il complotait et intriguait en coulisses. Il a manipulé les habitants et les Pokémon comme les pièces d’un puzzle se mettant en place pour la chute d’Unys.",
    es: "Pensó en todo cuando llevaba a cabo sus conspiraciones y maquinaciones. Manipuló a personas y Pokémon mientras cada parte de su plan para Teselia se desarrollaba tal y como lo había previsto.",
    pt: "Um plano sinistro que manipula pessoas e Pokémon se concretizou! Todos os esquemas de Ghetsis estão se encaixando, mas o que isso significa para o destino da região de Unova?"
  },
  evo5: {
    en: "No matter how fast you run, your rivals are always one step ahead, pushing you to better your skills. Eventually, you’ll have to face your rival in your travels… for Barry, that time has come.",
    fr: "Vos rivaux. Peu importe à quelle vitesse vous traversez Sinnoh, ils ont toujours de l’avance, vous poussant à être meilleur. Mais à un moment, peu importe qui ils sont, vous devez les affronter avec leurs Pokémon.",
    es: "No importa lo rápido que corras por Sinnoh, los rivales siempre van un paso por delante, ayudándote a mejorar. Pero, en algún momento, sean quienes sean, deberás pararte y enfrentarte a ellos y a sus Pokémon.",
    pt: "Não importa o quanto você corra, seus rivais estão sempre um passo à frente, forçando você a melhorar. Em algum momento da jornada você vai ter que enfrentá-los… e, para Barry, essa hora chegou."
  },
  evo7: {
    en: "The curtain rises on the Kimono Girls as they perform a tale of Johto’s Legendary Pokémon! Journey to Johto and discover secrets from this historic region.",
    fr: "Costumes... lumières... maquillage ! Le rideau se lève sur les femmes en kimono et leur interprétation du conte sur le Pokémon légendaire de Johto dans une représentation théâtrale magique que vous n’oublierez pas de sitôt.",
    es: "¡Disfraces..., luces..., maquillaje! ¡Levantamos el telón con la actuación de las Chicas del Kimono interpretando una historia sobre el Pokémon legendario de Johto en una aventura teatral que nunca olvidarás!",
    pt: "As cortinas se abrem para as Kimono Girls, que encenam uma história sobre os Pokémon Lendários de Johto! Viaje até Johto e descubra os segredos dessa região histórica."
  },
  evo8: {
    en: "Did you hear the rumor? What might be the most powerful Pokémon ever has been discovered in Kanto! Green has begun her search for this elusive Pokémon...but she’s not the only one racing to catch it!",
    fr: "Cela a commencé par un murmure qui est devenu une rumeur... et maintenant tout le monde en parle. Le Pokémon le plus puissant a été découvert à Kanto. Et Green, une Dresseuse Pokémon extraordinaire, s’efforce de l’attraper. Mais elle n’est pas la seule...",
    es: "Lo que comenzó como un susurro se transformó en un rumor…, y ahora todo el mundo habla de ello: ¡el Pokémon más poderoso de la historia ha sido descubierto en Kanto! Y Verde, una extraordinaria Entrenadora Pokémon, se apresura a atraparlo. Pero ella no es la única…",
    pt: "Você ouviu o boato? O que pode ser o Pokémon mais poderoso de todos foi descoberto em Kanto! Green começou a procurar esse Pokémon esquivo… mas ela não é a única correndo para capturá-lo!"
  },
};
