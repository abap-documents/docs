# Document checks

Compare records extracted from priced documents against a reference.

```abap
DATA expected TYPE zabapdoc_cl_adoc_checks=>ty_record.
expected = VALUE #( number = `42` net = 100 tax = 19 gross = 119
                    currency = `EUR` positions = 1 ).
DATA(actual) = expected.
actual-format = 'PDF'.
actual-gross = 120.
actual-bytes = 2048.
DATA(issues) = zabapdoc_cl_adoc_checks=>compare(
  reference = expected documents = VALUE #( ( actual ) ) ).
```

The discrepancy produces a TOTALS error. The byte limit defaults to 10 MiB. A zero byte count means unknown size and produces a warning. Extract values independently for each document. Use separate checks for price-free documents.

`zabapdoc_cl_adoc_checks` is part of [abap-business-documents](../abap-business-documents/) and is installed with it. On `main` the class moved there unchanged from the repository abap-document-checks, so calling code stays as it is. Uninstall a separate abap-document-checks package before you pull abap-business-documents, so that the class belongs to one package only. No release tag holds the class there yet - see [Merged libraries](../get-started/releases#merged-libraries).

[API](../reference/abap-business-documents/zabapdoc_cl_adoc_checks) · [Installation](../get-started/business)
