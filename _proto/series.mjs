// series.mjs — l'index des séries pour l'import Trakt, `/series.json`.
//
// Posé le 28 novembre 2026, demandé par Niko. Letterboxd ne connaît que les
// films, et le gros du site est fait de séries : Trakt exporte, lui, chaque
// épisode vu, avec l'identifiant TMDB de la série. Ce fichier dit, pour chaque
// bloc de découverte d'une série (`media:"tv"`), quels épisodes TMDB il tient :
// le navigateur coche un bloc quand tous ses épisodes sont vus.
//
// - **Les plages sont celles de `detailler-sortie.mjs`** : « Season 2 Episodes
//   1-4 », `season`, `plages` et `saisons` d'`UNIVERS` (Korra, Flight 462), et
//   le numéro du guide qui compte deux fois les épisodes doubles (`doubles`).
//   Elles sont écrites ici en numéros TMDB, ceux de Trakt.
// - **Un bloc qui ne nomme rien tient toute la série**, ou, quand ses voisins
//   de la même série nomment leurs saisons, le dernier épisode de la carte —
//   l'épilogue de Rebels, comme dans l'ordre de sortie.
// - **Seuls les épisodes sortis comptent**, au jour de la publication : une
//   saison en diffusion se coche quand on a vu tout ce qui est sorti.
// - **Le cache (`_proto/series-cache.json`, versionné)** garde chaque saison.
//   Une saison est redemandée tant qu'elle a un épisode sans date ou sorti il
//   y a moins de soixante jours ; les autres ne coûtent plus rien.
//
// Une ligne de `/series.json` : [tmdb, titre français, titre anglais,
// [[univers, id, [[saison, de, à], …], libellé français, libellé anglais], …]].

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { charge, SOURCES, decode } from './jsonld.mjs';
import { ENCRES } from './recherche.mjs';
import { UNIVERS, doubles, numGuide } from './ordre-sortie.mjs';

const ECRIT = new Set(['comic', 'manga', 'roman', 'livre', 'jeu', 'dlc', 'audio', 'separator', 'note']);
const ALIAS = { residentevil: 're' };
const RE_SOUS = /^\s*(?:Saison|Season)\s+(\d+)(?:\s+(?:Épisodes?|Episodes?)\s*(\d+(?:\s*[-–]\s*\d+)*))?\s*(?:\(.*\))?\s*$/i;
// « Épisode 2 » sans saison : une série qui n'en a qu'une (Tales of the Jedi)
const RE_SEUL = /^\s*(?:Épisodes?|Episodes?)\s+(\d+(?:\s*[-–]\s*\d+)?)\s*(?:\(.*\))?\s*$/i;

function lire(t) {
  const m = RE_SOUS.exec(t) || (RE_SEUL.test(t) ? [t, 1, RE_SEUL.exec(t)[1]] : null);
  if (!m) return null;
  if (!m[2]) return { s: +m[1], a: null, b: null };
  const ns = m[2].split(/[-–]/).map(Number);
  return { s: +m[1], a: Math.min(...ns), b: Math.max(...ns) };
}
function plagesDe(e, U) {
  const p = (U.plages || {})[e.id];
  if (p) return p;
  const out = (e.subitems || []).map(lire).filter(Boolean);
  if (!out.length && e.season) out.push({ s: e.season, a: null, b: null });
  return out;
}

// le libellé d'un bloc : ses deux premières lignes de saison
const sous = e => (e.subitems || []).filter(t => RE_SOUS.test(t) || RE_SEUL.test(t)).slice(0, 2).map(decode).join(' · ');

const aujourdhui = () => new Date().toISOString().slice(0, 10);
function ouverte(eps, auj) {
  const lim = new Date(Date.parse(auj) - 60 * 864e5).toISOString().slice(0, 10);
  return !eps.length || eps.some(x => !x[1] || x[1] >= lim);
}

async function get(chemin, cle) {
  const r = await fetch('https://api.themoviedb.org/3' + chemin + '?api_key=' + cle);
  if (!r.ok) throw new Error('TMDB ' + r.status);
  return r.json();
}

// regroupe des numéros en plages [s, de, à]
function plages(s, ns) {
  const out = [];
  [...new Set(ns)].sort((a, b) => a - b).forEach(n => {
    const d = out[out.length - 1];
    if (d && d[2] === n - 1) d[2] = n; else out.push([s, n, n]);
  });
  return out;
}

