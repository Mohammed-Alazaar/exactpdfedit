// engine.js — PDF editing core built on MuPDF.js (WASM).
// Works in the browser and in Node (for tests). Pass the mupdf module in.
//
// Strategy for editing EXISTING text:
//   1. Remove the original glyphs from the page content stream with a
//      redaction that touches text only (no black box, images and vector art
//      are kept). The old text is really gone, not covered by a white box.
//   2. Write the new text at the same baseline, size and colour.
//      - If every new character exists in the original embedded font
//        (we read its ToUnicode map), we reuse that exact font resource,
//        so the result is pixel-identical in style.
//      - Otherwise we fall back to the closest standard font
//        (Helvetica / Times / Courier, with bold/italic) and report it.

export function createEngine(mupdf) {
  const PDFPage = mupdf.PDFPage;

  // ---------- small matrix helpers ----------
  const mul = (m, n) => [
    m[0] * n[0] + m[1] * n[2], m[0] * n[1] + m[1] * n[3],
    m[2] * n[0] + m[3] * n[2], m[2] * n[1] + m[3] * n[3],
    m[4] * n[0] + m[5] * n[2] + n[4], m[4] * n[1] + m[5] * n[3] + n[5],
  ];
  const inv = (m) => {
    const d = m[0] * m[3] - m[1] * m[2];
    return [m[3] / d, -m[1] / d, -m[2] / d, m[0] / d,
      (m[2] * m[5] - m[3] * m[4]) / d, (m[1] * m[4] - m[0] * m[5]) / d];
  };
  const tp = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const n4 = (v) => (Math.round(v * 1000) / 1000).toString();

  // ---------- document wrapper ----------
  class Editor {
    constructor(bytes, password) {
      this.doc = new mupdf.PDFDocument(bytes);
      if (this.doc.needsPassword && this.doc.needsPassword()) {
        if (!password || !this.doc.authenticatePassword(password)) {
          const e = new Error(password ? "Wrong password." : "This PDF is password protected.");
          e.code = password ? "badpassword" : "password";
          throw e;
        }
      }
      this.fontInfoCache = new Map();
      this.counter = 0;
      this.ownFonts = new Set(); // names of fonts this editor added (to keep our lines apart from the file's)
    }
    pageCount() { return this.doc.countPages(); }
    // insert an empty page after page `after` (-1 = at the start), same size as a neighbour
    addBlankPage(after) {
      const ref = this.pageSize(Math.max(0, Math.min(this.pageCount() - 1, after)));
      const res = this.doc.newDictionary();
      const obj = this.doc.addPage([0, 0, ref.w, ref.h], 0, res, "");
      this.doc.insertPage(after + 1, obj);
      return after + 1;
    }
    deletePage(i) {
      if (this.pageCount() < 2) throw new Error("A PDF needs at least one page.");
      this.doc.deletePage(i);
    }
    page(i) { return this.doc.loadPage(i); }
    // Writing a PDF straight from the live document breaks MuPDF's undo for every edit made
    // before the save (undo then moves back without restoring the page). So the whole document
    // (catalog and everything it points to, plus Info) is copied into a scratch document first,
    // and that copy is written. The live document is only read.
    save() {
      const out = new mupdf.PDFDocument();
      try {
        const tr = this.doc.getTrailer(), otr = out.getTrailer();
        otr.put("Root", out.graftObject(tr.get("Root")));
        const info = tr.get("Info");
        if (!info.isNull()) otr.put("Info", out.graftObject(info));
        return out.saveToBuffer("garbage,compress").asUint8Array().slice();
      } finally { try { out.destroy(); } catch (_) {} }
    }

    // ---------- page tools ----------
    // order: [{i, rot}] in the new order; pages left out are removed; rot = degrees to add
    organize(order) {
      for (const o of order) {
        if (!o.rot) continue;
        const obj = this.page(o.i).getObject();
        let cur = 0;
        try { const r = obj.getInheritable ? obj.getInheritable("Rotate") : obj.get("Rotate"); if (r.isNumber()) cur = r.asNumber(); } catch (_) {}
        obj.put("Rotate", (((cur + o.rot) % 360) + 360) % 360);
      }
      const idx = order.map((o) => o.i);
      if (idx.length !== this.pageCount() || idx.some((v, k) => v !== k)) this.doc.rearrangePages(idx);
    }
    // a new PDF with only these pages (the live document is only read)
    extractPages(list) {
      const out = new mupdf.PDFDocument();
      try {
        const gm = out.newGraftMap();
        list.forEach((o, k) => {
          gm.graftPage(-1, this.doc, o.i);
          if (o.rot) {
            const obj = out.findPage(k);
            const r = obj.getInheritable ? obj.getInheritable("Rotate") : obj.get("Rotate");
            obj.put("Rotate", ((((r.isNumber() ? r.asNumber() : 0) + o.rot) % 360) + 360) % 360);
          }
        });
        return out.saveToBuffer("garbage,compress").asUint8Array().slice();
      } finally { try { out.destroy(); } catch (_) {} }
    }
    // insert every page of another PDF at position `at`; returns the position after them
    mergeFrom(bytes, at) {
      const src = new mupdf.PDFDocument(bytes.slice());
      try {
        if (src.needsPassword && src.needsPassword()) throw new Error("One of the files is password protected.");
        const gm = this.doc.newGraftMap();
        const n = src.countPages();
        for (let k = 0; k < n; k++) gm.graftPage(at + k, src, k);
        return at + n;
      } finally { try { src.destroy(); } catch (_) {} }
    }
    addPageNumbers(list, o) {
      const total = o.total + o.start - 1;
      for (const i of list) {
        const s = this.pageSize(i), m = o.margin, size = o.size;
        const text = o.fmt.replace("{n}", String(i + o.start)).replace("{total}", String(total));
        const align = o.pos[1] === "l" ? "left" : o.pos[1] === "r" ? "right" : "center";
        const y = o.pos[0] === "t" ? s.y0 + m - size * 0.9 : s.y0 + s.h - m - size * 0.2;
        this.writeBox(i, { x: s.x0 + m, y, w: s.w - 2 * m, size, color: o.color, family: "Helvetica", align, text });
      }
    }
    // one picture object, placed (see-through, turned) in the middle of each listed page
    addWatermark(list, png, ratio, o) {
      const ref = this.newImageObject(png);
      const a = (o.angle || 0) * Math.PI / 180;
      for (const i of list) {
        const s = this.pageSize(i);
        const span = a ? Math.min(Math.hypot(s.w, s.h), s.w / Math.abs(Math.cos(a)), s.h / Math.abs(Math.sin(a))) : s.w;
        const w = span * o.scale, h = w / ratio;
        this.placeImage(i, ref, { cx: s.x0 + s.w / 2, cy: s.y0 + s.h / 2, w, h, angle: -a, flip: 1 }, o.opacity, o.layer || "front");
      }
    }

    // ---------- form fields ----------
    widgets(i) {
      const out = [];
      try {
        this.page(i).getWidgets().forEach((w, k) => {
          let type = "other";
          if (w.isText()) type = "text"; else if (w.isCheckbox()) type = "checkbox"; else if (w.isRadioButton()) type = "radio";
          else if (w.isComboBox() || w.isListBox()) type = "choice"; else if (w.isPushButton()) type = "button";
          const f = { k, type, rect: w.getRect(), name: w.getName ? w.getName() : "", label: w.getLabel ? w.getLabel() : "", value: w.getValue(), readOnly: w.isReadOnly(), multiline: type === "text" && w.isMultiline() };
          if (type === "choice") f.options = w.getOptions();
          if (type === "checkbox" || type === "radio") { const v = String(w.getValue() || ""); f.checked = !!v && v !== "Off"; }
          out.push(f);
        });
      } catch (_) {}
      return out;
    }
    setWidget(i, k, value) {
      const pg = this.page(i), w = pg.getWidgets()[k];
      if (!w) throw new Error("Field not found.");
      if (w.isText()) w.setTextValue(String(value));
      else if (w.isComboBox() || w.isListBox()) w.setChoiceValue(String(value));
      else if (w.isCheckbox() || w.isRadioButton()) { const v = String(w.getValue() || ""); const on = !!v && v !== "Off"; if (on !== !!value) w.toggle(); }
      w.update();
      // MuPDF's own field appearance can't draw Arabic and other complex scripts: draw it ourselves
      if (w.isText() && needsShaping(String(value)) && this.writeComplex) this.fieldAppearance(i, k, String(value));
      try { pg.update(); } catch (_) {}
    }
    // build a field's look (/AP /N) with our shaped-text writer, on a scratch page that is then removed
    fieldAppearance(i, k, text) {
      const w = this.page(i).getWidgets()[k], wo = w.getObject();
      const r = w.getRect(), W = r[2] - r[0], H = r[3] - r[1];
      const da = String(wo.get("DA").isString() ? wo.get("DA").asString() : "");
      const ds = /([\d.]+)\s+Tf/.exec(da);
      let size = ds ? +ds[1] : 0;
      if (!size) size = Math.max(6, Math.min(12, H * 0.65));
      const multi = w.isMultiline();
      const at = this.pageCount();
      const pobj = this.doc.addPage([0, 0, W, H], 0, this.doc.newDictionary(), "");
      this.doc.insertPage(at, pobj);
      try {
        const lines = multi ? text.split("\n") : [text.replace(/\n/g, " ")];
        lines.forEach((ln, n) => {
          if (!ln.trim()) return;
          const rtl = hasRTL(ln) && bidiRuns(ln).paraRtl;
          const y = multi ? 2 + size * 0.95 + n * size * 1.2 : (H + size * 0.7) / 2;
          if (needsShaping(ln)) this.writeComplex(at, ln, size, [0, 0, 0], rtl ? [W - 3, y] : [3, y], rtl ? "right" : "left", "Helvetica", { latinName: "Helvetica", arKey: "sans-400" });
          else this.addText(at, [2, y], ln, size, [0, 0, 0], "Helvetica");
        });
        const po = this.doc.findPage(at);
        const cs = po.get("Contents");
        let ops = "";
        if (cs.isArray()) for (let n = 0; n < cs.length; n++) ops += cs.get(n).readStream().asString() + "\n";
        else if (!cs.isNull()) ops = cs.readStream().asString();
        const res = po.get("Resources");
        const xo = this.doc.addStream("/Tx BMC\nq\n" + ops + "\nQ\nEMC\n", { Type: "XObject", Subtype: "Form", BBox: [0, 0, W, H] });
        xo.put("Resources", res);
        let ap = wo.get("AP");
        if (ap.isNull()) { ap = this.doc.newDictionary(); wo.put("AP", ap); }
        ap.put("N", xo);
        try { const af = this.doc.getTrailer().get("Root").get("AcroForm"); if (af.isDictionary()) af.put("NeedAppearances", false); } catch (_) {}
      } finally { this.doc.deletePage(at); }
    }
    // ---------- highlights and comments ----------
    addMarkup(i, type, boxes, color) {
      const pg = this.page(i), a = pg.createAnnotation(type);
      a.setColor(color);
      a.setQuadPoints(boxes.map((b) => [b[0], b[1], b[2], b[1], b[0], b[3], b[2], b[3]]));
      if (type === "Highlight") try { a.setOpacity(0.45); } catch (_) {}
      a.update(); try { pg.update(); } catch (_) {}
    }
    addNote(i, pt, text, color) {
      const pg = this.page(i), a = pg.createAnnotation("Text");
      a.setRect([pt[0], pt[1], pt[0] + 20, pt[1] + 20]);
      a.setContents(text); try { a.setIcon("Comment"); } catch (_) {}
      a.setColor(color || [1, 0.8, 0]);
      a.update(); try { pg.update(); } catch (_) {}
    }
    listAnnots() {
      const out = [];
      for (let i = 0; i < this.pageCount(); i++) {
        try {
          this.page(i).getAnnotations().forEach((a, k) => {
            const type = a.getType();
            if (/^(Widget|Popup|Link)$/.test(type)) return;
            let contents = ""; try { contents = a.getContents() || ""; } catch (_) {}
            let rect = null; try { rect = a.getBounds(); } catch (_) {}
            out.push({ page: i, k: out.filter((o) => o.page === i).length, type, contents, rect });
          });
        } catch (_) {}
      }
      return out;
    }
    deleteAnnot(i, k) {
      const pg = this.page(i), list = pg.getAnnotations().filter((a) => !/^(Widget|Popup|Link)$/.test(a.getType()));
      const a = list[k]; if (!a) return;
      pg.deleteAnnotation(a); try { pg.update(); } catch (_) {}
    }
    // ---------- true redaction: the content under each box is removed, not just covered ----------
    redactAreas(i, rects) {
      const pg = this.page(i);
      for (const r of rects) { const a = pg.createAnnotation("Redact"); a.setRect(r); }
      pg.applyRedactions(true, 2, 1, 0);
      try { pg.update(); } catch (_) {}
    }
    // every place a word or phrase appears on a page, as boxes
    searchBoxes(i, text) {
      if (!text) return [];
      const st = this.page(i).toStructuredText("preserve-whitespace");
      try {
        return st.search(text).map((quads) => {
          const xs = [], ys = [];
          for (const q of quads) { for (let k = 0; k < 8; k += 2) { xs.push(q[k]); ys.push(q[k + 1]); } }
          return [Math.min(...xs) - 0.5, Math.min(...ys) - 0.5, Math.max(...xs) + 0.5, Math.max(...ys) + 0.5];
        });
      } finally { try { st.destroy(); } catch (_) {} }
    }
    // a page as a JPEG or PNG picture
    renderImage(i, scale, type = "jpeg", quality = 88) {
      const pix = this.page(i).toPixmap([scale, 0, 0, scale, 0, 0], mupdf.ColorSpace.DeviceRGB, type === "png", false);
      try { return (type === "png" ? pix.asPNG() : pix.asJPEG(quality)).slice(); } finally { try { pix.destroy(); } catch (_) {} }
    }
    // add recognised (OCR) words as invisible text, so the page can be searched and copied
    addOcrText(i, words) {
      const { obj, m } = this.toPdf(i);
      const key = this.addBase14(obj, "Helvetica");
      let ops = "";
      for (const w of words) {
        const enc = this.encodeLatin(w.text, "Helvetica", 1);
        if (!enc.width || enc.missing.length) continue;
        const h = w.bbox[3] - w.bbox[1], size = Math.max(1, h * 0.9), sx = (w.bbox[2] - w.bbox[0]) / (enc.width * size);
        ops += textOps(key, size, null, m, [w.bbox[0], w.bbox[3] - h * 0.2], enc.hex).replace(" 0 Tr ", " 3 Tr ").replace(" 100 Tz ", ` ${n4(Math.max(0.2, Math.min(5, sx)) * 100)} Tz `);
      }
      this.appendContent(obj, ops);
    }

    // ---------- document info ----------
    getInfo() {
      const keys = ["Title", "Author", "Subject", "Keywords", "Creator", "Producer", "CreationDate", "ModDate"];
      const info = {}, d = this.doc.getTrailer().get("Info");
      for (const k of keys) { try { const v = d.get(k); if (v.isString()) info[k] = v.asString(); } catch (_) {} }
      let xmp = false; try { xmp = !this.doc.getTrailer().get("Root").get("Metadata").isNull(); } catch (_) {}
      return { info, xmp };
    }
    // the Info dictionary as an indirect object, so changes to it are part of undo
    infoObj() {
      const tr = this.doc.getTrailer();
      let d = tr.get("Info");
      if (d.isNull()) { d = this.doc.addObject(this.doc.newDictionary()); tr.put("Info", d); }
      else if (!d.isIndirect()) { const n = this.doc.addObject(this.doc.newDictionary()); d.forEach((v, k) => n.put(k, v)); tr.put("Info", n); d = n; }
      return d;
    }
    setInfo(fields) {
      const d = this.infoObj();
      for (const [k, v] of Object.entries(fields)) { if (v) d.put(k, this.doc.newString(v)); else d.delete(k); }
    }
    clearInfo() {
      const tr = this.doc.getTrailer();
      const d = this.infoObj();
      for (const k of ["Title", "Author", "Subject", "Keywords", "Creator", "Producer", "CreationDate", "ModDate", "Trapped"]) try { d.delete(k); } catch (_) {}
      try { tr.get("Root").delete("Metadata"); } catch (_) {}
      try { tr.get("Root").delete("PieceInfo"); } catch (_) {}
    }

    pageSize(i) {
      const b = this.page(i).getBounds();
      return { w: b[2] - b[0], h: b[3] - b[1], x0: b[0], y0: b[1] };
    }

    render(i, scale) {
      const pg = this.page(i);
      const pix = pg.toPixmap([scale, 0, 0, scale, 0, 0], mupdf.ColorSpace.DeviceRGB, false, true);
      const png = pix.asPNG();
      return { png, width: pix.getWidth(), height: pix.getHeight() };
    }

    // ---------- extraction ----------
    // Returns editable text runs: same font + size + colour, no big gaps.
    extract(i) {
      const pg = this.page(i);
      const st = pg.toStructuredText("preserve-whitespace,preserve-images");
      const runs = [], images = [];
      let line = [], lineDir = null;
      const makeRun = (chars) => {
        // trim spaces at the visual ends of the run, then go back to MuPDF's order
        chars.sort((p, q) => p.x0 - q.x0);
        while (chars.length && chars[0].c === " ") chars.shift();
        while (chars.length && chars[chars.length - 1].c === " ") chars.pop();
        chars.sort((p, q) => p.idx - q.idx);
        if (!chars.length) return;
        const first = chars.find((c) => c.c !== " ") || chars[0];
        const arab = chars.find((c) => RTL_RE.test(c.c));
        const lat = chars.find((c) => /[A-Za-z0-9]/.test(c.c));
        const run = { latinFont: lat ? lat.fontName : null, fontName: (arab || first).fontName, size: first.size, color: first.color, chars, dir: lineDir,
          editable: Math.abs(lineDir[1]) < 1e-3 && lineDir[0] > 0 };
        run.rtl = isRtlRun(chars);
        run.text = logicalText(chars, run.rtl);
        if (!run.text.trim()) return;
        const byX = [...chars].sort((p, q) => p.x0 - q.x0);
        // baseline = the most common glyph origin y (some PDFs shift single Arabic glyphs up/down)
        const cnt = new Map();
        for (const c of chars) if (c.c !== " " && !/\p{M}/u.test(c.c)) { const k = c.origin[1].toFixed(1); cnt.set(k, (cnt.get(k) || 0) + 1); }
        let baseY = first.origin[1], best = 0;
        for (const [k, n] of cnt) if (n > best || (n === best && +k < baseY)) { best = n; baseY = +k; }
        run.origin = [byX[0].origin[0], baseY];
        run.bbox = unionQuads(chars.map((c) => c.quad));
        if (run.rtl) { // the first (rightmost) Arabic glyph is sometimes reported with no width
          const rm = chars.reduce((a, c) => (c.origin[0] > a.origin[0] ? c : a), chars[0]);
          if (rm.x1 - rm.x0 < 0.3) run.bbox[2] = Math.max(run.bbox[2], rm.origin[0] + run.size * 0.3);
        }
        run.id = "r" + runs.length;
        runs.push(run);
      };
      const endLine = () => {
        if (!line.length) return;
        // MuPDF adds a synthetic space in front of Arabic glyphs it measures as zero-width
        // (common with Chrome/Word PDFs). Drop it and give its box to the real glyph.
        for (let k = 0; k < line.length; k++) {
          const sp = line[k];
          if (sp.c !== " " || !sp.synthetic) continue;
          const z = [line[k - 1], line[k + 1]].find((n) => n && RTL_RE.test(n.c) && !/[\u0622\u0623\u0625\u0627]/.test(n.c) &&
            n.x1 - n.x0 < 0.3 && (Math.abs(n.x0 - sp.x0) < 0.2 || Math.abs(n.x0 - sp.x1) < 0.2));
          if (z) { z.x0 = sp.x0; z.x1 = sp.x1; z.quad = sp.quad; line.splice(k, 1); k--; }
          else if (sp.trustB && line[k - 1] && line[k + 1] && RTL_RE.test(line[k - 1].c) && RTL_RE.test(line[k + 1].c)) { line.splice(k, 1); k--; }
        }
        const hasAr = line.some((c) => RTL_RE.test(c.c));
        const byX = [...line].sort((p, q) => p.x0 - q.x0);
        let group = [];
        for (const ch of byX) {
          const last = group[group.length - 1];
          if (last) {
            const gap = ch.x0 - last.x1;
            const ref = group.find((c) => c.c !== " ") || last;
            const same = (ref.fontName === ch.fontName || (this.ownFonts.has(ref.fontName) && this.ownFonts.has(ch.fontName))) && Math.abs(ref.size - ch.size) < 0.05 && sameColor(ref.color, ch.color);
            const split = gap > ch.size * 1.6 ||
              (!hasAr && !same && ch.c !== " " && last.c !== " " ? true : false) ||
              (!hasAr && !same && ch.c !== " " && last.c === " " && group.some((c) => c.c !== " ")) ||
              (hasAr && Math.abs(ref.size - ch.size) > ch.size * 0.15 && ch.c !== " ") ||
              (hasAr && ch.c !== " " && this.ownFonts.has(ref.fontName) !== this.ownFonts.has(ch.fontName));
            if (split) { makeRun(group); group = []; }
          }
          group.push(ch);
        }
        makeRun(group);
        line = [];
      };
      let idx = 0;
      // Collect lines twice: normally, and without MuPDF's guessed spaces. For Arabic lines that
      // contain real space glyphs, the second version avoids spaces inside words.
      const collect = (stext, withImages) => {
        const out = []; let cur = null;
        stext.walk({
          onImageBlock(bbox, transform, image) { if (withImages) images.push({ id: "i" + images.length, bbox: [...bbox], transform: [...transform], image, geom: imageGeom([...transform]) }); },
          beginLine(bbox, wmode, dir) { cur = { dir, chars: [] }; out.push(cur); },
          onChar(c, origin, font, size, quad, color, bidi) {
            const q = [...quad];
            const x0 = Math.min(q[0], q[2], q[4], q[6]), x1 = Math.max(q[0], q[2], q[4], q[6]);
            cur.chars.push({ c, origin: [...origin], quad: q, bidi: bidi || 0, x0, x1, idx: idx++, fontName: font.getName(), size, color: (color || [0]).slice() });
          },
        });
        return out;
      };
      const linesA = collect(st, true);
      let linesB = null;
      if (linesA.some((l) => l.chars.some((c) => RTL_RE.test(c.c)))) {
        try { linesB = collect(pg.toStructuredText("preserve-whitespace,preserve-images,inhibit-spaces"), false); } catch (_) {}
        if (linesB && linesB.length !== linesA.length) linesB = null;
      }
      linesA.forEach((la, k) => {
        const lb = linesB && linesB[k];
        if (lb && la.chars.some((c) => RTL_RE.test(c.c))) {
          const real = new Set(lb.chars.filter((c) => c.c === " ").map((c) => c.origin[0].toFixed(1)));
          const trustB = real.size > 0;
          la.chars.forEach((c) => { if (c.c === " " && !real.has(c.origin[0].toFixed(1))) { c.synthetic = true; c.trustB = trustB; } });
        }
        lineDir = la.dir; line = la.chars; endLine();
      });
      const all = (this.written || []).concat(this.pending || []);
      this.written = this.written || [];
      if (all.length) {
        const pos = this.journalPos();
        const owner = new Map();
        for (const r of runs) {
          if (!/^Noto(Naskh|Sans)Arabic/.test(r.fontName.replace(/^[A-Z]{6}\+/, "")) && !RTL_RE.test(r.text)) continue;
          // only lines drawn with fonts this editor added can be ours
          if (!r.chars.every((c) => c.c === " " || this.ownFonts.has(c.fontName))) continue;
          const cx = (r.bbox[0] + r.bbox[2]) / 2, cy = (r.bbox[1] + r.bbox[3]) / 2;
          const hit = [...all].reverse().find((w) => w.page === i && w.seq <= pos && cx >= w.bbox[0] && cx <= w.bbox[2] && cy >= w.bbox[1] && cy <= w.bbox[3]);
          if (!hit) continue;
          const first = owner.get(hit);
          if (first) { // MuPDF split our line in pieces: fold them into one run
            first.bbox = [Math.min(first.bbox[0], r.bbox[0]), Math.min(first.bbox[1], r.bbox[1]), Math.max(first.bbox[2], r.bbox[2]), Math.max(first.bbox[3], r.bbox[3])];
            first.chars = first.chars.concat(r.chars); r.dead = true; continue;
          }
          owner.set(hit, r);
          r.text = hit.text; r.rtl = bidiRuns(hit.text).paraRtl; r.align = r.rtl ? "right" : r.align;
          r.bbox = [Math.min(r.bbox[0], hit.bbox[0]), Math.min(r.bbox[1], hit.bbox[1]), Math.max(r.bbox[2], hit.bbox[2]), Math.max(r.bbox[3], hit.bbox[3])];
          r.origin = [r.bbox[0], hit.y];
        }
        for (let k = runs.length - 1; k >= 0; k--) if (runs[k].dead) runs.splice(k, 1);
        runs.forEach((r, k) => { r.id = "r" + k; });
      }
      // RTL lines share a right margin; glyph boxes from some PDFs stop a few points short of it
      const rtlRuns = runs.filter((r) => r.rtl);
      for (const r of rtlRuns) {
        const near = rtlRuns.filter((o) => o.bbox[2] >= r.bbox[2] - 0.5 && o.bbox[2] <= r.bbox[2] + r.size * 0.6);
        if (near.length > 1) r.bbox[2] = Math.max(...near.map((o) => o.bbox[2]));
      }
      for (const r of runs) {
        r.fontLabel = cleanFontName(r.fontName);
        // right-aligned column detection (numbers in tables, dates in headers)
        let right = 0, left = 0;
        for (const o of runs) {
          if (o === r) continue;
          const sameR = Math.abs(o.bbox[2] - r.bbox[2]) < 1, sameL = Math.abs(o.bbox[0] - r.bbox[0]) < 1;
          if (sameR && !sameL) right++;
          if (sameL && !sameR) left++;
        }
        r.align = r.rtl ? "right" : right > left ? "right" : "left";
      }
      this.addOwnImages(i, images);
      // text boxes: shown as one box; hide the lines they are made of
      const boxes = this.findBoxes(i).map((b) => ({ id: b.id, meta: b.meta, bbox: b.bbox }));
      if (boxes.length) {
        const ours = (c) => c.c === " " || this.ownFonts.has(c.fontName) || !/^[A-Z]{6}\+/.test(c.fontName);
        for (let k = runs.length - 1; k >= 0; k--) {
          const r = runs[k];
          const cx = (r.bbox[0] + r.bbox[2]) / 2, cy = (r.bbox[1] + r.bbox[3]) / 2;
          if (boxes.some((b) => cx >= b.bbox[0] - 2 && cx <= b.bbox[2] + 2 && cy >= b.bbox[1] - 2 && cy <= b.bbox[3] + 2) && r.chars.every(ours)) runs.splice(k, 1);
        }
        runs.forEach((r, k) => { r.id = "r" + k; });
      }
      return { runs, images, boxes };
    }

    // Images we drew ourselves (faded ones are not reported by MuPDF's text extraction).
    addOwnImages(pageIndex, images) {
      try {
        const pg = this.page(pageIndex), obj = pg.getObject();
        const c = obj.get("Contents");
        if (!c.isArray() || !c.get(0).resolve().get("PdfEditWrap").isBoolean()) return;
        const ctm = pg.getTransform();
        const xo = obj.getInheritable("Resources").get("XObject");
        const re = /q (?:\/PEGS\d+ gs )?(-?[\d.e-]+) (-?[\d.e-]+) (-?[\d.e-]+) (-?[\d.e-]+) (-?[\d.e-]+) (-?[\d.e-]+) cm \/(PEIm[\w]+) Do Q/g;
        for (let k = 1; k < c.length; k++) {
          const txt = c.get(k).readStream().asString();
          if (txt.length > 4000 || !/PEIm/.test(txt)) continue;
          let mm;
          while ((mm = re.exec(txt))) {
            const C = mm.slice(1, 7).map(Number);
            const T = mulM(mulM([1, 0, 0, -1, 0, 1], C), ctm);
            const dup = images.some((im) => im.transform.every((v, i) => Math.abs(v - T[i]) < 0.05));
            if (dup || !xo.isDictionary() || xo.get(mm[7]).isNull()) continue;
            const xs = [T[4], T[4] + T[0], T[4] + T[2], T[4] + T[0] + T[2]], ys = [T[5], T[5] + T[1], T[5] + T[3], T[5] + T[1] + T[3]];
            let image = null;
            try { image = this.doc.loadImage(xo.get(mm[7])); } catch (_) {}
            images.push({ id: "i" + images.length, bbox: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], transform: T, image, geom: imageGeom(T) });
          }
        }
      } catch (e) { /* best effort */ }
    }

    // ---------- remembering text we wrote (exact text for re-editing) ----------
    journalPos() { try { return this.doc.getJournal().position; } catch (_) { return Infinity; } }
    afterOp() {
      const pos = this.journalPos();
      this.written = (this.written || []).filter((w) => w.seq < pos);
      for (const e of this.pending || []) { e.seq = pos; this.written.push(e); }
      this.pending = [];
    }
    abandonOp() { this.pending = []; }

    // ---------- font handling ----------
    findFontResource(pageObj, fontName) {
      const res = pageObj.getInheritable("Resources");
      const fonts = res.get("Font");
      let found = null;
      if (!fonts.isDictionary()) return null;
      fonts.forEach((v, k) => {
        if (found) return;
        const f = v.resolve();
        const base = f.get("BaseFont");
        if (base.isName() && base.asName() === fontName) found = { key: k, obj: f, ref: v };
      });
      if (!found) {
        // fonts used inside form XObjects: search one level down
        const xo = res.get("XObject");
        if (xo.isDictionary()) xo.forEach((x) => {
          if (found) return;
          const xf = x.resolve().get("Resources", "Font");
          if (xf.isDictionary()) xf.forEach((v, k) => {
            if (found) return;
            const f = v.resolve();
            if (f.get("BaseFont").isName() && f.get("BaseFont").asName() === fontName) found = { key: null, obj: f, ref: v, nested: true };
          });
        });
      }
      return found;
    }

    fontInfo(fontObj) {
      const num = fontObj.isIndirect() ? fontObj.asIndirect() : null;
      if (num !== null && this.fontInfoCache.has(num)) return this.fontInfoCache.get(num);
      const f = fontObj.resolve();
      const subtype = f.get("Subtype").asName();
      const info = { subtype, codeLen: subtype === "Type0" ? 2 : 1, uni2code: new Map(), widths: new Map(), dw: 1000, complete: false };
      // ToUnicode
      const tu = f.get("ToUnicode");
      if (tu.isStream()) {
        parseToUnicode(tu.readStream().asString(), info);
      }
      const baseName = f.get("BaseFont").isName() ? f.get("BaseFont").asName() : "";
      const isSubset = /^[A-Z]{6}\+/.test(baseName);
      if (subtype !== "Type0") {
        const enc = f.get("Encoding");
        const encName = enc.isName() ? enc.asName() : (enc.isDictionary() && enc.get("BaseEncoding").isName() ? enc.get("BaseEncoding").asName() : null);
        const hasDiff = enc.isDictionary() && enc.get("Differences").isArray();
        const fd = f.get("FontDescriptor");
        const embedded = fd.isDictionary() && (fd.get("FontFile").isStream() || fd.get("FontFile2").isStream() || fd.get("FontFile3").isStream());
        if (info.uni2code.size === 0 && !hasDiff && (encName === "WinAnsiEncoding" || encName === null)) {
          for (const [u, c] of WINANSI) info.uni2code.set(u, c);
        }
        // a non-subset font holds the whole encoding
        if (!isSubset && !hasDiff && (encName === "WinAnsiEncoding" || !embedded)) {
          for (const [u, c] of WINANSI) if (!info.uni2code.has(u)) info.uni2code.set(u, c);
          info.complete = true;
        }
        const fc = f.get("FirstChar"), ws = f.get("Widths");
        if (fc.isNumber() && ws.isArray()) {
          const first = fc.asNumber();
          for (let k = 0; k < ws.length; k++) info.widths.set(first + k, ws.get(k).asNumber());
        }
        // for subset simple fonts, a zero / missing width means "glyph not in subset"
        if (isSubset) {
          for (const [u, c] of [...info.uni2code]) {
            const w = info.widths.get(c);
            if (w === undefined || (w === 0 && u !== " ")) info.uni2code.delete(u);
          }
        }
      } else {
        const d = f.get("DescendantFonts").get(0).resolve();
        if (d.get("DW").isNumber()) info.dw = d.get("DW").asNumber();
        const W = d.get("W");
        if (W.isArray()) {
          let k = 0;
          while (k < W.length) {
            const a = W.get(k).asNumber();
            const b = W.get(k + 1);
            if (b.isArray()) { for (let j = 0; j < b.length; j++) info.widths.set(a + j, b.get(j).asNumber()); k += 2; }
            else { const w = W.get(k + 2).asNumber(); for (let c = a; c <= b.asNumber(); c++) info.widths.set(c, w); k += 3; }
          }
        }
        const encName = f.get("Encoding").isName() ? f.get("Encoding").asName() : "";
        if (!/Identity-H/.test(encName)) info.uni2code.clear(); // vertical / custom CMaps: don't reuse
      }
      if (num !== null) this.fontInfoCache.set(num, info);
      return info;
    }

    // Can `text` be written with the original font? Returns {ok, hex, width, missing}
    encodeWithOriginal(info, text, size) {
      let hex = "", width = 0;
      const missing = new Set();
      for (const ch of text) {
        let code = info.uni2code.get(ch);
        if (code === undefined && ch === " ") code = info.uni2code.get(" ");
        if (code === undefined) { missing.add(ch); continue; }
        hex += code.toString(16).padStart(info.codeLen * 2, "0");
        const w = info.widths.has(code) ? info.widths.get(code) : (info.subtype === "Type0" ? info.dw : 500);
        width += (w / 1000) * size;
      }
      return { ok: missing.size === 0, hex, width, missing: [...missing] };
    }

    fallbackFor(fontName) {
      const n = fontName.toLowerCase();
      const bold = /bold|black|heavy|semibold|demi/.test(n);
      const italic = /italic|oblique/.test(n);
      let fam = "Helvetica";
      if (/mono|courier|consol|menlo|code/.test(n)) fam = "Courier";
      else if (/times|serif|georgia|garamond|cambria|book|roman|minion|palatino|naskh|amiri|traditional|lotus/.test(n) && !/sans/.test(n)) fam = "Times";
      const name = fam === "Times"
        ? (bold && italic ? "Times-BoldItalic" : bold ? "Times-Bold" : italic ? "Times-Italic" : "Times-Roman")
        : fam + (bold && italic ? "-BoldOblique" : bold ? "-Bold" : italic ? "-Oblique" : "");
      return name;
    }

    addBase14(pageObj, name) {
      const res = ensureDict(this.doc, pageObj, "Resources");
      const fonts = ensureDictIn(this.doc, res, "Font");
      // reuse if we already added this font to this page
      let key = null;
      fonts.forEach((v, k) => { if (!key && String(k).startsWith("PE") && v.resolve().get("BaseFont").asName() === name) key = k; });
      if (!key) {
        const font = new mupdf.Font(name);
        const ref = this.doc.addSimpleFont(font, "Latin");
        this.ownFonts.add(name);
        key = "PE" + name.replace(/[^A-Za-z]/g, "") + (++this.counter);
        fonts.put(key, ref);
      }
      return key;
    }

    encodeLatin(text, fontName, size) {
      const font = new mupdf.Font(fontName);
      let hex = "", width = 0;
      const missing = [];
      for (const ch of text) {
        let code = WINANSI.get(ch);
        if (code === undefined) { missing.push(ch); code = 63; }
        hex += code.toString(16).padStart(2, "0");
        const gid = font.encodeCharacter(ch.codePointAt(0));
        width += font.advanceGlyph(gid) * size;
      }
      return { hex, width, missing };
    }

    // ---------- content helpers ----------
    appendContent(pageObj, ops, atBack = false) {
      const doc = this.doc;
      let contents = pageObj.get("Contents");
      const wrapped = contents.isArray() && contents.length > 0 && contents.get(0).resolve().get("PdfEditWrap").isBoolean();
      if (!wrapped) {
        const arr = doc.newArray();
        const qs = doc.addStream("q\n", { PdfEditWrap: true });
        arr.push(qs);
        if (contents.isArray()) for (let k = 0; k < contents.length; k++) arr.push(contents.get(k));
        else if (!contents.isNull()) arr.push(contents);
        arr.push(doc.addStream("\nQ\n", {}));
        pageObj.put("Contents", arr);
        contents = arr;
      }
      const st = doc.addStream(ops, {});
      if (!atBack) { contents.push(st); return; }
      // draw before the original content (just after our opening "q")
      const arr = doc.newArray();
      arr.push(contents.get(0)); arr.push(st);
      for (let k = 1; k < contents.length; k++) arr.push(contents.get(k));
      pageObj.put("Contents", arr);
    }

    toPdf(pageIndex) {
      const pg = this.page(pageIndex);
      return { pg, obj: pg.getObject(), m: inv(pg.getTransform()) };
    }

    redact(pageIndex, rect, what) {
      const pg = this.page(pageIndex);
      const a = pg.createAnnotation("Redact");
      a.setRect(rect);
      if (what === "text") pg.applyRedactions(false, PDFPage.REDACT_IMAGE_NONE, PDFPage.REDACT_LINE_ART_NONE, PDFPage.REDACT_TEXT_REMOVE);
      else pg.applyRedactions(false, PDFPage.REDACT_IMAGE_REMOVE, PDFPage.REDACT_LINE_ART_NONE, PDFPage.REDACT_TEXT_NONE);
    }

    // shrink a run bbox vertically so neighbouring lines are never touched
    runRedactRect(run) {
      const [x0, , x1] = run.bbox;
      const y = run.origin[1];
      const pad = run.rtl ? run.size * 0.25 : 0.3;
      return [x0 - pad, y - run.size * 0.62, x1 + pad, y - run.size * 0.12];
    }

    // ---------- public edit operations ----------
    deleteRun(pageIndex, run) {
      // text we wrote ourselves sits in its own content stream: drop that stream, so nothing
      // underneath or next to it is touched (matters once a line has been moved onto other text)
      if (this.removeOwnTextStream(pageIndex, run)) return;
      this.redact(pageIndex, this.runRedactRect(run), "text");
    }

    removeOwnTextStream(pageIndex, run) {
      try {
        const pg = this.page(pageIndex), obj = pg.getObject();
        const c = obj.get("Contents");
        if (!c.isArray() || c.length < 3 || !c.get(0).resolve().get("PdfEditWrap").isBoolean()) return false;
        const ctm = pg.getTransform();
        const size = run.size, base = run.origin[1];
        const hits = [];
        for (let k = 1; k < c.length; k++) {
          const txt = c.get(k).readStream().asString();
          if (!/^q BT /.test(txt) || txt.length > 60000) continue;
          const pts = [...txt.matchAll(/(-?[\d.]+) (-?[\d.]+) (-?[\d.]+) (-?[\d.]+) (-?[\d.]+) (-?[\d.]+) Tm/g)]
            .map((m) => { const e = +m[5], f = +m[6]; return [e * ctm[0] + f * ctm[2] + ctm[4], e * ctm[1] + f * ctm[3] + ctm[5]]; });
          if (!pts.length) continue;
          const ys = pts.map((q) => q[1]).sort((a, b) => a - b);
          const my = ys[ys.length >> 1];
          const minX = Math.min(...pts.map((q) => q[0])), maxX = Math.max(...pts.map((q) => q[0]));
          if (Math.abs(my - base) > size * 0.25) continue;
          if (Math.abs(minX - run.bbox[0]) > size * 0.6 || maxX > run.bbox[2] + size * 0.3) continue;
          // same amount of text (so a line merged with other text is not mistaken for ours)
          const at = /ActualText <FEFF([0-9A-F]*)>/.exec(txt);
          let n;
          if (at) n = at[1].length / 4;
          else { const tj = /<([0-9a-fA-F]*)> Tj/.exec(txt); n = tj ? tj[1].length / 2 : -1; }
          const rn = [...run.text].length;
          const tol = Math.max(1, rn * 0.15);
          if (Math.abs(n - rn) > tol && Math.abs(n / 2 - rn) > tol) continue;
          hits.push(k);
        }
        if (hits.length !== 1) return false;
        const arr = this.doc.newArray();
        for (let k = 0; k < c.length; k++) if (k !== hits[0]) arr.push(c.get(k));
        obj.put("Contents", arr);
        return true;
      } catch (_) { return false; }
    }

    // Font family / weight / slant of a run, as the formatting toolbar shows it.
    styleOf(run) {
      const n = (run.fontName || "").toLowerCase();
      const fb = this.fallbackFor(run.latinFont || run.fontName || "Helvetica");
      return {
        family: /^Times/.test(fb) ? "Times" : /^Courier/.test(fb) ? "Courier" : "Helvetica",
        bold: /bold|black|heavy|semibold|demi/.test(n), italic: /italic|oblique/.test(n),
      };
    }
    base14Name(family, bold, italic) {
      if (family === "Times") return bold && italic ? "Times-BoldItalic" : bold ? "Times-Bold" : italic ? "Times-Italic" : "Times-Roman";
      const f = family === "Courier" ? "Courier" : "Helvetica";
      return f + (bold && italic ? "-BoldOblique" : bold ? "-Bold" : italic ? "-Oblique" : "");
    }

    replaceRun(pageIndex, run, newText, opts = {}) {
      return this.restyleRun(pageIndex, run, { text: newText, forceFallback: opts.forceFallback, align: opts.align });
    }

    // Rewrite a line with any mix of changes: text, position (dx, dy in points), size, colour,
    // family ("original" | "Helvetica" | "Times" | "Courier"), bold, italic, align (left|center|right).
    restyleRun(pageIndex, run, ch = {}) {
      const text = ch.text !== undefined ? ch.text : run.text;
      const dx = ch.dx || 0, dy = ch.dy || 0;
      const size = ch.size || run.size, color = ch.color || run.color;
      const cur = this.styleOf(run);
      const family = ch.family && ch.family !== "original" ? ch.family : "original";
      const bold = ch.bold !== undefined ? ch.bold : cur.bold;
      const italic = ch.italic !== undefined ? ch.italic : cur.italic;
      const styleChanged = family !== "original" || bold !== cur.bold || italic !== cur.italic;
      const bbox = [run.bbox[0] + dx, run.bbox[1] + dy, run.bbox[2] + dx, run.bbox[3] + dy];
      const baseY = run.origin[1] + dy;
      const oldWidth = run.bbox[2] - run.bbox[0];
      const align = ch.align || (run.rtl || run.align === "right" ? "right" : "left");
      const anchorX = align === "right" ? bbox[2] : align === "center" ? (bbox[0] + bbox[2]) / 2 : bbox[0];
      if (hasRTL(text) || run.rtl) {
        if (!this.writeComplex) throw new Error("Arabic support is still loading. Try again in a moment.");
        if (!ch.virtual) this.deleteRun(pageIndex, run);
        if (!text.trim()) return { mode: "deleted" };
        const fam = family !== "original" ? family : cur.family;
        const latinName = styleChanged ? this.base14Name(fam, bold, italic) : (run.latinFont ? this.fallbackFor(run.latinFont) : undefined);
        const arKey = family !== "original"
          ? (family === "Times" ? "naskh-" : "sans-") + (bold ? "700" : "400")
          : this.arabicKeyFor(bold === cur.bold ? run.fontName : (run.fontName || "").replace(/bold/ig, ""), bold);
        const res = this.writeComplex(pageIndex, text, size, color, [anchorX, baseY], align, run.fontName, { latinName, arKey, italic });
        return { mode: "shaped", arKey: res.arKey, missing: res.missing, align, overflow: res.width > oldWidth + size * 0.5 ? res.width - oldWidth : 0 };
      }
      const { obj } = this.toPdf(pageIndex);
      const found = this.findFontResource(obj, run.fontName);
      let mode = "original", fontKey = null, enc = null, fallbackName = null, missing = [], notInFile = [];
      if (styleChanged || ch.forceFallback) {
        // the user picked another font: use the matching standard font
      } else if (found && found.ref && found.ref.isIndirect()) {
        const info = this.fontInfo(found.obj);
        enc = this.encodeWithOriginal(info, text, size);
        if (enc.ok) fontKey = found.key || "PEF" + (++this.counter);
        else notInFile = enc.missing;
      } else {
        notInFile = ["(font object can't be reused)"];
      }
      if (!fontKey) {
        mode = styleChanged ? "styled" : "fallback";
        fallbackName = styleChanged ? this.base14Name(family !== "original" ? family : cur.family, bold, italic) : this.fallbackFor(run.fontName);
      }
      if (fallbackName && needsUnicode(text)) {
        if (!this.writeComplex) throw new Error("Extra fonts are still loading. Try again in a moment.");
        if (!ch.virtual) this.deleteRun(pageIndex, run);
        if (!text.trim()) return { mode: "deleted" };
        const res = this.writeComplex(pageIndex, text, size, color, [anchorX, baseY], align, run.fontName, { latinName: fallbackName, italic: false });
        return { mode, fallbackName: LIB_FOR[fallbackName] || fallbackName, missing: res.missing, notInFile, align, unicode: true, otherScripts: fontKeysFor(text).length > 0,
          overflow: res.width > oldWidth + size * 0.5 ? res.width - oldWidth : 0 };
      }
      if (!ch.virtual) this.deleteRun(pageIndex, run);
      if (!text.trim()) return { mode: "deleted" };
      const { obj: obj2, m } = this.toPdf(pageIndex);
      if (!fallbackName) {
        // redaction drops fonts that are no longer used; put the original font back under its key
        const fonts = ensureDictIn(this.doc, ensureDict(this.doc, obj2, "Resources"), "Font");
        const cur = fonts.get(fontKey);
        if (!cur.isIndirect() || cur.asIndirect() !== found.ref.asIndirect()) fonts.put(fontKey, found.ref);
      }
      if (fallbackName) {
        fontKey = this.addBase14(obj2, fallbackName);
        enc = this.encodeLatin(text, fallbackName, size);
        missing = enc.missing;
      }
      const x = align === "right" ? anchorX - enc.width : align === "center" ? anchorX - enc.width / 2 : anchorX;
      this.appendContent(obj2, textOps(fontKey, size, color, m, [x, baseY], enc.hex));
      return { mode, fallbackName, missing, notInFile, align, overflow: enc.width > oldWidth + size * 0.5 ? enc.width - oldWidth : 0 };
    }

    // Width of `text` in this line's own font when every letter is in the file, else in the
    // standard font the line would fall back to. Used to wrap paragraphs.
    measureForRun(pageIndex, run, text, fallback = false) {
      if (!fallback) try {
        const { obj } = this.toPdf(pageIndex);
        const found = this.findFontResource(obj, run.fontName);
        if (found && found.ref && found.ref.isIndirect()) {
          const e = this.encodeWithOriginal(this.fontInfo(found.obj), text, run.size);
          if (e.ok) return { width: e.width, original: true };
        }
      } catch (_) {}
      return { width: this.encodeLatin(text, this.fallbackFor(run.fontName), run.size).width, original: false };
    }

    addText(pageIndex, pt, text, size, color, family) {
      if (needsShaping(text)) {
        if (!this.writeComplex) throw new Error("Arabic support is still loading. Try again in a moment.");
        const fam = family || "Helvetica";
        const res = this.writeComplex(pageIndex, text, size, color, pt, "left", fam, { latinName: fam, arKey: (/Times/.test(fam) ? "naskh-" : "sans-") + (/Bold/.test(fam) ? "700" : "400") });
        return { missing: res.missing };
      }
      const { obj, m } = this.toPdf(pageIndex);
      const name = family || "Helvetica";
      const key = this.addBase14(obj, name);
      const enc = this.encodeLatin(text, name, size);
      this.appendContent(obj, textOps(key, size, color, m, pt, enc.hex));
      return { missing: enc.missing };
    }

    // ---------- text boxes ----------
    // A text box is one marked block in the page content: /PEBox <</D (base64 json)>> BDC ... EMC.
    // The json keeps the box settings (position, width, font, text) so it can be edited and
    // re-wrapped later, even after the file is saved and opened again.
    boxFont(meta) {
      return this.base14Name(meta.family || "Helvetica", !!meta.bold, !!meta.italic);
    }
    measure(text, meta) {
      if (needsShaping(text)) {
        if (!this.layoutComplex) throw new Error("Arabic support is still loading. Try again in a moment.");
        return this.layoutComplex(text, meta.size, this.boxFont(meta), this.boxFont(meta), this.boxArKey(meta)).width;
      }
      return this.encodeLatin(text, this.boxFont(meta), meta.size).width;
    }
    boxArKey(meta) { return (meta.family === "Times" ? "naskh-" : "sans-") + (meta.bold ? "700" : "400"); }
    wrapBox(meta) {
      const lines = [];
      // break points: spaces, and between letters of scripts written without spaces (Chinese, Japanese, Thai)
      const TOK = /( +|[฀-๿⺀-鿿豈-﫿가-힯][、。，！？：；」』ัิ-ฺ็-๎]*)/u;
      const fits = (t) => this.measure(t.trimEnd(), meta) <= meta.w;
      for (const para of String(meta.text).split("\n")) {
        if (!meta.w || meta.w <= 0) { lines.push(para); continue; }
        const toks = para.split(TOK).filter((t) => t);
        let cur = "";
        const breakLong = () => { // a single piece wider than the box: cut it by characters
          while (cur && !fits(cur) && [...cur].length > 1) {
            const ch = [...cur]; let k = ch.length - 1;
            while (k > 1 && !fits(ch.slice(0, k).join(""))) k--;
            lines.push(ch.slice(0, k).join("")); cur = ch.slice(k).join("");
          }
        };
        for (const wd of toks) {
          if (!cur) { cur = /^ +$/.test(wd) ? "" : wd; breakLong(); continue; }
          if (fits(cur + wd)) { cur += wd; continue; }
          lines.push(cur.trimEnd());
          cur = /^ +$/.test(wd) ? "" : wd;
          breakLong();
        }
        lines.push(cur.trimEnd());
      }
      return lines;
    }
    writeBox(pageIndex, meta) {
      meta = { family: "Helvetica", bold: false, italic: false, align: "auto", color: [0, 0, 0], ...meta };
      meta.id = meta.id || "b" + Date.now().toString(36) + (++this.counter);
      const lines = this.wrapBox(meta);
      const lh = meta.size * 1.3;
      const widths = lines.map((l) => (l.trim() ? this.measure(l, meta) : 0));
      const boxW = meta.w > 0 ? meta.w : Math.max(10, ...widths);
      const { obj, m } = this.toPdf(pageIndex);
      const collect = [];
      const missing = new Set();
      const latin = this.boxFont(meta);
      let key = null;
      lines.forEach((line, k) => {
        if (!line.trim()) return;
        const base = meta.y + meta.size * 0.9 + k * lh;
        const rtl = hasRTL(line) && bidiRuns(line).paraRtl;
        const al = meta.align === "auto" ? (rtl ? "right" : "left") : meta.align;
        const ax = al === "right" ? meta.x + boxW : al === "center" ? meta.x + boxW / 2 : meta.x;
        if (needsShaping(line)) {
          const r = this.writeComplex(pageIndex, line, meta.size, meta.color, [ax, base], al, latin, { latinName: latin, arKey: this.boxArKey(meta), italic: meta.italic, collect });
          r.missing.forEach((c) => missing.add(c));
        } else {
          key = key || this.addBase14(obj, latin);
          const enc = this.encodeLatin(line, latin, meta.size);
          enc.missing.forEach((c) => missing.add(c));
          const x = al === "right" ? ax - enc.width : al === "center" ? ax - enc.width / 2 : ax;
          collect.push(textOps(key, meta.size, meta.color, m, [x, base], enc.hex));
        }
      });
      meta.h = Math.max(1, lines.length) * lh;
      meta.bw = boxW;
      const data = b64(JSON.stringify(meta));
      this.appendContent(this.toPdf(pageIndex).obj, `/PEBox <</D (${data})>> BDC\n${collect.join("")}EMC\n`);
      return { meta, missing: [...missing] };
    }
    // all boxes drawn on a page, with where their bytes are
    findBoxes(pageIndex) {
      const out = [];
      try {
        const obj = this.page(pageIndex).getObject();
        const c = obj.get("Contents");
        const streams = [];
        if (c.isArray()) for (let k = 0; k < c.length; k++) streams.push(c.get(k)); else if (!c.isNull()) streams.push(c);
        streams.forEach((st, si) => {
          const data = st.readStream().asUint8Array();
          if (data.length > 4e6) return;
          const txt = latin1(data);
          if (txt.indexOf("PEBox") < 0) return;
          const re = /\/PEBox\s*<<\s*\/D\s*\(([A-Za-z0-9+\/=\s]*)\)\s*>>\s*BDC/g;
          let mm;
          while ((mm = re.exec(txt))) {
            let meta; try { meta = JSON.parse(unb64(mm[1].replace(/\s/g, ""))); } catch (_) { continue; }
            // find the matching EMC
            const tok = /\b(BDC|BMC|EMC)\b/g; tok.lastIndex = re.lastIndex;
            let depth = 1, end = -1, t;
            while ((t = tok.exec(txt))) { depth += t[1] === "EMC" ? -1 : 1; if (depth === 0) { end = tok.lastIndex; break; } }
            if (end < 0) continue;
            out.push({ id: meta.id, meta, si, start: mm.index, end, stream: st, data, bbox: [meta.x, meta.y, meta.x + (meta.bw || meta.w || 10), meta.y + (meta.h || meta.size)] });
          }
        });
      } catch (e) { /* best effort */ }
      return out;
    }
    removeBox(pageIndex, id) {
      const b = this.findBoxes(pageIndex).find((x) => x.id === id);
      if (!b) throw new Error("This text box was not found any more.");
      const d = b.data;
      const out = new Uint8Array(d.length - (b.end - b.start));
      out.set(d.subarray(0, b.start), 0); out.set(d.subarray(b.end), b.start);
      b.stream.writeStream(out);
      return b.meta;
    }
    updateBox(pageIndex, id, changes) {
      const old = this.removeBox(pageIndex, id);
      const meta = { ...old, ...changes, id: old.id };
      if (!String(meta.text).trim()) return { meta: null, missing: [] };
      return this.writeBox(pageIndex, meta);
    }

    // ---------- images ----------
    // Find the page XObject that draws this image and is used exactly once in the page's own
    // content, so it can be removed precisely (no redaction box, nothing else touched).
    findImageXObject(pageIndex, img) {
      const { obj } = this.toPdf(pageIndex);
      const res = obj.getInheritable("Resources");
      if (!res.isDictionary()) return null;
      const xo = res.get("XObject");
      if (!xo.isDictionary()) return null;
      const W = img.image ? img.image.getWidth() : 0, H = img.image ? img.image.getHeight() : 0;
      const cands = [];
      xo.forEach((v, k) => {
        const d = v.resolve();
        if (!(v.isStream() || d.isStream()) || d.get("Subtype").asName() !== "Image") return;
        if (W && (d.get("Width").asNumber() !== W || d.get("Height").asNumber() !== H)) return;
        cands.push({ name: String(k), ref: v });
      });
      if (!cands.length) return null;
      const streams = [];
      const c = obj.get("Contents");
      if (c.isArray()) for (let k = 0; k < c.length; k++) streams.push(c.get(k)); else if (!c.isNull()) streams.push(c);
      const hits = [];
      const datas = streams.map((st) => st.readStream().asUint8Array());
      for (const cd of cands) {
        const pat = new TextEncoder().encode("/" + cd.name);
        datas.forEach((data, si) => {
          for (const at of findAll(data, pat)) {
            // must be followed by optional whitespace then "Do" and a delimiter
            let j = at + pat.length;
            if (j < data.length && !isWs(data[j])) continue;
            while (j < data.length && isWs(data[j])) j++;
            if (data[j] === 68 && data[j + 1] === 111 && (j + 2 >= data.length || !isRegular(data[j + 2]))) hits.push({ cd, si, at, end: j + 2 });
          }
        });
      }
      let hit = hits.length === 1 ? hits[0] : null;
      if (hits.length > 1) {
        // same-size images: pick the one whose "cm" right before the Do matches where this image is drawn
        const want = mulM(mulM([1, 0, 0, -1, 0, 1], img.transform), this.toPdf(pageIndex).m);
        const tol = 0.05 * (Math.abs(want[0]) + Math.abs(want[1]) + Math.abs(want[2]) + Math.abs(want[3])) + 0.5;
        const ok = hits.filter((h) => {
          const d = h.cd && datas[h.si];
          const txt = String.fromCharCode(...d.subarray(Math.max(0, h.at - 200), h.at));
          const mm = /(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+cm\s*$/.exec(txt);
          return mm && mm.slice(1).every((v, k) => Math.abs(+v - want[k]) < tol);
        });
        if (ok.length === 1) hit = ok[0];
      }
      if (!hit) {
        // can't tell which drawing to cut, but if they all draw the same picture, remember it
        const names = new Set(hits.map((h) => h.cd.name));
        return names.size === 1 ? { ambiguous: true, ref: hits[0].cd.ref } : null;
      }
      return { ...hit, streams, datas };
    }

    removeImage(pageIndex, img) {
      const found = this.findImageXObject(pageIndex, img);
      const hit = found && !found.ambiguous ? found : null;
      if (hit) {
        const data = hit.datas[hit.si];
        const out = new Uint8Array(data.length - (hit.end - hit.at));
        out.set(data.subarray(0, hit.at), 0); out.set(data.subarray(hit.end), hit.at);
        hit.streams[hit.si].writeStream(out);
        return { ref: hit.cd.ref, precise: true };
      }
      const [x0, y0, x1, y1] = img.bbox;
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      this.redact(pageIndex, [cx - 1, cy - 1, cx + 1, cy + 1], "image");
      return { ref: found ? found.ref : null, precise: false };
    }

    deleteImage(pageIndex, img) { return this.removeImage(pageIndex, img); }

    gsFor(pageObj, opacity) {
      const res = ensureDict(this.doc, pageObj, "Resources");
      const eg = ensureDictIn(this.doc, res, "ExtGState");
      const op = Math.round(Math.max(0, Math.min(1, opacity)) * 100) / 100;
      let key = null;
      eg.forEach((v, k) => { if (!key && String(k).startsWith("PEGS") && Math.abs(v.resolve().get("ca").asNumber() - op) < 0.001) key = String(k); });
      if (!key) {
        key = "PEGS" + (++this.counter);
        const d = this.doc.newDictionary(); d.put("Type", this.doc.newName("ExtGState")); d.put("ca", op); d.put("CA", op);
        eg.put(key, this.doc.addObject(d));
      }
      return key;
    }
    // Add a picture to the file as a new image object.
    // MuPDF's own addImage() keeps a cache (picture -> object number) that undo does not clear:
    // after an undo it can hand back an object that no longer exists, and the image then
    // disappears from the page and from the saved file. So the image is built in a scratch
    // document and copied in, which always makes a fresh, valid object.
    newImageObject(src) {
      // (copy the bytes: MuPDF takes over the buffer it is given)
      const image = src instanceof mupdf.Image ? src : new mupdf.Image(src instanceof Uint8Array ? src.slice() : src);
      const tmp = new mupdf.PDFDocument();
      try { return this.doc.graftObject(tmp.addImage(image)); }
      finally { try { tmp.destroy(); } catch (_) {} }
    }
    addImageXObject(pageObj, src) {
      let ref = src;
      if (!(src && typeof src.isIndirect === "function" && src.isIndirect())) ref = this.newImageObject(src);
      const res = ensureDict(this.doc, pageObj, "Resources");
      const xo = ensureDictIn(this.doc, res, "XObject");
      const key = "PEIm" + (++this.counter) + "_" + Date.now() % 100000;
      xo.put(key, ref);
      return key;
    }

    // Opacity we set earlier on this image (1 if none).
    imageOpacity(pageIndex, img) {
      const hit = this.findImageXObject(pageIndex, img);
      if (!hit || hit.ambiguous) return 1;
      const data = hit.datas[hit.si];
      const txt = String.fromCharCode(...data.subarray(Math.max(0, hit.at - 200), hit.at));
      const mm = /\/(PEGS\d+) gs\s+(?:-?[\d.]+\s+){6}cm\s*$/.exec(txt);
      if (!mm) return 1;
      const g = this.toPdf(pageIndex).obj.getInheritable("Resources").get("ExtGState").get(mm[1]);
      return g.isNull() ? 1 : g.resolve().get("ca").asNumber();
    }

    // Draw an image with centre (cx, cy), size w x h (points), rotation angle (radians, clockwise
    // on screen), mirror flag and opacity. `src` is an indirect image ref, a mupdf Image or bytes.
    placeImage(pageIndex, src, g, opacity = 1, layer = "front") {
      const { obj, m } = this.toPdf(pageIndex);
      const key = this.addImageXObject(obj, src);
      const gs = opacity < 0.999 ? `/${this.gsFor(obj, opacity)} gs ` : "";
      this.appendContent(obj, `q ${gs}${imageCm(g, m).map(n6).join(" ")} cm /${key} Do Q\n`, layer === "back");
    }

    // Move / resize / rotate / mirror / fade an image, or swap its picture (newSrc).
    // The old drawing command is removed and the image is drawn again, on top of the page
    // (layer "front") or underneath everything else (layer "back"). Default: images that cover
    // most of the page go to the back (they are usually backgrounds), others to the front.
    transformImage(pageIndex, img, g, opacity = 1, newSrc = null, layer = null) {
      const r = this.removeImage(pageIndex, img);
      const src = newSrc || r.ref || img.image;
      if (!src) throw new Error("This image can't be moved in this file.");
      if (!layer) {
        const s = this.pageSize(pageIndex);
        const [x0, y0, x1, y1] = img.bbox;
        layer = (x1 - x0) * (y1 - y0) > 0.5 * s.w * s.h ? "back" : "front";
      }
      this.placeImage(pageIndex, src, g, opacity, layer);
      return { precise: r.precise, layer };
    }

    // ---------- copy / paste ----------
    // What a copied image needs: the picture object already in the file (so pasting does not
    // store the picture again) and the decoded picture as a fallback.
    copyImage(pageIndex, img) {
      let ref = null;
      try { const f = this.findImageXObject(pageIndex, img); if (f) ref = f.ambiguous ? f.ref : f.cd.ref; } catch (_) {}
      const image = img.image || null;
      return { ref, image, w: image ? image.getWidth() : 0, h: image ? image.getHeight() : 0 };
    }
    // the stored object may be gone after an undo: only reuse it if it is still that picture
    validImageRef(ref, w, h) {
      try {
        const d = ref.resolve();
        if (!d.isStream() || d.get("Subtype").asName() !== "Image") return false;
        return !w || (d.get("Width").asNumber() === w && d.get("Height").asNumber() === h);
      } catch (_) { return false; }
    }
    pasteImage(pageIndex, clip, g, opacity = 1) {
      const src = clip.ref && this.validImageRef(clip.ref, clip.w, clip.h) ? clip.ref : clip.image;
      if (!src) throw new Error("The copied image is no longer available.");
      this.placeImage(pageIndex, src, g, opacity, "front");
    }

    addImage(pageIndex, bytes, rect) {
      const [x0, y0, x1, y1] = rect;
      this.placeImage(pageIndex, bytes, { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, angle: 0, flip: 1 });
    }
  }

  function textOps(fontKey, size, color, m, origin, hex) {
    const [px, py] = tp(m, origin[0], origin[1]);
    // m maps page(top-left) -> PDF space; text direction vector (1,0) and up (0,-1)
    const ux = m[0], uy = m[1], vx = -m[2], vy = -m[3];
    let col = "0 g";
    if (color && color.length === 3) col = `${n4(color[0])} ${n4(color[1])} ${n4(color[2])} rg`;
    else if (color && color.length === 4) col = `${n4(color[0])} ${n4(color[1])} ${n4(color[2])} ${n4(color[3])} k`;
    else if (color && color.length === 1) col = `${n4(color[0])} g`;
    return `q BT /${fontKey} ${n4(size)} Tf ${col} 0 Tr 0 Tc 0 Tw 100 Tz ${n4(ux)} ${n4(uy)} ${n4(vx)} ${n4(vy)} ${n4(px)} ${n4(py)} Tm <${hex}> Tj ET Q\n`;
  }

  return { Editor, mul, inv };
}

