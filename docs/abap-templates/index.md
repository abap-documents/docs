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

`zabapdoc_cl_adoc_templates` is part of [abap-textblocks](../abap-textblocks/) and is installed with it; abap-textblocks needs no other library. On `main` the class moved there from the repository abap-templates with the same methods, so calling code stays as it is; `resolve` now compares the language without regard to case. Uninstall a separate abap-templates package before you pull abap-textblocks, so that the class belongs to one package only. No release tag holds the class there yet - see [Merged libraries](../get-started/releases#merged-libraries).

A document template marks a value as <code v-pre>{{NAME}}</code>. A text block of the same package marks it as `&NAME&`.

[API](../reference/abap-textblocks/zabapdoc_cl_adoc_templates) · [Installation](../abap-textblocks/)
