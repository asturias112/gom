// Pizarra táctica SEPA: guarda la aplicación para que abra rápido. Las teselas del mapa siempre van por red.
const CACHE = 'pizarra-v0.14';
const APP = ['./', './index.html', './app.js', './catalogos.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './lib/maplibre-gl.js', './lib/maplibre-gl.css', './img/logo-sepa.png', './img/logo-bomberos.png', './datos/repetidores.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // primero red (para recibir siempre la última versión); si no hay red, la copia guardada
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
