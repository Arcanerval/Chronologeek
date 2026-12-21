/* Alien / Predator em português do Brasil, « você » ; titres d'œuvres en anglais. */
import ES from '../es/avp.mjs';
import { memes } from './outils.mjs';

const LEGAL = 'Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator and Pokémon are trademarks of their respective owners; Chronologeek is an independent fan project.';
const LEGAL_PT = 'Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator e Pokémon são marcas de seus respectivos proprietários; Chronologeek é um projeto de fãs independente.';
import { DESC } from '../avp-desc.mjs';

export default {
  ...memes(ES),
  /* as sinopses (avp-desc.mjs) */
  ...Object.fromEntries(Object.values(DESC).map(d => [d[0], d[3]])),
  [LEGAL]: LEGAL_PT,
  ['. ' + LEGAL]: '. ' + LEGAL_PT,
  "Three canon timelines": "Três cronologias canônicas",
  "Movies · TV show · Shorts · Videos · Games · Books · Comics": "Filmes · Série · Curtas · Vídeos · Jogos · Livros · Quadrinhos",
  "Movies · TV show · Shorts · Videos · Games · Books · Comics — Alien, Predator and Alien VS. Predator in their most optimized order.":
    "Filmes · Série · Curtas · Vídeos · Jogos · Livros · Quadrinhos: Alien, Predator e Alien VS. Predator na sua ordem mais otimizada.",
  "Alien / Predator line map": "Mapa da linha Alien / Predator",
  "Shorts &amp; videos": "Curtas e vídeos",
  "Alien VS. Predator, Alien, Predator, or the release order?": "Alien VS. Predator, Alien, Predator ou a ordem de lançamento?",
  "End of the Alien / Predator line ·": "Fim da linha Alien / Predator ·",
  "Alien / Predator line complete": "Linha Alien / Predator concluída",
  "Reset your Alien / Predator progress?": "Reiniciar seu progresso em Alien / Predator?",
  "PARALLEL": "EM PARALELO",

  /* ── l'accroche ────────────────────────────────────────────────────── */
  "If you’re here it’s either because you watched some of the movies and want to discover the 3 expanded universes or because you want to discover one or all full 3 universes of Alien, Predator and Alien VS. Predator. The Alien VS. Predator Timeline is a really huge list with several little continuity issues caused by the different retcons and prequels released through the years, but you can still put it all together for now. This guide is spoiler free like the others.":
    "Se você está aqui, é porque assistiu a alguns dos filmes e quer descobrir os 3 universos expandidos, ou porque quer descobrir um ou os 3 universos completos de Alien, Predator e Alien VS. Predator. A cronologia de Alien VS. Predator é uma lista enorme, com vários pequenos problemas de continuidade causados pelos diferentes retcons e prequels lançados ao longo dos anos, mas por enquanto ainda dá para encaixar tudo. Este guia não tem spoilers, como os outros.",
  "This guide works for first-time watch as well as rewatches. You’re on the Alien VS. Predator Timeline: you can switch to Alien or Predator only higher up.":
    "Este guia serve tanto para assistir pela primeira vez quanto para rever. Você está na cronologia Alien VS. Predator: pode mudar para só Alien ou só Predator mais acima.",
  "This guide works for first-time watch as well as rewatches. You’re on the Alien Timeline: you can switch to Predator or Alien VS. Predator higher up.":
    "Este guia serve tanto para assistir pela primeira vez quanto para rever. Você está na cronologia Alien: pode mudar para Predator ou Alien VS. Predator mais acima.",
  "This guide works for first-time watch as well as rewatches. You’re on the Predator Timeline: you can switch to Alien or Alien VS. Predator higher up.":
    "Este guia serve tanto para assistir pela primeira vez quanto para rever. Você está na cronologia Predator: pode mudar para Alien ou Alien VS. Predator mais acima.",
  "You’re following the release order: every work of the three universes in the order it came out, from Alien in 1979 to today. You can switch to Alien, Alien VS. Predator or Predator higher up.":
    "Você está seguindo a ordem de lançamento: todas as obras dos três universos na ordem em que saíram, de Alien em 1979 até hoje. Pode mudar para Alien, Alien VS. Predator ou Predator mais acima.",
  "The 3 timelines": "As 3 cronologias",
  "Xenomorphs don’t exist in the Predator Universe, Predators don’t exist in the Alien Universe, but both exist in the Alien VS. Predator Universe, these are 3 separate entities. If a Predator shows up in an Alien project, that project is in the AVP Universe only. But some elements and references work across the universes, like the Weyland-Yutani Corporation existing in the Predator’s one. Easter-eggs are not an indicator of canon because if we follow this, Blade Runner and even Firefly are in the same universe because of Weyland-Yutani mentions. If you see Alien references in Predator or the other way around, it’s because they also share a universe together. You can also see references to AVP in some Predator movies, so the headcanon stuff I talked about in Canonicity is relevant.":
    "Os xenomorfos não existem no universo Predator, os Predators não existem no universo Alien, mas os dois existem no universo Alien VS. Predator: são 3 entidades separadas. Se um Predator aparece numa obra de Alien, essa obra pertence só ao universo AVP. Mas alguns elementos e referências valem entre universos, como a Weyland-Yutani Corporation, que também existe no de Predator. Easter eggs não são indício de cânone, porque por essa lógica Blade Runner e até Firefly estariam no mesmo universo por causa das menções à Weyland-Yutani. Se você vê referências a Alien em Predator, ou o contrário, é porque eles também dividem um universo. Você também vai ver referências a AVP em alguns filmes de Predator, então aquela história de headcanon que comento em Canonicidade faz sentido.",
  "Calendar": "Calendário",
  "The saga happens in “our” world so we’ll count in years like we do.":
    "A saga acontece no «nosso» mundo, então contamos em anos, como nós.",
  "Flashbacks &amp; parallels": "Flashbacks e paralelos",
  "Some events work better as a FLASHBACK for understanding, and are marked as such.":
    "Alguns acontecimentos se entendem melhor como FLASHBACK, e são marcados como tal.",
  "Others happen at the same time as a media before them and since you can’t watch both of them at the same time they are marked PARALLEL and are detailed further so you understand better the timeline.":
    "Outros acontecem ao mesmo tempo que uma obra anterior e, como não dá para assistir aos dois ao mesmo tempo, são marcados EM PARALELO e detalhados para você entender melhor a cronologia.",
  "Contrary to what they did with Star Wars, when Disney bought Fox and by extension the Alien and Predator franchises, they did not erase the extended universe, but the books, games and comics were never considered primary canon like Star Wars so new authors often did like they never existed. So until something gets retconned by new material, we will consider them as a part of the main universe. Everything labeled as myths and legends in the What’s Left Out section may have happened but should not be considered fully canon, just tales or hearsays. We use different sources like the official in-universe document known as “Weyland-Yutani Report” depicting many events of the saga. With the release of Prometheus in 2012 and Isolation in 2014, many things changed within Fox: comics and novels were organized under much closer studio oversight, so you’ll find mainly works released after 2014 here. Some people say that AVP Universe doesn’t exist and that Predator’s one contains all the stories from Alien and AVP, define your own headcanon until Disney officially talks about it.":
    "Ao contrário do que fizeram com Star Wars, quando a Disney comprou a Fox, e com ela as franquias Alien e Predator, o universo expandido não foi apagado. Mas os livros, jogos e quadrinhos nunca foram considerados cânone principal como em Star Wars, então os novos autores muitas vezes fizeram de conta que eles não existiam. Enquanto uma obra nova não os contradisser, consideramos tudo parte do universo principal. Tudo o que aparece como mitos e lendas na seção «O que ficou de fora» pode ter acontecido, mas não deve ser considerado totalmente cânone: são relatos ou boatos. Uso várias fontes, como o documento oficial do universo conhecido como «Weyland-Yutani Report», que relata muitos acontecimentos da saga. Com o lançamento de Prometheus em 2012 e de Isolation em 2014, muita coisa mudou na Fox: quadrinhos e romances passaram a ter uma supervisão bem mais próxima do estúdio, então aqui você vai encontrar sobretudo obras lançadas depois de 2014. Tem gente que diz que o universo AVP não existe e que o de Predator contém todas as histórias de Alien e AVP: defina seu próprio headcanon até a Disney falar oficialmente sobre isso.",

  /* ── ce qui est écarté ─────────────────────────────────────────────── */
  "Not canon.": "Não é cânone.",
  "Mike Tanaka’s X account": "A conta de X de Mike Tanaka",
  "Official in-universe crew member of the Sebastopol in Alien Isolation posting tweets about the events of the game, you can read it":
    "Membro oficial da tripulação da Sevastopol em Alien: Isolation que publica tuítes sobre os acontecimentos do jogo; você pode lê-la",
  "here": "aqui",
  "after completing the game.": "depois de terminar o jogo.",
  "Novelizations": "Novelizações",
  "Their own canonicity, watch the movies.": "Têm sua própria canonicidade: assista aos filmes.",
  "Alien The Roleplaying Game": "Alien, o RPG",
  "Canon tabletop RPG with nice lore but hard to fit in a timeline.": "RPG de mesa canônico, com um bom lore mas difícil de encaixar numa cronologia.",
  "The Bantam Books and DH Press Aliens novels": "Os romances Aliens da Bantam Books e da DH Press",
  "Myth and legends, probably not canon.": "Mitos e lendas, provavelmente não são cânone.",
  "Tabletop games": "Jogos de tabuleiro",
  "All the comics not in the timeline": "Todos os quadrinhos que não estão na cronologia",
  "All the novels not in the timeline": "Todos os romances que não estão na cronologia",
  "All the video games not in the timeline": "Todos os videogames que não estão na cronologia",
  "Viral marketing websites and videos": "Os sites e vídeos de marketing viral",
  "Not interesting in a timeline.": "Sem interesse numa cronologia.",
  "Crossovers with other sagas": "Os crossovers com outras sagas",
  "Obviously not canon.": "Obviamente não são cânone.",
  "Crucified and Moments of Extraction Predator shorts": "Os curtas de Predator Crucified e Moments of Extraction",
  "Weird stuff adding nothing.": "Coisas estranhas que não acrescentam nada.",

  /* ── les ères, les notes, les badges ───────────────────────────────── */
  "Earth, the Hunting Ground": "A Terra, território de caça",
  "The Age of Weyland": "A era de Weyland",
  "The Perfect Organism": "O organismo perfeito",
  "The Distant Future": "O futuro distante",
  "The Far Reaches": "Os confins",
  "THE ORIGINAL FILMS · 1979-1997": "OS FILMES ORIGINAIS · 1979-1997",
  "THE CROSSOVER YEARS · 2004-2010": "OS ANOS CROSSOVER · 2004-2010",
  "THE PROMETHEUS YEARS · 2012-2018": "OS ANOS PROMETHEUS · 2012-2018",
  "THE 40TH ANNIVERSARY YEARS · 2019-2020": "OS ANOS DO 40.º ANIVERSÁRIO · 2019-2020",
  "THE MARVEL YEARS · 2021-2026": "OS ANOS MARVEL · 2021-2026",
  "During the events of The Predator": "Durante os acontecimentos de The Predator",
  "You can watch Alien: Isolation – The Digital Series if you prefer": "Se preferir, você pode assistir a Alien: Isolation – The Digital Series",
  "During Aliens": "Durante Aliens",
  "Before and during all the saga": "Antes e durante toda a saga",
  "During all the saga": "Durante toda a saga",
  "Before and during all the saga · All other stories": "Antes e durante toda a saga · Todas as outras histórias",
  "Before and during all the saga · All other stories except Devil Dogs (canon to the AVP Universe only)":
    "Antes e durante toda a saga · Todas as outras histórias exceto Devil Dogs (cânone só no universo AVP)",
  "Before and during all the saga · All other stories except The Titans (canon to the AVP Universe only)":
    "Antes e durante toda a saga · Todas as outras histórias exceto The Titans (cânone só no universo AVP)",
  "Perfect Organism": "Organismo perfeito",
  "Alien Timeline completed": "Cronologia Alien concluída",
  "Blooded": "Batismo de sangue",
  "Predator Timeline completed": "Cronologia Predator concluída",
  "Whoever Wins": "Seja quem for o vencedor",
  "Every crossover done": "Todos os crossovers concluídos",
  "Ultimate Prey": "Presa definitiva",
  "Alien VS. Predator 100% completed": "Alien VS. Predator 100% concluído",
};
