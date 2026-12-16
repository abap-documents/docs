# zabaputil_cl_util_einv_rule

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-einvoice](/abap-einvoice/) at `9bbeaff` - source: [zabaputil_cl_util_einv_rule.clas.abap](https://github.com/abap-documents/abap-einvoice/blob/9bbeaffb580f4a7d8c6c8b6e9fd319901338849c/src/zabaputil_cl_util_einv_rule.clas.abap)

&lt;p class="shorttext synchronized"&gt;einvoice - the business rules of EN 16931&lt;/p&gt; The business rules of EN 16931, checked on the model - so they hold for CII and UBL alike. One method per rule, named after it; its ABAP Doc says in one sentence what the rule demands. Code and texts are this repository's own: the rules are written from the standard, the Schematron of CEN is not translated. Rules on the presence of an amount, a quantity, a price or a rate, and on the decimals of an amount, hold by the types of the model - a number of the model is never missing and an amount has 2 decimals. AGENTS.md lists them.

## Methods

| Method | |
| --- | --- |
| [`check`](#check) | The rules of EN 16931 the invoice breaks |

### check

*Static method.* The rules of EN 16931 the invoice breaks

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabaputil_cl_util_einv=>ty_s_invoice` |  | the invoice |
| `result` | returning | `zabaputil_cl_util_einv=>ty_t_finding` |  | one finding per rule and place that is broken; empty when none is |

:::

<!-- generated:end -->
