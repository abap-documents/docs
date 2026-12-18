# zabapdoc_cl_adoc_chart_bar

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `d5be9ad` - source: [zabapdoc_cl_adoc_chart_bar.clas.abap](https://github.com/abap-documents/abap-chart/blob/d5be9adb6e0bbcf9b661a6dca7845198cd71bdb3/src/zabapdoc_cl_adoc_chart_bar.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - bar chart&lt;/p&gt; Bars: a band per category and a bar per series in it, from the line at zero up for a positive value and down for a negative one - or, stacked, one bar per category with the series on top of each other: the positive values up from zero, the negative ones down from it. With horizontal set, the categories stand one below the other on the left and the bars grow to the right (and left). Called by zabapdoc_cl_adoc_chart=&gt;draw( ) for the type bar.

## Methods

| Method | |
| --- | --- |
| [`draw`](#draw) | Draws the bar chart of the data |
| [`segments`](#segments) | The bars of the data: grouped, a slot per series, or stacked, one slot with the series on top of each other |

### draw

*Static method.* Draws the bar chart of the data

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `zabapdoc_cl_adoc_chart=>ty_s_data` |  | the data, read |
| `config` | importing | `zabapdoc_cl_adoc_chart=>ty_s_config` |  | the configuration, with its defaults |
| `canvas` | importing | `REF TO zabapdoc_if_adoc_chart_draw` |  | where it is drawn, begun |
| `font` | importing | `REF TO zabapdoc_if_adoc_chart_font` |  | the text metrics |

### segments

*Static method.* The bars of the data: grouped, a slot per series, or stacked, one slot with the series on top of each other

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `zabapdoc_cl_adoc_chart=>ty_s_data` |  |  |
| `stacked` | importing | `abap_bool` |  |  |
| `result` | returning | `ty_t_segment` |  |  |

:::

<!-- generated:end -->
