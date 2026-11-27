const CACHE_NAME = 'fake-gods-pwa-v18';

const CORE = [
    "./",
    "./index.html",
    "./producto.html",
    "./carrito.html",
    "./compra-exitosa.html",
    "./pedidos.html",
    "./sin-conexion.html",
    "./css/style.css",
    "./js/app.js",
    "./js/producto.js",
    "./js/pedidos.js",
    "./manifest.json",
    "./img/no_fondo3.png",
    "./img/hero-collection-v13.jpg",
    "./img/icon-192.png",
    "./img/icon-512.png",
    "./img/carrito.png"
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(CORE))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys =>
                Promise.all(
                    keys
                        .filter(k =>
                            k.startsWith('fake-gods-pwa-') &&
                            k !== CACHE_NAME
                        )
                        .map(k => caches.delete(k))
                )
            )
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const request = event.request;
    const url = new URL(request.url);

    // Comprobación real de conexión para registrar pedidos.
    if (
        request.method === 'GET' &&
        url.origin === self.location.origin &&
        url.pathname.endsWith('/manifest.json') &&
        url.searchParams.has('__fg_ping')
    ) {
        event.respondWith(
            fetch(request, { cache: 'no-store' })
                .then(response => {
                    if (!response.ok) {
                        return new Response('', {
                            status: 503,
                            headers: { 'Cache-Control': 'no-store' }
                        });
                    }

                    return new Response(null, {
                        status: 204,
                        headers: {
                            'X-Fake-Gods-Connectivity': 'online',
                            'Cache-Control': 'no-store'
                        }
                    });
                })
                .catch(() =>
                    new Response('', {
                        status: 503,
                        headers: { 'Cache-Control': 'no-store' }
                    })
                )
        );
        return;
    }

    if (
        request.method !== 'GET' ||
        url.origin !== self.location.origin
    ) {
        return;
    }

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