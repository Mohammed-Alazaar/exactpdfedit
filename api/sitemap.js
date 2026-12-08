// sitemap.xml: static pages in every language plus published blog posts.
import { LANGS, SITE, prefix } from "../site-src/layout.mjs";
import PAGES from "../site-src/pages.gen.mjs";
import { rest } from "../site-src/blog.mjs";

const x = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
function entry(paths, lastmod) {
  // one <url> per language, each listing all language alternates
  return LANGS.filter((l) => paths[l]).map((l) => `  <url><loc>${x(SITE + paths[l])}</loc>${lastmod ? `<lastmod>${lastmod.slice(0, 10)}</lastmod>` : ""}
${LANGS.filter((k) => paths[k]).map((k) => `    <xhtml:link rel="alternate" hreflang="${k}" href="${x(SITE + paths[k])}"/>`).join("\n")}${paths.en && Object.keys(paths).length > 1 ? `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${x(SITE + paths.en)}"/>` : ""}
  </url>`).join("\n");
}

export default async function handler(req, res) {
  const all = (p) => Object.fromEntries(LANGS.map((l) => [l, prefix(l) + p]));
  // Static pages come from site-src/pages.gen.mjs (written by `npm run gen`), grouped into language versions.
  const groups = new Map();
  for (const p of PAGES) {
    const base = p.path.replace(/^\/(ar|tr)(?=\/)/, "");
    if (!groups.has(base)) groups.set(base, { paths: {}, lastmod: "" });
    const g = groups.get(base); g.paths[p.lang] = p.path; if (p.lastmod > g.lastmod) g.lastmod = p.lastmod;
  }
  const parts = [...groups.entries()].sort(([a], [b]) => (a === "/" ? -1 : b === "/" ? 1 : 0)).map(([, g]) => entry(g.paths, g.lastmod));
  let newest = PAGES.map((p) => p.lastmod).sort().pop() || "";
  const blogAt = parts.length;
  try {
    const posts = await rest("posts?select=lang,slug,updated_at,published_at&status=eq.published&limit=5000");
    const bySlug = {};
    for (const p of posts) (bySlug[p.slug] ||= {})[p.lang] = p;
    for (const [slug, langs] of Object.entries(bySlug)) {
      const paths = Object.fromEntries(Object.keys(langs).map((l) => [l, `${prefix(l)}/blog/${slug}`]));
      const last = Object.values(langs).map((p) => p.updated_at || p.published_at).filter(Boolean).sort().pop();
      if (last && last.slice(0, 10) > newest) newest = last.slice(0, 10);
      parts.push(entry(paths, last));
    }
  } catch (e) { console.error(e); }
  parts.splice(blogAt, 0, entry(all("/blog"), newest));
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=600, stale-while-revalidate=86400");
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${parts.join("\n")}
</urlset>
`);
}
