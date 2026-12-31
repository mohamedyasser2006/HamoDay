const CACHE='hamoday-6';
const CORE=['/','/shim.js','/manifest.webmanifest','/icon-192.png','/icon-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin) return;
  const save=res=>{if(res.status===200){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}return res;};
  if(u.pathname.startsWith('/gym/')) e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(save)));
  else e.respondWith(fetch(r).then(save).catch(()=>caches.match(r).then(hit=>hit||caches.match('/'))));
});
