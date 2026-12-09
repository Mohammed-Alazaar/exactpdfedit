// tools.js — the "Tools" panel of the editor: page tools, find & replace, page numbers,
// watermark, stamps, and more. Everything runs in the browser; nothing is uploaded.
// app.js calls installTools(api) once; api gives access to the open document and helpers.

export function installTools(api) {
  const { t, toast, el, $ } = api;
  const dlg = el("dialog", { className: "dlg tools-dlg", id: "tools", "aria-labelledby": "toolsH" });
  document.body.append(dlg);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => api.afterTool && api.afterTool());

  // ---------- the list of tools, grouped ----------
  const I = {
    pages: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    merge: "M6 3v6a6 6 0 006 6h6M14 11l4 4-4 4M6 21v-3",
    split: "M6 3v18M18 3v18M10 8l-4 4 4 4M14 8l4 4-4 4",
    find: "M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5",
    num: "M5 4h14v16H5zM9 16h6M12 13V8l-2 1",
    water: "M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z",
    stamp: "M9 3h6v5l3 4H6l3-4zM4 15h16v3H4zM6 21h12",
    sign: "M3 17c3 0 4-9 6-9s0 9 2 9 2-4 4-4 1 3 3 3 2-1 3-1M3 21h18",
    image: "M3 5h18v14H3zM8 11a2 2 0 100-4 2 2 0 000 4zM21 16l-5-5-9 8",
  };
  const ico = (d) => `<svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const tools = [];
  api.addTool = (tool) => { tools.push(tool); };
  const GROUPS = [["pages", "Pages"], ["edit", "Edit and mark up"], ["secure", "Protect and export"], ["create", "Create and convert"]];

  function hub() {
    dlg.textContent = "";
    dlg.append(head(t("Tools"), null));
    const body = el("div", { className: "dlg-b tl-hub" });
    for (const [g, name] of GROUPS) {
      const items = tools.filter((x) => x.group === g);
      if (!items.length) continue;
      body.append(el("h3", {}, t(name)));
      const grid = el("div", { className: "tl-grid" });
      for (const x of items) {
        const b = el("button", { type: "button", className: "tl-card", onclick: () => open(x.id) });
        b.innerHTML = ico(x.icon) + "<span><b></b><small></small></span>";
        b.querySelector("b").textContent = t(x.name); b.querySelector("small").textContent = t(x.desc);
        if (x.needsDoc !== false && !api.ed()) b.disabled = true;
        grid.append(b);
      }
      body.append(grid);
    }
    if (!api.ed()) body.prepend(el("p", { className: "muted tl-note" }, t("Open a PDF to use the page and editing tools.")));
    dlg.append(body);
  }
  function head(title, back) {
    const h = el("div", { className: "dlg-h" });
    if (back) h.append(el("button", { type: "button", className: "dlg-x", title: t("All tools"), "aria-label": t("All tools"), onclick: back }, "‹"));
    h.append(el("h2", { id: "toolsH" }, title), el("button", { type: "button", className: "dlg-x", title: t("Close"), "aria-label": t("Close"), onclick: () => dlg.close() }, "×"));
    return h;
  }
  function open(id) {
    const x = tools.find((k) => k.id === id);
    if (!x) return;
    if (x.action) { dlg.close(); x.action(); return; }
    if (x.needsDoc !== false && !api.ed()) { toast(t("Open a PDF first.")); return; }
    dlg.textContent = "";
    dlg.append(head(t(x.name), () => hub()));
    const body = el("div", { className: "dlg-b" });
    dlg.append(body);
    dlg.dataset.tool = id;
    if (!dlg.open) dlg.showModal();
    x.render(body, () => dlg.close());
  }
  api.openTools = (id) => { if (id) { open(id); return; } hub(); dlg.dataset.tool = ""; dlg.showModal(); };

  // small form helpers
  const field = (label, input, hint) => el("label", { className: "tl-f" }, el("span", {}, label), input, hint ? el("small", { className: "muted" }, hint) : null);
  const row = (...k) => el("div", { className: "tl-row" }, ...k);
  const foot = (...k) => el("div", { className: "dlg-foot" }, el("span", { className: "grow" }), ...k);
  const button = (label, fn, primary) => el("button", { type: "button", className: primary ? "primary" : "", onclick: fn }, label);
  const hexToRgb = (h) => [1, 3, 5].map((k) => parseInt(h.substr(k, 2), 16) / 255);
  const pageList = (s, n) => { // "1-3, 5" -> [0,1,2,4]
    const out = [];
    for (const part of String(s).split(/[,;\s]+/).filter(Boolean)) {
      const m = /^(\d+)?\s*-\s*(\d+)?$/.exec(part) || /^(\d+)$/.exec(part);
      if (!m) throw new Error(t("Can't read the page list “{s}”.", { s: part }));
      let a, b;
      if (m.length === 2) a = b = +m[1]; else { a = m[1] ? +m[1] : 1; b = m[2] ? +m[2] : n; }
      if (a < 1 || b > n || a > b) throw new Error(t("Pages must be between 1 and {n}.", { n }));
      for (let k = a; k <= b; k++) out.push(k - 1);
    }
    return out;
  };
  api.pageList = pageList;
  const download = (bytes, name, type = "application/pdf") => {
    const url = URL.createObjectURL(new Blob([bytes], { type }));
    const a = document.createElement("a"); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };
  api.download = download;
  const base = () => api.fileName().replace(/\.pdf$/i, "");

  // ---------- Organize pages: reorder, rotate, delete, extract ----------
  tools.push({ id: "organize", group: "pages", icon: I.pages, name: "Organize pages", desc: "Reorder, rotate, delete or extract pages",
    render(body, close) {
      const ed = api.ed(), n = ed.pageCount();
      let order = [...Array(n).keys()].map((i) => ({ i, rot: 0, sel: false }));
      const grid = el("div", { className: "tl-thumbs" });
      const thumbs = new Map();
      const thumb = (i) => {
        if (thumbs.has(i)) return thumbs.get(i);
        const s = ed.pageSize(i), sc = 150 / Math.max(s.w, s.h);
        const r = ed.render(i, sc);
        const url = URL.createObjectURL(new Blob([r.png.slice()], { type: "image/png" }));
        thumbs.set(i, url); return url;
      };
      let dragFrom = null;
      const draw = () => {
        grid.textContent = "";
        order.forEach((o, k) => {
          const img = el("img", { alt: t("Page {n}", { n: o.i + 1 }), src: thumb(o.i), draggable: false });
          img.style.transform = `rotate(${o.rot}deg)`;
          const card = el("div", { className: "tl-th" + (o.sel ? " on" : ""), draggable: true, title: t("Drag to reorder") },
            el("div", { className: "tl-pv", onclick: () => { o.sel = !o.sel; draw(); } }, img),
            el("div", { className: "tl-bar" },
              el("span", {}, String(k + 1)),
              tb("↺", t("Rotate left"), () => { o.rot = (o.rot + 270) % 360; draw(); }),
              tb("↻", t("Rotate right"), () => { o.rot = (o.rot + 90) % 360; draw(); }),
              tb("‹", t("Move earlier"), () => { if (k > 0) { [order[k - 1], order[k]] = [order[k], order[k - 1]]; draw(); } }),
              tb("›", t("Move later"), () => { if (k < order.length - 1) { [order[k + 1], order[k]] = [order[k], order[k + 1]]; draw(); } }),
              tb("×", t("Remove page"), () => { if (order.length < 2) { toast(t("A PDF needs at least one page.")); return; } order.splice(k, 1); draw(); }, "danger")));
          card.addEventListener("dragstart", (e) => { dragFrom = k; e.dataTransfer.effectAllowed = "move"; card.classList.add("drag"); });
          card.addEventListener("dragend", () => card.classList.remove("drag"));
          card.addEventListener("dragover", (e) => { e.preventDefault(); card.classList.add("over"); });
          card.addEventListener("dragleave", () => card.classList.remove("over"));
          card.addEventListener("drop", (e) => { e.preventDefault(); card.classList.remove("over"); if (dragFrom === null || dragFrom === k) return; const [m] = order.splice(dragFrom, 1); order.splice(k, 0, m); dragFrom = null; draw(); });
          grid.append(card);
        });
        selInfo.textContent = order.some((o) => o.sel) ? t("{n} selected", { n: order.filter((o) => o.sel).length }) : t("Click pages to select them.");
      };
      const tb = (s, title, fn, cls) => el("button", { type: "button", title, "aria-label": title, className: cls || "", onclick: (e) => { e.stopPropagation(); fn(); } }, s);
      const selInfo = el("span", { className: "muted" });
      body.append(el("p", { className: "muted tl-lead" }, t("Drag pages to reorder them (or use the arrows). Changes apply when you press Apply, and Undo brings everything back.")), grid,
        row(selInfo, el("span", { className: "grow" }),
          button(t("Select all"), () => { const all = order.every((o) => o.sel); order.forEach((o) => (o.sel = !all)); draw(); }),
          button(t("Rotate selected"), () => { order.forEach((o) => { if (o.sel) o.rot = (o.rot + 90) % 360; }); draw(); }),
          button(t("Remove selected"), () => { const left = order.filter((o) => !o.sel); if (!left.length) { toast(t("A PDF needs at least one page.")); return; } order = left; draw(); }),
          button(t("Extract selected as new PDF"), () => {
            const pick = order.filter((o) => o.sel); if (!pick.length) { toast(t("Select the pages to extract first.")); return; }
            download(api.extractPages(pick.map((o) => ({ i: o.i, rot: o.rot }))), `${base()}-pages.pdf`); toast(t("Downloaded {n} pages as a new PDF.", { n: pick.length }));
          })),
        foot(button(t("Cancel"), close), button(t("Apply"), () => {
          const same = order.length === n && order.every((o, k) => o.i === k && !o.rot);
          if (same) { close(); return; }
          api.pageOp("Organize pages", () => api.organize(order.map((o) => ({ i: o.i, rot: o.rot }))), t("Pages updated. Undo brings back the old order."), 0);
          close();
        }, true)));
      draw();
      body.closest("dialog").addEventListener("close", () => thumbs.forEach((u) => URL.revokeObjectURL(u)), { once: true });
    } });

  // ---------- Merge ----------
  tools.push({ id: "merge", group: "pages", icon: I.merge, name: "Merge PDFs", desc: "Add pages from other PDFs to this one",
    render(body, close) {
      const ed = api.ed();
      let files = [];
      const list = el("ol", { className: "tl-files" });
      const where = el("select", {}, el("option", { value: "end" }, t("At the end")), el("option", { value: "start" }, t("At the start")), el("option", { value: "after" }, t("After the page I'm viewing")));
      const inp = el("input", { type: "file", accept: "application/pdf,.pdf", multiple: true, hidden: true, onchange: async (e) => {
        for (const f of e.target.files) files.push({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) });
        e.target.value = ""; draw();
      } });
      const draw = () => {
        list.textContent = "";
        files.forEach((f, k) => list.append(el("li", {}, el("span", {}, f.name),
          el("button", { type: "button", title: t("Move earlier"), onclick: () => { if (k) { [files[k - 1], files[k]] = [files[k], files[k - 1]]; draw(); } } }, "↑"),
          el("button", { type: "button", title: t("Remove"), onclick: () => { files.splice(k, 1); draw(); } }, "×"))));
        go.disabled = !files.length;
      };
      const go = button(t("Merge"), () => {
        let at = where.value === "end" ? ed.pageCount() : where.value === "start" ? 0 : api.currentPage() + 1;
        const first = at;
        api.pageOp("Merge PDFs", () => { for (const f of files) at = api.mergeFrom(f.bytes, at); return first; }, t("Added {n} file(s). Undo removes them again.", { n: files.length }), (k) => k);
        close();
      }, true);
      body.append(el("p", { className: "muted tl-lead" }, t("Pick one or more PDFs. Their pages are added to the file you're editing, in this order.")),
        el("label", { className: "btn bordered tl-pick" }, t("Choose PDFs…"), inp), list, field(t("Where"), where),
        foot(button(t("Cancel"), close), go));
      draw();
    } });

  // ---------- Split ----------
  tools.push({ id: "split", group: "pages", icon: I.split, name: "Split PDF", desc: "Save page ranges as separate PDFs",
    render(body, close) {
      const n = api.ed().pageCount();
      const mode = el("select", {}, el("option", { value: "each" }, t("Every page as its own PDF")), el("option", { value: "every" }, t("Every N pages")), el("option", { value: "ranges" }, t("Custom ranges")));
      const N = el("input", { type: "number", min: 1, max: n, value: Math.min(2, n) });
      const R = el("input", { type: "text", placeholder: "1-3, 4-6, 7" });
      const fN = field(t("Pages per file"), N), fR = field(t("Ranges"), R, t("One file per range, separated by commas. Example: 1-3, 4-6, 7"));
      const sync = () => { fN.hidden = mode.value !== "every"; fR.hidden = mode.value !== "ranges"; };
      mode.onchange = sync;
      body.append(el("p", { className: "muted tl-lead" }, t("This PDF has {n} pages. The parts are downloaded together in a ZIP file.", { n })), field(t("Split into"), mode), fN, fR,
        foot(button(t("Cancel"), close), button(t("Split and download"), () => {
          let parts = [];
          try {
            if (mode.value === "each") parts = [...Array(n).keys()].map((i) => [i]);
            else if (mode.value === "every") { const k = Math.max(1, +N.value || 1); for (let i = 0; i < n; i += k) parts.push([...Array(Math.min(k, n - i)).keys()].map((j) => i + j)); }
            else parts = R.value.split(",").map((s) => s.trim()).filter(Boolean).map((s) => pageList(s, n));
          } catch (e) { toast(e.message); return; }
          if (!parts.length) { toast(t("Enter at least one range.")); return; }
          const files = parts.map((p) => ({ name: `${base()}-${p[0] + 1}${p.length > 1 ? "-" + (p[p.length - 1] + 1) : ""}.pdf`, data: api.extractPages(p.map((i) => ({ i, rot: 0 }))) }));
          if (files.length === 1) download(files[0].data, files[0].name); else download(zip(files), `${base()}-split.zip`, "application/zip");
          toast(t("Downloaded {n} PDF(s).", { n: files.length })); close();
        }, true)));
      sync();
    } });

  // ---------- Find & replace ----------
  tools.push({ id: "find", group: "edit", icon: I.find, name: "Find and replace", desc: "Change a word or number everywhere at once",
    render(body, close) {
      const F = el("input", { type: "search", placeholder: t("Find"), "aria-label": t("Find") });
      const Rp = el("input", { type: "text", placeholder: t("Replace with"), "aria-label": t("Replace with") });
      const mc = el("input", { type: "checkbox" }), ww = el("input", { type: "checkbox" });
      const info = el("p", { className: "muted tl-info" });
      let hits = [], cur = -1;
      const rx = () => { const q = F.value; if (!q) return null; const e = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); return new RegExp(ww.checked ? `(?<![\\p{L}\\p{N}])${e}(?![\\p{L}\\p{N}])` : e, mc.checked ? "gu" : "giu"); };
      const search = () => {
        const r = rx(); hits = []; cur = -1; api.clearHits();
        if (!r) { info.textContent = ""; return; }
        hits = api.findRuns(r);
        const count = hits.reduce((a, h) => a + h.count, 0);
        info.textContent = count ? t("{n} found on {p} page(s).", { n: count, p: new Set(hits.map((h) => h.page)).size }) : t("Not found.");
        api.showHits(hits);
      };
      let tm = 0;
      F.oninput = () => { clearTimeout(tm); tm = setTimeout(search, 200); };
      mc.onchange = ww.onchange = search;
      const step = (d) => { if (!hits.length) return; cur = (cur + d + hits.length) % hits.length; api.jumpToHit(hits[cur]); info.textContent = t("{a} of {b} lines", { a: cur + 1, b: hits.length }); };
      F.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); step(e.shiftKey ? -1 : 1); } });
      body.append(row(F, button("↑", () => step(-1)), button("↓", () => step(1))), Rp,
        row(el("label", { className: "chk" }, mc, " " + t("Match case")), el("label", { className: "chk" }, ww, " " + t("Whole words"))), info,
        el("p", { className: "muted small" }, t("Replacing keeps each line's font, size and colour. If the file's font doesn't have a letter you type, that line uses a similar font.")),
        foot(button(t("Close"), close),
          button(t("Replace in this line"), async () => { if (cur < 0) step(1); if (cur < 0) return; await api.replaceInRuns([hits[cur]], rx(), Rp.value); search(); }),
          button(t("Replace all"), async () => { if (!hits.length) { search(); if (!hits.length) return; } const r = await api.replaceInRuns(hits, rx(), Rp.value); if (r) close(); }, true)));
      setTimeout(() => { F.value = api.selectedText() || F.value; F.focus(); F.select(); if (F.value) search(); }, 30);
      body.closest("dialog").addEventListener("close", () => api.clearHits(), { once: true });
    } });

  // ---------- Page numbers ----------
  tools.push({ id: "numbers", group: "pages", icon: I.num, name: "Page numbers", desc: "Number every page in one click",
    render(body, close) {
      const n = api.ed().pageCount();
      const pos = el("select", {}, ...[["bc", "Bottom centre"], ["br", "Bottom right"], ["bl", "Bottom left"], ["tc", "Top centre"], ["tr", "Top right"], ["tl", "Top left"]].map(([v, l]) => el("option", { value: v }, t(l))));
      const fmt = el("select", {}, ...[["{n}", "1"], [t("Page") + " {n}", t("Page") + " 1"], [t("Page") + " {n} / {total}", t("Page") + " 1 / " + n], ["{n} / {total}", "1 / " + n], ["- {n} -", "- 1 -"]].map(([v, l]) => el("option", { value: v }, l)));
      const start = el("input", { type: "number", min: 0, value: 1 });
      const size = el("input", { type: "number", min: 6, max: 48, value: 10 });
      const col = el("input", { type: "color", value: "#333333" });
      const margin = el("input", { type: "number", min: 6, max: 120, value: 28 });
      const skip = el("input", { type: "checkbox" });
      const range = el("input", { type: "text", placeholder: t("All pages") });
      body.append(el("div", { className: "tl-two" }, field(t("Position"), pos), field(t("Format"), fmt), field(t("Start at"), start), field(t("Size (pt)"), size), field(t("Colour"), col), field(t("Distance from edge (pt)"), margin)),
        field(t("Pages"), range, t("Leave empty for all pages, or e.g. 2-{n}", { n })), el("label", { className: "chk" }, skip, " " + t("Skip the first page (cover)")),
        el("p", { className: "muted small" }, t("Numbers are added as text boxes, so you can still click one to change or delete it.")),
        foot(button(t("Cancel"), close), button(t("Add page numbers"), async () => {
          let list;
          try { list = range.value.trim() ? pageList(range.value, n) : [...Array(n).keys()]; } catch (e) { toast(e.message); return; }
          if (skip.checked) list = list.filter((i) => i !== 0);
          try { await api.ensureText(fmt.value); } catch (e) { toast(e.message || String(e)); return; }
          const o = { pos: pos.value, fmt: fmt.value, start: +start.value || 0, size: +size.value || 10, color: hexToRgb(col.value), margin: +margin.value || 28, total: n };
          api.pageOp("Page numbers", () => api.addPageNumbers(list, o), t("Page numbers added to {n} page(s).", { n: list.length }));
          close();
        }, true)));
    } });

  // ---------- Watermark ----------
  tools.push({ id: "watermark", group: "pages", icon: I.water, name: "Watermark", desc: "Put a text across every page",
    render(body, close) {
      const n = api.ed().pageCount();
      const txt = el("input", { type: "text", value: t("CONFIDENTIAL") });
      const col = el("input", { type: "color", value: "#d33a2c" });
      const op = el("input", { type: "range", min: 5, max: 100, value: 20 });
      const ang = el("select", {}, el("option", { value: 45 }, t("Diagonal")), el("option", { value: 0 }, t("Horizontal")), el("option", { value: -45 }, t("Diagonal (other way)")));
      const sz = el("select", {}, el("option", { value: 0.7 }, t("Large")), el("option", { value: 0.45 }, t("Medium")), el("option", { value: 0.25 }, t("Small")));
      const layer = el("select", {}, el("option", { value: "front" }, t("Over the content")), el("option", { value: "back" }, t("Behind the content")));
      const range = el("input", { type: "text", placeholder: t("All pages") });
      const pv = el("canvas", { className: "tl-wm" });
      const draw = () => {
        const c = api.textImage(txt.value || " ", col.value, 64);
        pv.width = 300; pv.height = 200; const x = pv.getContext("2d");
        x.fillStyle = "#fff"; x.fillRect(0, 0, 300, 200); x.fillStyle = "#ddd"; for (let y = 24; y < 190; y += 14) x.fillRect(30, y, 240 - (y % 5) * 9, 5);
        x.save(); x.globalAlpha = +op.value / 100; x.translate(150, 100); x.rotate(-(+ang.value) * Math.PI / 180);
        const w = 300 * (+sz.value) * 1.2, h = w * c.height / c.width; x.drawImage(c, -w / 2, -h / 2, w, h); x.restore();
      };
      [txt, col, op, ang, sz].forEach((k) => (k.oninput = k.onchange = draw));
      body.append(el("div", { className: "tl-split" }, el("div", {}, field(t("Text"), txt), el("div", { className: "tl-two" }, field(t("Colour"), col), field(t("Angle"), ang), field(t("Size"), sz), field(t("Layer"), layer)), field(t("Opacity"), op), field(t("Pages"), range)), pv),
        el("p", { className: "muted small" }, t("Any language works. The watermark is added as a see-through picture; click it on a page to move, resize or delete it.")),
        foot(button(t("Cancel"), close), button(t("Add watermark"), () => {
          let list;
          try { list = range.value.trim() ? pageList(range.value, n) : [...Array(n).keys()]; } catch (e) { toast(e.message); return; }
          if (!txt.value.trim()) { toast(t("Type the watermark text first.")); return; }
          const c = api.textImage(txt.value.trim(), col.value, 160);
          c.toBlob(async (b) => {
            const png = new Uint8Array(await b.arrayBuffer());
            api.pageOp("Watermark", () => api.addWatermark(list, png, c.width / c.height, { scale: +sz.value, angle: +ang.value, opacity: +op.value / 100, layer: layer.value }), t("Watermark added to {n} page(s).", { n: list.length }));
            close();
          }, "image/png");
        }, true)));
      draw();
    } });

  // ---------- Stamps ----------
  const STAMPS = [["APPROVED", "#1f8a4c"], ["PAID", "#1f8a4c"], ["RECEIVED", "#1a56b8"], ["REVIEWED", "#1a56b8"], ["DRAFT", "#6b6e74"], ["COPY", "#6b6e74"], ["CONFIDENTIAL", "#c62828"], ["REJECTED", "#c62828"], ["URGENT", "#c62828"]];
  tools.push({ id: "stamp", group: "edit", icon: I.stamp, name: "Stamps", desc: "Approved, Paid, Draft… with today's date",
    render(body, close) {
      const withDate = el("input", { type: "checkbox", checked: true });
      const custom = el("input", { type: "text", placeholder: t("Your own stamp text") });
      const ccol = el("input", { type: "color", value: "#1a56b8" });
      const grid = el("div", { className: "tl-stamps" });
      const today = () => new Date().toLocaleDateString(document.documentElement.lang || undefined, { year: "numeric", month: "short", day: "numeric" });
      const make = (word, color) => api.stampImage(word, color, withDate.checked ? today() : "");
      const draw = () => {
        grid.textContent = "";
        for (const [w, c] of STAMPS) {
          const word = t(w);
          const cv = make(word, c);
          const b = el("button", { type: "button", title: word, onclick: () => use(cv, word) });
          const img = el("img", { alt: word, src: cv.toDataURL() }); b.append(img); grid.append(b);
        }
      };
      const use = (cv, word) => cv.toBlob((blob) => { close(); api.startImage(new File([blob], `stamp-${word}.png`, { type: "image/png" })); }, "image/png");
      withDate.onchange = draw;
      body.append(el("p", { className: "muted tl-lead" }, t("Pick a stamp, then click or drag on the page where it goes.")), grid,
        row(custom, ccol, button(t("Use"), () => { if (!custom.value.trim()) { custom.focus(); return; } use(make(custom.value.trim().toUpperCase(), ccol.value), custom.value.trim()); })),
        el("label", { className: "chk" }, withDate, " " + t("Add today's date")));
      draw();
    } });

  // ---------- links to the existing tools ----------
  tools.push({ id: "addpage", group: "pages", icon: "M14 3H6v18h12V7zM14 3v4h4M12 11v6M9 14h6", name: "Add blank page", desc: "After the page you're viewing", action: () => $("#tPage").click() });
  tools.push({ id: "sign", group: "edit", icon: I.sign, name: "Sign", desc: "Draw, type or upload your signature", action: () => $("#tSign").click() });
  tools.push({ id: "addimg", group: "edit", icon: I.image, name: "Add image", desc: "Logo, photo or scan anywhere on a page", action: () => $("#imgfile").click() });

  // ---------- tiny ZIP writer (stored, no compression: PDFs are already compressed) ----------
  function zip(files) {
    const enc = new TextEncoder(), chunks = [], central = [];
    let off = 0;
    const crcT = (() => { const tb = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; tb[n] = c >>> 0; } return tb; })();
    const crc32 = (d) => { let c = 0xffffffff; for (let i = 0; i < d.length; i++) c = crcT[(c ^ d[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
    for (const f of files) {
      const name = enc.encode(f.name), d = f.data, crc = crc32(d);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint32(14, crc, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, name.length, true);
      chunks.push(new Uint8Array(h.buffer), name, d);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
      c.setUint32(16, crc, true); c.setUint32(20, d.length, true); c.setUint32(24, d.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
      central.push(new Uint8Array(c.buffer), name);
      off += 30 + name.length + d.length;
    }
    const csize = central.reduce((a, b) => a + b.length, 0);
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csize, true); e.setUint32(16, off, true);
    const all = [...chunks, ...central, new Uint8Array(e.buffer)];
    const out = new Uint8Array(all.reduce((a, b) => a + b.length, 0)); let o = 0;
    for (const a of all) { out.set(a, o); o += a.length; }
    return out;
  }
  api.zip = zip;
  return api;
}
