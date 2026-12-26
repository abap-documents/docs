# zabapdoc_cl_adoc_chart_axis

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `4bf5fc9` - source: [zabapdoc_cl_adoc_chart_axis.clas.abap](https://github.com/abap-documents/abap-chart/blob/4bf5fc94b3b558191d127557776080e7a32ce202/src/zabapdoc_cl_adoc_chart_axis.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - axes&lt;/p&gt; An axis of a chart: a value axis with its ticks, grid lines and the line at zero, or a category axis with a label per category. It says how much room its labels take beside the plot, and it places them so that they never overlap and never turn: - a value axis takes fewer ticks until its labels fit; - a category axis along the bottom writes a label on one line, else wraps it at blanks into two, else shortens it with ..., and when even that leaves too little room shows only every n-th label; - a category axis on the left gives a label at most max_room, on one or two lines, and thins out the labels when a band is lower than a line. The layout asks fit( length ) and room( ) - three times, as the room of one axis changes the length of the other, and once more with the final plot - then place( box ) with the plot; a chart takes position( ) or bands( ) from it.

## Methods

| Method | |
| --- | --- |
| [`value`](#value) | A value axis |
| [`category`](#category) | A category axis |
| [`fit`](#fit) | Places the ticks and labels along an axis of a length |
| [`room`](#room) | The room the labels take beside the plot, the gap included |
| [`overhang_start`](#overhang-start) | How far the labels reach beyond the start of the axis - left of a bottom axis, above a left one |
| [`overhang_end`](#overhang-end) | How far the labels reach beyond the end of the axis - right of a bottom axis, below a left one |
| [`place`](#place) | The plot the axis stands at; after the last fit( ) |
| [`position`](#position) | A value axis: where a value is in the picture - y for a left axis, x for a bottom one |
| [`base`](#base) | A value axis: where the bars start - zero, or the end of the domain nearest to it |
| [`bands`](#bands) | A category axis: the bands in the picture, one per category |
| [`ticks`](#ticks) | A value axis: the ticks |
| [`labels`](#labels) | The labels as fit( ) placed them |
| [`mode`](#mode) | A category axis: how its labels are written (modes) |
| [`draw`](#draw) | The grid lines of a value axis and the labels; drawn before the marks of the chart |
| [`draw_base`](#draw-base) | The line of a value axis at zero (or at its base); drawn after the marks, so that they do not cover it |

### value

*Static method.* A value axis

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!min TYPE f` | importing |  |  |  |
| `!max TYPE f` | importing |  |  |  |
| `zero` | importing | `abap_bool` | `abap_true` | the axis includes zero |
| `side` | importing | `string` |  | left or bottom |
| `font` | importing | `REF TO zabapdoc_if_adoc_chart_font` |  | the text metrics |
| `format` | importing | `zabapdoc_cl_adoc_chart=>ty_s_format` | optional | how the ticks are written |
| `result` | returning | `REF TO zabapdoc_cl_adoc_chart_axis` |  |  |

### category

*Static method.* A category axis

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `labels` | importing | `string_table` |  | a label per category, in their order |
| `side` | importing | `string` |  | left or bottom |
| `font` | importing | `REF TO zabapdoc_if_adoc_chart_font` |  | the text metrics |
| `max_room` | importing | `f` | `0` | left: the most room the labels may take; 0 for no limit |
| `result` | returning | `REF TO zabapdoc_cl_adoc_chart_axis` |  |  |

### fit

*Instance method.* Places the ticks and labels along an axis of a length

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!length TYPE f` | importing |  |  |  |

### room

*Instance method.* The room the labels take beside the plot, the gap included

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### overhang_start

*Instance method.* How far the labels reach beyond the start of the axis - left of a bottom axis, above a left one

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### overhang_end

*Instance method.* How far the labels reach beyond the end of the axis - right of a bottom axis, below a left one

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### place

*Instance method.* The plot the axis stands at; after the last fit( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `box` | importing | `zabapdoc_if_adoc_chart_draw=>ty_s_box` |  |  |

### position

*Instance method.* A value axis: where a value is in the picture - y for a left axis, x for a bottom one

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `f` |  |  |
| `result` | returning | `f` |  |  |

### base

*Instance method.* A value axis: where the bars start - zero, or the end of the domain nearest to it

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### bands

*Instance method.* A category axis: the bands in the picture, one per category

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `padding` | importing | `f` | `'0.2'` | the share of a band left free |
| `result` | returning | `zabapdoc_cl_adoc_chart_scale=>ty_t_band` |  |  |

### ticks

*Instance method.* A value axis: the ticks

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `zabapdoc_cl_adoc_chart_scale=>ty_t_tick` |  |  |

### labels

*Instance method.* The labels as fit( ) placed them

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_label` |  |  |

### mode

*Instance method.* A category axis: how its labels are written (modes)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### draw

*Instance method.* The grid lines of a value axis and the labels; drawn before the marks of the chart

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `canvas` | importing | `REF TO zabapdoc_if_adoc_chart_draw` |  |  |

### draw_base

*Instance method.* The line of a value axis at zero (or at its base); drawn after the marks, so that they do not cover it

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `canvas` | importing | `REF TO zabapdoc_if_adoc_chart_draw` |  |  |

:::

<!-- generated:end -->
