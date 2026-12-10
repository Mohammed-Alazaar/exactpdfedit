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
  const GROUPS = [["pages", "Pages"], ["edit", "Edit and mark up"], ["review", "Check before you send"], ["secure", "Protect and export"], ["create", "Create and convert"]];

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
  api.has = (id) => tools.some((x) => x.id === id);
  api.noDoc = (id) => tools.some((x) => x.id === id && x.needsDoc === false);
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

  // ---------- Fill in a form ----------
  tools.push({ id: "forms", group: "edit", icon: "M4 4h16v16H4zM7 8h6M7 12h10M7 16h4M15 15l2 2 3-4", name: "Fill in a form", desc: "Type into the PDF's own form fields",
    render(body, close) {
      const list = api.formFields();
      if (!list.length) {
        body.append(el("p", {}, t("This PDF has no fillable form fields.")),
          el("p", { className: "muted" }, t("You can still fill it in: choose Add text and click where you want to type.")),
          foot(button(t("Close"), close), button(t("Add text"), () => { close(); $("#tText").click(); }, true)));
        return;
      }
      body.append(el("p", { className: "muted" }, t("You can also type straight into the fields on the page. Each change can be undone.")));
      const wrap = el("div", { className: "tl-form" });
      let lastPage = -1;
      for (const f of list) {
        if (f.page !== lastPage) { lastPage = f.page; wrap.append(el("h4", {}, t("Page {n}", { n: f.page + 1 }))); }
        const label = f.label || f.name || t("Field");
        let inp;
        if (f.type === "text") { inp = el(f.multiline ? "textarea" : "input", { type: "text", value: f.value || "", rows: 3 }); inp.onchange = () => api.fillField(f.page, f.k, inp.value); }
        else if (f.type === "choice") { inp = el("select", {}, el("option", { value: "" }, ""), ...(f.options || []).map((o) => el("option", { value: o, selected: o === f.value }, o))); inp.onchange = () => api.fillField(f.page, f.k, inp.value); }
        else { inp = el("input", { type: f.type === "radio" ? "radio" : "checkbox", checked: f.checked, name: f.type === "radio" ? "r-" + f.name : undefined }); inp.onchange = () => api.fillField(f.page, f.k, inp.checked); }
        const go = el("button", { type: "button", className: "lnk", title: t("Show on the page"), onclick: () => { close(); api.goPage(f.page); } }, "↗");
        wrap.append(f.type === "checkbox" || f.type === "radio" ? el("label", { className: "chk tl-fr" }, inp, " " + label, go) : el("label", { className: "tl-f tl-fr" }, el("span", {}, label, go), inp));
      }
      body.append(wrap, foot(button(t("Done"), close, true)));
    } });

  // ---------- Highlights and comments ----------
  const ANN = { Highlight: "Highlight", Underline: "Underline", StrikeOut: "Strike out", Squiggly: "Underline", Text: "Comment", FreeText: "Text note", Ink: "Drawing", Square: "Shape", Circle: "Shape", Line: "Line", Stamp: "Stamp" };
  tools.push({ id: "comments", group: "edit", icon: "M15 4l5 5-9 9H6v-5zM4 21h9", name: "Highlight and comment", desc: "Mark text and leave notes others can read",
    render(body, close) {
      const has = api.hasSelection();
      const mark = (type) => { close(); api.markSelection(type); };
      body.append(el("p", { className: "muted" }, has ? t("Mark the text you selected:") : t("Select some text first (click a line, or drag a box around several), then come back here. On a computer you can also right-click text.")),
        row(...[["Highlight", "Highlight"], ["Underline", "Underline"], ["StrikeOut", "Strike out"]].map(([k, n]) => { const b = button(t(n), () => mark(k)); b.disabled = !has; return b; })),
        el("p", { className: "muted small" }, t("To add a comment, right-click the page where it should go and choose Add comment.")));
      const box = el("div", { className: "tl-ann" });
      const draw = () => {
        box.textContent = "";
        const list = api.listAnnots();
        box.append(el("h4", {}, t("In this PDF ({n})", { n: list.length })));
        if (!list.length) { box.append(el("p", { className: "muted" }, t("No highlights or comments yet."))); return; }
        const perPage = new Map();
        for (const a of list) {
          const idx = perPage.get(a.page) || 0; perPage.set(a.page, idx + 1);
          box.append(el("div", { className: "tl-ar" },
            el("span", {}, el("b", {}, t(ANN[a.type] || a.type)), " · " + t("Page {n}", { n: a.page + 1 }) + (a.contents ? " · “" + (a.contents.length > 60 ? a.contents.slice(0, 59) + "…" : a.contents) + "”" : "")),
            button(t("Show"), () => { close(); api.goPage(a.page); }),
            button(t("Delete"), async () => { await api.deleteAnnot(a.page, idx); draw(); })));
        }
      };
      draw();
      body.append(box, foot(button(t("Close"), close)));
    } });

  // ---------- Compare with the original ----------
  tools.push({ id: "compare", group: "review", icon: "M4 4h7v16H4zM13 4h7v16h-7zM8 9v6M16 10h2", name: "Compare with original", desc: "Your edits next to the file as you opened it",
    render(body, close) {
      let i = api.currentPage();
      const n = api.pageCount(), on = api.originalPages();
      const lab = el("span", { className: "muted" });
      const L = el("figure", { className: "cmp-f" }), R = el("figure", { className: "cmp-f" });
      const urls = [];
      const show = async () => {
        lab.textContent = t("Page {a} of {b}", { a: i + 1, b: n });
        const w = Math.min(360, (body.clientWidth || 700) / 2 - 20), sz = api.ed().pageSize(i), sc = Math.max(0.3, (w * (window.devicePixelRatio || 1)) / sz.w);
        const a = api.renderOriginal(i, sc), b = api.render(i, sc);
        L.textContent = ""; R.textContent = "";
        const img = async (r, f) => { if (!r) { f.append(el("p", { className: "muted" }, t("This page is new."))); return; } const u = await api.pngURL(r.png); urls.push(u); f.append(el("img", { src: u, alt: "" })); };
        await img(a, L); await img(b, R);
        L.append(el("figcaption", {}, t("Original"))); R.append(el("figcaption", {}, t("With your edits")));
      };
      body.append(row(button("‹", () => { if (i > 0) { i--; show(); } }), lab, button("›", () => { if (i < n - 1) { i++; show(); } })),
        ...(n !== on ? [el("p", { className: "muted small" }, t("Pages were added, removed or moved, so page numbers may not line up."))] : []),
        el("div", { className: "cmp" }, L, R), foot(button(t("Close"), close)));
      setTimeout(show, 20);
      body.closest("dialog").addEventListener("close", () => urls.forEach((u) => URL.revokeObjectURL(u)), { once: true });
    } });

  // ---------- Preview the file you'll download ----------
  tools.push({ id: "preview", group: "review", icon: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z", name: "Preview", desc: "See the finished PDF exactly as it will download",
    render(body, close) {
      const list = el("div", { className: "pv" });
      const note = el("p", { className: "muted" }, t("Building the PDF…"));
      body.append(note, list, foot(button(t("Back to editing"), close), button(t("Download"), () => { close(); api.downloadEdited(); }, true)));
      const urls = [];
      body.closest("dialog").addEventListener("close", () => urls.forEach((u) => URL.revokeObjectURL(u)), { once: true });
      setTimeout(async () => {
        let doc;
        try { const m = api.mupdf(); doc = new m.PDFDocument(api.buildBytes()); } catch (e) { note.textContent = t("That didn't work: {err}", { err: e.message || e }); return; }
        const n = doc.countPages(), max = Math.min(n, 60);
        note.textContent = n > max ? t("Showing the first {a} of {b} pages.", { a: max, b: n }) : t("{n} page(s). This is the file you'll get.", { n });
        for (let k = 0; k < max; k++) {
          if (!body.isConnected) break;
          const pg = doc.loadPage(k), b = pg.getBounds(), sc = Math.min(2, (620 * (window.devicePixelRatio || 1)) / (b[2] - b[0]));
          const pix = pg.toPixmap([sc, 0, 0, sc, 0, 0], api.mupdf().ColorSpace.DeviceRGB, false, true);
          const u = await api.pngURL(pix.asPNG()); urls.push(u);
          list.append(el("figure", {}, el("img", { src: u, alt: t("Page {n}", { n: k + 1 }) }), el("figcaption", {}, String(k + 1))));
          try { pix.destroy(); pg.destroy(); } catch (_) {}
          await new Promise((r) => setTimeout(r, 0));
        }
        try { doc.destroy(); } catch (_) {}
      }, 30);
    } });

  // ---------- Document info and hidden data ----------
  tools.push({ id: "info", group: "review", icon: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 11v6M12 7h.01", name: "Document info and hidden data", desc: "See or remove author, app and dates stored in the file",
    render(body, close) {
      const draw = () => {
        body.textContent = "";
        const { info, xmp } = api.getInfo();
        const ed = {};
        for (const k of ["Title", "Author", "Subject", "Keywords"]) {
          const inp = el("input", { type: "text", value: info[k] || "" }); ed[k] = inp;
          body.append(field(t(k), inp));
        }
        const fmt = (v) => { const m = /^D:(\d{4})(\d{2})?(\d{2})?(\d{2})?(\d{2})?/.exec(v || ""); return m ? `${m[1]}-${m[2] || "01"}-${m[3] || "01"}${m[4] ? ` ${m[4]}:${m[5] || "00"}` : ""}` : v || "—"; };
        const ro = [[t("Made with"), info.Creator], [t("PDF made by"), info.Producer], [t("Created"), fmt(info.CreationDate)], [t("Changed"), fmt(info.ModDate)]];
        body.append(el("dl", { className: "tl-dl" }, ...ro.flatMap(([a, b]) => [el("dt", {}, a), el("dd", {}, b || "—")])),
          ...(xmp ? [el("p", { className: "muted small" }, t("This file also carries an XMP metadata block (more hidden info)."))] : []),
          el("p", { className: "muted small" }, t("PDFs often keep the author's name, the app and the dates. Remove them before sharing if you'd rather not show them.")),
          foot(button(t("Remove all hidden info"), () => { if (api.metaOp("Remove hidden data", () => api.clearInfo(), t("Hidden info removed. Undo brings it back."))) draw(); }),
            button(t("Save info"), () => { const f = {}; for (const k in ed) f[k] = ed[k].value.trim(); if (api.metaOp("Edit document info", () => api.setInfo(f), t("Document info saved."))) close(); }, true)));
      };
      draw();
    } });

  // ---------- Password ----------
  tools.push({ id: "password", group: "secure", icon: "M6 11h12v10H6zM8 11V7a4 4 0 018 0v4", name: "Password protect", desc: "Only people with the password can open it",
    action: () => { if (!api.ed()) { toast(t("Open a PDF first.")); return; } api.downloadEdited({ password: "" }); } });
  tools.push({ id: "strip", group: "secure", icon: "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14", name: "Remove hidden info", desc: "Download without author, app and dates",
    action: () => { if (!api.ed()) { toast(t("Open a PDF first.")); return; } api.downloadEdited({ strip: true }); } });

  // ---------- Images to PDF ----------
  async function imageBytes(f) {
    // re-encode through a canvas: turns any picture the browser can show into JPEG/PNG and applies phone rotation
    const bmp = await createImageBitmap(f, { imageOrientation: "from-image" });
    const c = document.createElement("canvas"); c.width = bmp.width; c.height = bmp.height;
    const png = /png|gif|svg/i.test(f.type);
    const ctx = c.getContext("2d"); if (!png) { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); }
    ctx.drawImage(bmp, 0, 0);
    const blob = await new Promise((r) => c.toBlob(r, png ? "image/png" : "image/jpeg", 0.92));
    return { data: new Uint8Array(await blob.arrayBuffer()), w: bmp.width, h: bmp.height };
  }
  async function buildImagesPdf(files, size) {
    const m = api.mupdf(), doc = new m.PDFDocument();
    for (const f of files) {
      const im = await imageBytes(f), img = new m.Image(im.data);
      let pw, ph;
      const iw = im.w * 0.75, ih = im.h * 0.75; // 96 dpi
      if (size === "fit") { pw = iw; ph = ih; } else { const A4 = [595.28, 841.89]; [pw, ph] = iw > ih ? [A4[1], A4[0]] : A4; }
      const mg = size === "fit" ? 0 : 28, s = Math.min((pw - 2 * mg) / iw, (ph - 2 * mg) / ih, size === "fit" ? 1 : 2);
      const w = iw * s, h = ih * s, x = (pw - w) / 2, y = (ph - h) / 2;
      const res = doc.newDictionary(), xo = doc.newDictionary();
      xo.put("Im0", doc.addImage(img)); res.put("XObject", xo);
      const pg = doc.addPage([0, 0, pw, ph], 0, res, `q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm /Im0 Do Q`);
      doc.insertPage(-1, pg);
    }
    const out = doc.saveToBuffer("garbage=compact,compress").asUint8Array().slice();
    try { doc.destroy(); } catch (_) {}
    return out;
  }
  tools.push({ id: "img2pdf", group: "create", icon: "M3 5h12v14H3zM7 11a2 2 0 100-4 2 2 0 000 4zM15 15l-4-4-8 7M17 9h4M19 7v4", name: "JPG or PNG to PDF", desc: "Turn photos or scans into one PDF", needsDoc: false,
    render(body, close) { imgUI(body, close, []); } });
  function imgUI(body, close, start) {
    let files = start.slice();
    const list = el("ol", { className: "tl-imgs" });
    const inp = el("input", { type: "file", accept: "image/*", multiple: true, hidden: true });
    const size = el("select", {}, el("option", { value: "a4" }, t("A4 pages")), el("option", { value: "fit" }, t("Same size as each picture")));
    const draw = () => {
      list.textContent = "";
      files.forEach((f, k) => {
        const u = URL.createObjectURL(f);
        list.append(el("li", {}, el("img", { src: u, alt: "", onload: () => URL.revokeObjectURL(u) }), el("span", {}, f.name),
          button("↑", () => { if (k) { [files[k - 1], files[k]] = [files[k], files[k - 1]]; draw(); } }),
          button("×", () => { files.splice(k, 1); draw(); })));
      });
      go.disabled = !files.length;
    };
    inp.onchange = () => { files.push(...inp.files); inp.value = ""; draw(); };
    const go = button(api.ed() ? t("Add as pages to this PDF") : t("Make PDF"), async () => {
      go.disabled = true;
      try {
        const bytes = await buildImagesPdf(files, size.value);
        close();
        if (api.ed()) api.pageOp("Add page", () => { const at = api.pageCount(); api.mergeFrom(bytes, at); return at; }, t("{n} picture(s) added as pages.", { n: files.length }), (k) => k);
        else api.openBytes(bytes, (files.length === 1 ? files[0].name.replace(/\.[^.]+$/, "") : "pictures") + ".pdf");
      } catch (e) { go.disabled = false; toast(t("That didn't work: {err}", { err: e.message || e })); }
    }, true);
    body.append(el("p", { className: "muted" }, t("Pick one or more pictures. They stay on your device.")), inp,
      row(button(t("Choose pictures…"), () => inp.click()), field(t("Page size"), size)), list,
      foot(button(t("Cancel"), close), go));
    draw();
    if (!start.length) setTimeout(() => { if (inp.isConnected) inp.click(); }, 50);
  }
  api.imagesToPdf = (files) => { open("img2pdf"); const body = dlg.querySelector(".dlg-b"); body.textContent = ""; imgUI(body, () => dlg.close(), files); };

  // ---------- Black out (true redaction) ----------
  tools.push({ id: "redact", group: "secure", icon: "M3 6h18v4H3zM3 14h11v4H3z", name: "Black out (redact)", desc: "Permanently remove names, numbers or areas",
    render(body, close) {
      const F = el("input", { type: "search", placeholder: t("Word, name or number"), "aria-label": t("Word, name or number") });
      const info = el("p", { className: "muted tl-info" });
      const go = button(t("Black out all"), async () => {
        const n = await api.redactAll(F.value.trim());
        if (n) { toast(t("Blacked out {n} place(s). Undo brings them back until you download.", { n })); close(); } else info.textContent = t("Not found.");
      }, true);
      go.disabled = true;
      let tm = 0;
      F.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { const q = F.value.trim(); const n = q ? api.countMatches(q) : 0; info.textContent = q ? (n ? t("{n} found.", { n }) : t("Not found.")) : ""; go.disabled = !n; }, 250); };
      body.append(el("p", { className: "tl-lead" }, t("Unlike a black rectangle, this removes the text and pictures underneath from the file, so nobody can copy them back.")),
        field(t("Find and black out everywhere"), F), info,
        row(button(t("Draw boxes on the page instead"), () => { close(); api.redactBar(true); })),
        foot(button(t("Cancel"), close), go));
      setTimeout(() => { F.value = api.selectedText() || ""; F.focus(); if (F.value) F.oninput(); }, 30);
    } });

  // ---------- Compress ----------
  const kb = (n) => (n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB");
  tools.push({ id: "compress", group: "secure", icon: "M8 3v5H3M16 3v5h5M8 21v-5H3M16 21v-5h5", name: "Compress PDF", desc: "Make the file smaller for email or upload",
    render(body, close) {
      const lv = el("div", { className: "tl-radio" });
      for (const [v, n, d] of [["light", "Light", "Same quality, cleans up the file"], ["medium", "Balanced", "Pictures at screen quality (recommended)"], ["strong", "Strong", "Smallest file, pictures look softer"]])
        lv.append(el("label", { className: "chk" }, el("input", { type: "radio", name: "cl", value: v, checked: v === "medium" }), el("span", {}, el("b", {}, t(n)), " · " + t(d))));
      const info = el("p", { className: "tl-info" });
      let result = null;
      const dl = button(t("Download"), () => { if (result) { download(result, base() + "-compressed.pdf"); toast(t("Downloaded {name}", { name: base() + "-compressed.pdf" })); close(); } }, true);
      dl.disabled = true;
      const run = button(t("Compress"), async () => {
        run.disabled = true; info.textContent = t("Working…"); await new Promise((r) => setTimeout(r, 30));
        try {
          const before = api.buildBytes().length;
          const r = api.compress(lv.querySelector("input:checked").value);
          result = r.bytes;
          const pct = Math.round((1 - result.length / before) * 100);
          info.textContent = pct > 0 ? t("{a} → {b} ({p}% smaller).", { a: kb(before), b: kb(result.length), p: pct }) : t("This file is already as small as it gets ({a}).", { a: kb(before) });
          dl.disabled = false;
        } catch (e) { info.textContent = t("That didn't work: {err}", { err: e.message || e }); }
        run.disabled = false;
      });
      body.append(el("p", { className: "muted" }, t("Includes your edits. Text stays sharp and searchable; only pictures are made lighter.")), lv, info, foot(button(t("Cancel"), close), run, dl));
    } });

  // ---------- Share ----------
  tools.push({ id: "share", group: "secure", icon: "M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4", name: "Share", desc: "Send to WhatsApp, email or another app",
    action: () => { if (!api.ed()) { toast(t("Open a PDF first.")); return; } if (!api.canShare()) toast(t("Sharing files isn't available in this browser. Download the PDF, then attach it.")); api.share(); } });

  // ---------- PDF to JPG / PNG ----------
  tools.push({ id: "pdf2img", group: "create", icon: "M14 3H6v18h12V7zM14 3v4h4M8 17l3-3 2 2 3-4", name: "PDF to JPG", desc: "Save pages as pictures (JPG or PNG)",
    render(body, close) {
      const n = api.pageCount();
      const P = el("input", { type: "text", placeholder: n > 1 ? t("All pages") : "1" });
      const fmt = el("select", {}, el("option", { value: "jpeg" }, "JPG"), el("option", { value: "png" }, "PNG"));
      const q = el("select", {}, el("option", { value: "150" }, t("Normal (150 dpi)")), el("option", { value: "300" }, t("High (300 dpi)")), el("option", { value: "72" }, t("Small (72 dpi)")));
      const go = button(t("Download"), async () => {
        let list;
        try { list = P.value.trim() ? pageList(P.value, n) : [...Array(n).keys()]; } catch (e) { toast(e.message); return; }
        go.disabled = true;
        const ext = fmt.value === "png" ? "png" : "jpg", sc = +q.value / 72, files = [];
        for (const i of list) { files.push({ name: `${base()}-page-${i + 1}.${ext}`, data: api.renderImage(i, sc, fmt.value, 88) }); await new Promise((r) => setTimeout(r, 0)); }
        if (files.length === 1) download(files[0].data, files[0].name, fmt.value === "png" ? "image/png" : "image/jpeg");
        else download(zip(files), base() + "-pages.zip", "application/zip");
        toast(t("Downloaded {n} picture(s).", { n: files.length }));
        close();
      }, true);
      body.append(el("div", { className: "tl-two" }, field(t("Pages"), P, n > 1 ? t("Leave empty for all pages, or e.g. 2-{n}", { n }) : null), field(t("Format"), fmt)), field(t("Quality"), q),
        el("p", { className: "muted small" }, t("Several pages are downloaded together in a ZIP file.")), foot(button(t("Cancel"), close), go));
    } });

  // ---------- OCR: read the text of scanned pages ----------
  const OCR_LANGS = [["eng", "English"], ["ara", "العربية"], ["tur", "Türkçe"], ["deu", "Deutsch"], ["spa", "Español"], ["fra", "Français"]];
  let tess = null;
  const loadTess = () => tess || (tess = new Promise((res, rej) => { if (window.Tesseract) return res(window.Tesseract); const sc = document.createElement("script"); sc.src = "vendor/tesseract/tesseract.min.js"; sc.onload = () => res(window.Tesseract); sc.onerror = () => { tess = null; rej(new Error("OCR engine")); }; document.head.append(sc); }));
  tools.push({ id: "ocr", group: "create", icon: "M4 7V4h3M17 4h3v3M20 17v3h-3M7 20H4v-3M8 9h8M8 12h8M8 15h5", name: "Recognise text (OCR)", desc: "Read scanned pages and make them searchable",
    render(body, close) {
      const ui = (document.documentElement.lang || "en").slice(0, 2);
      const def = { ar: "ara", tr: "tur", de: "deu", es: "spa", fr: "fra" }[ui] || "eng";
      const L = el("select", {}, ...OCR_LANGS.map(([v, n]) => el("option", { value: v, selected: v === def }, n)));
      const L2 = el("select", {}, el("option", { value: "" }, t("None")), ...OCR_LANGS.map(([v, n]) => el("option", { value: v, selected: def !== "eng" && v === "eng" }, n)));
      const n = api.pageCount(), cur = api.currentPage();
      const P = el("select", {}, el("option", { value: "cur" }, t("This page ({n})", { n: cur + 1 })), ...(n > 1 ? [el("option", { value: "all" }, t("All {n} pages", { n }))] : []));
      const layer = el("input", { type: "checkbox", checked: true });
      const prog = el("progress", { max: 1, value: 0, hidden: true });
      const info = el("p", { className: "muted tl-info" });
      const out = el("textarea", { rows: 9, readOnly: true, hidden: true, className: "tl-ocr" });
      const copy = button(t("Copy text"), () => navigator.clipboard?.writeText(out.value).then(() => toast(t("Text copied."))));
      copy.hidden = true;
      const go = button(t("Recognise"), async () => {
        go.disabled = true; prog.hidden = false; prog.value = 0; info.textContent = t("Loading the text reader (one time, a few MB)…");
        let worker;
        try {
          const T = await loadTess();
          const langs = [L.value, L2.value].filter((v, k, a) => v && a.indexOf(v) === k);
          let pageNo = 0, total = 1;
          worker = await T.createWorker(langs.join("+"), 1, {
            workerPath: new URL("vendor/tesseract/worker.min.js", location.href).href, corePath: new URL("vendor/tesseract/core", location.href).href,
            langPath: new URL("vendor/tesseract/lang", location.href).href, gzip: true,
            logger: (m) => { if (m.status === "recognizing text") prog.value = (pageNo + m.progress) / total; },
          });
          const list = P.value === "all" ? [...Array(n).keys()] : [cur];
          total = list.length;
          const texts = [];
          let added = 0;
          for (const i of list) {
            if (!body.isConnected) break;
            info.textContent = t("Reading page {a} of {b}…", { a: pageNo + 1, b: total });
            const sz = api.pageSize(i), sc = Math.min(3, Math.max(2, 2200 / Math.max(sz.w, sz.h)));
            const png = api.renderImage(i, sc, "png");
            const { data } = await worker.recognize(new Blob([png], { type: "image/png" }), {}, { text: true, blocks: true });
            texts.push((list.length > 1 ? `— ${t("Page {n}", { n: i + 1 })} —\n` : "") + (data.text || "").trim());
            if (layer.checked) {
              const words = [];
              for (const b of data.blocks || []) for (const pa of b.paragraphs || []) for (const ln of pa.lines || []) for (const w of ln.words || []) {
                if (!w.text || !w.text.trim() || w.confidence < 40) continue;
                words.push({ text: w.text, bbox: [w.bbox.x0 / sc + sz.x0, w.bbox.y0 / sc + sz.y0, w.bbox.x1 / sc + sz.x0, w.bbox.y1 / sc + sz.y0] });
              }
              if (words.length) { await api.ocrAdd(i, words); added++; }
            }
            pageNo++; prog.value = pageNo / total;
          }
          out.value = texts.join("\n\n"); out.hidden = false; copy.hidden = false;
          info.textContent = out.value.trim() ? (layer.checked && added ? t("Done. The page can now be searched (Find), and the text copied in any PDF app.") : t("Done.")) : t("No text found on this page.");
        } catch (e) { info.textContent = t("That didn't work: {err}", { err: e.message || e }); }
        finally { try { await worker?.terminate(); } catch (_) {} prog.hidden = true; go.disabled = false; }
      }, true);
      body.append(el("p", { className: "tl-lead" }, t("For scanned pages and photos of documents. Reading happens on your device; the page is never uploaded.")),
        el("div", { className: "tl-two" }, field(t("Language of the text"), L), field(t("Second language"), L2)), field(t("Pages"), P),
        el("label", { className: "chk" }, layer, " " + t("Make the PDF searchable (adds an invisible text layer)")),
        el("p", { className: "muted small" }, t("The invisible layer works for Latin letters. Arabic text is shown below to copy.")),
        prog, info, out, foot(copy, button(t("Close"), close), go));
    } });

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
