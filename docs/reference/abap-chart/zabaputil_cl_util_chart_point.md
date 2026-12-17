# zabaputil_cl_util_chart_point

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `f4ad860` - source: [zabaputil_cl_util_chart_point.clas.abap](https://github.com/abap-documents/abap-chart/blob/f4ad8608264e5535d51aeab1a80a3f0b56c4d1ed/src/zabaputil_cl_util_chart_point.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - scatter chart&lt;/p&gt; Points by two values: the category component is a number too - the position along the bottom (x) - and each series gives a point per row at its value (y). Two value axes, neither forced to include zero; the markers differ by series as in a line chart, so that the series stay apart in greyscale. Called by zabaputil_cl_util_chart=&gt;draw( ) for the type scatter.

## Methods

| Method | |
| --- | --- |
| [`draw`](#draw) | Draws the scatter chart of the data |
| [`positions`](#positions) | The categories as numbers: the x of each row |

### draw

*Static method.* Draws the scatter chart of the data

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `zabaputil_cl_util_chart=>ty_s_data` |  | the data, read; the categories are numbers |
| `config` | importing | `zabaputil_cl_util_chart=>ty_s_config` |  | the configuration, with its defaults |
| `canvas` | importing | `REF TO zabaputil_if_util_chart_draw` |  | where it is drawn, begun |
| `font` | importing | `REF TO zabaputil_if_util_chart_font` |  | the text metrics |

### positions

*Static method.* The categories as numbers: the x of each row

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `categories` | importing | `string_table` |  |  |
| `result` | returning | `zabaputil_cl_util_chart=>ty_t_value` |  |  |

:::

<!-- generated:end -->
