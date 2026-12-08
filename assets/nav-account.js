// Light header link for the marketing pages (no Supabase download needed here):
// shows "My files" when a session is stored in this browser, otherwise "Sign in".
(function () {
  function run() {
    var el = document.querySelector("[data-account-lite]");
    if (!el) return;
    var signed = false;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (/^sb-.*-auth-token$/.test(k) && localStorage.getItem(k)) { signed = true; break; }
      }
    } catch (e) {}
    var a = document.createElement("a");
    a.className = "acct-in";
    var m = location.pathname.match(/^\/(ar|tr)(\/|$)/);
    a.href = signed ? "/files" : "/account?next=" + encodeURIComponent(m ? "/" + m[1] + "/" : "/");
    a.textContent = signed ? (el.getAttribute("data-l-files") || "My files") : (el.getAttribute("data-l-signin") || "Sign in");
    el.textContent = ""; el.appendChild(a);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
// Close the mobile language menu when tapping elsewhere or pressing Escape.
(function () {
  function close(e) {
    var open = document.querySelectorAll("details.langmenu[open]");
    for (var i = 0; i < open.length; i++) if (!e || e.type === "keydown" ? (!e || e.key === "Escape") : !open[i].contains(e.target)) open[i].removeAttribute("open");
  }
  document.addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(e); });
})();
