// app.js — UI for the PDF text editor prototype.
const $ = (s) => document.querySelector(s);
// Interface language: assets/i18n.js picks it and provides EPE_T. English text is the key.
const t = (s, v) => (window.EPE_T ? window.EPE_T(s, v) : s.replace(/\{(\w+)\}/g, (m, k) => (v && k in v ? v[k] : m)));
const toastEl = $("#toast");
let toastT;
function toast(msg, ms = 3200) {
  toastEl.textContent = msg; toastEl.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), ms);
}

// downloads capability (inside Claude artifacts); plain <a download> elsewhere
const dlCap = (window.claude && window.claude.use) ? window.claude.use("downloads").catch(() => null) : Promise.resolve(null);

let mupdf, Engine, EngineMod, ed = null, fileName = "document.pdf";
let clip = null; // copied image (see copy / paste images)
let origBytes = null, wasEncrypted = false, openPw = null, origEd = null; // the file as opened (compare), its password
const EPE = (window.EPE = window.EPE || { docId: null });
let startTool = new URLSearchParams(location.search).get("tool");
let complexReady = null;
// Arabic / RTL support is loaded on first need: HarfBuzz shaper + Noto Arabic fonts (~1.6 MB)
// fonts for other writing systems are fetched only when such letters are typed
let cxFiles = null, cjkMaps = null;
const fontUrl = (k) => (/^(sc|kr)-/.test(k) ? `fonts/cjk/${k}.ttf` : `fonts/x/${k}.ttf`);
async function ensureComplex(text) {
  await ensureComplexBase();
  if (!text) return true;
  if (EngineMod.CJK_RE.test(text) && !cjkMaps) {
    const [a, b] = await Promise.all(["fonts/cjk/sc-map.json", "fonts/cjk/kr-map.json"].map((u) => fetch(u).then((r) => { if (!r.ok) throw new Error(u); return r.json(); })));
    EngineMod.setCjkMap(a, b); cjkMaps = true;
  }
  const need = EngineMod.fontKeysFor(text).filter((k) => !cxFiles[k]);
  if (need.length) toast(t("Loading fonts for this language…"), 2500);
  await Promise.all(need.map(async (k) => { const r = await fetch(fontUrl(k)); if (!r.ok) throw new Error("font " + k); cxFiles[k] = new Uint8Array(await r.arrayBuffer()); }));
  return true;
}
function ensureComplexBase() {
  if (!complexReady) complexReady = (async () => {
    const hb = await import("./hb/index.mjs");
    const keys = ["naskh-400", "naskh-700", "sans-400", "sans-700"];
    const files = {};
    await Promise.all(keys.map(async (k) => { const r = await fetch(`fonts/ar-${k}.ttf`); if (!r.ok) throw new Error("font " + k); files[k] = new Uint8Array(await r.arrayBuffer()); }));
    // Liberation fonts (Turkish and other extended Latin letters): same widths as Arial / Times New Roman / Courier New
    await Promise.all([...Object.values(EngineMod.LIB_FOR), "DejaVuSans"].map(async (k) => { const r = await fetch(`fonts/lat/${k}.ttf`); if (!r.ok) throw new Error("font " + k); files[k] = new Uint8Array(await r.arrayBuffer()); }));
    cxFiles = files;
    EngineMod.installComplexText(Engine.Editor, mupdf, hb, files);
    return true;
  })().catch((e) => { complexReady = null; throw e; });
  return complexReady;
}
const needsComplex = (t) => EngineMod && EngineMod.needsShaping(t);
let zoom = 1, mode = "edit", pendingImage = null;
let pages = [];           // {el, canvas, ov, w, h, x0, y0, data, rendered, dirty}
let sel = null;           // {p, kind:'run'|'img', item}
let editing = null;       // {box, commit, cancel}
const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

// ---------- boot: load the WASM engine with progress ----------
async function boot() {
  const bar = $("#pbar"), lab = $("#loading");
  try {
    const res = await fetch("mupdf-wasm.wasm");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const total = +res.headers.get("content-length") || 10416688;
    const reader = res.body.getReader();
    const chunks = []; let got = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value); got += value.length;
      bar.style.width = Math.min(100, (got / total) * 100).toFixed(1) + "%";
      lab.textContent = t("Loading the editing engine… {a} of {b} MB (one time)", { a: (got / 1048576).toFixed(1), b: (total / 1048576).toFixed(1) });
    }
    const bin = new Uint8Array(got); let o = 0;
    for (const c of chunks) { bin.set(c, o); o += c.length; }
    globalThis.$libmupdf_wasm_Module = { wasmBinary: bin };
    mupdf = await import("./mupdf.js");
    EngineMod = await import("./engine.js");
    Engine = EngineMod.createEngine(mupdf);
    lab.textContent = t("Ready. Drop a PDF anywhere on this page.");
    bar.parentElement.classList.add("hide");
    window.__ready = true;
    window.dispatchEvent(new Event("epe-ready"));
    if (location.hash === "#sample") { $("#sample").click(); }
    const qs = new URLSearchParams(location.search);
    if (qs.get("open") === "handoff") {
      try {
        const { takeHandoff } = await import("./assets/handoff.js");
        const h = await takeHandoff();
        if (h && Date.now() - h.at < 10 * 60 * 1000) {
          if (h.images) { startTool = null; TOOLS.imagesToPdf(h.images.map((x) => new File([x.bytes], x.name, { type: x.type }))); }
          else {
            if (/[^\x00-\x7f]/.test(h.name)) ensureComplex().catch(() => {});
            await openBytes(h.bytes, h.name);
          }
        }
      } catch (e) { console.warn(e); }
      history.replaceState(null, "", location.pathname);
    }
    // a tool that works without a PDF (landing pages link to /editor?tool=img2pdf)
    if (startTool && TOOLS.noDoc(startTool)) { const id = startTool; startTool = null; TOOLS.openTools(id); }
  } catch (e) {
    console.error(e);
    lab.textContent = t("The editing engine could not load in this browser ({err}). Try a recent Chrome, Edge, Firefox or Safari.", { err: e.message });
  }
}
boot();

// ---------- open ----------
async function openBytes(bytes, name, docId = null, password = null) {
  if (!Engine) { toast(t("Still loading the engine, one moment…")); return; }
  const keep = bytes.slice();
  let ned;
  try {
    ned = new Engine.Editor(bytes, password);
  } catch (e) {
    if (e.code === "password" || e.code === "badpassword") {
      const pw = await askPassword(name, e.code === "badpassword");
      if (pw !== null) return openBytes(keep, name, docId, pw);
      return;
    }
    toast(t("Couldn't open this file: {err}", { err: e.message || e })); return;
  }
  ed = ned;
  try { ed.doc.enableJournal(); } catch (_) {}
  origBytes = keep; wasEncrypted = !!password; openPw = password; origEd = null;
  fileName = name || "document.pdf";
  EPE.docId = docId;
  dirty = false; clearTimeout(asT); fbMarks.clear(); hist = []; hpos = 0; renderHist();
  setClip(null); // a copied image belongs to the previous file
  $("#drop").classList.add("hide");
  $("#dl").disabled = false;
  closeEditor(false); select(null);
  buildPages();
  updateUndo();
  if (startTool) {
    const t = startTool; startTool = null;
    if (t === "sign") setTimeout(() => $("#tSign")?.click(), 300);
    else if (t === "text") setTimeout(() => $("#tText").click(), 0);
    else if (t === "redact-draw") setTimeout(() => redactBar(true), 300);
    else if (TOOLS.has(t)) setTimeout(() => TOOLS.openTools(t), 400);
  }
  toast(t(ed.pageCount() > 1 ? "Opened {name} · {n} pages. Click any text to edit it." : "Opened {name} · 1 page. Click any text to edit it.", { name: fileName, n: ed.pageCount() }));
  window.dispatchEvent(new CustomEvent("epe-opened", { detail: { saved: !!EPE.docId } }));
  afterOpen(bytes);
}
async function openFile(f) {
  if (!f) return;
  if (!/pdf$/i.test(f.type) && !/\.pdf$/i.test(f.name)) { toast(t("Please choose a PDF file.")); return; }
  openBytes(new Uint8Array(await f.arrayBuffer()), f.name);
}
$("#file").onchange = (e) => { openFile(e.target.files[0]); e.target.value = ""; };
$("#file2").onchange = (e) => { openFile(e.target.files[0]); e.target.value = ""; };
$("#sample").onclick = async () => {
  if (!Engine) { toast(t("Still loading the engine, one moment…")); return; }
  const r = await fetch("sample.pdf"); openBytes(new Uint8Array(await r.arrayBuffer()), "sample-invoice.pdf");
};
$("#sampleAr").onclick = async () => {
  if (!Engine) { toast(t("Still loading the engine, one moment…")); return; }
  ensureComplex().catch(() => {});
  const r = await fetch("sample-ar.pdf"); openBytes(new Uint8Array(await r.arrayBuffer()), "sample-arabic-invoice.pdf");
};
const drop = $("#drop");
window.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("over"); });
window.addEventListener("dragleave", (e) => { if (!e.relatedTarget) drop.classList.remove("over"); });
window.addEventListener("drop", (e) => {
  e.preventDefault(); drop.classList.remove("over");
  const f = e.dataTransfer.files[0];
  if (!f) return;
  if (/^image\//.test(f.type) && ed) { startImage(f); return; }
  openFile(f);
});

// ---------- pages ----------
const io = new IntersectionObserver((ents) => {
  for (const en of ents) if (en.isIntersecting) { const p = pages[+en.target.dataset.i]; if (!p.rendered || p.dirty) renderPage(p); }
}, { root: $("#scroller"), rootMargin: "800px 0px" });

function buildPages() {
  io.disconnect();
  const host = $("#pages"); host.textContent = "";
  pages = [];
  const n = ed.pageCount();
  for (let i = 0; i < n; i++) {
    const s = ed.pageSize(i);
    const el = document.createElement("div");
    el.className = "page"; el.dataset.i = i;
    const no = document.createElement("div"); no.className = "pno";
    no.append(t("Page {a} of {b}", { a: i + 1, b: n }));
    const addb = document.createElement("button"); addb.textContent = t("+ Page after"); addb.title = t("Insert a blank page after this one");
    addb.onclick = () => addPageAfter(i); no.append(addb);
    const pb = document.createElement("button"); pb.className = "pastebtn"; pb.textContent = t("Paste image here"); pb.title = t("Paste the copied image on this page");
    pb.onclick = () => pasteImage(i); no.append(pb);
    if (n > 1) { const delb = document.createElement("button"); delb.textContent = t("Delete page"); delb.title = t("Delete this page (Undo brings it back)"); delb.onclick = () => removePage(i); no.append(delb); }
    const canvas = document.createElement("canvas");
    const ov = document.createElement("div"); ov.className = "ov";
    el.append(no, canvas, ov); host.append(el);
    const p = { i, el, canvas, ov, w: s.w, h: s.h, x0: s.x0, y0: s.y0, rendered: false, dirty: false, data: null };
    pages.push(p);
    sizePage(p);
    bindOverlay(p);
    io.observe(el);
  }
}
function sizePage(p) { p.el.style.width = p.w * zoom + "px"; p.el.style.height = p.h * zoom + "px"; }

async function renderPage(p) {
  const scale = zoom * dpr();
  const r = ed.render(p.i, scale);
  const bmp = await createImageBitmap(new Blob([r.png], { type: "image/png" }));
  p.canvas.width = r.width; p.canvas.height = r.height;
  const ctx = p.canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(bmp, 0, 0);
  p.scale = scale; p.rendered = true; p.dirty = false;
  p.data = ed.extract(p.i);
  if (p.data.runs.some((r) => r.rtl)) ensureComplex().catch(() => {});
  drawOverlay(p);
}
// which page is mostly on screen
function currentPage() {
  const sc = $("#scroller").getBoundingClientRect();
  let best = 0, bv = -1;
  pages.forEach((p, k) => { const r = p.el.getBoundingClientRect(); const v = Math.min(r.bottom, sc.bottom) - Math.max(r.top, sc.top); if (v > bv) { bv = v; best = k; } });
  return best;
}
function rebuildPages(scrollTo) {
  closeEditor(false); select(null);
  _build();
  if (scrollTo !== undefined && pages[scrollTo]) pages[scrollTo].el.scrollIntoView({ block: "start" });
  updateUndo();
}
function pageOp(label, fn, msg, scrollTo) {
  closeEditor(true);
  let r;
  try { try { ed.doc.beginOperation(label); } catch (_) {} r = fn(); try { ed.doc.endOperation(); } catch (_) {} }
  catch (e) { try { ed.doc.abandonOperation(); } catch (_) {} console.error(e); toast(t("That didn't work: {err}", { err: e.message || e })); return; }
  markDirty();
  histPush({ label, page: typeof r === "number" ? r : null, bbox: null, detail: "" });
  rebuildPages(typeof scrollTo === "function" ? scrollTo(r) : scrollTo);
  toast(msg);
}
function addPageAfter(i) { if (!ed) { toast(t("Open a PDF first.")); return; } pageOp("Add page", () => ed.addBlankPage(i), t("Blank page added as page {n}. Use Add text or Add image to fill it.", { n: i + 2 }), (k) => k); }
function removePage(i) { pageOp("Delete page", () => ed.deletePage(i), t("Page {n} deleted. Undo brings it back.", { n: i + 1 }), Math.max(0, i - 1)); }
$("#tPage").onclick = () => addPageAfter(pages.length ? currentPage() : 0);

function rerender(p) { p.dirty = true; return renderPage(p); }
function rerenderAll() { for (const p of pages) { p.dirty = true; } for (const p of pages) if (isNear(p)) renderPage(p); }
function isNear(p) { const r = p.el.getBoundingClientRect(); return r.bottom > -800 && r.top < innerHeight + 800; }

function drawOverlay(p) {
  const ae = document.activeElement, fk = ae && ae.classList && ae.classList.contains("fw") && p.ov.contains(ae) ? ae.dataset.k : null;
  p.ov.textContent = "";
  const Z = zoom;
  for (const img of p.data.images) {
    const d = document.createElement("div"); d.className = "img";
    place(d, p, img.bbox); d.title = t("Image · click to select");
    d.addEventListener("pointerdown", (e) => {
      if (mode !== "edit" || e.button > 0) return;
      e.stopPropagation(); e.preventDefault();
      closeEditor(true); select({ p, kind: "img", item: img });
      if (tf) startGesture(e, "move");
    });
    d.addEventListener("click", (e) => e.stopPropagation());
    p.ov.append(d);
  }
  for (const b of p.data.boxes || []) {
    const d = document.createElement("div"); d.className = "tbox";
    place(d, p, [b.bbox[0] - 2, b.bbox[1] - 2, b.bbox[2] + 2, b.bbox[3] + 2]);
    d.dataset.t = b.meta.text; d.title = t("Text box · click to edit, drag to move");
    bindBoxPointer(p, b, d);
    p.ov.append(d);
  }
  for (const run of p.data.runs) {
    const d = document.createElement("div"); d.className = "run" + (run.editable ? "" : " ro");
    place(d, p, [run.bbox[0] - 1, run.bbox[1] - 1, run.bbox[2] + 1, run.bbox[3] + 1]);
    d.dataset.t = run.text;
    d.title = run.editable ? `${run.fontLabel}, ${round(run.size)} pt` : t("Rotated text can't be edited yet");
    if (hitList.length && hitList.some((h) => h.page === p.i && h.run.bbox[0] === run.bbox[0] && h.run.origin[1] === run.origin[1])) d.classList.add("hit");
    if (isFallbackRun(p, run)) { d.classList.add("fbk"); d.title = t("Uses a similar font: the original font doesn't have every letter of this line") + " · " + d.title; }
    bindRunPointer(p, run, d);
    p.ov.append(d);
  }
  drawWidgets(p, fk);
  void Z;
}
function place(d, p, b) {
  d.style.left = (b[0] - p.x0) * zoom + "px"; d.style.top = (b[1] - p.y0) * zoom + "px";
  d.style.width = Math.max(4, (b[2] - b[0]) * zoom) + "px"; d.style.height = Math.max(4, (b[3] - b[1]) * zoom) + "px";
}
const round = (v) => Math.round(v * 10) / 10;

// ---------- selection & inspector ----------
function select(s) {
  document.querySelectorAll(".sel").forEach((x) => x.classList.remove("sel"));
  removeFrame(); removeFtb();
  sel = s;
  const box = $("#insp");
  if (!s) { box.classList.add("hide"); box.textContent = ""; document.body.classList.remove("has-sel"); return; }
  box.classList.remove("hide");
  box.textContent = "";
  if (s.kind === "img") imageInspector(box, s);
  else if (s.kind === "box") boxInspector(box, s);
  else if (s.kind === "multi") multiInspector(box, s);
  else textInspector(box, s);
  if (s.kind === "img" || s.kind === "box" || s.kind === "multi" || (s.item && s.item.editable)) {
    const arrow = (d, dx, dy, label) => el("button", { type: "button", className: "tb", title: label, "aria-label": label, onclick: () => nudge(dx, dy) },
      el("svg", { className: "i" }));
    const row = el("div", { className: "nudge" }, el("span", { className: "muted", textContent: t("Move") }));
    for (const [d, dx, dy, label, path] of [["l", -2, 0, t("Move left"), "M15 6l-6 6 6 6"], ["u", 0, -2, t("Move up"), "M6 15l6-6 6 6"], ["dn", 0, 2, t("Move down"), "M6 9l6 6 6-6"], ["r", 2, 0, t("Move right"), "M9 6l6 6-6 6"]]) {
      const b = arrow(d, dx, dy, label);
      b.innerHTML = `<svg class="i" viewBox="0 0 24 24"><path d="${path}"/></svg>`;
      row.append(b);
    }
    box.prepend(row);
  }
  document.body.classList.toggle("has-sel", true);
  $("#side").classList.remove("full");
  if (!phone()) showFtb(s);
  // phones: keep the selected item visible above the bottom sheet
  if (matchMedia("(max-width:700px)").matches) setTimeout(() => {
    const t = document.querySelector(".editbox, .tf, .run.sel, .img.sel, .tbox.sel"); if (!t) return;
    const r = t.getBoundingClientRect(), top = $("#side").getBoundingClientRect().top, sc = $("#scroller");
    if (r.bottom > top - 16) sc.scrollBy({ top: r.bottom - top + 60, behavior: "smooth" });
  }, 60);
}
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "style") Object.assign(e.style, v);
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k in e) e[k] = v; else e.setAttribute(k, v);
  }
  e.append(...kids.filter((k) => k !== null && k !== undefined));
  return e;
}
// toolbar buttons must not steal focus from an open text box
function tbtn(label, title, fn, on) {
  const b = el("button", { className: "tb" + (on ? " on" : ""), title, type: "button", onmousedown: (e) => e.preventDefault(), onclick: fn });
  b.innerHTML = label; b.setAttribute("aria-label", title); if (on !== undefined) b.setAttribute("aria-pressed", on ? "true" : "false");
  return b;
}
const fld = (label, ...kids) => el("label", { className: "fld" }, el("span", {}, label), ...kids);

