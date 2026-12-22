# zabapdoc_if_adoc_chart_font

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Interface of [abap-chart](/abap-chart/) at `f2be38f` - source: [zabapdoc_if_adoc_chart_font.intf.abap](https://github.com/abap-documents/abap-chart/blob/f2be38f3dbfa272d12b7e981d9615c5869e45aaa/src/zabapdoc_if_adoc_chart_font.intf.abap)

&lt;p class="shorttext synchronized"&gt;chart - text metrics&lt;/p&gt; The width and height of a text, which the chart classes need to place labels. zabapdoc_cl_adoc_chart_text implements it with the widths of Helvetica; a caller that has the metrics of the font its charts are shown in implements it and passes it to zabapdoc_cl_adoc_chart=&gt;svg( ).

## Methods

| Method | |
| --- | --- |
| [`width`](#width) | The width of a text on one line |
| [`height`](#height) | The height of a line of text: from one baseline to the next |

### width

*Instance method.* The width of a text on one line

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  | the text |
| `!size TYPE f` | importing |  |  |  |
| `bold` | importing | `abap_bool` | `abap_false` | in bold |
| `result` | returning | `f` |  | the width in pixels |

### height

*Instance method.* The height of a line of text: from one baseline to the next

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!size TYPE f` | importing |  |  |  |
| `result` | returning | `f` |  | the height in pixels |

:::

<!-- generated:end -->
