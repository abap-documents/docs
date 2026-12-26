# Tagged PDF

After this page you can write a form or a document as a tagged PDF after PDF/UA-1, which a screen reader reads in the right order, with headings, tables and the text of its pictures.

A tagged PDF has a structure tree beside its pages: it says what is a heading, a paragraph, a table, a figure, in which order it is read - and what is no content at all, such as a frame or a page number. A screen reader reads the tree, not the pages.

## A tagged form

<!-- picture: img/accessible-note.png from lv_pdf dpi 50 -->
```abap
TYPES: BEGIN OF ty_s_item,
         text     TYPE string,
         quantity TYPE i,
       END OF ty_s_item.
TYPES: BEGIN OF ty_s_note,
         t_item TYPE STANDARD TABLE OF ty_s_item WITH EMPTY KEY,
       END OF ty_s_note.

DATA(ls_note) = VALUE ty_s_note( t_item = VALUE #( ( text = `Pump` quantity = 2 )
                                                   ( text = `Valve` quantity = 10 ) ) ).

" the logo: an 8 x 8 pixel PNG file in blue and yellow stripes
DATA lv_logo TYPE xstring.
lv_logo = `89504E470D0A1A0A0000000D49484452000000080000000808020000004B6D29DC000000244944`
       && `415478DA63908F5F01449FB6B30211329B01AB2890C18055142A81D534063AD8010069555A81D9`
       && `730F920000000049454E44AE426082`.

DATA(ls_form) = zabapdoc_cl_adoc_pdf_form=>new_form( ).
ls_form-title = `Delivery note 80004711`.
ls_form-language = `en`.
ls_form-pdfua = abap_true.
ls_form-fallback_font = zabapdoc_cl_adoc_pdf_font_emb=>regular( ).
ls_form-margin_top = 40.
ls_form-footer = `Page {page} of {pages}`.
ls_form-t_element = VALUE #(
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-image fixed = abap_true x = 175 y = 15 w = 15
    image = lv_logo alt = `ACME GmbH` )
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text size = 16 bookmark = 1 text = `Delivery note 80004711` )
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text text = `ACME GmbH delivers to Example AG:` )
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-table source = `T_ITEM`
    t_column = VALUE #( ( name = `TEXT` title = `Item` )
                        ( name = `QUANTITY` title = `Quantity` align = `R` ) ) )
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-barcode text = `80004711` size = 8 ) ).
DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>render( val  = ls_form
                                                   data = ls_note ).
```

![An A4 page: the striped logo at the top right, the heading "Delivery note 80004711", a sentence, a table of two items, a barcode and "Page 1 of 1" at the bottom](./img/accessible-note.png)

What a sighted reader sees is the same as without `pdfua`; what changes is the structure tree beside the page.

A form with `pdfua` needs:

