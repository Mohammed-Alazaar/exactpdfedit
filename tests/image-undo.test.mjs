// Regression test: images must stay visible after edit -> undo -> edit again.
// Run: node tests/image-undo.test.mjs
// Bug (2026-12-09): MuPDF's addImage() cache survived undo and handed back an object
// that no longer existed, so the image vanished from the page and the saved file.
// Also: saving (Download / Save to My files) broke undo of earlier edits.
import * as mupdf from "../mupdf.js";
import { createEngine } from "../engine.js";
import assert from "node:assert/strict";

const E = createEngine(mupdf);

function pngBytes(w, h, rgb) {
  const pix = new mupdf.Pixmap(mupdf.ColorSpace.DeviceRGB, [0, 0, w, h], false);
  const s = pix.getPixels();
  for (let k = 0; k < s.length; k += 3) { s[k] = rgb[0]; s[k + 1] = rgb[1]; s[k + 2] = rgb[2]; }
  return pix.asPNG().slice(); // copy out of WASM memory
}
// 15 pages; each has one logo drawn twice (same XObject) and one photo drawn once
function makePdf() {
  const doc = new mupdf.PDFDocument();
  const logo = doc.addImage(new mupdf.Image(pngBytes(200, 120, [210, 50, 40])));
  for (let i = 0; i < 15; i++) {
    const photo = doc.addImage(new mupdf.Image(pngBytes(160 + i, 100, [40, 90, 200])));
    const res = doc.newDictionary(); const xo = doc.newDictionary();
    xo.put("Logo", logo); xo.put("Photo", photo); res.put("XObject", xo);
    // outer scale like Chrome-made PDFs, so the "cm" next to each Do is not the full matrix
    const ops = "q .75 0 0 .75 0 0 cm\nq 200 0 0 120 80 906 cm /Logo Do Q\nq 213 0 0 133 80 600 cm /Photo Do Q\nq 80 0 0 48 80 400 cm /Logo Do Q\nQ\n";
    doc.insertPage(-1, doc.addPage([0, 0, 595, 842], 0, res, ops));
  }
  return doc.saveToBuffer("").asUint8Array().slice();
}

function open(bytes) { const ed = new E.Editor(bytes); ed.doc.enableJournal(); return ed; }
function op(ed, fn) {
  ed.doc.beginOperation("t");
  try { const r = fn(); ed.doc.endOperation(); ed.afterOp(); return r; }
  catch (e) { ed.doc.abandonOperation(); ed.abandonOp(); throw e; }
}
function nearest(ed, pi, g) {
  let best = null, bd = 1e9;
  for (const im of ed.extract(pi).images) {
    const d = Math.hypot(im.geom.cx - g.cx, im.geom.cy - g.cy) + Math.abs(im.geom.w - g.w) + Math.abs(im.geom.h - g.h);
    if (d < bd) { bd = d; best = im; }
  }
  return best;
}
function check(ed, pi, n, what) {
  const imgs = ed.extract(pi).images;
  assert.equal(imgs.length, n, what + ": image count");
  for (const im of imgs) assert.ok(im.image, what + ": image has a picture");
  const saved = new mupdf.PDFDocument(ed.save()); // saving like Download / Save does, between edits
  let k = 0; saved.loadPage(pi).toStructuredText("preserve-images").walk({ onImageBlock() { k++; } });
  assert.equal(k, n, what + ": image count in the saved file");
}

let failures = 0;
function test(name, fn) { try { fn(); console.log("ok  ", name); } catch (e) { failures++; console.log("FAIL", name, "\n     ", e.message, process.env.DBG ? e.stack : ""); } }

