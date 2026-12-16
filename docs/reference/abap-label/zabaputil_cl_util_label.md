# zabaputil_cl_util_label

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-label](/abap-label/) at `2e0bd65` - source: [zabaputil_cl_util_label.clas.abap](https://github.com/abap-documents/abap-label/blob/2e0bd6571df4130b7a2329affacd29680bab9cd9/src/zabaputil_cl_util_label.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`create`](#create) | A new label without elements. |
| [`dots`](#dots) | A length in dots of the printer, rounded half away from zero |
| [`text`](#text) | One line of text in the scalable font of the printer. |
| [`box`](#box) | A box: a frame of a thickness, filled when the thickness reaches half of its shorter side; its corners rounded from 0 (none) to 8 (as round as the shorter side allows). |
| [`line`](#line) | A line from one point to another. |
| [`barcode`](#barcode) | A barcode, printed by the barcode commands of the printer. |
| [`gs1_text`](#gs1-text) | GS1 data as it is printed below its bars, with the check digits the barcode adds: (00)34012345000000001 is (00)340123450000000017 |
| [`preview`](#preview) | The label as SVG, for a browser: the same dots, drawn. |
| [`get`](#get) | The model of the label |
| [`render`](#render) | The label in the printer language, one command per line |

### create

*Static method.* A new label without elements. Raises for a size that is not positive and for a resolution that is not one of cs_resolution

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `width` | importing | `ty_mm` |  | the width in millimetres |
| `height` | importing | `ty_mm` |  | the height in millimetres |
| `resolution` | importing | `i` |  | dots per millimetre: 8, 12 or 24 |
| `result` | returning | `REF TO zabaputil_cl_util_label` |  |  |

### dots

*Static method.* A length in dots of the printer, rounded half away from zero

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `mm` | importing | `ty_mm` |  | the length in millimetres |
| `resolution` | importing | `i` |  | dots per millimetre |
| `result` | returning | `i` |  |  |

### text

*Instance method.* One line of text in the scalable font of the printer. Raises for a position left of or above the label, for characters lower or narrower than the printer draws (10 dots) and for an unknown orientation

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `ty_mm` |  | the left edge of the field, in millimetres |
| `y` | importing | `ty_mm` |  | the top edge of the field, in millimetres |
| `height` | importing | `ty_mm` |  | the height of the characters, in millimetres |
| `!text TYPE clike` | importing |  |  |  |
| `width` | importing | `ty_mm` | optional | the width of the characters; initial: the height |
| `orientation` | importing | `clike` | `cs_orientation-normal` | one of cs_orientation, normal by default |
| `result` | returning | `REF TO zabaputil_cl_util_label` |  |  |

### box

*Instance method.* A box: a frame of a thickness, filled when the thickness reaches half of its shorter side; its corners rounded from 0 (none) to 8 (as round as the shorter side allows). Raises for a size that is not positive and for a rounding outside of 0 to 8

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `ty_mm` |  | the left edge, in millimetres |
| `y` | importing | `ty_mm` |  | the top edge, in millimetres |
| `width` | importing | `ty_mm` |  | the width, in millimetres |
| `height` | importing | `ty_mm` |  | the height, in millimetres |
| `thickness` | importing | `ty_mm` | optional | the thickness of the frame; one dot at least |
| `rounding` | importing | `i` | `0` | 0 to 8 |
| `result` | returning | `REF TO zabaputil_cl_util_label` |  |  |

### line

*Instance method.* A line from one point to another. A horizontal line lies below its points, a vertical one right of them; any other is drawn as a diagonal in the box of both points

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x1` | importing | `ty_mm` |  | the first point, in millimetres |
| `y1` | importing | `ty_mm` |  | the first point, in millimetres |
| `x2` | importing | `ty_mm` |  | the second point, in millimetres |
| `y2` | importing | `ty_mm` |  | the second point, in millimetres |
| `thickness` | importing | `ty_mm` | optional | the thickness; one dot at least |
| `result` | returning | `REF TO zabaputil_cl_util_label` |  |  |

### barcode

*Instance method.* A barcode, printed by the barcode commands of the printer. Code 128 takes printable ASCII; GS1-128 GS1 data in parentheses, (00)34012345000000001 - a key one digit short gets its check digit; EAN-13 12 digits, or 13 with the right check digit; QR any text, written as UTF-8 bytes, upright only; Data Matrix characters up to U+00FF. No text is printed with the bars: gs1_text( ) is the text to put below them as an element of its own. Raises for data the symbol cannot hold, a module of less than 1 or more than 10 dots and an unknown type or orientation

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!type TYPE clike` | importing |  |  |  |
| `x` | importing | `ty_mm` |  | the left edge, in millimetres |
| `y` | importing | `ty_mm` |  | the top edge, in millimetres |
| `!data TYPE clike` | importing |  |  |  |
| `height` | importing | `ty_mm` | `10` | the height of the bars of a linear code, in millimetres |
| `module` | importing | `ty_mm` | optional | the width of a module, in millimetres; initial: 0.25 for a linear code, 0.5 for a matrix code (a QR code 10 dots at most) |
| `orientation` | importing | `clike` | `cs_orientation-normal` | one of cs_orientation, normal by default |
| `ecc` | importing | `clike` | `` `M` `` | the error correction of a QR code: L, M, Q, H |
| `result` | returning | `REF TO zabaputil_cl_util_label` |  |  |

### gs1_text

*Static method.* GS1 data as it is printed below its bars, with the check digits the barcode adds: (00)34012345000000001 is (00)340123450000000017

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!data TYPE clike` | importing |  |  |  |
| `result` | returning | `string` |  |  |

### preview

*Instance method.* The label as SVG, for a browser: the same dots, drawn. Text is shown in a similar font of the browser - its widths are an approximation

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### get

*Instance method.* The model of the label

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_s_label` |  |  |

### render

*Instance method.* The label in the printer language, one command per line

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
