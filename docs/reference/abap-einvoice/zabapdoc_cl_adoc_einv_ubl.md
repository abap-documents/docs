# zabapdoc_cl_adoc_einv_ubl

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-einvoice](/abap-einvoice/) at `7a7e9f7` - source: [zabapdoc_cl_adoc_einv_ubl.clas.abap](https://github.com/abap-documents/abap-einvoice/blob/7a7e9f77cb7de1fb05c9c5b2bef984bfc271e27f/src/zabapdoc_cl_adoc_einv_ubl.clas.abap)

&lt;p class="shorttext synchronized"&gt;einvoice - OASIS UBL&lt;/p&gt; The invoice of zabapdoc_cl_adoc_einv as OASIS UBL 2.1, the second syntax EN 16931 binds: write( ) makes an Invoice or a CreditNote of the model, read( ) the model of either.

## Methods

| Method | |
| --- | --- |
| [`write`](#write) | The invoice as UBL XML: an Invoice, or a CreditNote for the type code 381. |
| [`tax_point_code_ubl`](#tax-point-code-ubl) | The value of the time code BT-8 in UBL for its value in CII (the model holds the CII value): 5 - 3, 29 - 35, 72 - 432 |
| [`tax_point_code_cii`](#tax-point-code-cii) | The value of the time code BT-8 in CII for its value in UBL |
| [`read`](#read) | The invoice of a UBL Invoice or CreditNote. |
| [`skipped`](#skipped) | What the last read( ) left out: the path of each element the model has no place for (local names from the root, separated by /), and of each value that could not be read (a number or a date that is none) with its text behind a blank |
| [`findings`](#findings) | What the last read( ) found that the model cannot hold: an amount written with more than 2 decimals, or with white space behind it, under its rule BR-DEC-n; a number that is missing (BR-12 to -15, -22, -24, -26, -31, -36, -41, -43, -45, -46, -48); a text that is no number or no date (XML-SCHEMA); the document type of a credit note in an Invoice, or the other way round (BR-CL-01). |

### write

*Static method.* The invoice as UBL XML: an Invoice, or a CreditNote for the type code 381. The customization identifier (BT-24) is that of the profile, as in CII; the profile XRECHNUNG writes a business process (BT-23) when the invoice has none. Empty optional fields write no element; amounts are written with 2 decimals and their currency, quantities, prices and rates without trailing zeros, dates as YYYY-MM-DD.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  | the invoice; an empty type code is written as 380 |
| `profile` | importing | `clike` |  | zabapdoc_cl_adoc_einv=&amp;gt;profiles-en16931 or -xrechnung; the profiles of ZUGFeRD do not exist in UBL |
| `result` | returning | `xstring` |  | the XML, UTF-8 |

### tax_point_code_ubl

*Static method.* The value of the time code BT-8 in UBL for its value in CII (the model holds the CII value): 5 - 3, 29 - 35, 72 - 432

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `cii` | importing | `string` |  | the code of CII |
| `result` | returning | `string` |  | the code of UBL; the code itself when it is none of the three |

### tax_point_code_cii

*Static method.* The value of the time code BT-8 in CII for its value in UBL

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `ubl` | importing | `string` |  | the code of UBL |
| `result` | returning | `string` |  | the code of CII; the code itself when it is none of the three |

### read

*Static method.* The invoice of a UBL Invoice or CreditNote. The elements are recognized by their local names: the namespace prefixes may be any. An element the model has no place for is left out, with everything inside it; skipped( ) lists them.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `xml` | importing | `xstring` |  | the XML |
| `result` | returning | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  | the invoice |

### skipped

*Static method.* What the last read( ) left out: the path of each element the model has no place for (local names from the root, separated by /), and of each value that could not be read (a number or a date that is none) with its text behind a blank

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string_table` |  | the paths, in the order of the document |

### findings

*Static method.* What the last read( ) found that the model cannot hold: an amount written with more than 2 decimals, or with white space behind it, under its rule BR-DEC-n; a number that is missing (BR-12 to -15, -22, -24, -26, -31, -36, -41, -43, -45, -46, -48); a text that is no number or no date (XML-SCHEMA); the document type of a credit note in an Invoice, or the other way round (BR-CL-01). The path is that of the element in the XML

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `zabapdoc_cl_adoc_einv=>ty_t_finding` |  | the findings, in the order of the document |

:::

<!-- generated:end -->
