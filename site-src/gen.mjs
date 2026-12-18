// Generates the static marketing pages. Run: node site-src/gen.mjs
// Output: index.html, <tool>.html and the same under ar/ and tr/.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LANGS, TOOLS, UI, SITE, COMPANY, prefix, esc, head, header, footer, tail, dropZone } from "./layout.mjs";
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
  isAccessibleForFree: true, browserRequirements: "Requires JavaScript and WebAssembly", publisher: { "@id": SITE + "/#org" },
  creator: { "@id": SITE + "/#developer" },
});
// Who runs the site and what it is: lets search engines and AI assistants tie every page to one entity.
const org = () => ({ "@type": "Organization", "@id": SITE + "/#org", name: "ExactPDFEdit", url: SITE + "/",
  logo: SITE + "/assets/logo-512.png", email: "hello@exactpdfedit.com",
  parentOrganization: { "@type": "Organization", "@id": SITE + "/#developer", name: COMPANY.name, legalName: COMPANY.legalName, url: COMPANY.url } });
const site = (lang) => ({ "@type": "WebSite", "@id": SITE + "/#website", name: "ExactPDFEdit", url: SITE + "/", inLanguage: LANGS, publisher: { "@id": SITE + "/#org" } });
const howTo = (name, desc, steps, url) => ({ "@type": "HowTo", name, description: desc, url, totalTime: "PT2M",
  tool: { "@type": "HowToTool", name: "ExactPDFEdit (free, in the browser)" },
  step: steps.map(([h, p], i) => ({ "@type": "HowToStep", position: i + 1, name: h, text: p })) });
const faqLd = (faq) => ({ "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: strip(q), acceptedAnswer: { "@type": "Answer", text: strip(a) } })) });

for (const lang of LANGS) {
  const P = prefix(lang);
  // home
  {
    const m = homeMeta(lang), alt = alts("/");
    const html = head({ lang, title: m.title, description: m.description, path: P + "/", alt,
      jsonld: { "@context": "https://schema.org", "@graph": [org(), site(lang), app(lang, SITE + P + "/", m.description), faqLd(homeFaq(lang))] } })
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
      app(lang, url, pg.desc), faqLd(pg.faq), howTo(pg.h1, pg.desc, pg.steps, url),
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: u.home, item: SITE + P + "/" }, { "@type": "ListItem", position: 2, name: t.t[lang], item: url }] },
    ] };
    const html = head({ lang, title: pg.title, description: pg.desc, path: P + "/" + t.slug, alt, jsonld }) + header(lang, alt) + body + footer(lang, alt) + tail();
    write((lang === "en" ? "" : lang + "/") + t.slug + ".html", html);
  }
}

// ---------- page list for /sitemap.xml ----------
// Every indexable HTML page (root, /ar/, /tr/) is listed automatically. A page's lastmod changes only
// when its HTML changes, so adding or editing a page and running `npm run gen` keeps the sitemap current.
{
  const crypto = await import("node:crypto");
  const OUT = path.join(ROOT, "site-src/pages.gen.mjs");
  const SKIP = new Set(["404", "account", "admin", "files"]);
  let prev = {};
  try { prev = Object.fromEntries((await import(OUT + "?t=" + Date.now())).default.map((p) => [p.path, p])); } catch {}
  const today = new Date().toISOString().slice(0, 10), pages = [];
  for (const dir of ["", ...LANGS.filter((l) => l !== "en")]) {
    for (const f of fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(".html")).sort()) {
      const name = f.replace(/\.html$/, "");
      if (!dir && SKIP.has(name)) continue;
      const html = fs.readFileSync(path.join(ROOT, dir, f), "utf8");
      if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) continue;
      const p = (dir ? "/" + dir : "") + (name === "index" ? "/" : "/" + name);
      // ignore the year in footers etc. by hashing the main content only when present
      const hash = crypto.createHash("sha1").update(html).digest("hex").slice(0, 12);
      pages.push({ path: p, lang: dir || "en", hash, lastmod: prev[p]?.hash === hash ? prev[p].lastmod : today });
    }
  }
  fs.writeFileSync(OUT, "// Generated by site-src/gen.mjs. Do not edit by hand.\nexport default " + JSON.stringify(pages, null, 1) + ";\n");
  console.log("wrote site-src/pages.gen.mjs", pages.length, "pages");
}
