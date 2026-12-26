# SAP data mapping

Call `zabapdoc_cl_adoc_sap=>map` with a header and normalized positions. Provide the order reference, ISO currency, ISO unit, per-unit net price and tax category. Map the source unit and price basis before the call. A reference or currency mismatch, missing required data or repeated position ID rejects the batch.

Check the returned error field before using the invoice. The mapper performs no database reads. Apply source authorizations and select released data sources in the calling application. Compare totals against the source before rendering.

## A billing document

`from_billing` reads a billing document through a reader you pass, an object that implements `zabapdoc_if_adoc_sap_bill`, and maps its items. The class itself reads no table. Pass the invoice code of each sales unit in `units`, and the tax category and rate of each item in `taxes`: the billing items carry neither.

It rejects a cancelled document, one that cancels another one, an item of another document, and a credit memo under a header whose type is not 381 or 261. SAP stores the amounts of a currency without two decimals, such as JPY, with a shifted decimal point: convert them in the reader.

[Installation](../get-started/business) · [API](../reference/abap-sap-integration/zabapdoc_cl_adoc_sap) · [Repository](https://github.com/abap-documents/abap-sap-integration)
