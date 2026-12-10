// Pass a PDF chosen on a landing page to the editor without uploading it anywhere.
// The file waits in this browser's IndexedDB for a moment, then the editor opens it.
const DB = "epe-handoff", STORE = "f";
function db() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function put(v) { const d = await db(); return new Promise((res, rej) => { const t = d.transaction(STORE, "readwrite"); t.objectStore(STORE).put(v, "pdf"); t.oncomplete = res; t.onerror = () => rej(t.error); }); }
export async function takeHandoff() {
  const d = await db();
  return new Promise((res) => {
    const t = d.transaction(STORE, "readwrite"), s = t.objectStore(STORE), g = s.get("pdf");
    g.onsuccess = () => { s.delete("pdf"); res(g.result || null); };
    g.onerror = () => res(null);
  });
}
async function send(file, tool, all) {
  const zone = document.querySelector("[data-dropzone]");
  if (!file) return;
  if (tool === "img2pdf") { // pictures to turn into a PDF
    const imgs = [...(all || [file])].filter((f) => /^image\//.test(f.type));
    if (!imgs.length) { alertBox(zone, zone?.dataset.lNotimg || "Please choose JPG or PNG pictures."); return; }
    try {
      await put({ images: await Promise.all(imgs.map(async (f) => ({ name: f.name, type: f.type, bytes: new Uint8Array(await f.arrayBuffer()) }))), name: imgs[0].name, at: Date.now() });
      location.href = "/editor?open=handoff&tool=img2pdf";
    } catch (e) { location.href = "/editor?tool=img2pdf"; }
    return;
  }
  if (!/pdf$/i.test(file.type) && !/\.pdf$/i.test(file.name)) { alertBox(zone, zone?.dataset.lNotpdf || "Please choose a PDF file."); return; }
  try {
    await put({ name: file.name, bytes: new Uint8Array(await file.arrayBuffer()), at: Date.now() });
    location.href = "/editor?open=handoff" + (tool ? "&tool=" + encodeURIComponent(tool) : "");
  } catch (e) { location.href = "/editor" + (tool ? "?tool=" + encodeURIComponent(tool) : ""); }
}
function alertBox(zone, msg) {
  if (!zone) return;
  let p = zone.querySelector(".dz-err");
  if (!p) { p = document.createElement("p"); p.className = "dz-err"; p.setAttribute("role", "alert"); p.style.color = "var(--red)"; zone.append(p); }
  p.textContent = msg;
}
for (const zone of document.querySelectorAll("[data-dropzone]")) {
  const tool = zone.dataset.tool || "";
  zone.querySelector("input[type=file]").addEventListener("change", (e) => send(e.target.files[0], tool, e.target.files));
  zone.addEventListener("dragover", (e) => { e.preventDefault(); zone.classList.add("over"); });
  zone.addEventListener("dragleave", () => zone.classList.remove("over"));
  zone.addEventListener("drop", (e) => { e.preventDefault(); zone.classList.remove("over"); send(e.dataTransfer.files[0], tool, e.dataTransfer.files); });
}
