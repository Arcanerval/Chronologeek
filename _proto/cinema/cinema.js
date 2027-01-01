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
      court:{vf:'Seulement en français',vus:'Masquer mes terminés',vo:'Titres originaux',sp:'Cacher les synopsis',bs:'Cacher les bandes spoilers',flou:'Flouter les affiches',cp:'Sans vignettes',txt:'Texte plus grand',ctr:'Contraste renforcé',arrivee:'Sans intro à l’accueil',calme:'Sans animations',droit:'Toujours vertical'},
      vues:{u:'Mes univers',pf:'Mes plateformes',cs:'Mes consoles'},pays:'Mon pays',retour:'Retour aux réglages',tous:'Tous',choisir:'Choisir',masquer:'masquer',
      favori:['favori','favoris'],masque:['masqué','masqués'],medias:'Médias affichés',niveau:'Niveau',contenu:'Contenu',spoil:'Anti-spoil',
      va:'Vous quittez la Terre-616',reste:'Toujours hors de la Terre-616',change:'Changement d’univers',revient:'Vous revenez sur la',t616:'Terre-616',hors:'Hors de la Terre-616',
      dc:{va:'Vous quittez la Terre-1',revient:'Vous revenez sur la',t616:'Terre-1'},
      prime:{va:'Vous quittez la chronologie Prime',revient:'Vous revenez sur la',t616:'Chronologie Prime'},
      lore:{sans:'Sans spoil',mineur:'Spoils mineurs',majeur:'Spoils majeurs',medias:'Autres médias'}},
    en:{affichage:'Display',tout:'Show everything',trajet:'My journey',sauver:'Save',iti:'Itinerary',
      court:{vf:'In French only',vus:'Hide what I finished',vo:'Original titles',sp:'Hide synopses',bs:'Hide spoiler banners',flou:'Blur posters',cp:'No thumbnails',txt:'Larger text',ctr:'High contrast',arrivee:'No home intro',calme:'No animations',droit:'Always portrait'},
      vues:{u:'My universes',pf:'My platforms',cs:'My consoles'},pays:'My country',retour:'Back to settings',tous:'All',choisir:'Choose',masquer:'hide',
      favori:['favorite','favorites'],masque:['hidden','hidden'],medias:'Media shown',niveau:'Level',contenu:'Content',spoil:'Anti-spoiler',
      va:'You are leaving Earth-616',reste:'Still away from Earth-616',change:'Change of universe',revient:'You are back on',t616:'Earth-616',hors:'Away from Earth-616',
      dc:{va:'You are leaving Earth-1',revient:'You are back on',t616:'Earth-1'},
      prime:{va:'You are leaving the Prime timeline',revient:'You are back in the',t616:'Prime timeline'},
      lore:{sans:'No spoilers',mineur:'Minor spoilers',majeur:'Major spoilers',medias:'Other media'}},
    es:{affichage:'Vista',tout:'Mostrar todo',trajet:'Mi trayecto',sauver:'Guardar',iti:'Itinerario',
      court:{vf:'Solo en español',vus:'Ocultar lo terminado',vo:'Títulos en español',sp:'Ocultar sinopsis',bs:'Ocultar avisos de spoilers',flou:'Difuminar pósteres',cp:'Sin miniaturas',txt:'Texto más grande',ctr:'Alto contraste',arrivee:'Sin intro en el inicio',calme:'Sin animaciones',droit:'Siempre en vertical'},
      vues:{u:'Mis universos',pf:'Mis plataformas',cs:'Mis consolas'},pays:'Mi país',retour:'Volver a los ajustes',tous:'Todos',choisir:'Elegir',masquer:'ocultar',
      favori:['favorito','favoritos'],masque:['oculto','ocultos'],medias:'Obras mostradas',niveau:'Nivel',contenu:'Contenido',spoil:'Antispoilers',
      va:'Sales de la Tierra-616',reste:'Sigues fuera de la Tierra-616',change:'Cambio de universo',revient:'Vuelves a la',t616:'Tierra-616',hors:'Fuera de la Tierra-616',
      dc:{va:'Sales de la Tierra-1',revient:'Vuelves a la',t616:'Tierra-1'},
      prime:{va:'Sales de la línea temporal Prime',revient:'Vuelves a la',t616:'Línea temporal Prime'},
      lore:{sans:'Sin spoilers',mineur:'Spoilers menores',majeur:'Spoilers mayores',medias:'Otras obras'}},
    pt:{affichage:'Exibição',tout:'Mostrar tudo',trajet:'Meu trajeto',sauver:'Salvar',iti:'Itinerário',
      court:{vf:'Só em português',vus:'Ocultar o que concluí',vo:'Títulos em português',sp:'Ocultar sinopses',bs:'Ocultar avisos de spoiler',flou:'Desfocar pôsteres',cp:'Sem miniaturas',txt:'Texto maior',ctr:'Alto contraste',arrivee:'Sem intro no início',calme:'Sem animações',droit:'Sempre na vertical'},
      vues:{u:'Meus universos',pf:'Minhas plataformas',cs:'Meus consoles'},pays:'Meu país',retour:'Voltar às configurações',tous:'Todos',choisir:'Escolher',masquer:'ocultar',
      favori:['favorito','favoritos'],masque:['oculto','ocultos'],medias:'Obras exibidas',niveau:'Nível',contenu:'Conteúdo',spoil:'Antispoiler',
      va:'Você está saindo da Terra-616',reste:'Ainda fora da Terra-616',change:'Mudança de universo',revient:'Você está de volta à',t616:'Terra-616',hors:'Fora da Terra-616',
      dc:{va:'Você está saindo da Terra-1',revient:'Você está de volta à',t616:'Terra-1'},
      prime:{va:'Você está saindo da linha temporal Prime',revient:'Você está de volta à',t616:'Linha temporal Prime'},
      lore:{sans:'Sem spoilers',mineur:'Spoilers leves',majeur:'Spoilers pesados',medias:'Outras obras'}}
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
      return}
    $$('.bu-fig img').forEach(function(i){apres(i,grande)})}
  function grande(i){
      var u=i.getAttribute('src'),o=u&&u.replace(/\/images\/[pm]\//,'/images/');if(i.hasAttribute('srcset'))i.removeAttribute('srcset');
      if(o&&o!==u){i.onerror=function(){i.onerror=null;i.src=u};i.src=o}}

  /* ── LES IMAGES D'AVANCE : la page chargée, celles du menu, puis six écrans de timeline, trois à la fois.
        Le navigateur n'attend sinon que l'approche de l'image : en connexion moyenne, le texte arrivait seul. ── */
  (function(){
    var cx=navigator.connection||{};if(cx.saveData||/2g/.test(cx.effectiveType||''))return;
    var file=$$('#ndx img'),vol=0,pret=false,att=0;
    function lance(){while(vol<3&&file.length)(function(i){
      if(i.loading!=='lazy'||i.complete&&i.naturalWidth)return;
      var fini=false,fin=function(){if(!fini){fini=true;vol--;lance()}};vol++;
      i.addEventListener('load',fin,{once:true});i.addEventListener('error',fin,{once:true});i.fetchPriority='low';i.loading='eager'})(file.shift())}
    function plus(){att=0;if(!pret)return;var h=innerHeight;
      $$('.bu-fig img[loading=lazy],.stn-img img[loading=lazy],.tl-img img[loading=lazy]').forEach(function(i){
        if(file.indexOf(i)>-1||!i.offsetParent)return;var t=i.getBoundingClientRect().top;if(t>-h&&t<h*6)file.push(i)});lance()}
    function demande(){if(!att)att=setTimeout(plus,250)}
    auDefil.push(demande);suite.push(demande);
    var go=function(){setTimeout(function(){pret=true;plus()},300)};document.readyState==='complete'?go():addEventListener('load',go)
  })();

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
    d.addEventListener('click',function(e){var a=e.target.closest('a[href="#"],[data-reglages],[data-badges]');if(a){if(a.tagName==='A')e.preventDefault();fermer()}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!d.hidden){fermer();par.focus()}});
    hd.addEventListener('focusout',function(e){if(!d.hidden&&e.relatedTarget&&!hd.contains(e.relatedTarget))fermer()});
    pc.addEventListener('change',fermer);
    // en descendant, on ne garde que la timeline ; tant que le premier écran est là, le bandeau du bas attend.
    // Seul le sens du défilement décide : un clic laissait le focus dans le bandeau, et il ne partait plus.
    // `der` suit le point le plus haut (bandeau montré) ou le plus bas (caché) : un sursaut de 24 px ne le rappelle pas.
    var der=scrollY,cache=false,hero=$('.ln-hero')||$('.tete')||$('.av-hero');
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
      var ban=fait('div','rg-ban');ban.setAttribute('aria-hidden','true');ban.style.setProperty('--im','url("'+moi.img.replace(/\/images\/[mn]\//,'/images/')+'")');$('.rg-in',dlg).insertBefore(ban,$('.rg-in',dlg).firstChild);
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
        rang(T.medias,'t',[ch('t')]);rang(T.niveau,'n',[ch('n')]);rang(T.contenu,'c',sw(['vf','vus','vo']));rang(T.spoil,'sp',sw(['sp','bs','flou']));rang(T.affichage,'a',sw(['cp','txt','ctr','arrivee','calme','droit']));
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
  function palettes(n,fixe){if(n.classList.contains('pl')&&$('.w',n))return;var t=n.textContent.trim(),i=0;if(!t)return;n.setAttribute('aria-label',t);n.classList.add('pl');n.textContent='';
    t.split(/\s+/).forEach(function(m,k){if(k)n.appendChild(document.createTextNode(' '));var w=fait('span','w');Array.from(m).forEach(function(c){var e=fait('i');e.textContent=c;if(/['’.:!,\-\u2011\/–~]/.test(c))e.className='pt';else if(/[mw]/i.test(c))e.className='lg';e.style.setProperty('--i',i++);w.appendChild(e)});n.appendChild(w)});if(!fixe&&!calme&&io)io.observe(n)}
  if(TL)suite.push(function(){$$('.bu-time>.d,.bu-meta>.dur').forEach(palettes)});
  // le récap de l'année arrive après coup, sous le duo de l'accueil
  if(accueil&&id('main')){var rc=function(){$$('#recap .rc-n b').forEach(palettes)};rc();new MutationObserver(rc).observe(id('main'),{childList:true})}

  /* ── LE HAUT DE PAGE ── */
  if(window.CIN_T){document.fonts&&document.fonts.ready.then(CIN_T);addEventListener('resize',CIN_T)}
  (function(){
    // chaque œuvre prend la couleur de son badge ; les chiffres du tableau ont la leur dans le HTML (`CHIFFRES`, cinema.mjs)
    suite.push(function(){$$('.bu').forEach(function(b){var t=$('.bu-tags .b',b);if(t)b.style.setProperty('--kt',t.style.getPropertyValue('--k'))})});
    // la prochaine sortie : l'affiche du radar, la date et le compte à rebours en palettes
    var nh=$('#body');
    var quai=function(){$$('.nx-d,.nx-cd').forEach(palettes);var x=$('.nx-in');if(!x||x.dataset.pose)return;x.dataset.pose=1;
      // un titre long se resserre, et « Spider-Man » ne se coupe pas au trait d'union
      var nt=$('.nx-t',x),n0=nt.firstChild,ep=$('.nx-ep',x);nt.classList.toggle('long',nt.textContent.replace(ep?ep.textContent:'','').trim().length>18);if(n0)n0.nodeValue=n0.nodeValue.replace(/-/g,'\u2011');
      var p=x.parentNode.dataset.po;if(!p)return;
      var i=fait('img','nx-po');i.alt='';i.width=96;i.height=144;i.src=/^\/images\//.test(p)?p:'https://image.tmdb.org/t/p/w342'+p;x.insertBefore(i,x.firstChild)};
    if(nh){quai();new MutationObserver(quai).observe(nh,{childList:true})}
  })();

  /* ── LES FILTRES : une ligne par question, le compte de chaque type, et de quoi tout remettre ── */
  (function(){
    var fb=$('.filt-body');if(!fb)return;
    var ligne=function(nom,els,avant){var l=fait('div','fl'),c=fait('div','cs');l.appendChild(fait('span','lab')).textContent=nom;els.forEach(function(e){c.appendChild(e)});l.appendChild(c);l.dataset.n=els.length;fb.insertBefore(l,avant);return l};
    var sr=$('.srow',fb);
    $$('.sgroup',fb).forEach(function(g){var c=fait('div','cs');g.appendChild(c);g.classList.add('fl');
      // À venir pose ses boutons à l'arrivée du radar, après ce rangement
      // et les branches arrivent dans deux boîtes (.obr, .onc) : laissées là, chacune prend une case de la grille
      var range=function(){$$('button',g).forEach(function(x){if(!c.contains(x))c.appendChild(x)});$$('.obr,.onc',g).forEach(function(x){x.style.setProperty('display','none','important')});g.dataset.n=c.children.length};range();new MutationObserver(range).observe(g,{childList:true,subtree:true});if(sr&&sr.contains(g))fb.insertBefore(g,sr)});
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
    var reps=[],IC={non:'<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>',bref:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',faq:'<path d="M4 4h16v12h-9l-5 4v-4H4z"/><path d="M10 8.2a2 2 0 1 1 2.6 1.9c-.4.2-.6.5-.6.9M12 13.2h.01"/>'};
    var guide=fait('div','guide');$$('.intro-lead,.intro-tags',it).forEach(function(n){guide.appendChild(n)});it.parentNode.insertBefore(guide,it);
    $$('.keys .key',it).sort(function(x,y){return x.classList.contains('cg-kl')-y.classList.contains('cg-kl')}).forEach(function(k){
      var h=$('.key-h',k);if(!h)return;if(k.classList.contains('fsp')){k.remove();return}var v=$('svg',h),d=fait('div','rp-t'),s=v?v.outerHTML:'';if(v)v.remove();var n=h.textContent.trim();h.remove();while(k.firstChild)d.appendChild(k.firstChild);reps.push([n,d,s])});
    $$('.nx-hote .cuts').forEach(function(c){var q=c.classList.contains('faq-u');
      var s=$('summary',c),n=$('.n',s);if(n)n.remove();var d=$('.cuts-body',c);d.classList.add('rp-t');reps.push([s.textContent.trim(),d,SV(q?IC.faq:c.classList.contains('bref')?IC.bref:IC.non),q]);c.remove()});
    $$('.keys,.keys-title',it).forEach(function(n){n.remove()});
    var g=fait('div','rpg');
    reps.forEach(function(x,i){
      var b=fait('button','rpb',x[2]);b.type='button';b.appendChild(fait('span','')).textContent=x[0];if(x[3]){b.appendChild(fait('small','')).textContent='Spoilers';b.classList.add('fsp');x[1].classList.add('fsp')}b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','rp'+i);
      x[1].id='rp'+i;x[1].hidden=true;g.appendChild(b);
      b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';$$('.rpb',g).forEach(function(z,j){var u=!o&&z===b;z.setAttribute('aria-expanded',String(u));reps[j][1].hidden=!u})})});
    it.parentNode.insertBefore(g,it);reps.forEach(function(x){it.parentNode.insertBefore(x[1],it)});
  })();

  /* ── LA CASE À HAUTEUR DU TITRE : une œuvre à sous-liste est haute, son arrêt reste en face de son titre ── */
  if(TL&&!accueil&&'ResizeObserver' in window)(function(){
    var ro=new ResizeObserver(function(l){l.forEach(function(e){caler(e.target)});colorer()});
    function caler(h){var b=h.closest('.bu'),c=b&&$('.bu-card',b),s=b&&$('.bu-side',b);if(!c||!s||!h.offsetHeight)return;
      b.style.setProperty('--tete',(c.offsetTop-s.offsetTop+h.offsetTop+h.offsetHeight/2)+'px')}
    suite.push(function(){$$('.bu-card>.bu-sub',TL).forEach(function(s){var h=$('.bu-head',s.parentNode);if(h)ro.observe(h)})});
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
      var ch=$('.hud-bar .ch')||$('.hud-bar>svg:last-child');if(ch&&!$('.hud-bar .mt'))ch.parentNode.insertBefore(fait('span','mt',T.trajet),ch)}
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
          var u=d.dataset.im||l.filter(function(s){return vues.indexOf(s)<0})[0]||l[0];
          var im=fait('span','dep-im'),tx=fait('span','dep-tx'),inf=fait('span','dep-inf');im.setAttribute('aria-hidden','true');
          if(u){vues.push(u);im.style.setProperty('--im','url("'+u+'")')}
          d.insertBefore(im,d.firstChild);tx.appendChild($('.dep-nm',d));['.dep-dir','.dep-n'].forEach(function(s){var e=$(s,d);if(e)inf.appendChild(e)});tx.appendChild(inf);d.insertBefore(tx,$('.dep-bar',d))})});
      $$('.fl-go').forEach(function(b){[].slice.call(b.childNodes).forEach(function(n){if(n.nodeType===3&&n.nodeValue.trim()){var s=fait('span','fl-nm');s.textContent=n.nodeValue;b.replaceChild(s,n)}})})});
    // la ligne qu'on vient d'afficher se mesure une fois visible
    document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-tab],[data-dep],[data-go],.nt-code'))setTimeout(demander,30)});
  })();

  // Les bandeaux d'histoire (lore.mjs) : un panneau court, son texte replié dessous. Ni coche, ni décompte.
  // Ceux de Star Trek et de Zelda (`.bn`) et de DC (`.crisis-spoil`, `.sep`) sont dans leur page : même dessin, même texte.
  (function(){
    if(!TL)return;
    var M=document.body.dataset.parcours||'first',P=[],W=T.lore,CL={sans:'free',mineur:'minor',majeur:'major'};
    // n : niveau, q : la petite ligne, e : le titre, d : l'œuvre dévoilée
    function batir(n,q,e,d){
      var x=fait('details','lore '+CL[n],'<summary><span class="lo-i">'+SV('<path d="M12 3v17M5 13l7 7 7-7"/>')+'</span><span class="lo-t"></span></summary><div class="lo-b"></div>'),t=$('.lo-t',x);
      if(q)t.appendChild(fait('small','')).textContent=q;
      t.appendChild(fait('b','')).textContent=e;
      var k=t.appendChild(fait('span','lo-k','<strong>'+W[n]+'</strong>\u00a0'+SV('<path d="m6 9 6 6 6-6"/>')));if(d)k.childNodes[1].nodeValue=' '+d+'\u00a0';
      return x}
    function poser(){
      (window.CG_LORE||[]).forEach(function(x,i){
        var b=x.a[M]&&id(x.a[M]);if(!b||(P[i]&&P[i].isConnected))return;
        var d=P[i]=batir(x.n,x.q,x.e,x.d),z=$('.lo-b',d);
        x.t.forEach(function(p){z.appendChild(fait('p','')).textContent=p});
        if(x.m){z.appendChild(fait('h4','')).textContent=W.medias;var ul=z.appendChild(fait('ul',''));
          x.m.forEach(function(m){var li=ul.appendChild(fait('li','')),e=m[1]?li.appendChild(fait('a','')):li;e.textContent=m[0];if(m[1])e.href=m[1]})}
        b.parentNode.insertBefore(d,b)});
      $$('details.bn',TL).forEach(function(o){
        var c=o.classList,sans=c.contains('plain'),j=$(sans?'.bn-k':'.bn-d',o).textContent,l=(window.CG_LORE_Q||{})[j]||{},d=batir(sans?'sans':c.contains('major')?'majeur':'mineur',l.q,j,l.d),z=$('.lo-b',d);
        $$('.bn-body>p',o).forEach(function(p){if(FR)p.textContent=p.textContent.replace(/« /g,'«\u00a0').replace(/ (?=[»:;?!])/g,'\u00a0');z.appendChild(p)});if(o.id)d.id=o.id;if(c.contains('col-bn'))d.classList.add('seul');P.push(d);o.replaceWith(d);
        // le bandeau qui ouvre une autre chronologie en est aussi l'aiguillage
        var dm=l.v&&$('.bu.dev .dim',TL);
        if(dm){d.classList.add('voie');$('.lo-i svg',d).innerHTML='<path d="M5 2v5l13 13M18 10v10H8"/>';$('.lo-t b',d).textContent=dm.textContent;
          $('.lo-t',d).insertBefore(fait('small',''),$('.lo-t b',d)).textContent=T.prime.va}});
      $$('details.crisis-spoil',TL).forEach(function(o){
        var d=batir('majeur','',$('summary',o).textContent.replace(/^[^\p{L}]+/u,'').split(/ — |: /)[0].trim()),p=$('.lo-b',d).appendChild(fait('p',''));
        $$('.crisis-spoil-content',o).forEach(function(c){while(c.firstChild)p.appendChild(c.firstChild)});d.classList.add('seul');o.replaceWith(d)});
      // « Plus de retour en arrière » : un conseil, pas une histoire ; ouvert d'office, sinon on le rate
      $$('.sep-row>.sep',TL).forEach(function(o){
        var d=batir('sans',$('.d',o).textContent,$('.t',o).textContent),p=$('p',o);
        // New 52, Tomorrowverse (DC Animation) : rien à déplier, le nom et les années suffisent
        if(!p){var n=fait('div','lore free'),s=n.appendChild(fait('div','lo-s'));$('.lo-k',d).remove();[].slice.call($('summary',d).childNodes).forEach(function(x){s.appendChild(x)});o.replaceWith(n);return}
        $('.lo-b',d).appendChild(p);d.open=true;o.replaceWith(d)});
      trier()}
    // une recherche ne garde que les œuvres trouvées ; une ère vidée emporte ses bandeaux avec elle
    function trier(){var q=id('q'),c=!!(q&&q.value.trim());P.forEach(function(d){if(!d)return;
      // un aiguillage sans œuvre au bout ne mène nulle part
      var h=c||(d.classList.contains('voie')&&!$('.bu.dev:not([hidden])',TL));if(d.hidden!==h)d.hidden=h})}
    suite.push(poser);
    new MutationObserver(trier).observe(TL,{subtree:true,attributes:true,attributeFilter:['hidden']});
  })();

  // Marvel, Star Trek (Kelvin) et l'Arrowverse de DC : la voie des autres univers. La ligne quitte la Terre-616 à 45°, roule à côté, et y revient ;
  // un panneau le dit à chaque aiguillage. Le train suit le tracé, jamais la première œuvre de l'ère.
  (function(){
    // DC : chaque colonne est une ligne à elle seule ; celles des Elseworlds (`data-libre`) n'ont pas de Terre où revenir
    var DC=H.dataset.g==='dc';
    if(!TL||!$(DC?'.bu.dev,.rows[data-libre]':'.bu.dev',TL))return;
    var ST=H.dataset.g==='startrek',N=ST?T.prime:DC?T.dc:T;if(!ST&&!DC&&H.dataset.g!=='mcu')return;
    if(!ST&&!DC)H.classList.add('multi');
    var IC={va:'<path d="M5 2v5l13 13M18 10v10H8"/>',autre:'<path d="M12 3v17M5 13l7 7 7-7"/>',retour:'<path d="M19 2v5L6 20M6 10v10h10"/>'};
    var IC_K={va:IC.va,reste:IC.autre,change:IC.autre,retour:IC.retour};
    var DIT={va:N.va,reste:T.reste,change:T.change,retour:N.revient};
    function panneau(k,nom){var p=fait('div','aig-p '+k,'<span class="ai">'+SV(IC_K[k])+'</span>'),t=fait('span','at');
      t.appendChild(fait('small','')).textContent=DIT[k];t.appendChild(fait('b','')).textContent=nom;p.appendChild(t);return p}
    function vus(r){return [].filter.call(r.children,function(b){return b.classList.contains('bu')&&!b.hidden})}
    function terre(b){var d=b&&b.classList.contains('dev')&&$('.dim',b);if(!d)return'';
      // la lettre distingue les deux versions d'une même Terre (10005A, 10005A/B, 10005B) : pour qui regarde, c'est le même univers
      return d.textContent.trim().replace(/(\d)[A-Z](\/[A-Z])*$/,'$1')}
    $$('.era-sec.seg .stn-k .emb',TL).forEach(function(e){var h=fait('span','hors');h.textContent=T.hors;e.parentNode.insertBefore(h,e.nextSibling)});

    // le bandeau d'histoire qui sert d'aiguillage, s'il est affiché : l'option anti-spoil et la recherche le cachent
    function bandeau(r){var l=$(':scope>.lore.voie',r);return l&&getComputedStyle(l).display!=='none'?l:null}
    // les panneaux, refaits quand les filtres changent ce qui est affiché
    var signe='';
    function aiguiller(){
      var R=$$('.era-sec:not([hidden]) .rows',TL).map(function(r){return {r:r,v:vus(r)}}).filter(function(x){return x.v.length});
      var s=R.map(function(x){return (bandeau(x.r)?'*':'')+x.v.map(function(b){return b.id}).join()}).join('|');if(s===signe)return;signe=s;
      $$('.aig-p',TL).forEach(function(p){p.remove()});
      var av='';
      R.forEach(function(x,i){
        if(x.r.hasAttribute('data-libre')){
          x.v.reduce(function(a,b){var d=$('.dim',b),t=d?d.textContent.trim():a;if(a&&t!==a)x.r.insertBefore(panneau('change',t),b);return t},'');return}
        var debut=av;x.r._deb=!!av;
        x.v.forEach(function(b,j){var t=terre(b);
          if((t!==av||(j===0&&t))&&!(t&&!av&&bandeau(x.r)))x.r.insertBefore(t?panneau(!av?'va':j===0?'reste':'change',t):panneau('retour',N.t616),b);av=t});
        // une ère qui finit ailleurs ne rejoint la ligne que si la suivante y roule
        if(av&&(DC||!(R[i+1]&&terre(R[i+1].v[0])))){x.v[x.v.length-1].after(panneau('retour',N.t616));av=''}
        var aig=!!(debut||$('.aig-p',x.r));x.r.classList.toggle('aig',aig);
        if(!aig){x.r._voie=null;$$('.v-tr',x.r).forEach(function(n){n.remove()})}
        else{var f=$(':scope>.fil',x.r);if(f)f.remove();tracer(x.r);ro.observe(x.r)}});
      colorer();defil();
    }
    var ro=new ResizeObserver(function(l){aiguiller();l.forEach(function(e){if(e.target.classList.contains('aig'))tracer(e.target)});colorer();defil()});

    // le tracé d'une ère : [x, y, hors de la ligne]
    function tracer(r){
      var cs=getComputedStyle(r),x0=parseFloat(cs.getPropertyValue('--rail'))/2,off=parseFloat(cs.getPropertyValue('--off')),H=r.offsetHeight,d=r._deb,P=[[d?x0+off:x0,0]],T=[];
      $$('.aig-p,.lore.voie',r).forEach(function(p){var lo=p.classList.contains('voie'),va=lo||p.classList.contains('va'),re=p.classList.contains('retour');if((!va&&!re)||(lo&&p!==bandeau(r)))return;
        var c=p.offsetTop+(lo?p.firstElementChild:p).offsetHeight/2,a=c-off/2,z=c+off/2;P.push([P[P.length-1][0],a],[va?x0+off:x0,z])});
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

  // L'écran du parcours : son HTML, son image et son tracé sont dans la page (`voies()` de cinema.mjs), prêts avant
  // la timeline. Ici, seulement ce qu'il fait : la voie visée s'allume, et le train la prend au clic.
  (function(){
    var ask=id('ask'),pl=ask&&$('.ask-pl',ask);if(!pl||!window.CIN_A)return;
    var B=$$('.ask-b button',ask),D=function(b){var p=$$('path',pl)[B.indexOf(b)];return p?p.getAttribute('d'):''};
    function viser(b){var o=$('.on',pl);if(o)o.setAttribute('d',b?D(b):'')}
    B.forEach(function(b){b.addEventListener('pointerenter',function(){viser(b)});b.addEventListener('focus',function(){viser(b)});b.addEventListener('pointerleave',function(){viser(null)});b.addEventListener('blur',function(){viser(null)})});
    var part=0;
    ask.addEventListener('click',function(e){var b=e.target.closest('[data-parcours]');if(!b)return;
      var t=$('.ask-tr',pl);
      if(part||calme||!t||!t.offsetWidth){part=0;return}
      e.stopPropagation();e.preventDefault();viser(b);t.style.setProperty('--d','path("'+D(b)+'")');ask.classList.add('part');
      // un second clic part tout de suite
      part=1;setTimeout(function(){if(part&&ask.open)b.click()},340)});
    ask.addEventListener('close',function(){part=0;ask.classList.remove('part')});
    new MutationObserver(function(){if(ask.open)requestAnimationFrame(CIN_A)}).observe(ask,{attributes:true,attributeFilter:['open']});
    addEventListener('resize',CIN_A);document.fonts&&document.fonts.ready.then(CIN_A);
  })();

  /* ── MES BADGES : tous les univers dans une fenêtre, ouverte par le trophée du menu. Chaque timeline garde les
     siens sous `<clé>-badges` ; ici on les réunit, sans rien écrire. `/badges-<langue>.json` vient de badges.mjs. ── */
  (function(){
    var M={
      fr:{titre:'Badges et avis',avis:'Mes avis',bdg:'Badges',sans:'Aucun avis pour l’instant. Cochez une œuvre\u00a0: quatre couleurs s’affichent, choisissez la vôtre.',eus:'Gagnés',reste:'À gagner',ok:'Validé',tous:'Tous mes badges',fermer:'Fermer',voir:'Voir les badges à gagner',rien:'Aucun badge pour l’instant. Terminez une ère ou une saga\u00a0: son badge arrive ici tout seul.',fini:'Tous les badges du site sont à vous.',panne:'La liste n’a pas pu se charger. Vérifiez votre connexion, puis rouvrez la fenêtre.'},
      en:{titre:'Badges & opinions',avis:'My opinions',bdg:'Badges',sans:'No opinion yet. Check a work: four colors appear, pick yours.',eus:'Earned',reste:'To earn',ok:'Validated',tous:'All my badges',fermer:'Close',voir:'See the badges to earn',rien:'No badge yet. Finish an era or a saga and its badge shows up here on its own.',fini:'Every badge on the site is yours.',panne:'The list could not load. Check your connection, then reopen this window.'},
      es:{titre:'Insignias y opiniones',avis:'Mis opiniones',bdg:'Insignias',sans:'Aún no hay opiniones. Marca una obra: aparecen cuatro colores, elige el tuyo.',eus:'Conseguidas',reste:'Por conseguir',ok:'Validada',tous:'Todas mis insignias',fermer:'Cerrar',voir:'Ver las insignias por conseguir',rien:'Aún no tienes insignias. Termina una era o una saga y su insignia aparecerá aquí sola.',fini:'Todas las insignias del sitio son tuyas.',panne:'No se pudo cargar la lista. Comprueba tu conexión y vuelve a abrir la ventana.'},
      pt:{titre:'Conquistas e opiniões',avis:'Minhas opiniões',bdg:'Conquistas',sans:'Nenhuma opinião por enquanto. Marque uma obra: quatro cores aparecem, escolha a sua.',eus:'Obtidas',reste:'A obter',ok:'Validada',tous:'Todas as minhas conquistas',fermer:'Fechar',voir:'Ver as conquistas a obter',rien:'Nenhuma conquista por enquanto. Termine uma era ou uma saga e a conquista aparece aqui sozinha.',fini:'Todas as conquistas do site são suas.',panne:'Não foi possível carregar a lista. Verifique sua conexão e reabra a janela.'}},
      B=M[H.lang]||M.en,LG=M[H.lang]?H.lang:'en',d=null,V=null,vue='eus',
      TR=SV('<path d="M8 21h8M12 17v4M17 4H7v6a5 5 0 0 0 10 0V4zM7 5H4v2a4 4 0 0 0 3 3.9M17 5h3v2a4 4 0 0 1-3 3.9"/>');
    var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
    var lit=function(k){try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return {}}};
    // où en est chaque badge : gagné sur sa page, ou toutes ses œuvres cochées (un import, avant d'y être retourné)
    function compte(){V.forEach(function(u){var g=lit(u.k+'-badges'),p=lit(u.k);
      u.l=u.b.map(function(b){var q=(b[5]||u.t).map(function(x){return typeof x==='number'?u.t[x]:x}),f=q.filter(function(x){return p[x]}).length;
        return {b:b,f:f,n:q.length,ok:!!g[b[0]]||(q.length>0&&f===q.length)}})})}
    /* ── MES AVIS : `cg-avis` croisé avec la progression (un avis sans coche ne compte pas). Titres et adresses dans
       l'index de recherche, les identifiants du parcours de découverte seulement : une œuvre n'y est qu'une fois. ── */
    var Q=null,vises={};
    function index(){return Q?Promise.resolve(Q):fetch('/search-'+LG+'.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(s){return Q=s})}
    function mesAvis(seul){
      var A=window.CG_AVIS?CG_AVIS():{},out=[];
      Q.u.forEach(function(u,i){
        if(seul&&u.k!==seul)return;
        var v=V.filter(function(x){return x.u===u.k})[0],k=v?v.k:'cg-proto-'+u.k,p=lit(k),vu={},l=[];
        Q.e.forEach(function(e){var a=A[e[2]];if(e[0]!==i||vu[e[2]]||!a||!a[0]||!p[e[2]])return;vu[e[2]]=1;l.push({id:e[2],t:e[1],d:e[4]||e[3],v:a[0]})});
        var m=lit(k==='cg-proto-dragonage'?'cg-perso-data_da':k.replace('proto','perso'));
        if(Array.isArray(m))m.forEach(function(e){var a=e&&A[e.id];if(a&&a[0]&&p[e.id])l.push({id:e.id,t:e.title||'',d:e.date||'',v:a[0]})});
        if(l.length)out.push({c:u.c,h:u.h,n:v?v.n:u.n,s:v?v.s:'DO',l:l})});
      return out}
    function peinsAvis(ou,seul){
      var U=mesAvis(seul),MO=CG_AVIS.mots,n=[0,0,0,0,0],f=vises[seul||'']||0,h='';
      U.forEach(function(u){u.l.forEach(function(x){n[x.v]++;n[0]++})});
      if(f&&!n[f])f=vises[seul||'']=0;
      if(!n[0]){ou.innerHTML='<div class="mb-vide"><p>'+B.sans+'</p></div>';return 0}
      h='<div class="av-t">'+[4,3,2,1].map(function(v){return '<button type="button" data-av="'+v+'" aria-pressed="'+(f===v)+'"'+(n[v]?'':' disabled')+'><b>'+n[v]+'</b>'+MO[v]+'</button>'}).join('')+'</div>';
      U.forEach(function(u){
        var l=u.l.filter(function(x){return !f||x.v===f}).sort(function(a,b){return b.v-a.v});if(!l.length)return;
        h+='<section class="mb-u" style="--uni:'+u.c+'">'+(seul?'':'<h3><a href="'+esc(u.h)+'"><i>'+esc(u.s)+'</i>'+esc(u.n)+'</a><span>'+l.length+'</span></h3>')+'<ul class="av-l">'+
          l.map(function(x){return '<li><a href="'+esc(u.h)+'#'+esc(x.id)+'" data-vers="'+esc(x.id)+'"><i data-v="'+x.v+'">'+MO[x.v]+'</i><span><b>'+esc(x.t)+'</b>'+(x.d?' <small>'+esc(x.d)+'</small>':'')+'</span></a></li>'}).join('')+'</ul></section>'});
      ou.innerHTML=h;return n[0]}
    // une œuvre de la page ouverte : on y va sans recharger
    function vers(e,ferme){var a=e.target.closest('[data-vers]'),x=a&&id(a.dataset.vers);if(!x||!x.classList.contains('bu')||x.hidden)return;
      e.preventDefault();ferme();x.scrollIntoView({block:'center'});var c=$('.bu-chk',x);if(c)c.focus({preventScroll:true})}
    function rendu(){
      if(vue==='avis'){
        $$('.mb-v button',d).forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.v===vue))});
        index().then(function(){if(vue==='avis'){$('.mb-n',d).textContent=peinsAvis($('.mb-c',d))||'';d.scrollTop=0}})
          .catch(function(){$('.mb-c',d).innerHTML='<div class="mb-vide"><p>'+B.panne+'</p></div>'});return}
      var ok=vue==='eus',n=0,tot=0,h='';
      V.forEach(function(u){tot+=u.l.length;n+=u.l.filter(function(x){return x.ok}).length});
      $('.mb-n',d).textContent=n+' / '+tot;
      $$('.mb-v button',d).forEach(function(b){var e=b.dataset.v==='eus',s=$('small',b);b.setAttribute('aria-pressed',String(b.dataset.v===vue));if(s)s.textContent=e?n:tot-n});
      // à gagner : les univers les plus avancés d'abord, et dans chacun le badge le plus proche
      var av=function(u){return Math.max.apply(0,u.l.map(function(x){return x.ok?0:x.f/x.n}))};
      (ok?V:V.slice().sort(function(a,b){return av(b)-av(a)})).forEach(function(u){
        var l=u.l.filter(function(x){return x.ok===ok});if(!l.length)return;
        if(!ok)l.sort(function(a,b){return b.f/b.n-a.f/a.n});
        h+='<section class="mb-u" style="--uni:'+u.c+'"><h3><a href="'+esc(u.h)+'"><i>'+esc(u.s)+'</i>'+esc(u.n)+'</a><span>'+u.l.filter(function(x){return x.ok}).length+' / '+u.l.length+'</span></h3><div class="bx-g">'+
          l.map(function(x){var b=x.b;return '<div class="bg1'+(ok?' on':'')+'" style="--c:'+esc(b[2])+'"><span class="bg-stub"><span class="i" aria-hidden="true">'+b[1]+'</span></span><span class="bg-b"><span class="t">'+esc(b[3])+'</span><span class="d">'+esc(b[4])+'</span>'+
            '<span class="st">'+(ok?B.ok:x.f+' / '+x.n)+'</span></span></div>'}).join('')+'</div></section>'});
      if(!h)h=ok?'<div class="mb-vide"><p>'+B.rien+'</p><button type="button" data-v="reste">'+B.voir+'</button></div>':'<div class="mb-vide"><p>'+B.fini+'</p></div>';
      $('.mb-c',d).innerHTML=h;d.scrollTop=0}
    function bati(){
      d=fait('dialog','mb','<div class="mb-t"><h2 id="mb-h">'+TR+B.titre+'</h2><span class="mb-n"></span><button type="button" class="mb-x" aria-label="'+B.fermer+'">✕</button><div class="mb-v"><button type="button" data-v="eus">'+B.eus+' <small></small></button><button type="button" data-v="reste">'+B.reste+' <small></small></button><button type="button" data-v="avis">'+B.avis+'</button></div></div><div class="mb-c"></div>');
      d.setAttribute('aria-labelledby','mb-h');document.body.appendChild(d);
      d.addEventListener('click',function(e){
        if(e.target===d||e.target.closest('.mb-x'))return d.close();
        if(e.target.closest('[data-vers]'))return vers(e,function(){d.close()});
        var t=e.target.closest('[data-av]');if(t){vises['']=vises['']===+t.dataset.av?0:+t.dataset.av;peinsAvis($('.mb-c',d));t=$('[data-av="'+t.dataset.av+'"]',d);if(t)t.focus({preventScroll:true});return}
        var b=e.target.closest('button[data-v]');if(b&&V){vue=b.dataset.v;rendu();var f=$('.mb-v [data-v="'+vue+'"]',d);if(f)f.focus({preventScroll:true})}})}
    function ouvre(){
      if(!d)bati();
      var bx=id('bx');if(bx&&!bx.hidden){bx.classList.remove('o');bx.hidden=true}
      if(!d.open)d.showModal();
      (V?Promise.resolve(V):fetch('/badges-'+LG+'.json').then(function(r){if(!r.ok)throw 0;return r.json()})).then(function(v){V=v;compte();vue='eus';rendu()})
        .catch(function(){$('.mb-c',d).innerHTML='<div class="mb-vide"><p>'+B.panne+'</p></div>'})}
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-badges]');if(b){e.preventDefault();ouvre()}});
    // les deux autres portes : le panneau « Badges » d'une timeline, et « Toutes vos timelines » sur l'accueil
    var porte=function(c,t){var b=fait('button',c,TR+t);b.type='button';b.dataset.badges='';return b};
    var g=id('bx-g');if(g)g.after(porte('mb-tous',B.tous));
    // le panneau d'une timeline : ses badges, et les avis de cette timeline seulement
    var bb=id('badges-btn'),bx=id('bx');
    if(g&&bb&&bx){
      var vo=fait('div','mb-v bx-v','<button type="button" data-p="b" aria-pressed="true">'+B.bdg+'</button><button type="button" data-p="a" aria-pressed="false">'+B.avis+'</button>'),
        ra=fait('div','bx-a'),G=H.dataset.g;
      ra.hidden=true;$('.bx-h',bx).after(vo);g.after(ra);
      $('h3',bx).textContent=B.titre;
      [].slice.call(bb.childNodes).forEach(function(n){if(n.nodeType===3&&n.data.trim())n.data=' '+B.titre});
      var volet=function(p){
        bx.classList.toggle('av-vue',p==='a');ra.hidden=p!=='a';
        $$('button',vo).forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.p===p))});
        if(p!=='a')return;
        (V?Promise.resolve(V):fetch('/badges-'+LG+'.json').then(function(r){if(!r.ok)throw 0;return r.json()})).then(function(v){V=v;return index()})
          .then(function(){peinsAvis(ra,G)}).catch(function(){ra.innerHTML='<div class="mb-vide"><p>'+B.panne+'</p></div>'})};
      vo.addEventListener('click',function(e){var b=e.target.closest('button');if(b)volet(b.dataset.p)});
      bb.addEventListener('click',function(){volet('b')});
      ra.addEventListener('click',function(e){
        if(e.target.closest('[data-vers]'))return vers(e,function(){bx.classList.remove('o');bx.hidden=true});
        var t=e.target.closest('[data-av]');if(!t)return;
        vises[G]=vises[G]===+t.dataset.av?0:+t.dataset.av;peinsAvis(ra,G);t=$('[data-av="'+t.dataset.av+'"]',ra);if(t)t.focus({preventScroll:true})})}
    // `app.js` ne bâtit ce bloc qu'au DOMContentLoaded : on passe après lui
    var poseSy=function(){var sy=$('.duo .sy-act');if(sy&&!$('.mb-sy',sy))sy.appendChild(porte('sy-b mb-sy',B.titre))};
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',poseSy);else poseSy();
  })();

  refaire();

  /* ── L'EMPREINTE (empreinte.mjs) : l'état fini du premier écran, gardé pour la visite suivante ── */
  (function(){
    var V=window.CG_VUE,t=0;if(!V)return;
    var dans=function(d){clearTimeout(t);t=setTimeout(V.photo,d)};
    requestAnimationFrame(function(){requestAnimationFrame(V.fini)});
    var pose=function(){dans(1500)};document.readyState==='complete'?pose():addEventListener('load',pose);
    document.addEventListener('click',function(){dans(1500)});
    addEventListener('pagehide',V.photo);document.addEventListener('visibilitychange',function(){if(document.hidden)V.photo()});
  })();
})();