function textInspector(box, s) {
  const r = s.item, p = s.p;
  const st = ed.styleOf(r);
  const fam = s.family || "original";
  box.append(el("h2", {}, t("Selected text")));
  // font family
  const famSel = el("select", { title: t("Font"), onchange: () => restyle(p, r, { family: famSel.value }, "Change font") });
  famSel.append(el("option", { value: "original" }, t("Original: {font}", { font: r.fontLabel })),
    el("option", { value: "Helvetica" }, "Sans (Helvetica)"), el("option", { value: "Times" }, "Serif (Times)"), el("option", { value: "Courier" }, "Mono (Courier)"));
  famSel.value = fam;
  const size = el("input", { type: "number", min: 4, max: 200, step: 0.5, value: round(r.size), title: t("Font size (pt)"),
    onchange: () => { const v = Math.max(4, Math.min(200, +size.value || r.size)); if (Math.abs(v - r.size) > 0.04) restyle(p, r, { size: v }, "Change size"); } });
  const col = el("input", { type: "color", value: cssColor(r.color), title: t("Text colour"),
    onchange: () => restyle(p, r, { color: [1, 3, 5].map((k) => parseInt(col.value.substr(k, 2), 16) / 255) }, "Change colour") });
  const al = r.align || "left";
  const row1 = el("div", { className: "tbrow" },
    tbtn("<b>B</b>", t("Bold"), () => restyle(p, r, { bold: !st.bold }, "Bold"), st.bold),
    tbtn("<i style='font-family:serif'>I</i>", t("Italic"), () => restyle(p, r, { italic: !st.italic }, "Italic"), st.italic),
    el("span", { className: "gap" }),
    tbtn(ico("al"), t("Align left"), () => restyle(p, r, { align: "left" }, "Align"), al === "left"),
    tbtn(ico("ac"), t("Centre"), () => restyle(p, r, { align: "center" }, "Align"), al === "center"),
    tbtn(ico("ar"), t("Align right"), () => restyle(p, r, { align: "right" }, "Align"), al === "right"));
  box.append(fld(t("Font"), famSel), el("div", { className: "two" }, fld(t("Size (pt)"), size), fld(t("Colour"), col)), row1);
  const ed1 = btn(t("Edit text"), () => { const d = runEl(p, r); if (d) openRunEditor(p, r, d); });
  const del = btn(t("Delete"), () => { closeEditor(false); doOp(p, "Delete text", () => ed.deleteRun(p.i, r), t("Text removed.")); });
  del.classList.add("danger");
  box.append(el("div", { className: "tbrow acts" }, ed1, del));
  const para = paragraphOf(p, r);
  if (para) box.append(el("button", { type: "button", className: "parabtn", onclick: () => openParagraphEditor(p, para) }, t("Edit the whole paragraph ({n} lines)", { n: para.length })));
  box.append(el("p", { className: "muted hint" }, t("Drag the line to move it. Alignment sets which edge stays put when the text gets longer or shorter.")));
  if (s.result) {
    const st = el("div", { className: "status " + (s.result.mode === "original" ? "ok" : "warn") }, s.result.msg);
    if (s.result.mode === "fallback") {
      const miss = (s.result.notInFile || []).filter((c) => c.length === 1 && c !== " ");
      if (miss.length) st.append(el("div", { className: "miss" }, t("Not in the original font: {chars}", { chars: miss.slice(0, 8).join(" ") })));
      st.append(el("button", { type: "button", className: "fixfont", onclick: () => undoKeepFont(p, s.result) }, s.result.retype ? t("Undo and keep the original font") : t("Undo")));
    }
    box.append(st);
  }
}
function ico(k) {
  const d = { al: "M4 6h16M4 10h10M4 14h16M4 18h10", ac: "M4 6h16M7 10h10M4 14h16M7 18h10", ar: "M4 6h16M10 10h10M4 14h16M10 18h10",
    rl: "M4 12a8 8 0 108-8H8M8 1L5 4l3 3", rr: "M20 12a8 8 0 11-8-8h4M16 1l3 3-3 3", fh: "M12 3v18M8 7L3 12l5 5zM16 7l5 5-5 5z", fv: "M3 12h18M7 8l5-5 5 5zM7 16l5 5 5-5z",
    up: "M12 19V5M6 11l6-6 6 6", dn: "M12 5v14M6 13l6 6 6-6", hl: "M15 4l5 5-9 9H6v-5zM4 21h9" }[k];
  return `<svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
}

function imageInspector(box, s) {
  const img = s.item, p = s.p;
  const g = { ...img.geom };
  const op = s.opacity !== undefined ? s.opacity : (() => { try { return ed.imageOpacity(p.i, img); } catch (_) { return 1; } })();
  s.opacity = op;
  box.append(el("h2", {}, t("Selected image")));
  const apply = (ng, label, extra = {}) => transformSel(ng, label, extra);
  const W = el("input", { type: "number", min: 2, step: 1, value: Math.round(g.w), title: t("Width (pt)") });
  const H = el("input", { type: "number", min: 2, step: 1, value: Math.round(g.h), title: t("Height (pt)") });
  const lock = el("input", { type: "checkbox", checked: true, title: t("Keep proportions") });
  W.onchange = () => { const w = Math.max(2, +W.value || g.w); apply({ ...g, w, h: lock.checked ? g.h * w / g.w : g.h }, "Resize image"); };
  H.onchange = () => { const h = Math.max(2, +H.value || g.h); apply({ ...g, h, w: lock.checked ? g.w * h / g.h : g.w }, "Resize image"); };
  const deg = Math.round(((g.angle * 180 / Math.PI) % 360 + 360) % 360 * 10) / 10;
  const R = el("input", { type: "number", step: 1, value: deg, title: t("Rotation (degrees)"), onchange: () => apply({ ...g, angle: (+R.value || 0) * Math.PI / 180 }, "Rotate image") });
  const O = el("input", { type: "range", min: 5, max: 100, step: 5, value: Math.round(op * 100), title: t("Opacity") });
  const Ol = el("span", { className: "muted" }, Math.round(op * 100) + "%");
  O.oninput = () => { Ol.textContent = O.value + "%"; if (tf) tf.ghostOpacity(+O.value / 100); };
  O.onchange = () => apply(g, "Image opacity", { opacity: +O.value / 100 });
  const rep = el("input", { type: "file", accept: "image/png,image/jpeg", hidden: true, onchange: async (e) => {
    const f = e.target.files[0]; e.target.value = ""; if (!f) return;
    const bytes = new Uint8Array(await f.arrayBuffer());
    let ratio = g.h / g.w; try { const bm = await createImageBitmap(f); ratio = bm.height / bm.width; } catch (_) {}
    const ng = { ...g };
    if (ratio > g.h / g.w) { ng.h = g.h; ng.w = g.h / ratio; } else { ng.w = g.w; ng.h = g.w * ratio; }
    apply(ng, "Replace image", { src: bytes });
  } });
  box.append(
    el("div", { className: "two" }, fld(t("Width (pt)"), W), fld(t("Height (pt)"), H)),
    el("label", { className: "chk" }, lock, " Keep proportions"),
    el("div", { className: "two" }, fld(t("Rotation (°)"), R), fld(t("Opacity"), el("div", { className: "rng" }, O, Ol))),
    el("div", { className: "tbrow" },
      tbtn(ico("rl"), t("Rotate left 90°"), () => apply({ ...g, angle: g.angle - Math.PI / 2 }, "Rotate image")),
      tbtn(ico("rr"), t("Rotate right 90°"), () => apply({ ...g, angle: g.angle + Math.PI / 2 }, "Rotate image")),
      tbtn(ico("fh"), t("Flip horizontally"), () => apply({ ...g, flip: -(g.flip || 1), angle: g.angle + Math.PI }, "Flip image")),
      tbtn(ico("fv"), t("Flip vertically"), () => apply({ ...g, flip: -(g.flip || 1) }, "Flip image"))),
    el("div", { className: "tbrow layer" },
      tbtn(ico("up") + "<span>" + t("Front") + "</span>", t("Bring to front (above text)"), () => apply(g, "Bring to front", { layer: "front" })),
      tbtn(ico("dn") + "<span>" + t("Back") + "</span>", t("Send to back (behind text)"), () => apply(g, "Send to back", { layer: "back" }))),
  );
  box.append(el("div", { className: "tbrow acts" },
    btn(t("Copy"), () => copyImage(s)),
    btn(t("Duplicate"), () => { if (copyImage(s, true)) pasteImage(p.i); }),
    ...(clip ? [btn(t("Paste"), () => pasteImage(p.i))] : [])));
  const rb = el("label", { className: "btn bordered" }, t("Replace image…"), rep);
  const del = btn(t("Delete"), () => doOp(p, "Delete image", () => ed.deleteImage(p.i, img), t("Image removed.")));
  del.classList.add("danger");
  box.append(el("div", { className: "tbrow acts" }, rb, del));
  box.append(el("p", { className: "muted hint" }, t("Drag the image to move it, the square handles to resize (corners keep proportions; hold Shift to stretch), and the round handle to rotate (hold Shift for 15° steps).")));
  showFrame(p, img, op);
}
function btn(label, fn) { const b = document.createElement("button"); b.textContent = label; b.style.border = "1px solid var(--line)"; b.onclick = fn; return b; }
function cssColor(c) {
  if (!c || !c.length) return "#000000";
  let r, g, b;
  if (c.length === 1) r = g = b = c[0];
  else if (c.length === 3) [r, g, b] = c;
  else { const k = c[3]; r = (1 - c[0]) * (1 - k); g = (1 - c[1]) * (1 - k); b = (1 - c[2]) * (1 - k); }
  return "#" + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")).join("");
}
function cssFont(name) {
  const n = name.toLowerCase();
  let fam = '"Helvetica Neue", Arial, "Liberation Sans", sans-serif';
  if (/mono|courier|consol|menlo|code/.test(n)) fam = '"Courier New", "Liberation Mono", monospace';
  else if (/times|serif|georgia|garamond|cambria|book|roman|minion|palatino/.test(n) && !/sans/.test(n)) fam = '"Times New Roman", "Liberation Serif", Times, serif';
  else if (/calibri|carlito/.test(n)) fam = 'Calibri, Carlito, "Segoe UI", sans-serif';
  fam = fam.replace(/(sans-serif|serif|monospace)$/, (g) => (g === "serif" ? '"Noto Naskh Arabic", serif' : '"Noto Sans Arabic", "Noto Naskh Arabic", ' + g));
  if (/naskh|arabic|traditional|simplified|amiri|lotus/.test(n) && !/sans/.test(n)) fam = '"Noto Naskh Arabic", ' + fam;
  return { fam, weight: /bold|black|heavy|semibold|demi/.test(n) ? 700 : 400, style: /italic|oblique/.test(n) ? "italic" : "normal" };
}
function sampleBg(p, x, y) {
  try {
    const s = p.scale;
    const px = Math.max(0, Math.round((x - p.x0) * s)), py = Math.max(0, Math.round((y - p.y0) * s));
    const d = p.canvas.getContext("2d", { willReadFrequently: true }).getImageData(px, py, 1, 1).data;
    return `rgb(${d[0]},${d[1]},${d[2]})`;
  } catch (_) { return "#fff"; }
}

// ---------- in-place text editor ----------
function makeBox(p, left, top, fontSize, lineH, font, color, bg, text) {
  const box = document.createElement("div");
  box.className = "editbox"; box.contentEditable = "plaintext-only";
  if (box.contentEditable !== "plaintext-only") box.contentEditable = "true";
  box.spellcheck = false;
  Object.assign(box.style, {
    left: left + "px", top: top + "px", fontSize: fontSize + "px", lineHeight: lineH + "px",
    fontFamily: font.fam, fontWeight: font.weight, fontStyle: font.style, color, background: bg,
  });
  box.textContent = text;
  p.ov.append(box);
  return box;
}
function focusEnd(box, selectAll) {
  box.focus();
  const r = document.createRange(); r.selectNodeContents(box); if (!selectAll) r.collapse(false);
  const s = getSelection(); s.removeAllRanges(); s.addRange(r);
}
function wireBox(box, onCommit) {
  let done = false;
  const finish = (ok, nav) => {
    if (done) return; done = true;
    const text = box.textContent.replace(/\n/g, " ");
    box.remove(); editing = null;
    if (ok) onCommit(text, nav);
  };
  box.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); finish(true); }
    else if (e.key === "Tab") { e.preventDefault(); finish(true, e.shiftKey ? -1 : 1); }
    else if (e.key === "Escape") { e.preventDefault(); finish(false); }
    e.stopPropagation();
  });
  box.addEventListener("blur", (e) => {
    // moving focus into the formatting panel keeps the box open; the panel applies the typed text
    if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest("#insp,.ftb")) return;
    setTimeout(() => finish(true), 0);
  });
  box.addEventListener("paste", (e) => { e.preventDefault(); const t = (e.clipboardData.getData("text/plain") || "").replace(/\s*\n\s*/g, " "); document.execCommand("insertText", false, t); });
  editing = { box, commit: () => finish(true), cancel: () => finish(false) };
}
function closeEditor(commit) { if (editing) commit ? editing.commit() : editing.cancel(); }

function openRunEditor(p, run, el) {
  closeEditor(true);
  if (!(sel && sel.item === run)) select({ p, kind: "run", item: run });
  el.classList.add("sel");
  const b = run.bbox, Z = zoom;
  const bg = sampleBg(p, b[0] - 1.5, (b[1] + b[3]) / 2);
  const font = cssFont(run.fontName);
  const box = makeBox(p, (b[0] - p.x0) * Z, (b[1] - p.y0) * Z, run.size * Z, (b[3] - b[1]) * Z, font, cssColor(run.color), bg, run.text);
  box.style.minWidth = (b[2] - b[0]) * Z + "px";
  box.dir = "auto";
  if (run.align === "right") { box.style.left = "auto"; box.style.right = (p.x0 + p.w - b[2]) * Z + "px"; box.style.textAlign = "right"; }
  wireBox(box, (text, nav) => {
    const go = () => { if (nav) gotoNextRun(p, run, nav); };
    if (text === run.text) { go(); return; }
    commitEdit(p, run, text).then(go);
  });
  editing.run = run;
  focusEnd(box, false);
}
async function commitEdit(p, run, text) {
    if (needsComplex(text) || run.rtl) {
      try { await ensureComplex(text); } catch (e) { toast(t("Couldn't load the fonts for this language: {err}", { err: e.message || e })); return; }
    }
    doOp(p, "Edit text", () => ed.replaceRun(p.i, run, text), null, (res) => {
      if (!res) return;
      let msg, m = res.mode;
      if (m === "deleted") msg = t("Text removed.");
      else if (m === "original") msg = t("Kept the original font ({font}).", { font: run.fontLabel });
      else if (m === "shaped" && !/[\u0600-\u06FF]/.test(text)) msg = t("Written with the Noto font for this language.");
      else if (m === "shaped") msg = t("Arabic written right-to-left with joined letters, in {font} (the file's own Arabic font can't be reused for new words).", { font: (res.arKey.startsWith("sans") ? "Noto Sans Arabic" : "Noto Naskh Arabic") + (res.arKey.endsWith("700") ? " Bold" : "") });
      else { msg = fallbackMsg(run, res); markFallback(p, run); }
      if (res.overflow > 2) msg += " " + t("The new text is {n} pt wider than before; check it doesn't overlap.", { n: round(res.overflow) });
      toast(msg, 5200);
      const nr = findNear(p, run);
      if (nr) { if (run.align && nr.run.align !== run.align) nr.run.align = run.align; select({ p, kind: "run", item: nr.run, result: { mode: m === "shaped" ? "original" : m, msg, text, notInFile: res.notInFile, retype: m === "fallback" } }); nr.el.classList.add("sel"); }
    });
}
const LIB_LABEL = { LiberationSans: "Liberation Sans (" + t("same size as {f}", { f: "Arial" }) + ")", LiberationSerif: "Liberation Serif (" + t("same size as {f}", { f: "Times New Roman" }) + ")", LiberationMono: "Liberation Mono (" + t("same size as {f}", { f: "Courier New" }) + ")" };
function fontNice(n) { const fam = Object.keys(LIB_LABEL).find((k) => n.startsWith(k)); if (fam) { const st = n.slice(fam.length + 1).replace("Regular", "").replace(/([a-z])([A-Z])/g, "$1 $2"); return LIB_LABEL[fam].replace(" (", (st ? " " + st : "") + " ("); } return n.replace(/-/g, " ").replace("Oblique", "Italic"); }
function fallbackMsg(run, res) {
  let m = t("This file doesn't include every letter you typed, so this line uses a similar font: {fb}.", { fb: fontNice(res.fallbackName) });
  if (res.missing && res.missing.length) m += " " + t("Note: {chars} can't be shown and became \"?\".", { chars: fmtMissing(res.missing) });
  return m;
}
function fmtMissing(ms) { const s = ms.filter((c) => c.length === 1).map((c) => (c === " " ? t("space") : `"${c}"`)); return s.length ? s.slice(0, 6).join(", ") : t("some characters"); }
function findNear(p, run) {
  let best = null, bd = 1e9;
  p.data.runs.forEach((r, k) => {
    const dx = run.align === "right" ? r.bbox[2] - run.bbox[2] : r.origin[0] - run.origin[0];
    const d = Math.abs(dx) + Math.abs(r.origin[1] - run.origin[1]) * 3;
    if (d < bd) { bd = d; best = { run: r, el: p.ov.querySelectorAll(".run")[k] }; }
  });
  return bd < run.size * 2 ? best : null;
}

function runEl(p, run) { const k = p.data.runs.indexOf(run); return k < 0 ? null : p.ov.querySelectorAll(".run")[k]; }
// find the line we just rewrote: same baseline, same anchored edge
function findAt(p, t) {
  let best = null, bd = 1e9;
  p.data.runs.forEach((r, k) => {
    const x = t.align === "right" ? r.bbox[2] : t.align === "center" ? (r.bbox[0] + r.bbox[2]) / 2 : r.bbox[0];
    const d = Math.abs(x - t.x) + Math.abs(r.origin[1] - t.y) * 3;
    if (d < bd) { bd = d; best = { run: r, el: p.ov.querySelectorAll(".run")[k] }; }
  });
  return bd < t.size * 3 ? best : null;
}

// Apply formatting / position changes to a line (text from an open edit box is included).
let busy = false;
async function restyle(p, run, ch, label) {
  if (busy) return;
  if (editing && editing.run === run) {
    const t = editing.box.textContent.replace(/\n/g, " ");
    editing.cancel();
    if (t !== run.text) ch.text = t;
  } else closeEditor(true);
  const text = ch.text !== undefined ? ch.text : run.text;
  if (needsComplex(text) || run.rtl) {
    try { await ensureComplex(text); } catch (e) { toast(t("Couldn't load the fonts for this language: {err}", { err: e.message || e })); return; }
  }
  const align = ch.align || (run.rtl || run.align === "right" ? "right" : run.align === "center" ? "center" : "left");
  if (!ch.align && run.align === "center") ch.align = "center";
  const dx = ch.dx || 0, dy = ch.dy || 0;
  const b = run.bbox;
  const target = { align, size: ch.size || run.size, y: run.origin[1] + dy,
    x: (align === "right" ? b[2] : align === "center" ? (b[0] + b[2]) / 2 : b[0]) + dx };
  const keepFamily = ch.family && ch.family !== "original" ? ch.family : null;
  busy = true;
  await doOp(p, label, () => {
    try { return ed.restyleRun(p.i, run, ch); }
    catch (e1) { console.warn("restyle failed, retrying with a standard font", e1); return ed.restyleRun(p.i, run, { ...ch, forceFallback: true }); }
  }, null, (res) => {
    if (!res) return;
    let msg = "";
    if (res.mode === "deleted") { toast(t("Text removed.")); return; }
    if (res.mode === "original") msg = t("Kept the original font ({font}).", { font: run.fontLabel });
    else if (res.mode === "styled") msg = t("Now in {font}.", { font: fontNice(res.fallbackName) });
    else if (res.mode === "shaped" && !/[\u0600-\u06FF]/.test(text)) msg = t("Written with the Noto font for this language.");
    else if (res.mode === "shaped") msg = t("Arabic in {font}.", { font: (res.arKey.startsWith("sans") ? "Noto Sans Arabic" : "Noto Naskh Arabic") + (res.arKey.endsWith("700") ? " Bold" : "") });
    else { msg = fallbackMsg(run, res); markFallback(p, run, target); }
    if (res.missing && res.missing.length && res.mode !== "fallback") msg += ` ${fmtMissing(res.missing)} can't be shown in this font.`;
    if (label === "Move text") msg = t("Moved.") + " " + msg;
    toast(msg, 4200);
    const nr = findAt(p, target);
    if (nr) {
      nr.run.align = align;
      select({ p, kind: "run", item: nr.run, family: keepFamily ? "original" : undefined, result: { mode: res.mode === "fallback" ? "fallback" : "original", msg, notInFile: res.notInFile } });
      nr.el.classList.add("sel");
    }
  });
  busy = false;
}

