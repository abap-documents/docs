# What is not supported

This page lists what abap-docx does not do, so that you can tell before you write a template whether it fits.

## Only filling a template

abap-docx fills templates.
It does not put images into a template, read the text or the tables of a document, or create a document without a template.
A picture whose alternative text is a placeholder such as `{LOGO}` stays as it is, and `missing( )` does not list it.

## Files

- **The binary format `.doc`** is not read.
- **The Strict form of DOCX** ("Strict Open XML Document" in Word) is not read: `fill( )` raises `zabaputil_cx_util_docx_error`, as it finds no main document. See [The form of the file](./writing-templates#the-form-of-the-file).
- **PDF**: abap-docx writes DOCX only; it does not convert a document to PDF.
- **Layout**: abap-docx computes no pages. Where a page or a line breaks is decided by the program that opens the document.

## Content of a template

- **Macros, tracked changes, comments, fields and forms** are kept as they are in the result - not created and not evaluated.
- **A placeholder in a comment, in the document properties, in a chart or in another embedded part** is not filled; only the body, headers, footers, footnotes, endnotes and the text boxes in them are.
- **A placeholder split by anything but proofing marks** - a tab, a break, a field, a hyperlink, a bookmark, a tracked change - is not found. See [What keeps a placeholder from being found](./writing-templates#what-keeps-a-placeholder-from-being-found).
- **Ids in repeated parts**: the ids of drawings and the ids and names of bookmarks are made unique; paragraph ids of later Word versions (`w14:paraId`) and the ids of VML shapes are not.

## Values

- **A value is plain text.** It cannot carry bold, italic or another formatting of its own; it takes that of the placeholder.
- **The formats** are `date`, `time`, `number`, `amount` and `quantity`. A placeholder with any other format stays as it is.
- **A structure, an internal table or a reference** is no value; `{NAME}` for one of them stays as it is.
- **An object** gives its public instance attributes, not its methods, its static attributes or its constants.

See [Filling a template](./filling) for what each placeholder does.