// ---------- helpers ----------
function b64(s) { const u = new TextEncoder().encode(s); let bin = ""; for (const x of u) bin += String.fromCharCode(x); return btoa(bin); }
function unb64(s) { const bin = atob(s); const u = new Uint8Array(bin.length); for (let k = 0; k < bin.length; k++) u[k] = bin.charCodeAt(k); return new TextDecoder().decode(u); }
function latin1(d) { let s = ""; for (let k = 0; k < d.length; k += 8192) s += String.fromCharCode.apply(null, d.subarray(k, k + 8192)); return s; }
// fitz image transform (unit square -> page space, (0,0) = image top-left) -> centre/size/angle
// Make a PDF smaller: recompress big pictures as JPEG at a lower resolution, drop unused objects.
// level: "light" (only clean up), "medium" (max 2000 px, quality 75), "strong" (max 1400 px, quality 60)
export function compressPdf(mupdf, bytes, level = "medium") {
  const doc = new mupdf.PDFDocument(bytes);
  let changed = 0;
  try {
    if (level !== "light") {
      const maxSide = level === "strong" ? 1400 : 2000, q = level === "strong" ? 60 : 75;
      const n = doc.countObjects();
      for (let k = 1; k < n; k++) {
        let obj;
        try { obj = doc.newIndirect(k); if (!obj.isStream()) continue; } catch (_) { continue; }
        try {
          // Use the reference itself: resolve() on a stream makes MuPDF save some images without their data.
          const d = obj;
          if (d.get("Subtype").toString() !== "/Image") continue;
          if (d.get("ImageMask").toString() === "true" || !d.get("SMask").isNull() || !d.get("Mask").isNull()) continue;
          const W = d.get("Width").asNumber(), H = d.get("Height").asNumber();
          if (W * H < 160000) continue;
          const raw = obj.readRawStream().asUint8Array().length;
          const img = doc.loadImage(obj);
          let pix = img.toPixmap();
          const cs = pix.getColorSpace();
          const gray = cs && cs.getNumberOfComponents() === 1;
          if (!gray && cs && cs.getNumberOfComponents() !== 3) pix = pix.convertToColorSpace(mupdf.ColorSpace.DeviceRGB);
          else if (pix.getAlpha()) pix = pix.convertToColorSpace(gray ? mupdf.ColorSpace.DeviceGray : mupdf.ColorSpace.DeviceRGB);
          const s = Math.min(1, maxSide / Math.max(W, H));
          const nw = Math.max(1, Math.round(W * s)), nh = Math.max(1, Math.round(H * s));
          if (s < 1) pix = pix.warp([[0, 0], [W, 0], [W, H], [0, H]], nw, nh);
          const jpg = pix.asJPEG(q).slice();
          if (jpg.length >= raw * 0.9) continue;
          obj.writeRawStream(jpg);
          d.put("Filter", doc.newName("DCTDecode"));
          d.put("Width", nw); d.put("Height", nh); d.put("BitsPerComponent", 8);
          d.put("ColorSpace", doc.newName(gray ? "DeviceGray" : "DeviceRGB"));
          for (const key of ["DecodeParms", "Decode", "Length1"]) try { d.delete(key); } catch (_) {}
          changed++;
        } catch (_) { /* leave this picture as it is */ }
      }
    }
    try { doc.subsetFonts(); } catch (_) {}
    const out = doc.saveToBuffer("garbage=deduplicate,compress,compress-images,compress-fonts").asUint8Array().slice();
    return { bytes: out, images: changed };
  } finally { try { doc.destroy(); } catch (_) {} }
}