// Text lines: click to type, drag to move.
function bindRunPointer(p, run, d) {
  d.addEventListener("pointerdown", (e) => {
    if (mode !== "edit" || e.button > 0 || multiTouch()) return;
    e.stopPropagation();
    if (!run.editable) return;
    if (e.shiftKey && e.pointerType !== "touch") { e.preventDefault(); closeEditor(true); toggleMulti(p, run); return; }
    if (sel && sel.kind === "multi" && sel.items.some((o) => o.run === run)) { e.preventDefault(); multiDrag(e, p, d); return; }
    const start = ptOf(p, e);
    let ghost = null, moved = false, aborted = false;
    const Z = zoom;
    // On touch screens a finger scrolls the page; press and hold a line (or select it first) to move it.
    let canDrag = e.pointerType !== "touch" || (sel && sel.item === run), lp = 0;
    const sx = e.clientX, sy = e.clientY;
    if (!canDrag) lp = setTimeout(() => {
      if (aborted || multiTouch()) return;
      canDrag = true; d._lpArmed = true; d.classList.add("sel", "lp");
      try { d.setPointerCapture(e.pointerId); } catch {}
      try { navigator.vibrate && navigator.vibrate(12); } catch {}
    }, 380);
    const abort = () => { aborted = true; clearTimeout(lp); d._lpArmed = false; d.classList.remove("lp"); d.style.transform = ""; if (ghost) ghost.remove(); ghost = null; moved = false; };
    const move = (ev) => {
      if (aborted) return;
      if (multiTouch()) return abort();
      if (!canDrag) { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) clearTimeout(lp); return; }
      const pt = ptOf(p, ev);
      let dx = pt[0] - start[0], dy = pt[1] - start[1];
      if (!moved && Math.hypot(dx, dy) * Z < 5) return;
      if (!moved) {
        moved = true; closeEditor(true);
        if (!(sel && sel.item === run)) select({ p, kind: "run", item: run });
        d.classList.add("sel"); removeFtb();
        ghost = makeGhost(p, [run.bbox[0] - 1, run.bbox[1] - 1, run.bbox[2] + 1, run.bbox[3] + 1]);
      }
      ({ dx, dy } = snapMove(p, run.bbox, dx, dy, ev.altKey, [run]));
      d._snap = [dx, dy];
      ghost.img.style.transform = `translate(${dx * Z}px, ${dy * Z}px)`;
      d.style.transform = `translate(${dx * Z}px, ${dy * Z}px)`;
    };
    const up = (ev) => {
      d.removeEventListener("pointermove", move); d.removeEventListener("pointerup", up); d.removeEventListener("pointercancel", up);
      clearTimeout(lp); d._lpArmed = false; d.classList.remove("lp");
      if (aborted) return;
      if (!moved) {
        if (ev.type !== "pointerup") return;
        if (ev.pointerType === "touch" && phone() && run.size * zoom < 13) zoomToRun(p, run); else openRunEditor(p, run, d);
        return;
      }
      clearGuides();
      const [dx, dy] = d._snap || [0, 0];
      ghost.keep = true;
      restyle(p, run, { dx, dy }, "Move text").finally(() => ghost.remove());
    };
    if (canDrag) d.setPointerCapture(e.pointerId);
    d.addEventListener("pointermove", move); d.addEventListener("pointerup", up); d.addEventListener("pointercancel", up);
  });
  d.addEventListener("click", (e) => e.stopPropagation());
  // once a press-and-hold has armed a move, stop the page from scrolling under the finger
  d.addEventListener("touchmove", (e) => { if (d._lpArmed && e.touches.length === 1) e.preventDefault(); }, { passive: false });
  d.addEventListener("contextmenu", (e) => e.preventDefault());
}

// A picture of part of the page that can be dragged around while the real edit is prepared.
// The original spot is covered with the paper colour.
function makeGhost(p, bb) {
  const Z = zoom, s = p.scale;
  const cover = document.createElement("div"); cover.className = "cover";
  place(cover, p, bb); cover.style.background = sampleBg(p, bb[0] - 2, bb[1] - 2);
  const c = document.createElement("canvas"); c.className = "ghost";
  const sx = Math.max(0, Math.floor((bb[0] - p.x0) * s)), sy = Math.max(0, Math.floor((bb[1] - p.y0) * s));
  const sw = Math.max(1, Math.min(p.canvas.width - sx, Math.ceil((bb[2] - bb[0]) * s))), sh = Math.max(1, Math.min(p.canvas.height - sy, Math.ceil((bb[3] - bb[1]) * s)));
  c.width = sw; c.height = sh;
  try { c.getContext("2d").drawImage(p.canvas, sx, sy, sw, sh, 0, 0, sw, sh); } catch (_) {}
  c.style.left = sx / s * Z + "px"; c.style.top = sy / s * Z + "px"; c.style.width = sw / s * Z + "px"; c.style.height = sh / s * Z + "px";
  p.ov.append(cover, c);
  return { img: c, cover, remove() { c.remove(); cover.remove(); } };
}

// ---------- image transform frame ----------
let tf = null;
function removeFrame() { if (tf) { tf.el.remove(); if (tf.ghost) tf.ghost.remove(); tf = null; } }
function showFrame(p, img, opacity) {
  removeFrame();
  const fr = document.createElement("div"); fr.className = "tf";
  for (const h of ["nw", "n", "ne", "e", "se", "s", "sw", "w"]) { const k = document.createElement("i"); k.className = "h h-" + h; k.dataset.h = h; fr.append(k); }
  const rot = document.createElement("i"); rot.className = "rot"; rot.dataset.h = "rot"; rot.title = t("Rotate"); fr.append(rot);
  p.ov.append(fr);
  tf = { p, img, g0: { ...img.geom }, g: { ...img.geom }, el: fr, opacity, ghost: null,
    ghostOpacity(o) { /* preview only while dragging */ void o; } };
  layoutFrame();
  fr.addEventListener("pointerdown", (e) => { if (e.button > 0) return; e.stopPropagation(); e.preventDefault(); startGesture(e, e.target.dataset.h || "move"); });
  fr.addEventListener("click", (e) => e.stopPropagation());
}
function layoutFrame() {
  const { p, g, el: fr } = tf, Z = zoom;
  fr.style.left = (g.cx - g.w / 2 - p.x0) * Z + "px"; fr.style.top = (g.cy - g.h / 2 - p.y0) * Z + "px";
  fr.style.width = g.w * Z + "px"; fr.style.height = g.h * Z + "px";
  fr.style.transform = `rotate(${g.angle}rad)`;
}
function startGesture(e, kind) {
  if (!tf || multiTouch()) return;
  const { p } = tf;
  const g0 = { ...tf.g }, start = ptOf(p, e);
  const cos = Math.cos(g0.angle), sin = Math.sin(g0.angle);
  const hs = { nw: [-1, -1], n: [0, -1], ne: [1, -1], e: [1, 0], se: [1, 1], s: [0, 1], sw: [-1, 1], w: [-1, 0] }[kind];
  let changed = false, aborted = false;
  const target = tf.el;
  target.setPointerCapture(e.pointerId);
  const abort = () => {
    aborted = true;
    if (!tf) return;
    tf.g = { ...g0 }; layoutFrame(); tf.el.classList.remove("live");
    if (tf.ghost) { tf.ghost.remove(); tf.ghost = null; }
    changed = false;
  };
  const move = (ev) => {
    if (aborted) return;
    if (multiTouch()) return abort();
    const pt = ptOf(p, ev);
    const g = { ...g0 };
    if (kind === "move") {
      if (!changed && Math.hypot(pt[0] - start[0], pt[1] - start[1]) * zoom < 3) return;
      const bb0 = g0.angle ? tf.img.bbox : [g0.cx - g0.w / 2, g0.cy - g0.h / 2, g0.cx + g0.w / 2, g0.cy + g0.h / 2];
      const sn = snapMove(p, bb0, pt[0] - start[0], pt[1] - start[1], ev.altKey, [tf.img]);
      g.cx = g0.cx + sn.dx; g.cy = g0.cy + sn.dy;
    } else if (kind === "rot") {
      let a = Math.atan2(pt[1] - g0.cy, pt[0] - g0.cx) + Math.PI / 2;
      const step = ev.shiftKey ? Math.PI / 12 : Math.PI / 2;
      const snap = Math.round(a / step) * step;
      if (ev.shiftKey || Math.abs(a - snap) < 0.06) a = snap;
      g.angle = a;
    } else if (hs) {
      // pointer in the image's own (unrotated) frame, relative to the old centre
      const vx = pt[0] - g0.cx, vy = pt[1] - g0.cy;
      const lx = vx * cos + vy * sin, ly = -vx * sin + vy * cos;
      let w = hs[0] ? Math.max(4, hs[0] * lx + g0.w / 2) : g0.w;
      let h = hs[1] ? Math.max(4, hs[1] * ly + g0.h / 2) : g0.h;
      if (hs[0] && hs[1] && !ev.shiftKey) { const k = Math.max(w / g0.w, h / g0.h); w = g0.w * k; h = g0.h * k; }
      // the opposite side stays where it was
      const ax = -hs[0] * g0.w / 2, ay = -hs[1] * g0.h / 2;
      const ncx = hs[0] ? ax + hs[0] * w / 2 : 0, ncy = hs[1] ? ay + hs[1] * h / 2 : 0;
      g.w = w; g.h = h;
      g.cx = g0.cx + ncx * cos - ncy * sin; g.cy = g0.cy + ncx * sin + ncy * cos;
    }
    if (!changed) { changed = true; tf.ghost = makeGhost(p, tf.img.bbox); tf.el.classList.add("live"); }
    tf.g = g; layoutFrame(); ghostTo(g);
  };
  const up = () => {
    target.removeEventListener("pointermove", move); target.removeEventListener("pointerup", up); target.removeEventListener("pointercancel", up);
    clearGuides();
    if (aborted || !changed) return;
    const g = tf.g;
    const label = kind === "move" ? "Move image" : kind === "rot" ? "Rotate image" : "Resize image";
    transformSel(g, label, {});
  };
  target.addEventListener("pointermove", move); target.addEventListener("pointerup", up); target.addEventListener("pointercancel", up);
}
// move the ghost picture so it follows the frame: new = T(c1) R(a1) S R(-a0) T(-c0)
function ghostTo(g) {
  const { ghost, g0, p } = tf, Z = zoom;
  if (!ghost) return;
  const c = ghost.img;
  const ox = (g0.cx - p.x0) * Z - parseFloat(c.style.left), oy = (g0.cy - p.y0) * Z - parseFloat(c.style.top);
  c.style.transformOrigin = `${ox}px ${oy}px`;
  const sx = g.w / g0.w, sy = (g.h / g0.h) * (g.flip || 1) * (g0.flip || 1);
  c.style.transform = `translate(${(g.cx - g0.cx) * Z}px, ${(g.cy - g0.cy) * Z}px) rotate(${g.angle}rad) scale(${sx}, ${sy}) rotate(${-g0.angle}rad)`;
}
async function transformSel(g, label, extra) {
  if (!sel || sel.kind !== "img" || busy) return;
  const { p, item: img } = sel;
  const opacity = extra.opacity !== undefined ? extra.opacity : (sel.opacity !== undefined ? sel.opacity : 1);
  busy = true;
  await doOp(p, label, () => ed.transformImage(p.i, img, g, opacity, extra.src || null, extra.layer || null), null, (res) => {
    // select the image again at its new place
    let best = null, bd = 1e9;
    for (const im of p.data.images) {
      const d = Math.hypot(im.geom.cx - g.cx, im.geom.cy - g.cy) + Math.abs(im.geom.w - g.w) + Math.abs(im.geom.h - g.h);
      if (d < bd) { bd = d; best = im; }
    }
    if (best && bd < 6) select({ p, kind: "img", item: best, opacity });
    if (res && extra.layer) toast(t(extra.layer === "back" ? "Image sent behind the text." : "Image brought in front of the text."));
    else if (res && !res.precise) toast(t("Done. This image was drawn in a way that needed a wider removal; check nearby images."), 5000);
  });
  busy = false;
}

// ---------- operations with undo ----------
async function doOp(p, label, fn, okMsg, after) {
  let res;
  try {
    try { ed.doc.beginOperation(label); } catch (_) {}
    res = fn();
    try { ed.doc.endOperation(); } catch (_) {}
    ed.afterOp();
  } catch (e) {
    try { ed.doc.abandonOperation(); } catch (_) {}
    ed.abandonOp();
    console.error(e);
    const at = ((e.stack || "").split("\n").find((l) => /engine|app/.test(l)) || "").replace(/^\s*at\s*/, "").replace(/\(?https?:\/\/[^)]*\//, "(").slice(0, 80);
    toast(t("That edit failed: {err}", { err: e.message || e }) + (at ? " [" + at + "]" : ""), 9000); return;
  }
  ed.fontInfoCache.clear();
  markDirty();
  const pre = histPre(p, label);
  if (sel && (sel.kind === "img" || sel.p === p)) select(null);
  await rerender(p);
  updateUndo();
  if (okMsg) toast(okMsg);
  if (after) after(res);
  histPush(pre);
}
function updateUndo() {
  let u = false, r = false;
  try { u = ed.doc.canUndo(); r = ed.doc.canRedo(); } catch (_) {}
  $("#undo").disabled = !u; $("#redo").disabled = !r;
}
async function undoRedo(which) {
  if (!ed) return;
  closeEditor(false);
  try { which === "undo" ? ed.doc.undo() : ed.doc.redo(); } catch (e) { toast(t(which === "undo" ? "Nothing to undo." : "Nothing to redo.")); return; }
  ed.fontInfoCache.clear();
  markDirty();
  histMove(which === "undo" ? -1 : 1);
  if (ed.pageCount() !== pages.length) { const k = currentPage(); rebuildPages(Math.min(k, ed.pageCount() - 1)); return; }
  select(null); rerenderAll(); updateUndo();
}
$("#undo").onclick = () => undoRedo("undo");
$("#redo").onclick = () => undoRedo("redo");

// ---------- modes ----------
function setMode(m) {
  closeEditor(true);
  mode = m;
  document.body.className = "mode-" + m;
  if (clip) document.body.classList.add("has-clip");
  $("#tEdit").classList.toggle("on", m === "edit");
  $("#tText").classList.toggle("on", m === "addtext");
  $("#tImg").classList.toggle("on", m === "addimage");
  if (m !== "edit") select(null);
}
$("#tEdit").onclick = () => setMode("edit");
$("#tText").onclick = () => {
  if (mode === "addtext") { setMode("edit"); toast(t("Back to editing.")); return; }
  setMode("addtext"); toast(t("Drag a box on the page for wrapped text, or click for a single line. Click Add text again (or Esc) to stop."));
};
$("#imgfile").onchange = (e) => { const f = e.target.files[0]; e.target.value = ""; if (f) startImage(f); };
async function startImage(f) {
  if (!ed) { toast(t("Open a PDF first.")); return; }
  const bytes = new Uint8Array(await f.arrayBuffer());
  let w = 1, h = 1;
  try { const bm = await createImageBitmap(f); w = bm.width; h = bm.height; } catch (_) {}
  pendingImage = { bytes, ratio: h / w, name: f.name };
  setMode("addimage");
  toast(t("Drag a box on the page where the image should go (or just click)."));
}

function bindOverlay(p) {
  let drag = null;
  p.ov.addEventListener("pointerdown", (e) => {
    if (multiTouch()) { if (drag) { drag.r.remove(); drag = null; } return; }
    if (e.target !== p.ov && mode !== "addimage") return;
    if (mode === "edit" && e.pointerType !== "touch" && e.button === 0) {
      const pt = ptOf(p, e);
      const r = document.createElement("div"); r.className = "drag marquee"; p.ov.append(r);
      drag = { start: pt, r, kind: "marquee", shift: e.shiftKey }; p.ov.setPointerCapture(e.pointerId);
      return;
    }
    if ((mode === "addimage" && pendingImage) || mode === "addtext" || mode === "redact") {
      e.preventDefault();
      if (editing) { closeEditor(true); if (mode !== "addtext") return; }
      const pt = ptOf(p, e);
      const r = document.createElement("div"); r.className = "drag"; p.ov.append(r);
      drag = { start: pt, r, kind: mode }; p.ov.setPointerCapture(e.pointerId);
    }
  });
  p.ov.addEventListener("pointermove", (e) => {
    if (!drag) return;
    if (multiTouch()) { drag.r.remove(); drag = null; return; }
    const a = drag.start, b = ptOf(p, e);
    place(drag.r, p, [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])]);
  });
  p.ov.addEventListener("pointerup", (e) => {
    if (!drag) return;
    const a = drag.start, b = ptOf(p, e), kind = drag.kind, shift = drag.shift; drag.r.remove(); drag = null;
    let rect = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])];
    if (kind === "redact") {
      if ((rect[2] - rect[0]) * zoom < 4 || (rect[3] - rect[1]) * zoom < 4) return;
      doOp(p, "Redact", () => ed.redactAreas(p.i, [rect]), t("Blacked out. What was under the box is removed from the file, not just covered."));
      return;
    }
    if (kind === "marquee") { if ((rect[2] - rect[0]) * zoom > 6 || (rect[3] - rect[1]) * zoom > 6) { marqueeSelect(p, rect, shift); p._noClick = true; } return; }
    const small = rect[2] - rect[0] < 12;
    if (kind === "addtext") { newTextBox(p, small ? [a[0], a[1], a[0], a[1]] : rect, small); return; }
    if (small || rect[3] - rect[1] < 8) {
      const w = Math.min(180, p.w * 0.4), h = w * pendingImage.ratio;
      rect = [a[0], a[1], a[0] + w, a[1] + h];
    }
    const img = pendingImage; pendingImage = null;
    setMode("edit");
    doOp(p, "Add image", () => ed.addImage(p.i, img.bytes, rect), t("Image added. Click it to select or delete."));
  });
  p.ov.addEventListener("click", (e) => {
    if (e.target !== p.ov) return;
    if (p._noClick) { p._noClick = false; return; }
    if (mode === "edit") { closeEditor(true); select(null); }
  });
}
// style for new text from the toolbar
function newStyle() {
  const f = $("#newFont").value;
  return { size: Math.max(4, Math.min(144, +$("#newSize").value || 14)), family: /^Times/.test(f) ? "Times" : /^Courier/.test(f) ? "Courier" : "Helvetica",
    bold: /Bold/.test(f), italic: false, color: [1, 3, 5].map((k) => parseInt($("#newColor").value.substr(k, 2), 16) / 255), align: "auto" };
}
const b14 = (m) => (m.family === "Times" ? (m.bold && m.italic ? "Times-BoldItalic" : m.bold ? "Times-Bold" : m.italic ? "Times-Italic" : "Times-Roman")
  : (m.family === "Courier" ? "Courier" : "Helvetica") + (m.bold && m.italic ? "-BoldOblique" : m.bold ? "-Bold" : m.italic ? "-Oblique" : ""));

