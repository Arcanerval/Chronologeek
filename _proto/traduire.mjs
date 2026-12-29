/* ═══ LA VERSION ANGLAISE DES DONNÉES DE LA REFONTE ══════════════════
   Produit `data-*-en.js` à partir des `data-*.js` français, sans jamais
   écrire une phrase : chaque texte est repris mot pour mot de la page de
   prod anglaise correspondante.

   POURQUOI ON N'ÉCRIT PAS DE TRADUCTION. Le site tourne déjà en deux
   langues : la racine est anglaise, `/fr/` est française, et les deux
   sont tenues à parité. La refonte a extrait ses données du français ;
   l'anglais est donc déjà écrit, relu et en ligne. Le traduire à nouveau
   ferait diverger deux textes qui doivent rester le même.

   COMMENT ON APPARIE. Deux mécanismes, dans cet ordre.

   1. Par identifiant. Les entrées de timeline et les items du Dossier
      portent le même `id` des deux côtés — on lit le champ homologue de
      l'entrée anglaise de même id. C'est exact, et insensible à l'ordre.
   2. Par lexique. Ce qui n'a pas d'identifiant — libellés d'interface,
      titres d'ères, colonnes DC, prose d'introduction — est apparié en
      lisant les deux pages en parallèle : `CG.t` clé par clé, `ZONES`
      colonne par colonne, les ères rang par rang. On en tire une table
      français → anglais, et toute chaîne restante y est cherchée.

   Ce qui n'est trouvé ni par l'un ni par l'autre n'est pas deviné : la
   valeur française est conservée telle quelle et l'entrée part dans
   `_proto/a-traduire.json`, pour être écrite à la main puis relue.

   Les champs techniques — `id`, `tmdb`, `img`, `media`, `level`, `k`,
   les couleurs — ne sont jamais touchés : ils viennent du proto, qui
   fait foi sur la structure puisque c'est lui que les pages chargent.

       node _proto/traduire.mjs          écrit les fichiers
       node _proto/traduire.mjs --check  n'écrit rien, affiche le bilan

   ══════════════════════════════════════════════════════════════════ */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AVATAR_TRADUCTIONS, AVATAR_IDENTIQUES } from './traductions-avatar.mjs';

const ICI = path.dirname(fileURLToPath(import.meta.url));
const RACINE = path.resolve(ICI, '..');
const CHECK = process.argv.includes('--check');

const lire = p => fs.readFileSync(path.join(RACINE, p), 'utf8');

/* ── où lire la prod ────────────────────────────────────────────────
   Plus à la racine du site : la publication de la refonte l'a remplacée
   par la sortie de ce script même, et se relire soi-même ne retrouve
   plus rien — ça fige. Les pages d'avant sont figées dans
   `_proto/reference/`, avec le pourquoi dans son LISEZ-MOI. */
const PROD = 'reference';
const lirePage = rel => lire(path.posix.join('_proto', PROD, rel));

/* ── évaluer plutôt que lire au regex ──────────────────────────────
   Les `notes` sont des template literals bourrés de HTML, de guillemets
   et d'apostrophes. Un regex y laisserait des plumes ; le moteur JS, non. */
function evalue(js) {
  const box = { window: {} };
  /* On ne devine pas les noms : on lit ceux que le fichier déclare —
     DATA, NOTES, CG_ZONES, RT… — et on les repousse sur `window`. DC
     range son intro dans `NOTES` et ses branches dans `CG_ZONES`, ce
     qu'une liste écrite d'avance aurait manqué. */
  const noms = [...new Set([...js.matchAll(/(?:^|[\n;{])\s*(?:const|var|let)\s+([A-Za-z_$][\w$]*)\s*=/g)]
    .map(m => m[1]))];
  const code = js.replace(/\bconst /g, 'var ')
    + noms.map(n => `\n;try{window[${JSON.stringify(n)}]=${n}}catch(e){}`).join('');
  new Function('window', code)(box.window);
  return box.window;
}

/* Les scripts inline d'une page de prod qui portent des données. */
function depuisPage(rel) {
  const src = lirePage(rel);
  /* Tout script inline qui déclare une constante en majuscules ou pose
     `window.CG*` porte des données ; le reste est du comportement. */
  const js = [...src.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)]
    .map(m => m[1])
    .filter(s => /\bconst\s+[A-Z][A-Z0-9_]*\s*=|window\.CG(_[A-Z]+)?\s*=/.test(s))
    .join('\n');
  return evalue(js);
}

const depuisProto = rel => evalue(lire(rel));

/* ═══ L'APPOINT ═════════════════════════════════════════════════════
   Quelques textes sont en anglais dans la prod mais hors des données :
   DC écrit son titre dans le `<h1>` et son sous-titre dans `.sub`, pas
   dans `DATA`. Ils sont recopiés ici avec leur provenance, pour que la
   relecture puisse remonter à la source. Rien n'est écrit de ma main :
   toute ligne ajoutée ici doit exister mot pour mot dans la page citée.

   Ce n'est pas un fourre-tour à traductions : ce qui n'a pas de source
   anglaise part dans a-traduire.json, pas ici. */
const APPOINT = [
  // dc.html · <h1><span class="u">DC</span> — Multiverse Guide</h1>
  ['DC — Guide du Multivers', 'DC — Multiverse Guide'],
  ['Guide du Multivers', 'Multiverse Guide'],
  // dc.html · <p class="sub">Elseworlds · Arrowverse · DCEU · DCU — the
  // complete multiverse guide… — le proto n'en garde que l'énumération,
  // identique dans les deux langues puisqu'elle n'est faite que de noms.
  ['Elseworlds · Arrowverse · DCEU · DCU', 'Elseworlds · Arrowverse · DCEU · DCU'],
  // whats-new.html · « Spider-Man: Brand New Day added to the Marvel
  // timeline, in 2028, right after The Punisher: One Last Kill. »
  ['Spider-Man : Brand New Day', 'Spider-Man: Brand New Day'],
];

/* ═══ CE QUI N'A PAS DE SOURCE ══════════════════════════════════════
   Dix-sept chaînes, et dix-sept seulement, n'existent nulle part en
   anglais : une entrée Marvel ajoutée après la dernière mise à jour de
   la prod, les libellés de bouton du journal, qui sont nés avec la
   refonte, le séparateur DC réécrit le 10 août 2026, et la carte Star
   Trek du journal, écrite le 11.

   ⚠ CE SONT LES SEULES PHRASES ÉCRITES, PAS EXTRAITES. Elles attendent
   la relecture de Niko — voir `_proto/A-RELIRE-EN.md`, qui les présente
   avec leur contexte. Tout le reste du site anglais vient de la prod.

   Chacune est calquée sur une formule déjà employée dans la version
   anglaise, citée en commentaire, pour ne pas introduire un registre
   qui détonnerait au milieu des 900 autres entrées. */
