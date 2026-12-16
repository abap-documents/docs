# zabaputil_cl_util_label_render

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-label](/abap-label/) at `2e0bd65` - source: [zabaputil_cl_util_label_render.clas.abap](https://github.com/abap-documents/abap-label/blob/2e0bd6571df4130b7a2329affacd29680bab9cd9/src/zabaputil_cl_util_label_render.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`render`](#render) | The label in the printer language |
| [`code128_data`](#code128-data) | The field data of a Code 128 symbol in the invocation codes of the printer language: the start in code set C when the data begins with four digits (behind an FNC1) or is two digits alone, else in B; a change to C for a run of six digits, or of four that ends the data - an odd run after its first digit; back to B behind the run. |

### render

*Static method.* The label in the printer language

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `label` | importing | `zabaputil_cl_util_label=>ty_s_label` |  | the model, as zabaputil_cl_util_label=&gt;get( ) returns it |
| `result` | returning | `string` |  |  |

### code128_data

*Static method.* The field data of a Code 128 symbol in the invocation codes of the printer language: the start in code set C when the data begins with four digits (behind an FNC1) or is two digits alone, else in B; a change to C for a run of six digits, or of four that ends the data - an odd run after its first digit; back to B behind the run. The same choice as zabaputil_cl_util_label_bcode=&gt;code128( ) makes, so that the printed symbol has as many modules as the preview. Data in parentheses is GS1 data: FNC1 behind the start and behind every value of a variable length that is followed by another

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | printable ASCII, or GS1 data in parentheses |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
