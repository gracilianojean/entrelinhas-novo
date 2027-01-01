const C="entrelinhas-novo-v248";
const META="entrelinhas-novo-meta";
const CORE=[".","index.html?v=228","styles.css?v=228","design-system.css?v=228","layouts15.css?v=228","js/layouts15.js?v=228","js/app.js?v=228","js/pix.js?v=228","js/config.js?v=228","assets/icon.svg?v=228","assets/icon-maskable.svg?v=228","manifest.webmanifest?v=228"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>{
 const vers=ks.filter(k=>/^entrelinhas-novo-v\d+$/.test(k)).sort();
 const keep=new Set([C,META]);const prev=vers.filter(k=>k!==C).pop();if(prev)keep.add(prev);
 return Promise.all(ks.filter(k=>!keep.has(k)).map(k=>caches.delete(k)));
}).then(()=>self.clients.claim())));
self.addEventListener("message",e=>{const d=e.data||{};
 if(d.type==="SKIP_WAITING")self.skipWaiting();
 if(d.type==="CLEAR_ROLLBACK")e.waitUntil(caches.open(META).then(c=>c.delete("/rollback")));
 if(d.type==="ROLLBACK"&&d.cache)e.waitUntil(caches.open(META).then(c=>c.put("/rollback",new Response(d.cache))));
 if(d.type==="CLEAR_CACHE")e.waitUntil(caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))))});
async function rollbackCache(){try{const m=await caches.open(META);const r=await m.match("/rollback");
 return r?await r.text():null}catch(e){return null}}
/* 2.69: rede primeiro; cache anterior fica guardado para voltar, sem apagar dados. */
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin||u.pathname.endsWith(".apk")||u.pathname.endsWith(".apk.b64"))return;
 const fresh=e.request.mode==="navigate"||/\.(?:html|js|css)$/.test(u.pathname)||u.pathname.endsWith("/");
 if(fresh){e.respondWith((async()=>{const rb=await rollbackCache();
   if(rb){const old=await caches.open(rb);const hit=await old.match(e.request,{ignoreSearch:true});if(hit)return hit}
   try{const r=await fetch(e.request,{cache:"no-store"});
     if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}
   catch(err){return caches.match(e.request,{ignoreSearch:true})}})());return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{
   if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r})))});

/* 2.69: tocar na notificação de nota rápida abre o compositor */
self.addEventListener("notificationclick",e=>{
 e.notification.close();
 const url=(e.notification.data&&e.notification.data.url)||"./?quick=1";
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
  for(const c of cs){if("focus"in c){c.navigate(url);return c.focus()}}
  return clients.openWindow(url)}))});
