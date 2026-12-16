# zabaputil_cl_util_einv

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-einvoice](/abap-einvoice/) at `5019fbd` - source: [zabaputil_cl_util_einv.clas.abap](https://github.com/abap-documents/abap-einvoice/blob/5019fbd9b2b062fdf9cada01e8c08b425055d568/src/zabaputil_cl_util_einv.clas.abap)

&lt;p class="shorttext synchronized"&gt;einvoice - write, read and validate&lt;/p&gt; The facade of the e-invoice classes and the types of the model: the invoice of EN 16931 as ABAP data. Every field is named after what it is; its ABAP Doc names the business term (BT-n) or business group (BG-n) it holds, so that a rule and a mapping can be traced. AGENTS.md lists every business term with its field.

## Methods

| Method | |
| --- | --- |
| [`write`](#write) | The invoice as XML |
| [`calculate`](#calculate) | The amounts of an invoice from its quantities, prices, allowances and charges: the line net amounts (BT-131), the VAT breakdown (BG-23) and the document totals (BT-106 to BT-110, BT-112, BT-115). |
| [`read`](#read) | The invoice of an XML document; the syntax is told by the root element: CrossIndustryInvoice is CII, Invoice or CreditNote is UBL |
| [`validate`](#validate) | What is wrong with an e-invoice: the XML is read (CII or UBL), then the rules the profile asks for are checked - for EN 16931 those of EN 16931, for XRECHNUNG those and the rules of XRechnung. |
| [`validate_invoice`](#validate-invoice) | What is wrong with an invoice as data: the rules the profile asks for. |

### write

*Static method.* The invoice as XML

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `ty_s_invoice` |  | the invoice |
| `syntax` | importing | `clike` | `` `CII` `` | syntaxes-cii or syntaxes-ubl |
| `profile` | importing | `clike` |  | profiles-en16931 or profiles-xrechnung |
| `result` | returning | `xstring` |  | the XML, UTF-8 |

### calculate

*Static method.* The amounts of an invoice from its quantities, prices, allowances and charges: the line net amounts (BT-131), the VAT breakdown (BG-23) and the document totals (BT-106 to BT-110, BT-112, BT-115). Every amount is rounded to 2 decimals, half away from zero. A line takes its net price (BT-146) from the gross price less the discount when it has none; an allowance or a charge with a base amount and a percentage but no amount gets base amount times percentage. The VAT breakdown has one row per VAT category and rate of the lines, allowances and charges, in the order they come first; an exemption reason of a row the invoice had for that category and rate stays. Kept as they are: the paid amount (BT-113), the rounding amount (BT-114) and the VAT total in the VAT accounting currency (BT-111).

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `ty_s_invoice` |  | the invoice |
| `result` | returning | `ty_s_invoice` |  | the invoice with its amounts |

### read

*Static method.* The invoice of an XML document; the syntax is told by the root element: CrossIndustryInvoice is CII, Invoice or CreditNote is UBL

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `xml` | importing | `xstring` |  | the XML |
| `result` | returning | `ty_s_invoice` |  | the invoice; skipped( ) of zabaputil_cl_util_einv_cii or _ubl lists what the model has no place for |

### validate

*Static method.* What is wrong with an e-invoice: the XML is read (CII or UBL), then the rules the profile asks for are checked - for EN 16931 those of EN 16931, for XRECHNUNG those and the rules of XRechnung. With the findings of reading: an amount with more than 2 decimals (BR-DEC). Without a profile it is the one the specification identifier (BT-24) of the document names.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `xml` | importing | `xstring` |  | the XML |
| `profile` | importing | `clike` | optional | profiles-en16931 or profiles-xrechnung; empty: as BT-24 says |
| `result` | returning | `ty_t_finding` |  | the findings, errors and warnings; empty when the invoice breaks no rule |

### validate_invoice

*Static method.* What is wrong with an invoice as data: the rules the profile asks for. An empty specification identifier (BT-24) is taken as the one of the profile, as write( ) writes it. With XRECHNUNG the rules BR-CL-21 and BR-CL-23 are warnings, as the validator configuration of XRechnung grades them.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `ty_s_invoice` |  | the invoice |
| `profile` | importing | `clike` |  | profiles-en16931 or profiles-xrechnung |
| `result` | returning | `ty_t_finding` |  | the findings, errors and warnings |

:::

<!-- generated:end -->
