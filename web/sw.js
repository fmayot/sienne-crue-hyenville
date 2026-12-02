// Service Worker for Sienne Alerte Crue PWA
// Network-first with cache:"no-store" so iPhone standalone PWAs ALWAYS get fresh UI & forecast data!
const CACHE_NAME = "sienne-crue-v7";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./push-config.js",
  "./icon-192.png",
  "./icon-512.png",
  "./icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        STATIC_ASSETS.map((url) =>
          fetch(url, { cache: "no-store" })
            .then((res) => (res.ok ? cache.put(url, res) : null))
            .catch(() => null)
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Always bypass browser HTTP cache (no-store) for HTML, JSON, JS so iPhone PWA never gets stuck
  const isFreshAsset =
    event.request.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".json") ||
    url.pathname.endsWith(".js");

  event.respondWith(
    fetch(event.request, isFreshAsset ? { cache: "no-store" } : undefined)
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

// Native Web Push handler (works on iPhone iOS 16.4+ PWA, Android, macOS, Windows)
self.addEventListener("push", (event) => {
  let payload = {
    title: "🌊 Alerte Crue — La Sienne (Hyenville)",
    body: "Une mise à jour de vigilance crue est disponible.",
    url: "./index.html",
    tag: "sienne-crue-alert",
  };
  if (event.data) {
    try {
      payload = Object.assign(payload, event.data.json());
    } catch {
      payload.body = event.data.text();
    }
  }
  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: "./icon-192.png",
      badge: "./icon-192.png",
      tag: payload.tag || "sienne-crue-alert",
      renotify: true,
      data: { url: payload.url || "./index.html" },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "./index.html";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ("focus" in client) {
          client.navigate(targetUrl).catch(() => {});
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
