// public/service-worker.js
const CACHE_NAME = "krushisetu-v3";
const urlsToCache = [
  "/",
  "/login",
  "/signup",
  "/marketplace",
  "/offline.html",
  "/css/home.css",
  "/css/navbar.css",
  "/css/footer.css",
  "/css/auth.css",
  "/css/market.css",
  "/vendor/bootstrap/css/bootstrap.min.css",
  "/vendor/bootstrap/js/bootstrap.bundle.min.js",
];



// ✅ Install: pre-cache core assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Caching core assets...");
      return cache.addAll(urlsToCache);
    })
  );
  self.skipWaiting();
});

// ✅ Activate: remove old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.map((name) => {
        if (name !== CACHE_NAME) {
          console.log("Deleting old cache:", name);
          return caches.delete(name);
        }
      }))
    )
  );
  self.clients.claim();
});

// ✅ Fetch: serve cached pages offline
self.addEventListener("fetch", (event) => {
  const req = event.request;

  // Only handle GET requests
  if (req.method !== "GET") return;

  event.respondWith(
    fetch(req)
      .then((response) => {
        // Cache successful responses dynamically
        if (response.status === 200 && response.type === "basic") {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, responseClone));
        }
        return response;
      })
      .catch(async () => {
        // ⚙️ Offline fallback handling
        const cachedResponse = await caches.match(req);
        if (cachedResponse) return cachedResponse;

        // Serve offline.html for navigation requests (like /login, /)
        if (req.mode === "navigate") {
          return caches.match("/offline.html");
        }
      })
  );
});
