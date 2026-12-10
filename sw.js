// ExactPDFEdit service worker: lets the editor open and work without internet.
// Code (html/js/css) is network-first, so a new release shows up on the next visit;
// big files that rarely change (engine, fonts, OCR data) are cache-first.
const V = "epe-v1";
const SHELL = ["/editor", "/app.js", "/engine.js", "/tools.js", "/mupdf.js", "/mupdf-wasm.js", "/mupdf-wasm.wasm",
  "/assets/i18n.js", "/assets/theme.js", "/assets/account.css", "/assets/favicon.svg", "/assets/editor-cloud.js", "/assets/handoff.js",
  "/hb/index.mjs", "/hb/harfbuzz.js", "/hb/harfbuzz.wasm"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(V).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("epe-v") && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

const BIG = /\.(wasm|ttf|gz|json)$|^\/vendor\/|^\/fonts\//;
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  // a PDF shared to the installed app from another app (Android share sheet)
  if (req.method === "POST" && url.origin === location.origin && url.pathname === "/editor-share") { e.respondWith(takeShare(req)); return; }
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
  if (BIG.test(url.pathname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { if (r.ok) { const cp = r.clone(); caches.open(V).then((c) => c.put(req, cp)); } return r; })));
    return;
  }
  const isEditor = req.mode === "navigate" && /^\/editor(\.html)?$/.test(url.pathname);
  const cacheable = isEditor || SHELL.includes(url.pathname) || /\.(js|mjs|css|svg|pdf)$/.test(url.pathname);
  if (!cacheable) return;
  e.respondWith(fetch(req).then((r) => {
    if (r.ok) { const cp = r.clone(); caches.open(V).then((c) => c.put(isEditor ? "/editor" : req, cp)); }
    return r;
  }).catch(() => caches.match(isEditor ? "/editor" : req, { ignoreSearch: isEditor }).then((hit) => hit || Response.error())));
});

async function takeShare(req) {
  try {
    const fd = await req.formData();
    const f = fd.getAll("file").find((x) => x && x.size);
    if (f) {
      const c = await caches.open("epe-share");
      await c.put("/shared-file", new Response(f, { headers: { "x-name": encodeURIComponent(f.name || "shared.pdf"), "content-type": f.type || "application/pdf" } }));
    }
  } catch (_) {}
  return Response.redirect("/editor?shared=1", 303);
}