// an editable area for a text box (multi-line; Enter = new line, Ctrl/Cmd+Enter or click outside = done)
function boxEditor(p, meta, onDone) {
  closeEditor(true);
  const Z = zoom;
  const font = cssFont(b14(meta));
  const box = makeBox(p, (meta.x - p.x0) * Z, (meta.y - p.y0) * Z, meta.size * Z, meta.size * 1.3 * Z, font, cssColor(meta.color), "rgba(255,255,255,.85)", meta.text || "");
  box.classList.add("multi");
  box.dir = "auto";
  if (meta.w > 0) box.style.width = meta.w * Z + "px"; else box.style.minWidth = "60px";
  box.style.textAlign = meta.align === "auto" ? "start" : meta.align;
  box.style.minHeight = meta.size * 1.3 * Z + "px";
  let done = false;
  const finish = (ok) => {
    if (done) return; done = true;
    const text = (box.innerText || "").replace(/\r/g, "").replace(/\n$/, "");
    box.remove(); editing = null;
    onDone(ok ? text : null);
  };
  box.addEventListener("keydown", (e) => {
    // a drawn box is a paragraph (Enter = new line); a click-to-type line finishes on Enter (Shift+Enter = new line)
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey || (!(meta.w > 0) && !e.shiftKey))) { e.preventDefault(); finish(true); }
    else if (e.key === "Escape") { e.preventDefault(); finish(false); }
    e.stopPropagation();
  });
  box.addEventListener("blur", (e) => {
    if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest("#insp,.ftb")) return;
    setTimeout(() => finish(true), 0);
  });
  box.addEventListener("paste", (e) => { e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData.getData("text/plain") || "")); });
  editing = { box, commit: () => finish(true), cancel: () => finish(false), boxId: meta.id };
  focusEnd(box);
  return box;
}
async function newTextBox(p, rect, auto) {
  const st = newStyle();
  const meta = { ...st, x: rect[0], y: rect[1], w: auto ? 0 : rect[2] - rect[0], text: "" };
  boxEditor(p, meta, async (text) => {
    if (!text || !text.trim()) { toast(t("Nothing added. Click or drag on the page to start a text box, or press Esc to stop.")); return; }
    setMode("edit");
    if (needsComplex(text)) { try { await ensureComplex(text); } catch (e) { toast(t("Couldn't load the fonts for this language: {err}", { err: e.message || e })); return; } }
    let id = null;
    await doOp(p, "Add text", () => { const r = ed.writeBox(p.i, { ...meta, text }); id = r.meta.id; return r; }, null, (res) => {
      toast(res && res.missing.length ? t("Added. {chars} can't be shown in the standard fonts and became \"?\".", { chars: fmtMissing(res.missing) }) : t("Text added. Ctrl+Z removes it; click it to edit, drag to move, drag its side handles to resize."));
      selectBox(p, id);
    });
  });
}
function selectBox(p, id) {
  const b = p.data && p.data.boxes.find((x) => x.id === id);
  if (b) select({ p, kind: "box", item: b });
}
// change a text box (text, place, width, style) as one undoable step
async function boxChange(p, b, ch, label) {
  if (busy) return;
  if (editing && editing.boxId === b.id) {
    const t = (editing.box.innerText || "").replace(/\n$/, "");
    editing.cancel();
    if (t !== b.meta.text) ch.text = t;
  } else closeEditor(true);
  const text = ch.text !== undefined ? ch.text : b.meta.text;
  if (needsComplex(text)) { try { await ensureComplex(text); } catch (e) { toast(t("Couldn't load the fonts for this language: {err}", { err: e.message || e })); return; } }
  busy = true;
  await doOp(p, label, () => ed.updateBox(p.i, b.id, ch), null, (res) => {
    if (!res || !res.meta) { toast(t("Text box removed.")); return; }
    if (res.missing.length) toast(`${fmtMissing(res.missing)} can't be shown in the standard fonts and became "?".`, 5000);
    selectBox(p, res.meta.id);
  });
  busy = false;
}
function bindBoxPointer(p, b, d) {
  d.addEventListener("pointerdown", (e) => {
    if (mode !== "edit" || e.button > 0 || multiTouch()) return;
    e.stopPropagation(); e.preventDefault();
    const start = ptOf(p, e);
    let ghost = null, moved = false, aborted = false;
    const Z = zoom;
    const abort = () => { aborted = true; if (ghost) ghost.remove(); ghost = null; moved = false; if (tf && tf.box) tf.el.style.transform = ""; };
    const move = (ev) => {
      if (aborted) return;
      if (multiTouch()) return abort();
      const pt = ptOf(p, ev);
      let dx = pt[0] - start[0], dy = pt[1] - start[1];
      if (!moved && Math.hypot(dx, dy) * Z < 5) return;
      if (!moved) { moved = true; closeEditor(true); if (!(sel && sel.item === b)) select({ p, kind: "box", item: b }); removeFtb(); ghost = makeGhost(p, [b.bbox[0] - 1, b.bbox[1] - 1, b.bbox[2] + 1, b.bbox[3] + 1]); }
      ({ dx, dy } = snapMove(p, b.bbox, dx, dy, ev.altKey, [b]));
      d._snap = [dx, dy];
      ghost.img.style.transform = `translate(${dx * Z}px, ${dy * Z}px)`;
      if (tf && tf.box) { tf.el.style.transform = `translate(${dx * Z}px, ${dy * Z}px)`; }
    };
    const up = (ev) => {
      d.removeEventListener("pointermove", move); d.removeEventListener("pointerup", up); d.removeEventListener("pointercancel", up);
      if (aborted) return;
      if (!moved) { if (ev.type === "pointerup") openBoxEditor(p, b); return; }
      clearGuides();
      const [sdx, sdy] = d._snap || [0, 0];
      boxChange(p, b, { x: b.meta.x + sdx, y: b.meta.y + sdy }, "Move text box").finally(() => ghost.remove());
    };
    d.setPointerCapture(e.pointerId);
    d.addEventListener("pointermove", move); d.addEventListener("pointerup", up); d.addEventListener("pointercancel", up);
  });
  d.addEventListener("click", (e) => e.stopPropagation());
}
function openBoxEditor(p, b) {
  if (!(sel && sel.item === b)) select({ p, kind: "box", item: b });
  const cover = makeGhost(p, [b.bbox[0] - 1, b.bbox[1] - 1, b.bbox[2] + 1, b.bbox[3] + 1]); cover.img.remove();
  boxEditor(p, b.meta, (text) => {
    cover.remove();
    if (text === null || text === b.meta.text) return;
    boxChange(p, b, { text }, text.trim() ? "Edit text box" : "Delete text box");
  });
}
// width handles for a selected box
function showBoxFrame(p, b) {
  removeFrame();
  const fr = document.createElement("div"); fr.className = "tf tbf";
  for (const h of ["w", "e"]) { const k = document.createElement("i"); k.className = "h h-" + h; k.dataset.h = h; fr.append(k); }
  place(fr, p, b.bbox);
  p.ov.append(fr);
  tf = { p, box: b, el: fr };
  fr.addEventListener("pointerdown", (e) => {
    const h = e.target.dataset.h;
    if (!h) return;
    e.stopPropagation(); e.preventDefault();
    const start = ptOf(p, e), Z = zoom;
    const x0 = b.bbox[0], x1 = b.bbox[2];
    let nx0 = x0, nx1 = x1;
    fr.setPointerCapture(e.pointerId);
    let aborted = false;
    const move = (ev) => {
      if (aborted) return;
      if (multiTouch()) { aborted = true; nx0 = x0; nx1 = x1; place(fr, p, b.bbox); fr.classList.remove("live"); return; }
      const dx = ptOf(p, ev)[0] - start[0];
      if (h === "e") nx1 = Math.max(x0 + b.meta.size, x1 + dx); else nx0 = Math.min(x1 - b.meta.size, x0 + dx);
      fr.style.left = (nx0 - p.x0) * Z + "px"; fr.style.width = (nx1 - nx0) * Z + "px"; fr.classList.add("live");
    };
    const up = () => {
      fr.removeEventListener("pointermove", move); fr.removeEventListener("pointerup", up); fr.removeEventListener("pointercancel", up);
      if (aborted || (Math.abs(nx0 - x0) < 0.5 && Math.abs(nx1 - x1) < 0.5)) return;
      boxChange(p, b, { x: nx0, w: nx1 - nx0 }, "Resize text box");
    };
    fr.addEventListener("pointermove", move); fr.addEventListener("pointerup", up); fr.addEventListener("pointercancel", up);
  });
}
function boxInspector(box, s) {
  const b = s.item, p = s.p, m = b.meta;
  box.append(el("h2", {}, t("Text box")));
  const famSel = el("select", { title: t("Font"), onchange: () => boxChange(p, b, { family: famSel.value }, "Change font") },
    el("option", { value: "Helvetica" }, "Sans (Helvetica)"), el("option", { value: "Times" }, "Serif (Times)"), el("option", { value: "Courier" }, "Mono (Courier)"));
  famSel.value = m.family || "Helvetica";
  const size = el("input", { type: "number", min: 4, max: 200, step: 0.5, value: round(m.size), title: t("Font size (pt)"),
    onchange: () => { const v = Math.max(4, Math.min(200, +size.value || m.size)); if (v !== m.size) boxChange(p, b, { size: v }, "Change size"); } });
  const col = el("input", { type: "color", value: cssColor(m.color), title: t("Text colour"),
    onchange: () => boxChange(p, b, { color: [1, 3, 5].map((k) => parseInt(col.value.substr(k, 2), 16) / 255) }, "Change colour") });
  const W = el("input", { type: "number", min: 0, step: 1, value: Math.round(m.w || 0), title: t("Box width (pt), 0 = fit the text"),
    onchange: () => boxChange(p, b, { w: Math.max(0, +W.value || 0) }, "Resize text box") });
  const al = m.align || "auto";
  box.append(fld(t("Font"), famSel), el("div", { className: "two" }, fld(t("Size (pt)"), size), fld(t("Colour"), col)),
    el("div", { className: "tbrow" },
      tbtn("<b>B</b>", t("Bold"), () => boxChange(p, b, { bold: !m.bold }, "Bold"), !!m.bold),
      tbtn("<i style='font-family:serif'>I</i>", t("Italic"), () => boxChange(p, b, { italic: !m.italic }, "Italic"), !!m.italic),
      el("span", { className: "gap" }),
      tbtn(ico("al"), t("Align left"), () => boxChange(p, b, { align: "left" }, "Align"), al === "left"),
      tbtn(ico("ac"), t("Centre"), () => boxChange(p, b, { align: "center" }, "Align"), al === "center"),
      tbtn(ico("ar"), t("Align right"), () => boxChange(p, b, { align: "right" }, "Align"), al === "right")),
    fld(t("Box width (pt, 0 = fit text)"), W));
  const ed1 = btn(t("Edit text"), () => openBoxEditor(p, b));
  const del = btn(t("Delete"), () => { closeEditor(false); doOp(p, "Delete text box", () => ed.removeBox(p.i, b.id), t("Text box removed.")); });
  del.classList.add("danger");
  box.append(el("div", { className: "tbrow acts" }, ed1, del));
  box.append(el("p", { className: "muted hint" }, t("Drag the box to move it and its side handles to make it wider or narrower; the text re-wraps. In a drawn box Enter starts a new line; Ctrl+Enter (⌘+Enter) or clicking outside finishes.")));
  showBoxFrame(p, b);
}
function ptOf(p, e) {
  const r = p.ov.getBoundingClientRect();
  return [(e.clientX - r.left) / zoom + p.x0, (e.clientY - r.top) / zoom + p.y0];
}

// ---------- touch: two fingers always zoom, never drag ----------
const touchPts = new Set();
document.addEventListener("pointerdown", (e) => { if (e.pointerType === "touch") touchPts.add(e.pointerId); }, true);
for (const t of ["pointerup", "pointercancel"]) document.addEventListener(t, (e) => touchPts.delete(e.pointerId), true);
function multiTouch() { return touchPts.size > 1; }
(function pinchZoom() {
  const sc = $("#scroller"), pagesEl = $("#pages");
  let pz = null;
  const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const mid = (t) => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2];
  sc.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 2 || !pages.length) return;
    e.preventDefault();
    closeEditor(true);
    const r = sc.getBoundingClientRect(), m = mid(e.touches);
    pz = { d0: dist(e.touches) || 1, z0: zoom, s: 1, mx: m[0] - r.left, my: m[1] - r.top };
    pz.cx = pz.mx + sc.scrollLeft; pz.cy = pz.my + sc.scrollTop;
    pagesEl.style.transformOrigin = `${pz.cx}px ${pz.cy}px`;
  }, { passive: false });
  sc.addEventListener("touchmove", (e) => {
    if (!pz || e.touches.length !== 2) return;
    e.preventDefault();
    const z = Math.max(0.5, Math.min(3, pz.z0 * dist(e.touches) / pz.d0));
    pz.s = z / pz.z0;
    pagesEl.style.transform = `scale(${pz.s})`;
  }, { passive: false });
  const end = (e) => {
    if (!pz || e.touches.length >= 2) return;
    const { z0, s, cx, cy, mx, my } = pz; pz = null;
    pagesEl.style.transform = ""; pagesEl.style.transformOrigin = "";
    if (Math.abs(s - 1) < 0.02) return;
    setZoom(z0 * s);
    const k = zoom / z0;
    sc.scrollLeft = cx * k - mx; sc.scrollTop = cy * k - my;
  };
  sc.addEventListener("touchend", end); sc.addEventListener("touchcancel", end);
  // double-tap on the paper or the desk (not on text or images): zoom in there, double-tap again to fit
  let last = null;
  sc.addEventListener("touchend", (e) => {
    if (e.touches.length || e.changedTouches.length !== 1 || !pages.length) { last = null; return; }
    const t = e.changedTouches[0], now = Date.now();
    if (e.target.closest && e.target.closest(".run,.img,.tbox,.tf,.editbox,.pno,button")) { last = null; return; }
    if (mode !== "edit") { last = null; return; }
    if (last && now - last.t < 320 && Math.hypot(t.clientX - last.x, t.clientY - last.y) < 30) {
      e.preventDefault(); last = null;
      const r = sc.getBoundingClientRect(), fit = Math.min(1.5, Math.max(0.5, (sc.clientWidth - 40) / pages[0].w));
      const mx = t.clientX - r.left, my = t.clientY - r.top, cx = mx + sc.scrollLeft, cy = my + sc.scrollTop, z0 = zoom;
      if (zoom > fit * 1.3) { fitWidth(); return; }
      setZoom(Math.min(3, fit * 2));
      const k = zoom / z0; sc.scrollLeft = cx * k - mx; sc.scrollTop = cy * k - my;
      return;
    }
    last = { t: now, x: t.clientX, y: t.clientY };
  }, { passive: false });
})();

// ---------- zoom ----------
function setZoom(z) {
  closeEditor(true);
  zoom = Math.max(0.5, Math.min(3, Math.round(z * 100) / 100));
  $("#zl").textContent = Math.round(zoom * 100) + "%";
  for (const p of pages) { sizePage(p); p.dirty = true; }
  for (const p of pages) if (isNear(p)) renderPage(p);
}
$("#zin").onclick = () => setZoom(zoom + 0.25);
$("#zout").onclick = () => setZoom(zoom - 0.25);
function fitWidth() {
  const avail = $("#scroller").clientWidth - 40;
  if (pages[0]) setZoom(Math.min(1.5, Math.max(0.5, avail / pages[0].w)));
}
const _build = buildPages;
buildPages = function () { _build(); zoom = 1; fitWidth(); }; // eslint-disable-line no-func-assign

// ---------- download ----------
function buildBytes(opts = {}) {
  closeEditor(true);
  let bytes = ed.save();
  // shrink: keep only the glyphs actually used (matters after Arabic edits, which embed a full font)
  let copy = null;
  try { copy = new mupdf.PDFDocument(bytes); copy.subsetFonts(); } catch (_) { copy = null; }
  if (!copy) { if (opts.password || opts.strip) copy = new mupdf.PDFDocument(bytes); else return bytes; }
  try {
    if (opts.strip) {
      const tr = copy.getTrailer(), d = tr.get("Info");
      if (!d.isNull()) tr.delete("Info");
      try { tr.get("Root").delete("Metadata"); tr.get("Root").delete("PieceInfo"); } catch (_) {}
    }
    let o = "garbage=compact,compress";
    if (opts.password) o += `,encrypt=aes-256,user-password=${opts.password},owner-password=${opts.password}`;
    return copy.saveToBuffer(o).asUint8Array().slice();
  } finally { try { copy.destroy(); } catch (_) {} }
}
// small API for the account features (assets/editor-cloud.js)
Object.assign(EPE, {
  startImage, buildBytes, openBytes, toast,
  hasDoc: () => !!ed, ready: () => !!Engine,
  fileName: () => fileName, setFileName: (n) => { fileName = n; },
  pageCount: () => (ed ? ed.pageCount() : 0),
});
$("#dl").onclick = () => { if (ed) { closeEditor(true); askFileName(doDownload); } };
async function doDownload(name, opts = {}) {
  if (!ed) return;
  closeEditor(true);
  let bytes;
  try { bytes = buildBytes(opts); } catch (e) { toast(t("Couldn't build the PDF: {err}", { err: e.message || e })); return; }
  if (window.EPEApp) { // the Android app: only a file that was really written counts as downloaded
    if (await window.EPEApp.save(new Blob([bytes], { type: "application/pdf" }), name)) window.dispatchEvent(new Event("epe-downloaded"));
    return;
  }
  const cap = await dlCap;
  if (cap) {
    try { await cap.save({ filename: name, data: new Blob([bytes], { type: "application/pdf" }) }); toast(t("Saved {name}", { name })); window.dispatchEvent(new Event("epe-downloaded")); }
    catch (e) { if (e && e.code !== "declined") toast(t("Download unavailable here ({err}).", { err: e.code || e.message })); }
    return;
  }
  const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  const a = document.createElement("a"); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast(t("Downloaded {name}", { name }));
  window.dispatchEvent(new Event("epe-downloaded"));
}

