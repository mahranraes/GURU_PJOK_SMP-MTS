const C='pjok-v2',A=['./','index.html','manifest.webmanifest','icons/icon-192.png','lib/xlsx.full.min.js','lib/html2pdf.bundle.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const k=n.clone();caches.open(C).then(c=>c.put(e.request,k));return n}).catch(()=>r))));
