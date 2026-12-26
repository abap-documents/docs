# Samples

The samples are small classes to copy from: each shows one thing a library does, makes up its
own data and returns the file it writes. They live in the repository
[samples](https://github.com/abap-documents/samples), which is installed with abapGit after the
libraries it uses - see [Installation](/get-started/). Every sample has a unit test, and the
files it writes are checked in a workflow of that repository.

<!-- generated:start - written by npm run generate:samples, do not edit -->

::: v-pre

The samples at `1daaaed` of [abap-documents/samples](https://github.com/abap-documents/samples/tree/1daaaed78c843c2e5573146c70199af7444c9287).

## A letter

[abap-pdf](/abap-pdf/) - class [`zabapdoc_cl_adoc_smp_letter`](https://github.com/abap-documents/samples/blob/1daaaed78c843c2e5573146c70199af7444c9287/src/zabapdoc_cl_adoc_smp_letter.clas.abap)

Two pages with the address field, the date, the subject, text that wraps and runs on to the next page, the logo in the header and "Page x of y" in the footer.

| Method | Returns | |
| --- | --- | --- |
| `run( )` | `xstring` | The letter as a PDF |

<img src="https://raw.githubusercontent.com/abap-documents/samples/1daaaed78c843c2e5573146c70199af7444c9287/docs/letter.png" alt="The first page of the letter" width="300" />

## A delivery note

[abap-pdf](/abap-pdf/) - class [`zabapdoc_cl_adoc_smp_delivery`](https://github.com/abap-documents/samples/blob/1daaaed78c843c2e5573146c70199af7444c9287/src/zabapdoc_cl_adoc_smp_delivery.clas.abap)

The items as a table that runs over a page break with its header row repeated, the quantities added up per unit, the delivery number as a Code 128.

| Method | Returns | |
| --- | --- | --- |
| `run( )` | `xstring` | The delivery note as a PDF |

<img src="https://raw.githubusercontent.com/abap-documents/samples/1daaaed78c843c2e5573146c70199af7444c9287/docs/delivery.png" alt="The first page of the delivery note" width="300" />

## A pallet label as a PDF

[abap-pdf](/abap-pdf/) - class [`zabapdoc_cl_adoc_smp_pallet`](https://github.com/abap-documents/samples/blob/1daaaed78c843c2e5573146c70199af7444c9287/src/zabapdoc_cl_adoc_smp_pallet.clas.abap)

A page of 105 x 148 mm, every field at a fixed place, the SSCC as a GS1-128 and a Data Matrix.

| Method | Returns | |
| --- | --- | --- |
| `run( )` | `xstring` | The pallet label as a PDF |

<img src="https://raw.githubusercontent.com/abap-documents/samples/1daaaed78c843c2e5573146c70199af7444c9287/docs/pallet.png" alt="The pallet label" width="300" />

## An invoice as XML

[abap-einvoice](/abap-einvoice/) - class [`zabapdoc_cl_adoc_smp_einv`](https://github.com/abap-documents/samples/blob/1daaaed78c843c2e5573146c70199af7444c9287/src/zabapdoc_cl_adoc_smp_einv.clas.abap)

The order as an invoice of EN 16931, its amounts calculated from quantities and prices, written as an XRechnung: `run( )` in the syntax CII, `ubl( )` in UBL. An XML file has no page to show; the KoSIT validator with the configuration of XRechnung accepts both files in the workflow - valid for that validator, which is no assurance that an invoice meets the law.

| Method | Returns | |
| --- | --- | --- |
| `run( )` | `xstring` | The invoice as XML: XRechnung, CII |
| `ubl( )` | `xstring` | The same invoice as XML: XRechnung, UBL |
| `invoice( )` | `zabapdoc_cl_adoc_einv=>ty_s_invoice` | The invoice as data, with its amounts - for the samples that print it |

## An invoice as a ZUGFeRD file

[abap-pdf](/abap-pdf/), [abap-einvoice](/abap-einvoice/) - class [`zabapdoc_cl_adoc_smp_zugferd`](https://github.com/abap-documents/samples/blob/1daaaed78c843c2e5573146c70199af7444c9287/src/zabapdoc_cl_adoc_smp_zugferd.clas.abap)

The same invoice printed as a PDF a person reads, in the font built into abap-pdf, with the XML embedded by `attach_invoice( )` (profile EN 16931); the file is a PDF/A-3, and page and XML take their amounts from the same data. Mustang accepts it as a whole in the workflow - valid for Mustang, no assurance that an invoice meets the law.

| Method | Returns | |
| --- | --- | --- |
| `run( )` | `xstring` | The invoice as a PDF/A-3 with its XML inside |

<img src="https://raw.githubusercontent.com/abap-documents/samples/1daaaed78c843c2e5573146c70199af7444c9287/docs/zugferd.png" alt="The first page of the ZUGFeRD invoice" width="300" />

## A received invoice

[abap-einvoice](/abap-einvoice/) - class [`zabapdoc_cl_adoc_smp_einv_in`](https://github.com/abap-documents/samples/blob/1daaaed78c843c2e5573146c70199af7444c9287/src/zabapdoc_cl_adoc_smp_einv_in.clas.abap)

An XML read back into data and checked against the rules of EN 16931 and XRechnung; `run( )` returns what was read and one text per finding, and `run( with_error = abap_true )` shows the finding of an amount due that is a cent too high. It returns texts, not a file.

| Method | Returns | |
| --- | --- | --- |
| `run( )` | `string_table` | What was read from the received file, and its findings |

## An order confirmation from a Word template

[abap-docx](/abap-docx/) - class [`zabapdoc_cl_adoc_smp_docx`](https://github.com/abap-documents/samples/blob/1daaaed78c843c2e5573146c70199af7444c9287/src/zabapdoc_cl_adoc_smp_docx.clas.abap)

`template( )` builds the template with `create( )`: the address as `{NAME}` and its neighbours, the date as `{DATE:date}`, a table row between `{#T_ITEMS}` and `{/T_ITEMS}`, a note between `{?NOTE}` and `{/NOTE}`. `run( )` fills it with the order - one row per item. The picture is the first page as LibreOffice lays the document out.

| Method | Returns | |
| --- | --- | --- |
| `run( )` | `xstring` | The order confirmation: the template filled with the order |
| `template( )` | `xstring` | The template with its placeholders |
| `order( )` | `ty_s_order` | The order of smp_data as the template names it |

<img src="https://raw.githubusercontent.com/abap-documents/samples/1daaaed78c843c2e5573146c70199af7444c9287/docs/docx.png" alt="The first page of the order confirmation" width="300" />

## A shipping label for a label printer

[abap-label](/abap-label/) - class [`zabapdoc_cl_adoc_smp_label`](https://github.com/abap-documents/samples/blob/1daaaed78c843c2e5573146c70199af7444c9287/src/zabapdoc_cl_adoc_smp_label.clas.abap)

100 x 150 mm for a printer of 8 dots per millimetre: `run( )` returns the program for the printer, `preview( )` the same label as SVG. The picture is the preview, which is for the layout - not a proof of print.

| Method | Returns | |
| --- | --- | --- |
| `run( )` | `string` | The program for the printer |
| `preview( )` | `string` | The same label as SVG |

<img src="https://raw.githubusercontent.com/abap-documents/samples/1daaaed78c843c2e5573146c70199af7444c9287/docs/label-preview.png" alt="The preview of the shipping label" width="300" />

## A report with a chart

[abap-chart](/abap-chart/), [abap-pdf](/abap-pdf/) - class [`zabapdoc_cl_adoc_smp_chart`](https://github.com/abap-documents/samples/blob/1daaaed78c843c2e5573146c70199af7444c9287/src/zabapdoc_cl_adoc_smp_chart.clas.abap)

The revenue per quarter of two companies as a grouped bar chart and as the table it is drawn from, on one page of a PDF; `svg( )` returns the chart alone.

| Method | Returns | |
| --- | --- | --- |
| `run( )` | `xstring` | The report as a PDF |
| `svg( )` | `string` | The chart as SVG |

<img src="https://raw.githubusercontent.com/abap-documents/samples/1daaaed78c843c2e5573146c70199af7444c9287/docs/chart.png" alt="The page of the report" width="300" />

:::

<!-- generated:end -->
