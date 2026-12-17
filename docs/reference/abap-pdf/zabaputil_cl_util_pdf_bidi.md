# zabaputil_cl_util_pdf_bidi

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `5a9dc00` - source: [zabaputil_cl_util_pdf_bidi.clas.abap](https://github.com/abap-documents/abap-pdf/blob/5a9dc00534174ccafc2680fd6cda1fb28292e3dc/src/zabaputil_cl_util_pdf_bidi.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`has_rtl`](#has-rtl) | Whether a text has Hebrew or Arabic in it - letters, their presentation forms, or a mark of the direction |
| [`is_rtl`](#is-rtl) | Whether a paragraph runs from right to left: its first letter is Hebrew or Arabic |
| [`shape`](#shape) | The Arabic letters of a text in the forms they take beside their neighbours, lam and alef as their ligature; the order stays. |
| [`visual`](#visual) | One line in the order it is drawn in, from left to right; marks of the direction and other characters without a glyph are left out |
| [`pieces`](#pieces) | One line that is several texts - the pieces of a line with markup, each in a style of its own - in the order it is drawn in: the texts are shaped, the line is reordered as a whole, and what then stands side by side and comes from one text is one piece |
| [`plain`](#plain) | A text as it is read: presentation forms as their letters again, without marks of the direction - what a search finds |
| [`mark`](#mark) | The right-to-left mark (U+200F): in front of a line it says that the line belongs to a paragraph from right to left, whatever its first letter is. |

### has_rtl

*Static method.* Whether a text has Hebrew or Arabic in it - letters, their presentation forms, or a mark of the direction

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `abap_bool` |  |  |

### is_rtl

*Static method.* Whether a paragraph runs from right to left: its first letter is Hebrew or Arabic

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `abap_bool` |  |  |

### shape

*Static method.* The Arabic letters of a text in the forms they take beside their neighbours, lam and alef as their ligature; the order stays. What is shaped already stays as it is

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

### visual

*Static method.* One line in the order it is drawn in, from left to right; marks of the direction and other characters without a glyph are left out

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

### pieces

*Static method.* One line that is several texts - the pieces of a line with markup, each in a style of its own - in the order it is drawn in: the texts are shaped, the line is reordered as a whole, and what then stands side by side and comes from one text is one piece

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `texts` | importing | `string_table` |  | the texts of the line, in the order they are read |
| `result` | returning | `ty_t_piece` |  | the pieces from left to right, each with the index of its text |

### plain

*Static method.* A text as it is read: presentation forms as their letters again, without marks of the direction - what a search finds

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

### mark

*Static method.* The right-to-left mark (U+200F): in front of a line it says that the line belongs to a paragraph from right to left, whatever its first letter is. visual( ) reads it and leaves it out

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
