/* Soul Radio service worker — app shell cache. Audio downloads chosen by the
   listener live in a separate cache (soul-radio-downloads-v1) managed by app.js
   and are never deleted here. */
const SHELL = 'soul-radio-shell-v1';
const ASSETS = [
  './', './index.html', './styles.css', './app.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png',
  './assets/art/worship.png', './assets/art/kids.png', './assets/art/instrumentals.png',
  './assets/art/grooves.png', './assets/art/smooth-dance.png', './assets/art/advert.png',
];
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(SHELL).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('soul-radio-shell-')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', e=>{
  const url = new URL(e.request.url);
  if(url.origin !== location.origin) return;              // fonts etc: network
  if(url.pathname.includes('/audio/')) return;             // streams: network (or app-managed download cache)
  e.respondWith(caches.match(e.request).then(hit=> hit || fetch(e.request).then(res=>{
    const copy = res.clone(); caches.open(SHELL).then(c=>c.put(e.request, copy)); return res;
  }).catch(()=>caches.match('./index.html'))));
});
