# zabapdoc_cl_adoc_einv_cii

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-einvoice](/abap-einvoice/) at `7a7e9f7` - source: [zabapdoc_cl_adoc_einv_cii.clas.abap](https://github.com/abap-documents/abap-einvoice/blob/7a7e9f77cb7de1fb05c9c5b2bef984bfc271e27f/src/zabapdoc_cl_adoc_einv_cii.clas.abap)

&lt;p class="shorttext synchronized"&gt;einvoice - UN/CEFACT CII&lt;/p&gt; The invoice of zabapdoc_cl_adoc_einv as UN/CEFACT Cross Industry Invoice (D16B, the syntax EN 16931 binds): write( ) makes the XML of the model, read( ) the model of the XML.

## Methods

| Method | |
| --- | --- |
| [`write`](#write) | The invoice as CII XML. |
| [`left_out`](#left-out) | What write( ) leaves out of the invoice for the profile: the path of every element the profile has no place for (local names from below the root, separated by /), each once, in the order of the document. |
| [`guideline_id`](#guideline-id) | The specification identifier (BT-24) a profile writes |
| [`read`](#read) | The invoice of a CII document. |
| [`skipped`](#skipped) | What the last read( ) left out: the path of each element the model has no place for (local names from the root, separated by /), and of each value that could not be read (a number or a date that is none) with its text behind a blank |
| [`findings`](#findings) | What the last read( ) found that the model cannot hold: an amount written with more than 2 decimals, or with white space behind it, under its rule BR-DEC-n; a number that is missing (BR-12 to -15, -22, -24, -26, -31, -36, -41, -43, -45, -46, -48); a text that is no number (XML-SCHEMA) or no date (CII-DT-097). |

### write

*Static method.* The invoice as CII XML. Empty optional fields write no element; amounts are written with 2 decimals and a dot, quantities, prices and rates without trailing zeros, dates in the format 102 (YYYYMMDD). The profile XRECHNUNG writes business_process_xrechnung as BT-23 when the invoice has no business process: XRechnung asks for one. The profiles MINIMUM, BASIC WL and BASIC carry a part of the model only: what they have no place for is left out - left_out( ) lists it. EN 16931 and XRECHNUNG carry one preceding invoice (BG-3), the first one. EXTENDED writes all the model holds; the fields EXTENDED adds beyond EN 16931 are not in the model.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  | the invoice; an empty type code is written as 380 |
| `profile` | importing | `clike` |  | a constant of zabapdoc_cl_adoc_einv=&amp;gt;profiles |
| `result` | returning | `xstring` |  | the XML, UTF-8 |

### left_out

*Static method.* What write( ) leaves out of the invoice for the profile: the path of every element the profile has no place for (local names from below the root, separated by /), each once, in the order of the document. For EN 16931 and XRECHNUNG only the second and every further preceding invoice (BG-3), as InvoiceReferencedDocument[2]: their CII holds one, UBL holds all of them. Empty for EXTENDED.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  | the invoice |
| `profile` | importing | `clike` |  | a constant of zabapdoc_cl_adoc_einv=&amp;gt;profiles |
| `result` | returning | `string_table` |  | the paths |

### guideline_id

*Static method.* The specification identifier (BT-24) a profile writes

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `profile` | importing | `clike` |  | a constant of zabapdoc_cl_adoc_einv=&amp;gt;profiles |
| `result` | returning | `string` |  | the identifier |

### read

*Static method.* The invoice of a CII document. The elements are recognized by their local names: the namespace prefixes may be any. An element the model has no place for is left out, with everything inside it; skipped( ) lists them.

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

*Static method.* What the last read( ) found that the model cannot hold: an amount written with more than 2 decimals, or with white space behind it, under its rule BR-DEC-n; a number that is missing (BR-12 to -15, -22, -24, -26, -31, -36, -41, -43, -45, -46, -48); a text that is no number (XML-SCHEMA) or no date (CII-DT-097). The path is that of the element in the XML

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `zabapdoc_cl_adoc_einv=>ty_t_finding` |  | the findings, in the order of the document |

:::

<!-- generated:end -->
