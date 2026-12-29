# Document archive

Save an exact package in the [local archive](https://abap-documents.github.io/app-document-archive/). Store the next version under the same ID. Review and approve it separately.

## Check state changes

Use the [archive transition method](/reference/abap-output/zabapdoc_cl_adoc_archive) to check a proposed action. An initial result rejects the change. Approve a draft before issuing it. Issue again to record a repeat output. Cancel an approved or issued revision to stop further output.

`zabapdoc_cl_adoc_archive` is part of [abap-output](../abap-output/) and is installed with it. On `main` the class moved there unchanged from the repository abap-document-archive, so calling code stays as it is. Uninstall a separate abap-document-archive package before you pull abap-output, so that the class belongs to one package only. No release tag holds the class there yet - see [Merged libraries](../get-started/releases#merged-libraries). The class holds no data: versions, retention and the event history are kept by the caller.

## Keep evidence

Export the original bytes and the audit log. The browser stores revisions locally. The [Python example](https://github.com/abap-documents/abap-output/blob/main/worker/archive.py) uses SQLite and is in the folder `worker` of abap-output. Neither example verifies operator identity or guarantees legal retention. Use only synthetic data. Review simulated receipts in [Output Manager](https://abap-documents.github.io/app-document-archive/output-manager/).