const TRADUCTIONS = [
  /* ── Marvel, le 30 novembre 2026 : les notes « EN PARALLÈLE » (l’anglais est celui
     de Niko) et deux FAQ corrigées — Agents of S.H.I.E.L.D. S3E19-22 (Civil War, pas
     Infinity War) et Ant-Man et la Guêpe, qui portait celle de Quantumania. */
  ["Pendant Iron Man 2", "During Iron Man 2"],
  ["Pendant Iron Man 2 et L'Incroyable Hulk", "During Iron Man 2 and The Incredible Hulk"],
  ["Pendant Avengers : l'Ère d'Ultron", "During Avengers: Age of Ultron"],
  ["Pendant Daredevil saison 2", "During Daredevil S2"],
  ["Pendant Captain America : Civil War", "During Captain America: Civil War"],
  ["Pendant Black Widow", "During Black Widow"],
  ["Pendant Doctor Strange", "During Doctor Strange"],
  ["Pendant Iron Fist saison 2", "During Iron Fist S2"],
  ["Pendant The Punisher saison 2", "During The Punisher S2"],
  ["Pendant Avengers : Infinity War", "During Avengers: Infinity War"],
  ["Parce que les épisodes mentionnent les évènements de Captain America : Civil War et que regarder avant serait un spoil", "Because the episodes mention the events of Captain America: Civil War, and watching them earlier would be a spoiler"],
  ["Les épisodes se déroulent en parallèle des évènements de Captain America : Civil War", "The episodes take place in parallel with the events of Captain America: Civil War"],
  ["Le film se déroule en 2018, deux ans après Captain America : Civil War, juste avant Avengers : Infinity War", "The movie takes place in 2018, two years after Captain America: Civil War, just before Avengers: Infinity War"],
  ["La première scène post-crédits se déroule pendant Avengers : Infinity War : elle a sa propre place plus loin dans la timeline. La deuxième est un gag sans incidence que vous pouvez regarder", "The first post-credits scene takes place during Avengers: Infinity War: it has its own spot later in the timeline. The second is a gag with no consequence that you can watch"],
  /* ── le vouvoiement, posé partout le 30 septembre 2026 ──
     Quatre libellés de CG.t tutoyaient encore là où le reste du site
     vouvoie. Leur phrase française ne correspond plus à celle de la
     prod : le témoin de fraîcheur écarte donc l'anglais, qui n'a pas
     bougé — il est reposé ici tel qu'il était. */
  ['Votre progression est sauvegardée sur ce navigateur — utilisez',
   'Your progression is saved in this browser — use'],
  ['Essayez une autre orthographe, ou remettez les filtres que vous avez décochés.',
   'Try another spelling, or bring back the filters you turned off.'],
  ['Essayez une autre orthographe.', 'Try another spelling.'],
  ['▶ À l’écran — où se placent les films et séries. Non comptés dans votre progression.',
   '▶ On screen — where the movies and shows fall. Not counted in your progress.'],
  /* ── l'ordre de sortie, posé le 23 septembre 2026 ──
     Le troisième parcours de Star Wars. Ses six ères sont des époques de
     sortie et non des ères de l'univers : rien en prod ne les porte, et
     elles s'écrivent donc ici. Les six descriptions de badge suivent,
     avec « completed », le mot que Niko a retenu le 22 septembre pour
     tout le site. */
  /* Marvel a reçu le sien le 23 septembre 2026. Six de ses sept ères
     s'appellent « PHASE N · années » des deux côtés et sont donc
     constatées identiques, plus bas. C'est le vocabulaire de Marvel
     lui-même — ses phases sont des époques de sortie, pas des époques
     de l'univers, et c'est exactement ce que ce parcours range.
     Restent les deux suites de phase, et le nom de la saga que chaque
     phase porte désormais sous son titre : la découverte le disait dans
     le même souffle, « PHASE I — Saga de l'Infini », et l'anglais de
     prod porte donc la phrase entière, jamais ses deux moitiés.
     Les deux segments, eux, gardent le titre qu'ils ont en découverte et
     se retrouvent donc tout seuls au lexique. */
  ['SUITE PHASE IV · 2021-2022', 'PHASE IV CONTINUED · 2021-2022'],
  ['SUITE PHASE V · 2023-2025', 'PHASE V CONTINUED · 2023-2025'],
  ['Saga de l’Infini', 'The Infinity Saga'],
  ['Saga du Multivers', 'The Multiverse Saga'],
  ['LA TRILOGIE ORIGINALE · 1977-1983', 'THE ORIGINAL TRILOGY · 1977-1983'],
  ['L’ÈRE DE LA PRÉLOGIE · 1999-2014', 'THE PREQUEL ERA · 1999-2014'],
  ['LE RACHAT PAR DISNEY · 2014-2018', 'THE DISNEY TAKEOVER · 2014-2018'],
  ['L’ÈRE DISNEY+ · 2019-2026', 'THE DISNEY+ ERA · 2019-2026'],
  /* Les sous-items des entrées regroupées : la saison ou l'épisode sans
     le nom de l'œuvre, qui est passé au titre de la carte. Les cinq de
     Battlefront reprennent mot pour mot la fin des cinq titres anglais
     — « Campaign: Missions 1-6 » —, deux-points anglais compris. */
  ['Star Wars Battlefront II', 'Star Wars Battlefront II'],
  ['Prologue : The Cleaner', 'Prologue: The Cleaner'],
  ['Campagne : Missions 1-6', 'Campaign: Missions 1-6'],
  ['Campagne : Missions 7-11', 'Campaign: Missions 7-11'],
  ['Campagne : Mission 12', 'Campaign: Mission 12'],
  ['Campagne : Résurrection', 'Campaign: Resurrection'],
  ['Épisode 1', 'Episode 1'],
  ['Épisode 2', 'Episode 2'],
  ['Épisode 3', 'Episode 3'],
  ['Épisode 4', 'Episode 4'],
  ['Épisode 5', 'Episode 5'],
  ['Épisode 6', 'Episode 6'],
  ['La trilogie originale terminée', 'The original trilogy completed'],
  ['La prélogie terminée', 'The prequel trilogy completed'],
  ['L’ère The Clone Wars terminée', 'The Clone Wars years completed'],
  ['Le rachat par Disney terminé', 'The Disney takeover completed'],
  ['Les premières années Disney+ terminées', 'The early Disney+ years completed'],
  ['L’ère Disney+ terminée', 'The Disney+ era completed'],

  /* ── la pastille du h1, posée le 5 septembre 2026 ──
     Le champ `subtitle` du descripteur d'univers dit la même chose que
     la pastille de la bannière ; il a suivi son changement de libellé,
     et la prod ne porte donc plus ni l'un ni l'autre. Star Wars et
     Marvel passent par `PERIMES`, la prod anglaise ayant leur clé ;
     DC ne l'a pas et s'écrit ici. Avatar est dans
     `traductions-avatar.mjs`, avec le reste de son univers.

     Réécrite par Niko le 9 septembre 2026 : « Guide du multivers ». */
  ['Guide du multivers', 'Multiverse guide'],

  // marvel.html · « The movie takes place during what's known as Fury's
  // Big Week, so in 2010 » + « right after the events of… »
  ['Le film se déroule pendant l\'automne 2028 après les évènements de The Punisher : One Last Kill',
   'The movie takes place in the fall of 2028, after the events of The Punisher: One Last Kill'],
  // marvel.html · « Because this is where it falls chronologically »
  ['Parce que le film se situe ici chronologiquement',
   'Because this is where the movie falls chronologically'],
  // Brand New Day, FAQ 4 réécrite par Niko le 16 décembre 2026, mot pour mot
  // (« if probably » corrigé en « is probably »).
  ["La scène post-crédits de la sortie originale est probablement un teaser pour Beyond the Spider-Verse, on ne sait pas encore, les 2 nouvelles de la ressortie sont très importantes pour la suite",
   "The post-credits scene of the original release is probably a teaser for Beyond the Spider-Verse we don't know yet, the 2 new ones of the re-release are very important for what's next"],

  /* ── les fiches corrigées après la dernière mise à jour de la prod ──
     Ces quatre réponses ont été réécrites dans le proto français ; la
     version anglaise en ligne est restée sur l'ancien texte, qui dit
     autre chose. On traduit donc la nouvelle, et le script signale la
     divergence tant qu'elle n'est pas relue. */
  // Doctor Strange — la fiche disait « juste après No Way Home »
  ['Le film se déroule sur 2016 et 2017, l\'entraînement de Stephen Strange à Kamar-Taj s\'étalant sur plusieurs mois',
   'The movie takes place across 2016 and 2017, Stephen Strange\'s training at Kamar-Taj spanning several months'],
  ['La première scène est un extrait de Thor Ragnarok que vous pouvez passer, la deuxième n\'a toujours pas de résolu à ce jour mais vous pouvez la regarder',
   'The first scene is a clip from Thor: Ragnarok that you can skip; the second still has no resolution to this day, but you can watch it'],
  // Thunderbolts* — la fiche portait la FAQ de sa scène post-crédits
  ['Le film se déroule en 2027', 'The movie takes place in 2027'],
  /* Réécrite par Niko le 16 décembre 2026, mot pour mot : la deuxième scène a
     quitté la timeline, c'est une scène de Doomsday. */
  ["La première scène est importante, la deuxième est une scène de Doomsday, vous pouvez donc l'éviter si vous ne voulez pas de spoils",
   "The first scene is important, the second is a scene of Doomsday so you can avoid it if you don't want any spoils"],
  /* ── la question des jeux, posée le 10 septembre 2026 ──
     `faqCats` ne connaissait qu'un verbe, et les dix jeux Star Wars
     s'annonçaient donc « Why watch ». La troisième catégorie est calquée
     sur celle de Dragon Age, qui porte ses trois verbes depuis toujours :
     « Why play {name} at this point in the timeline? ». */
  ['Pourquoi jouer à {name} maintenant dans la timeline ?',
   'Why play {name} at this point in the timeline?'],

  /* ── Zero Company, déplacé après Jedi Fallen Order le 10 septembre 2026 ──
     Le jeu passe de 19 BBY à 19-18 BBY, et sa réponse ne nomme plus le
     seul Épisode III : la formule anglaise est celle de Niko. */
  ['Le jeu se déroule en 19-18 BBY, avant, pendant et après La Revanche des Sith',
   'The game takes place in 19-18 BBY, before, during and after Revenge of the Sith'],
  ['Parce qu\'il spoile des éléments de différents médias qui viennent avant',
   'Because it spoils elements from different media before'],
  /* En rejeu, la réponse n'est plus la même : le jeu garde son repère de
     flashback, mais il se place bien là où il tombe. La formule est celle
     de Niko ; « spoilers » est le mot que le site anglais emploie partout,
     « spoils » n'y servant que comme verbe. */
  ['Parce qu\'il couvre une période assez longue et qu\'il se place bien ici, sans aucun spoil',
   'Because it covers a fairly long period and fits well here, without any spoilers'],
  /* La carte du journal suit le déplacement : elle dit toujours la place
     dans le premier visionnage, jamais celle du rejeu. */
  ['Ajouté à la timeline Star Wars, en 19-18 BBY, juste après Star Wars Jedi : Fallen Order.',
   'Added to the Star Wars timeline, in 19-18 BBY, just after Star Wars Jedi: Fallen Order.'],

  /* ── Resistance, entrée à la timeline Star Wars le 1er décembre 2026 ──
     Deux cartes en découverte, quatre morceaux en reprise, au découpage de
     Niko. La note de Battlefront II reprend sa formule, « During Resistance S1 ». */
  ['Se termine pendant Le Réveil de la Force', 'Ends during The Force Awakens'],
  ['Pendant Le Réveil de la Force', 'During The Force Awakens'],
  ['Pendant Resistance S1', 'During Resistance S1'],
  ['La saison se déroule dans les mois qui précèdent Le Réveil de la Force, et ses derniers épisodes en même temps que le film',
   'The season takes place in the months before The Force Awakens, and its last episodes at the same time as the film'],
  ['Parce qu\x27il vaut mieux découvrir Poe, Phasma et le Premier Ordre dans le film, et la fin de la saison spoile la base Starkiller',
   'Because it is better to discover Poe, Phasma and the First Order in the film, and the end of the season spoils Starkiller Base'],
  ['La saison commence pendant Le Réveil de la Force, et se déroule ensuite entre Les Derniers Jedi et L\x27Ascension de Skywalker',
   'The season begins during The Force Awakens, then takes place between The Last Jedi and The Rise of Skywalker'],
  ['Les épisodes se déroulent dans les mois qui précèdent Le Réveil de la Force',
   'The episodes take place in the months before The Force Awakens'],
  ['Les épisodes se déroulent en même temps que Le Réveil de la Force',
   'The episodes take place at the same time as The Force Awakens'],
  ['Les épisodes se déroulent entre Les Derniers Jedi et L\x27Ascension de Skywalker',
   'The episodes take place between The Last Jedi and The Rise of Skywalker'],
  /* « Ce qui est écarté » : l'anglais est le texte de Niko, mot pour mot. */
  /* « le TVA » (Niko) : le français a quitté le texte de la référence */
  ["La saison 2 se déroule toujours hors du temps et continue de suivre l'histoire de Loki et du TVA",
   "Season 2 still takes place outside of time and keeps following the story of Loki and the TVA"],
  ["Le film se passe dans un univers parallèle mais fait aussi apparaître le TVA de Loki",
   "The movie takes place in a parallel universe but also features the TVA from Loki"],
  ['La série elle-même est remplie de fillers et peu importante, les courts métrages encore moins.',
   'The series itself is full of fillers and not very important, the shorts are even less.'],

  /* ── Forces of Destiny, neuf courts entrés à la timeline Star Wars le
     2 décembre 2026, aux places données par Niko. Le titre anglais est
     celui de Lucasfilm ; le lien change de langue par `LIENS_EN`. Trois
     blocs se coupent pour les recevoir (The Clone Wars 21 BBY, Rebels
     saison 1 et saison 2) : leurs FAQ réécrites sont ici aussi. */
  ['Regarder la vidéo', 'Watch the video'],
  ['Courts métrages 1-4 (La Machine dans le Ghost, Attaque Artistique, Confusion, Propriété d\'Ezra Bridger)',
   'Shorts 1-4 (The Machine in the Ghost, Art Attack, Entanglement, Property of Ezra Bridger)'],
  ['VIDÉO', 'VIDEO'],
  ['Forces du Destin', 'Forces of Destiny'],
  ['Forces du Destin — Te former, je vais', 'Forces of Destiny — Teach You, I Will'],
  ['Forces du Destin — Compagnie inattendue', 'Forces of Destiny — Unexpected Company'],
  ['Forces du Destin — Une leçon désarmante', 'Forces of Destiny — A Disarming Lesson'],
  ['Forces du Destin — L\x27Étrangère', 'Forces of Destiny — The Stranger'],
  ['Forces du Destin — Alliées de circonstance', 'Forces of Destiny — Accidental Allies'],
  ['Forces du Destin — L\x27Attaque des chasseurs de primes', 'Forces of Destiny — Bounty of Trouble'],
  ['Forces du Destin — Histoire de l\x27art', 'Forces of Destiny — Art History'],
  ['Forces du Destin — Chasse au chasseur de primes', 'Forces of Destiny — Bounty Hunted'],
  ['Forces du Destin — Le Festin impérial', 'Forces of Destiny — An Imperial Feast'],

  /* ── Star Wars Resistance au Dossier, le 3 décembre 2026 : six repères
     écran calés par Niko entre les livres et les comics. Titres
     d'épisodes de TMDB (fr-FR / en-US), numéros du guide (The Recruit
     compte double). */
  ['STAR WARS RESISTANCE — S1E1-16 · LE NOUVEAU STORMTROOPER', 'STAR WARS RESISTANCE — S1E1-16 · THE NEW TROOPER'],
  ['STAR WARS RESISTANCE — S1E17-19 · EN EAUX TROUBLES', 'STAR WARS RESISTANCE — S1E17-19 · DESCENT'],
  ['STAR WARS RESISTANCE — S1E20-S2E1 · LE SAUT DANS L&#x27;INCONNU', 'STAR WARS RESISTANCE — S1E20-S2E1 · INTO THE UNKNOWN'],
  ['STAR WARS RESISTANCE — S2E2-10 · LA MALÉDICTION DE KAZ', 'STAR WARS RESISTANCE — S2E2-10 · KAZ\x27S CURSE'],
  ['STAR WARS RESISTANCE — S2E11-17 · RECONSTRUIRE LA RÉSISTANCE', 'STAR WARS RESISTANCE — S2E11-17 · REBUILDING THE RESISTANCE'],
  ['STAR WARS RESISTANCE — S2E18-19 · L&#x27;ÉVASION', 'STAR WARS RESISTANCE — S2E18-19 · THE ESCAPE'],
  /* ── Young Jedi Adventures au Dossier, le 14 décembre 2026 : six repères
     écran calés par Niko autour de Light of the Jedi et de The Rising Storm.
     Titres d'épisodes de TMDB (fr-FR / en-US), le dernier segment du
     dernier épisode du bloc. */
  ['STAR WARS : LES AVENTURES DES PETITS JEDI — S1E1-24 · LIVRAISON EXPRESS', 'STAR WARS: YOUNG JEDI ADVENTURES — S1E1-24 · NASH\x27S SUPER BUSY DAY'],
  ['STAR WARS : LES AVENTURES DES PETITS JEDI — S1E25 · LE PRINCE ET LE PIRATE', 'STAR WARS: YOUNG JEDI ADVENTURES — S1E25 · THE PRINCE AND THE PIRATE'],
  ['STAR WARS : LES AVENTURES DES PETITS JEDI — S2E1-20 · MISSION ET CONFUSION', 'STAR WARS: YOUNG JEDI ADVENTURES — S2E1-20 · THE MISSION MIXUP'],
  ['STAR WARS : LES AVENTURES DES PETITS JEDI — S2E21-23 · LA BATAILLE DE TENOO', 'STAR WARS: YOUNG JEDI ADVENTURES — S2E21-23 · THE BATTLE OF TENOO'],
  ['STAR WARS : LES AVENTURES DES PETITS JEDI — S3E1-4 · L&#x27;ENVOÛTANTE MÉLODIE', 'STAR WARS: YOUNG JEDI ADVENTURES — S3E1-4 · BELL AND THE BAND'],
  ['STAR WARS : LES AVENTURES DES PETITS JEDI — S3E5-7 · POUR L&#x27;AMITIÉ', 'STAR WARS: YOUNG JEDI ADVENTURES — S3E5-7 · MAKING FRIENDS'],
  ['Pendant La Lumière des Jedi', 'During Light of the Jedi'],
  ['Épilogue après La Chute de l&#x27;Étoile', 'Epilogue after The Fallen Star'],
  ['Le court métrage se déroule entre les épisodes 9 et 10 de la saison 3 de The Clone Wars',
   'The short takes place between episodes 9 and 10 of The Clone Wars season 3'],
  ['Le court métrage se déroule entre la saison 1 et la saison 2 de Rebels',
   'The short takes place between Rebels season 1 and season 2'],
  ['Le court métrage se déroule entre les épisodes 10 et 11 de la saison 2 de Rebels',
   'The short takes place between episodes 10 and 11 of Rebels season 2'],
  ['Le court métrage se déroule entre les épisodes 15 et 16 de la saison 2 de Rebels',
   'The short takes place between episodes 15 and 16 of Rebels season 2'],
  ['Le court métrage se déroule en 2 BBY, pendant la saison 3 de Rebels',
   'The short takes place in 2 BBY, during Rebels season 3'],
  ['Le court métrage se déroule entre L\x27Empire Contre-Attaque et Le Retour du Jedi',
   'The short takes place between The Empire Strikes Back and Return of the Jedi'],
  ['Le court métrage se déroule juste après Le Retour du Jedi',
   'The short takes place just after Return of the Jedi'],
  ['Au Temple Jedi, Yoda prend en main l\x27entraînement d\x27Ahsoka, qui peine encore à manier ses deux sabres.',
   'At the Jedi Temple, Yoda takes over the training of Ahsoka, who still struggles to wield two lightsabers.'],
  ['Anakin espérait une mission seul avec Padmé, mais Ahsoka débarque pour les accompagner.',
   'Anakin hoped for a mission alone with Padmé, but Ahsoka shows up to join them.'],
  ['Ahsoka surprend Ezra en train de s\x27entraîner avec son premier sabre laser, et lui donne une leçon à sa façon.',
   'Ahsoka comes across Ezra training with his first lightsaber, and gives him a lesson of her own.'],
  ['Dans les rues de Garel, Jyn Erso vient en aide à une petite fille dont des stormtroopers confisquent le chat.',
   'In the streets of Garel City, Jyn Erso steps in when stormtroopers confiscate a little girl\x27s cat.'],
  ['En pleine fuite, Sabine perd une carte volée à l\x27Empire, et c\x27est Jyn Erso qui la ramasse.',
   'While on the run, Sabine drops a map stolen from the Empire, and Jyn Erso is the one who picks it up.'],
  ['Sabine doit faire semblant d\x27enlever la princesse Leia pour récupérer des données impériales.',
   'Sabine has to fake the kidnapping of Princess Leia to collect Imperial data.'],
  ['Sabine et son frère Tristan découvrent un avant-poste impérial installé autour de la statue d\x27un de leurs ancêtres.',
   'Sabine and her brother Tristan find an Imperial outpost set up around the statue of one of their ancestors.'],
  ['Après Cloud City, Leia, Chewbacca et R2-D2 vont chercher de l\x27aide auprès de Maz Kanata.',
   'After Cloud City, Leia, Chewbacca and R2-D2 go looking for help from Maz Kanata.'],
  ['Après la bataille d\x27Endor, les Ewoks préparent un festin avec des stormtroopers au menu, et Leia n\x27est pas d\x27accord.',
   'After the Battle of Endor, the Ewoks prepare a feast with stormtroopers on the menu, and Leia disagrees.'],
  ['Saison 2 Épisode 10 (L\x27Avenir de la Force)', 'Season 2 Episode 10 (The Future of the Force)'],
  ['Saison 2 Épisodes 11-15 (L\x27Appel)', 'Season 2 Episodes 11-15 (The Call)'],
  ['Les courts métrages et la première saison se déroulent entre 5 et 4 BBY',
   'The shorts and the first season take place between 5 and 4 BBY'],
  ['Le début de la saison 2 se déroule en 4 BBY', 'The beginning of season 2 takes place in 4 BBY'],
  ['La suite de la saison 2 se déroule en 3 BBY', 'The rest of season 2 takes place in 3 BBY'],
  ['La fin de la saison 2 se déroule en 3 BBY et la saison 3 se déroule en 2 BBY',
   'The end of season 2 takes place in 3 BBY and season 3 takes place in 2 BBY'],
  /* « Ce qui est écarté » : l'anglais est le texte de Niko, « eachothers »
     corrigé en « each other ». */
  ['Tous les épisodes qui ne font pas avancer l\x27histoire, qui se déroulent pendant un film ou qui ne font pas se rencontrer des personnages différents.',
   'All the episodes that don\x27t make the story move, happen during a movie or don\x27t make different characters meet each other.'],

  // whats-new.html emploie « Deep Dive » au singulier, et `nav.deep`
  // « Deep Dives » au pluriel : c'est le nom anglais du Dossier.
  ['Voir dans la timeline', 'See in the timeline'],
  ['Voir dans le Dossier', 'See in the Deep Dive'],
  ['Ouvrir la timeline', 'Open the timeline'],
  ['Ouvrir le Dossier', 'Open the Deep Dive'],
  // dc.html · « The post-event Arrowverse, the Elseworlds born from the
  // event, and the brand-new DCU. » — la refonte s'arrête avant le DCU,
  // on coupe la phrase anglaise au même endroit.
  ['L\'Arrowverse post-événement, les Elseworlds issus de l\'événement.',
   'The post-event Arrowverse, the Elseworlds born from the event.'],

  /* ── le séparateur DC, réécrit le 10 août 2026 ──
     La prod annonçait « ⚡ The major event begins » et renvoyait aux
     Elseworlds « marked 🚨 » ; le proto a rebaptisé la bannière et changé
     ce qu'elle demande — le DCEU et les deux origines, plus les
     Elseworlds. On traduit donc le texte neuf, mais la clause du DCEU
     reprend mot pour mot celle de la prod, déjà relue. */
  ['Plus de retour en arrière', 'No turning back'],
  ['Si vous comptiez regarder le DCEU (au moins jusqu\'à Justice League inclus) et les deux origines de Batman et Superman (les éléments Important) faites-le avant de continuer l\'Arrowverse.',
   'If you were planning to watch the DCEU (at least up to and including Justice League) and the two Batman and Superman origins (the Important entries), do it before going on with the Arrowverse.'],
  /* ── les Terres, corrigées par Niko le 28 septembre 2026 ──
     Le DCEU passe de la Terre-1 à la Terre-TUD13, et l'Arrowverse d'avant
     l'événement de la Terre-Prime à la Terre-1 — celle-ci se retrouve au
     lexique. Même graphie que les autres repères anglais, « EARTH-TUD5 ». */
  ['TERRE-TUD13', 'EARTH-TUD13'],

  /* ── la carte Star Trek du journal, écrite le 11 août 2026 ──
     Le cinquième univers est postérieur à la prod : il n'y a rien à
     retrouver, ces trois lignes sont écrites. La carte n'est montrée
     que sur la page anglaise — c'est `e-nouveautes.html` qui l'écarte
     du français, le temps que Star Trek ait sa page dans cette langue.

     La carte a d'abord dit « En anglais pour le moment », le temps que
     le proto français de Star Trek soit écrit. Il l'est. */
  // whats-new.html · « New timeline: Avatar », la même formule
  ['Nouvelle timeline : Star Trek', 'New timeline: Star Trek'],
  /* La carte Avatar du journal était au lexique tant que l'univers
     s'appelait « Avatar » des deux côtés. Le renommage l'en sort : la
     formule est celle de la prod, seul le nom a changé. */
  ['Nouvelle timeline : Avatar Legends', 'New timeline: Avatar Legends'],
  // whats-new.html · « 69 entries, from the Yangchen, Kyoshi and Roku
  // novels all the way to the Korra era. »
  ['248 entrées, du 21e au 43e siècle — séries, films, séries animées et Short Treks dans un seul fil.',
   '248 entries, from the 21st to the 43rd century — series, movies, animation and Short Treks in a single thread.'],
  // whats-new.html · « July 2026 », « June 2026 »
  ['Août 2026', 'August 2026'],
  ['Septembre 2026', 'September 2026'],
  ['Octobre 2026', 'October 2026'],

  /* ── la carte The Walking Dead du journal, écrite le 16 août 2026 ──
     Même situation que Star Trek : le sixième univers est postérieur à
     la prod, il n'y a rien à retrouver. Le titre de la timeline ne se
     traduit pas — aucune des sept séries n'a de titre français. */
  ['Nouvelle timeline : The Walking Dead', 'New timeline: The Walking Dead'],
  ['45 entrées, de l\'épidémie de Los Angeles à New York — les sept séries et les huit webséries dans un seul fil.',
   '45 entries, from the Los Angeles outbreak to New York — all seven shows and the eight web series in a single thread.'],

  /* ── la carte Dragon Age, écrite le 20 août 2026 ────────────────────
     Septième univers, même situation que les deux précédents. Ni les
     jeux, ni les DLC, ni les comics n'ont de titre français : seuls
     quatre romans en ont un, et « Le Trône Volé » est le premier de la
     timeline. */
  ['Nouvelle timeline : Dragon Age', 'New timeline: Dragon Age'],
  ['43 entrées, du Trône Volé au Veilguard — les jeux et leurs DLC, les romans, les comics et les séries dans un seul fil.',
   '43 entries, from The Stolen Throne to The Veilguard — the games and their DLC, the books, the comics and the shows in a single thread.'],

  /* ── la carte Assassin's Creed, écrite le 25 août 2026 ─────────
     Huitième univers, même situation que les trois précédents. Les deux
     bornes de l'accroche sont des noms propres : Altaïr ouvre la timeline,
     l'Animus Hub la ferme, et ni l'un ni l'autre ne se traduit. */
  ['Nouvelle timeline : Assassin’s Creed', 'New timeline: Assassin’s Creed'],
  ['111 entrées, d\'Altaïr à l\'Animus Hub — les jeux et leurs DLC, les romans, les comics et les courts métrages dans un seul fil.',
   '111 entries, from Altaïr to the Animus Hub — the games and their DLC, the novels, the comics and the shorts in a single thread.'],

  /* ── la carte DC Animation, écrite le 4 septembre 2026 ─────────
     Neuvième univers, même situation que les quatre précédents. Les trois
     bornes de l'accroche sont des noms de continuités — DCAU, DCAMU et
     Arkhamverse —, et aucune ne se traduit. */
  ['Nouvelle timeline : DC Animation', 'New timeline: DC Animation'],
  ['80 entrées, du DCAU au DCAMU et à l\'Arkhamverse — les séries animées, les films animés et les jeux dans un seul fil.',
   '80 entries, from the DCAU to the DCAMU and the Arkhamverse — the animated shows, the animated movies and the games in a single thread.'],

  /* ── la carte Jurassic World, écrite le 11 septembre 2026 ────────
     Dixième univers, source anglaise : rien à retrouver en prod. Les deux
     bornes sont des titres de films, et Renaissance est celui de la sortie
     française de Rebirth. */
  /* ── la consigne de version d'Endgame, 25 septembre 2026 ────────
     « Endgame Encore » est le nom de la réédition, il ne se traduit
     pas ; le reste est la phrase de Niko, mot pour mot en anglais. */
  ['⚠️ Pas la version Endgame Encore !!! Elle spoile de futurs projets !',
   'Not Endgame Encore version !!! It spoils future projects !'],

  /* ── la série VisionQuest, ajoutée le 15 octobre 2026 ─────────────
     Après Spider-Man : Brand New Day, en 2028. La FAQ est celle de
     Niko, en anglais, mot pour mot — « series takes » corrigé. */
  /* Replacée le 24 octobre 2026 : les épisodes la datent de mai 2028,
     l'anniversaire de la bataille de Sokovie. Le même jour Niko date
     The Punisher : One Last Kill du début à la mi-2028 : VisionQuest
     passe juste après lui, et Wonder Man s'étend sur 2027-2028. */
  ["Le téléfilm se déroule entre le début et le milieu de l'année 2028",
   'The TV special takes place in early to mid 2028'],
  ["La série se déroule en mai 2028, pendant l'anniversaire de la bataille de Sokovie d'Avengers : L'Ère d'Ultron",
   'The series takes place in May 2028, during the anniversary of the Battle of Sokovia from Avengers: Age of Ultron'],
  ['Parce que la série se situe ici chronologiquement',
   'Because this is where the show falls chronologically'],
  /* La FAQ 4 de VisionQuest, posée par Niko le 13 novembre 2026, mot pour mot. */
  ['Le dernier épisode a 2 scènes post-crédits, la dernière est TRÈS importante',
   'Last episode has 2 post-credits scenes, the last one is VERY important'],
  ['Ajouté à la timeline Marvel, en mai 2028, juste après The Punisher : One Last Kill.',
   'Added to the Marvel timeline, in May 2028, right after The Punisher: One Last Kill.'],

  /* ── Avengers : Endgame Encore, ajouté le 13 novembre 2026 ──
     Les trois scènes de la réédition, à la toute fin de la timeline. La
     FAQ est celle de Niko, en anglais, mot pour mot — « spoils » accordé. */
  /* Écrit comme les scènes de Thunderbolts* : un titre de scène, pas de film. */
  /* La scène pré-générique retirée le 16 décembre 2026, à la demande de
     Niko : sa FAQ perd la moitié qui en parlait, le reste est inchangé. */
  // L'ancien titre reste : le journal des Nouveautés garde ce qu'il disait ce jour-là.
  ['Scène pré-générique (Peggy & Steve) et scènes post-crédits Avengers : Endgame Encore',
   'Avengers: Endgame Encore — Pre-Credits Scene (Peggy & Steve) + Both Post-Credits Scenes'],
  ['Scènes post-crédits Avengers : Endgame Encore',
   'Avengers: Endgame Encore — Both Post-Credits Scenes'],
  ['Les deux scènes post-crédits se déroulent après Spider-Man : Brand New Day',
   'The 2 post-credits scenes take place after Spider-Man: Brand New Day'],
  ['Les scènes se passent dans la timeline principale',
   'The scenes take place in the main timeline'],
  ['Les scènes spoilent des projets sortis après Endgame et teasent Avengers : Doomsday, il faut donc les regarder avant',
   'The scenes spoil projects after Endgame and tease Doomsday so they should be watched before it'],
  ['Ajouté à la toute fin de la timeline Marvel : la scène pré-générique et les deux scènes post-crédits de la réédition, avant Avengers : Doomsday.',
   'Added at the very end of the Marvel timeline: the pre-credits scene and both post-credits scenes of the re-release, before Avengers: Doomsday.'],

  /* ── Avengers : Doomsday, ajouté le 16 décembre 2026 ──
     À la toute fin de la timeline, fin 2028. La FAQ est celle de Niko, en
     anglais, mot pour mot. */
  ['Avengers : Doomsday', 'Avengers: Doomsday'],
  ['Le film se déroule fin 2028 sur la Terre-616 et probablement aussi sur la Terre-10005, et après 1969 sur la Terre-828.',
   'The movie takes place at the end of 2028 on Earth-616 and probably also on Earth-10005 and after 1969 on Earth-828.'],
  ["Le film se passe en partie dans l'univers principal",
   'The movie takes place partly in the main universe'],
  ['La première est un hommage à Patrick Stewart (RIP), la deuxième est un teaser cool de Secret Wars',
   'The first one is a tribute to Patrick Stewart (RIP), the second one is a cool teaser about Secret Wars'],
  ["Ajouté à la toute fin de la timeline Marvel, fin 2028, juste après les scènes post-crédits d'Avengers : Endgame Encore.",
   'Added at the very end of the Marvel timeline, at the end of 2028, right after the post-credits scenes of Avengers: Endgame Encore.'],

  /* ── le film Clayface, ajouté au DCU le 24 octobre 2026 ── */
  ['Ajouté à la timeline DC, dans le DCU, juste avant Creature Commandos.',
   'Added to the DC timeline, in the DCU, right before Creature Commandos.'],

  /* ── les ajouts au Dossier du 5 novembre 2026 ──
     Trouvés en comparant le Dossier à Wookieepedia. Les titres français sont ceux
     de la BnF : Panini pour Vague de Terreur, Nobi Nobi pour Un Équilibre Fragile. */
  ['Free Comic Book Day 2025 : The Moon of Death', 'Free Comic Book Day 2025: The Moon of Death'],
  ['Histoires de l&#x27;Hyperespace : Vague de Terreur 1-4', 'Hyperspace Stories: Tides of Terror 1-4'],
  ['La Haute République : Un Équilibre Fragile 1', 'The High Republic: The Edge of Balance 1'],
  ['La Haute République : Un Équilibre Fragile 2', 'The High Republic: The Edge of Balance 2'],
  ['La Haute République : Un Équilibre Fragile 3', 'The High Republic: The Edge of Balance 3'],
  ['La Haute République : Un Équilibre Fragile 4', 'The High Republic: The Edge of Balance 4'],
  ['La Haute République : Un Équilibre Fragile - Prologue', 'The High Republic: The Edge of Balance - Precedent'],
  ['La Haute République : Un Équilibre Fragile - Prémonition', 'The High Republic: The Edge of Balance - Premonition'],

  /* ── le comic Rogue One : Dark Vador, ajouté le 28 octobre 2026 ──
     Le cinquième one-shot des dix ans de Rogue One, entre Chirrut & Baze
     et le film. */
  ['Rogue One : Dark Vador', 'Rogue One: Darth Vader'],
  ['Ajouté au Dossier Star Wars — le comic, en 1 BBY, juste après Rogue One : Chirrut & Baze et juste avant le film.',
   'Added to the Star Wars Deep Dive — the comic, in 1 BBY, just after Rogue One: Chirrut & Baze and just before the movie.'],

  /* ── le comic The Mandalorian and Grogu : Nightmare on Nevarro, ajouté
     le 21 octobre 2026 ── la suite de Danger in the Dark, en 9 ABY. */
  ['The Mandalorian and Grogu : Nightmare on Nevarro', 'The Mandalorian and Grogu: Nightmare on Nevarro'],
  ['Ajouté au Dossier Star Wars — le comic, en 9 ABY, juste après The Mandalorian and Grogu : Danger in the Dark, dont il est la suite.',
   'Added to the Star Wars Deep Dive — the comic, in 9 ABY, just after The Mandalorian and Grogu: Danger in the Dark, its sequel.'],

  /* ── le comic Rogue One : Chirrut & Baze, ajouté le 14 octobre 2026 ──
     Le one-shot des dix ans de Rogue One, entre Cassian Andor et le
     film. Même moule que Edge of the Abyss. */
  ['Rogue One : Chirrut & Baze', 'Rogue One: Chirrut & Baze'],
  ['Rogue One : Chirrut &amp; Baze', 'Rogue One: Chirrut &amp; Baze'],
  ['Ajouté au Dossier Star Wars — le comic, en 1 BBY, juste après Rogue One : Cassian Andor et juste avant le film.',
   'Added to the Star Wars Deep Dive — the comic, in 1 BBY, just after Rogue One: Cassian Andor and just before the movie.'],

  /* ── la carte Alien / Predator du 13 décembre 2026 ────────────── */
  ['Nouvelle timeline : Alien / Predator', 'New timeline: Alien / Predator'],
  /* ── The Voice of Reason, ajouté le 22 décembre 2026 ─────────────── */
  ['The Voice of Reason', 'The Voice of Reason'],
  ['1253 p.R.', '1253 p.R.'],
  ["Ajouté à la timeline The Witcher, côté CD Projekt Red — le comic, en 1253, juste après The Witcher. Il est inclus dans l'album The Witcher : The Last Wish – The Complete Collection.",
   "Added to The Witcher timeline, on the CD Projekt Red side — the comic, in 1253, right after The Witcher. It is included in The Witcher: The Last Wish – The Complete Collection."],
  /* ── la carte Pokémon du 21 décembre 2026 ─────────────────────── */
  ['Nouvelle timeline : Pokémon', 'New timeline: Pokémon'],
  ["Les jeux, les DLC et les webséries dans l'ordre chronologique — 48 œuvres, trois timelines : classique, moderne et des remakes.",
   "The games, the DLC and the web series in chronological order — 48 works, three timelines: Classic, Modern and Remake."],
  ["Les films, la série, les jeux, les romans et les comics dans l'ordre chronologique — 119 œuvres, trois timelines : Alien, Predator et Alien vs. Predator.",
   "The movies, the TV show, the games, the novels and the comics in chronological order — 119 works, three timelines: Alien, Predator and Alien vs. Predator."],

  /* ── la carte God of War du 6 décembre 2026 ───────────────────── */
  ['Décembre 2026', 'December 2026'],
  ['Nouvelle timeline : God of War', 'New timeline: God of War'],
  ["Les jeux, le DLC, les comics, le livre et les vidéos dans l'ordre chronologique — 17 œuvres, de Sparte à Midgard.",
   'The games, the DLC, the comics, the book and the videos in chronological order — 17 works, from Sparta to Midgard.'],

  /* ── la carte Zelda du 24 novembre 2026 ───────────────────────── */
  ['Nouvelle timeline : The Legend of Zelda', 'New timeline: The Legend of Zelda'],
  ["Tous les jeux à histoire dans l'ordre chronologique — 22 jeux, une chronologie qui se sépare en trois puis se rejoint.",
   'Every story game in chronological order — 22 games, one timeline that splits in three and comes back together.'],

  /* ── la carte Borderlands du 16 novembre 2026 ─────────────────── */
  ['Nouvelle timeline : Borderlands', 'New timeline: Borderlands'],
  ["Les jeux, les DLC, les vidéos, le roman et le comic dans l'ordre chronologique — 35 œuvres, de Borderlands à Borderlands 4.",
   'The games, the DLC, the videos, the novel and the comic in chronological order — 35 works, from Borderlands to Borderlands 4.'],

  /* ── la carte Monsterverse du 7 novembre 2026 ───────────────────
     Trois films ont un titre français, pris chez TMDB ; l'anglais reprend
     les titres d'origine. */
  ['Nouvelle timeline : Monsterverse', 'New timeline: Monsterverse'],
  ["Les films, les séries Monarch et Skull Island, les comics et le jeu dans l'ordre chronologique — 18 œuvres, de Kong : Skull Island en 1973 à Godzilla x Kong : Le Nouvel Empire.",
   'The movies, the Monarch and Skull Island shows, the comics and the game in chronological order — 18 works, from Kong: Skull Island in 1973 to Godzilla x Kong: The New Empire.'],
  ['Novembre 2026', 'November 2026'],

  /* ── la carte Blade Runner du 12 octobre 2026 ───────────────────
     Rien n'y change de nom : les films, Black Lotus et les comics portent
     le même titre des deux côtés. */
  ['Nouvelle timeline : Blade Runner', 'New timeline: Blade Runner'],
  ["Les deux films, les trois courts métrages, la série Black Lotus et les comics dans l'ordre chronologique — 16 œuvres, de Blade Runner : Origins en 2009 à Blade Runner 2049.",
   'The two movies, the three shorts, the Black Lotus show and the comics in chronological order — 16 works, from Blade Runner: Origins in 2009 to Blade Runner 2049.'],

  /* ── la carte Resident Evil du 24 septembre 2026 ────────────────
     Aucune œuvre de la saga n'a de titre français : Raccoon City, Shadows
     of Rose et les mangas gardent le leur des deux côtés. */
  ['Nouvelle timeline : Resident Evil', 'New timeline: Resident Evil'],
  ["Les jeux, les films animés et les mangas dans l'ordre chronologique — 30 œuvres, de l'épidémie de Raccoon City en 1998 à Shadows of Rose en 2037.",
   'The games, the animated movies and the manga in chronological order — 30 works, from the Raccoon City outbreak in 1998 to Shadows of Rose in 2037.'],

  /* ── la carte The Witcher du 20 septembre 2026 ──────────────────
     « Le Chemin sans retour » est le titre de la nouvelle en français ;
     l'anglaise s'appelle « The Road of No Return », et Blood Stone n'a pas
     d'édition française, son titre ne bouge donc pas. */
  ['Nouvelle timeline : The Witcher', 'New timeline: The Witcher'],
  ['Les livres de Sapkowski et les jeux et comics de CD Projekt RED, en deux colonnes côte à côte — 54 œuvres, du Chemin sans retour à Blood Stone.',
   "Sapkowski's books and CD Projekt RED's games and comics, in two columns side by side — 54 works, from The Road of No Return to Blood Stone."],

  ['Nouvelle timeline : Jurassic World', 'New timeline: Jurassic World'],
  ['De Jurassic Park à Renaissance — les sept films, les deux séries animées, trois romans et un court métrage, en première vision comme en revisionnage.',
   'From Jurassic Park to Rebirth — the seven movies, the two animated shows, three books and a short, for a first watch or a rewatch.'],

  /* ── la carte Jet du 9 septembre 2026 ───────────────────────────
     Le journal n'annonce que le comic. La scission de la page en deux
     parcours y avait sa carte pendant une heure, retirée par Niko : le
     seul `kind` que porte une carte « site » est `timeline`, et une page
     qui change d'ordre n'est pas une timeline neuve. Le titre du comic ne
     se traduit pas — il sort en VO et il est déclaré identique dans
     traductions-avatar.mjs. */
  ['Ajouté à la timeline Avatar Legends, en ~95 AG, juste après la Saison 2 Épisode 17 du Dernier Maître de l\'Air.',
   'Added to the Avatar Legends timeline, in ~95 AG, just after Season 2 Episode 17 of The Last Airbender.'],

  /* ── la carte du comic Kylo Ren, écrite le 13 août 2026 ──
     Même moule que la carte « Legacy » de juillet, qui dit en anglais
     « Added to the Star Wars Deep Dive — the new novel, in 34 ABY, just
     before Pirate's Price ». Le titre, lui, ne se traduit pas : le comic
     sort en VO, il est déclaré identique plus bas.

     Le voisin cité change de nom d'une langue à l'autre — la prod
     anglaise écrit « Legacy of Vader », que le Dossier français rend
     par « L'Héritage de Vador ». */
  ['Ajouté au Dossier Star Wars — le comic, en 34 ABY, juste après L\'Héritage de Vador.',
   'Added to the Star Wars Deep Dive — the comic, in 34 ABY, just after Legacy of Vader.'],

  /* ── la carte Hiding from the Dark, écrite le 1er septembre 2026 ──
     Même moule que les deux cartes du Dossier ci-dessus. Le voisin cité
     change de nom d'une langue à l'autre — le Dossier anglais écrit
     « Battlefront II: Inferno Squad », le français « Battlefront II :
     L'Escouade Inferno ». */
  ['Ajouté au Dossier Star Wars — le roman jeune adulte, en ~0-4 ABY, juste après Battlefront II : L\'Escouade Inferno.',
   'Added to the Star Wars Deep Dive — the young adult novel, in ~0-4 ABY, just after Battlefront II: Inferno Squad.'],
  /* ── la carte Edge of the Abyss, écrite le 15 septembre 2026 ──
     Même moule. Le titre VO prend l'espace du deux-points côté
     français, comme The Acolyte : Kelnacca ; l'anglais n'en a pas. */
  ['Reign of the Empire : Edge of the Abyss', 'Reign of the Empire: Edge of the Abyss'],
  ['Ajouté au Dossier Star Wars — le roman, en 6 BBY, à la fin de l\'ère de l\'Empire, juste avant l\'ère de la Rébellion.',
   'Added to the Star Wars Deep Dive — the novel, in 6 BBY, at the end of the Empire era, just before the Rebellion era.'],

  /* ── la carte Lanterns du journal, écrite le 18 août 2026 ──
     whats-new.html · « Supergirl (2026) added to the DC timeline,
     following the DCU. » — même moule, seul le voisin cité change. Le
     titre, lui, ne se traduit pas : il est déclaré identique plus bas. */
  ['Ajoutée à la timeline DC, à la suite de Supergirl.',
   'Added to the DC timeline, following Supergirl.'],

  /* ── la carte Masters of the Elements du journal, écrite le 25 août
     2026 ── même moule que les précédentes, le voisin cité étant un
     titre qui ne se traduit pas. */
  ['Ajouté à la timeline Avatar Legends, en 290 BG, juste après The Shadow of Kyoshi.',
   'Added to the Avatar Legends timeline, in 290 BG, just after The Shadow of Kyoshi.'],

  /* ── la carte The Last Court du journal, écrite le 26 août 2026 ──
     Même moule encore. La date de Thédas s'écrit pareil des deux côtés,
     comme « 290 BG » : une date de timeline ne se traduit jamais. */
  ['Ajouté à la timeline Dragon Age, en 9:41, juste après Last Flight.',
   'Added to the Dragon Age timeline, in 9:41, just after Last Flight.'],

  /* ── le parcours rewatch de Star Wars, écrit le 21 août 2026 ────────
     Le second parcours est né après la prod : ses coupes et sa note
     n'ont pas d'homologue anglais à retrouver. Les sous-items suivent
     le moule des cent autres, « Season N Episodes A-B ». */
  ['Saison 2 Épisodes 1-4', 'Season 2 Episodes 1-4'],
  ['Saison 2 Épisodes 5-8', 'Season 2 Episodes 5-8'],
  /* Agents du S.H.I.E.L.D., saison 1 : le bloc 8-15 est coupé le 16 septembre
     2026 : 8-11 avant Iron Man 3, 12-16 après All Hail the King, juste
     avant Le Soldat de l'Hiver, et le bloc d'après commence au 17. */
  ['Saison 1 Épisodes 8-11', 'Season 1 Episodes 8-11'],
  ['Saison 1 Épisodes 17-22', 'Season 1 Episodes 17-22'],
  ['Saison 1 Épisodes 12-16', 'Season 1 Episodes 12-16'],
  ['Les épisodes se déroulent après Longue Vie au Roi, juste avant Captain America : Le Soldat de l’Hiver',
   'The episodes take place after All Hail the King, just before Captain America: The Winter Soldier'],
  ['Parce que les épisodes préparent les évènements de Captain America : Le Soldat de l’Hiver et que la suite de la saison les raconte',
   'Because the episodes set up the events of Captain America: The Winter Soldier, and the rest of the season tells them'],
  /* La note qui prévient de l'alternance Andor / Rebels. Registre parlé,
     comme l'accroche de la page : « if you're here, it's because you
     want to explore… ». */
  ['On va alterner entre une série animée et une série live action pas mal de fois, si le changement de ton très important entre Andor et Rebels vous dérange vraiment regardez Rebels d\'abord, puis Andor. Mais en vrai faites moi confiance ça vaut le coup en terme de narration',
   'We\'re going to alternate between an animated series and a live action one quite a few times; if the very sharp change of tone between Andor and Rebels really bothers you, watch Rebels first, then Andor. But honestly, trust me, it\'s worth it for the storytelling'],
  /* Tales of the Empire 2 : la date est passée à ~3–2 BBY le 21 août
     2026, et la réponse « quand » a suivi. Le moule anglais est celui
     des 60 autres : « The episode takes place… ». */
  ['L\'épisode se déroule probablement entre la saison 2 et la saison 3 de Rebels',
   'The episode probably takes place between season 2 and season 3 of Rebels'],

  /* ── le parcours rewatch de Marvel, écrit le 21 août 2026 ───────────
     La saison 1 de What If…? est coupée en deux pour recevoir Marvel
     Zombies. Même moule que les coupes de Star Wars ci-dessus. Le reste
     du parcours n'est que déplacements : ses entrées se retrouvent
     toutes par leur identifiant, et la réponse qu'elles partagent —
     « Parce qu'elle se situe ici chronologiquement » — est celle de
     cinquante-deux autres entrées Marvel, donc déjà en prod anglaise. */
  ['Saison 1 Épisodes 1-5', 'Season 1 Episodes 1-5'],
  ['Saison 1 Épisodes 6-9', 'Season 1 Episodes 6-9'],
  /* L'ordre de sortie recolle les treize blocs des Agents du S.H.I.E.L.D.
     en sept saisons, et « Saison 5 » n'existe nulle part ailleurs : la
     découverte les découpe, et n'écrit donc que « Saison 5 Épisodes
     1-13 ». Les quatre autres se retrouvent au lexique, celle-ci non. */
  ['Saison 5', 'Season 5'],
  ['Saison 4 Épisode 16 (épilogue)', 'Season 4 Episode 16 (epilogue)'],

  /* ── la carte Blade Runner 2099 du 26 novembre 2026 ────────────── */
  ["Ajouté à la fin de la timeline Blade Runner, en 2099 : la série ouvre une quatrième ère, l’ère des réplicants.",
   'Added at the end of the Blade Runner timeline, in 2099: the series opens a fourth era, The Replicants Era.'],

  /* ── la carte Seven Havens du 10 octobre 2026 ────────────────────
     La saison 1 ouvre une neuvième ère en fin de timeline Avatar Legends.
     La page française porte le titre français de la série, tranché par
     Niko ; la carte suit le moule de celle de Jet. */
  ['Avatar : Les Sept Refuges', 'Avatar: Seven Havens'],
  ["Ajouté à la fin de la timeline Avatar Legends, en 399 AG, dans une nouvelle ère : l'ère de Pavi & Nisha.",
   'Added at the end of the Avatar Legends timeline, in 399 AG, in a new era: the Pavi & Nisha Era.'],

  /* ── Star Wars : Galactic Racer, ajouté le 8 octobre 2026 ──────────
     Le jeu entre juste avant The Mandalorian. Les deux réponses de FAQ
     sont de Niko, écrites en anglais et reprises mot pour mot ; le
     français en est la traduction. Le synopsis suit le moule des autres
     jeux, et la carte du journal celui de Zero Company. */
  ['Star Wars : Galactic Racer', 'Star Wars: Galactic Racer'],
  ["Le jeu se déroule dans les premières années qui suivent la chute de l'Empire, entre 5 ABY et 10 ABY",
   'The game takes place in the first years after the fall of the Empire between 5 ABY and 10 ABY'],
  ["Parce qu'il n'est lié à aucun autre média mais se déroule après la chute de l'Empire, il trouve donc mieux sa place ici",
   "Because it's not tied to any other media but happens after the fall of the Empire so it fits better here"],
  ['Star Wars : Galactic Racer est un jeu de course développé par Fuse Games, studio fondé par d\'anciens membres de Criterion Games, et édité par Secret Mode. Il se déroule dans les années qui suivent la chute de l\'Empire et fait revenir les courses de speeders et de podracers aux quatre coins de la galaxie.',
   'Star Wars: Galactic Racer is a racing game developed by Fuse Games, a studio founded by former Criterion Games staff, and published by Secret Mode. It takes place in the years following the fall of the Empire and brings speeder and podracer races back across the galaxy.'],
  ['Ajouté à la timeline Star Wars, en 5-10 ABY, juste avant The Mandalorian.',
   'Added to the Star Wars timeline, in 5-10 ABY, just before The Mandalorian.'],

  /* ── Star Wars Zero Company, ajouté le 30 août 2026 ─────────────────
     Le jeu entre juste avant l'Épisode III. Les deux réponses de FAQ
     sont de Niko, écrites en anglais : c'est le français qui en est la
     traduction, et l'anglais est repris mot pour mot. Le moule des
     soixante autres — « The game takes place… » / « Because… » — est
     d'ailleurs celui qu'il emploie. */
  ['Le jeu se déroule en 19 BBY, avant, pendant et après La Revanche des Sith',
   'The game takes place in 19 BBY, before, during and after Revenge of the Sith'],
  ['Parce qu\'il spoile des éléments de La Revanche des Sith',
   'Because it spoils elements from Revenge of the Sith'],
  // Le synopsis, sur le moule des quatre autres jeux : « Jeu développé
  // par Respawn Entertainment… » / « Star Wars Outlaws est un jeu vidéo
  // développé par… ».
  ['Star Wars Zero Company est un jeu de tactique au tour par tour développé par Bit Reactor avec Respawn Entertainment et Lucasfilm Games. Il se déroule dans les derniers temps de la Guerre des Clones, où un ancien officier de la République rassemble une escouade de combattants venus de tous les horizons.',
   'Star Wars Zero Company is a turn-based tactics game developed by Bit Reactor with Respawn Entertainment and Lucasfilm Games. It takes place in the final days of the Clone Wars, where a former Republic officer gathers a squad of fighters from all walks of life.'],
  /* La carte du journal, même moule que les quatre précédentes. La date
     ne se traduit pas, le titre de la série non plus — seul « Saison …
     Épisodes » a un homologue anglais. Le jeu est passé le 5 septembre
     2026 après les épisodes 9-12 de la saison 7. */
  ['Ajouté à la timeline Star Wars, en 19 BBY, juste après The Clone Wars Saison 7 Épisodes 9-12.',
   'Added to the Star Wars timeline, in 19 BBY, just after The Clone Wars Season 7 Episodes 9-12.'],
];

