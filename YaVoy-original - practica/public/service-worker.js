
// ===============================
// CACHE
// ===============================
const CACHE_NAME = 'yavoy-copia-v2';
const ASSETS_TO_CACHE = [
  '/styles/styles.css',
  '/scripts/app.js',
  '/assets/icons/icon-192.png',
  '/assets/icons/icon-512.png',
  '/assets/icons/maskable-512.png'
];

// Install: cache assets y forzar activación
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS_TO_CACHE))
  );
});

// Activate: borrar caches antiguos y tomar control
self.addEventListener('activate', event => {
  self.clients.claim();
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      )
    )
  );
});

// Fetch: network-first para HTML, cache-first para assets
self.addEventListener('fetch', event => {
  const requestURL = new URL(event.request.url);

  // Network-first para HTML
  if (requestURL.pathname.endsWith('.html') || requestURL.pathname === '/') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          return caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, response.clone());
            return response;
          });
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Cache-first para assets
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request).then(fetchRes => {
        if (event.request.url.startsWith(self.location.origin)) {
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, fetchRes.clone()));
        }
        return fetchRes;
      }).catch(() => response);
    })
  );
});

// ===============================
// FIREBASE MESSAGING
// ===============================

// Importa Firebase en el service worker
importScripts('https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/12.6.0/firebase-messaging.js');

// Configuración Firebase
firebase.initializeApp({
  apiKey: "AIzaSyCk2e92awuAsyULKbuhECHc7k94yMfOI70",
  authDomain: "yavoybackend.firebaseapp.com",
  projectId: "yavoybackend",
  storageBucket: "yavoybackend.firebasestorage.app",
  messagingSenderId: "343437257404",
  appId: "1:343437257404:web:595045cf999d47a7e1feb9",
  measurementId: "G-VZ4DRYVTMM"
});

// Inicializa messaging
const messaging = firebase.messaging();

// Manejar mensajes en segundo plano
messaging.onBackgroundMessage(function(payload) {
  console.log('[Service Worker] Received background message ', payload);

  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/assets/icons/icon-192.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
