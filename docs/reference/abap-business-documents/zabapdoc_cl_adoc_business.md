# zabapdoc_cl_adoc_business

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-business-documents](/abap-business-documents/) at `ac79d40` - source: [zabapdoc_cl_adoc_business.clas.abap](https://github.com/abap-documents/abap-business-documents/blob/ac79d40bce1af0c5b0f7dd63fc433e5e429f2629/src/zabapdoc_cl_adoc_business.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`packing_slip`](#packing-slip) | Create a packing slip without prices, reusing the calculated invoice lines. |
| [`print_set`](#print-set) | Assemble a printable bundle of summary and packing slip. |
| [`render`](#render) |  |

### packing_slip

*Static method.* Create a packing slip without prices, reusing the calculated invoice lines.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `result` | returning | `xstring` |  |  |

### print_set

*Static method.* Assemble a printable bundle of summary and packing slip.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `files` | importing | `ty_set` |  |  |
| `stamp` | importing | `string` | optional |  |
| `result` | returning | `xstring` |  |  |

### render

*Static method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `result` | returning | `ty_set` |  |  |

:::

<!-- generated:end -->