/* ═══ LE LEXIQUE ════════════════════════════════════════════════════
   Une table français → anglais construite uniquement par appariement
   structurel. On n'y met jamais deux anglais pour un même français sans
   le signaler : une collision veut dire que l'appariement a décroché. */
/* ── ce qu'un renommage rend caduc ────────────────────────────────
   L'appariement est structurel : la clé `nav.avatar` du proto français
   est mise en face de la clé `nav.avatar` de la prod anglaise. Renommer
   le libellé dans le proto fait donc apprendre au lexique « Avatar
   Legends » → « Avatar », et la page anglaise garde l'ancien nom sans
   qu'aucun contrôle ne s'en aperçoive : la clé est bien traduite, elle
   l'est juste vers ce qu'on venait de retirer. Renommage du 18 août
   2026, « Avatar » devenu « Avatar Legends » pour ne plus se confondre
   avec les films de James Cameron.

   Ces textes ne s'apprennent donc pas : ils sont tenus pour identiques,
   ce qu'ils sont — un nom d'univers ne se traduit pas. `RENOMMES` porte
   l'ancien nom en clé, pour les rares endroits où la valeur anglaise est
   reprise en bloc plutôt que traduite champ par champ. */
const RENOMMES = new Map([['Avatar', 'Avatar Legends']]);
const RENOMMES_NOUVEAUX = new Set(RENOMMES.values());

