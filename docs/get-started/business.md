# Installation and data flow

For one format, install just its library. For a multi-format order use the [release table](./releases) and the [interactive selector](https://abap-documents.github.io/#install).

## Install in order

1. Install abap-einvoice, abap-pdf, abap-docx, abap-html, abap-label and abap-chart with abapGit. Give each its own package and use the same release family throughout.
2. Install [abap-business-documents](https://github.com/abap-documents/abap-business-documents). Call `zabapdoc_cl_adoc_business=>render` with the invoice structure. Start with `zabapdoc_cl_adoc_einv_demo=>invoice` for synthetic examples. The renderer recalculates line amounts and totals. It returns XML, a summary PDF, a Word confirmation, HTML, ZPL and an SVG chart. A summary PDF does not contain invoice XML. The package also holds the [brand profiles](../abap-branding/), the [document checks](../abap-document-checks/), the [allocation check](../abap-document-flow/) and the [layout check](../abap-layout/).
3. For an SAP source, optionally install [abap-sap-integration](https://github.com/abap-documents/abap-sap-integration). Supply authorized rows and a header. Convert price units and currencies upstream. Reject duplicate item numbers and reconcile tax totals with the source before rendering.
4. For delivery, optionally install [abap-output](https://github.com/abap-documents/abap-output). Implement the destination in your environment. Keep durable request IDs, access checks and transaction control there. Queue state is in memory. An accepted job still needs delivery confirmation. The package also holds the [state check of the archive](../abap-document-archive/).
5. For approved texts, optionally install [abap-textblocks](https://github.com/abap-documents/abap-textblocks). It needs no other library and holds the [template selection](../abap-templates/).
6. For [apps](./apps) follow each README for abap2UI5 dependencies. Browser tools need no SAP installation.

This is the order on `main` and `702`. There abap-branding, abap-document-checks, abap-document-flow, abap-layout, abap-templates and abap-document-archive are no longer installed: their classes are part of the packages above. Uninstall their packages before you pull, so that each class belongs to one package only. The release tags are older and still need them - see [Merged libraries](./releases#merged-libraries).

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Missing method or type | Match the dependency revisions and activate dependencies first. Do not mix 702 with main. |
| Editor opens its example | Save and reopen the project. Allow session storage and stay on the same origin and tab. |
| No automatic amount | Use a trusted text PDF with one labeled amount due. Compare the currency manually. |
| Different print size | Verify millimeters and dots per millimeter. Print a sample and scan its codes before use. |
| Unexpected tax | Check price basis, allowances, rounding and the source currency. The Studio starts at 19% and accepts a rate for each item. |

## Verification

[Integration tests](https://github.com/abap-documents/integration-tests) track combined syntax, package collisions and sample output. Compare timings on the same runner. Transpiled timings cannot predict SAP performance. No SAP activation, printer compatibility or formal invoice conformance is claimed.

[Report an issue or discuss a use case](https://github.com/abap-documents/.github/discussions) with anonymized sample data and exact versions.

## Upgrade a project

Keep a project export and the previous tag set together. Install the [matched revisions](./releases) in dependency order. Existing render calls still work. Pass the normalized invoice to `packing_slip` for a price-free PDF or the render result to `print_set` for both pages. Compare totals, quantities, units and page text against your saved fixture before switching destinations. To roll back, restore the previous tags together and reconcile any pending delivery IDs before replay.

Studio can keep selected editor fields alongside project revisions. Use **Return snapshot to Studio**, save the revision and reopen it in the same browser. File uploads stay in their editor. Regenerate invoice XML from the order. For shared review deploy the [optional team service](https://github.com/abap-documents/app-document-studio/tree/main/team) behind authenticated HTTPS. A second user approves a specific revision.

For delivery, the [optional worker](https://github.com/abap-documents/abap-output/tree/main/worker) persists requests in SQLite. Configure destinations and access before starting it. Resolve ambiguous delivery outcomes with the receiver before retrying.

## From a quotation to a delivery preview

Choose **Quotation** in [Studio](https://abap-documents.github.io/app-document-studio/projects.html?template=quotation-ready). Enter two pumps at 123.45 and 1.5 hours of service at 85. At 19 percent VAT, the order totals 445.54 EUR. Apply a JSON profile from [Brand studio](https://abap-documents.github.io/app-branding-editor/). Save a revision before changing the document type.

1. Select Order confirmation and generate the commercial summary. Save a separate revision for each business event.
2. Select Delivery note to generate a PDF with quantities and no prices. Use the order ZIP for the ZPL label.
3. Select Invoice for all six outputs. Compare the total, check the exported XML in an independent validator and inspect the ZIP. Keep the synthetic bank data out of production.
4. Save the ZIP and use [the local preview worker](https://github.com/abap-documents/abap-output/blob/main/worker/preview.py) with a new folder. It creates an unsent message, local archive and event log. Never open untrusted attachments.

The project ZIP includes example.abap, order.json, checks.json, the selected correspondence template and available outputs. Load order.json to edit the project. Removed snapshot fields and changed order lines appear in the revision comparison. Restore a field to try an earlier value.

## Compose a document in ABAP

Use the invoice adapter for existing applications. Keep the source as the base to preserve additional billing fields.

```abap
DATA(base) = zabapdoc_cl_adoc_einv_demo=>invoice( ).
DATA(doc) = zabapdoc_cl_adoc_business=>from_invoice( base ).
doc-kind = 'INVOICE'.
DATA(files) = zabapdoc_cl_adoc_business=>compose(
  doc = doc base = base brand = zabapdoc_cl_adoc_brand=>theme( `Modern` ) ).
DATA(issues) = zabapdoc_cl_adoc_business=>verify( files ).
```

Use the [template catalog](../abap-templates/) of abap-textblocks to resolve approved plain text for the company, date and language. The [document checks](../abap-document-checks/) of abap-business-documents compare normalized values. Extract those values independently when testing another document. The check on the example above reads back invoice XML.

## Continue a document

Use the successor method to derive an order from a quotation. Pass a new number and check for an initial result before continuing. The reference identifies the predecessor. Review inherited dates and payment data. [Tier prices, remaining deliveries and payments](./apps#tier-prices-remaining-deliveries-and-payments) follows the chain through a partial delivery and a payment demand.

In Studio, the sixth field is a discount per unit. The ABAP example uses the resulting net price. A selected editor snapshot adds a text appendix. Compare extracted files against the current generation before closing the project. Changing the project invalidates that comparison.

## Migrate order references

Use `reference` for the previous document in a chain. Starting with abap-business-documents 0.6, put the customer's purchase order in `buyer_order`. Use `sales_order` for your order confirmation and `shipment` for a dispatch advice. Record previous invoices in `preceding`. Check the generated invoice XML before delivery.

Keep the agreed net price when splitting a shipment. For ten units at 20.00 with a unit discount of 1.00 and a volume discount of 5%, the agreed unit price is 18.05. Five units at 19% tax cost 107.40. Reconcile the last payment with the order total when rounding differs.

Use [Document Compare](https://abap-documents.github.io/app-document-compare/) for a local review. Archive the original package and record approval of that exact revision. See the [archive example](https://github.com/abap-documents/abap-output/blob/main/worker/archive.py) of abap-output for a local simulation.

## Allocate two deliveries

1. Open [Document flow](https://abap-documents.github.io/app-document-studio/flow.html) and choose New sample. Both deliveries have five unbilled units.
2. Select Invoice and enter a new ID. Enter five for each delivery and choose Record. The invoice covers ten units and the outstanding amount is 214.80 EUR.
3. Choose Payment receipt, use another ID and enter 10.00. The remaining balance is 204.80 EUR. Export the ledger before clearing local data.

To import from Studio, use distinct line names and locked unit prices. Create deliveries before invoicing. Choose Save and review flow once. Further postings belong to that local stream. Changes in Studio do not overwrite recorded events. Export the stream separately from the project ZIP.

## Choose a layout

Keep existing ABAP form classes and Adobe imports in the fixed PDF editor. Use Dynamic layout for repeating tables and content that flows across pages. For a table, bind a JSON array and list the row keys separated by vertical bars. Save a layout JSON file to reuse the design. Export the resolved blocks as ABAP for the [layout check](../abap-layout/) of abap-business-documents. Inspect the PDF and Word files separately because page breaks can differ.

## Review and queue a file

Generate a Studio ZIP and choose Archive generated ZIP. Open Archive on the same origin. Check the revision and checksum before approval. Queue output, open Output Manager and simulate failure, retry, send and receipt. No message leaves the browser. The browser database is shared by applications on that origin. Use fictional data only.

For comparison, select a profile and review the extracted text. The PDF overlay highlights pixel differences at preview resolution. Use a currency code with grouped amounts and check unusual separators manually. Text extraction does not establish invoice compliance.
