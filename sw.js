// Chronologeek Service Worker — zéro maintenance
// Stratégie : réseau d'abord pour tout le code (toujours frais en ligne),
// cache = filet de sécurité hors-ligne. Polices : la copie d'abord. Images : la copie si elle est
// encore la bonne, d'après `images-versions.json` (écrit par publier.mjs). Rien à bumper.
const CACHE = 'cg-app';
const IMG_CACHE = 'cg-img';
// `addAll` est tout ou rien : un seul 404 fait echouer l'installation entiere
// et le hors-ligne disparait sans rien dire. Cette liste ne doit donc contenir
// que des fichiers qui existent — la refonte a supprime les anciens composants
// partages, ne pas les remettre ici.
const PRECACHE = [
  '/', '/index.html', '/starwars.html', '/marvel.html', '/dc.html', '/avatar.html',
  '/startrek.html', '/walkingdead.html', '/dragonage.html', '/assassinscreed.html',
  '/dcanimation.html', '/jurassicworld.html', '/witcher.html', '/residentevil.html',
  '/bladerunner.html', '/monsterverse.html', '/borderlands.html', '/zelda.html', '/godofwar.html', '/alienpredator.html', '/pokemon.html',
  '/whats-new.html', '/upcoming.html',
  '/fr/', '/fr/starwars.html', '/fr/marvel.html', '/fr/dc.html', '/fr/avatar.html',
  '/fr/startrek.html', '/fr/walkingdead.html', '/fr/dragonage.html', '/fr/assassinscreed.html',
  '/fr/dcanimation.html', '/fr/jurassicworld.html', '/fr/witcher.html', '/fr/residentevil.html',
  '/fr/bladerunner.html', '/fr/monsterverse.html', '/fr/borderlands.html', '/fr/zelda.html', '/fr/godofwar.html', '/fr/alienpredator.html', '/fr/pokemon.html',
  '/fr/nouveautes.html', '/fr/a-venir.html',
  '/deep-dives/', '/deep-dives/star-wars.html',
  '/fr/dossiers/', '/fr/dossiers/star-wars.html',
  '/pwa.js', '/manifest.json',
  // les polices, servies par le site depuis le 17 aout 2026 : sans elles au
  // cache, chaque navigation repassait par la police de secours le temps que
  // Google reponde, et le hors-ligne n'avait pas de typographie du tout.
  '/fonts/bigshoulders-latin.woff2', '/fonts/bigshoulders-latin-ext.woff2',
  '/fonts/chivo-latin.woff2', '/fonts/chivo-latin-ext.woff2',
  '/fonts/chivo-italic-latin.woff2', '/fonts/chivo-italic-latin-ext.woff2',
  // le moteur de la refonte, bilingue, et les donnees de chaque page
  '/app.js',
  // le dessin du site, une feuille et un script pour toutes les pages (_proto/cinema.mjs)
  '/cinema.css', '/cinema.js',
  // les entrees que le visiteur ajoute lui-meme : charge par les huit pages
  // d'univers entre leurs donnees et leur script. Absent du cache, la page
  // hors ligne se chargerait sans les ajouts, et sans un mot pour le dire.
  '/perso.js',
  '/data/starwars-en.js', '/data/marvel-en.js', '/data/dc-en.js', '/data/avatar-en.js',
  '/data/startrek-en.js', '/data/walkingdead-en.js', '/data/dragonage-en.js',
  '/data/assassinscreed-en.js', '/data/dcanimation-en.js', '/data/jurassicworld-en.js', '/data/witcher-en.js',
  '/data/residentevil-en.js', '/data/bladerunner-en.js', '/data/monsterverse-en.js', '/data/borderlands-en.js', '/data/zelda-en.js', '/data/godofwar-en.js', '/data/alienpredator-en.js', '/data/pokemon-en.js',
  '/data/news-en.js',
  '/data/starwars-fr.js', '/data/marvel-fr.js', '/data/dc-fr.js', '/data/avatar-fr.js',
  '/data/startrek-fr.js', '/data/walkingdead-fr.js', '/data/dragonage-fr.js',
  '/data/assassinscreed-fr.js', '/data/dcanimation-fr.js', '/data/jurassicworld-fr.js', '/data/witcher-fr.js',
  '/data/residentevil-fr.js', '/data/bladerunner-fr.js', '/data/monsterverse-fr.js', '/data/borderlands-fr.js', '/data/zelda-fr.js', '/data/godofwar-fr.js', '/data/alienpredator-fr.js', '/data/pokemon-fr.js',
  '/data/news-fr.js',
  '/data/dossier-star-wars-en.js', '/data/dossier-star-wars-fr.js',
  // l'espagnol, page par page depuis le 14 novembre 2026 : n'ajouter ici
  // qu'une page espagnole vraiment publiee (addAll est tout ou rien)
  '/es/', '/es/starwars.html', '/app-es.js', '/data/starwars-es.js',
  '/es/marvel.html', '/es/dc.html', '/es/avatar.html', '/es/startrek.html', '/es/walkingdead.html',
  '/es/dragonage.html', '/es/assassinscreed.html', '/es/dcanimation.html', '/es/jurassicworld.html',
  '/es/witcher.html', '/es/residentevil.html', '/es/bladerunner.html', '/es/monsterverse.html', '/es/borderlands.html', '/es/zelda.html', '/es/godofwar.html', '/es/alienpredator.html', '/es/pokemon.html',
  '/es/novedades.html', '/es/proximamente.html', '/es/expedientes/', '/es/expedientes/star-wars.html',
  '/data/marvel-es.js', '/data/dc-es.js', '/data/avatar-es.js', '/data/startrek-es.js',
  '/data/walkingdead-es.js', '/data/dragonage-es.js', '/data/assassinscreed-es.js',
  '/data/dcanimation-es.js', '/data/jurassicworld-es.js', '/data/witcher-es.js',
  '/data/residentevil-es.js', '/data/bladerunner-es.js', '/data/monsterverse-es.js', '/data/borderlands-es.js', '/data/zelda-es.js', '/data/godofwar-es.js', '/data/alienpredator-es.js', '/data/pokemon-es.js',
  '/data/news-es.js', '/data/dossier-star-wars-es.js',
  // le portugais, depuis le 15 novembre 2026
  '/pt/', '/pt/starwars.html', '/app-pt.js', '/data/starwars-pt.js',
  '/pt/marvel.html', '/pt/dc.html', '/pt/avatar.html', '/pt/startrek.html', '/pt/walkingdead.html',
  '/pt/dragonage.html', '/pt/assassinscreed.html', '/pt/dcanimation.html', '/pt/jurassicworld.html',
  '/pt/witcher.html', '/pt/residentevil.html', '/pt/bladerunner.html', '/pt/monsterverse.html', '/pt/borderlands.html', '/pt/zelda.html', '/pt/godofwar.html', '/pt/alienpredator.html', '/pt/pokemon.html',
  '/pt/novidades.html', '/pt/em-breve.html', '/pt/dossies/', '/pt/dossies/star-wars.html',
  '/data/marvel-pt.js', '/data/dc-pt.js', '/data/avatar-pt.js', '/data/startrek-pt.js',
  '/data/walkingdead-pt.js', '/data/dragonage-pt.js', '/data/assassinscreed-pt.js',
  '/data/dcanimation-pt.js', '/data/jurassicworld-pt.js', '/data/witcher-pt.js',
  '/data/residentevil-pt.js', '/data/bladerunner-pt.js', '/data/monsterverse-pt.js', '/data/borderlands-pt.js', '/data/zelda-pt.js', '/data/godofwar-pt.js', '/data/alienpredator-pt.js', '/data/pokemon-pt.js',
  '/data/news-pt.js', '/data/dossier-star-wars-pt.js'
];

