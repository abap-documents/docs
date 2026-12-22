# zabapdoc_cl_adoc_label_demo

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-label](/abap-label/) at `a22376e` - source: [zabapdoc_cl_adoc_label_demo.clas.abap](https://github.com/abap-documents/abap-label/blob/a22376e385583a120bd48c4e82f8418d00efd640/src/zabapdoc_cl_adoc_label_demo.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`shipping`](#shipping) | A shipping label with a GS1-128 SSCC. |
| [`label`](#label) | The sample label |
| [`logo`](#logo) | The logo of the sample: a bitmap of 64 x 64 dots |

### shipping

*Static method.* A shipping label with a GS1-128 SSCC. Pass the 17 digits before the check digit.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `resolution` | importing | `i` |  |  |
| `recipient` | importing | `string` |  |  |
| `address` | importing | `string` |  |  |
| `sscc` | importing | `string` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### label

*Static method.* The sample label

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### logo

*Static method.* The logo of the sample: a bitmap of 64 x 64 dots

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string_table` |  |  |

:::

<!-- generated:end -->
