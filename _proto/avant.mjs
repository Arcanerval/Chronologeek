// avant.mjs — « Que regarder avant <grosse sortie> », une page par sortie et par langue.
//
// Posée le 28 novembre 2026 pour Avengers: Doomsday, demandée par Niko : « on fera ça
// pour chaque grosse sortie ». Une sortie de plus = une entrée dans SORTIES, rien d'autre.
// Les parcours sont calculés depuis les données de l'univers, comme tout le site :
//   - `officiel` : une liste publiée par le studio, remise dans l'ordre du guide ;
//   - `chronologeek` : la liste de Niko, « la spéciale Chronologeek », remise dans l'ordre du guide
//     (30/11/2026, à la place des seuls films) ;
//   - `saga`, `tout` : les essentiels du guide, filtrés ;
//   - `voie` : une voie qu'on ajoute en option (les X-Men de la Fox pour Doomsday).
// La page est écrite à la publication (`publier.mjs`), à l'habillage des fiches d'œuvres
// (menu, pied, `/works/fiche.css`). Le parcours par défaut est rendu dans le HTML, pour
// les moteurs ; les autres sont dans un JSON de la page, et le script ne fait que basculer.
// `banniere()` pose sur les quatre accueils un bandeau statique (pas de décalage au
// chargement), qui s'efface tout seul `apres` jours après la sortie.

import { charge } from './jsonld.mjs';
import { TETE_REGLAGES } from './reglages.mjs';

const BASES = { en: '/works', fr: '/fr/oeuvres', es: '/es/obras', pt: '/pt/obras' };
const LOCALES = { fr: 'fr_FR', en: 'en_US', es: 'es_ES', pt: 'pt_BR' };
const DONNEES = { en: 'data-mcu-en.js', fr: 'data-mcu.js', es: 'data-mcu-es.js', pt: 'data-mcu-pt.js' };

export const SORTIES = [
  {
    cle: 'doomsday', univers: 'mcu', route: 'marvel', encre: '#e23636', apres: 30,
    tmdb: 1003596, affiche: 'https://image.tmdb.org/t/p/w342/1zqWkLwC1zLBBBtIWzmkmWeMWnT.jpg',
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
    chronologeek: ['mcu-cap1','mcu-im1','mcu-thor1','mcu-av1','mcu-cap2','mcu-aou','mcu-antman1','mcu-cw',
                   'mcu-bw','mcu-bp1','mcu-sm1','mcu-ds1','mcu-thor3','mcu-antman2','mcu-thor3pc','mcu-iw',
                   'mcu-antman2pc','mcu-eg','mcu-loki1','mcu-wv','mcu-sc','mcu-fatws','mcu-nwh','mcu-mom',
                   'mcu-bwpc','mcu-hawkeye','mcu-bp2','mcu-loki2','mcu-xm1','mcu-xm2','mcu-dp1','mcu-logan',
                   'mcu-dp2','mcu-dpw','mcu-cabf','mcu-tb','mcu-ff','mcu-tb-pc2','mcu-egenc'],
    // à partir de quelle ère la « saga » commence (titre en anglais, données anglaises)
    saga: /PHASE IV/,
    voie: { special: 'fox', encre: '#f5c842' },
  },
];

