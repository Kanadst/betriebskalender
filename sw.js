// Betriebskalender offline: zuerst Internet (neueste Version), sonst gespeicherte Kopie
const C='betriebskalender-1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('betriebskalender-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),alt=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('./'):null);
  const netz=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
  if(!alt)return netz;netz.catch(()=>{});
  return Promise.race([netz.catch(()=>alt),new Promise(r=>setTimeout(()=>r(alt),2500))])})())});
