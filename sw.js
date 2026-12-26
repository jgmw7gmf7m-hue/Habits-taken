// Garde une copie de l'appli pour qu'elle s'ouvre sans internet
const C='habitudes-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','icon.png']))));
self.addEventListener('fetch',e=>e.respondWith(
  fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r})
  .catch(()=>caches.match(e.request))
));
