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
