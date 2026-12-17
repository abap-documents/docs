# zabaputil_cl_util_chart_layout

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `f4ad860` - source: [zabaputil_cl_util_chart_layout.clas.abap](https://github.com/abap-documents/abap-chart/blob/f4ad8608264e5535d51aeab1a80a3f0b56c4d1ed/src/zabaputil_cl_util_chart_layout.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - layout&lt;/p&gt; The chart as boxes. A margin all round; the title on top, bold and shortened to the width; the legend at the bottom; the title of the left axis above it and that of the bottom axis below its labels - both horizontal, no text is turned; the labels of the axes beside the plot. The plot is what is left. DATA(lo_layout) = zabaputil_cl_util_chart_layout=&gt;create( width = 640 height = 400 font = lo_font title = `Revenue` ). lo_layout-&gt;set_legend( lo_legend ). lo_layout-&gt;set_axes( left = lo_value bottom = lo_category ). DATA(ls_plot) = lo_layout-&gt;plot( ). lo_layout-&gt;draw( lo_canvas ). " background, title, legend, axes " ... the marks of the chart in ls_plot lo_layout-&gt;draw_base( lo_canvas ). " the line at zero

## Methods

| Method | |
| --- | --- |
| [`create`](#create) | A layout |
| [`set_legend`](#set-legend) | The legend below the plot; not bound for none |
| [`set_axes`](#set-axes) | The axes of a chart with a plot |
| [`plot`](#plot) | The box of the plot: fits the axes to it and places them there |
| [`area`](#area) | The box left between title and legend, within the margins - for a chart without axes |
| [`legend_box`](#legend-box) | The box of the legend; its height 0 without one |
| [`title`](#title) | The title as it is written: shortened to the width |
| [`draw`](#draw) | What comes before the marks: the background, the title, the legend, the axis titles, the grid lines and the labels of the axes |
| [`draw_base`](#draw-base) | What comes after the marks: the lines of the axes at zero |

### create

*Static method.* A layout

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `width` | importing | `f` |  | the width of the picture |
| `height` | importing | `f` |  | the height of the picture |
| `font` | importing | `REF TO zabaputil_if_util_chart_font` |  | the text metrics |
| `title` | importing | `string` | optional | the title; empty for none |
| `result` | returning | `REF TO zabaputil_cl_util_chart_layout` |  |  |

### set_legend

*Instance method.* The legend below the plot; not bound for none

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `legend` | importing | `REF TO zabaputil_cl_util_chart_legend` |  |  |

### set_axes

*Instance method.* The axes of a chart with a plot

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!left TYPE REF TO zabaputil_cl_util_chart_axis` | importing |  |  |  |
| `bottom` | importing | `REF TO zabaputil_cl_util_chart_axis` |  | the axis at the bottom |
| `left_title` | importing | `string` | optional | the title of the left axis, above it |
| `bottom_title` | importing | `string` | optional | the title of the bottom axis, below it |

### plot

*Instance method.* The box of the plot: fits the axes to it and places them there

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `zabaputil_if_util_chart_draw=>ty_s_box` |  |  |

### area

*Instance method.* The box left between title and legend, within the margins - for a chart without axes

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `zabaputil_if_util_chart_draw=>ty_s_box` |  |  |

### legend_box

*Instance method.* The box of the legend; its height 0 without one

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `zabaputil_if_util_chart_draw=>ty_s_box` |  |  |

### title

*Instance method.* The title as it is written: shortened to the width

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### draw

*Instance method.* What comes before the marks: the background, the title, the legend, the axis titles, the grid lines and the labels of the axes

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `canvas` | importing | `REF TO zabaputil_if_util_chart_draw` |  |  |

### draw_base

*Instance method.* What comes after the marks: the lines of the axes at zero

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `canvas` | importing | `REF TO zabaputil_if_util_chart_draw` |  |  |

:::

<!-- generated:end -->
