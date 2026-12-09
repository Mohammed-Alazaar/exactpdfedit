// Analytics with one consent choice: Microsoft Clarity (heatmaps, session recordings) and
// Google Tag Manager with Google Consent Mode v2, and AdSense set to non-personalised ads. Nothing here runs on /admin.
// PDF text, signatures and file lists are masked with data-clarity-mask.
(function () {
  if (/^\/admin/.test(location.pathname)) return;
  var ID = "zplyezo5i1", GTM = "GTM-MBRFN8TQ", KEY = "epe-consent";
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}

  // Google: consent defaults must be set before the container loads. Ads storage stays denied (no ad cookies).
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    analytics_storage: saved === "granted" ? "granted" : "denied",
    functionality_storage: "granted", security_storage: "granted", wait_for_update: 500,
  });
  window.gtag("set", "ads_data_redaction", true);
  // AdSense: ads are always non-personalised (no ad cookies), whatever the banner choice.
  window.adsbygoogle = window.adsbygoogle || [];
  window.adsbygoogle.requestNonPersonalizedAds = 1;
  window.gtag("js", new Date());
  window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
  var g = document.createElement("script"); g.async = true; g.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM;
  (document.head || document.documentElement).appendChild(g);
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, "clarity", "script", ID);

  function apply(v, changed) {
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: v === "granted" ? "granted" : "denied" });
    if (changed) window.gtag("consent", "update", { analytics_storage: v === "granted" ? "granted" : "denied" });
  }
  if (saved === "granted" || saved === "denied") { apply(saved); return; }

  var T = {
    en: ["We use analytics cookies (Google Analytics and Microsoft Clarity) to see how the site is used and improve it. Your PDFs are never recorded.", "Accept", "Decline", "Privacy"],
    ar: ["نستخدم ملفات تعريف ارتباط تحليلية (Google Analytics وMicrosoft Clarity) لفهم طريقة استخدام الموقع وتحسينه. لا نسجّل محتوى ملفاتك أبدًا.", "موافق", "رفض", "الخصوصية"],
    tr: ["Sitenin nasıl kullanıldığını görmek ve geliştirmek için analiz çerezleri (Google Analytics ve Microsoft Clarity) kullanıyoruz. PDF'leriniz asla kaydedilmez.", "Kabul et", "Reddet", "Gizlilik"],
    de: ["Wir verwenden Analyse-Cookies (Google Analytics und Microsoft Clarity), um zu sehen, wie die Website genutzt wird, und sie zu verbessern. Ihre PDFs werden nie aufgezeichnet.", "Akzeptieren", "Ablehnen", "Datenschutz"],
    es: ["Usamos cookies de análisis (Google Analytics y Microsoft Clarity) para ver cómo se usa el sitio y mejorarlo. Tus PDF nunca se registran.", "Aceptar", "Rechazar", "Privacidad"],
    fr: ["Nous utilisons des cookies d’analyse (Google Analytics et Microsoft Clarity) pour voir comment le site est utilisé et l’améliorer. Vos PDF ne sont jamais enregistrés.", "Accepter", "Refuser", "Confidentialité"],
  };
  function banner() {
    var lang = (document.documentElement.lang || "en").slice(0, 2), t = T[lang] || T.en;
    var css = document.createElement("style");
    css.textContent = ".cc{position:fixed;inset-inline:12px;bottom:12px;z-index:60;max-width:560px;margin-inline:auto;background:var(--bar,#26282b);color:var(--ink,#ecebe8);border:1px solid var(--line,#3a3c40);border-radius:14px;padding:14px 16px;box-shadow:0 12px 40px rgba(0,0,0,.35);display:flex;gap:12px;align-items:center;flex-wrap:wrap;font:14px/1.5 inherit}" +
      ".cc p{margin:0;flex:1 1 260px}.cc a{color:var(--red,#d33a2c)}.cc .b{display:flex;gap:8px}.cc button{font:inherit;font-size:14px;min-height:40px;padding:0 14px;border-radius:9px;cursor:pointer;border:1px solid var(--line,#3a3c40);background:transparent;color:inherit}.cc button.y{background:#d33a2c;border-color:#d33a2c;color:#fff;font-weight:600}";
    document.head.appendChild(css);
    var d = document.createElement("div");
    d.className = "cc"; d.setAttribute("role", "region"); d.setAttribute("aria-label", "Cookies");
    d.innerHTML = '<p></p><div class="b"><button class="n" type="button"></button><button class="y" type="button"></button></div>';
    d.querySelector("p").textContent = t[0] + " ";
    var a = document.createElement("a"); a.href = "/privacy"; a.textContent = t[3]; d.querySelector("p").appendChild(a);
    d.querySelector(".y").textContent = t[1]; d.querySelector(".n").textContent = t[2];
    function choose(v) { try { localStorage.setItem(KEY, v); } catch (e) {} apply(v, true); d.remove(); try { document.dispatchEvent(new CustomEvent("epe-consent", { detail: v })); } catch (e) {} }
    d.querySelector(".y").onclick = function () { choose("granted"); };
    d.querySelector(".n").onclick = function () { choose("denied"); };
    document.body.appendChild(d);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", banner); else banner();
})();