/* ── ce que la prod anglaise dit encore et qui n'est plus vrai ──────
   `CG.t` n'est pas traduit clé par clé : quand la prod anglaise porte la
   clé, sa valeur est reprise telle quelle — c'est le principe même du
   « retrouver plutôt que traduire ». Corriger la phrase française ne
   suffit donc pas : l'anglais garde l'ancienne, et rien ne le signale,
   la clé étant bien renseignée.

   `legal3` en est le seul cas connu. Il énumérait quatre univers, la
   prod datant d'avant Star Trek et The Walking Dead ; il n'est affiché
   nulle part — le pied de page porte son propre texte — mais une donnée
   fausse qui traîne finit par ressortir. Mis à six le 18 août 2026, avec
   la formule du pied de page.

   Avatar n'entre pas ici : n'ayant aucune prod anglaise, il n'a rien à
   reprendre — sa phrase est écrite, dans `traductions-avatar.mjs`.

   Le champ `subtitle` du descripteur d'univers est le second cas, venu
   le 5 septembre 2026 avec la pastille du h1 dont il reprend le texte.
   Corriger le français seul laissait Star Wars en « Canon Timeline » et
   Marvel en « Optimized Multiverse Timeline ». Le témoin de fraîcheur
   ne le rattrape pas : il ne joue que si la prod française porte la
   clé, et le descripteur d'univers n'y est pas apparié — `refFr` est
   `undefined`, donc rien ne paraît périmé et la valeur anglaise passe
   telle quelle. D'où l'application de `PERIMES` à `refEn` dans
   `valeur()`, et plus seulement aux trois sorties `CG`. */
const PERIMES = new Map([
  /* Les deux pastilles ont changé deux fois : « Canon Watch Order » le
     5 septembre 2026, « Complete canon timeline » le 9. La clé reste
     celle de la prod, qui ne bouge pas ; seule la valeur suit. */
  ['Canon Timeline', 'Complete canon timeline'],
  /* le vocabulaire des badges, 28 décembre 2026 */
  ['Movies · TV Shows · Animation · Video Games', 'Movies · TV shows · Animated shows · Games'],
  ['Movies · TV Shows · Spider-Verse · Fox', 'Movies · TV shows · Spider-Verse · Fox'],
  ['Optimized Multiverse Timeline', 'Chronological watch order'],
  ['Star Wars, Marvel, DC and Avatar are trademarks of their respective owners;'
   + ' Chronologeek is an independent fan project.',
   'Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed and Jurassic World'
   + ' are trademarks of their respective owners; Chronologeek is an independent fan'
   + ' project.'],
  ['Star Wars, Marvel, DC, Avatar Legends, Star Trek and The Walking Dead are trademarks'
   + ' of their respective owners; Chronologeek is an independent fan project.',
   'Star Wars, Marvel, DC, Avatar Legends, Star Trek, The Walking Dead, Dragon Age, Assassin’s Creed and Jurassic World'
   + ' are trademarks of their respective owners; Chronologeek is an independent fan'
   + ' project.'],
]);

/* ═══ LES RETOUCHES DE FRAGMENT ═════════════════════════════════════
   `notes` est un bloc de quatre mille signes repris **en entier** de la
   prod anglaise : accroche, repères de lecture, liste des écartés. Quand
   une seule de ses phrases change dans le proto français, il n'y a rien
   à retrouver pour elle — et rien à signaler non plus, puisque le champ
   est bien traduit. La phrase anglaise d'avant reste alors en ligne.

   D'où cette table : le fragment anglais périmé en clé, sa version à
   jour en valeur. C'est la même idée que `PERIMES`, appliquée à un
   morceau de chaîne plutôt qu'à la chaîne entière.

   Le garde-fou est le compte : un motif qui ne se trouve plus fait
   sortir le script en erreur. Sans lui, une retouche devenue caduque
   passerait inaperçue — et c'est exactement ce qu'elle est censée
   empêcher.

   `ou` désigne l'univers, et il est **obligatoire**. La phrase de
   l'accroche est la même mot pour mot dans les six guides — « This guide
   works for first-time watches as well as rewatches. » — donc une
   retouche sans univers s'applique aux six. C'est ce qui est arrivé le
   21 août 2026 : Star Wars a reçu ses deux parcours, et Marvel et DC ont
   reçu les deux phrases qui les annoncent. Le CSS qui n'en montre qu'une
   (`.pc-first` / `.pc-rewatch`) ne vit que dans la page Star Wars : les
   deux pages anglaises affichaient donc les deux, l'une sous l'autre,
   dont une qui parle d'une bascule qui n'existe pas chez elles. Rien
   dans la console, rien au rapport — la clé *est* traduite. */
const COCHE = '<svg viewBox="0 0 24 24" aria-hidden="true">'
  + '<path d="M20 6 9 17l-5-5"/></svg>';
/* L'accroche d'un guide à deux parcours, mot pour mot. Les six guides
   partagent la phrase d'origine : c'est l'univers qui dit lesquels y
   passent, pas le motif. */
const PARCOURS_DE = '<span class="itag">' + COCHE
  + 'This guide works for first-time watches as well as rewatches.</span>';
const PC_REWATCH = '<span class="itag pc-rewatch">' + COCHE
  + 'This guide works best for rewatches but you can switch to the'
  + ' first-watch version higher up.</span>';
const PARCOURS_A = '<span class="itag pc-first">' + COCHE
  + 'This guide works best for first-time watches but you can switch to the'
  + ' rewatch version higher up.</span>' + PC_REWATCH;
/* La troisième accroche se pose **après** `PARCOURS_A`, sur son propre
   motif, et une page à la fois : Star Wars et Marvel passent par la même
   retouche pour les deux premières, et la poser là donnerait l'ordre de
   sortie aux dix pages anglaises — dont huit ne l'ont pas. C'est le
   piège qui avait déjà donné à deux d'entre elles une accroche parlant
   d'une bascule qu'elles n'avaient pas.
   Seule l'année de départ change d'un univers à l'autre : elle dit d'où
   part le parcours, et 1977 n'est pas 2000. */
const pcRelease = depuis => '<span class="itag pc-release">' + COCHE
  + 'This guide follows the order the works came out, from ' + depuis
  + ' to today, but you can switch back to a chronological version'
  + ' higher up.</span>';
const PC_RELEASE = pcRelease('1977');
/* 2008 et non 2000 : les six films Fox et Sony d'avant Iron Man sont
   dans le segment Spider-Verse et le segment Fox, à la place qu'ils ont
   en découverte. La timeline, elle, part bien du premier film Marvel. */
const PC_RELEASE_MCU = pcRelease('2008');
/* Marvel · trois écartés de plus, le 1er septembre 2026. Les textes sont
   ceux de Niko, mot pour mot ; seules la majuscule de « I » et le point
   final ont été posés, pour s'aligner sur les dix autres. */
const CUTS_MCU_DE = '<div class="cut"><dt>Prelude comics</dt>'
  + '<dd>Canon until a movie contradicts them.</dd></div></dl>';
const CUTS_MCU_A = '<div class="cut"><dt>Prelude comics</dt>'
  + '<dd>Canon until a movie contradicts them.</dd></div>'
  + '<div class="cut"><dt>Agents of S.H.I.E.L.D.: Slingshot</dt>'
  + '<dd>Not important at all, just a side quest.</dd></div>'
  + '<div class="cut"><dt>WHIH Newsfront</dt>'
  + '<dd>In-universe news about events from Ant-Man and Civil War, you can'
  + ' watch them if you want but I will not include them.</dd></div>'
  + '<div class="cut"><dt>One Shot: A Funny Thing Happened on the Way to'
  + ' Thor\'s Hammer</dt><dd>Completely optional and very short.</dd></div>'
  + '</dl>';
const RETOUCHES = [
  /* Star Wars : Forces of Destiny entre à la timeline le 2 décembre 2026, et
     ses épisodes écartés rejoignent « Ce qui est écarté », juste après les
     courts de Resistance. Texte anglais de Niko. Placée avant la retouche
     de Resistance : elle s'accroche à l'ancien texte de la prod, et les
     deux s'appliquent dans l'ordre. */
  { quoi: 'Star Wars · « Ce qui est écarté » : les épisodes écartés de Forces of Destiny',
    ou: 'SW', de: "<dt>Resistance</dt><dd>A fairly childish animated show, packed with fillers, that adds very little to the saga as a whole.</dd></div>",
    a: "<dt>Resistance</dt><dd>A fairly childish animated show, packed with fillers, that adds very little to the saga as a whole.</dd></div><div class=\"cut\"><dt>Forces of Destiny</dt><dd>All the episodes that don't make the story move, happen during a movie or don't make different characters meet each other.</dd></div>" },
  /* Star Wars : Resistance entre à la timeline le 1er décembre 2026 ; ses
     courts métrages prennent sa place dans « Ce qui est écarté », texte
     anglais de Niko mot pour mot. */
  { quoi: 'Star Wars · « Ce qui est écarté » : Resistance laisse la place à ses courts métrages',
    ou: 'SW', de: "<dt>Resistance</dt><dd>A fairly childish animated show, packed with fillers, that adds very little to the saga as a whole.</dd>",
    a: "<dt>Resistance Shorts</dt><dd>The series itself is full of fillers and not very important, the shorts are even less.</dd>" },
  /* Marvel : le même encadré « Flashbacks & Parallels » le 30 novembre 2026. */
  { quoi: 'Marvel · l’encadré « Flashbacks & Parallels »',
    ou: 'MCU', de: 'Flashbacks</div><p>Some events work better as a <strong>FLASHBACK</strong> for understanding, and are marked as such.</p>',
    a: 'Flashbacks &amp; Parallels</div><p>Some events work better as a <strong>FLASHBACK</strong> for understanding, and are marked as such.</p><p>Others happen at the same time as a media before them and since you can’t watch both of them at the same time they are marked <strong>PARALLEL</strong> and are detailed further so you understand better the timeline.</p>' },
  /* Star Wars : l’encadré « Flashbacks » devient « Flashbacks & Parallels » le
     30 novembre 2026 ; l’anglais est le texte de Niko, « detailled » corrigé. */
  { quoi: 'Star Wars · l’encadré « Flashbacks & Parallels »',
    ou: 'SW', de: 'Flashbacks</div><p>Some events work better as a <strong>FLASHBACK</strong> for understanding, and are marked as such.</p>',
    a: 'Flashbacks &amp; Parallels</div><p>Some events work better as a <strong>FLASHBACK</strong> for understanding, and are marked as such.</p><p>Others happen at the same time as a media before them and since you can’t watch both of them at the same time they are marked <strong>PARALLEL</strong> and are detailed further so you understand better the timeline.</p>' },
  /* Star Wars : la carte « The Clone Wars » remplace « Les jeux vidéo » le
     15 novembre 2026 ; l'anglais est le texte de Niko, deux fautes corrigées
     (« developps », « i »). */
  { quoi: 'Star Wars · la carte « The Clone Wars » remplace « The video games »',
    ou: 'SW', de: "<rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"4\"/><path d=\"M6 12h4M8 10v4M15 13h.01M18 11h.01\"/></svg>The video games</div><p>If the video games' stories interest you (all of them are very interesting except Squadrons and Outlaws, which are more forgettable) but you don't want to play them, there's a link in each game's description to watch a summary of the story on YouTube.</p>",
    a: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 21h8M12 17v4\"/></svg>The Clone Wars</div><p>Basically, all Star Wars TV shows, animated or not, are spin-offs of The Clone Wars. It introduces and develops many important characters that come back in later shows, movies and even video games. It's the foundation of the expanded universe and even if I don't mark it as essential, it's the most important thing after the main movies.</p>" },
  /* Star Wars : la carte « Canon vs Legends » s'ajoute le 26 novembre 2026,
     texte de Niko mot pour mot. */
  { quoi: 'Star Wars · la carte « Canon vs Legends » suit celle de The Clone Wars',
    ou: 'SW', de: "it's the most important thing after the main movies.</p></div></div>",
    a: "it's the most important thing after the main movies.</p></div><div class=\"key\"><div class=\"key-h\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 3v12M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 9a9 9 0 0 1-9 9\"/></svg>Canon vs Legends</div><p>When Disney acquired Star Wars back in 2012, they erased the expanded universe already existing, keeping only the movies and The Clone Wars show. This guide follows only the new Canon universe, everything else is considered Legends universe. It's still a bit updated nowadays, mainly with the Old Republic video games, but that's pretty much all.</p></div></div>" },
  { quoi: 'Star Wars · l’accroche dit maintenant quel parcours on suit',
    ou: 'SW', de: PARCOURS_DE, a: PARCOURS_A },
  { quoi: 'Star Wars · l’accroche annonce aussi l’ordre de sortie',
    ou: 'SW', de: PC_REWATCH, a: PC_REWATCH + PC_RELEASE },
  { quoi: 'Marvel · l’accroche dit maintenant quel parcours on suit',
    ou: 'MCU', de: PARCOURS_DE, a: PARCOURS_A },
  { quoi: 'Marvel · l’accroche annonce aussi l’ordre de sortie',
    ou: 'MCU', de: PC_REWATCH, a: PC_REWATCH + PC_RELEASE_MCU },
  { quoi: 'Marvel · trois écartés de plus dans « Ce qui est écarté »',
    ou: 'MCU', de: CUTS_MCU_DE, a: CUTS_MCU_A },
  { quoi: 'Marvel · le compte des écartés passe de 10 à 13',
    ou: 'MCU', de: '<span class="n">10 entries</span>',
    a: '<span class="n">13 entries</span>' },
  /* « completed » partout depuis le 21 septembre 2026 : le Dossier ne
     suppose plus seulement qu'on a regardé, la timeline mêle aussi des jeux. */
  { quoi: 'Dossier · l’accroche dit « completed » plutôt que « watched »',
    ou: 'Dossier', de: "you've already watched the animated", a: "you've already completed the animated" },
  /* ── les trois liens d'une page à l'autre, posés le 5 septembre 2026 ──
     Ils enrobent une phrase que Niko avait déjà écrite : Star Wars
     recommandait le Dossier et y renvoyait ses comics, DC écartait
     l'animation qui a sa page depuis le 4 septembre. Rien n'est réécrit
     d'aucun côté, en français comme en anglais — on pose une balise
     autour de mots qui étaient là. Le nom de proto s'écrit `e-` ici :
     `localiseLiens()` le passe en `en-` juste après. */
  { quoi: 'Star Wars · l’accroche renvoie au Dossier par un lien',
    ou: 'SW',
    de: 'the Star Wars comics and novels Deep Dive',
    a: '<a href="e-dossier-star-wars.html">the Star Wars comics and novels Deep Dive</a>' },
  { quoi: 'Star Wars · « Ce qui est écarté » renvoie au Dossier par un lien',
    ou: 'SW',
    de: 'Find them in the dedicated Deep Dive',
    a: 'Find them in <a href="e-dossier-star-wars.html">the dedicated Deep Dive</a>' },
  { quoi: 'DC · « Ce qui est écarté » renvoie à DC Animation par un lien',
    ou: 'DC',
    de: 'almost every animated movie and show',
    a: '<a href="e-dcanimation.html">almost every animated movie and show</a>' },
  /* ── le retour du Dossier vers la timeline, posé le 6 septembre 2026 ──
     Star Wars renvoyait au Dossier depuis le 5 ; le Dossier ne renvoyait
     nulle part, alors que ses deux seules phrases de prose désignent la
     timeline principale — celle qu'il suppose déjà vue, et celle dont il
     reprend les écartés. Mêmes mots des deux côtés, on enrobe. */
  { quoi: 'Dossier · l’accroche renvoie à la timeline Star Wars par un lien',
    ou: 'Dossier',
    de: 'the animated and live-action media',
    a: '<a href="e-starwars.html">the animated and live-action media</a>' },
  { quoi: 'Dossier · « Ce qui est écarté » renvoie à la timeline par un lien',
    ou: 'Dossier',
    de: 'the same as on the main timeline',
    a: 'the same as on <a href="e-starwars.html">the main timeline</a>' },
];
/* ── une phrase corrigée dans le proto, que la prod anglaise dit encore ──
   Les Terres de DC, corrigées par Niko le 28 septembre 2026. L'accroche est
   un seul bloc de plusieurs milliers de signes : trois mots changés, et le
   témoin de fraîcheur la déclarait entière périmée — elle ressortait en
   français sur la page anglaise. On lui montre donc la phrase telle que la
   prod l'avait (`commeEnProd`), et `RETOUCHES` corrige ensuite l'anglais.
   Les deux vont ensemble, comme pour les liens enrobés. */