export function imageGeom(t) {
  const [a, b, c, d, e, f] = t;
  const w = Math.hypot(a, b), h = Math.hypot(c, d);
  const det = a * d - b * c;
  return { cx: e + a / 2 + c / 2, cy: f + b / 2 + d / 2, w, h, angle: Math.atan2(b, a), flip: det < 0 ? -1 : 1 };
}
// geometry -> PDF "cm" operands for drawing the image XObject
function imageCm(g, m) {
  const cs = Math.cos(g.angle), sn = Math.sin(g.angle), s = g.flip || 1;
  const a = g.w * cs, b = g.w * sn, c = -g.h * sn * s, d = g.h * cs * s;
  const e = g.cx - a / 2 - c / 2, f = g.cy - b / 2 - d / 2;
  // fitz = FLIP . cm . ctm  =>  cm = FLIP . fitz . inv(ctm)
  const M = mulM(mulM([1, 0, 0, -1, 0, 1], [a, b, c, d, e, f]), m);
  return M;
}
function invM(t) {
  const det = t[0] * t[3] - t[1] * t[2];
  if (Math.abs(det) < 1e-12) return null;
  const a = t[3] / det, b = -t[1] / det, c = -t[2] / det, d = t[0] / det;
  return [a, b, c, d, -(t[4] * a + t[5] * c), -(t[4] * b + t[5] * d)];
}
const n6 = (v) => (Math.round(v * 1e6) / 1e6).toString();
function mulM(p, q) {
  return [p[0] * q[0] + p[1] * q[2], p[0] * q[1] + p[1] * q[3], p[2] * q[0] + p[3] * q[2], p[2] * q[1] + p[3] * q[3],
    p[4] * q[0] + p[5] * q[2] + q[4], p[4] * q[1] + p[5] * q[3] + q[5]];
}
function* findAll(data, pat) {
  outer: for (let i = 0; i + pat.length <= data.length; i++) {
    if (data[i] !== pat[0]) continue;
    for (let k = 1; k < pat.length; k++) if (data[i + k] !== pat[k]) continue outer;
    if (i > 0 && isRegular(data[i - 1]) ) continue;
    yield i;
  }
}
function isWs(b) { return b === 32 || b === 10 || b === 13 || b === 9 || b === 12 || b === 0; }
function isRegular(b) { return !isWs(b) && !"()<>[]{}/%".includes(String.fromCharCode(b)); }
function ensureDict(doc, obj, key) {
  let d = obj.getInheritable(key);
  if (!d.isDictionary()) { d = doc.newDictionary(); obj.put(key, d); }
  else if (obj.get(key).isNull()) { // inherited: copy onto the page so we don't touch siblings
    const copy = doc.newDictionary();
    d.forEach((v, k) => copy.put(k, v));
    obj.put(key, copy); d = copy;
  }
  return obj.get(key).resolve();
}
function ensureDictIn(doc, dict, key) {
  let d = dict.get(key);
  if (!d.isDictionary()) { dict.put(key, doc.newDictionary()); }
  return dict.get(key).resolve();
}
function unionQuads(qs) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const q of qs) for (let k = 0; k < 8; k += 2) {
    x0 = Math.min(x0, q[k]); x1 = Math.max(x1, q[k]); y0 = Math.min(y0, q[k + 1]); y1 = Math.max(y1, q[k + 1]);
  }
  return [x0, y0, x1, y1];
}
function sameColor(a, b) {
  if (a.length !== b.length) return false;
  for (let k = 0; k < a.length; k++) if (Math.abs(a[k] - b[k]) > 0.01) return false;
  return true;
}
export function cleanFontName(n) {
  return n.replace(/^[A-Z]{6}\+/, "").replace(/[-,]/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/\bMT\b|\bPS\b/g, "").trim();
}
function hexToUnicode(h) {
  let s = "";
  for (let k = 0; k + 4 <= h.length; k += 4) s += String.fromCharCode(parseInt(h.substr(k, 4), 16));
  return s;
}
function parseToUnicode(src, info) {
  const cs = /begincodespacerange\s*<([0-9a-fA-F]+)>/.exec(src);
  if (cs) info.codeLen = cs[1].length / 2;
  const put = (code, uni) => { if (uni && !info.uni2code.has(uni)) info.uni2code.set(uni, code); };
  for (const blk of src.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) {
    for (const m of blk[1].matchAll(/<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]*)>/g)) put(parseInt(m[1], 16), hexToUnicode(m[2]));
  }
  for (const blk of src.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
    const body = blk[1];
    const re = /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*(<([0-9a-fA-F]+)>|\[([^\]]*)\])/g;
    let m;
    while ((m = re.exec(body))) {
      const lo = parseInt(m[1], 16), hi = parseInt(m[2], 16);
      if (hi - lo > 5000) continue;
      if (m[4] !== undefined) {
        const base = m[4];
        const last = parseInt(base.slice(-4), 16);
        for (let c = lo; c <= hi; c++) put(c, hexToUnicode(base.slice(0, -4) + (last + c - lo).toString(16).padStart(4, "0")));
      } else {
        const items = [...m[5].matchAll(/<([0-9a-fA-F]*)>/g)].map((x) => x[1]);
        items.forEach((h, k) => put(lo + k, hexToUnicode(h)));
      }
    }
  }
}
// Windows-1252 (WinAnsi) unicode -> code
const WINANSI = new Map();
for (let c = 32; c < 127; c++) WINANSI.set(String.fromCharCode(c), c);
for (let c = 160; c < 256; c++) WINANSI.set(String.fromCharCode(c), c);
[[0x20ac, 128], [0x201a, 130], [0x192, 131], [0x201e, 132], [0x2026, 133], [0x2020, 134], [0x2021, 135], [0x2c6, 136], [0x2030, 137], [0x160, 138], [0x2039, 139], [0x152, 140], [0x17d, 142], [0x2018, 145], [0x2019, 146], [0x201c, 147], [0x201d, 148], [0x2022, 149], [0x2013, 150], [0x2014, 151], [0x2dc, 152], [0x2122, 153], [0x161, 154], [0x203a, 155], [0x153, 156], [0x17e, 158], [0x178, 159]]
  .forEach(([u, c]) => WINANSI.set(String.fromCharCode(u), c));

