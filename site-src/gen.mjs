// Generates the static marketing pages. Run: node site-src/gen.mjs
// Output: index.html, <tool>.html and the same under ar/ and tr/.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LANGS, TOOLS, UI, SITE, prefix, esc, head, header, footer, tail, dropZone } from "./layout.mjs";
import { homeMeta, homeBody, homeFaq, demoScript } from "./home.mjs";
import { PAGES, UC_UI } from "./usecases.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const write = (rel, html) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); console.log("wrote", rel); };
const strip = (h) => h.replace(/<[^>]+>/g, "");
const alts = (p) => Object.fromEntries(LANGS.map((l) => [l, prefix(l) + p]));
const CHECK = '<svg class="i" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';

const app = (lang, url, desc) => ({
  "@type": "WebApplication", name: "ExactPDFEdit", url, description: desc, applicationCategory: "BusinessApplication",
  operatingSystem: "Any (web browser)", inLanguage: lang, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
});
const faqLd = (faq) => ({ "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: strip(q), acceptedAnswer: { "@type": "Answer", text: strip(a) } })) });

for (const lang of LANGS) {
  const P = prefix(lang);
  // home
  {
    const m = homeMeta(lang), alt = alts("/");
    const html = head({ lang, title: m.title, description: m.description, path: P + "/", alt,
      jsonld: { "@context": "https://schema.org", "@graph": [app(lang, SITE + P + "/", m.description), faqLd(homeFaq(lang))] } })
      + header(lang, alt) + homeBody(lang, TOOLS) + footer(lang, alt) + tail(demoScript);
    write((lang === "en" ? "" : lang + "/") + "index.html", html);
  }
  // use-case pages
  for (const t of TOOLS) {
    const pg = PAGES[t.slug][lang], u = UC_UI[lang], alt = alts("/" + t.slug), url = SITE + P + "/" + t.slug;
    const others = TOOLS.filter((x) => x.slug !== t.slug);
    const body = `
<main>
<section class="uc-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${P}/">${esc(u.home)}</a> › <span>${esc(t.t[lang])}</span></nav>
    <h1>${esc(pg.h1)}</h1>
    <p class="lede">${esc(pg.lede)}</p>
    ${dropZone(lang, PAGES[t.slug].tool)}
  </div>
</section>
<section class="band">
  <div class="wrap">
    <div class="sec-head"><h2>${esc(u.how)}</h2></div>
    <div class="steps">${pg.steps.map(([h, p], i) => `<div class="step"><div class="k">${i + 1}</div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("")}</div>
  </div>
</section>
<section class="band alt">
  <div class="wrap two">
    <div class="prose"><h2>${esc(pg.h2)}</h2>${pg.body.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
    <div><h2>${esc(u.benefits)}</h2><ul class="facts" style="flex-direction:column;align-items:flex-start;gap:12px;margin-top:18px;font-size:17px;color:var(--ink)">${pg.benefits.map((b) => `<li>${CHECK}${esc(b)}</li>`).join("")}</ul></div>
  </div>
</section>
<section class="band" id="faq">
  <div class="wrap two">
    <div><h2>${esc(u.faq)}</h2></div>
    <div>${pg.faq.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}</div>
  </div>
</section>
<section class="band alt">
  <div class="wrap">
    <div class="sec-head"><h2>${esc(u.related)}</h2></div>
    <ul class="related">${others.map((o) => `<li><a href="${P}/${o.slug}">${esc(o.t[lang])}</a></li>`).join("")}</ul>
  </div>
</section>
<section class="band cta">
  <div class="wrap">
    <h2>${esc(pg.h1)}</h2>
    <p>${esc(pg.steps.map((s) => s[0]).join(" · "))}</p>
    <a class="btn big" href="/editor${PAGES[t.slug].tool ? "?tool=" + PAGES[t.slug].tool : ""}">${esc(UI[lang].open)}</a>
  </div>
</section>
</main>`;
    const jsonld = { "@context": "https://schema.org", "@graph": [
      app(lang, url, pg.desc), faqLd(pg.faq),
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: u.home, item: SITE + P + "/" }, { "@type": "ListItem", position: 2, name: t.t[lang], item: url }] },
    ] };
    const html = head({ lang, title: pg.title, description: pg.desc, path: P + "/" + t.slug, alt, jsonld }) + header(lang, alt) + body + footer(lang, alt) + tail();
    write((lang === "en" ? "" : lang + "/") + t.slug + ".html", html);
  }
}
