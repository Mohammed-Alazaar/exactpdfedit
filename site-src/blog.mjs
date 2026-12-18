// Blog pages rendered on the server (api/blog.js) so search engines get full HTML.
import { marked } from "marked";
// Loaded defensively: if the sanitizer can't load, posts are shown as plain text instead of failing the page.
let sanitizeHtml = null;
try { sanitizeHtml = (await import("sanitize-html")).default; } catch (e) { console.error("sanitize-html failed to load", e); }
import { LANGS, BLOG_LANGS, UI, SITE, prefix, esc, head, header, footer, tail, dropZone } from "./layout.mjs";

export { rest } from "./supa.mjs";

const LOCALE = { en: "en-US", ar: "ar", tr: "tr-TR", de: "de-DE", es: "es-ES", fr: "fr-FR" };
const fmtDate = (d, lang) => new Date(d).toLocaleDateString(LOCALE[lang], { year: "numeric", month: "long", day: "numeric" });
const plain = (s) => String(s || "").replace(/<[^>]*>/g, " ");
const words = (md) => plain(md).split(/\s+/).filter(Boolean).length;
const minutes = (md) => Math.max(1, Math.round(plain(md).split(/\s+/).filter(Boolean).length / 200));

// Posts are stored as HTML (TinyMCE) or, for older posts, Markdown. Either way the output is sanitized.
const ALIGN = [/^(left|right|center|justify|start|end)$/];
const SAFE = {
  allowedTags: ["h2", "h3", "h4", "h5", "h6", "p", "br", "hr", "blockquote", "pre", "code", "span", "div", "strong", "b", "em", "i", "u", "s", "del", "ins", "sub", "sup", "mark", "small",
    "ul", "ol", "li", "dl", "dt", "dd", "a", "img", "figure", "figcaption", "table", "thead", "tbody", "tfoot", "tr", "th", "td", "caption", "colgroup", "col", "details", "summary", "iframe"],
  allowedAttributes: {
    "*": ["dir", "lang", "id", "style", "title"],
    a: ["href", "name", "target", "rel"],
    img: ["src", "alt", "width", "height", "loading"],
    code: ["class"], pre: ["class"],
    td: ["colspan", "rowspan", "scope"], th: ["colspan", "rowspan", "scope"], col: ["span"],
    iframe: ["src", "width", "height", "allow", "allowfullscreen", "title", "frameborder"],
    ol: ["start", "type"],
  },
  allowedClasses: { code: [/^language-[\w-]+$/], pre: [/^language-[\w-]+$/] },
  allowedStyles: { "*": { "text-align": ALIGN, "direction": [/^(rtl|ltr)$/], "float": [/^(left|right|none)$/],
    "width": [/^\d+(\.\d+)?(px|%)$/], "height": [/^\d+(\.\d+)?(px|%)$/], "max-width": [/^\d+(\.\d+)?(px|%)$/],
    "margin-left": [/^(auto|\d+px)$/], "margin-right": [/^(auto|\d+px)$/], "padding-left": [/^\d+px$/], "padding-right": [/^\d+px$/],
    "color": [/^#[0-9a-f]{3,8}$/i, /^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/], "background-color": [/^#[0-9a-f]{3,8}$/i, /^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/] } },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["https", "http"] },
  exclusiveFilter: (frame) => frame.tag === "iframe" && !frame.attribs.src,
  allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com", "player.vimeo.com"],
  transformTags: {
    h1: "h2",
    a: (tag, attribs) => {
      const ext = /^https?:\/\//i.test(attribs.href || "") && !/^https?:\/\/(www\.)?exactpdfedit\.com/i.test(attribs.href);
      if (ext || attribs.target === "_blank") attribs.rel = "noopener" + (ext ? " nofollow" : "");
      return { tagName: "a", attribs };
    },
    img: (tag, attribs) => ({ tagName: "img", attribs: { ...attribs, loading: "lazy" } }),
  },
};
export const bodyHtml = (body) => !sanitizeHtml ? `<p>${esc(plain(body))}</p>` : sanitizeHtml(/^\s*</.test(body || "") ? body : marked.parse(body || "", { gfm: true, breaks: false }), SAFE);
const BLOG_ICON = '<svg class="i" viewBox="0 0 24 24"><path d="M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h4"/></svg>';
const safeUrl = (u) => (/^https:\/\//i.test(u || "") ? u : "");

export function renderList(lang, posts, altLangs) {
  const u = UI[lang], P = prefix(lang);
  const alt = Object.fromEntries(altLangs.filter((l) => BLOG_LANGS.includes(l)).map((l) => [l, prefix(l) + "/blog"]));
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
  return head({ lang, title: `${u.blogTitle}`, description: u.blogLede, path: P + "/blog", alt, noindex: !posts.length,
    jsonld: { "@context": "https://schema.org", "@type": "Blog", name: u.blogTitle, description: u.blogLede, url: SITE + P + "/blog", inLanguage: lang,
      publisher: { "@type": "Organization", "@id": SITE + "/#org", name: "ExactPDFEdit", url: SITE + "/" },
      blogPost: posts.slice(0, 50).map((p) => ({ "@type": "BlogPosting", headline: p.title, description: p.description, url: SITE + P + "/blog/" + p.slug, datePublished: p.published_at })) } })
    + header(lang, alt) + body + footer(lang, alt) + tail();
}

export function renderPost(lang, p, altLangs) {
  const u = UI[lang], P = prefix(lang), path = `${P}/blog/${p.slug}`;
  const alt = Object.fromEntries(altLangs.map((l) => [l, `${prefix(l)}/blog/${p.slug}`]));
  const html = bodyHtml(p.body_md);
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
  const posting = { "@type": "BlogPosting", headline: p.title, description: p.description,
    datePublished: p.published_at, dateModified: p.updated_at || p.published_at, inLanguage: lang, mainEntityOfPage: SITE + path,
    image: cover || undefined, url: SITE + path, wordCount: words(p.body_md),
    author: { "@type": "Organization", name: "ExactPDFEdit", url: SITE + "/" },
    publisher: { "@type": "Organization", "@id": SITE + "/#org", name: "ExactPDFEdit", url: SITE + "/", logo: { "@type": "ImageObject", url: SITE + "/assets/logo-512.png" } },
    isPartOf: { "@type": "Blog", name: u.blogTitle, url: SITE + P + "/blog" },
    about: { "@type": "WebApplication", name: "ExactPDFEdit", url: SITE + P + "/", applicationCategory: "BusinessApplication", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } } };
  const crumbs = { "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ExactPDFEdit", item: SITE + P + "/" },
    { "@type": "ListItem", position: 2, name: u.blog, item: SITE + P + "/blog" },
    { "@type": "ListItem", position: 3, name: p.title, item: SITE + path }] };
  return head({ lang, title: `${p.title} | ExactPDFEdit`, description: p.description || p.title, path, alt, jsonld: { "@context": "https://schema.org", "@graph": [posting, crumbs] }, ogType: "article", image: cover })
    + header(lang, alt) + body + footer(lang, alt) + tail();
}

export function renderNotFound(lang) {
  const u = UI[lang], P = prefix(lang);
  return head({ lang, title: `${u.notFound} | ExactPDFEdit`, description: u.notFound, path: P + "/blog", noindex: true })
    + header(lang, null) + `<main class="doc"><h1>${esc(u.notFound)}</h1><p style="margin-top:24px"><a class="btn primary" href="${P}/blog">${esc(u.backToBlog)}</a></p></main>` + footer(lang, null) + tail();
}

export { LANGS };
