const C="entrelinhas-novo-v117";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll([".","index.html","styles.css","design-system.css","js/app.js","js/pix.js","js/config.js","assets/icon.svg"])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
