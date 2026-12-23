// avant.mjs — « Que regarder avant <grosse sortie> », une page par sortie et par langue.
//
// Posée le 28 novembre 2026 pour Avengers: Doomsday, demandée par Niko : « on fera ça
// pour chaque grosse sortie ». Une sortie de plus = une entrée dans SORTIES, rien d'autre.
// Les parcours sont calculés depuis les données de l'univers, comme tout le site :
//   - `officiel` : une liste publiée par le studio, remise dans l'ordre du guide ;
//   - `chronologeek` : la liste de Niko, « la spéciale Chronologeek », remise dans l'ordre du guide
//     (30/11/2026, à la place des seuls films) ;
//   - `saga`, `tout` : les essentiels du guide, filtrés ;
//   - `plus` : des œuvres ajoutées à la saga et à tous les essentiels (X-Men, X2, Deadpool et
//     Logan pour Doomsday, 30/11/2026 : la case « voie X-Men » a été retirée à la demande de Niko).
//   - `voie` : l'ère dont les stations prennent l'encre de la voie (la Fox).
// La page est écrite à la publication (`publier.mjs`), à l'habillage des fiches d'œuvres
// (menu, pied, `/works/fiche.css`). Le parcours par défaut est rendu dans le HTML, pour
// les moteurs ; les autres sont dans un JSON de la page, et le script ne fait que basculer.
// `banniere()` pose sur les quatre accueils un bandeau statique (pas de décalage au
// chargement), qui s'efface tout seul `apres` jours après la sortie.

import { attributs, LIEN, FIN } from './cinema.mjs';
import { charge } from './jsonld.mjs';
import { srcset } from './images-legeres.mjs';
import { TETE_REGLAGES } from './reglages.mjs';

const BASES = { en: '/works', fr: '/fr/oeuvres', es: '/es/obras', pt: '/pt/obras' };
const LOCALES = { fr: 'fr_FR', en: 'en_US', es: 'es_ES', pt: 'pt_BR' };
const DONNEES = { en: 'data-mcu-en.js', fr: 'data-mcu.js', es: 'data-mcu-es.js', pt: 'data-mcu-pt.js' };

export const SORTIES = [
  {
    cle: 'doomsday', univers: 'mcu', route: 'marvel',
    // le film lui-même, entré à la timeline le 16/12/2026 : jamais dans ses propres parcours
    film_id: 'mcu-doom', encre: '#e23636', apres: 30,
    tmdb: 1003596, affiche: 'https://image.tmdb.org/t/p/w342/1zqWkLwC1zLBBBtIWzmkmWeMWnT.jpg',
    // le décor de la page et celui du bandeau (TMDB, sans titre écrit dessus), et l'image du terminus
    fond: '/vEfc6KRianTgAw66NXxNtHX0zap.jpg', fondBandeau: '/dWqNVcZ0NOK9MCNdI6qHTcuSzZ3.jpg', arret: '/images/avengersdoomsday.webp',
    // dates de sortie relevées chez TMDB (release_dates, type 3) le 28/11/2026
    date: { en: '2026-12-18', fr: '2026-12-16', es: '2026-12-16', pt: '2026-12-16' },
    url: { en: '/what-to-watch-before-avengers-doomsday', fr: '/fr/que-regarder-avant-avengers-doomsday',
           es: '/es/que-ver-antes-de-avengers-doomsday', pt: '/pt/o-que-assistir-antes-de-vingadores-doomsday' },
    film: { en: 'Avengers: Doomsday', fr: 'Avengers : Doomsday', es: 'Avengers: Doomsday', pt: 'Vingadores: Doomsday' },
    // la liste publiée par Marvel/Disney (août 2026), dans l'ordre où elle a été donnée
    officiel: ['mcu-xm1','mcu-xm2','mcu-cap1','mcu-av1','mcu-iw','mcu-eg','mcu-loki1','mcu-sc','mcu-nwh',
               'mcu-mom','mcu-bp2','mcu-dpw','mcu-cabf','mcu-tb','mcu-ff'],
    // la spéciale Chronologeek, choisie par Niko le 30/11/2026 (ordre indifférent : la page
    // suit celui du guide). Il avait écrit Spider-Man: Homecoming deux fois.
    chronologeek: ['mcu-cap1','mcu-im1','mcu-thor1','mcu-av1','mcu-aou','mcu-antman1','mcu-cw','mcu-bw','mcu-sm1','mcu-ds1','mcu-thor3','mcu-antman2','mcu-thor3pc','mcu-iw','mcu-antman2pc','mcu-eg','mcu-loki1','mcu-wv','mcu-sc','mcu-fatws','mcu-nwh','mcu-mom','mcu-bp2','mcu-loki2','mcu-xm1','mcu-xm2','mcu-dp1','mcu-logan','mcu-dpw','mcu-cabf','mcu-tb','mcu-ff','mcu-egenc'],
    // 'mcu-tb-pc2' retiré le 16/12/2026 : la scène a quitté la timeline, à la demande de Niko.
    // à partir de quelle ère la « saga » commence (titre en anglais, données anglaises)
    saga: /PHASE IV/,
    // ajoutés à la saga et à tous les essentiels (Niko, 30/11/2026)
    plus: ['mcu-xm1','mcu-xm2','mcu-dp1','mcu-logan'],
    voie: { special: 'fox', encre: '#f5c842' },
  },
];

