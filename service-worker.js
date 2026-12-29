const CACHE='insurance-study-v19';
const FILES=['./','./index.html','./app.css','./app.js','./cloud-sync.js','./sync-config.js','./manifest.webmanifest','./icon.svg','./materials/hi-textbook.json','./materials/hi-textbook-translations.json','./materials/hi-mock-exams/manifest.json','./materials/hi-mock-exams/set-1.json','./materials/hi-mock-exams/set-2.json','./materials/hi-mock-exams/set-3.json','./materials/hi-mock-exams/set-4.json','./materials/hi-mock-exams/set-5.json','./materials/hi-mock-exams/set-6.json'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response}).catch(()=>caches.match('./index.html'))))});


