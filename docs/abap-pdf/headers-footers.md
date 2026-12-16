# Headers, footers and page numbers

After reading this page you can put a header and a footer on every page of a form, with page numbers, give the first page a letterhead of its own, and place an element on the first, the following or the last page only.

## A header and a footer line

The form's `HEADER` is a line in the top margin at the right, its `FOOTER` a line in the bottom margin in the middle - both in Helvetica of 8 points, their baseline in the middle of the margin. `{page}` is the number of the page, `{pages}` the number of pages; any other placeholder is filled from the data, as in a text:

```xml
<HEADER>Delivery note {VBELN}</HEADER><FOOTER>Page {page} of {pages}</FOOTER>
```

The [overview](./index) shows a form with both. The page numbers are written when the whole form is laid out, so `{pages}` is always the right count.

## Areas: left, center, right

For more than one line, `HEADER_AREA` and `FOOTER_AREA` divide the margin into three parts. An area replaces the line of `HEADER` or `FOOTER`:

| Component | Holds |
| --- | --- |
| `LEFT`, `CENTER`, `RIGHT` | A text at the left margin, in the middle, at the right margin; a line break (`&#10;`) starts another line, the lines are centered around the middle of the margin |
| `SIZE` | The font size in points; 8 when 0 |
| `IMAGE` | A JPEG or PNG file (base64 in the text of the form) - a logo, drawn under the texts |
| `IMAGE_ALIGN` | `L`, `C` or `R`; `L` when empty |
| `IMAGE_W`, `IMAGE_H` | The size of the image in mm; one of them is enough, the other follows from the image |

## A first page of its own

With `FIRST_PAGE` = `X`, the first page has `HEADER_FIRST` and `FOOTER_FIRST` instead of the areas of the other pages - a letterhead. An empty one means none: a first page that should keep the footer needs it in `FOOTER_FIRST` too.

```abap
CLASS zcl_offer DEFINITION PUBLIC FINAL CREATE PUBLIC.

  PUBLIC SECTION.
    INTERFACES zabaputil_if_util_pdf_data.

    DATA vbeln TYPE string.

ENDCLASS.

CLASS zcl_offer IMPLEMENTATION.

  METHOD zabaputil_if_util_pdf_data~get.

    result = `<form version="1"><FORMAT>A4</FORMAT>` &&
             `<MARGIN_LEFT>20</MARGIN_LEFT><MARGIN_TOP>30</MARGIN_TOP>` &&
             `<MARGIN_RIGHT>20</MARGIN_RIGHT><MARGIN_BOTTOM>20</MARGIN_BOTTOM>` &&
             `<HEADER_AREA><LEFT>Example AG&#10;Offer {VBELN}</LEFT>` &&
             `<RIGHT>Page {page} of {pages}</RIGHT></HEADER_AREA>` &&
             `<FOOTER_AREA><LEFT>Example AG · Musterstraße 1 · 12345 Musterstadt</LEFT>` &&
             `<RIGHT>VAT id DE123456789</RIGHT><SIZE>7</SIZE></FOOTER_AREA>` &&
             `<FIRST_PAGE>X</FIRST_PAGE>` &&
             `<HEADER_FIRST><CENTER>EXAMPLE AG</CENTER><SIZE>20</SIZE></HEADER_FIRST>` &&
             `<FOOTER_FIRST><LEFT>Example AG · Musterstraße 1 · 12345 Musterstadt</LEFT>` &&
             `<RIGHT>VAT id DE123456789</RIGHT><SIZE>7</SIZE></FOOTER_FIRST>` &&
             `<T_ELEMENT>` &&
             `<item><TYPE>TEXT</TYPE><TEXT>Offer {VBELN}</TEXT><FONT>Helvetica-Bold</FONT>` &&
             `<SIZE>14</SIZE></item>` &&
             `<item><TYPE>TEXT</TYPE><TEXT>The first page has the letterhead.</TEXT></item>` &&
             `<item><TYPE>PAGE_BREAK</TYPE></item>` &&
             `<item><TYPE>TEXT</TYPE><TEXT>The following pages have the header area.</TEXT></item>` &&
             `<item><TYPE>TEXT</TYPE><FIXED>X</FIXED><EVERY_PAGE>X</EVERY_PAGE><PAGES>LAST</PAGES>` &&
             `<X>20</X><Y>255</Y><W>170</W><ALIGN>C</ALIGN><SIZE>9</SIZE>` &&
             `<TEXT>This offer ends on page {page}.</TEXT></item>` &&
             `</T_ELEMENT></form>`.

  ENDMETHOD.

ENDCLASS.
```

<!-- picture: img/offer.png from lv_pdf pages 1-2 dpi 50 -->
```abap
DATA(lo_form) = NEW zcl_offer( ).
lo_form->vbeln = `20004711`.

DATA(lv_pdf) = zabaputil_cl_util_pdf_form=>print( lo_form ).
```

![Two pages. Page 1: "EXAMPLE AG" large in the middle of the top margin, the headline and a line of text, the footer with the address at the left and the VAT id at the right. Page 2: a header of two lines at the left - Example AG and the offer number - and "Page 2 of 2" at the right, a line of text, the sentence "This offer ends on page 2." above the footer, and the same footer](./img/offer.png)

The header and the footer are in Helvetica, whatever font the elements use - in a PDF/A form in its embedded font - and in black.

## On every page, or on some

A fixed element with `EVERY_PAGE` = `X` is on every page - a watermark, a frame, a folding mark, a page number at a place of its own. In its text `{page}` and `{pages}` are the page numbers, as in the header. `PAGES` puts it on some of the pages only:

| `PAGES` | The element is on |
| --- | --- |
| empty | Every page |
| `FIRST` | The first page |
| `FOLLOWING` | Every page but the first |
| `LAST` | The last page |

In the example, the sentence above the footer is on the last page only.

`{page}` and `{pages}` are the page numbers only in the header, the footer and an element on every page. In any other text they are placeholders the data does not have: printed as written, and reported by [`check( )`](./form-class#checking-a-form-against-its-data).
