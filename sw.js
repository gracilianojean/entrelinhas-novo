const C="entrelinhas-novo-v124";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll([".","index.html","styles.css","design-system.css","js/app.js","js/pix.js","js/config.js","assets/icon.svg","manifest.webmanifest"])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
/* 2.15 otimizado: responde do cache da versão e atualiza em fundo
   (antes esperava a rede em cada ficheiro). APK e APIs vão à rede. */
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin||u.pathname.endsWith(".apk")||u.pathname.endsWith(".apk.b64"))return;
 e.respondWith(caches.match(e.request).then(hit=>{
  const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();
   caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>hit);
  return hit||net}))});