const T = {
  en: {
    titre: f => `What to Watch Before ${f}`, h1: f => `What to watch before <em>${f}</em>`,
    kick: d => `In theaters ${d}`, jours: n => n === 1 ? 'day to go' : 'days to go', sorti: 'Now in theaters',
    dek: 'Spoiler-free. Marvel’s official list put back in story order, or one of my three routes. Set your pace and see if you’ll make it in time.',
    dekS: 'Spoiler-free. Marvel’s official list put back in story order, or one of my three routes. Set your pace and see when you’ll be done.', voie: 'Track',
    desc: (o, h) => `Marvel’s official ${o} titles in story order (${h} h), or three spoiler-free routes, my own list included, up to every essential. Will you finish in time?`,
    rythme: 'I watch', parJour: h => `${h} h a day`,
    routes: {
      officiel: ['Marvel’s official list', 'The 15 titles Marvel Studios picked, put back in the order of the story.'],
      chronologeek: ['The Chronologeek special', 'My own list: the films, series and scenes I’d watch before Doomsday, X-Men included.'],
      saga: ['The Multiverse Saga', 'Every essential since Loki: films, series and the post-credits scenes that matter, plus X-Men, X2, Deadpool and Logan.'],
      tout: ['Every essential', 'The whole MCU from the start, essentials only, plus X-Men, X2, Deadpool and Logan. For newcomers with time.'],
    },
    arrets: 'stops', h: 'h', fini: d => `Done by ${d}`, aTemps: 'on time', retard: n => `${n} day${n > 1 ? 's' : ''} late`,
    ordre: 'in story order', visionnage: 'of watching', ou: 'Where it fits',
    types: { film: 'Film', serie: 'Series', special: 'Special', video: 'Post-credits scene', anime: 'Animated series', filmanim: 'Animated film' },
    scene: 'scene', fin: 'end of the line', tout2: 'Open the full Marvel timeline', fil: 'Home', marvel: 'Marvel',
    ban: d => `Next stop · ${d}`,
    officielSrc: 'List published by Marvel Studios and Disney in August 2026.',
  },
  fr: {
    titre: f => `Que regarder avant ${f}`, h1: f => `Que regarder avant <em>${f}</em>`,
    kick: d => `Au cinéma le ${d}`, jours: n => n === 1 ? 'jour' : 'jours', sorti: 'Au cinéma',
    dek: 'Sans spoil. La liste officielle de Marvel remise dans l’ordre de l’histoire, ou l’un de mes trois parcours. Choisissez votre rythme : vous saurez si vous finirez à temps.',
    dekS: 'Sans spoil. La liste officielle de Marvel remise dans l’ordre de l’histoire, ou l’un de mes trois parcours. Choisissez votre rythme : vous saurez quand vous aurez fini.', voie: 'Voie',
    desc: (o, h) => `Les ${o} titres officiels de Marvel dans l’ordre de l’histoire (${h} h), ou trois parcours sans spoil, dont ma propre liste. Finirez-vous à temps ?`,
    rythme: 'Je regarde', parJour: h => `${h} h par jour`,
    routes: {
      officiel: ['La liste officielle de Marvel', 'Les 15 titres choisis par Marvel Studios, remis dans l’ordre de l’histoire.'],
      chronologeek: ['La spéciale Chronologeek', 'Ma propre liste : les films, séries et scènes que je regarderais avant Doomsday, X-Men compris.'],
      saga: ['La Saga du Multivers', 'Tous les essentiels depuis Loki : films, séries et scènes post-générique qui comptent, plus X-Men, X-Men 2, Deadpool et Logan.'],
      tout: ['Tous les essentiels', 'Le MCU depuis le début, essentiels seulement, plus X-Men, X-Men 2, Deadpool et Logan. Pour qui découvre et a le temps.'],
    },
    arrets: 'arrêts', h: 'h', fini: d => `Fini le ${d}`, aTemps: 'à temps', retard: n => `${n} jour${n > 1 ? 's' : ''} de retard`,
    ordre: 'dans l’ordre de l’histoire', visionnage: 'de visionnage', ou: 'Où la placer',
    types: { film: 'Film', serie: 'Série', special: 'Spécial', video: 'Scène post-générique', anime: 'Série animée', filmanim: 'Film animé' },
    scene: 'scène', fin: 'terminus', tout2: 'Ouvrir toute la timeline Marvel', fil: 'Accueil', marvel: 'Marvel',
    ban: d => `Prochain arrêt · ${d}`,
    officielSrc: 'Liste publiée par Marvel Studios et Disney en août 2026.',
  },
  es: {
    titre: f => `Qué ver antes de ${f}`, h1: f => `Qué ver antes de <em>${f}</em>`,
    kick: d => `En cines el ${d}`, jours: n => n === 1 ? 'día' : 'días', sorti: 'Ya en cines',
    dek: 'Sin spoilers. La lista oficial de Marvel en el orden de la historia, o una de mis tres rutas. Elige tu ritmo y descubre si llegas a tiempo.',
    dekS: 'Sin spoilers. La lista oficial de Marvel en el orden de la historia, o una de mis tres rutas. Elige tu ritmo y descubre cuándo terminas.', voie: 'Vía',
    desc: (o, h) => `Los ${o} títulos oficiales de Marvel en el orden de la historia (${h} h), o tres rutas sin spoilers, incluida mi propia lista. ¿Llegarás a tiempo?`,
    rythme: 'Veo', parJour: h => `${h} h al día`,
    routes: {
      officiel: ['La lista oficial de Marvel', 'Los 15 títulos elegidos por Marvel Studios, en el orden de la historia.'],
      chronologeek: ['La especial Chronologeek', 'Mi propia lista: las películas, series y escenas que vería antes de Doomsday, X-Men incluidos.'],
      saga: ['La Multiverse Saga', 'Todo lo esencial desde Loki: películas, series y las escenas poscréditos que importan, más X-Men, X2, Deadpool y Logan.'],
      tout: ['Todo lo esencial', 'El MCU desde el principio, solo lo esencial, más X-Men, X2, Deadpool y Logan. Para quien empieza y tiene tiempo.'],
    },
    arrets: 'paradas', h: 'h', fini: d => `Terminas el ${d}`, aTemps: 'a tiempo', retard: n => `${n} día${n > 1 ? 's' : ''} tarde`,
    ordre: 'en el orden de la historia', visionnage: 'de visionado', ou: 'Dónde va',
    types: { film: 'Película', serie: 'Serie', special: 'Especial', video: 'Escena poscréditos', anime: 'Serie animada', filmanim: 'Película animada' },
    scene: 'escena', fin: 'terminal', tout2: 'Abrir toda la línea de Marvel', fil: 'Inicio', marvel: 'Marvel',
    ban: d => `Próxima parada · ${d}`,
    officielSrc: 'Lista publicada por Marvel Studios y Disney en agosto de 2026.',
  },
  pt: {
    titre: f => `O que assistir antes de ${f}`, h1: f => `O que assistir antes de <em>${f}</em>`,
    kick: d => `Nos cinemas em ${d}`, jours: n => n === 1 ? 'dia' : 'dias', sorti: 'Já nos cinemas',
    dek: 'Sem spoilers. A lista oficial da Marvel na ordem da história, ou uma das minhas três rotas. Escolha seu ritmo e veja se você chega a tempo.',
    dekS: 'Sem spoilers. A lista oficial da Marvel na ordem da história, ou uma das minhas três rotas. Escolha seu ritmo e veja quando você termina.', voie: 'Via',
    desc: (o, h) => `Os ${o} títulos oficiais da Marvel na ordem da história (${h} h), ou três rotas sem spoilers, incluindo minha própria lista. Você chega a tempo?`,
    rythme: 'Eu assisto', parJour: h => `${h} h por dia`,
    routes: {
      officiel: ['A lista oficial da Marvel', 'Os 15 títulos escolhidos pela Marvel Studios, na ordem da história.'],
      chronologeek: ['A especial Chronologeek', 'Minha própria lista: os filmes, séries e cenas que eu veria antes de Doomsday, X-Men incluídos.'],
      saga: ['A Multiverse Saga', 'Todo o essencial desde Loki: filmes, séries e as cenas pós-créditos que importam, mais X-Men, X2, Deadpool e Logan.'],
      tout: ['Todo o essencial', 'O MCU desde o começo, só o essencial, mais X-Men, X2, Deadpool e Logan. Para quem está começando e tem tempo.'],
    },
    arrets: 'paradas', h: 'h', fini: d => `Termina em ${d}`, aTemps: 'a tempo', retard: n => `${n} dia${n > 1 ? 's' : ''} de atraso`,
    ordre: 'na ordem da história', visionnage: 'de maratona', ou: 'Onde se encaixa',
    types: { film: 'Filme', serie: 'Série', special: 'Especial', video: 'Cena pós-créditos', anime: 'Série animada', filmanim: 'Filme animado' },
    scene: 'cena', fin: 'terminal', tout2: 'Abrir toda a linha da Marvel', fil: 'Início', marvel: 'Marvel',
    ban: d => `Próxima parada · ${d}`,
    officielSrc: 'Lista publicada pela Marvel Studios e Disney em agosto de 2026.',
  },
};
const ACCUEIL = { en: '/', fr: '/fr/', es: '/es/', pt: '/pt/' };
const LOC = { en: 'en-US', fr: 'fr-FR', es: 'es-ES', pt: 'pt-BR' };

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dec = s => String(s ?? '').replace(/&#x27;|&#39;/g, '’').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const jourTxt = (iso, langue) => new Date(iso + 'T12:00:00Z').toLocaleDateString(LOC[langue], { month: 'long', day: 'numeric', timeZone: 'UTC' });

function donnees(racine, langue) {
  const w = charge(racine, DONNEES[langue]);
  const D = Object.values(w).find(v => v && typeof v === 'object' && Array.isArray(v.eras) && v.eras.length > 3);
  if (!D) throw new Error(`avant.mjs : pas de données Marvel dans ${DONNEES[langue]}`);
  return D;
}

/* Les parcours d'une sortie, dans une langue. Le découpage en ères et la règle de la
   « saga » se lisent dans les données anglaises (les titres d'ères y sont stables) ;
   titres et textes viennent de la langue de la page, appariés par identifiant. */
function parcours(racine, s, langue) {
  const EN = donnees(racine, 'en'), D = langue === 'en' ? EN : donnees(racine, langue);
  const RT = charge(racine, DONNEES.en).RT || {};
  const parId = {};
  D.eras.forEach(e => (e.entries || []).forEach(x => { if (x.id) parId[x.id] = { x, ere: e }; }));
  const tous = [];
  let saga = false;
  EN.eras.forEach((e, i) => {
    if (s.saga.test(e.title || '')) saga = true;
    for (const x of (e.entries || [])) {
      if (!x.id || x.type === 'separator' || x.type === 'note' || x.id === s.film_id) continue;
      const loc = parId[x.id] || { x, ere: e };
      tous.push({ id: x.id, niv: x.level || x.imp || '', type: x.type, saga, voie: e.special === s.voie.special,
        ere: i, nomEre: dec(loc.ere.title || '').replace(/ [—–-] .*$/, ''), titre: dec(loc.x.title).replace(/ ([:?!])/g, '\u00a0$1'), img: x.img || '',
        rt: x.rt || RT[x.id] || 0 });
    }
  });
  for (const id of [...s.officiel, ...s.chronologeek, ...(s.plus || [])]) if (!tous.some(a => a.id === id)) throw new Error(`avant.mjs : « ${id} » absent des données`);
  const off = new Set(s.officiel), cg = new Set(s.chronologeek), plus = new Set(s.plus || []);
  const regles = {
    officiel: a => off.has(a.id),
    chronologeek: a => cg.has(a.id),
    saga: a => (a.saga && a.niv === 'must') || plus.has(a.id),
    tout: a => a.niv === 'must' || plus.has(a.id),
  };
  return { tous, regles };
}

const heures = l => Math.round(l.reduce((m, a) => m + a.rt, 0) / 60);

/* Le nombre d'arrêts et d'heures de chaque parcours, pour la vidéo de la sortie
   (`sortie.mjs`), qui annonce les parcours sans en dérouler un seul. */
export function trajets(racine, s, langue = 'en') {
  const { tous, regles } = parcours(racine, s, langue);
  return Object.fromEntries(Object.entries(regles).map(([k, r]) => {
    const l = tous.filter(r);
    return [k, { n: l.length, h: heures(l), nom: T[langue].routes[k][0], sous: T[langue].routes[k][1] }];
  }));
}

/* Un décor plein écran : la version de 780 px suffit au téléphone. */
const decor = (chemin, classe, attr) => `<img class="${classe}" src="https://image.tmdb.org/t/p/w1280${chemin}" ` +
  `srcset="https://image.tmdb.org/t/p/w780${chemin} 780w, https://image.tmdb.org/t/p/w1280${chemin} 1280w" sizes="100vw" alt="" width="1280" height="720" ${attr}>`;
const voie = (t, i, nom, sous) => `<span class="vn">${esc(t.voie)}<b>${i + 1}</b></span><span class="vt"><span class="nm">${esc(nom)}</span>${sous}</span>`;

function ligneHtml(l, t, fiches, langue, s) {
  let html = '', ere = null;
  for (const a of l) {
    if (a.ere !== ere) {
      if (ere !== null) html += '</ol>';
      ere = a.ere;
      html += `<p class="av-stn${a.voie ? ' v' : ''}">${esc(a.nomEre)}</p><ol class="av-ol${a.voie ? ' v' : ''}">`;
    }
    const vid = a.type === 'video';
    const dur = vid ? t.scene : a.rt >= 60 ? `${Math.floor(a.rt / 60)} h ${String(a.rt % 60).padStart(2, '0')}` : `${a.rt} min`;
    const ch = fiches[a.id];
    html += `<li class="av-st${vid ? ' vid' : ''}"><span class="av-dot"></span>` +
      `<img loading="lazy" src="${esc(a.img)}"${srcset(a.img, '(max-width:720px) 40vw, 340px')} alt="${esc(a.titre)}" width="340" height="191">` +
      `<div class="av-tx"><h3>${esc(a.titre)}</h3><p>${esc(t.types[a.type] || a.type)} · ${esc(dur)}</p>` +
      (ch ? `<a class="av-go" href="${BASES[langue]}/${s.route}/${ch}">${esc(t.ou)}</a>` : '') + '</div></li>';
  }
  return html + (ere !== null ? '</ol>' : '');
}

const CSS = `.av-hero{position:relative;isolation:isolate;overflow:hidden;background:#0e0e10}
.av-bg{position:absolute;z-index:-2;inset:0;width:100%;height:100%;object-fit:cover;object-position:center top}
.av-hero::after{content:'';position:absolute;z-index:-1;inset:0;background:linear-gradient(rgba(14,14,16,.3),rgba(14,14,16,.44) 40%,rgba(14,14,16,.72) 72%,#0e0e10 99%)}
.av-hero .in{box-sizing:border-box;max-width:1260px;min-height:min(100svh,860px);margin:0 auto;padding:150px 20px 34px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center}
.av-k{background:#fffdf7;color:#0e0e10;clip-path:polygon(0 0,100% 0,calc(100% - 9px) 100%,0 100%);font:800 18px/1 var(--bs);letter-spacing:.07em;text-transform:uppercase;padding:6px 19px 6px 12px}
.av-hero h1{font:900 clamp(30px,4.3vw,60px)/.92 var(--bs);letter-spacing:.012em;text-transform:uppercase;text-wrap:balance;margin:16px 0 0;color:#fffdf7;text-shadow:0 2px 14px rgba(8,8,10,.6)}
.av-hero h1 em{display:block;font-style:normal;font-size:2.1em;line-height:.88;color:var(--hot)}
.av-dek{margin:20px 0 0;font:500 17px/1.5 var(--ch);color:#fffdf7;text-wrap:balance;text-shadow:0 1px 2px rgba(8,8,10,.9),0 2px 10px rgba(8,8,10,.75)}
.av-cd[hidden]{display:none}
.av-cd{display:flex;gap:12px;align-items:baseline;margin-top:16px}
.av-cd b{font:900 64px/1 var(--bs);color:var(--hot)}
.av-cd span{font:800 20px/1 var(--bs);text-transform:uppercase;letter-spacing:.05em}
.av-routes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;width:100%;margin-top:30px}
.av-rt{display:grid;grid-template-columns:46px minmax(0,1fr);padding:0;border:2px solid #fffdf7;border-radius:3px;background:#0e0e10;color:#fffdf7;text-align:center;cursor:pointer;transition:background .15s,color .15s,border-color .15s}
.av-rt .vn{display:grid;place-content:center;justify-items:center;background:#fffdf7;color:#0e0e10;font:800 12px/1 var(--bs);letter-spacing:.05em;text-transform:uppercase;transition:background .15s,color .15s}
.av-rt .vn b{font:900 26px/.95 var(--bs)}
.av-rt .vt{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-width:0;padding:13px 10px 14px}
.av-rt .nm{font:900 22px/1 var(--bs);letter-spacing:.015em;text-transform:uppercase;text-wrap:balance}
.av-rt .num{font:800 17px/1 var(--bs);letter-spacing:.03em;color:var(--hot)}
.av-eta{font:600 14px/1.25 var(--ch);color:rgba(255,253,247,.86)}
.av-eta[hidden]{display:none}
.av-eta.ok{color:#81c784}.av-eta.ko{color:#ff8a80}
.av-rt[aria-pressed=true]{background:var(--hot);border-color:var(--hot);color:#0e0e10}
.av-rt[aria-pressed=true] .vn{background:#0e0e10;color:var(--hot)}
.av-rt[aria-pressed=true] :is(.num,.av-eta){color:#0e0e10}
@media(hover:hover) and (pointer:fine){.av-rt[aria-pressed=false]:hover{border-color:var(--hot)}.av-rt[aria-pressed=false]:hover .vn{background:var(--hot)}}
.av-pace{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;margin-top:20px}
.av-pace h2{font:800 20px/1 var(--bs);letter-spacing:.03em;text-transform:uppercase;margin:0 8px 0 0}
.av-pace button{min-height:44px;padding:0 14px;border:2px solid rgba(255,253,247,.4);border-radius:3px;background:#0e0e10;color:#fffdf7;font:800 17px/1 var(--bs);letter-spacing:.03em;text-transform:uppercase;cursor:pointer}
.av-pace button:hover{border-color:#fffdf7}
.av-pace button[aria-pressed=true]{background:#fffdf7;border-color:#fffdf7;color:#0e0e10}
:is(.av-rt,.av-pace button,.av-go,.av-cta a):focus-visible{outline:3px solid var(--hot);outline-offset:3px}
.av{box-sizing:border-box;max-width:1100px;margin:0 auto;padding:54px 20px 90px;--rail:72px}
.av-tete{text-align:center;margin-bottom:34px}
.av-tete h2{font:900 clamp(38px,5vw,68px)/.95 var(--bs);letter-spacing:.012em;text-transform:uppercase;text-wrap:balance;margin:0}
.av-tete p{margin:12px 0 0;font:500 17px/1.5 var(--ch);color:#fffdf7;text-wrap:balance}
.av-tete .av-meta{font:800 19px/1.2 var(--bs);letter-spacing:.03em;text-transform:uppercase;color:var(--hot)}
.av-tete .av-src{margin-top:8px;font-size:14.5px;color:rgba(255,253,247,.72)}
.av-src[hidden]{display:none}
/* la ligne : le même rail d'un bout à l'autre, chaque ère à son encre */
:is(.av-stn,.av-ol,.av-term){position:relative;--v:var(--avr)}
:is(.av-stn,.av-ol).v{--v:var(--voie)}
:is(.av-stn,.av-ol,.av-term)::before{content:"";position:absolute;left:32px;top:0;bottom:0;width:8px;background:var(--v)}
.av-stn{margin:0;padding:30px 0 16px var(--rail);font:900 clamp(30px,3.6vw,46px)/1 var(--bs);letter-spacing:.012em;text-transform:uppercase;color:#fffdf7}
.av-stn:first-child::before{top:50%}
.av-stn::after{content:"";position:absolute;left:19px;top:calc(50% + 7px);width:34px;height:34px;box-sizing:border-box;transform:translateY(-50%);border:7px solid #fffdf7;border-radius:50%;background:#0e0e10}
.av-ol{list-style:none;margin:0;padding:0 0 0 var(--rail)}
.av-st{position:relative;display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:0 26px;align-items:center;padding:10px 0}
.av-dot{position:absolute;left:calc(26px - var(--rail));top:50%;width:20px;height:20px;box-sizing:border-box;transform:translateY(-50%);border:4px solid #0e0e10;border-radius:50%;background:#fffdf7;outline:3px solid var(--v);outline-offset:-1px}
.av-st img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:3px;background:#1b1b20}
.av-tx{display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0}
.av-tx h3{font:900 clamp(24px,2.6vw,34px)/1 var(--bs);text-wrap:balance;margin:0;color:#fffdf7}
.av-tx p{font:700 16px/1.2 var(--bs);letter-spacing:.05em;text-transform:uppercase;color:rgba(255,253,247,.8);margin:0}
.av-go{display:inline-flex;align-items:center;min-height:44px;font:800 17px/1 var(--bs);letter-spacing:.03em;text-transform:uppercase;color:#fffdf7;text-decoration:underline;text-decoration-color:rgba(255,253,247,.5);text-decoration-thickness:2px;text-underline-offset:6px}
.av-go:hover{color:var(--hot);text-decoration-color:var(--hot)}
.av-st.vid{grid-template-columns:minmax(0,200px) minmax(0,1fr)}
.av-st.vid .av-dot{width:14px;height:14px;left:calc(29px - var(--rail));border-width:3px}
.av-st.vid h3{font-size:clamp(20px,2vw,25px)}
.av-term{padding:34px 0 0 var(--rail)}
.av-term::before{bottom:50%}
.av-term .av-fin{position:relative;display:block;border:2px solid #fffdf7;border-radius:3px;overflow:hidden;background:#0e0e10;text-align:center}
.av-term .sq{position:absolute;left:19px;top:calc(50% + 17px);width:34px;height:34px;box-sizing:border-box;transform:translateY(-50%);border:7px solid #fffdf7;background:#0e0e10}
.av-term img{display:block;width:100%;height:auto;aspect-ratio:21/9;object-fit:cover;object-position:center 30%}
.av-term .tx{padding:16px 16px 18px}
.av-term b{display:block;font:900 clamp(30px,4vw,54px)/.95 var(--bs);letter-spacing:.012em;text-transform:uppercase}
.av-term .tx span{display:block;margin-top:8px;font:800 17px/1.2 var(--bs);letter-spacing:.05em;text-transform:uppercase;color:var(--hot)}
.av-cta{margin:40px 0 0;text-align:center}
.av-cta a{display:inline-flex;align-items:center;min-height:52px;padding:0 26px;border-radius:3px;background:var(--hot);color:#0e0e10;font:900 20px/1 var(--bs);letter-spacing:.02em;text-transform:uppercase;text-decoration:none}
.av-cta a:hover{background:#fffdf7}
@media(max-width:1080px){.av-routes{grid-template-columns:1fr 1fr;max-width:760px}}
@media(max-width:720px){
.av-hero .in{min-height:0;padding:max(150px,24svh) 14px 26px}
.av-hero h1{font-size:8vw}
.av-hero h1 em{font-size:17.4vw;line-height:.86}
.av-dek{font-size:16px;margin-top:16px}
.av-routes{gap:8px;margin-top:22px}
.av-rt{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr}
.av-rt .vn{grid-auto-flow:column;gap:5px;align-items:center;padding:5px 0 4px;font-size:13px}
.av-rt .vn b{font-size:16px;line-height:1}
.av-rt .vt{padding:11px 6px 12px}
.av-rt .nm{font-size:19px}
.av-rt .num{font-size:16px}
.av-pace{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:100%}
.av-pace h2{grid-column:1/-1;margin:0 0 4px}
.av-pace button{min-height:50px;padding:4px 12px;font-size:15px;letter-spacing:.01em;text-wrap:balance}
.av{padding:38px 14px 70px 4px;--rail:42px}
.av-tete{margin-bottom:22px}
:is(.av-tete,.av-cta){padding-left:10px}
.av-tete p{font-size:16px}
:is(.av-stn,.av-ol,.av-term)::before{left:16px;width:6px}
.av-stn{padding:24px 0 10px var(--rail)}
.av-stn::after,.av-term .sq{left:6px;width:26px;height:26px;border-width:6px}
.av-dot{left:calc(10px - var(--rail));width:18px;height:18px}
.av-st{grid-template-columns:40vw minmax(0,1fr);gap:0 12px}
.av-st.vid{grid-template-columns:26vw minmax(0,1fr)}
.av-st.vid .av-dot{left:calc(12px - var(--rail))}
.av-tx{gap:4px}
.av-tx h3{font-size:21px}
.av-st.vid h3{font-size:18px}
.av-tx p{font-size:14px}
.av-go{font-size:15px;min-height:40px}
.av-term img{aspect-ratio:16/9}
}
@media(prefers-reduced-motion:reduce){.av-rt,.av-rt .vn{transition:none}}`;

export function avant({ racine, langue, ch, site, fiches, s }) {
  const t = T[langue], film = s.film[langue], moi = s.url[langue];
  const { tous, regles } = parcours(racine, s, langue);
  const listes = {};
  for (const k of Object.keys(regles)) listes[k] = tous.filter(regles[k]);
  const off = listes.officiel, hOff = heures(off);
  const header = ch.header.replace(/<a class="lp-i" href="[^"]*" hreflang="(\w+)"([\s\S]*?)<\/a>/g,
    (m, l, reste) => s.url[l] ? `<a class="lp-i" href="${s.url[l]}" hreflang="${l}"${reste}</a>` : '');
  const titre = t.titre(film);
  const desc = t.desc(off.length, hOff);
  // Le film sorti, le compte à rebours part dès le HTML : caché par le script après
  // coup, il ferait remonter la page (22 décembre 2026).
  const dehors = s.date[langue] <= new Date().toISOString().slice(0, 10);
  const dateTxt = jourTxt(s.date[langue], langue);
  const cartes = Object.keys(regles).map((k, i) => {
    const l = listes[k];
    return `<button type="button" class="av-rt" data-r="${k}" aria-pressed="${k === 'officiel'}">` + voie(t, i, t.routes[k][0],
      `<span class="num">${l.length} ${esc(t.arrets)} · ${heures(l)} ${t.h}</span><span class="av-eta" hidden></span>`) + '</button>';
  }).join('');
  // ce que le script reçoit : les arrêts une fois, chaque parcours en rangs
  const JS = {
    a: tous.map(a => [a.id, a.titre, a.type, a.rt, a.img, a.ere, a.nomEre, a.voie ? 1 : 0, fiches[a.id] || '']),
    r: Object.fromEntries(Object.keys(regles).map(k => [k, tous.map((a, i) => regles[k](a) ? i : -1).filter(i => i >= 0)])),
    sortie: s.date[langue], loc: LOC[langue], base: `${BASES[langue]}/${s.route}/`,
    t: { routes: Object.fromEntries(Object.keys(regles).map(k => [k, t.routes[k]])), dekS: t.dekS, arrets: t.arrets, h: t.h,
         visionnage: t.visionnage, ordre: t.ordre, ou: t.ou, types: t.types, scene: t.scene,
         fini: t.fini('§'), aTemps: t.aTemps, retard: [t.retard(1), t.retard(2)], jours: [t.jours(1), t.jours(2)], sorti: t.sorti },
  };
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.fil, item: site + ACCUEIL[langue] },
      { '@type': 'ListItem', position: 2, name: titre, item: site + moi }] },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: t.routes.officiel[0] + ' — ' + film, numberOfItems: off.length,
      itemListElement: off.map((a, i) => ({ '@type': 'ListItem', position: i + 1,
        item: { '@type': a.type === 'serie' ? 'TVSeries' : 'Movie', name: a.titre,
                ...(fiches[a.id] ? { url: `${site}${BASES[langue]}/${s.route}/${fiches[a.id]}` } : {}) } })) },
  ];
  const html = `<!doctype html>
<html lang="${langue}"${attributs('avant')} style="--uni:${s.encre};--avr:${s.encre};--voie:${s.voie.encre}">
<head>
<meta charset="utf-8"/>
${TETE_REGLAGES}
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${esc(titre)} | Chronologeek</title>
<meta name="description" content="${esc(desc)}"/>
<link rel="canonical" href="${site}${moi}"/>
${['en', 'fr', 'es', 'pt'].map(l => `<link rel="alternate" hreflang="${l}" href="${site}${s.url[l]}"/>`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${site}${s.url.en}"/>
<meta property="og:title" content="${esc(titre)}"/>
<meta property="og:description" content="${esc(desc)}"/>
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="Chronologeek"/>
<meta property="og:url" content="${site}${moi}"/>
<meta property="og:image" content="${s.affiche.replace('/w342/', '/w780/')}"/>
<meta property="og:image:alt" content="${esc(film)}"/>
<meta property="og:locale" content="${LOCALES[langue]}"/>
<meta name="twitter:card" content="summary_large_image"/>
<link rel="icon" type="image/png" href="/images/icon-192.png"/>
<link rel="manifest" href="/manifest.json"/>
<meta name="theme-color" content="#131215"/>
<link rel="preload" as="font" type="font/woff2" href="/fonts/bigshoulders-latin.woff2" crossorigin/>
<link rel="preload" as="font" type="font/woff2" href="/fonts/chivo-latin.woff2" crossorigin/>
<link rel="stylesheet" href="/works/fiche.css"/>
${LIEN}
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
${header}
<main id="main">
<section class="av-hero">${decor(s.fond, 'av-bg', 'fetchpriority="high" decoding="async"')}<div class="in">
<span class="av-k" id="av-k">${esc(dehors ? t.sorti : t.kick(dateTxt))}</span>
<h1>${t.h1(esc(film))}</h1>
<p class="av-dek" id="av-dek">${esc(dehors ? t.dekS : t.dek)}</p>
<div class="av-cd"${dehors ? ' hidden' : ''}><b id="av-j">–</b><span id="av-jl">${esc(t.jours(2))}</span></div>
<div class="av-routes" id="av-routes">${cartes}</div>
<div class="av-pace"><h2>${esc(t.rythme)}</h2>${[1, 2, 3, 5].map(h => `<button type="button" data-h="${h}" aria-pressed="${h === 2}">${esc(t.parJour(h))}</button>`).join('')}</div>
</div></section>
<section class="av">
<div class="av-tete" aria-live="polite">
<h2 id="av-t">${esc(t.routes.officiel[0])}</h2>
<p id="av-s">${esc(t.routes.officiel[1])}</p>
<p class="av-meta" id="av-m">${off.length} ${esc(t.arrets)}\u00a0· ${hOff} ${t.h} ${esc(t.visionnage)}\u00a0· ${esc(t.ordre)}</p>
<p class="av-src" id="av-src">${esc(t.officielSrc)}</p>
</div>
<div id="av-l">${ligneHtml(off, t, fiches, langue, s)}</div>
<div class="av-term"><i class="sq" aria-hidden="true"></i><div class="av-fin"><img loading="lazy" src="${s.arret}" alt="" width="760" height="428">
<div class="tx"><b>${esc(film)}</b><span>${esc(dateTxt)} · ${esc(t.fin)}</span></div></div></div>
<p class="av-cta"><a href="${langue === 'en' ? '' : '/' + langue}/${s.route}">${esc(t.tout2)}</a></p>
</section>
</main>
${ch.footer}
<script>var AV=${JSON.stringify(JS).replace(/</g, '\\u003c')};</script>
<script>${SCRIPT}</script>
<script data-goatcounter="https://arcanerval.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<script src="/pwa.js"></script>
<script src="${langue === 'es' ? '/app-es.js' : langue === 'pt' ? '/app-pt.js' : '/app.js'}"></script>
${FIN}
</body>
</html>
`;
  return { sortie: moi.slice(1) + '.html', url: moi, html,
           plan: { langue, url: moi }, trajets: Object.keys(regles).map(k => [k, t.routes[k][0], `${listes[k].length} ${t.arrets} · ${heures(listes[k])} ${t.h}`]) };
}