const T = {
  en: {
    titre: f => `What to Watch Before ${f}`, h1: f => `What to watch before <em>${f}</em>`,
    kick: d => `In theaters ${d}`, jours: n => n === 1 ? 'day to go' : 'days to go', sorti: 'Now in theaters',
    dek: 'Spoiler-free. Marvel’s official list put back in story order, or one of my three routes. Set your pace and see if you’ll make it in time.',
    desc: (o, h) => `Marvel’s official ${o} titles in story order (${h} h), or three spoiler-free routes, my own list included, up to every essential. Will you finish in time?`,
    rythme: 'I watch', parJour: h => `${h} h a day`,
    routes: {
      officiel: ['Marvel’s official list', 'The 15 titles Marvel Studios picked, put back in the order of the story.'],
      chronologeek: ['The Chronologeek special', 'My own list: the films, series and scenes I’d watch before Doomsday, X-Men included.'],
      saga: ['The Multiverse Saga', 'Every essential since Loki: films, series and the post-credits scenes that matter.'],
      tout: ['Every essential', 'The whole MCU from the start, essentials only. For newcomers with time.'],
    },
    voie: (n, h) => `+ The X-Men lane`, voieSub: (n, h) => `${n} Fox films, ${h} h. The guide calls them important, and Doomsday brings the X-Men in.`,
    arrets: 'stops', h: 'h', fini: d => `Done by ${d}`, aTemps: 'on time', retard: n => `${n} day${n > 1 ? 's' : ''} late`,
    ordre: 'in story order', visionnage: 'of watching', ou: 'Where it fits',
    types: { film: 'Film', serie: 'Series', special: 'Special', video: 'Post-credits scene', anime: 'Animated series', filmanim: 'Animated film' },
    scene: 'scene', fin: 'end of the line', tout2: 'Open the full Marvel timeline', fil: 'Home', marvel: 'Marvel',
    ban: { k: d => `Next stop · ${d}`, p: 'Marvel’s official list in story order, or my three routes. Set your pace and see if you’ll make it in time.',
           off: 'official', sag: 'saga stops', ess: 'essentials', go: 'Plan my route' },
    officielSrc: 'List published by Marvel Studios and Disney in August 2026.',
  },
  fr: {
    titre: f => `Que regarder avant ${f}`, h1: f => `Que regarder avant <em>${f}</em>`,
    kick: d => `Au cinéma le ${d}`, jours: n => n === 1 ? 'jour' : 'jours', sorti: 'Au cinéma',
    dek: 'Sans spoil. La liste officielle de Marvel remise dans l’ordre de l’histoire, ou l’un de mes trois parcours. Choisissez votre rythme : vous saurez si vous finirez à temps.',
    desc: (o, h) => `Les ${o} titres officiels de Marvel dans l’ordre de l’histoire (${h} h), ou trois parcours sans spoil, dont ma propre liste. Finirez-vous à temps ?`,
    rythme: 'Je regarde', parJour: h => `${h} h par jour`,
    routes: {
      officiel: ['La liste officielle de Marvel', 'Les 15 titres choisis par Marvel Studios, remis dans l’ordre de l’histoire.'],
      chronologeek: ['La spéciale Chronologeek', 'Ma propre liste : les films, séries et scènes que je regarderais avant Doomsday, X-Men compris.'],
      saga: ['La Saga du Multivers', 'Tous les essentiels depuis Loki : films, séries et scènes post-générique qui comptent.'],
      tout: ['Tous les essentiels', 'Le MCU depuis le début, essentiels seulement. Pour qui découvre et a le temps.'],
    },
    voie: () => '+ La voie X-Men', voieSub: (n, h) => `${n} films de la Fox, ${h} h. Le guide les juge importants, et Doomsday fait entrer les X-Men.`,
    arrets: 'arrêts', h: 'h', fini: d => `Fini le ${d}`, aTemps: 'à temps', retard: n => `${n} jour${n > 1 ? 's' : ''} de retard`,
    ordre: 'dans l’ordre de l’histoire', visionnage: 'de visionnage', ou: 'Où la placer',
    types: { film: 'Film', serie: 'Série', special: 'Spécial', video: 'Scène post-générique', anime: 'Série animée', filmanim: 'Film animé' },
    scene: 'scène', fin: 'terminus', tout2: 'Ouvrir toute la timeline Marvel', fil: 'Accueil', marvel: 'Marvel',
    ban: { k: d => `Prochain arrêt · ${d}`, p: 'La liste officielle de Marvel dans l’ordre de l’histoire, ou mes trois parcours. Choisissez votre rythme : finirez-vous à temps ?',
           off: 'officiels', sag: 'arrêts de la saga', ess: 'essentiels', go: 'Mon itinéraire' },
    officielSrc: 'Liste publiée par Marvel Studios et Disney en août 2026.',
  },
  es: {
    titre: f => `Qué ver antes de ${f}`, h1: f => `Qué ver antes de <em>${f}</em>`,
    kick: d => `En cines el ${d}`, jours: n => n === 1 ? 'día' : 'días', sorti: 'Ya en cines',
    dek: 'Sin spoilers. La lista oficial de Marvel en el orden de la historia, o una de mis tres rutas. Elige tu ritmo y descubre si llegas a tiempo.',
    desc: (o, h) => `Los ${o} títulos oficiales de Marvel en el orden de la historia (${h} h), o tres rutas sin spoilers, incluida mi propia lista. ¿Llegarás a tiempo?`,
    rythme: 'Veo', parJour: h => `${h} h al día`,
    routes: {
      officiel: ['La lista oficial de Marvel', 'Los 15 títulos elegidos por Marvel Studios, en el orden de la historia.'],
      chronologeek: ['La especial Chronologeek', 'Mi propia lista: las películas, series y escenas que vería antes de Doomsday, X-Men incluidos.'],
      saga: ['La Multiverse Saga', 'Todo lo esencial desde Loki: películas, series y las escenas poscréditos que importan.'],
      tout: ['Todo lo esencial', 'El MCU desde el principio, solo lo esencial. Para quien empieza y tiene tiempo.'],
    },
    voie: () => '+ La vía X-Men', voieSub: (n, h) => `${n} películas de Fox, ${h} h. La guía las considera importantes, y Doomsday trae a los X-Men.`,
    arrets: 'paradas', h: 'h', fini: d => `Terminas el ${d}`, aTemps: 'a tiempo', retard: n => `${n} día${n > 1 ? 's' : ''} tarde`,
    ordre: 'en el orden de la historia', visionnage: 'de visionado', ou: 'Dónde va',
    types: { film: 'Película', serie: 'Serie', special: 'Especial', video: 'Escena poscréditos', anime: 'Serie animada', filmanim: 'Película animada' },
    scene: 'escena', fin: 'terminal', tout2: 'Abrir toda la línea de Marvel', fil: 'Inicio', marvel: 'Marvel',
    ban: { k: d => `Próxima parada · ${d}`, p: 'La lista oficial de Marvel en el orden de la historia, o mis tres rutas. Elige tu ritmo: ¿llegarás a tiempo?',
           off: 'oficiales', sag: 'paradas de la saga', ess: 'esenciales', go: 'Mi ruta' },
    officielSrc: 'Lista publicada por Marvel Studios y Disney en agosto de 2026.',
  },
  pt: {
    titre: f => `O que assistir antes de ${f}`, h1: f => `O que assistir antes de <em>${f}</em>`,
    kick: d => `Nos cinemas em ${d}`, jours: n => n === 1 ? 'dia' : 'dias', sorti: 'Já nos cinemas',
    dek: 'Sem spoilers. A lista oficial da Marvel na ordem da história, ou uma das minhas três rotas. Escolha seu ritmo e veja se você chega a tempo.',
    desc: (o, h) => `Os ${o} títulos oficiais da Marvel na ordem da história (${h} h), ou três rotas sem spoilers, incluindo minha própria lista. Você chega a tempo?`,
    rythme: 'Eu assisto', parJour: h => `${h} h por dia`,
    routes: {
      officiel: ['A lista oficial da Marvel', 'Os 15 títulos escolhidos pela Marvel Studios, na ordem da história.'],
      chronologeek: ['A especial Chronologeek', 'Minha própria lista: os filmes, séries e cenas que eu veria antes de Doomsday, X-Men incluídos.'],
      saga: ['A Multiverse Saga', 'Todo o essencial desde Loki: filmes, séries e as cenas pós-créditos que importam.'],
      tout: ['Todo o essencial', 'O MCU desde o começo, só o essencial. Para quem está começando e tem tempo.'],
    },
    voie: () => '+ A via X-Men', voieSub: (n, h) => `${n} filmes da Fox, ${h} h. O guia os considera importantes, e Doomsday traz os X-Men.`,
    arrets: 'paradas', h: 'h', fini: d => `Termina em ${d}`, aTemps: 'a tempo', retard: n => `${n} dia${n > 1 ? 's' : ''} de atraso`,
    ordre: 'na ordem da história', visionnage: 'de maratona', ou: 'Onde se encaixa',
    types: { film: 'Filme', serie: 'Série', special: 'Especial', video: 'Cena pós-créditos', anime: 'Série animada', filmanim: 'Filme animado' },
    scene: 'cena', fin: 'terminal', tout2: 'Abrir toda a linha da Marvel', fil: 'Início', marvel: 'Marvel',
    ban: { k: d => `Próxima parada · ${d}`, p: 'A lista oficial da Marvel na ordem da história, ou minhas três rotas. Escolha seu ritmo: você chega a tempo?',
           off: 'oficiais', sag: 'paradas da saga', ess: 'essenciais', go: 'Minha rota' },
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
      if (!x.id || x.type === 'separator' || x.type === 'note') continue;
      const loc = parId[x.id] || { x, ere: e };
      tous.push({ id: x.id, niv: x.level || x.imp || '', type: x.type, saga, voie: e.special === s.voie.special,
        ere: i, nomEre: dec(loc.ere.title || '').replace(/ [—–-] .*$/, ''), titre: dec(loc.x.title), img: x.img || '',
        rt: x.rt || RT[x.id] || 0 });
    }
  });
  for (const id of [...s.officiel, ...s.chronologeek]) if (!tous.some(a => a.id === id)) throw new Error(`avant.mjs : « ${id} » absent des données`);
  const off = new Set(s.officiel), cg = new Set(s.chronologeek);
  const regles = {
    officiel: a => off.has(a.id),
    chronologeek: a => cg.has(a.id),
    saga: a => a.saga && a.niv === 'must',
    tout: a => a.niv === 'must',
  };
  const voie = a => a.voie && a.niv !== 'bonus';
  return { tous, regles, voie };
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
      `<img loading="lazy" src="${esc(a.img)}" alt="${esc(a.titre)}" width="160" height="90">` +
      `<div class="av-tx"><h3>${esc(a.titre)}</h3><p>${esc(t.types[a.type] || a.type)} · ${esc(dur)}</p></div>` +
      (ch ? `<a class="av-go" href="${BASES[langue]}/${s.route}/${ch}">${esc(t.ou)}</a>` : '<span></span>') + '</li>';
  }
  return html + (ere !== null ? '</ol>' : '');
}

