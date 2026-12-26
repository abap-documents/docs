# zabapdoc_cl_adoc_pdf

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `102bad8` - source: [zabapdoc_cl_adoc_pdf.clas.abap](https://github.com/abap-documents/abap-pdf/blob/102bad8a63d760636ab20a647b05bebbac5d7a75/src/zabapdoc_cl_adoc_pdf.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`assemble`](#assemble) | Assemble visual pages in the indicated order, reusing repeated pages per source. |
| [`create`](#create) | A new, empty document |
| [`add_page`](#add-page) | A new page at the end of the document. |
| [`page`](#page) | A page by its number, the first one is 1 |
| [`page_count`](#page-count) | The number of pages |
| [`font`](#font) | A standard font: nothing is embedded, Western European characters only |
| [`font_ttf`](#font-ttf) | A TrueType or OpenType font, embedded into the file: every script the font has |
| [`set_fallback_font`](#set-fallback-font) | The font every standard font of the document writes the characters with that WinAnsiEncoding does not have - those of fonts asked for later, too |
| [`missing_chars`](#missing-chars) | The characters written so far that no font of the document had: a question mark for a standard font, the missing glyph of an embedded one. |
| [`image`](#image) | An image, to be placed with zabapdoc_cl_adoc_pdf_page=&amp;gt;image - as often as needed, the file holds it once |
| [`add_bookmark`](#add-bookmark) | The document properties a viewer shows An entry of the outline of the document, the bookmarks a viewer shows beside the pages: in the order they are added, one level below the entry before when level is one more |
| [`attach`](#attach) | A file embedded into the document - a viewer lists it as an attachment; an e-invoice carries its XML so |
| [`set_pdfa`](#set-pdfa) | Write the document as PDF/A-3b, for archiving: XMP metadata, an output intent with an sRGB profile, an identifier. |
| [`set_pdfua`](#set-pdfua) | Write the document as a tagged PDF that is PDF/UA-1, for a reader who cannot see it: the pages say what is content and what is not, and structure( ) says what the content is and in which order it is read. |
| [`set_language`](#set-language) | The language of the document, for a screen reader and a search engine |
| [`structure`](#structure) | The logical structure of the document - switched on by set_pdfua( ), and doing nothing until then |
| [`set_signature`](#set-signature) | Sign the file when it is rendered: an invisible signature field on the first page, with a signature over the whole file that a viewer checks - who signed, and that nothing was changed since. |
| [`add_xmp`](#add-xmp) | A description of the XMP metadata of a PDF/A file of its own - an rdf:Description element, as ZUGFeRD / Factur-X asks for |
| [`attach_invoice`](#attach-invoice) | An e-invoice: the document becomes PDF/A-3b with the invoice XML (CII) attached, and the metadata say what it is - ZUGFeRD 2 / Factur-X 1.0. |
| [`import_page`](#import-page) | A page of an existing PDF file - a letterhead - to be drawn with zabapdoc_cl_adoc_pdf_page=&gt;place or =&gt;background, on as many pages as needed; the file holds it once. |
| [`set_password`](#set-password) | Encrypt the file (AES-128): a password to open it - empty for none - and one for the owner, who is not bound by the permissions. |
| [`set_info`](#set-info) | The information dictionary of the file - an empty value leaves an entry as it was; PDF/UA needs the title |
| [`scale`](#scale) | Points per unit of the document: 1 for pt, 2.835 for mm |
| [`render`](#render) | The file. |

### assemble

*Static method.* Assemble visual pages in the indicated order, reusing repeated pages per source. The selection is one-based. Empty requests all pages. No interactive objects are copied.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `sources` | importing | `ty_sources` |  |  |
| `stamp` | importing | `string` | optional |  |
| `result` | returning | `xstring` |  |  |

### create

*Static method.* A new, empty document

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `unit` | importing | `clike` | `` `pt` `` | the unit of every coordinate: pt, mm, cm or in |
| `format` | importing | `clike` | `` `A4` `` | the size of a new page: A3, A4, A5, LETTER or LEGAL, or width x height in mm as `80x62` |
| `orientation` | importing | `clike` | `` `P` `` | P portrait, L landscape |
| `compress` | importing | `abap_bool` | `abap_true` | deflate the content of the file |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf` |  |  |

### add_page

*Instance method.* A new page at the end of the document. Without parameters it has the size the document was created with

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `format` | importing | `clike` | optional | A3, A4, A5, LETTER or LEGAL, or a size in mm as `80x62` |
| `orientation` | importing | `clike` | optional | P portrait, L landscape |
| `width` | importing | `numeric` | `0` | a size of its own, in the unit of the document; format and orientation are ignored then |
| `height` | importing | `numeric` | `0` | the height that goes with width |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### page

*Instance method.* A page by its number, the first one is 1

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `i` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### page_count

*Instance method.* The number of pages

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `i` |  |  |

### font

*Instance method.* A standard font: nothing is embedded, Western European characters only

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | importing | `clike` | `` `Helvetica` `` | Helvetica, Times-Roman or Courier, plain or with -Bold, -Oblique (Times: -Italic), -BoldOblique (Times: -BoldItalic) |
| `result` | returning | `REF TO zabapdoc_if_adoc_pdf_font` |  |  |

### font_ttf

*Instance method.* A TrueType or OpenType font, embedded into the file: every script the font has

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `content` | importing | `xstring` |  | the bytes of the .ttf, .otf or .ttc file |
| `subset` | importing | `abap_bool` | `abap_true` | only the glyphs the document uses; abap_false embeds the whole file |
| `index` | importing | `i` | `0` | of a collection (.ttc): the font, from 0 |
| `result` | returning | `REF TO zabapdoc_if_adoc_pdf_font` |  |  |

### set_fallback_font

*Instance method.* The font every standard font of the document writes the characters with that WinAnsiEncoding does not have - those of fonts asked for later, too

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `REF TO zabapdoc_if_adoc_pdf_font` |  | an embedded font, from font_ttf( ) |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf` |  |  |

### missing_chars

*Instance method.* The characters written so far that no font of the document had: a question mark for a standard font, the missing glyph of an embedded one. Each once - empty when every character could be written

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string_table` |  |  |

### image

*Instance method.* An image, to be placed with zabapdoc_cl_adoc_pdf_page=&amp;gt;image - as often as needed, the file holds it once

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `content` | importing | `xstring` |  | the bytes of a .jpg or .png file |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_image` |  |  |

### add_bookmark

*Instance method.* The document properties a viewer shows An entry of the outline of the document, the bookmarks a viewer shows beside the pages: in the order they are added, one level below the entry before when level is one more

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `title` | importing | `clike` |  | the text of the entry |
| `page` | importing | `i` | `0` | the page it leads to; 0 for the last page so far. An entry for a page the document does not have when it is rendered leads nowhere |
| `y` | importing | `numeric` | `0` | the place on that page, from its top |
| `level` | importing | `i` | `1` | 1 for the top level |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf` |  |  |

### attach

*Instance method.* A file embedded into the document - a viewer lists it as an attachment; an e-invoice carries its XML so

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | importing | `clike` |  | the file name, `factur-x.xml` |
| `content` | importing | `xstring` |  | the bytes of the file |
| `mime` | importing | `clike` | `` `application/octet-stream` `` | its media type, `text/xml` |
| `description` | importing | `clike` | optional | what it is, for the viewer |
| `relationship` | importing | `clike` | `` `Unspecified` `` | how it belongs to the document (PDF/A-3): Source, Data, Alternative, Supplement or Unspecified |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf` |  |  |

### set_pdfa

*Instance method.* Write the document as PDF/A-3b, for archiving: XMP metadata, an output intent with an sRGB profile, an identifier. Every font has to be embedded - render( ) raises for a standard font

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `abap_bool` | `abap_true` |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf` |  |  |

### set_pdfua

*Instance method.* Write the document as a tagged PDF that is PDF/UA-1, for a reader who cannot see it: the pages say what is content and what is not, and structure( ) says what the content is and in which order it is read. zabapdoc_cl_adoc_pdf_layout tags its texts and tables itself; what is drawn on a page directly is content between tag_begin( ) and tag_end( ) of zabapdoc_cl_adoc_pdf_page, and an artifact outside of them. Before anything is drawn. render( ) raises without a title (set_info) and a language (set_language), and for a standard font - every font has to be embedded

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf` |  |  |

### set_language

*Instance method.* The language of the document, for a screen reader and a search engine

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | `en`, `it-IT`, ... (BCP 47) |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf` |  |  |

### structure

*Instance method.* The logical structure of the document - switched on by set_pdfua( ), and doing nothing until then

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_struct` |  |  |

### set_signature

*Instance method.* Sign the file when it is rendered: an invisible signature field on the first page, with a signature over the whole file that a viewer checks - who signed, and that nothing was changed since. render( ) writes the file with room for the signature, hands the signer the bytes around that room and puts in what it returns

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `signer` | importing | `REF TO zabapdoc_if_adoc_pdf_signer` |  | who signs |
| `name` | importing | `clike` | optional | the person or authority that signs, when the certificate does not say it |
| `reason` | importing | `clike` | optional | why: `Approved` |
| `location` | importing | `clike` | optional | where: `Walldorf` |
| `contact` | importing | `clike` | optional | how the signer is reached to check the signature |
| `size` | importing | `i` | `8192` | the room for the signature, in bytes - render( ) raises when the signer returns more |
| `subfilter` | importing | `clike` | `` `adbe.pkcs7.detached` `` | what the signature is: adbe.pkcs7.detached, or ETSI.CAdES.detached for PAdES - the signer has to make it that |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf` |  |  |

### add_xmp

*Instance method.* A description of the XMP metadata of a PDF/A file of its own - an rdf:Description element, as ZUGFeRD / Factur-X asks for

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf` |  |  |

### attach_invoice

*Instance method.* An e-invoice: the document becomes PDF/A-3b with the invoice XML (CII) attached, and the metadata say what it is - ZUGFeRD 2 / Factur-X 1.0. The XML is as the caller made it; nothing checks it

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `xml` | importing | `xstring` |  | the bytes of the invoice XML |
| `level` | importing | `clike` | `` `EN 16931` `` | MINIMUM, BASIC WL, BASIC, EN 16931, EXTENDED or XRECHNUNG |
| `file_name` | importing | `clike` | optional | factur-x.xml - xrechnung.xml for XRECHNUNG |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf` |  |  |

### import_page

*Instance method.* A page of an existing PDF file - a letterhead - to be drawn with zabapdoc_cl_adoc_pdf_page=&gt;place or =&gt;background, on as many pages as needed; the file holds it once. It is the page as a viewer shows it: its crop box, turned as its /Rotate says

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `content` | importing | `xstring` |  | the bytes of the PDF file |
| `page` | importing | `i` | `1` | its page, from 1 |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_reader` |  |  |

### set_password

*Instance method.* Encrypt the file (AES-128): a password to open it - empty for none - and one for the owner, who is not bound by the permissions. A program that takes a password as bytes has to give one with an umlaut in Latin-1, not in UTF-8

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `user` | importing | `clike` | optional |  |
| `owner` | importing | `clike` |  |  |
| `permissions` | importing | `i` | `2052` | the sum of zabapdoc_cl_adoc_pdf_crypt=&amp;gt;cs_permission for what a reader may do; printing by default |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf` |  |  |

### set_info

*Instance method.* The information dictionary of the file - an empty value leaves an entry as it was; PDF/UA needs the title

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `title` | importing | `clike` | optional |  |
| `author` | importing | `clike` | optional |  |
| `subject` | importing | `clike` | optional |  |
| `keywords` | importing | `clike` | optional |  |
| `creator` | importing | `clike` | optional |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf` |  |  |

### scale

*Instance method.* Points per unit of the document: 1 for pt, 2.835 for mm

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### render

*Instance method.* The file. A document without a page gets an empty one

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `xstring` |  |  |

:::

<!-- generated:end -->
