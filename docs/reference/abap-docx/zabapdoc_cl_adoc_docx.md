# zabapdoc_cl_adoc_docx

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-docx](/abap-docx/) at `6813948` - source: [zabapdoc_cl_adoc_docx.clas.abap](https://github.com/abap-documents/abap-docx/blob/6813948e2051dcefb9c0873291912280f9da9371/src/zabapdoc_cl_adoc_docx.clas.abap)

&lt;p class="shorttext synchronized"&gt;docx - fill, create and read Word documents&lt;/p&gt; The facade of the DOCX classes: fill( ) fills a template and fill_with_log( ) tells besides what was not replaced, read( ) tells what is in a document, set_properties( ) sets its core properties, create( ) starts a new document without a template.

## Methods

| Method | |
| --- | --- |
| [`fill`](#fill) | Fills a template: every placeholder {NAME} gets the value of the component NAME of the data - see zabapdoc_cl_adoc_docx_tpl. |
| [`fill_strict`](#fill-strict) | Fills a template and refuses unresolved placeholders in the rendered content. |
| [`fill_with_log`](#fill-with-log) | Fills a template and tells what was not replaced. |
| [`create`](#create) | A new document without a template - see zabapdoc_cl_adoc_docx_doc. |
| [`read`](#read) | Opens a document for reading - see zabapdoc_cl_adoc_docx_reader. |
| [`set_properties`](#set-properties) | Sets the core properties of a document: title, author, created and changed - those that are not initial. |

### fill

*Static method.* Fills a template: every placeholder {NAME} gets the value of the component NAME of the data - see zabapdoc_cl_adoc_docx_tpl.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!template TYPE xstring` | importing |  |  |  |
| `!data TYPE any` | importing |  |  |  |
| `result` | returning | `xstring` |  | the filled document |

### fill_strict

*Static method.* Fills a template and refuses unresolved placeholders in the rendered content.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!template TYPE xstring` | importing |  |  |  |
| `!data TYPE any` | importing |  |  |  |
| `result` | returning | `xstring` |  |  |

### fill_with_log

*Static method.* Fills a template and tells what was not replaced.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!template TYPE xstring` | importing |  |  |  |
| `!data TYPE any` | importing |  |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_docx_tpl` |  | document( ) is the filled document, missing( ) the placeholders that stay |

### create

*Static method.* A new document without a template - see zabapdoc_cl_adoc_docx_doc.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_docx_doc` |  | the document: add its content, then render( ) |

### read

*Static method.* Opens a document for reading - see zabapdoc_cl_adoc_docx_reader.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the DOCX |
| `result` | returning | `REF TO zabapdoc_cl_adoc_docx_reader` |  | the reader: paragraphs( ), text( ), tables( ), placeholders( ), properties( ) |

### set_properties

*Static method.* Sets the core properties of a document: title, author, created and changed - those that are not initial. The part of the core properties (docProps/core.xml) is made when the document has none.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!docx TYPE xstring` | importing |  |  |  |
| `!properties TYPE zabapdoc_cl_adoc_docx_reader=>ty_s_properties` | importing |  |  |  |
| `result` | returning | `xstring` |  | the DOCX with the properties |

:::

<!-- generated:end -->
