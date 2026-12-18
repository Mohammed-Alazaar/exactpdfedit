// Shared page shell for generated pages (site-src/gen.mjs) and server-rendered blog pages (api/*.js).
import DE from "./i18n/de.mjs";
import ES from "./i18n/es.mjs";
import FR from "./i18n/fr.mjs";
import MORE_EN from "./i18n/more-en.mjs";
import MORE_AR from "./i18n/more-ar.mjs";
import MORE_TR from "./i18n/more-tr.mjs";
import MORE_DE from "./i18n/more-de.mjs";
import MORE_ES from "./i18n/more-es.mjs";
import MORE_FR from "./i18n/more-fr.mjs";
import TP_LOGO from "./techparadice-logo.mjs";
// Canonical host: Vercel serves www and 308-redirects the bare domain to it, so every canonical,
// hreflang, sitemap and llms.txt URL must use www (a canonical that redirects confuses crawlers).
export const SITE = "https://www.exactpdfedit.com";
export const LANGS = ["en", "ar", "tr", "de", "es", "fr"];
// Languages whose blog is linked in the nav.
export const BLOG_LANGS = ["en", "ar", "tr", "de", "es", "fr"];
export const LANG_NAME = { en: "English", ar: "العربية", tr: "Türkçe", de: "Deutsch", es: "Español", fr: "Français" };
export const prefix = (lang) => (lang === "en" ? "" : "/" + lang);
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Use-case pages: slug -> title per language (the page bodies live in usecases.mjs).
export const TOOLS = [
  { slug: "edit-text-in-pdf", t: { en: "Edit text in PDF", ar: "تعديل نص PDF", tr: "PDF'de metin düzenleme" } },
  { slug: "edit-pdf-without-adobe", t: { en: "Edit PDF without Adobe", ar: "تعديل PDF بدون Adobe", tr: "Adobe olmadan PDF düzenleme" } },
  { slug: "edit-arabic-pdf", t: { en: "Edit Arabic PDF", ar: "تعديل ملف PDF عربي", tr: "Arapça PDF düzenleme" } },
  { slug: "change-font-in-pdf", t: { en: "Change font in PDF", ar: "تغيير الخط في PDF", tr: "PDF'de yazı tipi değiştirme" } },
  { slug: "sign-pdf", t: { en: "Sign PDF free", ar: "توقيع PDF مجانًا", tr: "Ücretsiz PDF imzalama" } },
  { slug: "add-text-to-pdf", t: { en: "Add text to PDF", ar: "إضافة نص إلى PDF", tr: "PDF'ye metin ekleme" } },
  { slug: "fill-pdf-form", t: { en: "Fill PDF form", ar: "تعبئة نموذج PDF", tr: "PDF form doldurma" } },
  { slug: "add-image-to-pdf", t: { en: "Add image to PDF", ar: "إضافة صورة إلى PDF", tr: "PDF'ye resim ekleme" } },
  { slug: "edit-images-in-pdf", t: { en: "Edit images in PDF", ar: "تعديل الصور في PDF", tr: "PDF'de resim düzenleme" } },
  { slug: "delete-text-from-pdf", t: { en: "Delete text from PDF", ar: "حذف نص من PDF", tr: "PDF'den metin silme" } },
  { slug: "delete-pages-from-pdf", t: { en: "Delete PDF pages", ar: "حذف صفحات من PDF", tr: "PDF'den sayfa silme" } },
  { slug: "add-watermark-to-pdf", t: { en: "Add watermark to PDF", ar: "إضافة علامة مائية إلى PDF", tr: "PDF'ye filigran ekleme" } },
  { slug: "add-stamp-to-pdf", t: { en: "Add stamp to PDF", ar: "إضافة ختم إلى PDF", tr: "PDF'ye kaşe ekleme" } },
  { slug: "edit-turkish-pdf", t: { en: "Edit Turkish PDF", ar: "تعديل PDF تركي", tr: "Türkçe PDF düzenleme" } },
];
for (const t of TOOLS) { t.t.de = DE.tools[t.slug]; t.t.es = ES.tools[t.slug]; t.t.fr = FR.tools[t.slug]; }
// Tool pages added December 2026 (texts in i18n/more-<lang>.mjs).
export const MORE = { en: MORE_EN, ar: MORE_AR, tr: MORE_TR, de: MORE_DE, es: MORE_ES, fr: MORE_FR };
for (const slug of Object.keys(MORE_EN.names)) TOOLS.push({ slug, t: Object.fromEntries(Object.entries(MORE).map(([l, m]) => [l, m.names[slug]])) });
// The footer lists only the most searched tools; the home page lists them all.
const FOOT = ["edit-text-in-pdf", "sign-pdf", "fill-pdf-form", "edit-arabic-pdf", "merge-pdf", "split-pdf", "compress-pdf", "pdf-to-jpg", "jpg-to-pdf", "ocr-pdf", "redact-pdf", "add-watermark-to-pdf"];
const ALL_TOOLS = { en: "All tools", ar: "كل الأدوات", tr: "Tüm araçlar", de: "Alle Werkzeuge", es: "Todas las herramientas", fr: "Tous les outils" };
const IMG_DZ = {
  en: ["Choose images", "or drop JPG or PNG pictures here. They stay on your device.", "Please choose JPG or PNG pictures."],
  ar: ["اختر صورًا", "أو اسحب صور JPG أو PNG إلى هنا. تبقى على جهازك.", "يرجى اختيار صور JPG أو PNG."],
  tr: ["Resim seçin", "veya JPG ya da PNG resimleri buraya bırakın. Cihazınızda kalırlar.", "Lütfen JPG veya PNG resimler seçin."],
  de: ["Bilder wählen", "oder JPG- bzw. PNG-Bilder hierher ziehen. Sie bleiben auf Ihrem Gerät.", "Bitte wählen Sie JPG- oder PNG-Bilder."],
  es: ["Elegir imágenes", "o suelta aquí imágenes JPG o PNG. Se quedan en tu dispositivo.", "Elige imágenes JPG o PNG."],
  fr: ["Choisir des images", "ou déposez ici des images JPG ou PNG. Elles restent sur votre appareil.", "Veuillez choisir des images JPG ou PNG."],
};

