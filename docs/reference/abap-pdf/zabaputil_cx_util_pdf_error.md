# zabaputil_cx_util_pdf_error

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `5500695` - source: [zabaputil_cx_util_pdf_error.clas.abap](https://github.com/abap-documents/abap-pdf/blob/55006954731cd3a65f051d97400086414ffd9eef/src/zabaputil_cx_util_pdf_error.clas.abap)

Inherits from `cx_no_check`.

## Methods

| Method | |
| --- | --- |
| [`constructor`](#constructor) | Takes a text or an exception as the cause, and the previous exception |
| [`get_text_own`](#get-text-own) | Text of this exception alone, without the chain of previous ones |
| [`get_text_own_by_x`](#get-text-own-by-x) | Text of any exception alone, without the chain of previous ones |
| [`get_text_full`](#get-text-full) | Full report of an exception: every message of the chain, attributes, source position |

### constructor

*Instance method.* Takes a text or an exception as the cause, and the previous exception

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` | optional |  |
| `!previous TYPE REF TO cx_root` | importing |  | optional |  |

### get_text_own

*Instance method.* Text of this exception alone, without the chain of previous ones

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### get_text_own_by_x

*Static method.* Text of any exception alone, without the chain of previous ones

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!val TYPE REF TO cx_root` | importing |  |  |  |
| `result` | returning | `string` |  |  |

### get_text_full

*Static method.* Full report of an exception: every message of the chain, attributes, source position

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!val TYPE REF TO cx_root` | importing |  |  |  |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
