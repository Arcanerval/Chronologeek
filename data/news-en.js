/* Version anglaise de data-news.js — produite par traduire.mjs.
   Chaque titre et chaque phrase vient mot pour mot de whats-new.html,
   apparie par rang dans <ol class="log">. Le journal decoupe
   « <strong>Titre</strong> — la suite » en deux champs : la suite perd
   son tiret et prend la majuscule, des deux cotes de la meme facon.
   Ne pas editer a la main : relancer le script. */
window.CG_NEWS = {
  months: [
    { key:"2026-12", label:"December 2026", items:[
      {"nat":"media","uni":"witcher","kind":"comic","title":"The Voice of Reason","meta":"1253 p.R.","vo":true,"txt":"Added to The Witcher timeline, on the CD Projekt Red side — the comic, in 1253, right after The Witcher. It is included in The Witcher: The Last Wish – The Complete Collection.","img":"/images/thewitchervoiceofreasoncomic.webp","href":"/witcher#wc-voice","cta":"See in the timeline"},
      {"nat":"site","uni":"pokemon","kind":"timeline","title":"New timeline: Pokémon","txt":"The games, the DLC and the web series in chronological order — 48 works, three timelines: Classic, Modern and Remake.","img":"/images/pokemontimeline.webp","href":"/pokemon","cta":"Open the timeline"},
      {"nat":"media","uni":"mcu","kind":"film","title":"Avengers: Doomsday","meta":"2028","txt":"Added at the very end of the Marvel timeline, at the end of 2028, right after the post-credits scenes of Avengers: Endgame Encore.","img":"/images/avengersdoomsday.webp","href":"/marvel#mcu-doom","cta":"See in the timeline"},
      {"nat":"site","uni":"avp","kind":"timeline","title":"New timeline: Alien / Predator","txt":"The movies, the TV show, the games, the novels and the comics in chronological order — 119 works, three timelines: Alien, Predator and Alien vs. Predator.","img":"/images/alienpredatortimeline.webp","href":"/alienpredator","cta":"Open the timeline"},
      {"nat":"site","uni":"godofwar","kind":"timeline","title":"New timeline: God of War","txt":"The games, the DLC, the comics, the book and the videos in chronological order — 17 works, from Sparta to Midgard.","img":"/images/gowtimeline.webp","href":"/godofwar","cta":"Open the timeline"}
    ]},
    { key:"2026-11", label:"November 2026", items:[
      {"nat":"media","uni":"bladerunner","kind":"serie","title":"Blade Runner 2099","meta":"2099","txt":"Added at the end of the Blade Runner timeline, in 2099: the series opens a fourth era, The Replicants Era.","img":"/images/bladerunner2099.webp","href":"/bladerunner#br-2099","cta":"See in the timeline"},
      {"nat":"site","uni":"zelda","kind":"timeline","title":"New timeline: The Legend of Zelda","txt":"Every story game in chronological order — 22 games, one timeline that splits in three and comes back together.","img":"/images/zelda.webp","href":"/zelda","cta":"Open the timeline"},
      {"nat":"site","uni":"borderlands","kind":"timeline","title":"New timeline: Borderlands","txt":"The games, the DLC, the videos, the novel and the comic in chronological order — 35 works, from Borderlands to Borderlands 4.","img":"/images/borderlands.webp","href":"/borderlands","cta":"Open the timeline"},
      {"nat":"media","uni":"mcu","kind":"video","title":"Avengers: Endgame Encore — Pre-Credits Scene (Peggy & Steve) + Both Post-Credits Scenes","meta":"2028","txt":"Added at the very end of the Marvel timeline: the pre-credits scene and both post-credits scenes of the re-release, before Avengers: Doomsday.","img":"/images/endgameencore.webp","href":"/marvel#mcu-egenc","cta":"See in the timeline"},
      {"nat":"site","uni":"monsterverse","kind":"timeline","title":"New timeline: Monsterverse","txt":"The movies, the Monarch and Skull Island shows, the comics and the game in chronological order — 18 works, from Kong: Skull Island in 1973 to Godzilla x Kong: The New Empire.","img":"/images/monsterverse.webp","href":"/monsterverse","cta":"Open the timeline"}
    ]},
    { key:"2026-10", label:"October 2026", items:[
      {"nat":"media","uni":"sw","kind":"comic","title":"Rogue One: Darth Vader","meta":"1 BBY","vo":true,"txt":"Added to the Star Wars Deep Dive — the comic, in 1 BBY, just after Rogue One: Chirrut & Baze and just before the movie.","href":"/deep-dives/star-wars#1-bby-rogue-one-darth-vader","cta":"See in the Deep Dive"},
      {"nat":"media","uni":"dc","kind":"film","title":"Clayface","meta":"~202X","txt":"Added to the DC timeline, in the DCU, right before Creature Commandos.","img":"/images/clayface.webp","href":"/dc#dcu-clayface","cta":"See in the timeline"},
      {"nat":"media","uni":"sw","kind":"comic","title":"The Mandalorian and Grogu: Nightmare on Nevarro","meta":"9 ABY","vo":true,"txt":"Added to the Star Wars Deep Dive — the comic, in 9 ABY, just after The Mandalorian and Grogu: Danger in the Dark, its sequel.","href":"/deep-dives/star-wars#9-aby-the-mandalorian-and-grogu-nightmare-on-nevarro","cta":"See in the Deep Dive"},
      {"nat":"media","uni":"mcu","kind":"serie","title":"VisionQuest","meta":"2028","txt":"Added to the Marvel timeline, in May 2028, right after The Punisher: One Last Kill.","img":"/images/visionquest.webp","href":"/marvel#mcu-vq","cta":"See in the timeline"},
      {"nat":"media","uni":"sw","kind":"comic","title":"Rogue One: Chirrut & Baze","meta":"1 BBY","vo":true,"txt":"Added to the Star Wars Deep Dive — the comic, in 1 BBY, just after Rogue One: Cassian Andor and just before the movie.","href":"/deep-dives/star-wars#1-bby-rogue-one-chirrut-baze","cta":"See in the Deep Dive"},
      {"nat":"site","uni":"bladerunner","kind":"timeline","title":"New timeline: Blade Runner","txt":"The two movies, the three shorts, the Black Lotus show and the comics in chronological order — 16 works, from Blade Runner: Origins in 2009 to Blade Runner 2049.","img":"/images/bladerunnertimeline.webp","href":"/bladerunner","cta":"Open the timeline"},
      {"nat":"media","uni":"avatar","kind":"anime","title":"Avatar: Seven Havens","meta":"399 AG","txt":"Added at the end of the Avatar Legends timeline, in 399 AG, in a new era: the Pavi & Nisha Era.","img":"/images/sevenhavens.webp","href":"/avatar#avt-seven-havens-s1","cta":"See in the timeline"},
      {"nat":"media","uni":"sw","kind":"jeu","title":"Star Wars: Galactic Racer","meta":"5-10 ABY","txt":"Added to the Star Wars timeline, in 5-10 ABY, just before The Mandalorian.","img":"/images/galacticracer.webp","href":"/starwars#sw-galacticracer","cta":"See in the timeline"}
    ]},
    { key:"2026-09", label:"September 2026", items:[
      {"nat":"site","uni":"residentevil","kind":"timeline","title":"New timeline: Resident Evil","txt":"The games, the animated movies and the mangas in chronological order — 30 works, from the Raccoon City outbreak in 1998 to Shadows of Rose in 2037.","img":"/images/residentevil.webp","href":"/residentevil","cta":"Open the timeline"},
      {"nat":"site","uni":"witcher","kind":"timeline","title":"New timeline: The Witcher","txt":"Sapkowski's books and CD Projekt RED's games and comics, in two columns side by side — 54 works, from The Road of No Return to Blood Stone.","href":"/witcher","cta":"Open the timeline"},
      {"nat":"media","uni":"sw","kind":"roman","title":"Reign of the Empire: Edge of the Abyss","meta":"6 BBY","vo":true,"txt":"Added to the Star Wars Deep Dive — the novel, in 6 BBY, at the end of the Empire era, just before the Rebellion era.","href":"/deep-dives/star-wars#6-bby-reign-of-the-empire-edge-of-the-abyss","cta":"See in the Deep Dive"},
      {"nat":"site","uni":"jurassic","kind":"timeline","title":"New timeline: Jurassic World","txt":"From Jurassic Park to Rebirth — the seven movies, the two animated series, three books and a short film, for a first watch or a rewatch.","href":"/jurassicworld","cta":"Open the timeline"},
      {"nat":"media","uni":"avatar","kind":"comic","title":"Jet: Rebels and Rhinos","meta":"~95 AG","vo":true,"txt":"Added to the Avatar Legends timeline, in ~95 AG, just after Season 2 Episode 17 of The Last Airbender.","img":"/images/jet.webp","href":"/avatar#avt-jet-rebels-and-rhinos","cta":"See in the timeline"},
      {"nat":"site","uni":"dcanimation","kind":"timeline","title":"New timeline: DC Animation","txt":"80 entries, from the DCAU to the DCAMU and the Arkhamverse — the animated series, the animated films and the games in a single thread.","href":"/dcanimation","cta":"Open the timeline"},
      {"nat":"media","uni":"sw","kind":"jeunesse","title":"Hiding from the Dark","meta":"~0-4 ABY","vo":true,"txt":"Added to the Star Wars Deep Dive — the young adult novel, in ~0-4 ABY, just after Battlefront II: Inferno Squad.","href":"/deep-dives/star-wars#0-4-aby-hiding-from-the-dark","cta":"See in the Deep Dive"}
    ]},
    { key:"2026-08", label:"August 2026", items:[
      {"nat":"media","uni":"sw","kind":"jeu","title":"Star Wars Zero Company","meta":"19-18 BBY","txt":"Added to the Star Wars timeline, in 19-18 BBY, just after Star Wars Jedi: Fallen Order.","img":"/images/zerocompany.webp","href":"/starwars#sw-zerocompany","cta":"See in the timeline"},
      {"nat":"media","uni":"dragonage","kind":"jeu","title":"Dragon Age: The Last Court","meta":"9:41","vo":true,"txt":"Added to the Dragon Age timeline, in 9:41, just after Last Flight.","img":"/images/thelastcourt.webp","href":"/dragonage#da-lastcourt-1","cta":"See in the timeline"},
      {"nat":"media","uni":"avatar","kind":"comic","title":"Masters of the Elements Vol.1: Off Duty","meta":"290 BG","vo":true,"txt":"Added to the Avatar Legends timeline, in 290 BG, just after The Shadow of Kyoshi.","img":"/images/mastersoftheelements.webp","href":"/avatar#avt-masters-of-the-elements-off-duty","cta":"See in the timeline"},
      {"nat":"site","uni":"assassinscreed","kind":"timeline","title":"New timeline: Assassin’s Creed","txt":"111 entries, from Altaïr to the Animus Hub — the games and their DLC, the novels, the comics and the short films in a single thread.","href":"/assassinscreed","cta":"Open the timeline"},
      {"nat":"site","uni":"dragonage","kind":"timeline","title":"New timeline: Dragon Age","txt":"43 entries, from The Stolen Throne to The Veilguard — the games and their DLC, the books, the comics and the shows in a single thread.","href":"/dragonage","cta":"Open the timeline"},
      {"nat":"media","uni":"dc","kind":"serie","title":"Lanterns","meta":"2016-2026","txt":"Added to the DC timeline, following Supergirl.","img":"https://image.tmdb.org/t/p/w500/mdbWfpbWhvxgG3k5MHpo90UgAUe.jpg","href":"/dc#dcu-lanterns","cta":"See in the timeline"},
      {"nat":"site","uni":"twd","kind":"timeline","title":"New timeline: The Walking Dead","txt":"45 entries, from the Los Angeles outbreak to New York — all seven shows and the eight web series in a single thread.","href":"/walkingdead","cta":"Open the timeline"},
      {"nat":"media","uni":"sw","kind":"comic","title":"The Fall of Kylo Ren 1-5","meta":"34 ABY","vo":true,"txt":"Added to the Star Wars Deep Dive — the comic, in 34 ABY, just after Legacy of Vader.","href":"/deep-dives/star-wars#34-aby-the-fall-of-kylo-ren-1-5","cta":"See in the Deep Dive"},
      {"nat":"site","uni":"startrek","kind":"timeline","title":"New timeline: Star Trek","txt":"248 entries, from the 21st to the 43rd century — series, movies, animation and Short Treks in a single thread.","href":"/startrek","cta":"Open the timeline"}
    ]},
    { key:"2026-07", label:"July 2026", items:[
      {"nat":"media","uni":"mcu","kind":"film","title":"Spider-Man: Brand New Day","meta":"2028","txt":"Added to the Marvel timeline, in 2028, right after The Punisher: One Last Kill.","img":"/images/brandnewday.webp","href":"/marvel#mcu-smbnd","cta":"See in the timeline"},
      {"nat":"media","uni":"sw","kind":"roman","title":"Legacy","meta":"34 ABY","vo":true,"txt":"Added to the Star Wars Deep Dive — the new novel, in 34 ABY, just before Pirate's Price.","href":"/deep-dives/star-wars#34-aby-legacy","cta":"See in the Deep Dive"},
      {"nat":"media","uni":"dc","kind":"film","title":"Supergirl (2026)","meta":"2026","txt":"Added to the DC timeline, following the DCU.","img":"https://image.tmdb.org/t/p/w500/4X2YSe8PaYbsBqX3TDmmIU4vOju.jpg","href":"/dc#dcu-supergirl","cta":"See in the timeline"},
      {"nat":"site","uni":"sw","kind":"dossier","title":"New Deep Dive: Star Wars novels & comics","txt":"533 entries in reading order, with 63 on-screen markers to place the movies and shows.","href":"/deep-dives/star-wars","cta":"Open the Deep Dive"},
      {"nat":"site","uni":"avatar","kind":"timeline","title":"New timeline: Avatar Legends","txt":"69 entries, from the Yangchen, Kyoshi and Roku novels all the way to the Korra era. Episodes, comics and novels in chronological order, every medium included.","href":"/avatar","cta":"Open the timeline"}
    ]},
    { key:"2026-06", label:"June 2026", items:[
      {"nat":"site","uni":"dc","kind":"timeline","title":"New timeline: DC Multiverse","txt":"The complete Elseworlds · Arrowverse · DCEU · DCU guide, with the major event kept spoiler-free.","href":"/dc","cta":"Open the timeline"}
    ]},
    { key:"", label:"And before that", items:[
      {"nat":"site","uni":"sw","kind":"timeline","title":"Star Wars timeline","txt":"Movies, shows and games, canon and up to date.","href":"/starwars","cta":"Open the timeline"},
      {"nat":"site","uni":"mcu","kind":"timeline","title":"Marvel — MCU timeline","txt":"The full chronological order, sagas and shows included.","href":"/marvel","cta":"Open the timeline"}
    ]}
  ]
};