export const UI = {
  en: {
    home: "ExactPDFEdit home", features: "Features", languages: "Languages", blog: "Blog", faq: "FAQ",
    open: "Open the editor", openShort: "Open editor", menu: "Menu", signin: "Sign in", myfiles: "My files", light: "Switch to light mode", dark: "Switch to dark mode",
    product: "Product", tools: "Tools", legal: "Legal", contact: "Contact", editor: "Editor",
    privacy: "Privacy", terms: "Terms", licenses: "Open-source licenses",
    tagline: "Edit the text already in your PDF, free, right in your browser.",
    fine: "Free PDF text editing in your browser.",
    choose: "Choose a PDF", dropHint: "or drop it here. It opens in the editor; your file is not uploaded.",
    notPdf: "Please choose a PDF file.", language: "Language",
    blogTitle: "ExactPDFEdit blog", blogLede: "Guides and tips for editing, signing and fixing PDFs.",
    noPosts: "No posts yet. Check back soon.", readMore: "Read", minRead: "min read",
    postCta: "Fix your own PDF now, free.", backToBlog: "All posts", notFound: "We couldn't find that post.",
  },
  ar: {
    home: "الصفحة الرئيسية لـ ExactPDFEdit", features: "المزايا", languages: "اللغات", blog: "المدونة", faq: "الأسئلة الشائعة",
    open: "افتح المحرّر", openShort: "المحرّر", menu: "القائمة", signin: "تسجيل الدخول", myfiles: "ملفاتي", light: "التبديل إلى الوضع الفاتح", dark: "التبديل إلى الوضع الداكن",
    product: "المنتج", tools: "الأدوات", legal: "قانوني", contact: "تواصل معنا", editor: "المحرّر",
    privacy: "الخصوصية", terms: "الشروط", licenses: "تراخيص المصادر المفتوحة",
    tagline: "عدّل النص الموجود في ملف PDF مجانًا، داخل متصفحك مباشرة.",
    fine: "تعديل نصوص PDF مجانًا في متصفحك.",
    choose: "اختر ملف PDF", dropHint: "أو أفلته هنا. سيُفتح في المحرّر، ولا يُرفع ملفك إلى أي خادم.",
    notPdf: "يرجى اختيار ملف PDF.", language: "اللغة",
    blogTitle: "مدونة ExactPDFEdit", blogLede: "شروحات ونصائح لتعديل ملفات PDF وتوقيعها وإصلاحها.",
    noPosts: "لا توجد مقالات بعد. تابعنا قريبًا.", readMore: "اقرأ", minRead: "دقائق قراءة",
    postCta: "عدّل ملفك الآن مجانًا.", backToBlog: "كل المقالات", notFound: "لم نجد هذا المقال.",
  },
  tr: {
    home: "ExactPDFEdit ana sayfa", features: "Özellikler", languages: "Diller", blog: "Blog", faq: "SSS",
    open: "Düzenleyiciyi aç", openShort: "Düzenleyici", menu: "Menü", signin: "Giriş yap", myfiles: "Dosyalarım", light: "Açık temaya geç", dark: "Koyu temaya geç",
    product: "Ürün", tools: "Araçlar", legal: "Yasal", contact: "İletişim", editor: "Düzenleyici",
    privacy: "Gizlilik", terms: "Koşullar", licenses: "Açık kaynak lisansları",
    tagline: "PDF'nizdeki mevcut metni ücretsiz düzenleyin, doğrudan tarayıcınızda.",
    fine: "Tarayıcınızda ücretsiz PDF metin düzenleme.",
    choose: "PDF seçin", dropHint: "ya da buraya bırakın. Düzenleyicide açılır; dosyanız yüklenmez.",
    notPdf: "Lütfen bir PDF dosyası seçin.", language: "Dil",
    blogTitle: "ExactPDFEdit blog", blogLede: "PDF düzenleme, imzalama ve düzeltme için rehberler ve ipuçları.",
    noPosts: "Henüz yazı yok. Yakında tekrar bakın.", readMore: "Oku", minRead: "dk okuma",
    postCta: "Kendi PDF'nizi şimdi ücretsiz düzeltin.", backToBlog: "Tüm yazılar", notFound: "Bu yazıyı bulamadık.",
  },
};

