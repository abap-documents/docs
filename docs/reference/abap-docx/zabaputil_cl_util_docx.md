# zabaputil_cl_util_docx

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-docx](/abap-docx/) at `532611e` - source: [zabaputil_cl_util_docx.clas.abap](https://github.com/abap-documents/abap-docx/blob/532611eced65ede96777ae0c155784c227d41d0b/src/zabaputil_cl_util_docx.clas.abap)

&lt;p class="shorttext synchronized"&gt;docx - fill, create and read Word documents&lt;/p&gt; The facade of the DOCX classes: fill( ) fills a template; create( ) and read( ) follow.

## Methods

| Method | |
| --- | --- |
| [`fill`](#fill) | Fills a template: every placeholder {NAME} gets the value of the component NAME of the data - see zabaputil_cl_util_docx_tpl. |
| [`fill_with_log`](#fill-with-log) | Fills a template and tells what was not replaced. |

### fill

*Static method.* Fills a template: every placeholder {NAME} gets the value of the component NAME of the data - see zabaputil_cl_util_docx_tpl.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!template TYPE xstring` | importing |  |  |  |
| `!data TYPE any` | importing |  |  |  |
| `result` | returning | `xstring` |  | the filled document |

Raises `zabaputil_cx_util_docx_error` - the template is no document of WordprocessingML.

### fill_with_log

*Static method.* Fills a template and tells what was not replaced.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!template TYPE xstring` | importing |  |  |  |
| `!data TYPE any` | importing |  |  |  |
| `result` | returning | `REF TO zabaputil_cl_util_docx_tpl` |  | document( ) is the filled document, missing( ) the placeholders that stay |

Raises `zabaputil_cx_util_docx_error` - the template is no document of WordprocessingML.

:::

<!-- generated:end -->
