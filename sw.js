/* Especialista LGCP — Service Worker */
const CACHE = 'lgcp-v2';
const NUCLEO = [
  './',
  './index.html',
  './manifest.json',
  './ley.js',
  './reglamento.js',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(NUCLEO)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(claves => Promise.all(claves.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // La API de Anthropic nunca se cachea ni se intercepta
  if (url.hostname === 'api.anthropic.com') return;
  if (e.request.method !== 'GET') return;

  // Fuentes de Google: caché en tiempo de ejecución (funcionan offline tras la primera carga)
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.match(e.request).then(res => res || fetch(e.request).then(net => {
        const copia = net.clone();
        caches.open(CACHE).then(c => c.put(e.request, copia));
        return net;
      }).catch(() => res))
    );
    return;
  }

  // Recursos propios: caché primero, red como respaldo
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request).then(net => {
      if (url.origin === self.location.origin) {
        const copia = net.clone();
        caches.open(CACHE).then(c => c.put(e.request, copia));
      }
      return net;
    }))
  );
});