// ---------- right-to-left (Arabic, Hebrew) support ----------
export const RTL_RE = /[֐-ࣿיִ-﷿ﹰ-﻿]/;
const AN_RE = /[٠-٩۰-۹]/;
const L_RE = /\p{L}/u;
export const hasRTL = (s) => RTL_RE.test(s);
// letters the 14 standard PDF fonts can't show (Turkish İ Ğ Ş, Polish, Czech, Vietnamese, ...)
const AR_BLOCK = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
export const needsUnicode = (s) => { for (const c of s) if (!AR_BLOCK.test(c) && !WINANSI.has(c) && c > "\u001f") return true; return false; };
// writing systems with their own bundled Noto font (loaded only when such letters are typed)
const SCRIPT_FONTS = [
  [/[\u0590-\u05FF\uFB1D-\uFB4F]/, "he"],
  [/[\u0900-\u097F\uA8E0-\uA8FF\u1CD0-\u1CFF]/, "deva"],
  [/[\u0980-\u09FF]/, "beng"],
  [/[\u0E00-\u0E7F]/, "thai"],
];
export const CJK_RE = /[\u1100-\u11FF\u2E80-\u9FFF\uA960-\uA97F\uAC00-\uD7FF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFFEF]|[\uD840-\uD87F][\uDC00-\uDFFF]/;
// Chinese / Japanese glyphs come in ~100 small chunk files of Noto Sans SC, Korean (Hangul) in chunks of
// Noto Sans KR; the maps say which chunk holds which character.
let CJK_MAP = null, KR_MAP = null;
export function setCjkMap(m, kr) { CJK_MAP = m; KR_MAP = kr || KR_MAP; }
const HANGUL_RE = /[\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7FF]/;
function findRange(map, cp) {
  if (!map) return null;
  let lo = 0, hi = map.length - 1;
  while (lo <= hi) { const mid = (lo + hi) >> 1, r = map[mid]; if (cp < r[0]) hi = mid - 1; else if (cp > r[1]) lo = mid + 1; else return r[2]; }
  return null;
}
function cjkKey(c) {
  const cp = c.codePointAt(0);
  if (HANGUL_RE.test(c)) { const n = findRange(KR_MAP, cp); return n === null ? null : "kr-" + n; }
  const n = findRange(CJK_MAP, cp); return n === null ? null : "sc-" + n;
}
// font key for a letter of another writing system (null = Latin/symbol fonts)
export function scriptKey(c, bold) {
  for (const [re, k] of SCRIPT_FONTS) if (re.test(c)) return k + (bold ? "-700" : "-400");
  if (CJK_RE.test(c)) return cjkKey(c);
  return null;
}
// every font file a text may need (both weights for the small script fonts)
export function fontKeysFor(text) {
  const keys = new Set();
  for (const c of text) {
    const k = scriptKey(c, false);
    if (!k) continue;
    if (/^(sc|kr)-/.test(k)) keys.add(k); else { keys.add(k); keys.add(k.replace("-400", "-700")); }
  }
  return [...keys];
}
export const needsShaping = (s) => hasRTL(s) || needsUnicode(s);
// standard font -> bundled Liberation font (same widths as Arial / Times New Roman / Courier New, full Latin)
export const LIB_FOR = {
  "Helvetica": "LiberationSans-Regular", "Helvetica-Bold": "LiberationSans-Bold", "Helvetica-Oblique": "LiberationSans-Italic", "Helvetica-BoldOblique": "LiberationSans-BoldItalic",
  "Times-Roman": "LiberationSerif-Regular", "Times-Bold": "LiberationSerif-Bold", "Times-Italic": "LiberationSerif-Italic", "Times-BoldItalic": "LiberationSerif-BoldItalic",
  "Courier": "LiberationMono-Regular", "Courier-Bold": "LiberationMono-Bold", "Courier-Oblique": "LiberationMono-Italic", "Courier-BoldOblique": "LiberationMono-BoldItalic",
};

