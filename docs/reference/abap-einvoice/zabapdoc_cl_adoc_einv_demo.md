# zabapdoc_cl_adoc_einv_demo

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-einvoice](/abap-einvoice/) at `b1ec742` - source: [zabapdoc_cl_adoc_einv_demo.clas.abap](https://github.com/abap-documents/abap-einvoice/blob/b1ec7424f8645513ccf466810c497937ca870951/src/zabapdoc_cl_adoc_einv_demo.clas.abap)

&lt;p class="shorttext synchronized"&gt;einvoice - a sample invoice&lt;/p&gt; A sample invoice to try the classes with - see invoice( )

## Methods

| Method | |
| --- | --- |
| [`invoice`](#invoice) | A complete invoice to try the classes with: seller and buyer with address, contact and electronic address, an order reference, a delivery date, three lines at 19 % and 7 %, a discount and a freight charge on the document, a SEPA credit transfer and payment terms. |

### invoice

*Static method.* A complete invoice to try the classes with: seller and buyer with address, contact and electronic address, an order reference, a delivery date, three lines at 19 % and 7 %, a discount and a freight charge on the document, a SEPA credit transfer and payment terms. The amounts are those of calculate( ). It breaks no rule of EN 16931 or of XRechnung, so write( ) makes a valid file of it in every profile. The data is made up.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  | the invoice |

:::

<!-- generated:end -->
