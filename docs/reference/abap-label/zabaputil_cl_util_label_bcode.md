# zabaputil_cl_util_label_bcode

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-label](/abap-label/) at `2f0e8c6` - source: [zabaputil_cl_util_label_bcode.clas.abap](https://github.com/abap-documents/abap-label/blob/2f0e8c68ec4340f51ceb81b9cffd75948c1cb84b/src/zabaputil_cl_util_label_bcode.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`code128`](#code128) | The modules of the symbol: `1` a bar module, `0` a space module, from the start character to the end of the stop character. |
| [`gs1_text`](#gs1-text) | GS1 data as it is printed below its bars: the check digits of the keys that are given one digit short added, as code128( ) encodes them |
| [`ean13`](#ean13) | The 95 modules of an EAN-13 symbol |
| [`qr`](#qr) | The rows of a QR code, the smallest version the text fits into |
| [`datamatrix`](#datamatrix) | The rows of a Data Matrix (ECC 200), the smallest square size the text fits into |
| [`modules`](#modules) | The rows of a symbol: one row for a linear code |

### code128

*Static method.* The modules of the symbol: `1` a bar module, `0` a space module, from the start character to the end of the stop character. Code set C for runs of digits, B for the rest. Raises for a character that Code 128 B does not have (outside of ASCII 32 to 126) and for an empty text

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text, or GS1 data in parentheses |
| `result` | returning | `string` |  |  |

### gs1_text

*Static method.* GS1 data as it is printed below its bars: the check digits of the keys that are given one digit short added, as code128( ) encodes them

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | GS1 data in parentheses, (00)34012345000000001 |
| `result` | returning | `string` |  |  |

### ean13

*Static method.* The 95 modules of an EAN-13 symbol

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | 12 digits, the check digit is added; or 13 with it |
| `result` | returning | `string` |  |  |

### qr

*Static method.* The rows of a QR code, the smallest version the text fits into

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text, written as UTF-8 bytes |
| `ecc` | importing | `clike` | `` `M` `` | the error correction: L 7%, M 15%, Q 25%, H 30% |
| `mask` | importing | `i` | `-1` | 0 to 7; -1 for the mask the rules of the standard choose |
| `result` | returning | `string_table` |  |  |

### datamatrix

*Static method.* The rows of a Data Matrix (ECC 200), the smallest square size the text fits into

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text: characters up to U+00FF |
| `result` | returning | `string_table` |  |  |

### modules

*Static method.* The rows of a symbol: one row for a linear code

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `type` | importing | `clike` |  | one of cs_type |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string_table` |  |  |

:::

<!-- generated:end -->