// ---------- copy / paste images ----------
function setClip(c) { clip = c; document.body.classList.toggle("has-clip", !!c); }
function copyImage(s = sel, quiet = false) {
  if (!ed || !s || s.kind !== "img") return false;
  let c;
  try { c = ed.copyImage(s.p.i, s.item); } catch (e) { toast(t("That edit failed: {err}", { err: e.message || e })); return false; }
  if (!c.ref && !c.image) { toast(t("This image can't be copied.")); return false; }
  setClip({ ...c, g: { ...s.item.geom }, opacity: s.opacity !== undefined ? s.opacity : 1, page: s.p.i });
  if (!quiet) toast(t("Image copied. Press {k} or use Paste image on any page.", { k: MOD + "V" }), 4500);
  if (!quiet && sel === s) select(s); // show the Paste button
  return true;
}
async function pasteImage(pageIdx) {
  if (!clip || !ed || busy) return;
  closeEditor(true);
  const p = pages[pageIdx !== undefined ? pageIdx : currentPage()];
  if (!p) return;
  const g = { ...clip.g };
  // same page: shift it a little so the copy doesn't hide the original; keep it on the page
  if (p.i === clip.page) { g.cx += 14; g.cy += 14; }
  const mx = Math.min(g.w / 2, p.w / 2), my = Math.min(g.h / 2, p.h / 2);
  g.cx = Math.max(p.x0 + mx, Math.min(p.x0 + p.w - mx, g.cx));
  g.cy = Math.max(p.y0 + my, Math.min(p.y0 + p.h - my, g.cy));
  busy = true;
  await doOp(p, "Paste image", () => ed.pasteImage(p.i, clip, g, clip.opacity), t("Image pasted."), () => {
    clip.g = g; clip.page = p.i; // pasting again cascades
    let best = null, bd = 1e9;
    for (const im of p.data.images) {
      const d = Math.hypot(im.geom.cx - g.cx, im.geom.cy - g.cy) + Math.abs(im.geom.w - g.w) + Math.abs(im.geom.h - g.h);
      if (d < bd) { bd = d; best = im; }
    }
    if (best && bd < 6) select({ p, kind: "img", item: best, opacity: clip.opacity });
  });
  busy = false;
}

// move the selection by a few points (arrow keys, and the arrow buttons in the panel)
function nudge(dx, dy) {
  if (!sel) return;
  closeEditor(true);
  if (sel.kind === "multi") { multiApply({ dx, dy }, "Move text"); return; }
  if (sel.kind === "img") transformSel({ ...sel.item.geom, cx: sel.item.geom.cx + dx, cy: sel.item.geom.cy + dy }, "Nudge image", {});
  else if (sel.kind === "box") boxChange(sel.p, sel.item, { x: sel.item.meta.x + dx, y: sel.item.meta.y + dy }, "Move text box");
  else if (sel.item.editable) restyle(sel.p, sel.item, { dx, dy }, "Move text");
}

// ---------- page counter and quick jump ----------
(function pageCounter() {
  const pill = $("#pgpill"), menu = $("#pgmenu"), sc = $("#scroller");
  if (!pill) return;
  let cur = 0, raf = 0;
  const update = () => {
    raf = 0;
    if (!pages.length) { pill.hidden = true; return; }
    const mid = sc.getBoundingClientRect().top + sc.clientHeight / 3;
    let best = 0;
    pages.forEach((p, i) => { if (p.el.getBoundingClientRect().top <= mid) best = i; });
    cur = best;
    pill.hidden = false;
    pill.textContent = `${cur + 1} / ${pages.length}`;
    pill.setAttribute("aria-label", t("Page {a} of {b}. Jump to a page", { a: cur + 1, b: pages.length }));
  };
  sc.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  new MutationObserver(() => update()).observe($("#pages"), { childList: true });
  pill.onclick = (e) => {
    e.stopPropagation();
    if (!menu.hidden) { menu.hidden = true; return; }
    menu.textContent = "";
    pages.forEach((p, i) => menu.append(el("button", { type: "button", className: i === cur ? "on" : "", textContent: String(i + 1),
      onclick: () => { menu.hidden = true; p.el.scrollIntoView({ block: "start", behavior: "smooth" }); } })));
    menu.hidden = false;
  };
  document.addEventListener("click", (e) => { if (!menu.hidden && !menu.contains(e.target)) menu.hidden = true; });
  EPE.updatePageCounter = update;
})();

// ---------- share (phones) ----------
async function shareDoc() {
  if (!ed) return;
  closeEditor(true);
  let bytes;
  try { bytes = buildBytes(); } catch (e) { toast(t("Couldn't build the PDF: {err}", { err: e.message || e })); return; }
  const name = outName();
  const file = new File([bytes], name, { type: "application/pdf" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: name }); } catch (e) { if (e && e.name !== "AbortError") toast(t("Sharing failed. Use Download instead.")); }
  } else $("#dl").click();
}
const canShareFiles = (() => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File([new Uint8Array(1)], "a.pdf", { type: "application/pdf" })] })); } catch { return false; } })();

// ---------- phone toolbar at the bottom ----------
(function phoneBar() {
  const bar = $("#mbar");
  if (!bar) return;
  $("#sheetgrip").onclick = () => $("#side").classList.toggle("full");
  if (!canShareFiles) bar.querySelector("[data-share]").remove();
  else bar.querySelector("[data-share]").onclick = shareDoc;
  for (const b of bar.querySelectorAll("[data-for]")) {
    const src = $("#" + b.dataset.for);
    b.onclick = () => (b.dataset.for === "tImg" ? $("#imgfile") : src).click();
    const sync = () => { b.disabled = src.disabled || (b.dataset.needsDoc != null && !ed); b.classList.toggle("on", src.classList.contains("on")); };
    new MutationObserver(sync).observe(src, { attributes: true, attributeFilter: ["class", "disabled"] });
    sync(); EPE._mbarSync = (EPE._mbarSync || []).concat(sync);
  }
})();

// ---------- keyboard ----------
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const MOD = isMac ? "⌘" : "Ctrl+";
// fields where the keyboard types text keep their own (native) undo
function typingField(a) {
  if (!a) return false;
  if (a.isContentEditable || a.tagName === "TEXTAREA") return true;
  return a.tagName === "INPUT" && /^(text|number|search|email|url|tel|password)$/i.test(a.type);
}
window.addEventListener("keydown", (e) => {
  const mod = isMac ? e.metaKey : e.ctrlKey;
  const k = e.key.toLowerCase();
  // shortcuts that work everywhere, even while typing
  if (mod && k === "s") { e.preventDefault(); if (ed) { closeEditor(true); $("#dl").click(); } return; }
  if (mod && k === "o") { e.preventDefault(); $("#file").click(); return; }
  if (mod && !e.altKey && (k === "=" || k === "+")) { e.preventDefault(); if (ed) setZoom(zoom + 0.25); return; }
  if (mod && !e.altKey && (k === "-" || k === "_")) { e.preventDefault(); if (ed) setZoom(zoom - 0.25); return; }
  if (mod && !e.altKey && k === "0") { e.preventDefault(); if (ed) fitWidth(); return; }
  if (editing || typingField(document.activeElement)) return;
  if (mod && k === "z") { e.preventDefault(); undoRedo(e.shiftKey ? "redo" : "undo"); }
  else if (mod && k === "y" && !isMac) { e.preventDefault(); undoRedo("redo"); }
  else if (mod && k === "f" && ed) { e.preventDefault(); TOOLS.openTools("find"); }
  else if (mod && k === "a" && ed) { e.preventDefault(); const p = pages[currentPage()]; if (p && p.data) marqueeSelect(p, [p.x0, p.y0, p.x0 + p.w, p.y0 + p.h], false); }
  else if (mod && k === "c" && !e.shiftKey && sel && sel.kind === "img") { e.preventDefault(); copyImage(); }
  else if (mod && k === "v" && !e.shiftKey && clip && ed) { e.preventDefault(); pasteImage(); }
  else if (mod && k === "d" && sel && sel.kind === "img") { e.preventDefault(); const s = sel; if (copyImage(s, true)) pasteImage(s.p.i); }
  else if (/^Arrow/.test(e.key) && sel && !mod) {
    e.preventDefault();
    const st = e.shiftKey ? 10 : 1;
    nudge(e.key === "ArrowLeft" ? -st : e.key === "ArrowRight" ? st : 0, e.key === "ArrowUp" ? -st : e.key === "ArrowDown" ? st : 0);
  }
  else if ((e.key === "Delete" || e.key === "Backspace") && sel) {
    e.preventDefault();
    const s = sel;
    if (s.kind === "multi") { multiApply(null, "Delete text"); return; }
    if (s.kind === "img") doOp(s.p, "Delete image", () => ed.deleteImage(s.p.i, s.item), t("Image removed."));
    else if (s.kind === "box") doOp(s.p, "Delete text box", () => ed.removeBox(s.p.i, s.item.id), t("Text box removed."));
    else doOp(s.p, "Delete text", () => ed.deleteRun(s.p.i, s.item), t("Text removed."));
    select(null);
  } else if (!mod && ed) {
    if (e.key === "e") setMode("edit"); else if (e.key === "t") $("#tText").click(); else if (e.key === "i") $("#imgfile").click();
    else if (e.key === "Escape") { select(null); setMode("edit"); pendingImage = null; redactBar(false); }
  }
});
// show the right shortcut names for this computer
$("#undo").title = t("Undo") + ` (${MOD}Z)`;
$("#redo").title = t("Redo") + (isMac ? " (⇧⌘Z)" : " (Ctrl+Shift+Z, Ctrl+Y)");
$("#dl").title = t("Download PDF") + ` (${MOD}S)`;
document.querySelectorAll(".kmod").forEach((x) => { x.textContent = isMac ? "⌘" : "Ctrl"; });
window.addEventListener("resize", () => { /* keep zoom; pages are centred */ });

// =====================================================================
// Keep work safe: warn before leaving, keep a copy in this browser, recent files
// =====================================================================
let dirty = false, asT = 0, curRecent = null, reopenId = null;
const fbMarks = new Map(); // page index -> lines that now use a similar font
const LS = (() => {
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open("epe-local", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv");
    r.onsuccess = () => res(r.result); r.onerror = () => { dbp = null; rej(r.error); };
  }));
  const run = async (m, fn) => { const d = await db(); return new Promise((res, rej) => { const tx = d.transaction("kv", m); const r = fn(tx.objectStore("kv")); tx.oncomplete = () => res(r && r.result); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error); }); };
  return { get: (k) => run("readonly", (s) => s.get(k)), put: (k, v) => run("readwrite", (s) => s.put(v, k)), del: (k) => run("readwrite", (s) => s.delete(k)) };
})();
const RECENT_MAX = 6, RECENT_BYTES = 80 * 1048576;
async function recentList() { try { return (await LS.get("recent")) || []; } catch (_) { return []; } }
async function recentPut(entry, bytes) {
  if (bytes.length > RECENT_BYTES) return;
  let list = (await recentList()).filter((r) => r.id !== entry.id);
  list.unshift(entry);
  const drop = list.slice(RECENT_MAX); list = list.slice(0, RECENT_MAX);
  await LS.put("f:" + entry.id, bytes);
  await LS.put("recent", list);
  for (const r of drop) LS.del("f:" + r.id).catch(() => {});
}
async function recentRemove(id) { const list = (await recentList()).filter((r) => r.id !== id); await LS.put("recent", list); await LS.del("f:" + id); }
function markDirty() { dirty = true; clearTimeout(asT); asT = setTimeout(autosave, 1200); }
async function autosave() {
  if (!ed || !curRecent || wasEncrypted) return;
  try {
    const bytes = ed.save();
    await recentPut({ ...curRecent, at: Date.now(), edited: true, pages: ed.pageCount(), docId: EPE.docId || null }, bytes);
    curRecent.edited = true;
  } catch (e) { console.warn("autosave", e); }
}
window.addEventListener("beforeunload", (e) => { if (dirty && ed) { e.preventDefault(); e.returnValue = ""; } });
window.addEventListener("epe-downloaded", () => { dirty = false; });
window.addEventListener("epe-saved", () => { dirty = false; if (curRecent) autosave(); });
function afterOpen(bytes) {
  const sample = /^sample-/.test(fileName);
  if (reopenId) { curRecent = { id: reopenId, name: fileName, at: Date.now(), pages: ed.pageCount() }; reopenId = null; recentList().then((l) => { const r = l.find((x) => x.id === curRecent.id); if (r) curRecent.edited = r.edited; }); }
  else if (!sample && !wasEncrypted) { curRecent = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: fileName, at: Date.now(), pages: ed.pageCount(), edited: false }; recentPut(curRecent, bytes).catch(() => {}); }
  else curRecent = null;
  flashRuns(1800);
  setTimeout(() => startTour(), phone() ? 3500 : 1900);
  setTimeout(() => { // a scanned file has pictures but no text: point to OCR
    const p = pages[0];
    if (p && p.data && !p.data.runs.length && p.data.images.length) toast(t("This page looks scanned. Tools › Recognise text (OCR) can read it."), 7000);
  }, 2600);
}
async function openRecent(id) {
  try {
    const list = await recentList(), r = list.find((x) => x.id === id);
    const bytes = await LS.get("f:" + id);
    if (!r || !bytes) { toast(t("That file is no longer stored in this browser.")); recentRemove(id).catch(() => {}); showRecent(); return; }
    reopenId = id;
    if (/[^\x00-\x7f]/.test(r.name)) ensureComplex().catch(() => {});
    await openBytes(bytes, r.name, r.docId || null);
  } catch (e) { toast(t("Couldn't open this file: {err}", { err: e.message || e })); }
}
function ago(ts) {
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 1) return t("just now");
  if (m < 60) return t("{n} min ago", { n: m });
  const h = Math.round(m / 60); if (h < 24) return t("{n} h ago", { n: h });
  return new Date(ts).toLocaleDateString();
}
async function showRecent() {
  const host = $("#recent"); if (!host) return;
  const list = await recentList();
  host.textContent = "";
  if (!list.length) { host.hidden = true; return; }
  host.hidden = false;
  const last = list[0];
  if (last.edited) {
    host.append(el("div", { className: "resume" },
      el("div", {}, el("b", {}, t("Continue where you left off")), el("span", { className: "muted" }, `${last.name} · ${ago(last.at)}`)),
      el("button", { type: "button", className: "primary", onclick: () => openRecent(last.id) }, t("Continue"))));
  }
  host.append(el("h3", {}, t("Recent files on this device")));
  const ul = el("ul");
  for (const r of list) {
    ul.append(el("li", {},
      el("button", { type: "button", className: "rf", title: t("Open"), onclick: () => openRecent(r.id) },
        el("span", { className: "rn" }, r.name), el("span", { className: "muted" }, `${r.edited ? t("edited") + " · " : ""}${ago(r.at)}`)),
      el("button", { type: "button", className: "rx", title: t("Remove from this list"), "aria-label": t("Remove from this list"), onclick: async () => { await recentRemove(r.id).catch(() => {}); showRecent(); } }, "×")));
  }
  host.append(ul, el("p", { className: "muted small" }, t("Kept only in this browser, never uploaded. The last {n} files are kept.", { n: RECENT_MAX })));
}
if (window.__ready) showRecent(); else window.addEventListener("epe-ready", showRecent, { once: true });

// =====================================================================
// Lines that had to switch to a similar font: remember them, mark them, offer to undo
// =====================================================================
function markFallback(p, run, target) {
  const align = (target && target.align) || run.align || "left";
  const x = target ? target.x : align === "right" ? run.bbox[2] : align === "center" ? (run.bbox[0] + run.bbox[2]) / 2 : run.bbox[0];
  const y = target ? target.y : run.origin[1];
  const l = fbMarks.get(p.i) || []; l.push({ x, y, align, font: run.fontName, size: run.size }); fbMarks.set(p.i, l);
}
function isFallbackRun(p, run) {
  const l = fbMarks.get(p.i); if (!l) return false;
  return l.some((m) => {
    const x = m.align === "right" ? run.bbox[2] : m.align === "center" ? (run.bbox[0] + run.bbox[2]) / 2 : run.bbox[0];
    return Math.abs(x - m.x) < m.size && Math.abs(run.origin[1] - m.y) < m.size * 0.5 && run.fontName !== m.font;
  });
}
async function undoKeepFont(p, result) {
  const s = sel; const pos = s && s.item ? { y: s.item.origin[1], x: s.item.bbox[0], x2: s.item.bbox[2] } : null;
  await undoRedo("undo");
  if (!result.retype || !pos) return;
  await renderPage(p);
  let best = null, bd = 1e9;
  p.data.runs.forEach((r, k) => { const d = Math.abs(r.origin[1] - pos.y) * 3 + Math.min(Math.abs(r.bbox[0] - pos.x), Math.abs(r.bbox[2] - pos.x2)); if (d < bd) { bd = d; best = k; } });
  if (best === null) return;
  const run = p.data.runs[best], d = p.ov.querySelectorAll(".run")[best];
  openRunEditor(p, run, d);
  if (editing) { editing.box.textContent = result.text; focusEnd(editing.box); }
  const miss = (result.notInFile || []).filter((c) => c.length === 1 && c !== " ");
  toast(miss.length ? t("Back to the original font. Retype the line without {chars} to keep it.", { chars: miss.slice(0, 8).join(" ") }) : t("Back to the original font."), 6000);
}

// =====================================================================
// Show which text can be edited
// =====================================================================
let flashT = 0;
function flashRuns(ms = 2200) {
  if (!ed) { toast(t("Open a PDF first.")); return; }
  setMode("edit");
  document.body.classList.add("flash");
  clearTimeout(flashT); flashT = setTimeout(() => document.body.classList.remove("flash"), ms);
}
for (const b of document.querySelectorAll("#tShow,[data-show-editable]")) b.onclick = () => { flashRuns(2400); toast(t("Highlighted: every line you can click and edit.")); };

