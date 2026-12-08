// Server-rendered blog: /blog, /blog/<slug>, /ar/blog..., /tr/blog... (see rewrites in vercel.json)
import { rest, renderList, renderPost, renderNotFound, LANGS } from "../site-src/blog.mjs";

export default async function handler(req, res) {
  const url = new URL(req.url, "http://x");
  const lang = LANGS.includes(url.searchParams.get("lang")) ? url.searchParams.get("lang") : "en";
  const slug = (url.searchParams.get("slug") || "").toLowerCase();
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  try {
    if (!slug) {
      const posts = await rest(`posts?select=slug,title,description,cover_url,published_at&lang=eq.${lang}&status=eq.published&order=published_at.desc&limit=200`);
      res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=86400");
      return res.status(200).send(renderList(lang, posts, LANGS));
    }
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) { res.status(404).send(renderNotFound(lang)); return; }
    const rows = await rest(`posts?select=lang,slug,title,description,cover_url,body_md,published_at,updated_at&slug=eq.${slug}&status=eq.published`);
    const post = rows.find((r) => r.lang === lang);
    if (!post) { res.setHeader("Cache-Control", "public, s-maxage=60"); return res.status(404).send(renderNotFound(lang)); }
    res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=86400");
    return res.status(200).send(renderPost(lang, post, rows.map((r) => r.lang)));
  } catch (e) {
    console.error(e);
    res.setHeader("Cache-Control", "no-store");
    let html = "";
    try { html = renderNotFound(lang); } catch { html = '<!doctype html><meta charset="utf-8"><title>ExactPDFEdit</title><p>The blog is temporarily unavailable. <a href="/">Back to ExactPDFEdit</a></p>'; }
    return res.status(503).send(html);
  }
}
