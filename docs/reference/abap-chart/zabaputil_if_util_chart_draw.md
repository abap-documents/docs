# zabaputil_if_util_chart_draw

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Interface of [abap-chart](/abap-chart/) at `0f860d0` - source: [zabaputil_if_util_chart_draw.intf.abap](https://github.com/abap-documents/abap-chart/blob/0f860d08b478f30dc3fbd88a0d3dfb96c65772cd/src/zabaputil_if_util_chart_draw.intf.abap)

&lt;p class="shorttext synchronized"&gt;chart - drawing interface&lt;/p&gt; What a chart draws with: lines, rectangles, paths and texts. The core of the chart classes computes a chart and draws it against this interface; zabaputil_cl_util_chart_svg writes what is drawn as SVG, and another writer can implement it without a change to the core. Coordinates are pixels of the picture, from its top left corner, x to the right and y down. A text stands on its baseline and is never turned.

## Methods

| Method | |
| --- | --- |
| [`begin`](#begin) | The picture starts: its size and what it shows, for screen readers |
| [`line`](#line) | A straight line; only the stroke of the style is used |
| [`rect`](#rect) | A rectangle |
| [`path`](#path) | A path of segments; it starts with a move |
| [`text`](#text) | A text on one line |
| [`end`](#end) | The picture is complete |

### begin

*Instance method.* The picture starts: its size and what it shows, for screen readers

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `width` | importing | `f` |  | the width in pixels |
| `height` | importing | `f` |  | the height in pixels |
| `title` | importing | `string` |  | the title of the picture |
| `description` | importing | `string` |  | what the picture shows, in words |

### line

*Instance method.* A straight line; only the stroke of the style is used

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x1` | importing | `f` |  |  |
| `y1` | importing | `f` |  |  |
| `x2` | importing | `f` |  |  |
| `y2` | importing | `f` |  |  |
| `!style TYPE ty_s_style` | importing |  |  |  |

### rect

*Instance method.* A rectangle

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `f` |  | the left edge |
| `y` | importing | `f` |  | the top edge |
| `width` | importing | `f` |  | the width, 0 or more |
| `height` | importing | `f` |  | the height, 0 or more |
| `!style TYPE ty_s_style` | importing |  |  |  |

### path

*Instance method.* A path of segments; it starts with a move

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `segments` | importing | `ty_t_segment` |  |  |
| `!style TYPE ty_s_style` | importing |  |  |  |

### text

*Instance method.* A text on one line

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `f` |  | where the anchor of the style is |
| `y` | importing | `f` |  | the baseline |
| `val` | importing | `string` |  | the text; a line break counts as a blank |
| `!style TYPE ty_s_style` | importing |  |  |  |

### end

*Instance method.* The picture is complete

:::

<!-- generated:end -->
