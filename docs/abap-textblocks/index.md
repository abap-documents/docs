# Reusable text blocks

Install [abap-textblocks](https://github.com/abap-documents/abap-textblocks) alone with abapGit. Reuse a template in plain text and HTML or import ITF paragraphs. Keep replacement values separate from the template.

```abap
DATA(lo_block) = zabapdoc_cl_adoc_textblocks=>create( ).
lo_block->add( text = `Dispatch &ORDER&` style = `H1` ).
lo_block->add_if( enabled = abap_true text = `Collect at &DOCK&.` ).
lo_block->set( name = `ORDER` value = `4711` ).
lo_block->set( name = `DOCK` value = `A & B` ).
DATA(lv_message) = lo_block->to_html( ).
```

Use `placeholders( )` to list the required values. Use `include_block( )` to insert a snapshot of another block. The parent supplies the values. The [class reference](/reference/abap-textblocks/zabapdoc_cl_adoc_textblocks) lists all methods.

## Document templates

The package also holds `zabapdoc_cl_adoc_templates`, which selects an approved template from a catalog and binds its values - see [Template selection](../abap-templates/). The two classes mark a value differently: a text block as `&NAME&`, a document template as <code v-pre>{{NAME}}</code>.

## Optional integrations

The [optional adapters](https://github.com/abap-documents/abap-textblocks/tree/main/optional) connect to PDF, DOCX and Standard ABAP SO10. Import the class pair for the format you need alongside the matching library. The [text block editor](https://abap-documents.github.io/app-textblock-editor/) already contains both document adapters. Install each class only once.

Use [Document Studio](/get-started/apps) to compare translations and keep browser-local versions.
