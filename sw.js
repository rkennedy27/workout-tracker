// Fresh copy when online, saved copy when the gym has no signal.
const C='workouts-1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','archivo.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('workouts-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 const key=r.mode=='navigate'?'./':r;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);
  const net=fetch(r).then(x=>{if(x.ok)c.put(key,x.clone());return x});
  if(!old)return net;e.waitUntil(net.catch(()=>{}));
  return Promise.race([net.catch(()=>old),new Promise(d=>setTimeout(()=>d(old),2500))])})())});
