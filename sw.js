const PREFIX='the-cushion-public-';
const CACHE=PREFIX+'v1.0.0';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192-v111.png','./icon-512-v111.png'];
const scope=new URL(self.registration.scope);
const urls=new Set(FILES.map(f=>new URL(f,scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 if(r.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===new URL('./index.html',scope).pathname)){
  e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(c=>c||fetch(r)));return;
 }
 if(urls.has(u.href))e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(c=>c||fetch(r)));
});
