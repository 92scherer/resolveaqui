const CACHE_NAME = "arrumaaqui-v1";

const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json?v=2",
  "./icon-192.png?v=2",
  "./icon-512.png?v=2"
];

// Instalação: guarda os arquivos principais em cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// Ativação: remove versões antigas do cache (ex: resolveaqui)
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

// Interceptação: ignora chamadas da API do Google Apps Script e usa Network-First no app
self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") return;
  if (request.url.includes("script