function isRtlRun(chars) {
  let r = 0, l = 0;
  for (const ch of chars) { if (RTL_RE.test(ch.c) && !AN_RE.test(ch.c)) r++; else if (L_RE.test(ch.c)) l++; }
  return r > 0 && r >= l;
}

// Rebuild the logical (typing) order of a line from glyph origins (pen positions are
// reliable even when glyph boxes are not): visual order -> bidi levels -> reverse RTL runs.
function logicalText(chars, rtl) {
  const clean = (t) => t.normalize("NFKC").replace(/[\uFFFD\u200B]/g, "").replace(/\s+/g, " ").normalize("NFC").trim();
  const ord = [...chars].sort((p, q) => p.idx - q.idx);
  if (!ord.some((c) => RTL_RE.test(c.c))) return clean(ord.map((c) => c.c).join(""));
  const vis = ord.map((c, k) => ({ c: c.c, key: c.origin[0], idx: k, w: c.x1 - c.x0, x1: c.x1 }));
  for (let k = 0; k < vis.length; k++) {
    const v = vis[k];
    // lam-alef ligature reported as lam + zero-width alef at the lam's right edge
    if (/[\u0622\u0623\u0625\u0627]/.test(v.c) && v.w < 0.3) {
      const lam = vis.find((o) => o.c === "\u0644" && Math.abs(o.x1 - v.key) < 0.6);
      if (lam) v.key = lam.key - 0.01;
    }
  }
  vis.sort((p, q) => {
    if (Math.abs(p.key - q.key) > 0.05) return p.key - q.key;
    const pm = /\p{M}/u.test(p.c), qm = /\p{M}/u.test(q.c);
    if (pm !== qm) return RTL_RE.test(pm ? q.c : p.c) ? (pm ? -1 : 1) : (pm ? 1 : -1);
    return rtl ? q.idx - p.idx : p.idx - q.idx;
  });
  const { runs } = bidiRuns(vis.map((v) => v.c).join(""), rtl);
  // bidiRuns treats its input as logical and returns visual; the reordering is symmetric
  return clean(runs.map((r) => (r.level % 2 ? [...r.text].reverse().join("") : r.text)).join(""));
}

