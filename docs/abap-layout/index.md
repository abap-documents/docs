# Document layouts

Use a shared model for headings, paragraphs and tables. Start with [Dynamic layout](https://abap-documents.github.io/app-pdf-form-editor/dynamic.html). Add a table and bind its columns to the keys in the sample items. Move the heading above the table and save the JSON layout.

## Check the blocks

Use the [layout validator](/reference/abap-layout/zabapdoc_cl_adoc_layout) before passing a model to a renderer. Start each table with a header of one to eight columns. Use the same cell count in each row. Split long paragraphs and put manual page breaks before a heading or a paragraph.

## Choose a format

Use Word to edit the result and PDF to review pagination. HTML follows the reader's viewport. The browser renderer embeds Noto Sans and Noto Sans JP subsets for additional glyphs. Check writing direction and font coverage with your own examples. Keep the fixed PDF editor for exact coordinates and existing form classes.
