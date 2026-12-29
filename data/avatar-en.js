/* Version anglaise de data-avatar.js — produite par traduire.mjs.
   Avatar est le seul univers sans page anglaise en ligne : ses textes sont
   écrits, pas repris, et vivent dans traductions-avatar.mjs. La structure
   vient du proto français. Ne pas editer a la main : relancer le script. */
window.CG={"t":{"lang":"en","locale":"en-US","skip":"Skip to content","nav":{"home":"Home","deep":"Deep Dives","sw":"Star Wars","mcu":"Marvel","dc":"DC","avatar":"Avatar Legends","upcoming":"Upcoming","news":"What's New"},"otherLang":"Passer en français","otherFlag":"fr","menu":"Open menu","searchLabel":"Search the timeline","searchPh":"Search…  ( / )","searchClear":"Clear search","hideDone":"Hide watched","hideRead":"Hide read","crumbUniverses":"All universes","crumbDeep":"All Deep Dives","updated":"Updated ·","progH":"My progress","watched":"Watched","read":"Read","left":"Left to watch","leftRead":"Left to read","done":"Done","resume":"Resume","exp":"Export","imp":"Import","badges":"Badges","reset":"Reset","noRuntime":"No runtime data for some entries","progHint1":"Your progression is saved in this browser — use","progHint2":"to keep a backup or import on another device or browser","filters":"Filters","shown":"shown","secBranches":"Branches","secTypes":"Media types","secLevel":"Level","secOptions":"Options","marks":"Markers","all":"all","none":"none","essential":"⭐ Essential","important":"🚨 Important","optional":"Optional","ncLabel":"Canonicity not confirmed","defLabel":"Defenders series","svLabel":"Spider-Verse","foxLabel":"Fox / X-Men","ncTag":"CANONICITY NOT CONFIRMED","loading":"Loading…","loadFail":"Failed to load.","noSynopsis":"No synopsis available.","trailer":"YouTube trailer","watchGame":"Watch the full movie on YouTube","zoom":"Enlarge poster","mYear":"Year","mGenre":"Genre","mRating":"Rating","mReleased":"Released","mPeriod":"Period","emptyH":"Nothing matches","emptyThese":"these filters","emptyThat":"that","emptyP":"Try another spelling, or bring back the filters you turned off.","emptyPShort":"Try another spelling.","clearAll":"Clear everything","railEras":"Jump to an era","railZones":"Jump to a zone","swipe":"Swipe to see the other branches →","toTop":"Back to top","copyLink":"Copy link to this entry","copied":"Copied!","myBadges":"My Badges","unlockedN":"unlocked","badgeUnlocked":"Badge unlocked!","close":"Close","markWatched":"Mark “{t}” as watched","markRead":"Mark “{t}” as read","badFile":"Unreadable file.","outNow":"out now","tomorrow":"tomorrow","inDays":"in {n} d","inMonths":"in {n} mo","inYears":"in {n} y","releases":"releases","release":"release","tracked":"releases tracked","voTitle":"No known French version","rdNote":"Updated automatically every day · sources: TMDB, Wookieepedia, Avatar Almanac","onScreen":"▶ On screen — where the movies and shows fall. Not counted in your progress.","footAbout":"Chronologeek","footTimelines":"Timelines","footMore":"More","footBlurb":"Timelines for the universes worth getting lost in. Every medium, chronological order. Built and maintained by one person who watches everything twice.","footUpcoming":"Upcoming releases","footNews":"What's New","footSupport":"Support the site","footContact":"Contact","legal1":"This product uses the","legal2":"API but is not endorsed or certified by TMDB. Book data from","legal3":"Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed, Jurassic World, The Witcher, Resident Evil, Blade Runner, Monsterverse, Borderlands, The Legend of Zelda, God of War, Alien / Predator and Pokémon are trademarks of their respective owners; Chronologeek is an independent fan project.","resetAvatar":"Erase all your Avatar Legends progress? This cannot be undone."},"universe":"avatar","badgeLabels":{"roman":["br","BOOK"],"anime":["ba","ANIMATED SHOW"],"comic":["bc","COMIC"],"filmanim":["bfa","ANIMATED MOVIE"],"video":["bv","VIDEO"]},"badges":[{"id":"avt_eau","universe":"avatar","label":"Waterbending Master","desc":"Book One: Water completed","icon":"🌊","color":"#4fc3f7","trigger":"last","ids":["avt-s1e17-20"]},{"id":"avt_terre","universe":"avatar","label":"Earthbending Master","desc":"Book Two: Earth completed","icon":"🗿","color":"#8bc34a","trigger":"last","ids":["avt-s2e18-20"]},{"id":"avt_feu","universe":"avatar","label":"Firebending Master","desc":"Book Three: Fire completed","icon":"🔥","color":"#ff7043","trigger":"last","ids":["avt-s3e20-21"]},{"id":"avt_equilibre","universe":"avatar","label":"Keeper of Balance","desc":"The Korra Era completed","icon":"💨","color":"#b39ddb","trigger":"last","ids":["avt-la-legende-de-korra-livre-4-l-equilibre"]},{"id":"avt_100","universe":"avatar","label":"Fully Realized Avatar","desc":"Avatar Legends 100% completed","icon":"☯️","color":"#ffd700","trigger":"100pct","universe_key":"avatar"}],"faqCats":[],"resetMsg":"Reset your Avatar Legends progress?","tmdbLang":"en-US","tmdbKey":"6257b37bf29ab31357853fce00232314","rawgKey":"ddc66eb38db74a77b5f41323db00d434","img":"https://image.tmdb.org/t/p/"};
const AVATAR={
  id:"avatar",
  title:"Avatar Legends",
  subtitle:"Complete canon timeline",
  description:"Animated shows · Comics · Books",
  color:"#7dd3fc",
  glow:"rgba(125,211,252,.3)",
  tmdb_banner:{"type":"tv","id":"246"},
  notes:"<p class=\"intro-lead\">If you're here, it's because you want to read and watch the Avatar Legends universe in its most optimized order, a mix of chronological order and release order. You'll find extra details by clicking on each media.</p><div class=\"intro-tags\"><span class=\"itag pc-first\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20 6 9 17l-5-5\"/></svg>This guide works best for first-time watches but you can switch to the rewatch version higher up.</span><span class=\"itag pc-rewatch\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20 6 9 17l-5-5\"/></svg>This guide works best for rewatches but you can switch to the first-watch version higher up.</span><span class=\"itag pc-release\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20 6 9 17l-5-5\"/></svg>This guide follows the order the works came out, from 2005 to today, but you can switch back to a chronological version higher up.</span></div><div class=\"keys-title\">How to read this</div><div class=\"keys\"><div class=\"key\"><div class=\"key-h\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"17\" rx=\"2\"/><path d=\"M8 2v4M16 2v4M3 10h18\"/></svg>The calendar</div><p>Year 0 of the calendar is the year of the Air Nomad Genocide, so BG = Before Genocide / AG = After Genocide.</p></div><div class=\"key\"><div class=\"key-h\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M11 19 2 12l9-7v14zM22 19l-9-7 9-7v14z\"/></svg>Flashbacks &amp; Parallels</div><p>Some events work better as a FLASHBACK for understanding, and are marked as such.</p><p>Others happen at the same time as a media before them and since you can’t watch both of them at the same time they are marked PARALLEL and are detailed further so you understand better the timeline.</p></div><div class=\"key\"><div class=\"key-h\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z\"/><path d=\"M8 7h6M8 11h6\"/></svg>The novels and comics</div><p>Most of the novels belong to the \"Chronicles of the Avatar\" collection and tell the stories of the Avatars of the past. They are far from required, but they add context — read summaries instead if you prefer.</p><p>The comics are an integral part of the work and continue some of the storylines from the shows. Some are very important and others are minor, and it is all marked.</p></div></div><details class=\"cuts\"><summary>What's left out, and why<span class=\"n\">6 entries</span><svg class=\"chev\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></summary><div class=\"cuts-body\"><dl class=\"cuts-list\"><div class=\"cut\"><dt>The Lost Adventures</dt><dd>Most of the stories are just sketches with no character development and no plot progress; the few exceptions are in the timeline.</dd></div><div class=\"cut\"><dt>Team Avatar Tales</dt><dd>Most of the stories are just sketches with no character development and no plot progress; the few exceptions are in the timeline.</dd></div><div class=\"cut\"><dt>Masters of the Elements Vol.1</dt><dd>The 4 first little stories already existed and some are in the timeline, the last two are about Yangchen but not important at all.</dd></div><div class=\"cut\"><dt>Kids' novels</dt><dd>Only if you are a child.</dd></div><div class=\"cut\"><dt>The tabletop RPG stories</dt><dd>The tabletop role-playing books are a goldmine of lore, but impossible to fit into a chronological timeline.</dd></div><div class=\"cut\"><dt>The mobile game Avatar Generations and the Korra games</dt><dd>The servers are offline and/or the games are no longer on sale.</dd></div></dl></div></details>",
  eras:[
    {title:"BOOK ONE: WATER",group:"HUNDRED YEAR WAR",entries:[
      {"id":"avt-s1e01-10","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"99 AG","subitems":["Season 1 Episodes 1-10"]},
      {"id":"avt-s1e11-16","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"100 AG","subitems":["Season 1 Episodes 11-16"]},
      {"id":"avt-relics","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/lostadventures.webp","title":"The Lost Adventures: Relics","date":"100 AG","lang":"vf","isbn":"9781595827487","desc":"Short story from The Lost Adventures collection."},
      {"id":"avt-s1e17-20","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"100 AG","subitems":["Season 1 Episodes 17-20"]}
    ]},
    {title:"BOOK TWO: EARTH",group:"HUNDRED YEAR WAR",entries:[
      {"id":"avt-the-kyoshi-warriors-13","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/kyoshiwarriors.webp","title":"The Kyoshi Warriors","note":"During The Last Airbender S1","tags":["parallel"],"date":"100 AG","lang":"vo","desc":"Suki and the Kyoshi Warriors join the Earth Kingdom army."},
      {"id":"avt-s2e01-09","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"100 AG","subitems":["Season 2 Episodes 1-9"]},
      {"id":"avt-katara-and-the-pirate-s-silver","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/katara.webp","title":"Katara and the Pirate's Silver","date":"100 AG","lang":"vf","desc":"Separated from the group after an ambush, Katara has to side with pirates to find her friends again."},
      {"id":"avt-sokka-the-avatar","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/lostadventures.webp","title":"The Lost Adventures: Sokka the Avatar","date":"100 AG","lang":"vf","isbn":"9781595827487","desc":"Short story from The Lost Adventures collection."},
      {"id":"avt-divided-we-fall","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/lostadventures.webp","title":"The Lost Adventures: Divided We Fall","date":"100 AG","lang":"vf","isbn":"9781595827487","desc":"Short story from The Lost Adventures collection."},
      {"id":"avt-s2e10-17","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"100 AG","subitems":["Season 2 Episodes 10-17"]},
      {"id":"avt-jet-rebels-and-rhinos","type":"comic","level":"bonus","tmdb":"0","media":"tv","title":"Jet: Rebels and Rhinos","date":"~95 AG","lang":"vo","tags":["flashback"],"img":"/images/jet.webp","desc":"A standalone graphic novel set in the world of Avatar Legends, following Jet and the formation of the Freedom Fighters."},
      {"id":"avt-s2e18-20","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"100 AG","subitems":["Season 2 Episodes 18-20"]},
      {"id":"avt-escape-from-the-spirit-world","type":"video","level":"important","tmdb":"0","media":"tv","img":"/images/escape.webp","title":"Escape from the Spirit World","date":"100 AG","lang":"vo","desc":"Interactive animated stories to watch for free on YouTube, set during Aang's coma between Books Two and Three.","link":{"href":"https://www.youtube.com/watch?v=3_p0c66RbvM","label":"Watch on YouTube"}},
      {"id":"avt-it-s-only-natural","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/lostadventures.webp","title":"The Lost Adventures: It's Only Natural","date":"100 AG","lang":"vf","isbn":"9781595827487","desc":"Short story from The Lost Adventures collection."},
      {"id":"avt-going-home-again","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/lostadventures.webp","title":"The Lost Adventures: Going Home Again","date":"100 AG","lang":"vf","isbn":"9781595827487","desc":"Short story from The Lost Adventures collection."},
      {"id":"avt-the-bridge","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/lostadventures.webp","title":"The Lost Adventures: The Bridge","date":"100 AG","lang":"vf","isbn":"9781595827487","desc":"Short story from The Lost Adventures collection."}
    ]},
    {title:"BOOK THREE: FIRE",group:"HUNDRED YEAR WAR",entries:[
      {"id":"avt-s3e01-02","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"100 AG","subitems":["Season 3 Episodes 1-2"]},
      {"id":"avt-private-fire","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/lostadventures.webp","title":"The Lost Adventures: Private Fire","date":"100 AG","lang":"vf","isbn":"9781595827487","desc":"Short story from The Lost Adventures collection."},
      {"id":"avt-s3e03-06","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"100 AG","subitems":["Season 3 Episodes 3-6"]},
      {"id":"avt-earth-and-water-comics-giveaway-day-2026","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/avatarearthandwater.webp","title":"Earth & Water (Comics Giveaway Day 2026)","date":"~55 BG","lang":"vo","tags":["flashback"]},
      {"id":"avt-s3e07-07","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"100 AG","subitems":["Season 3 Episode 7"]},
      {"id":"avt-combustion-man-on-a-train","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/lostadventures.webp","title":"The Lost Adventures: Combustion Man on a Train","date":"100 AG","lang":"vf","isbn":"9781595827487","desc":"Short story from The Lost Adventures collection."},
      {"id":"avt-s3e08-13","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"100 AG","subitems":["Season 3 Episodes 8-13"]},
      {"id":"avt-dragon-days","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/lostadventures.webp","title":"The Lost Adventures: Dragon Days","date":"100 AG","lang":"vf","isbn":"9781595827487","desc":"Short story from The Lost Adventures collection."},
      {"id":"avt-suki-alone","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/suki.webp","title":"Suki, Alone","note":"During The Last Airbender S3","date":"100 AG","lang":"vf","tags":["flashback","parallel"],"desc":"Imprisoned at the Boiling Rock, Suki secretly grows a garden — and a rebellion — among the inmates."},
      {"id":"avt-s3e14-14","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"100 AG","subitems":["Season 3 Episode 14"]},
      {"id":"avt-love-is-a-battlefield","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/lostadventures.webp","title":"The Lost Adventures: Love Is a Battlefield","date":"100 AG","lang":"vf","isbn":"9781595827487","desc":"Short story from The Lost Adventures collection."},
      {"id":"avt-s3e15-19","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"100 AG","subitems":["Season 3 Episodes 15-19"]},
      {"id":"avt-bumi-vs-toph-round-one","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/lostadventures.webp","title":"The Lost Adventures: Bumi vs. Toph, Round One","date":"100 AG","lang":"vf","isbn":"9781595827487","desc":"Short story from The Lost Adventures collection."},
      {"id":"avt-s3e20-21","type":"anime","level":"must","tmdb":"246","media":"tv","img":"/images/thelastairbender.webp","title":"Avatar: The Last Airbender","date":"100 AG","subitems":["Season 3 Episodes 20-21"]}
    ]},
    {title:"THE AANG ERA",entries:[
      {"id":"avt-avatar-legends-city-of-echoes","type":"roman","level":"bonus","tmdb":"0","media":"tv","img":"/images/cityofechoes.webp","title":"City of Echoes","note":"During The Last Airbender S3","date":"100 AG","lang":"vo","tags":["flashback","parallel"],"desc":"A young readers novel set in the Avatar Legends universe, between spirits and mysteries."},
      {"id":"avt-la-promesse-the-promise","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/promise.webp","title":"The Promise 1-3","date":"101 AG","lang":"vf","isbn":"9781595828118","desc":"Aang and Zuko clash over the fate of the Fire Nation colonies — the painful birth of a new world after the war."},
      {"id":"avt-matcha-makers","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/matcha.webp","title":"Matcha Makers (Free Comic Book Day 2021)","date":"102 AG","lang":"vo","tags":["flashback"]},
      {"id":"avt-rebound","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/avatarrebound.webp","title":"Rebound (Free Comic Book Day 2013)","date":"101 AG","lang":"vf","desc":"Also available in the Team Avatar Tales collection"},
      {"id":"avt-la-recherche-the-search","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/search.webp","title":"The Search 1-3","date":"101 AG","lang":"vf","isbn":"9781616550547","desc":"Zuko finally sets out to find his mother Ursa, with an unpredictable Azula in tow. The truth is waiting for him in a valley full of spirits."},
      {"id":"avt-smoke-and-shadow-partie-1","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/smokeandshadow.webp","title":"Smoke and Shadow 1","date":"102 AG","lang":"vf","isbn":"9781616557614","desc":"Zuko comes home to a Fire Nation eaten away by fear: the New Ozai Society is plotting and children are disappearing, taken by the mysterious Kemurikage."},
      {"id":"avt-the-rift","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/therift.webp","title":"The Rift 1-3","note":"During Smoke and Shadow 1","tags":["parallel"],"date":"102 AG","lang":"vf","isbn":"9781616552954","desc":"Aang sets out to honor a forgotten Air Nomad festival, but finds a refinery on sacred ground — run by Toph's father."},
      {"id":"avt-shells","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/avatarshells.webp","title":"Shells (Free Comic Book Day 2014)","date":"102 AG","lang":"vf","desc":"Also available in the Team Avatar Tales collection","tags":["flashback"]},
      {"id":"avt-sisters","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/avatarsisters.webp","title":"Sisters (Free Comic Book Day 2015)","date":"102 AG","lang":"vf","desc":"Also available in the Team Avatar Tales collection","tags":["flashback"]},
      {"id":"avt-smoke-and-shadow-parties-2-3","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/smokeandshadow2.webp","title":"Smoke and Shadow 2-3","date":"102 AG","lang":"vf","isbn":"9781616557904","desc":"The hunt for the Kemurikage intensifies — Zuko has to choose between fear and trust, while Azula pulls the strings from the shadows."},
      {"id":"avt-north-and-south","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/northandsouth.webp","title":"North and South 1-3","date":"102 AG","lang":"vf","isbn":"9781506700229","desc":"Katara and Sokka return to the South Pole and find their tribe transformed by modernity — and coveted by foreign interests."},
      {"id":"avt-azula-in-the-spirit-temple","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/azulainthespirittemple.webp","title":"Azula in the Spirit Temple","date":"102 AG","lang":"vf","isbn":"9781506737713","desc":"Alone and on the run, Azula reaches a mysterious temple where spirits confront her with her memories and her choices."},
      {"id":"avt-imbalance","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/imbalance.webp","title":"Imbalance 1-3","date":"102 AG","lang":"vf","isbn":"9781506708133","desc":"In Cranefish Town, Team Avatar faces rising tensions between benders and non-benders that foreshadow the conflicts of the Korra era."},
      {"id":"avt-toph-beifong-s-metalbending-academy","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/tophbeifongmetalbendingacademy.webp","title":"Toph Beifong's Metalbending Academy","date":"102 AG","lang":"vf","isbn":"9781506717128","desc":"Toph has opened the first metalbending academy, but her students are struggling — and she is short on inspiration."},
      {"id":"avt-ashes-of-the-academy","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/ashesoftheacademy.webp","title":"Ashes of the Academy","date":"102 AG","lang":"vf","desc":"Mai is put in charge of reforming Fire Nation education — between memories of Azula and threats from the loyalists."},
      {"id":"avt-the-bounty-hunter-and-the-tea-brewer","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/bountyhunterandteabrewer.webp","title":"The Bounty Hunter and the Tea Brewer","date":"102 AG","lang":"vf","desc":"June the bounty hunter takes a contract that leads her straight to Iroh's tea shop."},
      {"id":"avt-aang-the-last-airbender","type":"filmanim","level":"must","tmdb":"980431","media":"movie","img":"/images/avataraang.webp","title":"Aang: The Last Airbender","date":"112 AG"},
      {"id":"avt-legacy","type":"roman","level":"bonus","tmdb":"0","media":"tv","img":"/images/avatarlegacy.webp","title":"Legacy","date":"124 AG","lang":"vo","ol":{"q":"avatar the last airbender legacy","inc":["legacy"],"exc":["fire nation","yangchen","dungeons","d&d"]},"desc":"An in-universe book: Aang passes his memories and relics on to his son Tenzin."}
    ]},
    {title:"THE YANGCHEN ERA",entries:[
      {"id":"avt-the-dawn-of-yangchen","type":"roman","level":"bonus","tmdb":"0","media":"tv","img":"/images/thedawnofyangchen.webp","title":"Chronicles of the Avatar 3: The Dawn of Yangchen","date":"483 BG","lang":"vo","isbn":"9781419756771","desc":"A young Avatar haunted by the memories of her past lives, Yangchen navigates diplomacy and conspiracy in the corrupt city of Bin-Er.","tags":["flashback"]},
      {"id":"avt-the-legacy-of-yangchen","type":"roman","level":"bonus","tmdb":"0","media":"tv","img":"/images/thelegacyofyangchen.webp","title":"Chronicles of the Avatar 4: The Legacy of Yangchen","date":"482 BG","lang":"vo","isbn":"9781419756795","desc":"Yangchen faces the consequences of her choices, and a plot that threatens the balance between the nations.","tags":["flashback"]}
    ]},
    {title:"THE KYOSHI ERA",entries:[
      {"id":"avt-the-rise-of-kyoshi","type":"roman","level":"bonus","tmdb":"0","media":"tv","img":"/images/theriseofkyoshi.webp","title":"Chronicles of the Avatar 1: The Rise of Kyoshi","date":"296 BG","lang":"vo","isbn":"9781419735042","desc":"A servant who has no idea she is the Avatar, Kyoshi flees after a tragedy and learns to survive among outlaws. The brutal origin of the most legendary Avatar of them all.","tags":["flashback"]},
      {"id":"avt-the-shadow-of-kyoshi","type":"roman","level":"bonus","tmdb":"0","media":"tv","img":"/images/theshadowofkyoshi.webp","title":"Chronicles of the Avatar 2: The Shadow of Kyoshi","date":"295 BG","lang":"vo","isbn":"9781419735059","desc":"Two years later, Kyoshi is summoned to the Fire Nation, where a threat from the Spirit World is brewing behind the politics.","tags":["flashback"]},
      {"id":"avt-masters-of-the-elements-off-duty","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/mastersoftheelementsavatar.webp","title":"Masters of the Elements Vol.1: Off Duty","date":"290 BG","lang":"vo","desc":"Following a two week sit-in on wood price negotiations for flying bison saddles, Kyoshi and Rangi leave the Western Air Temple on the back of Pengpeng.","tags":["flashback"]}
    ]},
    {title:"THE ROKU ERA",entries:[
      {"id":"avt-the-reckoning-of-roku","type":"roman","level":"bonus","tmdb":"0","media":"tv","img":"/images/thereckoningofroku.webp","title":"Chronicles of the Avatar 5: The Reckoning of Roku","date":"66 BG","lang":"vo","ol":{"q":"reckoning of roku","inc":["reckoning of roku"]},"desc":"Young Roku takes on a secret mission from Prince Sozin and uncovers hidden agendas on a remote island, alongside his new friend Gyatso.","tags":["flashback"]},
      {"id":"avt-the-awakening-of-roku","type":"roman","level":"bonus","tmdb":"0","media":"tv","img":"/images/theawakeningofroku.webp","title":"Chronicles of the Avatar 6: The Awakening of Roku","date":"63 BG","lang":"vo","desc":"Impatient to master the Avatar State, Roku channels the energy of the winter solstice — and unleashes chaos on Crescent Island.","tags":["flashback"]}
    ]},
    {title:"THE KORRA ERA",entries:[
      {"id":"avt-la-legende-de-korra-livre-1-l-air","type":"anime","level":"must","tmdb":"33880","media":"tv","img":"/images/thelegendofkorra.webp","title":"The Legend of Korra","date":"170 AG","subitems":["Season 1 (Book One: Air)"]},
      {"id":"avt-amies-pour-la-vie-free-comic-book-day-2016","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/friendsforlife.webp","title":"Friends for Life (Free Comic Book Day 2016)","date":"~158 AG","lang":"vf","desc":"Also available in the Patterns in Time collection","tags":["flashback"]},
      {"id":"avt-patterns-in-time-skyscrapers","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/patternsintime.webp","title":"Patterns in Time: Skyscrapers","date":"~158 AG","lang":"vo","tags":["flashback"]},
      {"id":"avt-patterns-in-time-weavers-ball","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/patternsintime.webp","title":"Patterns in Time: Weaver's Ball","date":"~167 AG","lang":"vo","tags":["flashback"]},
      {"id":"avt-la-legende-de-korra-livre-2-les-esprits","type":"anime","level":"must","tmdb":"33880","media":"tv","img":"/images/thelegendofkorra.webp","title":"The Legend of Korra","date":"171 AG","subitems":["Season 2 (Book Two: Spirits)"]},
      {"id":"avt-la-legende-de-korra-livre-3-le-changemen","type":"anime","level":"must","tmdb":"33880","media":"tv","img":"/images/thelegendofkorra.webp","title":"The Legend of Korra","date":"171 AG","subitems":["Season 3 (Book Three: Change)"]},
      {"id":"avt-kya-and-the-secret-of-the-sand","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/kyaandthesecretofthesand.webp","title":"Kya and the Secret of the Sand","date":"~172 AG","lang":"vo"},
      {"id":"avt-patterns-in-time-cat-owls-cradle","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/patternsintime.webp","title":"Patterns in Time: Cat-Owl's Cradle","date":"~173 AG","lang":"vo"},
      {"id":"avt-la-legende-de-korra-livre-4-l-equilibre","type":"anime","level":"must","tmdb":"33880","media":"tv","img":"/images/thelegendofkorra.webp","title":"The Legend of Korra","date":"174 AG","subitems":["Season 4 (Book Four: Balance)"]},
      {"id":"avt-turf-wars","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/turfwars.webp","title":"Turf Wars 1-3","date":"174 AG","lang":"vf","isbn":"9781506700151","desc":"A direct sequel to the series: Korra and Asami come back from the Spirit World and take on a crime boss cashing in on the new spirit portal."},
      {"id":"avt-an-avatar-s-chronicle","type":"roman","level":"bonus","tmdb":"0","media":"tv","img":"/images/anavatarschronicle.webp","title":"An Avatar's Chronicle","date":"174 AG","lang":"vo","ol":{"q":"avatar an avatar's chronicle","inc":["chronicle"]},"desc":"An in-universe book retracing Korra's journey, annotated in her own hand."},
      {"id":"avt-lost-pets-free-comic-book-day-2018","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/avatarlostpets.webp","title":"Lost Pets (Free Comic Book Day 2018)","date":"174 AG","lang":"vo","desc":"Also available in the Patterns in Time collection"},
      {"id":"avt-ruins-of-the-empire","type":"comic","level":"important","tmdb":"0","media":"tv","img":"/images/ruinsoftheempire.webp","title":"Ruins of the Empire 1-3","date":"174 AG","lang":"vf","isbn":"9781506708942","desc":"On the eve of historic elections in the Earth Kingdom, can Kuvira be redeemed?"},
      {"id":"avt-legacy-of-the-fire-nation","type":"roman","level":"bonus","tmdb":"0","media":"tv","img":"/images/legacyofthefirenation.webp","title":"Legacy of the Fire Nation","date":"~174 AG","lang":"vo","desc":"An in-universe book: Iroh shares his memories and his wisdom with Zuko."},
      {"id":"avt-mystery-of-penquan-island","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/penquan.webp","title":"Mystery of Penquan Island","date":"~174 AG","lang":"vo","desc":"A short story from the Korra era."},
      {"id":"avt-patterns-in-time-clearing-the-air","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/patternsintime.webp","title":"Patterns in Time: Clearing the Air","date":"~174 AG","lang":"vf"},
      {"id":"avt-patterns-in-time-a-change-in-the-wind","type":"comic","level":"bonus","tmdb":"0","media":"tv","img":"/images/patternsintime.webp","title":"Patterns in Time: A Change in the Wind","date":"~174 AG","lang":"vf"}
    ]},
    {title:"THE PAVI & NISHA ERA",entries:[
      {"id":"avt-seven-havens-s1","type":"anime","level":"must","tmdb":"284833","media":"tv","img":"/images/sevenhavens.webp","title":"Avatar: Seven Havens","date":"399 AG","subitems":["Season 1"]}
    ]}
  ],
  erasRewatch:[
    {title:"THE YANGCHEN ERA",entries:[
      {"ref":"avt-the-dawn-of-yangchen","drop":["tags"]},
      {"ref":"avt-the-legacy-of-yangchen","drop":["tags"]}
    ]},
    {title:"THE KYOSHI ERA",entries:[
      {"ref":"avt-the-rise-of-kyoshi","drop":["tags"]},
      {"ref":"avt-the-shadow-of-kyoshi","drop":["tags"]},
      {"ref":"avt-masters-of-the-elements-off-duty","drop":["tags"]}
    ]},
    {title:"THE ROKU ERA",entries:[
      {"ref":"avt-the-reckoning-of-roku","drop":["tags"]},
      {"ref":"avt-the-awakening-of-roku","drop":["tags"]},
      {"ref":"avt-earth-and-water-comics-giveaway-day-2026","drop":["tags"]}
    ]},
    {title:"BOOK ONE: WATER",group:"HUNDRED YEAR WAR",entries:[
      {"ref":"avt-jet-rebels-and-rhinos","drop":["tags"]},
      {"ref":"avt-s1e01-10"},
      {"ref":"avt-s1e11-16"},
      {"ref":"avt-relics"},
      {"ref":"avt-s1e17-20"}
    ]},
    {title:"BOOK TWO: EARTH",group:"HUNDRED YEAR WAR",entries:[
      {"ref":"avt-the-kyoshi-warriors-13"},
      {"ref":"avt-s2e01-09"},
      {"ref":"avt-katara-and-the-pirate-s-silver"},
      {"ref":"avt-sokka-the-avatar"},
      {"ref":"avt-divided-we-fall"},
      {"covers":["avt-s2e10-17","avt-s2e18-20"],"id":"avt-r-s2e10-20","subitems":["Season 2 Episodes 10-20"]},
      {"ref":"avt-escape-from-the-spirit-world"},
      {"ref":"avt-it-s-only-natural"},
      {"ref":"avt-going-home-again"},
      {"ref":"avt-the-bridge"}
    ]},
    {title:"BOOK THREE: FIRE",group:"HUNDRED YEAR WAR",entries:[
      {"ref":"avt-s3e01-02"},
      {"ref":"avt-private-fire"},
      {"ref":"avt-s3e03-06"},
      {"ref":"avt-s3e07-07"},
      {"ref":"avt-combustion-man-on-a-train"},
      {"ref":"avt-s3e08-13"},
      {"ref":"avt-dragon-days"},
      {"ref":"avt-suki-alone"},
      {"ref":"avt-s3e14-14"},
      {"ref":"avt-love-is-a-battlefield"},
      {"ref":"avt-s3e15-19"},
      {"ref":"avt-bumi-vs-toph-round-one"},
      {"ref":"avt-s3e20-21"}
    ]},
    {title:"THE AANG ERA",entries:[
      {"ref":"avt-avatar-legends-city-of-echoes"},
      {"ref":"avt-la-promesse-the-promise"},
      {"ref":"avt-matcha-makers"},
      {"ref":"avt-rebound"},
      {"ref":"avt-la-recherche-the-search"},
      {"ref":"avt-smoke-and-shadow-partie-1"},
      {"ref":"avt-the-rift"},
      {"ref":"avt-shells"},
      {"ref":"avt-sisters"},
      {"ref":"avt-smoke-and-shadow-parties-2-3"},
      {"ref":"avt-north-and-south"},
      {"ref":"avt-azula-in-the-spirit-temple"},
      {"ref":"avt-imbalance"},
      {"ref":"avt-toph-beifong-s-metalbending-academy"},
      {"ref":"avt-ashes-of-the-academy"},
      {"ref":"avt-the-bounty-hunter-and-the-tea-brewer"},
      {"ref":"avt-aang-the-last-airbender"},
      {"ref":"avt-legacy"}
    ]},
    {title:"THE KORRA ERA",entries:[
      {"ref":"avt-amies-pour-la-vie-free-comic-book-day-2016","drop":["tags"]},
      {"ref":"avt-patterns-in-time-skyscrapers","drop":["tags"]},
      {"ref":"avt-patterns-in-time-weavers-ball","drop":["tags"]},
      {"ref":"avt-la-legende-de-korra-livre-1-l-air"},
      {"ref":"avt-la-legende-de-korra-livre-2-les-esprits"},
      {"ref":"avt-la-legende-de-korra-livre-3-le-changemen"},
      {"ref":"avt-kya-and-the-secret-of-the-sand"},
      {"ref":"avt-patterns-in-time-cat-owls-cradle"},
      {"ref":"avt-la-legende-de-korra-livre-4-l-equilibre"},
      {"ref":"avt-turf-wars"},
      {"ref":"avt-an-avatar-s-chronicle"},
      {"ref":"avt-lost-pets-free-comic-book-day-2018"},
      {"ref":"avt-ruins-of-the-empire"},
      {"ref":"avt-legacy-of-the-fire-nation"},
      {"ref":"avt-mystery-of-penquan-island"},
      {"ref":"avt-patterns-in-time-clearing-the-air"},
      {"ref":"avt-patterns-in-time-a-change-in-the-wind"}
    ]},
    {title:"THE PAVI & NISHA ERA",entries:[
      {"ref":"avt-seven-havens-s1"}
    ]}
  ],
  erasRelease:[
    {title:"THE ORIGINAL SERIES · 2005-2011",ink:4,entries:[
      {"id":"avt-rl-s1","covers":["avt-s1e01-10","avt-s1e11-16","avt-s1e17-20"],"date":"99-100 AG","subitems":["Season 1"],"rel":"2005-02-21/2005-12-02"},
      {"id":"avt-rl-s2-e1-11","covers":["avt-s2e01-09","avt-s2e10-17"],"subitems":["Season 2 Episodes 1-11"],"rel":"2006-03-17/2006-07-14"},
      {"ref":"avt-sokka-the-avatar","rel":"2006-09-12"},
      {"id":"avt-rl-s2-e12-20","covers":["avt-s2e10-17","avt-s2e18-20"],"subitems":["Season 2 Episodes 12-20"],"rel":"2006-09-15/2006-12-01"},
      {"ref":"avt-divided-we-fall","rel":"2007-01-23/2007-08-14"},
      {"ref":"avt-escape-from-the-spirit-world","rel":"2007-02"},
      {"id":"avt-rl-nickmag2","covers":["avt-it-s-only-natural","avt-going-home-again","avt-the-bridge"],"title":"The Lost Adventures","subitems":["It's Only Natural","Going Home Again","The Bridge"],"rel":"2007-09-18"},
      {"id":"avt-rl-s3-e1-6","covers":["avt-s3e01-02","avt-s3e03-06"],"subitems":["Season 3 Episodes 1-6"],"rel":"2007-09-21/2007-10-26"},
      {"ref":"avt-private-fire","rel":"2007-10-30/2008-07-29"},
      {"id":"avt-rl-s3-e7-21","covers":["avt-s3e07-07","avt-s3e08-13","avt-s3e14-14","avt-s3e15-19","avt-s3e20-21"],"subitems":["Season 3 Episodes 7-21"],"rel":"2007-11-02/2008-07-19"},
      {"ref":"avt-bumi-vs-toph-round-one","rel":"2009-05"},
      {"ref":"avt-relics","rel":"2011-05-07"},
      {"id":"avt-rl-lostadventures","covers":["avt-combustion-man-on-a-train","avt-dragon-days","avt-love-is-a-battlefield"],"title":"The Lost Adventures","subitems":["Combustion Man on a Train","Dragon Days","Love Is a Battlefield"],"rel":"2011-06-14"}
    ]},
    {title:"THE LEGEND OF KORRA · 2012-2019",ink:8,entries:[
      {"id":"avt-la-promesse-the-promise-rl-n1","covers":["avt-la-promesse-the-promise"],"subitems":["#1"],"rel":"2012-01-25"},
      {"id":"avt-la-legende-de-korra-livre-1-l-air-rl-e1-7","covers":["avt-la-legende-de-korra-livre-1-l-air"],"subitems":["Season 1 Episodes 1-7 (Book One: Air)"],"rel":"2012-04-14/2012-05-19"},
      {"id":"avt-la-promesse-the-promise-rl-n2","covers":["avt-la-promesse-the-promise"],"subitems":["#2"],"rel":"2012-05-30"},
      {"id":"avt-la-legende-de-korra-livre-1-l-air-rl-e8-12","covers":["avt-la-legende-de-korra-livre-1-l-air"],"subitems":["Season 1 Episodes 8-12 (Book One: Air)"],"rel":"2012-06-02/2012-06-23"},
      {"id":"avt-la-promesse-the-promise-rl-n3","covers":["avt-la-promesse-the-promise"],"subitems":["#3"],"rel":"2012-09-26"},
      {"id":"avt-la-recherche-the-search-rl-n1","covers":["avt-la-recherche-the-search"],"subitems":["#1"],"rel":"2013-03-20"},
      {"ref":"avt-rebound","rel":"2013-05-04"},
      {"id":"avt-la-recherche-the-search-rl-n2","covers":["avt-la-recherche-the-search"],"subitems":["#2"],"rel":"2013-07-10"},
      {"id":"avt-la-legende-de-korra-livre-2-les-esprits-rl-e1-8","covers":["avt-la-legende-de-korra-livre-2-les-esprits"],"subitems":["Season 2 Episodes 1-8 (Book Two: Spirits)"],"rel":"2013-09-13/2013-10-18"},
      {"id":"avt-la-recherche-the-search-rl-n3","covers":["avt-la-recherche-the-search"],"subitems":["#3"],"rel":"2013-10-30"},
      {"id":"avt-la-legende-de-korra-livre-2-les-esprits-rl-e9-14","covers":["avt-la-legende-de-korra-livre-2-les-esprits"],"subitems":["Season 2 Episodes 9-14 (Book Two: Spirits)"],"rel":"2013-11-01/2013-11-22"},
      {"id":"avt-the-rift-rl-n1","covers":["avt-the-rift"],"subitems":["#1"],"rel":"2014-03-05"},
      {"ref":"avt-shells","rel":"2014-05-03","drop":["tags"]},
      {"id":"avt-la-legende-de-korra-livre-3-le-changemen-rl-e1-3","covers":["avt-la-legende-de-korra-livre-3-le-changemen"],"subitems":["Season 3 Episodes 1-3 (Book Three: Change)"],"rel":"2014-06-27"},
      {"id":"avt-the-rift-rl-n2","covers":["avt-the-rift"],"subitems":["#2"],"rel":"2014-07-02"},
      {"id":"avt-la-legende-de-korra-livre-3-le-changemen-rl-e4-13","covers":["avt-la-legende-de-korra-livre-3-le-changemen"],"subitems":["Season 3 Episodes 4-13 (Book Three: Change)"],"rel":"2014-07-11/2014-08-22"},
      {"id":"avt-la-legende-de-korra-livre-4-l-equilibre-rl-e1-5","covers":["avt-la-legende-de-korra-livre-4-l-equilibre"],"subitems":["Season 4 Episodes 1-5 (Book Four: Balance)"],"rel":"2014-10-03/2014-10-31"},
      {"id":"avt-the-rift-rl-n3","covers":["avt-the-rift"],"subitems":["#3"],"rel":"2014-11-05"},
      {"id":"avt-la-legende-de-korra-livre-4-l-equilibre-rl-e6-13","covers":["avt-la-legende-de-korra-livre-4-l-equilibre"],"subitems":["Season 4 Episodes 6-13 (Book Four: Balance)"],"rel":"2014-11-07/2014-12-18"},
      {"ref":"avt-sisters","rel":"2015-05-02","drop":["tags"]},
      {"id":"avt-rl-smoke-n1","covers":["avt-smoke-and-shadow-partie-1"],"subitems":["#1"],"rel":"2015-09-23"},
      {"ref":"avt-legacy","rel":"2015-10-13"},
      {"id":"avt-rl-smoke-n2-3","covers":["avt-smoke-and-shadow-parties-2-3"],"subitems":["#2-3"],"rel":"2015-12-16/2016-03-16"},
      {"ref":"avt-amies-pour-la-vie-free-comic-book-day-2016","rel":"2016-05-07","drop":["tags"]},
      {"ref":"avt-north-and-south","rel":"2016-09-14/2017-04-26"},
      {"id":"avt-turf-wars-rl-n1-2","covers":["avt-turf-wars"],"subitems":["#1-2"],"rel":"2017-07-26/2018-01-17"},
      {"ref":"avt-lost-pets-free-comic-book-day-2018","rel":"2018-05-05"},
      {"id":"avt-turf-wars-rl-n3","covers":["avt-turf-wars"],"subitems":["#3"],"rel":"2018-08-22"},
      {"id":"avt-imbalance-rl-n1-2","covers":["avt-imbalance"],"subitems":["#1-2"],"rel":"2018-12-18/2019-05-14"}
    ]},
    {title:"THE CHRONICLES OF THE AVATAR · 2019-2024",ink:2,entries:[
      {"id":"avt-ruins-of-the-empire-rl-n1","covers":["avt-ruins-of-the-empire"],"subitems":["#1"],"rel":"2019-05-21"},
      {"ref":"avt-the-rise-of-kyoshi","rel":"2019-07-16","drop":["tags"]},
      {"ref":"avt-an-avatar-s-chronicle","rel":"2019-08-06"},
      {"id":"avt-imbalance-rl-n3","covers":["avt-imbalance"],"subitems":["#3"],"rel":"2019-10-01"},
      {"id":"avt-ruins-of-the-empire-rl-n2","covers":["avt-ruins-of-the-empire"],"subitems":["#2"],"rel":"2019-11-12"},
      {"ref":"avt-legacy-of-the-fire-nation","rel":"2020-02-04"},
      {"id":"avt-ruins-of-the-empire-rl-n3","covers":["avt-ruins-of-the-empire"],"subitems":["#3"],"rel":"2020-02-25"},
      {"ref":"avt-the-shadow-of-kyoshi","rel":"2020-07-21","drop":["tags"]},
      {"ref":"avt-katara-and-the-pirate-s-silver","rel":"2020-10-13"},
      {"ref":"avt-toph-beifong-s-metalbending-academy","rel":"2021-02-16"},
      {"ref":"avt-suki-alone","rel":"2021-07-27","drop":["tags"]},
      {"id":"avt-rl-fcbd2021","covers":["avt-matcha-makers","avt-patterns-in-time-clearing-the-air"],"title":"Free Comic Book Day 2021","subitems":["Matcha Makers","Clearing the Air"],"date":"102-174 AG","rel":"2021-08-14","drop":["tags"]},
      {"ref":"avt-the-dawn-of-yangchen","rel":"2022-07-19","drop":["tags"]},
      {"id":"avt-rl-patterns","covers":["avt-patterns-in-time-skyscrapers","avt-patterns-in-time-weavers-ball","avt-patterns-in-time-cat-owls-cradle","avt-patterns-in-time-a-change-in-the-wind"],"title":"Patterns in Time","subitems":["Skyscrapers","Weaver's Ball","Cat-Owl's Cradle","A Change in the Wind"],"date":"~158-174 AG","rel":"2022-11-30","drop":["tags"]},
      {"ref":"avt-the-legacy-of-yangchen","rel":"2023-07-18","drop":["tags"]},
      {"ref":"avt-azula-in-the-spirit-temple","rel":"2023-10-31"},
      {"ref":"avt-the-reckoning-of-roku","rel":"2024-07-23","drop":["tags"]},
      {"ref":"avt-the-bounty-hunter-and-the-tea-brewer","rel":"2024-08-20"}
    ]},
    {title:"THE AVATAR STUDIOS ERA · 2025-2026",ink:9,entries:[
      {"ref":"avt-mystery-of-penquan-island","rel":"2025-03-04"},
      {"ref":"avt-ashes-of-the-academy","rel":"2025-03-25"},
      {"ref":"avt-avatar-legends-city-of-echoes","rel":"2025-07-22","drop":["tags"]},
      {"ref":"avt-the-awakening-of-roku","rel":"2025-12-30","drop":["tags"]},
      {"ref":"avt-earth-and-water-comics-giveaway-day-2026","rel":"2026-05-02","drop":["tags"]},
      {"ref":"avt-the-kyoshi-warriors-13","rel":"2026-05-06/2026-07-15","drop":["tags"]},
      {"ref":"avt-aang-the-last-airbender","rel":"2026-07-24"},
      {"ref":"avt-kya-and-the-secret-of-the-sand","rel":"2026-07-28"},
      {"ref":"avt-masters-of-the-elements-off-duty","rel":"2026-08-25","drop":["tags"]},
      {"ref":"avt-jet-rebels-and-rhinos","rel":"2026-09-08","drop":["tags"]},
      {"ref":"avt-seven-havens-s1","rel":"2026-10-09/2026-10-30"}
    ]}
  ]
};
window.AVATAR=AVATAR;

/* En bref (_proto/bref.mjs) */
;(function(D,c){var b=c[window.CG_LIGNE||""];if(!b||!D||typeof D.notes!=='string'||D.notes.indexOf('cuts bref')>=0)return;var i=D.notes.indexOf('<details class="cuts"');if(i<0)return;var j=D.notes.indexOf('</details>',i);if(j<0)return;D.notes=D.notes.slice(0,j+10)+b+D.notes.slice(j+10);})((typeof AVATAR!=='undefined'?AVATAR:window["AVATAR"]),{"":"<details class=\"cuts bref\"><summary>Avatar Legends in order, at a glance<span class=\"n\">4 essentials</span><svg class=\"chev\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></summary><div class=\"cuts-body\"><p>To follow Avatar Legends in chronological order, here are the 4 essentials:</p><ol class=\"bref-l\"><li>Avatar: The Last Airbender <span class=\"bref-d\">99 AG</span></li><li>Aang: The Last Airbender <span class=\"bref-d\">112 AG</span></li><li>The Legend of Korra <span class=\"bref-d\">170 AG</span></li><li>Avatar: Seven Havens <span class=\"bref-d\">399 AG</span></li></ol><p>The full timeline has 73 stops.</p></div></details>"});

/* FAQ (_proto/faq-univers.mjs) */
;(function(D,h){if(!D||typeof D.notes!=='string'||D.notes.indexOf('cuts faq-u')>=0)return;var i=D.notes.indexOf('<details class="cuts bref"');D.notes=i<0?D.notes+h:D.notes.slice(0,i)+h+D.notes.slice(i);})((typeof AVATAR!=='undefined'?AVATAR:window["AVATAR"]),"<details class=\"cuts faq-u\"><summary>FAQ</summary><div class=\"cuts-body\"><p>These answers give the story away: open only the ones you want.</p><div class=\"faq-l\"><details><summary>How does the Avatar cycle work?</summary><p>When the Avatar dies, they are reborn in the next nation, always in the same order: Fire, Air, Water, Earth. It's also the order in which they learn the elements, starting with their own. There is only one at a time, and each nation has its own way of finding them, with varying success.</p></details><details><summary>What is the Avatar State?</summary><p>A defense that gives the Avatar the power and knowledge of all their past lives. At first it triggers on its own, out of shock or anger; a fully realized Avatar turns it on at will. The risk is huge: if they are killed in that state, the cycle ends forever.</p></details><details><summary>Where does bending come from?</summary><p>Originally from the lion turtles, who lent an element to humans to protect them from the spirits. The techniques were learned by watching nature: dragons for fire, sky bison for air, badgermoles for earth, and the Moon for water.</p></details><details><summary>What is the Spirit World?</summary><p>A world parallel to ours, where emotions change the landscape and where bending doesn't work if you only enter through meditation. The Avatar is the bridge between the two. They were originally joined, and the portals at the poles are what's left of that passage.</p></details><details><summary>What are Raava and Vaatu?</summary><p>The spirits of light and darkness. Neither can destroy the other for good, because each one is reborn inside its opposite. Raava has lived in the Avatar since the very first one, and she is what connects all their lives. Every ten thousand years, Harmonic Convergence replays their fight and decides the balance of the world.</p></details><details><summary>What is sub-bending?</summary><p>A specialty drawn from an element: metal, sand and lava for earth, lightning for fire, healing, plants and blood for water, flight for air. Some can be learned, others seem to be innate. Bloodbending is illegal, because it controls other people's bodies.</p></details><details><summary>Why did the world change so much between Aang and Korra?</summary><p>Seventy years of peace. The Fire Nation's machines are finally used for something other than war, and the old colonies, where the peoples have already mixed, become the United Republic. Benders work side by side there, in factories and power plants, and technology leaps forward.</p></details><details><summary>What happened to the heroes of the first series?</summary><p>Aang died at 66, not counting his century in the ice, which had worn him out. Sokka also died before Korra's time, though we don't know how. Katara lives at the South Pole, Zuko left the throne to his daughter Izumi, and Toph, after founding Republic City's police, withdrew far from everything.</p></details></div></div></details>");