// Simplified Unicode bidi: returns runs [{text, level}] in VISUAL order (left to right).
function bidiRuns(text, forceRtl) {
  const chars = [...text];
  const cls = chars.map((c) => (AN_RE.test(c) || /[0-9]/.test(c) ? "EN" : RTL_RE.test(c) ? "R" : L_RE.test(c) ? "L" : "N"));
  const firstStrong = cls.find((c) => c === "R" || c === "L");
  const paraRtl = forceRtl === undefined ? firstStrong === "R" : forceRtl;
  // number separators between digits belong to the number
  for (let k = 1; k + 1 < chars.length; k++) if (cls[k] === "N" && /[.,:\/٫٬]/.test(chars[k]) && cls[k - 1] === "EN" && cls[k + 1] === "EN") cls[k] = "EN";
  const strongAt = (k) => (cls[k] === "R" ? "R" : cls[k] === "L" ? "L" : cls[k] === "EN" ? (paraRtl ? "R" : "L") : null);
  const lv = cls.map((c) => (c === "R" ? 1 : c === "L" ? (paraRtl ? 2 : 0) : c === "EN" ? (paraRtl ? 2 : 0) : -1));
  for (let k = 0; k < chars.length; k++) if (lv[k] < 0) {
    let p = null, n = null;
    for (let j = k - 1; j >= 0 && !p; j--) p = strongAt(j);
    for (let j = k + 1; j < chars.length && !n; j++) n = strongAt(j);
    const dir = p && p === n ? p : paraRtl ? "R" : "L";
    lv[k] = dir === "R" ? 1 : paraRtl ? 2 : 0;
  }
  if (!paraRtl) for (let k = 0; k < chars.length; k++) if (cls[k] === "EN") { // digits inside Arabic text in an LTR paragraph
    let p = null; for (let j = k - 1; j >= 0 && !p; j--) p = cls[j] === "R" ? "R" : cls[j] === "L" ? "L" : null;
    if (p === "R") lv[k] = 2;
  }
  const runs = [];
  chars.forEach((c, k) => { const last = runs[runs.length - 1]; if (last && last.level === lv[k]) last.text += c; else runs.push({ text: c, level: lv[k] }); });
  // L2: reverse sequences of runs at each level from the highest down to the lowest odd level
  const max = Math.max(...runs.map((r) => r.level)), minOdd = Math.min(...runs.map((r) => r.level).filter((l) => l % 2 === 1).concat([max + 1]));
  for (let L = max; L >= Math.max(1, Math.min(minOdd, max)); L--) {
    for (let k = 0; k < runs.length;) {
      if (runs[k].level >= L) { let j = k; while (j < runs.length && runs[j].level >= L) j++; runs.splice(k, j - k, ...runs.slice(k, j).reverse()); k = j; } else k++;
    }
  }
  return { runs, paraRtl };
}
const MIRROR = { "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<", "«": "»", "»": "«" };

