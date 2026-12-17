# zabaputil_cl_util_chart_svg

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `f4ad860` - source: [zabaputil_cl_util_chart_svg.clas.abap](https://github.com/abap-documents/abap-chart/blob/f4ad8608264e5535d51aeab1a80a3f0b56c4d1ed/src/zabaputil_cl_util_chart_svg.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - SVG writer&lt;/p&gt; Writes what is drawn as an SVG file - only the elements and attributes zabaputil_cl_util_pdf_svg of abap-pdf reads, so that a chart can be placed in a PDF as it is (AGENTS.md, "The SVG subset"). DATA(lo_svg) = NEW zabaputil_cl_util_chart_svg( ). zabaputil_cl_util_chart=&gt;draw( data = lt_data config = ls_config canvas = lo_svg ). DATA(lv_svg) = lo_svg-&gt;result( ).

Implements `zabaputil_if_util_chart_draw`.

## Methods

| Method | |
| --- | --- |
| [`result`](#result) | The SVG file: one element per line, a line feed at the end |
| [`number`](#number) | A number as SVG has it here: at most 2 decimals, rounded half away from zero, a dot, no trailing zeros, a minus sign in front, no exponent - 12, -0.5, 1234.57 |
| [`escape`](#escape) | A text as the content of an element: &amp;amp;, &amp;lt;, &amp;gt;, &amp;quot; and &amp;apos; - the entities abap-pdf decodes; a line break or a tab becomes a blank |

### result

*Instance method.* The SVG file: one element per line, a line feed at the end

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### number

*Static method.* A number as SVG has it here: at most 2 decimals, rounded half away from zero, a dot, no trailing zeros, a minus sign in front, no exponent - 12, -0.5, 1234.57

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `f` |  |  |
| `result` | returning | `string` |  |  |

### escape

*Static method.* A text as the content of an element: &amp;amp;, &amp;lt;, &amp;gt;, &amp;quot; and &amp;apos; - the entities abap-pdf decodes; a line break or a tab becomes a blank

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
