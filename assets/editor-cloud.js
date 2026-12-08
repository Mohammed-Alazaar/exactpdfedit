// Editor features that use an account: Sign (signature pad + saved signatures),
// Save to my files, and opening a saved file with editor.html?doc=<id>.
import { sb, onUser, user, mountAccount, authForm, niceError, esc, listSignatures, saveSignature, saveDocument, loadDocument } from "./auth.js";

const $ = (s, r = document) => r.querySelector(s);
const EPE = (window.EPE = window.EPE || { docId: null });
const toast = (m) => (EPE.toast ? EPE.toast(m) : console.log(m));

mountAccount($("[data-account]"));

// ---------- dialogs ----------
function dialog(title, bodyHtml) {
  const d = document.createElement("dialog");
  d.className = "dlg";
  d.setAttribute("data-clarity-mask", "True");
  d.innerHTML = `<div class="dlg-h"><h2>${esc(title)}</h2><button class="dlg-x" aria-label="Close">×</button></div><div class="dlg-b">${bodyHtml}</div>`;
  document.body.append(d);
  d.querySelector(".dlg-x").onclick = () => d.close();
  d.addEventListener("close", () => d.remove());
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  d.showModal();
  return d;
}
// Ask the person to sign in without leaving the editor (their edits stay). Resolves with the user or null.
function askSignIn(reason) {
  return new Promise((resolve) => {
    if (!sb) { toast("Accounts aren't available here. Use exactpdfedit.com."); resolve(null); return; }
    const d = dialog("Sign in to continue", `<p class="muted" style="margin:0 0 14px">${esc(reason)} Your edits stay open while you sign in.</p><div class="af-wrap"></div>`);
    let done = null;
    authForm($(".af-wrap", d), { onDone: (u) => { done = u; d.close(); } });
    d.addEventListener("close", () => resolve(done));
  });
}

// ---------- Save to my files ----------
const saveBtn = $("#tSave");
const syncSave = () => { saveBtn.disabled = !(EPE.hasDoc && EPE.hasDoc()); };
new MutationObserver(syncSave).observe($("#dl"), { attributes: true, attributeFilter: ["disabled"] });
syncSave();

let saving = false;
saveBtn.onclick = async () => {
  if (saving || !EPE.hasDoc()) return;
  if (!user() && !(await askSignIn("Saving keeps this PDF in your free account so you can open it again later."))) return;
  saving = true; saveBtn.disabled = true;
  const label = saveBtn.querySelector(".olbl") && getComputedStyle(saveBtn.querySelector(".olbl")).display !== "none" ? saveBtn.querySelector(".olbl") : saveBtn.querySelector(".lbl"); const was = label.textContent; label.textContent = "Saving…";
  try {
    const bytes = EPE.buildBytes();
    const row = await saveDocument(bytes, { id: EPE.docId, name: EPE.fileName(), pages: EPE.pageCount() });
    EPE.docId = row.id;
    const u = new URL(location.href); u.searchParams.set("doc", row.id); u.hash = ""; history.replaceState(null, "", u);
    toast(`Saved to My files: ${row.name}`);
  } catch (e) { toast("Couldn't save: " + niceError(e)); }
  finally { saving = false; label.textContent = was; syncSave(); }
};

