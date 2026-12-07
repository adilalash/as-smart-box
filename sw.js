```javascript
// AS Smart Box — Minimal Service Worker for PWA Installation
const CACHE_NAME = "as-smart-box-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Firebase API сұраныстарын кэшсіз тікелей желі арқылы өткізу
  if (event.request.url.includes("firebasedatabase.app") || event.request.method !== "GET") {
    return;
  }
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
