# zabapdoc_cl_adoc_label_render

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-label](/abap-label/) at `6a03e9c` - source: [zabapdoc_cl_adoc_label_render.clas.abap](https://github.com/abap-documents/abap-label/blob/6a03e9c12d204f6ce3d0cf3aa9ea84d053c6bf97/src/zabapdoc_cl_adoc_label_render.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`render`](#render) | The label in the printer language |
| [`code128_data`](#code128-data) | The field data of a Code 128 symbol in the invocation codes of the printer language: the start in code set C when the data begins with four digits (behind an FNC1) or is two digits alone, else in B; a change to C for a run of six digits, or of four that ends the data - an odd run after its first digit; back to B behind the run. |

### render

*Static method.* The label in the printer language

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `label` | importing | `zabapdoc_cl_adoc_label=>ty_s_label` |  | the model, as zabapdoc_cl_adoc_label=&gt;get( ) returns it |
| `result` | returning | `string` |  |  |

### code128_data

*Static method.* The field data of a Code 128 symbol in the invocation codes of the printer language: the start in code set C when the data begins with four digits (behind an FNC1) or is two digits alone, else in B; a change to C for a run of six digits, or of four that ends the data - an odd run after its first digit; back to B behind the run. The same choice as zabapdoc_cl_adoc_label_bcode=&gt;code128( ) makes, so that the printed symbol has as many modules as the preview. Data in parentheses is GS1 data: FNC1 behind the start and behind every value of a variable length that is followed by another

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | printable ASCII, or GS1 data in parentheses |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
