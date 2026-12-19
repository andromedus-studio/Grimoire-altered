const V="grimoire-v1";
const BASE=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{
    // images de cartes : mises en cache au fil de l'eau pour le hors ligne
    if(r&&(r.ok||r.type==="opaque")&&/raw\.githubusercontent\.com/.test(e.request.url)){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}
    return r}).catch(()=>caches.match("./index.html"))));
});