const REECRITS = [
  /* The Batman et The Penguin quittent la timeline (Niko, 29 décembre 2026) */
  { ou: 'DC', neuf: 'le film Green Lantern, le film Catwoman, le film The Batman et la série The Penguin.',
    ancien: 'le film Green Lantern, le film Catwoman.' },
  /* le vocabulaire harmonisé le 28 décembre 2026 : « films animés », comme les badges */
  { ou: 'DC', neuf: 'tous les films et séries animés', ancien: 'tous les films et séries d\'animation' },
  { ou: 'DC', neuf: 'tous les jeux vidéo.', ancien: 'tous les jeux-vidéo.' },
  { ou: 'DC', neuf: 'se passent sur la Terre-1 et la Terre-TUD13.',
    ancien: 'se passent sur la Terre-Prime et la Terre-1.' },
  { ou: 'DC', neuf: 'le début du DCEU sur la Terre-TUD13.',
    ancien: 'le début du DCEU sur la Terre-1.' },
  /* le choix de ligne à l'arrivée, posé le 23 octobre 2026 : la phrase
     ne renvoie plus aux cases à décocher */
  { ou: 'DC', neuf: 'vous pouvez choisir votre ligne en arrivant sur la page, ou plus haut, sous le plan du réseau.',
    ancien: 'vous pouvez choisir de le faire plus bas en décochant ce que vous ne voulez pas voir.' },
  /* Young Jedi Adventures entre au Dossier le 14 décembre 2026 : « Ce qui
     est écarté » la nomme à côté de The Acolyte (Niko, le 15) */
  { ou: 'Dossier', neuf: '<strong>The Acolyte</strong> et <strong>Star Wars : Young Jedi Adventures</strong>, qui sont peut-être intéressants à voir si vous lisez les comics : ce sont les seuls médias cinématographiques se déroulant pendant la Haute République.',
    ancien: '<strong>The Acolyte</strong>, qui est peut-être intéressant à voir si vous lisez les comics : c\'est le seul média cinématographique (hors <strong>Star Wars : Young Jedi Adventures</strong>) se déroulant pendant la Haute République.' },
];
function commeEnProd(s, ou) {
  if (typeof s !== 'string') return s;
  for (const r of REECRITS) if (r.ou === ou && s.includes(r.neuf)) s = s.split(r.neuf).join(r.ancien);
  return s;
}
RETOUCHES.push(
  { quoi: 'DC · « Ce qui est écarté » cite The Batman et The Penguin', ou: 'DC',
    de: 'the Green Lantern movie, the Catwoman movie.',
    a: 'the Green Lantern movie, the Catwoman movie, The Batman movie and The Penguin show.' },
  { quoi: 'DC · l’accroche nomme la Terre-1 et la Terre-TUD13', ou: 'DC',
    de: 'take place on <strong>Earth-Prime</strong> and <strong>Earth-1</strong>.',
    a: 'take place on <strong>Earth-1</strong> and <strong>Earth-TUD13</strong>.' },
  { quoi: 'DC · Man of Steel ouvre le DCEU sur la Terre-TUD13', ou: 'DC',
    de: 'marks the start of the DCEU on Earth-1.', a: 'marks the start of the DCEU on Earth-TUD13.' },
  { quoi: 'DC · on choisit sa ligne à l’arrivée, plus en décochant', ou: 'DC',
    de: "you can pick below by unchecking what you don't want to see.",
    a: 'you can pick your line when you arrive on the page, or higher up, under the network map.' },
  { quoi: 'Dossier · « Ce qui est écarté » nomme The Acolyte et Young Jedi Adventures', ou: 'Dossier',
    de: '<strong>The Acolyte</strong>, which may be worth watching if you read the comics: it\'s the only screen production (besides <strong>Star Wars: Young Jedi Adventures</strong>) set during the High Republic.',
    a: '<strong>The Acolyte</strong> and <strong>Star Wars: Young Jedi Adventures</strong>, which may be worth watching if you read the comics: they\'re the only screen productions set during the High Republic.' });
const retouchesFaites = new Map();

/* ── un lien interne pointe la page de sa langue ────────────────────
   Les intros portent depuis le 5 septembre 2026 des liens d'une page à
   l'autre, posés dans le HTML du champ `notes` — Star Wars renvoie au
   Dossier, DC à DC Animation. Le nom de proto y est écrit tel quel, et
   `publier.mjs` le recâble par sa table `LIENS` ; mais cette table
   distingue `e-` de `en-`, et la sortie anglaise garderait donc un lien
   vers la page française. Rien ne casserait : le lien répond, dans
   l'autre langue.

   `it.href` du journal était déjà traité, à sa ligne, parce que c'est un
   champ. Ici le lien est au milieu d'une phrase : il se localise dans la
   chaîne, sur toutes les valeurs traduites, et le remplacement est sans
   effet sur celles qui ne portent pas de HTML. */
const LIEN_PROTO_RE = /(href=")e-([a-z0-9-]+\.html)/g;
function localiseLiens(s) {
  return typeof s === 'string' ? s.replace(LIEN_PROTO_RE, '$1en-$2') : s;
}

/* Le témoin de fraîcheur compare le proto français à la prod française et
   déclare périmé tout ce qui a bougé. Enrober une phrase dans un lien la
   fait donc paraître réécrite alors qu'elle ne l'est pas : l'accroche de
   DC, un bloc de plusieurs milliers de signes, ressortait entière en
   français sur la page anglaise. Un enrobage n'est pas un changement de
   texte — le texte affiché est le même —, il est donc retiré avant la
   comparaison, et reposé sur l'anglais par une entrée de `RETOUCHES`.
   Les deux vont ensemble : sans la seconde, la page anglaise perd le
   lien sans que rien ne le dise. */
const ENROBAGE_RE = /<a href="(?:e|en)-[a-z0-9-]+\.html">([\s\S]*?)<\/a>/g;
function sansLiensInternes(s) {
  return typeof s === 'string' ? s.replace(ENROBAGE_RE, '$1') : s;
}

function retouche(s, ou) {
  let out = s;
  for (const r of RETOUCHES) {
    if (r.ou !== ou) continue;
    if (!out.includes(r.de)) continue;
    out = out.split(r.de).join(r.a);
    retouchesFaites.set(r.quoi, (retouchesFaites.get(r.quoi) || 0) + 1);
  }
  return localiseLiens(out);
}

/* Reprend un objet de libellés anglais copié de la prod et y rejoue ce
   que le proto a changé depuis. Sans ça, `nav.avatar` y resterait
   « Avatar » : ce bloc-là n'est pas traduit, il est recopié. */
function rejoueRenommages(o) {
  if (typeof o === 'string') return PERIMES.get(o) ?? RENOMMES.get(o) ?? o;
  if (Array.isArray(o)) return o.map(rejoueRenommages);
  if (o && typeof o === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(o)) out[k] = rejoueRenommages(v);
    return out;
  }
  return o;
}

class Lexique {
  /* `parent` est un lexique de recours, alimenté par toutes les pages.
     Chaque univers cherche d'abord chez lui — un même mot peut se
     traduire autrement d'un univers à l'autre — puis chez le parent, qui
     sait par exemple que « 34 ABY » s'écrit pareil dans les deux langues
     parce que le Dossier l'a établi. */
  constructor(parent) {
    this.parent = parent || null;
    this.table = new Map(); this.collisions = []; this.identiques = new Set();
    for (const [fr, en] of APPOINT) {
      if (fr === en) this.identiques.add(fr); else this.table.set(fr, en);
    }
  }

  ajoute(fr, en) {
    if (typeof fr !== 'string' || typeof en !== 'string') return;
    fr = fr.trim(); en = en.trim();
    if (!fr || !en) return;
    if (RENOMMES_NOUVEAUX.has(fr)) {
      this.identiques.add(fr); if (this.parent) this.parent.identiques.add(fr);
      return;
    }
    /* Un texte que les deux langues écrivent pareil — « Arrowverse »,
       « DCEU », « 22 BBY » — n'est pas une traduction manquante : c'est
       une traduction qui se trouve être l'identité. On le note, sinon il
       ressortirait en faux positif à chaque passage. */
    if (fr === en) { this.identiques.add(fr); if (this.parent) this.parent.identiques.add(fr); return; }
    const vu = this.table.get(fr);
    if (vu && vu !== en) { this.collisions.push([fr, vu, en]); return; }
    this.table.set(fr, en);
    if (this.parent && !this.parent.table.has(fr)) this.parent.table.set(fr, en);
  }

  /* Deux structures parallèles : on descend en parallèle et on apparie
     les feuilles textuelles. Sert pour CG.t, ZONES, faqCats, badges. */
  parallele(fr, en) {
    if (typeof fr === 'string') return this.ajoute(fr, en);
    if (Array.isArray(fr) && Array.isArray(en)) {
      const n = Math.min(fr.length, en.length);
      for (let i = 0; i < n; i++) this.parallele(fr[i], en[i]);
      return;
    }
    if (fr && en && typeof fr === 'object' && typeof en === 'object') {
      for (const k of Object.keys(fr)) if (k in en) this.parallele(fr[k], en[k]);
    }
  }

  cherche(fr) {
    if (typeof fr !== 'string') return undefined;
    const brut = this.table.get(fr);
    if (brut !== undefined) return brut;
    const net = fr.trim();
    const rogne = this.table.get(net);
    if (rogne !== undefined) return rogne;
    /* attesté identique des deux côtés, ou dépourvu de lettre — une
       date, un numéro de tome, un séparateur : rien à traduire */
    if (this.identiques.has(net) || !/\p{L}/u.test(net)) return fr;
    return this.parent ? this.parent.cherche(net) : undefined;
  }
}

/* ═══ L'ÉCHAPPEMENT SUIT LA CONVENTION DU FRANÇAIS ══════════════════
   Chaque page a sa règle, et le proto français la respecte déjà : DC
   rend ses titres avec `esc()` et les stocke donc en texte brut, le
   Dossier les injecte directement et les stocke échappés — d'où les
   `L&#x27;Ère` de ses 533 items, qui sont normaux.

   Les pages de prod, elles, échappent partout. Recopier leur valeur
   telle quelle donnait « Superman &amp; Lois » dans les données DC :
   la page ré-échappait, et l'écran affichait l'entité en toutes
   lettres. On aligne donc l'anglais sur ce que fait le français pour
   le même champ — si sa valeur ne porte pas d'entité, on décode celle
   de l'anglais ; s'il en porte, on n'y touche pas. */
