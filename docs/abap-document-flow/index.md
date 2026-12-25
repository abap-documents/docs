# Document allocations

Use the [document flow sample](https://abap-documents.github.io/app-document-studio/flow.html) to assign multiple deliveries to one invoice. Each line identifies its source document and position.

## Check remaining quantities

Call the [balance method](/reference/abap-business-documents/zabapdoc_cl_adoc_flow) for each source and line. Check the valid flag before using the remainder. For a capacity of five and a previous allocation of three, only two units remain. Reject a duplicate allocation for the same document. Lock and recheck before saving in a shared system.

## Review a return

In the sample, record the physical return and the invoice credit separately. A credit reduces the receivable. It does not reopen the original shipment. Use one ledger per order and currency. Export the event history before clearing browser data.

## What is ABAP and what is JavaScript

The ABAP part is one class with one method. `zabapdoc_cl_adoc_flow=>balance` takes a source document, a line, its capacity and the moves already recorded, and returns the valid flag and the remaining quantity. The class stores nothing and has no method for a return, a credit or a payment.

The class is part of [abap-business-documents](../abap-business-documents/) and is installed with it. On `main` it moved there unchanged from the repository abap-document-flow, so calling code stays as it is. Uninstall a separate abap-document-flow package before you pull abap-business-documents, so that the class belongs to one package only. No release tag holds the class there yet - see [Merged libraries](../get-started/releases#merged-libraries).

The sample is JavaScript and runs in the browser as a page of [Document Studio](https://github.com/abap-documents/app-document-studio). The event history, the returns, the credits and the payment receipts exist only there. abapGit installs none of it, and the ABAP class does not call it.
