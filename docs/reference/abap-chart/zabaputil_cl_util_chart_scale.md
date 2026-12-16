# zabaputil_cl_util_chart_scale

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `7479096` - source: [zabaputil_cl_util_chart_scale.clas.abap](https://github.com/abap-documents/abap-chart/blob/7479096828822efc103b8ebf38605ab1553a15de/src/zabaputil_cl_util_chart_scale.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - scales&lt;/p&gt; How a value becomes a position. A linear scale for values: from the smallest and largest value and the number of ticks wanted, a "nice" step - 1, 2 or 5 times a power of ten - and a domain rounded outward to it, so that the ticks read 0, 20, 40 and not 0, 17.3, 34.6. And bands for categories: a band per category, with room between them. DATA(lo_scale) = zabaputil_cl_util_chart_scale=&gt;linear( min = -35 max = 80 count = 5 ). " ticks -40, -20, 0, ..., 80 lo_scale-&gt;set_range( from = 300 to = 20 ). DATA(lv_y) = lo_scale-&gt;position( 0 ).

## Methods

| Method | |
| --- | --- |
| [`linear`](#linear) | A linear scale with "nice" ticks |
| [`bands`](#bands) | Bands of equal width, one per category, side by side |
| [`ticks`](#ticks) | The ticks, from the lowest to the highest - the first and the last are the ends of the domain |
| [`step`](#step) | The step between two ticks |
| [`minimum`](#minimum) | The lower end of the domain |
| [`maximum`](#maximum) | The upper end of the domain |
| [`set_range`](#set-range) | Where the domain lies in pixels: the lower end at from, the upper at to - for a vertical axis to is above from |
| [`position`](#position) | The position of a value in pixels |

### linear

*Static method.* A linear scale with "nice" ticks

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!min TYPE f` | importing |  |  |  |
| `!max TYPE f` | importing |  |  |  |
| `!count TYPE i DEFAULT 5` | importing |  |  |  |
| `zero` | importing | `abap_bool` | `abap_false` | the domain includes zero |
| `result` | returning | `REF TO zabaputil_cl_util_chart_scale` |  |  |

### bands

*Static method.* Bands of equal width, one per category, side by side

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!count TYPE i` | importing |  |  |  |
| `from` | importing | `f` |  | where the first band starts |
| `!to TYPE f` | importing |  |  |  |
| `padding` | importing | `f` | `'0.2'` | the share of a band left free, half on each side |
| `result` | returning | `ty_t_band` |  |  |

### ticks

*Instance method.* The ticks, from the lowest to the highest - the first and the last are the ends of the domain

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_tick` |  |  |

### step

*Instance method.* The step between two ticks

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### minimum

*Instance method.* The lower end of the domain

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### maximum

*Instance method.* The upper end of the domain

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### set_range

*Instance method.* Where the domain lies in pixels: the lower end at from, the upper at to - for a vertical axis to is above from

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `from` | importing | `f` |  |  |
| `!to TYPE f` | importing |  |  |  |

### position

*Instance method.* The position of a value in pixels

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `f` |  |  |
| `result` | returning | `f` |  |  |

:::

<!-- generated:end -->