// Install shaping (HarfBuzz) + Arabic font files. Called by the app before RTL edits.
export function installComplexText(EditorClass, mupdf, hb, fontFiles) {
  const cache = {};
  const getFont = (key) => {
    if (!cache[key]) {
      const bytes = fontFiles[key];
      const face = new hb.Face(new hb.Blob(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)));
      if (!bytes) throw new Error("Font " + key + " is still loading. Try again in a moment.");
      const nm = { "naskh-400": "NotoNaskhArabic", "naskh-700": "NotoNaskhArabic-Bold", "sans-400": "NotoSansArabic", "sans-700": "NotoSansArabic-Bold",
        "he-400": "NotoSansHebrew", "he-700": "NotoSansHebrew-Bold", "deva-400": "NotoSansDevanagari", "deva-700": "NotoSansDevanagari-Bold",
        "beng-400": "NotoSansBengali", "beng-700": "NotoSansBengali-Bold", "thai-400": "NotoSansThai", "thai-700": "NotoSansThai-Bold" }[key] || (/^(sc|kr)-/.test(key) ? (key.startsWith("sc") ? "NotoSansSC-" : "NotoSansKR-") + key.slice(3) : key);
      cache[key] = { mu: new mupdf.Font(nm, bytes), hb: new hb.Font(face), upem: face.upem || 1000 };
    }
    return cache[key];
  };
  const P = EditorClass.prototype;

  P.arabicKeyFor = function (fontName, forceBold) {
    const n = (fontName || "").toLowerCase();
    const bold = forceBold || /bold|black|heavy|semibold|demi/.test(n);
    const sans = /kufi|cairo|tajawal|almarai|tahoma|segoe|dejavu|sans|helvetica|ibm|noto ?sans|droid/.test(n) && !/naskh|times|traditional|amiri|lotus|simplified/.test(n);
    return (sans ? "sans-" : "naskh-") + (bold ? "700" : "400");
  };

  P.pdfFontRef = function (key) {
    this.arRefs = this.arRefs || {};
    let ref = this.arRefs[key];
    try { if (ref && !ref.resolve().get("BaseFont").isName()) ref = null; } catch (_) { ref = null; }
    if (!ref) { ref = this.doc.addFont(getFont(key).mu); this.arRefs[key] = ref; }
    this.ownFonts.add(getFont(key).mu.getName());
    this.ownFonts.add(String(key).replace(/-Regular$/, ""));
    try { this.ownFonts.add(ref.resolve().get("BaseFont").asName().replace(/^[A-Z]{6}\+/, "")); } catch (_) {}
    this.ownFonts.add({ "naskh-400": "NotoNaskhArabic-Regular", "naskh-700": "NotoNaskhArabic-Bold", "sans-400": "NotoSansArabic-Regular", "sans-700": "NotoSansArabic-Bold" }[key]);
    return ref;
  };
  P.pageFontKey = function (pageObj, ref, prefix) {
    const res = ensureDict(this.doc, pageObj, "Resources");
    const fonts = ensureDictIn(this.doc, res, "Font");
    const num = ref.asIndirect();
    let key = null;
    fonts.forEach((v, k) => { if (!key && v.isIndirect() && v.asIndirect() === num) key = k; });
    if (!key) { key = prefix + (++this.counter); fonts.put(key, ref); }
    return key;
  };

  // Keep a ToUnicode CMap on our Arabic font that covers every shaped glyph we wrote.
  P.updateToUnicode = function (arKey, pairs) {
    const ref = this.pdfFontRef(arKey);
    const f = ref.resolve();
    this.arUni = this.arUni || {};
    let map = this.arUni[arKey];
    if (!map) {
      map = new Map();
      const tu = f.get("ToUnicode");
      if (tu.isStream()) { const info = { uni2code: new Map(), codeLen: 2 }; parseToUnicode(tu.readStream().asString(), info); for (const [u, c] of info.uni2code) map.set(c, u); }
      this.arUni[arKey] = map;
    }
    let changed = false;
    for (const [gid, t] of pairs) if (t && !map.has(gid)) { map.set(gid, t); changed = true; }
    if (!changed && f.get("ToUnicode").isStream()) return;
    const lines = [...map].sort((a, b) => a[0] - b[0]).map(([g, t]) => `<${g.toString(16).padStart(4, "0")}> <${utf16hex(t)}>`);
    let body = "";
    for (let k = 0; k < lines.length; k += 100) { const ch = lines.slice(k, k + 100); body += `${ch.length} beginbfchar\n${ch.join("\n")}\nendbfchar\n`; }
    const cmap = `/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n${body}endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n`;
    f.put("ToUnicode", this.doc.addStream(cmap, {}));
  };

  // Lay out `text` (logical order) and return drawing pieces + total width.
  P.layoutComplex = function (text, size, origFontName, latinName, arKey) {
    const { runs, paraRtl } = bidiRuns(text);
    const ar = getFont(arKey);
    const latinMu = new mupdf.Font(latinName);
    const pieces = []; let pen = 0; const missing = []; const uni = [];
    const visual = runs.map((r) => (r.level % 2 ? [...r.text].reverse().map((c) => MIRROR[c] || c).join("") : r.text)).join("");
    const uniKey = needsUnicode(text) ? (LIB_FOR[latinName] || "LiberationSans-Regular") : null;
    const uniPairs = [];
    const useAr = (c, rtlLevel) => ar.mu.encodeCharacter(c.codePointAt(0)) > 0 && (RTL_RE.test(c) || rtlLevel || !/[\x21-\x7e]/.test(c));
    for (const run of runs) {
      const odd = run.level % 2 === 1;
      // split the run into font segments (logical order)
      const segs = [];
      for (const c of run.text) {
        const kind = useAr(c, odd) ? "ar" : "lat";
        const last = segs[segs.length - 1];
        if (last && last.kind === kind) last.text += c; else segs.push({ kind, text: c });
      }
      if (odd) segs.reverse();
      for (const sg of segs) {
        if (sg.kind === "ar") {
          const buf = new hb.Buffer();
          buf.addText(sg.text);
          buf.setDirection(odd ? hb.Direction.RTL : hb.Direction.LTR);
          buf.setScript("Arab"); buf.setLanguage("ar");
          hb.shape(ar.hb, buf);
          const k = size / ar.upem;
          const gl = [];
          const infos = buf.getGlyphInfosAndPositions();
          for (const g of infos) { gl.push({ gid: g.codepoint, x: pen + g.xOffset * k, y: g.yOffset * k, cluster: g.cluster }); pen += g.xAdvance * k; }
          // glyph -> text map for a ToUnicode table: the widest glyph of each cluster carries the cluster's text
          const starts = [...new Set(infos.map((g) => g.cluster))].sort((p, q) => p - q);
          const best = new Map();
          infos.forEach((g) => { const b0 = best.get(g.cluster); if (!b0 || g.xAdvance > b0.xAdvance) best.set(g.cluster, g); });
          for (const [cl, g] of best) {
            const i = starts.indexOf(cl);
            uni.push([g.codepoint, sg.text.slice(cl, i + 1 < starts.length ? starts[i + 1] : sg.text.length)]);
          }
          pieces.push({ kind: "ar", glyphs: gl });
          if (gl.some((g) => g.gid === 0)) missing.push("(some characters)");
        } else if (uniKey) {
          // shape with the bundled Liberation font (covers Turkish and other extended Latin);
          // symbols it lacks (₺, ✓, arrows...) come from DejaVu Sans
          const main = getFont(uniKey);
          const bold = /Bold/.test(uniKey);
          const subs = [];
          let prevKey = null;
          for (const c of sg.text) {
            let key = scriptKey(c, bold);
            if (key && !fontFiles[key]) key = null;
            // combining marks and spaces stay with the letters around them
            if (!key && prevKey && /[\p{M}\u200C\u200D]/u.test(c)) key = prevKey;
            if (!key) key = main.mu.encodeCharacter(c.codePointAt(0)) > 0 || !fontFiles["DejaVuSans"] ? uniKey : "DejaVuSans";
            prevKey = key;
            const last = subs[subs.length - 1];
            if (last && last.key === key) last.t += c; else subs.push({ key, t: c });
          }
          if (odd) subs.reverse();
          for (const sub of subs) {
          const lf = getFont(sub.key), t = sub.t;
          const buf = new hb.Buffer();
          buf.addText(t); buf.guessSegmentProperties(); buf.setDirection(odd ? hb.Direction.RTL : hb.Direction.LTR);
          hb.shape(lf.hb, buf);
          const k = size / lf.upem;
          const gl = [];
          const infos = buf.getGlyphInfosAndPositions();
          for (const g of infos) { gl.push({ gid: g.codepoint, x: pen + g.xOffset * k, y: g.yOffset * k }); pen += g.xAdvance * k; }
          const starts = [...new Set(infos.map((g) => g.cluster))].sort((p, q) => p - q);
          for (const g of infos) {
            const i = starts.indexOf(g.cluster);
            if (infos.find((x) => x.cluster === g.cluster) === g) uniPairs.push([sub.key, g.codepoint, t.slice(g.cluster, i + 1 < starts.length ? starts[i + 1] : t.length)]);
          }
          if (gl.some((g) => g.gid === 0)) missing.push(...[...t].filter((c) => lf.mu.encodeCharacter(c.codePointAt(0)) <= 0));
          pieces.push({ kind: "u", key: sub.key, glyphs: gl });
          }
        } else {
          let t = odd ? [...sg.text].reverse().map((c) => MIRROR[c] || c).join("") : sg.text;
          let hex = "";
          const start = pen;
          for (const c of t) {
            let code = WINANSI.get(c);
            if (code === undefined) { missing.push(c); code = 63; }
            hex += code.toString(16).padStart(2, "0");
            pen += latinMu.advanceGlyph(latinMu.encodeCharacter(code === 63 && c !== "?" ? 63 : c.codePointAt(0))) * size;
          }
          pieces.push({ kind: "lat", x: start, hex });
        }
      }
    }
    return { pieces, width: pen, paraRtl, missing, uni, visual, uniKey, uniPairs };
  };

  // Write laid-out text. anchor: {x, y} in page space; align 'left' starts at x, 'right' ends at x.
  P.writeComplex = function (pageIndex, text, size, color, anchor, align, origFontName, opts = {}) {
    const latinName = opts.latinName || this.fallbackFor(origFontName || "Helvetica");
    const arKey = opts.arKey || this.arabicKeyFor(origFontName, /bold/i.test(latinName));
    const lay = this.layoutComplex(text, size, origFontName, latinName, arKey);
    const { obj, m } = this.toPdf(pageIndex);
    const arFontKey = lay.pieces.some((p) => p.kind === "ar") ? this.pageFontKey(obj, this.pdfFontRef(arKey), "PEAr") : null;
    const uKeys = {};
    for (const pc of lay.pieces) if (pc.kind === "u" && !uKeys[pc.key]) uKeys[pc.key] = this.pageFontKey(this.toPdf(pageIndex).obj, this.pdfFontRef(pc.key), "PELat");
    const latKey = lay.pieces.some((p) => p.kind === "lat") ? this.addBase14(this.toPdf(pageIndex).obj, latinName) : null;
    const x0 = align === "right" ? anchor[0] - lay.width : align === "center" ? anchor[0] - lay.width / 2 : anchor[0];
    const ux = m[0], uy = m[1], vx = -m[2], vy = -m[3];
    const at = (dx, dy) => { const [px, py] = [m[0] * (x0 + dx) + m[2] * anchor[1] + m[4], m[1] * (x0 + dx) + m[3] * anchor[1] + m[5]]; return [px + vx * dy, py + vy * dy]; };
    let col = "0 g";
    if (color && color.length === 3) col = `${n4(color[0])} ${n4(color[1])} ${n4(color[2])} rg`;
    else if (color && color.length === 4) col = `${n4(color[0])} ${n4(color[1])} ${n4(color[2])} ${n4(color[3])} k`;
    else if (color && color.length === 1) col = `${n4(color[0])} g`;
    let ops = `q BT ${col} 0 Tr 0 Tc 0 Tw 100 Tz\n/Span <</ActualText <FEFF${utf16hex(lay.visual)}>>> BDC\n`.replace("__V__", "");
    for (const pc of lay.pieces) {
      if (pc.kind === "ar") {
        ops += `/${arFontKey} ${n4(size)} Tf\n`;
        const sk = opts.italic ? 0.2 : 0, svx = vx + ux * sk, svy = vy + uy * sk;
        for (const g of pc.glyphs) { const [px, py] = at(g.x, g.y); ops += `${n4(ux)} ${n4(uy)} ${n4(svx)} ${n4(svy)} ${n4(px)} ${n4(py)} Tm <${g.gid.toString(16).padStart(4, "0")}> Tj\n`; }
      } else if (pc.kind === "u") {
        ops += `/${uKeys[pc.key]} ${n4(size)} Tf\n`;
        for (const g of pc.glyphs) { const [px, py] = at(g.x, g.y); ops += `${n4(ux)} ${n4(uy)} ${n4(vx)} ${n4(vy)} ${n4(px)} ${n4(py)} Tm <${g.gid.toString(16).padStart(4, "0")}> Tj\n`; }
      } else {
        const [px, py] = at(pc.x, 0);
        ops += `/${latKey} ${n4(size)} Tf ${n4(ux)} ${n4(uy)} ${n4(vx)} ${n4(vy)} ${n4(px)} ${n4(py)} Tm <${pc.hex}> Tj\n`;
      }
    }
    ops += "EMC ET Q\n";
    if (opts.collect) opts.collect.push(ops); else this.appendContent(this.toPdf(pageIndex).obj, ops);
    if (arFontKey) this.updateToUnicode(arKey, lay.uni);
    for (const k of Object.keys(uKeys)) this.updateToUnicode(k, lay.uniPairs.filter((x) => x[0] === k).map((x) => [x[1], x[2]]));
    (this.pending = this.pending || []).push({ seq: -1, page: pageIndex, text, y: anchor[1], bbox: [x0, anchor[1] - size * 0.8, x0 + lay.width, anchor[1] + size * 0.25] });
    return { width: lay.width, missing: lay.missing, arKey, latinName };
  };
}
function utf16hex(s) { let h = ""; for (let k = 0; k < s.length; k++) h += s.charCodeAt(k).toString(16).padStart(4, "0"); return h.toUpperCase(); }
const n4 = (v) => (Math.round(v * 1000) / 1000).toString();
