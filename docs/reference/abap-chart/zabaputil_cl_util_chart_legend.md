# zabaputil_cl_util_chart_legend

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `7479096` - source: [zabaputil_cl_util_chart_legend.clas.abap](https://github.com/abap-documents/abap-chart/blob/7479096828822efc103b8ebf38605ab1553a15de/src/zabaputil_cl_util_chart_legend.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - legend&lt;/p&gt; The legend of a chart: an entry per series (per category of a pie), a swatch in its colour and its label, side by side and wrapped into rows by the width at hand, each row centred. A label too long for a row of its own is shortened with .... The entry of a line is a short line with the marker of its series.

## Methods

| Method | |
| --- | --- |
| [`create`](#create) | A legend |
| [`fit`](#fit) | Places the entries in rows of a width |
| [`height`](#height) | The height the rows take; 0 without entries |
| [`placed`](#placed) | The entries as fit( ) placed them |
| [`draw`](#draw) | Draws the legend into a box: the rows from its top, each centred |

### create

*Static method.* A legend

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `entries` | importing | `ty_t_entry` |  | the entries, in their order |
| `font` | importing | `REF TO zabaputil_if_util_chart_font` |  | the text metrics |
| `result` | returning | `REF TO zabaputil_cl_util_chart_legend` |  |  |

### fit

*Instance method.* Places the entries in rows of a width

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `width` | importing | `f` |  |  |

### height

*Instance method.* The height the rows take; 0 without entries

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### placed

*Instance method.* The entries as fit( ) placed them

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_placed` |  |  |

### draw

*Instance method.* Draws the legend into a box: the rows from its top, each centred

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `canvas` | importing | `REF TO zabaputil_if_util_chart_draw` |  |  |
| `box` | importing | `zabaputil_if_util_chart_draw=>ty_s_box` |  |  |

:::

<!-- generated:end -->