// Le contenu de chaque image, en empreinte : une image remplacée sous le même nom se voit tout de
// suite. Relu à chaque page ouverte ; sans réseau, ou s'il traîne, la dernière liste connue.
const LISTE = '/images-versions.json';
let versions = null;
function lireVersions(neuf) {
  if (versions && !neuf) return versions;
  const connue = () => caches.open(CACHE).then(c => c.match(LISTE)).then(r => r ? r.json() : {});
  const net = fetch(LISTE, { cache: 'no-cache' }).then(r => {
    if (!r.ok) throw new Error(r.status);
    const copie = r.clone();
    return r.json().then(t => caches.open(CACHE).then(c => c.put(LISTE, copie)).then(() => t));
  });
  const tard = new Promise((_, non) => setTimeout(non, 3000));
  return versions = Promise.race([net, tard]).catch(connue).catch(() => ({}));
}

async function image(e, url, v) {
  const c = await caches.open(CACHE), cle = url.pathname + '?v=' + v;
  const r = await c.match(cle);
  if (r) return r;
  try {
    const fr = await fetch(e.request, { cache: 'no-cache' });
    if (fr.ok) {
      const copie = fr.clone();
      e.waitUntil(c.delete(url.pathname, { ignoreSearch: true }).then(() => c.put(cle, copie)).catch(() => {}));
    }
    return fr;
  } catch (err) {
    const vieille = await c.match(url.pathname, { ignoreSearch: true });
    if (vieille) return vieille;
    throw err;
  }
}

