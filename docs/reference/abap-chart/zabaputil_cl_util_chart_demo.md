# zabaputil_cl_util_chart_demo

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `0f860d0` - source: [zabaputil_cl_util_chart_demo.clas.abap](https://github.com/abap-documents/abap-chart/blob/0f860d08b478f30dc3fbd88a0d3dfb96c65772cd/src/zabaputil_cl_util_chart_demo.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - demo&lt;/p&gt; Sample data and one chart of every type, to try the chart classes with: DATA(lv_svg) = zabaputil_cl_util_chart_demo=&gt;chart( zabaputil_cl_util_chart=&gt;type-donut ). The data is made up. The configuration of each chart in chart( ) shows how a chart of that type is asked for.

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
