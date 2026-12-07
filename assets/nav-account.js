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
    el.innerHTML = signed ? '<a class="acct-in" href="files.html">My files</a>' : '<a class="acct-in" href="account.html">Sign in</a>';
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
