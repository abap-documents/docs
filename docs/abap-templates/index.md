# Template selection

Select approved content for the requested language, company, format and date.

```abap
DATA texts TYPE zabapdoc_cl_adoc_templates=>ty_catalog.
texts = VALUE #( ( id = `WELCOME` language = `EN` approved = abap_true
                   version = 1 format = `TXT` source = `Dear {{NAME}}` ) ).
DATA(chosen) = zabapdoc_cl_adoc_templates=>resolve(
  catalog = texts id = `WELCOME` company = `1000`
  language = `DE` format = `TXT` valid_on = '20261222' ).
DATA(bound) = zabapdoc_cl_adoc_templates=>bind(
  source = chosen-source fields = VALUE #( ( name = `NAME` content = `Example AG` ) ) ).
```

The English entry provides the fallback. Check the selection and the binding error before using the result. Binding returns plain text. Escape values for the target format. Keep each catalog limited to the authorized tenant.

[API](../reference/abap-templates/zabapdoc_cl_adoc_templates) · [Installation](../get-started/business)