UI.de = DE.ui;
UI.es = ES.ui;
UI.fr = FR.ui;
// Company that develops and operates the site (footer credit, imprint, schema). Legal details live in /imprint.
export const COMPANY = { name: "TechParadice", legalName: "TechParadice Ltd. Şti.", url: "https://www.techparadice.com" };
const CREDIT = {
  en: { rights: "All rights reserved.", devBy: "Developed by", imprint: "Legal notice" },
  ar: { rights: "جميع الحقوق محفوظة.", devBy: "تطوير", imprint: "البيانات القانونية" },
  tr: { rights: "Tüm hakları saklıdır.", devBy: "Geliştirici:", imprint: "Künye" },
  de: { rights: "Alle Rechte vorbehalten.", devBy: "Entwickelt von", imprint: "Impressum" },
  es: { rights: "Todos los derechos reservados.", devBy: "Desarrollado por", imprint: "Aviso legal" },
  fr: { rights: "Tous droits réservés.", devBy: "Développé par", imprint: "Mentions légales" },
};
for (const l of LANGS) Object.assign(UI[l], CREDIT[l]);

const ICON_SUN = '<svg class="i sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const ICON_MOON = '<svg class="i moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>';

// alt: { en: "/path", ar: "/ar/path", tr: "/tr/path" } for hreflang and the language switch
export function langSwitch(lang, alt) {
  return `<nav class="langsw" aria-label="${esc(UI[lang].language)}">${LANGS.filter((l) => alt[l]).map((l) =>
    `<a href="${esc(alt[l])}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ""}>${LANG_NAME[l]}</a>`).join("")}</nav>`;
}

// Link previews (WhatsApp, Facebook, X, LinkedIn...): every page gets the 1200x630 logo card unless it has its own image (blog cover).
export const OG_IMAGE = SITE + "/assets/og-image.png?v=1";
export function ogImage(image = "") {
  const own = !!image, url = image || OG_IMAGE;
  return `<meta property="og:image" content="${esc(url)}">
<meta property="og:image:secure_url" content="${esc(url)}">` + (own ? "" : `
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">`) + `
<meta property="og:image:alt" content="ExactPDFEdit: edit PDF text free, keep the original font">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(url)}">`;
}