// ---------- gentle account suggestion for people who aren't signed in ----------
// Shown after a PDF is opened and after a download, at most once each per browser session,
// never blocking anything. "Don't show again" turns it off for good.
function suggestAccount(kind) {
  if (!sb || user() || EPE.docId) return;
  try {
    if (localStorage.getItem("epe-nudge-off") || sessionStorage.getItem("epe-nudge-" + kind)) return;
    sessionStorage.setItem("epe-nudge-" + kind, "1");
  } catch { return; }
  if (document.querySelector(".nudge-card")) return;
  const c = document.createElement("div");
  c.className = "nudge-card"; c.setAttribute("role", "dialog"); c.setAttribute("aria-label", "Keep your files");
  c.innerHTML = `<button class="nc-x" type="button" aria-label="Close">×</button>
    <h3>${kind === "download" ? "Downloaded. Want to keep a copy?" : "Keep your PDFs safe"}</h3>
    <p>Create a free account to save your PDFs and signatures, and come back to them any time from any device.</p>
    <div class="nc-b"><button class="primary nc-go" type="button">Create free account</button><button class="nc-later" type="button">Not now</button></div>
    <button class="nc-off" type="button">Don't show this again</button>`;
  const close = () => { c.classList.remove("on"); setTimeout(() => c.remove(), 200); };
  c.querySelector(".nc-x").onclick = close;
  c.querySelector(".nc-later").onclick = c.querySelector(".nc-x").onclick;
  c.querySelector(".nc-off").onclick = () => { try { localStorage.setItem("epe-nudge-off", "1"); } catch {} close(); };
  c.querySelector(".nc-go").onclick = async () => {
    close();
    const u = await askSignUp();
    if (u && EPE.hasDoc()) { toast("Account ready. Saving this PDF to My files…"); saveBtn.click(); }
  };
  document.body.append(c);
  requestAnimationFrame(() => c.classList.add("on"));
}
function askSignUp() {
  return new Promise((resolve) => {
    const d = dialog("Create your free account", `<p class="muted" style="margin:0 0 14px">Your edits stay open while you sign up.</p><div class="af-wrap"></div>`);
    let done = null;
    authForm($(".af-wrap", d), { startWith: "signup", confirmNext: "/files", onDone: (u) => { done = u; d.close(); } });
    d.addEventListener("close", () => resolve(done));
  });
}
window.addEventListener("epe-opened", (e) => { if (!(e.detail && e.detail.saved)) setTimeout(() => suggestAccount("open"), 5000); });
window.addEventListener("epe-downloaded", () => setTimeout(() => suggestAccount("download"), 900));

// ---------- open a saved file: editor.html?doc=<id> ----------
async function openFromUrl() {
  const id = new URLSearchParams(location.search).get("doc");
  if (!id || !sb) return;
  const go = async () => {
    try {
      toast("Opening your saved file…");
      const { row, bytes } = await loadDocument(id);
      await EPE.openBytes(bytes, row.name, row.id);
    } catch (e) { toast("Couldn't open the saved file: " + niceError(e)); }
  };
  const { data } = await sb.auth.getSession();
  if (data.session) { go(); return; }
  if (await askSignIn("This file is saved in an account.")) go();
}
if (window.__ready) openFromUrl(); else window.addEventListener("epe-ready", openFromUrl, { once: true });

// ---------- Sign ----------
const SIG_FONTS = [["Caveat", 600], ["Dancing Script", 600], ["Great Vibes", 400], ["Homemade Apple", 400]];
const INKS = ["#1b1c1e", "#1a3fa8", "#b3261e"];

$("#tSign").onclick = () => {
  if (!EPE.hasDoc || !EPE.hasDoc()) { toast("Open a PDF first, then add your signature."); return; }
  openSignDialog();
};

