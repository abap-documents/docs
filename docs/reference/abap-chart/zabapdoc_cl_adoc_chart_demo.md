# zabapdoc_cl_adoc_chart_demo

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `3531e52` - source: [zabapdoc_cl_adoc_chart_demo.clas.abap](https://github.com/abap-documents/abap-chart/blob/3531e529f6742a1d894c6ad9f6565269aecc8028/src/zabapdoc_cl_adoc_chart_demo.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - demo&lt;/p&gt; Sample data and one chart of every type, to try the chart classes with: DATA(lv_svg) = zabapdoc_cl_adoc_chart_demo=&gt;chart( zabapdoc_cl_adoc_chart=&gt;type-donut ). The data is made up. The configuration of each chart in chart( ) shows how a chart of that type is asked for.

## Methods

| Method | |
| --- | --- |
| [`months`](#months) | Revenue of three companies over six months, one of them at a loss in one month |
| [`shares`](#shares) | Costs by type: five shares |
| [`points`](#points) | Units sold of two products by price |
| [`chart`](#chart) | The chart of a type, drawn from the sample data |
| [`charts`](#charts) | One chart of every type |

### months

*Static method.* Revenue of three companies over six months, one of them at a loss in one month

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_month` |  |  |

### shares

*Static method.* Costs by type: five shares

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_share` |  |  |

### points

*Static method.* Units sold of two products by price

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_point` |  |  |

### chart

*Static method.* The chart of a type, drawn from the sample data

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!type TYPE string` | importing |  |  |  |
| `result` | returning | `string` |  |  |

### charts

*Static method.* One chart of every type

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_chart` |  |  |

:::

<!-- generated:end -->
