
const CACHE_NAME = 'fake-gods-pwa-v18';

const CORE = [
  './',
  './index.html',
  './producto.html',
  './carrito.html',
  './compra-exitosa.html',
  './pedidos.html',
  './sin-conexion.html',
  './css/style.css',
  './js/app.js',
  './js/producto.js',
  './js/pedidos.js',
  './manifest.json',
  './img/no_fondo3.png',
  './img/hero-collection-v13.jpg',
  './img/icon-192.png',
  './img/icon-512.png'
];

// INSTALACIÓN
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

// ACTIVACIÓN
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key =>
              key.startsWith('fake-gods-pwa-') &&
              key !== CACHE_NAME
            )
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// PETICIONES
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);

  // COMPROBACIÓN REAL DE CONEXIÓN
  if (
    request.method === 'GET' &&
    url.origin === self.location.origin &&
    url.pathname.endsWith('/manifest.json') &&
    url.searchParams.has('__fg_ping')
  ) {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
    );
    return;
  }

  // IGNORAR PETICIONES QUE NO SEAN GET
  // O QUE PERTENEZCAN A OTRO ORIGEN
  if (
    request.method !== 'GET' ||
    url.origin !== self.location.origin
  ) {
    return;
  }

  // ESTRATEGIA: RED PRIMERO, CACHÉ COMO RESPALDO
  event.respondWith(
    fetch(request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();

          caches.open(CACHE_NAME)
            .then(cache => cache.put(request, copy));
        }

        return response;
      })
      .catch(() =>
        caches.match(request)
          .then(cached =>
            cached || caches.match('./index.html')
          )
      )
  );
});
