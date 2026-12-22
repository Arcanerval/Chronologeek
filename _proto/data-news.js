/* ═══ LE JOURNAL DE CHRONOLOGEEK ═════════════════════════════════════
   Le contenu de la page Nouveautés, sorti du HTML pour qu'un ajout de
   média soit une ligne à écrire, pas une balise à retrouver.

   TEXTES : repris de fr/nouveautes.html mot pour mot. La prose de Niko
   dit « <strong>Titre</strong> — la suite de la phrase » ; ici le titre
   et la suite sont deux champs, donc la suite reçoit sa majuscule
   initiale et perd le tiret de liaison. C'est la seule retouche, et
   `verif-textes.py` la contrôle : il compare chaque `txt` à la source,
   première lettre remise en minuscule.

   DÉNORMALISÉ VOLONTAIREMENT. Le journal ne va pas chercher le titre ni
   la vignette dans data.js / data-mcu.js / data-dc.js : ce serait 180 Ko
   pour une page de journal, et surtout un journal est un instantané. Si
   une entrée est renommée ou déplacée dans six mois, la ligne du journal
   doit garder ce qu'elle disait ce jour-là.

   nat   "media" un média ajouté à une timeline ou à un Dossier
         "site"  une timeline, un Dossier, une fonctionnalité
   uni   sw | mcu | dc | avatar | startrek | twd | dragonage |
         assassinscreed | dcanimation | jurassic | witcher |
         residentevil | bladerunner | monsterverse | borderlands | zelda | godofwar | avp | pokemon, ou "" si le changement ne vise pas un univers
   kind  la clé de type, pour le badge et son encre (voir KIND dans la page)
   meta  la date in-universe, telle qu'elle s'affiche dans la timeline
   img   la vignette, au format 16/9 comme les visuels d'entrée des
         timelines — l'image est vue telle qu'elle a été composée. Les
         romans et les comics du Dossier n'en ont pas : la carte reprend
         alors la bannière du Dossier de leur univers (table DOSS dans la
         page), et à défaut pose un aplat dans l'encre du type.
   href  où va la carte. L'ancre de l'entrée pour un média, la page pour
         le reste. "" quand la cible n'existe pas encore dans le proto.
   vo    le média n'est pas disponible en français.
*/
window.CG_NEWS = {
  months: [

    /* Le plus récent en haut : un journal se lit par le début, et la
       vedette du premier écran reprend simplement cette première ligne. */
    { key:"2026-12", label:"Décembre 2026", items:[
      { nat:"media", uni:"witcher", kind:"comic",
        title:"The Voice of Reason", meta:"1253 p.R.", vo:true,
        txt:"Ajouté à la timeline The Witcher, côté CD Projekt Red — le comic, "+
            "en 1253, juste après The Witcher. Il est inclus dans l'album "+
            "The Witcher : The Last Wish – The Complete Collection.",
        img:"/images/thewitchervoiceofreasoncomic.webp",
        href:"e-witcher.html#wc-voice", cta:"Voir dans la timeline" },
      { nat:"site", uni:"pokemon", kind:"timeline",
        title:"Nouvelle timeline : Pokémon",
        txt:"Les jeux, les DLC et les séries web dans l'ordre chronologique "+
            "— 48 œuvres, trois timelines : classique, moderne et des remakes.",
        img:"/images/pokemontimeline.webp",
        href:"e-pokemon.html", cta:"Ouvrir la timeline" },
      { nat:"media", uni:"mcu", kind:"film",
        title:"Avengers : Doomsday", meta:"2028",
        txt:"Ajouté à la toute fin de la timeline Marvel, fin 2028, juste "+
            "après les scènes post-crédits d'Avengers : Endgame Encore.",
        img:"/images/avengersdoomsday.webp",
        href:"e-marvel.html#mcu-doom", cta:"Voir dans la timeline" },

      { nat:"site", uni:"avp", kind:"timeline",
        title:"Nouvelle timeline : Alien / Predator",
        txt:"Les films, la série, les jeux, les romans et les comics dans "+
            "l'ordre chronologique — 119 œuvres, trois timelines : Alien, Predator et Alien vs. Predator.",
        img:"/images/alienpredatortimeline.webp",
        href:"e-avp.html", cta:"Ouvrir la timeline" },
      { nat:"site", uni:"godofwar", kind:"timeline",
        title:"Nouvelle timeline : God of War",
        txt:"Les jeux, le DLC, les comics, le livre et les vidéos dans "+
            "l'ordre chronologique — 17 œuvres, de Sparte à Midgard.",
        img:"/images/gowtimeline.webp",
        href:"e-godofwar.html", cta:"Ouvrir la timeline" },
    ]},

    { key:"2026-11", label:"Novembre 2026", items:[
      { nat:"media", uni:"bladerunner", kind:"serie",
        title:"Blade Runner 2099", meta:"2099",
        txt:"Ajouté à la fin de la timeline Blade Runner, en 2099 : la série "+
            "ouvre une quatrième ère, l’ère des réplicants.",
        img:"/images/bladerunner2099.webp",
        href:"e-bladerunner.html#br-2099", cta:"Voir dans la timeline" },

      { nat:"site", uni:"zelda", kind:"timeline",
        title:"Nouvelle timeline : The Legend of Zelda",
        txt:"Tous les jeux à histoire dans l'ordre chronologique — "+
            "22 jeux, une chronologie qui se sépare en trois puis se rejoint.",
        img:"/images/zelda.webp",
        href:"e-zelda.html", cta:"Ouvrir la timeline" },

      { nat:"site", uni:"borderlands", kind:"timeline",
        title:"Nouvelle timeline : Borderlands",
        txt:"Les jeux, les DLC, les vidéos, le roman et le comic dans "+
            "l'ordre chronologique — 35 œuvres, de Borderlands à Borderlands 4.",
        img:"/images/borderlands.webp",
        href:"e-borderlands.html", cta:"Ouvrir la timeline" },

      { nat:"media", uni:"mcu", kind:"video",
        title:"Scène pré-générique (Peggy & Steve) et scènes post-crédits Avengers : Endgame Encore", meta:"2028",
        txt:"Ajouté à la toute fin de la timeline Marvel : la scène pré-générique "+
            "et les deux scènes post-crédits de la réédition, avant Avengers : Doomsday.",
        img:"/images/endgameencore.webp",
        href:"e-marvel.html#mcu-egenc", cta:"Voir dans la timeline" },

      { nat:"site", uni:"monsterverse", kind:"timeline",
        title:"Nouvelle timeline : Monsterverse",
        txt:"Les films, les séries Monarch et Skull Island, les comics et le "+
            "jeu dans l'ordre chronologique — 18 œuvres, de Kong : Skull "+
            "Island en 1973 à Godzilla x Kong : Le Nouvel Empire.",
        img:"/images/monsterverse.webp",
        href:"e-monsterverse.html", cta:"Ouvrir la timeline" },
    ]},

    { key:"2026-10", label:"Octobre 2026", items:[
      { nat:"media", uni:"sw", kind:"comic",
        title:"Rogue One : Dark Vador", meta:"1 BBY", vo:true,
        txt:"Ajouté au Dossier Star Wars — le comic, en 1 BBY, juste après "+
            "Rogue One : Chirrut & Baze et juste avant le film.",
        href:"e-dossier-star-wars.html#1-bby-rogue-one-darth-vader",
        cta:"Voir dans le Dossier" },


      { nat:"media", uni:"dc", kind:"film",
        title:"Clayface", meta:"~202X",
        txt:"Ajouté à la timeline DC, dans le DCU, juste avant "+
            "Creature Commandos.",
        img:"/images/clayface.webp",
        href:"e-dc.html#dcu-clayface", cta:"Voir dans la timeline" },

      { nat:"media", uni:"sw", kind:"comic",
        title:"The Mandalorian and Grogu : Nightmare on Nevarro", meta:"9 ABY", vo:true,
        txt:"Ajouté au Dossier Star Wars — le comic, en 9 ABY, juste après "+
            "The Mandalorian and Grogu : Danger in the Dark, dont il est la suite.",
        href:"e-dossier-star-wars.html#9-aby-the-mandalorian-and-grogu-nightmare-on-nevarro",
        cta:"Voir dans le Dossier" },

      { nat:"media", uni:"mcu", kind:"serie",
        title:"VisionQuest", meta:"2028",
        txt:"Ajouté à la timeline Marvel, en mai 2028, juste après "+
            "The Punisher : One Last Kill.",
        img:"/images/visionquest.webp",
        href:"e-marvel.html#mcu-vq", cta:"Voir dans la timeline" },

      { nat:"media", uni:"sw", kind:"comic",
        title:"Rogue One : Chirrut & Baze", meta:"1 BBY", vo:true,
        txt:"Ajouté au Dossier Star Wars — le comic, en 1 BBY, juste après "+
            "Rogue One : Cassian Andor et juste avant le film.",
        href:"e-dossier-star-wars.html#1-bby-rogue-one-chirrut-baze",
        cta:"Voir dans le Dossier" },

      { nat:"site", uni:"bladerunner", kind:"timeline",
        title:"Nouvelle timeline : Blade Runner",
        txt:"Les deux films, les trois courts métrages, la série Black "+
            "Lotus et les comics dans l'ordre chronologique — 16 œuvres, "+
            "de Blade Runner : Origins en 2009 à Blade Runner 2049.",
        img:"/images/bladerunnertimeline.webp",
        href:"e-bladerunner.html", cta:"Ouvrir la timeline" },

      { nat:"media", uni:"avatar", kind:"anime",
        title:"Avatar : Les Sept Refuges", meta:"399 AG",
        txt:"Ajouté à la fin de la timeline Avatar Legends, en 399 AG, dans "+
            "une nouvelle ère : l'ère de Pavi & Nisha.",
        img:"/images/sevenhavens.webp",
        href:"e-avatar.html#avt-seven-havens-s1",
        cta:"Voir dans la timeline" },

      { nat:"media", uni:"sw", kind:"jeu",
        title:"Star Wars : Galactic Racer", meta:"5-10 ABY",
        txt:"Ajouté à la timeline Star Wars, en 5-10 ABY, juste avant "+
            "The Mandalorian.",
        img:"/images/galacticracer.webp",
        href:"e-starwars.html#sw-galacticracer",
        cta:"Voir dans la timeline" }

    ]},

    { key:"2026-09", label:"Septembre 2026", items:[

      { nat:"site", uni:"residentevil", kind:"timeline",
        title:"Nouvelle timeline : Resident Evil",
        txt:"Les jeux, les films d'animation et les mangas dans l'ordre "+
            "chronologique — 30 œuvres, de l'épidémie de Raccoon City en "+
            "1998 à Shadows of Rose en 2037.",
        img:"/images/residentevil.webp",
        href:"e-residentevil.html", cta:"Ouvrir la timeline" },

      { nat:"site", uni:"witcher", kind:"timeline",
        title:"Nouvelle timeline : The Witcher",
        txt:"Les livres de Sapkowski et les jeux et comics de CD Projekt "+
            "RED, en deux colonnes côte à côte — 54 œuvres, du Chemin sans "+
            "retour à Blood Stone.",
        href:"e-witcher.html", cta:"Ouvrir la timeline" },

      { nat:"media", uni:"sw", kind:"roman",
        title:"Reign of the Empire : Edge of the Abyss", meta:"6 BBY", vo:true,
        txt:"Ajouté au Dossier Star Wars — le roman, en 6 BBY, à la fin de "+
            "l'ère de l'Empire, juste avant l'ère de la Rébellion.",
        href:"e-dossier-star-wars.html#6-bby-reign-of-the-empire-edge-of-the-abyss",
        cta:"Voir dans le Dossier" },

      { nat:"site", uni:"jurassic", kind:"timeline",
        title:"Nouvelle timeline : Jurassic World",
        txt:"De Jurassic Park à Renaissance — les sept films, les deux "+
            "séries animées, trois romans et un court métrage, en première "+
            "vision comme en revisionnage.",
        href:"e-jurassic.html", cta:"Ouvrir la timeline" },

      { nat:"media", uni:"avatar", kind:"comic",
        title:"Jet : Rebels and Rhinos", meta:"~95 AG", vo:true,
        txt:"Ajouté à la timeline Avatar Legends, en ~95 AG, juste après "+
            "la Saison 2 Épisode 17 du Dernier Maître de l'Air.",
        img:"/images/jet.webp",
        href:"e-avatar.html#avt-jet-rebels-and-rhinos",
        cta:"Voir dans la timeline" },

      { nat:"site", uni:"dcanimation", kind:"timeline",
        title:"Nouvelle timeline : DC Animation",
        txt:"80 entrées, du DCAU au DCAMU et à l'Arkhamverse — les séries "+
            "animées, les films animés et les jeux dans un seul fil.",
        href:"e-dcanimation.html", cta:"Ouvrir la timeline" },

      { nat:"media", uni:"sw", kind:"jeunesse",
        title:"Hiding from the Dark", meta:"~0-4 ABY", vo:true,
        txt:"Ajouté au Dossier Star Wars — le roman jeune adulte, en "+
            "~0-4 ABY, juste après Battlefront II : L'Escouade Inferno.",
        href:"e-dossier-star-wars.html#0-4-aby-hiding-from-the-dark",
        cta:"Voir dans le Dossier" }

    ]},

    { key:"2026-08", label:"Août 2026", items:[

      { nat:"media", uni:"sw", kind:"jeu",
        title:"Star Wars Zero Company", meta:"19-18 BBY",
        txt:"Ajouté à la timeline Star Wars, en 19-18 BBY, juste après "+
            "Star Wars Jedi : Fallen Order.",
        img:"/images/zerocompany.webp",
        href:"e-starwars.html#sw-zerocompany",
        cta:"Voir dans la timeline" },

      { nat:"media", uni:"dragonage", kind:"jeu",
        title:"Dragon Age: The Last Court", meta:"9:41", vo:true,
        txt:"Ajouté à la timeline Dragon Age, en 9:41, juste après "+
            "Last Flight.",
        img:"/images/thelastcourt.webp",
        href:"e-dragonage.html#da-lastcourt-1",
        cta:"Voir dans la timeline" },

      { nat:"media", uni:"avatar", kind:"comic",
        title:"Masters of the Elements Vol.1 : Off Duty", meta:"290 BG", vo:true,
        txt:"Ajouté à la timeline Avatar Legends, en 290 BG, juste après "+
            "The Shadow of Kyoshi.",
        img:"/images/mastersoftheelements.webp",
        href:"e-avatar.html#avt-masters-of-the-elements-off-duty",
        cta:"Voir dans la timeline" },

      { nat:"site", uni:"assassinscreed", kind:"timeline",
        title:"Nouvelle timeline : Assassin’s Creed",
        txt:"111 entrées, d'Altaïr à l'Animus Hub — les jeux et leurs DLC, "+
            "les romans, les comics et les courts métrages dans un seul fil.",
        href:"e-assassinscreed.html", cta:"Ouvrir la timeline" },

      { nat:"site", uni:"dragonage", kind:"timeline",
        title:"Nouvelle timeline : Dragon Age",
        txt:"43 entrées, du Trône Volé au Veilguard — les jeux et leurs DLC, "+
            "les romans, les comics et les séries dans un seul fil.",
        href:"e-dragonage.html", cta:"Ouvrir la timeline" },

      { nat:"media", uni:"dc", kind:"serie",
        title:"Lanterns", meta:"2016-2026",
        txt:"Ajoutée à la timeline DC, à la suite de Supergirl.",
        img:"https://image.tmdb.org/t/p/w500/mdbWfpbWhvxgG3k5MHpo90UgAUe.jpg",
        href:"e-dc.html#dcu-lanterns", cta:"Voir dans la timeline" },

      { nat:"site", uni:"twd", kind:"timeline",
        title:"Nouvelle timeline : The Walking Dead",
        txt:"45 entrées, de l'épidémie de Los Angeles à New York — les sept "+
            "séries et les huit webséries dans un seul fil.",
        href:"e-twd.html", cta:"Ouvrir la timeline" },

      { nat:"media", uni:"sw", kind:"comic",
        title:"The Fall of Kylo Ren 1-5", meta:"34 ABY", vo:true,
        txt:"Ajouté au Dossier Star Wars — le comic, en 34 ABY, juste après "+
            "L'Héritage de Vador.",
        href:"e-dossier-star-wars.html#34-aby-the-fall-of-kylo-ren-1-5",
        cta:"Voir dans le Dossier" },

      { nat:"site", uni:"startrek", kind:"timeline",
        title:"Nouvelle timeline : Star Trek",
        txt:"248 entrées, du 21e au 43e siècle — séries, films, animés et "+
            "Short Treks dans un seul fil.",
        href:"e-startrek.html", cta:"Ouvrir la timeline" }

    ]},

    { key:"2026-07", label:"Juillet 2026", items:[

      { nat:"media", uni:"mcu", kind:"film",
        title:"Spider-Man : Brand New Day", meta:"2028",
        txt:"Ajouté à la timeline Marvel, en 2028, juste après "+
            "The Punisher : One Last Kill.",
        img:"/images/brandnewday.webp",
        href:"e-marvel.html#mcu-smbnd", cta:"Voir dans la timeline" },

      { nat:"media", uni:"sw", kind:"roman",
        title:"Legacy", meta:"34 ABY", vo:true,
        txt:"Ajouté au Dossier Star Wars — le nouveau roman, en 34 ABY, "+
            "juste avant Le Prix de la Liberté.",
        href:"e-dossier-star-wars.html#34-aby-legacy", cta:"Voir dans le Dossier" },

      { nat:"media", uni:"dc", kind:"film",
        title:"Supergirl (2026)", meta:"2026",
        txt:"Ajoutée à la timeline DC, à la suite du DCU.",
        img:"https://image.tmdb.org/t/p/w500/4X2YSe8PaYbsBqX3TDmmIU4vOju.jpg",
        href:"e-dc.html#dcu-supergirl", cta:"Voir dans la timeline" },

      { nat:"site", uni:"sw", kind:"dossier",
        title:"Nouveau Dossier : romans & comics Star Wars",
        txt:"533 entrées dans l'ordre de lecture, avec 63 repères à l'écran "+
            "pour situer les films et les séries.",
        href:"e-dossier-star-wars.html", cta:"Ouvrir le Dossier" },

      { nat:"site", uni:"avatar", kind:"timeline",
        title:"Nouvelle timeline : Avatar Legends",
        txt:"69 entrées, des romans de Yangchen, Kyoshi et Roku jusqu'à l'ère "+
            "de Korra. Épisodes, comics et romans dans l'ordre chronologique, "+
            "avec la disponibilité VF/VO de chaque média.",
        href:"e-avatar.html", cta:"Ouvrir la timeline" }

    ]},

    { key:"2026-06", label:"Juin 2026", items:[

      { nat:"site", uni:"dc", kind:"timeline",
        title:"Nouvelle timeline : DC Multivers",
        txt:"Le guide complet Elseworlds · Arrowverse · DCEU · DCU, avec "+
            "l'événement majeur sans spoil.",
        href:"e-dc.html", cta:"Ouvrir la timeline" }

    ]},

    /* Le fond du journal : ce qui existait avant qu'on le tienne. Pas de
       mois, donc toujours au bout, et toujours dans le dépliant. */
    { key:"", label:"Et avant ça", items:[

      { nat:"site", uni:"sw", kind:"timeline",
        title:"Timeline Star Wars",
        txt:"Films, séries et jeux, canon et à jour.",
        href:"e-starwars.html", cta:"Ouvrir la timeline" },

      { nat:"site", uni:"mcu", kind:"timeline",
        title:"Timeline Marvel — MCU",
        txt:"L'ordre chronologique intégral, sagas et séries incluses.",
        href:"e-marvel.html", cta:"Ouvrir la timeline" }

    ]}

  ]
};