// Le script de la page : compte à rebours, rythme, bascule des parcours.
const SCRIPT = `(function(){
var A=AV,t=A.t,etat={r:'officiel',h:2};
var auj=new Date();auj.setHours(0,0,0,0);
var J=Math.round((new Date(A.sortie+'T00:00:00')-auj)/864e5);
var jb=document.getElementById('av-j'),jl=document.getElementById('av-jl');
if(J>0){jb.textContent=J;jl.textContent=J===1?t.jours[0]:t.jours[1];}
else{document.querySelector('.av-cd').hidden=true;document.getElementById('av-k').textContent=t.sorti;document.getElementById('av-dek').textContent=t.dekS;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function liste(k){var s={};A.r[k].forEach(function(i){s[i]=1;});
  return Object.keys(s).map(Number).sort(function(a,b){return a-b;}).map(function(i){return A.a[i];});}
function min(l){return l.reduce(function(m,a){return m+a[3];},0);}
function eta(m){var j=Math.ceil(m/60/etat.h),f=new Date(auj.getTime()+j*864e5);
  var d=f.toLocaleDateString(A.loc,{month:'short',day:'numeric'});if(A.loc==='fr-FR')d=d.replace(/^1 /,'1er ');
  // le film sorti, il n'y a plus de retard : seule la date de fin compte
  return J<=0?['',t.fini.replace('§',d)]:j<=J?['ok',t.fini.replace('§',d)+' · '+t.aTemps]:['ko',t.fini.replace('§',d)+' · '+t.retard[j-J>1?1:0].replace(/^\\d+/,j-J)];}
function cartes(){document.querySelectorAll('.av-rt').forEach(function(b){var l=liste(b.dataset.r),e=eta(min(l)),s=b.querySelector('.av-eta');
  b.setAttribute('aria-pressed',b.dataset.r===etat.r);s.className='av-eta '+(e[0]||'');s.textContent=e[1];s.hidden=false;});}
function ligne(){var l=liste(etat.r),h='',ere=null;
  document.getElementById('av-t').textContent=t.routes[etat.r][0];document.getElementById('av-s').textContent=t.routes[etat.r][1];
  document.getElementById('av-m').textContent=l.length+' '+t.arrets+'\u00a0· '+Math.round(min(l)/60)+' '+t.h+' '+t.visionnage+'\u00a0· '+t.ordre;
  document.getElementById('av-src').hidden=etat.r!=='officiel';
  l.forEach(function(a){if(a[5]!==ere){if(ere!==null)h+='</ol>';ere=a[5];
    h+='<p class="av-stn'+(a[7]?' v':'')+'">'+esc(a[6])+'</p><ol class="av-ol'+(a[7]?' v':'')+'">';}
    var vid=a[2]==='video',dur=vid?t.scene:(a[3]>=60?Math.floor(a[3]/60)+' h '+String(a[3]%60).padStart(2,'0'):a[3]+' min');
    h+='<li class="av-st'+(vid?' vid':'')+'"><span class="av-dot"></span><img loading="lazy" src="'+esc(a[4])+'" alt="'+esc(a[1])+'" width="340" height="191">'+
      '<div class="av-tx"><h3>'+esc(a[1])+'</h3><p>'+esc(t.types[a[2]]||a[2])+' · '+esc(dur)+'</p>'+
      (a[8]?'<a class="av-go" href="'+A.base+a[8]+'">'+esc(t.ou)+'</a>':'')+'</div></li>';});
  document.getElementById('av-l').innerHTML=h+(ere!==null?'</ol>':'');}
function prendre(r){etat.r=r;cartes();ligne();}
// le bandeau de l'accueil mène droit à une voie : #chronologeek, #saga…
function adresse(){var r=location.hash.slice(1);if(A.r[r]&&r!==etat.r)prendre(r);}
addEventListener('hashchange',adresse);
document.addEventListener('click',function(ev){
  var b=ev.target.closest('.av-rt');if(b){prendre(b.dataset.r);history.replaceState(null,'','#'+etat.r);return;}
  var p=ev.target.closest('.av-pace button');if(p){etat.h=+p.dataset.h;
    document.querySelectorAll('.av-pace button').forEach(function(x){x.setAttribute('aria-pressed',x===p);});cartes();}});
cartes();adresse();
})();`;