| Field | Why |
| --- | --- |
| `title` | A viewer shows it instead of the file name |
| `language` | What a screen reader reads the texts in: `en`, `fr-FR` |
| `fallback_font` | Every font is embedded, as in [PDF/A](./pdfa-attachments): every text is written in this TrueType font - the [built-in font](./images-fonts#the-built-in-font) or a file of your own |

Without a title or a language `build( )` raises `zabapdoc_cx_adoc_pdf_error` (`PDF/UA: the form needs a title and a language`), without a fallback font too. `pdfua` and `pdfa` may be set together.

## What the elements become

| Element | In the structure tree |
| --- | --- |
| A text | A paragraph (`P`); with `bookmark` a heading of that level (`H1` ... `H6`) |
| A table | `Table` with rows `TR`, header cells `TH` with the scope column, cells `TD` |
| A barcode column of a table | A `Figure` in its cell, read as `Barcode` and its value |
| An image | A `Figure` with `alt` as its text - **an image without `alt` is decoration**, and not read |
| A barcode | A `Figure`, read as `Barcode` and its content - or as its `alt` |
| An HTML element | Headings `H1` ... `H6`, paragraphs `P`, lists `L` / `LI` / `Lbl` / `LBody`, tables, an image with `alt` a `Figure` |
| What is on every page, header and footer | Not read (artifacts) |
| Lines, rectangles, the repeated header row of a table | Not read |

In a flow form the fixed elements are drawn last and read first; an absolute form is read from the top down.

## Without a form

[`zabapdoc_cl_adoc_pdf`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf) is tagged with `set_pdfua( )`, before anything is drawn. The layout tags what it writes itself - a paragraph, a heading with `tag`, a table. What you draw on a page directly is content between `tag_begin( )` and `tag_end( )` of the page, and an artifact outside of them.

```abap
CLASS zcl_accessible_page DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    CLASS-METHODS render
      RETURNING
        VALUE(result) TYPE xstring.
ENDCLASS.

CLASS zcl_accessible_page IMPLEMENTATION.
  METHOD render.
    DATA(lo_pdf) = zabapdoc_cl_adoc_pdf=>create( unit = `mm` ).
    lo_pdf->set_pdfua( ).
    lo_pdf->set_info( title = `Opening hours` ).
    lo_pdf->set_language( `en` ).

    DATA(lo_font) = lo_pdf->font_ttf( zabapdoc_cl_adoc_pdf_font_emb=>regular( ) ).
    DATA(lo_layout) = NEW zabapdoc_cl_adoc_pdf_layout( lo_pdf ).
    lo_layout->set_font( font = lo_font
                         size = 18 ).
    lo_layout->text( val = `Opening hours`
                     tag = `H1` ).
    lo_layout->set_font( font = lo_font
                         size = 10 ).
    lo_layout->text( `Monday to Friday, 8 am to 5 pm.` ).

    " drawn directly: a frame that is no content, a note that is
    DATA(lo_page) = lo_layout->page( ).
    lo_page->rect( x = 15 y = 15 w = 180 h = 30 ).
    lo_page->set_font( font = lo_font
                       size = 8 ).
    lo_page->tag_begin( tag = `P` )->text( x   = 20
                                     y   = 60
                                     val = `Closed on public holidays.` )->tag_end( ).
    lo_layout->finish( ).
    result = lo_pdf->render( ).
  ENDMETHOD.
ENDCLASS.
```

| Method | Does |
| --- | --- |
| `set_pdfua( )` of the document | Switches the structure on; raises once a page has content |
| `set_language( val )` | The language of the document, BCP 47: `en`, `fr-FR` |
| `set_info( title )` | The title - required |
| `text( val tag )`, `rich_text( val tag )` of the layout | A paragraph `P`, or a heading `H1` ... `H6` |
| `tag_begin( tag id alt )`, `tag_end( )` of the page | What is drawn between them is content of a new element - `P`, `H1`, `Figure` with `alt` - or of one there is |
| `link( x y w h url alt )` of the page | A `Link` element; `alt` says where it leads |
| `structure( )` of the document | The tree itself ([`zabapdoc_cl_adoc_pdf_struct`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf_struct)): `open( )` and `close( )` a container such as `Sect` |

Only standard structure types are allowed - there is no role map; `add( )` of the tree raises for another type. On a document that is not tagged, `tag_begin( )`, `tag_end( )`, a `tag` and the methods of the tree do nothing, so the same code writes a file with and without tags.

`render( )` raises without a title or a language, for a standard font, for a character no font has, and for the fields of a fillable form.

## What the file gets

The catalog has the structure tree, `/MarkInfo`, the language and `DisplayDocTitle`; the metadata say `pdfuaid:part` 1. A link annotation is a `Link` element with the text of `alt`, and every page reads its annotations in the order of the structure.

## What is checked, and by what

**No PDF/UA validator has checked a file yet.** The library's `AGENTS.md` says: the structure tree of a tagged form printed by its workflow script is read by poppler (`pdfinfo -struct-text`), and a pypdf script found every painting operator inside a mark, the marked content of every page in the parent tree, and every reference and annotation where the tree says. veraPDF is not run for PDF/UA. Read that as "the tree is there and consistent", not as "PDF/UA conformant" - check your files with a validator for PDF/UA and with a screen reader.

## What is not supported

- A language per element of a form, of the layout or of `tag_begin( )`: only `add( )` of the tree takes one, in `lang`.
- `ActualText` and the bounding box of a figure.
- Lists outside of an element of the type `HTML` ([`zabapdoc_cl_adoc_pdf_html`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf_html)): the layout has no list of its own.
- Fields of a fillable form in a tagged file.
