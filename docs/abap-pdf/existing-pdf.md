# A page of an existing PDF

After this page you can print a form on top of a page of another PDF file - a letterhead from the marketing department, a preprinted form - and place such a page anywhere on a page of your own.

## A letterhead under a form

`background` of a form takes the bytes of a PDF file: its first page is drawn under every page of the form. `background_first` is drawn under the first page instead - a letter whose first page has the full letterhead and the following ones a smaller one.

In this example the letterhead is itself made by the library, so that the example runs on its own; in practice its bytes come from a MIME object, a table or an upload.

<!-- picture: img/existing-pdf.png from lv_pdf dpi 50 -->
```abap
" the letterhead: a PDF file made somewhere else
DATA(lo_head) = zabapdoc_cl_adoc_pdf=>create( unit = `mm` ).
DATA(lo_head_page) = lo_head->add_page( ).
lo_head_page->set_fill_color( `1F5FA8` ).
lo_head_page->rect( x = 0 y = 0 w = 210 h = 12 style = `F` ).
lo_head_page->set_font( font = lo_head->font( `Helvetica-Bold` )
                        size = 20 ).
lo_head_page->set_text_color( `1F5FA8` ).
lo_head_page->text( x = 190 y = 30 val = `ACME GmbH` align = `R` ).
lo_head_page->set_font( font = lo_head->font( `Helvetica` )
                        size = 7 ).
lo_head_page->text( x = 105 y = 287 align = `C`
                    val = `ACME GmbH - Sample Street 1 - 12345 Sample City - VAT ID DE123456789` ).
DATA(lv_letterhead) = lo_head->render( ).

" the form, printed on it
DATA(ls_form) = zabapdoc_cl_adoc_pdf_form=>new_form( ).
ls_form-margin_top = 50.
ls_form-background = lv_letterhead.
ls_form-t_element = VALUE #(
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text text = |Example AG\nExample Lane 2\n54321 Example City| )
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-spacer h = 15 )
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text size = 14 text = `Order confirmation 4711` )
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text text = `Thank you for your order. We deliver in week 3.` ) ).
DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>render( ls_form ).
```

![An A4 page with a blue band at the top, "ACME GmbH" in blue at the right, the address of Example AG, the heading "Order confirmation 4711", a sentence, and the company line at the bottom](./img/existing-pdf.png)

The letterhead is drawn first; everything of the form covers it. The file holds the imported page once, however many pages show it. Leave the margins of the form free of what the letterhead prints - the form does not know where it has printed.

## A page placed anywhere

Without a form, `import_page( )` of [`zabapdoc_cl_adoc_pdf`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf) reads a page of a file, and a page of your document draws it:

```abap
CLASS zcl_two_up DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    "! Two pages of a file side by side on one landscape page
    "! @parameter file | the bytes of a PDF file with at least two pages
    CLASS-METHODS render
      IMPORTING
        file          TYPE xstring
      RETURNING
        VALUE(result) TYPE xstring.
ENDCLASS.

CLASS zcl_two_up IMPLEMENTATION.
  METHOD render.
    DATA(lo_pdf) = zabapdoc_cl_adoc_pdf=>create( unit        = `mm`
                                                 orientation = `L` ).
    DATA(lo_first) = lo_pdf->import_page( content = file
                                          page    = 1 ).
    DATA(lo_second) = lo_pdf->import_page( content = file
                                           page    = 2 ).
    " half of A4 landscape: a length is numeric, so a decimal goes through a typed variable
    DATA lv_half TYPE p LENGTH 8 DECIMALS 1 VALUE '148.5'.
    lo_pdf->add_page( )->place( page = lo_first
                                x    = 0
                                y    = 0
                                w    = lv_half )->place( page = lo_second
                                                         x    = lv_half
                                                         y    = 0
                                                         w    = lv_half ).
    result = lo_pdf->render( ).
  ENDMETHOD.
ENDCLASS.
```

| Method | Does |
| --- | --- |
| `import_page( content page )` of the document | A page of the file, from 1 - to be drawn on as many pages as needed; the file holds it once |
| `place( page x y w h )` of a page | The imported page in the box `x`, `y`, `w`, `h`, stretched to it; with one of `w` and `h` the other follows, without both it has its own size |
| `background( page )` of a page | The imported page under everything on this page, at the top left corner, in its own size |
| `page_count( )`, `width( )`, `height( )` of the imported page ([`zabapdoc_cl_adoc_pdf_reader`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf_reader)) | The number of pages of the file, the size of the page in points |

## What is read

The imported page becomes a form XObject of the new file: its content, decoded and joined, and its resources - fonts, images - with every object they refer to, copied byte for byte with new numbers. The rest of the file is not taken over: not its other pages, not its bookmarks, links, fields or attachments. The attachments of a file are read by `zabapdoc_cl_adoc_pdf_reader=>attachments( )` - see [Reading the attachments of a PDF](./pdfa-attachments#reading-the-attachments-of-a-pdf).

The reader knows cross-reference tables and streams, object streams and incremental updates. It decodes FlateDecode, ASCII85Decode and ASCIIHexDecode, alone or one after the other, and only where it has to - the content of the page, cross-reference and object streams; every other stream is copied as it is, whatever its filter.

A page is imported as a viewer shows it: turned by its `/Rotate` and cut to its `/CropBox`. `width( )` and `height( )` are those of the page as it is shown, so they are swapped for a page turned by a quarter.

The library checked outside its unit tests: pages of its own files, of qpdf (object streams), of cairo and of an incremental update by pypdf render pixel for pixel like their source in poppler, and barcodes on an imported page still read.

## What is not supported

- Encrypted files - `import_page( )` raises.
- A page whose content uses another filter than FlateDecode, ASCII85Decode and ASCIIHexDecode.
- A resources dictionary with bytes above 127 in it - they would become blanks.
- [PDF/A](./pdfa-attachments) of what is imported: its fonts are copied, not checked.
- [Encryption](./signatures-passwords) of a document with an imported page - `render( )` raises.