/* Le bandeau des accueils : écrit dans le HTML (aucun décalage au chargement), effacé
   par son propre script `apres` jours après la sortie. Le compte à rebours se calcule
   au chargement ; sans JS, le bandeau reste lisible sans lui. */
export function banniere(s, langue, trajets) {
  const t = T[langue], film = s.film[langue], url = s.url[langue], id = `av-ban-${s.cle}`;
  const fin = new Date(new Date(s.date[langue] + 'T00:00:00Z').getTime() + s.apres * 864e5).toISOString().slice(0, 10);
  const dehors = s.date[langue] <= new Date().toISOString().slice(0, 10);
  return `<section class="av-ban" id="${id}">${decor(s.fondBandeau, 'av-ban-bg', 'loading="lazy" decoding="async"')}<div class="wrap">
<span class="av-ban-k">${esc(dehors ? t.sorti : t.ban(jourTxt(s.date[langue], langue)))}</span>
<h2><a href="${url}">${t.h1(esc(film))}</a></h2>
<div class="av-ban-v">${trajets.map(([k, nom, sous], i) => `<a href="${url}#${k}">${voie(t, i, nom, `<span class="num">${esc(sous)}</span>`)}</a>`).join('')}</div>
</div></section>
<script>(function(){var a=new Date(),b=document.getElementById('${id}'),k=b.querySelector('.av-ban-k');a.setHours(0,0,0,0);
if(a>new Date('${fin}T00:00:00')){b.remove();return;}
var j=Math.round((new Date('${s.date[langue]}T00:00:00')-a)/864e5);
if(j>0)k.textContent+=' · '+j+' '+(j===1?${JSON.stringify(t.jours(1))}:${JSON.stringify(t.jours(2))});else k.textContent=${JSON.stringify(t.sorti)};})();</script>`;
}
