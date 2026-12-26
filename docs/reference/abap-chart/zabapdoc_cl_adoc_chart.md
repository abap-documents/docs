# zabapdoc_cl_adoc_chart

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `220d008` - source: [zabapdoc_cl_adoc_chart.clas.abap](https://github.com/abap-documents/abap-chart/blob/220d0084b8abd822bd37fd32349da533dea42401/src/zabapdoc_cl_adoc_chart.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - charts as SVG&lt;/p&gt; Charts computed in plain ABAP: the data is an internal table, the chart comes back as SVG. DATA(lv_svg) = zabapdoc_cl_adoc_chart=&gt;svg( data = lt_revenue config = VALUE #( type = zabapdoc_cl_adoc_chart=&gt;type-bar category = `QUARTER` t_series = VALUE #( ( field = `ACME` label = `ACME GmbH` ) ) title = `Revenue per quarter` ) ). draw( ) draws the same chart on any implementation of zabapdoc_if_adoc_chart_draw; read( ) is what the charts see of the table.

## Methods

| Method | |
| --- | --- |
| [`compact`](#compact) | Draw up to 100 observations as a compact report using a shared zero axis; a sparkline runs from the smallest to the largest amount. |
| [`svg`](#svg) | The chart as SVG - only what abap-pdf reads, so that it can be placed in a PDF as it is |
| [`draw`](#draw) | Draws the chart on a canvas: begin( ), the chart, end( ) |
| [`describe`](#describe) | What a chart shows, in words - the description of the SVG when the configuration has none |
| [`read`](#read) | Reads an internal table: a category per row, the values of each series as numbers; the label and the colour of each series |

### compact

*Static method.* Draw up to 100 observations as a compact report using a shared zero axis; a sparkline runs from the smallest to the largest amount. The report has no background, so that it can stand on a coloured card.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `steps` | importing | `ty_steps` |  | the observations, 1 to 100 |
| `kind` | importing | `string` |  | HORIZONTAL, WATERFALL, KPI or SPARKLINE; case does not matter |
| `theme` | importing | `string` | `` `OCEAN` `` | OCEAN or WINE; case does not matter |
| `result` | returning | `string` |  | the SVG; empty for another kind, no observation or more than 100 |

### svg

*Static method.* The chart as SVG - only what abap-pdf reads, so that it can be placed in a PDF as it is

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `ANY TABLE` |  | any internal table with a structured row |
| `config` | importing | `ty_s_config` |  | what the chart shows and how |
| `font` | importing | `REF TO zabapdoc_if_adoc_chart_font` | optional | the text metrics; not bound: those of Helvetica |
| `result` | returning | `string` |  |  |

### draw

*Static method.* Draws the chart on a canvas: begin( ), the chart, end( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `ANY TABLE` |  | any internal table with a structured row |
| `config` | importing | `ty_s_config` |  | what the chart shows and how |
| `canvas` | importing | `REF TO zabapdoc_if_adoc_chart_draw` |  | where it is drawn |
| `font` | importing | `REF TO zabapdoc_if_adoc_chart_font` | optional | the text metrics; not bound: those of Helvetica |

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
