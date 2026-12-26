self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.delete('mm1').then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),mine=u.origin===location.origin;if(e.request.method!=='GET'||!(mine||u.host==='cdn.jsdelivr.net'||u.host==='storage.googleapis.com'||u.host.startsWith('fonts.')))return;
 e.respondWith((mine?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{const c=r.clone();caches.open('mm2').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
