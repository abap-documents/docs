# zabapdoc_cl_adoc_sap

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-sap-integration](/abap-sap-integration/) at `d0e0c1e` - source: [zabapdoc_cl_adoc_sap.clas.abap](https://github.com/abap-documents/abap-sap-integration/blob/d0e0c1e9623790aa7262ed13e5c560edbf2d767d/src/zabapdoc_cl_adoc_sap.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`from_api`](#from-api) |  |
| [`from_vbrp`](#from-vbrp) |  |
| [`from_billing`](#from-billing) |  |
| [`map`](#map) |  |

### from_api

*Static method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `header` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `items` | importing | `ty_api_items` |  |  |
| `units` | importing | `ty_units` |  |  |
| `result` | returning | `ty_result` |  |  |

### from_vbrp

*Static method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `header` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `items` | importing | `ty_legacy_items` |  |  |
| `units` | importing | `ty_units` |  |  |
| `result` | returning | `ty_result` |  |  |

### from_billing

*Static method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `header` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `reader` | importing | `REF TO zabapdoc_if_adoc_sap_bill` |  |  |
| `units` | importing | `ty_units` |  |  |
| `taxes` | importing | `ty_taxes` |  |  |
| `result` | returning | `ty_result` |  |  |

### map

*Static method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `header` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `positions` | importing | `ty_positions` |  |  |
| `result` | returning | `ty_result` |  |  |

:::

<!-- generated:end -->
