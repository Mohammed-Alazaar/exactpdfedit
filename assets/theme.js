/* ExactPDFEdit theme: dark by default, light on request, remembered per browser. */
(function () {
  var d = document.documentElement, t = null;
  try { t = localStorage.getItem("epe-theme"); } catch (e) {}
  d.setAttribute("data-theme", t === "light" ? "light" : "dark");
  function sync() {
    var light = d.getAttribute("data-theme") === "light";
    var label = light ? "Switch to dark mode" : "Switch to light mode";
    var bs = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < bs.length; i++) { bs[i].setAttribute("aria-label", label); bs[i].title = label; }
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
