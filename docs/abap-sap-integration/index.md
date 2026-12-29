# SAP data mapping

Call `zabapdoc_cl_adoc_sap=>map` with a header and normalized positions. Provide the order reference, ISO currency, ISO unit, per-unit net price and tax category. Map the source unit and price basis before the call. A reference or currency mismatch, missing required data or repeated position ID rejects the batch.

Check the returned error field before using the invoice. The mapper performs no database reads. Apply source authorizations and select released data sources in the calling application. Compare totals against the source before rendering.

## A billing document

`from_billing` reads a billing document through a reader you pass, an object that implements `zabapdoc_if_adoc_sap_bill`, and maps its items. The class itself reads no table. Pass the invoice code of each sales unit in `units`, and the tax category and rate of each item in `taxes`: the billing items carry neither.

It rejects a pro forma invoice, a cancelled document, one that cancels another one, items that do not add up to the net amount of the header, an item of another document, and a credit memo under a header whose type is not 381 or 261. The reader returns the net amounts as VBRP stores them. SAP stores every currency with two decimals, so 1000 JPY stand in the table as 10.00; `from_billing` converts them with the decimals the system holds for the currency. Do not convert in the reader. `from_vbrp` takes the amounts as they are, unless you pass `stored = abap_true`. The conversion has not run on an SAP system yet. The VAT amount is calculated with two decimals in every currency: compare it with the billing document.

When a price per unit does not give the net amount of the item back, the line gets the price of 10, 100, 1000 or 10000 units, or of the whole quantity, with that quantity as its price base quantity. `price_base` of a position names it for a price agreed per 100 pieces.

[Installation](../get-started/business) · [API](../reference/abap-sap-integration/zabapdoc_cl_adoc_sap) · [Repository](https://github.com/abap-documents/abap-sap-integration)
