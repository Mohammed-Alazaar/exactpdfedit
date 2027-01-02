// Connects the web editor to the Android app: saving to Downloads, the share sheet, PDFs opened
// from other apps, the Back button and the system bars. Only loaded inside the app.
(function () {
  var port = window.EPENative; // added by MainActivity for this origin only
  if (!port) return;
  var T = function (s, v) { return window.EPE_T ? window.EPE_T(s, v) : s.replace(/\{(\w+)\}/g, function (m, k) { return v && k in v ? v[k] : m; }); };
  var seq = 0, waiting = {};
  port.onmessage = function (e) {
    var m = JSON.parse(e.data), w = waiting[m.id];
    if (!w) return;
    delete waiting[m.id];
    if (m.error) w[1](new Error(m.error)); else w[0](m);
  };
  function call(cmd, args) {
    return new Promise(function (ok, no) {
      var id = ++seq; waiting[id] = [ok, no];
      port.postMessage(JSON.stringify(Object.assign({ id: id, cmd: cmd }, args)));
    });
  }
  function toast(m) { if (window.EPE && EPE.toast) EPE.toast(m); }

  // ---- files out: sent in pieces so large PDFs don't need one huge message ----
  var PIECE = 3 * 256 * 1024;
  function b64(blob) {
    return new Promise(function (ok, no) {
      var r = new FileReader();
      r.onload = function () { ok(r.result.slice(r.result.indexOf(",") + 1)); };
      r.onerror = function () { no(r.error); };
      r.readAsDataURL(blob);
    });
  }
  async function send(blob, name) {
    var f = (await call("begin", { name: name, type: blob.type || "application/octet-stream" })).file;
    for (var o = 0; o < blob.size; o += PIECE) await call("piece", { file: f, data: await b64(blob.slice(o, o + PIECE)) });
    return f;
  }
  async function save(blob, name) {
    try {
      var r = await call("save", { file: await send(blob, name) });
      if (r.cancelled) return false;
      savedBar(r); return true;
    } catch (e) { toast(T("Couldn't save: {err}", { err: e.message })); return false; }
  }
  function savedBar(r) {
    var old = document.getElementById("savedbar"); if (old) old.remove();
    var d = document.createElement("div"); d.id = "savedbar"; d.setAttribute("role", "status");
    d.style.cssText = "position:fixed;z-index:80;left:12px;right:12px;top:12px;max-width:520px;margin:auto;display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:12px;background:var(--bar,#26282b);color:var(--ink,#ecebe8);border:1px solid var(--line,#3a3c40);box-shadow:0 12px 32px rgba(0,0,0,.4);font-size:14px";
    var s = document.createElement("span"); s.style.cssText = "flex:1;min-width:0;overflow-wrap:anywhere";
    s.textContent = T(r.downloads ? "Saved to Downloads: {name}" : "Saved {name}", { name: r.name });
    d.append(s);
    [["Open", "view"], ["Share", "shareSaved"]].forEach(function (b) {
      var x = document.createElement("button"); x.type = "button"; x.textContent = T(b[0]);
      x.style.cssText = "flex:none;min-height:40px;padding:0 12px;border-radius:8px;border:1px solid var(--line,#3a3c40);background:transparent;color:inherit;font:inherit;font-weight:600";
      x.onclick = function () { call(b[1], { uri: r.uri, type: r.type }).catch(function () { toast(T("No app on this phone can open this file.")); }); };
      d.append(x);
    });
    document.body.append(d);
    var t = document.getElementById("toast"); if (t) t.classList.remove("show"); // the bar replaces "Downloaded …"
    setTimeout(function () { d.remove(); }, 8000);
  }
  // The editor downloads with <a download href="blob:…">.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[download]");
    if (!a || !/^blob:/.test(a.href)) return;
    e.preventDefault();
    var name = a.download;
    fetch(a.href).then(function (r) { return r.blob(); }).then(function (b) { save(b, name); }, function (err) { toast(T("Couldn't save: {err}", { err: err.message })); });
  }, true);

  // ---- share sheet and clipboard (the Android web view has neither) ----
  navigator.canShare = function (d) { return !!(d && d.files && d.files.length === 1); };
  navigator.share = async function (d) { await call("share", { file: await send(d.files[0], d.files[0].name) }); };
  try {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: function (s) { return call("copy", { text: String(s) }); } } });
  } catch (e) {}

  // ---- files in: a PDF or picture opened with, or shared to, the app ----
  var isEditor = /^\/editor/.test(location.pathname), taking = false;
  function unsaved() { var e = new Event("beforeunload", { cancelable: true }); window.dispatchEvent(e); return e.defaultPrevented; }
  async function incoming() {
    if (!isEditor) { location.href = "/editor"; return; }
    if (taking) return;
    taking = true;
    try {
      while (!window.__ready || !(window.EPE && EPE.tools)) await new Promise(function (r) { setTimeout(r, 100); });
      var r = await fetch("/__native/incoming", { cache: "no-store" });
      if (r.status !== 200) return;
      var name = decodeURIComponent(r.headers.get("x-name") || "document.pdf"), type = r.headers.get("x-type") || "";
      var bytes = new Uint8Array(await r.arrayBuffer());
      if (EPE.hasDoc() && unsaved() && !confirm(T("Open {name}? Changes to the current PDF that you haven't downloaded will be closed.", { name: name }))) return;
      document.querySelectorAll("dialog[open]").forEach(function (d) { d.close(); });
      if (/^image\//.test(type)) EPE.tools.imagesToPdf([new File([bytes], name, { type: type })]);
      else await EPE.openBytes(bytes, name);
    } catch (e) { toast(T("Couldn't open this file: {err}", { err: e.message })); }
    finally { taking = false; }
  }

  // ---- Back button: close what is open on top first. Returns true when it did something. ----
  function back() {
    var skip = document.querySelector("#tour button"); if (skip) { skip.click(); return true; }
    var ds = document.querySelectorAll("dialog[open]");
    if (ds.length) { ds[ds.length - 1].close(); return true; }
    var menu = document.querySelector("details.langmenu[open]"); if (menu) { menu.removeAttribute("open"); return true; }
    var pop = document.getElementById("namepop"); if (pop) { pop.remove(); return true; }
    var side = document.querySelector("#side.full"); if (side) { side.classList.remove("full"); return true; }
    if (document.querySelector(".editbox") || document.body.classList.contains("has-sel") || document.body.classList.contains("mode-addtext") || document.body.classList.contains("mode-addimage")) {
      (document.querySelector(".editbox") || document.body).dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
      return true;
    }
    return false;
  }
  window.EPEApp = { incoming: incoming, back: back, save: save };

  function theme() { call("theme", { light: document.documentElement.getAttribute("data-theme") === "light" }); }
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  theme();

  document.addEventListener("DOMContentLoaded", function () {
    var st = document.createElement("style");
    st.textContent = "html{-webkit-tap-highlight-color:transparent}";
    document.head.append(st);
    // wording: this is an app, not a browser tab
    var p = document.querySelector("#drop .box p");
    if (p) p.textContent = T("Click any line and retype it, drag it anywhere, or restyle it. Your PDF stays on this phone and is never uploaded.");
    window.addEventListener("epe-ready", function () { var l = document.getElementById("loading"); if (l) l.textContent = ""; }); // no drag and drop on a phone
    if (isEditor) incoming();
  });
})();
