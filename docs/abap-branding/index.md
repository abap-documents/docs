# Brand profiles

Choose a design for your document and validate its colors, font size and margins before rendering.

```abap
DATA(brand) = zabapdoc_cl_adoc_brand=>theme( `Modern` ).
brand-header = 'Example AG'.
DATA(valid) = zabapdoc_cl_adoc_brand=>valid( brand ).
```

Choose Classic, Modern, Industrial, Minimal or Corporate. The [browser designer](https://abap-documents.github.io/app-branding-editor/) exports a JSON profile for Studio and an ABAP snippet for the fields other than the binary logo. Check logo content separately. Studio uses the logo in HTML.

`zabapdoc_cl_adoc_brand` is part of [abap-business-documents](../abap-business-documents/) and is installed with it. On `main` the class moved there unchanged from the repository abap-branding, so calling code stays as it is. Uninstall a separate abap-branding package before you pull abap-business-documents, so that the class belongs to one package only. No release tag holds the class there yet - see [Merged libraries](../get-started/releases#merged-libraries).

[API](../reference/abap-business-documents/zabapdoc_cl_adoc_brand) · [Installation](../get-started/business)
