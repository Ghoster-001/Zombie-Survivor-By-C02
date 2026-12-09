// The Infected Grounds : Service Worker (mode hors ligne). SW_VERSION est mis à jour par tools/bump-version.py : un octet de différence = nouvelle installation du cache.
const SW_VERSION='0.96';
const CACHE='ig-'+SW_VERSION,FONTS='ig-fonts';
const CORE=['./','index.html','assets/manifest.webmanifest','assets/icon-180.png','assets/icon-192.png','assets/icon-512.png','assets/logo.png'];
const isIndex=u=>/\/(index\.html)?$/.test(u.pathname);

self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    const r=await fetch('index.html',{cache:'reload'});                   // la liste des scripts est lue dans index.html : rien à tenir à jour ici
    const html=await r.clone().text();
    await c.put('index.html',r.clone());await c.put('./',r);
    const urls=new Set(CORE.slice(2));
    for(const m of html.matchAll(/src="(js\/[^"]+)"/g)) urls.add(m[1]);
    await Promise.all([...urls].map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));
    c.add(new Request('assets/Apocalypse_Zombie.mp3',{cache:'reload'})).then(()=>tell('ready')).catch(()=>tell('ready'));   // la musique (5 Mo) arrive en dernier
    self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    for(const k of await caches.keys()) if(k.startsWith('ig-')&&k!==CACHE&&k!==FONTS) await caches.delete(k);
    await self.clients.claim();tell('active');
  })());
});
async function tell(m){for(const c of await self.clients.matchAll({includeUncontrolled:true})) c.postMessage({sw:m,v:SW_VERSION})}

async function ranged(req,res){                                          // les lecteurs audio demandent des tranches (Range) : on les découpe dans la copie en cache
  const m=/bytes=(\d+)-(\d*)/.exec(req.headers.get('range')||'');if(!m||!res||res.status!==200) return res;
  const buf=await res.arrayBuffer(),s=+m[1],e=m[2]?Math.min(+m[2],buf.byteLength-1):buf.byteLength-1;
  return new Response(buf.slice(s,e+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+s+'-'+e+'/'+buf.byteLength,'Content-Length':String(e-s+1)}});
}
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET') return;
  const u=new URL(req.url);
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){                // polices : copie locale, rafraîchie en arrière-plan
    e.respondWith(caches.open(FONTS).then(async c=>{const hit=await c.match(req);const net=fetch(req).then(r=>{if(r&&(r.ok||r.type==='opaque')) c.put(req,r.clone());return r}).catch(()=>hit);return hit||net}));return}
  if(u.origin!==location.origin) return;
  if(isIndex(u)||u.pathname.endsWith('/sw.js')){                           // page d'accueil : réseau d'abord (les mises à jour arrivent tout de suite), copie hors ligne en secours
    if(u.pathname.endsWith('/sw.js')) return;
    e.respondWith((async()=>{
      try{const r=await fetch(req,{cache:'no-store'});if(r.ok&&!u.search){const c=await caches.open(CACHE);c.put('index.html',r.clone());c.put('./',r.clone())}return r}
      catch(x){const c=await caches.open(CACHE);return (await c.match('index.html'))||Response.error()}})());return}
  e.respondWith((async()=>{                                              // le reste : copie locale d'abord (fichiers versionnés ?v=), réseau sinon, puis mémorisé
    const c=await caches.open(CACHE);const hit=await c.match(req,{ignoreVary:true});
    if(hit) return req.headers.get('range')?ranged(req,hit):hit;
    try{const r=await fetch(req);if(r&&r.status===200&&!req.headers.get('range')) c.put(req,r.clone());return r}
    catch(x){return Response.error()}})());
});
