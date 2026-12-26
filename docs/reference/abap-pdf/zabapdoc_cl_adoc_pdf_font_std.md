# zabapdoc_cl_adoc_pdf_font_std

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `102bad8` - source: [zabapdoc_cl_adoc_pdf_font_std.clas.abap](https://github.com/abap-documents/abap-pdf/blob/102bad8a63d760636ab20a647b05bebbac5d7a75/src/zabapdoc_cl_adoc_pdf_font_std.clas.abap)

Implements `zabapdoc_if_adoc_pdf_font`.

## Methods

| Method | |
| --- | --- |
| [`constructor`](#constructor) |  |
| [`set_fallback`](#set-fallback) | The font for the characters WinAnsiEncoding does not have |
| [`fallback`](#fallback) | The fallback font from set_fallback( ); not bound when there is none |
| [`parts`](#parts) | A text in pieces: what WinAnsiEncoding has, and what the fallback font writes - one piece when there is no fallback font |
| [`missing`](#missing) | The characters written as a question mark so far, each once |
| [`char`](#char) | The character of a Unicode code point |
| [`name`](#name) | The name of the font, `Helvetica-Bold` |
| [`styled`](#styled) | The name of the cut of a standard font: bold, italic or both, or the upright one - `Times-Roman` bold is `Times-Bold` |
| [`winansi`](#winansi) | The WinAnsiEncoding code of a Unicode code point, 0 for a character the encoding does not have |

### constructor

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | importing | `clike` |  | Helvetica, Times-Roman or Courier, plain or with -Bold, -Oblique (Times: -Italic), -BoldOblique (Times: -BoldItalic) |
| `resource` | importing | `clike` |  | the name in the resource dictionary, `F1` |

### set_fallback

*Instance method.* The font for the characters WinAnsiEncoding does not have

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `REF TO zabapdoc_if_adoc_pdf_font` |  |  |

### fallback

*Instance method.* The fallback font from set_fallback( ); not bound when there is none

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_if_adoc_pdf_font` |  |  |

### parts

*Instance method.* A text in pieces: what WinAnsiEncoding has, and what the fallback font writes - one piece when there is no fallback font

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `ty_t_part` |  |  |

### missing

*Instance method.* The characters written as a question mark so far, each once

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string_table` |  |  |

### char

*Static method.* The character of a Unicode code point

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `i` |  |  |
| `result` | returning | `string` |  |  |

### name

*Instance method.* The name of the font, `Helvetica-Bold`

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### styled

*Static method.* The name of the cut of a standard font: bold, italic or both, or the upright one - `Times-Roman` bold is `Times-Bold`

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | importing | `clike` |  | a standard font, any of its cuts |
| `bold` | importing | `abap_bool` |  |  |
| `italic` | importing | `abap_bool` |  |  |
| `result` | returning | `string` |  |  |

### winansi

*Static method.* The WinAnsiEncoding code of a Unicode code point, 0 for a character the encoding does not have

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `i` |  |  |
| `result` | returning | `i` |  |  |

:::

<!-- generated:end -->
