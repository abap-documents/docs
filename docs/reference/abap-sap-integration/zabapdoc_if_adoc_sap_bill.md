# zabapdoc_if_adoc_sap_bill

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Interface of [abap-sap-integration](/abap-sap-integration/) at `a6280da` - source: [zabapdoc_if_adoc_sap_bill.intf.abap](https://github.com/abap-documents/abap-sap-integration/blob/a6280dacd73af1077b2c8e4ea46cd8d8727ec4ea/src/zabapdoc_if_adoc_sap_bill.intf.abap)

Billing documents (SD): the invoice of an outbound delivery, its reading and its cancellation. A billing document of an outbound delivery is created with BAPI_BILLINGDOC_CREATEMULTIPLE and cancelled with BAPI_BILLINGDOC_CANCEL1; both leave the document flow (VBFA) from the delivery to the invoice (category M) and from the invoice to its cancellation (category N).

## Methods

| Method | |
| --- | --- |
| [`read`](#read) | Reads header and items of a billing document (BAPI_BILLINGDOC_GETDETAIL, the items from VBRP) |

### read

*Instance method.* Reads header and items of a billing document (BAPI_BILLINGDOC_GETDETAIL, the items from VBRP)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `iv_vbeln` | importing | `clike` |  |  |
| `es_vbrk` | exporting | `ty_s_vbrk` |  | the header |
| `et_vbrp` | exporting | `ty_t_vbrp` |  | the items |
| `ev_is_error` | exporting | `abap_bool` |  |  |
| `et_bapiret` | exporting | `bapirettab` |  |  |

:::

<!-- generated:end -->
