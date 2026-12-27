// oeuvres.mjs — une page par œuvre : « Où placer Andor ? »
//
// Posé le 5 novembre 2026. **Une ancre `/starwars#sw-andor` n'est pas une page**
// : Google ne la classe pas à part, et un lien partagé montre l'image de
// l'univers. Or la question à laquelle ce site répond vise une œuvre. Ces pages
// sont produites à la publication depuis les mêmes `data*.js` que le reste :
// une œuvre ajoutée a la sienne sans qu'on y touche.
//
// Sept choses à savoir :
//
//   · **Une page par œuvre, pas par entrée.** « Les Agents du S.H.I.E.L.D. »
//     tient treize entrées et une seule page, qui liste ses places. Une œuvre se
//     reconnaît au titre anglais et à sa fiche TMDB : deux « Superman » de fiches
//     différentes sont deux œuvres, et le second prend `-2`.
//   · **Le chemin est celui de l'anglais dans les deux langues** — `/works/
//     starwars/andor`, `/fr/oeuvres/starwars/andor` —, ce qui apparie les deux
//     versions et survit à un titre français corrigé.
//   · **L'habillage est celui du site, relu dans la page Star Wars publiée** :
//     menu, tiroir, pied de page et CSS. `rendre()` reçoit donc ces morceaux
//     après la publication des pages, et `/works/fiche.css` porte le CSS de la
//     page Star Wars, plus les règles `.f-*` d'ici. Une retouche du menu suit
//     toute seule ; deux copies auraient divergé.
//   · **Le Dossier n'en a pas** : ses lignes n'ont qu'un titre et une date, et
//     550 pages presque vides nuiraient au reste.
//   · **Une ligne, c'est sa branche.** Chez DC, DC Animation et The Witcher,
//     l'arrêt d'avant est celui de la même branche, et les essentiels aussi : le
//     DCU ne demande pas l'Arrowverse.
//   · **Rien n'est écrit ici que des intitulés.** Les textes sont ceux des
//     données, à l'identique. « Les essentiels du guide » dit ce que le guide
//     classe `must` avant cet arrêt : un fait, pas une dépendance d'intrigue.
//   · **`/works/<route>.json` donne `{id: chemin}`** : `e-app.js` s'en sert pour
//     poser le bouton « Fiche complète » à l'ouverture d'une carte.

import { attributs, LIEN, FIN } from './cinema.mjs';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { charge, SOURCES, decode, typeSchema } from './jsonld.mjs';
import { srcset, version } from './images-legeres.mjs';
import { TETE_REGLAGES } from './reglages.mjs';
import { ENCRES } from './recherche.mjs';
import { NUMEROS } from './sorties/numeros.mjs';

// Le décor d'ère de chaque arrêt, relevé dans les timelines (`decors-eres.mjs`).
const DECORS = JSON.parse(readFileSync(new URL('./decors-eres.json', import.meta.url), 'utf8'));
function decor(route, l, m) {
  const t = DECORS[route];
  if (!t) return l.e.img || '';
  const n = [l.e.id, ...(l.era.entries || []).map(e => e.id), ...m.lignes.map(x => x.e.id)].find(i => t.e[i] !== undefined);
  return n === undefined ? l.e.img || '' : t.d[t.e[n]];
}

const CODES = { sw:'SW', mcu:'MCU', dc:'DC', avatar:'AV', startrek:'ST', twd:'TWD', dragonage:'DA',
  assassinscreed:'AC', dcanimation:'DCA', jurassic:'JW', witcher:'TW', residentevil:'RE', bladerunner:'BR', monsterverse:'MV', borderlands:'BL', zelda:'ZL', godofwar:'GOW', avp:'AVP', pokemon:'PKM' };

const T = {
  fr: { base:'/fr/oeuvres', accueil:'Accueil', sur:'Sur la ligne', premier:'Départ de la ligne', dernier:'Terminus de la ligne',
    ici:'Vous êtes ici', voir:'Voir sur la ligne', billet:'Votre arrêt', calcul:'Calculer mon itinéraire',
    essentiels:'Les essentiels avant cet arrêt', aucun:'Aucun : la ligne peut commencer ici.',
    autres:n=>`Afficher les ${n} autres`, type:'Type', date:'Date', present:'Présent', niveau:'Niveau', duree:'Durée',
    arret:'Arrêt', arretDe:(n,N)=>`Arrêt ${n} sur ${N}`, places:'Places', lignes:'Ligne', station:'Station', saut:n=>`${n} arrêt${n>1?'s':''} plus loin`,
    notes:'À savoir', blocs:n=>`Cette œuvre revient ${n} fois sur la ligne.`, depart:'Départ', terminus:'Terminus',
    niveaux:{must:'Essentiel',important:'Important',imp:'Important',bonus:'Optionnel'},
    mem:'Souvenirs', compte:n=>`${n} œuvre${n>1?'s':''}`, heures:h=>`environ ${h} h`, fil:'Fil d’Ariane',
    guide:'Selon les niveaux du guide.',
    tag:'Où placer', fin:(u,c)=>c?`dans ${u} ?`:'?',
    q:(t,u,c)=>c?`Où placer ${t} dans ${u} ?`:`Où placer ${t} ?`,
    d:(t,u,pos,av,ap,date)=>`${t} sur la ligne ${u} : ${pos}${av?`, après ${av}`:''}${ap?`, avant ${ap}`:''}.${date?` Date : ${date}.`:''} Ordre chronologique.`,
    pos1:'premier arrêt', posN:'terminus', posK:(n,N)=>`arrêt ${n} sur ${N}`, posB:n=>`${n} places`, menu:['Ouvrir le menu','Fermer le menu'], bref:'En bref', eps:'Résumé des épisodes', vols:'Les volumes', vol1:'Le volume', vol:'Volume', paru:'Paru dans', orig:['Couverture de l’édition originale','Couvertures de l’édition originale'], nums:'Les numéros', filtrer:'Filtrer la ligne', infos:'Plus d’infos' },
  en: { base:'/works', accueil:'Home', sur:'On the line', premier:'Start of the line', dernier:'End of the line',
    ici:'You are here', voir:'See it on the line', billet:'Your stop', calcul:'Plan my route',
    essentiels:'The essentials before this stop', aucun:'None: the line can start here.',
    autres:n=>`Show the other ${n}`, type:'Type', date:'Date', present:'Present', niveau:'Level', duree:'Runtime',
    arret:'Stop', arretDe:(n,N)=>`Stop ${n} of ${N}`, places:'Places', lignes:'Line', station:'Station', saut:n=>`${n} stop${n>1?'s':''} further`,
    notes:'Good to know', blocs:n=>`This work comes back ${n} times on the line.`, depart:'Departure', terminus:'Terminus',
    niveaux:{must:'Essential',important:'Important',imp:'Important',bonus:'Optional'},
    mem:'Memories', compte:n=>`${n} work${n>1?'s':''}`, heures:h=>`about ${h} h`, fil:'Breadcrumb',
    guide:'Based on the guide’s levels.',
    tag:'When does', fin:(u,c)=>c?`take place in ${u}?`:'take place?',
    // « when does X take place » est la requête que la Search Console relève
    // (7 966 impressions sur trois mois, 28 novembre 2026) : le titre la reprend
    // et la description y répond d'entrée.
    q:(t,u,c)=>c?`When does ${t} take place in ${u}?`:`When does ${t} take place?`,
    d:(t,u,pos,av,ap,date)=>{
      const ou=[date&&/\d/.test(date)&&!/^[+-]|^during/i.test(date)?`in ${date}`:'',av?`after ${av}`:'',ap?`before ${ap}`:''].filter(Boolean).join(', ');
      return `${ou?`${t} takes place ${ou}.`:`${t}.`} ${u} timeline: ${pos}.`.replace(/([?!.…])\.(?= |$)/g, '$1'); },
    pos1:'first stop', posN:'last stop', posK:(n,N)=>`stop ${n} of ${N}`, posB:n=>`${n} places`, menu:['Open menu','Close menu'], bref:'At a glance', eps:'Episode summaries', vols:'The volumes', vol1:'The volume', vol:'Volume', paru:'Published in', orig:'', nums:'The issues', filtrer:'Filter the line', infos:'More info' },
  // Espagnol neutre, tutoiement ; posé le 14 novembre 2026.
  es: { base:'/es/obras', accueil:'Inicio', sur:'En la línea', premier:'Salida de la línea', dernier:'Terminal de la línea',
    ici:'Estás aquí', voir:'Ver en la línea', billet:'Tu parada', calcul:'Calcular mi itinerario',
    essentiels:'Lo esencial antes de esta parada', aucun:'Nada: la línea puede empezar aquí.',
    autres:n=>`Mostrar las otras ${n}`, type:'Tipo', date:'Fecha', present:'Presente', niveau:'Nivel', duree:'Duración',
    arret:'Parada', arretDe:(n,N)=>`Parada ${n} de ${N}`, places:'Lugares', lignes:'Línea', station:'Estación', saut:n=>`${n} parada${n>1?'s':''} más adelante`,
    notes:'Para saber', blocs:n=>`Esta obra aparece ${n} veces en la línea.`, depart:'Salida', terminus:'Terminal',
    niveaux:{must:'Esencial',important:'Importante',imp:'Importante',bonus:'Opcional'},
    mem:'Recuerdos', compte:n=>`${n} obra${n>1?'s':''}`, heures:h=>`unas ${h} h`, fil:'Ruta de navegación',
    guide:'Según los niveles de la guía.',
    tag:'Dónde va', fin:(u,c)=>c?`en ${u}?`:'?',
    q:(t,u,c)=>c?`¿Dónde va ${t} en ${u}?`:`¿Dónde va ${t}?`,
    d:(t,u,pos,av,ap,date)=>`${t} en la línea ${u}: ${pos}${av?`, después de ${av}`:''}${ap?`, antes de ${ap}`:''}.${date?` Fecha: ${date}.`:''} Orden cronológico.`,
    pos1:'primera parada', posN:'última parada', posK:(n,N)=>`parada ${n} de ${N}`, posB:n=>`${n} lugares`, menu:['Abrir el menú','Cerrar el menú'], bref:'De un vistazo', eps:'Resumen de los episodios', vols:'Los volúmenes', vol1:'El volumen', vol:'Volumen', paru:'Publicado en', orig:['Portada de la edición original','Portadas de la edición original'], nums:'Los números', filtrer:'Filtrar la línea', infos:'Más información' },
  // Portugais du Brésil, « você » ; posé le 15 novembre 2026.
  pt: { base:'/pt/obras', accueil:'Início', sur:'Na linha', premier:'Partida da linha', dernier:'Terminal da linha',
    ici:'Você está aqui', voir:'Ver na linha', billet:'Sua parada', calcul:'Calcular meu itinerário',
    essentiels:'O essencial antes desta parada', aucun:'Nada: a linha pode começar aqui.',
    autres:n=>`Mostrar as outras ${n}`, type:'Tipo', date:'Data', present:'Presente', niveau:'Nível', duree:'Duração',
    arret:'Parada', arretDe:(n,N)=>`Parada ${n} de ${N}`, places:'Lugares', lignes:'Linha', station:'Estação', saut:n=>`${n} parada${n>1?'s':''} mais adiante`,
    notes:'Bom saber', blocs:n=>`Esta obra aparece ${n} vezes na linha.`, depart:'Partida', terminus:'Terminal',
    niveaux:{must:'Essencial',important:'Importante',imp:'Importante',bonus:'Opcional'},
    mem:'Memórias', compte:n=>`${n} obra${n>1?'s':''}`, heures:h=>`cerca de ${h} h`, fil:'Trilha de navegação',
    guide:'Segundo os níveis do guia.',
    tag:'Onde fica', fin:(u,c)=>c?`em ${u}?`:'?',
    q:(t,u,c)=>c?`Onde fica ${t} em ${u}?`:`Onde fica ${t}?`,
    d:(t,u,pos,av,ap,date)=>`${t} na linha ${u}: ${pos}${av?`, depois de ${av}`:''}${ap?`, antes de ${ap}`:''}.${date?` Data: ${date}.`:''} Ordem cronológica.`,
    pos1:'primeira parada', posN:'última parada', posK:(n,N)=>`parada ${n} de ${N}`, posB:n=>`${n} lugares`, menu:['Abrir o menu','Fechar o menu'], bref:'Em resumo', eps:'Resumo dos episódios', vols:'Os volumes', vol1:'O volume', vol:'Volume', paru:'Publicado em', orig:['Capa da edição original','Capas da edição original'], nums:'As edições', filtrer:'Filtrar a linha', infos:'Mais informações' },
};
const LOC = { fr: 'fr_FR', en: 'en_US', es: 'es_ES', pt: 'pt_BR' };

