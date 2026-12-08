// Microsoft Clarity analytics (heatmaps, session recordings) with a small consent choice.
// PDF text, signatures and file lists are masked with data-clarity-mask, and /admin is never recorded.
(function () {
  if (/^\/admin/.test(location.pathname)) return;
  var ID = "zplyezo5i1", KEY = "epe-consent";
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, "clarity", "script", ID);

  function apply(v) {
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: v === "granted" ? "granted" : "denied" });
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === "granted" || saved === "denied") { apply(saved); return; }

  var T = {
    en: ["We use Microsoft Clarity cookies to see how the site is used and improve it. Your PDFs are never recorded.", "Accept", "Decline", "Privacy"],
    ar: ["نستخدم ملفات تعريف الارتباط من Microsoft Clarity لفهم طريقة استخدام الموقع وتحسينه. لا نسجّل محتوى ملفاتك أبدًا.", "موافق", "رفض", "الخصوصية"],
    tr: ["Sitenin nasıl kullanıldığını görmek ve geliştirmek için Microsoft Clarity çerezlerini kullanıyoruz. PDF'leriniz asla kaydedilmez.", "Kabul et", "Reddet", "Gizlilik"],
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
    function choose(v) { try { localStorage.setItem(KEY, v); } catch (e) {} apply(v); d.remove(); }
    d.querySelector(".y").onclick = function () { choose("granted"); };
    d.querySelector(".n").onclick = function () { choose("denied"); };
    document.body.appendChild(d);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", banner); else banner();
})();