// =====================================================================
// Tab / Shift+Tab: next or previous line (reading order), across pages
// =====================================================================
function readingOrder(runs) {
  return runs.map((r, k) => ({ r, k })).filter((o) => o.r.editable)
    .sort((a, b) => (Math.abs(a.r.origin[1] - b.r.origin[1]) < Math.min(a.r.size, b.r.size) * 0.5 ? a.r.bbox[0] - b.r.bbox[0] : a.r.origin[1] - b.r.origin[1]));
}
async function gotoNextRun(p, run, dir) {
  const y = run.origin[1], x = run.bbox[0], tol = run.size * 0.5;
  let pi = p.i, first = true;
  while (pages[pi]) {
    const pg = pages[pi];
    if (!pg.data || pg.dirty) await renderPage(pg);
    let ord = readingOrder(pg.data.runs);
    if (dir < 0) ord = ord.reverse();
    const nx = ord.find((o) => !first || (dir > 0
      ? (o.r.origin[1] > y + tol || (Math.abs(o.r.origin[1] - y) <= tol && o.r.bbox[0] > x + 1))
      : (o.r.origin[1] < y - tol || (Math.abs(o.r.origin[1] - y) <= tol && o.r.bbox[0] < x - 1))));
    if (nx) {
      const d = pg.ov.querySelectorAll(".run")[nx.k];
      d.scrollIntoView({ block: "nearest", inline: "nearest" });
      openRunEditor(pg, nx.r, d);
      return;
    }
    first = false; pi += dir;
  }
}

// =====================================================================
// Phones: tapping small text zooms in on it first
// =====================================================================
const phone = () => matchMedia("(max-width:700px)").matches;
async function zoomToRun(p, run) {
  const sc = $("#scroller");
  const z = Math.min(3, Math.max(zoom, 16 / run.size));
  setZoom(z);
  sc.scrollTop = p.el.offsetTop + (run.bbox[1] - p.y0) * zoom - sc.clientHeight * 0.22;
  sc.scrollLeft = p.el.offsetLeft + (run.bbox[0] - p.x0) * zoom - 16;
  await renderPage(p);
  let best = null, bd = 1e9;
  p.data.runs.forEach((r, k) => { const d = Math.abs(r.origin[1] - run.origin[1]) * 3 + Math.abs(r.bbox[0] - run.bbox[0]); if (d < bd) { bd = d; best = k; } });
  if (best !== null && bd < run.size * 2) openRunEditor(p, p.data.runs[best], p.ov.querySelectorAll(".run")[best]);
}

// =====================================================================
// Ctrl + mouse wheel (and trackpad pinch) zooms around the pointer
// =====================================================================
(function wheelZoom() {
  const sc = $("#scroller"), pagesEl = $("#pages");
  let acc = null, tm = 0;
  sc.addEventListener("wheel", (e) => {
    if (!(e.ctrlKey || e.metaKey) || !pages.length) return;
    e.preventDefault();
    const r = sc.getBoundingClientRect();
    if (!acc) { const mx = e.clientX - r.left, my = e.clientY - r.top; acc = { z0: zoom, s: 1, mx, my, cx: mx + sc.scrollLeft, cy: my + sc.scrollTop }; pagesEl.style.transformOrigin = `${acc.cx}px ${acc.cy}px`; }
    acc.s = Math.max(0.5 / acc.z0, Math.min(3 / acc.z0, acc.s * Math.exp(-e.deltaY * 0.0015)));
    pagesEl.style.transform = `scale(${acc.s})`;
    clearTimeout(tm);
    tm = setTimeout(() => {
      const { z0, s, cx, cy, mx, my } = acc; acc = null;
      pagesEl.style.transform = ""; pagesEl.style.transformOrigin = "";
      if (Math.abs(s - 1) < 0.02) return;
      setZoom(z0 * s);
      const k = zoom / z0; sc.scrollLeft = cx * k - mx; sc.scrollTop = cy * k - my;
    }, 140);
  }, { passive: false });
})();
$("#zl").onclick = () => { if (ed) fitWidth(); };

// =====================================================================
// Right-click menu (mouse)
// =====================================================================
let lastPtr = "mouse";
document.addEventListener("pointerdown", (e) => { lastPtr = e.pointerType; }, true);
const cmenu = el("div", { id: "cmenu", role: "menu", hidden: true });
document.body.append(cmenu);
function closeMenu() { cmenu.hidden = true; }
document.addEventListener("pointerdown", (e) => { if (!cmenu.hidden && !cmenu.contains(e.target)) closeMenu(); });
window.addEventListener("blur", closeMenu);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !cmenu.hidden) { e.stopPropagation(); closeMenu(); } }, true);
$("#scroller").addEventListener("scroll", closeMenu, { passive: true });
function openMenu(x, y, items) {
  cmenu.textContent = "";
  for (const it of items) {
    if (it === "-") { cmenu.append(el("hr")); continue; }
    const b = el("button", { type: "button", role: "menuitem", className: it.danger ? "danger" : "", onclick: () => { closeMenu(); it.fn(); } }, it.label);
    if (it.key) b.append(el("kbd", {}, it.key));
    cmenu.append(b);
  }
  cmenu.hidden = false;
  const w = cmenu.offsetWidth, h = cmenu.offsetHeight;
  cmenu.style.left = Math.min(x, innerWidth - w - 8) + "px"; cmenu.style.top = Math.min(y, innerHeight - h - 8) + "px";
  cmenu.querySelector("button")?.focus();
}
$("#pages").addEventListener("contextmenu", (e) => {
  if (lastPtr === "touch" || !ed || mode !== "edit") return;
  const pgEl = e.target.closest(".page"); if (!pgEl) return;
  const p = pages[+pgEl.dataset.i]; if (!p || !p.data) return;
  e.preventDefault();
  closeEditor(true);
  const runEl0 = e.target.closest(".run"), imgEl = e.target.closest(".img,.tf:not(.tbf)"), boxEl = e.target.closest(".tbox,.tbf");
  const pt = ptOf(p, e);
  let items = [];
  if (runEl0) {
    const k = [...p.ov.querySelectorAll(".run")].indexOf(runEl0), run = p.data.runs[k];
    if (!run || !run.editable) return;
    if (sel && sel.kind === "multi" && sel.items.some((o) => o.run === run)) {
      const its = sel.items.slice();
      openMenu(e.clientX, e.clientY, [
        { label: t("Highlight"), fn: () => markRuns("Highlight", its) },
        { label: t("Underline"), fn: () => markRuns("Underline", its) },
        { label: t("Strike out"), fn: () => markRuns("StrikeOut", its) },
        "-",
        { label: t("Delete"), key: "Del", danger: true, fn: () => multiApply(null, "Delete text") }]);
      return;
    }
    select({ p, kind: "run", item: run }); runEl0.classList.add("sel");
    items = [
      { label: t("Edit text"), key: "Enter", fn: () => openRunEditor(p, run, runEl0) },
      { label: t("Copy text"), fn: () => navigator.clipboard?.writeText(run.text).then(() => toast(t("Text copied."))) },
      ...(paragraphOf(p, run) ? [{ label: t("Edit the whole paragraph"), fn: () => openParagraphEditor(p, paragraphOf(p, run)) }] : []),
      "-",
      { label: t("Highlight"), fn: () => markRuns("Highlight", [{ p, run }]) },
      { label: t("Underline"), fn: () => markRuns("Underline", [{ p, run }]) },
      { label: t("Strike out"), fn: () => markRuns("StrikeOut", [{ p, run }]) },
      { label: t("Add comment…"), fn: () => addComment(p, [run.bbox[2], run.bbox[1] - 4]) },
      "-",
      { label: t("Delete"), key: "Del", danger: true, fn: () => doOp(p, "Delete text", () => ed.deleteRun(p.i, run), t("Text removed.")) },
    ];
  } else if (imgEl) {
    if (!(sel && sel.kind === "img")) { const img = p.data.images.find((im) => pt[0] >= im.bbox[0] && pt[0] <= im.bbox[2] && pt[1] >= im.bbox[1] && pt[1] <= im.bbox[3]); if (!img) return; select({ p, kind: "img", item: img }); }
    const s = sel;
    items = [
      { label: t("Copy"), key: MOD + "C", fn: () => copyImage(s) },
      { label: t("Duplicate"), key: MOD + "D", fn: () => { if (copyImage(s, true)) pasteImage(s.p.i); } },
      { label: t("Replace image…"), fn: () => $("#insp input[type=file]")?.click() },
      "-",
      { label: t("Bring to front (above text)"), fn: () => transformSel(s.item.geom, "Bring to front", { layer: "front" }) },
      { label: t("Send to back (behind text)"), fn: () => transformSel(s.item.geom, "Send to back", { layer: "back" }) },
      "-",
      { label: t("Delete"), key: "Del", danger: true, fn: () => doOp(s.p, "Delete image", () => ed.deleteImage(s.p.i, s.item), t("Image removed.")) },
    ];
  } else if (boxEl) {
    const b = sel && sel.kind === "box" ? sel.item : p.data.boxes.find((x) => pt[0] >= x.bbox[0] - 2 && pt[0] <= x.bbox[2] + 2 && pt[1] >= x.bbox[1] - 2 && pt[1] <= x.bbox[3] + 2);
    if (!b) return;
    select({ p, kind: "box", item: b });
    items = [
      { label: t("Edit text"), fn: () => openBoxEditor(p, b) },
      "-",
      { label: t("Delete"), key: "Del", danger: true, fn: () => doOp(p, "Delete text box", () => ed.removeBox(p.i, b.id), t("Text box removed.")) },
    ];
  } else {
    select(null);
    items = [
      { label: t("Add text here"), key: "T", fn: () => { setMode("addtext"); newTextBox(p, [pt[0], pt[1], pt[0], pt[1]], true); } },
      { label: t("Add comment…"), fn: () => addComment(p, pt) },
      ...(clip ? [{ label: t("Paste image here"), key: MOD + "V", fn: () => pasteImage(p.i) }] : []),
      "-",
      { label: t("+ Page after"), fn: () => addPageAfter(p.i) },
      ...(pages.length > 1 ? [{ label: t("Delete page"), danger: true, fn: () => removePage(p.i) }] : []),
    ];
  }
  openMenu(e.clientX, e.clientY, items);
});

// =====================================================================
// Download: choose the file name first
// =====================================================================
function outName() { return fileName.replace(/\.pdf$/i, "") + "-edited.pdf"; }
function askFileName(then, preset = null) {
  let pop = $("#namepop");
  if (pop) pop.remove();
  const inp = el("input", { type: "text", value: outName().replace(/\.pdf$/i, ""), spellcheck: false, "aria-label": t("File name") });
  // options (folded away unless asked for): remove hidden info, add a password
  const strip = el("input", { type: "checkbox", checked: !!(preset && preset.strip) });
  const pwOn = el("input", { type: "checkbox", checked: !!(preset && "password" in preset) || wasEncrypted });
  const pw = el("input", { type: "password", value: (preset && preset.password) || (wasEncrypted ? openPw || "" : ""), autocomplete: "new-password", placeholder: t("Password"), "aria-label": t("Password") });
  const pwRow = el("div", { className: "nrow", hidden: !pwOn.checked }, pw);
  pwOn.onchange = () => { pwRow.hidden = !pwOn.checked; if (pwOn.checked) pw.focus(); };
  const err = el("p", { className: "ask-err", hidden: true });
  const opts = el("details", { className: "nopts", open: !!(preset && Object.keys(preset).length) || wasEncrypted },
    el("summary", {}, t("Options")),
    el("label", { className: "ck" }, strip, el("span", {}, t("Remove hidden info (author, app, dates)"))),
    el("label", { className: "ck" }, pwOn, el("span", {}, t("Protect with a password"))), pwRow,
    el("button", { type: "button", className: "linkish", onclick: () => { pop.remove(); TOOLS.openTools("preview"); } }, t("Preview before downloading")));
  const go = () => {
    let n = inp.value.trim().replace(/[\\/:*?"<>|]+/g, "-") || "document";
    const o = {};
    if (strip.checked) o.strip = true;
    if (pwOn.checked) {
      const v = pw.value;
      if (!v) { err.textContent = t("Type a password, or untick the password option."); err.hidden = false; pw.focus(); return; }
      if (/,/.test(v)) { err.textContent = t("Passwords can't contain commas."); err.hidden = false; pw.focus(); return; }
      o.password = v;
    }
    pop.remove();
    then(n + ".pdf", o);
  };
  pop = el("form", { id: "namepop", onsubmit: (e) => { e.preventDefault(); go(); } },
    el("label", {}, el("span", {}, t("File name")), el("div", { className: "nrow" }, inp, el("span", { className: "muted" }, ".pdf"))),
    opts, err,
    el("div", { className: "nb" }, el("button", { type: "button", onclick: () => pop.remove() }, t("Cancel")), el("button", { type: "submit", className: "primary" }, t("Download"))));
  pop.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); pop.remove(); } e.stopPropagation(); });
  document.body.append(pop);
  if (!phone()) { const r = $("#dl").getBoundingClientRect(); pop.style.top = r.bottom + 8 + "px"; pop.style.right = Math.max(8, innerWidth - r.right) + "px"; }
  if (preset && preset.password !== undefined) { pw.focus(); } else { inp.focus(); inp.select(); }
  setTimeout(() => document.addEventListener("pointerdown", function off(e) { if (!pop.isConnected) { document.removeEventListener("pointerdown", off); return; } if (!pop.contains(e.target)) { pop.remove(); document.removeEventListener("pointerdown", off); } }), 0);
}

// =====================================================================
// Help (?) and a 3-step tour the first time a PDF is opened
// =====================================================================
const helpDlg = $("#help");
$("#tHelp").onclick = () => { helpDlg.showModal(); };
helpDlg.addEventListener("click", (e) => { if (e.target === helpDlg) helpDlg.close(); });
$("#helpTour").onclick = () => { helpDlg.close(); if (ed) startTour(true); else toast(t("Open a PDF first.")); };
document.querySelectorAll("[data-open-help]").forEach((b) => (b.onclick = () => helpDlg.showModal()));
let tourOn = false;
function startTour(force) {
  try { if (!force && localStorage.getItem("epe-tour")) return; } catch (_) { return; }
  if (tourOn || !ed || !pages.length) return;
  const first = () => { const d = [...document.querySelectorAll(".run:not(.ro)")].find((x) => { const r = x.getBoundingClientRect(); return r.top > 60 && r.bottom < innerHeight - 160 && r.width > 20; }); return d; };
  const vis = (...ids) => ids.map((s) => $(s)).find((x) => x && x.offsetParent !== null && x.getBoundingClientRect().width);
  const steps = [
    { el: first, text: t("Click any line to retype it. The font, size and colour stay the same.") },
    { el: () => vis("#mbar [data-for=tText]", "#tText"), text: t("Add new text, images or your signature from here.") },
    { el: () => vis("#mbar [data-for=dl]", "#dl"), text: t("When you're done, download the edited PDF. Your file never leaves this browser.") },
  ];
  let i = 0; tourOn = true;
  const bub = el("div", { id: "tour", role: "dialog", "aria-live": "polite" });
  const ring = el("div", { id: "tourRing" });
  document.body.append(ring, bub);
  const end = () => { tourOn = false; bub.remove(); ring.remove(); removeEventListener("resize", show); try { localStorage.setItem("epe-tour", "1"); } catch (_) {} };
  function show() {
    const s = steps[i], target = s.el();
    if (!target) { if (++i < steps.length) return show(); return end(); }
    const r = target.getBoundingClientRect();
    Object.assign(ring.style, { left: r.left - 4 + "px", top: r.top - 4 + "px", width: r.width + 8 + "px", height: r.height + 8 + "px" });
    bub.textContent = "";
    bub.append(el("p", {}, s.text), el("div", { className: "tb2" },
      el("span", { className: "muted" }, `${i + 1} / ${steps.length}`),
      el("button", { type: "button", onclick: end }, t("Skip")),
      el("button", { type: "button", className: "primary", onclick: () => { if (++i < steps.length) show(); else end(); } }, i < steps.length - 1 ? t("Next") : t("Got it"))));
    const bw = Math.min(300, innerWidth - 24), bh = bub.offsetHeight || 110;
    let top = r.bottom + 12; if (top + bh > innerHeight - 8) top = Math.max(8, r.top - bh - 12);
    bub.style.width = bw + "px"; bub.style.top = top + "px";
    bub.style.left = Math.max(12, Math.min(innerWidth - bw - 12, r.left + r.width / 2 - bw / 2)) + "px";
    bub.querySelector(".primary").focus();
  }
  addEventListener("resize", show);
  show();
}

// =====================================================================
// Snap guides while dragging (hold Alt to move freely)
// =====================================================================
function clearGuides() { document.querySelectorAll(".guide").forEach((g) => g.remove()); }
function snapMove(p, bb, dx, dy, free, skip = []) {
  clearGuides();
  if (free || !p.data) return { dx, dy };
  const th = 5 / zoom;
  const xs = [p.x0 + p.w / 2], ys = [p.y0 + p.h / 2];
  const add = (b) => { xs.push(b[0], b[2], (b[0] + b[2]) / 2); ys.push(b[1], b[3], (b[1] + b[3]) / 2); };
  for (const r of p.data.runs) if (!skip.includes(r)) add(r.bbox);
  for (const im of p.data.images) if (!skip.includes(im)) add(im.bbox);
  for (const b of p.data.boxes || []) if (!skip.includes(b)) add(b.bbox);
  const best = (vals, cands) => {
    let m = null;
    for (const v of vals) for (const c of cands) { const d = c - v; if (Math.abs(d) < th && (!m || Math.abs(d) < Math.abs(m.d))) m = { d, at: c }; }
    return m;
  };
  const mx = best([bb[0] + dx, bb[2] + dx, (bb[0] + bb[2]) / 2 + dx], xs);
  const my = best([bb[1] + dy, bb[3] + dy, (bb[1] + bb[3]) / 2 + dy], ys);
  if (mx) { dx += mx.d; const g = el("div", { className: "guide gv" }); g.style.left = (mx.at - p.x0) * zoom + "px"; p.ov.append(g); }
  if (my) { dy += my.d; const g = el("div", { className: "guide gh" }); g.style.top = (my.at - p.y0) * zoom + "px"; p.ov.append(g); }
  return { dx, dy };
}

