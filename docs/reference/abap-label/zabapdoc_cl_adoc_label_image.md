# zabapdoc_cl_adoc_label_image

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-label](/abap-label/) at `19765eb` - source: [zabapdoc_cl_adoc_label_image.clas.abap](https://github.com/abap-documents/abap-label/blob/19765ebc03b6c4b24634eb99ac9008ffbda8e41c/src/zabapdoc_cl_adoc_label_image.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`check`](#check) | Raises unless the rows are a bitmap: at least one row, all of the same length, of the characters 0 and 1 only |
| [`bytes_per_row`](#bytes-per-row) | The number of bytes of a row: the width in dots, rounded up to eight |
| [`hex`](#hex) | The bitmap as hexadecimal digits, two per byte, row after row |
| [`compress`](#compress) | The bitmap as hexadecimal digits in the compressed form of the printer language: a run of one digit as its count and the digit (G to Y for 1 to 19, g to z for 20 to 400 in steps of 20, added up), a comma for white to the end of a row, an exclamation mark for black to its end, a colon for a row that repeats the one before |
| [`from_bmp`](#from-bmp) | The rows of a BMP file of one bit per pixel, uncompressed, stored bottom up or top down: a pixel of the darker of the two colours of the palette is black. |

### check

*Static method.* Raises unless the rows are a bitmap: at least one row, all of the same length, of the characters 0 and 1 only

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!rows TYPE string_table` | importing |  |  |  |

### bytes_per_row

*Static method.* The number of bytes of a row: the width in dots, rounded up to eight

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!rows TYPE string_table` | importing |  |  |  |
| `result` | returning | `i` |  |  |

### hex

*Static method.* The bitmap as hexadecimal digits, two per byte, row after row

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!rows TYPE string_table` | importing |  |  |  |
| `result` | returning | `string` |  |  |

### compress

*Static method.* The bitmap as hexadecimal digits in the compressed form of the printer language: a run of one digit as its count and the digit (G to Y for 1 to 19, g to z for 20 to 400 in steps of 20, added up), a comma for white to the end of a row, an exclamation mark for black to its end, a colon for a row that repeats the one before

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!rows TYPE string_table` | importing |  |  |  |
| `result` | returning | `string` |  |  |

### from_bmp

*Static method.* The rows of a BMP file of one bit per pixel, uncompressed, stored bottom up or top down: a pixel of the darker of the two colours of the palette is black. Raises for anything else - another depth, a compression, an information header of less than 40 bytes, a file cut short

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `bmp` | importing | `xstring` |  | the bytes of the file |
| `result` | returning | `string_table` |  |  |

:::

<!-- generated:end -->
