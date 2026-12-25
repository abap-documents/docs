# Output queue

Create a subclass and implement `deliver`. A blank return value records acceptance. A message records failure. Use a unique request ID per document and destination. The channels MAIL, PRINT, DOWNLOAD and STORE identify the intended adapter.

Call `enqueue` and check the returned flag. Use `dispatch` to process the queue, then inspect `history`. Retry failed requests only after checking whether the destination already received them. The instance holds up to 1000 requests with 10 MiB of attachments each. Implement storage, recipient authorization, transaction boundaries and duplicate prevention in the target application.

The package also holds `zabapdoc_cl_adoc_archive`, which checks the state change of an archived revision - see [Document archive](../abap-document-archive/). abap-output needs no other library.

[Installation](../get-started/business) · [API](../reference/abap-output/zabapdoc_cl_adoc_output) · [Repository](https://github.com/abap-documents/abap-output)
