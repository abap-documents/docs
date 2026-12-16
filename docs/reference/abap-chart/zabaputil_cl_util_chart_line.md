# zabaputil_cl_util_chart_line

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `7479096` - source: [zabaputil_cl_util_chart_line.clas.abap](https://github.com/abap-documents/abap-chart/blob/7479096828822efc103b8ebf38605ab1553a15de/src/zabaputil_cl_util_chart_line.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - line chart&lt;/p&gt; Lines: a line per series through the centre of the band of each category, a marker on every point. The markers differ by series - circle, square, triangle, diamond - so that the series stay apart in greyscale print, where their colours may not. Called by zabaputil_cl_util_chart=&gt;draw( ) for the type line.

## Methods

| Method | |
| --- | --- |
| [`draw`](#draw) | Draws the line chart of the data |
| [`marker`](#marker) | The marker of a series as a path: its shape by the series, the shapes repeated after the fourth |

### draw

*Static method.* Draws the line chart of the data

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `zabaputil_cl_util_chart=>ty_s_data` |  | the data, read |
| `config` | importing | `zabaputil_cl_util_chart=>ty_s_config` |  | the configuration, with its defaults |
| `canvas` | importing | `REF TO zabaputil_if_util_chart_draw` |  | where it is drawn, begun |
| `font` | importing | `REF TO zabaputil_if_util_chart_font` |  | the text metrics |

### marker

*Static method.* The marker of a series as a path: its shape by the series, the shapes repeated after the fourth

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `f` |  | the centre |
| `y` | importing | `f` |  | the centre |
| `series` | importing | `i` |  | the series, from 1 |
| `!size TYPE f DEFAULT marker_size` | importing |  |  |  |
| `result` | returning | `zabaputil_if_util_chart_draw=>ty_t_segment` |  |  |

:::

<!-- generated:end -->
