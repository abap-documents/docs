# zabapdoc_cl_adoc_chart_trend

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `220d008` - source: [zabapdoc_cl_adoc_chart_trend.clas.abap](https://github.com/abap-documents/abap-chart/blob/220d0084b8abd822bd37fd32349da533dea42401/src/zabapdoc_cl_adoc_chart_trend.clas.abap)

A date series with independently scaled columns and line.

## Methods

| Method | |
| --- | --- |
| [`svg`](#svg) | Two or more dates in increasing order. |

### svg

*Static method.* Two or more dates in increasing order. The left axis measures volume.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `points` | importing | `ty_t_points` |  | a row per date; volume_gap and rate_gap mark a value that is missing |
| `title` | importing | `string` | `` `Daily performance` `` | the title above the chart |
| `left_title` | importing | `string` | `` `Volume` `` | the title of the scale of the volume |
| `right_title` | importing | `string` | `` `Rate (%)` `` | the title of the scale of the rate |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
