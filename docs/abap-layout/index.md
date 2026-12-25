# Document layouts

Use a shared model for headings, paragraphs and tables. Start with [Dynamic layout](https://abap-documents.github.io/app-pdf-form-editor/dynamic.html). Add a table and bind its columns to the keys in the sample items. Move the heading above the table and save the JSON layout.

## Check the blocks

Use the [layout validator](/reference/abap-business-documents/zabapdoc_cl_adoc_layout) before passing a model to a renderer. Start each table with a header of one to eight columns. Use the same cell count in each row. Split long paragraphs and put manual page breaks before a heading or a paragraph.

## Choose a format

Use Word to edit the result and PDF to review pagination. HTML follows the reader's viewport. The browser renderer embeds Noto Sans and Noto Sans JP subsets for additional glyphs. Check writing direction and font coverage with your own examples. Keep the fixed PDF editor for exact coordinates and existing form classes.

## What is ABAP and what is JavaScript

The ABAP part is one class with one method. `zabapdoc_cl_adoc_layout=>valid` takes a table of blocks and returns a flag. It does not render: no ABAP class of the libraries turns the blocks into a PDF, a Word file or HTML.

The class is part of [abap-business-documents](../abap-business-documents/) and is installed with it. On `main` it moved there unchanged from the repository abap-layout, so calling code stays as it is. Uninstall a separate abap-layout package before you pull abap-business-documents, so that the class belongs to one package only. No release tag holds the class there yet - see [Merged libraries](../get-started/releases#merged-libraries).

The renderer is JavaScript: the module `layout.mjs` in the repository [abap-layout](https://github.com/abap-documents/abap-layout), with its fonts in the folder `fonts` next to it. Dynamic layout runs it in the browser and writes the PDF, the Word file and the HTML there. abapGit installs none of it, and the ABAP class does not call it.
