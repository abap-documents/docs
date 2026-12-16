# zabaputil_cl_util_docx_reader

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-docx](/abap-docx/) at `984d966` - source: [zabaputil_cl_util_docx_reader.clas.abap](https://github.com/abap-documents/abap-docx/blob/984d966cb83aee9d3547bc0fe4658b1443a2a974/src/zabaputil_cl_util_docx_reader.clas.abap)

&lt;p class="shorttext synchronized"&gt;docx - read a document&lt;/p&gt; What is in a document: the text of its paragraphs with their styles. The paragraphs of the body are those that stand in the body itself, also inside a content control (w:sdt) of the body - not those of tables (see tables( )), of text boxes, headers or notes. The text of a paragraph is the text of its runs, also of those in a hyperlink or a field; a tab is a tab character, a break a line feed. Deleted text of a revision is no text. tables( ) gives the tables of the body as rows of cells of text; the text of a cell is that of its paragraphs, a line feed between two. A cell merged across columns (w:gridSpan) gives its text once and an empty cell for every further column; a cell that continues a merge down the rows (w:vMerge) is empty. A table in a cell is no part of the text of the cell. placeholders( ) lists what a template asks of its data: the names in its main document, headers, footers and notes, after the pieces of each are joined as zabaputil_cl_util_docx_tpl=&gt;join( ) joins them. properties( ) reads the core properties of the package (ECMA-376 Part 2, 8.2): title, author, created and changed.

## Methods

| Method | |
| --- | --- |
| [`load`](#load) | Opens a document for reading. |
| [`paragraphs`](#paragraphs) | The paragraphs of the body in their order, with the names of their styles. |
| [`text`](#text) | The text of the body: the paragraphs of paragraphs( ), a line feed between two. |
| [`tables`](#tables) | The tables of the body in their order, as rows of cells of text. |
| [`placeholders`](#placeholders) | The names a template uses, each once, in the order they appear. |
| [`properties`](#properties) | The core properties: title, author, created and changed. |
| [`core_part`](#core-part) | The name of the part of the core properties of a package; empty when it has none. |

### load

*Static method.* Opens a document for reading.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the DOCX |
| `result` | returning | `REF TO zabaputil_cl_util_docx_reader` |  | the reader |

Raises `zabaputil_cx_util_docx_error` - the bytes are no package, or it has no main document.

### paragraphs

*Instance method.* The paragraphs of the body in their order, with the names of their styles.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_paragraph` |  | text and style of every paragraph |

Raises `zabaputil_cx_util_docx_error` - the main document is no XML that can be read.

### text

*Instance method.* The text of the body: the paragraphs of paragraphs( ), a line feed between two.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  | the text |

Raises `zabaputil_cx_util_docx_error` - the main document is no XML that can be read.

### tables

*Instance method.* The tables of the body in their order, as rows of cells of text.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_tables` |  | every table; a merged cell gives its text once and empty cells for the rest |

Raises `zabaputil_cx_util_docx_error` - the main document is no XML that can be read.

### placeholders

*Instance method.* The names a template uses, each once, in the order they appear.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_placeholder` |  | name, format, kind and, inside a repeat, the table it belongs to |

Raises `zabaputil_cx_util_docx_error` - a part is no XML that can be read.

### properties

*Instance method.* The core properties: title, author, created and changed.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_s_properties` |  | the properties; initial where the document has none or a date cannot be read |

Raises `zabaputil_cx_util_docx_error` - the part of the core properties is no XML that can be read.

### core_part

*Static method.* The name of the part of the core properties of a package; empty when it has none.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!pkg TYPE REF TO zabaputil_cl_util_docx_pkg` | importing |  |  |  |
| `result` | returning | `string` |  | the part: docProps/core.xml in what Word writes |

:::

<!-- generated:end -->
