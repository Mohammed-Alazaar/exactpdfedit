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
