/* ExactPDFEdit theme: dark by default, light on request, remembered per browser. */
(function () {
  var d = document.documentElement, t = null;
  try { t = localStorage.getItem("epe-theme"); } catch (e) {}
  d.setAttribute("data-theme", t === "light" ? "light" : "dark");
  function sync() {
    var light = d.getAttribute("data-theme") === "light";
    var bs = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < bs.length; i++) {
      var label = light ? (bs[i].getAttribute("data-l-dark") || "Switch to dark mode") : (bs[i].getAttribute("data-l-light") || "Switch to light mode");
      bs[i].setAttribute("aria-label", label); bs[i].title = label;
      var tl = bs[i].querySelector(".tlabel"); if (tl) tl.textContent = label;
    }
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-theme-toggle]");
    if (!b) return;
    var next = d.getAttribute("data-theme") === "light" ? "dark" : "light";
    d.setAttribute("data-theme", next);
    try { localStorage.setItem("epe-theme", next); } catch (e2) {}
    sync();
  });
  document.addEventListener("DOMContentLoaded", sync);
})();

/* Language: on the English home page, send first-time visitors to /ar/, /tr/, /de/, /es/ or /fr/ when their browser
   prefers Arabic, Turkish, German, Spanish or French (anything else stays English). A language picked by hand is remembered
   and always wins. Crawlers, deep links and other pages are never redirected. */
(function () {
  var KEY = "epe-lang", d0 = document.documentElement;
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[hreflang]");
    if (a && /^(en|ar|tr|de|es|fr)$/.test(a.getAttribute("hreflang"))) { try { localStorage.setItem(KEY, a.getAttribute("hreflang")); localStorage.setItem("epe-ui", a.getAttribute("hreflang")); } catch (err) {} }
  }, true);
  // The editor, account and My files pages follow the language of the last site page seen (assets/i18n.js).
  if (!/^\/(editor|account|files|admin)/.test(location.pathname)) { var ul = (d0.lang || "").slice(0, 2); if (/^(en|ar|tr|de|es|fr)$/.test(ul)) { try { localStorage.setItem("epe-ui", ul); } catch (e) {} } }
  if (location.pathname !== "/" || location.search || location.hash) {
    // Arriving on another page (for example from search) counts as choosing that page's language.
    var pl = (d0.lang || "").slice(0, 2);
    try { if (!localStorage.getItem(KEY) && /^(en|ar|tr|de|es|fr)$/.test(pl) && !/^\/(editor|account|files|admin)/.test(location.pathname)) localStorage.setItem(KEY, pl); } catch (e) {}
    return;
  }
  if (/bot|crawl|spider|slurp|lighthouse|bingpreview|facebookexternalhit|embedly|preview/i.test(navigator.userAgent || "")) return;
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var lang = saved;
  if (!lang) {
    var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]);
    var first = String(list[0] || "en").toLowerCase().slice(0, 2);
    lang = /^(ar|tr|de|es|fr)$/.test(first) ? first : "en";
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  if (/^(ar|tr|de|es|fr)$/.test(lang)) location.replace("/" + lang + "/");
})();
