# Reference

The public classes and interfaces of every library with their public methods, parameters and
ABAP Doc - generated from the source of each library at the commit this site describes. The
guide of a library explains how the classes work together; this part lists what they offer.

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

## abap-pdf

At `5a9dc00` of [abap-documents/abap-pdf](https://github.com/abap-documents/abap-pdf/tree/5a9dc00534174ccafc2680fd6cda1fb28292e3dc).

| Class | |
| --- | --- |
| [`zabaputil_cl_util_pdf`](./abap-pdf/zabaputil_cl_util_pdf) |  |
| [`zabaputil_cl_util_pdf_barcode`](./abap-pdf/zabaputil_cl_util_pdf_barcode) |  |
| [`zabaputil_cl_util_pdf_bidi`](./abap-pdf/zabaputil_cl_util_pdf_bidi) |  |
| [`zabaputil_cl_util_pdf_context`](./abap-pdf/zabaputil_cl_util_pdf_context) |  |
| [`zabaputil_cl_util_pdf_crypt`](./abap-pdf/zabaputil_cl_util_pdf_crypt) |  |
| [`zabaputil_cl_util_pdf_demo`](./abap-pdf/zabaputil_cl_util_pdf_demo) |  |
| [`zabaputil_cl_util_pdf_font_emb`](./abap-pdf/zabaputil_cl_util_pdf_font_emb) |  |
| [`zabaputil_cl_util_pdf_font_std`](./abap-pdf/zabaputil_cl_util_pdf_font_std) |  |
| [`zabaputil_cl_util_pdf_font_ttf`](./abap-pdf/zabaputil_cl_util_pdf_font_ttf) |  |
| [`zabaputil_cl_util_pdf_form`](./abap-pdf/zabaputil_cl_util_pdf_form) |  |
| [`zabaputil_cl_util_pdf_html`](./abap-pdf/zabaputil_cl_util_pdf_html) |  |
| [`zabaputil_cl_util_pdf_image`](./abap-pdf/zabaputil_cl_util_pdf_image) |  |
| [`zabaputil_cl_util_pdf_layout`](./abap-pdf/zabaputil_cl_util_pdf_layout) |  |
| [`zabaputil_cl_util_pdf_page`](./abap-pdf/zabaputil_cl_util_pdf_page) |  |
| [`zabaputil_cl_util_pdf_reader`](./abap-pdf/zabaputil_cl_util_pdf_reader) |  |
| [`zabaputil_cl_util_pdf_source`](./abap-pdf/zabaputil_cl_util_pdf_source) |  |
| [`zabaputil_cl_util_pdf_struct`](./abap-pdf/zabaputil_cl_util_pdf_struct) |  |
| [`zabaputil_cl_util_pdf_svg`](./abap-pdf/zabaputil_cl_util_pdf_svg) |  |
| [`zabaputil_cl_util_pdf_writer`](./abap-pdf/zabaputil_cl_util_pdf_writer) |  |
| [`zabaputil_cl_util_pdf_xdp`](./abap-pdf/zabaputil_cl_util_pdf_xdp) |  |
| [`zabaputil_cx_util_pdf_error`](./abap-pdf/zabaputil_cx_util_pdf_error) |  |
| [`zabaputil_if_util_pdf_data`](./abap-pdf/zabaputil_if_util_pdf_data) |  |
| [`zabaputil_if_util_pdf_font`](./abap-pdf/zabaputil_if_util_pdf_font) |  |
| [`zabaputil_if_util_pdf_signer`](./abap-pdf/zabaputil_if_util_pdf_signer) |  |

## abap-einvoice

At `9bbeaff` of [abap-documents/abap-einvoice](https://github.com/abap-documents/abap-einvoice/tree/9bbeaffb580f4a7d8c6c8b6e9fd319901338849c).

| Class | |
| --- | --- |
| [`zabaputil_cl_util_einv`](./abap-einvoice/zabaputil_cl_util_einv) | &lt;p class="shorttext synchronized"&gt;einvoice - write, read and validate&lt;/p&gt; The facade of the e-invoice classes and the types of the model: the invoice of EN 16931 as ABAP data. |
| [`zabaputil_cl_util_einv_cii`](./abap-einvoice/zabaputil_cl_util_einv_cii) | &lt;p class="shorttext synchronized"&gt;einvoice - UN/CEFACT CII&lt;/p&gt; The invoice of zabaputil_cl_util_einv as UN/CEFACT Cross Industry Invoice (D16B, the syntax EN 16931 binds): write( ) makes the XML of the model. |
| [`zabaputil_cl_util_einv_code`](./abap-einvoice/zabaputil_cl_util_einv_code) | &lt;p class="shorttext synchronized"&gt;einvoice - code lists&lt;/p&gt; The values of the code lists the rules of EN 16931 check against, as the reference validator accepts them (CEN validation-1.3.16). |
| [`zabaputil_cl_util_einv_context`](./abap-einvoice/zabaputil_cl_util_einv_context) |  |
| [`zabaputil_cl_util_einv_demo`](./abap-einvoice/zabaputil_cl_util_einv_demo) | &lt;p class="shorttext synchronized"&gt;einvoice - a sample invoice&lt;/p&gt; A sample invoice to try the classes with - see invoice( ) |
| [`zabaputil_cl_util_einv_rule`](./abap-einvoice/zabaputil_cl_util_einv_rule) | &lt;p class="shorttext synchronized"&gt;einvoice - the business rules of EN 16931&lt;/p&gt; The business rules of EN 16931, checked on the model - so they hold for CII and UBL alike. |
| [`zabaputil_cl_util_einv_rule_de`](./abap-einvoice/zabaputil_cl_util_einv_rule_de) | &lt;p class="shorttext synchronized"&gt;einvoice - the rules of XRechnung&lt;/p&gt; The rules XRechnung 3.0 adds to EN 16931: BR-DE-*, the rules of Peppol it takes over (PEPPOL-EN16931-R*) and BR-DE-TMP-32. |
| [`zabaputil_cl_util_einv_ubl`](./abap-einvoice/zabaputil_cl_util_einv_ubl) | &lt;p class="shorttext synchronized"&gt;einvoice - OASIS UBL&lt;/p&gt; The invoice of zabaputil_cl_util_einv as OASIS UBL 2.1, the second syntax EN 16931 binds: write( ) makes an Invoice or a CreditNote of the model. |
| [`zabaputil_cx_util_einv_error`](./abap-einvoice/zabaputil_cx_util_einv_error) |  |

## abap-docx

At `984d966` of [abap-documents/abap-docx](https://github.com/abap-documents/abap-docx/tree/984d966cb83aee9d3547bc0fe4658b1443a2a974).

| Class | |
| --- | --- |
| [`zabaputil_cl_util_docx`](./abap-docx/zabaputil_cl_util_docx) | &lt;p class="shorttext synchronized"&gt;docx - fill, create and read Word documents&lt;/p&gt; The facade of the DOCX classes: fill( ) fills a template, read( ) tells what is in a document, set_properties( ) sets its core properties, create( ) starts a new document without a template. |
| [`zabaputil_cl_util_docx_context`](./abap-docx/zabaputil_cl_util_docx_context) |  |
| [`zabaputil_cl_util_docx_demo`](./abap-docx/zabaputil_cl_util_docx_demo) | &lt;p class="shorttext synchronized"&gt;docx - a sample: a delivery note&lt;/p&gt; The library tried without a file: template( ) builds a template with the classes themselves, data( ) gives made-up data for it, document( ) fills the one with the other. |
| [`zabaputil_cl_util_docx_doc`](./abap-docx/zabaputil_cl_util_docx_doc) | &lt;p class="shorttext synchronized"&gt;docx - create a document&lt;/p&gt; A new document, built without a template: render( ) returns it as DOCX. |
| [`zabaputil_cl_util_docx_pkg`](./abap-docx/zabaputil_cl_util_docx_pkg) | &lt;p class="shorttext synchronized"&gt;docx - the package: ZIP, parts, relationships&lt;/p&gt; A package of the Open Packaging Conventions (ECMA-376 Part 2): the ZIP, the parts in it, their content types and their relationships. |
| [`zabaputil_cl_util_docx_reader`](./abap-docx/zabaputil_cl_util_docx_reader) | &lt;p class="shorttext synchronized"&gt;docx - read a document&lt;/p&gt; What is in a document: the text of its paragraphs with their styles. |
| [`zabaputil_cl_util_docx_tpl`](./abap-docx/zabaputil_cl_util_docx_tpl) | &lt;p class="shorttext synchronized"&gt;docx - fill a template&lt;/p&gt; A template is a document with placeholders; this class finds them in the XML of its parts and puts the values in. |
| [`zabaputil_cx_util_docx_error`](./abap-docx/zabaputil_cx_util_docx_error) |  |

## abap-label

At `2f0e8c6` of [abap-documents/abap-label](https://github.com/abap-documents/abap-label/tree/2f0e8c68ec4340f51ceb81b9cffd75948c1cb84b).

| Class | |
| --- | --- |
| [`zabaputil_cl_util_label`](./abap-label/zabaputil_cl_util_label) |  |
| [`zabaputil_cl_util_label_bcode`](./abap-label/zabaputil_cl_util_label_bcode) |  |
| [`zabaputil_cl_util_label_ctx`](./abap-label/zabaputil_cl_util_label_ctx) |  |
| [`zabaputil_cl_util_label_demo`](./abap-label/zabaputil_cl_util_label_demo) |  |
| [`zabaputil_cl_util_label_image`](./abap-label/zabaputil_cl_util_label_image) |  |
| [`zabaputil_cl_util_label_render`](./abap-label/zabaputil_cl_util_label_render) |  |
| [`zabaputil_cl_util_label_svg`](./abap-label/zabaputil_cl_util_label_svg) |  |
| [`zabaputil_cl_util_label_tmpl`](./abap-label/zabaputil_cl_util_label_tmpl) |  |
| [`zabaputil_cx_util_label_error`](./abap-label/zabaputil_cx_util_label_error) |  |

## abap-chart

At `0f860d0` of [abap-documents/abap-chart](https://github.com/abap-documents/abap-chart/tree/0f860d08b478f30dc3fbd88a0d3dfb96c65772cd).

| Class | |
| --- | --- |
| [`zabaputil_cl_util_chart`](./abap-chart/zabaputil_cl_util_chart) | &lt;p class="shorttext synchronized"&gt;chart - charts as SVG&lt;/p&gt; Charts computed in plain ABAP: the data is an internal table, the chart comes back as SVG. |
| [`zabaputil_cl_util_chart_axis`](./abap-chart/zabaputil_cl_util_chart_axis) | &lt;p class="shorttext synchronized"&gt;chart - axes&lt;/p&gt; An axis of a chart: a value axis with its ticks, grid lines and the line at zero, or a category axis with a label per category. |
| [`zabaputil_cl_util_chart_bar`](./abap-chart/zabaputil_cl_util_chart_bar) | &lt;p class="shorttext synchronized"&gt;chart - bar chart&lt;/p&gt; Bars: a band per category and a bar per series in it, from the line at zero up for a positive value and down for a negative one - or, stacked, one bar per category with the series on top of each other: the positive values up from zero, the negative ones down from it. |
| [`zabaputil_cl_util_chart_color`](./abap-chart/zabaputil_cl_util_chart_color) | &lt;p class="shorttext synchronized"&gt;chart - colours&lt;/p&gt; The colours of a chart. |
| [`zabaputil_cl_util_chart_ctx`](./abap-chart/zabaputil_cl_util_chart_ctx) |  |
| [`zabaputil_cl_util_chart_demo`](./abap-chart/zabaputil_cl_util_chart_demo) | &lt;p class="shorttext synchronized"&gt;chart - demo&lt;/p&gt; Sample data and one chart of every type, to try the chart classes with: DATA(lv_svg) = zabaputil_cl_util_chart_demo=&gt;chart( zabaputil_cl_util_chart=&gt;type-donut ). |
| [`zabaputil_cl_util_chart_format`](./abap-chart/zabaputil_cl_util_chart_format) | &lt;p class="shorttext synchronized"&gt;chart - numbers&lt;/p&gt; A number as text, the way the caller asks for it: decimals, decimal and group separator, prefix and suffix (zabaputil_cl_util_chart=&gt;ty_s_format). |
| [`zabaputil_cl_util_chart_layout`](./abap-chart/zabaputil_cl_util_chart_layout) | &lt;p class="shorttext synchronized"&gt;chart - layout&lt;/p&gt; The chart as boxes. |
| [`zabaputil_cl_util_chart_legend`](./abap-chart/zabaputil_cl_util_chart_legend) | &lt;p class="shorttext synchronized"&gt;chart - legend&lt;/p&gt; The legend of a chart: an entry per series (per category of a pie), a swatch in its colour and its label, side by side and wrapped into rows by the width at hand, each row centred. |
| [`zabaputil_cl_util_chart_line`](./abap-chart/zabaputil_cl_util_chart_line) | &lt;p class="shorttext synchronized"&gt;chart - line chart&lt;/p&gt; Lines: a line per series through the centre of the band of each category, a marker on every point. |
| [`zabaputil_cl_util_chart_pie`](./abap-chart/zabaputil_cl_util_chart_pie) | &lt;p class="shorttext synchronized"&gt;chart - pie chart&lt;/p&gt; A pie: the first series, a slice per category, clockwise from the top, each in the colour of its category's place in the palette and parted from the next by a white line. |
| [`zabaputil_cl_util_chart_point`](./abap-chart/zabaputil_cl_util_chart_point) | &lt;p class="shorttext synchronized"&gt;chart - scatter chart&lt;/p&gt; Points by two values: the category component is a number too - the position along the bottom (x) - and each series gives a point per row at its value (y). |
| [`zabaputil_cl_util_chart_scale`](./abap-chart/zabaputil_cl_util_chart_scale) | &lt;p class="shorttext synchronized"&gt;chart - scales&lt;/p&gt; How a value becomes a position. |
| [`zabaputil_cl_util_chart_svg`](./abap-chart/zabaputil_cl_util_chart_svg) | &lt;p class="shorttext synchronized"&gt;chart - SVG writer&lt;/p&gt; Writes what is drawn as an SVG file - only the elements and attributes zabaputil_cl_util_pdf_svg of abap-pdf reads, so that a chart can be placed in a PDF as it is (AGENTS.md, "The SVG subset"). |
| [`zabaputil_cl_util_chart_text`](./abap-chart/zabaputil_cl_util_chart_text) | &lt;p class="shorttext synchronized"&gt;chart - text widths&lt;/p&gt; The width of a text in Helvetica - the font abap-pdf draws an SVG text in, and close to Arial and the other sans-serif fonts a browser takes for it. |
| [`zabaputil_cx_util_chart_error`](./abap-chart/zabaputil_cx_util_chart_error) |  |
| [`zabaputil_if_util_chart_draw`](./abap-chart/zabaputil_if_util_chart_draw) | &lt;p class="shorttext synchronized"&gt;chart - drawing interface&lt;/p&gt; What a chart draws with: lines, rectangles, paths and texts. |
| [`zabaputil_if_util_chart_font`](./abap-chart/zabaputil_if_util_chart_font) | &lt;p class="shorttext synchronized"&gt;chart - text metrics&lt;/p&gt; The width and height of a text, which the chart classes need to place labels. |

:::

<!-- generated:end -->
