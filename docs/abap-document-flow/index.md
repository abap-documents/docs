# Document allocations

Use the [document flow sample](https://abap-documents.github.io/app-document-studio/flow.html) to assign multiple deliveries to one invoice. Each line identifies its source document and position.

## Check remaining quantities

Call the [balance method](/reference/abap-document-flow/zabapdoc_cl_adoc_flow) for each source and line. Check the valid flag before using the remainder. For a capacity of five and a previous allocation of three, only two units remain. Reject a duplicate allocation for the same document. Lock and recheck before saving in a shared system.

## Review a return

Record the physical return and the invoice credit separately. A credit reduces the receivable. It does not reopen the original shipment. Use one ledger per order and currency. Export the event history before clearing browser data.
