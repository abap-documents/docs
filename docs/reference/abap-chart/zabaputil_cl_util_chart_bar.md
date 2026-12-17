# zabaputil_cl_util_chart_bar

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `f4ad860` - source: [zabaputil_cl_util_chart_bar.clas.abap](https://github.com/abap-documents/abap-chart/blob/f4ad8608264e5535d51aeab1a80a3f0b56c4d1ed/src/zabaputil_cl_util_chart_bar.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - bar chart&lt;/p&gt; Bars: a band per category and a bar per series in it, from the line at zero up for a positive value and down for a negative one - or, stacked, one bar per category with the series on top of each other: the positive values up from zero, the negative ones down from it. With horizontal set, the categories stand one below the other on the left and the bars grow to the right (and left). Called by zabaputil_cl_util_chart=&gt;draw( ) for the type bar.

## Methods

| Method | |
| --- | --- |
| [`draw`](#draw) | Draws the bar chart of the data |
| [`segments`](#segments) | The bars of the data: grouped, a slot per series, or stacked, one slot with the series on top of each other |

### draw

*Static method.* Draws the bar chart of the data

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `zabaputil_cl_util_chart=>ty_s_data` |  | the data, read |
| `config` | importing | `zabaputil_cl_util_chart=>ty_s_config` |  | the configuration, with its defaults |
| `canvas` | importing | `REF TO zabaputil_if_util_chart_draw` |  | where it is drawn, begun |
| `font` | importing | `REF TO zabaputil_if_util_chart_font` |  | the text metrics |

### segments

*Static method.* The bars of the data: grouped, a slot per series, or stacked, one slot with the series on top of each other

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `zabaputil_cl_util_chart=>ty_s_data` |  |  |
| `stacked` | importing | `abap_bool` |  |  |
| `result` | returning | `ty_t_segment` |  |  |

:::

<!-- generated:end -->