export function head({ lang, title, description, path, alt, extraHead = "", noindex = false, jsonld = null, ogType = "website", image = "" }) {
  const dir = lang === "ar" ? "rtl" : "ltr";
  const fonts = lang === "ar"
    ? "family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&family=Noto+Naskh+Arabic:wght@500"
    : "family=IBM+Plex+Sans:wght@400;500;600&family=Noto+Naskh+Arabic:wght@500";
  const alts = alt ? LANGS.filter((l) => alt[l]).map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${esc(alt[l])}">`).join("\n") +
    (alt.en ? `\n<link rel="alternate" hreflang="x-default" href="${SITE}${esc(alt.en)}">` : "") : "";
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${esc(path)}">`}
${alts}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="ExactPDFEdit">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${esc(path)}">
<meta property="og:locale" content="${{ en: "en_US", ar: "ar_AR", tr: "tr_TR", de: "de_DE", es: "es_ES", fr: "fr_FR" }[lang]}">
${ogImage(image)}
<meta name="theme-color" content="#1c1d1f">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?${fonts}&display=swap" rel="stylesheet">
<script src="/assets/theme.js"></script>
<script src="/assets/nav-account.js"></script>
<script src="/assets/welcome.js" defer></script>
<script src="/assets/clarity.js"></script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1013729582048764" crossorigin="anonymous"></script>
<link rel="stylesheet" href="/assets/site.css">
<link rel="stylesheet" href="/assets/account.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, "\\u003c")}</script>` : ""}
${extraHead}
</head>
<body>`;
}

// Language menu in the header: globe + current language, the list opens on click (all screen sizes).
const SHORT = { en: "EN", ar: "ع", tr: "TR", de: "DE", es: "ES", fr: "FR" };
function langMenu(lang, alt) {
  return `<details class="langmenu"><summary aria-label="${esc(UI[lang].language)}: ${esc(LANG_NAME[lang])}"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg><span class="lm-short">${SHORT[lang]}</span><span class="lm-name">${LANG_NAME[lang]}</span><svg class="i lm-caret" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg></summary>
    <div class="lm-list" role="list">${LANGS.filter((l) => alt[l]).map((l) => `<a role="listitem" href="${esc(alt[l])}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ""}>${LANG_NAME[l]}</a>`).join("")}</div></details>`;
}

// Phone menu (under 820px): one button that holds the links, account, language and theme.
function mobileMenu(lang, alt) {
  const u = UI[lang], P = prefix(lang);
  return `<details class="mnav"><summary aria-label="${esc(u.menu)}"><svg class="i open-i" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg class="i close-i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></summary>
  <div class="mnav-panel">
    <nav aria-label="${esc(u.menu)}"><a href="${P}/#features">${esc(u.features)}</a><a href="${P}/#languages">${esc(u.languages)}</a>${BLOG_LANGS.includes(lang) ? `<a href="${P}/blog">${esc(u.blog)}</a>` : ""}<a href="${P}/#faq">${esc(u.faq)}</a></nav>
    <div class="mnav-acct" data-account-lite data-l-signin="${esc(u.signin)}" data-l-files="${esc(u.myfiles)}"></div>
    ${alt ? `<div class="mnav-row"><span>${esc(u.language)}</span><div class="mnav-langs">${LANGS.filter((l) => alt[l]).map((l) => `<a href="${esc(alt[l])}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ""}>${LANG_NAME[l]}</a>`).join("")}</div></div>` : ""}
    <button class="mnav-theme" type="button" data-theme-toggle data-l-light="${esc(u.light)}" data-l-dark="${esc(u.dark)}">${ICON_SUN}${ICON_MOON}<span class="tlabel">${esc(u.light)}</span></button>
  </div></details>`;
}

export function header(lang, alt) {
  const u = UI[lang], P = prefix(lang);
  return `
<header class="top">
  <div class="wrap">
    <a class="brand" href="${P}/" aria-label="${esc(u.home)}"><b>T</b><span>Exact<i>PDF</i>Edit</span></a>
    <nav class="nav" aria-label="Main">
      <a href="${P}/#features">${esc(u.features)}</a><a href="${P}/#languages">${esc(u.languages)}</a>${BLOG_LANGS.includes(lang) ? `<a href="${P}/blog">${esc(u.blog)}</a>` : ""}<a href="${P}/#faq">${esc(u.faq)}</a>
    </nav>
    <span class="grow"></span>
    ${alt ? langMenu(lang, alt) : ""}
    <div data-account-lite data-l-signin="${esc(u.signin)}" data-l-files="${esc(u.myfiles)}"></div>
    <button class="icon" data-theme-toggle aria-label="${esc(u.light)}" data-l-light="${esc(u.light)}" data-l-dark="${esc(u.dark)}">${ICON_SUN}${ICON_MOON}</button>
    <a class="btn primary" href="/editor"><span class="full">${esc(u.open)}</span><span class="short">${esc(u.openShort)}</span></a>
    ${mobileMenu(lang, alt)}
  </div>
</header>`;
}

export function footer(lang, alt) {
  const u = UI[lang], P = prefix(lang);
  return `
<footer>
  <div class="wrap">
    <div class="cols cols5">
      <div><a class="brand" href="${P}/"><b>T</b><span>Exact<i>PDF</i>Edit</span></a><p class="muted" style="margin:12px 0 0;max-width:36ch">${esc(u.tagline)}</p>${alt ? langSwitch(lang, alt) : ""}</div>
      <div><h4>${esc(u.product)}</h4><ul><li><a href="/editor">${esc(u.editor)}</a></li><li><a href="${P}/#features">${esc(u.features)}</a></li>${BLOG_LANGS.includes(lang) ? `<li><a href="${P}/blog">${esc(u.blog)}</a></li>` : ""}<li><a href="/files">${esc(u.myfiles)}</a></li></ul></div>
      <div><h4>${esc(u.tools)}</h4><ul>${TOOLS.filter((t) => FOOT.includes(t.slug)).map((t) => `<li><a href="${P}/${t.slug}">${esc(t.t[lang])}</a></li>`).join("")}<li><a href="${P}/#tools">${esc(ALL_TOOLS[lang])} →</a></li></ul></div>
      <div><h4>${esc(u.legal)}</h4><ul><li><a href="/privacy">${esc(u.privacy)}</a></li><li><a href="/terms">${esc(u.terms)}</a></li><li><a href="/licenses">${esc(u.licenses)}</a></li><li><a href="/imprint">${esc(u.imprint)}</a></li><li><a href="/sitemap">Sitemap</a></li></ul></div>
      <div><h4>${esc(u.contact)}</h4><ul><li><a href="mailto:hello@exactpdfedit.com" dir="ltr">hello@exactpdfedit.com</a></li></ul></div>
    </div>
    <div class="fine"><span>© 2026 ${COMPANY.name}. ${esc(u.rights)}</span><span>${esc(u.devBy)} <a class="dev" href="${COMPANY.url}" rel="noopener" aria-label="${COMPANY.name}">${TP_LOGO}</a></span></div>
  </div>
</footer>`;
}

// "Choose a PDF" box: hands the file to the editor (assets/handoff.js), optionally starting a tool.
export function dropZone(lang, tool = "") {
  const u = UI[lang];
  if (tool === "img2pdf") {
    const [c, h, bad] = IMG_DZ[lang];
    return `<div class="dz" data-dropzone data-tool="img2pdf" data-l-notimg="${esc(bad)}">
  <label class="btn primary big"><svg class="i" viewBox="0 0 24 24"><path d="M4 20h16M12 4v11M7 9l5-5 5 5"/></svg>${esc(c)}<input type="file" accept="image/*" multiple hidden></label>
  <p>${esc(h)}</p>
</div>`;
  }
  return `<div class="dz" data-dropzone${tool ? ` data-tool="${esc(tool)}"` : ""} data-l-notpdf="${esc(u.notPdf)}">
  <label class="btn primary big"><svg class="i" viewBox="0 0 24 24"><path d="M4 20h16M12 4v11M7 9l5-5 5 5"/></svg>${esc(u.choose)}<input type="file" accept="application/pdf,.pdf" hidden></label>
  <p>${esc(u.dropHint)}</p>
</div>`;
}

export const tail = (scripts = "") => `
<script type="module" src="/assets/handoff.js"></script>
${scripts}
</body>
</html>
`;
