# zabaputil_cl_util_chart_format

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `0f860d0` - source: [zabaputil_cl_util_chart_format.clas.abap](https://github.com/abap-documents/abap-chart/blob/0f860d08b478f30dc3fbd88a0d3dfb96c65772cd/src/zabaputil_cl_util_chart_format.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - numbers&lt;/p&gt; A number as text, the way the caller asks for it: decimals, decimal and group separator, prefix and suffix (zabaputil_cl_util_chart=&gt;ty_s_format). No setting of the system is read - the separators come from the caller, a dot and none by default.

## Methods

| Method | |
| --- | --- |
| [`number`](#number) | A number as text: the sign, the prefix, the digits with their separators, the suffix - -1.234,50 EUR. |
| [`tick_decimals`](#tick-decimals) | The decimals a step of an axis needs to be written exactly: 0 for 20, 1 for 0.5, 3 for 0.025; at most max_decimals |

### number

*Static method.* A number as text: the sign, the prefix, the digits with their separators, the suffix - -1.234,50 EUR. Rounded half away from zero; a number that rounds to zero has no sign

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `f` |  | the number, less than 10^21 in size |
| `format` | importing | `zabaputil_cl_util_chart=>ty_s_format` | optional | how it is written |
| `decimals` | importing | `i` | `-1` | the decimals when the format has none fixed - those of an axis; -1: at most 2, without trailing zeros |
| `result` | returning | `string` |  |  |

### tick_decimals

*Static method.* The decimals a step of an axis needs to be written exactly: 0 for 20, 1 for 0.5, 3 for 0.025; at most max_decimals

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `step` | importing | `f` |  |  |
| `result` | returning | `i` |  |  |

:::

<!-- generated:end -->
