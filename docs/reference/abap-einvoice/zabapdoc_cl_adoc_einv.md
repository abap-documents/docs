# zabapdoc_cl_adoc_einv

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-einvoice](/abap-einvoice/) at `7a7e9f7` - source: [zabapdoc_cl_adoc_einv.clas.abap](https://github.com/abap-documents/abap-einvoice/blob/7a7e9f77cb7de1fb05c9c5b2bef984bfc271e27f/src/zabapdoc_cl_adoc_einv.clas.abap)

&lt;p class="shorttext synchronized"&gt;einvoice - write, read and validate&lt;/p&gt; The facade of the e-invoice classes and the types of the model: the invoice of EN 16931 as ABAP data. Every field is named after what it is; its ABAP Doc names the business term (BT-n) or business group (BG-n) it holds, so that a rule and a mapping can be traced. AGENTS.md lists every business term with its field.

## Methods

| Method | |
| --- | --- |
| [`compare`](#compare) | Compare two invoices by business line ID. |
| [`write`](#write) | The invoice as XML |
| [`calculate`](#calculate) | The amounts of an invoice from its quantities, prices, allowances and charges: the line net amounts (BT-131), the VAT breakdown (BG-23) and the document totals (BT-106 to BT-110, BT-112, BT-115). |
| [`read`](#read) | The invoice of an XML document; the syntax is told by the root element: CrossIndustryInvoice is CII, Invoice or CreditNote is UBL |
| [`validate`](#validate) | What is wrong with an e-invoice: the XML is read (CII or UBL), then the rules the profile asks for are checked - see validate_invoice( ), but nothing is filled: a document without a specification identifier (BT-24) breaks BR-01. |
| [`validate_invoice`](#validate-invoice) | What is wrong with an invoice as data: the rules the profile asks for. |

### compare

*Static method.* Compare two invoices by business line ID. Local checks, not profile rule identifiers. The texts of the findings are English.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `expected` | importing | `ty_s_invoice` |  |  |
| `actual` | importing | `ty_s_invoice` |  |  |
| `result` | returning | `ty_t_finding` |  |  |

### write

*Static method.* The invoice as XML

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `ty_s_invoice` |  | the invoice |
| `syntax` | importing | `clike` | `` `CII` `` | syntaxes-cii or syntaxes-ubl |
| `profile` | importing | `clike` |  | a constant of profiles; MINIMUM, BASIC WL, BASIC and EXTENDED in CII only. MINIMUM, BASIC WL and BASIC leave out what they have no place for - left_out( ) of zabapdoc_cl_adoc_einv_cii lists it |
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
| `result` | returning | `ty_s_invoice` |  | the invoice; skipped( ) of zabapdoc_cl_adoc_einv_cii or _ubl lists what the model has no place for |

### validate

*Static method.* What is wrong with an e-invoice: the XML is read (CII or UBL), then the rules the profile asks for are checked - see validate_invoice( ), but nothing is filled: a document without a specification identifier (BT-24) breaks BR-01. With the findings of reading: an amount with more than 2 decimals (BR-DEC), a number that is missing (BR-12 to BR-48), a value that is no number or no date (XML-SCHEMA, CII-DT-097), a document type under the wrong root of UBL (BR-CL-01). Without a profile it is the one the specification identifier (BT-24) of the document names; EN 16931 for any identifier this repository does not write.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `xml` | importing | `xstring` |  | the XML |
| `profile` | importing | `clike` | optional | a constant of profiles; empty: as BT-24 says |
| `result` | returning | `ty_t_finding` |  | the findings, errors and warnings; empty when the invoice breaks no rule |

### validate_invoice

*Static method.* What is wrong with an invoice as data: the rules the profile asks for. An empty specification identifier (BT-24) is taken as the one of the profile, as write( ) writes it - and then, for XRECHNUNG, an empty business process (BT-23) as well. EN 16931: the rules of EN 16931. XRECHNUNG: those and the rules of XRechnung; BR-CL-21 and BR-CL-23 are warnings, as the validator configuration of XRechnung grades them. BASIC and EXTENDED: the rules of EN 16931. MINIMUM and BASIC WL are no invoices in the sense of EN 16931, its rules are not checked. MINIMUM, BASIC WL and BASIC: a warning NOT-IN-PROFILE for each filled field the profile has no place for - write( ) leaves it out; the text names its XML path.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `ty_s_invoice` |  | the invoice |
| `profile` | importing | `clike` |  | a constant of profiles |
| `result` | returning | `ty_t_finding` |  | the findings, errors and warnings |

:::

<!-- generated:end -->
