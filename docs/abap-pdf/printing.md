# Printing

After reading this page you can print a form class, a form you keep as data, and one form in several languages.

## `print( )`

[`zabapdoc_cl_adoc_pdf_form=>print( )`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf_form) takes an instance of a form class, its attributes filled, and returns the PDF file - here of the packing list below:

```abap
DATA(lo_form) = NEW zcl_packing_list( ).
lo_form->vbeln = `80004711`.
DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>print( lo_form ).
```

What comes back is an `xstring` with the bytes of the whole file, from `%PDF-` to the end. Nothing is written to the spool or to a file: download it, attach it to a mail, store it, or hand it to an output device - that is the caller's.

`print( )` reads the form of the class (`form_of( )`) and prints it with the instance as its data. When something cannot be printed - the text of `get( )` is no form, a PDF/A form has no font to embed - it raises `zabapdoc_cx_adoc_pdf_error`, which inherits from `cx_no_check`.

## A form kept as data

A form does not have to be a class. The structure `ty_s_form` can be kept anywhere - in a table, in a file - and printed with `zabapdoc_cl_adoc_pdf_form=>render( )`. Its data is then a structure, or an object whose public attributes are the data:

```abap
TYPES:
  BEGIN OF ty_s_letter,
    name TYPE string,
    city TYPE string,
  END OF ty_s_letter.

DATA(ls_form) = zabapdoc_cl_adoc_pdf_form=>new_form( ).
ls_form-t_element = VALUE #( ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text
                               text = `Dear {NAME}, we will visit you in {CITY}.` ) ).

DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>render(
                 val  = ls_form
                 data = VALUE ty_s_letter( name = `ACME GmbH` city = `Sample City` ) ).
```