const nb = s => s.replace(/ ([?:!])/g, '\u00a0$1');
const esc = s => String(s).replace(/<[^>]+>/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const txt = s => esc(decode(s));
const compact = s => decode(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const slug = s => decode(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/&/g, ' and ').replace(/['’*.]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'oeuvre';
const rendable = it => it && it.type !== 'separator' && it.type !== 'note' && it.id && it.title;
const abs = (site, u) => !u ? '' : /^https?:/.test(u) ? u : site + u;
const hm = m => { const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h${r ? ' ' + String(r).padStart(2, '0') : ''}` : `${r} min`; };

/* Les règles propres aux fiches, posées après le CSS de la page Star Wars. */
const CSS_FICHE = `
.f-fil{font-size:12.5px;color:rgba(255,253,247,.72);margin-bottom:22px}
.f-fil a{color:inherit;text-decoration:none;display:inline-block;padding:3px 0}.f-fil a:hover{color:var(--paper);text-decoration:underline}
.f-hero .ln-head h1 .nm{overflow-wrap:anywhere;text-wrap:balance}
.f-hero .ln-head h1 .nm.l2{font-size:.72em;line-height:.9}
.f-hero .ln-head h1 .nm.l3{font-size:.5em;line-height:.95}
.f-hero .ln-head h1 .nm.l4{font-size:.36em;line-height:1}
.f-fin{display:block;font-size:clamp(20px,3vw,32px);line-height:1.1;letter-spacing:.02em;color:var(--uni);margin-top:12px;text-shadow:none}
.ln-board.f-board{display:flex;flex-wrap:wrap;justify-content:center;width:fit-content;max-width:100%;margin-top:24px}
.f-board b{font-size:clamp(21px,2.6vw,30px);white-space:nowrap}
.f-plan{max-width:760px;margin:28px auto 0;padding:0 9px}
.f-voie{position:relative;height:8px;border-radius:9px;background:var(--rest)}
.f-fait{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:var(--uni)}
.f-st{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:var(--paper);border:3px solid var(--ink)}
.f-pt{position:absolute;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:var(--hot);border:4px solid var(--ink);box-shadow:0 0 0 3px var(--hot)}
.f-bouts{display:flex;justify-content:space-between;margin-top:12px;font-family:'Big Shoulders Display';font-weight:800;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,253,247,.72)}
.f-corps{max-width:900px;padding-top:44px;padding-bottom:60px}
.f-sec{margin-top:48px}.f-sec:first-child{margin-top:0}
.f-h2{font-family:'Big Shoulders Display';font-weight:900;font-size:clamp(30px,4.4vw,42px);line-height:1;text-transform:uppercase;letter-spacing:.01em}
.f-dek{margin-top:7px;color:rgba(255,253,247,.72);font-size:14.5px}
.f-rail{list-style:none;position:relative;margin-top:22px;padding-left:38px}
.f-rail::before{content:'';position:absolute;left:12px;top:14px;bottom:14px;width:6px;border-radius:6px;background:var(--uni)}
.f-rail>li{position:relative;margin-top:12px}.f-rail>li:first-child{margin-top:0}
.f-rail>li.f-a::before{content:'';position:absolute;left:-35px;top:50%;width:24px;height:24px;margin-top:-12px;border-radius:50%;background:var(--ink);border:6px solid var(--uni)}
.f-rail>li.f-ici::before{left:-40px;width:34px;height:34px;margin-top:-17px;background:var(--hot);border:7px solid var(--ink);box-shadow:0 0 0 4px var(--hot)}
.f-card{display:grid;grid-template-columns:96px 112px minmax(0,1fr);align-items:stretch;border:2px solid var(--line);border-radius:3px;overflow:hidden;background:rgba(255,253,247,.035);color:inherit;text-decoration:none;transition:transform .12s,border-color .12s}
a.f-card:hover{border-color:var(--hot);transform:translate(-3px,-3px)}
.f-hor{display:flex;align-items:center;justify-content:center;text-align:center;padding:8px;border-right:2px dashed var(--line);font-family:'Big Shoulders Display';font-weight:800;font-size:16px;line-height:1.05;color:var(--uni)}
.f-card img{display:block;width:100%;height:100%;min-height:63px;object-fit:cover;background:var(--ink)}
.f-tx{display:flex;flex-direction:column;justify-content:center;gap:2px;min-width:0;padding:9px 14px}
.f-tx b{font-family:'Big Shoulders Display';font-weight:800;font-size:21px;line-height:1.05;text-transform:uppercase;overflow-wrap:anywhere}
.f-tx small{font-size:12.5px;line-height:1.35;color:rgba(255,253,247,.72)}
.f-k{font-family:'Big Shoulders Display';font-weight:800;font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--hot)}
.f-ici .f-card{grid-template-columns:96px 190px minmax(0,1fr);border-color:var(--hot);background:color-mix(in srgb,var(--hot) 9%,var(--ink));box-shadow:6px 6px 0 color-mix(in srgb,var(--hot) 40%,transparent)}
.f-ici .f-tx{padding:13px 16px}.f-ici .f-tx b{font-size:30px}
.f-ici ul{list-style:none;margin-top:3px;font-size:13.5px;line-height:1.4;color:rgba(255,253,247,.82)}
.f-stn{font-family:'Big Shoulders Display';font-weight:800;font-size:14px;letter-spacing:.1em;text-transform:uppercase;color:var(--paper);padding:10px 0 2px}
.f-stn::before{content:'';position:absolute;left:-29px;top:14px;width:12px;height:12px;border-radius:3px;background:var(--paper);outline:3px solid var(--ink)}
.f-saut{font-size:12.5px;color:rgba(255,253,247,.66);padding:2px 0;font-style:italic}
.f-saut::before{content:'';position:absolute;left:-26px;top:0;bottom:0;width:6px;background:repeating-linear-gradient(var(--ink) 0 4px,transparent 4px 9px)}
.f-bout{font-family:'Big Shoulders Display';font-weight:800;font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,253,247,.72);padding:6px 0}
.f-bout::before{content:'';position:absolute;left:-35px;top:6px;width:24px;height:24px;border-radius:3px;background:var(--uni);border:5px solid var(--ink)}
.f-tete{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 20px}
.f-iti{display:inline-block;font-family:'Big Shoulders Display';font-weight:800;font-size:17px;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;color:var(--ink);background:var(--hot);padding:10px 18px;border-radius:3px}
.f-iti:hover{filter:brightness(1.1)}
.f-grille{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin-top:20px}
.f-grille a{display:block;height:100%;border:2px solid var(--line);border-radius:3px;overflow:hidden;color:inherit;text-decoration:none;background:rgba(255,253,247,.035);transition:transform .12s,border-color .12s}
.f-grille a:hover{border-color:var(--hot);transform:translate(-3px,-3px)}
.f-grille img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:var(--ink)}
.f-grille span{display:block;padding:7px 9px 9px;font-family:'Big Shoulders Display';font-weight:700;font-size:16px;line-height:1.08;text-transform:uppercase;overflow-wrap:anywhere}
.f-plus{margin-top:12px}.f-plus summary{cursor:pointer;font-weight:700;color:var(--hot);padding:8px 0}
.f-plus ul{list-style:none;columns:2;column-gap:26px;font-size:14px;margin-top:4px}
.f-plus li{break-inside:avoid;padding:3px 0}.f-plus a{color:inherit}
.f-qr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:20px}
.f-q{border:2px solid var(--line);border-radius:3px;padding:13px 15px;background:rgba(255,253,247,.03)}
.f-q h3{font-size:14.5px;line-height:1.3;font-weight:700;margin-bottom:5px;color:var(--paper)}
.f-q p{font-size:14.5px;line-height:1.5;color:rgba(255,253,247,.8)}
.f-q.n{grid-column:1/-1;border-color:color-mix(in srgb,var(--uni) 55%,transparent);border-left-width:6px}
@media(max-width:640px){
  .f-board b{font-size:21px}.ln-board.f-board .s{flex:1 1 30%;padding:8px 10px}
  .ticket-row .f-go-t{display:none}.ticket-row .t-nm{white-space:normal;font-size:24px}.ticket-row .t-st{font-size:12px}
  .f-rail{padding-left:32px}.f-rail::before{left:9px}
  .f-rail>li.f-a::before{left:-32px;width:22px;height:22px;margin-top:-11px;border-width:5px}
  .f-rail>li.f-ici::before{left:-35px;width:28px;height:28px;margin-top:-14px;border-width:6px}
  .f-stn::before{left:-26px}.f-saut::before{left:-23px}.f-bout::before{left:-32px;width:22px;height:22px}
  .f-card,.f-ici .f-card{grid-template-columns:82px minmax(0,1fr)}
  .f-hor{grid-column:1/-1;justify-content:flex-start;border-right:0;border-bottom:2px dashed var(--line);padding:5px 12px;font-size:15px}
  .f-tx b{font-size:19px}.f-ici .f-tx b{font-size:24px}.f-tx{padding:8px 11px}
  .f-qr{grid-template-columns:minmax(0,1fr)}.f-plus ul{columns:1}
}`;

/* « En bref » et les filtres de la ligne, posés le 24 novembre 2026. */
const CSS_FICHE2 = `
.f-bref{padding:24px 26px;border:2px solid var(--line);border-top:6px solid var(--uni);border-radius:3px;background:var(--plaque);text-align:center}
.f-syn{margin:14px auto 0;max-width:680px;font-size:16.5px;line-height:1.62;color:rgba(255,253,247,.9)}
.f-inf{margin-top:12px}
.f-inf:has(.f-me:empty){display:none}
.f-inf>summary{padding:8px 4px}
.f-inf[open]>summary{border-bottom:2px solid var(--line)}
.f-syn:empty{min-height:4.9em;background:repeating-linear-gradient(to bottom,rgba(255,253,247,.07) 0 1em,transparent 1em 1.62em)}
.f-syn .f-en{display:inline-block;margin-right:7px;padding:0 5px;border:1px solid rgba(255,253,247,.4);border-radius:3px;font-size:11px;font-weight:700;letter-spacing:.08em;vertical-align:2px;color:rgba(255,253,247,.72)}
.f-me{display:flex;flex-wrap:wrap;justify-content:center;gap:14px 30px;margin-top:14px}
.f-me div{min-width:0;max-width:240px}
.f-me dt{font-family:'Big Shoulders Display';font-weight:800;font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--hot)}
.f-me dd{margin:2px 0 0;font-size:15px;line-height:1.35;color:var(--paper);overflow-wrap:anywhere}
.f-act{display:flex;flex-direction:column;align-items:center;gap:14px;margin-top:18px}
.f-act:empty{display:none}
.f-act .wt{margin-top:0;font-size:12.5px;justify-content:center}
.f-tr{display:inline-flex;align-items:center;gap:8px;font-family:'Big Shoulders Display';font-weight:800;font-size:17px;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;color:var(--ink);background:var(--hot);padding:10px 18px;border-radius:3px}
.f-tr::before{content:'';width:0;height:0;border-style:solid;border-width:6px 0 6px 10px;border-color:transparent transparent transparent currentColor}
.f-tr:hover{filter:brightness(1.1)}
/* le bloc choisi et les résumés d'épisodes, posés le 12 décembre 2026 */
.f-bloc{display:flex;gap:8px;min-height:46px;margin-bottom:18px}
.f-bloc button,.f-bloc select{font-family:'Big Shoulders Display';font-weight:800;font-size:18px;letter-spacing:.03em;color:var(--paper);background:var(--plaque);border:2px solid var(--line);border-radius:3px;height:46px;cursor:pointer}
.f-bloc select{flex:1;min-width:0;padding:0 12px;text-overflow:ellipsis}
.f-bloc button{flex:0 0 46px;font-size:26px;line-height:1}
.f-bloc button:hover,.f-bloc select:hover{border-color:var(--hot)}
.f-bloc button:disabled{opacity:.35;cursor:default;border-color:var(--line)}
.f-bloc+.f-sec{margin-top:0}
.f-eps[hidden],.f-vols[hidden],.f-vols li[hidden]{display:none}
.f-vols ul{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:20px 16px;margin-top:18px}
.f-vols li{max-width:220px}
.f-vols a{display:block;border:2px solid var(--line);border-radius:3px;overflow:hidden;cursor:zoom-in}
.f-vols a:hover{border-color:var(--hot)}
.f-vols img{display:block;width:100%;aspect-ratio:2/3;object-fit:cover}
.f-vols p{margin-top:7px;font-size:14px;color:rgba(255,253,247,.72)}
.f-vols p b{font-family:'Big Shoulders Display';font-weight:800;font-size:18px;line-height:1.2;color:var(--paper);display:block}
.f-zoom{margin:auto;padding:0;border:2px solid var(--paper);border-radius:3px;background:var(--ink);max-width:94vw;max-height:94vh;overflow:hidden;cursor:zoom-out}
.f-zoom::backdrop{background:rgba(19,18,21,.88)}
.f-zoom img{display:block;width:auto;height:auto;max-width:min(480px,92vw);max-height:92vh}
@media(max-width:560px){.f-vols ul{grid-template-columns:repeat(2,1fr)}}
.f-epc{margin-top:18px;min-height:120px}
.f-epg{border:2px solid var(--line);border-radius:3px;background:var(--plaque);margin-top:8px}
.f-epg>summary{display:flex;align-items:baseline;justify-content:space-between;gap:14px;padding:11px 16px;cursor:pointer;list-style:none}
.f-epg>summary::-webkit-details-marker{display:none}
.f-epg>summary:hover b{color:var(--hot)}
.f-epg>summary b{font-family:'Big Shoulders Display';font-weight:800;font-size:19px;line-height:1.1;min-width:0}
.f-epg>summary small{flex:0 0 auto;font-size:12.5px;color:rgba(255,253,247,.72)}
.f-epg[open]>summary{border-bottom:2px solid var(--line)}
.f-epg .f-epz{padding:0 16px 14px}
.f-epl{list-style:none}
.f-epl li{padding:14px 0;border-bottom:1px solid var(--line)}
.f-epl li:last-child{border-bottom:0}
.f-epl h3{font-family:'Big Shoulders Display';font-weight:800;font-size:20px;line-height:1.1}
.f-epl h3 span{color:var(--hot);margin-right:10px}
.f-epl p{margin-top:5px;font-size:15px;line-height:1.55;color:rgba(255,253,247,.86)}
.f-epl p.v{font-style:italic;color:rgba(255,253,247,.6)}
.f-epl .f-en{display:inline-block;margin-right:7px;padding:0 5px;border:1px solid rgba(255,253,247,.4);border-radius:3px;font-size:11px;font-weight:700;letter-spacing:.08em;vertical-align:2px;color:rgba(255,253,247,.72)}
.f-epb{font:inherit;font-weight:700;color:var(--hot);background:none;border:0;padding:8px 0;cursor:pointer}
.f-epb:hover{text-decoration:underline}
/* les filtres : la barre repliée des timelines (.sieve, .filt), sans le collage */
.sieve.f-sieve{position:relative;top:auto;z-index:auto;margin-top:18px;padding:0 12px;
  --t-film:#64b5f6;--t-filmanim:#90caf9;--t-serie:#81c784;--t-anime:#ce93d8;--t-jeu:#ffb74d;--t-dlc:#ffcc80;
  --t-video:#f472b6;--t-special:#ffa726;--t-short:#ffa726;--t-web:#ffa726;--t-roman:#a99cf9;--t-comic:#4dd0e1;--t-manga:#f0525a;--t-audio:#80cbc4}
.f-sieve .opts .obr,.f-sieve .opts .onc{display:contents}
.f-sieve .srow{flex-direction:row;justify-content:center}
.f-vue{margin-top:14px;padding:10px 14px;border-left:6px solid var(--hot);border-radius:3px;background:var(--plaque);font-size:14px;line-height:1.45;color:rgba(255,253,247,.86)}
.f-vue[hidden]{display:none}
.f-vue b{color:var(--paper)}
.f-vue button{font:inherit;font-weight:700;color:var(--hot);background:none;border:0;padding:0;margin-left:6px;cursor:pointer;text-decoration:underline}
@media(max-width:640px){
  .f-bref{padding:16px}
  .f-syn{font-size:15.5px}
  .f-me{gap:10px 20px}
  .f-me dd{font-size:14px}
}`;

/* Une table `RT` est un `const` du fichier : hors de portée de `charge()`. */
function tableRT(racine, fichier) {
  const m = readFileSync(join(racine, '_proto', fichier), 'utf8').match(/\bRT\s*=\s*(\{[^}]*\})/);
  if (!m) return {};
  try { return new Function(`return ${m[1]}`)(); } catch (_) { return {}; }
}

// Les types qui ont une fiche TMDB à montrer dans « En bref ».
const ECRAN_F = { film:1, filmanim:1, serie:1, anime:1, short:1, special:1, web:1, video:1 };

// Le nom d'un univers dans une phrase : « Marvel Cinematic Universe » y pèse trop.
const NOMS = { mcu: 'Marvel' };

/* ── Le modèle d'un univers, dans une langue ─────────────────────────────── */
function modele(racine, cle, langue) {
  const [f, g] = SOURCES[cle][langue];
  const w = charge(racine, f, g);
  const u = w[g];
  const RT = tableRT(racine, f);
  const lignes = [];
  const parId = {};
  const aBranches = u.eras.some(e => e.branch);
  const bl = {};
  u.eras.forEach((era, r) => {
    for (const e of era.entries || []) {
      if (!rendable(e)) continue;
      const l = { e, era, r, rt: e.rt || RT[e.id] || 0 };
      lignes.push(l); parId[e.id] = l;
    }
  });
  // Une bande sans branche d'un réseau est commune : elle se lit à part.
  const seqDe = b => lignes.filter(l => !aBranches ? true : (b ? l.era.branch === b || !l.era.branch : !l.era.branch));
  const seq = b => bl[b || ''] || (bl[b || ''] = seqDe(b));
  const a = lignes.some(l => l.e.level === 'must') ? 'must' : lignes.some(l => l.e.level === 'imp') ? 'imp' : null;
  // La date de sortie d'une œuvre, lue dans `erasRelease` : une entrée qui
  // la référence (`ref`) ou la couvre (`covers`). `rel` vaut « 1977-05-25 »,
  // « 2015-10-11/2016-04-03 » ou « 1977 » ; on garde le début le plus ancien.
  const rel = {};
  for (const era of u.erasRelease || []) for (const e of era.entries || []) {
    if (!e.rel) continue;
    const d = String(e.rel).split('/')[0];
    if (!/^\d{4}(-\d{2}(-\d{2})?)?$/.test(d)) continue;
    for (const i of [e.ref, e.id, ...(e.covers || [])]) if (i && (!rel[i] || d < rel[i])) rel[i] = d;
  }
  const sortie = ids => ids.map(i => rel[i]).filter(Boolean).sort()[0] || '';
  return { u, CG: w.CG || {}, lignes, parId, seq, aBranches, a, sortie, nom: NOMS[cle] || decode(u.title).split(' — ')[0] };
}

/* ── La ligne d'un univers, pour les filtres des fiches ──────────────────────
   `/works/lignes/<route>-<langue>.json`, lu par `/works/fiche.js` : la fiche
   redessine son rail sans les arrêts qu'on a retirés. Une entrée est un
   tableau `[id, chemin, titre, sous-titres, date, image, type, niveau, ère]`,
   et `q` donne l'ordre de chaque ligne (branche) en rangs dans `e`. */
const PROG = { startrek: 'cg-proto-st', dcanimation: 'cg-proto-dcanim', residentevil: 'cg-proto-re' };
function ligneJson(m, chemin, labelsRepli, cle) {
  const labels = m.CG.badgeLabels || labelsRepli || {};
  const e = [], rang = new Map(), er = [], types = {};
  const ereRang = new Map();
  for (const l of m.lignes) {
    if (!ereRang.has(l.era)) { ereRang.set(l.era, er.length); er.push(decode(l.era.title || '')); }
    rang.set(l, e.length);
    if (l.e.type && !types[l.e.type]) types[l.e.type] = labels[l.e.type] ? decode(labels[l.e.type][1]) : l.e.type;
    e.push([l.e.id, chemin[l.e.id] || '', decode(l.e.title), (l.e.subitems || []).map(decode), l.e.date ? decode(l.e.date) : '',
      l.e.img || '', l.e.type || '', l.e.level || '', ereRang.get(l.era)]);
  }
  const cles = new Set(['']);
  if (m.aBranches) for (const l of m.lignes) if (l.era.branch) cles.add(l.era.branch);
  const q = {};
  for (const k of cles) q[k] = m.seq(k || undefined).map(l => rang.get(l));
  // Les branches du panneau de la timeline (`OPTS` des pages) : canonicité
  // non confirmée (`tags:["nc"]`), `defenders`, puis chaque groupe de `groups`.
  const ct = m.CG.t || {}, o = [];
  const rangs = test => m.lignes.filter(test).map(l => rang.get(l));
  const nc = rangs(l => (l.e.tags || []).includes('nc'));
  if (nc.length) o.push(['nc', decode(ct.ncLabel || 'NC'), '#ff8f8f', nc]);
  const def = m.CG.defenders || [];
  const nd = rangs(l => def.includes(l.e.id));
  if (nd.length) o.push(['def', decode(ct.defLabel || 'Defenders'), '#a99fff', nd]);
  for (const [g, d] of Object.entries(m.CG.groups || {})) {
    const n = rangs(l => (d.ids || []).includes(l.e.id));
    if (n.length) o.push([g, decode(d.label), d.color, n]);
  }
  return { t: types, er, e, q, o, br: decode(ct.secBranches || 'Branches'), k: PROG[cle] || 'cg-proto-' + cle };
}

/* ── L'assemblage : quelles œuvres, sous quel chemin ─────────────────────── */
function oeuvresDe(en) {
  const groupes = new Map();
  for (const l of en.lignes) {
    const k = compact(l.e.title) + '|' + (l.e.tmdb && l.e.tmdb !== '0' ? l.e.tmdb : '');
    if (!groupes.has(k)) groupes.set(k, []);
    /* une entrée qui paraît dans plusieurs colonnes (Pokémon) ne compte qu'une fois */
    if (!groupes.get(k).includes(l.e.id)) groupes.get(k).push(l.e.id);
  }
  const pris = {};
  const out = [];
  for (const ids of groupes.values()) {
    let s = slug(en.parId[ids[0]].e.title);
    pris[s] = (pris[s] || 0) + 1;
    if (pris[s] > 1) s += '-' + pris[s];
    out.push({ s, ids, base: slug(en.parId[ids[0]].e.title) });
  }
  // Deux œuvres homonymes d'un même univers — le jeu et le film Assassin's
  // Creed, les deux The Flash de DC — avaient le même <title> : la Search
  // Console tient deux titres identiques pour un doublon. Elles prennent leur
  // type entre parenthèses dans le titre et la description, jamais dans le h1.
  const n = {};
  for (const o of out) n[o.base] = (n[o.base] || 0) + 1;
  for (const o of out) o.homonyme = n[o.base] > 1;
  return out;
}

/* ── Le menu et le pied, repris de la page Star Wars publiée ─────────────── */
export function habillage(html, urlSw) {
  const head = html.slice(0, html.indexOf('</head>'));
  const styles = [...head.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m => m[1]);
  const principal = styles.reduce((a, b) => (b.length > a.length ? b : a), '');
  const repli = styles.find(s => s.includes('BSD repli')) || '';
  const propre = s => s.replace(/href="#"\s+aria-current="page"/g, `href="${urlSw}"`);
  const m1 = html.match(/<header>[\s\S]*?<\/header>/);
  const m2 = html.match(/<footer>[\s\S]*?<\/footer>/);
  if (!m1 || !m2 || principal.length < 10000) throw new Error('oeuvres : habillage introuvable dans la page Star Wars');
  return { css: repli + '\n' + principal, header: propre(m1[0]), footer: propre(m2[0]) };
}

function page({ cle, route, langue, m, ids, s, homonyme, site, urlDe, urlU, sAccueil, urlsL, labelsRepli, ch, lignesU, te, eps }) {
  const t = T[langue];
  const encre = ENCRES[cle];
  const lignes = ids.map(i => m.parId[i]).filter(Boolean);
  if (!lignes.length) throw new Error(`oeuvres : ${cle}/${s} sans entrée en ${langue}`);
  const p = lignes[0].e;
  const titre = decode(p.title);
  const moi = `${t.base}/${route}/${s}`;
  const seq = m.seq(lignes[0].era.branch);
  const pos = l => m.seq(l.era.branch).indexOf(l);
  const labels = m.CG.badgeLabels || labelsRepli || {};
  const typeDe = e => labels[e.type] ? decode(labels[e.type][1]) : '';

  // Les places : les entrées qui se suivent sur leur ligne n'en font qu'une.
  const places = [];
  for (const l of lignes) {
    const sq = m.seq(l.era.branch), i = sq.indexOf(l), der = places[places.length - 1];
    if (der && der.sq === sq && der.fin === i - 1) { der.fin = i; der.items.push(l); }
    else places.push({ sq, deb: i, fin: i, items: [l] });
  }
  const repetes = {};
  for (const l of m.lignes) { const k = compact(l.e.title); repetes[k] = (repetes[k] || 0) + 1; }
  const vignette = (e, classe) => e.img ? `<img src="${esc(e.img)}"${srcset(e.img, '170px')} alt="${esc(decode(e.title))}" loading="lazy"${classe || ''}/>` : '<span></span>';

  // Le rail : une seule ligne, où deux places voisines partagent leur arrêt.
  const rail = [];
  let eraEnCours = null;
  const station = l => {
    const n = decode(l.era.title || '');
    if (n && l.era !== eraEnCours) rail.push(`<li class="f-stn">${esc(n)}</li>`);
    eraEnCours = l.era;
  };
  const carte = l => {
    station(l);
    const sub = repetes[compact(l.e.title)] > 1 && l.e.subitems && l.e.subitems[0] ? decode(l.e.subitems[0]) : typeDe(l.e);
    rail.push(`<li class="f-a"><a class="f-card" href="${urlDe(l.e.id)}"><span class="f-hor">${l.e.date ? txt(l.e.date) : '—'}</span>${vignette(l.e)}` +
      `<span class="f-tx"><b>${txt(l.e.title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span></a></li>`);
  };
  let derSq = null, derI = -1;
  // deux arrêts avant, deux après (demandé par Niko le 12 décembre 2026)
  const VOISINS = 2;
  for (const [k, pl] of places.entries()) {
    const suite = pl.sq === derSq;
    let de = Math.max(suite ? derI + 1 : 0, pl.deb - VOISINS), n = suite ? de - derI - 1 : 0;
    if (n === 1) { de--; n = 0; }
    if (n > 0) rail.push(`<li class="f-saut">${t.saut(n)}</li>`);
    if (!suite && de === 0) rail.push(`<li class="f-bout">${t.premier}</li>`);
    for (let i = de; i < pl.deb; i++) carte(pl.sq[i]);
    station(pl.items[0]);
    const subs = pl.items.flatMap(l => l.e.subitems || []).map(x => `<li>${txt(x)}</li>`).join('');
    // la vignette du morceau (saison 2 de Jessica Jones), celle de l'œuvre à défaut
    rail.push(`<li class="f-a f-ici"><div class="f-card"><span class="f-hor">${p.date ? txt(pl.items[0].e.date || p.date) : '—'}</span>${vignette(pl.items[0].e.img ? pl.items[0].e : p)}` +
      `<div class="f-tx"><span class="f-k">${t.ici} · ${t.arretDe(pl.deb + 1, pl.sq.length)}</span><b>${esc(titre)}</b>${subs ? `<ul>${subs}</ul>` : ''}</div></div></li>`);
    const sv = places[k + 1], lim = Math.min(pl.fin + VOISINS, pl.sq.length - 1, sv && sv.sq === pl.sq ? sv.deb - 1 : Infinity);
    for (let i = pl.fin + 1; i <= lim; i++) carte(pl.sq[i]);
    if (lim === pl.sq.length - 1) rail.push(`<li class="f-bout">${t.dernier}</li>`);
    derI = lim; derSq = pl.sq;
  }

  // Les essentiels : ce que le guide classe au sommet avant le premier arrêt.
  const iPrem = pos(lignes[0]);
  const memes = new Set(ids);
  const deja = {};
  const liste = [];
  let manque = false, minutes = 0;
  if (m.a) for (const l of seq.slice(0, iPrem)) {
    if (l.e.level !== m.a || memes.has(l.e.id)) continue;
    if (l.rt) minutes += l.rt; else manque = true;
    const k = compact(l.e.title);
    if (!deja[k]) { deja[k] = 1; liste.push(l); }
  }
  // La ligne de l'œuvre quand son univers en a une page (voir LIGNES dans
  // publier.mjs) : le fil d'Ariane passe par elle, et le billet y mène.
  const ligneU = lignesU && lignesU[lignes[0].era.branch] || null;
  const urlL = ligneU ? ligneU.url : urlU;
  const vers = `${urlL}?vers=${encodeURIComponent(p.id)}`;
  const VISIBLES = 12;
  const grille = liste.slice(0, VISIBLES).map(l => `<li><a href="${urlDe(l.e.id)}">${vignette(l.e)}<span>${txt(l.e.title)}</span></a></li>`).join('');
  const reste = liste.slice(VISIBLES).map(l => `<li><a href="${urlDe(l.e.id)}">${txt(l.e.title)}</a></li>`).join('');
  const blocEss = !m.a ? '' : `<section class="f-sec"><div class="f-tete"><div><h2 class="f-h2">${t.essentiels}</h2>` +
    `<p class="f-dek">${liste.length ? t.compte(liste.length) + (manque || !minutes ? '' : ' · ' + t.heures(Math.round(minutes / 60))) + ' · ' + t.guide : t.aucun}</p></div>` +
    `${liste.length ? `<a class="f-iti" href="${vers}">${t.calcul}</a>` : ''}</div>` +
    (grille ? `<ul class="f-grille">${grille}</ul>` : '') +
    (reste ? `<details class="f-plus"><summary>${t.autres(liste.length - VISIBLES)}</summary><ul>${reste}</ul></details>` : '') + `</section>`;

  // Les textes, à l'identique des données.
  const cats = (m.CG.faqCats || []).filter(c => c && c.key && c.q);
  const textes = [];
  const vus = new Set();
  const garde = v => { const k = compact(v); if (!k || vus.has(k)) return false; vus.add(k); return true; };
  // « En bref » : la fiche TMDB d'un film ou d'une série, celle de RAWG pour un
  // jeu, et pour le reste le résumé des données — qui ne se répète pas plus bas.
  const tmdbOk = p.tmdb && /^\d+$/.test(String(p.tmdb)) && String(p.tmdb) !== '0';
  const ecran = !!(tmdbOk && ECRAN_F[p.type] && /^(movie|tv|video)$/.test(p.media || ''));
  const jeu = p.media === 'game' || p.type === 'jeu' || p.type === 'dlc';
  const synServeur = !ecran && typeof p.desc === 'string' && p.desc ? p.desc : '';
  if (synServeur) garde(synServeur);
  for (const l of lignes) {
    const e = l.e;
    for (const c of ['desc', 'bignote', 'note']) {
      if (typeof e[c] === 'string' && garde(e[c])) textes.push(`<div class="f-q n"><p>${txt(e[c])}</p></div>`);
    }
    if (Array.isArray(e.notes)) for (const n of e.notes) {
      const v = typeof n === 'string' ? n : n && (n.text || n.t);
      if (v && garde(v)) textes.push(`<div class="f-q n"><p>${txt(v)}</p></div>`);
    }
    if (e.faq) for (const c of cats) {
      const r = e.faq[c.key];
      if (typeof r !== 'string' || !r || !garde(r)) continue;
      // Une série en plusieurs places repose la même question : le morceau les distingue.
      const sub = lignes.length > 1 && e.subitems && e.subitems[0] ? ` (${decode(e.subitems[0])})` : '';
      textes.push(`<div class="f-q${/spoil/i.test(c.q) ? ' fsp' : ''}"><h3>${esc(nb(decode(c.q).replace(/\{name\}/g, titre + sub)))}</h3><p>${txt(r)}</p></div>`);
    }
  }
  const blocTx = textes.length ? `<section class="f-sec"><h2 class="f-h2">${t.notes}</h2><div class="f-qr">${textes.join('')}</div></section>` : '';

  // L'afficheur du premier écran.
  const dur = lignes.reduce((a, l) => a + l.rt, 0);
  const lv = p.level && t.niveaux[p.level];
  const typeNom = typeDe(p);
  const cases = [
    places.length > 1 ? [String(places.length), t.places] : [`${places[0].deb + 1} / ${places[0].sq.length}`, t.arret, 'pos'],
    p.present && [decode(p.present), t.present],
    p.date && [decode(p.date), p.present ? t.mem : t.date],
    dur > 0 && !lignes.some(l => !l.rt) && [hm(dur), t.duree],
    lv && [lv, t.niveau],
    typeNom && [typeNom, t.type],
  ].filter(Boolean).map(([v, l, k]) => `<div class="s"><b${k ? ` data-f="${k}"` : ''}>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');

  // Le plan du haut : la ligne entière, et où l'œuvre y tombe.
  const sq0 = places[0].sq;
  const ou = i => ((i + .5) / sq0.length * 100).toFixed(2);
  const stations = [];
  let eraPrec = null;
  sq0.forEach((l, i) => { if (l.era !== eraPrec) { stations.push(`<i class="f-st" style="left:${ou(i)}%"></i>`); eraPrec = l.era; } });
  const plan = `<div class="f-plan" aria-hidden="true"><div class="f-voie"><i class="f-fait" style="width:${ou(places[0].deb)}%"></i>${stations.join('')}` +
    places.filter(pl => pl.sq === sq0).map(pl => `<i class="f-pt" style="left:${ou(pl.deb)}%"></i>`).join('') +
    `</div><div class="f-bouts"><span>${t.depart}</span><span>${t.terminus}</span></div></div>`;

  const img = abs(site, p.img);

  // « En bref » : posé ici avec ce que les données savent, complété au
  // chargement par `/works/fiche.js` (TMDB, RAWG). Pas d'image : le premier
  // écran et le rail la montrent déjà (retirée par Niko le 24 novembre 2026).
  const bref = (ecran || jeu || synServeur) ? `<section class="f-sec f-bref" id="bref"><div class="f-in">` +
    `<h2 class="f-h2">${t.bref}</h2><p class="f-syn" id="f-syn">${synServeur ? txt(synServeur) : ''}</p>` +
    `<details class="filt f-inf"><summary>${t.infos}<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>` +
    `<dl class="f-me" id="f-me"></dl></details><div class="f-act" id="f-act"></div></div></section>` : '';
  // Les blocs d'une série : leur libellé, et les épisodes que chacun tient
  // (`series.mjs`), dont la fiche va chercher les résumés chez TMDB.
  const ep = {};
  if (ecran && p.media === 'tv') for (const i of ids) if (eps && eps[i]) ep[i] = eps[i];
  const aEp = Object.keys(ep).length > 0;
  let libelles = null;
  if (ids.length > 1) {
    libelles = lignes.map(l => (l.e.subitems || []).map(decode).join(' · ') || (l.e.date ? decode(l.e.date) : ''));
    // deux blocs au même libellé : leur type (la nouvelle et son comic), leur
    // note (« Until… »), leur station, puis leur rang
    const note = l => { const n = [l.e.note, ...(l.e.notes || [])].map(x => typeof x === 'string' ? decode(x) : '').filter(Boolean)[0] || ''; return n.length > 60 ? n.slice(0, 57).trim() + '…' : n; };
    for (const plus of [l => typeDe(l.e), note, l => decode(l.era.title || ''), (l, k) => String(k + 1)]) {
      const n = {};
      for (const x of libelles) n[x] = (n[x] || 0) + 1;
      const prec = libelles.slice(), ajout = lignes.map(plus);
      libelles = prec.map((x, k) => {
        const pareils = prec.map((y, j) => y === x ? ajout[j] : null).filter(y => y !== null);
        return n[x] > 1 && ajout[k] && new Set(pareils).size > 1 ? (x ? x + ' · ' : '') + ajout[k] : x;
      });
    }
  }
  const blocBl = libelles ? '<div class="f-bloc" id="f-bloc"></div>' : '';
  const blocEp = aEp ? `<section class="f-sec f-eps" id="f-eps"><h2 class="f-h2">${t.eps}</h2><div class="f-epc"></div></section>` : '';
  const donnees = JSON.stringify({ r: route, l: langue, base: t.base, s, ids, b: lignes.map(l => l.era.branch || ''),
    tm: tmdbOk ? String(p.tmdb) : '', md: p.media || '', ty: p.type || '', ec: ecran ? 1 : 0, jeu: jeu ? 1 : 0,
    te: decode(te || p.title), syn: synServeur ? 1 : 0, ...(libelles ? { lb: libelles } : {}), ...(aEp ? { ep } : {}) }).replace(/</g, '\\u003c');

  // Le référencement.
  const contient = compact(titre).includes(compact(m.nom));
  // Les libellés de type sont en capitales (« MOVIE ») : le titre les veut en casse de phrase.
  const typeQ = typeDe(p) === typeDe(p).toUpperCase() ? typeDe(p).charAt(0) + typeDe(p).slice(1).toLowerCase() : typeDe(p);
  const titreQ = homonyme && typeQ ? `${titre} (${typeQ})` : titre;
  const q = nb(t.q(titreQ, m.nom, !contient));
  const q60 = (q + ' | Chronologeek').length <= 60 ? q : nb(t.q(titreQ, m.nom, false));
  const pl0 = places[0];
  // Une œuvre à plusieurs places n'a pas un voisin : « 19 places, après Arrow,
  // avant Arrow » ne disait rien.
  const av0 = places.length > 1 ? null : pl0.sq[pl0.deb - 1], ap0 = places.length > 1 ? null : pl0.sq[pl0.fin + 1];
  const posTxt = places.length > 1 ? t.posB(places.length) : pl0.deb === 0 ? t.pos1 : !ap0 ? t.posN : t.posK(pl0.deb + 1, pl0.sq.length);
  const n = x => x ? decode(x.e.title) : '';
  const dat = p.date ? decode(p.date) : '';
  let desc = nb(t.d(titreQ, m.nom, posTxt, n(av0), n(ap0), dat));
  if (desc.length > 160) desc = nb(t.d(titreQ, m.nom, posTxt, '', n(ap0), dat));
  if (desc.length > 160) desc = nb(t.d(titreQ, m.nom, posTxt, '', '', dat));
  if (desc.length > 160) desc = nb(t.d(titreQ, m.nom, posTxt, '', '', ''));

  const enUrl = urlsL.en, frUrl = urlsL.fr, esUrl = urlsL.es, ptUrl = urlsL.pt;
  const fil = { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
    { '@type':'ListItem', position:1, name:t.accueil, item:site+sAccueil },
    { '@type':'ListItem', position:2, name:m.nom, item:site+urlU },
    ...(ligneU ? [{ '@type':'ListItem', position:3, name:ligneU.nom, item:site+ligneU.url }] : []),
    { '@type':'ListItem', position:ligneU ? 4 : 3, name:titre, item:site+moi } ] };
  const schema = typeSchema(p);
  // L'entité : ce qui la relie au reste du web (sa fiche TMDB), à sa
  // franchise (`isPartOf`) et à sa date de sortie, lue dans l'ordre de sortie
  // (`rel`, la plus ancienne des entrées de la fiche). Rien n'est écrit ici :
  // tout vient des données que la page affiche déjà.
  const tmdbId = p.tmdb && /^\d+$/.test(String(p.tmdb)) && p.tmdb !== '0' ? p.tmdb : '';
  const sameAs = tmdbId && (p.media === 'movie' || p.media === 'tv') && (schema === 'Movie' || schema === 'TVSeries')
    ? `https://www.themoviedb.org/${p.media}/${tmdbId}` : '';
  const sortie = m.sortie(ids);
  const oeuvre = { '@context':'https://schema.org', '@type':schema, name:titre, url:site+moi, inLanguage:langue,
    ...(img ? { image:img } : {}), ...(p.isbn && schema === 'Book' ? { isbn:p.isbn } : {}),
    ...(sortie ? { datePublished:sortie } : {}),
    ...(sameAs ? { sameAs } : {}),
    isPartOf:{ '@type':'CreativeWorkSeries', name:m.nom, url:site+urlU } };
  const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g,'\\u003c')}</script>`;

  // Le menu du site, avec l'univers de l'œuvre allumé et le drapeau vers sa version.
  const ici = h => h.split(`<a href="${urlU}"`).join(`<a href="${urlU}" aria-current="true"`);
  // le sélecteur de langue (publier.mjs) : chaque langue mène à cette fiche-ci
  const header = ici(ch.header)
    .replace(/<a class="lp-i" href="[^"]*" hreflang="(\w+)"([\s\S]*?)<\/a>/g,
      (t, l, reste) => urlsL[l] ? `<a class="lp-i" href="${urlsL[l]}" hreflang="${l}"${reste}</a>` : '');
  const footer = ici(ch.footer);
  const L = compact(titre).length;
  const taille = L <= 10 ? '' : L <= 18 ? ' l2' : L <= 30 ? ' l3' : ' l4';
  // Le mot le plus long décide du corps du titre : il doit tenir dans sa colonne.
  const lg = Math.max(...titre.split(/[\s\u00a0-]+/).map(x => [...x].length), 4);
  const dec = decor(route, lignes[0], m), decM = version(dec, 'm');
  // « Où placer Assassin's Creed ? » : sans l'univers, le point d'interrogation suit le titre
  const fin = nb(t.fin(m.nom, !contient)), seul = fin.trim() === '?';
  const affiche = p.img ? `<img class="f-aff" src="${esc(p.img)}"${srcset(p.img, '(max-width:1000px) 100vw, 640px')} alt="" width="760" height="428" fetchpriority="high" decoding="async"/>` : '';
  // le talon du billet, comme sur la timeline : le niveau debout au bord de l'image
  const billet = affiche && lv ? `<div class="f-bil ${p.level === 'must' ? 'must' : p.level === 'bonus' ? 'opt' : 'imp'}"><span class="f-tal" aria-hidden="true">${esc(lv)}</span>${affiche}</div>` : affiche;
  const station1 = decode(lignes[0].era.title || '');

  const html = `<!doctype html>
