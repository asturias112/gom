// Visor GOM (SEPA): guarda la aplicación para que abra rápido. Las teselas del mapa siempre van por red.
const CACHE = 'pizarra-v0.20';
const SEPA = ['autobomba-forestal-pequena', 'camion-apoyo-logistico', 'camion-autobomba-forestal', 'camion-autobomba-urbana', 'camion-doble-eje', 'camion-grua', 'camion-nodriza', 'casco-amarillo', 'casco-azul', 'casco-rojo', 'furgoneta', 'helicoptero-incendios', 'helicoptero-rescate', 'pma', 'todo-terreno-cerrado', 'todo-terreno-con-remolque', 'todo-terreno-lona-escalera', 'vehiculo-unidad-canina'].map(n => `./simbolos/sepa/${n}.png`);
const APP = ['./', './index.html', './app.js', './catalogos.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './lib/maplibre-gl.js', './lib/maplibre-gl.css', './img/logo-sepa.png', './img/logo-bomberos.png', './datos/repetidores.js', ...SEPA];
// Con cobertura mala no se espera a la red más de esto: se abre la copia guardada y la red, si llega, la actualiza para la próxima vez.
const ESPERA_RED = 3000;
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP)).then(() => self.skipWaiting())); });
// Solo se borran las copias viejas de esta app: las demás PWA del SEPA comparten dirección y sus copias están en el mismo almacén.
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pizarra-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(redOCopia(e.request));
});
// primero red (para recibir siempre la última versión); si no hay red o tarda más de ESPERA_RED, la copia guardada
function redOCopia(req) {
  const copia = () => caches.match(req, { ignoreSearch: true });
  const red = fetch(req.url, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return r;
  });
  return new Promise(resolve => {
    let hecho = false;
    const dar = r => { if (!hecho && r) { hecho = true; clearTimeout(reloj); resolve(r); } };
    // si la red tarda, se da la copia; si no hay copia, se sigue esperando a la red
    const reloj = setTimeout(() => copia().then(dar), ESPERA_RED);
    red.then(dar, () => copia().then(c => dar(c || Response.error())));
  });
}