The text of a form class reads into such a structure with `parse( )`, and `stringify( )` writes it again - see [A form is a class](./form-class#the-text-of-a-form).

Without `data`, `render( )` prints the form itself: every placeholder as it is written, every element whatever its condition, a table with three rows of the names of its columns. That is the preview of a form before there is data.

## Adding to the document

`zabapdoc_cl_adoc_pdf_form=>build( )` takes the same parameters as `render( )` and returns the document, an instance of [`zabapdoc_cl_adoc_pdf`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf), before it is written - to ask how many pages it has, or to add to it before `render( )` of the document writes the file:

```abap
DATA(lo_form) = NEW zcl_packing_list( ).
DATA(lo_pdf) = zabapdoc_cl_adoc_pdf_form=>build( val  = zabapdoc_cl_adoc_pdf_form=>form_of( lo_form )
                                                  data = lo_form ).
DATA(lv_pages) = lo_pdf->page_count( ).
DATA(lv_pdf) = lo_pdf->render( ).
```

## One form in several languages

A form is written in one language. Its translations are rows of `T_TRANSLATION`: the language, the text as it stands in the form - placeholders and all - and what is printed instead. The parameter `language` of `print( )` prints the form in that language:

```abap
CLASS zcl_packing_list DEFINITION PUBLIC FINAL CREATE PUBLIC.

  PUBLIC SECTION.
    INTERFACES zabapdoc_if_adoc_pdf_data.

    TYPES:
      BEGIN OF ty_s_item,
        matnr TYPE string,
        arktx TYPE string,
        menge TYPE i,
      END OF ty_s_item.
    TYPES ty_t_item TYPE STANDARD TABLE OF ty_s_item WITH DEFAULT KEY.

    DATA vbeln   TYPE string.
    DATA t_items TYPE ty_t_item.

ENDCLASS.

CLASS zcl_packing_list IMPLEMENTATION.

  METHOD zabapdoc_if_adoc_pdf_data~get.

    result = `<form version="1"><TITLE>Packing list</TITLE><FORMAT>A4</FORMAT>` &&
             `<MARGIN_LEFT>20</MARGIN_LEFT><MARGIN_TOP>20</MARGIN_TOP>` &&
             `<MARGIN_RIGHT>20</MARGIN_RIGHT><MARGIN_BOTTOM>20</MARGIN_BOTTOM>` &&
             `<FOOTER>Page {page} of {pages}</FOOTER><T_ELEMENT>` &&
             `<item><TYPE>TEXT</TYPE><TEXT>Packing list {VBELN}</TEXT>` &&
             `<FONT>Helvetica-Bold</FONT><SIZE>16</SIZE></item>` &&
             `<item><TYPE>SPACE</TYPE><H>4</H></item>` &&
             `<item><TYPE>TABLE</TYPE><SOURCE>T_ITEMS</SOURCE><T_COLUMN>` &&
             `<item><NAME>MATNR</NAME><TITLE>Material</TITLE><WIDTH>30</WIDTH></item>` &&
             `<item><NAME>ARKTX</NAME><TITLE>Description</TITLE></item>` &&
             `<item><NAME>MENGE</NAME><TITLE>Quantity</TITLE><WIDTH>25</WIDTH><ALIGN>R</ALIGN></item>` &&
             `</T_COLUMN><OPTIONS><T_SUM><item>MENGE</item></T_SUM></OPTIONS></item></T_ELEMENT>` &&
             `<T_TRANSLATION>` &&
             `<item><LANGUAGE>fr</LANGUAGE><TEXT>Packing list</TEXT>` &&
             `<TRANSLATION>Liste de colisage</TRANSLATION></item>` &&
             `<item><LANGUAGE>fr</LANGUAGE><TEXT>Packing list {VBELN}</TEXT>` &&
             `<TRANSLATION>Liste de colisage {VBELN}</TRANSLATION></item>` &&
             `<item><LANGUAGE>fr</LANGUAGE><TEXT>Page {page} of {pages}</TEXT>` &&
             `<TRANSLATION>Page {page} sur {pages}</TRANSLATION></item>` &&
             `<item><LANGUAGE>fr</LANGUAGE><TEXT>Description</TEXT><TRANSLATION>Désignation</TRANSLATION></item>` &&
             `<item><LANGUAGE>fr</LANGUAGE><TEXT>Quantity</TEXT><TRANSLATION>Quantité</TRANSLATION></item>` &&
             `<item><LANGUAGE>fr</LANGUAGE><TEXT>Total</TEXT><TRANSLATION>Somme</TRANSLATION></item>` &&
             `</T_TRANSLATION></form>`.

  ENDMETHOD.

ENDCLASS.
```

<!-- picture: img/packing-list-fr.png from lv_pdf crop dpi 72 -->
```abap
DATA(lo_form) = NEW zcl_packing_list( ).
lo_form->vbeln = `80004711`.
lo_form->t_items = VALUE #( ( matnr = `M-01` arktx = `Pump` menge = 2 )
                            ( matnr = `M-02` arktx = `Hose` menge = 5 ) ).

DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>print( data     = lo_form
                                                  language = `fr` ).
```

![The packing list in French: the headline "Liste de colisage 80004711", the column titles Material, Désignation and Quantité, the total row "Somme" with 7 and the footer "Page 1 sur 1"](./img/packing-list-fr.png)

Printed without `language`, or in a language the form has no rows for, the form is printed as it is written.

### How a text is found

- A text is looked up as it stands in the form, exactly - `Packing list {VBELN}` is not `Packing list`. A text without a row stays as it is.
- The language is not case-sensitive. A form asked for in `fr-CA` that has no row in `fr-CA` at all takes the rows of `fr` - never the other way round. With one row in `fr-CA`, the rows of `fr` are not read.
- The form's `LANGUAGE` is set to the one asked for, so it is also the language of the file.

What is translated: the title, the header and the footer and the parts of their areas, the text of an element (not of a barcode - that is what it encodes), its `ALT`, the titles of the columns and the texts of the sums. A table prints four texts without being told - `Total`, `Subtotal`, `Carried forward` and `Brought forward` - and they are translated like the others, as `Total` above.

What is not translated: dates and numbers. A placeholder with a format such as `{BSTDK:date}` is written in the format of the user who prints, not of the language of the form - see [Texts](./texts#placeholders). `check( )` does not look into the placeholders of a translation.

### The texts a translator needs

`zabapdoc_cl_adoc_pdf_form=>texts( )` lists every text of a form that can be translated, each once, in the order of the form - including the texts of the sums a table prints:

```abap
DATA(lo_form) = NEW zcl_packing_list( ).
DATA(lt_text) = zabapdoc_cl_adoc_pdf_form=>texts( zabapdoc_cl_adoc_pdf_form=>form_of( lo_form ) ).
```

For the packing list these are `Packing list`, `Page {page} of {pages}`, `Packing list {VBELN}`, `Material`, `Description`, `Quantity` and `Total`.

`zabapdoc_cl_adoc_pdf_form=>to_language( )` returns the form with its texts replaced, for an editor that shows the form in another language; `render( )` and `build( )` take `language` too.
