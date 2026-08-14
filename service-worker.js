// THE RED STILLNESS - Tactical Service Worker V3
// Act as a resilient offline engine, supporting standalone app behavior and on-demand dynamic media caching.

const CACHE_VERSION = 'v3';
const SHELL_CACHE_NAME = `red-stillness-shell-${CACHE_VERSION}`;
const DYNAMIC_CACHE_NAME = `red-stillness-dynamic-${CACHE_VERSION}`;

const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './og-image.png',
  './css/styles.css',
  './js/data.js',
  './js/app.js',
  './icons/icon-192.svg',
  './icons/icon-512.svg',
  './font/MedadPlatinum-Regular.woff2',
  './font/MedadPlatinum-Regular.ttf',
  './font/KeratusMedium-G3Lza.woff2',
  './font/KeratusMedium-G3Lza.ttf',
  './font/3270NerdFont-Condensed.woff2',
  './font/3270NerdFont-Condensed.ttf'
];

// Install Event: Precache Application Shell assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE_NAME)
      .then(cache => {
        console.log('[Service Worker] Precaching Application Shell');
        return cache.addAll(SHELL_ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Event: Clean up outdated cache versions
self.addEventListener('activate', event => {
  const cacheWhitelist = [SHELL_CACHE_NAME, DYNAMIC_CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (!cacheWhitelist.includes(cacheName)) {
            console.log(`[Service Worker] Deleting obsolete cache: ${cacheName}`);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Directing Cache First or Network First / Dynamic policies
self.addEventListener('fetch', event => {
  const requestUrl = new URL(event.request.url);

  // Exclude non-GET requests and external analytics/extension tools
  if (event.request.method !== 'GET') {
    return;
  }

  // Handle Range Requests separately (crucial for iOS Safari / Chrome MP4 video playing)
  if (event.request.headers.get('range')) {
    event.respondWith(handleRangeRequest(event.request));
    return;
  }

  // Dynamic caching for local MP4 video file
  if (requestUrl.pathname.endsWith('.mp4')) {
    event.respondWith(
      caches.match(event.request).then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request).then(networkResponse => {
          if (networkResponse.status === 200 || networkResponse.status === 206) {
            const cacheCopy = networkResponse.clone();
            caches.open(DYNAMIC_CACHE_NAME).then(cache => {
              cache.put(event.request, cacheCopy);
            });
          }
          return networkResponse;
        }).catch(() => {
          // Fallback if network fails and no cached copy is found
          return new Response('Video unavailable offline', { status: 408, statusText: 'Network Error' });
        });
      })
    );
    return;
  }

  // General App Shell / Static Asset caching (Cache First with Network Fallback)
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request).then(networkResponse => {
        // Cache dynamic local requests of successful status
        if (
          networkResponse &&
          networkResponse.status === 200 &&
          networkResponse.type === 'basic' &&
          requestUrl.origin === self.location.origin
        ) {
          const cacheCopy = networkResponse.clone();
          caches.open(DYNAMIC_CACHE_NAME).then(cache => {
            cache.put(event.request, cacheCopy);
          });
        }
        return networkResponse;
      }).catch(() => {
        // If navigation request fails, return index.html fallback
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html') || caches.match('./');
        }
      });
    })
  );
});

// Helper to handle Range Requests for cached videos gracefully
async function handleRangeRequest(request) {
  try {
    const cache = await caches.open(DYNAMIC_CACHE_NAME);
    let cachedResponse = await cache.match(request);

    // If not in cache, try to fetch from network and store full file in dynamic cache
    if (!cachedResponse) {
      const cleanRequest = new Request(request.url, { method: 'GET', headers: {} });
      const networkResponse = await fetch(cleanRequest);

      if (networkResponse.status === 200) {
        const cacheCopy = networkResponse.clone();
        await cache.put(cleanRequest, cacheCopy);
        cachedResponse = await cache.match(request);
      } else {
        return networkResponse; // Return whatever network range response was
      }
    }

    if (!cachedResponse) {
      return fetch(request);
    }

    const arrayBuffer = await cachedResponse.arrayBuffer();
    const rangeHeader = request.headers.get('range');

    if (!rangeHeader) {
      return new Response(arrayBuffer, {
        status: 200,
        headers: {
          'Content-Type': 'video/mp4',
          'Content-Length': arrayBuffer.byteLength
        }
      });
    }

    const bytes = rangeHeader.replace(/bytes=/, '').split('-');
    const start = parseInt(bytes[0], 10);
    const end = bytes[1] ? parseInt(bytes[1], 10) : arrayBuffer.byteLength - 1;

    const chunk = arrayBuffer.slice(start, end + 1);

    return new Response(chunk, {
      status: 206,
      statusText: 'Partial Content',
      headers: {
        'Content-Type': 'video/mp4',
        'Content-Range': `bytes ${start}-${end}/${arrayBuffer.byteLength}`,
        'Content-Length': chunk.byteLength,
        'Accept-Ranges': 'bytes'
      }
    });
  } catch (err) {
    console.error('[Service Worker] Range request helper failed:', err);
    return fetch(request);
  }
}