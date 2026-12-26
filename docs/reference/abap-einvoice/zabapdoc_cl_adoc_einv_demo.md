# zabapdoc_cl_adoc_einv_demo

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-einvoice](/abap-einvoice/) at `7a7e9f7` - source: [zabapdoc_cl_adoc_einv_demo.clas.abap](https://github.com/abap-documents/abap-einvoice/blob/7a7e9f77cb7de1fb05c9c5b2bef984bfc271e27f/src/zabapdoc_cl_adoc_einv_demo.clas.abap)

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
