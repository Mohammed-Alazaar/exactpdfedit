# PDF Text Editor — prototype

A free, fully client-side PDF editor whose main feature is editing the text that is
**already inside** a PDF while keeping its font, size, colour and position.
Nothing is uploaded: the PDF is opened, edited and saved in the browser.

## Run it locally

Any static file server works (the files must be served over http, not opened with file://):

```
cd pdf-editor
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy for free

It is a plain static site (no build step). Drag the folder into Cloudflare Pages,
Netlify Drop, or Vercel ("Other" framework, output directory = this folder).
The only large file is `mupdf-wasm.wasm` (~10 MB, ~3.6 MB with Brotli; hosts compress it automatically).

## Files

| File | What it does |
|---|---|
| `index.html` | Page layout and styles |
| `app.js` | UI: pages, click-to-edit boxes, tools, undo/redo, download |
| `engine.js` | Editing core (text extraction, font matching, redaction, writing new text/images) |
| `mupdf.js`, `mupdf-wasm.js`, `mupdf-wasm.wasm` | MuPDF.js 1.28.6 (the PDF engine, compiled to WebAssembly) |
| `sample.pdf`, `sample-ar.pdf` | English and Arabic sample invoices |
| `hb/` | HarfBuzz (harfbuzzjs 1.6.4, MIT): Arabic letter shaping, loaded only when Arabic is needed |
| `fonts/` | Noto Naskh Arabic and Noto Sans Arabic, regular + bold (SIL Open Font License) |

## How editing existing text works

1. The page's text is split into "runs": pieces that share one font, size and colour, split at table-column gaps.
2. When you change a run, the old glyphs are **removed from the page content stream** using a MuPDF
   redaction limited to text (no black box; images and lines are untouched). The old text is really gone,
   not hidden under a white rectangle, so it no longer shows up in search or copy-paste.
3. The new text is written at the same baseline, size and colour.
   * The engine reads the original font's ToUnicode map and widths. If every character you typed exists in the
     embedded font, the **original font resource is reused**, so the result is identical in style.
   * PDFs usually embed only the letters they use ("subset fonts"). If you type a letter that isn't embedded,
     the line falls back to the closest standard font (Helvetica / Times / Courier, bold/italic matched) and the UI says so.
   * Right-aligned columns (e.g. prices) are detected and stay right-aligned.
4. Undo/redo uses MuPDF's built-in journal.

## Moving and formatting text

* Drag any line to move it. Click it (without dragging) to type.
* The side panel changes font (keep original, Sans, Serif, Mono), bold, italic, size, colour and alignment
  (which edge stays fixed when the text gets longer). Arrow keys nudge the selected line (Shift = 10 pt).
* "Original" keeps the file's own embedded font when every letter exists in it. Choosing another family or
  toggling bold/italic switches the line to the matching standard font (Arabic: Noto Naskh / Noto Sans Arabic,
  bold weight available, italic is a slant).
* Lines the editor wrote itself live in their own content stream. Editing them again removes that stream
  instead of redacting an area, so a line moved on top of other text never erases what is underneath.

## Turkish and other extended Latin letters

The 14 standard PDF fonts only cover Western European letters. When a line needs more (Turkish İ Ğ Ş ı,
Polish, Czech, Vietnamese...), the editor embeds a bundled **Liberation** font instead (Sans / Serif / Mono, regular,
bold, italic, bold italic). These have the same letter widths as Arial / Times New Roman / Courier New, so the
replacement looks close to the original. Symbols Liberation lacks (₺, ✓, arrows) come from **DejaVu Sans**.
Fonts are in `fonts/lat/` (subset to Latin + extended Latin + symbols; Liberation: SIL OFL 1.1, DejaVu: free license, see files).

## Other languages

Supported for typing: Latin-script languages (via Liberation), Russian/Ukrainian (Cyrillic) and Greek (Liberation),
Arabic/Persian/Urdu (Noto Naskh/Sans Arabic), Hebrew, Hindi/Marathi/Nepali (Devanagari), Bengali, Thai,
Chinese and Japanese (Noto Sans SC in ~100 small chunks), Korean (Noto Sans KR chunks).
The app works out which writing system each letter belongs to and downloads only the fonts it needs
(`fonts/x/`, `fonts/cjk/` with `sc-map.json` / `kr-map.json` saying which chunk holds which character).
Text is shaped with HarfBuzz, so joined and combining letters (Hindi, Bengali, Thai) come out right.
In text boxes, Chinese/Japanese/Thai can wrap between letters. All Noto fonts: SIL OFL 1.1.

## Text boxes and pages

* **Add text**: drag a box (text wraps inside it, Enter = new line, Ctrl/Cmd+Enter = done) or click for one line.
  Clicking Add text again (or Esc) leaves add mode. Ctrl/Cmd+Z removes an added box.
* A box is stored as one marked block (`/PEBox <</D (base64 JSON)>> BDC ... EMC`) holding its settings, so it can be
  moved, re-wrapped (side handles or width field), restyled or retyped later, even after saving and reopening.
* **Add page** inserts a blank page (same size) after the page on screen; each page has "+ Page after" and "Delete page".

## Images

* Click an image (from the file, or one you added) to get a frame: drag to move, square handles to resize
  (corners keep proportions, Shift stretches), round handle to rotate (snaps to 90°, Shift = 15° steps).
* The panel has exact width/height/rotation, rotate ±90°, flip horizontal/vertical, opacity, replace picture
  (keeps the box, adjusts to the new aspect ratio), bring to front / send behind text, and delete.
* The image's drawing command is removed precisely (byte-level, the image data is reused, no quality loss),
  then the image is drawn again. Images covering most of the page go behind the text by default.
  If the drawing command can't be located (e.g. the same picture drawn twice), a small image redaction is used.

## Arabic (and other right-to-left text)

* **Reading**: MuPDF's text is rebuilt into typing order from glyph positions (visual order -> bidi levels -> reverse),
  with fixes for common PDF quirks (guessed spaces inside words, lam-alef ligatures, shifted baselines).
* **Writing**: the text is split into bidi runs (Arabic, numbers, English), Arabic runs are shaped with HarfBuzz
  (joined letter forms, lam-alef, marks) using Noto Naskh/Sans Arabic, and each glyph is placed exactly.
  Numbers and English inside Arabic use the standard font closest to the line's original Latin font.
  The line is anchored to its right edge.
* A ToUnicode map and an ActualText span are written so copy/paste and search work in other viewers.
* On download, fonts are subset so only the glyphs used stay in the file.
* The original embedded Arabic font is not reused for new words (it lacks the shaping tables / missing forms),
  so new Arabic uses Noto Naskh (traditional style) or Noto Sans Arabic (modern style), picked from the original font's name.

## Known limits (prototype)

- One line at a time; no paragraph reflow. Moving a line moves that line only.
- Images inside nested form objects or drawn inline can only be removed by redaction, and skewed images lose their skew when moved.
- Latin fallback fonts are the standard 14 PDF fonts (not embedded), so they only cover Windows-1252 characters.
- Rotated/vertical text, scanned (image-only) pages and forms are not handled yet.
- Reading existing Arabic depends on how the PDF was made; a few files store ligatures in ways that lose a letter.
- Text drawn inside nested form objects falls back to a standard font.

## Suggested next steps

1. Fallback to a full, embedded font of the same family (e.g. Arimo/Tinos/Cousine for Arial/Times/Courier,
   Carlito for Calibri, Noto for everything else) so missing letters keep the same look and Unicode works.
2. Paragraph editing with reflow across lines.
4. Move the engine to a Web Worker for large files.

## Website (exactpdfedit.com)

| Page | File |
|---|---|
| Home (landing) | `index.html` |
| Editor | `editor.html` (`editor.html#sample` opens the sample invoice) |
| Privacy, Terms, Open-source licenses | `privacy.html`, `terms.html`, `licenses.html` |
| Not found | `404.html` |
| Shared style, theme switch, icon | `assets/site.css`, `assets/theme.js`, `assets/favicon.svg` |
| SEO | `robots.txt`, `sitemap.xml` (canonical URLs use https://exactpdfedit.com/) |

Dark theme is the default; the sun/moon button switches to light and the choice is remembered
(`localStorage` key `epe-theme`). Colours live in CSS variables at the top of `assets/site.css`
and `editor.html` (red `#d33a2c`, graphite `#1c1d1f`/`#26282b`, ink `#ecebe8`).
Before launch: create the mailbox hello@exactpdfedit.com, and publish the source code (AGPL, see License).

## Accounts (Supabase)

Optional accounts add saved signatures and saved PDFs. Editing never needs an account.

| Piece | File |
|---|---|
| Database, storage buckets and security rules | `supabase/setup.sql` (run once in Supabase SQL Editor) |
| Public project URL and publishable key | `assets/config.js` |
| Client, header menu, sign-in form, save/load helpers | `assets/auth.js` |
| Editor: Sign, Save, open `editor.html?doc=<id>` | `assets/editor-cloud.js` |
| Sign in / sign up / reset / settings / delete account | `account.html` |
| My files and My signatures | `files.html` |
| supabase-js 2.119.2 (UMD, MIT) | `vendor/` |

Files are stored privately as `<user id>/<file id>.pdf|png`. Row-level security means each user can only
read and change their own rows and files. Limits: 100 PDFs (50 MB each) and 20 signatures per user.
Never put the secret / service_role key in this repository.

## Website pages, languages and blog

| Piece | File |
|---|---|
| Page generator (home + tool pages in en/ar/tr) | `site-src/gen.mjs` → run `npm run gen`, commit the output |
| Shared header/footer/SEO tags, tool list, UI words | `site-src/layout.mjs` |
| Home page text (3 languages) | `site-src/home.mjs` |
| Tool landing pages text (3 languages) | `site-src/usecases.mjs` |
| Blog pages (server-rendered for Google) | `api/blog.js` + `site-src/blog.mjs`, routes in `vercel.json` |
| Sitemap with hreflang and blog posts | `api/sitemap.js` (served at /sitemap.xml). Pages come from `site-src/pages.gen.mjs`, which `npm run gen` writes (a GitHub Action re-runs it on every push to main); published posts are read live from Supabase |
| Admin dashboard (stats, users, blog editor) | `admin.html` at /admin |
| Rich text blog editor | TinyMCE 8 from Tiny Cloud (free plan, open-source plugins only). Add every site domain under tiny.cloud → My account → Approved domains |
| Starter blog posts | `content/posts/<slug>.<lang>.md` → `npm run seed-posts` → `supabase/seed-posts.sql` (run once in the SQL editor) |
| Pass a chosen PDF from a landing page to the editor | `assets/handoff.js` (IndexedDB, never uploaded) |

English lives at `/`, Arabic at `/ar/` (right-to-left), Turkish at `/tr/`. The editor UI is English for now.
To add a tool page: add it to `TOOLS` in layout.mjs and its text to usecases.mjs, then `npm run gen`.
Post bodies are stored as HTML in `posts.body_md` (older Markdown posts still render) and are sanitized with sanitize-html before they are shown.

Blog translations share one slug: `/blog/x`, `/ar/blog/x`, `/tr/blog/x` are linked with hreflang automatically.
Make someone admin in Supabase SQL Editor:
`update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'them@example.com');`

## License

MuPDF.js is licensed under **AGPL-3.0** (commercial licences are sold by Artifex).
Using it on a public website means the site's source code must also be published under AGPL
(or you buy a commercial licence). Alternatives without this condition: PDF.js + pdf-lib (Apache/MIT),
at the cost of writing the content-stream editing yourself.
