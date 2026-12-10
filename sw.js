// Stitch File Editor's service worker: keeps a copy of the page and its files on the device so repeat visits are
// instant and it opens offline. Network first, so visitors always get the newest version when online; the saved
// copy is only used when the network is down. Open the site with ?reset to wipe what this saves.
// Bump V if everyone needs to drop their saved files.
const V = 'stitch-v12';
const SHELL = ['./', 'manifest.webmanifest', 'fonts/archivo.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(V).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
