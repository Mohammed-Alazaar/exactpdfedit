// Light header link for the marketing pages (no Supabase download needed here):
// shows "My files" when a session is stored in this browser, otherwise "Sign in".
(function () {
  function run() {
    var els = document.querySelectorAll("[data-account-lite]");
    for (var j = 0; j < els.length; j++) fill(els[j]);
  }
  function fill(el) {
    var signed = false;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (/^sb-.*-auth-token$/.test(k) && localStorage.getItem(k)) { signed = true; break; }
      }
    } catch (e) {}
    var a = document.createElement("a");
    a.className = "acct-in";
    var m = location.pathname.match(/^\/(ar|tr|de|es|fr)(\/|$)/);
    a.href = signed ? "/files" : "/account?next=" + encodeURIComponent(m ? "/" + m[1] + "/" : "/");
    a.textContent = signed ? (el.getAttribute("data-l-files") || "My files") : (el.getAttribute("data-l-signin") || "Sign in");
    el.textContent = ""; el.appendChild(a);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
// Close the mobile language menu when tapping elsewhere or pressing Escape.
(function () {
  function close(e) {
    var open = document.querySelectorAll("details.langmenu[open], details.mnav[open]");
    for (var i = 0; i < open.length; i++) if (!e || e.type === "keydown" ? (!e || e.key === "Escape") : !open[i].contains(e.target)) open[i].removeAttribute("open");
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".mnav-panel a, .lm-list a");
    if (a) { var d = a.closest("details"); if (d) d.removeAttribute("open"); return; }
    close(e);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(e); });
})();
