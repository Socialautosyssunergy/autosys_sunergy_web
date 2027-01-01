// Cleanup service worker. The previous /sw.js was empty but registered on
// every page; the site no longer registers a service worker (no offline/PWA
// caching in front of SEO content or enquiry forms). Browsers that already
// hold the old registration fetch this file on update check, so it clears
// any caches and unregisters itself.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
    })(),
  );
});
