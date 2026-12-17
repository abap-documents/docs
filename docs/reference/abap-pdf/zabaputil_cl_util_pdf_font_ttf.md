# zabaputil_cl_util_pdf_font_ttf

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `5500695` - source: [zabaputil_cl_util_pdf_font_ttf.clas.abap](https://github.com/abap-documents/abap-pdf/blob/55006954731cd3a65f051d97400086414ffd9eef/src/zabaputil_cl_util_pdf_font_ttf.clas.abap)

Implements `zabaputil_if_util_pdf_font`.

## Methods

| Method | |
| --- | --- |
| [`constructor`](#constructor) |  |
| [`file`](#file) | The font file as it is embedded: the glyphs used so far, or the whole file without subsetting |
| [`glyph`](#glyph) | The glyph number of a Unicode code point, 0 (the missing glyph) for a character the font does not have |
| [`missing`](#missing) | The code points of the characters the font has no glyph for, that were written as its missing glyph so far - not those only measured |
| [`name`](#name) | The PostScript name of the font, as its name table gives it |

### constructor

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `content` | importing | `xstring` |  | the bytes of the .ttf file |
| `resource` | importing | `clike` |  | the name in the resource dictionary, `F1` |
| `subset` | importing | `abap_bool` | `abap_true` | embed the glyphs in use only (TrueType outlines) |
| `index` | importing | `i` | `0` | of a collection (.ttc): the font, from 0 |

### file

*Instance method.* The font file as it is embedded: the glyphs used so far, or the whole file without subsetting

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `xstring` |  |  |

### glyph

*Instance method.* The glyph number of a Unicode code point, 0 (the missing glyph) for a character the font does not have

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `i` |  |  |
| `result` | returning | `i` |  |  |

### missing

*Instance method.* The code points of the characters the font has no glyph for, that were written as its missing glyph so far - not those only measured

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `zabaputil_cl_util_pdf_context=>ty_t_codepoint` |  |  |

### name

*Instance method.* The PostScript name of the font, as its name table gives it

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