<html lang="${langue}"${attributs('fiche')} style="--uni:${encre}">
<head>
<meta charset="utf-8"/>
${TETE_REGLAGES}
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${esc((q60 + ' | Chronologeek').length <= 60 ? q60 + ' | Chronologeek' : q60)}</title>
<meta name="description" content="${esc(desc)}"/>
<link rel="canonical" href="${site}${moi}"/>
<link rel="alternate" hreflang="en" href="${site}${enUrl}"/>
<link rel="alternate" hreflang="fr" href="${site}${frUrl}"/>
<link rel="alternate" hreflang="es" href="${site}${esUrl}"/>
<link rel="alternate" hreflang="pt" href="${site}${ptUrl}"/>
<link rel="alternate" hreflang="x-default" href="${site}${enUrl}"/>
<meta property="og:type" content="article"/>
<meta property="og:site_name" content="Chronologeek"/>
<meta property="og:title" content="${esc(q60)}"/>
<meta property="og:description" content="${esc(desc)}"/>
<meta property="og:url" content="${site}${moi}"/>
${img ? `<meta property="og:image" content="${esc(img)}"/>\n<meta property="og:image:alt" content="${esc(titre)}"/>\n` : ''}<meta property="og:locale" content="${LOC[langue]}"/>
${Object.keys(LOC).filter(l => l !== langue).map(l => `<meta property="og:locale:alternate" content="${LOC[l]}"/>`).join('\n')}
<meta name="twitter:card" content="summary_large_image"/>
<link rel="icon" type="image/png" href="/images/icon-192.png"/>
<link rel="manifest" href="/manifest.json"/>
<meta name="theme-color" content="#131215"/>
<link rel="preload" as="font" type="font/woff2" href="/fonts/bigshoulders-latin.woff2" crossorigin/>
<link rel="stylesheet" href="/works/fiche.css"/>
${LIEN}
${ld(fil)}
${ld(oeuvre)}
</head>
<body>
${header}
<section class="ln-hero f-hero">
  <div class="ln-bg" style="background-image:none" aria-hidden="true">${dec ? `<img class="f-dec" src="${esc(decM)}"${decM !== dec ? ` srcset="${esc(decM)} 1000w, ${esc(dec)} 1920w" sizes="100vw"` : ''} alt="" decoding="async"/>` : ''}</div>
  <div class="wrap">
    <nav class="f-fil" aria-label="${t.fil}"><a href="${sAccueil}">${t.accueil}</a> › <a href="${urlU}">${esc(m.nom)}</a> › ${ligneU ? `<a href="${ligneU.url}">${esc(ligneU.nom)}</a> › ` : ''}${esc(titre)}</nav>
    <div class="f-une${affiche ? '' : ' nu'}">${billet}<div class="ln-head"><h1 class="disp" style="--lg:${lg}"><span class="tag">${t.tag}</span> <span class="nm${taille}">${esc(nb(titre))}${seul ? (langue === 'fr' ? '\u00a0?' : '?') : ''}</span>${seul ? '' : ` <span class="f-fin">${esc(fin)}</span>`}</h1></div></div>
    <div class="ln-board stats f-board">${cases}</div>
    ${plan}
  </div>
