// ===== V0.90 : application installable + mode hors ligne (service worker sw.js) =====
// Une fois chargé en ligne, le jeu fonctionne sans connexion ; la sauvegarde reste dans le stockage interne de l'appareil (localStorage + coffre chiffré IndexedDB),
// protégé de l'effacement automatique quand le navigateur l'accorde (navigator.storage.persist) ou quand le jeu est installé.
const PWA={defer:null,ready:false,sw:false,installed:false,persist:null};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();PWA.defer=e;uiDirty=true});
window.addEventListener('appinstalled',()=>{PWA.defer=null;PWA.installed=true;try{flash('JEU INSTALLÉ : il marche aussi hors ligne')}catch(e){}});
function pwaInstall(){
  if(PWA.defer){const d=PWA.defer;PWA.defer=null;try{d.prompt();d.userChoice.then(()=>{uiDirty=true})}catch(e){}return}
  iosHintT=iosHintT>0?0:900;                                              // pas d'invite automatique (iPhone, Firefox, Safari…) : on affiche l'aide
}
(function(){
  if(!('serviceWorker' in navigator)||!/^https?:$/.test(location.protocol)) return;
  navigator.serviceWorker.addEventListener('message',e=>{const m=e.data&&e.data.sw;if(m==='ready'||m==='active'){PWA.sw=true;if(m==='ready'){PWA.ready=true;uiDirty=true}}});
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('sw.js').then(r=>{PWA.sw=true;if(r.active&&!PWA.ready) PWA.ready=true;uiDirty=true}).catch(()=>{});
    try{if(navigator.storage&&navigator.storage.persisted) navigator.storage.persisted().then(p=>{PWA.persist=p})}catch(e){}
  });
})();
