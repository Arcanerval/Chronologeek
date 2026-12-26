/* cinema.js — le dessin « Cinéma » du site, posé le 22 décembre 2026.

   Produit par `publier.mjs` depuis `_proto/cinema/` : ne pas éditer `/cinema.js`.
   Le menu, le pied et le haut de page sont déjà dans le HTML (`cinema.mjs`) ; ici,
   ce qui dépend de l'écran, du défilement ou de ce que `app.js` vient d'écrire.
   Rien ici n'écrit dans le stockage du visiteur : sa progression, ses réglages et
   son parcours restent aux scripts du site, sous les mêmes clés. */
(function(){
  'use strict';
  var H=document.documentElement;
  var L={
    fr:{affichage:'Affichage',tout:'Tout réafficher',trajet:'Mon trajet',sauver:'Sauvegarder',iti:'Itinéraire',
      court:{vf:'Seulement en français',vus:'Masquer mes terminés',vo:'Titres originaux',sp:'Cacher les synopsis',flou:'Flouter les affiches',cp:'Sans vignettes',txt:'Texte plus grand',ctr:'Contraste renforcé',arrivee:'Sans intro à l’accueil',calme:'Sans animations'},
      vues:{u:'Mes univers',pf:'Mes plateformes',cs:'Mes consoles'},pays:'Mon pays',retour:'Retour aux réglages',tous:'Tous',choisir:'Choisir',masquer:'masquer',
      favori:['favori','favoris'],masque:['masqué','masqués'],medias:'Médias affichés',niveau:'Niveau',contenu:'Contenu',spoil:'Anti-spoil',
      va:'Vous quittez la Terre-616',reste:'Toujours hors de la Terre-616',change:'Changement d’univers',revient:'Vous revenez sur la',t616:'Terre-616',hors:'Hors de la Terre-616',
      ask:{first:['Sans spoil','Pour une première fois : l’ordre garde les surprises intactes.'],
        rewatch:['Spoile si c’est la première fois','Vous avez déjà tout vu : chaque œuvre revient à sa date.'],
        replay:['Spoile si c’est la première fois','Vous avez déjà tout fait : chaque œuvre revient à sa date.'],
        release:['Année après année','Tout dans l’ordre où le public l’a découvert.']},
      voie:'Voie',plusTard:'Vous pourrez changer de voie à tout moment, en haut de la page.'},
    en:{affichage:'Display',tout:'Show everything',trajet:'My journey',sauver:'Save',iti:'Itinerary',
      court:{vf:'In French only',vus:'Hide what I finished',vo:'Original titles',sp:'Hide synopses',flou:'Blur posters',cp:'No thumbnails',txt:'Larger text',ctr:'High contrast',arrivee:'No home intro',calme:'No animations'},
      vues:{u:'My universes',pf:'My platforms',cs:'My consoles'},pays:'My country',retour:'Back to settings',tous:'All',choisir:'Choose',masquer:'hide',
      favori:['favorite','favorites'],masque:['hidden','hidden'],medias:'Media shown',niveau:'Level',contenu:'Content',spoil:'Anti-spoiler',
      va:'You are leaving Earth-616',reste:'Still away from Earth-616',change:'Change of universe',revient:'You are back on',t616:'Earth-616',hors:'Away from Earth-616',
      ask:{first:['Spoiler-free','For a first time: this order keeps every surprise intact.'],
        rewatch:['Spoils if it’s your first time','You have seen it all: every entry goes back to its own date.'],
        replay:['Spoils if it’s your first time','You have played it all: every entry goes back to its own date.'],
        release:['Year after year','Everything in the order audiences discovered it.']},
      voie:'Track',plusTard:'You can switch tracks at any time, at the top of the page.'},
    es:{affichage:'Vista',tout:'Mostrar todo',trajet:'Mi trayecto',sauver:'Guardar',iti:'Itinerario',
      court:{vf:'Solo en español',vus:'Ocultar lo terminado',vo:'Títulos en español',sp:'Ocultar sinopsis',flou:'Difuminar pósteres',cp:'Sin miniaturas',txt:'Texto más grande',ctr:'Alto contraste',arrivee:'Sin intro en el inicio',calme:'Sin animaciones'},
      vues:{u:'Mis universos',pf:'Mis plataformas',cs:'Mis consolas'},pays:'Mi país',retour:'Volver a los ajustes',tous:'Todos',choisir:'Elegir',masquer:'ocultar',
      favori:['favorito','favoritos'],masque:['oculto','ocultos'],medias:'Obras mostradas',niveau:'Nivel',contenu:'Contenido',spoil:'Antispoilers',
      va:'Sales de la Tierra-616',reste:'Sigues fuera de la Tierra-616',change:'Cambio de universo',revient:'Vuelves a la',t616:'Tierra-616',hors:'Fuera de la Tierra-616',
      ask:{first:['Sin spoilers','Para una primera vez: este orden mantiene intactas las sorpresas.'],
        rewatch:['Tiene spoilers si es tu primera vez','Ya lo has visto todo: cada obra vuelve a su fecha.'],
        replay:['Tiene spoilers si es tu primera vez','Ya lo has jugado todo: cada obra vuelve a su fecha.'],
        release:['Año tras año','Todo en el orden en que el público lo descubrió.']},
      voie:'Vía',plusTard:'Puedes cambiar de vía cuando quieras, en la parte superior de la página.'},
    pt:{affichage:'Exibição',tout:'Mostrar tudo',trajet:'Meu trajeto',sauver:'Salvar',iti:'Itinerário',
      court:{vf:'Só em português',vus:'Ocultar o que concluí',vo:'Títulos em português',sp:'Ocultar sinopses',flou:'Desfocar pôsteres',cp:'Sem miniaturas',txt:'Texto maior',ctr:'Alto contraste',arrivee:'Sem intro no início',calme:'Sem animações'},
      vues:{u:'Meus universos',pf:'Minhas plataformas',cs:'Meus consoles'},pays:'Meu país',retour:'Voltar às configurações',tous:'Todos',choisir:'Escolher',masquer:'ocultar',
      favori:['favorito','favoritos'],masque:['oculto','ocultos'],medias:'Obras exibidas',niveau:'Nível',contenu:'Conteúdo',spoil:'Antispoiler',
      va:'Você está saindo da Terra-616',reste:'Ainda fora da Terra-616',change:'Mudança de universo',revient:'Você está de volta à',t616:'Terra-616',hors:'Fora da Terra-616',
      ask:{first:['Sem spoilers','Para uma primeira vez: esta ordem mantém as surpresas intactas.'],
        rewatch:['Tem spoilers se for a sua primeira vez','Você já viu tudo: cada obra volta à sua data.'],
        replay:['Tem spoilers se for a sua primeira vez','Você já jogou tudo: cada obra volta à sua data.'],
        release:['Ano após ano','Tudo na ordem em que o público descobriu.']},
      voie:'Via',plusTard:'Você pode trocar de via quando quiser, no topo da página.'}
  };
  var T=L[H.lang]||L.en,FR=H.lang==='fr';
  var $=function(q,r){return (r||document).querySelector(q)},$$=function(q,r){return [].slice.call((r||document).querySelectorAll(q))};
  var fait=function(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
  var SV=function(d,c){return '<svg class="'+(c||'')+'" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'};
  var id=function(i){return document.getElementById(i)};
  // « Texte plus grand » agrandit la page : une mesure à l'écran se divise avant de redevenir un style
  var zoom=function(e){return e.currentCSSZoom||1};
  var pc=matchMedia('(min-width:721px)'),calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var TL=$('#timeline'),accueil=!!$('.plan');

  /* ── CE QUI SE REFAIT à chaque rendu de la timeline, et à chaque pas du défilement ── */
  var suite=[],prevu=0,auDefil=[],dv=0;
  function mot(t){return Math.max.apply(0,t.trim().split(/\s+/).map(function(x){return x.length}))}
  function refaire(){
    prevu=0;net();
    if(FR)$$('.bu-title').forEach(function(t){if(!t.firstElementChild&&/ [:?!]/.test(t.textContent))t.textContent=t.textContent.replace(/ ([:?!])/g,'\u00a0$1')});
    $$('.stn-nm').forEach(function(n){n.style.setProperty('--w',Math.max(6,mot(n.textContent)))});
    suite.forEach(function(f){f()})}
  function demander(){if(!prevu)prevu=requestAnimationFrame(refaire)}
  function defil(){auDefil.forEach(function(f){f()})}
  if(TL)new MutationObserver(demander).observe(TL,{childList:true});
  var large=innerWidth;addEventListener('resize',function(){if(innerWidth!==large){large=innerWidth;demander()}defil()});
  addEventListener('scroll',function(){if(!dv)dv=requestAnimationFrame(function(){dv=0;defil()})},{passive:true});
  suite.push(function(){requestAnimationFrame(defil)});

  // les grandes images reprennent l'original, pas la version de vignette
  // une image en cours de chargement finit d'abord : la changer en route l'annulait pour rien.
  // Chrome commence une image `loading=lazy` jusqu'à 2 500 px sous l'écran.
  function apres(i,f){
    if(i.complete||i.getBoundingClientRect().top>innerHeight+2600)f(i);
    else if(!i._net){i._net=1;i.addEventListener('load',function(){f(i)},{once:true})}}
  function net(){
    if(!pc.matches){
      $$('.bu-fig img[srcset]').forEach(function(i){var z=i.closest('.bu').querySelector('.lv.must')?'88vw':'40vw';if(i.sizes!==z)apres(i,function(){i.sizes=z})});
      $$('.stn-img img[src*="/images/m/"]').forEach(function(i){i.src=i.getAttribute('src').replace('/images/m/','/images/')});return}
    $$('.bu-fig img,.stn-img img,.slot .tl-img img').forEach(function(i){apres(i,grande)})}
  function grande(i){
      var u=i.getAttribute('src'),o=u&&u.replace(/\/images\/[pm]\//,'/images/');if(i.hasAttribute('srcset'))i.removeAttribute('srcset');
      if(o&&o!==u){i.onerror=function(){i.onerror=null;i.src=u};i.src=o}}

  /* ── LE MENU : il descend du bandeau, qui reste en place ── */
  (function(){
    var hd=$('header'),d=id('ndx');if(!hd||!d)return;
    var tete=$('.wrap',hd),voile=fait('div','ndx-v'),B=$$('[aria-controls=ndx]',hd),par=null;
    voile.hidden=true;hd.parentNode.insertBefore(voile,hd.nextSibling);
    var sommet=function(){H.classList.toggle('sommet',scrollY<90)};sommet();addEventListener('scroll',sommet,{passive:true});
    function dire(o){B.forEach(function(b){b.setAttribute('aria-expanded',String(o))})}
    function ouvrir(b){par=b;H.style.setProperty('--ht',Math.max(0,tete.getBoundingClientRect().bottom/zoom(d))+'px');d.hidden=voile.hidden=false;d.scrollTop=0;H.classList.add('ouvert');dire(true)}
    function fermer(){if(d.hidden)return;d.hidden=voile.hidden=true;H.classList.remove('ouvert');dire(false)}
    B.forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();
      // la liste des langues, elle, se ferme au clic sur la page : ce clic-ci n'y arrive pas
      $$('.lang-pick[open]').forEach(function(l){l.removeAttribute('open')});d.hidden?ouvrir(b):fermer()})});
    document.addEventListener('click',function(e){if(!d.hidden&&!d.contains(e.target))fermer()});
    d.addEventListener('click',function(e){var a=e.target.closest('a[href="#"],[data-reglages]');if(a){if(a.tagName==='A')e.preventDefault();fermer()}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!d.hidden){fermer();par.focus()}});
    hd.addEventListener('focusout',function(e){if(!d.hidden&&e.relatedTarget&&!hd.contains(e.relatedTarget))fermer()});
    pc.addEventListener('change',fermer);
    // en descendant, on ne garde que la timeline ; tant que le premier écran est là, le bandeau du bas attend.
    // Seul le sens du défilement décide : un clic laissait le focus dans le bandeau, et il ne partait plus.
    // `der` suit le point le plus haut (bandeau montré) ou le plus bas (caché) : un sursaut de 24 px ne le rappelle pas.
    var der=scrollY,cache=false,hero=$('.ln-hero')||$('.plan')||$('.av-hero');
    function cacher(o){cache=o;der=Math.max(0,scrollY);H.classList.toggle('bas',o);if(o)$$('.lang-pick[open]',hd).forEach(function(l){l.removeAttribute('open')})}
    // au clavier, il revient dès qu'on y entre
    hd.addEventListener('focusin',function(){if(cache)cacher(false)});
    auDefil.push(function(){
      var y=Math.max(0,scrollY);
      if(!d.hidden){der=y;if(cache)cacher(false)}
      else if(cache){der=Math.max(der,y);if(y<der-24||y<90)cacher(false)}
      else{der=Math.min(der,y);if(y>der+8&&y>160)cacher(true)}
      if(hero)H.classList.toggle('haut',hero.getBoundingClientRect().bottom>innerHeight*.45)});
  })();

  /* ── LES RÉGLAGES : quatre cases en haut, un tableau d'étiquettes dessous ;
        les listes longues s'ouvrent à la place du tableau. Les champs sont ceux d'`app.js`. ── */
  (function(){
    var U=$$('#ndx .ndx-l a').map(function(a){return {u:a.dataset.u,img:$('img',a).getAttribute('src'),ici:a.hasAttribute('aria-current')}}),moi=U.filter(function(u){return u.ici})[0]||U[0];
    if(!moi)return;
    var DR=SV('<path d="m9 6 6 6-6 6"/>');
    var ICO={pays:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',pf:'<rect x="3" y="5" width="18" height="12"/><path d="M8 21h8M12 17v4"/>',cs:'<path d="M7 8h10a4 4 0 0 1 4 4.5l-.5 3.5a2.3 2.3 0 0 1-4 1L15 15H9l-1.500 2a2.300 2.300 0 0 1-4-1L3 12.500A4 4 0 0 1 7 8zM8 10.500v3M6.500 12h3M15.500 12h.01M18 12h.01"/>',u:'<path d="M12 3 3 8l9 5 9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5"/>',
      t:'<rect x="3" y="4" width="18" height="16"/><path d="M8 4v16M16 4v16M3 9h5M3 15h5M16 9h5M16 15h5"/>',n:'<path d="m12 3.600 2.500 5.400 5.900.8-4.300 4.100 1.100 5.900-5.200-2.800-5.200 2.800 1.100-5.900L3.600 9.800l5.900-.8z"/>',c:'<path d="M4 6h16M7 12h10M10 18h4"/>',sp:'<path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12zM4 20 20 4"/>',a:'<path d="M4 20 10.500 4h1L18 20M6.500 14h9"/>'};
    var icone=function(k){return SV(ICO[k],'rg-i')};
    function ranger(dlg){
      var co=$('.rg-corps',dlg),h2=$('h2',dlg),titre=h2.textContent.trim();
      var ban=fait('div','rg-ban');ban.setAttribute('aria-hidden','true');ban.style.setProperty('--im','url("'+moi.img.replace('/images/m/','/images/')+'")');$('.rg-in',dlg).insertBefore(ban,$('.rg-in',dlg).firstChild);
      var ret=fait('button','rg-ret',SV('<path d="m15 6-6 6 6 6"/>'));ret.type='button';ret.setAttribute('aria-label',T.retour);h2.parentNode.insertBefore(ret,h2);
      var vue=function(k){var a=dlg.dataset.vue;if(k)dlg.dataset.vue=k;else delete dlg.dataset.vue;ret.hidden=!k;h2.textContent=k?T.vues[k]:titre;$$('.rg-v',co).forEach(function(v){v.hidden=v.dataset.v!==(k||'0')});dlg.scrollTop=0;
        if(k)ret.focus({preventScroll:true});else if(a&&$('[data-ouvre="'+a+'"]',co))$('[data-ouvre="'+a+'"]',co).focus({preventScroll:true})};
      ret.addEventListener('click',function(){vue()});ret.hidden=true;
      // Échap revient d'abord au tableau
      dlg.addEventListener('keydown',function(e){if(e.key==='Escape'&&dlg.dataset.vue){e.preventDefault();vue()}});
      var etat=function(){
        var q=function(s){return $$(s,co)},ecrit=function(k,t){var n=$('[data-ouvre="'+k+'"] b',co);if(n&&n.textContent!==t)n.textContent=t};
        var f=q('#rg-u .fav').length,o=q('#rg-u .off').length;
        ecrit('u',f||o?[f?f+' '+T.favori[+(f>1)]:'',o?o+' '+T.masque[+(o>1)]:''].filter(Boolean).join(', '):T.tous);
        // les plateformes et les consoles choisies se montrent par leurs logos
        ['pf','cs'].forEach(function(k){var b=$('[data-ouvre="'+k+'"] b',co),l=q('#rg-'+k+' [aria-pressed=true]'),max=k==='pf'?(pc.matches?4:2):(pc.matches?2:1),cle=l.map(function(x){return x.dataset.p||x.dataset.c}).join('|')||'0';
          if(!b||b.dataset.k===cle)return;b.dataset.k=cle;b.textContent=l.length?'':T.choisir;
          l.slice(0,max).forEach(function(x){var i=$('img',x);if(i){i=i.cloneNode();i.alt=i.alt||x.textContent.trim();b.appendChild(i)}else b.appendChild(fait('em')).textContent=x.textContent.trim()});
          var n=l.length-max;if(n>0)b.appendChild(fait('em','','+ '+n))})};
      var poser=function(){
        if(!$('.rg-s',co)||$('.rg-v',co))return;
        var ch=function(i){return $('#rg-'+i,co)},n0=fait('div','rg-v'),cases=fait('div','rg-4'),tab=fait('div','rg-tab');n0.dataset.v='0';
        var pays=ch('pays');
        if(pays){var lb=fait('label','rg-c');lb.appendChild(fait('small','',icone('pays')+T.pays));var df=pays.options[0];df.textContent=(df.textContent.match(/\(([^)]+)\)/)||[0,df.textContent])[1];lb.appendChild(pays);cases.appendChild(lb)}
        var vues=['pf','cs','u'].filter(ch).map(function(k){
          var b=fait('button','rg-c','<small>'+icone(k)+T.vues[k]+'</small><span><b></b>'+DR+'</span>');b.type='button';b.dataset.ouvre=k;b.addEventListener('click',function(e){e.stopPropagation();vue(k)});cases.appendChild(b);
          var v=fait('div','rg-v'),l=ch(k),n=$$('.rg-n',l.closest('.rg-s')).pop();v.dataset.v=k;v.hidden=true;if(n&&!l.contains(n))v.appendChild(n);v.appendChild(l);return v});
        var rang=function(t,k,l){l=l.filter(Boolean);if(!l.length)return;var r=fait('div','rg-r');r.appendChild(fait('span','rg-rt',icone(k)+t));var z=fait('div');l.forEach(function(x){z.appendChild(x)});r.appendChild(z);tab.appendChild(r)};
        var sw=function(l){return l.map(ch).filter(Boolean).map(function(i){var e=i.closest('.rg-sw'),s=$('span',e),k=i.id.slice(3);e.title=s.textContent;i.setAttribute('aria-label',s.textContent);if(T.court[k])s.textContent=T.court[k];return e})};
        $$('#rg-t button',co).forEach(function(b){var c={film:1,filmanim:1,serie:1,anime:1,jeu:1,video:1}[b.dataset.t];b.insertBefore(fait('i'),b.firstChild);if(c)b.style.setProperty('--k','var(--t-'+b.dataset.t+',#8a8894)');b.setAttribute('aria-label',b.textContent+', '+T.masquer)});
        // les types qu'on croise partout d'abord, les autres ensuite
        ['video','jeu','anime','serie','filmanim','film'].forEach(function(k){var b=$('#rg-t [data-t="'+k+'"]',co);if(b)b.parentNode.insertBefore(b,b.parentNode.firstChild)});
        rang(T.medias,'t',[ch('t')]);rang(T.niveau,'n',[ch('n')]);rang(T.contenu,'c',sw(['vf','vus','vo']));rang(T.spoil,'sp',sw(['sp','flou']));rang(T.affichage,'a',sw(['cp','txt','ctr','arrivee','calme']));
        $$('.rg-uc',co).concat.apply([],vues.map(function(v){return $$('.rg-uc',v)})).forEach(function(c){var u=U.filter(function(x){return x.u===c.dataset.u})[0];if(!u||$('img',c))return;var im=fait('img');im.alt='';im.width=16;im.height=9;im.loading='lazy';im.src=u.img;c.insertBefore(im,c.firstChild)});
        n0.appendChild(cases);n0.appendChild(tab);
        // une option qui n'aurait pas sa place ici reste sous le tableau : rien ne se perd
        $$('.rg-s',co).forEach(function(s){if($('input,button,select',s))n0.appendChild(s)});
        co.textContent='';co.appendChild(n0);vues.forEach(function(v){co.appendChild(v)});vue();etat();
        new MutationObserver(etat).observe(co,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','class']})};
      poser();new MutationObserver(poser).observe(co,{childList:true})}
    var guet=new MutationObserver(function(){var r=$('dialog.rg');if(r){guet.disconnect();ranger(r)}});guet.observe(document.body,{childList:true});
  })();

  /* ── LES PALETTES : les dates, les durées, le compteur du haut ── */
  var io='IntersectionObserver' in window&&new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){x.target.classList.add('go');io.unobserve(x.target)}})},{rootMargin:'0px 0px -6% 0px'});
  function palettes(n){if(n.classList.contains('pl')&&$('.w',n))return;var t=n.textContent.trim(),i=0;if(!t)return;n.setAttribute('aria-label',t);n.classList.add('pl');n.textContent='';
    t.split(/\s+/).forEach(function(m,k){if(k)n.appendChild(document.createTextNode(' '));var w=fait('span','w');Array.from(m).forEach(function(c){var e=fait('i');e.textContent=c;if(/['’.:!,\-\u2011\/–~]/.test(c))e.className='pt';else if(/[mw]/i.test(c))e.className='lg';e.style.setProperty('--i',i++);w.appendChild(e)});n.appendChild(w)});if(!calme&&io)io.observe(n)}
  if(TL)suite.push(function(){$$('.bu-time>.d,.bu-meta>.dur').forEach(palettes)});
  // le récap de l'année arrive après coup, sous le duo de l'accueil
  if(accueil&&id('main')){var rc=function(){$$('#recap .rc-n b').forEach(palettes)};rc();new MutationObserver(rc).observe(id('main'),{childList:true})}

  /* ── LE HAUT DE PAGE ── */
  if(window.CIN_T){document.fonts&&document.fonts.ready.then(CIN_T);addEventListener('resize',CIN_T)}
  (function(){
    // chaque chiffre du tableau prend la couleur de son type, chaque œuvre celle de son badge
    var C=[[/anim/i,'var(--t-anime)'],[/film|movie|feature|métrage|metraje|metrage|pel[ií]cul|courts|shorts|cortos|curtas/i,'var(--t-film)'],[/s[ée]rie|show/i,'var(--t-serie)'],[/jeu|game|juego|jogo/i,'var(--t-jeu)'],[/arrêt|stop|parada/i,'var(--uni)']];
    $$('.ln-board .s').forEach(function(s){var t=$('span',s).textContent,c=C.filter(function(x){return x[0].test(t)})[0];if(c)s.style.setProperty('--k',c[1])});
    suite.push(function(){$$('.bu').forEach(function(b){var t=$('.bu-tags .b',b);if(t)b.style.setProperty('--kt',t.style.getPropertyValue('--k'))})});
    // des palettes qui se reposent quand le site réécrit le nombre
    if(H.dataset.g!=='fiche')$$('.ln-board b').forEach(function(n){palettes(n);if(io)io.observe(n);new MutationObserver(function(){if(!$('.w',n)){n.classList.remove('pl','go');palettes(n)}}).observe(n,{childList:true})});
    // la prochaine sortie : l'affiche du radar, la date et le compte à rebours en palettes
    var nh=$('#body');
    var quai=function(){$$('.nx-d,.nx-cd').forEach(palettes);var x=$('.nx-in');if(!x||x.dataset.pose)return;x.dataset.pose=1;
      // un titre long se resserre, et « Spider-Man » ne se coupe pas au trait d'union
      var nt=$('.nx-t',x),n0=nt.firstChild,ep=$('.nx-ep',x);nt.classList.toggle('long',nt.textContent.replace(ep?ep.textContent:'','').trim().length>18);if(n0)n0.nodeValue=n0.nodeValue.replace(/-/g,'\u2011');
      var p=x.parentNode.dataset.po;if(!p)return;
      var i=fait('img','nx-po');i.alt='';i.width=96;i.height=144;i.src='https://image.tmdb.org/t/p/w342'+p;x.insertBefore(i,x.firstChild)};
    if(nh){quai();new MutationObserver(quai).observe(nh,{childList:true})}
  })();

  /* ── LES FILTRES : une ligne par question, le compte de chaque type, et de quoi tout remettre ── */
  (function(){
    var fb=$('.filt-body');if(!fb)return;
    var ligne=function(nom,els,avant){var l=fait('div','fl'),c=fait('div','cs');l.appendChild(fait('span','lab')).textContent=nom;els.forEach(function(e){c.appendChild(e)});l.appendChild(c);l.dataset.n=els.length;fb.insertBefore(l,avant);return l};
    var sr=$('.srow',fb);
    $$('.sgroup',fb).forEach(function(g){var c=fait('div','cs'),b=$$('button',g);b.forEach(function(x){c.appendChild(x)});g.appendChild(c);g.classList.add('fl');g.dataset.n=b.length;if(sr&&sr.contains(g))fb.insertBefore(g,sr)});
    var mk=sr&&$('.marks',sr);if(mk){var nm=mk.firstElementChild;nm.remove();ligne(nm.textContent,[mk],sr)}
    var fin=$('#hide-done');
    if(fin&&sr&&sr.contains(fin)){
      var tout=fait('button','tout');tout.type='button';tout.textContent=T.tout;tout.hidden=true;$('.cs',ligne(T.affichage,[fin],sr)).appendChild(tout);
      tout.addEventListener('click',function(){$$('.fl button[aria-pressed]',fb).forEach(function(b){if((b.id==='hide-done')===(b.getAttribute('aria-pressed')==='true'))b.click()});var q=$('#q-clear'),c=$('#q');if(c&&c.value&&q)q.click()});
      var fc=$('#fcount'),etat=function(){var m=fc.textContent.replace(/[\s\u202f]/g,'').match(/(\d+)\/(\d+)/);tout.hidden=!m||m[1]===m[2]};if(fc){etat();new MutationObserver(etat).observe(fc,{childList:true,characterData:true,subtree:true})}}
    if(sr&&!$('button,input,select,a,.marks',sr))sr.remove();
    suite.push(function(){$$('#f-types button').forEach(function(b){if(!b.dataset.k)return;var vu={},n=$$('#timeline .bu-tags .b').filter(function(x){var i=x.closest('.bu').dataset.id;if(vu[i]||x.style.getPropertyValue('--k')!=='var(--t-'+b.dataset.k+')')return false;return vu[i]=1}).length;if(!n)return;var s=$('small',b)||b.appendChild(fait('small',''));s.textContent=n})});
  })();

  /* ── L'ITINÉRAIRE : la fenêtre du site, son total et son bouton réunis sur un billet ── */
  (function(){
    var poser=function(){var d=$('dialog.iti');if(!d||$('.iti-bil',d)||!$('.iti-go',d))return;
      var bas=fait('div','iti-bas'),bil=fait('div','iti-bil'),st=$('#ticket .t-stub span'),so=fait('span','iti-st');so.textContent=st?st.textContent:'';so.setAttribute('aria-hidden','true');
      bil.appendChild(so);bil.appendChild($('.iti-s',d));bil.appendChild($('.iti-go',d));bas.appendChild(bil);d.appendChild(bas);
      $$('.iti-g',d).forEach(function(g){var l=$('.iti-t',g),b=$$('button',g);if(l&&b.length===1&&b[0].textContent.trim()===l.textContent.trim())l.textContent=T.affichage})};
    poser();new MutationObserver(poser).observe(document.body,{childList:true});
  })();

  /* ── LE GUIDE se lit à même la page ; les autres sujets sont des boutons, leur texte s'ouvre dessous.
        `app.js` et la page réécrivent l'accroche au chargement : on part de ce qu'ils ont laissé. ── */
  (function(){
    var it=$('#intro');if(!it||!$('.keys,.cuts',it))return;
    var reps=[],IC={non:'<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>',bref:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>'};
    var guide=fait('div','guide');$$('.intro-lead,.intro-tags',it).forEach(function(n){guide.appendChild(n)});it.parentNode.insertBefore(guide,it);
    $$('.keys .key',it).sort(function(x,y){return x.classList.contains('cg-kl')-y.classList.contains('cg-kl')}).forEach(function(k){
      var h=$('.key-h',k);if(!h)return;var v=$('svg',h),d=fait('div','rp-t'),s=v?v.outerHTML:'';if(v)v.remove();var n=h.textContent.trim();h.remove();while(k.firstChild)d.appendChild(k.firstChild);reps.push([n,d,s])});
    $$('.nx-hote .cuts').forEach(function(c){var s=$('summary',c),n=$('.n',s);if(n)n.remove();var d=$('.cuts-body',c);d.classList.add('rp-t');reps.push([s.textContent.trim(),d,SV(c.classList.contains('bref')?IC.bref:IC.non)]);c.remove()});
    $$('.keys,.keys-title',it).forEach(function(n){n.remove()});
    var g=fait('div','rpg');
    reps.forEach(function(x,i){
      var b=fait('button','rpb',x[2]);b.type='button';b.appendChild(fait('span','')).textContent=x[0];b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','rp'+i);
      x[1].id='rp'+i;x[1].hidden=true;g.appendChild(b);
      b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';$$('.rpb',g).forEach(function(z,j){var u=!o&&z===b;z.setAttribute('aria-expanded',String(u));reps[j][1].hidden=!u})})});
    it.parentNode.insertBefore(g,it);reps.forEach(function(x){it.parentNode.insertBefore(x[1],it)});
  })();

  /* ── L'ACCUEIL EN LIGNE : le décor est celui de l'univers à hauteur du train ── */
  (function(){
    var gr=$('.l-grid');if(!gr||!accueil)return;
    var A=$('.lines'),dec=fait('div');dec.id='dec';dec.setAttribute('aria-hidden','true');A.insertBefore(dec,A.firstChild);
    var S=$$('.slot',gr),cur=-1,tr=fait('span','','<span></span>');tr.id='ntr';tr.setAttribute('aria-hidden','true');document.body.appendChild(tr);
    auDefil.push(function(){
      var zz=zoom(tr),y=(tr.offsetTop+tr.offsetHeight/2)*zz,n=-1,g=gr.getBoundingClientRect(),w=$('.tl-wag svg',gr);
      if(w&&!tr.firstChild.firstChild)tr.firstChild.appendChild(w.cloneNode(true));
      S.forEach(function(s,i){if(!s.hidden&&s.getBoundingClientRect().top<=y&&s.offsetHeight)n=i});
      tr.classList.toggle('on',g.top<y&&g.bottom>y);tr.style.setProperty('--x',(g.left/zz+(pc.matches?36:26))+'px');
      n=Math.max(0,n);if(n===cur||g.top>innerHeight*1.5)return;cur=n;
      var im=$('img',S[n]);if(!im)return;
      var k='d'+n,e=$('[data-k="'+k+'"]',dec);
      if(!e){e=fait('i');e.dataset.k=k;var u=im.getAttribute('src');if(!pc.matches&&S[n].href)u=u.replace('/images/m/','/images/h/');e.style.backgroundImage='url("'+u+'")';dec.appendChild(e);e.offsetWidth}
      $$('i',dec).forEach(function(x){x.classList.toggle('on',x===e)})});
    // un compteur à zéro n'apprend rien, le total suffit
    var mt=$('#metro'),zero=function(){$$('text',mt).forEach(function(t){var b=$('tspan.b',t);if(b)t.classList.toggle('vide',b.textContent.trim()==='0')})};
    if(mt){new MutationObserver(zero).observe(mt,{childList:true,subtree:true});zero()}
  })();

  /* ── LA COULEUR DE LA LIGNE : la voie se colore entre deux œuvres cochées qui se suivent, et nulle part
     ailleurs ; une coche isolée ne colore que son arrêt. Deux ères de suite se rejoignent de la même façon,
     et le véhicule n'y change rien. Chaque intervalle a son rectangle dans la découpe, réduit à rien quand
     il est gris : leur nombre ne bouge pas, et la couleur pousse de l'arrêt déjà coché vers le nouveau. ── */
  function colorer(anime){
    if(!TL||accueil)return;
    var R=[];
    $$('.rows',TL).forEach(function(r){
      var s=r._voie?$(':scope>.v-on',r):$(':scope>.fil',r);
      if(!s){if(r._voie)return;s=fait('i','fil');s.setAttribute('aria-hidden','true');r.insertBefore(s,r.firstChild)}
      var q=r.getBoundingClientRect();if(!q.height)return;
      var z=zoom(r),L=$$('[data-check]',r).map(function(c){var k=c.getBoundingClientRect();return k.height?{y:(k.top+k.height/2-q.top)/z,on:c.getAttribute('aria-checked')==='true'}:null}).filter(Boolean);
      R.push({s:s,l:L,bas:q.height/z,sec:r.closest('.era-sec')})});
    var P=R.filter(function(x){return x.l.length}),fini=P.every(function(x){return x.l.every(function(o){return o.on})});
    R.forEach(function(x){
      var L=x.l,k=P.indexOf(x),av=P[k-1],ap=P[k+1],n=L.length,t=[];
      if(n){
        // avant la première et après la dernière : l'ère voisine, et les deux bouts de la ligne quand tout est vu
        var ha=av?av.sec!==x.sec&&av.l[av.l.length-1].on:fini,hb=ap?ap.sec!==x.sec&&ap.l[0].on:fini;
        t.push(ha&&L[0].on?[0,L[0].y]:ha?[0,0]:[L[0].y,L[0].y]);
        for(var i=0;i+1<n;i++){var o=L[i],p=L[i+1];t.push(o.on&&p.on?[o.y,p.y]:p.on?[p.y,p.y]:[o.y,o.y])}
        t.push(hb&&L[n-1].on?[L[n-1].y,x.bas]:hb?[x.bas,x.bas]:[L[n-1].y,L[n-1].y])}
      x.s.classList.toggle('va',!!anime&&!calme);
      x.s.style.clipPath='polygon('+(t.map(function(e){var a=e[0].toFixed(1)+'px',b=e[1].toFixed(1)+'px';
        return '0 '+a+',100% '+a+',100% '+b+',0 '+b+',0 '+a}).join(',')||'0 0,0 0,0 0')+')'});
    jauges()}
  /* La barre du bas et le plan du haut : une case par œuvre, colorée si elle est cochée. Trois pixels au
     moins, sans quoi une coche du Dossier (550 œuvres) ne se verrait pas. */
  function jauges(){
    var B=$$('.era-sec .bu',TL).map(function(b){var c=$('[data-check]',b);return !!c&&c.getAttribute('aria-checked')==='true'}),n=B.length,t=[];
    for(var i=0;i<n;i++)if(B[i]){var d=i;while(B[i+1])i++;t.push([d,i+1])}
    var p='polygon('+(t.map(function(e){var a=(e[0]/n*100).toFixed(3)+'%',b='max('+(e[1]/n*100).toFixed(3)+'%,'+a+' + 3px)';
      return a+' 0,'+b+' 0,'+b+' 100%,'+a+' 100%,'+a+' 0'}).join(',')||'0 0,0 0,0 0')+')';
    $$('.hud #k-fill,#ln-map .lm-fill').forEach(function(e){e.style.clipPath=p})}
  if(TL&&!accueil)(function(){
    var ro=new ResizeObserver(function(){colorer()}),att=0,pl=id('ln-map');
    suite.push(function(){$$('.rows',TL).forEach(function(r){ro.observe(r)});colorer()});
    new MutationObserver(function(){if(!att)att=requestAnimationFrame(function(){att=0;colorer(1)})}).observe(TL,{subtree:true,attributes:true,attributeFilter:['aria-checked']});
    // la page redessine son plan à chaque clic
    if(pl)new MutationObserver(jauges).observe(pl,{childList:true});
  })();

  /* ── LA LIGNE : le décor de l'ère reste, les œuvres passent dessus, le train ne bouge pas ── */
  if(TL&&!accueil){
    var tr=fait('span','','<span></span>');tr.id='ntr';tr.setAttribute('aria-hidden','true');document.body.appendChild(tr);
    auDefil.push(function(){
      if(matchMedia('print').matches)return;
      var h=$('.hud .veh');if(h&&!tr.firstChild.style.backgroundImage){var bg=getComputedStyle(h).backgroundImage;if(bg!=='none')tr.firstChild.style.backgroundImage=bg}
      var zz=zoom(tr),y=(tr.offsetTop+tr.offsetHeight/2)*zz,vu=false;
      $$('.era-sec',TL).forEach(function(e){var k=e.getBoundingClientRect();if(!k.height||k.bottom<0||k.top>innerHeight)return;
        var r=$('.col.on:not([hidden]) .rows',e)||$('.rows',e),bas=$('.zdep',e)||r||$('.zbody',e);if(!bas)return;
        var q=(r||bas).getBoundingClientRect(),qt=bas.getBoundingClientRect().top,av=Math.min(1,Math.max(0,r?(innerHeight*.98-qt)/(innerHeight*.5):(innerHeight*.72-qt)/(innerHeight*.4)));
        var im=$('.stn-img',e),tx=$('.stn-txt',e),fi=r&&r.querySelector(':scope>.fil'),vo=r&&r._voie;
        if(im)im.style.setProperty('opacity',(1-.8*av).toFixed(3),'important');if(tx)tx.style.setProperty('opacity',Math.max(0,1-1.6*av).toFixed(3),'important');
        // le train se cale sur le trait, pas sur une œuvre : la première de l'ère peut rouler sur une autre voie
        var pv=vo&&vo((y-q.top)/zz);
        if(r&&q.top<y&&q.bottom>y){vu=true;var z=fi&&!vo?fi.getBoundingClientRect():null,x=pv?q.left/zz+pv.x:z?(z.left+z.width/2)/zz:q.left/zz+parseFloat(getComputedStyle(r).getPropertyValue('--rail'))/2;
          tr.style.setProperty('--x',x+'px');tr.firstChild.style.setProperty('transform','rotate('+(pv?pv.a:0)+'deg)','important')}});
      tr.classList.toggle('on',vu)});
    // à l'impression, une ère à moitié défilée sortait presque blanche ; le défilement la rend ensuite à l'écran
    addEventListener('beforeprint',function(){$$('.stn-txt',TL).forEach(function(t){t.style.removeProperty('opacity')})});
    addEventListener('afterprint',function(){dispatchEvent(new Event('scroll'))});
  }

  /* ── LA BARRE DU BAS : quatre boutons ; ce qui copie ou sort la progression est rangé sous un seul ── */
  function ranger(){
    var pa=$('.pacts');if(!pa)return;
    var iti=$('.ln-go .iti-b');
    if(!$('.sauv')){
      var sv=fait('div','sauv'),sb=fait('div','sauv-b'),hi=$('.phint');sv.hidden=true;sv.id='sauv';sv.appendChild(sb);pa.parentNode.insertBefore(sv,pa.nextSibling);
      ['export','import','import-file','reset'].forEach(function(i){var e=id(i);if(e)sb.appendChild(e)});if(hi)sv.appendChild(hi);
      var bs=fait('button','btn',SV('<path d="M5 3h11l3 3v15H5zM8 3v6h7V3M8 21v-7h8v7"/>')+T.sauver);bs.type='button';bs.setAttribute('aria-expanded','false');bs.setAttribute('aria-controls','sauv');
      bs.addEventListener('click',function(){sv.hidden=!sv.hidden;bs.setAttribute('aria-expanded',String(!sv.hidden))});pa.appendChild(bs);
      var ch=$('.hud-bar .ch')||$('.hud-bar>svg:last-child');if(ch)ch.parentNode.insertBefore(fait('span','mt',T.trajet),ch)}
    if(iti&&!$('.pacts .iti')){
      var bi=fait('button','btn iti',SV('<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/>')+T.iti);bi.type='button';bi.addEventListener('click',function(){iti.click()});pa.insertBefore(bi,pa.firstChild)}
    var sb2=$('.sauv-b');['affiche','imprime','integrer'].forEach(function(i){var e=id(i);if(e&&sb2&&!sb2.contains(e))sb2.insertBefore(e,id('reset'))})}
  ranger();addEventListener('load',function(){setTimeout(ranger,300)});

  /* ── LES TITRES : ce qui suit un deux-points ou un tiret passe entier à la ligne ── */
  (function(){
    var TT='.bu-title,#t-nm',SEP=/( [—–-] |\s?: )/;
    function couper(t){
      if($('.tseg',t))return;
      var n=[].filter.call(t.childNodes,function(x){return x.nodeType===3&&SEP.test(x.nodeValue)})[0];if(!n)return;
      var m=n.nodeValue.split(SEP),f=document.createDocumentFragment();
      for(var i=0;i<m.length;i+=2){var s=fait('span','tseg'),sep=m[i+1]||'';s.textContent=m[i].trim();
        if(sep){if(/:/.test(sep))s.textContent+=(/^\s/.test(sep)?'\u00a0:':':');else s.appendChild(fait('span','tsep','\u00a0'+sep.trim()))}
        f.appendChild(s);if(sep)f.appendChild(document.createTextNode(' '))}
      t.replaceChild(f,n)}
    function mesurer(){var l=$$(TT).filter(function(t){return $('.tsep',t)});l.forEach(function(t){t.classList.remove('brk')});
      var r=l.map(function(t){var s=$$('.tseg',t);return s[0].getBoundingClientRect().bottom<=s[1].getBoundingClientRect().top+4});l.forEach(function(t,i){t.classList.toggle('brk',r[i])})}
    function titres(){$$(TT).forEach(couper);mesurer()}
    suite.push(titres);document.fonts&&document.fonts.ready.then(mesurer);
    var tn=id('t-nm');if(tn)new MutationObserver(titres).observe(tn,{childList:true});
  })();

  /* ── LES PAGES À PLUSIEURS LIGNES : les départs en affiches, les correspondances au bout de la voie ── */
  (function(){
    // la hauteur des filtres collés change avec les polices et la largeur : on la suit
    var sv=$('.sieve'),haut=function(){H.style.setProperty('--hb',(getComputedStyle(sv).position==='sticky'?sv.offsetHeight:0)+'px')};
    if(sv&&$('.ztabs')){haut();new ResizeObserver(haut).observe(sv);addEventListener('resize',haut);addEventListener('load',haut)}
    suite.push(function(){
      $$('.zone-sec').forEach(function(z){
        var vues=[],cols=$$('.cols>.col',z);
        $$('.dep',z).forEach(function(d){
          if($('.dep-im',d))return;
          // l'affiche d'une ligne : sa première œuvre incontournable, et jamais deux fois la même
          var c=cols[+d.dataset.dep],l=c?$$('.bu:has(.lv.must) .bu-fig img',c).concat($$('.bu .bu-fig img',c)).map(function(i){return i.getAttribute('src').replace(/\/images\/[pm]\//,'/images/')}):[];
          var u=l.filter(function(s){return vues.indexOf(s)<0})[0]||l[0];
          var im=fait('span','dep-im'),tx=fait('span','dep-tx'),inf=fait('span','dep-inf');im.setAttribute('aria-hidden','true');
          if(u){vues.push(u);im.style.setProperty('--im','url("'+u+'")')}
          d.insertBefore(im,d.firstChild);tx.appendChild($('.dep-nm',d));['.dep-dir','.dep-n'].forEach(function(s){var e=$(s,d);if(e)inf.appendChild(e)});tx.appendChild(inf);d.insertBefore(tx,$('.dep-bar',d))})});
      $$('.fl-go').forEach(function(b){[].slice.call(b.childNodes).forEach(function(n){if(n.nodeType===3&&n.nodeValue.trim()){var s=fait('span','fl-nm');s.textContent=n.nodeValue;b.replaceChild(s,n)}})})});
    // la ligne qu'on vient d'afficher se mesure une fois visible
    document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-tab],[data-dep],[data-go],.nt-code'))setTimeout(demander,30)});
  })();

  // Marvel : la voie des autres univers. La ligne quitte la Terre-616 à 45°, roule à côté, et y revient ;
  // un panneau le dit à chaque aiguillage. Le train suit le tracé, jamais la première œuvre de l'ère.
  (function(){
    if(!TL||!$('.era-sec.seg .stn-k .emb,.bu.dev',TL)||!$('.bu.dev',TL)||H.dataset.g!=='mcu')return;
    H.classList.add('multi');
    var IC={va:'<path d="M5 2v5l13 13M18 10v10H8"/>',autre:'<path d="M12 3v17M5 13l7 7 7-7"/>',retour:'<path d="M19 2v5L6 20M6 10v10h10"/>'};
    var IC_K={va:IC.va,reste:IC.autre,change:IC.autre,retour:IC.retour};
    var DIT={va:T.va,reste:T.reste,change:T.change,retour:T.revient};
    function panneau(k,nom){var p=fait('div','aig-p '+k,'<span class="ai">'+SV(IC_K[k])+'</span>'),t=fait('span','at');
      t.appendChild(fait('small','')).textContent=DIT[k];t.appendChild(fait('b','')).textContent=nom;p.appendChild(t);return p}
    function vus(r){return [].filter.call(r.children,function(b){return b.classList.contains('bu')&&!b.hidden})}
    function terre(b){var d=b&&b.classList.contains('dev')&&$('.dim',b);if(!d)return'';
      // la lettre distingue les deux versions d'une même Terre (10005A, 10005A/B, 10005B) : pour qui regarde, c'est le même univers
      return d.textContent.trim().replace(/(\d)[A-Z](\/[A-Z])*$/,'$1')}
    $$('.era-sec.seg .stn-k .emb',TL).forEach(function(e){var h=fait('span','hors');h.textContent=T.hors;e.parentNode.insertBefore(h,e.nextSibling)});

    // les panneaux, refaits quand les filtres changent ce qui est affiché
    var signe='';
    function aiguiller(){
      var R=$$('.era-sec:not([hidden]) .rows',TL).map(function(r){return {r:r,v:vus(r)}}).filter(function(x){return x.v.length});
      var s=R.map(function(x){return x.v.map(function(b){return b.id}).join()}).join('|');if(s===signe)return;signe=s;
      $$('.aig-p',TL).forEach(function(p){p.remove()});
      var av='';
      R.forEach(function(x,i){
        var debut=av;x.r._deb=!!av;
        x.v.forEach(function(b,j){var t=terre(b);
          if(t!==av||(j===0&&t))x.r.insertBefore(t?panneau(!av?'va':j===0?'reste':'change',t):panneau('retour',T.t616),b);av=t});
        // une ère qui finit ailleurs ne rejoint la ligne que si la suivante y roule
        if(av&&!(R[i+1]&&terre(R[i+1].v[0]))){x.v[x.v.length-1].after(panneau('retour',T.t616));av=''}
        var aig=!!(debut||$('.aig-p',x.r));x.r.classList.toggle('aig',aig);
        if(!aig){x.r._voie=null;$$('.v-tr',x.r).forEach(function(n){n.remove()})}
        else{var f=$(':scope>.fil',x.r);if(f)f.remove();tracer(x.r);ro.observe(x.r)}});
      colorer();defil();
    }
    var ro=new ResizeObserver(function(l){l.forEach(function(e){if(e.target.classList.contains('aig'))tracer(e.target)});colorer();defil()});

    // le tracé d'une ère : [x, y, hors de la ligne]
    function tracer(r){
      var cs=getComputedStyle(r),x0=parseFloat(cs.getPropertyValue('--rail'))/2,off=parseFloat(cs.getPropertyValue('--off')),H=r.offsetHeight,d=r._deb,P=[[d?x0+off:x0,0]],T=[];
      $$('.aig-p',r).forEach(function(p){var va=p.classList.contains('va'),re=p.classList.contains('retour');if(!va&&!re)return;
        var c=p.offsetTop+p.offsetHeight/2,a=c-off/2,z=c+off/2;P.push([P[P.length-1][0],a],[va?x0+off:x0,z])});
      P.push([P[P.length-1][0],H]);
      // chaque tronçon a sa couleur : la ligne, ou la voie des autres univers (diagonales comprises)
      for(var i=1;i<P.length;i++){var h=P[i][0]>x0||P[i-1][0]>x0,q=T[T.length-1];if(!q||q.h!==h)T.push(q={h:h,d:'M'+P[i-1][0]+' '+P[i-1][1]});q.d+=' L'+P[i][0]+' '+P[i][1]}
      T.sort(function(a,b){return a.h-b.h});
      var s='<svg width="'+(x0+off+12)+'" height="'+H+'" aria-hidden="true">'+T.map(function(t){return '<path class="'+(t.h?'h':'l')+'" d="'+t.d+'"/>'}).join('')+'</svg>';
      $$(':scope>.v-tr',r).forEach(function(n){n.remove()});
      var fond=fait('i','v-tr',s),plein=fait('i','v-tr v-on',s);fond.setAttribute('aria-hidden','true');plein.setAttribute('aria-hidden','true');
      r.insertBefore(plein,r.firstChild);r.insertBefore(fond,plein);
      r._voie=function(y){
        var k=1,yy=Math.min(H,Math.max(0,y));while(k<P.length-1&&P[k][1]<yy)k++;
        var a=P[k-1],b=P[k],u=b[1]>a[1]?(yy-a[1])/(b[1]-a[1]):0;
        return {x:a[0]+(b[0]-a[0])*u,a:b[0]>a[0]?-45:b[0]<a[0]?45:0}};
    }
    suite.push(aiguiller);
    var prevu=0;new MutationObserver(function(l){if(!prevu&&l.some(function(m){return m.target.classList.contains('bu')||m.target.classList.contains('era-sec')}))prevu=requestAnimationFrame(function(){prevu=0;aiguiller()})}).observe(TL,{subtree:true,attributes:true,attributeFilter:['hidden']});
  })();

  // L'écran d'arrivée : seulement là où l'on choisit entre découvrir et revoir, parce que ce choix-là évite un spoil.
  (function(){
    var ask=id('ask');if(!ask||!$('[data-parcours=rewatch],[data-parcours=replay]',ask))return;
    var DIT=T.ask;
    var nm=$('.ln-head .nm'),bg=$('.ln-bg'),ab=$('.ask-b',ask),q=$('#ask-t',ask),B=$$('button',ab);
    var im=fait('div','ask-im'),dans=fait('div','ask-in');im.setAttribute('aria-hidden','true');
    var src=bg&&getComputedStyle(bg).backgroundImage;if(!src||src==='none'){var i0=bg&&$('img',bg);src=i0?'url("'+(i0.currentSrc||i0.src)+'")':'none'}
    im.style.setProperty('--im',src);
    if(nm){var tg=fait('span','ask-u');tg.textContent=nm.textContent.trim();dans.appendChild(tg)}
    dans.appendChild(q);
    var pl=fait('div','ask-pl');pl.setAttribute('aria-hidden','true');dans.appendChild(pl);
    B.forEach(function(b,i){var n=b.textContent.trim(),d=DIT[b.dataset.parcours];b.textContent='';
      b.appendChild(fait('span','vn',T.voie+'<b>'+(i+1)+'</b>'));var t=fait('span','vt');t.appendChild(fait('span','v1')).textContent=n;
      if(d){t.appendChild(fait('span','v2')).textContent=d[1];var s=fait('span','v3');s.textContent=d[0];t.appendChild(s)}b.appendChild(t)});
    dans.appendChild(ab);
    dans.appendChild(fait('p','ask-n')).textContent=T.plusTard;
    ask.textContent='';ask.appendChild(im);ask.appendChild(dans);

    // le tronc se sépare en autant de voies ; celle qu'on vise s'allume, le train la prend au clic
    var NS='http://www.w3.org/2000/svg',W=0,D=[];
    function plan(){
      if(!ask.open)return;var r=pl.getBoundingClientRect();if(!r.width){W=0;return}W=r.width;var H=r.height,c=W/2;
      D=B.map(function(b){var z=b.getBoundingClientRect(),x=z.left+z.width/2-r.left,s=x<c-2?-1:x>c+2?1:0,k=16,m=H*.5;return s?'M'+c+' 0 V'+(m-k)+' L'+(c+s*k)+' '+m+' H'+(x-s*k)+' L'+x+' '+(m+k)+' V'+H:'M'+c+' 0 V'+H});
      pl.innerHTML='<svg width="'+W+'" height="'+H+'">'+D.map(function(d){return '<path d="'+d+'"/>'}).join('')+'<path class="on" d=""/></svg><span class="ask-tr"><span></span></span>';
      var h=$('.hud .veh'),v=h&&getComputedStyle(h).backgroundImage;if(v&&v!=='none')$('.ask-tr span',pl).style.setProperty('--im',v);
      $('.ask-tr',pl).style.setProperty('--d','path("'+(D[1]||D[0])+'")')}
    function viser(b){var o=$('.on',pl);if(o)o.setAttribute('d',b?D[B.indexOf(b)]:'')}
    B.forEach(function(b){b.addEventListener('pointerenter',function(){viser(b)});b.addEventListener('focus',function(){viser(b)});b.addEventListener('pointerleave',function(){viser(null)});b.addEventListener('blur',function(){viser(null)})});
    var part=0;
    ask.addEventListener('click',function(e){var b=e.target.closest('[data-parcours]');if(!b)return;
      if(part||calme||!W){part=0;return}
      e.stopPropagation();e.preventDefault();viser(b);var t=$('.ask-tr',pl);t.style.setProperty('--d','path("'+D[B.indexOf(b)]+'")');ask.classList.add('part');
      // un second clic part tout de suite
      part=1;setTimeout(function(){if(part&&ask.open)b.click()},520)});
    ask.addEventListener('close',function(){part=0;ask.classList.remove('part')});
    new MutationObserver(function(){if(ask.open)requestAnimationFrame(plan)}).observe(ask,{attributes:true,attributeFilter:['open']});
    addEventListener('resize',plan);document.fonts&&document.fonts.ready.then(plan);
    plan();
  })();

  refaire();
})();
