// =============================================
//  service-worker.js — Cache offline completo
// =============================================

const CACHE_NAME = 'flores-amarillas-v1';

// Todos los archivos del proyecto a guardar en caché
const ASSETS = [
  './',
  './index.html',
  './flower.html',
  './css/main.css',
  './css/style.css',
  './anim.js',
  './main.js',
  './butterflies.js',
  './img/flowers.png',
  './img/tu-foto.jpg',
  './sound/ChristianBasso&HaienQiu-Flowers.mp3',
  // Fuentes de Google (se cachean en el primer uso)
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Poppins:wght@300;500&display=swap'
];

// ---- Instalación: guardar todos los archivos ----
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[SW] Guardando archivos en caché...');
      // Cachear uno por uno para que un fallo no rompa todo
      return Promise.allSettled(
        ASSETS.map(url =>
          cache.add(url).catch(err =>
            console.warn('[SW] No se pudo cachear:', url, err)
          )
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// ---- Activación: limpiar cachés viejas ----
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => {
            console.log('[SW] Eliminando caché vieja:', key);
            return caches.delete(key);
          })
      )
    ).then(() => self.clients.claim())
  );
});

// ---- Fetch: responder desde caché, si no hay internet ----
self.addEventListener('fetch', event => {
  // Ignorar peticiones que no sean GET
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) {
        // Tenemos el archivo en caché → responder inmediatamente
        // Y en paralelo actualizar en background (stale-while-revalidate)
        const fetchUpdate = fetch(event.request)
          .then(response => {
            if (response && response.status === 200) {
              caches.open(CACHE_NAME).then(cache =>
                cache.put(event.request, response.clone())
              );
            }
            return response;
          })
          .catch(() => {}); // Si no hay internet, no importa

        return cached;
      }

      // No está en caché → intentar red
      return fetch(event.request)
        .then(response => {
          if (!response || response.status !== 200) return response;
          // Guardar en caché para próxima vez
          caches.open(CACHE_NAME).then(cache =>
            cache.put(event.request, response.clone())
          );
          return response;
        })
        .catch(() => {
          // Sin caché y sin internet: mostrar fallback si es HTML
          if (event.request.destination === 'document') {
            return caches.match('./index.html');
          }
        });
    })
  );
});