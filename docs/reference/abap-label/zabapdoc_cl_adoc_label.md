# zabapdoc_cl_adoc_label

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-label](/abap-label/) at `8b3ee05` - source: [zabapdoc_cl_adoc_label.clas.abap](https://github.com/abap-documents/abap-label/blob/8b3ee05164f7d61a8b970243984d95bfeeb9045c/src/zabapdoc_cl_adoc_label.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`create`](#create) | A new label without elements. |
| [`template`](#template) | A new template: a label whose texts and barcode data may hold placeholders {name}, filled by zabapdoc_cl_adoc_label_tmpl=&gt;fill( ). |
| [`dots`](#dots) | A length in dots of the printer, rounded half away from zero |
| [`text`](#text) | One line of text in a font of the printer; a line break or a tab in it is a blank (text_block( ) has lines). |
| [`text_block`](#text-block) | A text in a block: its words wrapped into lines of a width, at most a number of lines - the printer prints what does not fit over the last line -, aligned left, centred, right or justified. |
| [`font_dots`](#font-dots) | The size of the characters of a text in dots, as the printer gets it: for the scalable font the height and width asked for; for a bitmap font the multiple (1 to 10) of its character matrix nearest to them - its matrix at this resolution as the guide gives it - the width the same multiple as the height when none is asked for |
| [`box`](#box) | A box: a frame of a thickness, filled when the thickness reaches half of its shorter side; its corners rounded from 0 (none) to 8 (as round as the shorter side allows). |
| [`line`](#line) | A line from one point to another. |
| [`ellipse`](#ellipse) | An ellipse in the box of a width and a height - a circle when both are the same: a ring of a thickness inside the box, filled when the thickness reaches half of the shorter side. |
| [`barcode`](#barcode) | A barcode, printed by the barcode commands of the printer. |
| [`image`](#image) | A monochrome bitmap, one character per dot of the printer: its rows from the top, `1` black, `0` white. |
| [`gs1_text`](#gs1-text) | GS1 data as it is printed below its bars, with the check digits the barcode adds: (00)34012345000000001 is (00)340123450000000017 |
| [`preview`](#preview) | The label as SVG, for a browser: the same dots, drawn. |
| [`copies`](#copies) | The number of labels the printer prints of this one. |
| [`is_template`](#is-template) | Whether this is a template, made by template( ) |
| [`get`](#get) | The model of the label |
| [`render`](#render) | The label in the printer language: a line for each command of the frame and for each field |
| [`mobile_text`](#mobile-text) | The label in the language of mobile printers: upright one-line texts in the font of the device, at eight dots per millimetre. |

### create

*Static method.* A new label without elements. Raises for a size that is not positive and for a resolution that is not one of cs_resolution

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `width` | importing | `ty_mm` |  | the width in millimetres |
| `height` | importing | `ty_mm` |  | the height in millimetres |
| `resolution` | importing | `i` |  | dots per millimetre: 8, 12 or 24 |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### template

*Static method.* A new template: a label whose texts and barcode data may hold placeholders {name}, filled by zabapdoc_cl_adoc_label_tmpl=&gt;fill( ). The data of its barcodes is checked when it is filled, not before; render( ) and preview( ) of a template raise - fill it first

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `width` | importing | `ty_mm` |  | the width in millimetres |
| `height` | importing | `ty_mm` |  | the height in millimetres |
| `resolution` | importing | `i` |  | dots per millimetre: 8, 12 or 24 |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### dots

*Static method.* A length in dots of the printer, rounded half away from zero

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `mm` | importing | `ty_mm` |  | the length in millimetres |
| `resolution` | importing | `i` |  | dots per millimetre |
| `result` | returning | `i` |  |  |

### text

*Instance method.* One line of text in a font of the printer; a line break or a tab in it is a blank (text_block( ) has lines). The scalable font 0 takes any size from 10 dots on; a bitmap font prints its characters 1 to 10 times their size - the multiple nearest to the size asked for (see font_dots( )). Raises for a position left of or above the label, for characters of the scalable font lower or narrower than 10 dots and for an unknown font or orientation

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `ty_mm` |  | the left edge of the field, in millimetres |
| `y` | importing | `ty_mm` |  | the top edge of the field, in millimetres |
| `height` | importing | `ty_mm` |  | the height of the characters, in millimetres |
| `!text TYPE clike` | importing |  |  |  |
| `width` | importing | `ty_mm` | optional | the width of the characters; initial: the height for the scalable font, the multiple of the height for a bitmap font |
| `orientation` | importing | `clike` | `cs_orientation-normal` | one of cs_orientation, normal by default |
| `font` | importing | `clike` | `cs_font-scalable` | one of cs_font, the scalable font by default |
| `reverse` | importing | `abap_bool` | `abap_false` | printed in reverse: white on black, black on white |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### text_block

*Instance method.* A text in a block: its words wrapped into lines of a width, at most a number of lines - the printer prints what does not fit over the last line -, aligned left, centred, right or justified. A line feed in the text (with or without a carriage return) starts a new line. Otherwise as text( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `ty_mm` |  | the left edge of the block, in millimetres |
| `y` | importing | `ty_mm` |  | the top edge of the block, in millimetres |
| `block_width` | importing | `ty_mm` |  | the width of the lines, in millimetres |
| `max_lines` | importing | `i` |  | the number of lines at most, 1 to 9999 |
| `height` | importing | `ty_mm` |  | the height of the characters, in millimetres |
| `!text TYPE clike` | importing |  |  |  |
| `width` | importing | `ty_mm` | optional | the width of the characters, as for text( ) |
| `align` | importing | `clike` | `cs_align-left` | one of cs_align, left by default |
| `spacing` | importing | `ty_mm` | optional | space added between the lines, in millimetres; negative takes it away |
| `orientation` | importing | `clike` | `cs_orientation-normal` | one of cs_orientation, normal by default |
| `font` | importing | `clike` | `cs_font-scalable` | one of cs_font, the scalable font by default |
| `reverse` | importing | `abap_bool` | `abap_false` | printed in reverse: white on black, black on white |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### font_dots

*Static method.* The size of the characters of a text in dots, as the printer gets it: for the scalable font the height and width asked for; for a bitmap font the multiple (1 to 10) of its character matrix nearest to them - its matrix at this resolution as the guide gives it - the width the same multiple as the height when none is asked for

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `element` | importing | `ty_s_element` |  | a text |
| `resolution` | importing | `i` |  | dots per millimetre |
| `result` | returning | `ty_s_font_dots` |  |  |

### box

*Instance method.* A box: a frame of a thickness, filled when the thickness reaches half of its shorter side; its corners rounded from 0 (none) to 8 (as round as the shorter side allows). Raises for a position left of or above the label, a size that is not positive, a rounding outside of 0 to 8, a negative thickness and an unknown colour

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `ty_mm` |  | the left edge, in millimetres |
| `y` | importing | `ty_mm` |  | the top edge, in millimetres |
| `width` | importing | `ty_mm` |  | the width, in millimetres |
| `height` | importing | `ty_mm` |  | the height, in millimetres |
| `thickness` | importing | `ty_mm` | optional | the thickness of the frame; one dot at least |
| `rounding` | importing | `i` | `0` | 0 to 8 |
| `color` | importing | `clike` | `cs_color-black` | one of cs_color, black by default |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### line

*Instance method.* A line from one point to another. A horizontal line lies below its points, a vertical one right of them; any other is drawn as a diagonal in the box of both points. Raises for a point left of or above the label, a negative thickness and an unknown colour

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x1` | importing | `ty_mm` |  | the first point, in millimetres |
| `y1` | importing | `ty_mm` |  | the first point, in millimetres |
| `x2` | importing | `ty_mm` |  | the second point, in millimetres |
| `y2` | importing | `ty_mm` |  | the second point, in millimetres |
| `thickness` | importing | `ty_mm` | optional | the thickness; one dot at least |
| `color` | importing | `clike` | `cs_color-black` | one of cs_color, black by default |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### ellipse

*Instance method.* An ellipse in the box of a width and a height - a circle when both are the same: a ring of a thickness inside the box, filled when the thickness reaches half of the shorter side. Raises for a position left of or above the label, a size of less than 3 or more than 4095 dots, a negative thickness and an unknown colour

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `ty_mm` |  | the left edge of its box, in millimetres |
| `y` | importing | `ty_mm` |  | the top edge of its box, in millimetres |
| `width` | importing | `ty_mm` |  | the width, in millimetres |
| `height` | importing | `ty_mm` |  | the height, in millimetres |
| `thickness` | importing | `ty_mm` | optional | the thickness of the ring; two dots at least |
| `color` | importing | `clike` | `cs_color-black` | one of cs_color, black by default |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### barcode

*Instance method.* A barcode, printed by the barcode commands of the printer. Code 128 takes printable ASCII; GS1-128 GS1 data in parentheses, (00)34012345000000001 - a key one digit short gets its check digit, a wrong one raises, as does a value of a wrong length or no date; EAN-13 12 digits, or 13 with the right check digit; QR any text, written as UTF-8 bytes, upright only; Data Matrix characters up to U+00FF. A QR code or a Data Matrix without data is not printed. The printer puts a QR code 10 dots below y, and preview( ) shows it there; a text above the bars lies above y. The printer prints the text of a linear barcode below or above its bars when readable asks for it, in the scalable font at readable_height; the text of GS1 data is a field of its own next to the bars, with the identifiers in parentheses. Else gs1_text( ) is the text to put below them as an element of its own. Raises for data the symbol cannot hold, a module of less than 1 or more than 10 dots and an unknown type or orientation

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
| `reverse` | importing | `abap_bool` | `abap_false` | printed in reverse: white on black, black on white |
| `readable` | importing | `clike` | `cs_readable-none` | one of cs_readable: the printer prints the text of a linear barcode below or above it |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### image

*Instance method.* A monochrome bitmap, one character per dot of the printer: its rows from the top, `1` black, `0` white. Raises for a position left of or above the label and unless there is at least one row, all rows of the same length, not empty, holding 0 and 1 only

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `ty_mm` |  | the left edge, in millimetres |
| `y` | importing | `ty_mm` |  | the top edge, in millimetres |
| `!rows TYPE string_table` | importing |  |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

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

### copies

*Instance method.* The number of labels the printer prints of this one. Raises for less than 1 or more than 99,999,999

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `i` |  | the number of labels |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### is_template

*Instance method.* Whether this is a template, made by template( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `abap_bool` |  |  |

### get

*Instance method.* The model of the label

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_s_label` |  |  |

### render

*Instance method.* The label in the printer language: a line for each command of the frame and for each field

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### mobile_text

*Instance method.* The label in the language of mobile printers: upright one-line texts in the font of the device, at eight dots per millimetre. The size and the font of a text are not used. Raises for another resolution, a label without elements, another kind of element, a text turned, in reverse or in a block, a text of more than 128 characters or of others than A to Z, a to z, digits, blank and . , : ( ) / + - _

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
