# zabaputil_if_util_pdf_font

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Interface of [abap-pdf](/abap-pdf/) at `5500695` - source: [zabaputil_if_util_pdf_font.intf.abap](https://github.com/abap-documents/abap-pdf/blob/55006954731cd3a65f051d97400086414ffd9eef/src/zabaputil_if_util_pdf_font.intf.abap)

## Methods

| Method | |
| --- | --- |
| [`resource`](#resource) | The name of the font in the resource dictionary of the pages, `F1` |
| [`encode`](#encode) | A text as the string operand of the show operator: the character codes of this font in hex, with the angle brackets |
| [`width`](#width) | The width of a text in points |
| [`ascent`](#ascent) | How far the font reaches above the baseline, in points |
| [`descent`](#descent) | How far the font reaches below the baseline, in points - a positive number |
| [`write`](#write) | Write the objects of the font |

### resource

*Instance method.* The name of the font in the resource dictionary of the pages, `F1`

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### encode

*Instance method.* A text as the string operand of the show operator: the character codes of this font in hex, with the angle brackets

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

### width

*Instance method.* The width of a text in points

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text |
| `size` | importing | `numeric` |  | the font size in points |
| `result` | returning | `f` |  |  |

### ascent

*Instance method.* How far the font reaches above the baseline, in points

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `size` | importing | `numeric` |  | the font size in points |
| `result` | returning | `f` |  |  |

### descent

*Instance method.* How far the font reaches below the baseline, in points - a positive number

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `size` | importing | `numeric` |  | the font size in points |
| `result` | returning | `f` |  |  |

### write

*Instance method.* Write the objects of the font

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `writer` | importing | `REF TO zabaputil_cl_util_pdf_writer` |  | the file |
| `result` | returning | `i` |  | the object number of the font dictionary |

:::

<!-- generated:end -->
