# Reference

The public classes and interfaces of every library with their public methods, parameters and
ABAP Doc - generated from the source of each library at the commit this site describes. The
guide of a library explains how the classes work together; this part lists what they offer.

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

## abap-pdf

At `8d6cb3a` of [abap-documents/abap-pdf](https://github.com/abap-documents/abap-pdf/tree/8d6cb3a72404c693c792ce91aa4be02f9ce516f6).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_pdf`](./abap-pdf/zabapdoc_cl_adoc_pdf) |  |
| [`zabapdoc_cl_adoc_pdf_barcode`](./abap-pdf/zabapdoc_cl_adoc_pdf_barcode) |  |
| [`zabapdoc_cl_adoc_pdf_bidi`](./abap-pdf/zabapdoc_cl_adoc_pdf_bidi) |  |
| [`zabapdoc_cl_adoc_pdf_context`](./abap-pdf/zabapdoc_cl_adoc_pdf_context) |  |
| [`zabapdoc_cl_adoc_pdf_crypt`](./abap-pdf/zabapdoc_cl_adoc_pdf_crypt) |  |
| [`zabapdoc_cl_adoc_pdf_demo`](./abap-pdf/zabapdoc_cl_adoc_pdf_demo) |  |
| [`zabapdoc_cl_adoc_pdf_font_emb`](./abap-pdf/zabapdoc_cl_adoc_pdf_font_emb) |  |
| [`zabapdoc_cl_adoc_pdf_font_std`](./abap-pdf/zabapdoc_cl_adoc_pdf_font_std) |  |
| [`zabapdoc_cl_adoc_pdf_font_ttf`](./abap-pdf/zabapdoc_cl_adoc_pdf_font_ttf) |  |
| [`zabapdoc_cl_adoc_pdf_form`](./abap-pdf/zabapdoc_cl_adoc_pdf_form) |  |
| [`zabapdoc_cl_adoc_pdf_html`](./abap-pdf/zabapdoc_cl_adoc_pdf_html) |  |
| [`zabapdoc_cl_adoc_pdf_image`](./abap-pdf/zabapdoc_cl_adoc_pdf_image) |  |
| [`zabapdoc_cl_adoc_pdf_layout`](./abap-pdf/zabapdoc_cl_adoc_pdf_layout) |  |
| [`zabapdoc_cl_adoc_pdf_page`](./abap-pdf/zabapdoc_cl_adoc_pdf_page) |  |
| [`zabapdoc_cl_adoc_pdf_reader`](./abap-pdf/zabapdoc_cl_adoc_pdf_reader) |  |
| [`zabapdoc_cl_adoc_pdf_source`](./abap-pdf/zabapdoc_cl_adoc_pdf_source) |  |
| [`zabapdoc_cl_adoc_pdf_struct`](./abap-pdf/zabapdoc_cl_adoc_pdf_struct) |  |
| [`zabapdoc_cl_adoc_pdf_svg`](./abap-pdf/zabapdoc_cl_adoc_pdf_svg) |  |
| [`zabapdoc_cl_adoc_pdf_writer`](./abap-pdf/zabapdoc_cl_adoc_pdf_writer) |  |
| [`zabapdoc_cl_adoc_pdf_xdp`](./abap-pdf/zabapdoc_cl_adoc_pdf_xdp) |  |
| [`zabapdoc_cx_adoc_pdf_error`](./abap-pdf/zabapdoc_cx_adoc_pdf_error) |  |
| [`zabapdoc_if_adoc_pdf_data`](./abap-pdf/zabapdoc_if_adoc_pdf_data) |  |
| [`zabapdoc_if_adoc_pdf_font`](./abap-pdf/zabapdoc_if_adoc_pdf_font) |  |
| [`zabapdoc_if_adoc_pdf_signer`](./abap-pdf/zabapdoc_if_adoc_pdf_signer) |  |

## abap-einvoice

At `2882975` of [abap-documents/abap-einvoice](https://github.com/abap-documents/abap-einvoice/tree/288297592800784e25571c2d1a8ca217858141eb).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_einv`](./abap-einvoice/zabapdoc_cl_adoc_einv) | &lt;p class="shorttext synchronized"&gt;einvoice - write, read and validate&lt;/p&gt; The facade of the e-invoice classes and the types of the model: the invoice of EN 16931 as ABAP data. |
| [`zabapdoc_cl_adoc_einv_cii`](./abap-einvoice/zabapdoc_cl_adoc_einv_cii) | &lt;p class="shorttext synchronized"&gt;einvoice - UN/CEFACT CII&lt;/p&gt; The invoice of zabapdoc_cl_adoc_einv as UN/CEFACT Cross Industry Invoice (D16B, the syntax EN 16931 binds): write( ) makes the XML of the model, read( ) the model of the XML. |
| [`zabapdoc_cl_adoc_einv_code`](./abap-einvoice/zabapdoc_cl_adoc_einv_code) | &lt;p class="shorttext synchronized"&gt;einvoice - code lists&lt;/p&gt; The values of the code lists the rules of EN 16931 check against, as the reference validator accepts them (CEN validation-1.3.16). |
| [`zabapdoc_cl_adoc_einv_context`](./abap-einvoice/zabapdoc_cl_adoc_einv_context) |  |
| [`zabapdoc_cl_adoc_einv_demo`](./abap-einvoice/zabapdoc_cl_adoc_einv_demo) | &lt;p class="shorttext synchronized"&gt;einvoice - a sample invoice&lt;/p&gt; A sample invoice to try the classes with - see invoice( ) |
| [`zabapdoc_cl_adoc_einv_rule`](./abap-einvoice/zabapdoc_cl_adoc_einv_rule) | &lt;p class="shorttext synchronized"&gt;einvoice - the business rules of EN 16931&lt;/p&gt; The business rules of EN 16931, checked on the model - so they hold for CII and UBL alike. |
| [`zabapdoc_cl_adoc_einv_rule_de`](./abap-einvoice/zabapdoc_cl_adoc_einv_rule_de) | &lt;p class="shorttext synchronized"&gt;einvoice - the rules of XRechnung&lt;/p&gt; The rules XRechnung 3.0 adds to EN 16931: BR-DE-*, the rules of Peppol it takes over (PEPPOL-EN16931-R*) and BR-DE-TMP-32. |
| [`zabapdoc_cl_adoc_einv_ubl`](./abap-einvoice/zabapdoc_cl_adoc_einv_ubl) | &lt;p class="shorttext synchronized"&gt;einvoice - OASIS UBL&lt;/p&gt; The invoice of zabapdoc_cl_adoc_einv as OASIS UBL 2.1, the second syntax EN 16931 binds: write( ) makes an Invoice or a CreditNote of the model, read( ) the model of either. |
| [`zabapdoc_cx_adoc_einv_error`](./abap-einvoice/zabapdoc_cx_adoc_einv_error) |  |

## abap-docx

At `0a147f9` of [abap-documents/abap-docx](https://github.com/abap-documents/abap-docx/tree/0a147f95bb7c4468ca35c6973e1c6a4fc3d31950).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_docx`](./abap-docx/zabapdoc_cl_adoc_docx) | &lt;p class="shorttext synchronized"&gt;docx - fill, create and read Word documents&lt;/p&gt; The facade of the DOCX classes: fill( ) fills a template and fill_with_log( ) tells besides what was not replaced, read( ) tells what is in a document, set_properties( ) sets its core properties, create( ) starts a new document without a template. |
| [`zabapdoc_cl_adoc_docx_context`](./abap-docx/zabapdoc_cl_adoc_docx_context) |  |
| [`zabapdoc_cl_adoc_docx_demo`](./abap-docx/zabapdoc_cl_adoc_docx_demo) | &lt;p class="shorttext synchronized"&gt;docx - a sample: a delivery note&lt;/p&gt; The library tried without a file: template( ) builds a template with the classes themselves, data( ) gives made-up data for it, document( ) fills the one with the other. |
| [`zabapdoc_cl_adoc_docx_doc`](./abap-docx/zabapdoc_cl_adoc_docx_doc) | &lt;p class="shorttext synchronized"&gt;docx - create a document&lt;/p&gt; A new document, built without a template: render( ) returns it as DOCX. |
| [`zabapdoc_cl_adoc_docx_pkg`](./abap-docx/zabapdoc_cl_adoc_docx_pkg) | &lt;p class="shorttext synchronized"&gt;docx - the package: ZIP, parts, relationships&lt;/p&gt; A package of the Open Packaging Conventions (ECMA-376 Part 2): the ZIP, the parts in it, their content types and their relationships. |
| [`zabapdoc_cl_adoc_docx_reader`](./abap-docx/zabapdoc_cl_adoc_docx_reader) | &lt;p class="shorttext synchronized"&gt;docx - read a document&lt;/p&gt; What is in a document: the text of its paragraphs with their styles. |
| [`zabapdoc_cl_adoc_docx_tpl`](./abap-docx/zabapdoc_cl_adoc_docx_tpl) | &lt;p class="shorttext synchronized"&gt;docx - fill a template&lt;/p&gt; A template is a document with placeholders; this class finds them in the XML of its parts and puts the values in. |
| [`zabapdoc_cx_adoc_docx_error`](./abap-docx/zabapdoc_cx_adoc_docx_error) |  |

## abap-label

At `f355c4e` of [abap-documents/abap-label](https://github.com/abap-documents/abap-label/tree/f355c4ee0caf8cbbd2a8b5ec199685f95cb184a5).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_label`](./abap-label/zabapdoc_cl_adoc_label) |  |
| [`zabapdoc_cl_adoc_label_bcode`](./abap-label/zabapdoc_cl_adoc_label_bcode) |  |
| [`zabapdoc_cl_adoc_label_ctx`](./abap-label/zabapdoc_cl_adoc_label_ctx) |  |
| [`zabapdoc_cl_adoc_label_demo`](./abap-label/zabapdoc_cl_adoc_label_demo) |  |
| [`zabapdoc_cl_adoc_label_image`](./abap-label/zabapdoc_cl_adoc_label_image) |  |
| [`zabapdoc_cl_adoc_label_render`](./abap-label/zabapdoc_cl_adoc_label_render) |  |
| [`zabapdoc_cl_adoc_label_svg`](./abap-label/zabapdoc_cl_adoc_label_svg) |  |
| [`zabapdoc_cl_adoc_label_tmpl`](./abap-label/zabapdoc_cl_adoc_label_tmpl) |  |
| [`zabapdoc_cx_adoc_label_error`](./abap-label/zabapdoc_cx_adoc_label_error) |  |

## abap-chart

At `f2be38f` of [abap-documents/abap-chart](https://github.com/abap-documents/abap-chart/tree/f2be38f3dbfa272d12b7e981d9615c5869e45aaa).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_chart`](./abap-chart/zabapdoc_cl_adoc_chart) | &lt;p class="shorttext synchronized"&gt;chart - charts as SVG&lt;/p&gt; Charts computed in plain ABAP: the data is an internal table, the chart comes back as SVG. |
| [`zabapdoc_cl_adoc_chart_axis`](./abap-chart/zabapdoc_cl_adoc_chart_axis) | &lt;p class="shorttext synchronized"&gt;chart - axes&lt;/p&gt; An axis of a chart: a value axis with its ticks, grid lines and the line at zero, or a category axis with a label per category. |
| [`zabapdoc_cl_adoc_chart_bar`](./abap-chart/zabapdoc_cl_adoc_chart_bar) | &lt;p class="shorttext synchronized"&gt;chart - bar chart&lt;/p&gt; Bars: a band per category and a bar per series in it, from the line at zero up for a positive value and down for a negative one - or, stacked, one bar per category with the series on top of each other: the positive values up from zero, the negative ones down from it. |
| [`zabapdoc_cl_adoc_chart_color`](./abap-chart/zabapdoc_cl_adoc_chart_color) | &lt;p class="shorttext synchronized"&gt;chart - colours&lt;/p&gt; The colours of a chart. |
| [`zabapdoc_cl_adoc_chart_ctx`](./abap-chart/zabapdoc_cl_adoc_chart_ctx) |  |
| [`zabapdoc_cl_adoc_chart_demo`](./abap-chart/zabapdoc_cl_adoc_chart_demo) | &lt;p class="shorttext synchronized"&gt;chart - demo&lt;/p&gt; Sample data and one chart of every type, to try the chart classes with: DATA(lv_svg) = zabapdoc_cl_adoc_chart_demo=&gt;chart( zabapdoc_cl_adoc_chart=&gt;type-donut ). |
| [`zabapdoc_cl_adoc_chart_format`](./abap-chart/zabapdoc_cl_adoc_chart_format) | &lt;p class="shorttext synchronized"&gt;chart - numbers&lt;/p&gt; A number as text, the way the caller asks for it: decimals, decimal and group separator, prefix and suffix (zabapdoc_cl_adoc_chart=&gt;ty_s_format). |
| [`zabapdoc_cl_adoc_chart_layout`](./abap-chart/zabapdoc_cl_adoc_chart_layout) | &lt;p class="shorttext synchronized"&gt;chart - layout&lt;/p&gt; The chart as boxes. |
| [`zabapdoc_cl_adoc_chart_legend`](./abap-chart/zabapdoc_cl_adoc_chart_legend) | &lt;p class="shorttext synchronized"&gt;chart - legend&lt;/p&gt; The legend of a chart: an entry per series (per category of a pie), a swatch in its colour and its label, side by side and wrapped into rows by the width at hand, each row centred. |
| [`zabapdoc_cl_adoc_chart_line`](./abap-chart/zabapdoc_cl_adoc_chart_line) | &lt;p class="shorttext synchronized"&gt;chart - line chart&lt;/p&gt; Lines: a line per series through the centre of the band of each category, a marker on every point. |
| [`zabapdoc_cl_adoc_chart_pie`](./abap-chart/zabapdoc_cl_adoc_chart_pie) | &lt;p class="shorttext synchronized"&gt;chart - pie chart&lt;/p&gt; A pie: the first series, a slice per category, clockwise from the top, each in the colour of its category's place in the palette and parted from the next by a white line. |
| [`zabapdoc_cl_adoc_chart_point`](./abap-chart/zabapdoc_cl_adoc_chart_point) | &lt;p class="shorttext synchronized"&gt;chart - scatter chart&lt;/p&gt; Points by two values: the category component is a number too - the position along the bottom (x) - and each series gives a point per row at its value (y). |
| [`zabapdoc_cl_adoc_chart_scale`](./abap-chart/zabapdoc_cl_adoc_chart_scale) | &lt;p class="shorttext synchronized"&gt;chart - scales&lt;/p&gt; How a value becomes a position. |
| [`zabapdoc_cl_adoc_chart_svg`](./abap-chart/zabapdoc_cl_adoc_chart_svg) | &lt;p class="shorttext synchronized"&gt;chart - SVG writer&lt;/p&gt; Writes what is drawn as an SVG file - only the elements and attributes zabapdoc_cl_adoc_pdf_svg of abap-pdf reads, so that a chart can be placed in a PDF as it is (AGENTS.md, "The SVG subset"). |
| [`zabapdoc_cl_adoc_chart_text`](./abap-chart/zabapdoc_cl_adoc_chart_text) | &lt;p class="shorttext synchronized"&gt;chart - text widths&lt;/p&gt; The width of a text in Helvetica - the font abap-pdf draws an SVG text in, and close to Arial and the other sans-serif fonts a browser takes for it. |
| [`zabapdoc_cl_adoc_chart_trend`](./abap-chart/zabapdoc_cl_adoc_chart_trend) | A date series with independently scaled columns and line. |
| [`zabapdoc_cx_adoc_chart_error`](./abap-chart/zabapdoc_cx_adoc_chart_error) |  |
| [`zabapdoc_if_adoc_chart_draw`](./abap-chart/zabapdoc_if_adoc_chart_draw) | &lt;p class="shorttext synchronized"&gt;chart - drawing interface&lt;/p&gt; What a chart draws with: lines, rectangles, paths and texts. |
| [`zabapdoc_if_adoc_chart_font`](./abap-chart/zabapdoc_if_adoc_chart_font) | &lt;p class="shorttext synchronized"&gt;chart - text metrics&lt;/p&gt; The width and height of a text, which the chart classes need to place labels. |

## abap-html

At `663a327` of [abap-documents/abap-html](https://github.com/abap-documents/abap-html/tree/663a327b21f555124bf38478764d2662568485fa).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_html`](./abap-html/zabapdoc_cl_adoc_html) |  |

## abap-textblocks

At `b21214f` of [abap-documents/abap-textblocks](https://github.com/abap-documents/abap-textblocks/tree/b21214f7f1883cb5d566e731c11920d4d45cf47f).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_textblocks`](./abap-textblocks/zabapdoc_cl_adoc_textblocks) | Reusable paragraphs. |
| [`zabapdoc_cx_adoc_textblocks`](./abap-textblocks/zabapdoc_cx_adoc_textblocks) |  |

## abap-business-documents

At `00e0954` of [abap-documents/abap-business-documents](https://github.com/abap-documents/abap-business-documents/tree/00e0954f3e4256b75f339a48f44a6b723cd96d07).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_business`](./abap-business-documents/zabapdoc_cl_adoc_business) |  |

## abap-sap-integration

At `e79a6e1` of [abap-documents/abap-sap-integration](https://github.com/abap-documents/abap-sap-integration/tree/e79a6e1162bcc385c2492f0539aed421a28e66bb).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_sap`](./abap-sap-integration/zabapdoc_cl_adoc_sap) |  |

## abap-output

At `ae873d8` of [abap-documents/abap-output](https://github.com/abap-documents/abap-output/tree/ae873d8c9242edc03c20d7208e9bfcecf5e39510).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_output`](./abap-output/zabapdoc_cl_adoc_output) |  |

## abap-branding

At `6175709` of [abap-documents/abap-branding](https://github.com/abap-documents/abap-branding/tree/617570973288b424a739604b3a5f65171efdbadb).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_brand`](./abap-branding/zabapdoc_cl_adoc_brand) |  |

## abap-templates

At `35ec146` of [abap-documents/abap-templates](https://github.com/abap-documents/abap-templates/tree/35ec1467134ffc57ee0d9d4c09a257cc3a3b38b4).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_templates`](./abap-templates/zabapdoc_cl_adoc_templates) |  |

## abap-document-checks

At `ced5481` of [abap-documents/abap-document-checks](https://github.com/abap-documents/abap-document-checks/tree/ced5481b46a9731a12dd48877d2369c6f252870b).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_checks`](./abap-document-checks/zabapdoc_cl_adoc_checks) |  |

## abap-document-flow

At `eaf078a` of [abap-documents/abap-document-flow](https://github.com/abap-documents/abap-document-flow/tree/eaf078a8b0544f8b6d555922000d4658b8d5ce16).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_flow`](./abap-document-flow/zabapdoc_cl_adoc_flow) |  |

## abap-document-archive

At `c263812` of [abap-documents/abap-document-archive](https://github.com/abap-documents/abap-document-archive/tree/c263812746dd9b472fcfc4b7d214cc509058fa9d).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_archive`](./abap-document-archive/zabapdoc_cl_adoc_archive) |  |

## abap-layout

At `b03e3ab` of [abap-documents/abap-layout](https://github.com/abap-documents/abap-layout/tree/b03e3aba797fc9f8088b480bd4adcd8f3c869ac9).

| Class | |
| --- | --- |
| [`zabapdoc_cl_adoc_layout`](./abap-layout/zabapdoc_cl_adoc_layout) |  |

:::

<!-- generated:end -->
