# Samples

The samples are small classes to copy from: each shows one thing a library does, makes up its
own data and returns the file it writes. They live in the repository
[samples](https://github.com/abap-documents/samples), which is installed with abapGit after the
libraries it uses - see [Installation](/get-started/). Every sample has a unit test, and the
files it writes are checked in a workflow of that repository.

<!-- generated:start - written by npm run generate:samples, do not edit -->

::: v-pre

The samples at `db0f69d` of [abap-documents/samples](https://github.com/abap-documents/samples/tree/db0f69d6894023528affd271df2224225d775e6b).

## A letter

[abap-pdf](/abap-pdf/) - class [`zabaputil_cl_util_smp_letter`](https://github.com/abap-documents/samples/blob/db0f69d6894023528affd271df2224225d775e6b/src/zabaputil_cl_util_smp_letter.clas.abap)

Two pages with the address field, the date, the subject, text that wraps and runs on to the next page, the logo in the header and "Page x of y" in the footer.

| Method | Returns |
| --- | --- |
| `run( )` | `xstring` |

<img src="https://raw.githubusercontent.com/abap-documents/samples/db0f69d6894023528affd271df2224225d775e6b/docs/letter.png" alt="The first page of the letter" width="300" />

## A delivery note

[abap-pdf](/abap-pdf/) - class [`zabaputil_cl_util_smp_delivery`](https://github.com/abap-documents/samples/blob/db0f69d6894023528affd271df2224225d775e6b/src/zabaputil_cl_util_smp_delivery.clas.abap)

The items as a table that runs over a page break with its header row repeated, the quantities added up, the delivery number as a Code 128.

| Method | Returns |
| --- | --- |
| `run( )` | `xstring` |

<img src="https://raw.githubusercontent.com/abap-documents/samples/db0f69d6894023528affd271df2224225d775e6b/docs/delivery.png" alt="The first page of the delivery note" width="300" />

## A pallet label as a PDF

[abap-pdf](/abap-pdf/) - class [`zabaputil_cl_util_smp_pallet`](https://github.com/abap-documents/samples/blob/db0f69d6894023528affd271df2224225d775e6b/src/zabaputil_cl_util_smp_pallet.clas.abap)

A page of 105 x 148 mm, every field at a fixed place, the SSCC as a GS1-128 and a Data Matrix.

| Method | Returns |
| --- | --- |
| `run( )` | `xstring` |

<img src="https://raw.githubusercontent.com/abap-documents/samples/db0f69d6894023528affd271df2224225d775e6b/docs/pallet.png" alt="The pallet label" width="300" />

## An invoice as XML

[abap-einvoice](/abap-einvoice/) - class [`zabaputil_cl_util_smp_einv`](https://github.com/abap-documents/samples/blob/db0f69d6894023528affd271df2224225d775e6b/src/zabaputil_cl_util_smp_einv.clas.abap)

The order as an invoice of EN 16931, its amounts calculated from quantities and prices, written as an XRechnung: `run( )` in the syntax CII, `ubl( )` in UBL. An XML file has no page to show; the KoSIT validator with the configuration of XRechnung accepts both files in the workflow - valid for that validator, which is no assurance that an invoice meets the law.

| Method | Returns | |
| --- | --- | --- |
| `run( )` | `xstring` | The invoice as XML: XRechnung, CII |
| `ubl( )` | `xstring` | The same invoice as XML: XRechnung, UBL |
| `invoice( )` | `zabaputil_cl_util_einv=>ty_s_invoice` | The invoice as data, with its amounts - for the samples that print it |

## A received invoice

[abap-einvoice](/abap-einvoice/) - class [`zabaputil_cl_util_smp_einv_in`](https://github.com/abap-documents/samples/blob/db0f69d6894023528affd271df2224225d775e6b/src/zabaputil_cl_util_smp_einv_in.clas.abap)

An XML read back into data and checked against the rules of EN 16931 and XRechnung; `run( )` returns what was read and one text per finding, and `run( with_error = abap_true )` shows the finding of an amount due that is a cent too high. It returns texts, not a file.

| Method | Returns |
| --- | --- |
| `run( )` | `string_table` |

## A shipping label for a label printer

[abap-label](/abap-label/) - class [`zabaputil_cl_util_smp_label`](https://github.com/abap-documents/samples/blob/db0f69d6894023528affd271df2224225d775e6b/src/zabaputil_cl_util_smp_label.clas.abap)

100 x 150 mm for a printer of 8 dots per millimetre: `run( )` returns the program for the printer, `preview( )` the same label as SVG. The picture is the preview, which is for the layout - not a proof of print.

| Method | Returns | |
| --- | --- | --- |
| `run( )` | `string` | The program for the printer |
| `preview( )` | `string` | The same label as SVG |

<img src="https://raw.githubusercontent.com/abap-documents/samples/db0f69d6894023528affd271df2224225d775e6b/docs/label-preview.png" alt="The preview of the shipping label" width="300" />

## A report with a chart

[abap-chart](/abap-chart/), [abap-pdf](/abap-pdf/) - class [`zabaputil_cl_util_smp_chart`](https://github.com/abap-documents/samples/blob/db0f69d6894023528affd271df2224225d775e6b/src/zabaputil_cl_util_smp_chart.clas.abap)

The revenue per quarter of two companies as a grouped bar chart and as the table it is drawn from, on one page of a PDF; `svg( )` returns the chart alone.

| Method | Returns | |
| --- | --- | --- |
| `run( )` | `xstring` | The report as a PDF |
| `svg( )` | `string` | The chart as SVG |

<img src="https://raw.githubusercontent.com/abap-documents/samples/db0f69d6894023528affd271df2224225d775e6b/docs/chart.png" alt="The page of the report" width="300" />

:::

<!-- generated:end -->
