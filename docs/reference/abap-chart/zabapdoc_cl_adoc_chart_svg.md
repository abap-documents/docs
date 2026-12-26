# zabapdoc_cl_adoc_chart_svg

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-chart](/abap-chart/) at `220d008` - source: [zabapdoc_cl_adoc_chart_svg.clas.abap](https://github.com/abap-documents/abap-chart/blob/220d0084b8abd822bd37fd32349da533dea42401/src/zabapdoc_cl_adoc_chart_svg.clas.abap)

&lt;p class="shorttext synchronized"&gt;chart - SVG writer&lt;/p&gt; Writes what is drawn as an SVG file - only the elements and attributes zabapdoc_cl_adoc_pdf_svg of abap-pdf reads, so that a chart can be placed in a PDF as it is (AGENTS.md, "The SVG subset"). DATA(lo_svg) = NEW zabapdoc_cl_adoc_chart_svg( ). zabapdoc_cl_adoc_chart=&gt;draw( data = lt_data config = ls_config canvas = lo_svg ). DATA(lv_svg) = lo_svg-&gt;result( ).

Implements `zabapdoc_if_adoc_chart_draw`.

## Methods

| Method | |
| --- | --- |
| [`result`](#result) | The SVG file: one element per line, a line feed at the end |
| [`number`](#number) | A number as SVG has it here: at most 2 decimals, rounded half away from zero, a dot, no trailing zeros, a minus sign in front, no exponent - 12, -0.5, 1234.57 |
| [`escape`](#escape) | A text as the content of an element: &amp;amp;, &amp;lt;, &amp;gt;, &amp;quot; and &amp;apos; - the entities abap-pdf decodes; a line break, a tab or another control character becomes a blank |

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

*Static method.* A text as the content of an element: &amp;amp;, &amp;lt;, &amp;gt;, &amp;quot; and &amp;apos; - the entities abap-pdf decodes; a line break, a tab or another control character becomes a blank

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
