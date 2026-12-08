// Blog pages rendered on the server (api/blog.js) so search engines get full HTML.
import { marked } from "marked";
import { LANGS, UI, SITE, prefix, esc, head, header, footer, tail, dropZone } from "./layout.mjs";
import { SUPABASE_URL, SUPABASE_KEY } from "../assets/config.js";

export async function rest(pathAndQuery) {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/${pathAndQuery}`, { headers: { apikey: SUPABASE_KEY, Accept: "application/json" } });
  if (!r.ok) throw new Error(`Supabase ${r.status}: ${(await r.text()).slice(0, 200)}`);
  return r.json();
}

const LOCALE = { en: "en-US", ar: "ar", tr: "tr-TR" };
const fmtDate = (d, lang) => new Date(d).toLocaleDateString(LOCALE[lang], { year: "numeric", month: "long", day: "numeric" });
const minutes = (md) => Math.max(1, Math.round(String(md).split(/\s+/).filter(Boolean).length / 200));
const BLOG_ICON = '<svg class="i" viewBox="0 0 24 24"><path d="M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h4"/></svg>';
const safeUrl = (u) => (/^https:\/\//i.test(u || "") ? u : "");

export function renderList(lang, posts, altLangs) {
  const u = UI[lang], P = prefix(lang);
  const alt = Object.fromEntries(altLangs.map((l) => [l, prefix(l) + "/blog"]));
  const body = `
<main>
<section class="uc-hero"><div class="wrap"><h1>${esc(u.blogTitle)}</h1><p class="lede">${esc(u.blogLede)}</p></div></section>
<section class="band"><div class="wrap">
  ${posts.length ? `<div class="posts" style="margin-top:0">${posts.map((p) => `
    <a class="post-card" href="${P}/blog/${esc(p.slug)}">
      <div class="cover"${safeUrl(p.cover_url) ? ` style="background-image:url('${esc(safeUrl(p.cover_url))}')"` : ""}>${safeUrl(p.cover_url) ? "" : BLOG_ICON}</div>
      <div class="pc"><time datetime="${esc(p.published_at)}">${esc(fmtDate(p.published_at, lang))}</time><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p></div>
    </a>`).join("")}</div>` : `<div class="empty"><p>${esc(u.noPosts)}</p><a class="btn primary" href="/editor">${esc(u.open)}</a></div>`}
</div></section>
</main>`;
  return head({ lang, title: `${u.blogTitle}`, description: u.blogLede, path: P + "/blog", alt,
    jsonld: { "@context": "https://schema.org", "@type": "Blog", name: u.blogTitle, url: SITE + P + "/blog", inLanguage: lang } })
    + header(lang, alt) + body + footer(lang, alt) + tail();
}

export function renderPost(lang, p, altLangs) {
  const u = UI[lang], P = prefix(lang), path = `${P}/blog/${p.slug}`;
  const alt = Object.fromEntries(altLangs.map((l) => [l, `${prefix(l)}/blog/${p.slug}`]));
  const html = marked.parse(p.body_md || "", { gfm: true, breaks: false });
  const cover = safeUrl(p.cover_url);
  const body = `
<main class="article">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="${P}/blog">${esc(u.backToBlog)}</a></nav>
  <article>
    <h1>${esc(p.title)}</h1>
    <p class="meta"><time datetime="${esc(p.published_at)}">${esc(fmtDate(p.published_at, lang))}</time> · ${minutes(p.body_md)} ${esc(u.minRead)}</p>
    ${cover ? `<img class="cover-img" src="${esc(cover)}" alt="">` : ""}
    <div class="md">${html}</div>
  </article>
  <h2 style="margin:56px 0 0;font-size:24px;text-align:center">${esc(u.postCta)}</h2>
  ${dropZone(lang)}
</main>`;
  const jsonld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description,
    datePublished: p.published_at, dateModified: p.updated_at || p.published_at, inLanguage: lang, mainEntityOfPage: SITE + path,
    image: cover || undefined, publisher: { "@type": "Organization", name: "ExactPDFEdit", url: SITE } };
  return head({ lang, title: `${p.title} | ExactPDFEdit`, description: p.description || p.title, path, alt, jsonld, ogType: "article", image: cover })
    + header(lang, alt) + body + footer(lang, alt) + tail();
}

export function renderNotFound(lang) {
  const u = UI[lang], P = prefix(lang);
  return head({ lang, title: `${u.notFound} | ExactPDFEdit`, description: u.notFound, path: P + "/blog", noindex: true })
    + header(lang, null) + `<main class="doc"><h1>${esc(u.notFound)}</h1><p style="margin-top:24px"><a class="btn primary" href="${P}/blog">${esc(u.backToBlog)}</a></p></main>` + footer(lang, null) + tail();
}

export { LANGS };
