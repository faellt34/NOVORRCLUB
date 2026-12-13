// Cache only a generic offline screen. No API responses, accounts, coupons, or payments are cached.
const OFFLINE_CACHE = "rrclub-offline-v1";
const OFFLINE_PAGE = "/offline.html";
self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(OFFLINE_CACHE);
    await cache.add(new Request(OFFLINE_PAGE, { cache: "reload" }));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) =>
      key.startsWith("club-shell-") || key.startsWith("rrclub-static-mobile3-") ||
      (key.startsWith("rrclub-offline-") && key !== OFFLINE_CACHE)
    ).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || req.mode !== "navigate") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin ||
      /^\/(?:api|payment|pagamento|auth)(?:\/|$)/i.test(url.pathname)) return;
  event.respondWith(fetch(req).catch(async () => {
    const cache = await caches.open(OFFLINE_CACHE);
    return (await cache.match(OFFLINE_PAGE)) || Response.error();
  }));
});
