// faq-accueil.mjs — les questions fréquentes, en bas des quatre accueils.
//
// Posée le 29 novembre 2026, demandée par Niko, qui en a donné les trois premières
// questions (premier visionnage / revisionnage, « canon », les médias qui manquent).
// Les réponses et les autres questions sont un premier jet, à valider à l'écran.
// Elle est écrite dans le HTML par `publier.mjs`, juste avant `<section class="duo">`
// (Dossiers et « Toutes vos timelines ») : texte servi tel quel, donc lisible par les
// moteurs, et un `FAQPage` qui le décrit. Les quatre langues sont dans ce fichier, hors
// chaînes de traduction, comme `avant.mjs` et `confidentialite.mjs`. Des `<details>`
// natifs : rien à ouvrir en JS.

const TEXTE = {
  fr: {
    titre: 'Questions fréquentes',
    sub: 'Ce qu’on me demande le plus souvent.',
    qr: [
      ['Quelle est la différence entre la timeline de premier visionnage et celle de revisionnage ?',
       'Le premier visionnage suit l’ordre qui sert le mieux la découverte : une œuvre qui raconte le passé mais gâcherait une surprise vue trop tôt est placée plus tard, en flashback, là où elle s’apprécie sans rien dévoiler. Le revisionnage remet tout à sa place dans l’histoire, dans l’ordre strict des événements, pour qui connaît déjà la saga. Vous choisissez votre parcours en arrivant sur une timeline et pouvez en changer à tout moment sous le plan de la ligne : votre progression suit.'],
      ["Quelle est la différence entre FLASHBACK et EN PARALLÈLE ?",
       "Un FLASHBACK est une œuvre qui se passe plus tôt dans l’histoire, mais que je place plus loin exprès : elle se comprend mieux, ou dévoile moins, quand on connaît ce qui vient après. Une œuvre EN PARALLÈLE se passe en même temps qu’une autre placée avant elle, pas toujours celle juste avant : comme on ne peut pas regarder les deux à la fois, le guide les met l’une après l’autre, et sa note nomme celle avec laquelle elle se déroule (« Pendant La Revanche des Sith »). Je ne le précise que quand ça sert : une histoire à l’autre bout de la galaxie, sans incidence sur le reste, n’a pas le repère, même si elle se passe au même moment. Une œuvre peut être les deux, comme Star Wars Zero Company."],
      ['Que signifie exactement « canon » ?',
       'Une œuvre canon fait officiellement partie de l’histoire, telle que la reconnaissent ceux qui détiennent la franchise : ce qui s’y passe compte pour la suite. Le reste (versions alternatives, parodies, histoires d’avant un redémarrage) peut être excellent, mais ne compte pas. Chez Star Wars, par exemple, c’est le canon fixé par Lucasfilm depuis 2014, sans les anciennes histoires « Legends ». Quand la canonicité d’une œuvre n’est pas confirmée, comme pour Les Agents du S.H.I.E.L.D. chez Marvel, sa carte le signale.'],
      ['Il manque certains médias, pourquoi ?',
       'Chaque timeline suit un périmètre choisi, expliqué dans l’encadré « Ce qui est écarté » de sa page : œuvres hors canon, adaptations d’une œuvre déjà au guide (novélisations, mangas), LEGO, courts sans histoire. Chez Star Wars, les romans et comics ont leur propre page, le Dossier. Si une œuvre manque vraiment, le bouton « Suggérer une œuvre », au bas de cet encadré, me l’envoie.'],
      ['Ce qui est écarté d’une timeline ne me convient pas : comment y remédier ?',
       'De deux façons, au bas de l’encadré « Ce qui est écarté ». « Ajouter une œuvre » la pose dans votre propre timeline, juste après l’œuvre de votre choix : elle se coche et se compte comme les autres, reste sur votre appareil et part avec votre export. « Suggérer une œuvre » m’envoie un message, comme le lien Contact en bas de chaque page : je lis chaque proposition, et une œuvre qui a sa place rejoint la timeline de tout le monde.'],
      ['À quoi sert l’ordre de sortie ?',
       'À voir les œuvres dans l’ordre où le public les a découvertes, avec ce qu’il savait à chaque sortie. Toutes les timelines le proposent, sauf DC et DC Animation, qui permettent à la place de ne suivre qu’une de leurs lignes.'],
      ['Que veulent dire « essentiel », « important » et « optionnel » ?',
       'Le niveau dit ce que le guide juge indispensable pour suivre la saga. Essentiel : le cœur de l’histoire. Important : ce qui l’enrichit vraiment. Optionnel : pour qui veut tout voir. Les filtres de chaque page, et les réglages (la roue dentée en haut), permettent de n’afficher que les essentiels.'],
      ['Quelle est la différence entre une date précise et une date avec « ~ » ?',
       'Une date précise est donnée par l’œuvre elle-même ou par une source officielle : « 19 BBY », « 2012 ». Le signe « ~ » veut dire « vers » : aucune source ne donne l’année exacte, alors je l’estime d’après les indices de l’histoire (l’âge d’un personnage, un événement cité, l’œuvre d’avant et celle d’après). « ~2012 » se lit donc « vers 2012 ». La place de l’œuvre dans la timeline, elle, reste réfléchie : seule l’année est approximative.'],
      ['Les timelines contiennent-elles des spoilers ?',
       'Oui, mais jamais par surprise : tous les spoilers sont indiqués et cachés sous un panneau dépliant, que vous ouvrez seulement si vous le voulez. Des bandeaux racontent l’histoire de l’univers entre deux œuvres, et chacun annonce son niveau avant d’être ouvert, souvent avec l’œuvre qu’il dévoile. « Sans spoil » : du contexte, qui ne dévoile rien. « Spoils mineurs » : un évènement en toile de fond, sans gâcher une surprise. « Spoils majeurs » : un tournant de l’histoire, à garder pour après si c’est votre première fois. Il n’y en a que là où les œuvres laissent un vrai trou, comme chez Star Wars et Star Trek. Les timelines de revisionnage et de rejouage contiennent aussi des spoilers, puisqu’elles s’adressent à ceux qui connaissent déjà l’univers. Si c’est votre première fois, prenez le premier visionnage. L’option anti-spoil des réglages cache en plus le résumé tant que l’œuvre n’est pas cochée.'],
      ['Où est gardée ma progression ? Puis-je la perdre ?',
       'Dans votre navigateur, sur votre appareil : pas de compte, rien ne m’est envoyé. Le revers, c’est qu’un navigateur peut l’effacer ; Safari le fait après sept jours sans visite. Pour ne rien perdre, installez le site comme une application (sur iPhone, c’est ce qui la protège) ou exportez régulièrement votre progression depuis le bloc juste en dessous.'],
      ['Comment retrouver ma progression sur un autre appareil ?',
       'Depuis le bloc « Toutes vos timelines, en un fichier », juste en dessous : un fichier à exporter puis importer, un lien (ou son QR code) qui transporte votre progression sans passer par un serveur, ou la synchro avec votre propre Google Drive.'],
      ['Puis-je importer ce que j’ai déjà vu ?',
       'Oui, depuis Letterboxd pour les films et depuis Trakt pour les films et les séries, épisode par épisode. Déposez votre export dans le bloc en dessous, vérifiez la liste reconnue et validez : rien n’est coché sans votre accord.'],
      ['Quels types d’univers le site couvre-t-il ?',
       'Ceux qui ont vraiment besoin d’un guide. D’abord les franchises transmédias, dont l’histoire se partage entre plusieurs formats : jeux et comics, films et séries, séries et webséries, romans… Ensuite celles dont la chronologie est un casse-tête : multivers, voyages dans le temps, réalités ou timelines multiples. Je ne fais pas de timeline pour une saga de livres ou de films qui se suit simplement dans l’ordre : un guide n’y ajouterait rien. Pas d’animes japonais non plus : mettre Dragon Ball ou One Piece dans l’ordre ne m’intéresse pas. Mais si une franchise transmédia inclut un anime ou des mangas, je les mets, sauf s’ils ne font que réadapter une œuvre déjà au guide.'],
      ['Comment proposer une nouvelle timeline ?',
       'Votez pour la prochaine ligne parmi les candidates, ou suggérez-en une autre, depuis la case des lignes en chantier, à la fin de la liste plus haut.'],
      ['Peut-on utiliser Chronologeek hors ligne ?',
       'Oui. Installez-le depuis votre navigateur (« Ajouter à l’écran d’accueil » sur téléphone) : les timelines restent consultables sans connexion.'],
      ['Qui fait Chronologeek ?',
       'Un fan, seul, sans publicité ni revente de données. Le site est gratuit ; pour le soutenir, un bouton Ko-fi vous attend en bas de chaque page.'],
    ],
  },
  en: {
    titre: 'Frequently asked questions',
    sub: 'What people ask me most often.',
    qr: [
      ['What’s the difference between the first-watch and rewatch timelines?',
       'First watch follows the order that serves discovery best: a work set in the past that would spoil a surprise if seen too early is placed later, as a flashback, where it can be enjoyed without giving anything away. Rewatch puts everything back in its place in the story, in strict order of events, for those who already know the saga. You pick your route when you open a timeline and can switch at any time under the line map: your progress follows.'],
      ["What’s the difference between FLASHBACK and PARALLEL?",
       "A FLASHBACK is a work set earlier in the story that I place later on purpose: it is better understood, or spoils less, once you know what comes after it. A PARALLEL work happens at the same time as another one placed before it, not always the one right before: since you can’t watch both at once, the guide puts them one after the other, and its note names the one it runs alongside (“During Revenge of the Sith”). I only mark it when it helps: a story at the other end of the galaxy that changes nothing for the rest doesn’t get the label, even if it happens at the same moment. A work can be both, like Star Wars Zero Company."],
      ['What exactly does “canon” mean?',
       'A canon work is officially part of the story, as the franchise’s owners define it: what happens in it counts for what comes next. The rest (alternate versions, parodies, stories from before a reboot) can be excellent, but doesn’t count. For Star Wars, that’s the canon Lucasfilm has set since 2014, without the old “Legends” stories. When a work isn’t confirmed as canon, as with Agents of S.H.I.E.L.D. in Marvel, its card says so.'],
      ['Some media are missing. Why?',
       'Each timeline follows a chosen scope, explained in the “What’s left out” box on its page: non-canon works, adaptations of a work already in the guide (novelizations, manga), LEGO, shorts with no story. For Star Wars, novels and comics have their own page, the Deep Dive. If something is truly missing, the “Suggest a work” button at the bottom of that box sends it to me.'],
      ['I’m not happy with the things left out of a timeline. How can I fix it?',
       'Two ways, at the bottom of the “What’s left out” box. “Add a work” puts it in your own timeline, right after the work of your choice: you can check it and it counts like the others, stays on your device and goes with your export. “Suggest a work” sends me a message, as does the Contact link at the bottom of every page: I read every suggestion, and a work that belongs there joins everyone’s timeline.'],
      ['What is release order for?',
       'To watch the works in the order audiences discovered them, knowing only what they knew at each release. Every timeline offers it except DC and DC Animation, which let you follow a single one of their lines instead.'],
      ['What do “essential”, “important” and “optional” mean?',
       'The level says what the guide considers necessary to follow the saga. Essential: the heart of the story. Important: what truly enriches it. Optional: for those who want to see everything. Each page’s filters, and the settings (the gear at the top), let you show only the essentials.'],
      ['What is the difference between an exact date and a “~” date?',
       'An exact date comes from the work itself or from an official source: “19 BBY”, “2012”. The “~” sign means “around”: no source gives the exact year, so I estimate it from clues in the story (a character’s age, an event someone mentions, the works just before and after). “~2012” therefore reads “around 2012”. The work’s place in the timeline is still thought through: only the year is approximate.'],
      ['Do the timelines contain spoilers?',
       'Yes, but never by surprise: every spoiler is flagged and hidden under a fold-out panel, which you only open if you want to. Banners tell the universe’s story between two works, and each one states its level before you open it, often with the work it spoils. “No spoilers”: context that gives nothing away. “Minor spoilers”: a background event that ruins no surprise. “Major spoilers”: a turning point in the story, best kept for later if this is your first time. They only appear where the works leave a real gap, as in Star Wars and Star Trek. The rewatch and replay timelines also contain spoilers, since they are meant for people who already know the universe. If this is your first time, pick the first watch. The anti-spoiler option in the settings also hides the summary until the work is checked.'],
      ['Where is my progress stored? Can I lose it?',
       'In your browser, on your device: no account, nothing is sent to me. The downside is that a browser can erase it; Safari does after seven days without a visit. To keep it safe, install the site as an app (on iPhone, that’s what protects it) or export your progress regularly from the block just below.'],
      ['How do I get my progress on another device?',
       'From the “All your timelines, in one file” block just below: a file to export then import, a link (or its QR code) that carries your progress without going through a server, or syncing with your own Google Drive.'],
      ['Can I import what I’ve already watched?',
       'Yes, from Letterboxd for films and from Trakt for films and series, episode by episode. Drop your export in the block below, check the recognized list and confirm: nothing is checked without your approval.'],
      ['What types of universes does this website cover?',
       'The ones that really need a guide. First, transmedia franchises, whose story is spread across several formats: games and comics, movies and shows, shows and web series, novels… Then the ones whose chronology is a puzzle: multiverses, time travel, multiple realities or timelines. I don’t make timelines for a book or movie saga that simply runs in order: a guide would add nothing to it. No Japanese anime either: putting Dragon Ball or One Piece in order doesn’t interest me. But if a transmedia franchise includes an anime or manga, I add them, unless they only re-adapt a work already in the guide.'],
      ['How can I suggest a new timeline?',
       'Vote for the next line among the candidates, or suggest another one, from the lines-under-construction card at the end of the list above.'],
      ['Can I use Chronologeek offline?',
       'Yes. Install it from your browser (“Add to Home Screen” on a phone): the timelines stay available without a connection.'],
      ['Who makes Chronologeek?',
       'One fan, with no ads and no data resale. The site is free; if you’d like to support it, there’s a Ko-fi button at the bottom of every page.'],
    ],
  },
  es: {
    titre: 'Preguntas frecuentes',
    sub: 'Lo que más me preguntan.',
    qr: [
      ['¿Cuál es la diferencia entre la línea de primer visionado y la de revisionado?',
       'El primer visionado sigue el orden que mejor sirve al descubrimiento: una obra que cuenta el pasado pero arruinaría una sorpresa si se ve demasiado pronto se coloca más tarde, como flashback, donde se disfruta sin revelar nada. El revisionado devuelve todo a su lugar en la historia, en el orden estricto de los hechos, para quien ya conoce la saga. Eliges tu ruta al abrir una línea y puedes cambiarla cuando quieras bajo el plano de la línea: tu progreso te sigue.'],
      ["¿Cuál es la diferencia entre FLASHBACK y EN PARALELO?",
       "Un FLASHBACK es una obra que transcurre antes en la historia, pero que coloco más adelante a propósito: se entiende mejor, o revela menos, cuando ya conoces lo que viene después. Una obra EN PARALELO transcurre al mismo tiempo que otra colocada antes, no siempre la inmediatamente anterior: como no puedes ver las dos a la vez, la guía las pone una tras otra, y su nota nombra con cuál ocurre («Durante Revenge of the Sith»). Solo lo indico cuando sirve: una historia en la otra punta de la galaxia que no cambia nada no lleva la marca, aunque pase en el mismo momento. Una obra puede ser las dos cosas, como Star Wars Zero Company."],
      ['¿Qué significa exactamente «canon»?',
       'Una obra canon forma parte oficialmente de la historia, tal como la reconocen quienes tienen la franquicia: lo que pasa en ella cuenta para lo que viene después. El resto (versiones alternativas, parodias, historias de antes de un reinicio) puede ser excelente, pero no cuenta. En Star Wars, por ejemplo, es el canon fijado por Lucasfilm desde 2014, sin las antiguas historias «Legends». Cuando la canonicidad de una obra no está confirmada, como Agents of S.H.I.E.L.D. en Marvel, su tarjeta lo indica.'],
      ['Faltan algunos medios, ¿por qué?',
       'Cada línea sigue un alcance elegido, explicado en el recuadro «Lo que queda fuera» de su página: obras fuera del canon, adaptaciones de una obra que ya está en la guía (novelizaciones, mangas), LEGO, cortos sin historia. En Star Wars, las novelas y los cómics tienen su propia página, el Expediente. Si de verdad falta algo, el botón «Sugerir una obra», al final de ese recuadro, me lo envía.'],
      ['No me convence lo que queda fuera de una línea. ¿Cómo lo arreglo?',
       'De dos maneras, al final del recuadro «Lo que queda fuera». «Añadir una obra» la coloca en tu propia línea, justo después de la obra que elijas: se marca y se cuenta como las demás, se queda en tu dispositivo y va en tu exportación. «Sugerir una obra» me envía un mensaje, igual que el enlace Contacto al pie de cada página: leo cada propuesta, y una obra que tiene su lugar entra en la línea de todos.'],
      ['¿Para qué sirve el orden de estreno?',
       'Para ver las obras en el orden en que el público las descubrió, sabiendo solo lo que sabía en cada estreno. Todas las líneas lo ofrecen salvo DC y DC Animation, que en su lugar te dejan seguir una sola de sus líneas.'],
      ['¿Qué quieren decir «esencial», «importante» y «opcional»?',
       'El nivel dice lo que la guía considera imprescindible para seguir la saga. Esencial: el corazón de la historia. Importante: lo que de verdad la enriquece. Opcional: para quien quiere verlo todo. Los filtros de cada página, y los ajustes (la rueda dentada de arriba), te permiten mostrar solo lo esencial.'],
      ['¿Qué diferencia hay entre una fecha exacta y una fecha con «~»?',
       'Una fecha exacta la da la propia obra o una fuente oficial: «19 BBY», «2012». El signo «~» significa «hacia»: ninguna fuente da el año exacto, así que lo estimo a partir de las pistas de la historia (la edad de un personaje, un suceso mencionado, la obra anterior y la siguiente). «~2012» se lee, pues, «hacia 2012». El lugar de la obra en la línea sigue estando pensado: solo el año es aproximado.'],
      ['¿Las líneas tienen spoilers?',
       'Sí, pero nunca por sorpresa: todos los spoilers están señalados y ocultos bajo un panel desplegable, que solo abres si quieres. Unos paneles cuentan la historia del universo entre dos obras, y cada uno anuncia su nivel antes de abrirse, a menudo con la obra que revela. «Sin spoilers»: contexto que no revela nada. «Spoilers menores»: un acontecimiento de fondo que no arruina ninguna sorpresa. «Spoilers mayores»: un punto de inflexión de la historia, mejor para después si es tu primera vez. Solo aparecen donde las obras dejan un verdadero hueco, como en Star Wars y Star Trek. Las líneas para volver a ver o volver a jugar también contienen spoilers, porque están pensadas para quien ya conoce el universo. Si es tu primera vez, elige el primer visionado. La opción antispoilers de los ajustes oculta además el resumen hasta que marcas la obra.'],
      ['¿Dónde se guarda mi progreso? ¿Puedo perderlo?',
       'En tu navegador, en tu dispositivo: sin cuenta, no se me envía nada. La contrapartida es que un navegador puede borrarlo; Safari lo hace tras siete días sin visitas. Para no perder nada, instala el sitio como una app (en iPhone es lo que lo protege) o exporta tu progreso con regularidad desde el bloque de abajo.'],
      ['¿Cómo recupero mi progreso en otro dispositivo?',
       'Desde el bloque «Todas tus cronologías, en un archivo», justo debajo: un archivo para exportar e importar, un enlace (o su código QR) que lleva tu progreso sin pasar por un servidor, o la sincronización con tu propio Google Drive.'],
      ['¿Puedo importar lo que ya he visto?',
       'Sí, desde Letterboxd para las películas y desde Trakt para películas y series, episodio a episodio. Suelta tu exportación en el bloque de abajo, revisa la lista reconocida y confirma: no se marca nada sin tu permiso.'],
      ['¿Qué tipos de universos cubre el sitio?',
       'Los que de verdad necesitan una guía. Primero, las franquicias transmedia, cuya historia se reparte entre varios formatos: juegos y cómics, películas y series, series y webseries, novelas… Después, las que tienen una cronología que es un rompecabezas: multiversos, viajes en el tiempo, realidades o líneas temporales múltiples. No hago líneas para una saga de libros o de películas que simplemente se sigue en orden: una guía no le aportaría nada. Tampoco anime japonés: poner Dragon Ball o One Piece en orden no me interesa. Pero si una franquicia transmedia incluye un anime o mangas, los pongo, salvo que solo readapten una obra que ya está en la guía.'],
      ['¿Cómo propongo una nueva línea?',
       'Vota por la próxima línea entre las candidatas, o sugiere otra, desde la tarjeta de líneas en obras, al final de la lista de arriba.'],
      ['¿Puedo usar Chronologeek sin conexión?',
       'Sí. Instálalo desde tu navegador («Añadir a pantalla de inicio» en el móvil): las líneas se pueden consultar sin conexión.'],
      ['¿Quién hace Chronologeek?',
       'Un fan, solo, sin publicidad ni venta de datos. El sitio es gratuito; si quieres apoyarlo, tienes un botón de Ko-fi al pie de cada página.'],
    ],
  },
  pt: {
    titre: 'Perguntas frequentes',
    sub: 'O que mais me perguntam.',
    qr: [
      ['Qual é a diferença entre a linha de primeira vez e a de revisão?',
       'A primeira vez segue a ordem que melhor serve à descoberta: uma obra que conta o passado mas estragaria uma surpresa se vista cedo demais é colocada mais tarde, como flashback, onde pode ser aproveitada sem revelar nada. A revisão coloca tudo de volta no seu lugar na história, na ordem estrita dos acontecimentos, para quem já conhece a saga. Você escolhe sua rota ao abrir uma linha e pode trocar quando quiser, sob o mapa da linha: seu progresso acompanha.'],
      ["Qual é a diferença entre FLASHBACK e EM PARALELO?",
       "Um FLASHBACK é uma obra que se passa antes na história, mas que eu coloco mais adiante de propósito: ela é mais bem entendida, ou revela menos, quando você já conhece o que vem depois. Uma obra EM PARALELO se passa ao mesmo tempo que outra colocada antes, nem sempre a imediatamente anterior: como você não pode assistir às duas ao mesmo tempo, o guia as coloca uma depois da outra, e a nota dela diz junto de qual ela acontece (“Durante Revenge of the Sith”). Eu só indico isso quando ajuda: uma história do outro lado da galáxia, sem impacto no resto, não recebe a marca, mesmo acontecendo no mesmo momento. Uma obra pode ser as duas coisas, como Star Wars Zero Company."],
      ['O que significa exatamente “cânone”?',
       'Uma obra canônica faz parte oficialmente da história, como reconhecem os donos da franquia: o que acontece nela conta para o que vem depois. O resto (versões alternativas, paródias, histórias de antes de um reboot) pode ser excelente, mas não conta. Em Star Wars, por exemplo, é o cânone definido pela Lucasfilm desde 2014, sem as antigas histórias “Legends”. Quando a canonicidade de uma obra não é confirmada, como Agents of S.H.I.E.L.D. na Marvel, o card dela avisa.'],
      ['Faltam algumas mídias. Por quê?',
       'Cada linha segue um escopo escolhido, explicado no quadro “O que ficou de fora” da sua página: obras fora do cânone, adaptações de uma obra que já está no guia (novelizações, mangás), LEGO, curtas sem história. Em Star Wars, os livros e quadrinhos têm sua própria página, o Dossiê. Se algo realmente faltar, o botão “Sugerir uma obra”, no fim desse quadro, envia para mim.'],
      ['Não gostei do que ficou de fora de uma linha. Como resolver?',
       'De dois jeitos, no fim do quadro “O que ficou de fora”. “Adicionar uma obra” coloca a obra na sua própria linha, logo depois da obra que você escolher: ela pode ser marcada e conta como as outras, fica no seu aparelho e vai junto na sua exportação. “Sugerir uma obra” me envia uma mensagem, assim como o link Contato no rodapé de cada página: eu leio cada sugestão, e uma obra que tem seu lugar entra na linha de todo mundo.'],
      ['Para que serve a ordem de lançamento?',
       'Para ver as obras na ordem em que o público as descobriu, sabendo só o que ele sabia a cada lançamento. Todas as linhas oferecem essa ordem, exceto DC e DC Animation, que em vez disso deixam você seguir só uma das suas linhas.'],
      ['O que querem dizer “essencial”, “importante” e “opcional”?',
       'O nível diz o que o guia considera indispensável para acompanhar a saga. Essencial: o coração da história. Importante: o que realmente a enriquece. Opcional: para quem quer ver tudo. Os filtros de cada página, e as configurações (a engrenagem no topo), permitem mostrar só o essencial.'],
      ['Qual é a diferença entre uma data exata e uma data com “~”?',
       'Uma data exata vem da própria obra ou de uma fonte oficial: “19 BBY”, “2012”. O sinal “~” significa “por volta de”: nenhuma fonte dá o ano exato, então eu o estimo pelas pistas da história (a idade de um personagem, um acontecimento citado, a obra anterior e a seguinte). “~2012” se lê, portanto, “por volta de 2012”. O lugar da obra na linha continua sendo pensado: só o ano é aproximado.'],
      ['As linhas têm spoilers?',
       'Sim, mas nunca de surpresa: todos os spoilers são sinalizados e ficam escondidos em um painel que se abre, e você só abre se quiser. Alguns painéis contam a história do universo entre duas obras, e cada um avisa o nível antes de ser aberto, muitas vezes com a obra que revela. “Sem spoilers”: contexto que não revela nada. “Spoilers leves”: um acontecimento de fundo que não estraga nenhuma surpresa. “Spoilers pesados”: uma virada da história, melhor deixar para depois se for a sua primeira vez. Eles só aparecem onde as obras deixam uma verdadeira lacuna, como em Star Wars e Star Trek. As linhas para rever ou rejogar também têm spoilers, já que são feitas para quem já conhece o universo. Se for a sua primeira vez, escolha “Primeira vez” ao abrir a linha. A opção antispoiler das configurações também esconde o resumo enquanto a obra não for marcada.'],
      ['Onde meu progresso fica salvo? Posso perdê-lo?',
       'No seu navegador, no seu aparelho: sem conta, nada é enviado para mim. O outro lado é que um navegador pode apagá-lo; o Safari faz isso após sete dias sem visita. Para não perder nada, instale o site como um app (no iPhone, é o que o protege) ou exporte seu progresso regularmente pelo bloco logo abaixo.'],
      ['Como recupero meu progresso em outro aparelho?',
       'Pelo bloco “Todas as suas cronologias, em um arquivo”, logo abaixo: um arquivo para exportar e importar, um link (ou o QR code dele) que leva seu progresso sem passar por um servidor, ou a sincronização com o seu próprio Google Drive.'],
      ['Posso importar o que já assisti?',
       'Sim, do Letterboxd para os filmes e do Trakt para filmes e séries, episódio por episódio. Solte sua exportação no bloco abaixo, confira a lista reconhecida e confirme: nada é marcado sem a sua aprovação.'],
      ['Que tipos de universo o site cobre?',
       'Os que realmente precisam de um guia. Primeiro, as franquias transmídia, cuja história se divide entre vários formatos: jogos e quadrinhos, filmes e séries, séries e webséries, romances… Depois, as que têm uma cronologia que é um quebra-cabeça: multiversos, viagens no tempo, realidades ou linhas do tempo múltiplas. Não faço linhas para uma saga de livros ou de filmes que simplesmente segue em ordem: um guia não acrescentaria nada. Também não faço animes japoneses: colocar Dragon Ball ou One Piece em ordem não me interessa. Mas, se uma franquia transmídia inclui um anime ou mangás, eu os coloco, a não ser que só readaptem uma obra que já está no guia.'],
      ['Como sugiro uma nova linha?',
       'Vote na próxima linha entre as candidatas, ou sugira outra, pelo card das linhas em obras, no fim da lista acima.'],
      ['Posso usar o Chronologeek offline?',
       'Sim. Instale pelo navegador (“Adicionar à tela inicial” no celular): as linhas continuam disponíveis sem conexão.'],
      ['Quem faz o Chronologeek?',
       'Um fã, sozinho, sem anúncios e sem venda de dados. O site é gratuito; se quiser apoiar, há um botão do Ko-fi no rodapé de cada página.'],
    ],
  },
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const FAQ_ANCRE = '<section class="duo">';

// Le dessin est dans `_proto/cinema/accueil.css`.
export function faqAccueil(langue) {
  const t = TEXTE[langue];
  const html = `<section class="lines cg-faq" id="faq"><div class="wrap">
  <h2>${esc(t.titre)}</h2>
  <p class="sub">${esc(t.sub)}</p>
  <div class="faq-l">
${t.qr.map(([q, r]) => `    <details><summary>${esc(q).replace(/ ([:?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')}</summary><p>${esc(r)}</p></details>`).join('\n')}
  </div>
</div></section>
`;
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: t.qr.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })) };
  return { html, ld: `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` };
}
