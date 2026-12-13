// WebDeck offline cache.
// The app files are fetched from the network first so updates appear on the
// next load, with the cached copy used when offline. Images from other
// origins (website logos and remote artwork) are served from the cache
// straight away and refreshed in the background. A logo therefore stays
// visible when its website is unreachable, and an updated logo is picked up
// on the following visit. Nothing here contacts any server the page itself
// would not.
const SHELL_CACHE = "webdeck-shell-v1";
const IMAGE_CACHE = "webdeck-images-v1";
const IMAGE_LIMIT = 300;
const SHELL = [
  "./",
  "style.css",
  "script.js",
  "site.webmanifest",
  "fonts/manrope-latin-wght-normal.woff2",
  "webdeck-logo-transparent.png?brand=2",
  "webdeck-transparent-32.png?brand=2",
  "webdeck-transparent-16.png?brand=2",
  ...[
    "anilist",
    "backloggd",
    "calendar",
    "canva",
    "chatgpt",
    "claude",
    "drive",
    "figma",
    "github",
    "gmail",
    "letterboxd",
    "linkedin",
    "notion",
    "reddit",
    "spotify",
    "vscode",
    "youtube",
  ].map((name) => `icons/${name}.svg`),
];
const scope = new URL("./", self.location).pathname;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => Promise.all(SHELL.map((path) => cache.add(path).catch(() => {}))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("webdeck-") && ![SHELL_CACHE, IMAGE_CACHE].includes(key))
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith(scope)) event.respondWith(networkFirst(event));
  } else if (request.destination === "image" && /^https?:$/.test(url.protocol)) {
    event.respondWith(cachedImage(event));
  }
});

async function networkFirst(event) {
  const { request } = event;
  const cache = await caches.open(SHELL_CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) event.waitUntil(cache.put(request, response.clone()).catch(() => {}));
    return response;
  } catch (error) {
    const cached =
      (await cache.match(request)) ||
      (request.mode === "navigate" ? await cache.match("./") : undefined) ||
      (await cache.match(request, { ignoreSearch: true }));
    if (cached) return cached;
    throw error;
  }
}

async function cachedImage(event) {
  const { request } = event;
  const cache = await caches.open(IMAGE_CACHE);
  const cached = await cache.match(request);
  const network = fetch(request).then(async (response) => {
    // Cross-origin images are usually opaque, so their status is unknown.
    // A removed logo then fails to decode and the card falls back.
    if (response.ok || response.type === "opaque") {
      await cache.put(request, response.clone());
      await trim(cache);
    }
    return response;
  });
  if (cached) {
    event.waitUntil(network.catch(() => {}));
    return cached;
  }
  return network.catch(() => Response.error());
}

async function trim(cache) {
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - IMAGE_LIMIT)).map((key) => cache.delete(key)));
}
