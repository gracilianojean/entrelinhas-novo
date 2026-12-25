const C="entrelinhas-novo-v127";
const CORE=[".","index.html?v=127","styles.css?v=127","design-system.css?v=127","js/app.js?v=127","js/pix.js?v=127","js/config.js?v=127","assets/icon.svg?v=127","manifest.webmanifest?v=127"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
/* 2.21: página e código sempre rede primeiro (cache só reserva offline),
   para uma versão nova nunca ficar presa na cópia antiga do aparelho. */
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin||u.pathname.endsWith(".apk")||u.pathname.endsWith(".apk.b64"))return;
 const fresh=e.request.mode==="navigate"||/\.(?:html|js|css)$/.test(u.pathname)||u.pathname.endsWith("/");
 if(fresh){e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r})))});