</section>
<div class="wrap ticket-row">
  <a class="ticket" href="${urlL}#${esc(p.id)}" style="text-decoration:none">
    <span class="t-stub" aria-hidden="true"><span>${CODES[cle]}</span></span>
    <span class="t-txt"><span class="t-k">${t.billet}</span><span class="t-nm">${esc(titre)}</span><span class="t-st">${station1 ? esc(station1) : esc(m.nom)}</span></span>
    <span class="start t-go" aria-label="${t.voir}"><span class="f-go-t">${t.voir} </span><em>▸</em></span>
  </a>
</div>
<main class="wrap f-corps">
${blocBl}${bref}
${blocEp}${volumes(ids, titre, t)}
<section class="f-sec" id="ligne"><h2 class="f-h2">${t.sur}</h2>${places.length > 1 ? `<p class="f-dek">${t.blocs(places.length)}</p>` : ''}<div class="sieve f-sieve"><details class="filt" id="f-fl"><summary>${t.filtrer}<span class="fcount" id="f-cpt"></span><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="filt-body f-flc"></div></details></div><p class="f-vue" id="f-vue" hidden></p><ol class="f-rail" id="f-rail">${rail.join('')}</ol></section>
${blocEss}
${blocTx}
</main>
${footer}
<script data-goatcounter="https://arcanerval.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<script src="/pwa.js"></script>
<script src="${langue === 'es' ? '/app-es.js' : langue === 'pt' ? '/app-pt.js' : '/app.js'}"></script>
<script type="application/json" id="f-data">${donnees}</script>
<script src="/works/fiche.js"></script>
${FIN}
</body>
</html>
`;
  return { sortie: `${moi.slice(1)}.html`, url: moi, html };
}

/* Les volumes d'un comic et leur couverture (`couvertures.json`, téléchargées
   par `couvertures.py`). L'année vient de `numeros.mjs` quand il la connaît. */
const COUVERTURES = JSON.parse(readFileSync(new URL('./couvertures.json', import.meta.url), 'utf8'));
const PARUTIONS = {};
for (const [k, l] of Object.entries(NUMEROS)) for (const x of l) (PARUTIONS[x.c || k] ??= {})[x.n] = x.d.slice(0, 4);
function volumes(ids, titre, t) {
  const out = [];
  let recueil = '', relie = false;
  for (const id of ids) {
    const c = COUVERTURES[id];
    if (!c) continue;
    recueil = c.r || recueil;
    for (const v of c.v) {
      const src = `/images/couvertures/${v.i || v.f}.webp`;
      if (v.i) relie = true;
      const [a, b] = v.n ? v.n.split('-') : v.l ? [v.l.replace(/\D/g, '')] : [];
      const ans = [...new Set([a, b || a].map(n => (PARUTIONS[id] || {})[n]).filter(Boolean))].join('–');
      const nom = v.l ? v.l.replace('Volume', t.vol) : '', num = v.n ? '#' + v.n : '';
      const leg = [nom, num, c.r ? '' : ans].filter(Boolean);
      out.push(`<li data-b="${esc(id)}"><a href="${src}"><img src="${src}" alt="${esc([c.r || titre, nom || num].filter(Boolean).join(' — '))}" loading="lazy"/></a>` +
        (leg.length ? `<p><b>${esc(leg[0])}</b>${leg.length > 1 ? ' ' + esc(leg.slice(1).join(' · ')) : ''}</p>` : '') + '</li>');
    }
  }
  if (!out.length) return '';
  return `<section class="f-sec f-vols" id="f-vols"><h2 class="f-h2">${recueil ? `${t.paru} ${esc(recueil)}` : out.length < 2 ? t.vol1 : relie ? t.vols : t.nums}</h2>` +
    `${t.orig ? `<p class="f-dek">${t.orig[out.length > 1 ? 1 : 0]}</p>` : ''}<ul>${out.join('')}</ul></section>`;
}

/**
 * Prépare les pages. `urls[langue][cle]` donne l'URL d'une route. Sort `tables`
 * (`{route: {id: chemin}}`, dont le pré-rendu a besoin tôt), `plan` (le sitemap) et
 * `rendre(habillages)`, à appeler une fois la page Star Wars publiée.
 */
export function oeuvres({ racine, site, urls, lignes }) {
  const tables = {}, plan = [], taches = [], fichiers = [];
  const repli = {
    fr: charge(racine, 'data.js').CG.badgeLabels,
    en: charge(racine, 'data-en.js').CG.badgeLabels,
    es: charge(racine, 'data-es.js').CG.badgeLabels,
    pt: charge(racine, 'data-pt.js').CG.badgeLabels,
  };
  for (const cle of Object.keys(SOURCES)) {
    const route = urls.en[cle].split('/').pop();
    const mo = { fr: modele(racine, cle, 'fr'), en: modele(racine, cle, 'en'), es: modele(racine, cle, 'es'), pt: modele(racine, cle, 'pt') };
    const liste = oeuvresDe(mo.en);
    const chemin = {};
    for (const o of liste) for (const i of o.ids) chemin[i] = o.s;
    for (const i of Object.keys(mo.fr.parId)) {
      if (!chemin[i]) throw new Error(`oeuvres : ${i} existe en français seulement`);
    }
    tables[route] = chemin;
    for (const langue of ['fr', 'en', 'es', 'pt']) fichiers.push({ sortie: `works/lignes/${route}-${langue}.json`,
      json: JSON.stringify(ligneJson(mo[langue], chemin, repli[langue], cle)) });
    for (const o of liste) {
      const url = l => `${T[l].base}/${route}/${o.s}`;
      const urlsL = { fr: url('fr'), en: url('en'), es: url('es'), pt: url('pt') };
      for (const langue of ['fr', 'en', 'es', 'pt']) {
        taches.push((ch, eps) => page({ eps, cle, route, langue, m: mo[langue], ids: o.ids, s: o.s, homonyme: o.homonyme, site, ch: ch[langue],
          urlDe: id => `${T[langue].base}/${route}/${chemin[id]}`,
          urlU: urls[langue][cle], sAccueil: urls[langue].accueil, urlsL,
          lignesU: lignes && lignes[langue] && lignes[langue][cle],
          labelsRepli: repli[langue], te: mo.en.parId[o.ids[0]].e.title }));
      }
      const e0 = mo.en.parId[o.ids[0]].e;
      plan.push({ cle, en: url('en'), fr: url('fr'), es: url('es'), pt: url('pt'),
        img: e0.img && /^\//.test(e0.img) ? site + e0.img : '' });
    }
  }
  if (taches.length < 1500) throw new Error(`oeuvres : ${taches.length} pages seulement`);
  return { tables, plan, fichiers,
    rendre: (ch, eps) => ({ pages: taches.map(f => f(ch, eps)), css: ch.en.css + CSS_FICHE + CSS_FICHE2 }) };
}

/** L'adresse d'une œuvre, pour le pré-rendu. */
export const baseOeuvres = langue => (T[langue] || T.en).base;