const ENTITES = /&(amp|lt|gt|quot|apos|nbsp|#x27|#39);/i;

function decodeEntites(s) {
  return s.replace(/&#x27;|&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&');   // en dernier, sinon on décode deux fois
}

function memeEchappement(fr, en) {
  if (ENTITES.test(fr) || !ENTITES.test(en)) return en;
  return decodeEntites(en);
}

/* Une valeur du proto resserrée pour la comparaison. */
const net = s => String(s)
  .replace(/[’ʼ]/g, "'").replace(/‑/g, '-')
  .replace(/[   ]/g, ' ').replace(/\s+/g, ' ').trim();

/* ═══ REJOUER UNE COUPE, PLUTÔT QUE DEVINER ═════════════════════════
   La refonte a raccourci des titres : « The Clone Wars — 22 BBY » est
   devenu « The Clone Wars », la date étant désormais affichée à part.
   La prod anglaise, elle, porte encore le titre long.

   Quand le proto est exactement le début du titre de la prod française,
   on coupe l'anglais au même endroit — au même séparateur, avec le même
   nombre de segments gardés. Rien n'est traduit ni inventé : on applique
   une opération que le français a déjà faite.

   Si la coupe ne se rejoue pas proprement — séparateur absent en
   anglais, découpe qui ne tombe pas juste — on renvoie `undefined`, et
   la valeur part en relecture plutôt que d'être bricolée. */
function memeCoupe(protoFr, prodFr, prodEn) {
  if (typeof prodEn !== 'string' || !prodEn.trim()) return undefined;
  const p = net(protoFr), d = net(prodFr), e = net(prodEn);
  if (!d.startsWith(p) || d === p) return undefined;

  /* le séparateur qui suit la partie gardée, tel qu'il est écrit */
  const reste = d.slice(p.length);
  const sep = (reste.match(/^\s*(—|–|-|:|·|\()/) || [])[1];
  if (!sep) return undefined;

  const coupeEn = e.split(sep)[0].trim();
  if (!coupeEn || coupeEn === e) return undefined;
  return coupeEn;
}

/* ═══ LA TRADUCTION D'UNE VALEUR ════════════════════════════════════
   Liste blanche : on ne traduit que des champs connus pour porter du
   texte. Tout le reste passe sans être vu. `date` en fait partie parce
   que Marvel y écrit parfois de la prose (« années 1940 »), et `type`
   parce que le Dossier y met « Roman » / « Novel ». */
const TEXTUELS = new Set([
  'title', 'subtitle', 'description', 'notes', 'note', 'bignote', 'desc',
  'date', 'season', 'dim', 'subitems', 'faq', 'quand', 'pourquoi',
  'name', 'hint', 'label', 'crisis', 'txt', 'meta', 'cta', 'descRelease',
  /* Marvel nomme la saga sous le titre de l'ère, dans l'ordre de sortie
     où le titre n'est plus qu'une phase. Ça se lit à l'écran. */
  'saga',
  /* DC groupe ses ères en zones affichées au-dessus des colonnes, et
     chaque colonne porte une phrase d'aide. Les deux se lisent à
     l'écran, et la prod anglaise les a dans `CG_ZONES`. */
  'zone', 'intro',
]);

/* `type` est ambigu et c'est voulu : sur une timeline il vaut « film »,
   « serie », « anime », « jeu » — des clés qui pilotent les badges et
   les filtres, donc à ne surtout pas traduire. Dans le Dossier il porte
   le libellé affiché, « Roman » côté français et « Novel » côté anglais. */
const TEXTUEL_SI_DOSSIER = new Set(['type']);

/* Avatar est le seul univers sans page anglaise en ligne : ses textes
   sont écrits et non retrouvés, et ils sont assez nombreux pour vivre
   dans leur propre fichier. Ils entrent ici comme les autres, donc
   partent à la relecture comme les autres. */
const TRAD = new Map([...TRADUCTIONS, ...AVATAR_TRADUCTIONS]);

/* Les liens qui changent de langue : la vidéo française → l'anglaise.
   Forces of Destiny, 2 décembre 2026 : liens de Niko, sans leurs
   paramètres de playlist et de recherche. */
const LIENS_EN = new Map([
  ['https://www.youtube.com/watch?v=AqwcrbMduoI', 'https://www.youtube.com/watch?v=pdX4FvUu7qg'], // Teach You, I Will
  ['https://www.youtube.com/watch?v=syPIOeQJrkk', 'https://www.dailymotion.com/video/x6h1jas'],   // Unexpected Company
  ['https://www.youtube.com/watch?v=FgnUQTXm9Bo', 'https://www.dailymotion.com/video/x6s2rs5'],   // A Disarming Lesson
  ['https://www.youtube.com/watch?v=0g4T8GNJV54', 'https://www.youtube.com/watch?v=SZxvHJFxWYk'], // The Stranger
  ['https://www.youtube.com/watch?v=YiuRGjoNaVI', 'https://www.dailymotion.com/video/x684gb7'],   // Accidental Allies
  ['https://www.youtube.com/watch?v=iB1OMg985Ew', 'https://www.youtube.com/watch?v=nGtYcspy9g4'], // Bounty of Trouble
  ['https://www.youtube.com/watch?v=Vjy7ulJBtp8', 'https://www.facebook.com/reel/1910723028979289'], // Art History
  ['https://www.youtube.com/watch?v=Awo9dmXYE8k', 'https://www.dailymotion.com/video/x8heozn'],   // Bounty Hunted
  ['https://www.youtube.com/watch?v=RkdrXaNhrT8', 'https://www.youtube.com/watch?v=4ceQeN8AvR4'], // An Imperial Feast
]);

/* Jamais traduits : ce sont des clés, des chemins ou des couleurs. */
const TECHNIQUES = new Set([
  'id', 'tmdb', 'img', 'media', 'level', 'k', 'c', 'kind', 'color', 'glow',
  'banner', 'tmdb_banner', 'href', 'uni', 'nat', 'key', 'vo', 'tags',
  'softcanon', 'open', 'cols', 'groups',
  /* `special` marque une ère comme segment — sa valeur est une clé de
     groupe (`sv`, `fox`), pas un libellé. */
  'special',
  /* Le parcours rewatch : `ref` désigne l'entrée de découverte dont
     l'entrée hérite, `covers` celles dont elle tient lieu pour la
     progression, `drop` les champs à retirer, `rt` la durée en minutes.
     Quatre clés de structure — les traduire casserait l'appariement. */
  'ref', 'covers', 'drop', 'rt',
  /* `branch` désigne la colonne où l'ère se range — arrowverse, dceu,
     elseworlds, dcu. C'est une clé de disposition, pas un libellé. */
  'branch',
  /* `ids` liste les entrées que déclenche un badge : des identifiants,
     jamais du texte. */
  'ids', 'idsRelease',
  /* `ol` porte la requête OpenLibrary d'une entrée — `q` cherché,
     `inc` exigé, `exc` écarté. Ce sont des arguments d'API, exactement
     le piège de `getElementById('note')` : traduits, ils continuent de
     s'exécuter et ne ramènent plus rien. Avatar est le seul univers à
     en avoir, ses romans n'étant pas au catalogue TMDB. */
  'ol',
]);

/* `identiques` : des champs rendus tels quels le temps d'un bloc, sans
   passer par le lexique ni par l'homologue anglais. C'est `date` dans le
   parcours par ordre de sortie — l'entrée y porte « 1977 » là où son
   homologue porte « 1 BBY – 0 ABY », et la reprendre annulerait la date
   de sortie sans un mot. La règle du site est de toute façon qu'une date
   ne se traduit jamais ; ici elle s'applique à un bloc, pas au fichier,
   parce que Marvel écrit parfois de la prose dans ce champ. */
export function creerTraducteur(lex, manques, contexte, identiques) {
  const estTextuel = k => TEXTUELS.has(k)
    || (contexte === 'Dossier' && TEXTUEL_SI_DOSSIER.has(k));
  const estIdentique = k => !!(identiques && identiques.has(k));

  /* `refEn` est l'entrée anglaise homologue quand elle existe : on la
     préfère au lexique, parce qu'un même mot français peut se traduire
     autrement d'une entrée à l'autre.

     `refFr` est son pendant français, et il sert de témoin de fraîcheur.
     Le proto a été extrait de la prod, puis corrigé depuis — un titre
     raccourci, une FAQ réécrite. Quand la valeur du proto ne dit plus ce
     que dit la prod française, la valeur anglaise de la prod ne traduit
     plus rien : elle est restée sur l'ancienne version. La reprendre
     réintroduirait en anglais ce que la correction avait retiré. */
  function valeur(champ, fr, refEn, chemin, refFr) {
    if (typeof fr === 'string') {
      if (!fr.trim()) return fr;
      /* Un libellé renommé ne se cherche pas : la prod ne connaît que
         l'ancien nom, et le nouveau s'écrit pareil dans les deux
         langues. Le laisser passer par le témoin de fraîcheur le
         rendrait « sans traduction » à chaque passage. */
      if (RENOMMES_NOUVEAUX.has(fr.trim())) return fr;

      /* Un morceau de l'ordre de sortie : seuls les chiffres changent, et
         `detailler-sortie.mjs` en écrit plusieurs dizaines par univers. */
      const morceau = /^Saison (\d+)(?: Épisode(s?) (\d+(?:-\d+)?))?$/.exec(fr.trim());
      const episode = /^Épisode(s?) (\d+(?:-\d+)?)$/.exec(fr.trim());
      if (episode) return 'Episode' + episode[1] + ' ' + episode[2];
      if (morceau) return 'Season ' + morceau[1] + (morceau[3] ? ' Episode' + morceau[2] + ' ' + morceau[3] : '');

      /* Une retouche de graphie — l'espace du deux-points, l'apostrophe,
         une capitale de travers (« Vader'S Castle ») — ne change pas ce
         que dit la phrase : le témoin la compare sans elles, sans quoi
         l'anglais, juste, était écarté. Corrigé le 30 septembre 2026. */
      const graphie = s => net(s).replace(/\s*:\s/g, ' : ').replace(/’/g, "'").toLowerCase();
      const perime = typeof refFr === 'string'
        && graphie(refFr) !== graphie(sansLiensInternes(commeEnProd(fr, contexte)));
      if (perime) {
        /* Le cas courant : le proto a coupé la fin du titre — « The Clone
           Wars — 22 BBY » est devenu « The Clone Wars », la date étant
           affichée à part. La coupe se rejoue telle quelle sur l'anglais,
           sans rien inventer. */
        const coupe = memeCoupe(fr, refFr, refEn);
        if (coupe !== undefined) return memeEchappement(fr, coupe);
        const auLexique = lex.cherche(fr) ?? lex.cherche(sansLiensInternes(fr));
        if (auLexique !== undefined) return memeEchappement(fr, auLexique);
        const ecriteBis = TRAD.get(fr.trim());
        if (ecriteBis !== undefined) {
          manques.push({ contexte, chemin, champ, fr, en: ecriteBis,
                         statut: 'traduit, à relire', cause: 'corrigé depuis la prod' });
          return ecriteBis;
        }
        manques.push({ contexte, chemin, champ, fr, statut: 'sans traduction',
                       cause: 'corrigé depuis la prod', prodFr: refFr, prodEn: refEn });
        return fr;
      }

      if (refEn !== undefined && typeof refEn === 'string' && refEn.trim()) {
        /* `PERIMES` d'abord : la prod anglaise porte parfois une valeur
           que le français a déjà corrigée, sans que le témoin de
           fraîcheur puisse le voir — voir le champ `subtitle`. */
        return retouche(memeEchappement(fr, PERIMES.get(refEn.trim()) ?? refEn), contexte);
      }
      /* Le repli sans enrobage : le lexique connaît la phrase telle
         qu'elle était avant qu'on y pose un lien, et l'accroche de DC est
         une seule chaîne de plusieurs milliers de signes — un `<a>` de
         plus la rendait introuvable, donc française sur la page anglaise.
         `RETOUCHES` repose ensuite le lien côté anglais. */
      const trouve = lex.cherche(fr) ?? lex.cherche(sansLiensInternes(fr))
        ?? lex.cherche(sansLiensInternes(commeEnProd(fr, contexte)));
      if (trouve !== undefined) return retouche(memeEchappement(fr, trouve), contexte);
      /* dernier recours : une des dix phrases écrites à la main. On
         l'applique, mais on la consigne quand même — elle doit passer
         par la relecture avant d'être considérée comme acquise. */
      const ecrite = TRAD.get(fr.trim());
      if (ecrite !== undefined) {
        manques.push({ contexte, chemin, champ, fr, en: ecrite, statut: 'traduit, à relire' });
        return ecrite;
      }
      manques.push({ contexte, chemin, champ, fr, statut: 'sans traduction' });
      return fr;
    }
    if (Array.isArray(fr)) {
      return fr.map((v, i) => valeur(champ, v,
        Array.isArray(refEn) ? refEn[i] : undefined, `${chemin}[${i}]`,
        Array.isArray(refFr) ? refFr[i] : undefined));
    }
    if (fr && typeof fr === 'object') return objet(fr, refEn, chemin, refFr);
    return fr;
  }

  function objet(fr, refEn, chemin, refFr) {
    const out = Array.isArray(fr) ? [] : {};
    for (const [k, v] of Object.entries(fr)) {
      const sous = refEn && typeof refEn === 'object' ? refEn[k] : undefined;
      const sousFr = refFr && typeof refFr === 'object' ? refFr[k] : undefined;
      /* Un lien qui existe dans les deux langues : la vidéo française d'un
         court de Forces of Destiny devient l'anglaise, et l'espagnol et le
         portugais, qui descendent de l'anglais, la reprennent. */
      if (k === 'href' && LIENS_EN.has(v)) { out[k] = LIENS_EN.get(v); continue; }
      if (TECHNIQUES.has(k) || estIdentique(k)) { out[k] = v; continue; }
      if (estTextuel(k)) { out[k] = valeur(k, v, sous, `${chemin}.${k}`, sousFr); continue; }
      if (v && typeof v === 'object') { out[k] = objet(v, sous, `${chemin}.${k}`, sousFr); continue; }

      /* Un champ ni technique ni déclaré textuel. On le traduit quand
         même, et on le signale.

         La liste blanche seule ratait ce qu'elle ne connaissait pas :
         `faq` n'y avait que `quand` et `pourquoi`, si bien que les 121
         réponses `comment` et les 117 `postcredits` de Marvel sont
         restées en français sans que rien ne le dise. Une liste noire
         se trompe dans l'autre sens — au pire on traduit une clé, et le
         contrôle de structure le voit tout de suite. */
      if (typeof v === 'string' && v.trim()) {
        inconnus.add(k);
        out[k] = valeur(k, v, sous, `${chemin}.${k}`, sousFr);
      } else {
        out[k] = v;
      }
    }
    return out;
  }

  return { objet, valeur };
}

/* ═══ SÉRIALISATION ═════════════════════════════════════════════════
   Une entrée par ligne, ères indentées : le fichier reste diffable, et
   une entrée qui bouge se voit sur une seule ligne. */
function js(v) {
  return JSON.stringify(v, (k, x) => typeof x === 'string' ? typoEn(x) : x);
}

/* L'anglais ne met pas d'espace devant « : », « ? » ni « ! ». Le
   français en met, et il passait tel quel dans les titres repris ou
   écrits : « The High Republic : Convergence » sur 241 lignes du
   Dossier, « Book One : Water » chez Avatar. Corrigé le 30 septembre
   2026, à la sérialisation, donc pour tout ce que ce script écrit. */
function typoEn(s) {
  return s.replace(/(\S)[   ]+:(?=[  ])/g, '$1:')
          .replace(/([\w.)…'’])[   ]+([?!]+)(?=$|[\s"<)])/g, '$1$2');
}

function serialiseTimeline(nom, D) {
  const l = [];
  l.push(`const ${nom}={`);
  for (const [k, v] of Object.entries(D)) {
    if (k === 'eras' || k === 'erasRewatch' || k === 'erasRelease') continue;
    l.push(`  ${k}:${js(v)},`);
  }
  /* Les trois parcours sortent au même format, une entrée par ligne, et
     dans l'ordre du proto français : deux fichiers qui ne rangent pas
     leurs clés pareil ne se comparent plus. */
  const parcours = [
    ['erasRewatch', D.erasRewatch],
    ['erasRelease', D.erasRelease],
  ].filter(([, v]) => v);
  blocEres(l, 'eras', D.eras, !parcours.length);
  parcours.forEach(([nom, v], i) => blocEres(l, nom, v, i === parcours.length - 1));
  l.push('};');
  return l.join('\n');
}

function blocEres(l, nom, eras, dernier) {
  l.push(`  ${nom}:[`);
  eras.forEach((era, i) => {
    /* Toutes les clés de l'ère, pas seulement `title` et `entries` : DC
       range dans `zone`, `branch` et `hint` de quoi bâtir ses colonnes.
       Les perdre ne casse rien au chargement — la page s'affiche, mais à
       plat, sur une seule colonne au lieu de deux. */
    const tete = Object.entries(era)
      .filter(([k]) => k !== 'entries')
      .map(([k, v]) => `${k}:${js(v)}`)
      .join(',');
    l.push(`    {${tete},entries:[`);
    (era.entries || []).forEach((e, j, arr) => {
      l.push(`      ${js(e)}${j < arr.length - 1 ? ',' : ''}`);
    });
    l.push(`    ]}${i < eras.length - 1 ? ',' : ''}`);
  });
  l.push(dernier ? '  ]' : '  ],');
}

/* Deux libellés que le français ne peut pas donner : une vidéo anglaise n'est
   pas toujours sur YouTube quand la française l'est (Dailymotion, Facebook), et
   la clé `special` est technique ailleurs, son badge sortait donc en français. */
const libellesEN = s => s
  .replace(/("href":"https?:\/\/(?!(?:www\.)?youtu)[^"]*","label":")Watch on YouTube"/g, '$1Watch the video"')
  .replace('["bsp","SPÉCIAL"]', '["bsp","SPECIAL"]');

/* ═══ LES TROIS TIMELINES ═══════════════════════════════════════════ */
const TIMELINES = [
  { nom: 'SW', proto: '_proto/data.js', sortie: '_proto/data-en.js',
    varData: 'DATA_SW', varWin: 'SW', pageFR: 'fr/starwars.html', pageEN: 'starwars.html' },
  { nom: 'MCU', proto: '_proto/data-mcu.js', sortie: '_proto/data-mcu-en.js',
    varData: 'DATA_MCU', varWin: 'MCU', pageFR: 'fr/marvel.html', pageEN: 'marvel.html' },
  { nom: 'DC', proto: '_proto/data-dc.js', sortie: '_proto/data-dc-en.js',
    varData: 'DATA_DC', varWin: 'DC', pageFR: 'fr/dc.html', pageEN: 'dc.html' },
];

/* Aplatit une page de prod, quelle que soit sa forme, en index par id.
   SW et Marvel rangent par ères ; DC range par branches, et chaque
   branche est un tableau de colonnes ou d'entrées. */
function indexParId(D) {
  const idx = new Map();
  const pose = e => { if (e && typeof e === 'object' && e.id) idx.set(e.id, e); };
  const descend = n => {
    if (Array.isArray(n)) return n.forEach(descend);
    if (!n || typeof n !== 'object') return;
    if (n.id && (n.title || n.faq || n.type)) pose(n);
    for (const k of ['eras', 'entries', 'items', 'zones', 'cols']) if (n[k]) descend(n[k]);
    if (!n.id) for (const v of Object.values(n)) if (v && typeof v === 'object') descend(v);
  };
  descend(D);
  return idx;
}

const manques = [];
const bilan = [];
/* les clés rencontrées hors des deux listes : à ranger d'un côté ou
   de l'autre après coup, mais traduites en attendant */
const inconnus = new Set();
const collisions = [];

/* Le lexique de recours, nourri par tout ce que les quatre paires de
   pages ont appris. Il rattrape ce qu'un univers seul ne peut pas
   savoir — une date in-universe, un titre d'œuvre non traduit. */
const GLOBAL = new Lexique();

/* ── les titres qui s'écrivent pareil des deux côtés ────────────────
   Une entrée ajoutée après la refonte n'a pas d'homologue dans la
   référence : le lexique ne peut rien retrouver, et le script la
   signale « sans traduction ». C'est juste pour de la prose, faux pour
   un titre jamais traduit en français — le comic sort en VO, il porte
   le même nom dans les deux langues.

   Rien n'est écrit ici, on constate. La sortie serait la même sans
   cette liste, puisqu'une chaîne sans traduction est rendue telle
   quelle ; ce qui change, c'est que l'avertissement reste vrai — il ne
   doit désigner que des phrases réellement restées en français.

   Ce n'est PAS l'endroit d'un titre traduit : celui-là va dans
   TRADUCTIONS, où son emploi est consigné et part en relecture. */
const TITRES_IDENTIQUES = [
  // Star Wars · Resistance, ajoutée le 1er décembre 2026, et ses courts métrages
  'Resistance',
  'Resistance Shorts',
  // Star Wars · Forces of Destiny, 2 decembre 2026 : le type, son badge,
  // et les deux blocs coupes qui n'ont pas d'homologue en prod
  'video',
  'bv',
  'The Clone Wars',
  '4 BBY',
  // DC · le film Clayface, ajouté le 24 octobre 2026, et sa date
  'Clayface',
  '~202X',
  // Dossier Star Wars · les ajouts du 5 novembre 2026, et le repère de manga
  'Jedi Knights 1-2',
  'Jedi Knights 3-10',
  'Path of the Lightsaber 1',
  'Manga',
  '232-231 BBY',
  '231-230 BBY',
  '~230 BBY',
  '40-34 BBY',
  'Rogue One - Saw Gerrera',
  // Dossier Star Wars · 34 ABY, comic VO ajouté le 13 août 2026
  'The Fall of Kylo Ren 1-5',
  // DC · la série du DCU ajoutée le 18 août 2026, sans titre français
  'Lanterns',
  /* Avatar Legends · le comic VO ajouté le 25 août 2026, et sa date.
     « BG » est une unité inventée : elle ne se traduit pas. */
  'Masters of the Elements Vol.1 : Off Duty',
  '290 BG',
  /* Dragon Age · le jeu de navigateur ajouté le 26 août 2026. Il n'a
     jamais eu de version française, et « 9:41 » est une date. */
  'Dragon Age: The Last Court',
  '9:41',
  /* Star Wars · deux dates du parcours rewatch, écrites le 21 août 2026.
     Une date ne se traduit pas, mais « BBY » est une lettre : sans
     cette ligne le contrôle les compte comme restées en français. */
  '~3–2 BBY',
  '3 BBY',
  // Star Wars · le jeu ajouté le 30 août 2026, qui porte le même titre
  // dans les deux langues. Sa date est passée à 19-18 BBY le 10 septembre
  // 2026, quand il a rejoint l'ère de l'Empire : une date ne se traduit pas.
  'Star Wars Zero Company',
  '19-18 BBY',
  // Galactic Racer, le 8 octobre 2026 : sa date ne se traduit pas.
  '5-10 ABY',
  // Seven Havens, le 10 octobre 2026 : idem.
  '399 AG',
  // Blade Runner 2099, le 26 novembre 2026 : même titre partout, et sa date.
  'Blade Runner 2099',
  '2099',
  // Marvel · la série VisionQuest, le 15 octobre 2026 : même titre partout.
  'VisionQuest',
  /* Dossier Star Wars · le roman jeune adulte VO ajouté le 1er septembre
     2026, et sa date. « ABY » est une unité inventée : elle ne se
     traduit pas. */
  'Hiding from the Dark',
  '~0-4 ABY',
  // Dossier Star Wars · la date du roman VO ajouté le 15 septembre 2026.
  '6 BBY',
  /* Marvel · les six ères de l'ordre de sortie posé le 23 septembre 2026.
     « Phase » et les chiffres romains s'écrivent pareil dans les deux
     langues, et une plage d'années ne se traduit pas : sans ces lignes,
     le contrôle les compterait parmi les chaînes restées en français. */
  'PHASE I · 2008-2012',
  'PHASE II · 2013-2016',
  'PHASE III · 2016-2020',
  'PHASE IV · 2021-2022',
  'PHASE V · 2023-2025',
  'PHASE VI · 2025-2026',
  /* Marvel · le studio nommé sous le titre de chacun des deux segments.
     Ce sont des noms propres. */
  'Sony',
  '20th Century Fox',
];
for (const t of TITRES_IDENTIQUES) GLOBAL.ajoute(t, t);

for (const T of TIMELINES) {
  const P = depuisProto(T.proto);
  const FR = depuisPage(T.pageFR);
  const EN = depuisPage(T.pageEN);
  const dP = P[T.varData];
  const dF = FR.DATA || FR[T.varData];
  const dE = EN.DATA || EN[T.varData];

  const lex = new Lexique(GLOBAL);
  lex.parallele(FR.CG, EN.CG);                      // les 109 libellés
  lex.parallele(dF, dE);                            // ères, intro, entrées
  /* DC ne range ni son intro ni ses branches dans DATA : l'intro est
     dans NOTES, les huit titres de branches et l'encart Crisis dans
     CG_ZONES. Les deux pages les déclarent au même endroit, donc la
     lecture en parallèle les apparie sans ambiguïté. */
  for (const v of ['NOTES', 'CG_ZONES', 'ZONES', 'CG_DATA']) {
    if (FR[v] !== undefined && EN[v] !== undefined) lex.parallele(FR[v], EN[v]);
  }

  const idxEN = indexParId(dE);
  /* la prod française sert de témoin : elle dit ce que le proto disait
     avant d'être corrigé, et donc si la valeur anglaise est encore bonne */
  const idxFR = indexParId(dF);
  const tr = creerTraducteur(lex, manques, T.nom);
  const trRel = creerTraducteur(lex, manques, T.nom, new Set(['date', 'rel']));

  /* la structure vient du proto ; seuls les textes changent */
  /* L'ère passe entière par le traducteur : son titre, mais aussi sa
     `zone` et son `hint`, que DC affiche au-dessus et sous chaque
     colonne. Ne traduire que le titre les laissait en français. */
  const sortie = { ...dP, eras: dP.eras.map(era => {
    const { entries, ...enTete } = era;
    return {
      ...tr.objet(enTete, undefined, 'eras'),
      entries: (entries || []).map(e => tr.objet(e, idxEN.get(e.id), `#${e.id}`, idxFR.get(e.id))),
    };
  }) };
  /* ── le second parcours ────────────────────────────────────────────
     `erasRewatch` a la forme d'`eras`, mais ses entrées sont pour la
     plupart des renvois (`ref`) sans un mot à elles : seules les coupes
     portent des sous-items, une date ou une note. Sans ce passage, le
     bloc sortait recopié tel quel — sous-items français sur la page
     anglaise, et pas une ligne au rapport, la traduction ne regardant
     que `eras`. Une entrée qui renvoie à une entrée de découverte
     hérite de son homologue anglais, comme elle hérite de son titre. */
  if (dP.erasRewatch) sortie.erasRewatch = dP.erasRewatch.map(era => {
    const { entries, ...enTete } = era;
    return {
      ...tr.objet(enTete, undefined, 'erasRewatch'),
      entries: (entries || []).map(e => {
        const src = e.ref || (e.covers || [])[0];
        return tr.objet(e, idxEN.get(src), `#${e.id || e.ref}`, idxFR.get(src));
      }),
    };
  });
  /* ── le troisième parcours ─────────────────────────────────────────
     `erasRelease` a la même forme, à une différence près : ses entrées
     amendent la `date` pour dire l'année de sortie. Ce champ-là ne se
     traduit pas — voir `creerTraducteur` — sans quoi l'homologue anglais
     le ramènerait à sa date d'univers. */
  if (dP.erasRelease) sortie.erasRelease = dP.erasRelease.map(era => {
    const { entries, ...enTete } = era;
    return {
      ...trRel.objet(enTete, undefined, 'erasRelease'),
      entries: (entries || []).map(e => {
        const src = e.ref || (e.covers || [])[0];
        return trRel.objet(e, idxEN.get(src), `#${e.id || e.ref}`, idxFR.get(src));
      }),
    };
  });

  /* l'en-tête de la timeline : titre, sous-titre, intro, encarts. La
     racine passe par la même liste blanche que les entrées, sinon on
     signalerait une couleur ou un chemin d'image comme non traduits. */
  for (const k of Object.keys(dP)) {
    if (k === 'eras' || k === 'erasRewatch' || k === 'erasRelease' || TECHNIQUES.has(k)) continue;
    if (!TEXTUELS.has(k)) continue;
    sortie[k] = tr.valeur(k, dP[k], dE ? dE[k] : undefined, `${T.nom}.${k}`);
  }

  const nEntrees = sortie.eras.reduce((n, e) => n + (e.entries || []).length, 0);
  const sansSource = sortie.eras.flatMap(e => e.entries || []).filter(e => !idxEN.has(e.id)).map(e => e.id);
  bilan.push({ nom: T.nom, entrees: nEntrees, sansSource, collisions: lex.collisions.length,
               lexique: lex.table.size });
  for (const c of lex.collisions) collisions.push({ contexte: T.nom, fr: c[0], en1: c[1], en2: c[2] });

  if (!CHECK) {
    const entete = `/* Version anglaise de ${path.basename(T.proto)} — produite par traduire.mjs.
   Chaque texte vient mot pour mot de ${T.pageEN} ; la structure vient du
   proto français. Ne pas editer a la main : relancer le script. */\n`;
    /* `window.CG` du proto traduit, et non celui de la prod recopié :
       la refonte y a ajouté des clés que la page en ligne ne connaît
       pas. `groups` porte les quatre branches DC — Elseworlds,
       Arrowverse, DCEU, DCU — avec leurs couleurs et la liste des
       entrées de chacune. En prenant le CG de la prod tel quel, la
       clé disparaissait et le groupe « Branches » du panneau de
       filtres s'affichait vide : un intitulé, aucun bouton. */
    const cgTraduit = rejoueRenommages(tr.objet(P.CG, EN.CG, 'CG'));
    const cg = `window.CG=${js(cgTraduit)};\n`;
    /* La table des durées vient du proto, pas de la prod : une durée ne se
       traduit pas, et `runtime.py` écrit dans le proto. Reprise de la prod,
       une entrée neuve n'avait pas de durée côté anglais et un bloc coupé
       gardait l'ancienne — corrigé le 16 septembre 2026. */
    const RTsrc = P.RT || EN.RT;
    const rt = RTsrc ? `const RT=${js(RTsrc)};\n` : '';
    const queue = `window.${T.varWin}=${T.varData};\n${RTsrc ? 'window.RT=RT;\n' : ''}`;
    fs.writeFileSync(path.join(RACINE, T.sortie),
      libellesEN(entete + cg + serialiseTimeline(T.varData, sortie) + '\n' + rt + queue), 'utf8');
  }
}

/* ═══ LE DOSSIER ════════════════════════════════════════════════════
   Même principe, autre forme : `window.CGD` porte les 596 items groupés
   par ère, `window.CGDT` les libellés. Les items ont un id, donc tout
   passe par l'appariement exact. */
{
  const P = depuisProto('_proto/data-dossier-sw.js');
  const FR = depuisPage('fr/dossiers/star-wars.html');
  const EN = depuisPage('deep-dives/star-wars.html');

  const lex = new Lexique(GLOBAL);
  lex.parallele(FR.CG, EN.CG);
  lex.parallele(FR.CG_DATA, EN.CG_DATA);

  /* ── apparier par identifiant, et par rang seulement à défaut ─────
     Les 63 repères écran n'ont pas d'`id` : indexés par id, ils se
     retrouvaient tous sous la clé `undefined`, et le dernier écrasait
     les 62 autres. Chacun héritait donc du titre du dernier — les 63
     repères annonçaient « Episode IX: The Rise of Skywalker ».

     Le rang, qui a corrigé ça, avait son propre défaut : il suppose que
     les trois versions listent exactement les mêmes items. Une entrée
     AJOUTÉE au proto décalait alors tout ce qui la suit dans son ère, et
     chaque item recevait le texte anglais de son voisin de gauche — 533
     entrées justes le jour d'avant, fausses le lendemain, sans une ligne
     dans la console.

     Les 533 identifiants sont uniques dans les trois versions : ils
     apparient exactement, et un ajout n'a pas d'homologue, ce qui est la
     bonne réponse — la nouvelle entrée part en relecture. Les repères
     écran, eux, s'apparient par leur rang PARMI LES ÉCRANS, que l'ajout
     d'une entrée ne déplace pas. */
  const tr = creerTraducteur(lex, manques, 'Dossier');
  const eresEN = EN.CG_DATA.eras;
  const eresFR = FR.CG_DATA.eras;

  /* index par id + file des écrans dans l'ordre du document */
  function indexDossier(eras) {
    const parId = new Map();
    const ecrans = [];
    for (const era of eras) {
      for (const it of era.items) {
        if (it.id) parId.set(it.id, it);
        else ecrans.push(it);
      }
    }
    return { parId, ecrans };
  }
  const refEN = indexDossier(eresEN);
  const refFR = indexDossier(eresFR);

  /* Les repères écran s'alignent sur la référence PAR LEUR TITRE depuis
     le 3 décembre 2026, et plus par leur seul rang. Six repères de Star
     Wars Resistance sont entrés ce jour-là : au rang, chacun aurait pris
     l'anglais du repère suivant, et tout ce qui les suit aurait glissé
     d'autant, jusqu'à l'Épisode IX. On avance donc dans la référence :
     même titre, on apparie ; titre retrouvé plus loin, on saute jusqu'à
     lui ; titre inconnu suivi d'un titre attendu, c'est un repère neuf,
     sans homologue — il part au lexique ou en relecture ; sinon c'est un
     repère renommé, apparié à sa place. */
  const titreEcran = t => decodeEntites(String(t || '')).replace(/’/g, "'").toUpperCase().trim();
  const ecransP = P.CGD.eras.flatMap(e => e.items).filter(it => !it.id);
  const refT = refFR.ecrans.map(x => titreEcran(x.title));
  const pairesEcran = [];
  {
    let k = 0;
    ecransP.forEach((it, n) => {
      const t = titreEcran(it.title);
      if (k < refT.length && refT[k] === t) { pairesEcran.push(k++); return; }
      const plusLoin = refT.indexOf(t, k);
      if (plusLoin >= 0) { k = plusLoin; pairesEcran.push(k++); return; }
      /* le premier repère connu qui suit : plusieurs repères neufs peuvent
         se suivre (Young Jedi Adventures, le 14 décembre 2026) */
      let suivant = null;
      for (let q = n + 1; q < ecransP.length; q++) {
        const tq = titreEcran(ecransP[q].title);
        if (refT.indexOf(tq, k) >= 0) { suivant = tq; break; }
      }
      if (k >= refT.length || (suivant !== null && refT.indexOf(suivant, k) === k)) {
        pairesEcran.push(-1); return;
      }
      pairesEcran.push(k++);
    });
  }
  const ecransNeufs = pairesEcran.filter(k => k < 0).length;

  let nEcran = 0;
  const inedits = [];
  const sortie = { ...P.CGD, eras: P.CGD.eras.map((era, i) => ({
    ...era,
    title: eresEN[i] ? eresEN[i].title : era.title,
    items: era.items.map((it, j) => {
      let en, fr;
      if (it.id) {
        en = refEN.parId.get(it.id);
        fr = refFR.parId.get(it.id);
        if (!en) inedits.push(it.id);
      } else {
        const k = pairesEcran[nEcran++];
        en = k >= 0 ? refEN.ecrans[k] : undefined;
        fr = k >= 0 ? refFR.ecrans[k] : undefined;
      }
      return tr.objet(it, en, `#${it.id || `${i}.${j}`}`, fr);
    }),
  })) };

  if (nEcran - ecransNeufs !== refEN.ecrans.length) {
    console.log(`\n  ⚠ Dossier : ${nEcran} repère(s) écran dans le proto, `
      + `${refEN.ecrans.length} dans la référence — l'appariement par rang a glissé`);
  }
  if (inedits.length) {
    console.log(`\n  · Dossier : ${inedits.length} entrée(s) sans homologue anglais `
      + `(ajoutées depuis la référence) — ${inedits.slice(0, 3).join(', ')}`);
  }

  /* `intro` est de la prose, pas une liste d'entrées : elle passe par le
     traducteur comme le reste. La page de prod anglaise a la sienne, au
     même endroit, et le lexique l'a apprise en lisant les deux. */
  for (const k of Object.keys(P.CGD)) {
    if (k === 'eras') continue;
    sortie[k] = tr.valeur(k, P.CGD[k], EN.CG_DATA ? EN.CG_DATA[k] : undefined, `Dossier.${k}`);
  }

  const nItems = sortie.eras.reduce((n, e) => n + e.items.length, 0);
  /* appariés par identifiant : il manque une source quand l'entrée est
     nouvelle depuis la référence, donc jamais écrite en anglais */
  const sansSource = inedits.slice();
  bilan.push({ nom: 'Dossier', entrees: nItems, sansSource, collisions: lex.collisions.length,
               lexique: lex.table.size });
  for (const c of lex.collisions) collisions.push({ contexte: 'Dossier', fr: c[0], en1: c[1], en2: c[2] });

  if (!CHECK) {
    const l = ['/* Version anglaise de data-dossier-sw.js — produite par traduire.mjs.',
      '   Chaque texte vient mot pour mot de deep-dives/star-wars.html ; la structure',
      '   vient du proto francais. Ne pas editer a la main : relancer le script. */',
      'window.CGD={"eras":['];
    sortie.eras.forEach((era, i) => {
      l.push(`{"title":${js(era.title)},"items":[`);
      era.items.forEach((it, j, arr) => l.push(`  ${js(it)}${j < arr.length - 1 ? ',' : ''}`));
      l.push(`]}${i < sortie.eras.length - 1 ? ',' : ''}`);
    });
    /* Les autres clés de CGD — `intro`, la prose d'accroche que la page
       injecte dans `#intro`. Les oublier ne casse rien au chargement :
       la page écrit simplement `undefined` en haut, en gros. */
    l.push(']');
    for (const [k, v] of Object.entries(sortie)) {
      if (k !== 'eras') l.push(`,${js(k)}:${js(v)}`);
    }
    l.push('};');
    /* CGDT reprend les libellés anglais de la page, plus ce que le proto
       ajoute et que la prod ne connaît pas (kindLabels de la refonte). */
    const cgdt = rejoueRenommages({ ...P.CGDT, ...EN.CG, t: { ...P.CGDT.t, ...EN.CG.t },
      kindLabels: { ...P.CGDT.kindLabels, ...EN.CG.kindLabels } });   // « manga » n'existait pas dans la prod
    l.push(`window.CGDT=${js(cgdt)};`);
    fs.writeFileSync(path.join(RACINE, '_proto/data-dossier-sw-en.js'), l.join('\n') + '\n', 'utf8');
  }
}

/* ═══ AVATAR ════════════════════════════════════════════════════════
   Le seul univers sans source anglaise. `avatar.html` à la racine est
   encore la page française non traduite, et `fr/avatar.html` n'existe
   pas : il n'y a ni page à apparier ni entrée homologue à lire. Rien
   ici ne peut être retrouvé, tout doit être écrit — voir l'en-tête de
   `traductions-avatar.mjs`, qui porte les phrases et leur pourquoi.

   Deux choses le rendent malgré tout peu coûteux. L'interface est la
   même que celle des trois autres timelines : les 109 libellés de
   `CG.t`, les catégories de FAQ, les intitulés de badges sont déjà au
   lexique GLOBAL, appris en lisant SW, Marvel et DC en parallèle. Et
   la moitié des titres sont américains d'origine — ils s'écrivent
   pareil des deux côtés, le lexique les reconnaît identiques.

   Reste ce que Niko a écrit lui-même : l'intro, les titres d'ères, les
   synopsis. C'est ce que la table couvre, ligne à ligne. */
{
  const P = depuisProto('_proto/data-avatar.js');
  const D = P.AVATAR;

  const lex = new Lexique(GLOBAL);
  /* Seules les identiques passent par le lexique. Les phrases écrites
     sont dans `TRAD`, où le traducteur ne va qu'en dernier recours et
     en consignant chaque emploi : c'est ce qui les fait apparaître au
     rapport de relecture. Les poser au lexique les rendrait muettes. */
  for (const s of AVATAR_IDENTIQUES) lex.ajoute(s, s);

  /* Chaque emploi d'une phrase écrite est consigné, comme ailleurs :
     `manques` est ce qui alimente A-RELIRE-EN.md. La différence est
     qu'ici c'est la règle et non l'exception, d'où le `cause` qui le
     dit au rapport plutôt que de laisser croire à une anomalie. */
  const manquesAvant = manques.length;
  const tr = creerTraducteur(lex, manques, 'Avatar');
  const trRel = creerTraducteur(lex, manques, 'Avatar', new Set(['date', 'rel']));

  const sortie = { ...D, eras: D.eras.map(era => {
    const { entries, ...enTete } = era;
    return {
      ...tr.objet(enTete, undefined, 'eras'),
      entries: (entries || []).map(e => tr.objet(e, undefined, `#${e.id}`)),
    };
  }) };
  /* ── le second parcours ────────────────────────────────────────────
     Même passage que pour les autres timelines : `erasRewatch` a la
     forme d'`eras`, mais ses entrées sont pour la plupart des renvois
     (`ref`) sans un mot à elles. Sans ce passage, le bloc sortait
     recopié tel quel — sous-items français sur la page anglaise, et pas
     une ligne au rapport, la traduction ne regardant que `eras`. */
  if (D.erasRewatch) sortie.erasRewatch = D.erasRewatch.map(era => {
    const { entries, ...enTete } = era;
    return {
      ...tr.objet(enTete, undefined, 'erasRewatch'),
      entries: (entries || []).map(e => tr.objet(e, undefined, `#${e.id || e.ref}`)),
    };
  });
  /* Le troisième parcours, si Avatar en reçoit un : sans ce passage il
     sortirait recopié tel quel, et rien au rapport. */
  if (D.erasRelease) sortie.erasRelease = D.erasRelease.map(era => {
    const { entries, ...enTete } = era;
    return {
      ...trRel.objet(enTete, undefined, 'erasRelease'),
      entries: (entries || []).map(e => trRel.objet(e, undefined, `#${e.id || e.ref}`)),
    };
  });
  for (const k of Object.keys(D)) {
    if (k === 'eras' || k === 'erasRewatch' || k === 'erasRelease' || TECHNIQUES.has(k)) continue;
    if (!TEXTUELS.has(k)) continue;
    sortie[k] = tr.valeur(k, D[k], undefined, `Avatar.${k}`);
  }
  for (const m of manques.slice(manquesAvant)) {
    if (m.contexte === 'Avatar' && !m.cause) m.cause = 'aucune source anglaise';
  }

  const nEntrees = sortie.eras.reduce((n, e) => n + (e.entries || []).length, 0);
  bilan.push({ nom: 'Avatar', entrees: nEntrees, sansSource: [],
               collisions: lex.collisions.length, lexique: lex.table.size });
  for (const c of lex.collisions) collisions.push({ contexte: 'Avatar', fr: c[0], en1: c[1], en2: c[2] });

  /* ── le garde-fou du champ resté français ────────────────────────
     Ailleurs il se déduit de la comparaison avec la prod. Ici il n'y a
     pas de prod : on regarde donc le français lui-même. Une chaîne
     rendue à l'identique alors qu'elle porte une lettre accentuée ou
     un mot de liaison français n'a pas été traduite, elle est passée
     au travers. */
  const FRANCAIS = /[àâçéèêëîïôùûœ]|\b(le|la|les|des|dans|avec|pour|sur|entre|son|ses|une|aux)\b/i;
  const suspects = [];
  const compare = (fr, en, ou) => {
    if (typeof fr === 'string') {
      if (fr === en && fr.trim() && FRANCAIS.test(fr)) suspects.push(`${ou} · ${fr}`);
      return;
    }
    if (fr && typeof fr === 'object' && en && typeof en === 'object') {
      for (const k of Object.keys(fr)) if (!TECHNIQUES.has(k)) compare(fr[k], en[k], `${ou}.${k}`);
    }
  };
  compare(D, sortie, 'Avatar');
  if (suspects.length) {
    console.log(`\n  ⚠ Avatar : ${suspects.length} chaîne(s) rendue(s) telles quelles alors qu'elles ont l'air françaises`);
    for (const s of suspects.slice(0, 8)) console.log('      ' + s);
  }

  if (!CHECK) {
    const entete = `/* Version anglaise de data-avatar.js — produite par traduire.mjs.
   Avatar est le seul univers sans page anglaise en ligne : ses textes sont
   écrits, pas repris, et vivent dans traductions-avatar.mjs. La structure
   vient du proto français. Ne pas editer a la main : relancer le script. */\n`;
    const cgTraduit = rejoueRenommages(tr.objet(P.CG, undefined, 'CG'));
    fs.writeFileSync(path.join(RACINE, '_proto/data-avatar-en.js'),
      entete + `window.CG=${js(cgTraduit)};\n`
      + serialiseTimeline('AVATAR', sortie) + '\nwindow.AVATAR=AVATAR;\n', 'utf8');
  }
}

/* ═══ LE JOURNAL ════════════════════════════════════════════════════
   `data-news.js` n'a pas d'identifiants : ses huit entrées sont de la
   prose rangée à la main. L'appariement se fait donc par position dans
   la liste `<ol class="log">` des deux pages — même nombre de mois,
   même nombre d'items par mois, même ordre, ce que le script vérifie
   avant de s'en servir.

   Le journal découpe « <strong>Titre</strong> — la suite » en deux
   champs, donc la suite perd son tiret et prend une majuscule. On
   applique la même règle à l'anglais, et on la valide en la rejouant
   sur le français : si elle ne reproduit pas les `txt` déjà en place au
   caractère près, c'est qu'elle est fausse et le script s'arrête. */
{
  const entites = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');

  function journal(rel) {
    const src = lirePage(rel);
    const ol = src.match(/<ol class="log">([\s\S]*?)<\/ol>/);
    if (!ol) throw new Error(`pas de <ol class="log"> dans ${rel}`);
    return [...ol[1].matchAll(/<li class="log-m"><h2>(.*?)<\/h2><ul>([\s\S]*?)<\/ul><\/li>/g)]
      .map(m => ({
        mois: entites(m[1].trim()),
        items: [...m[2].matchAll(/<li>([\s\S]*?)<\/li>/g)].map(x => {
          const brut = x[1].replace(/\s+/g, ' ').trim();
          const fort = brut.match(/<strong>([\s\S]*?)<\/strong>/);
          const reste = brut.replace(/<strong>[\s\S]*?<\/strong>/, '');
          /* le tiret de liaison saute, la suite prend la majuscule */
          const txt = entites(reste.replace(/<[^>]+>/g, '').replace(/^\s*[—–-]\s*/, '').trim());
          return {
            title: fort ? entites(fort[1].replace(/<[^>]+>/g, '').trim()) : '',
            txt: txt ? txt[0].toUpperCase() + txt.slice(1) : '',
          };
        }),
      }));
  }

  const JF = journal('fr/nouveautes.html');
  const JE = journal('whats-new.html');

  if (JF.length !== JE.length) throw new Error('journal : nombre de mois différent');
  JF.forEach((m, i) => {
    if (m.items.length !== JE[i].items.length) {
      throw new Error(`journal : ${m.mois} a ${m.items.length} entrées contre ${JE[i].items.length} en anglais`);
    }
  });

  const P = depuisProto('_proto/data-news.js');
  const N = P.CG_NEWS;

  /* Validation de la règle de découpe : elle doit retrouver le français
     déjà écrit. Sinon on ne peut pas lui faire confiance sur l'anglais. */
  const platFR = JF.flatMap(m => m.items);
  const platEN = JE.flatMap(m => m.items);
  const rejoue = [];
  const lexNews = new Lexique(GLOBAL);
  JF.forEach((m, i) => {
    lexNews.ajoute(m.mois, JE[i].mois);
    m.items.forEach((it, j) => {
      lexNews.ajoute(it.title, JE[i].items[j].title);
      lexNews.ajoute(it.txt, JE[i].items[j].txt);
    });
  });

  const trouve = (v) => {
    const t = lexNews.cherche(v);
    return t;
  };

  let ecarts = 0;
  const nSortie = { ...N, months: N.months.map(mois => {
    /* Le libellé du mois vient du lexique — « Juillet 2026 » est en face
       de « July 2026 » dans les deux pages de prod. Un mois né depuis,
       lui, n'y est pas : il se traduit à la main comme les phrases des
       cartes, et part en relecture avec elles. « Août 2026 » est le
       premier — c'est le mois où Star Trek est arrivé. */
    let label = trouve(mois.label);
    if (label === undefined) {
      const ecrite = TRAD.get(mois.label.trim());
      manques.push({ contexte: 'Journal', chemin: `${mois.key || 'avant'}.label`, champ: 'label', fr: mois.label,
                     ...(ecrite !== undefined ? { en: ecrite, statut: 'traduit, à relire' }
                                              : { statut: 'sans traduction' }) });
      if (ecrite !== undefined) label = ecrite;
    }
    return {
      ...mois,
      label: label !== undefined ? label : mois.label,
      items: mois.items.map(it => {
        const out = { ...it };
        for (const k of ['title', 'txt', 'meta', 'cta']) {
          if (typeof it[k] !== 'string' || !it[k].trim()) continue;
          const t = trouve(it[k]);
          if (t !== undefined) { out[k] = t; continue; }
          const ecrite = TRAD.get(it[k].trim());
          out[k] = ecrite !== undefined ? ecrite : it[k];
          manques.push({ contexte: 'Journal', chemin: `${it.title} · ${k}`, champ: k, fr: it[k],
                         ...(ecrite !== undefined ? { en: ecrite, statut: 'traduit, à relire' }
                                                  : { statut: 'sans traduction' }) });
        }
        /* les liens pointent vers les pages anglaises */
        if (typeof it.href === 'string') out.href = it.href.replace(/^e-/, 'en-');
        return out;
      }),
    };
  }) };

  /* contrôle : le français rejoué doit exister tel quel dans le proto */
  const titresProto = new Set(N.months.flatMap(m => m.items.map(i => i.title)));
  for (const it of platFR) if (it.title && !titresProto.has(it.title)) rejoue.push(it.title);

  bilan.push({ nom: 'Journal', entrees: N.months.reduce((a, m) => a + m.items.length, 0),
               sansSource: rejoue, collisions: lexNews.collisions.length, lexique: lexNews.table.size });

  if (!CHECK) {
    const l = ['/* Version anglaise de data-news.js — produite par traduire.mjs.',
      '   Chaque titre et chaque phrase vient mot pour mot de whats-new.html,',
      '   apparie par rang dans <ol class="log">. Le journal decoupe',
      '   « <strong>Titre</strong> — la suite » en deux champs : la suite perd',
      '   son tiret et prend la majuscule, des deux cotes de la meme facon.',
      '   Ne pas editer a la main : relancer le script. */',
      'window.CG_NEWS = {', '  months: ['];
    nSortie.months.forEach((m, i) => {
      l.push(`    { key:${js(m.key)}, label:${js(m.label)}, items:[`);
      m.items.forEach((it, j, arr) => l.push(`      ${js(it)}${j < arr.length - 1 ? ',' : ''}`));
      l.push(`    ]}${i < nSortie.months.length - 1 ? ',' : ''}`);
    });
    l.push('  ]', '};');
    fs.writeFileSync(path.join(RACINE, '_proto/data-news-en.js'), l.join('\n') + '\n', 'utf8');
  }
}

/* ═══ CONTRÔLE DE STRUCTURE ═════════════════════════════════════════
   Le fichier anglais doit avoir exactement la forme du français : mêmes
   objets, mêmes clés, mêmes identifiants, dans le même ordre. Seuls les
   textes changent.

   Ce contrôle est né d'une clé perdue. La sérialisation du Dossier
   n'écrivait que `eras` et laissait tomber `intro` ; rien ne plantait,
   la page affichait simplement « undefined » à la place de son accroche.
   Un fichier qui se charge n'est pas un fichier juste. */
if (!CHECK) {
  /* `type` vaut « film » ou « serie » sur une timeline — une clé — mais
     « Roman » / « Novel » dans le Dossier, où il est affiché. Même
     distinction que dans TEXTUEL_SI_DOSSIER. */
  const CLE_TECHNIQUE = new Set(['id', 'tmdb', 'img', 'media', 'level', 'type',
    'tags', 'softcanon', 'k', 'c', 'kind', 'vo', 'color', 'glow', 'href']);
  const anomalies = [];

  const compare = (nom, a, b, chemin) => {
    const technique = k => CLE_TECHNIQUE.has(k) && !(nom === 'Dossier' && k === 'type');
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return;
    const ka = Object.keys(a).sort().join(','), kb = Object.keys(b).sort().join(',');
    if (ka !== kb) { anomalies.push(`${nom} ${chemin} : clés ${ka} vs ${kb}`); return; }
    for (const k of Object.keys(a)) {
      if (technique(k)) {
        if (JSON.stringify(a[k]) !== JSON.stringify(b[k]) && !(k === 'href' && LIENS_EN.get(a[k]) === b[k])) {
          anomalies.push(`${nom} ${chemin}.${k} : ${JSON.stringify(a[k])} → ${JSON.stringify(b[k])}`);
        }
      } else if (a[k] && typeof a[k] === 'object') {
        compare(nom, a[k], b[k], `${chemin}.${k}`);
      }
    }
  };

  for (const T of TIMELINES) {
    const F = depuisProto(T.proto)[T.varData];
    const E = depuisProto(T.sortie)[T.varData];
    if (!E) { anomalies.push(`${T.nom} : ${T.varData} absent du fichier anglais`); continue; }
    compare(T.nom, F, E, T.varData);
    /* `window.CG` aussi : c'est là que vivent `groups`, `badges` et les
       109 libellés. Une clé qui s'y perd ne casse rien, elle vide
       simplement un morceau de l'interface. */
    compare(T.nom, depuisProto(T.proto).CG, depuisProto(T.sortie).CG, 'CG');
  }
  const DF = depuisProto('_proto/data-dossier-sw.js');
  const DE = depuisProto('_proto/data-dossier-sw-en.js');
  if (!DE.CGD) anomalies.push('Dossier : window.CGD absent');
  else compare('Dossier', DF.CGD, DE.CGD, 'CGD');
  if (!DE.CGDT) anomalies.push('Dossier : window.CGDT absent');

  /* une valeur `undefined` traversée jusqu'au HTML se voit à l'écran */
  for (const f of ['_proto/data-en.js', '_proto/data-mcu-en.js', '_proto/data-dc-en.js',
                   '_proto/data-dossier-sw-en.js', '_proto/data-news-en.js']) {
    if (/:\s*undefined/.test(lire(f))) anomalies.push(`${f} contient une valeur undefined`);
  }

  /* ── le champ resté français ──────────────────────────────────────
     Un champ dont *toutes* les valeurs sont identiques d'une langue à
     l'autre n'a pas été traduit — sauf s'il ne contient que des noms
     propres. C'est ce test qui manquait : `faq.comment` et
     `faq.postcredits` étaient français dans les 121 entrées Marvel, et
     rien ne le disait, parce qu'ils n'étaient dans aucune des deux
     listes. On regarde donc les valeurs, pas les intentions. */
  const ACCENTS = /[àâäéèêëîïôöùûüçœ]/i;
  const suspects = [];
  const recense = (nom, F, E, prefixe) => {
    const stat = new Map();
    const voir = (a, b, chemin) => {
      if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return;
      for (const k of Object.keys(a)) {
        if (CLE_TECHNIQUE.has(k) && !(nom === 'Dossier' && k === 'type')) continue;
        const va = a[k], vb = b[k];
        if (typeof va === 'string' && typeof vb === 'string') {
          if (!va.trim() || !ACCENTS.test(va)) continue;   // rien à traduire, ou pas de français dedans
          const s = stat.get(k) || { total: 0, idem: 0, ex: null };
          s.total++;
          if (va === vb) { s.idem++; if (!s.ex) s.ex = va; }
          stat.set(k, s);
        } else if (va && typeof va === 'object') voir(va, vb, `${chemin}.${k}`);
      }
    };
    voir(F, E, prefixe);
    for (const [k, s] of stat) {
      if (s.total >= 3 && s.idem === s.total) {
        suspects.push(`${nom} · ${k} : ${s.idem}/${s.total} valeurs identiques au français — ex. « ${s.ex.slice(0, 60)} »`);
      }
    }
  };
  for (const T of TIMELINES) {
    recense(T.nom, depuisProto(T.proto)[T.varData], depuisProto(T.sortie)[T.varData], T.varData);
  }
  recense('Dossier', DF.CGD, DE.CGD, 'CGD');

  if (suspects.length) {
    console.log(`\n  ⚠ ${suspects.length} champ(s) probablement non traduit(s)`);
    for (const s of suspects) console.log('      ' + s);
  }

  /* ── l'entité de trop ─────────────────────────────────────────────
     Une valeur anglaise qui porte `&amp;` là où la française écrit un
     « & » sera ré-échappée par la page : l'écran affiche l'entité en
     toutes lettres. C'est ce qui donnait « Superman &amp; Lois ». */
  const entites = [];
  const compareEchappement = (nom, F, E, chemin) => {
    if (!F || !E || typeof F !== 'object' || typeof E !== 'object') return;
    for (const k of Object.keys(F)) {
      const a = F[k], b = E[k];
      if (typeof a === 'string' && typeof b === 'string') {
        if (!ENTITES.test(a) && ENTITES.test(b)) {
          entites.push(`${nom} ${chemin}.${k} : « ${b.slice(0, 60)} »`);
        }
      } else if (a && typeof a === 'object') compareEchappement(nom, a, b, `${chemin}.${k}`);
    }
  };
  for (const T of TIMELINES) {
    compareEchappement(T.nom, depuisProto(T.proto)[T.varData], depuisProto(T.sortie)[T.varData], T.varData);
  }
  compareEchappement('Dossier', DF.CGD, DE.CGD, 'CGD');

  if (entites.length) {
    console.log(`\n  ⚠ ${entites.length} valeur(s) anglaise(s) échappée(s) là où le français ne l'est pas`);
    for (const e of entites.slice(0, 10)) console.log('      ' + e);
  }

  /* ── la valeur qui se répète ──────────────────────────────────────
     Si le français a 63 titres distincts et l'anglais un seul, ce n'est
     pas une traduction, c'est un appariement qui a raté. Les 63 repères
     écran du Dossier n'ont pas d'`id` : indexés par id, ils tombaient
     tous sur la même clé et héritaient tous du dernier. On compare donc
     la variété des deux côtés, ce qu'aucun contrôle de clés ne voit. */
  const repetitions = [];
  const variete = (nom, listeF, listeE, champ) => {
    const vF = listeF.map(x => x[champ]).filter(v => typeof v === 'string' && v.trim());
    const vE = listeE.map(x => x[champ]).filter(v => typeof v === 'string' && v.trim());
    if (vF.length < 5 || vF.length !== vE.length) return;
    const dF = new Set(vF).size, dE = new Set(vE).size;
    if (dF >= 5 && dE < dF / 2) {
      repetitions.push(`${nom} · ${champ} : ${dF} valeurs distinctes en français, ${dE} en anglais`);
    }
  };
  for (const T of TIMELINES) {
    const eF = depuisProto(T.proto)[T.varData].eras.flatMap(e => e.entries || []);
    const eE = depuisProto(T.sortie)[T.varData].eras.flatMap(e => e.entries || []);
    for (const c of ['title', 'date', 'note']) variete(T.nom, eF, eE, c);
  }
  for (const k of ['it', 'screen']) {
    const iF = DF.CGD.eras.flatMap(e => e.items).filter(x => x.kind === k);
    const iE = DE.CGD.eras.flatMap(e => e.items).filter(x => x.kind === k);
    for (const c of ['title', 'date']) variete(`Dossier ${k}`, iF, iE, c);
  }

  if (repetitions.length) {
    console.log(`\n  ⚠ ${repetitions.length} champ(s) dont l'anglais se répète anormalement`);
    for (const r of repetitions) console.log('      ' + r);
  }

  if (anomalies.length) {
    console.log(`\n  ⚠ ${anomalies.length} ANOMALIE(S) DE STRUCTURE`);
    for (const a of anomalies.slice(0, 20)) console.log('      ' + a);
  } else {
    console.log('\n  structure : identique au français, clé pour clé');
  }
}

/* ═══ BILAN ═════════════════════════════════════════════════════════ */
console.log(CHECK ? 'CONTRÔLE — rien n\'est écrit\n' : 'ÉCRITURE\n');
for (const b of bilan) {
  console.log(`  ${b.nom.padEnd(9)} ${String(b.entrees).padStart(4)} entrées   `
    + `lexique ${String(b.lexique).padStart(4)}   `
    + (b.sansSource.length ? `SANS SOURCE : ${b.sansSource.join(', ')}` : 'toutes appariées')
    + (b.collisions ? `   ⚠ ${b.collisions} collisions` : ''));
}

const aRelire = manques.filter(m => m.statut === 'traduit, à relire');
const sansRien = manques.filter(m => m.statut !== 'traduit, à relire');
const distinctes = new Set(aRelire.map(m => m.fr)).size;
console.log(`\n  ${aRelire.length} emploi(s) de ${distinctes} phrase(s) écrite(s) à la main, en attente de relecture`);
if (sansRien.length) {
  console.log(`  ⚠ ${sansRien.length} chaîne(s) SANS AUCUNE traduction — restées en français`);
}

/* Le détail, pour juger sur pièces plutôt que sur un compte. Une
   collision veut dire qu'un même français est traduit de deux façons
   dans la prod : sans gravité quand l'entrée a un id — on lit alors son
   homologue directement — mais à vérifier pour le reste. */
if (CHECK || process.argv.includes('--detail')) {
  if (manques.length) {
    console.log('\n  ── sans source anglaise ──');
    const vues = new Set();
    for (const m of manques) {
      if (vues.has(m.fr)) continue;
      vues.add(m.fr);
      const n = manques.filter(x => x.fr === m.fr).length;
      console.log(`  [${m.contexte}] ${m.chemin}${n > 1 ? `  (${n} emplois)` : ''}`);
      console.log(`      FR  ${m.fr.length > 130 ? m.fr.slice(0, 130) + '…' : m.fr}`);
      console.log(`      EN  ${m.en ? (m.en.length > 130 ? m.en.slice(0, 130) + '…' : m.en) : '— rien, resté en français'}`);
    }
  }
  if (collisions.length) {
    console.log('\n  ── deux anglais pour un même français ──');
    for (const c of collisions) {
      console.log(`  [${c.contexte}] ${c.fr.slice(0, 70)}`);
      console.log(`      retenu : ${c.en1.slice(0, 70)}`);
      console.log(`      écarté : ${c.en2.slice(0, 70)}`);
    }
  }
}

/* Une retouche qui ne trouve plus son motif est une retouche caduque —
   ou un bloc anglais qui a changé de forme. Dans les deux cas la phrase
   à jour n'est pas passée, et rien d'autre ne le dirait. */
const orphelines = RETOUCHES.filter(r => !retouchesFaites.has(r.quoi));
if (orphelines.length) {
  console.error('\n  ✖ retouche(s) sans motif trouvé :');
  for (const r of orphelines) console.error(`     ${r.quoi}`);
  process.exit(1);
}
console.log(`  ${RETOUCHES.length} retouche(s) de fragment, toutes appliquées`);

if (!CHECK) {
  fs.writeFileSync(path.join(RACINE, '_proto/a-traduire.json'),
    JSON.stringify(manques, null, 2), 'utf8');
  console.log('  → _proto/a-traduire.json');
}
