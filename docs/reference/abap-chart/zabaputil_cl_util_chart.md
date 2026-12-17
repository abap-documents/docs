# zabaputil_cl_util_chart

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `0f860d0` - source: [zabaputil_cl_util_chart.clas.abap](https://github.com/abap-documents/abap-chart/blob/0f860d08b478f30dc3fbd88a0d3dfb96c65772cd/src/zabaputil_cl_util_chart.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - charts as SVG&lt;/p&gt; Charts computed in plain ABAP: the data is an internal table, the chart comes back as SVG. DATA(lv_svg) = zabaputil_cl_util_chart=&gt;svg( data = lt_revenue config = VALUE #( type = zabaputil_cl_util_chart=&gt;type-bar category = `QUARTER` t_series = VALUE #( ( field = `ACME` label = `ACME GmbH` ) ) title = `Revenue per quarter` ) ). draw( ) draws the same chart on any implementation of zabaputil_if_util_chart_draw; read( ) is what the charts see of the table.

## Methods

| Method | |
| --- | --- |
| [`svg`](#svg) | The chart as SVG - only what abap-pdf reads, so that it can be placed in a PDF as it is |
| [`draw`](#draw) | Draws the chart on a canvas: begin( ), the chart, end( ) |
| [`describe`](#describe) | What a chart shows, in words - the description of the SVG when the configuration has none |
| [`read`](#read) | Reads an internal table: a category per row, the values of each series as numbers; the label and the colour of each series |

### svg

*Static method.* The chart as SVG - only what abap-pdf reads, so that it can be placed in a PDF as it is

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `ANY TABLE` |  | any internal table with a structured row |
| `config` | importing | `ty_s_config` |  | what the chart shows and how |
| `font` | importing | `REF TO zabaputil_if_util_chart_font` | optional | the text metrics; not bound: those of Helvetica |
| `result` | returning | `string` |  |  |

### draw

*Static method.* Draws the chart on a canvas: begin( ), the chart, end( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `ANY TABLE` |  | any internal table with a structured row |
| `config` | importing | `ty_s_config` |  | what the chart shows and how |
| `canvas` | importing | `REF TO zabaputil_if_util_chart_draw` |  | where it is drawn |
| `font` | importing | `REF TO zabaputil_if_util_chart_font` | optional | the text metrics; not bound: those of Helvetica |

### describe

*Static method.* What a chart shows, in words - the description of the SVG when the configuration has none

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `ty_s_data` |  | the data, read |
| `config` | importing | `ty_s_config` |  | the configuration |
| `result` | returning | `string` |  |  |

### read

*Static method.* Reads an internal table: a category per row, the values of each series as numbers; the label and the colour of each series

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `ANY TABLE` |  | any internal table with a structured row |
| `config` | importing | `ty_s_config` |  | which component is the category and which are the series |
| `result` | returning | `ty_s_data` |  |  |

:::

<!-- generated:end -->
