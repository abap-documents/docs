# zabaputil_cl_util_docx_doc

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-docx](/abap-docx/) at `984d966` - source: [zabaputil_cl_util_docx_doc.clas.abap](https://github.com/abap-documents/abap-docx/blob/984d966cb83aee9d3547bc0fe4658b1443a2a974/src/zabaputil_cl_util_docx_doc.clas.abap)

&lt;p class="shorttext synchronized"&gt;docx - create a document&lt;/p&gt; A new document, built without a template: render( ) returns it as DOCX. The document has the page size A4 with margins of 2.5 cm, and the styles Normal, Title, heading 1 to heading 3, List Paragraph and the table style Table Grid - all defined in the document itself, with the font Arial, for which every system that shows a document has a substitute. No font is embedded. The styles are known by their ids (cs_style); a document made here can be the template of fill( ): its text may hold placeholders. A text may carry the markup the forms of abap-pdf write: &amp;lt;b&amp;gt;, &amp;lt;i&amp;gt; and &amp;lt;u&amp;gt; with their ends for bold, italic and underlined, nested as needed, and &amp;lt;br&amp;gt; or &amp;lt;br/&amp;gt; for a line break - so does a line feed. Any other &amp;lt; is text. table( ) writes an internal table of flat rows, one column per component, its values in the user's format by their type - a date, a time and a number as fill( ) shows them with the formats date, time and number. A number is aligned right, any other value left. Widths are millimetres. list( ) writes a bulleted or a numbered list; every numbered list starts at 1. The definitions of the lists go into the numbering part, which the document has only when it has a list. image( ) puts a PNG or a JPEG into a paragraph of its own, in the size given in millimetres; without a size the image has its size in pixels at 96 dpi, with one of the two the other keeps the proportion. header( ) and footer( ) set the text of every page's header and footer; {PAGE} in it is the field of the page number, {PAGES} that of the number of pages (ECMA-376 Part 1, 17.16.5.44 and 17.16.5.42) - fields Word and LibreOffice show with the numbers of the page they are on. The methods that add content return the document, so that calls can follow each other: lo_doc-&gt;heading( `A` )-&gt;paragraph( `B` ).

## Methods

| Method | |
| --- | --- |
| [`paragraph`](#paragraph) | Adds a paragraph. |
| [`heading`](#heading) | Adds a heading. |
| [`page_break`](#page-break) | Adds a page break: what follows starts on a new page. |
| [`table`](#table) | Adds a table: one column per component of the rows, one row per row. |
| [`list`](#list) | Adds a list: a paragraph per text, with a bullet or a number. |
| [`image`](#image) | Adds an image in a paragraph of its own. |
| [`header`](#header) | Sets the header of every page. |
| [`footer`](#footer) | Sets the footer of every page. |
| [`render`](#render) | The document as DOCX. |

### paragraph

*Instance method.* Adds a paragraph.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!text TYPE clike` | importing |  |  |  |
| `!alignment TYPE clike` | importing |  | optional |  |
| `!style TYPE clike` | importing |  | optional |  |
| `result` | returning | `REF TO zabaputil_cl_util_docx_doc` |  | the document |

Raises `zabaputil_cx_util_docx_error` - the alignment is none of cs_alignment.

### heading

*Instance method.* Adds a heading.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!text TYPE clike` | importing |  |  |  |
| `!level TYPE i DEFAULT 1` | importing |  |  |  |
| `result` | returning | `REF TO zabaputil_cl_util_docx_doc` |  | the document |

### page_break

*Instance method.* Adds a page break: what follows starts on a new page.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabaputil_cl_util_docx_doc` |  | the document |

### table

*Instance method.* Adds a table: one column per component of the rows, one row per row. A table without rows and without titles adds nothing.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!data TYPE ANY TABLE` | importing |  |  |  |
| `!titles TYPE string_table` | importing |  | optional |  |
| `!widths TYPE ty_t_mm` | importing |  | optional |  |
| `!alignments TYPE string_table` | importing |  | optional |  |
| `result` | returning | `REF TO zabaputil_cl_util_docx_doc` |  | the document |

Raises `zabaputil_cx_util_docx_error` - an alignment is none of left, center, right.

### list

*Instance method.* Adds a list: a paragraph per text, with a bullet or a number.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!t_text TYPE string_table` | importing |  |  |  |
| `!numbered TYPE abap_bool DEFAULT abap_false` | importing |  |  |  |
| `result` | returning | `REF TO zabaputil_cl_util_docx_doc` |  | the document |

### image

*Instance method.* Adds an image in a paragraph of its own.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!content TYPE xstring` | importing |  |  |  |
| `!width TYPE ty_mm` | importing |  | optional |  |
| `!height TYPE ty_mm` | importing |  | optional |  |
| `result` | returning | `REF TO zabaputil_cl_util_docx_doc` |  | the document |

Raises `zabaputil_cx_util_docx_error` - the bytes are no PNG and no JPEG, or their size cannot be read.

### header

*Instance method.* Sets the header of every page.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!text TYPE clike` | importing |  |  |  |
| `!alignment TYPE clike` | importing |  | optional |  |
| `result` | returning | `REF TO zabaputil_cl_util_docx_doc` |  | the document |

Raises `zabaputil_cx_util_docx_error` - the alignment is none of cs_alignment.

### footer

*Instance method.* Sets the footer of every page.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!text TYPE clike` | importing |  |  |  |
| `!alignment TYPE clike` | importing |  | optional |  |
| `result` | returning | `REF TO zabaputil_cl_util_docx_doc` |  | the document |

Raises `zabaputil_cx_util_docx_error` - the alignment is none of cs_alignment.

### render

*Instance method.* The document as DOCX.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `xstring` |  | the bytes of the package |

Raises `zabaputil_cx_util_docx_error` - the ZIP cannot be written.

:::

<!-- generated:end -->