function openSignDialog() {
  const d = dialog("Add your signature", `
    <div class="saved-area"></div>
    <div class="sig-tabs" role="tablist">
      <button role="tab" data-t="draw" aria-selected="true">Draw</button>
      <button role="tab" data-t="type" aria-selected="false">Type</button>
      <button role="tab" data-t="upload" aria-selected="false">Upload</button>
    </div>
    <div class="sig-body"></div>
    <div class="sig-tools ink-row"><span>Ink</span>${INKS.map((c, i) => `<button class="ink" style="background:${c}" data-ink="${c}" aria-label="Ink ${["black", "blue", "red"][i]}" aria-pressed="${i === 0}"></button>`).join("")}</div>
    <div class="dlg-foot">
      <label class="chk save-chk"><input type="checkbox" checked> Save to my account</label>
      <span class="grow"></span>
      <button class="btn-cancel">Cancel</button>
      <button class="primary sig-use">Place signature</button>
    </div>`);
  let tab = "draw", ink = INKS[0], typed = "", font = SIG_FONTS[0][0], upImg = null, pad = null;
  const body = $(".sig-body", d);
  $(".btn-cancel", d).onclick = () => d.close();
  d.querySelectorAll("[data-ink]").forEach((b) => (b.onclick = () => {
    ink = b.dataset.ink; d.querySelectorAll("[data-ink]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    if (pad) pad.setInk(ink); if (tab === "type") drawType();
  }));
  const chk = $(".save-chk input", d);
  const signedIn = () => !!user();
  const updChk = () => { $(".save-chk", d).lastChild.textContent = signedIn() ? " Save to my account" : " Save for next time (sign in)"; chk.checked = signedIn(); };
  updChk();

  // saved signatures
  const savedArea = $(".saved-area", d);
  (async () => {
    if (!sb || !signedIn()) return;
    try {
      const list = await listSignatures();
      if (!list.length) return;
      savedArea.innerHTML = `<p class="sig-sec">Your saved signatures</p><div class="sig-saved">${list.map((s, i) => `<button class="s" data-i="${i}" title="Use this signature"><img alt="${esc(s.label)}" src="${esc(s.url)}"></button>`).join("")}</div>`;
      savedArea.querySelectorAll(".s").forEach((b) => (b.onclick = async () => {
        try {
          const blob = await (await fetch(list[+b.dataset.i].url)).blob();
          d.close(); place(blob);
        } catch (e) { toast("Couldn't load that signature: " + niceError(e)); }
      }));
    } catch (e) { /* tables may not exist yet; drawing still works */ console.warn(e); }
  })();

  const show = () => {
    d.querySelectorAll("[data-t]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.t === tab)));
    $(".ink-row", d).style.display = tab === "upload" ? "none" : "";
    pad = null;
    if (tab === "draw") {
      body.innerHTML = `<div class="sig-pad"><div class="base"></div><div class="hint">Sign above the line with your mouse, finger or pen</div><canvas></canvas></div><div class="sig-tools"><button class="clear">Clear</button></div>`;
      pad = makePad($("canvas", body), ink, () => { $(".hint", body).style.display = "none"; });
      $(".clear", body).onclick = () => { pad.clear(); $(".hint", body).style.display = ""; };
    } else if (tab === "type") {
      body.innerHTML = `<div class="sig-type"><label class="sr">Your name <input class="tname" maxlength="40" placeholder="Type your name" value="${esc(typed)}"></label><div class="sig-fonts">${SIG_FONTS.map(([f]) => `<button data-f="${esc(f)}" aria-pressed="${f === font}" style="font-family:'${f}',cursive;color:${ink}">${esc(typed || "Your name")}</button>`).join("")}</div></div>`;
      const inp = $(".tname", body);
      inp.oninput = () => { typed = inp.value; drawType(); };
      body.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => { font = b.dataset.f; drawType(); }));
      setTimeout(() => inp.focus(), 30);
    } else {
      body.innerHTML = `<label class="sig-up"><input type="file" accept="image/png,image/jpeg" hidden><span class="prev">${upImg ? "" : "Choose a photo or scan of your signature (PNG or JPG).<br>A white background is made transparent."}</span></label>`;
      if (upImg) $(".prev", body).innerHTML = `<img alt="Your signature" src="${upImg.src}">`;
      $("input", body).onchange = async (e) => {
        const f = e.target.files[0]; if (!f) return;
        const img = new Image(); img.src = URL.createObjectURL(f);
        try { await img.decode(); upImg = img; $(".prev", body).innerHTML = `<img alt="Your signature" src="${img.src}">`; }
        catch { toast("That image couldn't be read."); }
      };
    }
  };
  function drawType() {
    body.querySelectorAll("[data-f]").forEach((b) => { b.textContent = typed || "Your name"; b.style.color = ink; b.setAttribute("aria-pressed", String(b.dataset.f === font)); });
  }
  d.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => { tab = b.dataset.t; show(); }));
  show();

  $(".sig-use", d).onclick = async () => {
    let canvas;
    if (tab === "draw") { if (!pad || pad.empty()) { toast("Draw your signature first."); return; } canvas = pad.canvas; }
    else if (tab === "type") {
      if (!typed.trim()) { toast("Type your name first."); return; }
      const w = SIG_FONTS.find((f) => f[0] === font)[1];
      try { await document.fonts.load(`${w} 96px "${font}"`, typed); } catch {}
      canvas = document.createElement("canvas"); canvas.width = 1400; canvas.height = 300;
      const c = canvas.getContext("2d"); c.fillStyle = ink; c.textBaseline = "middle";
      let size = 150; c.font = `${w} ${size}px "${font}", cursive`;
      while (c.measureText(typed).width > 1320 && size > 40) { size -= 6; c.font = `${w} ${size}px "${font}", cursive`; }
      c.fillText(typed, 40, 150);
    } else {
      if (!upImg) { toast("Choose an image of your signature first."); return; }
      canvas = document.createElement("canvas");
      const k = Math.min(1, 1400 / upImg.naturalWidth);
      canvas.width = Math.round(upImg.naturalWidth * k); canvas.height = Math.round(upImg.naturalHeight * k);
      const c = canvas.getContext("2d"); c.drawImage(upImg, 0, 0, canvas.width, canvas.height);
      whiteToClear(canvas);
    }
    const blob = await trimToBlob(canvas);
    if (!blob) { toast("The signature looks empty. Try again."); return; }
    const wantSave = chk.checked;
    d.close();
    if (wantSave) {
      (async () => {
        if (!user() && !(await askSignIn("Saving your signature lets you reuse it on any PDF."))) { place(blob); return; }
        place(blob);
        try { await saveSignature(blob, { kind: tab, label: tab === "type" ? typed.slice(0, 80) : "Signature" }); toast("Signature saved to your account. Now drag a box where it goes."); }
        catch (e) { toast("Signature placed, but not saved: " + niceError(e)); }
      })();
    } else place(blob);
  };
}

