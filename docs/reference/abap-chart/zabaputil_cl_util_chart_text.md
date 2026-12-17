# zabaputil_cl_util_chart_text

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `f4ad860` - source: [zabaputil_cl_util_chart_text.clas.abap](https://github.com/abap-documents/abap-chart/blob/f4ad8608264e5535d51aeab1a80a3f0b56c4d1ed/src/zabaputil_cl_util_chart_text.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - text widths&lt;/p&gt; The width of a text in Helvetica - the font abap-pdf draws an SVG text in, and close to Arial and the other sans-serif fonts a browser takes for it. The widths of the printable ASCII characters are those of the font metrics (AFM) of Helvetica and Helvetica-Bold; every other character counts as wide as a digit. fit( ) and wrap( ) make a text fit a width - with any implementation of zabaputil_if_util_chart_font.

Implements `zabaputil_if_util_chart_font`.

## Methods

| Method | |
| --- | --- |
| [`class_constructor`](#class-constructor) |  |
| [`fit`](#fit) | A text shortened to a width: as it is when it fits, else as many characters as fit followed by ...; empty when not even ... |
| [`wrap`](#wrap) | A text broken at blanks into lines of a width: each line as many words as fit; a word wider than the width, and the last line when there are more words than lines, shortened with fit( ) |

### class_constructor

*Static method.*

### fit

*Static method.* A text shortened to a width: as it is when it fits, else as many characters as fit followed by ...; empty when not even ... fits

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `font` | importing | `REF TO zabaputil_if_util_chart_font` |  | the metrics |
| `val` | importing | `string` |  | the text |
| `width` | importing | `f` |  | the width in pixels |
| `!size TYPE f` | importing |  |  |  |
| `bold` | importing | `abap_bool` | `abap_false` | in bold |
| `result` | returning | `string` |  |  |

### wrap

*Static method.* A text broken at blanks into lines of a width: each line as many words as fit; a word wider than the width, and the last line when there are more words than lines, shortened with fit( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `font` | importing | `REF TO zabaputil_if_util_chart_font` |  | the metrics |
| `val` | importing | `string` |  | the text |
| `width` | importing | `f` |  | the width in pixels |
| `!size TYPE f` | importing |  |  |  |
| `bold` | importing | `abap_bool` | `abap_false` | in bold |
| `!lines TYPE i DEFAULT 2` | importing |  |  |  |
| `result` | returning | `string_table` |  |  |

:::

<!-- generated:end -->
