# The editor

After reading this page you know where the form editor runs, how a form gets from the editor into a class and back, and what the library offers an editor of your own.

## What it is

The text that `get( )` of a [form class](./form-class) returns is not written by hand: a form is drawn in an editor, and the editor writes the class. The editor is an [abap2UI5](https://github.com/abap2UI5/abap2UI5) app of its own, [app-pdf-forms](https://github.com/abap2UI5-addons/app-pdf-forms) - not part of abap-pdf, and not needed to print.

It runs in two places:

- **In the browser, without a system**: [try it](https://abap2ui5-addons.github.io/app-pdf-form-editor/?app_start=z2ui5_cl_pdf_editor).
- **On your own system**: install app-pdf-forms next to abap-pdf. It names the classes of abap-pdf directly.

A form is drawn, the class is exported and pasted into the system. Since the text of a form is read and written the same on every release and runtime, a form designed in the browser prints the same on a system.

## Export: from the editor into a class

What a class holds is the text `zabaputil_cl_util_pdf_form=>stringify( )` writes, returned by the method `get( )`. Two methods of [`zabaputil_cl_util_pdf_source`](/reference/abap-pdf/zabaputil_cl_util_pdf_source) do that with the source of a class:

- `zabaputil_cl_util_pdf_source=>with_form( )` puts a form into the source of an existing class: the body of its `get( )` is replaced, everything else stays as it was written. A class without the method gets it.
- `zabaputil_cl_util_pdf_source=>class_of_form( )` writes a whole class for a form that has none: an attribute for every field the form names - a text for a placeholder, a date for `{BSTDK:date}`, a time for `:time`, a packed number for `:number`, `:amount` and `:quantity`, a table with a text component per column for a `TABLE` element, `xstring` for an image from the data - and a `get( )` that returns the text.

In both, the text is cut into literals of 100 characters joined by `&&`, as in the [demo class](https://github.com/abap-documents/abap-pdf/blob/41e59886654559e1f7131d20531a8b9b1a75b2fb/src/zabaputil_cl_util_pdf_demo.clas.abap) of the library.

```abap
DATA(ls_form) = zabaputil_cl_util_pdf_form=>new_form( ).
ls_form-t_element = VALUE #( ( type = zabaputil_cl_util_pdf_form=>cs_type-text
                               text = `Dear {NAME}, your order of {BSTDK:date}` ) ).

DATA(lv_source) = zabaputil_cl_util_pdf_source=>class_of_form(
                    name      = `zcl_letter`
                    interface = `zabaputil_if_util_pdf_data`
                    form      = ls_form
                    text      = zabaputil_cl_util_pdf_form=>stringify( ls_form ) ).
```

`lv_source` declares `name TYPE string` and `bstdk TYPE d`, and returns the text in `get( )`.

## Import: from a class into the editor

Where the class exists, an editor asks the class: [`form_of( )`](./form-class#what-the-class-offers-a-form) reads its form, `fields( )` lists its attributes, `data_sample( )` creates an instance with sample values for the preview.

Where it does not - the browser, another system - the source is all there is, and somebody pastes it. `zabaputil_cl_util_pdf_source` reads it. It reads declarations, not ABAP: `DATA` and `TYPES` with `TYPE`, `BEGIN OF` / `END OF` and `TABLE OF`, in chains or one by one.

| Method | Returns |
| --- | --- |
| `class_name( )` | The name of the class, in upper case |
| `form_text( )` | The text of the form: the literals of `get( )`, joined - from a whole class, from the method alone, or from the literals alone |
| `fields( )` | What a form can name, as `zabaputil_cl_util_pdf_form=>fields( )` lists it for an instance |
| `check( )` | What keeps the source from being a form class: no class, no public section, no interface of a form, a `BEGIN OF` without `END OF`, an attribute declared twice - and, as information, a type it does not know |
| `sample_data( )` | A structure with the attributes the source declares, filled with sample values - the data of a preview where nobody can create the class |
| `call_example( )` | The lines that print the form: an instance, a value per attribute, `print( )` - with `classic = abap_true` for releases before 7.40 |

```abap
DATA(lv_source) = |CLASS zcl_note DEFINITION PUBLIC FINAL CREATE PUBLIC.\n| &&
                  |  PUBLIC SECTION.\n| &&
                  |    INTERFACES zabaputil_if_util_pdf_data.\n| &&
                  |    DATA name TYPE string.\n| &&
                  |ENDCLASS.\n|.

DATA(lv_name)  = zabaputil_cl_util_pdf_source=>class_name( lv_source ).
DATA(lt_field) = zabaputil_cl_util_pdf_source=>fields( lv_source ).
DATA(ls_form)  = zabaputil_cl_util_pdf_form=>parse( zabaputil_cl_util_pdf_source=>form_text( lv_source ) ).
```

`lv_name` is `ZCL_NOTE`, `lt_field` has the value `NAME`. The class has no `get( )` yet, so `form_text( )` is empty and `ls_form` is the empty form of `new_form( )` - a page to start on.

A type the source does not declare itself is looked up in the dictionary of the system - a data element, a structure, a table type. Where there is no dictionary, as in the browser, it is printed as one value, and `check( )` says so.

## What the library offers an editor besides

- `zabaputil_cl_util_pdf_form=>to_absolute( )` - a flow form as a canvas, every element at the place the flow gives it - see [Flow, fixed and absolute](./form-class#flow-fixed-and-absolute).
- `zabaputil_cl_util_pdf_form=>check( )` - what the form names that the class does not have.
- `zabaputil_cl_util_pdf_form=>texts( )` - the texts to translate - see [Printing](./printing#the-texts-a-translator-needs).
- `HIDDEN` and `NAME` of an element - an element taken out for a while, and what the editor calls it. Neither is printed.
