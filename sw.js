
const CACHE_NAME = "community-shield-v3";
const CACHE_PREFIX = "community-shield-";

const BASE_URL = self.registration.scope;

const CORE_FILES = [
  new URL("./", BASE_URL).href,
  new URL("./index.html", BASE_URL).href,
  new URL("./manifest.webmanifest", BASE_URL).href,
  new URL("./icons/icon-192.png", BASE_URL).href,
  new URL("./icons/icon-512.png", BASE_URL).href
];

// Install
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_FILES))
      .then(() => self.skipWaiting())
  );
});

// Activate
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key =>
              key.startsWith(CACHE_PREFIX) &&
              key !== CACHE_NAME
            )
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Fetch
self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  // Navigation: Network First
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);

        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }

        return response;
      } catch (error) {
        return (
          await caches.match(request) ||
          await caches.match(
            new URL("./index.html", BASE_URL).href
          )
        );
      }
    })());

    return;
  }

  // Static resources: Cache First
  event.respondWith((async () => {
    const cached = await caches.match(request);

    if (cached) return cached;

    try {
      const response = await fetch(request);

      const cacheControl =
        response.headers.get("Cache-Control") || "";

      if (
        response.ok &&
        response.type === "basic" &&
        !cacheControl.includes("no-store")
      ) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }

      return response;
    } catch (error) {
      return Response.error();
    }
  })());
});
