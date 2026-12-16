# zabaputil_cl_util_einv_cii

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-einvoice](/abap-einvoice/) at `5019fbd` - source: [zabaputil_cl_util_einv_cii.clas.abap](https://github.com/abap-documents/abap-einvoice/blob/5019fbd9b2b062fdf9cada01e8c08b425055d568/src/zabaputil_cl_util_einv_cii.clas.abap)

&lt;p class="shorttext synchronized"&gt;einvoice - UN/CEFACT CII&lt;/p&gt; The invoice of zabaputil_cl_util_einv as UN/CEFACT Cross Industry Invoice (D16B, the syntax EN 16931 binds): write( ) makes the XML of the model.

## Methods

| Method | |
| --- | --- |
| [`write`](#write) | The invoice as CII XML. |
| [`guideline_id`](#guideline-id) | The specification identifier (BT-24) a profile writes |
| [`read`](#read) | The invoice of a CII document. |
| [`skipped`](#skipped) | What the last read( ) left out: the path of each element the model has no place for (local names from the root, separated by /), and of each value that could not be read (a number or a date that is none) with its text behind a blank |
| [`findings`](#findings) | What the last read( ) found that the model cannot hold: an amount written with more than 2 decimals, under its rule BR-DEC-n; the path is that of the element in the XML |

### write

*Static method.* The invoice as CII XML. Empty optional fields write no element; amounts are written with 2 decimals and a dot, quantities, prices and rates without trailing zeros, dates in the format 102 (YYYYMMDD). The profile XRECHNUNG writes business_process_xrechnung as BT-23 when the invoice has no business process: XRechnung asks for one.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabaputil_cl_util_einv=>ty_s_invoice` |  | the invoice; an empty type code is written as 380 |
| `profile` | importing | `clike` |  | zabaputil_cl_util_einv=&amp;gt;profiles-en16931 or -xrechnung |
| `result` | returning | `xstring` |  | the XML, UTF-8 |

### guideline_id

*Static method.* The specification identifier (BT-24) a profile writes

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `profile` | importing | `clike` |  | zabaputil_cl_util_einv=&amp;gt;profiles-en16931 or -xrechnung |
| `result` | returning | `string` |  | the identifier |

### read

*Static method.* The invoice of a CII document. The elements are recognized by their local names: the namespace prefixes may be any. An element the model has no place for is left out, with everything inside it; skipped( ) lists them.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `xml` | importing | `xstring` |  | the XML |
| `result` | returning | `zabaputil_cl_util_einv=>ty_s_invoice` |  | the invoice |

### skipped

*Static method.* What the last read( ) left out: the path of each element the model has no place for (local names from the root, separated by /), and of each value that could not be read (a number or a date that is none) with its text behind a blank

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string_table` |  | the paths, in the order of the document |

### findings

*Static method.* What the last read( ) found that the model cannot hold: an amount written with more than 2 decimals, under its rule BR-DEC-n; the path is that of the element in the XML

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `zabaputil_cl_util_einv=>ty_t_finding` |  | the findings, in the order of the document |

:::

<!-- generated:end -->
