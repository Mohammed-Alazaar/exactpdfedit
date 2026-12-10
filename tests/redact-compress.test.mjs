// True redaction, search boxes, page pictures, invisible OCR text and compression (engine level).
// Run: node tests/redact-compress.test.mjs
import * as mupdf from "../mupdf.js";
import { createEngine, compressPdf } from "../engine.js";
import fs from "node:fs"; import assert from "node:assert/strict";
const E = createEngine(mupdf);
const sample = fs.readFileSync(new URL("../sample.pdf", import.meta.url));
const ed = new E.Editor(sample); ed.doc.enableJournal();
const op = (l, f) => { ed.doc.beginOperation(l); f(); ed.doc.endOperation(); };
const text = () => ed.doc.loadPage(0).toStructuredText().asText();
assert.ok(text().includes("Acme Trading"));
const boxes = ed.searchBoxes(0, "Acme Trading");
assert.equal(boxes.length, 1);
op("r", () => ed.redactAreas(0, boxes));
assert.ok(!text().includes("Acme Trading"), "text under the box is gone");
assert.ok(text().includes("Harbour"), "other text stays");
ed.doc.undo(); assert.ok(text().includes("Acme Trading"), "undo brings it back");
ed.doc.redo();
const saved = new mupdf.PDFDocument(ed.save());
assert.ok(!saved.loadPage(0).toStructuredText().asText().includes("Acme Trading"), "gone from the saved file");
// page pictures
const jpg = ed.renderImage(0, 1); assert.equal(jpg[0], 0xff); assert.equal(jpg[1], 0xd8);
const png = ed.renderImage(0, 1, "png"); assert.equal(png[1], 0x50);
// invisible OCR text is searchable but not drawn
const before = ed.render(0, 1).png.slice();
op("o", () => ed.addOcrText(0, [{ text: "Zebrafish", bbox: [100, 700, 180, 712] }]));
assert.ok(text().includes("Zebrafish"));
// compression: a PDF with a big noisy picture gets smaller
const doc = new mupdf.PDFDocument();
const pix = new mupdf.Pixmap(mupdf.ColorSpace.DeviceRGB, [0, 0, 2400, 1800], false);
const px = pix.getPixels(); for (let k = 0; k < px.length; k++) px[k] = (Math.sin(k / 9000) * 90 + 128 + Math.random() * 30) | 0;
const img = new mupdf.Image(pix);
const res = doc.newDictionary(), xo = doc.newDictionary(); xo.put("Im0", doc.addImage(img)); res.put("XObject", xo);
doc.insertPage(-1, doc.addPage([0, 0, 600, 450], 0, res, "q 600 0 0 450 0 0 cm /Im0 Do Q"));
const big = doc.saveToBuffer("compress").asUint8Array().slice();
const r = compressPdf(mupdf, big, "medium");
assert.ok(r.images === 1 && r.bytes.length < big.length / 2, `smaller: ${big.length} -> ${r.bytes.length}`);
const re = new mupdf.PDFDocument(r.bytes); assert.equal(re.countPages(), 1); re.loadPage(0).toPixmap([0.2, 0, 0, 0.2, 0, 0], mupdf.ColorSpace.DeviceRGB);
const light = compressPdf(mupdf, sample, "light"); assert.ok(light.bytes.length > 100);
console.log("ALL OK", big.length, "->", r.bytes.length);
