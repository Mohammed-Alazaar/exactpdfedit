// Copies the editor and the pages it needs from the website into the Android app, so the app works offline.
// Gradle runs this before every build. Run by hand: node android/bundle-web.mjs <output folder>
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, "..");
const OUT = path.resolve(process.argv[2] || path.join(HERE, "app/build/web"), "www");
const PAGES = ["editor.html", "account.html", "files.html", "privacy.html", "terms.html", "licenses.html", "imprint.html"];
const FILES = ["app.js", "engine.js", "tools.js", "mupdf.js", "mupdf-wasm.js", "mupdf-wasm.wasm", "sample.pdf", "sample-ar.pdf", "favicon.ico",
  "hb", "fonts", "vendor/tesseract", "vendor/supabase-2.119.2.js", "vendor/supabase-LICENSE"];
const SKIP_ASSETS = new Set(["clarity.js", "welcome.js", "og-image.png"]);

fs.rmSync(OUT, { recursive: true, force: true });
const put = (rel, from = path.join(ROOT, rel)) => { const to = path.join(OUT, rel); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.cpSync(from, to, { recursive: true }); };
FILES.forEach((f) => put(f));
for (const f of fs.readdirSync(path.join(ROOT, "assets"))) if (!SKIP_ASSETS.has(f)) put("assets/" + f);
put("app", path.join(HERE, "web"));

for (const p of PAGES) {
  let h = fs.readFileSync(path.join(ROOT, p), "utf8");
  // No analytics, ads, web manifest or online fonts in the app.
  h = h.replace(/[ \t]*<script[^>]*(clarity\.js|adsbygoogle\.js|googletagmanager|welcome\.js)[^>]*><\/script>\n?/g, "")
    .replace(/[ \t]*<link[^>]*(fonts\.googleapis\.com|fonts\.gstatic\.com|rel="manifest")[^>]*>\n?/g, "");
  const at = h.indexOf("<head>");
  if (at < 0) throw new Error(p + ": no <head>");
  h = h.replace("</head>", '<link rel="stylesheet" href="/app/fonts.css">\n<script src="/app/native.js"></script>\n</head>');
  const bad = h.match(/<(script|link|img|iframe)[^>]*(src|href)="https?:\/\/(?!www\.exactpdfedit\.com)[^"]*"/);
  if (bad) throw new Error(`${p} loads something from the internet: ${bad[0]}`);
  fs.writeFileSync(path.join(OUT, p), h);
}
// Android's packager unpacks and renames *.gz files, so they get another ending here; the app maps it back.
(function gz(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) gz(f); else if (e.name.endsWith(".gz")) fs.renameSync(f, f + ".bin"); } })(OUT);
console.log("Bundled the editor into", OUT);
