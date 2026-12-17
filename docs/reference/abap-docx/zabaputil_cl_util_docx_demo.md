# zabaputil_cl_util_docx_demo

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-docx](/abap-docx/) at `3a9034e` - source: [zabaputil_cl_util_docx_demo.clas.abap](https://github.com/abap-documents/abap-docx/blob/3a9034e36aea6263a64a90a4e450815ed733b186/src/zabaputil_cl_util_docx_demo.clas.abap)

&lt;p class="shorttext synchronized"&gt;docx - a sample: a delivery note&lt;/p&gt; The library tried without a file: template( ) builds a template with the classes themselves, data( ) gives made-up data for it, document( ) fills the one with the other. Save the bytes of either as a .docx and open them in Word or LibreOffice. DATA(lv_template) = zabaputil_cl_util_docx_demo=&gt;template( ). DATA(lv_docx) = zabaputil_cl_util_docx_demo=&gt;document( ).

## Methods

| Method | |
| --- | --- |
| [`template`](#template) | The template: a delivery note with placeholders, built with create( ). |
| [`data`](#data) | Made-up data for the template. |
| [`document`](#document) | The template filled with the data. |

### template

*Static method.* The template: a delivery note with placeholders, built with create( ).

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `xstring` |  | the DOCX of the template |

Raises `zabaputil_cx_util_docx_error` - the document cannot be written.

### data

*Static method.* Made-up data for the template.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_s_delivery` |  | a delivery of ACME GmbH to Example AG, of two items |

### document

*Static method.* The template filled with the data.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `xstring` |  | the DOCX of the delivery note |

Raises `zabaputil_cx_util_docx_error` - the document cannot be written.

:::

<!-- generated:end -->
