// sitemap.xml: static pages in every language plus published blog posts.
import { LANGS, TOOLS, SITE, prefix } from "../site-src/layout.mjs";
import { rest } from "../site-src/blog.mjs";

const x = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
function entry(paths, lastmod) {
  // one <url> per language, each listing all language alternates
  return LANGS.filter((l) => paths[l]).map((l) => `  <url><loc>${x(SITE + paths[l])}</loc>${lastmod ? `<lastmod>${lastmod.slice(0, 10)}</lastmod>` : ""}
${LANGS.filter((k) => paths[k]).map((k) => `    <xhtml:link rel="alternate" hreflang="${k}" href="${x(SITE + paths[k])}"/>`).join("\n")}
  </url>`).join("\n");
}

export default async function handler(req, res) {
  const all = (p) => Object.fromEntries(LANGS.map((l) => [l, prefix(l) + p]));
  const parts = [entry(all("/")), ...TOOLS.map((t) => entry(all("/" + t.slug))), entry(all("/blog")),
    entry({ en: "/editor" }), entry({ en: "/privacy" }), entry({ en: "/terms" }), entry({ en: "/licenses" })];
  try {
    const posts = await rest("posts?select=lang,slug,updated_at&status=eq.published&limit=5000");
    const bySlug = {};
    for (const p of posts) (bySlug[p.slug] ||= {})[p.lang] = p;
    for (const [slug, langs] of Object.entries(bySlug)) {
      const paths = Object.fromEntries(Object.keys(langs).map((l) => [l, `${prefix(l)}/blog/${slug}`]));
      const last = Object.values(langs).map((p) => p.updated_at).sort().pop();
      parts.push(entry(paths, last));
    }
  } catch (e) { console.error(e); }
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${parts.join("\n")}
</urlset>
`);
}