const CSS = `.av{max-width:1120px;margin:0 auto;padding:0 20px 64px}
.av-hero{background:var(--plaque,#1c1b20);border-bottom:5px solid var(--av)}
.av-hero .in{max-width:1120px;margin:0 auto;padding:44px 20px;display:grid;grid-template-columns:1fr 220px;gap:40px;align-items:center}
.av-k{display:inline-block;background:var(--av);color:#fff;font:800 14px 'Big Shoulders Display',sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:4px 10px;border-radius:3px}
.av-hero h1{font:900 clamp(40px,7vw,76px)/.92 'Big Shoulders Display',sans-serif;text-transform:uppercase;margin:14px 0 16px}
.av-hero h1 em{font-style:normal;color:var(--av)}
.av-dek{max-width:640px;color:rgba(255,253,247,.86);font-size:17px;line-height:1.55}
.av-cd{display:flex;gap:14px;align-items:baseline;margin-top:22px}
.av-cd b{font:900 64px/1 'Big Shoulders Display',sans-serif;color:var(--hot)}
.av-cd span{font:700 18px 'Big Shoulders Display',sans-serif;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,253,247,.6)}
.av-po{width:220px;aspect-ratio:2/3;object-fit:cover;border-radius:3px;display:block;background:var(--plaque2,#26252b)}
.av-pace{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:40px 0 18px}
.av-pace h2{font:900 26px 'Big Shoulders Display',sans-serif;text-transform:uppercase;margin-right:8px}
.av-pace button{font:700 16px 'Big Shoulders Display',sans-serif;letter-spacing:.04em;background:var(--plaque,#1c1b20);color:inherit;border:2px solid var(--rest,#3b3a41);border-radius:3px;padding:6px 14px;cursor:pointer}
.av-pace button[aria-pressed=true]{background:var(--hot);color:#131215;border-color:var(--hot)}
.av-routes{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
.av-rt{background:var(--plaque,#1c1b20);border:2px solid transparent;border-radius:3px;padding:18px;text-align:left;color:inherit;cursor:pointer;font:inherit;display:flex;flex-direction:column;gap:6px}
.av-rt:hover{transform:translate(-3px,-3px);box-shadow:3px 3px 0 var(--av)}
.av-rt[aria-pressed=true]{border-color:var(--av)}
.av-rt .nm{font:900 24px/1.05 'Big Shoulders Display',sans-serif;text-transform:uppercase}
.av-rt .sub{font-size:14px;color:rgba(255,253,247,.65)}
.av-rt .num{font:800 20px 'Big Shoulders Display',sans-serif;letter-spacing:.03em}
.av-rt .num i{font-style:normal;color:var(--hot)}
.av-eta{font-size:14px;font-weight:700;padding:4px 8px;border-radius:3px;align-self:flex-start;background:var(--rest,#3b3a41)}
.av-eta.ok{background:#3ddc84;color:#131215}.av-eta.ko{background:var(--av);color:#fff}
.av-rt[data-r=officiel]{border-left:6px solid var(--hot)}
.av-xl{display:flex;align-items:center;gap:12px;margin-top:14px;background:var(--plaque,#1c1b20);border-left:5px solid var(--voie);padding:14px 16px;border-radius:3px;cursor:pointer}
.av-xl input{width:20px;height:20px;accent-color:var(--voie);flex:none}
.av-xl b{display:block;font:900 20px 'Big Shoulders Display',sans-serif;text-transform:uppercase}
.av-xl span{color:rgba(255,253,247,.65);font-size:14px}
.av-ligne{margin-top:44px}
.av-ligne>h2{font:900 34px 'Big Shoulders Display',sans-serif;text-transform:uppercase}
.av-meta{color:rgba(255,253,247,.6);margin:2px 0 8px}
.av-src{font-size:13px;color:rgba(255,253,247,.5);margin:0 0 14px}
.av-stn{font:900 18px 'Big Shoulders Display',sans-serif;text-transform:uppercase;letter-spacing:.06em;color:var(--hot);margin:26px 0 10px 54px}
.av-stn.v{color:var(--voie)}
.av-ol{list-style:none;position:relative;margin:0;padding:0}
.av-ol::before{content:"";position:absolute;left:21px;top:0;bottom:0;width:6px;background:var(--av)}
.av-ol.v::before{background:var(--voie)}
.av-st{position:relative;display:grid;grid-template-columns:48px 116px 1fr auto;gap:14px;align-items:center;margin-bottom:10px}
.av-dot{width:22px;height:22px;border-radius:50%;background:#131215;border:5px solid var(--av);margin-left:13px;z-index:1}
.av-ol.v .av-dot{border-color:var(--voie)}
.av-st.vid .av-dot{width:14px;height:14px;border-width:4px;margin-left:17px}
.av-st img{width:116px;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:3px;background:var(--plaque2,#26252b)}
.av-tx h3{font:800 20px/1.1 'Big Shoulders Display',sans-serif;text-transform:uppercase;margin:0}
.av-tx p{font-size:13px;color:rgba(255,253,247,.6);margin:2px 0 0}
.av-go{font:700 14px 'Big Shoulders Display',sans-serif;letter-spacing:.04em;text-transform:uppercase;text-decoration:none;color:inherit;border:2px solid var(--rest,#3b3a41);border-radius:3px;padding:5px 10px;white-space:nowrap}
.av-go:hover{border-color:var(--hot);color:var(--hot)}
.av-term{display:flex;align-items:center;gap:14px;margin-top:6px}
.av-term .av-dot{width:44px;height:44px;margin-left:2px;background:var(--av);border:0;display:grid;place-items:center;font:900 15px 'Big Shoulders Display',sans-serif;color:#fff}
.av-term b{font:900 26px 'Big Shoulders Display',sans-serif;text-transform:uppercase;display:block}
.av-term span{color:rgba(255,253,247,.6);font-size:14px}
.av-cta{margin:44px 0 0}
.av-cta a{display:inline-block;font:800 18px 'Big Shoulders Display',sans-serif;letter-spacing:.05em;text-transform:uppercase;text-decoration:none;padding:12px 20px;border-radius:3px;background:var(--hot);color:#131215}
@media(max-width:820px){.av-hero .in{grid-template-columns:1fr 120px;gap:20px}.av-po{width:120px}.av-routes{grid-template-columns:1fr}}
@media(max-width:560px){.av-hero .in{grid-template-columns:1fr;padding-top:28px}.av-po{display:none}.av-cd b{font-size:52px}
.av-st{grid-template-columns:48px 1fr;row-gap:4px}.av-st img{grid-column:2;width:100%;max-width:200px}.av-tx,.av-go{grid-column:2}.av-go{justify-self:start}.av-st.vid img{display:none}}`;