const pdf = makePdf();
for (const [label, idx] of [["photo (drawn once)", 1], ["logo (same picture drawn twice)", 0]]) {
  test(`edit, undo all, edit again: ${label}`, () => {
    const ed = open(pdf), pi = 9;
    const byY = () => ed.extract(pi).images.sort((a, b) => a.geom.cy - b.geom.cy);
    let g = { ...byY()[idx].geom };
    const edit = (f) => { const img = nearest(ed, pi, g); const ng = f({ ...img.geom }); op(ed, () => ed.transformImage(pi, img, ng)); g = ng; };
    edit((x) => ({ ...x, cx: x.cx + 10 }));
    edit((x) => ({ ...x, cx: x.cx + 20 }));
    edit((x) => ({ ...x, w: x.w * 1.3, h: x.h * 1.3 }));
    check(ed, pi, 3, "after 3 edits");
    const g0 = { ...byY()[idx].geom };
    ed.doc.undo(); ed.doc.undo(); ed.doc.undo();
    check(ed, pi, 3, "after undo");
    g = { ...byY()[idx].geom };
    edit((x) => ({ ...x, cx: x.cx + 15 }));
    check(ed, pi, 3, "edit after undo");
    edit((x) => ({ ...x, w: x.w * 0.8, h: x.h * 0.8 }));
    check(ed, pi, 3, "resize after undo");
    void g0;
  });
}
test("add a picture, undo, add the same picture again, then move it", () => {
  const ed = open(pdf), pi = 3, bytes = pngBytes(50, 50, [0, 160, 60]);
  op(ed, () => ed.addImage(pi, bytes, [300, 300, 400, 400]));
  check(ed, pi, 4, "added");
  ed.doc.undo();
  check(ed, pi, 3, "undone");
  op(ed, () => ed.addImage(pi, bytes, [300, 300, 400, 400]));
  check(ed, pi, 4, "added again");
  const img = nearest(ed, pi, { cx: 350, cy: 350, w: 100, h: 100 });
  op(ed, () => ed.transformImage(pi, img, { ...img.geom, cx: img.geom.cx + 40 }));
  check(ed, pi, 4, "moved");
});
test("replace a picture, undo, replace again", () => {
  const ed = open(pdf), pi = 5, bytes = pngBytes(80, 40, [250, 200, 0]);
  const img0 = ed.extract(pi).images.sort((a, b) => a.geom.cy - b.geom.cy)[1];
  op(ed, () => ed.transformImage(pi, img0, img0.geom, 1, bytes));
  ed.doc.undo();
  const img1 = ed.extract(pi).images.sort((a, b) => a.geom.cy - b.geom.cy)[1];
  op(ed, () => ed.transformImage(pi, img1, img1.geom, 1, bytes));
  check(ed, pi, 3, "replaced again");
});
test("copy an image and paste it on the same page and on another page", () => {
  const ed = open(pdf);
  const img = ed.extract(2).images.sort((a, b) => a.geom.cy - b.geom.cy)[1];
  const clip = ed.copyImage(2, img);
  assert.ok(clip.ref, "reuses the picture already in the file");
  op(ed, () => ed.pasteImage(2, clip, { ...img.geom, cx: img.geom.cx + 14, cy: img.geom.cy + 14 }));
  check(ed, 2, 4, "pasted on the same page");
  op(ed, () => ed.pasteImage(11, clip, img.geom));
  check(ed, 11, 4, "pasted on another page");
  ed.doc.undo(); ed.doc.undo();
  check(ed, 2, 3, "undo paste"); check(ed, 11, 3, "undo paste");
});
test("copy an added image, undo adding it, paste still works", () => {
  const ed = open(pdf), bytes = pngBytes(40, 40, [120, 0, 160]);
  op(ed, () => ed.addImage(1, bytes, [300, 300, 380, 380]));
  const img = nearest(ed, 1, { cx: 340, cy: 340, w: 80, h: 80 });
  const clip = ed.copyImage(1, img);
  ed.doc.undo(); // the picture object is gone now
  op(ed, () => ed.pasteImage(6, clip, img.geom));
  check(ed, 6, 4, "pasted after undo");
});
if (failures) { console.log(failures + " failed"); process.exit(1); }
console.log("all passed");
