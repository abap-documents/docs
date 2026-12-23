# Document archive

Save an exact package in the [local archive](https://abap-documents.github.io/app-document-archive/). Store the next version under the same ID. Review and approve it separately.

## Check state changes

Use the [archive transition method](/reference/abap-document-archive/zabapdoc_cl_adoc_archive) to check a proposed action. An initial result rejects the change. Approve a draft before issuing it. Issue again to record a repeat output. Cancel an approved or issued revision to stop further output.

## Keep evidence

Export the original bytes and the audit log. The browser stores revisions locally. The Python example uses SQLite. Neither example verifies operator identity or guarantees legal retention. Use only synthetic data. Review simulated receipts in [Output Manager](https://abap-documents.github.io/app-output-manager/).