export function avant({ racine, langue, ch, site, fiches, s }) {
  const t = T[langue], film = s.film[langue], moi = s.url[langue];
  const { tous, regles, voie } = parcours(racine, s, langue);
  const listes = {};
  for (const k of Object.keys(regles)) listes[k] = tous.filter(regles[k]);
  const off = listes.officiel, hOff = heures(off);
  const header = ch.header.replace(/<a class="lp-i" href="[^"]*" hreflang="(\w+)"([\s\S]*?)<\/a>/g,
    (m, l, reste) => s.url[l] ? `<a class="lp-i" href="${s.url[l]}" hreflang="${l}"${reste}</a>` : '');
  const titre = t.titre(film);
  const desc = t.desc(off.length, hOff);
  const dateTxt = jourTxt(s.date[langue], langue);
  const cartes = Object.keys(regles).map(k => {
    const l = listes[k];
    return `<button class="av-rt" data-r="${k}" aria-pressed="${k === 'officiel'}"><span class="nm">${esc(t.routes[k][0])}</span>` +
      `<span class="sub">${esc(t.routes[k][1])}</span><span class="num"><i>${l.length}</i> ${esc(t.arrets)} · <i>${heures(l)} ${t.h}</i></span>` +
      `<span class="av-eta" data-h="${l.reduce((m, a) => m + a.rt, 0)}"></span></button>`;
  }).join('');
  const lv = tous.filter(voie);
  // ce que le script reçoit : les arrêts une fois, chaque parcours en rangs
  const JS = {
    a: tous.map(a => [a.id, a.titre, a.type, a.rt, a.img, a.ere, a.nomEre, a.voie ? 1 : 0, fiches[a.id] || '']),
    r: Object.fromEntries(Object.keys(regles).map(k => [k, tous.map((a, i) => regles[k](a) ? i : -1).filter(i => i >= 0)])),
    v: tous.map((a, i) => voie(a) ? i : -1).filter(i => i >= 0),
    sortie: s.date[langue], loc: LOC[langue], base: `${BASES[langue]}/${s.route}/`,
    t: { routes: Object.fromEntries(Object.keys(regles).map(k => [k, t.routes[k][0]])), arrets: t.arrets, h: t.h,
         visionnage: t.visionnage, ordre: t.ordre, ou: t.ou, types: t.types, scene: t.scene, voie: t.voie(),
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
<html lang="${langue}" style="--uni:${s.encre};--av:${s.encre};--voie:${s.voie.encre}">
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
<meta name="theme-color" content="#08080f"/>
<link rel="stylesheet" href="/works/fiche.css"/>
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
${header}
<main id="main">
<section class="av-hero"><div class="in">
<div>
<span class="av-k" id="av-k">${esc(t.kick(dateTxt))}</span>
<h1>${t.h1(esc(film))}</h1>
<p class="av-dek">${esc(t.dek)}</p>
<div class="av-cd"><b id="av-j">–</b><span id="av-jl">${esc(t.jours(2))}</span></div>
</div>
<img class="av-po" src="${s.affiche}" alt="${esc(film)}" width="220" height="330">
</div></section>
<div class="av">
<div class="av-pace"><h2>${esc(t.rythme)}</h2>${[1, 2, 3, 5].map(h => `<button data-h="${h}" aria-pressed="${h === 2}">${esc(t.parJour(h))}</button>`).join('')}</div>
<div class="av-routes" id="av-routes">${cartes}</div>
<label class="av-xl"><input type="checkbox" id="av-x"><div><b>${esc(t.voie())}</b><span>${esc(t.voieSub(lv.length, heures(lv)))}</span></div></label>
<section class="av-ligne">
<h2 id="av-t">${esc(t.routes.officiel[0])}</h2>
<p class="av-meta" id="av-m">${off.length} ${esc(t.arrets)} · ${hOff} ${t.h} ${esc(t.visionnage)} · ${esc(t.ordre)}</p>
<p class="av-src" id="av-src">${esc(t.officielSrc)}</p>
<div id="av-l">${ligneHtml(off, t, fiches, langue, s)}</div>
<div class="av-term"><span class="av-dot">MCU</span><div><b>${esc(film)}</b><span>${esc(dateTxt)} · ${esc(t.fin)}</span></div></div>
</section>
<p class="av-cta"><a href="${langue === 'en' ? '' : '/' + langue}/${s.route}">${esc(t.tout2)}</a></p>
</div>
</main>
${ch.footer}
<script>var AV=${JSON.stringify(JS).replace(/</g, '\\u003c')};</script>
<script>${SCRIPT}</script>
<script>(function(){var b=document.getElementById('burger'),d=document.getElementById('drawer');if(b&&d)b.addEventListener('click',function(){var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')})})();</script>
<script data-goatcounter="https://arcanerval.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<script src="/pwa.js"></script>
<script src="${langue === 'es' ? '/app-es.js' : langue === 'pt' ? '/app-pt.js' : '/app.js'}"></script>
</body>
</html>
`;
  return { sortie: moi.slice(1) + '.html', url: moi, html,
           plan: { langue, url: moi }, chiffres: { officiel: off.length, hOff, saga: listes.saga.length, tout: listes.tout.length } };
}

// Le script de la page : compte à rebours, rythme, bascule des parcours, voie en option.
const SCRIPT = `(function(){
var A=AV,t=A.t,etat={r:'officiel',h:2,x:false};
var auj=new Date();auj.setHours(0,0,0,0);
var J=Math.round((new Date(A.sortie+'T00:00:00')-auj)/864e5);
var jb=document.getElementById('av-j'),jl=document.getElementById('av-jl');
if(J>0){jb.textContent=J;jl.textContent=J===1?t.jours[0]:t.jours[1];}
else{document.querySelector('.av-cd').hidden=true;document.getElementById('av-k').textContent=t.sorti;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function liste(k){var s={};A.r[k].forEach(function(i){s[i]=1;});if(etat.x)A.v.forEach(function(i){s[i]=1;});
  return Object.keys(s).map(Number).sort(function(a,b){return a-b;}).map(function(i){return A.a[i];});}
function min(l){return l.reduce(function(m,a){return m+a[3];},0);}
function eta(m){if(J<=0)return'';var j=Math.ceil(m/60/etat.h),f=new Date(auj.getTime()+j*864e5);
  var d=f.toLocaleDateString(A.loc,{month:'short',day:'numeric'});
  return j<=J?['ok',t.fini.replace('§',d)+' · '+t.aTemps]:['ko',t.fini.replace('§',d)+' · '+t.retard[j-J>1?1:0].replace(/^\\d+/,j-J)];}
function cartes(){document.querySelectorAll('.av-rt').forEach(function(b){var l=liste(b.dataset.r),e=eta(min(l)),s=b.querySelector('.av-eta');
  b.querySelector('.num').innerHTML='<i>'+l.length+'</i> '+t.arrets+' · <i>'+Math.round(min(l)/60)+' '+t.h+'</i>';
  b.setAttribute('aria-pressed',b.dataset.r===etat.r);s.className='av-eta '+(e[0]||'');s.textContent=e[1]||'';s.hidden=!e;});}
function ligne(){var l=liste(etat.r),h='',ere=null;
  document.getElementById('av-t').textContent=t.routes[etat.r]+(etat.x?' + X-Men':'');
  document.getElementById('av-m').textContent=l.length+' '+t.arrets+' · '+Math.round(min(l)/60)+' '+t.h+' '+t.visionnage+' · '+t.ordre;
  document.getElementById('av-src').hidden=etat.r!=='officiel';
  l.forEach(function(a){if(a[5]!==ere){if(ere!==null)h+='</ol>';ere=a[5];
    h+='<p class="av-stn'+(a[7]?' v':'')+'">'+esc(a[6])+'</p><ol class="av-ol'+(a[7]?' v':'')+'">';}
    var vid=a[2]==='video',dur=vid?t.scene:(a[3]>=60?Math.floor(a[3]/60)+' h '+String(a[3]%60).padStart(2,'0'):a[3]+' min');
    h+='<li class="av-st'+(vid?' vid':'')+'"><span class="av-dot"></span><img loading="lazy" src="'+esc(a[4])+'" alt="'+esc(a[1])+'" width="160" height="90">'+
      '<div class="av-tx"><h3>'+esc(a[1])+'</h3><p>'+esc(t.types[a[2]]||a[2])+' · '+esc(dur)+'</p></div>'+
      (a[8]?'<a class="av-go" href="'+A.base+a[8]+'">'+esc(t.ou)+'</a>':'<span></span>')+'</li>';});
  document.getElementById('av-l').innerHTML=h+(ere!==null?'</ol>':'');}
document.addEventListener('click',function(ev){
  var b=ev.target.closest('.av-rt');if(b){etat.r=b.dataset.r;cartes();ligne();return;}
  var p=ev.target.closest('.av-pace button');if(p){etat.h=+p.dataset.h;
    document.querySelectorAll('.av-pace button').forEach(function(x){x.setAttribute('aria-pressed',x===p);});cartes();}});
document.getElementById('av-x').addEventListener('change',function(){etat.x=this.checked;cartes();ligne();});
cartes();
})();`;

/* Le bandeau des accueils : écrit dans le HTML (aucun décalage au chargement), effacé
   par son propre script `apres` jours après la sortie. Le compte à rebours se calcule
   au chargement ; sans JS, le bandeau reste lisible sans lui. */
export function banniere(s, langue, chiffres) {
  const t = T[langue], b = t.ban, film = s.film[langue];
  const fin = new Date(new Date(s.date[langue] + 'T00:00:00Z').getTime() + s.apres * 864e5).toISOString().slice(0, 10);
  return `<section class="av-ban" id="av-ban-${s.cle}" style="--av:${s.encre}"><div class="wrap"><div class="av-ban-in">
<img class="av-ban-po" src="${s.affiche}" alt="${esc(film)}" width="150" height="225" loading="lazy">
<div class="av-ban-tx"><span class="av-ban-k">${esc(b.k(jourTxt(s.date[langue], langue)))}</span>
<h2>${t.h1(esc(film))}</h2><p>${esc(b.p)}</p>
<div class="av-ban-r"><span><b>${chiffres.officiel}</b> ${esc(b.off)}</span><span><b>${chiffres.saga}</b> ${esc(b.sag)}</span><span><b>${chiffres.tout}</b> ${esc(b.ess)}</span></div></div>
<div class="av-ban-cd"><b id="av-ban-j-${s.cle}"></b><small id="av-ban-l-${s.cle}"></small><a href="${s.url[langue]}">${esc(b.go)}</a></div>
</div></div></section>
<script>(function(){var a=new Date();a.setHours(0,0,0,0);var j=Math.round((new Date('${s.date[langue]}T00:00:00')-a)/864e5);
if(a>new Date('${fin}T00:00:00')){document.getElementById('av-ban-${s.cle}').remove();return;}
var b=document.getElementById('av-ban-j-${s.cle}'),l=document.getElementById('av-ban-l-${s.cle}');
if(j>0){b.textContent=j;l.textContent=${JSON.stringify(t.jours(2))};if(j===1)l.textContent=${JSON.stringify(t.jours(1))};}
else{b.remove();l.textContent=${JSON.stringify(t.sorti)};}})();</script>`;
}

export const BANNIERE_CSS = `<style>
.av-ban{margin:34px auto 6px}
.av-ban-in{display:grid;grid-template-columns:150px 1fr auto;background:#1c1b20;border-radius:3px;overflow:hidden;border-bottom:5px solid var(--av)}
.av-ban-po{width:150px;height:100%;min-height:200px;object-fit:cover;display:block}
.av-ban-tx{padding:22px 26px;display:flex;flex-direction:column;gap:8px;justify-content:center}
.av-ban-k{align-self:flex-start;background:var(--av);color:#fff;font:800 13px 'Big Shoulders Display',sans-serif;letter-spacing:.1em;text-transform:uppercase;padding:3px 9px;border-radius:3px}
.av-ban-tx h2{font:900 clamp(28px,3.6vw,42px)/.95 'Big Shoulders Display',sans-serif;text-transform:uppercase;color:#f3efe6;margin:0}
.av-ban-tx h2 em{font-style:normal;color:var(--av)}
.av-ban-tx p{color:#d9d5cc;font-size:15px;margin:0;max-width:560px}
.av-ban-r{display:flex;gap:8px;flex-wrap:wrap;margin-top:4px}
.av-ban-r span{font:700 14px 'Big Shoulders Display',sans-serif;letter-spacing:.04em;text-transform:uppercase;border:2px solid #3b3a41;border-radius:3px;padding:3px 9px;color:#f3efe6}
.av-ban-r b{color:#f0c97c}
.av-ban-cd{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:12px;padding:22px 26px;background:#26252b;min-width:190px}
.av-ban-cd b{font:900 72px/1 'Big Shoulders Display',sans-serif;color:#f0c97c}
.av-ban-cd small{font:700 14px 'Big Shoulders Display',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#a19fa8;margin-top:-8px}
.av-ban-cd a{font:800 17px 'Big Shoulders Display',sans-serif;letter-spacing:.05em;text-transform:uppercase;text-decoration:none;background:#f0c97c;color:#131215;padding:10px 16px;border-radius:3px;white-space:nowrap}
@media(max-width:760px){.av-ban-in{grid-template-columns:96px 1fr}.av-ban-po{width:96px;min-height:0}.av-ban-cd{grid-column:1/-1;flex-direction:row;justify-content:space-between;min-width:0;padding:14px 18px}.av-ban-cd b{font-size:44px}.av-ban-cd small{margin:0}.av-ban-tx{padding:16px 18px}}
@media(max-width:420px){.av-ban-r{display:none}}
</style>`;
