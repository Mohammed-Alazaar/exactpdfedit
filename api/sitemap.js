// sitemap.xml: static pages in every language plus published blog posts.
import { LANGS, BLOG_LANGS, LANG_NAME, SITE, prefix, esc, head, header, footer, tail } from "../site-src/layout.mjs";
import PAGES from "../site-src/pages.gen.mjs";
import { rest } from "../site-src/supa.mjs";

const x = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
function entry(paths, lastmod) {
  // One <url> per address. Language versions are linked with hreflang tags in each page's <head>,
  // so the sitemap stays plain (browsers then show it as a readable XML tree).
  return LANGS.filter((l) => paths[l]).map((l) => `  <url>
    <loc>${x(SITE + paths[l])}</loc>${lastmod ? `
    <lastmod>${lastmod.slice(0, 10)}</lastmod>` : ""}
  </url>`).join("\n");
}

export default async function handler(req, res) {
  const all = (p) => Object.fromEntries(LANGS.map((l) => [l, prefix(l) + p]));
  // Static pages come from site-src/pages.gen.mjs (written by `npm run gen`), grouped into language versions.
  const groups = new Map();
  for (const p of PAGES) {
    const base = p.path.replace(new RegExp(`^/(${LANGS.filter((l) => l !== "en").join("|")})(?=/)`), "");
    if (!groups.has(base)) groups.set(base, { paths: {}, lastmod: "" });
    const g = groups.get(base); g.paths[p.lang] = p.path; if (p.lastmod > g.lastmod) g.lastmod = p.lastmod;
  }
  const items = [...groups.entries()].sort(([a], [b]) => (a === "/" ? -1 : b === "/" ? 1 : 0)).map(([, g]) => ({ paths: g.paths, lastmod: g.lastmod, kind: "page" }));
  let newest = PAGES.map((p) => p.lastmod).sort().pop() || "";
  const blogAt = items.length;
  try {
    const posts = await rest("posts?select=lang,slug,updated_at,published_at&status=eq.published&limit=5000");
    const bySlug = {};
    for (const p of posts) (bySlug[p.slug] ||= {})[p.lang] = p;
    for (const [slug, langs] of Object.entries(bySlug)) {
      const paths = Object.fromEntries(Object.keys(langs).map((l) => [l, `${prefix(l)}/blog/${slug}`]));
      const last = Object.values(langs).map((p) => p.updated_at || p.published_at).filter(Boolean).sort().pop();
      if (last && last.slice(0, 10) > newest) newest = last.slice(0, 10);
      items.push({ paths, lastmod: last, kind: "post", slug });
    }
  } catch (e) { console.error(e); }
  const blogLangs = new Set(["en", ...items.filter((i) => i.kind === "post").flatMap((i) => Object.keys(i.paths))]);
  items.splice(blogAt, 0, { paths: Object.fromEntries(BLOG_LANGS.filter((l) => blogLangs.has(l)).map((l) => [l, prefix(l) + "/blog"])), lastmod: newest, kind: "page" });
  res.setHeader("Cache-Control", "public, s-maxage=600, stale-while-revalidate=86400");
  // /sitemap (no .xml) is the same list as a normal web page for people; browsers no longer style raw XML.
  if (new URL(req.url, "http://x").searchParams.get("view") === "html") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.status(200).send(htmlView(items));
  }
  const parts = items.map((i) => entry(i.paths, i.lastmod));
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${parts.join("\n")}
</urlset>
`);
}

function htmlView(items) {
  const row = (i) => {
    const main = i.paths.en || Object.values(i.paths)[0];
    return `<tr><td><a href="${esc(main)}">${esc(SITE + main)}</a></td><td class="d">${esc((i.lastmod || "").slice(0, 10))}</td>
      <td>${LANGS.filter((l) => i.paths[l]).map((l) => `<a class="lg" href="${esc(i.paths[l])}" hreflang="${l}">${esc(LANG_NAME[l])}</a>`).join(" ")}</td></tr>`;
  };
  const urls = items.reduce((n, i) => n + Object.keys(i.paths).length, 0);
  const table = (title, list) => list.length ? `<h2>${title}</h2><div class="tw"><table class="atable"><thead><tr><th>Page</th><th>Last updated</th><th>Languages</th></tr></thead><tbody>${list.map(row).join("")}</tbody></table></div>` : "";
  const body = `<main class="doc sm-page">
  <h1>Sitemap</h1>
  <p class="lede">Every page on ExactPDFEdit (${urls} addresses in ${LANGS.length} languages). Search engines read the same list at <a href="/sitemap.xml">/sitemap.xml</a>; it updates automatically when pages or blog posts are added.</p>
  ${table("Pages", items.filter((i) => i.kind === "page"))}
  ${table("Blog posts", items.filter((i) => i.kind === "post"))}
  <style>.sm-page{max-width:1100px}.sm-page h2{margin-top:36px}.sm-page .tw{overflow-x:auto}.sm-page table{width:100%;border-collapse:collapse;font-size:15px}
  .sm-page th,.sm-page td{text-align:start;padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:top}.sm-page th{font-size:12px;text-transform:uppercase;color:var(--mute)}
  .sm-page td a{color:var(--ink);text-decoration:none;word-break:break-all}.sm-page td a:hover{color:var(--red)}.sm-page .d{white-space:nowrap;color:var(--mute)}
  .sm-page .lg{display:inline-block;font-size:12px;border:1px solid var(--line);border-radius:6px;padding:0 6px;margin:0 4px 4px 0;color:var(--mute)}</style>
</main>`;
  return head({ lang: "en", title: "Sitemap | ExactPDFEdit", description: "All pages and blog posts on ExactPDFEdit.", path: "/sitemap" })
    + header("en", null) + body + footer("en", null) + tail();
}