function place(blob) {
  EPE.startImage(new File([blob], "signature.png", { type: "image/png" }));
}

// A smooth drawing pad: pressure-free, quadratic smoothing, high-res backing store.
function makePad(canvas, ink, onStart) {
  const r = canvas.getBoundingClientRect(), S = 2;
  canvas.width = Math.max(1, Math.round(r.width * S)); canvas.height = Math.max(1, Math.round(r.height * S));
  const c = canvas.getContext("2d");
  c.lineCap = "round"; c.lineJoin = "round"; c.lineWidth = 2.6 * S; c.strokeStyle = ink;
  let down = false, pts = [], drawn = false;
  const pos = (e) => { const b = canvas.getBoundingClientRect(); return [(e.clientX - b.left) * S, (e.clientY - b.top) * S]; };
  canvas.addEventListener("pointerdown", (e) => { e.preventDefault(); canvas.setPointerCapture(e.pointerId); down = true; pts = [pos(e)]; if (!drawn) onStart(); drawn = true; c.beginPath(); c.arc(pts[0][0], pts[0][1], c.lineWidth / 2, 0, 7); c.fillStyle = c.strokeStyle; c.fill(); });
  canvas.addEventListener("pointermove", (e) => {
    if (!down) return;
    pts.push(pos(e));
    if (pts.length < 3) return;
    const [a, b, p] = pts.slice(-3);
    c.beginPath();
    c.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    c.quadraticCurveTo(b[0], b[1], (b[0] + p[0]) / 2, (b[1] + p[1]) / 2);
    c.stroke();
  });
  const up = () => { down = false; };
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
  return {
    canvas,
    empty: () => !drawn,
    clear: () => { c.clearRect(0, 0, canvas.width, canvas.height); drawn = false; },
    setInk: (v) => {
      c.strokeStyle = v;
      // recolour what is already drawn
      c.save(); c.globalCompositeOperation = "source-in"; c.fillStyle = v; c.fillRect(0, 0, canvas.width, canvas.height); c.restore();
    },
  };
}

function whiteToClear(canvas) {
  const c = canvas.getContext("2d"), im = c.getImageData(0, 0, canvas.width, canvas.height), p = im.data;
  for (let i = 0; i < p.length; i += 4) {
    const l = Math.min(p[i], p[i + 1], p[i + 2]);
    if (l > 225) p[i + 3] = 0; else if (l > 170) p[i + 3] = Math.round(p[i + 3] * (225 - l) / 55);
  }
  c.putImageData(im, 0, 0);
}

// Crop to the ink with a small margin; PNG keeps the transparency.
function trimToBlob(src) {
  const c = src.getContext("2d"), { width: W, height: H } = src, p = c.getImageData(0, 0, W, H).data;
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (p[(y * W + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return Promise.resolve(null);
  const m = 8; x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(W - 1, x1 + m); y1 = Math.min(H - 1, y1 + m);
  const out = document.createElement("canvas"); out.width = x1 - x0 + 1; out.height = y1 - y0 + 1;
  out.getContext("2d").drawImage(src, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
  return new Promise((res) => out.toBlob(res, "image/png"));
}
