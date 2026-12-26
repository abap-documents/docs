# zabapdoc_cl_adoc_pdf_reader

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `102bad8` - source: [zabapdoc_cl_adoc_pdf_reader.clas.abap](https://github.com/abap-documents/abap-pdf/blob/102bad8a63d760636ab20a647b05bebbac5d7a75/src/zabapdoc_cl_adoc_pdf_reader.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`constructor`](#constructor) |  |
| [`resource`](#resource) | The name of the page in the resource dictionary of the pages |
| [`page_count`](#page-count) | The number of pages of the file |
| [`width`](#width) | The width of the imported page as a viewer shows it - its crop box, turned as its /Rotate says - in points |
| [`height`](#height) | The height of the imported page as a viewer shows it, in points |
| [`write`](#write) | Write the page as a form XObject, and the objects it refers to |
| [`text`](#text) | A byte range of the file as text, one character per byte: the printable ASCII as it is, line feeds and returns as they are, every other byte a blank - for reading the structure, not the content |
| [`text_of`](#text-of) | The same of any bytes |
| [`origin_x`](#origin-x) | Where the box of the page starts, in points: its left and lower edge |
| [`origin_y`](#origin-y) | The lower edge of the box of the page, as origin_x( ) its left one |
| [`tokens`](#tokens) | The tokens of a text of PDF syntax: numbers, names, strings, brackets, keywords - for the structure, not for content streams |
| [`dict_value`](#dict-value) | The value of a key of a dictionary, as it is written: `12 0 R`, `[0 0 595 842]`, `&lt;&lt; ... |
| [`attachments`](#attachments) | The files embedded into a PDF: those of the /EmbeddedFiles name tree of the catalog, then those of its /AF array that the tree does not have - each once. |

### constructor

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `content` | importing | `xstring` |  | the bytes of the PDF file |
| `page` | importing | `i` | `1` | the page to import, from 1; 0 chooses none - the file is read, write( ) raises |
| `resource` | importing | `clike` | `` `P1` `` | the name in the resource dictionary, `P1` |

### resource

*Instance method.* The name of the page in the resource dictionary of the pages

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### page_count

*Instance method.* The number of pages of the file

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `i` |  |  |

### width

*Instance method.* The width of the imported page as a viewer shows it - its crop box, turned as its /Rotate says - in points

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### height

*Instance method.* The height of the imported page as a viewer shows it, in points

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### write

*Instance method.* Write the page as a form XObject, and the objects it refers to

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `writer` | importing | `REF TO zabapdoc_cl_adoc_pdf_writer` |  |  |
| `result` | returning | `i` |  | the object number of the form XObject |

### text

*Instance method.* A byte range of the file as text, one character per byte: the printable ASCII as it is, line feeds and returns as they are, every other byte a blank - for reading the structure, not the content

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `off` | importing | `i` |  |  |
| `len` | importing | `i` |  |  |
| `result` | returning | `string` |  |  |

### text_of

*Static method.* The same of any bytes

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `xstring` |  |  |
| `off` | importing | `i` |  |  |
| `len` | importing | `i` |  |  |
| `result` | returning | `string` |  |  |

### origin_x

*Instance method.* Where the box of the page starts, in points: its left and lower edge

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### origin_y

*Instance method.* The lower edge of the box of the page, as origin_x( ) its left one

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### tokens

*Static method.* The tokens of a text of PDF syntax: numbers, names, strings, brackets, keywords - for the structure, not for content streams

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `ty_t_token` |  |  |

### dict_value

*Static method.* The value of a key of a dictionary, as it is written: `12 0 R`, `[0 0 595 842]`, `&lt;&lt; ... &gt;&gt;`; empty when the dictionary has none

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `dict` | importing | `string` |  | the dictionary, with or without its brackets |
| `key` | importing | `clike` |  | the key without the slash |
| `result` | returning | `string` |  |  |

### attachments

*Static method.* The files embedded into a PDF: those of the /EmbeddedFiles name tree of the catalog, then those of its /AF array that the tree does not have - each once. A file specification without an embedded file (a reference to a file outside) is not one. Raises for a file that is no PDF or is encrypted, a name tree that is damaged, and a stream with a filter other than FlateDecode

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `content` | importing | `xstring` |  | the bytes of the PDF file |
| `result` | returning | `ty_t_attachment` |  |  |

:::

<!-- generated:end -->
