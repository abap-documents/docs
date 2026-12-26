# zabapdoc_cl_adoc_chart_pie

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `4bf5fc9` - source: [zabapdoc_cl_adoc_chart_pie.clas.abap](https://github.com/abap-documents/abap-chart/blob/4bf5fc94b3b558191d127557776080e7a32ce202/src/zabapdoc_cl_adoc_chart_pie.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - pie chart&lt;/p&gt; A pie: the first series, a slice per category, clockwise from the top, each in the colour of its category's place in the palette and parted from the next by a white line. The percentage stands in a slice where it fits; the legend names every category with its percentage, so that no share is lost when a slice is too narrow for its text. Zero values are left out, negative values raise - a pie cannot show them. A donut is the same with a hole - its size by the configuration (hole, per cent of the radius) - and the total in the middle. Called by zabapdoc_cl_adoc_chart=&gt;draw( ) for the types pie and donut.

## Methods

| Method | |
| --- | --- |
| [`draw`](#draw) | Draws the pie or donut chart of the data |
| [`slices`](#slices) | The slices of the values: a slice per value above zero |
| [`path`](#path) | The path of a slice: from the centre to the circle, along it clockwise, back to the centre; a whole circle without the lines, a nearly whole one with two arcs. |
| [`point`](#point) | The point at a share of the circle from the top, clockwise |
| [`percent`](#percent) | A percentage as text, without decimals: 42 %; above zero and below a half, which would round to 0 %: &lt;1 %; below 100 and rounded to it: &gt;99 %. |

### draw

*Static method.* Draws the pie or donut chart of the data

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `zabapdoc_cl_adoc_chart=>ty_s_data` |  | the data, read |
| `config` | importing | `zabapdoc_cl_adoc_chart=>ty_s_config` |  | the configuration, with its defaults |
| `canvas` | importing | `REF TO zabapdoc_if_adoc_chart_draw` |  | where it is drawn, begun |
| `font` | importing | `REF TO zabapdoc_if_adoc_chart_font` |  | the text metrics |

### slices

*Static method.* The slices of the values: a slice per value above zero

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!values TYPE zabapdoc_cl_adoc_chart=>ty_t_value` | importing |  |  |  |
| `categories` | importing | `string_table` | optional | the categories, for the message of a negative value |
| `result` | returning | `ty_t_slice` |  |  |

### path

*Static method.* The path of a slice: from the centre to the circle, along it clockwise, back to the centre; a whole circle without the lines, a nearly whole one with two arcs. With an inner radius a segment of a ring: along the outer circle clockwise, back along the inner one; a whole ring is the outer circle clockwise and the inner one the other way round, so that it stays empty under the nonzero rule

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `cx` | importing | `f` |  | the centre |
| `cy` | importing | `f` |  | the centre |
| `radius` | importing | `f` |  | the radius |
| `from` | importing | `f` |  | where it starts, a share of the circle from the top |
| `!to TYPE f` | importing |  |  |  |
| `inner` | importing | `f` | `0` | the radius of the hole; 0 for a slice of a pie |
| `result` | returning | `zabapdoc_if_adoc_chart_draw=>ty_t_segment` |  |  |

### point

*Static method.* The point at a share of the circle from the top, clockwise

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `cx` | importing | `f` |  |  |
| `cy` | importing | `f` |  |  |
| `radius` | importing | `f` |  |  |
| `share` | importing | `f` |  |  |
| `x` | exporting | `f` |  |  |
| `y` | exporting | `f` |  |  |

### percent

*Static method.* A percentage as text, without decimals: 42 %; above zero and below a half, which would round to 0 %: &lt;1 %; below 100 and rounded to it: &gt;99 %. Each is rounded on its own, so that equal slices show the same number; their sum can be 99 or 101 %

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `f` |  |  |
| `format` | importing | `zabapdoc_cl_adoc_chart=>ty_s_format` | optional |  |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