// =====================================================================
// Floating format bar next to the selected line (desktop)
// =====================================================================
let ftb = null;
function removeFtb() { if (ftb) { ftb.remove(); ftb = null; } }
function showFtb(s) {
  removeFtb();
  let p, bb, size, color, st, apply;
  if (s.kind === "run" && s.item.editable) {
    p = s.p; bb = s.item.bbox; size = s.item.size; color = s.item.color; st = ed.styleOf(s.item);
    apply = (ch, label) => restyle(p, s.item, ch, label);
  } else if (s.kind === "box") {
    p = s.p; bb = s.item.bbox; const m = s.item.meta; size = m.size; color = m.color; st = { bold: !!m.bold, italic: !!m.italic };
    apply = (ch, label) => boxChange(p, s.item, ch, label);
  } else if (s.kind === "multi" && s.items.length) {
    const f = s.items[0]; p = f.p;
    const same = s.items.filter((o) => o.p === p);
    bb = [Math.min(...same.map((o) => o.run.bbox[0])), Math.min(...same.map((o) => o.run.bbox[1])), Math.max(...same.map((o) => o.run.bbox[2])), Math.max(...same.map((o) => o.run.bbox[3]))];
    size = f.run.size; color = f.run.color; st = ed.styleOf(f.run);
    apply = (ch, label) => multiApply(ch, label);
  } else return;
  const sz = el("span", { className: "fsz" }, String(round(size)));
  const col = el("input", { type: "color", value: cssColor(color), title: t("Text colour"),
    onchange: () => apply({ color: [1, 3, 5].map((k) => parseInt(col.value.substr(k, 2), 16) / 255) }, "Change colour") });
  const bar = el("div", { className: "ftb", role: "toolbar", "aria-label": t("Format") },
    tbtn("−", t("Smaller"), () => apply({ size: Math.max(4, round(size - 1)) }, "Change size")), sz,
    tbtn("+", t("Bigger"), () => apply({ size: Math.min(200, round(size + 1)) }, "Change size")),
    el("span", { className: "fsep" }),
    tbtn("<b>B</b>", t("Bold"), () => apply({ bold: !st.bold }, "Bold"), st.bold),
    tbtn("<i style='font-family:serif'>I</i>", t("Italic"), () => apply({ italic: !st.italic }, "Italic"), st.italic),
    el("span", { className: "fsep" }), col,
    el("span", { className: "fsep" }), tbtn(ico("hl"), t("Highlight"), () => markRuns("Highlight", s.kind === "multi" ? s.items.slice() : [{ p, run: s.item }])));
  if (s.kind === "box") bar.lastChild.remove(), bar.lastChild.remove();
  if (s.kind === "run") bar.append(el("span", { className: "fsep" }), tbtn(ico("al"), t("Align left"), () => apply({ align: "left" }, "Align"), (s.item.align || "left") === "left"),
    tbtn(ico("ac"), t("Centre"), () => apply({ align: "center" }, "Align"), s.item.align === "center"), tbtn(ico("ar"), t("Align right"), () => apply({ align: "right" }, "Align"), s.item.align === "right"));
  bar.addEventListener("pointerdown", (e) => e.stopPropagation());
  bar.addEventListener("click", (e) => e.stopPropagation());
  p.ov.append(bar);
  const top = (bb[1] - p.y0) * zoom - 46;
  bar.style.top = (top < 4 ? (bb[3] - p.y0) * zoom + 8 : top) + "px";
  bar.style.left = Math.max(0, Math.min(p.w * zoom - bar.offsetWidth, (bb[0] - p.x0) * zoom)) + "px";
  ftb = bar;
}

// =====================================================================
// Several lines at once: Shift+click, drag a box around them, Ctrl+A
// =====================================================================
function runDiv(p, run) { const k = p.data.runs.indexOf(run); return k < 0 ? null : p.ov.querySelectorAll(".run")[k]; }
function selectMulti(items) {
  if (!items.length) { select(null); return; }
  if (items.length === 1) { const o = items[0]; select({ p: o.p, kind: "run", item: o.run }); runDiv(o.p, o.run)?.classList.add("sel"); return; }
  select({ kind: "multi", items, p: items[0].p });
  for (const o of items) runDiv(o.p, o.run)?.classList.add("sel");
}
function toggleMulti(p, run) {
  let items = sel && sel.kind === "multi" ? sel.items.slice() : sel && sel.kind === "run" ? [{ p: sel.p, run: sel.item }] : [];
  const k = items.findIndex((o) => o.run === run);
  if (k >= 0) items.splice(k, 1); else items.push({ p, run });
  selectMulti(items);
}
function marqueeSelect(p, r, add) {
  closeEditor(true);
  const hit = p.data.runs.filter((x) => x.editable && x.bbox[0] < r[2] && x.bbox[2] > r[0] && x.bbox[1] < r[3] && x.bbox[3] > r[1]).map((run) => ({ p, run }));
  let items = hit;
  if (add && sel && sel.kind === "multi") items = sel.items.concat(hit.filter((h) => !sel.items.some((o) => o.run === h.run)));
  selectMulti(items);
  if (items.length > 1) toast(t("{n} lines selected. Change them together, drag to move, or press Delete.", { n: items.length }));
}
function multiInspector(box, s) {
  const f = s.items[0], st = ed.styleOf(f.run);
  box.append(el("h2", {}, t("{n} lines selected", { n: s.items.length })));
  const famSel = el("select", { title: t("Font"), onchange: () => multiApply({ family: famSel.value }, "Change font") });
  famSel.append(el("option", { value: "original" }, t("Keep each line's font")),
    el("option", { value: "Helvetica" }, "Sans (Helvetica)"), el("option", { value: "Times" }, "Serif (Times)"), el("option", { value: "Courier" }, "Mono (Courier)"));
  const size = el("input", { type: "number", min: 4, max: 200, step: 0.5, value: round(f.run.size), onchange: () => multiApply({ size: Math.max(4, Math.min(200, +size.value || f.run.size)) }, "Change size") });
  const col = el("input", { type: "color", value: cssColor(f.run.color), onchange: () => multiApply({ color: [1, 3, 5].map((k) => parseInt(col.value.substr(k, 2), 16) / 255) }, "Change colour") });
  box.append(fld(t("Font"), famSel), el("div", { className: "two" }, fld(t("Size (pt)"), size), fld(t("Colour"), col)),
    el("div", { className: "tbrow" },
      tbtn("<b>B</b>", t("Bold"), () => multiApply({ bold: !st.bold }, "Bold"), st.bold),
      tbtn("<i style='font-family:serif'>I</i>", t("Italic"), () => multiApply({ italic: !st.italic }, "Italic"), st.italic)));
  const del = btn(t("Delete"), () => multiApply(null, "Delete text")); del.classList.add("danger");
  box.append(el("div", { className: "tbrow acts" }, btn(t("Clear selection"), () => select(null)), del));
  box.append(el("p", { className: "muted hint" }, t("Shift+click adds or removes a line. Drag on an empty part of the page to select the lines inside. Arrow keys move them all.")));
}
// apply one change (or delete when ch is null) to every selected line, as a single undo step
async function multiApply(ch, label) {
  if (!sel || sel.kind !== "multi" || busy) return;
  closeEditor(true);
  const items = sel.items.slice();
  const texts = items.map((o) => o.run.text).join("");
  if (ch && (needsComplex(texts) || items.some((o) => o.run.rtl))) { try { await ensureComplex(texts); } catch (e) { toast(t("Couldn't load the fonts for this language: {err}", { err: e.message || e })); return; } }
  busy = true;
  const targets = [];
  try {
    try { ed.doc.beginOperation(label); } catch (_) {}
    for (const o of items) {
      if (!ch) { ed.deleteRun(o.p.i, o.run); continue; }
      const r = o.run, align = r.rtl || r.align === "right" ? "right" : r.align === "center" ? "center" : "left";
      const c = { ...ch }; if (r.align === "center") c.align = "center";
      try { ed.restyleRun(o.p.i, r, c); } catch (e1) { ed.restyleRun(o.p.i, r, { ...c, forceFallback: true }); }
      const b = r.bbox, dx = ch.dx || 0;
      targets.push({ p: o.p, align, size: ch.size || r.size, y: r.origin[1] + (ch.dy || 0), x: (align === "right" ? b[2] : align === "center" ? (b[0] + b[2]) / 2 : b[0]) + dx });
    }
    try { ed.doc.endOperation(); } catch (_) {}
    ed.afterOp();
  } catch (e) {
    try { ed.doc.abandonOperation(); } catch (_) {}
    ed.abandonOp(); busy = false; console.error(e);
    toast(t("That edit failed: {err}", { err: e.message || e })); return;
  }
  ed.fontInfoCache.clear(); markDirty();
  const pre = { label, page: items[0].p.i, bbox: items[0].run.bbox, detail: "", n: items.length };
  select(null);
  const pgs = [...new Set(items.map((o) => o.p))];
  for (const p of pgs) await rerender(p);
  updateUndo(); busy = false;
  histPush(pre);
  if (!ch) { toast(t("{n} lines removed.", { n: items.length })); return; }
  const back = [];
  for (const tg of targets) { const f = findAt(tg.p, tg); if (f && !back.some((o) => o.run === f.run)) back.push({ p: tg.p, run: f.run }); }
  selectMulti(back);
}
function multiDrag(e, p, d) {
  const start = ptOf(p, e), Z = zoom, items = sel.items.filter((o) => o.p === p);
  const bb = [Math.min(...items.map((o) => o.run.bbox[0])), Math.min(...items.map((o) => o.run.bbox[1])), Math.max(...items.map((o) => o.run.bbox[2])), Math.max(...items.map((o) => o.run.bbox[3]))];
  let ghosts = null, moved = false, dx = 0, dy = 0;
  d.setPointerCapture(e.pointerId);
  const move = (ev) => {
    const pt = ptOf(p, ev);
    dx = pt[0] - start[0]; dy = pt[1] - start[1];
    if (!moved && Math.hypot(dx, dy) * Z < 5) return;
    if (!moved) { moved = true; removeFtb(); ghosts = items.map((o) => makeGhost(p, [o.run.bbox[0] - 1, o.run.bbox[1] - 1, o.run.bbox[2] + 1, o.run.bbox[3] + 1])); }
    ({ dx, dy } = snapMove(p, bb, dx, dy, ev.altKey, items.map((o) => o.run)));
    for (const g of ghosts) g.img.style.transform = `translate(${dx * Z}px, ${dy * Z}px)`;
  };
  const up = () => {
    d.removeEventListener("pointermove", move); d.removeEventListener("pointerup", up); d.removeEventListener("pointercancel", up);
    clearGuides();
    if (!moved) return;
    multiApply({ dx, dy }, "Move text").finally(() => ghosts.forEach((g) => g.remove()));
  };
  d.addEventListener("pointermove", move); d.addEventListener("pointerup", up); d.addEventListener("pointercancel", up);
}

// =====================================================================
// Edit a whole paragraph: the lines re-wrap inside the paragraph's width
// =====================================================================
function paragraphOf(p, run) {
  if (!p.data || !run.editable || run.rtl) return null;
  const same = (r) => r.editable && !r.rtl && r.fontName === run.fontName && Math.abs(r.size - run.size) < 0.15
    && cssColor(r.color) === cssColor(run.color) && Math.abs(r.bbox[0] - run.bbox[0]) < run.size * 0.4;
  const cands = p.data.runs.filter(same).sort((a, b) => a.origin[1] - b.origin[1]);
  // a paragraph line is the only text on its baseline within the paragraph's width
  const alone = (r) => !p.data.runs.some((o) => o !== r && Math.abs(o.origin[1] - r.origin[1]) < r.size * 0.4 && o.bbox[0] < r.bbox[2] + r.size * 4 && o.bbox[2] > r.bbox[0]);
  const k = cands.indexOf(run);
  if (k < 0 || !alone(run)) return null;
  const ok = (g) => g > run.size * 0.95 && g < run.size * 2.1;
  let lo = k, hi = k, gap = null;
  while (hi + 1 < cands.length) { const g = cands[hi + 1].origin[1] - cands[hi].origin[1]; if (!ok(g) || (gap && Math.abs(g - gap) > gap * 0.15) || !alone(cands[hi + 1])) break; gap = gap || g; hi++; }
  while (lo > 0) { const g = cands[lo].origin[1] - cands[lo - 1].origin[1]; if (!ok(g) || (gap && Math.abs(g - gap) > gap * 0.15) || !alone(cands[lo - 1])) break; gap = gap || g; lo--; }
  if (hi === lo) return null;
  const lines = cands.slice(lo, hi + 1);
  lines.gap = gap;
  return lines;
}
function openParagraphEditor(p, lines) {
  closeEditor(true);
  const r0 = lines[0], Z = zoom, gap = lines.gap;
  const x0 = Math.min(...lines.map((r) => r.bbox[0])), x1 = Math.max(...lines.map((r) => r.bbox[2]));
  const text = lines.map((r) => r.text.trim()).reduce((a, b) => (/-$/.test(a) ? a.slice(0, -1) + b : a + " " + b));
  select({ p, kind: "run", item: r0 });
  const cover = makeGhost(p, [x0 - 1, lines[0].bbox[1] - 1, x1 + 1, lines[lines.length - 1].bbox[3] + 1]); cover.img.remove();
  const font = cssFont(r0.fontName);
  const box = makeBox(p, (x0 - p.x0) * Z, (r0.bbox[1] - p.y0) * Z, r0.size * Z, gap * Z, font, cssColor(r0.color), "rgba(255,255,255,.96)", text);
  box.classList.add("multi"); box.style.width = (x1 - x0) * Z + 2 + "px";
  let done = false;
  const finish = (ok) => {
    if (done) return; done = true;
    const nt = (box.innerText || "").replace(/\r/g, "").replace(/\n$/, "");
    box.remove(); cover.remove(); editing = null;
    if (ok && nt !== text) commitParagraph(p, lines, nt, x1 - x0);
  };
  box.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); finish(true); }
    else if (e.key === "Escape") { e.preventDefault(); finish(false); }
    e.stopPropagation();
  });
  box.addEventListener("blur", (e) => { if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest("#insp,.ftb")) return; setTimeout(() => finish(true), 0); });
  box.addEventListener("paste", (e) => { e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData.getData("text/plain") || "")); });
  editing = { box, commit: () => finish(true), cancel: () => finish(false) };
  focusEnd(box);
  toast(t("Editing the whole paragraph: the lines re-wrap to fit. Ctrl+Enter or click outside to finish, Esc cancels."), 5000);
}
async function commitParagraph(p, lines, text, width) {
  const r0 = lines[0];
  if (needsComplex(text)) { try { await ensureComplex(text); } catch (e) { toast(t("Couldn't load the fonts for this language: {err}", { err: e.message || e })); return; } }
  const orig = ed.measureForRun(p.i, r0, text.replace(/\n/g, " ")).original;
  const W = (s) => ed.measureForRun(p.i, r0, s, !orig).width;
  const out = [];
  for (const para of text.split("\n")) {
    const words = para.split(/\s+/).filter(Boolean);
    if (!words.length) { out.push(""); continue; }
    let line = "";
    for (const w of words) { const tr = line ? line + " " + w : w; if (line && W(tr) > width + r0.size * 0.3) { out.push(line); line = w; } else line = tr; }
    out.push(line);
  }
  while (out.length > 1 && !out[out.length - 1]) out.pop();
  const gap = lines.gap, last = lines[lines.length - 1];
  await doOp(p, "Edit paragraph", () => {
    const ch = orig ? {} : { forceFallback: true };
    out.forEach((s, i) => {
      if (i < lines.length) { if (s !== lines[i].text) ed.restyleRun(p.i, lines[i], { ...ch, text: s, align: "left" }); }
      else if (s) {
        const k = i - lines.length + 1;
        const v = { ...last, text: "", bbox: [last.bbox[0], last.bbox[1] + k * gap, last.bbox[2], last.bbox[3] + k * gap], origin: [last.origin[0], last.origin[1] + k * gap] };
        ed.restyleRun(p.i, v, { ...ch, text: s, align: "left", virtual: true });
      }
    });
    for (let i = out.length; i < lines.length; i++) ed.deleteRun(p.i, lines[i]);
    return out.length - lines.length;
  }, null, (extra) => {
    toast(extra > 0 ? t("Paragraph updated. It is {n} line(s) longer now; check it doesn't run into what follows.", { n: extra })
      : orig ? t("Paragraph updated in the original font.") : t("Paragraph updated. Some letters aren't in the file's font, so it uses a similar font."), 5200);
  });
}

// =====================================================================
// Changes list (side panel): every edit, click to jump there, undo back to any point
// =====================================================================
let hist = [], hpos = 0;
const OPNAME = { "Edit text": "Edited text", "Delete text": "Deleted text", "Move text": "Moved text", "Change font": "Changed font", "Change size": "Changed size", "Change colour": "Changed colour", Bold: "Bold", Italic: "Italic", Align: "Alignment",
  "Add text": "Added text", "Edit text box": "Edited text box", "Delete text box": "Deleted text box", "Move text box": "Moved text box", "Resize text box": "Resized text box",
  "Add image": "Added image", "Delete image": "Deleted image", "Move image": "Moved image", "Resize image": "Resized image", "Rotate image": "Rotated image", "Nudge image": "Moved image", "Replace image": "Replaced image",
  "Flip image": "Flipped image", "Image opacity": "Changed opacity", "Bring to front": "Image to front", "Send to back": "Image to back", "Paste image": "Pasted image",
  "Add page": "Added page", "Delete page": "Deleted page", "Edit paragraph": "Edited paragraph",
  Highlight: "Highlighted", Underline: "Underlined", StrikeOut: "Struck out", "Add comment": "Added comment", "Delete comment": "Deleted comment", "Fill in field": "Filled in a field",
  "Edit document info": "Edited document info", "Remove hidden data": "Removed hidden data",
  Redact: "Blacked out", "Make searchable": "Made searchable" };
