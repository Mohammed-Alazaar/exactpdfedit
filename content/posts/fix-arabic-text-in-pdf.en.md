---
title: Why Arabic Text Breaks When You Edit a PDF (and How to Fix It)
description: Reversed words, disconnected letters and empty boxes are common when editing Arabic PDFs. Here is why it happens and how to edit Arabic text correctly.
---
If you have ever tried to edit an Arabic PDF, you have probably seen one of these problems:

- The word comes out **backwards**, from left to right.
- The letters are **not joined**, so "سلام" looks like "س ل ا م".
- Some letters turn into **empty boxes** or disappear.
- Copying the text out of the PDF gives a scrambled result.

None of these mean the PDF is broken. They happen because Arabic needs extra work that many PDF editors skip.

## What makes Arabic different in a PDF

Arabic is written right to left, and each letter has up to four shapes depending on its neighbours: isolated, initial, middle and final. Word processors handle this automatically with a step called **shaping**.

A PDF does not store "the word سلام". It stores the final shapes, already joined and already placed in visual order. When an editor writes new Arabic text without shaping it first, you get isolated letters in the wrong direction.

The embedded font is the second problem. PDFs usually contain only the letters that were used, so a new letter may simply not exist in the file.

## How ExactPDFEdit handles Arabic

[ExactPDFEdit](/edit-arabic-pdf) was built with Arabic in mind:

- **Real shaping.** New Arabic text is shaped with the same engine used by modern browsers, so letters join correctly, including lam-alef (لا).
- **Right-to-left order.** Lines are written right to left, and numbers or Latin words inside an Arabic sentence keep their correct order.
- **Fonts that cover every letter.** When the original font lacks a letter, the editor uses Noto Naskh Arabic or Noto Sans Arabic, chosen to match the style of the original.
- **Searchable output.** The edited text keeps the correct Unicode, so search and copy still work in the downloaded PDF.

## How to edit an Arabic PDF

1. Open the [editor](/editor) and drop in your PDF.
2. Click the Arabic line you want to change.
3. Type the new text with an Arabic keyboard, then press Enter.
4. Use the side panel if you want a different font, size or colour.
5. Click **Download PDF**.

Everything runs in your browser. The PDF is not uploaded.

## When results may not be perfect

- **Scanned documents** are images, so there is no text to edit. Add new text on top instead.
- **Very decorative fonts** may not be matched exactly if they lack the letters you type. The fallback font will be clean and readable, but not identical.
- **Long changes** do not reflow the paragraph. Keep edits to roughly the same length, or split them over lines.

If an Arabic PDF does not edit correctly, we would like to hear about it, because each real file helps us improve.
