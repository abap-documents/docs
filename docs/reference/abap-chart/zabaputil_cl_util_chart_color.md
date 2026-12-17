# zabaputil_cl_util_chart_color

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `f4ad860` - source: [zabaputil_cl_util_chart_color.clas.abap](https://github.com/abap-documents/abap-chart/blob/f4ad8608264e5535d51aeab1a80a3f0b56c4d1ed/src/zabaputil_cl_util_chart_color.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - colours&lt;/p&gt; The colours of a chart. The default palette takes the qualitative schemes of the SRON technical note on colour schemes (AGENTS.md): its first three colours ("high contrast") stay apart for the common forms of colour blindness and in greyscale print - one dark, one light, one in between; the five after them ("muted") stay apart for colour-blind readers. A caller gives its own palette as a list of #RRGGBB.

## Methods

| Method | |
| --- | --- |
| [`palette`](#palette) | The default palette |
| [`series`](#series) | The colour of a series: its place in the palette, the palette repeated when there are more series than colours |
| [`on`](#on) | The colour of a text on a fill: light or dark, whichever has the higher contrast (WCAG 2) |
| [`tint`](#tint) | A lighter colour: the colour mixed with white, without transparency - what an area is filled with |
| [`grey`](#grey) | The grey a colour prints as, 0 black to 255 white: 0.299 red, 0.587 green, 0.114 blue (ITU-R BT.601) |
| [`luminance`](#luminance) | The relative luminance of a colour, 0 to 1 (WCAG 2) |

### palette

*Static method.* The default palette

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string_table` |  |  |

### series

*Static method.* The colour of a series: its place in the palette, the palette repeated when there are more series than colours

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!index TYPE i` | importing |  |  |  |
| `palette` | importing | `string_table` | optional | the caller's palette; empty: the default |
| `result` | returning | `string` |  |  |

### on

*Static method.* The colour of a text on a fill: light or dark, whichever has the higher contrast (WCAG 2)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `fill` | importing | `string` |  | #RRGGBB |
| `result` | returning | `string` |  |  |

### tint

*Static method.* A lighter colour: the colour mixed with white, without transparency - what an area is filled with

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  | #RRGGBB |
| `share` | importing | `f` | `'0.6'` | how much white, 0 to 1 |
| `result` | returning | `string` |  |  |

### grey

*Static method.* The grey a colour prints as, 0 black to 255 white: 0.299 red, 0.587 green, 0.114 blue (ITU-R BT.601)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  | #RRGGBB |
| `result` | returning | `i` |  |  |

### luminance

*Static method.* The relative luminance of a colour, 0 to 1 (WCAG 2)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  | #RRGGBB |
| `result` | returning | `f` |  |  |

:::

<!-- generated:end -->
