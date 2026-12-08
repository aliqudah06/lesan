/* Lesan – service worker (offline cache).
   Only registered when the app is served over http(s) (localhost:8000 via server.py, or HTTPS).
   Opening index.html directly from disk (file://) does not use it and still works fully. */
const CACHE = "lesan-v10.15.0";
const ASSETS = [
  "./", "index.html", "manifest.json", "css/app.css", "css/testdaf.css", "css/fonts.css",
  "js/content.js", "js/extra.js", "js/content-plus.js", "js/skills-plus.js", "js/readings-plus.js", "js/gen-data.js", "js/gen-grammar.js", "js/open-data.js", "js/i18n.js", "js/i18n-testdaf.js", "js/config.js", "js/grammar-topics.js", "js/grammar-topics-2.js", "js/vocab-themes.js", "js/trail-data.js", "js/trail-data-2.js", "js/app.js", "js/pages.js", "js/install.js", "js/speak-exam-data.js", "js/speak-exam.js", "js/trail.js", "js/checkpoints.js", "js/roleplay-data.js", "js/roleplay.js", "js/motion.js",
  "js/testdaf.js", "js/testdaf-mocks.js", "js/gjudaf-mocks.js", "js/gjudaf-mocks-2.js", "js/gjudaf-mocks-3.js", "js/testdaf-gen.js", "js/testdaf-app.js", "js/goethe-b1.js", "js/goethe-b2.js", "js/goethe-c1.js", "js/goethe-b1-2.js", "js/goethe-b2-2.js", "js/goethe-c1-2.js", "js/goethe-app.js", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png",
  "fonts/ibm-plex-sans-400-latin-ext.woff2", "fonts/ibm-plex-sans-400-latin.woff2", "fonts/ibm-plex-sans-arabic-400-arabic.woff2", "fonts/ibm-plex-sans-arabic-400-latin-ext.woff2", "fonts/ibm-plex-sans-arabic-400-latin.woff2", "fonts/ibm-plex-sans-arabic-500-arabic.woff2", "fonts/ibm-plex-sans-arabic-500-latin-ext.woff2", "fonts/ibm-plex-sans-arabic-500-latin.woff2", "fonts/ibm-plex-sans-arabic-600-arabic.woff2", "fonts/ibm-plex-sans-arabic-600-latin-ext.woff2", "fonts/ibm-plex-sans-arabic-600-latin.woff2", "fonts/ibm-plex-sans-arabic-700-arabic.woff2", "fonts/ibm-plex-sans-arabic-700-latin-ext.woff2", "fonts/ibm-plex-sans-arabic-700-latin.woff2", "fonts/source-serif-4-400-latin-ext.woff2", "fonts/source-serif-4-400-latin.woff2",
];

self.addEventListener("install", (e) => {
  // cache what exists; a missing optional file must not break installation
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(ASSETS.map((a) => c.add(a).catch(() => null)))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.includes("/api/")) return; // progress sync always goes to the network
  // network first (so updates arrive), cache as fallback when offline
  e.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok && res.type === "basic") { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => { }); }
      return res;
    }).catch(() => caches.match(req).then((r) => r || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
