/* Alien / Predator en espagnol neutre, tutoiement ; titres d'œuvres en anglais. */
const LEGAL = 'Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator and Pokémon are trademarks of their respective owners; Chronologeek is an independent fan project.';
const LEGAL_ES = 'Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator y Pokémon son marcas de sus respectivos propietarios; Chronologeek es un proyecto de fans independiente.';
import { DESC } from '../avp-desc.mjs';

export default {
  /* los sinopsis (avp-desc.mjs) */
  ...Object.fromEntries(Object.values(DESC).map(d => [d[0], d[2]])),
  [LEGAL]: LEGAL_ES,
  ['. ' + LEGAL]: '. ' + LEGAL_ES,
  "Chronologeek — Alien / Predator (proto E)": "Chronologeek — Alien / Predator (proto E)",
  "Alien / Predator": "Alien / Predator",
  "Alien": "Alien",
  "Predator": "Predator",
  "Alien VS. Predator": "Alien VS. Predator",
  "ALIEN": "ALIEN", "PREDATOR": "PREDATOR", "AVP": "AVP", "ALN": "ALN", "PRD": "PRD",
  "Three canon timelines": "Tres cronologías canónicas",
  "Movies · TV show · Shorts · Videos · Games · Books · Comics": "Películas · Serie · Cortos · Vídeos · Juegos · Libros · Cómics",
  "Movies · TV show · Shorts · Videos · Games · Books · Comics — Alien, Predator and Alien VS. Predator in their most optimized order.":
    "Películas · Serie · Cortos · Vídeos · Juegos · Libros · Cómics: Alien, Predator y Alien VS. Predator en su orden más optimizado.",
  "Alien / Predator line map": "Plano de la línea Alien / Predator",
  "Shorts &amp; videos": "Cortos y vídeos",
  "Alien VS. Predator, Alien, Predator, or the release order?": "¿Alien VS. Predator, Alien, Predator o el orden de estreno?",
  "End of the Alien / Predator line ·": "Fin de la línea Alien / Predator ·",
  "Alien / Predator line complete": "Línea Alien / Predator completada",
  "Reset your Alien / Predator progress?": "¿Reiniciar tu progreso de Alien / Predator?",
  "PARALLEL": "EN PARALELO",

  /* ── l'accroche ────────────────────────────────────────────────────── */
  "If you’re here it’s either because you watched some of the movies and want to discover the 3 expanded universes or because you want to discover one or all full 3 universes of Alien, Predator and Alien VS. Predator. The Alien VS. Predator Timeline is a really huge list with several little continuity issues caused by the different retcons and prequels released through the years, but you can still put it all together for now. This guide is spoiler free like the others.":
    "Si estás aquí, es porque has visto algunas de las películas y quieres descubrir los 3 universos expandidos, o porque quieres descubrir uno o los 3 universos completos de Alien, Predator y Alien VS. Predator. La cronología de Alien VS. Predator es una lista enorme, con varios pequeños problemas de continuidad causados por los distintos retcons y precuelas publicados con los años, pero por ahora todavía se puede encajar todo. Esta guía no tiene spoilers, como las demás.",
  "This guide works for first-time watch as well as rewatches. You’re on the Alien VS. Predator Timeline: you can switch to Alien or Predator only higher up.":
    "Esta guía sirve tanto para verla por primera vez como para volver a verla. Estás en la cronología Alien VS. Predator: puedes cambiar a solo Alien o solo Predator más arriba.",
  "This guide works for first-time watch as well as rewatches. You’re on the Alien Timeline: you can switch to Predator or Alien VS. Predator higher up.":
    "Esta guía sirve tanto para verla por primera vez como para volver a verla. Estás en la cronología Alien: puedes cambiar a Predator o a Alien VS. Predator más arriba.",
  "This guide works for first-time watch as well as rewatches. You’re on the Predator Timeline: you can switch to Alien or Alien VS. Predator higher up.":
    "Esta guía sirve tanto para verla por primera vez como para volver a verla. Estás en la cronología Predator: puedes cambiar a Alien o a Alien VS. Predator más arriba.",
  "You’re following the release order: every work of the three universes in the order it came out, from Alien in 1979 to today. You can switch to Alien, Alien VS. Predator or Predator higher up.":
    "Sigues el orden de estreno: todas las obras de los tres universos en el orden en que salieron, de Alien en 1979 hasta hoy. Puedes cambiar a Alien, Alien VS. Predator o Predator más arriba.",
  "The 3 timelines": "Las 3 cronologías",
  "Xenomorphs don’t exist in the Predator Universe, Predators don’t exist in the Alien Universe, but both exist in the Alien VS. Predator Universe, these are 3 separate entities. If a Predator shows up in an Alien project, that project is in the AVP Universe only. But some elements and references work across the universes, like the Weyland-Yutani Corporation existing in the Predator’s one. Easter-eggs are not an indicator of canon because if we follow this, Blade Runner and even Firefly are in the same universe because of Weyland-Yutani mentions. If you see Alien references in Predator or the other way around, it’s because they also share a universe together. You can also see references to AVP in some Predator movies, so the headcanon stuff I talked about in Canonicity is relevant.":
    "Los xenomorfos no existen en el universo Predator, los Predators no existen en el universo Alien, pero ambos existen en el universo Alien VS. Predator: son 3 entidades separadas. Si un Predator aparece en una obra de Alien, esa obra pertenece solo al universo AVP. Pero algunos elementos y referencias valen entre universos, como la Weyland-Yutani Corporation, que también existe en el de Predator. Los easter eggs no son un indicio de canon, porque si seguimos esa lógica, Blade Runner e incluso Firefly estarían en el mismo universo por sus menciones a Weyland-Yutani. Si ves referencias a Alien en Predator, o al revés, es porque también comparten un universo. También verás referencias a AVP en algunas películas de Predator, así que lo del headcanon que comento en Canonicidad tiene sentido.",
  "Calendar": "Calendario",
  "The saga happens in “our” world so we’ll count in years like we do.":
    "La saga transcurre en «nuestro» mundo, así que contamos en años, como nosotros.",
  "Flashbacks &amp; parallels": "Flashbacks y paralelos",
  "Some events work better as a FLASHBACK for understanding, and are marked as such.":
    "Algunos sucesos se entienden mejor como FLASHBACK, y están marcados como tales.",
  "Others happen at the same time as a media before them and since you can’t watch both of them at the same time they are marked PARALLEL and are detailed further so you understand better the timeline.":
    "Otros ocurren al mismo tiempo que una obra anterior y, como no puedes ver las dos a la vez, están marcados EN PARALELO y se detallan para que entiendas mejor la cronología.",
  "Contrary to what they did with Star Wars, when Disney bought Fox and by extension the Alien and Predator franchises, they did not erase the extended universe, but the books, games and comics were never considered primary canon like Star Wars so new authors often did like they never existed. So until something gets retconned by new material, we will consider them as a part of the main universe. Everything labeled as myths and legends in the What’s Left Out section may have happened but should not be considered fully canon, just tales or hearsays. We use different sources like the official in-universe document known as “Weyland-Yutani Report” depicting many events of the saga. With the release of Prometheus in 2012 and Isolation in 2014, many things changed within Fox: comics and novels were organized under much closer studio oversight, so you’ll find mainly works released after 2014 here. Some people say that AVP Universe doesn’t exist and that Predator’s one contains all the stories from Alien and AVP, define your own headcanon until Disney officially talks about it.":
    "Al contrario de lo que hicieron con Star Wars, cuando Disney compró Fox, y con ella las franquicias Alien y Predator, no borró el universo expandido. Pero los libros, juegos y cómics nunca se consideraron canon principal como en Star Wars, así que los nuevos autores a menudo hicieron como si no existieran. Mientras una obra nueva no los contradiga, los consideramos parte del universo principal. Todo lo que aparece como mitos y leyendas en la sección «Lo que queda fuera» pudo haber ocurrido, pero no debe considerarse canon del todo: son relatos o rumores. Uso distintas fuentes, como el documento oficial del universo conocido como «Weyland-Yutani Report», que recoge muchos acontecimientos de la saga. Con el estreno de Prometheus en 2012 y de Isolation en 2014, muchas cosas cambiaron en Fox: cómics y novelas pasaron a una supervisión mucho más estrecha del estudio, así que aquí encontrarás sobre todo obras publicadas después de 2014. Hay quien dice que el universo AVP no existe y que el de Predator contiene todas las historias de Alien y AVP: define tu propio headcanon hasta que Disney hable de ello oficialmente.",

  /* ── ce qui est écarté ─────────────────────────────────────────────── */
  "Blade Runner, Soldier, Firefly...": "Blade Runner, Soldier, Firefly...",
  "Not canon.": "No es canon.",
  "Mike Tanaka’s X account": "La cuenta de X de Mike Tanaka",
  "Official in-universe crew member of the Sebastopol in Alien Isolation posting tweets about the events of the game, you can read it":
    "Miembro oficial de la tripulación de la Sevastopol en Alien: Isolation que publica tuits sobre los sucesos del juego; puedes leerla",
  "here": "aquí",
  "after completing the game.": "después de terminar el juego.",
  "Novelizations": "Novelizaciones",
  "Their own canonicity, watch the movies.": "Tienen su propia canonicidad: mira las películas.",
  "Alien The Roleplaying Game": "Alien, el juego de rol",
  "Canon tabletop RPG with nice lore but hard to fit in a timeline.": "Juego de rol de mesa canónico, con buen lore pero difícil de encajar en una cronología.",
  "The Bantam Books and DH Press Aliens novels": "Las novelas Aliens de Bantam Books y DH Press",
  "Myth and legends, probably not canon.": "Mitos y leyendas, probablemente no canon.",
  "Aliens Bughunt": "Aliens Bughunt",
  "Tabletop games": "Juegos de mesa",
  "All the comics not in the timeline": "Todos los cómics que no están en la cronología",
  "All the novels not in the timeline": "Todas las novelas que no están en la cronología",
  "All the video games not in the timeline": "Todos los videojuegos que no están en la cronología",
  "Viral marketing websites and videos": "Las webs y vídeos de marketing viral",
  "Not interesting in a timeline.": "Sin interés en una cronología.",
  "Crossovers with other sagas": "Los crossovers con otras sagas",
  "Obviously not canon.": "Evidentemente no son canon.",
  "Crucified and Moments of Extraction Predator shorts": "Los cortos de Predator Crucified y Moments of Extraction",
  "Weird stuff adding nothing.": "Cosas raras que no aportan nada.",

  /* ── les ères, les notes, les badges ───────────────────────────────── */
  "Earth, the Hunting Ground": "La Tierra, coto de caza",
  "The Age of Weyland": "La era de Weyland",
  "The Perfect Organism": "El organismo perfecto",
  "Colonial Marines": "Colonial Marines",
  "The Distant Future": "El futuro lejano",
  "The Far Reaches": "Los confines",
  "THE ORIGINAL FILMS · 1979-1997": "LAS PELÍCULAS ORIGINALES · 1979-1997",
  "THE CROSSOVER YEARS · 2004-2010": "LOS AÑOS CROSSOVER · 2004-2010",
  "THE PROMETHEUS YEARS · 2012-2018": "LOS AÑOS PROMETHEUS · 2012-2018",
  "THE 40TH ANNIVERSARY YEARS · 2019-2020": "LOS AÑOS DEL 40.º ANIVERSARIO · 2019-2020",
  "THE MARVEL YEARS · 2021-2026": "LOS AÑOS MARVEL · 2021-2026",
  "During the events of The Predator": "Durante los sucesos de The Predator",
  "You can watch Alien: Isolation – The Digital Series if you prefer": "Si lo prefieres, puedes ver Alien: Isolation – The Digital Series",
  "During Aliens": "Durante Aliens",
  "Before and during all the saga": "Antes y durante toda la saga",
  "During all the saga": "Durante toda la saga",
  "Before and during all the saga · All other stories": "Antes y durante toda la saga · Todas las demás historias",
  "Before and during all the saga · All other stories except Devil Dogs (canon to the AVP Universe only)":
    "Antes y durante toda la saga · Todas las demás historias salvo Devil Dogs (canon solo en el universo AVP)",
  "Before and during all the saga · All other stories except The Titans (canon to the AVP Universe only)":
    "Antes y durante toda la saga · Todas las demás historias salvo The Titans (canon solo en el universo AVP)",
  "Perfect Organism": "Organismo perfecto",
  "Alien Timeline completed": "Cronología Alien completada",
  "Blooded": "Bautismo de sangre",
  "Predator Timeline completed": "Cronología Predator completada",
  "Whoever Wins": "Gane quien gane",
  "Every crossover done": "Todos los crossovers completados",
  "Ultimate Prey": "Presa definitiva",
  "Alien VS. Predator 100% completed": "Alien VS. Predator completado al 100 %",
};
