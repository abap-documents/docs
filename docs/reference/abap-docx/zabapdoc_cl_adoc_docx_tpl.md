# zabapdoc_cl_adoc_docx_tpl

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-docx](/abap-docx/) at `bb088a8` - source: [zabapdoc_cl_adoc_docx_tpl.clas.abap](https://github.com/abap-documents/abap-docx/blob/bb088a8d7ba6fb8bc7134325ea9eb98efed7b7ef/src/zabapdoc_cl_adoc_docx_tpl.clas.abap)

&lt;p class="shorttext synchronized"&gt;docx - fill a template&lt;/p&gt; A template is a document with placeholders; this class finds them in the XML of its parts and puts the values in. Word splits the text of a paragraph into runs of equal formatting where nobody expects it: a placeholder typed in one go is often stored in three runs, because the spelling checker marked a part of it. join( ) puts the pieces of a placeholder together into the run that holds its start, which keeps its formatting. A paragraph that holds no placeholder in pieces is left byte for byte as it is. fill( ) puts the values of the data into every placeholder {NAME} of the main document, its headers, footers, footnotes and endnotes - text boxes are part of these. The data is a structure, or an object with public attributes; {CUSTOMER-NAME} is the component NAME of the component CUSTOMER. A value is escaped for XML; a line break in it becomes a line break of the document. After a colon a placeholder says how its value is shown to the user - with the rules and the method of the context class the forms of abap-pdf use (conv_get_text_by_user): {BSTDK:date} {UZEIT:time} {RATE:number} {RATE:number:2} {NETWR:amount:WAERS} the amount with the decimals and the code of the currency in the component WAERS {MENGE:quantity:MEINS} the quantity with the decimals and the unit in the component MEINS Instead of a component the currency or the unit may be written as it is: {NETWR:amount:EUR}. A placeholder with a format this class does not know, or with a value that is no date or time for date and time, stays as it is written. A placeholder the data has no component for stays as it is; fill( ) raises nothing for it, and missing( ) lists it. {#T_ITEMS} ... {/T_ITEMS} repeats what is between them for every row of the table T_ITEMS; inside, {FIELD} is a component of the row, and a name the row does not have is looked up in the data around it. Both markers in one paragraph: the text between them is repeated. Both in one table row: the row is repeated and the markers go; in two rows of one table: these rows and those between them are repeated. Otherwise the paragraphs and tables between the two paragraphs that hold the markers are repeated, and those two paragraphs go. An empty table leaves nothing; a table that loses its last row goes as a whole, and a cell that loses its last paragraph gets an empty one. In a table whose rows are values and no structures, {TABLE_LINE} is the row. {?NAME} ... {/NAME} keeps what is between the markers when NAME is not initial, {!NAME} ... {/NAME} when it is - a table is initial without rows. The markers go; the shapes are those of a repeat. What a repeat copies must stay unique in the document all the same: the id of a drawing (wp:docPr, ECMA-376 Part 1, 20.4.2.5), the id and the name of a bookmark (17.13.6.2). A copy gets the next free id, and a bookmark name its number behind an underscore (item_2). A picture whose alternative text is {NAME} is replaced by the image in the component NAME, an xstring of a PNG or a JPEG: the bytes go in as a new part with its relationship, the picture keeps its size in the template, and its alternative text is emptied. An initial value removes the picture. In a repeat, every row gets its own image. A content control that shows a value of the document properties or of custom XML (w:dataBinding) is cut off from it when a placeholder stands in it: Word would put the bound value back over the filled one. A template (DOTX, DOTM) becomes a document. The class works on the text of the XML: it changes the document where a placeholder is and keeps everything else as it came in - an element or an attribute it does not know goes into the result unchanged.

## Methods

| Method | |
| --- | --- |
| [`fill`](#fill) | Fills a template. |
| [`document`](#document) | The filled document. |
| [`is_strict`](#is-strict) | True when a package holds a document of the Strict form, which the classes do not read: its relationships and namespaces have other names. |
| [`missing`](#missing) | What was not replaced: every placeholder that stays in the document because the data has no value for it, once, as it is written ({UNKNOWN}, {TEXT:date}), in the order of the parts and of the text. |
| [`join`](#join) | The XML of a part with the pieces of every placeholder joined. |
| [`is_placeholder`](#is-placeholder) | True when a text is a placeholder: in braces a name, optionally behind one of # ? ! / and followed by formats after colons - {NAME}, {#T_ITEMS}, {/T_ITEMS}, {NETWR:amount:WAERS}. |

### fill

*Static method.* Fills a template.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!template TYPE xstring` | importing |  |  |  |
| `!data TYPE any` | importing |  |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_docx_tpl` |  | the filled template: document( ) is the result |

### document

*Instance method.* The filled document.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `xstring` |  | the DOCX |

### is_strict

*Static method.* True when a package holds a document of the Strict form, which the classes do not read: its relationships and namespaces have other names.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!pkg TYPE REF TO zabapdoc_cl_adoc_docx_pkg` | importing |  |  |  |
| `result` | returning | `abap_bool` |  | abap_true when its main document is a Strict one |

### missing

*Instance method.* What was not replaced: every placeholder that stays in the document because the data has no value for it, once, as it is written ({UNKNOWN}, {TEXT:date}), in the order of the parts and of the text.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string_table` |  | the placeholders; empty when every one got its value |

### join

*Static method.* The XML of a part with the pieces of every placeholder joined. Within a paragraph, neighbouring runs of text (separated by nothing or by proofing marks only) are joined where a placeholder starts in one and ends in another: the text of the placeholder moves into the run that holds its start, runs that become empty are removed, the proofing marks between the pieces are dropped. Runs that hold no part of such a placeholder are not touched.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!xml TYPE string` | importing |  |  |  |
| `result` | returning | `string` |  | the XML with every placeholder in one run |

### is_placeholder

*Static method.* True when a text is a placeholder: in braces a name, optionally behind one of # ? ! / and followed by formats after colons - {NAME}, {#T_ITEMS}, {/T_ITEMS}, {NETWR:amount:WAERS}.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!val TYPE string` | importing |  |  |  |
| `result` | returning | `abap_bool` |  | abap_true when it is a placeholder |

:::

<!-- generated:end -->
