(function(){
var rooms=[].slice.call(document.querySelectorAll('.room')),dlg=null,cur=0;
function show(i){cur=(i+rooms.length)%rooms.length;var r=rooms[cur],im=r.querySelector('img.col');
  dlg.querySelector('.fiche-img').src=im.src;dlg.querySelector('.fiche-img').alt=im.alt;
  dlg.querySelector('.cartel-w').innerHTML=r.querySelector('.cartel-w').innerHTML;}
function build(){dlg=document.createElement('dialog');dlg.className='fiche';dlg.setAttribute('aria-label','Affiche');
  dlg.innerHTML='<button class="fiche-x" type="button">Fermer</button><img class="fiche-img" alt=""><div><img class="sig-w" src="media/galerie/signature-mallebay.png" alt="" width="1200" height="448"><p class="cartel-w"></p><div class="fiche-nav"><button type="button" data-d="-1">Précédente</button><button type="button" data-d="1">Suivante</button></div></div>';
  document.body.appendChild(dlg);
  dlg.querySelector('.fiche-x').onclick=function(){dlg.close()};
  [].forEach.call(dlg.querySelectorAll('[data-d]'),function(b){b.onclick=function(){show(cur+ +b.dataset.d)}});
  dlg.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});}
[].forEach.call(document.querySelectorAll('.mur-i'),function(a,i){a.addEventListener('click',function(e){
  if(!window.HTMLDialogElement)return;e.preventDefault();if(!dlg)build();show(i);dlg.showModal();});});
var son=document.getElementById('son'),lec=document.getElementById('son-lecteur');
if(son&&lec){son.addEventListener('click',function(){var open=lec.hidden;
if(open&&!lec.firstChild){var f=document.createElement('iframe');f.src='https://embed.music.apple.com/fr/album/1978/1303175468?i=1303175469&theme=light';f.title='Musique : 1978';f.allow='autoplay *; encrypted-media *';f.setAttribute('sandbox','allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation');f.loading='lazy';lec.appendChild(f)}
lec.hidden=!open;son.setAttribute('aria-pressed',open?'true':'false');son.setAttribute('aria-label',open?'Fermer la musique':'Activer la musique')})}
})();
