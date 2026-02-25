const CACHE_NAME = 'iyol-cache-v3';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  'https://www.soundjay.com/mechanical/sounds/camera-shutter-click-08.mp3'
];

// Instalación: Guarda el HTML y el sonido en la memoria del celular
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Cache abierto e instalando recursos');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activación: Limpia versiones viejas de la App
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Estrategia: Primero buscar en Red, si falla (offline), usar el Caché
self.addEventListener('fetch', (event) => {
  // Ignorar las peticiones de subida a Google Apps Script (esas las maneja IndexedDB)
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});;