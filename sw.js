const C='hggsp-v10';
const FILES=['./','./index.html','./manifest.webmanifest','./img/drake1.webp','./img/drake2.webp','./img/drake3.webp','./img/drake4.webp','./img/egg.webp','./icon-192.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
  if(e.request.mode==='navigate'||u.pathname.endsWith('.html')){e.respondWith(fetch(e.request.url,{cache:'no-store'}).then(r=>{if(!u.searchParams.has('u')){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(u.origin===location.origin){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res})));});
