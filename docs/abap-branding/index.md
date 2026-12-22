# Brand profiles

Choose a design for your document and validate its colors, font size and margins before rendering.

```abap
DATA(brand) = zabapdoc_cl_adoc_brand=>theme( `Modern` ).
brand-header = 'Example AG'.
DATA(valid) = zabapdoc_cl_adoc_brand=>valid( brand ).
```

Choose Classic, Modern, Industrial, Minimal or Corporate. The [browser designer](https://abap-documents.github.io/app-branding-editor/) exports a JSON profile for Studio and an ABAP snippet for the fields other than the binary logo. Check logo content separately. Studio uses the logo in HTML.

[API](../reference/abap-branding/zabapdoc_cl_adoc_brand) · [Installation](../get-started/business)
