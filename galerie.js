(function(){
var son=document.getElementById('son'),lec=document.getElementById('son-lecteur');
if(son&&lec){son.addEventListener('click',function(){var open=lec.hidden;
if(open&&!lec.firstChild){var f=document.createElement('iframe');f.src='https://embed.music.apple.com/fr/album/1978/1303175468?i=1303175469&theme=light';f.title='Musique : 1978';f.allow='autoplay *; encrypted-media *';f.setAttribute('sandbox','allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation');f.loading='lazy';lec.appendChild(f)}
lec.hidden=!open;son.setAttribute('aria-pressed',open?'true':'false');son.setAttribute('aria-label',open?'Fermer la musique':'Activer la musique')})}
})();
