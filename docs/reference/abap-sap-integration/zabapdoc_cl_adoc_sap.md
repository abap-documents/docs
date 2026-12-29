# zabapdoc_cl_adoc_sap

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-sap-integration](/abap-sap-integration/) at `38ede18` - source: [zabapdoc_cl_adoc_sap.clas.abap](https://github.com/abap-documents/abap-sap-integration/blob/38ede18dcd096202d40a9b226baa75019eedbe95/src/zabapdoc_cl_adoc_sap.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`from_api`](#from-api) | Map the billing items of an OData projection. |
| [`from_vbrp`](#from-vbrp) | Map rows with the fields of VBRP. |
| [`from_billing`](#from-billing) | Read the billing document of the header number through a reader and map it. |
| [`map`](#map) | Map positions with agreed unit prices and recalculate the totals. |

### from_api

*Static method.* Map the billing items of an OData projection. The header number is the billing document.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `header` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `items` | importing | `ty_api_items` |  |  |
| `units` | importing | `ty_units` |  |  |
| `result` | returning | `ty_result` |  |  |

### from_vbrp

*Static method.* Map rows with the fields of VBRP. The checks are those of from_api.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `header` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `items` | importing | `ty_legacy_items` |  |  |
| `units` | importing | `ty_units` |  |  |
| `stored` | importing | `abap_bool` | `abap_false` | abap_true: the rows are those of the table - netwr has the decimal point shifted for JPY or KWD, and a numeric matnr has leading zeros |
| `result` | returning | `ty_result` |  |  |

### from_billing

*Static method.* Read the billing document of the header number through a reader and map it. The reader returns the amounts as VBRP stores them; they are converted here.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `header` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `reader` | importing | `REF TO zabapdoc_if_adoc_sap_bill` |  |  |
| `units` | importing | `ty_units` |  |  |
| `taxes` | importing | `ty_taxes` |  |  |
| `result` | returning | `ty_result` |  |  |

### map

*Static method.* Map positions with agreed unit prices and recalculate the totals. Check error before using invoice.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `header` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `positions` | importing | `ty_positions` |  |  |
| `result` | returning | `ty_result` |  |  |

:::

<!-- generated:end -->
