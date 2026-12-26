# zabapdoc_cl_adoc_chart_line

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `4bf5fc9` - source: [zabapdoc_cl_adoc_chart_line.clas.abap](https://github.com/abap-documents/abap-chart/blob/4bf5fc94b3b558191d127557776080e7a32ce202/src/zabapdoc_cl_adoc_chart_line.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - line chart&lt;/p&gt; Lines: a line per series through the centre of the band of each category, a marker on every point. The markers differ by series - circle, square, triangle, diamond - so that the series stay apart in greyscale print, where their colours may not. An area chart fills the room between each line and zero in a lighter tint of its colour - no transparency, which abap-pdf and print lose - and with stacked set the series are stacked as stacked bars are: positive values up from zero, negative ones down. Called by zabapdoc_cl_adoc_chart=&gt;draw( ) for the types line and area.

## Methods

| Method | |
| --- | --- |
| [`draw`](#draw) | Draws the line or area chart of the data |
| [`marker`](#marker) | The marker of a series as a path: its shape by the series, the shapes repeated after the fourth |

### draw

*Static method.* Draws the line or area chart of the data

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `zabapdoc_cl_adoc_chart=>ty_s_data` |  | the data, read |
| `config` | importing | `zabapdoc_cl_adoc_chart=>ty_s_config` |  | the configuration, with its defaults |
| `canvas` | importing | `REF TO zabapdoc_if_adoc_chart_draw` |  | where it is drawn, begun |
| `font` | importing | `REF TO zabapdoc_if_adoc_chart_font` |  | the text metrics |

### marker

*Static method.* The marker of a series as a path: its shape by the series, the shapes repeated after the fourth

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `f` |  | the centre |
| `y` | importing | `f` |  | the centre |
| `series` | importing | `i` |  | the series, from 1 |
| `!size TYPE f DEFAULT marker_size` | importing |  |  |  |
| `result` | returning | `zabapdoc_if_adoc_chart_draw=>ty_t_segment` |  |  |

:::

<!-- generated:end -->
