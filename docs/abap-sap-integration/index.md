# SAP data mapping

Call `zabapdoc_cl_adoc_sap=>map` with a header and normalized positions. Provide the order reference, ISO currency, ISO unit, per-unit net price and tax category. Map the source unit and price basis before the call. A reference or currency mismatch, missing required data or repeated position ID rejects the batch.

Check the returned error field before using the invoice. The mapper performs no database reads. Apply source authorizations and select released data sources in the calling application. Compare totals against the source before rendering.

[Installation](../get-started/business) · [API](../reference/abap-sap-integration/zabapdoc_cl_adoc_sap) · [Repository](https://github.com/abap-documents/abap-sap-integration)
