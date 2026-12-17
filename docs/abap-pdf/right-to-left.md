# Right-to-left languages

After this page you can print Hebrew and Arabic in a form: lines drawn from right to left, Arabic letters joined, tables mirrored, with Latin words and numbers in the right places.

## A form from right to left

```abap
CLASS zcl_invoice_ar DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    "! @parameter font | the bytes of a TrueType file with Arabic glyphs and
    "!                   their presentation forms
    CLASS-METHODS render
      IMPORTING
        font          TYPE xstring
      RETURNING
        VALUE(result) TYPE xstring.
ENDCLASS.

CLASS zcl_invoice_ar IMPLEMENTATION.
  METHOD render.
    TYPES: BEGIN OF ty_s_item,
             name     TYPE string,
             quantity TYPE i,
           END OF ty_s_item.
    TYPES: BEGIN OF ty_s_invoice,
             t_item TYPE STANDARD TABLE OF ty_s_item WITH EMPTY KEY,
           END OF ty_s_invoice.

    DATA(ls_invoice) = VALUE ty_s_invoice( t_item = VALUE #( ( name = `مضخة` quantity = 2 )
                                                             ( name = `صمام` quantity = 10 ) ) ).

    DATA(ls_form) = zabaputil_cl_util_pdf_form=>new_form( ).
    ls_form-rtl = abap_true.
    ls_form-fallback_font = font.
    ls_form-t_element = VALUE #(
      ( type = zabaputil_cl_util_pdf_form=>cs_type-text size = 14 text = `فاتورة رقم 4711` )
      ( type = zabaputil_cl_util_pdf_form=>cs_type-text text = `المورد: ACME GmbH` )
      ( type = zabaputil_cl_util_pdf_form=>cs_type-table source = `T_ITEM`
        t_column = VALUE #( ( name = `NAME` title = `الصنف` )
                            ( name = `QUANTITY` title = `الكمية` width = 30 ) ) ) ).
    result = zabaputil_cl_util_pdf_form=>render( val  = ls_form
                                                 data = ls_invoice ).
  ENDMETHOD.
ENDCLASS.
```

- **The text is written in the order it is read** - as it comes from the database. The library turns every line into the order it is drawn in.
- **A font**: the standard fonts have no Hebrew or Arabic letters, and neither has the [built-in font](./images-fonts#the-built-in-font), so the form needs a font file of your own as `fallback_font` that has them. For Arabic it needs glyphs for the Arabic presentation forms of Unicode (the full DejaVu Sans, Noto Naskh Arabic and most Arabic fonts have them); a font that joins letters only through its OpenType tables shows isolated letters.
- **`rtl` of the form** mirrors its tables - the first column at the right margin, the next ones to its left - and ends a text that has no `align` of its own at the right margin.

Without `rtl` the lines are still drawn from right to left; only the alignment and the order of the columns stay as they are.

## What the library does with a line

[`zabaputil_cl_util_pdf_bidi`](/reference/abap-pdf/zabaputil_cl_util_pdf_bidi) does it, whenever a text has Hebrew or Arabic in it:

- **The order**: the Unicode Bidirectional Algorithm (UAX #9) for one line - a Latin word, a number or a pair of brackets in a Hebrew line stands where a reader expects it, brackets are mirrored. The direction of a paragraph is that of its first letter; a wrapped line of a paragraph from right to left keeps that direction even when it starts with a Latin word.
- **The forms**: an Arabic letter takes the form it has beside its neighbours, and lam and alef are joined into their ligature.
- **Wrapping**: a paragraph is shaped before it is measured, since the forms have other widths. A justified paragraph from right to left ends its last line at the right.
- **Markup**: a line with `<b>` or `<color>` is reordered as a whole; a word that changes its style in the middle is not joined across.
- **Copying**: the file maps every glyph to its letter, so a viewer copies and searches the text in the order it is read - a lam-alef ligature stays one character.

The library checked the order against unicode-bidi and the forms against arabic-reshaper outside its unit tests, with 1,500 random lines of Hebrew, Arabic, Latin, numbers, brackets and punctuation; the unit tests hold some of those lines.

## Without a form

| Where | What |
| --- | --- |
| `text( )`, `text_width( )`, `text_rotated( )` of a page | Shape and reorder a line; `bidi = abap_false` writes a text that is in the order it is drawn in already as it is |
| `text( val align )` of the layout | Wraps and reorders; a paragraph from right to left wants ``align = `R` `` - alignment is the caller's |
| `options-rtl` of `table( )` of the layout | The mirrored table of a form's `rtl` |
| `indent( val right = abap_true )` of the layout | Moves the right margin, for a list from right to left |
| An HTML element with `dir="rtl"` | A table from right to left |

## What is not supported

- Explicit embeddings and isolates of the algorithm (the control characters U+202A to U+202E, U+2066 to U+2069).
- A character outside the ranges the library knows counts as left to right: the library has the classes of the characters below U+0900, of U+2000 to U+2BFF, U+3000 to U+303F and U+FB00 to U+FFFF.
- OpenType shaping: the font's GSUB and GPOS tables are not read, marks are not positioned, there are no other ligatures than lam-alef.
- Header and footer are not mirrored.
- Other scripts written from right to left, such as Syriac or Thaana: only a text with Hebrew or Arabic in it is reordered.
