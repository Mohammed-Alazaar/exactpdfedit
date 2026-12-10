// /llms.txt: a plain Markdown guide to the site for AI assistants (see https://llmstxt.org).
// Built on request from the same data as the pages and the sitemap, so new tools and blog posts appear automatically.
import { LANGS, LANG_NAME, TOOLS, SITE, prefix } from "../site-src/layout.mjs";
import { homeMeta, homeFaq } from "../site-src/home.mjs";
import { PAGES } from "../site-src/usecases.mjs";
import { rest } from "../site-src/supa.mjs";

const plain = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

export default async function handler(req, res) {
  let posts = [];
  try {
    posts = await rest("posts?select=lang,slug,title,description,published_at&status=eq.published&order=published_at.desc&limit=5000");
  } catch (e) { console.error(e); }
  const en = homeMeta("en");
  const out = [];
  out.push(`# ExactPDFEdit`, ``,
    `> ${en.description}`, ``,
    `ExactPDFEdit (${SITE}/) is a free online PDF editor whose main strength is editing the text that is already in a PDF while keeping the original font, size, colour and position. It runs entirely in the web browser (WebAssembly), so the PDF is not uploaded to a server. No sign-up, no watermark. The site and editor are available in ${LANGS.map((l) => LANG_NAME[l]).join(", ")}.`, ``,
    `## Key facts`, ``,
    `- Price: free. Editing, signing and downloading cost nothing; there is no watermark and no account is required. A free account only adds saved signatures and saved files.`,
    `- Privacy: the file is processed locally in the browser tab and is not uploaded, unless a signed-in user chooses Save.`,
    `- Core feature: click a line of existing PDF text and retype it; the original embedded font is reused when it contains every typed letter, otherwise the closest Times/Arial/Courier lookalike is used for that line only.`,
    `- Old text is removed from the page content, not covered by a white box.`,
    `- Languages and scripts: right-to-left Arabic and Hebrew with correct letter joining, Turkish (İ ı Ğ Ş ₺), Greek, Cyrillic, Chinese, Korean, Devanagari, Bengali, Thai; mixed scripts on one line.`,
    `- Other tools: add text and wrapping text boxes, move and restyle text (font, size, colour, bold, italic, alignment), sign (draw, type or upload), add/replace/move/resize/rotate images, watermarks and stamps, page numbers, fill flat forms and real form fields, highlights, underlines and comments, delete text, find and replace, add, delete, rotate and reorder pages, undo/redo.`,
    `- Page and file tools (all in the browser): merge PDFs, split by pages or ranges (ZIP), compress (three levels), true redaction that removes text and image pixels, PDF to JPG/PNG, JPG/PNG to PDF, OCR of scanned pages (Tesseract; English, Arabic, Turkish, German, Spanish, French) with an optional invisible searchable text layer, AES-256 password protection and removing a known password, viewing and removing metadata, side-by-side compare with the original, preview before download.`,
    `- Installable as an offline web app (PWA); can open PDFs from the system and from the share menu on supported devices.`,
    `- Works in recent Chrome, Edge, Firefox and Safari on desktop and mobile.`,
    `- Not offered: converting PDF to or from Word, Excel or PowerPoint; cracking unknown passwords.`, ``,
    `## Main pages`, ``,
    `- [Home](${SITE}/): ${en.description}`,
    `- [Online editor](${SITE}/editor): open a PDF and edit it in the browser.`,
    `- [Blog](${SITE}/blog): guides on editing, signing and fixing PDFs.`,
    `- [Privacy policy](${SITE}/privacy)`, ``,
    `## Tools`, ``,
    ...TOOLS.map((t) => `- [${t.t.en}](${SITE}/${t.slug}): ${PAGES[t.slug].en.desc}`), ``,
    `## FAQ`, ``,
    ...homeFaq("en").map(([q, a]) => `- **${plain(q)}** ${plain(a)}`), ``,
    `## Other languages`, ``,
    ...LANGS.filter((l) => l !== "en").map((l) => `- ${LANG_NAME[l]} (${l}): [home](${SITE}${prefix(l)}/), [blog](${SITE}${prefix(l)}/blog); every tool page also exists at ${SITE}${prefix(l)}/<tool>, e.g. ${SITE}${prefix(l)}/${TOOLS[0].slug}`), ``);
  const byLang = {};
  for (const p of posts) (byLang[p.lang] ||= []).push(p);
  if (byLang.en?.length) {
    out.push(`## Blog posts (English)`, ``, ...byLang.en.map((p) => `- [${plain(p.title)}](${SITE}/blog/${p.slug})${p.description ? ": " + plain(p.description) : ""}`), ``);
  }
  for (const l of LANGS.filter((l) => l !== "en" && byLang[l]?.length)) {
    out.push(`## Blog posts (${LANG_NAME[l]})`, ``, ...byLang[l].map((p) => `- [${plain(p.title)}](${SITE}${prefix(l)}/blog/${p.slug})`), ``);
  }
  out.push(`## Optional`, ``, `- [Sitemap](${SITE}/sitemap.xml): every page and post in every language.`, `- [Open-source licenses](${SITE}/licenses)`, `- [Legal notice](${SITE}/imprint): ExactPDFEdit is developed and operated by TechParadice (https://www.techparadice.com).`, `- Contact: hello@exactpdfedit.com`, ``);
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.status(200).send(out.join("\n"));
}