export async function series({ racine }) {
  const fichierCache = join(racine, '_proto', 'series-cache.json');
  const cache = existsSync(fichierCache) ? JSON.parse(readFileSync(fichierCache, 'utf8')) : {};
  const cle = charge(racine, 'data-en.js').CG.tmdbKey;
  const auj = aujourdhui();
  let nouveaux = 0, echecs = 0;

  async function saison(t, s) {
    const k = t + '|' + s;
    if (!cache[k] || ouverte(cache[k], auj)) {
      try {
        const d = await get(`/tv/${t}/season/${s}`, cle);
        cache[k] = (d.episodes || []).map(x => [x.episode_number, x.air_date || '']);
        nouveaux++;
      } catch (_) { echecs++; if (process.env.DBG) console.log('échec', k); if (!cache[k]) return null; }
    }
    return cache[k];
  }
  async function saisonsDe(t) {
    const k = String(t);
    if (!cache[k]) {
      try {
        const d = await get(`/tv/${t}`, cle);
        cache[k] = (d.seasons || []).map(x => x.season_number).filter(n => n > 0);
        nouveaux++;
      } catch (_) { echecs++; if (process.env.DBG) console.log('échec', k); if (!cache[k]) return null; }
    }
    return cache[k];
  }
  const sortis = eps => eps.filter(x => x[1] && x[1] <= auj);

  const noms = {}, parTmdb = new Map(), eps = {};
  let blocs = 0, vides = 0;
  for (const u of Object.keys(SOURCES)) {
    const U = UNIVERS[ALIAS[u] || u] || {};
    const [ff, gf] = SOURCES[u].fr, [fe, ge] = SOURCES[u].en;
    const fr = charge(racine, ff, gf)[gf], en = charge(racine, fe, ge)[ge];
    noms[u] = { fr: decode(fr.title).split(' — ')[0], en: decode(en.title).split(' — ')[0], c: ENCRES[u] || '' };
    const titresFr = {}, sousFr = {};
    fr.eras.forEach(era => (era.entries || []).forEach(e => {
      if (e && e.id) { titresFr[e.id] = decode(e.title); sousFr[e.id] = sous(e); }
    }));
    const tv = [];
    en.eras.forEach(era => (era.entries || []).forEach(e => {
      if (e && e.media === 'tv' && +e.tmdb && !ECRIT.has(e.type)) tv.push(e);
    }));
    // les blocs d'une même série, pour reconnaître l'orphelin
    const freres = {};
    tv.forEach(e => (freres[e.tmdb] = freres[e.tmdb] || []).push(e));

    for (const e of tv) {
      const t = String(+e.tmdb);
      let pl = plagesDe(e, U);
      const out = [], guide = {};
      if (!pl.length && freres[e.tmdb].some(f => plagesDe(f, U).length)) {
        // l'orphelin : le dernier épisode sorti de la dernière saison nommée
        const s = Math.max(...freres[e.tmdb].flatMap(f => plagesDe(f, U).map(p => p.s)));
        const eps = sortis(await saison(t, (U.saisons || {})[e.id] ?? s) || []);
        if (eps.length) out.push([s, eps[eps.length - 1][0], eps[eps.length - 1][0]]);
      } else {
        if (!pl.length) pl = ((await saisonsDe(t)) || []).map(s => ({ s, a: null, b: null }));
        const parS = new Map();
        pl.forEach(p => (parS.has(p.s) ? parS.get(p.s) : parS.set(p.s, []).get(p.s)).push(p));
        for (const [s, ps] of parS) {
          const num = (U.saisons || {})[e.id] ?? s;
          const eps = await saison(t, num);
          if (!eps) continue;
          const dbl = doubles(U, t, s), ns = [];
          guide[num] = [s, dbl];
          for (const [n0] of sortis(eps)) {
            const n = numGuide(n0, dbl), z = n + (dbl.includes(n0) ? 1 : 0);
            if (ps.some(p => p.a == null || (z >= p.a && n <= p.b))) ns.push(n0);
          }
          out.push(...plages(num, ns));
        }
      }
      if (!out.length) { vides++; if (process.env.DBG) console.log('vide', u, e.id, t, JSON.stringify(pl)); continue; }
      // pour les fiches d'œuvres : [saison TMDB, de, à, saison du guide, épisodes doubles]
      eps[e.id] = out.map(([n, a, b]) => {
        const [s, dbl] = guide[n] || [n, []];
        return dbl.length ? [n, a, b, s, dbl] : s !== n ? [n, a, b, s] : [n, a, b];
      });
      if (!parTmdb.has(t)) parTmdb.set(t, { fr: titresFr[e.id] || decode(e.title), en: decode(e.title), b: [] });
      parTmdb.get(t).b.push([u, e.id, out, sousFr[e.id] || '', sous(e)]);
      blocs++;
    }
  }
  if (nouveaux) writeFileSync(fichierCache, JSON.stringify(cache, null, 1) + '\n');

  const lignes = [...parTmdb].map(([t, x]) => [+t, x.fr, x.en, x.b]).sort((a, b) => a[0] - b[0]);
  return { json: JSON.stringify({ v: 1, u: noms, s: lignes }), n: lignes.length, eps, blocs, vides, nouveaux, echecs };
}

// node _proto/series.mjs — remplit le cache et dit ce qui manque, sans rien publier
if (process.argv[1] && process.argv[1].endsWith('series.mjs')) {
  const r = await series({ racine: join(import.meta.dirname, '..') });
  console.log(`${r.n} séries · ${r.blocs} blocs · ${r.vides} sans épisode sorti · ` +
    `${r.nouveaux} demandés à TMDB · ${r.echecs} échecs · ${r.json.length} octets`);
}
