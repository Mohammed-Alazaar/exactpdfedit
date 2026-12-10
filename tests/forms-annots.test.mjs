// Password open, form fields, highlights/comments and document info (engine level).
// Run: node tests/forms-annots.test.mjs
import * as mupdf from "../mupdf.js";
import { createEngine } from "../engine.js";
import fs from "node:fs"; import assert from "node:assert/strict";
const E = createEngine(mupdf);
// handmade PDF with AcroForm: text, checkbox, choice
const objs = [];
objs[1] = "<< /Type /Catalog /Pages 2 0 R /AcroForm << /Fields [4 0 R 5 0 R 6 0 R] /NeedAppearances true /DA (/Helv 12 Tf 0 g) /DR << /Font << /Helv 7 0 R >> >> >> >>";
objs[2] = "<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
objs[3] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 7 0 R >> >> /Contents 8 0 R /Annots [4 0 R 5 0 R 6 0 R] >>";
objs[4] = "<< /Type /Annot /Subtype /Widget /FT /Tx /T (name) /TU (Full name) /Rect [150 700 400 722] /P 3 0 R /DA (/Helv 12 Tf 0 g) /F 4 /MK << /BC [0 0 0] >> >>";
objs[5] = "<< /Type /Annot /Subtype /Widget /FT /Btn /T (agree) /Rect [150 660 166 676] /P 3 0 R /V /Off /AS /Off /F 4 /MK << /CA (4) /BC [0 0 0] >> /AP << /N << /Yes 9 0 R /Off 10 0 R >> >> >>";
objs[6] = "<< /Type /Annot /Subtype /Widget /FT /Ch /Ff 131072 /T (city) /Opt [(Amman) (Istanbul) (Berlin)] /Rect [150 620 300 640] /P 3 0 R /DA (/Helv 12 Tf 0 g) /F 4 >>";
objs[7] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
const content = "BT /F1 12 Tf 60 706 Td (Name:) Tj 0 -40 Td (I agree) Tj 0 -40 Td (City:) Tj ET";
objs[8] = `<< /Length ${content.length} >>\nstream\n${content}\nendstream`;
const yes = "q 0 g 3 3 10 10 re f Q"; objs[9] = `<< /Type /XObject /Subtype /Form /BBox [0 0 16 16] /Length ${yes.length} >>\nstream\n${yes}\nendstream`;
objs[10] = `<< /Type /XObject /Subtype /Form /BBox [0 0 16 16] /Length 0 >>\nstream\n\nendstream`;
let out = "%PDF-1.7\n", offs = [];
for (let i = 1; i < objs.length; i++) { offs[i] = out.length; out += `${i} 0 obj\n${objs[i]}\nendobj\n`; }
const x = out.length;
out += `xref\n0 ${objs.length}\n0000000000 65535 f \n` + offs.slice(1).map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("");
out += `trailer\n<< /Size ${objs.length} /Root 1 0 R /Info << /Title (Secret plan) /Author (Mohammed Test) /Producer (HandMade) >> >>\nstartxref\n${x}\n%%EOF\n`;
const FORM = new TextEncoder().encode(out);
// encrypted copy of sample.pdf
const d0 = new mupdf.PDFDocument(fs.readFileSync(new URL("../sample.pdf", import.meta.url)));
const LOCKED = d0.saveToBuffer("encrypt=aes-256,user-password=abc123,owner-password=abc123").asUint8Array().slice();
// password
assert.throws(() => new E.Editor(LOCKED), (e) => e.code === "password");
assert.throws(() => new E.Editor(LOCKED, "nope"), (e) => e.code === "badpassword");
const L = new E.Editor(LOCKED, "abc123"); assert.ok(L.pageCount() >= 1);
// save of an opened locked file is unencrypted
const plain = L.save(); assert.ok(!new mupdf.PDFDocument(plain).needsPassword());
// forms
const ed = new E.Editor(FORM); ed.doc.enableJournal();
let w = ed.widgets(0);
const op = (l, f) => { ed.doc.beginOperation(l); f(); ed.doc.endOperation(); };
op("f", () => ed.setWidget(0, 0, "Hello Ali"));
op("f", () => ed.setWidget(0, 1, true));
op("f", () => ed.setWidget(0, 2, "Berlin"));
w = ed.widgets(0);
assert.equal(w[0].value, "Hello Ali"); assert.ok(w[1].checked); assert.equal(w[2].value, "Berlin");
ed.doc.undo(); assert.equal(ed.widgets(0)[2].value, "", "undo choice");
ed.doc.redo();
// markup + notes
op("m", () => ed.addMarkup(0, "Highlight", [[60, 120, 100, 136]], [1, .85, 0]));
op("n", () => ed.addNote(0, [300, 200], "Check this"));
let a = ed.listAnnots(); assert.equal(a.length, 2);
op("d", () => ed.deleteAnnot(0, 0)); assert.equal(ed.listAnnots().length, 1);
ed.doc.undo(); assert.equal(ed.listAnnots().length, 2);
// info
op("i", () => ed.setInfo({ Title: "New", Author: "" })); assert.equal(ed.getInfo().info.Title, "New"); assert.ok(!ed.getInfo().info.Author);
op("c", () => ed.clearInfo()); assert.deepEqual(ed.getInfo().info, {});
ed.doc.undo(); assert.equal(ed.getInfo().info.Title, "New");
// save keeps form values & annots
const saved = ed.save(); const re = new E.Editor(saved);
assert.equal(re.widgets(0)[0].value, "Hello Ali"); assert.equal(re.listAnnots().length, 2);
// render works
assert.ok(ed.render(0, 1).png.length > 100);
console.log("ALL OK");
