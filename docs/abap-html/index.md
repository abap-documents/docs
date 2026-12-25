# HTML reports

Build a dispatch email with one row per field. The library returns an HTML fragment with inline styles. Pass plain text as input. The report encodes special characters for each field.

```abap
DATA(lv_html) = zabapdoc_cl_adoc_html=>report(
    title = `Dispatch 80004711`
    introduction = `Your order has shipped.`
    rows = VALUE #( ( label = `From` value = `Hamburg` )
                    ( label = `To`   value = `Cologne` ) )
    footer = `ACME GmbH` ).
```

Omit the introduction, rows or footer to remove that part. Pass the result to your application's HTML body field. Mail delivery and client rendering are outside the library.

[Try the report](https://abap-documents.github.io/playground/) or [read the API reference](/reference/abap-html/zabapdoc_cl_adoc_html).
