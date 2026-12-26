# What is not supported

This page lists what abap-docx does not do, so that you can tell before you write a template, build a document or read one whether it fits.

## Files

- **The binary format `.doc`** is not read.
- **The Strict form of DOCX** ("Strict Open XML Document" in Word) is not read: `fill( )` and `read( )` raise `zabapdoc_cx_adoc_docx_error`, as they find no main document. See [The form of the file](./writing-templates#the-form-of-the-file).
- **PDF**: abap-docx writes DOCX only; it does not convert a document to PDF.
- **Layout**: abap-docx computes no pages. Where a page or a line breaks is decided by the program that opens the document.

## Content of a template

- **Macros, tracked changes, comments, fields and forms** are kept as they are in the result - not created and not evaluated.
- **A placeholder in a comment, in the document properties, in a chart or in another embedded part** is not filled; only the body, headers, footers, footnotes, endnotes and the text boxes in them are.
- **A placeholder split by anything but proofing marks** - a tab, a break, a field, a hyperlink, a bookmark, a tracked change - is not found. See [What keeps a placeholder from being found](./writing-templates#what-keeps-a-placeholder-from-being-found).
- **Ids in repeated parts**: the ids of drawings and the ids and names of bookmarks are made unique; paragraph ids of later Word versions (`w14:paraId`) and the ids of VML shapes are not.
- **Images** are PNG and JPEG; any other format leaves the picture as it is. The image takes the size of the picture in the template - abap-docx does not read the size of an image it puts into a template. Pictures in the old VML form (`v:imagedata`) are not filled. See [Images in a template](./images).
- **The image of the stand-in picture** stays in the result as a part of its own, though no picture shows it any more; the method `prune_media( )` of `zabapdoc_cl_adoc_docx_pkg` removes it from the loaded result.

## Values

- **A value is plain text.** It cannot carry bold, italic or another formatting of its own; it takes that of the placeholder.
- **The formats** are `date`, `time`, `number`, `amount` and `quantity`. A placeholder with any other format stays as it is.
- **A structure, an internal table or a reference** is no value; `{NAME}` for one of them stays as it is.
- **An object** gives its public instance attributes, not its methods, its static attributes or its constants.

See [Filling a template](./filling) for what each placeholder does.

## Creating a document

The methods of [`zabapdoc_cl_adoc_docx_doc`](./without-template) are all there is to a document made without a template.

- **The page** is A4 in portrait with margins of 2.5 cm, the font Arial at 11 pt; there is no method to change them, and no landscape page or second section.
- **The styles** are the seven of `cs_style` that the document defines; a style of your own cannot be defined.
- **Text** can be bold, italic, underlined and broken into lines; there is no color, font size, hyperlink, footnote or table of contents, and no field but the page fields of header and footer.
- **Headings** have the levels 1 to 3; **lists** have one level.
- **Tables** have one row per row of the data, an optional header row and the style Table Grid; cells cannot be merged, and beside a width and an alignment per column they carry no formatting of their own.
- **Images** are PNG and JPEG, in a paragraph of their own; they cannot float beside the text.
- **Header and footer** are one for all pages; a first page or odd and even pages of their own cannot be set. The page fields are `{PAGE}` and `{PAGES}`.

## Reading a document

- **What is read**: the text and style of the paragraphs of the body, the text of the tables of the body, the placeholders and four core properties. See [Reading a document](./reading).
- **Not read**: the formatting of the text (bold, font, color), images, the text of headers, footers, footnotes, endnotes, comments and text boxes, a table inside a table cell, and the other document properties.
- **Not converted**: abap-docx does not turn a document into HTML, PDF or another format.
