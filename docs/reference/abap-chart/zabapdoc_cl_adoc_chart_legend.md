# zabapdoc_cl_adoc_chart_legend

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `6cb4aa1` - source: [zabapdoc_cl_adoc_chart_legend.clas.abap](https://github.com/abap-documents/abap-chart/blob/6cb4aa10e87b096d5c9a6a219682ed8b21044e4a/src/zabapdoc_cl_adoc_chart_legend.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - legend&lt;/p&gt; The legend of a chart: an entry per series (per category of a pie), a swatch in its colour and its label, side by side and wrapped into rows by the width at hand, each row centred. A label too long for a row of its own is shortened with .... The entry of a line is a short line with the marker of its series; that of a scatter chart the marker alone.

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
| `font` | importing | `REF TO zabapdoc_if_adoc_chart_font` |  | the text metrics |
| `result` | returning | `REF TO zabapdoc_cl_adoc_chart_legend` |  |  |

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
| `canvas` | importing | `REF TO zabapdoc_if_adoc_chart_draw` |  |  |
| `box` | importing | `zabapdoc_if_adoc_chart_draw=>ty_s_box` |  |  |

:::

<!-- generated:end -->
