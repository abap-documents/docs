# Order documents

Pass an invoice to `zabapdoc_cl_adoc_business=>render`. The renderer recalculates totals and returns one structure. Use `invoice` for the calculated model, `pdf` for the summary, `xml` for the XRechnung output and `word` for the confirmation. The other fields hold HTML, SVG and ZPL strings. The PDF, the Word document and the HTML list the lines, the allowances and charges of the document, the VAT and the rounding; an open amount also shows what is already paid. Render once, then store or deliver each file separately.

[Try the same renderer in Studio](https://abap-documents.github.io/app-document-studio/projects.html). The demo uses sample addresses, account numbers and configurable tax rates. Reconcile amounts and validate the target invoice profile before sending anything.

The package holds four more classes, each with its own page: the [brand profiles](../abap-branding/) in `zabapdoc_cl_adoc_brand`, the [document checks](../abap-document-checks/) in `zabapdoc_cl_adoc_checks`, the [allocation check](../abap-document-flow/) in `zabapdoc_cl_adoc_flow` and the [layout check](../abap-layout/) in `zabapdoc_cl_adoc_layout`. Pull abap-einvoice, abap-pdf, abap-docx, abap-html, abap-label and abap-chart before this package.

[Installation](../get-started/business) · [API](../reference/abap-business-documents/zabapdoc_cl_adoc_business) · [Repository](https://github.com/abap-documents/abap-business-documents)