function histPre(p, label) {
  const it = sel && sel.item;
  return { label, page: p.i, bbox: it && it.bbox ? it.bbox.slice() : null, detail: it && typeof it.text === "string" ? it.text : it && it.meta ? it.meta.text : "" };
}
function histPush(e) {
  if (sel && sel.item && sel.item.bbox && (sel.p && sel.p.i === e.page)) e.bbox = sel.item.bbox.slice();
  hist = hist.slice(0, hpos); hist.push(e); hpos = hist.length; renderHist();
}
function histMove(d) { hpos = Math.max(0, Math.min(hist.length, hpos + d)); renderHist(); }
function renderHist() {
  const card = $("#hist"); if (!card) return;
  card.hidden = !hist.length;
  const ul = card.querySelector("ol"); ul.textContent = "";
  card.querySelector(".hn").textContent = hpos ? `(${hpos})` : "";
  hist.forEach((h, i) => {
    const on = i < hpos;
    const d = (h.detail || "").trim();
    const li = el("li", { className: on ? "" : "undone" },
      el("button", { type: "button", className: "hj", title: t("Show on the page"), onclick: () => jumpTo(h) },
        el("span", {}, t(OPNAME[h.label] || h.label) + (h.n ? " · " + t("{n} lines", { n: h.n }) : d ? ` “${d.length > 28 ? d.slice(0, 27) + "…" : d}”` : "")),
        el("small", { className: "muted" }, (h.page !== null && h.page !== undefined ? t("Page {n}", { n: h.page + 1 }) : "") + (on ? "" : " · " + t("undone")))));
    if (on) li.append(el("button", { type: "button", className: "hu", title: t("Undo this and everything after it"), "aria-label": t("Undo this and everything after it"), onclick: () => undoTo(i) },
      el("svg", { className: "i", viewBox: "0 0 24 24" })));
    ul.prepend(li);
  });
  ul.querySelectorAll(".hu svg").forEach((s) => (s.innerHTML = '<path d="M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3"/>'));
}
async function undoTo(i) { while (hpos > i) { const before = hpos; await undoRedo("undo"); if (hpos === before) break; } toast(t("Back to before that change. Redo brings it back.")); }
function jumpTo(h) {
  const p = pages[h.page]; if (!p) return;
  if (!h.bbox) { p.el.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
  const sc = $("#scroller");
  sc.scrollTo({ top: p.el.offsetTop + (h.bbox[1] - p.y0) * zoom - sc.clientHeight / 3, behavior: "smooth" });
  const f = el("div", { className: "jumpflash" }); place(f, p, [h.bbox[0] - 3, h.bbox[1] - 3, h.bbox[2] + 3, h.bbox[3] + 3]); p.ov.append(f);
  setTimeout(() => f.remove(), 1600);
}


// =====================================================================
// Tools panel (tools.js): page tools, find and replace, numbers, watermark, stamps
// =====================================================================
import { installTools } from "./tools.js";
let hitList = [];
function textImage(text, color, px) {
  const c = document.createElement("canvas"), x = c.getContext("2d");
  const font = `700 ${px}px "IBM Plex Sans", "Noto Sans Arabic", "Noto Naskh Arabic", Arial, sans-serif`;
  x.font = font; const w = Math.ceil(x.measureText(text).width) + px * 0.4;
  c.width = Math.max(1, w); c.height = Math.ceil(px * 1.45);
  x.font = font; x.fillStyle = color; x.textBaseline = "middle"; x.direction = /[֐-ࣿ]/.test(text) ? "rtl" : "ltr";
  x.textAlign = "center"; x.fillText(text, c.width / 2, c.height / 2);
  return c;
}
function stampImage(word, color, date) {
  const k = 3, c = document.createElement("canvas"), x = c.getContext("2d");
  const f1 = `800 ${30 * k}px "IBM Plex Sans", "Noto Sans Arabic", Arial, sans-serif`, f2 = `600 ${13 * k}px "IBM Plex Sans", "Noto Sans Arabic", Arial, sans-serif`;
  x.font = f1; const w1 = x.measureText(word).width; x.font = f2; const w2 = date ? x.measureText(date).width : 0;
  const pad = 18 * k, W = Math.ceil(Math.max(w1, w2) + pad * 2), H = Math.ceil((date ? 70 : 52) * k);
  c.width = W; c.height = H;
  const rr = (o, lw) => { x.lineWidth = lw; x.beginPath(); x.roundRect(o, o, W - 2 * o, H - 2 * o, 8 * k); x.stroke(); };
  x.strokeStyle = color; x.fillStyle = color; x.globalAlpha = 0.92;
  rr(3 * k, 4 * k); rr(8.5 * k, 1.5 * k);
  x.textAlign = "center"; x.textBaseline = "middle"; x.direction = /[֐-ࣿ]/.test(word) ? "rtl" : "ltr";
  x.font = f1; x.fillText(word, W / 2, date ? H * 0.4 : H / 2);
  if (date) { x.font = f2; x.direction = "ltr"; x.fillText(date, W / 2, H * 0.74); }
  return c;
}
function showHits(h) {
  hitList = h;
  for (const p of pages) if (p.rendered && p.data) drawOverlay(p);
  if (h.length) jumpToHit(h[0]);
}
function jumpToHit(h) {
  const p = pages[h.page]; if (!p) return;
  const sc = $("#scroller");
  sc.scrollTo({ top: p.el.offsetTop + (h.run.bbox[1] - p.y0) * zoom - sc.clientHeight / 3, behavior: "smooth" });
  setTimeout(() => { if (!p.data) return; const f = el("div", { className: "jumpflash" }); place(f, p, [h.run.bbox[0] - 3, h.run.bbox[1] - 3, h.run.bbox[2] + 3, h.run.bbox[3] + 3]); p.ov.append(f); setTimeout(() => f.remove(), 1600); }, 350);
}
function findRuns(rx) {
  const out = [];
  for (let i = 0; i < ed.pageCount(); i++) {
    const data = pages[i] && pages[i].data && !pages[i].dirty ? pages[i].data : ed.extract(i);
    for (const run of data.runs) {
      if (!run.editable) continue;
      rx.lastIndex = 0;
      const m = run.text.match(rx);
      if (m) out.push({ page: i, run, count: m.length });
    }
  }
  return out;
}
async function replaceInRuns(hits, rx, repl) {
  if (!hits.length || !rx || busy) return false;
  const texts = hits.map((h) => h.run.text.replace(rx, repl));
  if (needsComplex(texts.join("")) || hits.some((h) => h.run.rtl)) { try { await ensureComplex(texts.join("")); } catch (e) { toast(t("Couldn't load the fonts for this language: {err}", { err: e.message || e })); return false; } }
  closeEditor(false); select(null);
  busy = true;
  let fb = 0, n = 0;
  try {
    try { ed.doc.beginOperation("Find and replace"); } catch (_) {}
    hits.forEach((h, k) => {
      let r;
      try { r = ed.restyleRun(h.page, h.run, { text: texts[k] }); } catch (e1) { r = ed.restyleRun(h.page, h.run, { text: texts[k], forceFallback: true }); }
      if (r && r.mode === "fallback") fb++;
      n += h.count;
    });
    try { ed.doc.endOperation(); } catch (_) {}
    ed.afterOp();
  } catch (e) {
    try { ed.doc.abandonOperation(); } catch (_) {}
    ed.abandonOp(); busy = false; console.error(e);
    toast(t("That edit failed: {err}", { err: e.message || e })); return false;
  }
  busy = false;
  ed.fontInfoCache.clear(); markDirty(); hitList = [];
  histPush({ label: "Find and replace", page: hits[0].page, bbox: null, detail: repl, n: 0 });
  const pg = [...new Set(hits.map((h) => h.page))];
  for (const i of pg) if (pages[i]) pages[i].dirty = true;
  for (const i of pg) if (pages[i] && isNear(pages[i])) await renderPage(pages[i]);
  updateUndo();
  toast(t("Replaced {n} in {l} line(s).", { n, l: hits.length }) + (fb ? " " + t("{n} line(s) now use a similar font because the file's font lacks some letters.", { n: fb }) : ""), 6000);
  return true;
}

// =====================================================================
// Passwords, form fields, highlights and comments, document info
// =====================================================================
// a small modal that asks for one line of text (password, comment…). Resolves null on cancel.
function askInput({ title, label, type = "text", ok, note, value = "", multiline = false, error = "" }) {
  return new Promise((resolve) => {
    const inp = multiline ? el("textarea", { rows: 4, value }) : el("input", { type, value, autocomplete: type === "password" ? "current-password" : "off", spellcheck: false });
    const err = el("p", { className: "ask-err", hidden: !error }, error);
    const d = el("dialog", { className: "dlg ask-dlg" });
    let done = false;
    const end = (v) => { if (done) return; done = true; d.close(); d.remove(); resolve(v); };
    const form = el("form", { onsubmit: (e) => { e.preventDefault(); end(inp.value); } },
      el("div", { className: "dlg-h" }, el("h2", {}, title), el("button", { type: "button", className: "dlg-x", "aria-label": t("Close"), onclick: () => end(null) }, "×")),
      el("div", { className: "dlg-b" }, note ? el("p", { className: "muted" }, note) : null, el("label", { className: "tl-f" }, el("span", {}, label), inp), err),
      el("div", { className: "dlg-foot" }, el("span", { className: "grow" }), el("button", { type: "button", onclick: () => end(null) }, t("Cancel")), el("button", { type: "submit", className: "primary" }, ok || t("OK"))));
    d.append(form);
    d.addEventListener("cancel", (e) => { e.preventDefault(); end(null); });
    d.addEventListener("keydown", (e) => e.stopPropagation());
    if (multiline) inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); end(inp.value); } });
    document.body.append(d); d.showModal(); inp.focus(); inp.select?.();
  });
}
function askPassword(name, wrong) {
  return askInput({ title: t("This PDF is password protected"), label: t("Password"), type: "password", ok: t("Open"),
    note: t("Type the password to open {name}. It stays in your browser.", { name: name || "PDF" }), error: wrong ? t("That password didn't work. Try again.") : "" });
}

// ---- form fields: real inputs over the PDF's own fields ----
function drawWidgets(p, focusK) {
  let ws = [];
  try { ws = ed.widgets(p.i); } catch (_) { return; }
  for (const w of ws) {
    if (w.readOnly || !/^(text|checkbox|radio|choice)$/.test(w.type)) continue;
    let d;
    const commit = (v) => fillField(p, w.k, v);
    if (w.type === "text") {
      d = el(w.multiline ? "textarea" : "input", { className: "fw", value: w.value || "", spellcheck: false });
      d.addEventListener("change", () => commit(d.value));
      d.addEventListener("keydown", (e) => { e.stopPropagation(); if (e.key === "Enter" && !w.multiline) { e.preventDefault(); d.blur(); } });
    } else if (w.type === "choice") {
      d = el("select", { className: "fw" }, el("option", { value: "" }, ""), ...(w.options || []).map((o) => el("option", { value: o, selected: o === w.value }, o)));
      d.addEventListener("change", () => commit(d.value));
    } else {
      d = el("button", { type: "button", className: "fw fw-c" + (w.checked ? " on" : ""), "aria-pressed": w.checked ? "true" : "false" });
      d.addEventListener("click", () => commit(w.type === "radio" ? true : !w.checked));
    }
    d.dataset.k = w.k;
    d.title = w.label || w.name || t("Form field");
    d.setAttribute("aria-label", d.title);
    place(d, p, w.rect);
    d.addEventListener("pointerdown", (e) => e.stopPropagation());
    d.addEventListener("click", (e) => e.stopPropagation());
    p.ov.append(d);
    if (focusK !== null && focusK !== undefined && String(w.k) === String(focusK)) setTimeout(() => d.focus(), 0);
  }
}
async function fillField(p, k, v) {
  if (typeof v === "string" && needsComplex(v)) { try { await ensureComplex(v); } catch (e) { toast(t("Couldn't load the fonts for this language: {err}", { err: e.message || e })); } }
  return doOp(p, "Fill in field", () => ed.setWidget(p.i, k, v));
}
function formFields() {
  const out = [];
  if (!ed) return out;
  for (let i = 0; i < ed.pageCount(); i++) for (const w of ed.widgets(i)) if (!w.readOnly && /^(text|checkbox|radio|choice)$/.test(w.type)) out.push({ page: i, ...w });
  return out;
}

// ---- highlight / underline / strike / comment ----
const MARK_COL = { Highlight: [1, 0.85, 0], Underline: [0.1, 0.35, 0.85], StrikeOut: [0.85, 0.15, 0.15] };
async function markRuns(type, items) {
  if (!ed || !items.length) return;
  closeEditor(true);
  const byPage = new Map();
  for (const o of items) { if (!byPage.has(o.p)) byPage.set(o.p, []); byPage.get(o.p).push(o.run.bbox); }
  const msg = { Highlight: t("Highlighted. Undo, or Tools › Highlight and comment, removes it."), Underline: t("Underlined."), StrikeOut: t("Struck out.") }[type];
  for (const [p, boxes] of byPage) await doOp(p, type, () => ed.addMarkup(p.i, type, boxes, MARK_COL[type]), msg);
}
async function addComment(p, pt) {
  const text = await askInput({ title: t("Add comment"), label: t("Comment"), multiline: true, ok: t("Add") });
  if (!text || !text.trim()) return;
  const pg = ed.pageSize(p.i);
  const x = Math.max(pg.x0, Math.min(pg.x0 + pg.w - 20, pt[0])), y = Math.max(pg.y0, Math.min(pg.y0 + pg.h - 20, pt[1]));
  await doOp(p, "Add comment", () => ed.addNote(p.i, [x, y], text.trim()), t("Comment added. Readers see it as a note in any PDF app."));
}
function markSelection(type) {
  if (sel && sel.kind === "run") return markRuns(type, [{ p: sel.p, run: sel.item }]), true;
  if (sel && sel.kind === "multi") return markRuns(type, sel.items.slice()), true;
  return false;
}
function metaOp(label, fn, msg) {
  try { try { ed.doc.beginOperation(label); } catch (_) {} fn(); try { ed.doc.endOperation(); } catch (_) {} }
  catch (e) { try { ed.doc.abandonOperation(); } catch (_) {} toast(t("That didn't work: {err}", { err: e.message || e })); return false; }
  markDirty(); updateUndo();
  histPush({ label, page: null, bbox: null, detail: "" });
  if (msg) toast(msg);
  return true;
}
function goPage(i) { const p = pages[i]; if (p) p.el.scrollIntoView({ block: "start", behavior: "smooth" }); }
// the file as it was opened, for "Compare with original"
function originalEditor() {
  if (!origEd && origBytes) origEd = new Engine.Editor(origBytes.slice(), openPw);
  return origEd;
}
async function pngURL(png) { return URL.createObjectURL(new Blob([png], { type: "image/png" })); }

// ---- paste a PDF or picture from the clipboard ----
document.addEventListener("paste", (e) => {
  const tg = e.target;
  if (tg && (tg.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName))) return;
  const f = [...(e.clipboardData?.files || [])][0];
  if (!f) return;
  if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) { e.preventDefault(); openFile(f); }
  else if (/^image\//.test(f.type)) { e.preventDefault(); if (ed) startImage(f); else TOOLS.imagesToPdf([f]); }
});

// ---- black out (redact) ----
function redactBar(on) {
  let b = $("#redbar");
  if (!on) { b?.remove(); if (mode === "redact") setMode("edit"); return; }
  if (!ed) { toast(t("Open a PDF first.")); return; }
  setMode("redact");
  if (!b) {
    b = el("div", { id: "redbar", role: "status" }, el("span", {}, t("Drag boxes over anything to black out. It is removed from the file, not just covered.")),
      el("button", { type: "button", className: "primary", onclick: () => redactBar(false) }, t("Done")));
    document.body.append(b);
  }
}
async function redactAll(text) {
  if (!ed || !text) return 0;
  closeEditor(true); select(null);
  let n = 0, first = -1;
  try {
    try { ed.doc.beginOperation("Redact"); } catch (_) {}
    for (let i = 0; i < ed.pageCount(); i++) { const b = ed.searchBoxes(i, text); if (b.length) { ed.redactAreas(i, b); n += b.length; if (first < 0) first = i; } }
    try { ed.doc.endOperation(); } catch (_) {}
    ed.afterOp();
  } catch (e) { try { ed.doc.abandonOperation(); } catch (_) {} ed.abandonOp(); toast(t("That didn't work: {err}", { err: e.message || e })); return 0; }
  if (!n) return 0;
  ed.fontInfoCache.clear();
  markDirty(); updateUndo();
  histPush({ label: "Redact", page: first, bbox: null, detail: text });
  rerenderAll();
  return n;
}
async function ocrAdd(i, words) { return doOp(pages[i], "Make searchable", () => ed.addOcrText(i, words)); }
const TOOLS = installTools({
  t, toast, el, $,
  ed: () => ed, fileName: () => fileName, currentPage: () => (pages.length ? currentPage() : 0),
  pageOp: (label, fn, msg, scrollTo) => pageOp(label, fn, msg, scrollTo),
  organize: (order) => ed.organize(order), extractPages: (list) => ed.extractPages(list),
  mergeFrom: (bytes, at) => ed.mergeFrom(bytes, at),
  addPageNumbers: (list, o) => ed.addPageNumbers(list, o),
  addWatermark: (list, png, ratio, o) => ed.addWatermark(list, png, ratio, o),
  ensureText: (s) => (needsComplex(s) ? ensureComplex(s) : Promise.resolve(true)),
  textImage, stampImage, startImage,
  findRuns, showHits, jumpToHit, replaceInRuns, clearHits: () => { if (hitList.length) showHits([]); },
  selectedText: () => (sel && sel.kind === "run" ? sel.item.text : ""),
  formFields, fillField: (i, k, v) => fillField(pages[i], k, v), goPage,
  markSelection, hasSelection: () => !!(sel && (sel.kind === "run" || sel.kind === "multi")),
  listAnnots: () => ed.listAnnots(), deleteAnnot: (i, k) => doOp(pages[i], "Delete comment", () => ed.deleteAnnot(i, k), t("Removed.")),
  getInfo: () => ed.getInfo(), metaOp, setInfo: (f) => ed.setInfo(f), clearInfo: () => ed.clearInfo(),
  buildBytes: (o) => buildBytes(o), downloadEdited: (o) => askFileName(doDownload, o || null),
  render: (i, scale) => ed.render(i, scale), renderOriginal: (i, scale) => { const o = originalEditor(); return o && i < o.pageCount() ? o.render(i, scale) : null; },
  originalPages: () => { const o = originalEditor(); return o ? o.pageCount() : 0; },
  pageCount: () => ed.pageCount(), pngURL, mupdf: () => mupdf,
  openBytes: (b, n) => openBytes(b, n), isDirty: () => dirty, wasEncrypted: () => wasEncrypted,
  redactBar, redactAll, countMatches: (text) => { let n = 0; for (let i = 0; i < ed.pageCount(); i++) n += ed.searchBoxes(i, text).length; return n; },
  compress: (level) => EngineMod.compressPdf(mupdf, buildBytes(), level), outName: () => outName(),
  renderImage: (i, scale, type, q) => ed.renderImage(i, scale, type, q), pageSize: (i) => ed.pageSize(i),
  pageHasText: (i) => { const p = pages[i]; return p && p.data ? p.data.runs.length > 0 : null; },
  ocrAdd, share: () => (canShareFiles ? shareDoc() : $("#dl").click()), canShare: () => canShareFiles,
});
EPE.tools = TOOLS;
$("#tTools").onclick = () => TOOLS.openTools();

// ---- works offline (service worker), opens PDFs from the OS and the share sheet ----
if (!window.EPEApp && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}
async function whenEngine() { while (!Engine) await new Promise((r) => setTimeout(r, 150)); }
if ("launchQueue" in window) {
  window.launchQueue.setConsumer(async (lp) => {
    const h = lp.files && lp.files[0]; if (!h) return;
    await whenEngine(); const f = await h.getFile(); openFile(f);
  });
}
if (new URLSearchParams(location.search).get("shared") === "1" && "caches" in window) {
  (async () => {
    try {
      const c = await caches.open("epe-share"), r = await c.match("/shared-file");
      if (!r) return;
      const name = decodeURIComponent(r.headers.get("x-name") || "shared.pdf"), type = r.headers.get("content-type") || "";
      const bytes = new Uint8Array(await r.arrayBuffer());
      await c.delete("/shared-file");
      history.replaceState(null, "", location.pathname);
      await whenEngine();
      if (/^image\//.test(type)) TOOLS.imagesToPdf([new File([bytes], name, { type })]);
      else openBytes(bytes, name);
    } catch (_) {}
  })();
}