// GitHub Pages laisse le navigateur garder un fichier dix minutes : juste après une publication,
// l'appli montrait l'ancienne feuille de style. On redemande donc toujours (un 304 le plus souvent),
// et l'en-tête rendu empêche la mémoire de la page de resservir sa copie sans passer par ici.
const frais = req => fetch(req, { cache: 'no-cache' }).then(r => {
  if (!r.ok || r.redirected || req.mode === 'navigate') return r;
  const h = new Headers(r.headers);
  h.set('Cache-Control', 'no-cache');
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
});

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE && k !== IMG_CACHE).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') e.waitUntil(lireVersions(true));

  // Code & pages (HTML, JS, JSON même origine) : RÉSEAU D'ABORD → jamais périmé en ligne
  const isCode = url.origin === location.origin &&
    (e.request.mode === 'navigate' || /\.(html|js|json)$/.test(url.pathname) || url.pathname === '/');
  if (isCode) {
    e.respondWith(
      frais(e.request).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return r;
      }).catch(() => caches.match(e.request).then(r => r || caches.match('/index.html')))
    );
    return;
  }

  // Affiches TMDB + covers Open Library : cache-first (elles ne changent pas, économie de data)
  if (url.hostname === 'image.tmdb.org' || url.hostname === 'covers.openlibrary.org') {
    e.respondWith(
      caches.open(IMG_CACHE).then(c => c.match(e.request).then(r => r || fetch(e.request).then(fr => {
        if (fr.ok) c.put(e.request, fr.clone());
        return fr;
      })))
    );
    return;
  }

  // APIs de données : réseau pur, on ne touche pas
  if (url.hostname.includes('themoviedb.org') || url.hostname.includes('openlibrary.org')) return;

  // Images et polices du site : la copie tout de suite. Ce que la liste ne connaît pas (polices,
  // affiches du radar) se rafraîchit derrière, passé un jour.
  if (url.origin === location.origin && /\.(webp|avif|png|jpe?g|gif|svg|woff2)$/.test(url.pathname)) {
    e.respondWith(
      lireVersions().then(t => t[url.pathname] ? image(e, url, t[url.pathname]) : caches.open(CACHE).then(c => c.match(e.request).then(r => {
        if (r && Date.now() - new Date(r.headers.get('date') || 0) < 864e5) return r;
        const net = fetch(e.request).then(fr => { if (fr.ok) c.put(e.request, fr.clone()); return fr; });
        if (!r) return net;
        e.waitUntil(net.catch(() => {}));
        return r;
      })))
    );
    return;
  }

  // Le reste du site (feuilles de style, flux) : réseau d'abord
  if (url.origin === location.origin) {
    e.respondWith(
      frais(e.request).then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return r;
      }).catch(() => caches.match(e.request))
    );
  }
});
